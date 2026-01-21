import { ChartDataPoint, Token, Vault, PortfolioItem, NFT, DeFiPosition, Transaction } from './types';

export const MOCK_CHART_DATA: ChartDataPoint[] = [
  { time: '10:00', value: 2400 },
  { time: '11:00', value: 2420 },
  { time: '12:00', value: 2390 },
  { time: '13:00', value: 2450 },
  { time: '14:00', value: 2480 },
  { time: '15:00', value: 2500 },
  { time: '16:00', value: 2490 },
  { time: '17:00', value: 2550 },
];

export const TOKENS: Token[] = [
  { symbol: 'ETH', name: 'Ethereum', balance: 1.45, price: 2550.00, change24h: 2.5, icon: '🔷' },
  { symbol: 'USDC', name: 'USD Coin', balance: 500.00, price: 1.00, change24h: 0.01, icon: '💵' },
  { symbol: 'DEGEN', name: 'Degen', balance: 50000, price: 0.02, change24h: 12.4, icon: '🎩' },
  { symbol: 'BRETT', name: 'Brett', balance: 1200, price: 0.08, change24h: -5.2, icon: '🐸' },
];

export const NFTS: NFT[] = [
  { id: '1', name: 'Based Punk #420', collection: 'Based Punks', floorPrice: 0.45, image: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=150&h=150&fit=crop' },
  { id: '2', name: 'Tiny Cat #88', collection: 'Tiny Based', floorPrice: 0.12, image: 'https://images.unsplash.com/photo-1637858868799-7f26a0640eb6?w=150&h=150&fit=crop' }
];

export const DEFI_POSITIONS: DeFiPosition[] = [
  { id: '1', protocol: 'Aerodrome', pool: 'WETH-USDC', value: 540.20, apy: 42.5 },
  { id: '2', protocol: 'Morpho', pool: 'USDC Vault', value: 359.80, apy: 12.5 }
];

export const TRANSACTIONS: Transaction[] = [
  { id: '1', type: 'swap', asset: 'ETH > DEGEN', amount: '0.1 ETH', value: '$250.00', date: '2 hrs ago', status: 'completed' },
  { id: '2', type: 'receive', asset: 'USDC', amount: '500.00', value: '$500.00', date: '5 hrs ago', status: 'completed' },
  { id: '3', type: 'mint', asset: 'Based Punk', amount: '1', value: '0.05 ETH', date: '1 day ago', status: 'completed' },
  { id: '4', type: 'send', asset: 'BRETT', amount: '5000', value: '$400.00', date: '2 days ago', status: 'completed' }
];

export const VAULTS: Vault[] = [
  { id: '1', name: 'USDC Vault (Morpho)', protocol: 'Morpho', apy: 12.5, tvl: '$45M', risk: 'Low' },
  { id: '2', name: 'ETH Supply', protocol: 'Morpho', apy: 4.2, tvl: '$120M', risk: 'Low' },
  { id: '3', name: 'DEGEN Leverage', protocol: 'Aave', apy: 24.0, tvl: '$5M', risk: 'High' },
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  { name: 'ETH', value: 4000, allocation: 45, color: '#627EEA' },
  { name: 'USDC', value: 2500, allocation: 28, color: '#2775CA' },
  { name: 'NFTs', value: 1500, allocation: 17, color: '#F2994A' },
  { name: 'DeFi', value: 900, allocation: 10, color: '#219653' },
];