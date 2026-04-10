export interface Pool {
  id: string;
  name: string;
  token0: string;
  token1: string;
  token0Icon: string;
  token1Icon: string;
  apr: number;
  tvl: number;
  volume24h: number;
  myLiquidity?: number;
  status: 'active' | 'closed';
}

export interface GlobalStats {
  totalTvl: number;
  totalVolume24h: number;
  totalPools: number;
  activeUsers: number;
}
