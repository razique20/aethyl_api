'use client';

import { useState } from 'react';
import { Shield, Clock, CheckCircle2, XCircle, ArrowRight, ExternalLink } from 'lucide-react';
import { ethers } from 'ethers';
import { useWeb3 } from '@/lib/Web3Context';
import { ESCROW_ABI, ESCROW_CONTRACT_ADDRESS } from '@/lib/constants';

interface EscrowCardProps {
  escrow: {
    _id: string;
    escrowId?: string;
    payer: string;
    payee: string;
    amount: string;
    status: string;
    txHash?: string;
  };
  onUpdate: () => void;
}

export default function EscrowCard({ escrow, onUpdate }: EscrowCardProps) {
  const { signer, account } = useWeb3();
  const [loading, setLoading] = useState(false);

  const isPayer = account?.toLowerCase() === escrow.payer.toLowerCase();
  const isPayee = account?.toLowerCase() === escrow.payee.toLowerCase();

  const handleAction = async (action: 'fund' | 'release' | 'refund') => {
    if (!signer) return;
    setLoading(true);

    try {
      const contract = new ethers.Contract(ESCROW_CONTRACT_ADDRESS, ESCROW_ABI, signer);
      let tx;

      if (action === 'fund') {
        const val = ethers.parseEther(escrow.amount);
        tx = await contract.fundEscrow(escrow.escrowId, { value: val });
      } else if (action === 'release') {
        tx = await contract.releaseFunds(escrow.escrowId);
      } else if (action === 'refund') {
        tx = await contract.refund(escrow.escrowId);
      }

      const receipt = await tx.wait();
      
      // Update backend
      await fetch(`/api/escrow/${action}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: escrow._id,
          escrowId: escrow.escrowId, // only needed for fund if it wasn't set yet, but here we assume it's set
          txHash: receipt.hash,
        }),
      });

      onUpdate();
    } catch (error: any) {
      console.error(`${action} failed:`, error);
      alert(`${action} failed: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Created': return <Clock className="text-blue-400" size={20} />;
      case 'Funded': return <Shield className="text-yellow-400" size={20} />;
      case 'Released': return <CheckCircle2 className="text-green-400" size={20} />;
      case 'Refunded': return <XCircle className="text-red-400" size={20} />;
      default: return null;
    }
  };

  return (
    <div className="glass rounded-2xl p-6 space-y-4 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10">
      <div className="flex justify-between items-start">
        <div className="flex items-center space-x-2">
          {getStatusIcon(escrow.status)}
          <span className={`text-sm font-semibold px-2 py-0.5 rounded-full ${
            escrow.status === 'Funded' ? 'bg-yellow-400/10 text-yellow-400' :
            escrow.status === 'Released' ? 'bg-green-400/10 text-green-400' :
            escrow.status === 'Refunded' ? 'bg-red-400/10 text-red-400' :
            'bg-blue-400/10 text-blue-400'
          }`}>
            {escrow.status}
          </span>
        </div>
        <div className="text-xl font-bold text-white">{escrow.amount} ETH</div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-white/50">Payer</span>
          <span className="text-white/80 font-mono">{escrow.payer.slice(0, 6)}...{escrow.payer.slice(-4)}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-white/50">Payee</span>
          <span className="text-white/80 font-mono">{escrow.payee.slice(0, 6)}...{escrow.payee.slice(-4)}</span>
        </div>
      </div>

      <div className="pt-4 border-t border-white/5 flex flex-wrap gap-2">
        {escrow.status === 'Created' && isPayer && (
          <button
            onClick={() => handleAction('fund')}
            disabled={loading}
            className="flex-1 bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 rounded-xl transition-all disabled:opacity-50"
          >
            {loading ? 'Funding...' : 'Fund Escrow'}
          </button>
        )}
        {escrow.status === 'Funded' && isPayer && (
          <button
            onClick={() => handleAction('release')}
            disabled={loading}
            className="flex-1 bg-green-600 hover:bg-green-500 text-white font-bold py-2 rounded-xl transition-all disabled:opacity-50"
          >
            {loading ? 'Releasing...' : 'Release Funds'}
          </button>
        )}
        {escrow.status === 'Funded' && (isPayer || isPayee) && (
          <button
            onClick={() => handleAction('refund')}
            disabled={loading}
            className="flex-1 bg-red-600/20 hover:bg-red-600/40 text-red-400 font-bold py-2 rounded-xl border border-red-500/30 transition-all disabled:opacity-50"
          >
            {loading ? 'Refunding...' : 'Refund'}
          </button>
        )}
      </div>

      {escrow.txHash && (
        <a
          href={`https://sepolia.etherscan.io/tx/${escrow.txHash}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center space-x-1 text-xs text-white/30 hover:text-white/60 transition-colors pt-2"
        >
          <span>View on Etherscan</span>
          <ExternalLink size={12} />
        </a>
      )}
    </div>
  );
}
