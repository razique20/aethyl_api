import Link from 'next/link';
import { MessageCircle, Code, Users, Mail, Globe, Shield } from 'lucide-react';


export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 py-20 px-6 md:px-12 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6 col-span-1 md:col-span-1">
          <span className="text-2xl font-black uppercase tracking-tighter text-white">Aethyl</span>
          <p className="text-white/40 text-sm leading-relaxed font-medium">
            Building the decentralized infrastructure for the next generation of global commerce and trust-less agreements.
          </p>
          <div className="flex space-x-4">
            <MessageCircle className="text-white/20 hover:text-blue-400 transition-colors cursor-pointer" size={20} />
            <Code className="text-white/20 hover:text-white transition-colors cursor-pointer" size={20} />
            <Users className="text-white/20 hover:text-blue-600 transition-colors cursor-pointer" size={20} />
          </div>

        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Product</h4>
          <ul className="space-y-4 text-sm text-white/40 font-medium">
            <li><Link href="/dashboard" className="hover:text-white transition-colors">Escrow Dashboard</Link></li>
            <li><Link href="/docs" className="hover:text-white transition-colors">API Docs</Link></li>
            <li className="hover:text-white transition-colors cursor-pointer">Live Explorer</li>
            <li className="hover:text-white transition-colors cursor-pointer">Security Audits</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-sm text-white/40 font-medium">
            <li className="hover:text-white transition-colors cursor-pointer">About Us</li>
            <li className="hover:text-white transition-colors cursor-pointer">Careers</li>
            <li className="hover:text-white transition-colors cursor-pointer">Press Kit</li>
            <li className="hover:text-white transition-colors cursor-pointer">Legal</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Community</h4>
          <ul className="space-y-4 text-sm text-white/40 font-medium">
            <li className="hover:text-white transition-colors cursor-pointer">Discord</li>
            <li className="hover:text-white transition-colors cursor-pointer">Telegram</li>
            <li className="hover:text-white transition-colors cursor-pointer">Governance</li>
            <li className="hover:text-white transition-colors cursor-pointer">Grants</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center space-x-2 text-white/20 text-xs font-bold uppercase tracking-widest">
          <Shield size={14} />
          <span>SOC2 Type II Certified</span>
        </div>
        
        <p className="text-white/20 text-xs font-bold uppercase tracking-widest">
          &copy; 2026 Aethyl Inc. All rights reserved.
        </p>

        <div className="flex space-x-8 text-white/20 text-xs font-bold uppercase tracking-widest">
          <span className="hover:text-white cursor-pointer transition-all">Privacy</span>
          <span className="hover:text-white cursor-pointer transition-all">Terms</span>
          <span className="hover:text-white cursor-pointer transition-all">Cookies</span>
        </div>
      </div>
    </footer>
  );
}
