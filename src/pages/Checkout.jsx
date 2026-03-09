import React from 'react';
import { motion } from 'framer-motion';
import { useCarrinho } from '../context/CarrinhoContext';
import { useNavigate } from 'react-router-dom';
import './Checkout.css';

const Checkout = () => {
  const { itens, totalPreco } = useCarrinho();
  const navigate = useNavigate();

  if (itens.length === 0) {
    navigate('/loja');
    return null;
  }

  return (
    <div className="checkout-container">
      <motion.div 
        className="checkout-card glass-effect"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>Finalizar Compra 🎃</h1>
        
        <div className="checkout-resumo">
          <h2>Resumo do Pedido</h2>
          {itens.map(item => (
            <div key={item.id} className="checkout-item">
              <span>{item.nome} x{item.quantidade}</span>
              <span>R$ {(item.preco * item.quantidade).toFixed(2)}</span>
            </div>
          ))}
          <div className="checkout-total">
            <strong>Total:</strong>
            <strong>R$ {totalPreco.toFixed(2)}</strong>
          </div>
        </div>

        <form className="checkout-form">
          <h2>Dados de Entrega</h2>
          
          <input type="text" placeholder="Nome Completo" className="checkout-input" />
          <input type="text" placeholder="Endereço" className="checkout-input" />
          <input type="text" placeholder="Cidade" className="checkout-input" />
          <input type="text" placeholder="CEP" className="checkout-input" />

          <h2>Pagamento</h2>
          
          <select className="checkout-select">
            <option>Cartão de Crédito</option>
            <option>Pix</option>
            <option>Boleto</option>
          </select>

          <motion.button 
            type="submit"
            className="checkout-button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Finalizar Pedido
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
};

export default Checkout;
