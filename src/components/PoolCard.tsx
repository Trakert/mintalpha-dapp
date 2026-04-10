import React from 'react';
import { ExternalLink, ArrowUpRight, Droplets } from 'lucide-react';
import { Pool } from '@/types';
import { cn } from '@/lib/utils';

interface PoolCardProps {
  pool: Pool;
}

export const PoolCard: React.FC<PoolCardProps> = ({ pool }) => {
  return (
    <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group flex flex-col">
      <div className="p-6 flex-1">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-3">
              <img 
                src={pool.token0Icon} 
                alt={pool.token0} 
                className="w-10 h-10 rounded-full border-2 border-zinc-900 bg-zinc-800"
                referrerPolicy="no-referrer"
              />
              <img 
                src={pool.token1Icon} 
                alt={pool.token1} 
                className="w-10 h-10 rounded-full border-2 border-zinc-900 bg-zinc-800"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">{pool.name}</h3>
              <span className="text-xs text-zinc-500 uppercase tracking-wider font-semibold">V3 Pool • 0.3% Fee</span>
            </div>
          </div>
          <button className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-500 hover:text-zinc-100 transition-all">
            <ExternalLink size={18} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-zinc-800/30 rounded-xl p-3 border border-zinc-800/50">
            <p className="text-xs text-zinc-500 font-medium mb-1">APR</p>
            <p className="text-xl font-bold text-emerald-400">{pool.apr}%</p>
          </div>
          <div className="bg-zinc-800/30 rounded-xl p-3 border border-zinc-800/50">
            <p className="text-xs text-zinc-500 font-medium mb-1">TVL</p>
            <p className="text-xl font-bold text-white">${(pool.tvl / 1000000).toFixed(1)}M</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500">24h Volume</span>
            <span className="text-zinc-300 font-medium">${(pool.volume24h / 1000).toFixed(1)}K</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500">My Liquidity</span>
            <span className="text-zinc-300 font-medium">{pool.myLiquidity ? `$${pool.myLiquidity}` : '—'}</span>
          </div>
        </div>
      </div>

      <div className="p-4 bg-zinc-800/20 border-t border-zinc-800/50 flex gap-2">
        <button className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 text-sm">
          <Droplets size={16} />
          Add Liquidity
        </button>
        <button className="px-4 bg-zinc-800 hover:bg-zinc-700 text-white font-bold py-2.5 rounded-xl transition-all flex items-center justify-center text-sm">
          <ArrowUpRight size={16} />
        </button>
      </div>
    </div>
  );
}
