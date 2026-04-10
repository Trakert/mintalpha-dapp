import React, { useEffect, useState } from 'react';
import { useStaking } from '@/lib/useStaking';
import { useReadContract } from 'wagmi';
import { STAKING_ABI, STAKING_CONTRACT_ADDRESS } from '@/lib/constants';
import { formatUnits } from 'viem';
import { Clock, TrendingUp, CheckCircle2, Lock } from 'lucide-react';
import { motion } from 'motion/react';
import { useI18n } from '@/lib/i18n';

export default function OrderList() {
  const { t } = useI18n();
  const { address, orderCount, claimReward, withdrawOrder, isConnected } = useStaking();
  const [orders, setOrders] = useState<any[]>([]);

  // We need to fetch each order individually since the contract returns them one by one
  // In a real app, we might use a multicall or a graph indexer
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-xl font-bold">{t('active_orders')}</h3>
        <span className="text-xs font-bold text-accent bg-accent/10 px-3 py-1 rounded-full">{orderCount}</span>
      </div>

      {orderCount === 0 ? (
        <div className="glass-card p-12 flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center">
            <Clock size={32} className="text-zinc-700" />
          </div>
          <p className="text-zinc-500 text-sm">{t('no_orders')}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {Array.from({ length: orderCount }).map((_, i) => (
            <OrderItem key={i} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}

function OrderItem({ index }: { index: number }) {
  const { t, lang } = useI18n();
  const { address, claimReward, withdrawOrder } = useStaking();

  const { data: orderData } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS as `0x${string}`,
    abi: STAKING_ABI,
    functionName: 'userOrders',
    args: [address as `0x${string}`, BigInt(index)],
  });

  const { data: rewardData, refetch: refetchReward } = useReadContract({
    address: STAKING_CONTRACT_ADDRESS as `0x${string}`,
    abi: STAKING_ABI,
    functionName: 'calculateReward',
    args: [address as `0x${string}`, BigInt(index)],
  });

  if (!orderData) return null;

  const [amount, startTime, durationDays, lastClaimTime, claimedPrincipal] = orderData as any;
  
  if (claimedPrincipal) return null;

  const amountFormatted = formatUnits(amount, 18);
  const rewardFormatted = rewardData ? formatUnits(rewardData as bigint, 18) : '0';
  
  const finishTime = Number(startTime) + (Number(durationDays) * 86400);
  const isLocked = Math.floor(Date.now() / 1000) < finishTime;
  
  const daysLeft = Math.max(0, Math.ceil((finishTime - (Date.now() / 1000)) / 86400));

  return (
    <div className="glass-card-bright p-5 space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">{t('total_staked')}</p>
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-black">{amountFormatted}</span>
            <span className="text-[10px] font-bold text-zinc-500">USDT</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">{t('roi')}</p>
          <span className="text-sm font-bold text-emerald-400">+10% / {t('days').toLowerCase()}</span>
        </div>
      </div>

      <div className="bg-white/5 rounded-2xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500">
            <TrendingUp size={20} />
          </div>
          <div>
            <p className="text-[10px] text-zinc-500 font-bold uppercase">{t('roi')}</p>
            <p className="text-sm font-bold text-white">{rewardFormatted} USDT</p>
          </div>
        </div>
        <button 
          onClick={() => claimReward(index)}
          className="bg-emerald-500 hover:bg-emerald-400 text-white text-[10px] font-black uppercase px-4 py-2 rounded-lg transition-all"
        >
          {t('claim_reward')}
        </button>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-white/5">
        <div className="flex items-center gap-2 text-zinc-500">
          <Clock size={14} />
          <span className="text-[10px] font-bold uppercase">
            {isLocked ? `${t('unlocks_in')} ${daysLeft} ${t('days')}` : 'Unlocked'}
          </span>
        </div>
        <button 
          onClick={() => withdrawOrder(index)}
          disabled={isLocked}
          className={`text-[10px] font-black uppercase flex items-center gap-1 ${isLocked ? 'text-zinc-700 cursor-not-allowed' : 'text-accent hover:underline'}`}
        >
          {isLocked ? <Lock size={12} /> : <CheckCircle2 size={12} />}
          {t('withdraw_principal')}
        </button>
      </div>
    </div>
  );
}
