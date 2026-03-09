import React from 'react';
import { motion }m 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Perfil.css';

const Perfil = () => {
  const { usuario } = useAuth();
  const navigate = useNavigate();

  if (!usuario) {
    navigate('/');
    return null;
  }

  return (
    <div className="perfil-container">
      <motion.div 
        className="perfil-card glass-effect"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>Meu Perfil Mágico</h1>
        <div className="perfil-info">
          <p><strong>Nome:</strong> {usuario.nome}</p>
          <p><strong>Email:</strong> {usuario.email}</p>
          <p><strong>Membro desde:</strong> {new Date(usuario.dataCadastro).toLocaleDateString()}</p>
        </div>
      </motion.div>
    </div>
  );
};

export default Perfil;
