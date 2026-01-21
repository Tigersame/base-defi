import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';
import { PORTFOLIO_DATA, TOKENS, NFTS, DEFI_POSITIONS, TRANSACTIONS } from '../constants';
import { Wallet, ArrowUpRight, ArrowDownLeft, TrendingUp, TrendingDown, Layers, Image as ImageIcon, Box, History, Repeat, Plus } from 'lucide-react';

export const Portfolio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tokens' | 'nfts' | 'defi' | 'history'>('tokens');
  const totalValue = PORTFOLIO_DATA.reduce((acc, item) => acc + item.value, 0);

  return (
    <div className="space-y-6 pb-24">
      
      {/* Total Balance Card */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-900 to-slate-900 p-6 rounded-3xl border border-blue-800/30 shadow-2xl">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
        
        <div className="relative z-10">
          <span className="text-blue-200 text-sm font-medium flex items-center gap-2 opacity-80">
            <Wallet size={16} /> Net Worth
          </span>
          <h1 className="text-4xl font-bold text-white mt-2 tracking-tight">
            ${totalValue.toLocaleString()}
          </h1>
          <div className="flex items-center gap-3 mt-3">
             <div className="bg-green-500/20 text-green-400 text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-1">
               <TrendingUp size={12} /> +5.24%
             </div>
             <span className="text-slate-400 text-xs font-medium">+$245.20 (24h)</span>
          </div>
        </div>
      </div>

      {/* Allocation Chart */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
        <div className="flex justify-between items-center mb-4">
           <h3 className="font-bold text-slate-200 flex items-center gap-2">
             <Layers size={16} className="text-purple-400"/> Allocation
           </h3>
           <span className="text-xs text-slate-500 bg-slate-950 px-2 py-1 rounded">By Chain: Base</span>
        </div>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={PORTFOLIO_DATA}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={70}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {PORTFOLIO_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <RechartsTooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff' }}
                itemStyle={{ color: '#fff' }}
                formatter={(value: number) => `$${value.toLocaleString()}`}
              />
              <Legend 
                verticalAlign="middle" 
                align="right"
                layout="vertical"
                iconType="circle" 
                wrapperStyle={{ fontSize: '12px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Asset Tabs */}
      <div className="flex p-1 bg-slate-900 rounded-xl border border-slate-800 overflow-x-auto">
        {(['tokens', 'nfts', 'defi', 'history'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 px-3 text-sm font-medium rounded-lg transition-all capitalize flex items-center justify-center gap-2 min-w-[70px] ${
              activeTab === tab 
                ? 'bg-slate-800 text-white shadow-sm' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab === 'tokens' && <Wallet size={14} />}
            {tab === 'nfts' && <ImageIcon size={14} />}
            {tab === 'defi' && <Box size={14} />}
            {tab === 'history' && <History size={14} />}
            <span className="hidden sm:inline">{tab === 'defi' ? 'DeFi' : tab}</span>
            <span className="sm:hidden">{tab === 'defi' ? 'DeFi' : tab.charAt(0).toUpperCase() + tab.slice(1)}</span>
          </button>
        ))}
      </div>

      {/* Lists */}
      <div className="space-y-3 min-h-[200px]">
        
        {/* TOKENS LIST */}
        {activeTab === 'tokens' && (
          <>
            <div className="flex justify-between px-2 text-xs text-slate-500 font-medium">
               <span>Asset</span>
               <span>Value / 24h</span>
            </div>
            {TOKENS.map((token) => (
              <div key={token.symbol} className="flex justify-between items-center bg-slate-900/50 p-4 rounded-xl border border-slate-800/50 hover:bg-slate-800/50 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3">
                  <span className="text-2xl group-hover:scale-110 transition-transform">{token.icon}</span>
                  <div>
                    <div className="font-bold text-white text-sm">{token.symbol}</div>
                    <div className="text-xs text-slate-500">{token.balance.toLocaleString()} Tokens</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-white text-sm">${(token.balance * token.price).toLocaleString(undefined, { maximumFractionDigits: 2 })}</div>
                  <div className={`text-xs font-medium flex items-center justify-end gap-1 ${token.change24h >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {token.change24h >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                    {Math.abs(token.change24h)}%
                  </div>
                </div>
              </div>
            ))}
          </>
        )}

        {/* NFTS LIST */}
        {activeTab === 'nfts' && (
          <>
             <div className="flex justify-between px-2 text-xs text-slate-500 font-medium">
               <span>Collection</span>
               <span>Floor</span>
            </div>
            {NFTS.map((nft) => (
              <div key={nft.id} className="flex items-center gap-3 bg-slate-900/50 p-3 rounded-xl border border-slate-800/50">
                <img src={nft.image} alt={nft.name} className="w-12 h-12 rounded-lg object-cover bg-slate-800" />
                <div className="flex-1">
                   <div className="font-bold text-white text-sm">{nft.name}</div>
                   <div className="text-xs text-slate-500">{nft.collection}</div>
                </div>
                <div className="text-right">
                   <div className="text-white text-sm font-bold">{nft.floorPrice} ETH</div>
                   <div className="text-xs text-slate-500">Floor</div>
                </div>
              </div>
            ))}
          </>
        )}

        {/* DEFI LIST */}
        {activeTab === 'defi' && (
          <>
            <div className="flex justify-between px-2 text-xs text-slate-500 font-medium">
               <span>Pool</span>
               <span>Value / APY</span>
            </div>
            {DEFI_POSITIONS.map((pos) => (
              <div key={pos.id} className="flex justify-between items-center bg-slate-900/50 p-4 rounded-xl border border-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-500/20 p-2 rounded-lg text-blue-400">
                    <Box size={18} />
                  </div>
                  <div>
                    <div className="font-bold text-white text-sm">{pos.protocol}</div>
                    <div className="text-xs text-slate-500">{pos.pool}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-white text-sm">${pos.value.toLocaleString()}</div>
                  <div className="text-xs text-green-400 font-medium">{pos.apy}% APY</div>
                </div>
              </div>
            ))}
          </>
        )}

        {/* HISTORY LIST */}
        {activeTab === 'history' && (
          <>
            <div className="flex justify-between px-2 text-xs text-slate-500 font-medium">
               <span>Activity</span>
               <span>Value</span>
            </div>
            {TRANSACTIONS.map((tx) => (
              <div key={tx.id} className="flex justify-between items-center bg-slate-900/50 p-4 rounded-xl border border-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-full ${
                    tx.type === 'receive' ? 'bg-green-500/10 text-green-500' :
                    tx.type === 'send' ? 'bg-red-500/10 text-red-500' :
                    tx.type === 'mint' ? 'bg-purple-500/10 text-purple-500' :
                    'bg-blue-500/10 text-blue-500'
                  }`}>
                    {tx.type === 'receive' && <ArrowDownLeft size={16} />}
                    {tx.type === 'send' && <ArrowUpRight size={16} />}
                    {tx.type === 'swap' && <Repeat size={16} />}
                    {tx.type === 'mint' && <Plus size={16} />}
                  </div>
                  <div>
                    <div className="font-bold text-white text-sm capitalize">{tx.type}</div>
                    <div className="text-xs text-slate-500">{tx.asset} • {tx.date}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-white text-sm">{tx.value}</div>
                  <div className={`text-xs capitalize ${tx.status === 'completed' ? 'text-slate-500' : 'text-yellow-500'}`}>
                    {tx.status}
                  </div>
                </div>
              </div>
            ))}
          </>
        )}
      </div>

    </div>
  );
};