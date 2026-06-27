import { motion, useReducedMotion } from 'framer-motion';
import ScrollReveal from './ScrollReveal';
import { categories } from '../data/products';
import {
  GroutIcon,
  MarbleIcon,
  ShieldIcon,
  TapeIcon,
  TileIcon,
  WallIcon,
} from './CategoryIcons';

const iconMap = {
  Marble: MarbleIcon,
  Tiles: TileIcon,
  'Adhesive Tapes': TapeIcon,
  'Grouts & Adhesives': GroutIcon,
  Waterproofing: ShieldIcon,
  'Wall Finishes': WallIcon,
};

function CategoryBadge({ label }) {
  const tone = label === 'Best Seller' || label === 'Popular' ? 'bg-brand-gold text-brand-primary' : 'bg-brand-secondary text-white';
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tone}`}>{label}</span>;
}

export default function Products() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="products" className="bg-brand-surface py-24 text-brand-stone">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-3xl">
            <div className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-secondary">What We Offer</div>
            <h2 className="mt-3 font-playfair text-4xl font-bold text-brand-primary sm:text-5xl">
              Every Material Your Project Needs
            </h2>
            <p className="mt-4 text-lg leading-8 text-brand-muted">
              From stone and tile to the finishing materials that keep a site dry, bonded, and ready for the
              final handoff.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-4 lg:auto-rows-[220px]">
          {categories.map((category, index) => {
            const Icon = iconMap[category.name];
            return (
              <motion.article
                key={category.id}
                className={`group relative overflow-hidden rounded-[1.25rem] border border-black/5 bg-brand-primary text-white shadow-lg ${category.span}`}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={shouldReduceMotion ? {} : { y: -8, scale: 1.02 }}
              >
                <div className="absolute inset-0">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-brand-primary/55 to-transparent" />
                </div>
                <div className="relative flex h-full flex-col justify-between p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="rounded-2xl bg-white/10 p-2 backdrop-blur-sm">
                      <Icon />
                    </div>
                    {category.badge ? <CategoryBadge label={category.badge} /> : <span />}
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h3 className="font-playfair text-3xl font-bold">{category.name}</h3>
                      <p className="mt-2 max-w-md text-sm leading-6 text-white/75">{category.description}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-brand-gold/20 px-3 py-1 text-sm font-semibold text-brand-gold">
                        Price from {category.priceFrom}
                      </span>
                      {category.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="absolute inset-y-0 left-0 w-1 bg-brand-secondary opacity-0 transition group-hover:opacity-100" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
