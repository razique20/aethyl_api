'use client';

import { useState } from 'react';
import { X, Plus, ExternalLink } from 'lucide-react';
import { ethers } from 'ethers';
import { useWeb3 } from '@/lib/Web3Context';
import { ESCROW_ABI, ESCROW_CONTRACT_ADDRESS } from '@/lib/constants';

interface CreateEscrowModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

export default function CreateEscrowModal({ onClose, onSuccess }: CreateEscrowModalProps) {
  const { signer, account } = useWeb3();
  const [formData, setFormData] = useState({
    payee: '',
    amount: '',
  });
  const [loading, setLoading] = useState(false);
  const [txHash, setTxHash] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!signer || !account) return;
    setLoading(true);

    try {
      const contract = new ethers.Contract(ESCROW_CONTRACT_ADDRESS, ESCROW_ABI, signer);
      
      // 1. Create on blockchain
      const tx = await contract.createEscrow(account, formData.payee);
      setTxHash(tx.hash);
      const receipt = await tx.wait();

      // 2. Extract escrowId from event
      const event = receipt.logs.find((log: any) => {
        try {
          const parsed = contract.interface.parseLog(log);
          return parsed?.name === 'EscrowCreated';
        } catch (e) { return false; }
      });
      
      if (!event) throw new Error("Could not find EscrowCreated event");
      const parsedLog = contract.interface.parseLog(event);
      const escrowId = parsedLog?.args[0].toString();

      // 3. Save to backend
      await fetch('/api/escrow/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          payer: account,
          payee: formData.payee,
          amount: formData.amount,
          escrowId,
          txHash: receipt.hash,
        }),
      });

      onSuccess();
      onClose();
    } catch (error: any) {
      console.error('Create escrow failed:', error);
      alert(`Failed to create escrow: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="glass rounded-3xl w-full max-w-md p-8 relative shadow-2xl border-white/20">
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        <h2 className="text-2xl font-bold mb-6 gradient-text">New Escrow</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white/60">Payee Address</label>
            <input
              required
              type="text"
              placeholder="0x..."
              value={formData.payee}
              onChange={(e) => setFormData({ ...formData, payee: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all font-mono text-sm"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white/60">Amount (ETH)</label>
            <input
              required
              type="number"
              step="0.001"
              placeholder="0.05"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-blue-500/20 disabled:opacity-50 flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Creating on Chain...</span>
              </>
            ) : (
              <>
                <Plus size={20} />
                <span>Create Escrow</span>
              </>
            )}
          </button>

          {txHash && (
             <div className="text-center pt-2">
               <a 
                href={`https://sepolia.etherscan.io/tx/${txHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-400 hover:text-blue-300 flex items-center justify-center space-x-1"
               >
                 <span>View Transaction</span>
                 <ExternalLink size={12} />
               </a>
             </div>
          )}
        </form>
      </div>
    </div>
  );
}
