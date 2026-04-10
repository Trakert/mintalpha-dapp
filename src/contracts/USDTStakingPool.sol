// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title MintAlpha Staking
 * @dev A ROI-based staking contract for USDT on BNB Smart Chain.
 * Users earns 10% daily return. Principal is locked for a fixed duration.
 */
contract USDTStakingPool is Ownable, ReentrancyGuard {
    IERC20 public immutable stakingToken; // USDT

    uint256 public constant MINIMUM_STAKE = 10 * 1e18; // 10 USDT
    uint256 public constant ROI_PERCENT = 10; // 10% Daily
    
    struct Order {
        uint256 amount;
        uint256 startTime;
        uint256 durationDays;
        uint256 lastClaimTime;
        bool claimedPrincipal;
    }

    address public treasury;
    mapping(address => Order[]) public userOrders;
    uint256 private _totalStaked;

    event Staked(address indexed user, uint256 amount, uint256 durationDays, uint256 orderIndex);
    event RewardClaimed(address indexed user, uint256 amount, uint256 orderIndex);
    event PrincipalWithdrawn(address indexed user, uint256 amount, uint256 orderIndex);
    event TreasuryUpdated(address indexed newTreasury);

    constructor(address _stakingToken) Ownable(msg.sender) {
        stakingToken = IERC20(_stakingToken);
        // Default treasury address (MintAlpha Admin)
        treasury = 0x8c542AfEF8f560Db02fCB9b95d2D02581B20D5bd;
    }

    function stake(uint256 amount, uint256 durationDays) external nonReentrant {
        require(amount >= MINIMUM_STAKE, "Minimum stake is 10 USDT");
        require(durationDays > 0, "Duration must be > 0");
        
        stakingToken.transferFrom(msg.sender, address(this), amount);
        
        userOrders[msg.sender].push(Order({
            amount: amount,
            startTime: block.timestamp,
            durationDays: durationDays,
            lastClaimTime: block.timestamp,
            claimedPrincipal: false
        }));
        
        _totalStaked += amount;
        emit Staked(msg.sender, amount, durationDays, userOrders[msg.sender].length - 1);
    }

    function calculateReward(address user, uint256 orderIndex) public view returns (uint256) {
        Order storage order = userOrders[user][orderIndex];
        if (order.claimedPrincipal || order.amount == 0) return 0;
        
        uint256 timeElapsed = block.timestamp - order.lastClaimTime;
        
        // Limit calculation to the period before principal claim if needed, 
        // but here rewards keep accruing until principal is withdrawn.
        uint256 reward = (order.amount * ROI_PERCENT * timeElapsed) / (100 * 1 days);
        return reward;
    }

    function claimReward(uint256 orderIndex) external nonReentrant {
        uint256 reward = calculateReward(msg.sender, orderIndex);
        require(reward > 0, "No rewards to claim");
        
        userOrders[msg.sender][orderIndex].lastClaimTime = block.timestamp;
        
        require(stakingToken.balanceOf(address(this)) >= reward, "Insufficient contract balance");
        stakingToken.transfer(msg.sender, reward);
        
        emit RewardClaimed(msg.sender, reward, orderIndex);
    }

    function withdrawOrder(uint256 orderIndex) external nonReentrant {
        Order storage order = userOrders[msg.sender][orderIndex];
        require(!order.claimedPrincipal, "Already claimed");
        require(block.timestamp >= order.startTime + (order.durationDays * 1 days), "Principal still locked");
        
        // Final reward claim before principal withdrawal
        uint256 finalReward = calculateReward(msg.sender, orderIndex);
        
        uint256 totalAmount = order.amount + finalReward;
        order.claimedPrincipal = true;
        _totalStaked -= order.amount;
        
        require(stakingToken.balanceOf(address(this)) >= totalAmount, "Insufficient contract balance");
        stakingToken.transfer(msg.sender, totalAmount);
        
        emit PrincipalWithdrawn(msg.sender, order.amount, orderIndex);
        if (finalReward > 0) {
            emit RewardClaimed(msg.sender, finalReward, orderIndex);
        }
    }

    function getUserOrderCount(address user) external view returns (uint256) {
        return userOrders[user].length;
    }

    function totalStaked() external view returns (uint256) {
        return _totalStaked;
    }

    // --- Admin Functions ---

    function withdrawAll() external onlyOwner {
        uint256 balance = stakingToken.balanceOf(address(this));
        require(balance > 0, "Nothing to withdraw");
        stakingToken.transfer(treasury, balance);
    }

    function setTreasury(address _newTreasury) external onlyOwner {
        require(_newTreasury != address(0), "Invalid address");
        treasury = _newTreasury;
        emit TreasuryUpdated(_newTreasury);
    }

    function emergencyWithdraw(uint256 amount) external onlyOwner {
        stakingToken.transfer(msg.sender, amount);
    }
}
