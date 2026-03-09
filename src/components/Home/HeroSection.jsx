import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Stars } from '@react-three/drei';
import { useInView } from 'react-intersection-observer';
import './HeroSection.css';

const HeroSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.5, 0]);

  return (
    <div ref={containerRef} className="hero-container">
      {/* Fundo 3D */}
      <div className="hero-canvas">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <Stars 
            radius={100} 
            depth={50} 
            count={5000} 
            factor={4} 
            fade 
            speed={1}
          />
          <mesh>
            <Sphere args={[1.5, 64, 64]}>
              <MeshDistortMaterial
                color="#9c27b0"
                emissive="#4a148c"
                roughness={0.2}
                metalness={0.8}
                distort={0.3}
                speed={2}
              />
            </Sphere>
          </mesh>
        </Canvas>
      </div>

      {/* Conteúdo sobreposto */}
      <motion.div 
        ref={ref}
        className="hero-content"
        style={{ y, opacity }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="hero-title"
        >
          Bem-vindo ao
          <span className="hero-title-gradient"> Grimório Moderno</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="hero-subtitle"
        >
          Onde a magia ancestral encontra o conhecimento contemporâneo
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="hero-cta"
        >
          <motion.button
            className="hero-button primary"
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(156, 39, 176, 0.8)" }}
            whileTap={{ scale: 0.95 }}
          >
            Explorar Conhecimento
          </motion.button>
          
          <motion.button
            className="hero-button secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Ver Loja Mágica
          </motion.button>
        </motion.div>

        {/* Indicador de scroll */}
        <motion.div 
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <span>Descubra os caminhos</span>
          <div className="scroll-arrow">↓</div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HeroSection;
