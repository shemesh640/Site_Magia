import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCarrinho } from '../../context/CarrinhoContext';
import { FaShoppingBag } from 'react-icons/fa';
import CarrinhoModal from './CarrinhoModal';
import './AboboraCarrinho.css';

const AboboraCarrinho = () => {
  const [modalAberto, setModalAberto] = useState(false);
  const { aboboraExpressao, totalItens } = useCarrinho();

  const expressoes = {
    neutra: '🎃',
    feliz: '😊🎃',
    animada: '🤩🎃',
    assustada: '😱🎃'
  };

  return (
    <>
      <motion.div
        className="abobora-carrinho"
        onClick={() => setModalAberto(true)}
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          y: [0, -5, 0],
        }}
        transition={{
          y: {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
      >
        <motion.div
          className="abobora-icon"
          animate={{
            scale: totalItens > 0 ? [1, 1.2, 1] : 1,
          }}
          transition={{
            duration: 0.5,
            repeat: totalItens > 0 ? Infinity : 0,
            repeatDelay: 2
          }}
        >
          {expressoes[aboboraExpressao]}
        </motion.div>
        
        <AnimatePresence>
          {totalItens > 0 && (
            <motion.span
              className="abobora-badge"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              whileHover={{ scale: 1.2 }}
            >
              {totalItens}
            </motion.span>
          )}
        </AnimatePresence>

        {/* Efeito de brilho ao redor da abóbora */}
        <motion.div
          className="abobora-glow"
          animate={{
            opacity: [0.3, 0.7, 0.3],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.div>

      <CarrinhoModal 
        isOpen={modalAberto} 
        onClose={() => setModalAberto(false)} 
      />
    </>
  );
};

export default AboboraCarrinho;
