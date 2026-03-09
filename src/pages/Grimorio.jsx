import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  GiSpellBook,
  GiFeather,
  GiInkQuill,
  GiStarSwirl
} from 'react-icons/gi';
import {
  FaBookOpen,
  FaHeart,
  FaComment,
  FaCalendarAlt,
  FaUserAstronaut,
  FaSearch,
  FaFilter,
  FaQuoteRight
} from 'react-icons/fa';
import './Grimorio.css';

const artigosData = [
  {
    id: 1,
    titulo: "O Chamado da Floresta: Encontrando Magia nas Árvores",
    subtitulo: "Uma carta para aqueles que sentem o vento sussurrar seu nome",
    autor: "Morgana Blackwood",
    data: "15 de Março de 2024",
    categoria: "Magia Natural",
    categoriaCor: "#2e8b57",
    imagem: "🌳",
    resumo: "Querido leitor, hoje acordei com o chamado das árvores. Venho compartilhar com você como a floresta pode ser nosso maior templo...",
    tempoLeitura: "8 min",
    destaque: true,
    comentarios: 12,
    likes: 47
  },
  {
    id: 2,
    titulo: "Sobre Aceitar a Sombra Que Há em Nós",
    subtitulo: "Uma reflexão sobre a jornada interior",
    autor: "Morgana Blackwood",
    data: "8 de Março de 2024",
    categoria: "Autoconhecimento",
    categoriaCor: "#9370db",
    imagem: "🌑",
    resumo: "Eu sei que você já sentiu medo da sua própria escuridão. Já se perguntou se os pensamentos sombrios são sagrados?",
    tempoLeitura: "12 min",
    destaque: true,
    comentarios: 34,
    likes: 89
  }
];

const categorias = [
  { nome: "Todos", cor: "#9c27b0" },
  { nome: "Magia Natural", cor: "#2e8b57" },
  { nome: "Autoconhecimento", cor: "#9370db" },
  { nome: "Rituais", cor: "#4682b4" }
];

const mensagemAutora = {
  titulo: "Querido Leitor, Querida Leitora...",
  texto: "Este grimório não é apenas um blog — é uma carta que escrevo para você todas as semanas. É o diário que compartilho com almas afins.",
  assinatura: "Com carinho e magia, Morgana"
};

const Grimorio = () => {
  const [artigoSelecionado, setArtigoSelecionado] = useState(null);
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todos");
  const [busca, setBusca] = useState("");
  const [mostrarMensagem, setMostrarMensagem] = useState(true);
  const [comentariosVisiveis, setComentariosVisiveis] = useState({});

  const artigosFiltrados = artigosData.filter(artigo => {
    const matchCategoria = categoriaAtiva === "Todos" || artigo.categoria === categoriaAtiva;
    const matchBusca = artigo.titulo.toLowerCase().includes(busca.toLowerCase());
    return matchCategoria && matchBusca;
  });

  const toggleComentarios = (id) => {
    setComentariosVisiveis(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="grimorio-page">
      <section className="grimorio-hero">
        <div className="grimorio-hero-overlay"></div>
        <div className="grimorio-hero-content">
          <GiSpellBook className="hero-icon" />
          <h1 className="grimorio-titulo-cursivo">O Grimório</h1>
          <p className="grimorio-subtitulo-cursivo">Onde a magia encontra as palavras</p>
          <div className="grimorio-quote">
            <FaQuoteRight className="quote-icon" />
            <p>"Escrevo para ti, que sentes o invisível"</p>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {mostrarMensagem && (
          <motion.section className="mensagem-autora" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            <div className="container">
              <div className="mensagem-card glass-effect">
                <button className="fechar-mensagem" onClick={() => setMostrarMensagem(false)}>×</button>
                <GiInkQuill className="mensagem-quill" />
                <h2 className="mensagem-titulo-cursivo">{mensagemAutora.titulo}</h2>
                <p>{mensagemAutora.texto}</p>
                <p className="assinatura-cursiva">{mensagemAutora.assinatura}</p>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <section className="grimorio-filtros">
        <div className="container">
          <div className="filtros-container">
            <div className="busca-container">
              <FaSearch className="busca-icon" />
              <input type="text" placeholder="Buscar nos escritos..." value={busca} onChange={(e) => setBusca(e.target.value)} className="busca-input" />
            </div>
            <div className="categorias-tags">
              {categorias.map(cat => (
                <button key={cat.nome} className={`categoria-tag ${categoriaAtiva === cat.nome ? 'ativa' : ''}`} onClick={() => setCategoriaAtiva(cat.nome)} style={{ borderColor: cat.cor }}>
                  {cat.nome}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grimorio-destaques">
        <div className="container">
          <div className="destaques-grid">
            {artigosFiltrados.map(artigo => (
              <div key={artigo.id} className="artigo-destaque-card glass-effect">
                <span className="artigo-imagem-grande">{artigo.imagem}</span>
                <h3 className="artigo-titulo-cursivo">{artigo.titulo}</h3>
                <p className="artigo-resumo">{artigo.resumo}</p>
                <div className="artigo-footer">
                  <div className="artigo-meta">
                    <span><FaCalendarAlt /> {artigo.data}</span>
                  </div>
                  <div className="artigo-acoes">
                    <button onClick={() => setArtigoSelecionado(artigo.id)}><FaBookOpen /> Ler</button>
                    <button onClick={() => toggleComentarios(artigo.id)}><FaComment /> {artigo.comentarios}</button>
                    <button><FaHeart /> {artigo.likes}</button>
                  </div>
                </div>
                {comentariosVisiveis[artigo.id] && (
                  <div className="artigo-comentarios">
                    <h4>Comentários</h4>
                    <p>Simulação de comentários...</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Grimorio;
