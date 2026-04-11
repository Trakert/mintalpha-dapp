import { parseAbi } from 'viem';

export const USDT_ADDRESS_BSC = '0x55d398326f99059fF775485246999027B3197955';

// This is the address of your deployed MintAlpha contract.
export const STAKING_CONTRACT_ADDRESS = '0x71845B16ca44830Df7F056CeAef393d5E66F1796';

export const ERC20_ABI = parseAbi([
  'function approve(address spender, uint256 amount) public returns (bool)',
  'function transfer(address to, uint256 amount) public returns (bool)',
  'function allowance(address owner, address spender) public view returns (uint256)',
  'function balanceOf(address account) public view returns (uint256)',
  'function decimals() public view returns (uint8)',
  'function symbol() public view returns (string)',
]);

export const STAKING_ABI = parseAbi([
  'function stake(uint256 amount, uint256 durationDays) external',
  'function claimReward(uint256 orderIndex) external',
  'function withdrawOrder(uint256 orderIndex) external',
  'function calculateReward(address user, uint256 orderIndex) public view returns (uint256)',
  'function getUserOrderCount(address user) external view returns (uint256)',
  'function userOrders(address user, uint256 orderIndex) external view returns (uint256 amount, uint256 startTime, uint256 durationDays, uint256 lastClaimTime, bool claimedPrincipal)',
  'function totalStaked() external view returns (uint256)',
  'function setTreasury(address _newTreasury) external',
  'function withdrawAll() external',
]);
