import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { produtos } from '../data/produtos';
import CardProduto from '../components/Produto/CardProduto';
import './Favoritos.css';

const Favoritos = () => {
  const { usuario, favoritos } = useAuth();
  const navigate = useNavigate();

  if (!usuario) {
    navigate('/');
    return null;
  }

  const produtosFavoritos = produtos.filter(p => favoritos.includes(p.id));

  return (
    <div className="favoritos-container">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        ❤️ Meus Favoritos
      </motion.h1>

      {produtosFavoritos.length === 0 ? (
        <motion.div 
          className="favoritos-vazio glass-effect"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <span className="favoritos-vazio-emoji">💔</span>
          <h3>Nenhum favorito ainda</h3>
          <p>Explore a loja e favorite seus itens mágicos</p>
          <button onClick={() => navigate('/loja')}>Ir para Loja</button>
        </motion.div>
      ) : (
        <div className="favoritos-grid">
          {produtosFavoritos.map(produto => (
            <CardProduto key={produto.id} produto={produto} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favoritos;
