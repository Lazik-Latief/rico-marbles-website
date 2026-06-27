import { motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { useState } from 'react';
import ScrollReveal from './ScrollReveal';

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800', alt: 'Marble bathroom installation' },
  { src: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800', alt: 'Tile kitchen floor' },
  { src: 'https://images.unsplash.com/photo-1615873968403-89e068629265?w=800', alt: 'Living room marble' },
  { src: 'https://images.unsplash.com/photo-1556909211-36987daf7b4d?w=800', alt: 'Tile wall pattern' },
  { src: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800', alt: 'Exterior tiles' },
  { src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800', alt: 'Modern bathroom' },
];

export default function Gallery() {
  const [active, setActive] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="gallery" className="bg-white py-24 text-brand-stone">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-secondary">Our Work</div>
            <h2 className="mt-3 font-playfair text-4xl font-bold text-brand-primary sm:text-5xl">
              Projects That Speak for Themselves
            </h2>
          </div>
        </ScrollReveal>

        <div className="masonry mt-12 columns-1 md:columns-2 lg:columns-3">
          {galleryImages.map((image, index) => (
            <ScrollReveal key={image.alt} delay={index * 0.05} className="masonry-item mb-5">
              <button
                type="button"
                onClick={() => setActive(image)}
                className="group relative block w-full overflow-hidden rounded-[1.25rem]"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full rounded-[1.25rem] object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center rounded-[1.25rem] bg-brand-primary/0 text-white opacity-0 transition duration-300 group-hover:bg-brand-primary/30 group-hover:opacity-100">
                  <span className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
                    View Project
                  </span>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-12">
          <div className="flex flex-col items-start justify-between gap-4 rounded-[1.5rem] bg-brand-primary px-6 py-8 text-white md:flex-row md:items-center">
            <p className="max-w-2xl text-lg leading-8 text-white/80">
              Want to see your space transformed? Contact us for a free sample visit.
            </p>
            <a
              href="https://wa.me/917000000000"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full bg-brand-secondary px-5 py-3 font-semibold text-white transition hover:bg-brand-secondary/90"
            >
              WhatsApp Us
            </a>
          </div>
        </ScrollReveal>
      </div>

      {active ? (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 px-4"
          onClick={() => setActive(null)}
          role="presentation"
        >
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-[1.5rem] bg-white p-3 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute right-5 top-5 z-10 rounded-full bg-brand-primary/90 p-2 text-white"
              aria-label="Close lightbox"
            >
              <X className="h-5 w-5" />
            </button>
            <img src={active.src} alt={active.alt} className="max-h-[85vh] w-full rounded-[1rem] object-contain" />
          </motion.div>
        </div>
      ) : null}
    </section>
  );
}
