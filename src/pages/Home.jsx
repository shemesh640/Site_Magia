import React from 'react';
import ParticlesBackground from '../components/Home/ParticlesBackground';
import HeroSection from '../components/Home/HeroSection';
import CaminhosMagicos from '../components/Home/CaminhosMagicos';
import FerramentasInterativas from '../components/Home/FerramentasInterativas';
import ArtigoDestaque from '../components/Home/ArtigoDestaque';
import ProdutosDestaque from '../components/Home/ProdutosDestaque';
import NewsletterMagica from '../components/Home/NewsletterMagica';
import './Home.css';

const Home = () => {
  return (
    <main className="home-page">
      <ParticlesBackground />
      <HeroSection />
      <CaminhosMagicos />
      <FerramentasInterativas />
      <ArtigoDestaque />
      <ProdutosDestaque />
      <NewsletterMagica />
    </main>
  );
};

export default Home;
