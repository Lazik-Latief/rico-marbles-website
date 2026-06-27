import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Award, CheckCircle2, Clock3, Truck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import ScrollReveal from './ScrollReveal';
import { site } from '../data/site';

const features = [
  {
    icon: Award,
    title: 'Quality Guarantee',
    body: 'Only stock we are willing to stand behind on site, in rain, dust, and daily use.',
  },
  {
    icon: Truck,
    title: 'Free Delivery in Srinagar',
    body: 'Local delivery support that keeps the project moving without extra logistics noise.',
  },
  {
    icon: CheckCircle2,
    title: 'Best Price Match',
    body: 'Competitive pricing across premium and everyday materials, without cutting the standard.',
  },
  {
    icon: Clock3,
    title: 'Expert Consultation',
    body: 'Material guidance for homeowners, contractors, and finish teams who need clean choices fast.',
  },
];

function Counter({ target, label }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20px' });
  const [value, setValue] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView) return undefined;
    if (shouldReduceMotion) {
      setValue(target);
      return undefined;
    }
    let current = 0;
    const steps = 30;
    const increment = Math.max(1, Math.ceil(target / steps));
    const timer = window.setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        window.clearInterval(timer);
      }
      setValue(current);
    }, 35);
    return () => window.clearInterval(timer);
  }, [isInView, shouldReduceMotion, target]);

  return (
    <div ref={ref} className="rounded-2xl bg-white p-5 shadow-md">
      <div className="font-playfair text-4xl font-bold text-brand-primary">{value}+</div>
      <div className="mt-1 text-sm font-medium text-brand-muted">{label}</div>
    </div>
  );
}

export default function WhyUs() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="why-us" className="bg-brand-surface py-24 text-brand-stone">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <ScrollReveal className="space-y-6">
          <div className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-secondary">Why Us</div>
          <h2 className="max-w-lg font-playfair text-4xl font-bold text-brand-primary sm:text-5xl">
            Trusted by teams that care about the finish.
          </h2>
          <p className="max-w-xl text-lg leading-8 text-brand-muted">
            We supply marbles, tiles, waterproofing, tapes, grouts, and finishes with a Kashmir-first mindset:
            practical stock, honest advice, and the kind of consistency that keeps projects moving.
          </p>

          <div className="grid grid-cols-3 gap-3">
            <Counter target={site.projectsDone} label="Projects Done" />
            <Counter target={site.brands} label="Brands" />
            <Counter target={site.yearsInBusiness} label="Years" />
          </div>
        </ScrollReveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <ScrollReveal delay={index * 0.08} key={feature.title}>
                <motion.div
                  className="h-full rounded-[1.25rem] border border-black/5 bg-white p-6 shadow-sm transition"
                  style={{ transformStyle: 'preserve-3d' }}
                  whileHover={shouldReduceMotion ? {} : { y: -4, rotateY: -5, rotateX: 2 }}
                >
                  <Icon className="h-6 w-6 text-brand-secondary" />
                  <h3 className="mt-4 font-playfair text-2xl font-bold text-brand-primary">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-brand-muted">{feature.body}</p>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
