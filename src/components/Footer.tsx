import React from 'react';
import { motion } from 'framer-motion';

const socials = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16.5 3c.4 2.4 1.8 3.9 4 4.3v2.3c-1.4.1-2.7-.3-4-1.1v6.5a5.7 5.7 0 1 1-5.7-5.7c.3 0 .6 0 .9.1v2.5a3.2 3.2 0 1 0 2.3 3.1V3h2.5z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H7v3h3v7h3v-7h3l1-3h-4v-2c0-.6.4-1 1-1z" />
      </svg>
    ),
  },
  {
    label: 'Pinterest',
    href: 'https://www.pinterest.com',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 3a9 9 0 0 0-3.3 17.4c-.1-.7-.2-1.8 0-2.6.2-.7 1.4-5.9 1.4-5.9s-.3-.7-.3-1.7c0-1.6.9-2.8 2.1-2.8 1 0 1.5.7 1.5 1.6 0 1-.6 2.4-.9 3.7-.3 1.1.5 2 1.6 2 1.9 0 3.2-2.4 3.2-5.3 0-2.2-1.5-3.8-4.2-3.8-3.1 0-5 2.3-5 4.8 0 .9.3 1.5.7 2 .1.1.1.2.1.3l-.3 1c0 .1-.2.2-.3.1-1.2-.5-1.8-1.9-1.8-3.4 0-2.5 2.1-5.6 6.3-5.6 3.4 0 5.6 2.4 5.6 5.1 0 3.5-1.9 6.1-4.8 6.1-1 0-1.9-.5-2.2-1.1l-.6 2.3c-.2.8-.7 1.8-1.1 2.5A9 9 0 1 0 12 3z" />
      </svg>
    ),
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #E60023, #FF6F00, transparent)' }}
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <a
              href="#hero"
              className="font-display text-3xl font-extrabold text-white"
              style={{ fontWeight: 800 }}
            >
              ÉCLAT<span className="text-[#E60023]">.</span>
            </a>
            <p className="mt-4 font-body text-sm leading-relaxed text-white/50">
              Beauté française premium. Formules pures, résultats visibles, expérience d&apos;achat fluide.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                  <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  whileHover={{ y: -4, scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-[#E60023] hover:bg-[#E60023] hover:text-white"
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Boutique
            </h4>
            <ul className="mt-4 space-y-2.5">
              {['Sérums', 'Crèmes', 'Huiles', 'Coffrets'].map((l) => (
                <li key={l}>
                  <a
                    href="#produits"
                    className="font-body text-sm text-white/50 transition hover:text-[#E60023]"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Aide
            </h4>
            <ul className="mt-4 space-y-2.5">
              {[
                { l: 'FAQ', h: '#faq' },
                { l: 'Livraison', h: '#faq' },
                { l: 'Retours', h: '#faq' },
                { l: 'Contact', h: '#cta' },
              ].map((item) => (
                <li key={item.l}>
                  <a
                    href={item.h}
                    className="font-body text-sm text-white/50 transition hover:text-[#E60023]"
                  >
                    {item.l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Newsletter
            </h4>
            <p className="mt-4 font-body text-sm text-white/50">
              -10 % sur votre première commande.
            </p>
            <div className="mt-4 flex overflow-hidden rounded-full border border-white/15">
              <input
                type="email"
                placeholder="Votre e-mail"
                readOnly
                className="w-full bg-transparent px-4 py-2.5 font-body text-sm text-white placeholder:text-white/30 focus:outline-none"
              />
              <button
                type="button"
                className="shrink-0 bg-[#E60023] px-4 py-2.5 font-body text-xs font-bold uppercase tracking-wide text-white transition hover:bg-[#c4001c]"
              >
                OK
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="font-body text-xs text-white/35">
            © 2026 ÉCLAT Beauté. Tous droits réservés.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {['Mentions légales', 'Confidentialité', 'CGV', 'Cookies'].map((l) => (
              <button
                key={l}
                type="button"
                className="font-body text-xs text-white/35 transition hover:text-white"
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
