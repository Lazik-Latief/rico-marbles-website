import { Facebook, Instagram, MessageCircle } from 'lucide-react';
import { site } from '../data/site';

const quickLinks = [
  ['Home', '#home'],
  ['Products', '#products'],
  ['Why Us', '#why-us'],
  ['Gallery', '#gallery'],
  ['Contact', '#contact'],
];

const productLinks = ['Marble', 'Tiles', 'Waterproofing', 'Grout', 'Tapes', 'Wall Finishes'];

export default function Footer() {
  return (
    <footer className="border-t-2 border-brand-secondary bg-brand-stone text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <div className="font-playfair text-3xl font-bold">
              <span className="text-brand-secondary">R</span>
              ico Marbles
            </div>
            <p className="mt-4 max-w-sm text-sm leading-7 text-white/70">{site.tagline}</p>
          </div>

          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">Quick Links</div>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/75">
              {quickLinks.map(([label, href]) => (
                <a key={label} href={href} className="w-fit transition hover:text-white">
                  {label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">Products</div>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/75">
              {productLinks.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
          <div>(c) 2025 {site.storeName}. All rights reserved.</div>
          <div className="flex items-center gap-4">
            <a href="#" aria-label="Facebook" className="transition hover:text-brand-secondary">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="#" aria-label="Instagram" className="transition hover:text-brand-secondary">
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href={`https://wa.me/${site.whatsapp.replace(/\D/g, '')}`}
              aria-label="WhatsApp"
              className="transition hover:text-brand-secondary"
            >
              <MessageCircle className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
