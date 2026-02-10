import { Terminal, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <Terminal className="w-6 h-6 text-amber-500" />
            <span className="font-mono-header text-xl font-bold text-amber-500">
              &gt;_Cartridge<span className="text-emerald-400">&</span>Code
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {['The Log', 'Reviews', 'Market Watch', 'Archive'].map((item) => (
              <a
                key={item}
                href="#"
                className="font-mono-header text-sm text-zinc-400 hover:text-amber-500 transition-colors"
              >
                {item}
              </a>
            ))}
            <button className="px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded font-mono-header text-sm text-amber-500 hover:bg-amber-500/20">
              Subscribe
            </button>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-zinc-400 hover:text-amber-500"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-zinc-900/95 backdrop-blur-xl border-t border-zinc-800"
          >
            <div className="px-4 py-4 space-y-3">
              {['The Log', 'Reviews', 'Market Watch', 'Archive'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="block font-mono-header text-sm text-zinc-400 hover:text-amber-500"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
