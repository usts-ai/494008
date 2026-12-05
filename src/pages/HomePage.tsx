import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Reassurance from '../components/Reassurance';
import Benefits from '../components/Benefits';
import ProductShowcase from '../components/ProductShowcase';
import SocialProof from '../components/SocialProof';
import FAQ from '../components/FAQ';
import CTABanner from '../components/CTABanner';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-black text-white antialiased">
      <Header />
      <main>
        <Hero />
        <Reassurance />
        <Benefits />
        <ProductShowcase />
        <SocialProof />
        <FAQ />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
