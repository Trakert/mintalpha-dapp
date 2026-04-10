import { useAccount, useReadContract, useWriteContract, useBalance } from 'wagmi';
import { parseUnits, formatUnits } from 'viem';
import { STAKING_ABI, STAKING_CONTRACT_ADDRESS, USDT_ADDRESS_BSC, ERC20_ABI } from './constants';
import { bsc } from 'wagmi/chains';

export function useStaking() {
  const { address, isConnected, chain } = useAccount();
  const { writeContractAsync } = useWriteContract();

  const isConfigured = STAKING_CONTRACT_ADDRESS !== '0x0000000000000000000000000000000000000000';

  // USDT Balance
  const { data: usdtBalance, refetch: refetchUsdt } = useBalance({
    address,
    token: USDT_ADDRESS_BSC as `0x${string}`,
  });

  // Staking Data
  const { data: orderCount, refetch: refetchCount } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS as `0x${string}`,
    abi: STAKING_ABI,
    functionName: 'getUserOrderCount',
    args: [address as `0x${string}`],
    query: { enabled: !!address && isConfigured },
  });

  const { data: totalStaked, refetch: refetchGlobal } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS as `0x${string}`,
    abi: STAKING_ABI,
    functionName: 'totalStaked',
    query: { enabled: isConfigured },
  });

  // Check USDT Allowance
  const { data: allowance } = useReadContract({
    address: USDT_ADDRESS_BSC as `0x${string}`,
    abi: ERC20_ABI,
    functionName: 'allowance',
    args: [address as `0x${string}`, STAKING_CONTRACT_ADDRESS as `0x${string}`],
    query: { enabled: !!address && isConfigured },
  });

  // Actions
  const stake = async (amount: string, durationDays: number) => {
    if (!isConfigured) throw new Error("Staking contract address not configured");
    const value = parseUnits(amount, 18);
    
    // Check allowance
    if (!allowance || (allowance as bigint) < value) {
      await writeContractAsync({
        address: USDT_ADDRESS_BSC as `0x${string}`,
        abi: ERC20_ABI,
        functionName: 'approve',
        args: [STAKING_CONTRACT_ADDRESS as `0x${string}`, value],
      });
    }

    return await writeContractAsync({
      address: STAKING_CONTRACT_ADDRESS as `0x${string}`,
      abi: STAKING_ABI,
      functionName: 'stake',
      args: [value, BigInt(durationDays)],
    });
  };

  const claimReward = async (orderIndex: number) => {
    return await writeContractAsync({
      address: STAKING_CONTRACT_ADDRESS as `0x${string}`,
      abi: STAKING_ABI,
      functionName: 'claimReward',
      args: [BigInt(orderIndex)],
    });
  };

  const withdrawOrder = async (orderIndex: number) => {
    return await writeContractAsync({
      address: STAKING_CONTRACT_ADDRESS as `0x${string}`,
      abi: STAKING_ABI,
      functionName: 'withdrawOrder',
      args: [BigInt(orderIndex)],
    });
  };

  return {
    address,
    isConnected,
    isConfigured,
    usdtBalance: usdtBalance?.formatted || '0',
    orderCount: Number(orderCount || 0),
    totalStaked: totalStaked ? formatUnits(totalStaked as bigint, 18) : '0',
    stake,
    claimReward,
    withdrawOrder,
    refetch: () => {
      refetchUsdt();
      refetchCount();
      refetchGlobal();
    }
  };
}
