import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  Wallet, 
  TrendingUp, 
  ArrowRightLeft, 
  X,
  Send
} from 'lucide-react';
import { useStaking } from '@/lib/useStaking';
import { motion, AnimatePresence } from 'motion/react';
import { useI18n } from '@/lib/i18n';
import { useWriteContract } from 'wagmi';
import { parseUnits } from 'viem';
import { USDT_ADDRESS_BSC, ERC20_ABI, STAKING_CONTRACT_ADDRESS } from '@/lib/constants';

export default function StakingCard() {
  const { t } = useI18n();
  const { 
    isConnected, 
    usdtBalance, 
    stake 
  } = useStaking();
  
  const { writeContractAsync } = useWriteContract();
  
  const [amount, setAmount] = useState('');
  const [duration, setDuration] = useState(60);
  const [loading, setLoading] = useState(false);
  const [showTransfer, setShowTransfer] = useState(false);

  const [transferAmount, setTransferAmount] = useState('');
  const [transferTo] = useState(STAKING_CONTRACT_ADDRESS);

  const durations = [60, 65, 70, 75];

  const handleStake = async () => {
    if (!amount || isNaN(Number(amount))) return;
    try {
      setLoading(true);
      await stake(amount, duration);
      setAmount('');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleTransfer = async () => {
    if (!transferAmount || !transferTo || !isConnected) return;
    try {
      setLoading(true);
      await writeContractAsync({
        address: USDT_ADDRESS_BSC as `0x${string}`,
        abi: ERC20_ABI,
        functionName: 'transfer',
        args: [transferTo as `0x${string}`, parseUnits(transferAmount, 18)],
      });
      setShowTransfer(false);
      setTransferAmount('');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Balance Card */}
      <div className="glass-card-bright p-6 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 blur-3xl -mr-16 -mt-16 rounded-full group-hover:bg-accent/40 transition-all duration-700"></div>
        
        <div className="flex items-center justify-between mb-8 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center border border-accent/20">
              <Wallet className="text-accent" size={24} />
            </div>
            <div>
              <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">{t('balance')}</p>
              <h2 className="text-2xl font-black text-white">{usdtBalance} <span className="text-sm text-zinc-500 font-medium">USDT</span></h2>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 relative z-10">
          <button 
            disabled={!isConnected}
            className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 py-3 rounded-2xl text-sm font-bold transition-all disabled:opacity-50"
          >
            <ArrowUpRight size={18} className="text-emerald-400" />
            {t('withdraw')}
          </button>
          <button 
            onClick={() => setShowTransfer(true)}
            disabled={!isConnected}
            className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 py-3 rounded-2xl text-sm font-bold transition-all disabled:opacity-50"
          >
            <ArrowRightLeft size={18} className="text-accent" />
            {t('transfer')}
          </button>
        </div>
      </div>

      {/* Staking Box */}
      <div className="glass-card-bright p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-blue-500" size={18} />
            </div>
            <h3 className="text-lg font-bold text-white">{t('roi')}</h3>
          </div>
          <span className="text-2xl font-black text-emerald-400">10.0%</span>
        </div>

        <div className="space-y-6">
          {/* Duration Selector */}
          <div>
            <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest mb-3">{t('duration')}</p>
            <div className="grid grid-cols-4 gap-2">
              {durations.map((d) => (
                <button
                  key={d}
                  onClick={() => setDuration(d)}
                  className={`py-3 rounded-xl text-xs font-bold transition-all ${duration === d ? 'bg-accent text-white' : 'bg-white/5 text-zinc-500 hover:bg-white/10'}`}
                >
                  {d} {t('days')}
                </button>
              ))}
            </div>
          </div>

          {/* Amount Input */}
          <div className="relative">
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="input-field"
            />
            <div className="absolute right-6 top-1/2 -translate-y-1/2 text-sm font-bold text-zinc-500">
              USDT
            </div>
          </div>

          <button
            onClick={handleStake}
            disabled={loading || !isConnected || !amount}
            className="btn-primary w-full flex items-center justify-center gap-3 disabled:opacity-50"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                <TrendingUp size={20} />
                {t('stake')}
              </>
            )}
          </button>
        </div>
      </div>

      {/* Transfer Modal Overly */}
      <AnimatePresence>
        {showTransfer && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-background/80 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card-bright w-full max-w-sm p-6 space-y-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">{t('transfer')}</h3>
                <button onClick={() => setShowTransfer(false)} className="text-zinc-500 hover:text-white"><X size={24} /></button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold text-zinc-500 uppercase mb-1 block">To Address</label>
                  <input 
                    type="text"
                    value={transferTo}
                    readOnly
                    className="input-field text-sm font-medium py-3 opacity-60 cursor-not-allowed"
                    placeholder="0x..."
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-zinc-500 uppercase mb-1 block">Amount (USDT)</label>
                  <input 
                    type="number"
                    value={transferAmount}
                    onChange={(e) => setTransferAmount(e.target.value)}
                    className="input-field text-sm font-medium py-3"
                    placeholder="0.00"
                  />
                </div>
              </div>

              <button 
                onClick={handleTransfer}
                disabled={loading || !isConnected}
                className="btn-primary w-full flex items-center justify-center gap-2 py-3"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <Send size={18} />
                    {t('deposit_now')}
                  </>
                )}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
