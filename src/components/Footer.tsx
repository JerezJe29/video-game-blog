import { Github, Twitter, Youtube, Mail, Terminal } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Terminal className="w-5 h-5 text-amber-500" />
              <span className="font-mono-header text-lg font-bold text-amber-500">
                Cartridge<span className="text-emerald-400">&</span>Code
              </span>
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed mb-4">
              Preserving digital history through technical analysis, restoration
              guides, and market insights. Join us in documenting gaming's
              golden era.
            </p>
            <div className="flex items-center space-x-4">
              {[
                { icon: Twitter, label: 'Twitter' },
                { icon: Github, label: 'GitHub' },
                { icon: Youtube, label: 'YouTube' },
                { icon: Mail, label: 'Email' },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="text-zinc-500 hover:text-amber-500 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono-header text-sm font-bold text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2 font-mono-header text-sm text-zinc-400">
              {['The Log', 'Reviews', 'Market Watch', 'Archive'].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-amber-500 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono-header text-sm font-bold text-white mb-4">
              Resources
            </h3>
            <ul className="space-y-2 font-mono-header text-sm text-zinc-400">
              {[
                'Restoration Guides',
                'Authentication Tips',
                'Price Database',
                'Community Forum',
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-amber-500 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between">
          <p className="font-mono-header text-xs text-zinc-500 mb-4 md:mb-0">
            &copy; 2024 Cartridge & Code. All ROM dumps preserved legally.
          </p>
          <div className="flex items-center space-x-6 font-mono-header text-xs text-zinc-500">
            {['Privacy Policy', 'Terms of Service', 'Contact'].map((item) => (
              <a
                key={item}
                href="#"
                className="hover:text-amber-500 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-zinc-800">
          <div className="font-mono-header text-xs text-zinc-600 space-y-1">
            {[
              { label: 'SYSTEM_STATUS', value: 'OPERATIONAL', color: 'text-emerald-400' },
              { label: 'BUILD_VERSION', value: 'v2.1.0-stable', color: 'text-amber-500' },
              { label: 'LAST_UPDATE', value: '2024.02.09', color: 'text-blue-400' },
            ].map((item, idx) => (
              <div key={idx} className="flex justify-between">
                <span>&gt; {item.label}:</span>
                <span className={item.color}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
