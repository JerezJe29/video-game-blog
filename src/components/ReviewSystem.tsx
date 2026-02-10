import { motion } from 'framer-motion';
import {
  Star,
  TrendingUp,
  Package,
  Shield,
  DollarSign,
  Calendar,
} from 'lucide-react';

const pickups = [
  {
    id: 1,
    title: 'Chrono Trigger',
    system: 'SNES',
    image: 'https://images.pexels.com/photos/1438075/pexels-photo-1438075.jpeg',
    condition: 9.5,
    rarity: 'Very Rare',
    rarityColor: 'text-violet-400 border-violet-500/30',
    completeness: 100,
    value: '$325',
    dateAcquired: '2024-02-01',
    notes: 'Complete in box with map and poster. Minimal shelf wear.',
  },
  {
    id: 2,
    title: 'Panzer Dragoon Saga',
    system: 'Saturn',
    image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg',
    condition: 8.5,
    rarity: 'Grail',
    rarityColor: 'text-amber-500 border-amber-500/30',
    completeness: 100,
    value: '$1,200',
    dateAcquired: '2024-01-28',
    notes: '4-disc set complete. One of 30,000 NA copies produced.',
  },
  {
    id: 3,
    title: 'Metal Gear Solid',
    system: 'PS1',
    image: 'https://images.pexels.com/photos/18497434/pexels-photo-18497434.jpeg',
    condition: 9.0,
    rarity: 'Uncommon',
    rarityColor: 'text-emerald-400 border-emerald-500/30',
    completeness: 95,
    value: '$45',
    dateAcquired: '2024-01-25',
    notes: 'Black label. Missing demo disc but otherwise complete.',
  },
  {
    id: 4,
    title: 'Pokemon Crystal',
    system: 'GBC',
    image: 'https://images.pexels.com/photos/371924/pexels-photo-371924.jpeg',
    condition: 8.0,
    rarity: 'Rare',
    rarityColor: 'text-blue-400 border-blue-500/30',
    completeness: 100,
    value: '$180',
    dateAcquired: '2024-01-20',
    notes: 'Authentic cartridge. Battery replaced. Saves confirmed working.',
  },
];

export default function ReviewSystem() {
  return (
    <section id="reviews" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
            <span className="font-mono-header text-sm text-emerald-400">
              COLLECTION_DATABASE
            </span>
          </div>
          <h2 className="font-mono-header text-4xl md:text-5xl font-bold text-white mb-4">
            Recent Pickups
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl">
            Technical analysis and condition reports from the field. Each entry
            includes authenticity verification and market valuation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 mb-12">
          {pickups.map((pickup, index) => (
            <motion.div
              key={pickup.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className={`bg-zinc-900/50 border ${pickup.rarityColor} rounded-lg overflow-hidden hover:shadow-2xl`}
            >
              <div className="grid md:grid-cols-2 gap-6 p-6">
                <div className="relative">
                  <div className="relative h-64 rounded overflow-hidden">
                    <img
                      src={pickup.image}
                      alt={pickup.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent"></div>
                  </div>
                  <div className="absolute top-2 right-2">
                    <div
                      className={`px-3 py-1 bg-zinc-950/80 backdrop-blur-sm border ${pickup.rarityColor} rounded font-mono-header text-xs`}
                    >
                      {pickup.rarity}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-mono-header text-xl font-bold text-white">
                        {pickup.title}
                      </h3>
                      <Package className="w-5 h-5 text-zinc-500" />
                    </div>
                    <div className="font-mono-header text-sm text-amber-500 mb-4">
                      {pickup.system}
                    </div>

                    <div className="space-y-3 mb-4">
                      {[
                        {
                          icon: Star,
                          label: 'Condition',
                          value: `${pickup.condition}/10`,
                        },
                        {
                          icon: Shield,
                          label: 'Completeness',
                          value: `${pickup.completeness}%`,
                        },
                        {
                          icon: DollarSign,
                          label: 'Market Value',
                          value: pickup.value,
                        },
                        {
                          icon: Calendar,
                          label: 'Acquired',
                          value: pickup.dateAcquired,
                        },
                      ].map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between"
                        >
                          <div className="flex items-center space-x-2">
                            <item.icon className="w-4 h-4 text-blue-400" />
                            <span className="font-mono-header text-xs text-zinc-400">
                              {item.label}
                            </span>
                          </div>
                          <span className="font-mono-header text-sm font-bold text-emerald-400">
                            {item.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-zinc-800">
                      <p className="text-xs text-zinc-500 leading-relaxed">
                        {pickup.notes}
                      </p>
                    </div>
                  </div>

                  <button className="mt-4 w-full px-4 py-2 bg-zinc-800 border border-zinc-700 text-zinc-300 font-mono-header text-sm rounded hover:border-amber-500/50 hover:text-amber-500 flex items-center justify-center space-x-2">
                    <TrendingUp className="w-4 h-4" />
                    <span>View Full Analysis</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {[
            {
              icon: Package,
              label: 'Total Collection',
              value: '287',
              sub: 'Authenticated Items',
            },
            {
              icon: TrendingUp,
              label: 'Portfolio Value',
              value: '$42.5K',
              sub: '+18% this quarter',
            },
            {
              icon: Star,
              label: 'Avg Condition',
              value: '8.7',
              sub: 'Out of 10.0',
            },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="p-6 bg-zinc-900/30 border border-zinc-800 rounded-lg"
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className="p-2 bg-amber-500/10 rounded">
                  <stat.icon className="w-5 h-5 text-amber-500" />
                </div>
                <span className="font-mono-header text-sm text-zinc-400">
                  {stat.label}
                </span>
              </div>
              <div className="font-mono-header text-3xl font-bold text-white">
                {stat.value}
              </div>
              <div className="font-mono-header text-xs text-emerald-400 mt-1">
                {stat.sub}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
