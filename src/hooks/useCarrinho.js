import { useContext } from 'react';
import { CarrinhoContext } from '../context/CarrinhoContext';

export const useCarrinho = () => {
  return useContext(CarrinhoContext);
};
