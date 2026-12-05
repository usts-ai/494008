import React from 'react';
import { motion } from 'framer-motion';
import { reviews } from '../data/mockData';

const Stars: React.FC<{ count: number }> = ({ count }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill={i < count ? '#FF6F00' : 'transparent'}
        stroke={i < count ? '#FF6F00' : '#555'}
        strokeWidth="1.5"
      >
        <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8 5.8 21.1 7 14.2 2 9.3l6.9-1z" />
      </svg>
    ))}
  </div>
);

const SocialProof: React.FC = () => {
  return (
    <section id="avis" className="relative bg-black py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-3 font-body text-xs font-semibold uppercase tracking-[0.3em] text-[#FF6F00]"
          >
            Preuves sociales
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-3xl font-extrabold text-white sm:text-5xl"
            style={{ fontWeight: 800 }}
          >
            +12 000 peaux transformées
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mx-auto mt-4 max-w-lg font-body text-white/55"
          >
            Note moyenne 4,9/5 — avis vérifiés de clientes réelles.
          </motion.p>
        </div>

        <div className="mb-10 flex flex-wrap items-center justify-center gap-8 sm:gap-14">
          {[
            { value: '4,9/5', label: 'Note moyenne' },
            { value: '12k+', label: 'Clientes' },
            { value: '97%', label: 'Rachètent' },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p
                className="font-display text-3xl font-extrabold text-[#E60023] sm:text-4xl"
                style={{ fontWeight: 800 }}
              >
                {stat.value}
              </p>
              <p className="mt-1 font-body text-xs uppercase tracking-wider text-white/45">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r, i) => (
            <motion.blockquote
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="flex flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-5"
            >
              <Stars count={r.rating} />
              <p className="mt-4 flex-1 font-body text-sm leading-relaxed text-white/75">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3">
                <img
                  src={r.avatar}
                  alt={r.name}
                  className="h-10 w-10 rounded-full object-cover"
                  loading="lazy"
                />
                <div>
                  <p className="font-body text-sm font-semibold text-white">
                    {r.name}
                  </p>
                  <p className="font-body text-xs text-white/40">
                    {r.city}
                  </p>
                </div>
              </div>
            </motion.blockquote>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#produits"
            className="inline-flex rounded-full bg-[#E60023] px-8 py-4 font-body text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-[#E60023]/25 transition hover:bg-[#c4001c]"
          >
            Je passe commande
          </a>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
