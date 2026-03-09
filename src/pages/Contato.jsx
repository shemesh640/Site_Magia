import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GiCrystalBall,
  GiSpellBook,
  GiFeather,
  GiInkQuill,
  GiStarSwirl,
  GiCandleLight,
  GiPotionBall,
  GiArchiveResearch
} from 'react-icons/gi';
import {
  FaHeart,
  FaHistory,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
  FaClock,
  FaInstagram,
  FaPinterest,
  FaYoutube,
  FaQuestionCircle,
  FaChevronDown,
  FaChevronUp
} from 'react-icons/fa';
import './Contato.css';

const faqData = [
  {
    pergunta: "Como posso marcar uma consulta de Tarô?",
    resposta: "Atualmente as consultas são marcadas diretamente através do nosso formulário de contato ou redes sociais. Em breve teremos um sistema de agendamento automático."
  },
  {
    pergunta: "Os produtos da loja são artesanais?",
    resposta: "Sim! A grande maioria dos nossos artefatos (velas, óleos, banhos) são produzidos artesanalmente pela nossa equipe sob as fases da lua apropriadas."
  },
  {
    pergunta: "Vocês enviam para todo o Brasil?",
    resposta: "Sim, enviamos nossos artefatos encantados para todos os cantos do país via Correios ou Transportadora."
  },
  {
    pergunta: "O Grimório aceita sugestões de temas?",
    resposta: "Com certeza! Adoramos ouvir o que nossos leitores querem estudar. Envie sua sugestão pelo formulário abaixo."
  }
];

const Contato = () => {
  const [formEmail, setFormEmail] = useState('');
  const [formAssunto, setFormAssunto] = useState('');
  const [formMensagem, setFormMensagem] = useState('');
  const [enviado, setEnviado] = useState(false);
  const [faqAberto, setFaqAberto] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnviado(true);
    setTimeout(() => {
      setEnviado(false);
      setFormEmail('');
      setFormAssunto('');
      setFormMensagem('');
    }, 3000);
  };

  return (
    <div className="contato-page">
      <section className="contato-hero">
        <div className="contato-hero-overlay"></div>
        <div className="contato-hero-content">
          <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            Fale Conosco
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            Dúvidas, sugestões ou apenas um olá mágico? Estamos aqui para te ouvir.
          </motion.p>
        </div>
      </section>

      <section className="contato-secao">
        <div className="container">
          <div className="contato-grid">
            <motion.div className="contato-info glass-effect" initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h2><GiCrystalBall /> Canais de Contato</h2>
              <div className="info-item"><FaEnvelope /> <p>contato@grimoriomoderno.com.br</p></div>
              <div className="info-item"><FaInstagram /> <p>@grimoriomoderno</p></div>
              <div className="info-item"><FaClock /> <p>Seg - Sex: 09h às 18h</p></div>
              <div className="info-item"><FaMapMarkerAlt /> <p>Brasil - Enviamos para todo o país</p></div>
            </motion.div>

            <motion.div className="contato-form-container glass-effect" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h2><GiFeather /> Envie uma Mensagem</h2>
              <form onSubmit={handleSubmit}>
                <input type="email" placeholder="Seu email mágico" value={formEmail} onChange={(e) => setFormEmail(e.target.value)} required />
                <input type="text" placeholder="Assunto" value={formAssunto} onChange={(e) => setFormAssunto(e.target.value)} required />
                <textarea placeholder="Sua mensagem..." value={formMensagem} onChange={(e) => setFormMensagem(e.target.value)} required></textarea>
                <button type="submit" disabled={enviado}>{enviado ? '✨ Enviado!' : 'Enviar Mensagem'}</button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="faq-secao">
        <div className="container">
          <h2 className="titulo-central"><FaQuestionCircle /> Perguntas Frequentes</h2>
          <div className="faq-grid">
            {faqData.map((item, index) => (
              <div key={index} className="faq-item glass-effect" onClick={() => setFaqAberto(faqAberto === index ? null : index)}>
                <div className="faq-pergunta">
                  <h3>{item.pergunta}</h3>
                  {faqAberto === index ? <FaChevronUp /> : <FaChevronDown />}
                </div>
                <AnimatePresence>
                  {faqAberto === index && (
                    <motion.div className="faq-resposta" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                      <p>{item.resposta}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contato;
