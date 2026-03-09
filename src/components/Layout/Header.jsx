import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import LoginModal from '../Auth/LoginModal';
import CadastroModal from '../Auth/CadastroModal';
import { FaUser, FaHeart, FaStore, FaBook, FaHome, FaSignOutAlt } from 'react-icons/fa';
import { GiCrystalBall, GiStonePile, GiStarsStack, GiCalculator, GiTreeBranch, GiHand, GiPaintBrush, GiPentagram } from 'react-icons/gi';
import './Header.css';

const Header = () => {
  const [loginAberto, setLoginAberto] = useState(false);
  const [cadastroAberto, setCadastroAberto] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuAberto(false);
    navigate('/');
  };

  return (
    <>
      <header className="header">
        <div className="header-container">
          <Link to="/" className="logo">
            <span className="logo-emoji">🔮</span>
            <span className="logo-text">Grimório Moderno</span>
          </Link>

          <nav className="nav-menu">
            <Link to="/" className="nav-link"><FaHome /> Início</Link>
            <Link to="/loja" className="nav-link"><FaStore /> Loja</Link>
            <Link to="/taro" className="nav-link"><GiCrystalBall /> Tarô</Link>
            <Link to="/runas" className="nav-link"><GiStonePile /> Runas</Link>
            <Link to="/astrologia" className="nav-link"><GiStarsStack /> Astrologia</Link>
            <Link to="/numerologia" className="nav-link"><GiCalculator /> Numerologia</Link>
            <Link to="/cabala" className="nav-link"><GiTreeBranch /> Cabala</Link>
            <Link to="/umbanda" className="nav-link"><GiHand /> Umbanda</Link>
            <Link to="/goetia" className="nav-link"><GiPentagram /> Goétia</Link>
            <Link to="/cores" className="nav-link"><GiPaintBrush /> Cores</Link>
            <Link to="/grimorio" className="nav-link"><FaBook /> Grimório</Link>
            <Link to="/contato" className="nav-link">Contato</Link>
          </nav>

          <div className="header-acoes">
            {usuario ? (
              <div className="usuario-menu">
                <motion.button
                  className="usuario-button"
                  onClick={() => setMenuAberto(!menuAberto)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FaUser />
                  <span>{usuario.nome}</span>
                </motion.button>

                <AnimatePresence>
                  {menuAberto && (
                    <motion.div
                      className="usuario-dropdown glass-effect"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <Link to="/perfil" className="dropdown-item" onClick={() => setMenuAberto(false)}>
                        <FaUser /> Meu Perfil
                      </Link>
                      <Link to="/favoritos" className="dropdown-item" onClick={() => setMenuAberto(false)}>
                        <FaHeart /> Favoritos
                      </Link>
                      <button className="dropdown-item logout" onClick={handleLogout}>
                        <FaSignOutAlt /> Sair
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <>
                <motion.button className="header-button login" onClick={() => setLoginAberto(true)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>Entrar</motion.button>
                <motion.button className="header-button cadastro" onClick={() => setCadastroAberto(true)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>Cadastrar</motion.button>
              </>
            )}
          </div>
        </div>
      </header>

      <LoginModal isOpen={loginAberto} onClose={() => setLoginAberto(false)} onSwitchToCadastro={() => { setLoginAberto(false); setCadastroAberto(true); }} />
      <CadastroModal isOpen={cadastroAberto} onClose={() => setCadastroAberto(false)} onSwitchToLogin={() => { setCadastroAberto(false); setLoginAberto(true); }} />
    </>
  );
};

export default Header;
