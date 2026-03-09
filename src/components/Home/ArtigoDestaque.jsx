import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaBookOpen, FaClock, FaUser } from 'react-icons/fa';
import './ArtigoDestaque.css';

const ArtigoDestaque = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section className="artigo-destaque-section">
      <div ref={ref} className="artigo-destaque-container">
        <motion.div 
          className="artigo-destaque-content"
          initial={{ opacity: 0, x: -50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="artigo-destaque-tag">📖 Em destaque</span>
          
          <h2 className="artigo-destaque-titulo">
            A Arte da Adivinhação: Runas vs Tarô
          </h2>
          
          <p className="artigo-destaque-resumo">
            Descubra as diferenças e semelhanças entre dois dos mais poderosos 
            sistemas divinatórios. Aprenda quando usar cada um e como combiná-los 
            para leituras mais profundas.
          </p>

          <div className="artigo-destaque-meta">
            <span><FaUser /> Por Morgana Blackwood</span>
            <span><FaClock /> 15 min de leitura</span>
            <span><FaBookOpen /> Adivinhação</span>
          </div>

          <motion.button 
            className="artigo-destaque-button"
            whileHover={{ scale: 1.05, x: 10 }}
            whileTap={{ scale: 0.95 }}
          >
            Ler Artigo Completo →
          </motion.button>
        </motion.div>

        <motion.div 
          className="artigo-destaque-imagem"
          initial={{ opacity: 0, x: 50 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="imagem-placeholder glass-effect">
            <span className="imagem-emoji">🔮</span>
            <span>Runas e Tarô</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ArtigoDestaque;
