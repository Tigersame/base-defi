export enum Tab {
  SWAP = 'swap',
  LAUNCH = 'launch',
  EARN = 'earn',
  PORTFOLIO = 'portfolio'
}

export interface Token {
  symbol: string;
  name: string;
  balance: number;
  price: number;
  change24h: number;
  icon: string;
}

export interface NFT {
  id: string;
  name: string;
  collection: string;
  floorPrice: number;
  image: string;
}

export interface DeFiPosition {
  id: string;
  protocol: string;
  pool: string;
  value: number;
  apy: number;
}

export interface Transaction {
  id: string;
  type: 'swap' | 'send' | 'receive' | 'mint';
  asset: string;
  amount: string;
  value: string;
  date: string;
  status: 'completed' | 'pending';
}

export interface ChartDataPoint {
  time: string;
  value: number;
}

export interface Vault {
  id: string;
  name: string;
  protocol: 'Morpho' | 'Aave' | 'Compound';
  apy: number;
  tvl: string;
  risk: 'Low' | 'Medium' | 'High';
}

export interface PortfolioItem {
  name: string;
  value: number;
  allocation: number; // percentage
  color: string;
}