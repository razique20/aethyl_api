import Navbar from '@/components/Navbar';
import Link from 'next/link';
import { Send, Terminal, Shield, RefreshCw } from 'lucide-react';

export const endpoints = [
  {
    slug: 'create-escrow',
    method: 'POST',
    path: '/api/escrow/create',
    title: 'Create Escrow',
    description: 'Initializes a new escrow record in the database after the smart contract has been called on-chain.',
    details: 'This endpoint stores the metadata for a newly created escrow. It links the blockchain escrow ID with the payer and payee details for quick indexing and dashboard display.',
    payload: {
      payer: '0x123... (Wallet address of the payer)',
      payee: '0x456... (Wallet address of the payee)',
      amount: '0.1 (Amount in ETH)',
      escrowId: '12 (ID returned by the smart contract)',
      txHash: '0xabc... (Transaction hash of the creation)'
    },
    responses: [
      { status: 201, description: 'Escrow created successfully.' },
      { status: 400, description: 'Missing required fields or invalid addresses.' }
    ]
  },
  {
    slug: 'fund-escrow',
    method: 'POST',
    path: '/api/escrow/fund',
    title: 'Fund Escrow',
    description: 'Updates the escrow status to "Funded" after a successful transaction.',
    details: 'Call this endpoint after the payer has sent funds to the escrow contract. It updates the internal state to reflect that the agreement is now active and funded.',
    payload: {
      id: 'backend_mongodb_id',
      escrowId: '12',
      txHash: '0xdef...'
    },
    responses: [
      { status: 200, description: 'Status updated to Funded.' },
      { status: 404, description: 'Escrow not found in database.' }
    ]
  },
  {
    slug: 'release-funds',
    method: 'POST',
    path: '/api/escrow/release',
    title: 'Release Funds',
    description: 'Marks an escrow as released and updates the transaction hash.',
    details: 'This should be called when the payer approves the work and the funds are released on-chain. This completes the primary escrow flow.',
    payload: {
      id: 'backend_mongodb_id',
      txHash: '0xghi...'
    },
    responses: [
      { status: 200, description: 'Funds released and status updated.' }
    ]
  },
  {
    slug: 'refund-escrow',
    method: 'POST',
    path: '/api/escrow/refund',
    title: 'Refund Escrow',
    description: 'Marks an escrow as refunded after funds are returned to the payer.',
    details: 'Used when an agreement is cancelled or a dispute is resolved in favor of the payer.',
    payload: {
      id: 'backend_mongodb_id',
      txHash: '0xjkl...'
    },
    responses: [
      { status: 200, description: 'Escrow marked as Refunded.' }
    ]
  },
  {
    slug: 'get-escrow',
    method: 'GET',
    path: '/api/escrow/:id',
    title: 'Get Escrow Details',
    description: 'Retrieves all data for a specific escrow record.',
    details: 'Fetches the current status, addresses, and transaction history for a single agreement.',
    responses: [
      { status: 200, description: 'Returns the full escrow object.' },
      { status: 404, description: 'Escrow ID not found.' }
    ]
  }
];

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      
      <div className="flex max-w-[1440px] mx-auto pt-20 min-h-screen">

        {/* Sidebar */}
        <aside className="w-72 sticky top-32 self-start h-[calc(100vh-160px)] overflow-y-auto border-r border-white/5 p-8 hidden lg:block">
          <nav className="space-y-8">
            <div>
              <h4 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-4">Endpoints</h4>
              <ul className="space-y-2">
                {endpoints.map((e) => (
                  <li key={e.slug}>
                    <Link 
                      href={`/docs/${e.slug}`}
                      className="text-sm font-medium text-white/50 hover:text-white transition-all block py-1.5 px-3 rounded-lg hover:bg-white/5"
                    >
                      {e.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-4">Getting Started</h4>
              <ul className="space-y-2 px-3">
                <li className="text-xs font-medium text-white/40 hover:text-white transition-colors cursor-pointer">Quickstart</li>
                <li className="text-xs font-medium text-white/40 hover:text-white transition-colors cursor-pointer">Contract Addresses</li>
              </ul>
            </div>
          </nav>
        </aside>

        {/* Dynamic Content */}
        <div className="flex-1 p-8 md:p-16 max-w-4xl pb-32">
          {children}
        </div>
      </div>
    </main>
  );
}
