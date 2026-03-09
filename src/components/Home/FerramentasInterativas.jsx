import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GiCrystalBall, GiPerspectiveDiceSixFacesRandom, GiStonePile, GiStarSwirl } from 'react-icons/gi';
import './FerramentasInterativas.css';

const FerramentasInterativas = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const [runas, setRunas] = useState([]);
  const [numeroSorte, setNumeroSorte] = useState(null);
  const [cartaDia, setCartaDia] = useState(null);

  const runasPossiveis = ['ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ', 'ᚷ', 'ᚹ', 'ᚺ', 'ᚾ', 'ᛁ', 'ᛃ', 'ᛈ', 'ᛇ', 'ᛉ', 'ᛊ', 'ᛏ', 'ᛒ', 'ᛖ', 'ᛗ', 'ᛚ', 'ᛜ', 'ᛞ', 'ᛟ'];
  
  const cartasTarot = [
    { nome: "O Mago", imagem: "🪄" },
    { nome: "A Sacerdotisa", imagem: "🌙" },
    { nome: "A Imperatriz", imagem: "👑" },
    { nome: "O Imperador", imagem: "⚔️" },
    { nome: "A Roda da Fortuna", imagem: "🎡" }
  ];

  const jogarRunas = () => {
    const novasRunas = [];
    for (let i = 0; i < 3; i++) {
      novasRunas.push(runasPossiveis[Math.floor(Math.random() * runasPossiveis.length)]);
    }
    setRunas(novasRunas);
  };

  const gerarNumeroSorte = () => {
    setNumeroSorte(Math.floor(Math.random() * 100) + 1);
  };

  const puxarCarta = () => {
    setCartaDia(cartasTarot[Math.floor(Math.random() * cartasTarot.length)]);
  };

  return (
    <section className="ferramentas-section">
      <div ref={ref} className="ferramentas-container">
        <motion.h2 
          className="ferramentas-titulo"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Ferramentas <span className="magicas-text">Mágicas</span>
        </motion.h2>
        
        <motion.p 
          className="ferramentas-subtitulo"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Experimente o poder em suas mãos
        </motion.p>

        <div className="ferramentas-grid">
          {/* Tiragem de Runas */}
          <motion.div 
            className="ferramenta-card glass-effect"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="ferramenta-header">
              <GiStonePile className="ferramenta-icon" />
              <h3>Tiragem de Runas</h3>
            </div>
            
            <div className="runas-container">
              <AnimatePresence mode="wait">
                {runas.length > 0 ? (
                  <motion.div 
                    key={runas.join('')}
                    className="runas-resultado"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 180 }}
                  >
                    {runas.map((runa, index) => (
                      <motion.span 
                        key={index}
                        className="runa-simbolo"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.2, rotate: 10 }}
                      >
                        {runa}
                      </motion.span>
                    ))}
                  </motion.div>
                ) : (
                  <p className="ferramenta-placeholder">Clique para jogar as runas</p>
                )}
              </AnimatePresence>
            </div>

            <motion.button 
              className="ferramenta-button"
              onClick={jogarRunas}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Jogar Runas
            </motion.button>
          </motion.div>

          {/* Número da Sorte */}
          <motion.div 
            className="ferramenta-card glass-effect"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="ferramenta-header">
              <GiPerspectiveDiceSixFacesRandom className="ferramenta-icon" />
              <h3>Número da Sorte</h3>
            </div>
            
            <div className="numero-container">
              <AnimatePresence mode="wait">
                {numeroSorte ? (
                  <motion.div 
                    key={numeroSorte}
                    className="numero-resultado"
                    initial={{ scale: 0, rotate: 360 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: -360 }}
                  >
                    <span className="numero-valor">{numeroSorte}</span>
                  </motion.div>
                ) : (
                  <p className="ferramenta-placeholder">Descubra seu número</p>
                )}
              </AnimatePresence>
            </div>

            <motion.button 
              className="ferramenta-button"
              onClick={gerarNumeroSorte}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Gerar Número
            </motion.button>
          </motion.div>

          {/* Carta do Dia */}
          <motion.div 
            className="ferramenta-card glass-effect"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <div className="ferramenta-header">
              <GiCrystalBall className="ferramenta-icon" />
              <h3>Carta do Dia</h3>
            </div>
            
            <div className="carta-container">
              <AnimatePresence mode="wait">
                {cartaDia ? (
                  <motion.div 
                    key={cartaDia.nome}
                    className="carta-resultado"
                    initial={{ rotateY: 180, opacity: 0 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    exit={{ rotateY: -180, opacity: 0 }}
                  >
                    <span className="carta-imagem">{cartaDia.imagem}</span>
                    <span className="carta-nome">{cartaDia.nome}</span>
                  </motion.div>
                ) : (
                  <p className="ferramenta-placeholder">Puxe sua carta</p>
                )}
              </AnimatePresence>
            </div>

            <motion.button 
              className="ferramenta-button"
              onClick={puxarCarta}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Puxar Carta
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FerramentasInterativas;
