import React from 'react';
import { TrendingUp, ShieldCheck, ExternalLink } from 'lucide-react';
import { VAULTS } from '../constants';

export const Earn: React.FC = () => {
  return (
    <div className="space-y-6 pb-24">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-white">Earn Yield</h2>
          <p className="text-slate-400 text-sm">Curated Morpho Vaults on Base</p>
        </div>
      </div>

      <div className="grid gap-4">
        {VAULTS.map((vault) => (
          <div key={vault.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg relative overflow-hidden group hover:border-slate-700 transition-colors cursor-pointer">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-blue-600/20 transition-all"></div>
            
            <div className="flex justify-between items-start mb-4 relative z-10">
               <div>
                  <h3 className="font-bold text-lg text-white">{vault.name}</h3>
                  <span className="text-xs text-slate-500 uppercase tracking-wider bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                    {vault.protocol}
                  </span>
               </div>
               <div className="text-right">
                  <div className="text-green-400 font-bold text-xl flex items-center gap-1 justify-end">
                     {vault.apy}% <TrendingUp size={14} />
                  </div>
                  <span className="text-xs text-slate-500">Net APY</span>
               </div>
            </div>

            <div className="flex justify-between items-center text-sm relative z-10">
              <div>
                <span className="text-slate-500 block text-xs">TVL</span>
                <span className="text-slate-200">{vault.tvl}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-xs">Risk</span>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                  vault.risk === 'Low' ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'
                }`}>
                  {vault.risk}
                </span>
              </div>
              <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                Supply
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800 flex items-start gap-3">
         <ShieldCheck className="text-slate-400 shrink-0 mt-1" size={20} />
         <div>
            <h4 className="text-sm font-medium text-slate-200">Security Note</h4>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              These vaults are aggregated from Morpho Blue. Yields are variable. 
              Smart contract risk applies. Always do your own research.
            </p>
         </div>
      </div>
    </div>
  );
};