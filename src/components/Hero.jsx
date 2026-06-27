import { ChevronDown, MessageCircle, ShieldCheck, Star, Truck } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { site } from '../data/site';
import ScrollReveal from './ScrollReveal';

const sentence = site.storeName;

export default function Hero() {
  const cardRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (shouldReduceMotion) return undefined;
    const el = cardRef.current;
    if (!el) return undefined;
    const handleMove = (event) => {
      const rect = el.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 12;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * -12;
      setTilt({ x, y });
    };
    const reset = () => setTilt({ x: 0, y: 0 });
    el.addEventListener('mousemove', handleMove);
    el.addEventListener('mouseleave', reset);
    return () => {
      el.removeEventListener('mousemove', handleMove);
      el.removeEventListener('mouseleave', reset);
    };
  }, [shouldReduceMotion]);

  const letters = sentence.split('');

  return (
    <section className="relative overflow-hidden bg-brand-primary text-white">
      <div className="absolute inset-0 hero-grid opacity-35" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 50%, rgba(232, 68, 10, 0.18), transparent 50%), radial-gradient(circle at 80% 20%, rgba(201, 168, 76, 0.14), transparent 50%)',
        }}
      />
      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-4 py-28 sm:px-6 lg:px-8">
        <div className="grid w-full gap-12 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
          <ScrollReveal className="space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/80">
              <ShieldCheck className="h-4 w-4 text-brand-gold" />
              Srinagar&apos;s Premium Building Materials Store
            </div>

            <h1 className="font-playfair text-5xl font-black leading-[0.95] tracking-tight text-white text-shadow-soft sm:text-6xl lg:text-7xl">
              {letters.map((char, index) => (
                <motion.span
                  key={`${char}-${index}`}
                  initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03, duration: 0.35 }}
                  className="inline-block"
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              ))}
            </h1>

            <p className="max-w-2xl text-lg leading-8 text-white/75 sm:text-xl">
              {site.tagline}. Marble, tiles, adhesives, waterproofing, and wall finishes sourced for
              projects that need to look sharp and last through real weather.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#products"
                className="inline-flex items-center justify-center rounded-full bg-brand-secondary px-6 py-3 font-semibold text-white transition hover:translate-y-[-1px] hover:bg-brand-secondary/90"
              >
                Explore Products
              </a>
              <a
                href={`https://wa.me/${site.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Us
              </a>
            </div>

            <div className="flex flex-wrap gap-3 text-sm font-medium text-white/75">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2">
                <Truck className="h-4 w-4 text-brand-secondary" />
                10+ Years in Business
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2">
                <Star className="h-4 w-4 text-brand-gold" />
                500+ Projects
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2">
                <ShieldCheck className="h-4 w-4 text-brand-secondary" />
                100+ Products
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15} className="relative">
            <div
              ref={cardRef}
              className="relative mx-auto w-full max-w-[520px] rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-2xl"
              style={{
                transform: shouldReduceMotion
                  ? 'none'
                  : `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
                transition: 'transform 120ms ease-out',
              }}
            >
              <div className="overflow-hidden rounded-[1.5rem] bg-brand-primary">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800"
                    alt="Premium marble slab showcase"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-primary via-brand-primary/20 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-md">
                    <div className="text-sm uppercase tracking-[0.3em] text-white/60">Premium Marble Collection</div>
                    <div className="mt-2 font-playfair text-3xl font-bold">Starting at Rs. 80/sqft</div>
                    <p className="mt-1 text-sm text-white/75">
                      Curated slabs for residences, hotels, and showpiece interiors.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-8 flex items-center justify-center gap-2 text-sm text-white/60">
              <span className="animate-bounce-slow">
                <ChevronDown className="h-4 w-4" />
              </span>
              Scroll to explore
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
