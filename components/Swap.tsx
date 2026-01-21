import React, { useState } from 'react';
import { Settings, ArrowDown, Activity, RefreshCw, Clock } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MOCK_CHART_DATA, TOKENS } from '../constants';
import { Token } from '../types';

export const Swap: React.FC = () => {
  const [isProMode, setIsProMode] = useState(false);
  const [inputAmount, setInputAmount] = useState('');
  const [slippage, setSlippage] = useState('0.5');
  const [deadline, setDeadline] = useState('20');
  const [showSettings, setShowSettings] = useState(false);
  
  const fromToken: Token = TOKENS[0]; // ETH
  const toToken: Token = TOKENS[2];   // DEGEN

  const handlePercentage = (percent: number) => {
    setInputAmount((fromToken.balance * percent).toFixed(4));
  };

  return (
    <div className="space-y-4 pb-24">
      {/* Header / Mode Toggle */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
          Swap
        </h2>
        <button
          onClick={() => setIsProMode(!isProMode)}
          className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium transition-colors ${
            isProMode ? 'bg-purple-500 text-white' : 'bg-slate-800 text-slate-400'
          }`}
        >
          <Activity size={14} />
          {isProMode ? 'Pro' : 'Lite'}
        </button>
      </div>

      {/* Pro Mode: Chart */}
      {isProMode && (
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-4 h-72 shadow-inner mb-4">
          <div className="flex justify-between items-center mb-4 border-b border-slate-800 pb-2">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                <span className="text-xl">{fromToken.icon}</span>
                <span className="text-xl">{toToken.icon}</span>
              </div>
              <div>
                <span className="text-lg font-bold text-white block leading-none">ETH / DEGEN</span>
                <span className="text-green-400 text-xs font-mono">+2.5%</span>
              </div>
            </div>
            <div className="flex gap-1 bg-slate-950 p-1 rounded-lg text-xs font-medium">
              {['1H', '4H', '1D', '1W'].map((tf) => (
                <button key={tf} className={`px-2 py-1 rounded ${tf === '1D' ? 'bg-slate-800 text-white' : 'text-slate-500 hover:text-slate-300'}`}>
                  {tf}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height="80%">
            <AreaChart data={MOCK_CHART_DATA}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="time" hide />
              <YAxis domain={['auto', 'auto']} orientation="right" tick={{fontSize: 10, fill: '#64748b'}} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }}
                itemStyle={{ color: '#a78bfa' }}
              />
              <Area type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Swap Interface */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-3xl shadow-xl relative">
        
        {/* Settings Modal (Inline) */}
        {showSettings && (
          <div className="absolute top-14 right-4 bg-slate-800 p-4 rounded-xl border border-slate-700 z-20 w-64 shadow-2xl">
            <div className="mb-4">
              <h4 className="text-sm font-semibold text-slate-300 mb-2">Slippage Tolerance</h4>
              <div className="flex gap-2 mb-2">
                {['0.1', '0.5', '1.0'].map((val) => (
                  <button
                    key={val}
                    onClick={() => setSlippage(val)}
                    className={`flex-1 py-1.5 text-xs rounded-lg font-medium transition-colors ${
                      slippage === val ? 'bg-blue-600 text-white' : 'bg-slate-700 text-slate-400 hover:bg-slate-600'
                    }`}
                  >
                    {val}%
                  </button>
                ))}
              </div>
              <div className="relative">
                 <span className="absolute right-3 top-1.5 text-xs text-slate-500">%</span>
                 <input 
                   type="number" 
                   className="w-full bg-slate-950 border border-slate-700 rounded-lg p-1.5 pr-6 text-sm text-right text-white outline-none focus:border-blue-500"
                   placeholder="Custom"
                 />
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-1">
                 <Clock size={12} /> Transaction Deadline
              </h4>
              <div className="relative">
                 <span className="absolute right-3 top-1.5 text-xs text-slate-500">min</span>
                 <input 
                   type="number" 
                   value={deadline}
                   onChange={(e) => setDeadline(e.target.value)}
                   className="w-full bg-slate-950 border border-slate-700 rounded-lg p-1.5 pr-8 text-sm text-right text-white outline-none focus:border-blue-500"
                 />
              </div>
            </div>
          </div>
        )}

        {/* From Input */}
        <div className="bg-slate-950 p-4 rounded-2xl mb-1 border border-slate-800/50 focus-within:border-blue-500/50 transition-colors">
          <div className="flex justify-between text-slate-400 text-sm mb-2">
            <span>You pay</span>
            <div className="flex items-center gap-1 cursor-pointer hover:text-blue-400 transition-colors bg-slate-900 px-2 py-0.5 rounded-md" onClick={() => setShowSettings(!showSettings)}>
               <Settings size={12} />
               <span className="text-xs">{slippage}%</span>
            </div>
          </div>
          <div className="flex justify-between items-center mb-2">
            <input
              type="number"
              value={inputAmount}
              onChange={(e) => setInputAmount(e.target.value)}
              placeholder="0"
              className="bg-transparent text-3xl font-bold text-white outline-none w-2/3"
            />
            <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-xl transition-colors border border-slate-700">
              <span className="text-xl">{fromToken.icon}</span>
              <span className="font-bold text-lg">{fromToken.symbol}</span>
            </button>
          </div>
          <div className="flex justify-between items-center text-sm">
            <div className="text-slate-500">
              ${inputAmount ? (parseFloat(inputAmount) * fromToken.price).toFixed(2) : '0.00'}
            </div>
            <div className="flex gap-2">
              <span className="text-slate-500">Bal: {fromToken.balance}</span>
              <div className="flex gap-1">
                <button onClick={() => handlePercentage(0.5)} className="text-xs text-blue-400 bg-blue-500/10 px-2 rounded hover:bg-blue-500/20">50%</button>
                <button onClick={() => handlePercentage(1)} className="text-xs text-blue-400 bg-blue-500/10 px-2 rounded hover:bg-blue-500/20">Max</button>
              </div>
            </div>
          </div>
        </div>

        {/* Switcher */}
        <div className="relative h-2 z-10">
          <div className="absolute left-1/2 -translate-x-1/2 -top-4 bg-slate-900 border-4 border-slate-950 p-1.5 rounded-xl cursor-pointer hover:rotate-180 transition-transform shadow-lg group">
            <ArrowDown size={16} className="text-slate-400 group-hover:text-blue-400" />
          </div>
        </div>

        {/* To Input */}
        <div className="bg-slate-950 p-4 rounded-2xl mt-1 border border-slate-800/50">
          <div className="flex justify-between text-slate-400 text-sm mb-2">
            <span>You receive</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <input
              type="number"
              readOnly
              value={inputAmount ? (parseFloat(inputAmount) * (fromToken.price / toToken.price)).toFixed(2) : ''}
              placeholder="0"
              className="bg-transparent text-3xl font-bold text-white outline-none w-2/3"
            />
            <button className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-xl transition-colors border border-slate-700">
              <span className="text-xl">{toToken.icon}</span>
              <span className="font-bold text-lg">{toToken.symbol}</span>
            </button>
          </div>
          <div className="flex justify-between items-center text-sm">
             <div className="text-slate-500">
                ${inputAmount ? (parseFloat(inputAmount) * fromToken.price).toFixed(2) : '0.00'}
             </div>
             <div className="text-slate-500 text-right">
               Bal: {toToken.balance}
             </div>
          </div>
        </div>

        {/* Action Button */}
        <button className="w-full mt-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold py-4 rounded-2xl text-lg transition-all shadow-lg shadow-blue-900/20 active:scale-95 flex items-center justify-center gap-2">
          {inputAmount ? 'Swap' : 'Enter Amount'}
        </button>
      </div>
      
      {/* Route Info */}
      {inputAmount && (
        <div className="bg-slate-900/50 rounded-xl p-3 text-xs text-slate-400 flex justify-between items-center border border-slate-800">
           <span className="flex items-center gap-2"><RefreshCw size={12}/> Best Route</span>
           <span className="text-slate-300 font-medium">ETH &gt; Uniswap V3 &gt; DEGEN</span>
        </div>
      )}
    </div>
  );
};