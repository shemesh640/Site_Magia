import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  GiCrystalBall, 
  GiAstronautHelmet, 
  GiBookshelf, 
  GiStonePile,
  GiSpellBook,
  GiStarsStack 
} from 'react-icons/gi';
import { FaMoon, FaSun, FaStar } from 'react-icons/fa';
import './CaminhosMagicos.css';

const caminhos = [
  {
    id: 1,
    titulo: "Tarô",
    descricao: "Os 78 arcanos e a jornada da alma",
    icon: <GiCrystalBall />,
    cor: "#9c27b0",
    itens: ["Arcanos Maiores", "Arcanos Menores", "Tiragens"]
  },
  {
    id: 2,
    titulo: "Astrologia",
    descricao: "A dança dos planetas e seu impacto",
    icon: <FaStar />,
    cor: "#ffd700",
    itens: ["Signos", "Casas", "Aspectos"]
  },
  {
    id: 3,
    titulo: "Runas",
    descricao: "O alfabeto dos deuses nórdicos",
    icon: <GiStonePile />,
    cor: "#8b0000",
    itens: ["Futhark", "Leituras", "Feitiços"]
  },
  {
    id: 4,
    titulo: "Numerologia",
    descricao: "A vibração dos números",
    icon: <GiBookshelf />,
    cor: "#4a148c",
    itens: ["Caminho da Vida", "Número da Alma", "Ciclos"]
  },
  {
    id: 5,
    titulo: "Cabala",
    descricao: "A árvore da vida",
    icon: <GiSpellBook />,
    cor: "#b8860b",
    itens: ["Sefirot", "Caminhos", "Misticismo"]
  },
  {
    id: 6,
    titulo: "Magia Natural",
    descricao: "Ervas, cristais e elementos",
    icon: <FaMoon />,
    cor: "#2e8b57",
    itens: ["Ervas", "Cristais", "Elementais"]
  }
];

const CaminhosMagicos = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section className="caminhos-section">
      <motion.div 
        ref={ref}
        className="caminhos-container"
      >
        <motion.h2 
          className="caminhos-titulo"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Os Caminhos da <span className="magia-text">Magia</span>
        </motion.h2>
        
        <motion.p 
          className="caminhos-subtitulo"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Escolha sua jornada e mergulhe no conhecimento ancestral
        </motion.p>

        <div className="caminhos-grid">
          {caminhos.map((caminho, index) => (
            <motion.div
              key={caminho.id}
              className="caminho-card glass-effect"
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{
                y: -10,
                boxShadow: `0 20px 30px ${caminho.cor}40`
              }}
            >
              <div className="caminho-icon" style={{ color: caminho.cor }}>
                {caminho.icon}
              </div>
              
              <h3 className="caminho-titulo-card">{caminho.titulo}</h3>
              <p className="caminho-descricao">{caminho.descricao}</p>
              
              <div className="caminho-itens">
                {caminho.itens.map((item, i) => (
                  <span key={i} className="caminho-item">
                    {item}
                  </span>
                ))}
              </div>

              <motion.button 
                className="caminho-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{ 
                  background: `linear-gradient(45deg, ${caminho.cor}80, ${caminho.cor})`,
                  borderColor: caminho.cor
                }}
              >
                Explorar {caminho.titulo}
              </motion.button>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default CaminhosMagicos;
