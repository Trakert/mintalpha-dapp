import React from 'react';
import { TrendingUp, Users, Database, Activity, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  icon: React.ElementType;
  color: string;
}

const StatCard = ({ label, value, change, icon: Icon, color }: StatCardProps) => (
  <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-2xl p-6 hover:border-zinc-700/50 transition-all group">
    <div className="flex items-start justify-between mb-4">
      <div className={cn("p-3 rounded-xl", color)}>
        <Icon size={24} className="text-white" />
      </div>
      {change && (
        <span className="text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-lg">
          {change}
        </span>
      )}
    </div>
    <h3 className="text-zinc-400 text-sm font-medium mb-1">{label}</h3>
    <p className="text-2xl font-bold tracking-tight text-white">{value}</p>
  </div>
);

export default function StatsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
      <StatCard 
        label="Total Value Locked" 
        value="$124,562,890" 
        change="+2.4%" 
        icon={Database} 
        color="bg-blue-600" 
      />
      <StatCard 
        label="24h Volume" 
        value="$12,450,200" 
        change="+12.1%" 
        icon={TrendingUp} 
        color="bg-purple-600" 
      />
      <StatCard 
        label="Active Pools" 
        value="1,240" 
        icon={Layers} 
        color="bg-emerald-600" 
      />
      <StatCard 
        label="Total Users" 
        value="45,200" 
        change="+5.2%" 
        icon={Users} 
        color="bg-orange-600" 
      />
    </div>
  );
}
