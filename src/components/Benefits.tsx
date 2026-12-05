import React from 'react';
import { motion } from 'framer-motion';
import { benefits } from '../data/mockData';

const Benefits: React.FC = () => {
  return (
    <section
      id="bienfaits"
      className="relative overflow-hidden bg-black py-20 sm:py-28"
    >
      <div
        className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full opacity-30 blur-3xl"
        style={{ background: 'radial-gradient(circle, #E60023 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #FF6F00 0%, transparent 70%)' }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-2xl">
            <img
              src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=1000&q=80"
              alt="Texture crème ÉCLAT"
              className="h-[420px] w-full object-cover transition duration-700 hover:scale-105 sm:h-[520px]"
            />
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="absolute -bottom-5 -right-2 rounded-2xl bg-[#E60023] px-5 py-4 text-white shadow-xl sm:right-6"
          >
            <p className="font-display text-3xl font-extrabold">97%</p>
            <p className="font-body text-xs text-white/90">
              d&apos;ingrédients naturels
            </p>
          </motion.div>
        </motion.div>

        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-3 font-body text-xs font-semibold uppercase tracking-[0.3em] text-[#FF6F00]"
          >
            Pourquoi ÉCLAT
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-3xl font-extrabold text-white sm:text-5xl"
            style={{ fontWeight: 800 }}
          >
            La science au service de votre éclat
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mt-4 font-body text-base text-white/60"
          >
            Une routine minimale, des actifs ciblés, un résultat que l&apos;on voit.
          </motion.p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.08 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-[#E60023]/50 hover:bg-white/[0.06]"
              >
                <div className="mb-3 h-1 w-8 rounded-full bg-[#E60023]" />
                <h3 className="font-display text-lg font-bold text-white">
                  {b.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-white/55">
                  {b.text}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.a
            href="#produits"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-10 inline-flex rounded-full bg-[#FF6F00] px-7 py-3.5 font-body text-sm font-bold text-white transition hover:bg-[#e06300]"
          >
            Profiter de l&apos;offre
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
