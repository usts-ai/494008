import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const CTABanner: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section
      id="cta"
      ref={ref}
      className="relative overflow-hidden py-24 sm:py-32"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=1600&q=80"
          alt="Produits beauté ÉCLAT"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-[#E60023]/50" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 font-body text-xs font-semibold uppercase tracking-[0.35em] text-[#FFC0CB]"
        >
          Offre limitée
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl"
          style={{ fontWeight: 800 }}
        >
          Votre peau mérite ÉCLAT dès aujourd&apos;hui
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mt-5 max-w-md font-body text-base text-white/70"
        >
          -30 % + livraison offerte. Satisfait ou remboursé 30 jours.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href="#produits"
            className="inline-flex w-full items-center justify-center rounded-full bg-[#E60023] px-10 py-4 font-body text-sm font-bold uppercase tracking-wider text-white shadow-xl shadow-[#E60023]/40 transition hover:scale-[1.03] hover:bg-[#c4001c] sm:w-auto"
          >
            Commander maintenant
          </a>
          <span className="font-body text-xs text-white/50">
            Paiement 100 % sécurisé
          </span>
        </motion.div>
      </div>
    </section>
  );
};

export default CTABanner;
