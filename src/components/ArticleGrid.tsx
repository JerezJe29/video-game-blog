import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowUpRight } from 'lucide-react';

const articles = [
  {
    id: 1,
    title: 'Restoring the DMG-01: A Technical Deep Dive',
    excerpt:
      'Complete teardown and restoration guide for the original Game Boy. From shell restoration to screen polarizer replacement.',
    tag: 'Hardware',
    tagBg: 'bg-amber-500/10 border-amber-500/30 text-amber-500',
    date: '2024-02-08',
    readTime: '12 min',
    image: 'https://images.pexels.com/photos/371924/pexels-photo-371924.jpeg',
  },
  {
    id: 2,
    title: 'Why Earthbound is Worth the Hunt',
    excerpt:
      'A deep analysis of the rarest SNES title and what makes it a collector\'s grail. Market trends and authentication tips.',
    tag: 'Collecting',
    tagBg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
    date: '2024-02-05',
    readTime: '8 min',
    image: 'https://images.pexels.com/photos/1438075/pexels-photo-1438075.jpeg',
  },
  {
    id: 3,
    title: 'The Hidden Geometry of PS1 Textures',
    excerpt:
      'Understanding texture warping and affine mapping in early 3D hardware. Why PS1 games look the way they do.',
    tag: 'Dev Log',
    tagBg: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
    date: '2024-02-01',
    readTime: '15 min',
    image: 'https://images.pexels.com/photos/18497434/pexels-photo-18497434.jpeg',
  },
  {
    id: 4,
    title: 'Market Watch: Saturn Prices Skyrocket',
    excerpt:
      'Q1 2024 price analysis shows unprecedented demand for Sega Saturn titles. What\'s driving the surge.',
    tag: 'Market',
    tagBg: 'bg-violet-500/10 border-violet-500/30 text-violet-400',
    date: '2024-01-28',
    readTime: '6 min',
    image: 'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg',
  },
  {
    id: 5,
    title: 'Deconstructing the NES Lockout Chip',
    excerpt:
      'How the 10NES system worked and why region locking became a cat-and-mouse game between Nintendo and third parties.',
    tag: 'Hardware',
    tagBg: 'bg-amber-500/10 border-amber-500/30 text-amber-500',
    date: '2024-01-25',
    readTime: '10 min',
    image: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg',
  },
  {
    id: 6,
    title: 'Genesis Does: A Blast Processing Retrospective',
    excerpt:
      'Was blast processing real or marketing hype? Technical analysis of the Sega Genesis\'s actual capabilities.',
    tag: 'Dev Log',
    tagBg: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
    date: '2024-01-20',
    readTime: '11 min',
    image: 'https://images.pexels.com/photos/4842491/pexels-photo-4842491.jpeg',
  },
];

export default function ArticleGrid() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section id="log" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
            <span className="font-mono-header text-sm text-amber-500">
              LATEST_ENTRIES
            </span>
          </div>
          <h2 className="font-mono-header text-4xl md:text-5xl font-bold text-white mb-4">
            The Log
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl">
            Technical deep dives, restoration guides, and market analysis from
            the frontlines of retro game preservation.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {articles.map((article) => (
            <motion.article
              key={article.id}
              variants={item}
              whileHover={{ y: -8 }}
              className="group bg-zinc-900/50 border border-zinc-800 rounded-lg overflow-hidden hover:border-amber-500/50 cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span
                    className={`px-3 py-1 rounded font-mono-header text-xs border ${article.tagBg}`}
                  >
                    {article.tag}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-mono-header text-xl font-bold text-white mb-3 group-hover:text-amber-500">
                  {article.title}
                </h3>
                <p className="text-zinc-400 text-sm mb-4 leading-relaxed">
                  {article.excerpt}
                </p>

                <div className="flex items-center justify-between text-xs text-zinc-500 font-mono-header">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{article.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-amber-500 opacity-0 group-hover:opacity-100" />
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <button className="px-6 py-3 bg-transparent border border-zinc-700 text-zinc-300 font-mono-header rounded hover:border-amber-500/50 hover:text-amber-500">
            Load More Entries
          </button>
        </motion.div>
      </div>
    </section>
  );
}
