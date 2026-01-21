import React, { useState } from 'react';
import { Wallet } from 'lucide-react';

export const WalletConnect: React.FC = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [address] = useState('0x71C...9A21');

  const handleConnect = () => {
    // In a real app, this would use useConnect from wagmi or OnchainKit
    setIsConnected(!isConnected);
  };

  return (
    <button
      onClick={handleConnect}
      className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all ${
        isConnected 
          ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' 
          : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20'
      }`}
    >
      <Wallet size={16} />
      <span>{isConnected ? address : 'Connect Wallet'}</span>
    </button>
  );
};