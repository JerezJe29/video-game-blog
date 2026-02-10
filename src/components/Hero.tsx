import { motion } from 'framer-motion';
import { ChevronRight, Cpu, HardDrive, Database } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full font-mono-header text-xs text-amber-500">
                v2.1.0 // Digital Preservation Initiative
              </span>
            </motion.div>

            <h1 className="font-mono-header text-5xl md:text-6xl font-bold leading-tight">
              <span className="text-gradient-amber">Preserving</span>
              <br />
              <span className="text-white">Digital History</span>
              <br />
              <span className="text-gradient-green">One Cartridge</span>
              <br />
              <span className="text-zinc-400">at a Time</span>
            </h1>

            <p className="text-zinc-400 text-lg max-w-xl leading-relaxed">
              Deep dives into retro hardware, preservation techniques, and the
              technical archaeology of gaming's golden era. Where nostalgia
              meets engineering.
            </p>

            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 bg-amber-500 text-zinc-950 font-mono-header font-semibold rounded flex items-center space-x-2"
              >
                <span>Explore The Log</span>
                <ChevronRight className="w-5 h-5" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 bg-transparent border border-emerald-500/30 text-emerald-400 font-mono-header font-semibold rounded"
              >
                Join Community
              </motion.button>
            </div>

            <div className="flex items-center space-x-6 pt-4">
              {[
                { num: '300+', label: 'Articles Published' },
                { num: '1.2K', label: 'Community Members' },
                { num: '150+', label: 'Systems Documented' },
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="font-mono-header text-2xl font-bold text-amber-500">
                    {stat.num}
                  </div>
                  <div className="text-xs text-zinc-500 font-mono-header">
                    {stat.label}
                  </div>
                  {idx < 2 && <div className="hidden sm:block h-8 w-px bg-zinc-800 absolute ml-6"></div>}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-emerald-500/20 blur-3xl"></div>

            <div className="relative bg-zinc-900/50 border border-zinc-800 rounded-lg p-8 backdrop-blur-sm">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                  <span className="font-mono-header text-sm text-zinc-500">
                    SYSTEM_INFO.dat
                  </span>
                  <div className="flex space-x-1">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="space-y-3"
                >
                  {[
                    { icon: Cpu, label: 'CPU_ARCH', value: 'Motorola 68000 @ 7.67MHz' },
                    { icon: HardDrive, label: 'ROM_SIZE', value: '4MB Max Cartridge' },
                    { icon: Database, label: 'VRAM', value: '64KB Video RAM' },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center space-x-3 p-3 bg-zinc-800/50 rounded border border-zinc-700/50"
                    >
                      <item.icon className="w-5 h-5 text-amber-500" />
                      <div>
                        <div className="font-mono-header text-xs text-zinc-500">
                          {item.label}
                        </div>
                        <div className="font-mono-header text-sm text-zinc-300">
                          {item.value}
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>

                <div className="pt-4 border-t border-zinc-800">
                  <div className="font-mono-header text-xs text-zinc-500 space-y-1">
                    <div className="flex justify-between">
                      <span>&gt; STATUS:</span>
                      <span className="text-emerald-400">PRESERVED</span>
                    </div>
                    <div className="flex justify-between">
                      <span>&gt; CONDITION:</span>
                      <span className="text-amber-500">MINT</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
