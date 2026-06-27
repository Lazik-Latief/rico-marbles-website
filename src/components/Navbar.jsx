import { Menu, Phone, X, MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { site } from '../data/site';

const links = [
  ['Home', '#home'],
  ['Products', '#products'],
  ['Why Us', '#why-us'],
  ['Gallery', '#gallery'],
  ['Location', '#location'],
  ['Contact', '#contact'],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = links.map(([, href]) => href.slice(1));
      const marker = sections.find((id) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 120 && rect.bottom >= 120;
      });
      if (marker) setActive(marker);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? 'border-brand-secondary/40 bg-brand-primary/90 text-white backdrop-blur-md shadow-lg'
          : 'border-transparent bg-transparent text-white'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#home" className="font-playfair text-2xl font-bold tracking-tight">
          <span className="text-brand-secondary">R</span>
          ico Marbles
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className={`text-sm font-medium transition hover:text-brand-secondary ${
                active === href.slice(1) ? 'text-brand-secondary underline decoration-2 underline-offset-8' : ''
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={`tel:${site.phone}`} className="flex items-center gap-2 text-sm font-medium">
            <Phone className="h-4 w-4" />
            {site.phone}
          </a>
          <a
            href={`https://wa.me/${site.whatsapp.replace(/\D/g, '')}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-400"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-white/20 p-2 lg:hidden"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        className={`fixed inset-0 z-40 bg-brand-primary/95 px-6 pt-24 transition-all duration-300 lg:hidden ${
          mobileOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-5">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="border-b border-white/10 pb-4 text-2xl font-semibold text-white"
            >
              {label}
            </a>
          ))}
          <a
            href={`https://wa.me/${site.whatsapp.replace(/\D/g, '')}`}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-green-500 px-5 py-3 font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us
          </a>
        </div>
      </div>
    </header>
  );
}
