import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  GiTreeBranch,
  GiCrystalBall,
  GiSpellBook,
  GiStarsStack,
  GiThorHammer,
  GiWisdom,
  GiInfinity,
  GiPlanetConquest,
  GiStarSwirl
} from 'react-icons/gi';
import { FaHistory, FaCalculator, FaRoad } from 'react-icons/fa';
import './Cabala.css';

// Dados das 10 Sefirot [citation:6]
const sefirotData = [
  {
    numero: 1,
    nome: "Keter",
    nomeHebraico: "כתר",
    significado: "Coroa",
    descricao: "A Coroa é a vontade primordial, o primeiro impulso da criação. Representa o infinito além da compreensão, a fonte de toda a luz. É o 'Nada' do qual tudo emerge.",
    cor: "#ffffff",
    elemento: "Nada (Ayin)",
    divino: "A Vontade de Deus",
    arquétipo: "O Ancião dos Dias",
    parteCorpo: "Topo da cabeça",
    letra: "א (Aleph)",
    valor: 1,
    arquetipo: "Coroa",
    experiencia: "Êxtase além do ser",
    correspondecia: "O Infinito (Ein Sof)"
  },
  {
    numero: 2,
    nome: "Chokhmah",
    nomeHebraico: "חכמה",
    significado: "Sabedoria",
    descricao: "A Sabedoria é o primeiro lampejo de insight, a centelha criativa. É o 'Pai' de toda a criação, a sabedoria primordial que contém todas as coisas em potencial.",
    cor: "#4169e1",
    elemento: "Fogo",
    divino: "Deus Pai",
    arquétipo: "O Sábio",
    parteCorpo: "Hemisfério direito do cérebro",
    letra: "י (Yod)",
    valor: 10,
    arquetipo: "Ponto de partida",
    experiencia: "Visão transcendente",
    correspondecia: "O Mago (Tarô)"
  },
  {
    numero: 3,
    nome: "Binah",
    nomeHebraico: "בינה",
    significado: "Inteligéncia",
    descricao: "A Inteligéncia é a 'Mãe' que recebe a centelha de Chokhmah e a desenvolve em entendimento completo. É o útero cósmico onde as ideias tomam forma.",
    cor: "#8b0000",
    elemento: "Água",
    divino: "Deus Mãe",
    arquétipo: "A Grande Mãe",
    parteCorpo: "Hemisfério esquerdo do cérebro",
    letra: "ה (Hei)",
    valor: 5,
    arquetipo: "Vaso receptivo",
    experiencia: "Compreensão profunda",
    correspondecia: "A Sacerdotisa (Tarô)"
  },
  {
    numero: 4,
    nome: "Chesed",
    nomeHebraico: "חסד",
    significado: "Misericórdia",
    descricao: "A Misericórdia é o amor expansivo e incondicional. É a força da doação, da bondade e da graça que se estende a toda a criação.",
    cor: "#2e8b57",
    elemento: "Ar",
    divino: "O Amor de Deus",
    arquétipo: "O Rei Bondoso",
    parteCorpo: "Braço direito",
    letra: "א (Aleph) no caminho",
    valor: 1,
    arquetipo: "Expansão",
    experiencia: "Amor incondicional",
    correspondecia: "A Imperatriz (Tarô)"
  },
  {
    numero: 5,
    nome: "Gevurah",
    nomeHebraico: "גבדרה",
    significado: "Severidade",
    descricao: "A Severidade é o julgamento, a disciplina e a força. É o poder de restringir, de estabelecer limites e de exercer justiça. Complementa Chesed.",
    cor: "#ff4500",
    elemento: "Fogo",
    divino: "A Justiça de Deus",
    arquétipo: "O Juiz",
    parteCorpo: "Braço esquerdo",
    letra: "פ (Peh) no caminho",
    valor: 80,
    arquetipo: "Contração",
    experiencia: "Força disciplinada",
    correspondecia: "A Justiça/Força (Tarô)"
  },
  {
    numero: 6,
    nome: "Tiferet",
    nomeHebraico: "תפארת",
    significado: "Beleza",
    descricao: "A Beleza é o equilíbrio harmonioso entre Chesed e Gevurah. É o coração da Árvore, a compaixão, a verdade e a beleza que integra todos os opostos.",
    cor: "#ffd700",
    elemento: "Ar",
    divino: "O Filho de Deus",
    arquétipo: "O Salvador",
    parteCorpo: "Tronco (coração)",
    letra: "ו (Vav)",
    valor: 6,
    arquetipo: "Equilíbrio",
    experiencia: "Paz interior",
    correspondecia: "O Imperador (Tarô)"
  },
  {
    numero: 7,
    nome: "Netzach",
    nomeHebraico: "נצח",
    significado: "Eternidade",
    descricao: "A Eternidade é a vitória persistente, a força que supera obstáculos através do tempo. Representa o impulso, a ambição e o ritmo eterno da vida.",
    cor: "#90ee90",
    elemento: "Terra",
    divino: "A Eternidade de Deus",
    arquétipo: "O Guerreiro",
    parteCorpo: "Perna direita",
    letra: "נ (Nun)",
    valor: 50,
    arquetipo: "Persisténcia",
    experiencia: "Vitória duradoura",
    correspondecia: "O Carro (Tarô)"
  },
  {
    numero: 8,
    nome: "Hod",
    nomeHebraico: "הוד",
    significado: "Majestade",
    descricao: "A Majestade é a glória, a rendição e o reconhecimento da grandeza divina. É a humildade que permite receber a luz e transmiti-la adiante.",
    cor: "#ffa500",
    elemento: "Terra",
    divino: "A Glória de Deus",
    arquétipo: "O Sábio Humilde",
    parteCorpo: "Perna esquerda",
    letra: "ה (Hei)",
    valor: 5,
    arquetipo: "Rendição",
    experiencia: "Gratidão",
    correspondecia: "O Eremita (Tarô)"
  },
  {
    numero: 9,
    nome: "Yesod",
    nomeHebraico: "יסוד",
    significado: "Fundamento",
    descricao: "O Fundamento é a base que conecta todos os mundos superiores à realidade física. É o canal através do qual a energia flui para Malkhut. Representa a conexão, o sonho e o inconsciente.",
    cor: "#9370db",
    elemento: "Ar",
    divino: "O Fundamento de Deus",
    arquétipo: "O Conector",
    parteCorpo: "Órgãos genitais",
    letra: "ל (Lamed)",
    valor: 30,
    arquetipo: "Conexão",
    experiencia: "União",
    correspondecia: "A Roda da Fortuna (Tarô)"
  },
  {
    numero: 10,
    nome: "Malkhut",
    nomeHebraico: "מלכות",
    significado: "Reino",
    descricao: "O Reino é a manifestação final de toda a energia divina no mundo física. É a presença de Deus na matéria, o propósito da criação. É onde vivemos e realizamos nossa jornada espiritual.",
    cor: "#4b0082",
    elemento: "Terra",
    divino: "A Presença de Deus (Shekinah)",
    arquétipo: "A Noiva, a Rainha",
    parteCorpo: "Pés",
    letra: "ת (Tav)",
    valor: 400,
    arquetipo: "Manifestação",
    experiencia: "Realização",
    correspondecia: "O Mundo (Tarô)"
  }
];

// Dados dos 4 Mundos [citation:1][citation:3][citation:9]
const mundosData = [
  {
    nome: "Atzilut",
    nomeHebraico: "אצילות",
    significado: "Emanação",
    cor: "#ffffff",
    descricao: "O mundo da Emanação é o mais elevado. Nele, a luz divina brilha sem véus, e tudo é uno com o Criador. Não há senso de 'eu' separado. É a consciéncia pura da Unidade. [citation:9]",
    letraTetragrama: "י (Yud)",
    nivelAlma: "Yechidah (Unidade com Deus)",
    anjos: "Nenhum (além da separação)",
    consciencia: "Unidade absoluta",
    experiencia: "Êxtase divino"
  },
  {
    nome: "Beriá",
    nomeHebraico: "בריאה",
    significado: "Criação",
    cor: "#4169e1",
    descricao: "O mundo da Criação é o primeiro véu. A substância emerge do 'nada'. É o mundo do Trono Divino e das inteligéncias superiores. Morada dos Serafins, os anjos de fogo. [citation:9]",
    letraTetragrama: "ה (Hei) primeira",
    nivelAlma: "Chayah (Vida divina)",
    anjos: "Serafins (anjos de fogo)",
    consciencia: "Existéncia potencial",
    experiencia: "Inteligéncia pura"
  },
  {
    nome: "Yetzirá",
    nomeHebraico: "יצירה",
    significado: "Formação",
    cor: "#ffd700",
    descricao: "O mundo da Formação é onde as formas tomam contorno. É o mundo dos anjos e das emoções arquetípicas. Morada das Chayot Hakodesh (Criaturas Sagradas) e onde as emoções humanas encontram sua origem. [citation:9]",
    letraTetragrama: "ו (Vav)",
    nivelAlma: "Neshamah (Alma divina)",
    anjos: "Chayot Hakodesh (Criaturas Sagradas)",
    consciencia: "Forma genérica",
    experiencia: "Emoção espiritual"
  },
  {
    nome: "Assiyá",
    nomeHebraico: "עשייה",
    significado: "Ação",
    cor: "#4b0082",
    descricao: "O mundo da Ação é o mais denso. Inclui tanto os reinos espirituais inferiores quanto nosso mundo físico. É onde a Divindade está mais oculta, e onde temos a tarefa de revelar a santidade no mundano. [citation:3]",
    letraTetragrama: "ה (Hei) final",
    nivelAlma: "Nefesh (Alma vital) e Ruach (Espírito)",
    anjos: "Anjos da ação (Erelim)",
    consciencia: "Existéncia individual",
    experiencia: "Realidade física"
  }
];

// Dados das 22 Letras [citation:2]
const letrasHebraicas = [
  { letra: "א", nome: "Aleph", significado: "Boi, mestre, unidade", valor: 1, cor: "#e0e0e0", caminho: 1 },
  { letra: "ב", nome: "Beth", significado: "Casa", valor: 2, cor: "#ffd700", caminho: 2 },
  { letra: "ג", nome: "Gimel", significado: "Camelo, ponte", valor: 3, cor: "#90ee90", caminho: 3 },
  { letra: "ה", nome: "Daleth", significado: "Porta", valor: 4, cor: "#ffa500", caminho: 4 },
  { letra: "ו", nome: "Hei", significado: "Janela, revelação", valor: 5, cor: "#4169e1", caminho: 5 },
  { letra: "ז", nome: "Vav", significado: "Gancho, conexão", valor: 6, cor: "#9370db", caminho: 6 },
  { letra: "ח", nome: "Zayin", significado: "Arma, sustento", valor: 7, cor: "#ff69b4", caminho: 7 },
  { letra: "ט", nome: "Chet", significado: "Vida, proteção", valor: 8, cor: "#2e8b57", caminho: 8 },
  { letra: "י", nome: "Tet", significado: "Serpente, inclinação", valor: 9, cor: "#8b0000", caminho: 9 },
  { letra: "כ", nome: "Yod", significado: "Mão, criação", valor: 10, cor: "#1e90ff", caminho: 10 },
  { letra: "ל", nome: "Kaf", significado: "Palma da mão", valor: 20, cor: "#8b4513", caminho: 11 },
  { letra: "מ", nome: "Lamed", significado: "Aguilhão, aprender", valor: 30, cor: "#ffd700", caminho: 12 },
  { letra: "נ", nome: "Mem", significado: "Água", valor: 40, cor: "#1e90ff", caminho: 13 },
  { letra: "ס", nome: "Nun", significado: "Peixe, herdeiro", valor: 50, cor: "#20b2aa", caminho: 14 },
  { letra: "ע", nome: "Samech", significado: "Apoio", valor: 60, cor: "#9370db", caminho: 15 },
  { letra: "ף", nome: "Ayin", significado: "Olho", valor: 70, cor: "#2f4f4f", caminho: 16 },
  { letra: "פ", nome: "Pei", significado: "Boca", valor: 80, cor: "#ff8c00", caminho: 17 },
  { letra: "צ", nome: "Tzadi", significado: "Justo, caça", valor: 90, cor: "#4682b4", caminho: 18 },
  { letra: "ק", nome: "Kuf", significado: "Macaco, círculo", valor: 100, cor: "#b22222", caminho: 19 },
  { letra: "ר", nome: "Resh", significado: "Cabeça, pobreza", valor: 200, cor: "#a9a9a9", caminho: 20 },
  { letra: "ש", nome: "Shin", significado: "Dente, fogo", valor: 300, cor: "#ffa07a", caminho: 21 },
  { letra: "ת", nome: "Tav", significado: "Sinal, verdade", valor: 400, cor: "#483d8b", caminho: 22 }
];

const Cabala = () => {
  const [sefiraSelecionada, setSefiraSelecionada] = useState(null);
  const [mundoSelecionado, setMundoSelecionado] = useState(null);
  const [letraSelecionada, setLetraSelecionada] = useState(null);
  const [modoVisao, setModoVisao] = useState('arvore'); // 'arvore', 'mundos', 'letras'
  const [nomeInput, setNomeInput] = useState('');
  const [resultadoGematria, setResultadoGematria] = useState(null);

  // Calculadora de Gematria [citation:2]
  const calcularGematria = () => {
    if (!nomeInput.trim()) return;

    const nomeLimpo = nomeInput.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    
    // Tabela de conversão simplificada (portugués -> hebraico)
    const tabelaConversao = {
      'A': 1, 'B': 2, 'C': 3, 'D': 4, 'E': 5, 'F': 6, 'G': 3, 'H': 8,
      'I': 10, 'J': 10, 'K': 20, 'L': 30, 'M': 40, 'N': 50, 'O': 70,
      'P': 80, 'Q': 100, 'R': 200, 'S': 300, 'T': 400, 'U': 6,
      'V': 6, 'W': 6, 'X': 60, 'Y': 10, 'Z': 7
    };

    let soma = 0;
    for (let char of nomeLimpo) {
      if (tabelaConversao[char]) {
        soma += tabelaConversao[char];
      }
    }

    // Reduzir o número (exceto mestres)
    let numeroReduzido = soma;
    while (numeroReduzido > 9 && numeroReduzido !== 11 && numeroReduzido !== 22 && numeroReduzido !== 33) {
      numeroReduzido = numeroReduzido.toString().split('').reduce((acc, d) => acc + parseInt(d), 0);
    }

    // Encontrar a Sefirá correspondente pelo valor reduzido
    const sefiraCorrespondente = sefirotData.find(s => s.valor === numeroReduzido) || 
                                  (numeroReduzido <= 10 ? sefirotData[numeroReduzido - 1] : null);

    setResultadoGematria({
      nomeOriginal: nomeInput,
      valorTotal: soma,
      valorReduzido: numeroReduzido,
      sefira: sefiraCorrespondente
    });
  };

  return (
    <div className="cabala-page">
      {/* Hero Section */}
      <section className="cabala-hero">
        <div className="cabala-hero-overlay"></div>
        <div className="cabala-hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <GiTreeBranch className="hero-icon" /> Cabala
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            A tradição mística do judaísmo — "Receber" a sabedoria divina através da Árvore da Vida [citation:6]
          </motion.p>
        </div>
      </section>

      {/* História da Cabala */}
      <section className="cabala-historia">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <FaHistory /> A História da Cabala
          </motion.h2>

          <div className="historia-grid">
            <motion.div 
              className="historia-card glass-effect"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3>Origens e Significado</h3>
              <p>A palavra <strong>Cabala</strong> vem da raiz hebraica <em>Kabbel</em> (קַבָּלָה), que significa <strong>"receber"</strong>. É a tradição mística do judaísmo que busca explicar a relação entre o Infinito (Ein Sof) e a criação finita. [citation:6]</p>
              <p>Os primeiros sinais do misticismo judaico podem ser encontrados a partir do <strong>século I</strong>, mas com as descobertas dos Manuscritos do Mar Morto, sabe-se que o conhecimento é anterior. [citation:6]</p>
            </motion.div>

            <motion.div 
              className="historia-card glass-effect"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3>O Zohar e os Grandes Mestres</h3>
              <p>O livro mais importante da Cabala é o <strong>Zohar</strong> (Esplendor), atribuído ao rabino <strong>Simeon Bar Yochai</strong> (século II). Na Idade Média, Moses de Leon (m. 1305) o popularizou na Espanha. [citation:6]</p>
              <p>Outros grandes mestres incluem <strong>Moisés Cordovero</strong> (teórico do sistema) e <strong>Isaac Luria</strong> (o Ari), que desenvolveu a cosmologia lurianica no século XVI em Safed. [citation:6]</p>
            </motion.div>

            <motion.div 
              className="historia-card glass-effect"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3>Os 32 Caminhos da Sabedoria</h3>
              <p>O <strong>Sefer Yetzirah</strong> (Livro da Formação), um dos textos mais antigos da Cabala (séc. II-VI), declara: <em>"Em trinta e dois caminhos maravilhosos de sabedoria, Deus criou o Seu universo"</em>. [citation:8]</p>
              <p>Esses 32 caminhos são as <strong>10 Sefirot</strong> + as <strong>22 letras do alfabeto hebraico</strong>, a base de toda a criação. [citation:2][citation:8]</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Abas de navegação */}
      <section className="cabala-abas">
        <div className="container">
          <div className="abas-container">
            <motion.button
              className={`aba-btn ${modoVisao === 'arvore' ? 'ativa' : ''}`}
              onClick={() => setModoVisao('arvore')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <GiTreeBranch /> Árvore da Vida
            </motion.button>
            <motion.button
              className={`aba-btn ${modoVisao === 'mundos' ? 'ativa' : ''}`}
              onClick={() => setModoVisao('mundos')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <GiPlanetConquest /> Os 4 Mundos
            </motion.button>
            <motion.button
              className={`aba-btn ${modoVisao === 'letras' ? 'ativa' : ''}`}
              onClick={() => setModoVisao('letras')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <GiSpellBook /> As 22 Letras
            </motion.button>
          </div>
        </div>
      </section>

      {/* Conteúdo das Abas */}
      <section className="cabala-conteudo">
        <div className="container">
          <AnimatePresence mode="wait">
            {/* Aba Árvore da Vida */}
            {modoVisao === 'arvore' && (
              <motion.div
                key="arvore"
                className="conteudo-card"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <h2><GiTreeBranch /> A Árvore da Vida (Etz HaChayim)</h2>
                <p className="subtitulo">10 Sefirot conectadas por 22 caminhos — os 32 caminhos da sabedoria [citation:2][citation:8]</p>

                {/* Diagrama da Árvore da Vida (representação visual) */}
                <div className="arvore-container">
                  {/* Pilar Central */}
                  <div className="pilar central">
                    <div className="linha-vertical"></div>
                  </div>
                  
                  {/* Sefirot */}
                  <div className="sefirot-grid">
                    {/* Triângulo Superior */}
                    <motion.div 
                      className="sefira-card keter"
                      style={{ borderColor: sefirotData[0].cor, background: `${sefirotData[0].cor}20` }}
                      onClick={() => setSefiraSelecionada(sefiraSelecionada === 0 ? null : 0)}
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className="sefira-numero">1</span>
                      <span className="sefira-nome">Keter</span>
                      <span className="sefira-hebraico">כתר</span>
                    </motion.div>

                    <motion.div 
                      className="sefira-card chokhmah"
                      style={{ borderColor: sefirotData[1].cor, background: `${sefirotData[1].cor}20` }}
                      onClick={() => setSefiraSelecionada(sefiraSelecionada === 1 ? null : 1)}
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className="sefira-numero">2</span>
                      <span className="sefira-nome">Chokhmah</span>
                      <span className="sefira-hebraico">חכמה</span>
                    </motion.div>

                    <motion.div 
                      className="sefira-card binah"
                      style={{ borderColor: sefirotData[2].cor, background: `${sefirotData[2].cor}20` }}
                      onClick={() => setSefiraSelecionada(sefiraSelecionada === 2 ? null : 2)}
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className="sefira-numero">3</span>
                      <span className="sefira-nome">Binah</span>
                      <span className="sefira-hebraico">בינה</span>
                    </motion.div>

                    {/* Triângulo Moral */}
                    <motion.div 
                      className="sefira-card chesed"
                      style={{ borderColor: sefirotData[3].cor, background: `${sefirotData[3].cor}20` }}
                      onClick={() => setSefiraSelecionada(sefiraSelecionada === 3 ? null : 3)}
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className="sefira-numero">4</span>
                      <span className="sefira-nome">Chesed</span>
                      <span className="sefira-hebraico">חסד</span>
                    </motion.div>

                    <motion.div 
                      className="sefira-card gevurah"
                      style={{ borderColor: sefirotData[4].cor, background: `${sefirotData[4].cor}20` }}
                      onClick={() => setSefiraSelecionada(sefiraSelecionada === 4 ? null : 4)}
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className="sefira-numero">5</span>
                      <span className="sefira-nome">Gevurah</span>
                      <span className="sefira-hebraico">גבדרה</span>
                    </motion.div>

                    <motion.div 
                      className="sefira-card tiferet"
                      style={{ borderColor: sefirotData[5].cor, background: `${sefirotData[5].cor}20` }}
                      onClick={() => setSefiraSelecionada(sefiraSelecionada === 5 ? null : 5)}
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className="sefira-numero">6</span>
                      <span className="sefira-nome">Tiferet</span>
                      <span className="sefira-hebraico">תפארת</span>
                    </motion.div>

                    {/* Triângulo Inferior */}
                    <motion.div 
                      className="sefira-card netzach"
                      style={{ borderColor: sefirotData[6].cor, background: `${sefirotData[6].cor}20` }}
                      onClick={() => setSefiraSelecionada(sefiraSelecionada === 6 ? null : 6)}
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className="sefira-numero">7</span>
                      <span className="sefira-nome">Netzach</span>
                      <span className="sefira-hebraico">נצח</span>
                    </motion.div>

                    <motion.div 
                      className="sefira-card hod"
                      style={{ borderColor: sefirotData[7].cor, background: `${sefirotData[7].cor}20` }}
                      onClick={() => setSefiraSelecionada(sefiraSelecionada === 7 ? null : 7)}
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className="sefira-numero">8</span>
                      <span className="sefira-nome">Hod</span>
                      <span className="sefira-hebraico">הוד</span>
                    </motion.div>

                    <motion.div 
                      className="sefira-card yesod"
                      style={{ borderColor: sefirotData[8].cor, background: `${sefirotData[8].cor}20` }}
                      onClick={() => setSefiraSelecionada(sefiraSelecionada === 8 ? null : 8)}
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className="sefira-numero">9</span>
                      <span className="sefira-nome">Yesod</span>
                      <span className="sefira-hebraico">יסוד</span>
                    </motion.div>

                    <motion.div 
                      className="sefira-card malkhut"
                      style={{ borderColor: sefirotData[9].cor, background: `${sefirotData[9].cor}20` }}
                      onClick={() => setSefiraSelecionada(sefiraSelecionada === 9 ? null : 9)}
                      whileHover={{ scale: 1.05 }}
                    >
                      <span className="sefira-numero">10</span>
                      <span className="sefira-nome">Malkhut</span>
                      <span className="sefira-hebraico">מלכות</span>
                    </motion.div>
                  </div>
                </div>

                {/* Detalhes da Sefirá selecionada */}
                <AnimatePresence>
                  {sefiraSelecionada !== null && (
                    <motion.div 
                      className="sefira-detalhes glass-effect"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      <h3 style={{ color: sefirotData[sefiraSelecionada].cor }}>
                        {sefirotData[sefiraSelecionada].nome} - {sefirotData[sefiraSelecionada].significado}
                      </h3>
                      <p className="sefira-hebraico-grande">{sefirotData[sefiraSelecionada].nomeHebraico}</p>
                      <p><strong>Descrição:</strong> {sefirotData[sefiraSelecionada].descricao}</p>
                      <p><strong>Arquétipo:</strong> {sefirotData[sefiraSelecionada].arquétipo}</p>
                      <p><strong>Parte do corpo:</strong> {sefirotData[sefiraSelecionada].parteCorpo}</p>
                      <p><strong>Letra associada:</strong> {sefirotData[sefiraSelecionada].letra} (valor {sefirotData[sefiraSelecionada].valor})</p>
                      <p><strong>Correspondéncia no Tarô:</strong> {sefirotData[sefiraSelecionada].correspondecia}</p>
                      <p><strong>Experiéncia espiritual:</strong> {sefirotData[sefiraSelecionada].experiencia}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )}

            {/* Aba Os 4 Mundos */}
            {modoVisao === 'mundos' && (
              <motion.div
                key="mundos"
                className="conteudo-card"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <h2><GiPlanetConquest /> Os 4 Mundos (ABYA)</h2>
                <p className="subtitulo">Quatro níveis de consciéncia e criação — de Atzilut a Assiyá [citation:1][citation:3][citation:9]</p>

                <div className="mundos-grid">
                  {mundosData.map((mundo, index) => (
                    <motion.div
                      key={mundo.nome}
                      className={`mundo-card glass-effect ${mundoSelecionado === index ? 'selecionado' : ''}`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => setMundoSelecionado(mundoSelecionado === index ? null : index)}
                      style={{ borderColor: mundo.cor }}
                    >
                      <div className="mundo-cabecalho">
                        <h3>{mundo.nome}</h3>
                        <span className="mundo-hebraico">{mundo.nomeHebraico}</span>
                      </div>
                      <p className="mundo-significado"><strong>{mundo.significado}</strong></p>
                      <p className="mundo-descricao">{mundo.descricao}</p>
                      
                      <AnimatePresence>
                        {mundoSelecionado === index && (
                          <motion.div 
                            className="mundo-detalhes"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                          >
                            <p><strong>Letra do Tetragrama:</strong> {mundo.letraTetragrama}</p>
                            <p><strong>Nível da alma:</strong> {mundo.nivelAlma}</p>
                            <p><strong>Anjos:</strong> {mundo.anjos}</p>
                            <p><strong>Consciéncia:</strong> {mundo.consciencia}</p>
                            <p><strong>Experiéncia:</strong> {mundo.experiencia}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>

                <div className="mundos-explicacao glass-effect">
                  <p>A palavra hebraica para "mundo" é <strong>Olam</strong> (עולם), que compartilha a mesma raiz de <strong>He'elem</strong> (העלם), que significa <strong>"ocultamento"</strong>. Quanto mais baixo o mundo, mais oculta está a luz divina. [citation:3]</p>
                  <p>Vivemos no mundo de <strong>Assiyá</strong>, onde a Divindade está mais oculta. Nossa tarefa é revelar a santidade dentro do mundano, através do estudo e das ações. [citation:3]</p>
                </div>
              </motion.div>
            )}

            {/* Aba As 22 Letras */}
            {modoVisao === 'letras' && (
              <motion.div
                key="letras"
                className="conteudo-card"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <h2><GiSpellBook /> As 22 Letras do Alfabeto Hebraico</h2>
                <p className="subtitulo">Cada letra é um portal de sabedoria e um poder criativo [citation:2][citation:6]</p>

                <div className="letras-grid">
                  {letrasHebraicas.map((letra, index) => (
                    <motion.div
                      key={letra.letra}
                      className={`letra-card glass-effect ${letraSelecionada === index ? 'selecionado' : ''}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: (index % 10) * 0.03 }}
                      onClick={() => setLetraSelecionada(letraSelecionada === index ? null : index)}
                      style={{ borderColor: letra.cor }}
                    >
                      <div className="letra-simbolo" style={{ color: letra.cor }}>{letra.letra}</div>
                      <div className="letra-info">
                        <h4>{letra.nome}</h4>
                        <p className="letra-significado">{letra.significado}</p>
                        <p className="letra-valor">Valor: {letra.valor}</p>
                        <p className="letra-caminho">Caminho {letra.caminho}</p>
                      </div>

                      <AnimatePresence>
                        {letraSelecionada === index && (
                          <motion.div 
                            className="letra-detalhes"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                          >
                            <p>Esta letra conecta duas sefirot na Árvore da Vida e corresponde a um Arcano Maior do Tarô. [citation:2][citation:4]</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>

                {/* Calculadora de Gematria */}
                <div className="gematria-card glass-effect">
                  <h3><FaCalculator /> Gematria: O Valor do Seu Nome</h3>
                  <p>A gematria é o sistema de atribuição de valores numéricos às letras. Segundo a Cabala, o valor do seu nome revela sua vibração espiritual. [citation:2][citation:6]</p>

                  <div className="input-group">
                    <input
                      type="text"
                      placeholder="Digite um nome ou palavra..."
                      value={nomeInput}
                      onChange={(e) => setNomeInput(e.target.value)}
                      className="gematria-input"
                    />
                    <motion.button
                      className="gematria-btn"
                      onClick={calcularGematria}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Calcular
                    </motion.button>
                  </div>

                  <AnimatePresence>
                    {resultadoGematria && (
                      <motion.div 
                        className="gematria-resultado"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                      >
                        <h4>Resultado para "{resultadoGematria.nomeOriginal}"</h4>
                        <p><strong>Valor total:</strong> {resultadoGematria.valorTotal}</p>
                        <p><strong>Valor reduzido:</strong> {resultadoGematria.valorReduzido}</p>
                        {resultadoGematria.sefira && (
                          <p><strong>Sefirá correspondente:</strong> {resultadoGematria.sefira.nome} ({resultadoGematria.sefira.significado})</p>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Os 22 Caminhos e o Tarô */}
      <section className="cabala-caminhos">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <FaRoad /> Os 22 Caminhos e o Tarô
          </motion.h2>

          <div className="caminhos-grid">
            <motion.div 
              className="caminhos-info glass-effect"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3>Conexão Mística</h3>
              <p>As 22 letras hebraicas correspondem aos <strong>22 Arcanos Maiores do Tarô</strong> e aos <strong>22 caminhos</strong> que conectam as 10 Sefirot na Árvore da Vida. [citation:2][citation:4]</p>
              <p>Esses caminhos se subdividem em:</p>
              <ul>
                <li><strong>3 caminhos horizontais</strong> (letras mães: Aleph, Mem, Shin)</li>
                <li><strong>7 caminhos verticais</strong> (letras duplas: Beth, Gimel, Daleth, Kaph, Peh, Resh, Tav)</li>
                <li><strong>12 caminhos diagonais</strong> (letras simples) [citation:2]</li>
              </ul>
              <p>Cada caminho é uma jornada espiritual, um processo de transformação e um canal de energia divina entre as sefirot. [citation:4]</p>
            </motion.div>

            <motion.div 
              className="caminhos-correspondencias glass-effect"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3>Correspondéncias</h3>
              <p><strong>Tarô e Cabala</strong> são sistemas gêmeos de sabedoria. Cada Arcano Maior está ligado a uma letra hebraica e a um caminho específico:</p>
              <ul>
                <li><strong>1 - O Mago:</strong> Aleph (א) - Caminho entre Keter e Chokhmah</li>
                <li><strong>2 - A Sacerdotisa:</strong> Beth (ב) - Caminho entre Keter e Binah</li>
                <li><strong>3 - A Imperatriz:</strong> Gimel (ג) - Caminho entre Chokhmah e Binah</li>
                <li><strong>... e assim por diante, formando um mapa completo da jornada da alma.</strong></li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cabala-cta">
        <div className="container">
          <motion.div 
            className="cta-content glass-effect"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2>Explore a sabedoria da Cabala</h2>
            <p>Livros, cursos e ferramentas para aprofundar seu estudo da Árvore da Vida</p>
            <motion.button 
              className="cta-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = '/loja?categoria=cabala'}
            >
              <GiTreeBranch /> Ver Produtos
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Cabala;
For context:[plan_subagent] said: {
 "speak": "Analisei o seu pedido e o planejamento. Para concluir a integração da página de Cabala sem alterar o que já está pronto, vou seguir os seguintes passos: primeiro, criar o arquivo de estilo `Cabala.css` para garantir a identidade visual sombria; depois, salvar o componente `Cabala.jsx` exatamente como fornecido; e por fim, atualizar o `App.jsx`, `Header.jsx` e `Footer.jsx` para incluir as rotas e links de navegação. Não rodaremos o site, apenas organizaremos os arquivos.",
 "command": "generate_plan",
 "items": [
  {
   "name": "Create Cabala CSS",
   "description": "Create the file `site-magia/src/pages/Cabala.css` with the thematic styles for the Tree of Life, Sefirot grid, and interactive elements. Use %%writefile magic."
  },
  {
   "name": "Create Cabala JSX",
   "description": "Create the file `site-magia/src/pages/Cabala.jsx` with the exact content provided in the planning, including the Sefirot data, 4 Worlds, Hebrew letters, and the Gematria calculator logic. Use %%writefile magic."
  },
  {
   "name": "Update App.jsx for Cabala",
   "description": "Modify `site-magia/src/App.jsx` to import the Cabala component and add the `/cabala` route within the `<Routes>` block. Use %%writefile magic to overwrite."
  },
  {
   "name": "Update Header.jsx for Cabala",
   "description": "Modify `site-magia/src/components/Layout/Header.jsx` to add the navigation link for 'Cabala' using the `GiTreeBranch` icon. Use %%writefile magic to overwrite."
  },
  {
   "name": "Update Footer.jsx for Cabala",
   "description": "Modify `site-magia/src/components/Layout/Footer.jsx` to include 'Cabala' in the 'Caminhos' section links. Use %%writefile magic to overwrite."
  },
  {
   "name": "Final Task",
   "description": "Confirm that all files have been updated correctly and ensure the project architecture remains consistent."
  }
 ],
 "plan_type": "core_subagent"
}USER_RESPONSE_APPROVEFor context:[initial_task_agent] said: {
  "addTextCellAction": {
    "textCell": {
      "textCell": {
        "text": "# Task\nImplement the Cabala page by creating the following files:\n*   Create `site-magia/src/pages/Cabala.jsx` with the Tree of Life, Sefirot, 4 Worlds, and Gematria logic.\n*   Create `site-magia/src/pages/Cabala.css` with the thematic styles.\n*   Update `site-magia/src/App.jsx` to include the `/cabala` route.\n*   Update `site-magia/src/components/Layout/Header.jsx` to add the 'Cabala' link.\n*   Update `site-magia/src/components/Layout/Footer.jsx` to add 'Cabala' to the Caminhos section.\n\nUse the `%%writefile` magic command to save these files. Do not execute the JSX code."
      },
      "cellId": "f76e8321",
      "cellMetadata": {
        "lastEditedTime": "2026-03-08T23:43:47Z"
      }
    }
  }
}For context:[subtask_gen_agent] said: [
