import React, { useState } from 'react';
import { Rocket, Sparkles, Upload, Zap, Info, Eye, TrendingUp, Layers, Settings } from 'lucide-react';
import { generateTokenIdea } from '../services/geminiService';

export const TokenLauncher: React.FC = () => {
  const [tokenType, setTokenType] = useState<'standard' | 'bonding'>('standard');
  const [name, setName] = useState('');
  const [ticker, setTicker] = useState('');
  const [supply, setSupply] = useState('1000000000');
  const [decimals, setDecimals] = useState('18');
  
  // Bonding Curve specific state
  const [initialBuy, setInitialBuy] = useState('0');
  const [curveType, setCurveType] = useState('exponential');
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiIdea, setAiIdea] = useState('');

  const handleAiIdea = async () => {
    setIsGenerating(true);
    const idea = await generateTokenIdea();
    setAiIdea(idea);
    setIsGenerating(false);
  };

  const formatSupply = (val: string) => {
    const num = parseFloat(val.replace(/,/g, ''));
    if (isNaN(num)) return val;
    return num.toLocaleString();
  };

  return (
    <div className="space-y-6 pb-24">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-400">
          Token Launcher
        </h2>
        <p className="text-slate-400 text-sm">Deploy on Base. Standard ERC-20 or Bonding Curve.</p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
        
        {/* AI Assistant */}
        <div className="bg-gradient-to-br from-indigo-900/30 to-purple-900/30 border border-indigo-500/30 p-4 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 opacity-10">
            <Sparkles size={64} />
          </div>
          <div className="flex items-start gap-3 relative z-10">
             <div className="bg-indigo-500/20 p-2 rounded-lg text-indigo-300">
               <Zap size={20} className="fill-current" />
             </div>
             <div className="flex-1">
                <h3 className="font-semibold text-indigo-200 text-sm">AI Token Generator</h3>
                <p className="text-xs text-slate-400 mt-1">Stuck? Let Gemini AI create the next 100x memecoin concept for you.</p>
                {aiIdea && (
                  <div className="mt-3 bg-slate-950/80 backdrop-blur-sm p-3 rounded-lg border border-indigo-500/30 text-xs text-indigo-100 font-mono animate-in fade-in slide-in-from-top-2">
                    {aiIdea}
                  </div>
                )}
                <button 
                  onClick={handleAiIdea}
                  disabled={isGenerating}
                  className="mt-3 text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-full transition-all flex items-center gap-2 font-medium"
                >
                  <Sparkles size={12} />
                  {isGenerating ? 'Dreaming...' : 'Generate Concept'}
                </button>
             </div>
          </div>
        </div>

        {/* Live Preview Card */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 relative overflow-hidden group">
           <div className="absolute top-2 right-2 flex items-center gap-1 text-[10px] text-slate-500 bg-slate-900 px-2 py-1 rounded-full">
             <Eye size={10} /> Preview
           </div>
           <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                {name ? name.charAt(0).toUpperCase() : '?'}
              </div>
              <div>
                <div className="text-white font-bold">{name || 'Token Name'}</div>
                <div className="text-slate-500 text-xs">{ticker || 'TICKER'} • {tokenType === 'bonding' ? 'Bonding Curve' : 'Fixed Supply'}</div>
              </div>
           </div>
        </div>

        {/* Launch Type Selector */}
        <div className="flex p-1 bg-slate-950 rounded-xl border border-slate-800">
          <button
            onClick={() => setTokenType('standard')}
            className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all flex items-center justify-center gap-2 ${
              tokenType === 'standard' ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Layers size={16} /> Standard
          </button>
          <button
            onClick={() => setTokenType('bonding')}
            className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all flex items-center justify-center gap-2 ${
              tokenType === 'bonding' ? 'bg-gradient-to-r from-pink-500/20 to-orange-500/20 text-orange-200 border border-orange-500/30' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <TrendingUp size={16} /> Bonding Curve
          </button>
        </div>

        {/* Configuration Form */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-slate-400 text-xs font-bold uppercase tracking-wider mb-1.5 ml-1">Token Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:border-pink-500 outline-none transition-colors"
                placeholder="e.g. Base Cat"
              />
            </div>

            <div className="col-span-1">
              <label className="block text-slate-400 text-xs font-bold uppercase tracking-wider mb-1.5 ml-1">Symbol</label>
              <input 
                type="text" 
                value={ticker}
                onChange={(e) => setTicker(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:border-pink-500 outline-none transition-colors uppercase"
                placeholder="BCAT"
              />
            </div>

            {tokenType === 'standard' ? (
              <>
                <div className="col-span-1">
                  <label className="block text-slate-400 text-xs font-bold uppercase tracking-wider mb-1.5 ml-1">Decimals</label>
                  <input 
                    type="number" 
                    value={decimals}
                    onChange={(e) => setDecimals(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:border-pink-500 outline-none transition-colors"
                    placeholder="18"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-slate-400 text-xs font-bold uppercase tracking-wider mb-1.5 ml-1">Total Supply</label>
                  <input 
                    type="text" 
                    value={supply}
                    onChange={(e) => setSupply(e.target.value)} 
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:border-pink-500 outline-none transition-colors font-mono"
                    placeholder="1,000,000,000"
                  />
                  <div className="text-right text-[10px] text-slate-500 mt-1">
                     Formatted: {formatSupply(supply)}
                  </div>
                </div>
              </>
            ) : (
              <>
                 <div className="col-span-1">
                   <label className="block text-slate-400 text-xs font-bold uppercase tracking-wider mb-1.5 ml-1">Initial Buy (ETH)</label>
                   <input 
                     type="number" 
                     value={initialBuy}
                     onChange={(e) => setInitialBuy(e.target.value)}
                     className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-white focus:border-pink-500 outline-none transition-colors"
                     placeholder="0.0"
                   />
                 </div>
                 <div className="col-span-2">
                   <label className="block text-slate-400 text-xs font-bold uppercase tracking-wider mb-1.5 ml-1">Curve Configuration</label>
                   <div className="grid grid-cols-2 gap-2">
                      <button 
                        onClick={() => setCurveType('linear')}
                        className={`p-3 rounded-xl border text-xs font-medium transition-all ${curveType === 'linear' ? 'bg-pink-500/20 border-pink-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-400'}`}
                      >
                        Linear
                      </button>
                      <button 
                        onClick={() => setCurveType('exponential')}
                        className={`p-3 rounded-xl border text-xs font-medium transition-all ${curveType === 'exponential' ? 'bg-pink-500/20 border-pink-500 text-white' : 'bg-slate-950 border-slate-800 text-slate-400'}`}
                      >
                        Exponential
                      </button>
                   </div>
                 </div>
              </>
            )}
          </div>

          <div>
            <label className="block text-slate-400 text-xs font-bold uppercase tracking-wider mb-1.5 ml-1">Token Logo</label>
            <div className="w-full h-24 bg-slate-950 border-2 border-dashed border-slate-800 rounded-xl flex flex-col items-center justify-center text-slate-500 cursor-pointer hover:border-pink-500/50 hover:bg-slate-900 transition-all group">
               <Upload size={20} className="mb-2 opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-transform"/>
               <span className="text-xs group-hover:text-pink-400">Upload Image</span>
            </div>
          </div>

          {tokenType === 'standard' ? (
            <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-3 flex gap-2">
               <Info className="text-slate-400 shrink-0 mt-0.5" size={16} />
               <p className="text-xs text-slate-400 leading-relaxed">
                  Deploying will create a standard ERC-20 contract. You will receive 100% of the supply. Liquidity must be added manually.
               </p>
            </div>
          ) : (
             <div className="bg-gradient-to-br from-pink-900/20 to-orange-900/20 border border-orange-500/30 rounded-xl p-4">
                <h4 className="text-orange-300 text-sm font-bold mb-1 flex items-center gap-2">
                    <TrendingUp size={14} /> What is a Bonding Curve?
                </h4>
                <p className="text-xs text-orange-200/70 leading-relaxed">
                    Tokens are minted algorithmically as users buy. Price increases {curveType === 'exponential' ? 'rapidly' : 'steadily'} with demand. 
                    When the market cap hits the target (e.g. $69k), liquidity is automatically migrated to Uniswap and burned. Rug-proof and fair launch.
                </p>
             </div>
          )}

          <button className="w-full bg-gradient-to-r from-pink-600 to-orange-600 hover:from-pink-500 hover:to-orange-500 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-orange-900/20 mt-2 active:scale-95 transition-all">
            <Rocket size={20} className="animate-pulse" />
            Launch {tokenType === 'bonding' ? 'on Curve' : 'Token'}
          </button>
        </div>
      </div>
    </div>
  );
};