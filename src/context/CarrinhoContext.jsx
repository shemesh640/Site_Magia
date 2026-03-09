import React, { createContext, useState, useContext, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CarrinhoContext = createContext();

export const useCarrinho = () => {
  const context = useContext(CarrinhoContext);
  if (!context) throw new Error('useCarrinho deve ser usado dentro de CarrinhoProvider');
  return context;
};

export const CarrinhoProvider = ({ children }) => {
  const [itens, setItens] = useState([]);
  const [aboboraExpressao, setAboboraExpressao] = useState('neutra');

  // Carregar carrinho do localStorage
  useEffect(() => {
    const carrinhoSalvo = localStorage.getItem('@MagiaStore:carrinho');
    if (carrinhoSalvo) setItens(JSON.parse(carrinhoSalvo));
  }, []);

  // Salvar no localStorage e atualizar expressão da abóbora
  useEffect(() => {
    localStorage.setItem('@MagiaStore:carrinho', JSON.stringify(itens));
    
    // Lógica da expressão da abóbora
    if (itens.length === 0) setAboboraExpressao('neutra');
    else if (itens.length < 3) setAboboraExpressao('feliz');
    else if (itens.length < 6) setAboboraExpressao('animada');
    else setAboboraExpressao('assustada');
  }, [itens]);

  const adicionarAoCarrinho = (produto) => {
    setItens(prev => {
      const existe = prev.find(item => item.id === produto.id);
      if (existe) {
        return prev.map(item =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        );
      }
      return [...prev, { ...produto, quantidade: 1 }];
    });
  };

  const removerDoCarrinho = (produtoId) => {
    setItens(prev => prev.filter(item => item.id !== produtoId));
  };

  const atualizarQuantidade = (produtoId, quantidade) => {
    if (quantidade <= 0) {
      removerDoCarrinho(produtoId);
      return;
    }
    setItens(prev =>
      prev.map(item =>
        item.id === produtoId ? { ...item, quantidade } : item
      )
    );
  };

  const totalItens = itens.reduce((acc, item) => acc + item.quantidade, 0);
  const totalPreco = itens.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);

  return (
    <CarrinhoContext.Provider value={{
      itens,
      aboboraExpressao,
      totalItens,
      totalPreco,
      adicionarAoCarrinho,
      removerDoCarrinho,
      atualizarQuantidade
    }}>
      {children}
    </CarrinhoContext.Provider>
  );
};
