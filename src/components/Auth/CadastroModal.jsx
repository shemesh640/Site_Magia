import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { FaEnvelope, FaLock, FaUser, FaEye, FaEyeSlash } from 'react-icons/fa';
import './AuthModal.css';

const CadastroModal = ({ isOpen, onClose, onSwitchToLogin }) => {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [mostrarConfirmarSenha, setMostrarConfirmarSenha] = useState(false);
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState('');
  const { cadastro } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    setErro('');
    setSucesso('');

    if (!nome || !email || !senha || !confirmarSenha) {
      setErro('Preencha todos os campos');
      return;
    }

    if (senha.length < 6) {
      setErro('A senha deve ter pelo menos 6 caracteres');
      return;
    }

    if (senha !== confirmarSenha) {
      setErro('As senhas não coincidem');
      return;
    }

    const sucessoCadastro = cadastro(nome, email, senha); // Renomear a variável sucesso para evitar conflito
    if (sucessoCadastro) {
      setSucesso('Cadastro realizado com sucesso!');
      setTimeout(() => {
        onClose();
        setNome('');
        setEmail('');
        setSenha('');
        setConfirmarSenha('');
      }, 2000);
    } else {
      setErro('Erro ao realizar cadastro');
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
                <span className="auth-emoji">✨</span>
                <h2>Inicie sua jornada</h2>
                <p>Crie sua conta e desbloqueie poderes mágicos</p>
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

                {sucesso && (
                  <motion.div
                    className="auth-sucesso"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    {sucesso}
                  </motion.div>
                )}

                <div className="auth-input-group">
                  <FaUser className="auth-icon" />
                  <input
                    type="text"
                    placeholder="Nome"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    className="auth-input"
                  />
                </div>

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

                <div className="auth-input-group">
                  <FaLock className="auth-icon" />
                  <input
                    type={mostrarConfirmarSenha ? "text" : "password"}
                    placeholder="Confirmar Senha"
                    value={confirmarSenha}
                    onChange={(e) => setConfirmarSenha(e.target.value)}
                    className="auth-input"
                  />
                  <button
                    type="button"
                    className="auth-eye"
                    onClick={() => setMostrarConfirmarSenha(!mostrarConfirmarSenha)}
                  >
                    {mostrarConfirmarSenha ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>

                <motion.button
                  type="submit"
                  className="auth-submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Criar Conta
                </motion.button>

                <p className="auth-switch">
                  Já tem uma conta?{' '}
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSwitchToLogin();
                    }}
                    className="auth-switch-button"
                  >
                    Fazer login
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

export default CadastroModal;
