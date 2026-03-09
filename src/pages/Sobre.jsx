import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  GiSpellBook,
  GiCrystalBall,
  GiFeather,
  GiInkQuill,
  GiScrollQuill,
  GiBookCover,
  GiBookAura,
  GiCandleSkull,
  GiCandleLight,
  GiPotionBall,
  GiArchiveResearch,
  GiStarSwirl,
  GiMoonOrbit,
  GiSunRadiant,
  GiTreeBranch,
  GiStonePile,
  GiStarsStack,
  GiCrossedChains,
  GiDragonHead
} from 'react-icons/gi';
import {
  FaHeart,
  FaUserAstronaut,
  FaHistory,
  FaBook,
  FaStar,
  FaMoon,
  FaSun,
  FaGlobe,
  FaHandsHelping,
  FaLeaf,
  FaFire,
  FaWater,
  FaWind,
  FaMountain,
  FaGem,
  FaQuoteRight,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
  FaClock
} from 'react-icons/fa';
import './Sobre.css';

// Dados da equipe (editável)
const equipeData = [
  {
    nome: "Morgana Blackwood",
    funcao: "Fundadora & Escritora Principal",
    descricao: "Morgana é uma estudiosa das tradições místicas há mais de 15 anos. Iniciou sua jornada no tarô e expandiu seus estudos para a cabala, astrologia e magia cerimonial. É a voz por trás dos textos do grimório.",
    imagem: "🔮",
    cor: "#9370db"
  },
  {
    nome: "Luna Silvestre",
    funcao: "Especialista em Magia Natural",
    descricao: "Luna dedica sua vida ao estudo das ervas, cristais e dos ciclos da natureza. É responsável pelos artigos sobre magia verde, rituais sazonais e a conexão com os elementais.",
    imagem: "🌿",
    cor: "#2e8b57"
  },
  {
    nome: "Thiago Lunaris",
    funcao: "Astrólogo e Numerólogo",
    descricao: "Thiago combina a astrologia tradicional com a numerologia pitagórica para criar análises profundas e acessíveis. É o responsável pelas calculadoras e interpretações astrológicas do site.",
    imagem: "⭐",
    cor: "#ffd700"
  }
];

// Dados da história do site (editável)
const historiaData = {
  fundacao: "2023",
  local: "Brasil",
  missao: "Oferecer um espaço de estudo, reflexão e prática para todos os buscadores da verdade, independentemente de tradição ou caminho espiritual.",
  visao: "Ser um farol de conhecimento místico na internet, unindo pesquisa académica, prática espiritual e acessibilidade.",
  valores: [
    "Respeito a todas as tradições",
    "Pesquisa e precisão histórica",
    "Acessibilidade e inclusão",
    "Caridade e acolhimento",
    "Liberdade de pensamento"
  ]
};

// Números do site
const numerosData = [
  { numero: "15+", label: "Páginas de Conteúdo", icon: <GiSpellBook /> },
  { numero: "50+", label: "Artigos Publicados", icon: <GiFeather /> },
  { numero: "10k+", label: "Visitantes Mensais", icon: <FaUserAstronaut /> },
  { numero: "1000+", label: "Usuários Cadastrados", icon: <FaHeart /> }
];

const Sobre = () => {
  const [refHistoria, inViewHistoria] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [refEquipe, inViewEquipe] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [refNumeros, inViewNumeros] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div className="sobre-page">
      {/* Hero Section */}
      <section className="sobre-hero">
        <div className="sobre-hero-overlay"></div>
        <div className="sobre-hero-content">
          <motion.div
            className="hero-simbolos"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <GiSpellBook className="hero-icon-principal" />
            <GiCrystalBall className="hero-icon-secundario" />
            <GiStarSwirl className="hero-icon-terciario" />
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Sobre Nós
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Conheça a história, a missão e as pessoas por trás do Grimório Moderno
          </motion.p>
        </div>
      </section>

      {/* Números do Site */}
      <section ref={refNumeros} className="sobre-numeros">
        <div className="container">
          <div className="numeros-grid">
            {numerosData.map((item, index) => (
              <motion.div
                key={index}
                className="numero-card glass-effect"
                initial={{ opacity: 0, y: 20 }}
                animate={inViewNumeros ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="numero-icon">{item.icon}</div>
                <h3>{item.numero}</h3>
                <p>{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Nossa História */}
      <section ref={refHistoria} className="sobre-historia">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inViewHistoria ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <FaHistory /> Nossa História
          </motion.h2>

          <div className="historia-conteudo">
            <motion.div 
              className="historia-texto glass-effect"
              initial={{ opacity: 0, x: -30 }}
              animate={inViewHistoria ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3>Como Tudo Começou</h3>
              <p>
                O <strong>Grimório Moderno</strong> nasceu em {historiaData.fundacao} de um sonho simples: 
                criar um espaço onde o conhecimento místico pudesse ser compartilhado de forma acessível, 
                precisa e acolhedora. Percebemos que havia uma lacuna entre os textos académicos densos 
                e as informações superficiais encontradas na internet.
              </p>
              <p>
                Começamos como um pequeno blog, escrito nas madrugadas por uma pessoa apaixonada por 
                tarô e mitologia. Com o tempo, outros estudiosos se juntaram, cada um trazendo sua 
                especialidade: astrologia, runas, cabala, magia natural. Hoje, somos uma comunidade 
                de buscadores, escritores e magos praticantes, unidos pelo desejo de compartilhar 
                conhecimento e acolher aqueles que estão no início de sua jornada.
              </p>
              <p>
                Nosso nome, <strong>Grimório Moderno</strong>, reflete nossa proposta: honrar a tradição 
                dos antigos grimórios — livros de conhecimento mágico — mas com linguagem acessível, 
                design acolhedor e respeito à diversidade de caminhos espirituais.
              </p>
            </motion.div>

            <motion.div 
              className="historia-missao glass-effect"
              initial={{ opacity: 0, x: 30 }}
              animate={inViewHistoria ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="missao-item">
                <h3>🎯 Missão</h3>
                <p>{historiaData.missao}</p>
              </div>

              <div className="missao-item">
                <h3>👁️ Visão</h3>
                <p>{historiaData.visao}</p>
              </div>

              <div className="missao-item">
                <h3>💫 Valores</h3>
                <ul>
                  {historiaData.valores.map((valor, index) => (
                    <li key={index}>{valor}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Nossa Equipe */}
      <section ref={refEquipe} className="sobre-equipe">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inViewEquipe ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <FaHeart /> Nossa Equipe
          </motion.h2>

          <p className="equipe-subtitulo">
            Conheça as pessoas que tornam este projeto possível
          </p>

          <div className="equipe-grid">
            {equipeData.map((pessoa, index) => (
              <motion.div
                key={index}
                className="pessoa-card glass-effect"
                initial={{ opacity: 0, y: 20 }}
                animate={inViewEquipe ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                style={{ borderColor: pessoa.cor }}
              >
                <div className="pessoa-imagem" style={{ background: `${pessoa.cor}30` }}>
                  <span>{pessoa.imagem}</span>
                </div>
                <h3>{pessoa.nome}</h3>
                <p className="pessoa-funcao" style={{ color: pessoa.cor }}>{pessoa.funcao}</p>
                <p className="pessoa-descricao">{pessoa.descricao}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Nossos Caminhos */}
      <section className="sobre-caminhos">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GiTreeBranch /> Os Caminhos que Exploramos
          </motion.h2>

          <div className="caminhos-lista">
            <motion.div 
              className="caminho-item glass-effect"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <GiCrystalBall className="caminho-icon" />
              <div>
                <h3>Tarô</h3>
                <p>Arcanos maiores e menores, métodos de tiragem, história e simbolismo</p>
              </div>
            </motion.div>

            <motion.div 
              className="caminho-item glass-effect"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <GiStonePile className="caminho-icon" />
              <div>
                <h3>Runas</h3>
                <p>Elder Futhark, mitologia nórdica, métodos de adivinhação</p>
              </div>
            </motion.div>

            <motion.div 
              className="caminho-item glass-effect"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <GiStarsStack className="caminho-icon" />
              <div>
                <h3>Astrologia</h3>
                <p>Signos, planetas, casas, gematria astrológica</p>
              </div>
            </motion.div>

            <motion.div 
              className="caminho-item glass-effect"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <GiTreeBranch className="caminho-icon" />
              <div>
                <h3>Cabala</h3>
                <p>Árvore da vida, sefirot, caminhos, misticismo judaico</p>
              </div>
            </motion.div>

            <motion.div 
              className="caminho-item glass-effect"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <GiCrossedChains className="caminho-icon" />
              <div>
                <h3>Umbanda & Quimbanda</h3>
                <p>Orixás, entidades, fundamentos das religiões afro-brasileiras</p>
              </div>
            </motion.div>

            <motion.div 
              className="caminho-item glass-effect"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <GiDragonHead className="caminho-icon" />
              <div>
                <h3>Goétia</h3>
                <p>Os 72 espíritos, grimórios, magia cerimonial</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Citação Final */}
      <section className="sobre-citacao">
        <div className="container">
          <motion.div 
            className="citacao-card glass-effect"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <FaQuoteRight className="citacao-icon" />
            <p className="citacao-texto">
              "Que este grimório seja um farol para todos os que buscam a luz do conhecimento, 
              independentemente do caminho que escolherem. Aqui, todas as tradições são honradas, 
              todas as perguntas são bem-vindas e todos os buscadores encontram um lar."
            </p>
            <p className="citacao-autor">— Equipe Grimório Moderno</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Sobre;
