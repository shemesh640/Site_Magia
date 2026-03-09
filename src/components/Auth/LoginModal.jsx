import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { FaEnvelope, FaLock, FaUser, FaEye, FaEyeSlash } from 'react-icons/fa';
import './AuthModal.css';

const LoginModal = ({ isOpen, onClose, onSwitchToCadastro }) => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState('');
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    setErro('');

    if (!email || !senha) {
      setErro('Preencha todos os campos');
      return;
    }

    const sucesso = login(email, senha);
    if (sucesso) {
      onClose();
      setEmail('');
      setSenha('');
    } else {
      setErro('Email ou senha inválidos');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="auth-modal"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
          >
            <button className="modal-fechar" onClick={onClose}>×</button>

            <div className="auth-modal-conteudo">
              <div className="auth-header">
                <span className="auth-emoji">🔮</span>
                <h2>Bem-vindo de volta</h2>
                <p>Entre para acessar sua jornada mágica</p>
              </div>

              <form onSubmit={handleSubmit} className="auth-form">
                {erro && (
                  <motion.div
                    className="auth-erro"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    {erro}
                  </motion.div>
                )}

                <div className="auth-input-group">
                  <FaEnvelope className="auth-icon" />
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="auth-input"
                  />
                </div>

                <div className="auth-input-group">
                  <FaLock className="auth-icon" />
                  <input
                    type={mostrarSenha ? "text" : "password"}
                    placeholder="Senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    className="auth-input"
                  />
                  <button
                    type="button"
                    className="auth-eye"
                    onClick={() => setMostrarSenha(!mostrarSenha)}
                  >
                    {mostrarSenha ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>

                <motion.button
                  type="submit"
                  className="auth-submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Entrar
                </motion.button>

                <p className="auth-switch">
                  Ainda não tem uma conta?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSwitchToCadastro();
                    }}
                    className="auth-switch-button"
                  >
                    Criar conta
                  </button>
                </p>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default LoginModal;
