import { motion, useReducedMotion } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import ScrollReveal from './ScrollReveal';
import { site } from '../data/site';

const defaultForm = {
  name: '',
  phone: '',
  projectType: 'Residential',
  materials: '',
  area: '',
};

export default function Contact() {
  const [form, setForm] = useState(defaultForm);
  const [showToast, setShowToast] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const whatsappMessage = useMemo(() => {
    return [
      `New inquiry from ${form.name || 'a visitor'}:`,
      `Phone: ${form.phone || 'N/A'}`,
      `Project Type: ${form.projectType}`,
      `Materials Needed: ${form.materials || 'N/A'}`,
      `Area in sqft: ${form.area || 'N/A'}`,
    ].join('\n');
  }, [form]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const digits = site.whatsapp.replace(/\D/g, '');
    const url = `https://wa.me/${digits}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setShowToast(true);
    window.setTimeout(() => setShowToast(false), 2600);
  };

  return (
    <section id="contact" className="relative bg-brand-primary py-24 text-white">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center">
            <div className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-gold">Contact</div>
            <h2 className="mt-3 font-playfair text-4xl font-bold sm:text-5xl">Get a Free Quote</h2>
            <p className="mt-4 text-lg leading-8 text-white/75">
              Tell us about your project. We&apos;ll get back within 24 hours.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-12">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-[1.5rem] border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-sm"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2">
                <span className="text-sm font-medium text-white/80">Full Name</span>
                <input
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  className="w-full rounded-2xl border border-white/10 bg-brand-primary/70 px-4 py-3 text-white outline-none ring-0 transition placeholder:text-white/40 focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary/25"
                  placeholder="Your name"
                  type="text"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-medium text-white/80">Phone Number</span>
                <input
                  value={form.phone}
                  onChange={(event) => setForm({ ...form, phone: event.target.value })}
                  className="w-full rounded-2xl border border-white/10 bg-brand-primary/70 px-4 py-3 text-white outline-none transition placeholder:text-white/40 focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary/25"
                  placeholder="+91..."
                  type="tel"
                />
              </label>
            </div>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-white/80">Project Type</span>
              <select
                value={form.projectType}
                onChange={(event) => setForm({ ...form, projectType: event.target.value })}
                className="w-full rounded-2xl border border-white/10 bg-brand-primary/70 px-4 py-3 text-white outline-none transition focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary/25"
              >
                <option>Residential</option>
                <option>Commercial</option>
                <option>Renovation</option>
                <option>Other</option>
              </select>
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-white/80">Materials Needed</span>
              <textarea
                value={form.materials}
                onChange={(event) => setForm({ ...form, materials: event.target.value })}
                rows={4}
                className="w-full rounded-2xl border border-white/10 bg-brand-primary/70 px-4 py-3 text-white outline-none transition placeholder:text-white/40 focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary/25"
                placeholder="Tell us what you need"
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-white/80">Area in sqft</span>
              <input
                value={form.area}
                onChange={(event) => setForm({ ...form, area: event.target.value })}
                className="w-full rounded-2xl border border-white/10 bg-brand-primary/70 px-4 py-3 text-white outline-none transition placeholder:text-white/40 focus:border-brand-secondary focus:ring-2 focus:ring-brand-secondary/25"
                placeholder="Approx. area"
                type="number"
              />
            </label>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-secondary px-5 py-4 font-semibold text-white transition hover:bg-brand-secondary/90"
            >
              Send Inquiry
              <Send className="h-4 w-4" />
            </button>
          </form>
        </ScrollReveal>
      </div>

      {showToast ? (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.25 }}
          className="fixed left-1/2 top-6 z-[70] w-[min(92vw,420px)] -translate-x-1/2 rounded-2xl border border-brand-gold/30 bg-white px-4 py-3 text-brand-primary shadow-2xl"
        >
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 text-brand-secondary" />
            <span className="text-sm font-semibold">Inquiry ready in WhatsApp.</span>
          </div>
        </motion.div>
      ) : null}
    </section>
  );
}
