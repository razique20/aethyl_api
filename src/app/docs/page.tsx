import { ArrowRight, BookOpen, ShieldCheck, Zap } from 'lucide-react';
import Link from 'next/link';

export default function DocsIndex() {
  return (
    <div className="space-y-12">
      <header className="mb-20">
        <div className="w-16 h-16 rounded-2xl bg-blue-600/10 flex items-center justify-center border border-blue-500/20 mb-8">
          <BookOpen className="text-blue-500" size={32} />
        </div>
        <h1 className="text-6xl font-black mb-6 tracking-tight underline decoration-blue-500 decoration-8 underline-offset-8">Documentation</h1>
        <p className="text-xl text-white/40 leading-relaxed max-w-2xl font-medium">
          Welcome to the Aethyl API reference. Learn how to manage escrow agreements, track payments, and build trust-less systems with our infrastructure.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-8 rounded-3xl glass border-white/5 space-y-4 group hover:border-blue-500/30 transition-all cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center border border-green-500/20 text-green-500">
            <Zap size={20} />
          </div>
          <h3 className="text-xl font-bold">Quickstart Guide</h3>
          <p className="text-sm text-white/40 font-medium leading-relaxed">
            Get up and running in less than 5 minutes with our step-by-step guide.
          </p>
          <div className="flex items-center text-blue-500 text-sm font-bold group-hover:translate-x-1 transition-transform">
            <span>Get Started</span>
            <ArrowRight size={16} className="ml-1" />
          </div>
        </div>

        <div className="p-8 rounded-3xl glass border-white/5 space-y-4 group hover:border-purple-500/30 transition-all cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20 text-purple-500">
            <ShieldCheck size={20} />
          </div>
          <h3 className="text-xl font-bold">Smart Contract Security</h3>
          <p className="text-sm text-white/40 font-medium leading-relaxed">
            Learn about our security measures and audited smart contract architecture.
          </p>
          <div className="flex items-center text-blue-500 text-sm font-bold group-hover:translate-x-1 transition-transform">
            <span>Learn More</span>
            <ArrowRight size={16} className="ml-1" />
          </div>
        </div>
      </div>
    </div>
  );
}
