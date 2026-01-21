import React, { useEffect, useState } from 'react';
import sdk from '@farcaster/miniapp-sdk';
import { Home, Rocket, PieChart, Coins } from 'lucide-react';
import { Tab } from './types';
import { Swap } from './components/Swap';
import { TokenLauncher } from './components/TokenLauncher';
import { Earn } from './components/Earn';
import { Portfolio } from './components/Portfolio';
import { WalletConnect } from './components/WalletConnect';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.SWAP);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const init = async () => {
      // Initialize Farcaster Mini App SDK
      // This tells the Farcaster client (e.g. Warpcast) to hide the splash screen
      try {
        await sdk.actions.ready();
        setIsReady(true);
      } catch (e) {
        console.error("Failed to init Farcaster SDK:", e);
        // Fallback for development in browser
        setIsReady(true);
      }
    };
    init();
  }, []);

  if (!isReady) return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-slate-500">Loading Base DeFi...</div>;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/30">
      
      {/* Top Navigation / Header */}
      <header className="sticky top-0 z-20 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
           <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white">
             B
           </div>
           <span className="font-bold text-lg tracking-tight">Prime</span>
        </div>
        <WalletConnect />
      </header>

      {/* Main Content Area */}
      <main className="p-4 max-w-lg mx-auto min-h-[85vh]">
        {activeTab === Tab.SWAP && <Swap />}
        {activeTab === Tab.LAUNCH && <TokenLauncher />}
        {activeTab === Tab.EARN && <Earn />}
        {activeTab === Tab.PORTFOLIO && <Portfolio />}
      </main>

      {/* Bottom Tab Navigation (Mobile First) */}
      <nav className="fixed bottom-0 left-0 w-full bg-slate-950/90 backdrop-blur-lg border-t border-slate-800 z-30 pb-[env(safe-area-inset-bottom)]">
        <div className="max-w-lg mx-auto flex justify-around items-center p-2">
          <button 
            onClick={() => setActiveTab(Tab.SWAP)}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${activeTab === Tab.SWAP ? 'text-blue-500' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <Home size={20} strokeWidth={activeTab === Tab.SWAP ? 2.5 : 2} />
            <span className="text-[10px] font-medium">Swap</span>
          </button>

          <button 
            onClick={() => setActiveTab(Tab.LAUNCH)}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${activeTab === Tab.LAUNCH ? 'text-pink-500' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <Rocket size={20} strokeWidth={activeTab === Tab.LAUNCH ? 2.5 : 2} />
            <span className="text-[10px] font-medium">Launch</span>
          </button>

          <button 
            onClick={() => setActiveTab(Tab.EARN)}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${activeTab === Tab.EARN ? 'text-green-500' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <Coins size={20} strokeWidth={activeTab === Tab.EARN ? 2.5 : 2} />
            <span className="text-[10px] font-medium">Earn</span>
          </button>

          <button 
            onClick={() => setActiveTab(Tab.PORTFOLIO)}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all ${activeTab === Tab.PORTFOLIO ? 'text-purple-500' : 'text-slate-500 hover:text-slate-300'}`}
          >
            <PieChart size={20} strokeWidth={activeTab === Tab.PORTFOLIO ? 2.5 : 2} />
            <span className="text-[10px] font-medium">Portfolio</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default App;