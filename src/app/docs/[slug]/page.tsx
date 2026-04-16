import { endpoints } from '../layout';
import { docsContent } from '@/lib/docsContent';
import { Send, Terminal, CheckCircle2, BookOpen, ShieldCheck, Zap } from 'lucide-react';
import { notFound } from 'next/navigation';

export default async function DocsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  // Check if it's an endpoint
  const endpoint = endpoints.find(e => e.slug === slug);
  
  // Check if it's static content
  const content = docsContent[slug as keyof typeof docsContent];

  if (!endpoint && !content) {
    notFound();
  }

  if (content) {
    return (
      <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <header>
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 mb-6 text-blue-500">
             {slug === 'quickstart' ? <Zap size={24} /> : slug === 'smart-contracts' ? <ShieldCheck size={24} /> : <BookOpen size={24} />}
          </div>
          <h1 className="text-5xl font-black mb-6 tracking-tight">{content.title}</h1>
          <p className="text-xl text-white/50 leading-relaxed font-medium">
            {content.description}
          </p>
        </header>

        <article className="prose prose-invert max-w-none">
          <div className="text-white/40 leading-relaxed font-medium space-y-8 whitespace-pre-line">
            {content.content}
          </div>
        </article>

        <div className="pt-12 border-t border-white/5">
          <p className="text-sm text-white/20 font-medium">
            Next: <span className="text-blue-500 cursor-pointer">Explore API Reference</span>
          </p>
        </div>
      </div>
    );
  }

  if (endpoint) {
    return (
      <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <header>
          <div className="flex items-center space-x-3 mb-4">
            <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
              endpoint.method === 'GET' ? 'bg-green-500/10 text-green-400' : 'bg-blue-500/10 text-blue-400'
            }`}>
              {endpoint.method}
            </span>
            <code className="text-xl font-mono text-white tracking-tight">{endpoint.path}</code>
          </div>
          <h1 className="text-5xl font-black mb-6 tracking-tight">{endpoint.title}</h1>
          <p className="text-xl text-white/50 leading-relaxed font-medium">
            {endpoint.description}
          </p>
        </header>

        <section>
          <h3 className="text-lg font-bold mb-4">Implementation Details</h3>
          <p className="text-white/40 leading-relaxed font-medium">
            {endpoint.details}
          </p>
        </section>

        {endpoint.payload && (
          <section className="space-y-4">
            <h4 className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] flex items-center space-x-2">
              <Send size={12} />
              <span>Expected Request Body</span>
            </h4>
            <div className="bg-white/[0.02] rounded-2xl p-6 font-mono text-xs text-blue-200/80 border border-white/5 leading-relaxed">
              <pre>{JSON.stringify(endpoint.payload, null, 2)}</pre>
            </div>
          </section>
        )}

        <section className="space-y-6">
          <h4 className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] flex items-center space-x-2">
            <CheckCircle2 size={12} />
            <span>Responses</span>
          </h4>
          <div className="space-y-4">
            {endpoint.responses.map((res, idx) => (
              <div key={idx} className="flex items-start space-x-4 p-4 rounded-xl border border-white/5 bg-white/[0.01]">
                <span className={`font-mono text-sm ${res.status >= 400 ? 'text-red-400' : 'text-green-400'}`}>
                  {res.status}
                </span>
                <p className="text-sm text-white/50 font-medium">{res.description}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="pt-12 border-t border-white/5">
          <p className="text-sm text-white/20 font-medium">
            Need help? <span className="text-blue-500 cursor-pointer">Contact our developer support team</span>.
          </p>
        </div>
      </div>
    );
  }
}
