import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaHeart, FaShoppingBag } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { useCarrinho } from '../../context/CarrinhoContext';
import './CardProduto.css';

const CardProduto = ({ produto }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const { isFavorito, toggleFavorito } = useAuth();
  const { adicionarAoCarrinho } = useCarrinho();
  const favoritado = isFavorito(produto.id);

  return (
    <motion.div
      ref={ref}
      className="card-produto glass-effect"
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      whileHover={{
        y: -10,
        boxShadow: "0 20px 30px rgba(156, 39, 176, 0.3)"
      }}
    >
      <div className="produto-imagem-container">
        <img
          src={produto.imagem}
          alt={produto.nome}
          className="produto-imagem"
        />
        <motion.div
          className="produto-encantamento"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
        >
          ✨ {produto.encantamento}
        </motion.div>
      </div>

      <div className="produto-info">
        <h3 className="produto-nome">{produto.nome}</h3>
        <p className="produto-descricao">{produto.descricao}</p>

        <div className="produto-preco-container">
          <span className="produto-preco">
            R$ {produto.preco.toFixed(2)}
          </span>
          <span className="produto-estoque">
            {produto.estoque} disponíveis
          </span>
        </div>

        <div className="produto-acoes">
          <motion.button
            className={`btn-favorito ${favoritado ? 'ativo' : ''}`}
            onClick={() => toggleFavorito(produto.id)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaHeart />
          </motion.button>

          <motion.button
            className="btn-carrinho"
            onClick={() => adicionarAoCarrinho(produto)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaShoppingBag />
            <span>Adicionar à Abóbora</span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default CardProduto;
