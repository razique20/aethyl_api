import { ArrowRight, BookOpen, ShieldCheck, Zap, Terminal, Code2 } from 'lucide-react';
import Link from 'next/link';

export default function DocsIndex() {
  return (
    <div className="space-y-16">
      <header className="mb-20">
        <div className="w-16 h-16 rounded-2xl bg-blue-600/10 flex items-center justify-center border border-blue-500/20 mb-8">
          <BookOpen className="text-blue-500" size={32} />
        </div>
        <h1 className="text-6xl font-black mb-6 tracking-tight">Documentation</h1>
        <p className="text-xl text-white/40 leading-relaxed max-w-2xl font-medium">
          Welcome to the Aethyl API reference. Learn how to manage escrow agreements, track payments, and build trust-less systems with our infrastructure.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[
          { 
            title: 'Introduction', 
            slug: 'introduction', 
            icon: <BookOpen />, 
            color: 'blue', 
            desc: 'Learn about the core concepts of decentralized escrow and Aethyl architecture.' 
          },
          { 
            title: 'Quickstart', 
            slug: 'quickstart', 
            icon: <Zap />, 
            color: 'green', 
            desc: 'Get your local development environment set up and running in minutes.' 
          },
          { 
            title: 'API Reference', 
            slug: 'create-escrow', 
            icon: <Terminal />, 
            color: 'purple', 
            desc: 'Detailed documentation for all our API endpoints and request formats.' 
          },
          { 
            title: 'Security Model', 
            slug: 'smart-contracts', 
            icon: <ShieldCheck />, 
            color: 'red', 
            desc: 'Deep dive into our smart contract logic and security protocols.' 
          }
        ].map((item) => (
          <Link href={`/docs/${item.slug}`} key={item.slug}>
            <div className={`p-8 rounded-3xl glass border-white/5 space-y-4 group hover:border-${item.color}-500/30 transition-all cursor-pointer h-full`}>
              <div className={`w-10 h-10 rounded-xl bg-${item.color}-500/10 flex items-center justify-center border border-${item.color}-500/20 text-${item.color}-500`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="text-sm text-white/40 font-medium leading-relaxed">
                {item.desc}
              </p>
              <div className="flex items-center text-blue-500 text-sm font-bold group-hover:translate-x-1 transition-transform">
                <span>Explore</span>
                <ArrowRight size={16} className="ml-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <section className="p-10 rounded-[40px] bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-white/5 space-y-6">
        <h2 className="text-3xl font-black">Ready to build?</h2>
        <p className="text-white/40 font-medium leading-relaxed max-w-xl">
          Start integrating Aethyl into your e-commerce platform today. Our API is designed to be developer-friendly and highly secure.
        </p>
        <Link 
          href="/docs/quickstart"
          className="inline-flex items-center px-6 py-3 rounded-2xl bg-blue-600 text-white font-bold hover:bg-blue-500 transition-all"
        >
          Check Quickstart Guide
        </Link>
      </section>
    </div>
  );
}
