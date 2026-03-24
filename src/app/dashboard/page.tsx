'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import EscrowCard from '@/components/EscrowCard';
import CreateEscrowModal from '@/components/CreateEscrowModal';
import { useWeb3 } from '@/lib/Web3Context';
import { Plus, Filter, LayoutGrid, List } from 'lucide-react';

export default function Dashboard() {
  const { account } = useWeb3();
  const [escrows, setEscrows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState('All');

  const fetchEscrows = async () => {
    try {
      const res = await fetch('/api/escrow');
      const data = await res.json();
      if (data.success) {
        setEscrows(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch escrows:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEscrows();
  }, []);

  const filteredEscrows = filter === 'All' 
    ? escrows 
    : escrows.filter(e => e.status === filter);

  return (
    <main className="min-h-screen pt-24 pb-12 px-6 md:px-12 max-w-7xl mx-auto">
      <Navbar />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-extrabold mb-2 tracking-tight">
            Dashboard
          </h1>
          <p className="text-white/50 font-medium">
            Manage your decentralized escrow agreements.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
            {['All', 'Created', 'Funded', 'Released', 'Refunded'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                  filter === f ? 'bg-blue-600 text-white shadow-lg' : 'text-white/40 hover:text-white/70'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-2 bg-white text-black hover:bg-white/90 px-5 py-2.5 rounded-xl font-bold transition-all shadow-xl shadow-white/10"
          >
            <Plus size={20} />
            <span>New Escrow</span>
          </button>
        </div>
      </div>

      {!account ? (
        <div className="glass rounded-3xl p-12 text-center flex flex-col items-center justify-center space-y-6">
          <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
            <LayoutGrid size={40} className="text-blue-500" />
          </div>
          <div className="max-w-md">
            <h2 className="text-2xl font-bold mb-2">Connect your wallet</h2>
            <p className="text-white/40">
              Please connect your MetaMask wallet to view and manage your escrow transactions.
            </p>
          </div>
        </div>
      ) : loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
          {[1, 2, 3].map(i => (
            <div key={i} className="glass rounded-2xl h-64 bg-white/5" />
          ))}
        </div>
      ) : filteredEscrows.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEscrows.map((escrow) => (
            <EscrowCard 
              key={escrow._id} 
              escrow={escrow} 
              onUpdate={fetchEscrows} 
            />
          ))}
        </div>
      ) : (
        <div className="glass rounded-3xl p-20 text-center flex flex-col items-center justify-center space-y-4">
          <h2 className="text-xl font-bold text-white/70">No escrows found</h2>
          <p className="text-white/30">Start by creating a new escrow agreement.</p>
        </div>
      )}

      {isModalOpen && (
        <CreateEscrowModal 
          onClose={() => setIsModalOpen(false)} 
          onSuccess={fetchEscrows} 
        />
      )}
    </main>
  );
}
