'use client';

import Navbar from '@/components/Navbar';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Zap, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <main className="min-h-screen bg-black overflow-hidden relative">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="px-4 py-2 rounded-full glass text-blue-400 text-sm font-bold border border-blue-500/20">
              The Future of On-Chain Payments
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-6xl md:text-8xl font-black tracking-tight"
          >
            Decentralized <br /> 
            <span className="gradient-text">Trust.</span> Simplified.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-xl text-white/50 max-w-2xl mx-auto font-medium"
          >
            Aethyl provides the infrastructure for secure, smart-contract powered escrow. 
            Protect your trades, services, and payments with code.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <Link 
              href="/dashboard"
              className="group bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-bold flex items-center space-x-2 transition-all shadow-2xl shadow-blue-500/30 text-lg"
            >
              <span>Launch Dashboard</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="/docs">
              <button className="px-8 py-4 rounded-2xl glass font-bold hover:bg-white/10 transition-all text-lg border-white/20 w-full sm:w-auto">
                Read Documentation
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
        {[
          { icon: <ShieldCheck className="text-blue-500" size={32} />, title: 'Smart Protection', desc: 'Funds are locked in immutable smart contracts. No middlemen, just math.' },
          { icon: <Zap className="text-purple-500" size={32} />, title: 'Instant Release', desc: 'Condition-based funding ensures you get paid as soon as the work is done.' },
          { icon: <Globe className="text-green-500" size={32} />, title: 'Global Settlement', desc: 'Operate globally with sub-second settlement times and zero cross-border fees.' }
        ].map((feat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="glass p-8 rounded-3xl space-y-4 hover:border-white/30 transition-all"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
              {feat.icon}
            </div>
            <h3 className="text-2xl font-bold text-white">{feat.title}</h3>
            <p className="text-white/40 leading-relaxed font-medium">{feat.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Background Orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -z-10 animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] -z-10" />
    </main>
  );
}
