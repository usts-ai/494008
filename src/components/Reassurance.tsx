import React from 'react';
import { motion } from 'framer-motion';
import { reassurances } from '../data/mockData';

const icons = [
  <svg key="truck" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M3 7h11v10H3zM14 10h4l3 3v4h-7V10z" />
    <circle cx="7" cy="18" r="1.5" />
    <circle cx="17" cy="18" r="1.5" />
  </svg>,
  <svg key="return" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M3 12a9 9 0 1 0 3-6.7" />
    <path d="M3 4v5h5" />
  </svg>,
  <svg key="lock" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>,
  <svg key="chat" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M4 5h16v11H8l-4 3V5z" />
  </svg>,
];

const Reassurance: React.FC = () => {
  return (
    <section className="relative border-y border-white/5 bg-[#0a0a0a] py-10 sm:py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
        {reassurances.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="group flex flex-col items-start gap-2 sm:items-center sm:text-center"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E60023]/15 text-[#E60023] transition group-hover:bg-[#E60023] group-hover:text-white">
              {icons[i]}
            </div>
            <h3 className="font-display text-sm font-bold text-white sm:text-base">
              {item.title}
            </h3>
            <p className="font-body text-xs text-white/55 sm:text-sm">
              {item.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Reassurance;
