import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '../data/mockData';

const ProductShowcase: React.FC = () => {
  const [added, setAdded] = useState<number | null>(null);

  const handleAdd = (id: number) => {
    setAdded(id);
    setTimeout(() => setAdded(null), 1600);
  };

  return (
    <section
      id="produits"
      className="relative overflow-hidden bg-gradient-to-b from-[#0a0a0a] via-black to-[#120006] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-3 font-body text-xs font-semibold uppercase tracking-[0.3em] text-[#FFC0CB]">
              Boutique
            </p>
            <h2
              className="font-display text-3xl font-extrabold text-white sm:text-5xl"
              style={{ fontWeight: 800 }}
            >
              Nos essentiels
            </h2>
            <p className="mt-3 max-w-md font-body text-white/55">
              Ajoutez au panier en un clic. Paiement sécurisé Shopify.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#4CAF50]/40 bg-[#4CAF50]/10 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#4CAF50]" />
            <span className="font-body text-xs font-medium text-[#4CAF50]">
              Stock limité — promo -30 %
            </span>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-[#E60023] px-3 py-1 font-body text-xs font-bold text-white">
                  {product.badge}
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <h3 className="font-display text-xl font-bold text-white">
                  {product.name}
                </h3>
                <p className="mt-1 font-body text-sm text-white/50">
                  {product.tagline}
                </p>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-display text-2xl font-extrabold text-white">
                    {product.price}&nbsp;€
                  </span>
                  <span className="font-body text-sm text-white/40 line-through">
                    {product.oldPrice}&nbsp;€
                  </span>
                </div>

                <motion.button
                  type="button"
                  onClick={() => handleAdd(product.id)}
                  whileTap={{ scale: 0.96 }}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#E60023] py-3.5 font-body text-sm font-bold text-white transition hover:bg-[#c4001c]"
                >
                  <AnimatePresence mode="wait">
                    {added === product.id ? (
                      <motion.span
                        key="ok"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                        Ajouté au panier
                      </motion.span>
                    ) : (
                      <motion.span
                        key="add"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                      >
                        Ajouter au panier
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <a
            href="#cta"
            className="inline-flex rounded-full border border-white/25 px-8 py-3.5 font-body text-sm font-semibold text-white transition hover:border-[#E60023] hover:bg-[#E60023]"
          >
            Voir toute la collection
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProductShowcase;
