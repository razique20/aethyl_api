'use client';

import { useWeb3 } from '@/lib/Web3Context';
import { Wallet, LogOut } from 'lucide-react';
import Link from 'next/link';


export default function Navbar() {
  const { account, connectWallet, isConnecting } = useWeb3();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex justify-between items-center bg-black border-b border-white/5">

      <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
        <span className="text-xl font-bold tracking-tighter text-white uppercase">Aethyl</span>
      </Link>


      <div className="flex items-center space-x-6">
        <Link href="/dashboard" className="text-sm font-medium text-white/60 hover:text-white transition-colors">Dashboard</Link>
        <Link href="/docs" className="text-sm font-medium text-white/60 hover:text-white transition-colors">API Docs</Link>
      </div>


      <div className="flex items-center space-x-4">
        {account ? (
          <div className="flex items-center space-x-3 bg-white/5 px-4 py-2 rounded-full border border-white/10">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-medium text-white/80">
              {account.slice(0, 6)}...{account.slice(-4)}
            </span>
          </div>
        ) : (
          <button
            onClick={connectWallet}
            disabled={isConnecting}
            className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full font-semibold transition-all duration-200 disabled:opacity-50"
          >
            <Wallet size={18} />
            <span>{isConnecting ? 'Connecting...' : 'Connect Wallet'}</span>
          </button>
        )}
      </div>
    </nav>
  );
}

