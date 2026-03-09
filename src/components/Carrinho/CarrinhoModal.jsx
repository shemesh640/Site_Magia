import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaTrashAlt, FaPlus, FaMinus } from 'react-icons/fa';
import { useCarrinho } from '../../context/CarrinhoContext';
import './CarrinhoModal.css';

const CarrinhoModal = ({ isOpen, onClose }) => {
  const { itens, totalPreco, atualizarQuantidade, removerDoCarrinho } = useCarrinho();

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="carrinho-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="carrinho-modal glass-effect"
            initial={{ y: "-100vh", opacity: 0 }}
            animate={{ y: "0", opacity: 1 }}
            exit={{ y: "-100vh", opacity: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
          >
            <div className="modal-header">
              <h2 className="modal-titulo">Sua Abóbora de Compras 🎃</h2>
              <motion.button
                className="modal-fechar"
                onClick={onClose}
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaTimes />
              </motion.button>
            </div>

            <div className="modal-body">
              {itens.length === 0 ? (
                <div className="carrinho-vazio">
                  <span className="carrinho-vazio-emoji">✨</span>
                  <p>Sua abóbora está vazia... por enquanto!</p>
                  <button className="btn-continuar-comprando" onClick={onClose}>
                    Continuar Comprando
                  </button>
                </div>
              ) : (
                <>
                  <ul className="carrinho-lista">
                    {itens.map((item) => (
                      <motion.li
                        key={item.id}
                        className="carrinho-item"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                      >
                        <img src={item.imagem} alt={item.nome} className="item-imagem" />
                        <div className="item-detalhes">
                          <h4 className="item-nome">{item.nome}</h4>
                          <p className="item-preco-unitario">R$ {item.preco.toFixed(2)}</p>
                          <div className="item-quantidade-controle">
                            <motion.button
                              className="btn-quantidade"
                              onClick={() => atualizarQuantidade(item.id, item.quantidade - 1)}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <FaMinus />
                            </motion.button>
                            <span className="item-quantidade">{item.quantidade}</span>
                            <motion.button
                              className="btn-quantidade"
                              onClick={() => atualizarQuantidade(item.id, item.quantidade + 1)}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                            >
                              <FaPlus />
                            </motion.button>
                          </div>
                        </div>
                        <motion.button
                          className="btn-remover"
                          onClick={() => removerDoCarrinho(item.id)}
                          whileHover={{ scale: 1.1, color: '#ff4d4d' }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <FaTrashAlt />
                        </motion.button>
                      </motion.li>
                    ))}
                  </ul>

                  <div className="carrinho-resumo">
                    <p className="resumo-total">Total: <span>R$ {totalPreco.toFixed(2)}</span></p>
                    <motion.button
                      className="btn-finalizar-compra"
                      whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(156, 39, 176, 0.5)" }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Finalizar Encantamento
                    </motion.button>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CarrinhoModal;
