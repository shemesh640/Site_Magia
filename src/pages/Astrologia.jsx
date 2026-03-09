import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  GiSun,
  GiMoon,
  GiPlanetConquest,
  GiStarsStack,
  GiSpellBook,
  GiCrystalBall,
  GiAstronautHelmet,
  GiStarSwirl,
  GiCircle
} from 'react-icons/gi';
import { FaHistory, FaBook, FaStar, FaSun, FaMoon, FaGlobe, FaCalculator } from 'react-icons/fa';
import './Astrologia.css';

// Dados dos 12 signos zodiacais com base em fontes históricas
const signosData = [
  {
    numero: 1, nome: "Áries", nomeLatim: "Aries",
    simbolo: "♈", elemento: "Fogo", regente: "Marte",
    dataInicio: "21 mar", dataFim: "19 abr",
    cor: "#ff4500", qualidade: "Cardeal",
    arquétipo: "O Guerreiro", polaridade: "Masculina",
    mito: "O carneiro alado que resgatou Frixo e Hele na mitologia grega",
    descrição: "Áries é o primeiro signo do zodíaco, regido por Marte. Representa o impulso primordial, a iniciativa e a coragem de iniciar novos ciclos.",
    personalidade: "Corajoso, impulsivo, pioneiro, competitivo, direto",
    sombra: "Agressivo, impaciente, egocêntrico, imprudente",
    afinidades: [ "Leão", "Sagitário", "Gêmeos", "Aquário" ]
  },
  {
    numero: 2, nome: "Touro", nomeLatim: "Taurus",
    simbolo: "♉", elemento: "Terra", regente: "Vênus",
    dataInicio: "20 abr", dataFim: "20 mai",
    cor: "#2e8b57", qualidade: "Fixo",
    arquétipo: "O Construtor", polaridade: "Feminina",
    mito: "Representa o touro que Zeus se transformou para raptar Europa",
    descrição: "Touro é o signo da estabilidade, sensualidade e persistência. Rege a matéria, os recursos e o prazer físico.",
    personalidade: "Paciente, prático, leal, sensual, determinado",
    sombra: "Teimoso, possessivo, resistente a mudanças, materialista",
    afinidades: [ "Virgem", "Capricórnio", "Câncer", "Peixes" ]
  },
  {
    numero: 3, nome: "Gêmeos", nomeLatim: "Gemini",
    simbolo: "♊", elemento: "Ar", regente: "Mercúrio",
    dataInicio: "21 mai", dataFim: "20 jun",
    cor: "#ffd700", qualidade: "Mutável",
    arquétipo: "O Comunicador", polaridade: "Masculina",
    mito: "Os irmãos gêmeos Castor e Pólux, um mortal e outro imortal",
    descrição: "Gêmeos rege a comunicação, a dualidade e a curiosidade intelectual. É o signo da versatilidade e da troca de informações.",
    personalidade: "Comunicativo, curioso, adaptável, inteligente, sociável",
    sombra: "Superficial, indeciso, inconsistente, disperso",
    afinidades: [ "Libra", "Aquário", "Leão", "Áries" ]
  },
  {
    numero: 4, nome: "Câncer", nomeLatim: "Cancer",
    simbolo: "♋", elemento: "Água", regente: "Lua",
    dataInicio: "21 jun", dataFim: "22 jul",
    cor: "#87CEEB", qualidade: "Cardeal",
    arquétipo: "A Mãe", polaridade: "Feminina",
    mito: "O caranguejo que atacou Hércules durante a luta com a Hidra de Lerna",
    descrição: "Câncer é o signo da emoção, da família e da nutrição. Rege o lar, a memória e o mundo interior.",
    personalidade: "Protetor, intuitivo, leal, sensível, acolhedor",
    sombra: "Manipulador, carente, defensivo, melancólico",
    afinidades: [ "Escorpião", "Peixes", "Touro", "Virgem" ]
  },
  {
    numero: 5, nome: "Leão", nomeLatim: "Leo",
    simbolo: "♌", elemento: "Fogo", regente: "Sol",
    dataInicio: "23 jul", dataFim: "22 ago",
    cor: "#ffa500", qualidade: "Fixo",
    arquétipo: "O Rei", polaridade: "Masculina",
    mito: "O Leão de Nemeia, morto por Hércules como primeiro trabalho",
    descrição: "Leão rege a criatividade, o prazer e a autoexpressão. É o signo do coração, do teatro e da generosidade.",
    personalidade: "Criativo, generoso, leal, dramático, confiante",
    sombra: "Arrogante, egocêntrico, autoritário, carente de atenção",
    afinidades: [ "Áries", "Sagitário", "Gêmeos", "Libra" ]
  },
  {
    numero: 6, nome: "Virgem", nomeLatim: "Virgo",
    simbolo: "♍", elemento: "Terra", regente: "Mercúrio",
    dataInicio: "23 ago", dataFim: "22 set",
    cor: "#b8860b", qualidade: "Mutável",
    arquétipo: "O Servo", polaridade: "Feminina",
    mito: "A deusa da colheita e da justiça, associada à pureza",
    descrição: "Virgem rege o trabalho, a saúde e o serviço. É o signo da análise, do detalhe e da perfeição.",
    personalidade: "Analítico, prático, organizado, modesto, servicial",
    sombra: "Crítico, perfeccionista, hipocondríaco, preocupado",
    afinidades: [ "Touro", "Capricórnio", "Câncer", "Escorpião" ]
  },
  {
    numero: 7, nome: "Libra", nomeLatim: "Libra",
    simbolo: "♎", elemento: "Ar", regente: "Vênus",
    dataInicio: "23 set", dataFim: "22 out",
    cor: "#ff69b4", qualidade: "Cardeal",
    arquétipo: "O Diplomata", polaridade: "Masculina",
    mito: "A balança da justiça segura pela deusa Têmis ou Astreia",
    descrição: "Libra rege o equilíbrio, a parceria e a justiça. É o signo da harmonia, da estética e do relacionamento.",
    personalidade: "Diplomático, justo, charmosa, social, elegante",
    sombra: "Indeciso, dependente, superficial, conflituoso",
    afinidades: [ "Gêmeos", "Aquário", "Leão", "Sagitário" ]
  },
  {
    numero: 8, nome: "Escorpião", nomeLatim: "Scorpio",
    simbolo: "♏", elemento: "Água", regente: "Plutão (Marte trad.)",
    dataInicio: "23 out", dataFim: "21 nov",
    cor: "#8b0000", qualidade: "Fixo",
    arquétipo: "O Mago", polaridade: "Feminina",
    mito: "O escorpião que matou Órion, enviado por Gaia ou Ártemis",
    descrição: "Escorpião rege a transformação, o poder e a intimidade. É o signo da morte e renascimento, do oculto.",
    personalidade: "Intenso, leal, investigativo, poderoso, resiliente",
    sombra: "Ciumento, vingativo, obsessivo, controlador",
    afinidades: [ "Câncer", "Peixes", "Virgem", "Capricórnio" ]
  },
  {
    numero: 9, nome: "Sagitário", nomeLatim: "Sagittarius",
    simbolo: "♐", elemento: "Fogo", regente: "Júpiter",
    dataInicio: "22 nov", dataFim: "21 dez",
    cor: "#4169e1", qualidade: "Mutável",
    arquétipo: "O Filósofo", polaridade: "Masculina",
    mito: "O centauro Quíron, mestre de heróis, sábio e justo",
    descrição: "Sagitário rege a expansão, a filosofia e as viagens. É o signo da busca por sentido, truth e aventura.",
    personalidade: "Otimista, aventureiro, filósofo, honesto, generoso",
    sombra: "Exagerado, irresponsável, arrogante, indiscreto",
    afinidades: [ "Áries", "Leão", "Gêmeos", "Aquário" ]
  },
  {
    numero: 10, nome: "Capricórnio", nomeLatim: "Capricorn",
    simbolo: "♑", elemento: "Terra", regente: "Saturno",
    dataInicio: "22 dez", dataFim: "19 jan",
    cor: "#708090", qualidade: "Cardeal",
    arquétipo: "O Governante", polaridade: "Feminina",
    mito: "A cabra marinha, associada ao deus Pã que fugiu para o rio",
    descrição: "Capricórnio rege a ambição, a estrutura e a realização. É o signo da disciplina, do tempo e da autoridade.",
    personalidade: "Ambição, disciplina, responsável, paciente, prático",
    sombra: "Pessimista, frio, workaholic, rígido",
    afinidades: [ "Touro", "Virgem", "Escorpião", "Peixes" ]
  },
  {
    numero: 11, nome: "Aquário", nomeLatim: "Aquarius",
    simbolo: "♒", elemento: "Ar", regente: "Urano (Saturno trad.)",
    dataInicio: "20 jan", dataFim: "18 fev",
    cor: "#00bfff", qualidade: "Fixo",
    arquétipo: "O Gênio", polaridade: "Masculina",
    mito: "Ganimedes, o copi dos deuses, jovem de beleza ímpar",
    descrição: "Aquário rege a inovação, a amizade e o coletivo. É o signo da originalidade, da rebeldia e da visão de futuro.",
    personalidade: "Original, humanitário, intelectual, independente, inovador",
    sombra: "Desapegado, rebelde sem causa, imprevisível, frio",
    afinidades: [ "Gêmeos", "Libra", "Áries", "Sagitário" ]
  },
  {
    numero: 12, nome: "Peixes", nomeLatim: "Pisces",
    simbolo: "♓", elemento: "Água", regente: "Netuno (Júpiter trad.)",
    dataInicio: "19 fev", dataFim: "20 mar",
    cor: "#9370db", qualidade: "Mutável",
    arquétipo: "O Místico", polaridade: "Feminina",
    mito: "Afrodite e Eros transformados em peixes para fugir de Tifão",
    descrição: "Peixes rege o sonho, a compaixão e a transcendência. É o signo da intuição, da arte e da conexão espiritual.",
    personalidade: "Compassivo, intuitivo, artístico, sonhador, empático",
    sombra: "Escapista, confuso, vítima, iludido",
    afinidades: [ "Câncer", "Escorpião", "Touro", "Capricórnio" ]
  }
];

// Dados dos planetas com base na astrologia tradicional
const planetasData = [
  { nome: "Sol", simbolo: "☉", regencia: "Leão", ciclo: "30 dias", cor: "#ffd700",
    significado: "Identidade, ego, propósito, vitalidade" },
  { nome: "Lua", simbolo: "☽", regencia: "Câncer", ciclo: "28 dias", cor: "#c0c0c0",
    significado: "Emoções, instintos, memória, nutrição" },
  { nome: "Mercúrio", simbolo: "☿", regencia: "Gêmeos e Virgem", ciclo: "88 dias", cor: "#87CEEB",
    significado: "Comunicação, intelecto, transporte, comércio" },
  { nome: "Vênus", simbolo: "♀", regencia: "Touro e Libra", ciclo: "225 dias", cor: "#ff69b4",
    significado: "Amor, beleza, arte, valores, prazer" },
  { nome: "Marte", simbolo: "♂", regencia: "Áries", ciclo: "2 anos", cor: "#ff4500",
    significado: "Ação, energia, desejo, conflito, coragem" },
  { nome: "Júpiter", simbolo: "♃", regencia: "Sagitário", ciclo: "12 anos", cor: "#4169e1",
    significado: "Expansão, sorte, filosofia, abundância" },
  { nome: "Saturno", simbolo: "♄", regencia: "Capricórnio", ciclo: "29 anos", cor: "#708090",
    significado: "Estrutura, disciplina, tempo, responsabilidade" },
  { nome: "Urano", simbolo: "♅", regencia: "Aquário", ciclo: "84 anos", cor: "#00bfff",
    significado: "Inovação, rebeldia, originalidade, ruptura" },
  { nome: "Netuno", simbolo: "♆", regencia: "Peixes", ciclo: "165 anos", cor: "#9370db",
    significado: "Sonhos, ilusão, espiritualidade, transcendência" },
  { nome: "Plutão", simbolo: "♇", regencia: "Escorpião", ciclo: "248 anos", cor: "#8b0000",
    significado: "Transformação, poder, renascimento, sombra" }
];

// Tabela de valores para Gematria Astrológica (baseada em sistemas tradicionais)
const tabelaGematria = {
  'A': 1, 'B': 2, 'C': 3, 'D': 4, 'E': 5, 'F': 6, 'G': 7, 'H': 8, 'I': 9,
  'J': 10, 'K': 20, 'L': 30, 'M': 40, 'N': 50, 'O': 60, 'P': 70, 'Q': 80,
  'R': 90, 'S': 100, 'T': 200, 'U': 300, 'V': 400, 'W': 500, 'X': 600,
  'Y': 700, 'Z': 800, 'Ç': 900, 'Ã': 1, 'Õ': 70, 'Á': 1, 'É': 5, 'Í': 9,
  'Ó': 60, 'Ú': 300, 'Â': 1, 'Ê': 5, 'Ô': 60
};

// Graus dos signos para gematria
const grausSignos = [
  { signo: "Áries", inicio: 0, fim: 30 },
  { signo: "Touro", inicio: 30, fim: 60 },
  { signo: "Gêmeos", inicio: 60, fim: 90 },
  { signo: "Câncer", inicio: 90, fim: 120 },
  { signo: "Leão", inicio: 120, fim: 150 },
  { signo: "Virgem", inicio: 150, fim: 180 },
  { signo: "Libra", inicio: 180, fim: 210 },
  { signo: "Escorpião", inicio: 210, fim: 240 },
  { signo: "Sagitário", inicio: 240, fim: 270 },
  { signo: "Capricórnio", inicio: 270, fim: 300 },
  { signo: "Aquário", inicio: 300, fim: 330 },
  { signo: "Peixes", inicio: 330, fim: 360 }
];

const Astrologia = () => {
  const [signoSelecionado, setSignoSelecionado] = useState(null);
  const [planetaSelecionado, setPlanetaSelecionado] = useState(null);
  const [nomeInput, setNomeInput] = useState('');
  const [resultadoGematria, setResultadoGematria] = useState(null);

  const calcularGematria = () => {
    if (!nomeInput.trim()) return;

    // Converte para maiúsculas e remove acentos básicos
    const nomeLimpo = nomeInput.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    let soma = 0;

    for (let char of nomeLimpo) {
      if (tabelaGematria[char]) {
        soma += tabelaGematria[char];
      }
    }

    // Aplica módulo 360 para obter o grau zodiacal [citation:6]
    let grau = soma % 360;

    // Encontra o signo correspondente
    let signoEncontrado = null;
    for (let s of grausSignos) {
      if (grau >= s.inicio && grau < s.fim) {
        signoEncontrado = s.signo;
        break;
      }
    }

    // Calcula o grau dentro do signo
    const signoObj = grausSignos.find(s => s.signo === signoEncontrado);
    const grauNoSigno = signoObj ? Math.floor(grau - signoObj.inicio) : 0;

    setResultadoGematria({
      nomeOriginal: nomeInput,
      valorNumerico: soma,
      grauAbsoluto: grau,
      signo: signoEncontrado,
      grauNoSigno: grauNoSigno
    });
  };

  return (
    <div className="astrologia-page">
      {/* Hero Section */}
      <section className="astrologia-hero">
        <div className="astrologia-hero-overlay"></div>
        <div className="astrologia-hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <GiStarsStack className="hero-icon" /> Astrologia
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            "Onde as matemáticas se encontram com o mito" — A linguagem cósmica do autoconhecimento [citation:3]
          </motion.p>
        </div>
      </section>

      {/* História da Astrologia */}
      <section className="astrologia-historia">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <FaHistory /> A História da Astrologia
          </motion.h2>

          <div className="historia-grid">
            <motion.div
              className="historia-card glass-effect"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3>Origens Mesopotâmicas</h3>
              <p>A astrologia originou-se na antiga Mesopotâmia no <strong>segundo milênio a.C.</strong> [citation:2]</p>
              <p>Na Babilônia, as estrelas e planetas eram usados para interpretar presságios dos deuses. Os sacerdotes babilônios desenvolveram o <strong>Enuma Anu Enlil</strong>: 70 tábuas cuneiformes com cerca de 7.000 presságios celestes. [citation:9]</p>
              <p>Foram os babilônios que criaram os <strong>12 signos astrológicos</strong>, posteriormente incorporados ao zodíaco ocidental.</p>
            </motion.div>

            <motion.div
              className="historia-card glass-effect"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3>Contribuição Grega</h3>
              <p>Foram os gregos que deram aos 12 signos o nome de constelações e os vincularam a datas específicas com base em sua alinhamento com a órbita do sol. [citation:2]</p>
              <p>A palavra <strong>"zodíaco"</strong> vem do grego <em>zōdiakos kyklos</em>, que significa <strong>"círculo de animais"</strong>. [citation:9]</p>
              <p><strong>Claudio Ptolomeu</strong>, astrólogo e astrônomo de Alexandria, estabeleceu as bases da astrologia ocidental em seu texto <strong>Tetrabiblos</strong>. [citation:9]</p>
            </motion.div>

            <motion.div
              className="historia-card glass-effect"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3>Evolução Moderna</h3>
              <p>Na Idade Média, a astrologia era difundida e influenciava decisões cotidianas, sendo praticada por médicos e astrônomos. [citation:2]</p>
              <p>O <strong>Ressurgimento moderno</strong> veio em 1930, quando o Sunday Express publicou um horóscopo para a Princesa Margaret, escrito por R.H. Naylor. [citation:9]</p>
              <p>Hoje, a astrologia é uma ferramenta de autoconhecimento, especialmente entre a Geração Z e Millenials. [citation:3]</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gematria Astrológica - Calculadora */}
      <section className="astrologia-gematria">
        <div className="container">
          <motion.div
            className="gematria-card glass-effect"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2><FaCalculator /> Gematria Astrológica (Astrogematria)</h2>
            <p className="gematria-descricao">
              A gematria é uma antiga prática com raízes na Kabbalah hebraica. A astrogematria converte letras
              em um grau zodiacal específico, revelando a vibração cósmica dos nomes. [citation:8]
            </p>

            <div className="gematria-input-group">
              <input
                type="text"
                placeholder="Digite um nome, palavra ou marca..."
                value={nomeInput}
                onChange={(e) => setNomeInput(e.target.value)}
                className="gematria-input"
                onKeyPress={(e) => e.key === 'Enter' && calcularGematria()}
              />
              <motion.button
                className="gematria-button"
                onClick={calcularGematria}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Calcular Grau Zodiacal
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
                  <h3>Resultado para "{resultadoGematria.nomeOriginal}"</h3>
                  <div className="resultado-linha">
                    <span>Valor numérico total:</span>
                    <strong>{resultadoGematria.valorNumerico}</strong>
                  </div>
                  <div className="resultado-linha">
                    <span>Grau absoluto (0-360°):</span>
                    <strong>{resultadoGematria.grauAbsoluto}°</strong>
                  </div>
                  <div className="resultado-linha">
                    <span>Posição zodiacal:</span>
                    <strong style={{ color: signosData.find(s => s.nome === resultadoGematria.signo)?.cor }}>
                      {resultadoGematria.signo} {resultadoGematria.grauNoSigno}°
                    </strong>
                  </div>
                  <p className="resultado-interpretacao">
                    <strong>Interpretação:</strong> Este nome vibra na energia de <strong>{resultadoGematria.signo}</strong> no grau {resultadoGematria.grauNoSigno}°. 
                    {resultadoGematria.signo === "Áries" && " Indica iniciativa e pioneirismo."}
                    {resultadoGematria.signo === "Touro" && " Sugere estabilidade e sensualidade."}
                    {resultadoGematria.signo === "Gêmeos" && " Aponta para comunicação e versatilidade."}
                    {resultadoGematria.signo === "Câncer" && " Revela sensibilidade e intuição."}
                    {resultadoGematria.signo === "Leão" && " Expressa criatividade e liderança."}
                    {resultadoGematria.signo === "Virgem" && " Indica análise e perfeccionismo."}
                    {resultadoGematria.signo === "Libra" && " Sugere equilíbrio e harmonia."}
                    {resultadoGematria.signo === "Escorpião" && " Aponta para transformação e intensidade."}
                    {resultadoGematria.signo === "Sagitário" && " Revela expansão e otimismo."}
                    {resultadoGematria.signo === "Capricórnio" && " Expressa ambição e disciplina."}
                    {resultadoGematria.signo === "Aquário" && " Indica inovação e originalidade."}
                    {resultadoGematria.signo === "Peixes" && " Sugere compaixão e espiritualidade."}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <p className="gematria-nota">
              <strong>Nota:</strong> Esta técnica se baseia na pesquisa do astrólogo espanhol Jesús Gabriel Gutiérrez. 
              Para análise completa, compare este grau com sua carta natal. [citation:6]
            </p>
          </motion.div>
        </div>
      </section>

      {/* Os 12 Signos */}
      <section className="astrologia-signos">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GiStarSwirl /> Os 12 Signos do Zodíaco
          </motion.h2>

          <div className="signos-grid">
            {signosData.map((signo, index) => (
              <motion.div
                key={signo.nome}
                className={`signo-card glass-effect ${signoSelecionado === index ? 'selecionado' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                onClick={() => setSignoSelecionado(signoSelecionado === index ? null : index)}
                whileHover={{ y: -5 }}
                style={{ borderTop: `4px solid ${signo.cor}` }}
              >
                <div className="signo-cabecalho">
                  <span className="signo-simbolo">{signo.simbolo}</span>
                  <div className="signo-info">
                    <h3>{signo.nome}</h3>
                    <p className="signo-data">{signo.dataInicio} - {signo.dataFim}</p>
                  </div>
                </div>

                <div className="signo-caracteristicas">
                  <span className="signo-elemento" style={{ background: signo.cor + '30', color: signo.cor }}>
                    {signo.elemento}
                  </span>
                  <span className="signo-regente">Regente: {signo.regente}</span>
                </div>

                <AnimatePresence>
                  {signoSelecionado === index && (
                    <motion.div
                      className="signo-detalhes"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <p><strong>Arquétipo:</strong> {signo.arquétipo}</p>
                      <p><strong>Qualidade:</strong> {signo.qualidade}</p>
                      <p><strong>Polaridade:</strong> {signo.polaridade}</p>
                      <p><strong>Mito:</strong> {signo.mito}</p>
                      <p><strong>Personalidade:</strong> {signo.personalidade}</p>
                      <p><strong>Sombra:</strong> {signo.sombra}</p>
                      <p><strong>Afinidades:</strong> {signo.afinidades.join(', ')}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Os Planetas */}
      <section className="astrologia-planetas">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GiPlanetConquest /> Os Planetas na Astrologia
          </motion.h2>
          <p className="subtitulo">Cada planeta rege uma área específica da experiência humana [citation:10]</p>

          <div className="planetas-grid">
            {planetasData.map((planeta, index) => (
              <motion.div
                key={planeta.nome}
                className={`planeta-card glass-effect ${planetaSelecionado === index ? 'selecionado' : ''}`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03 }}
                onClick={() => setPlanetaSelecionado(planetaSelecionado === index ? null : index)}
                whileHover={{ y: -3 }}
                style={{ borderColor: planeta.cor }}
              >
                <div className="planeta-simbolo" style={{ color: planeta.cor }}>{planeta.simbolo}</div>
                <h3>{planeta.nome}</h3>
                <p className="planeta-regencia">{planeta.regencia}</p>
                <p className="planeta-significado">{planeta.significado}</p>

                <AnimatePresence>
                  {planetaSelecionado === index && (
                    <motion.div
                      className="planeta-detalhes"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <p><strong>Ciclo:</strong> {planeta.ciclo}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Casas e Carta Natal */}
      <section className="astrologia-casas">
        <div className="container">
          <div className="casas-grid">
            <motion.div
              className="casas-content glass-effect"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2><GiCircle /> As 12 Casas Astrológicas</h2>
              <p>As casas dividem a carta natal em 12 áreas da vida, cada uma regendo aspectos específicos da existência. [citation:10]</p>

              <div className="casas-lista">
                <div className="casa-item"><strong>1ª Casa:</strong> Eu, personalidade, aparência</div>
                <div className="casa-item"><strong>2ª Casa:</strong> Recursos, valores, dinheiro</div>
                <div className="casa-item"><strong>3ª Casa:</strong> Comunicação, irmãos, aprendizado</div>
                <div className="casa-item"><strong>4ª Casa:</strong> Lar, família, raízes</div>
                <div className="casa-item"><strong>5ª Casa:</strong> Criatividade, romance, filhos</div>
                <div className="casa-item"><strong>6ª Casa:</strong> Trabalho, saúde, rotina</div>
                <div className="casa-item"><strong>7ª Casa:</strong> Parcerias, casamento, contratos</div>
                <div className="casa-item"><strong>8ª Casa:</strong> Transformação, herança, oculto</div>
                <div className="casa-item"><strong>9ª Casa:</strong> Filosofia, viagens, estudos superiores</div>
                <div className="casa-item"><strong>10ª Casa:</strong> Carreira, reputação, propósito</div>
                <div className="casa-item"><strong>11ª Casa:</strong> Amizades, grupos, esperanças</div>
                <div className="casa-item"><strong>12ª Casa:</strong> Inconsciente, espiritualidade, isolamento</div>
              </div>
            </motion.div>

            <motion.div
              className="carta-natal-info glass-effect"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3><FaGlobe /> Sua Carta Natal</h3>
              <p>A carta natal é o "mapa do tesouro" de quem você é. Usa data, hora e local de nascimento para criar uma imagem do céu no momento do seu nascimento. [citation:3]</p>
              <ul>
                <li><strong>Signo Solar:</strong> Sua essência, ego, propósito</li>
                <li><strong>Signo Lunar:</strong> Suas emoções, instintos, mundo interior</li>
                <li><strong>Signo Ascendente:</strong> Sua máscara social, como os outros te veem</li>
              </ul>
              <p className="cita-jung">
                "A astrologia fornece uma linguagem para compreender os padrões universais da experiência humana." <br/>
                <span>— Carl Jung [citation:9]</span>
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Curiosidades */}
      <section className="astrologia-curiosidades">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GiCrystalBall /> Curiosidades Astrológicas
          </motion.h2>

          <div className="curiosidades-grid">
            <div className="curiosidade-item glass-effect">
              <GiMoon className="curiosidade-icon" />
              <h3>Lua e Emoções</h3>
              <p>A Lua muda de signo a cada 2,5 dias. Seu signo lunar revela seu mundo emocional mais íntimo.</p>
            </div>

            <div className="curiosidade-item glass-effect">
              <GiSun className="curiosidade-icon" />
              <h3>Retorno Solar</h3>
              <p>O momento exato em que o Sol retorna à posição do seu nascimento. É a base do seu mapa de aniversário.</p>
            </div>

            <div className="curiosidade-item glass-effect">
              <GiAstronautHelmet className="curiosidade-icon" />
              <h3>Era de Aquário</h3>
              <p>Estamos transitando da Era de Peixes para a Era de Aquário, trazendo inovação e consciência coletiva.</p>
            </div>

            <div className="curiosidade-item glass-effect">
              <GiSpellBook className="curiosidade-icon" />
              <h3>Astrologia Mundial</h3>
              <p>Astrologia não é apenas pessoal: é usada há milênios para entender eventos mundiais e ciclos históricos. [citation:2]</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA para produtos */}
      <section className="astrologia-cta">
        <div className="container">
          <motion.div
            className="cta-content glass-effect"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2>Explore sua carta natal</h2>
            <p>Livros, mapas astrológicos e cursos para aprofundar seu conhecimento</p>
            <motion.button
              className="cta-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = '/loja?categoria=astrologia'}
            >
              <GiStarsStack /> Ver Produtos de Astrologia
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Astrologia;
