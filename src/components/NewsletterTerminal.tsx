import { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Send, CheckCircle2 } from 'lucide-react';

export default function NewsletterTerminal() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [output, setOutput] = useState<string[]>([
    '> NEWSLETTER_TERMINAL v2.1.0',
    '> Ready to accept input...',
    '> Type your email and press ENTER or click EXECUTE',
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || status === 'loading') return;

    setStatus('loading');
    setOutput((prev) => [
      ...prev,
      `> execute_subscribe --email="${email}"`,
      '> Initializing connection...',
      '> Validating input...',
    ]);

    setTimeout(() => {
      setOutput((prev) => [
        ...prev,
        '> Email validation: PASSED',
        '> Database connection: ESTABLISHED',
        '> Subscription status: ACTIVE',
        `> [SUCCESS] Welcome to the archive, ${email.split('@')[0]}!`,
        '> You will receive weekly tech deep dives and market updates.',
        '> ',
        '> Ready for next command...',
      ]);
      setStatus('success');
      setEmail('');
    }, 2000);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-zinc-900/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center space-x-3 mb-6">
            <Terminal className="w-6 h-6 text-emerald-400" />
            <span className="font-mono-header text-sm text-emerald-400">
              NEWSLETTER_SYSTEM.exe
            </span>
          </div>

          <h2 className="font-mono-header text-3xl md:text-4xl font-bold text-white mb-4">
            Join the Digital Archive
          </h2>
          <p className="text-zinc-400 text-lg mb-8">
            Weekly technical deep dives, market analysis, and preservation
            guides delivered straight to your inbox.
          </p>

          <div className="bg-zinc-950 border border-zinc-800 rounded-lg overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 bg-zinc-900 border-b border-zinc-800">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              </div>
              <span className="font-mono-header text-xs text-zinc-500">
                terminal.sh
              </span>
            </div>

            <div className="p-6">
              <div className="bg-black rounded border border-zinc-800 p-4 mb-4 h-64 overflow-y-auto font-mono-header text-sm">
                {output.map((line, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className={`mb-1 ${
                      line.includes('SUCCESS')
                        ? 'text-emerald-400'
                        : line.includes('ERROR')
                          ? 'text-red-400'
                          : line.startsWith('>')
                            ? 'text-amber-500'
                            : 'text-zinc-500'
                    }`}
                  >
                    {line}
                  </motion.div>
                ))}
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="inline-block w-2 h-4 bg-emerald-400 ml-1"
                />
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center space-x-2">
                  <span className="font-mono-header text-emerald-400">&gt;</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your.email@domain.com"
                    className="flex-1 bg-zinc-900 border border-zinc-700 rounded px-4 py-3 font-mono-header text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50"
                    disabled={status === 'loading'}
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    type="submit"
                    disabled={status === 'loading'}
                    className="px-6 py-3 bg-emerald-500 text-zinc-950 font-mono-header font-semibold rounded hover:bg-emerald-400 flex items-center space-x-2 disabled:opacity-50"
                  >
                    {status === 'loading' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin"></div>
                        <span>EXECUTING...</span>
                      </>
                    ) : status === 'success' ? (
                      <>
                        <CheckCircle2 className="w-5 h-5" />
                        <span>SUBSCRIBED</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>EXECUTE</span>
                      </>
                    )}
                  </motion.button>
                </div>

                <div className="flex flex-wrap gap-2 font-mono-header text-xs text-zinc-500">
                  <span className="px-2 py-1 bg-zinc-800 rounded">
                    --weekly-digest
                  </span>
                  <span className="px-2 py-1 bg-zinc-800 rounded">
                    --no-spam
                  </span>
                  <span className="px-2 py-1 bg-zinc-800 rounded">
                    --unsubscribe-anytime
                  </span>
                </div>
              </form>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            {[
              { num: '5.2K', label: 'Subscribers' },
              { num: '98%', label: 'Open Rate' },
              { num: 'Weekly', label: 'Frequency' },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="p-4 bg-zinc-900/50 border border-zinc-800 rounded"
              >
                <div className="font-mono-header text-2xl font-bold text-amber-500 mb-1">
                  {stat.num}
                </div>
                <div className="font-mono-header text-xs text-zinc-500">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
