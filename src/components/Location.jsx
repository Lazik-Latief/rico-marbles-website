import { MapPinned, Phone, MessageCircle, Navigation } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { site } from '../data/site';

export default function Location() {
  const digits = site.whatsapp.replace(/\D/g, '');
  return (
    <section id="location" className="bg-brand-surface py-24 text-brand-stone">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <ScrollReveal>
          <iframe
            src={site.mapsEmbedUrl}
            width="100%"
            height="450"
            style={{ border: 0, borderRadius: '1rem' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Store location"
          />
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="h-full rounded-[1.5rem] bg-brand-primary p-8 text-white shadow-xl">
            <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">
              <MapPinned className="h-4 w-4" />
              Visit Us
            </div>
            <div className="mt-6 space-y-5 text-white/80">
              <p className="flex gap-3">
                <span className="mt-1 text-brand-secondary">📍</span>
                <span>{site.address}</span>
              </p>
              <p className="flex gap-3">
                <Phone className="mt-1 h-4 w-4 text-brand-secondary" />
                <a href={`tel:${site.phone}`} className="hover:text-white">
                  {site.phone}
                </a>
              </p>
              <p className="flex gap-3">
                <MessageCircle className="mt-1 h-4 w-4 text-brand-secondary" />
                <a href={`mailto:${site.email}`} className="hover:text-white">
                  {site.email}
                </a>
              </p>
            </div>

            <div className="mt-8 rounded-[1.25rem] border border-white/10 bg-white/5 p-5">
              <div className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-gold">Opening Hours</div>
              <div className="mt-3 space-y-2 text-sm text-white/80">
                <div>Mon-Sat: 9:00 AM - 7:00 PM</div>
                <div>Sunday: 10:00 AM - 4:00 PM</div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-secondary px-5 py-3 font-semibold text-white transition hover:bg-brand-secondary/90"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>
              <a
                href={`tel:${site.phone}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 font-semibold text-white transition hover:bg-white/5"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
              <a
                href={`https://wa.me/${digits}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-green-500 px-5 py-3 font-semibold text-white transition hover:bg-green-400"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
