import React, { useState } from 'react';
import { motion } from 'framer-motion';
import CardProduto from '../components/Produto/CardProduto';
import FiltrosLoja from '../components/Produto/FiltrosLoja';
import { produtos } from '../data/produtos';
import Particles from 'react-tsparticles';
import './Loja.css';

const Loja = () => {
  const [categoriaSelecionada, setCategoriaSelecionada] = useState('todos');
  const [busca, setBusca] = useState('');

  const categorias = ['todos', 'velas', 'incensos', 'cristais', 'pocoes', 'acessorios'];

  const produtosFiltrados = produtos.filter(produto => {
    const matchCategoria = categoriaSelecionada === 'todos' || produto.categoria === categoriaSelecionada;
    const matchBusca = produto.nome.toLowerCase().includes(busca.toLowerCase()) ||
                      produto.descricao.toLowerCase().includes(busca.toLowerCase());
    return matchCategoria && matchBusca;
  });

  return (
    <div className="loja-container">
      {/* Partículas de fundo temáticas */}
      <Particles
        id="tsparticles"
        options={{
          background: {
            color: {
              value: "transparent",
            },
          },
          fpsLimit: 60,
          particles: {
            color: {
              value: ["#9c27b0", "#ffd700", "#8b0000"],
            },
            links: {
              color: "#9c27b0",
              distance: 150,
              enable: true,
              opacity: 0.2,
              width: 1,
            },
            move: {
              enable: true,
              speed: 1,
            },
            number: {
              density: {
                enable: true,
                area: 800,
              },
              value: 80,
            },
            opacity: {
              value: 0.3,
            },
            shape: {
              type: ["circle", "star"],
            },
            size: {
              value: { min: 1, max: 3 },
            },
          },
          detectRetina: true,
        }}
      />

      <div className="loja-header">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="loja-titulo"
        >
          🔮 Artefatos Mágicos
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="loja-subtitulo"
        >
          Cada item é encantado sob as fases da lua
        </motion.p>
      </div>

      <FiltrosLoja
        categorias={categorias}
        categoriaSelecionada={categoriaSelecionada}
        onCategoriaChange={setCategoriaSelecionada}
        busca={busca}
        onBuscaChange={setBusca}
      />

      <motion.div 
        className="produtos-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {produtosFiltrados.length > 0 ? (
          produtosFiltrados.map(produto => (
            <CardProduto key={produto.id} produto={produto} />
          ))
        ) : (
          <motion.div 
            className="sem-resultados"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            <span className="sem-resultados-emoji">🔮</span>
            <h3>Nenhum artefato encontrado</h3>
            <p>Tente outros termos de busca...</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default Loja;
