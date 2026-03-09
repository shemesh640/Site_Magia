import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaPinterest, FaYoutube, FaEnvelope } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <h3 className="footer-titulo">
              <span className="footer-emoji">🔮</span> Grimório Moderno
            </h3>
            <p className="footer-descricao">
              Um espaço para exploradores da magia, buscadores do conhecimento
              e praticantes de todas as tradições.
            </p>
          </div>

          <div className="footer-section">
            <h4>Navegação</h4>
            <ul className="footer-links">
              <li><Link to="/">Início</Link></li>
              <li><Link to="/loja">Loja</Link></li>
              <li><Link to="/grimorio">Grimório</Link></li>
              <li><Link to="/sobre">Sobre</Link></li>
              <li><Link to="/contato">Contato</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Caminhos</h4>
            <ul className="footer-links">
              <li><Link to="/taro">Tarô</Link></li>
              <li><Link to="/runas">Runas</Link></li>
              <li><Link to="/astrologia">Astrologia</Link></li>
              <li><Link to="/numerologia">Numerologia</Link></li>
              <li><Link to="/cabala">Cabala</Link></li>
              <li><Link to="/umbanda">Umbanda</Link></li>
              <li><Link to="/goetia">Goétia</Link></li>
              <li><Link to="/cores">Teoria das Cores</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Redes Mágicas</h4>
            <div className="footer-social">
              <a href="#" className="social-link"><FaInstagram /></a>
              <a href="#" className="social-link"><FaPinterest /></a>
              <a href="#" className="social-link"><FaYoutube /></a>
              <a href="#" className="social-link"><FaEnvelope /></a>
            </div>
            <p className="footer-newsletter">Receba magia no seu email:</p>
            <form className="footer-form">
              <input type="email" placeholder="Seu email" />
              <button type="submit">✨</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024 Grimório Moderno. Todos os direitos mágicos reservados.</p>
          <p>Feito com 🎃 e ✨ para os buscadores da verdade.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
