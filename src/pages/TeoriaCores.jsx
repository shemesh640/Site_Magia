// src/pages/TeoriaCores.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  GiPaintBrush,
  GiPaintRoller,
  GiPaintBucket,
  GiColorSwatch,
  GiColorWheel,
  GiGlassCelebration,
  GiSun,
  GiMoon,
  GiFire,
  GiWaterDrop,
  GiPlantSeed,
  GiCrystalGrowth,
  GiStonePile,
  GiSandstorm,
  GiLightBulb,
  GiSpellBook,
  GiCrystalBall,
  GiStarsStack,
  GiAbstract001,
  GiAbstract002,
  GiAbstract003,
  GiAbstract004,
  GiAbstract005,
  GiAbstract006,
  GiAbstract007,
  GiAbstract008,
  GiAbstract009,
  GiAbstract010
} from 'react-icons/gi';
import {
  FaHistory,
  FaBook,
  FaStar,
  FaSun,
  FaMoon,
  FaGlobe,
  FaPaintBrush,
  FaPalette,
  FaEye,
  FaBrain,
  FaHeart,
  FaLeaf,
  FaFire,
  FaWater,
  FaWind,
  FaMountain,
  FaGem
} from 'react-icons/fa';
import './TeoriaCores.css';

// Dados dos principais pensadores da teoria das cores
const pensadoresData = [
  {
    nome: "Isaac Newton",
    periodo: "1643-1727",
    contribuicao: "Criou o primeiro círculo cromático ao decompor a luz branca com um prisma, demonstrando que a cor é uma propriedade da luz. Publicou sua teoria em *Opticks* (1704).",
    imagem: "🔬",
    cor: "#4169e1"
  },
  {
    nome: "Johann Wolfgang von Goethe",
    periodo: "1749-1832",
    contribuicao: "Em sua *Teoria das Cores* (1810), desafiou Newton ao propor que a percepção das cores envolve processos subjetivos do cérebro. Lançou as bases da psicologia das cores.",
    imagem: "🎭",
    cor: "#ffd700"
  },
  {
    nome: "Eva Heller",
    periodo: "1948-2008",
    contribuicao: "Psicóloga e socióloga alemã, autora de *A Psicologia das Cores*. Demonstrou como as cores se relacionam com sentimentos de forma universal, baseada em experiências coletivas.",
    imagem: "📚",
    cor: "#9370db"
  },
  {
    nome: "Michel Pastoureau",
    periodo: "1947-presente",
    contribuicao: "Historiador francês, autor da série *Colorários* (Azul, Preto, Verde, Vermelho). Demonstrou como as cores são construções sociais que mudam ao longo da história.",
    imagem: "📜",
    cor: "#2e8b57"
  }
];

// Dados das cores principais
const coresData = [
  {
    nome: "Vermelho",
    hex: "#ff0000",
    rgb: "255, 0, 0",
    cmyk: "0, 100, 100, 0",
    comprimentoOnda: "~700 nm",
    frequencia: "~430 THz",
    elemento: "Fogo",
    chakra: "Básico (Muladhara)",
    signo: "Áries, Escorpião",
    emocoes: "Paixão, energia, excitação, raiva, perigo",
    positivo: "Coragem, força, liderança, vitalidade",
    negativo: "Agressividade, impulsividade, violência",
    fisiologia: "Ativa a circulação sanguínea, aumenta pressão arterial, estimula apetite [citation:1][citation:4]",
    simbolismo: "Amor, guerra, poder, revolução, sacrifício",
    usoMagico: "Proteção, energia sexual, vitalidade, coragem",
    curiosidade: "O vermelho desperta o apetite, por isso é usado por redes como McDonald's e Pizza Hut [citation:1]",
    arte: "Edvard Munch usou vermelhos em 'O Grito' para expressar ansiedade e 'sangue no céu' [citation:5]",
    icon: <GiFire />,
    imagem: "🔥"
  },
  {
    nome: "Azul",
    hex: "#0000ff",
    rgb: "0, 0, 255",
    cmyk: "100, 100, 0, 0",
    comprimentoOnda: "~475 nm",
    frequencia: "~630 THz",
    elemento: "Água",
    chakra: "Laríngeo (Vishuddha), Frontal (Ajna)",
    signo: "Sagitário, Aquário",
    emocoes: "Calma, serenidade, tristeza, melancolia",
    positivo: "Paz, confiança, lealdade, sabedoria, honestidade",
    negativo: "Frieza, distanciamento, passividade, tristeza",
    fisiologia: "Efeito sedativo, reduz pressão arterial, diminui respiração [citation:1][citation:5]",
    simbolismo: "Realeza, divindade, infinito, verdade, céu, mar",
    usoMagico: "Cura, paz, meditação, comunicação, verdade",
    curiosidade: "Azul é a cor preferida da maioria das pessoas no Ocidente. Na Idade Média, era a cor da realeza francesa [citation:6]",
    arte: "Pablo Picasso teve seu 'Período Azul' (1901-1904), pintando figuras melancólicas em tons de azul [citation:5]",
    icon: <GiWaterDrop />,
    imagem: "💧"
  },
  {
    nome: "Verde",
    hex: "#00ff00",
    rgb: "0, 255, 0",
    cmyk: "100, 0, 100, 0",
    comprimentoOnda: "~550 nm",
    frequencia: "~545 THz",
    elemento: "Terra",
    chakra: "Cardíaco (Anahata)",
    signo: "Touro, Virgem",
    emocoes: "Equilíbrio, harmonia, frescor, calma",
    positivo: "Esperança, cura, crescimento, prosperidade, saúde",
    negativo: "Inveja, ciúmes, imaturidade, doença",
    fisiologia: "Reduz ansiedade, alivia estresse, acalma o sistema nervoso [citation:1][citation:4]",
    simbolismo: "Natureza, fertilidade, renovação, sorte, ecologia",
    usoMagico: "Cura, prosperidade, crescimento espiritual, conexão com a natureza",
    curiosidade: "Atores esperam em 'green rooms' para acalmar os nervos antes de subir ao palco [citation:5]",
    arte: "Claude Monet, horticultor apaixonado, usou verdes exuberantes em suas pinturas de jardins, como na 'Ponte sobre o Lago de Lírios' [citation:5]",
    icon: <GiPlantSeed />,
    imagem: "🌿"
  },
  {
    nome: "Amarelo",
    hex: "#ffff00",
    rgb: "255, 255, 0",
    cmyk: "0, 0, 100, 0",
    comprimentoOnda: "~580 nm",
    frequencia: "~517 THz",
    elemento: "Ar",
    chakra: "Plexo Solar (Manipura)",
    signo: "Gêmeos, Leão",
    emocoes: "Alegria, otimismo, criatividade, ansiedade",
    positivo: "Intelecto, clareza, energia, comunicação, sabedoria",
    negativo: "Medo, covardia, superficialidade, crítica",
    fisiologia: "Estimula processos mentais, melhora tônus muscular [citation:1]",
    simbolismo: "Sol, ouro, luz, conhecimento, juventude",
    usoMagico: "Intelecto, comunicação, estudos, criatividade, alegria",
    curiosidade: "Nos EUA, amarelo é alegre; na França, simboliza ciúme e traição — no século X, casas de criminosos eram pintadas de amarelo [citation:5]",
    arte: "Paul Gauguin usou amarelo intenso em 'O Cristo Amarelo' para transmitir isolamento e piedade [citation:5]",
    icon: <GiSun />,
    imagem: "☀️"
  },
  {
    nome: "Laranja",
    hex: "#ffa500",
    rgb: "255, 165, 0",
    cmyk: "0, 35, 100, 0",
    elemento: "Fogo/Ar",
    chakra: "Sacral (Svadhisthana)",
    signo: "Leão, Sagitário",
    emocoes: "Entusiasmo, criatividade, aventura, calor",
    positivo: "Otimismo, sociabilidade, inovação, energia",
    negativo: "Superficialidade, exibicionismo, dependência",
    fisiologia: "Combate cansaço, aumenta otimismo, promove superação de crises depressivas [citation:1]",
    simbolismo: "Criatividade, outono, mudança, exotismo",
    usoMagico: "Criatividade, sucesso, atração, alegria",
    curiosidade: "Marc Rothko usava laranja para estimular emoções humanas básicas em suas grandes telas coloridas [citation:5]",
    arte: "Ferdinand du Puigaudeau usou laranja em 'Barcos à Vela ao Pôr do Sol' para projetar tom vibrante e energético [citation:5]",
    icon: <GiSandstorm />,
    imagem: "🍊"
  },
  {
    nome: "Roxo/Violeta",
    hex: "#800080",
    rgb: "128, 0, 128",
    cmyk: "0, 100, 0, 50",
    elemento: "Água/Éter",
    chakra: "Coronário (Sahasrara)",
    signo: "Peixes, Sagitário",
    emocoes: "Mistério, espiritualidade, introspecção, nostalgia",
    positivo: "Sabedoria, dignidade, criatividade, imaginação",
    negativo: "Arrogância, melancolia, excentricidade, isolamento",
    fisiologia: "Combate angústia e medo, convida à unificação com a alma [citation:1]",
    simbolismo: "Realeza, nobreza, magia, espiritualidade, mistério",
    usoMagico: "Espiritualidade, mediunidade, poder, proteção",
    curiosidade: "Até 1856, o roxo era a cor mais cara do mundo — feito de moluscos. Após a descoberta da mauveína, tornou-se acessível e perdeu a 'nobreza' [citation:4]",
    arte: "Georgia O'Keeffe usava roxo em flores como 'Petúnia' para enfatizar beleza: 'Se eu pintar a flor enorme, ninguém pode ignorar sua beleza' [citation:5]",
    icon: <GiCrystalGrowth />,
    imagem: "🔮"
  },
  {
    nome: "Rosa",
    hex: "#ff69b4",
    rgb: "255, 105, 180",
    cmyk: "0, 59, 29, 0",
    elemento: "Água",
    chakra: "Cardíaco (Anahata)",
    emocoes: "Amor, doçura, compaixão, delicadeza",
    positivo: "Afeição, romantismo, gentileza, ternura",
    negativo: "Imaturidade, fragilidade, superficialidade",
    simbolismo: "Amor incondicional, feminilidade, inocência",
    usoMagico: "Amor, amizade, cura emocional, autoestima",
    curiosidade: "Rosa claro associado ao romance; rosa escuro expressa diversão, emoção, energia e juventude [citation:1]",
    icon: <GiHeart />,
    imagem: "🌸"
  },
  {
    nome: "Marrom",
    hex: "#8b4513",
    rgb: "139, 69, 19",
    cmyk: "0, 50, 86, 45",
    elemento: "Terra",
    emocoes: "Estabilidade, conforto, segurança, tédio",
    positivo: "Confiabilidade, praticidade, simplicidade, solidez",
    negativo: "Materialismo, conservadorismo, severidade, rigidez",
    simbolismo: "Terra, lar, estabilidade, tradição, masculinidade",
    usoMagico: "Enraizamento, prosperidade material, proteção do lar",
    curiosidade: "É comum em produtos masculinos, transmitindo informalidade e materialismo [citation:1]",
    icon: <GiStonePile />,
    imagem: "🪵"
  },
  {
    nome: "Preto",
    hex: "#000000",
    rgb: "0, 0, 0",
    cmyk: "0, 0, 0, 100",
    elemento: "Éter/Absorção",
    emocoes: "Poder, mistério, elegância, luto",
    positivo: "Sofisticação, autoridade, proteção, formalidade",
    negativo: "Medo, opressão, vazio, depressão, luto",
    simbolismo: "Morte, renascimento, noite, infinito, elegância",
    usoMagico: "Proteção, absorção de energias negativas, introspecção",
    curiosidade: "Todas as cores têm maior efeito em um fundo preto [citation:1]. No Egito e Oriente Médio, simboliza renascimento [citation:5]",
    arte: "Francisco Goya criou as 'Pinturas Negras' (1819-1823) usando paletas escuras para expressar medo e ansiedade pós-guerra [citation:5]",
    icon: <GiMoon />,
    imagem: "🌑"
  },
  {
    nome: "Branco",
    hex: "#ffffff",
    rgb: "255, 255, 255",
    cmyk: "0, 0, 0, 0",
    elemento: "Luz/Todos",
    emocoes: "Paz, pureza, clareza, vazio",
    positivo: "Inocência, limpeza, simplicidade, recomeço",
    negativo: "Frieza, esterilidade, isolamento, vazio",
    simbolismo: "Paz, casamento, espiritualidade, hospitalidade",
    usoMagico: "Purificação, limpeza espiritual, proteção, paz",
    curiosidade: "No Ocidente, representa pureza e elegância; em várias sociedades orientais, está associado à morte e luto [citation:5]",
    arte: "Ary Scheffer usava branco para simbolizar clareza e paz em obras religiosas como 'A Tentação de Cristo' [citation:5]",
    icon: <GiLightBulb />,
    imagem: "✨"
  },
  {
    nome: "Cinza",
    hex: "#808080",
    rgb: "128, 128, 128",
    cmyk: "0, 0, 0, 50",
    elemento: "Terra/Neutro",
    emocoes: "Neutralidade, estabilidade, indecisão, monotonia",
    positivo: "Equilíbrio, praticidade, maturidade, discrição",
    negativo: "Tédio, depressão, frieza, indecisão",
    simbolismo: "Velhice, sabedoria, tecnologia, modernidade",
    usoMagico: "Equilíbrio, neutralização de energias, introspecção",
    curiosidade: "O cinza ganha destaque em estudos acadêmicos como símbolo da transição entre opostos [citation:7]",
    icon: <GiStonePile />,
    imagem: "🪨"
  }
];

// Cores por temperamento (Teoria dos Humores)
const temperamentosData = [
  { nome: "Sanguíneo", cor: "#ff0000", elemento: "Ar", descricao: "Alegre, otimista, sociável", corAssociada: "Vermelho" },
  { nome: "Colérico", cor: "#ffa500", elemento: "Fogo", descricao: "Irritável, ambicioso, energético", corAssociada: "Laranja" },
  { nome: "Melancólico", cor: "#0000ff", elemento: "Terra", descricao: "Triste, reflexivo, analítico", corAssociada: "Azul" },
  { nome: "Fleumático", cor: "#00ff00", elemento: "Água", descricao: "Calmo, paciente, controlado", corAssociada: "Verde" }
];

// Correspondências planetárias e alquímicas
const correspondenciasData = [
  { planeta: "Sol", cor: "#ffd700", metal: "Ouro", significado: "Consciência, ego, poder criativo" },
  { planeta: "Lua", cor: "#c0c0c0", metal: "Prata", significado: "Emoções, intuição, subconsciente" },
  { planeta: "Mercúrio", cor: "#ffa500", metal: "Mercúrio", significado: "Comunicação, intelecto" },
  { planeta: "Vênus", cor: "#00ff00", metal: "Cobre", significado: "Amor, beleza, harmonia" },
  { planeta: "Marte", cor: "#ff0000", metal: "Ferro", significado: "Ação, guerra, energia" },
  { planeta: "Júpiter", cor: "#0000ff", metal: "Estanho", significado: "Expansão, sabedoria, sorte" },
  { planeta: "Saturno", cor: "#000000", metal: "Chumbo", significado: "Estrutura, disciplina, tempo" }
];

const TeoriaCores = () => {
  const [corSelecionada, setCorSelecionada] = useState(null);
  const [pensadorSelecionado, setPensadorSelecionado] = useState(null);
  const [modoVisao, setModoVisao] = useState('cores'); // 'cores', 'pensadores', 'correspondencias'

  return (
    <div className="cores-page">
      {/* Hero Section */}
      <section className="cores-hero">
        <div className="cores-hero-overlay"></div>
        <div className="cores-hero-content">
          <motion.div
            className="hero-paleta"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <GiColorWheel className="hero-icon-principal" />
            <div className="hero-cor-lista">
              <span style={{ background: '#ff0000' }}></span>
              <span style={{ background: '#ffa500' }}></span>
              <span style={{ background: '#ffff00' }}></span>
              <span style={{ background: '#00ff00' }}></span>
              <span style={{ background: '#0000ff' }}></span>
              <span style={{ background: '#4b0082' }}></span>
              <span style={{ background: '#9400d3' }}></span>
            </div>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <GiPaintBrush className="hero-icon" /> Teoria das Cores
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Como as cores afetam nossas emoções, percepções e decisões — uma jornada de Newton a Goethe, da física à psicologia
          </motion.p>

          <motion.div 
            className="hero-quote"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <p>"É a sociedade que cria a cor, atribui-lhe definições e significados"</p>
            <cite>— Michel Pastoureau, historiador [citation:6]</cite>
          </motion.div>
        </div>
      </section>

      {/* Abas de navegação */}
      <section className="cores-abas">
        <div className="container">
          <div className="abas-container">
            <motion.button
              className={`aba-btn ${modoVisao === 'cores' ? 'ativa' : ''}`}
              onClick={() => setModoVisao('cores')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <GiColorSwatch /> Cores e Significados
            </motion.button>
            <motion.button
              className={`aba-btn ${modoVisao === 'pensadores' ? 'ativa' : ''}`}
              onClick={() => setModoVisao('pensadores')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaBook /> Pensadores da Cor
            </motion.button>
            <motion.button
              className={`aba-btn ${modoVisao === 'correspondencias' ? 'ativa' : ''}`}
              onClick={() => setModoVisao('correspondencias')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <GiStarsStack /> Correspondências Mágicas
            </motion.button>
          </div>
        </div>
      </section>

      {/* Conteúdo das Abas */}
      <section className="cores-conteudo">
        <div className="container">
          <AnimatePresence mode="wait">
            {/* Aba Cores e Significados */}
            {modoVisao === 'cores' && (
              <motion.div
                key="cores"
                className="conteudo-card"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <h2><GiColorSwatch /> Significado das Cores</h2>
                <p className="subtitulo">Cada cor carrega significados fisiológicos, culturais e simbólicos únicos [citation:1][citation:4][citation:5]</p>

                <div className="cores-grid">
                  {coresData.map((cor, index) => (
                    <motion.div
                      key={cor.nome}
                      className={`cor-card glass-effect ${corSelecionada === index ? 'selecionado' : ''}`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => setCorSelecionada(corSelecionada === index ? null : index)}
                      style={{ borderColor: cor.hex }}
                    >
                      <div className="cor-cabecalho">
                        <span className="cor-amostra" style={{ background: cor.hex }}></span>
                        <div className="cor-titulos">
                          <h3>{cor.nome}</h3>
                          <span className="cor-hex">{cor.hex}</span>
                        </div>
                        <span className="cor-icon">{cor.imagem}</span>
                      </div>

                      <div className="cor-emocoes">
                        <p><strong>Emoções:</strong> {cor.emocoes}</p>
                      </div>

                      <div className="cor-positivo-negativo">
                        <span className="positivo" style={{ background: `${cor.hex}30` }}>✓ {cor.positivo}</span>
                        <span className="negativo" style={{ background: `${cor.hex}30` }}>✗ {cor.negativo}</span>
                      </div>

                      <AnimatePresence>
                        {corSelecionada === index && (
                          <motion.div 
                            className="cor-detalhes"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                          >
                            <p><strong>Fisiologia:</strong> {cor.fisiologia}</p>
                            <p><strong>Elemento:</strong> {cor.elemento}</p>
                            <p><strong>Chakra:</strong> {cor.chakra || "—"}</p>
                            <p><strong>Signos:</strong> {cor.signo || "—"}</p>
                            <p><strong>Simbolismo cultural:</strong> {cor.simbolismo}</p>
                            <p><strong>Uso mágico:</strong> {cor.usoMagico}</p>
                            <p><strong>Curiosidade:</strong> {cor.curiosidade}</p>
                            {cor.arte && <p><strong>Na arte:</strong> {cor.arte}</p>}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Aba Pensadores da Cor */}
            {modoVisao === 'pensadores' && (
              <motion.div
                key="pensadores"
                className="conteudo-card"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <h2><FaBook /> Pensadores da Teoria das Cores</h2>
                <p className="subtitulo">Dos físicos aos psicólogos — a evolução do entendimento humano sobre as cores</p>

                <div className="pensadores-grid">
                  {pensadoresData.map((pensador, index) => (
                    <motion.div
                      key={pensador.nome}
                      className={`pensador-card glass-effect ${pensadorSelecionado === index ? 'selecionado' : ''}`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => setPensadorSelecionado(pensadorSelecionado === index ? null : index)}
                      style={{ borderColor: pensador.cor }}
                    >
                      <div className="pensador-cabecalho">
                        <span className="pensador-imagem">{pensador.imagem}</span>
                        <div className="pensador-titulos">
                          <h3>{pensador.nome}</h3>
                          <p className="pensador-periodo">{pensador.periodo}</p>
                        </div>
                      </div>

                      <p className="pensador-contribuicao">{pensador.contribuicao}</p>

                      <AnimatePresence>
                        {pensadorSelecionado === index && (
                          <motion.div 
                            className="pensador-detalhes"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                          >
                            <p><strong>Legado:</strong> Suas ideias fundamentaram o estudo moderno das cores e suas aplicações em arte, design e psicologia.</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>

                {/* Goethe e Newton: A Grande Controvérsia */}
                <motion.div 
                  className="controversia-card glass-effect"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h3>⚡ A Grande Controvérsia: Newton vs. Goethe</h3>
                  <p>Enquanto Newton via a cor como fenômeno puramente físico (a luz decomposta), Goethe defendia que a percepção humana é parte integrante da experiência cromática. Para Goethe, "as cores são ações e paixões da luz" — uma visão que, rejeitada pela ciência de sua época, hoje dialoga com a neurociência e a psicologia cognitiva [citation:1].</p>
                  <p>Goethe antecipou em dois séculos o que a psicologia moderna confirma: <strong>não vemos cores objetivamente; nosso cérebro as interpreta e lhes atribui significado</strong>.</p>
                </motion.div>
              </motion.div>
            )}

            {/* Aba Correspondências Mágicas */}
            {modoVisao === 'correspondencias' && (
              <motion.div
                key="correspondencias"
                className="conteudo-card"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <h2><GiStarsStack /> Correspondências Mágicas e Simbólicas</h2>
                <p className="subtitulo">Das tradições alquímicas à cromoterapia — as cores como portais energéticos</p>

                {/* Planetas e Metais */}
                <div className="correspondencias-section">
                  <h3>Planetas e Metais Alquímicos</h3>
                  <div className="planetas-grid">
                    {correspondenciasData.map((item, index) => (
                      <motion.div 
                        key={item.planeta}
                        className="planeta-card glass-effect"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <span className="planeta-cor" style={{ background: item.cor }}></span>
                        <h4>{item.planeta}</h4>
                        <p><strong>Metal:</strong> {item.metal}</p>
                        <p><small>{item.significado}</small></p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Temperamentos (Teoria dos Humores) */}
                <div className="correspondencias-section">
                  <h3>Os Quatro Temperamentos</h3>
                  <div className="temperamentos-grid">
                    {temperamentosData.map((temp, index) => (
                      <motion.div 
                        key={temp.nome}
                        className="temperamento-card glass-effect"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        style={{ borderColor: temp.cor }}
                      >
                        <h4>{temp.nome}</h4>
                        <p><strong>Elemento:</strong> {temp.elemento}</p>
                        <p><strong>Cor:</strong> {temp.corAssociada}</p>
                        <p className="temperamento-desc">{temp.descricao}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Cromoterapia */}
                <div className="correspondencias-section">
                  <h3>Cromoterapia: Cura pelas Cores</h3>
                  <p>A cromoterapia baseia-se no conhecimento de que as cores podem ajudar a restabelecer o equilíbrio perdido num corpo doente, através da contemplação e assimilação da energia cromática [citation:1]:</p>
                  
                  <div className="cromoterapia-grid">
                    <div className="cromoterapia-item"><span style={{ background: '#ff0000' }}></span> <strong>Vermelho:</strong> Promove circulação, cura doenças cardíacas</div>
                    <div className="cromoterapia-item"><span style={{ background: '#00ff00' }}></span> <strong>Verde:</strong> Ajuda com insônia e problemas nervosos</div>
                    <div className="cromoterapia-item"><span style={{ background: '#ffa500' }}></span> <strong>Laranja:</strong> Combate cansaço, aumenta otimismo</div>
                    <div className="cromoterapia-item"><span style={{ background: '#ffff00' }}></span> <strong>Amarelo:</strong> Melhora tônus muscular, processos mentais</div>
                    <div className="cromoterapia-item"><span style={{ background: '#0000ff' }}></span> <strong>Azul:</strong> Proporciona paz e tranquilidade</div>
                    <div className="cromoterapia-item"><span style={{ background: '#800080' }}></span> <strong>Violeta:</strong> Combate angústia e medo</div>
                  </div>
                </div>

                {/* O que a natureza ensina */}
                <motion.div 
                  className="natureza-card glass-effect"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  <h3>🌿 O que a natureza nos ensina</h3>
                  <p>"Na natureza não há plantas azuis comestíveis — por isso azul não é cor para comida. Só existe comida artificial azul. Insetos de coloração azul são geralmente venenosos." [citation:4]</p>
                  <p>A associação de verde e azul com higiene e limpeza vem da água limpa. Observar as cores da natureza é o princípio fundamental para escolher cores em design e magia.</p>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Aplicações Práticas */}
      <section className="cores-aplicacoes">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <FaEye /> Como as Cores Afetam Decisões e Emoções
          </motion.h2>

          <div className="aplicacoes-grid">
            <motion.div 
              className="aplicacao-card glass-effect"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3>🍔 Alimentação</h3>
              <p>O <strong>vermelho</strong> desperta o apetite — por isso McDonald's, Pizza Hut, KFC e Wendy o utilizam em logotipos e instalações [citation:1].</p>
              <p>O <strong>amarelo</strong> também estimula a fome, sendo usado por cadeias de fast-food para atrair viajantes [citation:5].</p>
            </motion.div>

            <motion.div 
              className="aplicacao-card glass-effect"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h3>🏦 Finanças</h3>
              <p>O <strong>azul</strong> inspira confiança e autoridade — ideal para bancos, seguradoras e instituições financeiras [citation:1].</p>
              <p>O <strong>roxo</strong> foi por séculos a cor da nobreza e do luxo, associado a produtos sofisticados [citation:4].</p>
            </motion.div>

            <motion.div 
              className="aplicacao-card glass-effect"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3>🏥 Saúde</h3>
              <p>O <strong>verde</strong> reduz ansiedade e cansaço — usado em salas de espera e "green rooms" para acalmar [citation:5].</p>
              <p>O <strong>branco</strong> transmite pureza e esterilidade, predominante em hospitais [citation:5].</p>
            </motion.div>
          </div>

          {/* Estudo de caso: O azul na história */}
          <motion.div 
            className="estudo-caso glass-effect"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3>📘 Estudo de Caso: A Ascensão do Azul</h3>
            <p>O azul teve a trajetória mais dramática na história ocidental. Inicialmente desprezado (os romanos o consideravam cor de bárbaros), a partir do século XII começou a ser associado à Virgem Maria e adotado pela realeza francesa. Hoje, é a cor preferida da maioria das pessoas no Ocidente [citation:6].</p>
            <p><strong>Moral da história:</strong> O significado das cores não é fixo — muda com a sociedade, a cultura e o tempo.</p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="cores-cta">
        <div className="container">
          <motion.div 
            className="cta-content glass-effect"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2>Explore o poder das cores</h2>
            <p>Livros, pigmentos e ferramentas para suas práticas cromáticas</p>
            <motion.button 
              className="cta-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = '/loja?categoria=cores'}
            >
              <GiPaintBrush /> Ver Produtos
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default TeoriaCores;
