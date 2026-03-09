import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GiSpellBook, GiCrystalBall, GiStarsStack, GiThorHammer, GiWisdom } from 'react-icons/gi';
import { FaHistory, FaCalculator, FaBirthdayCake } from 'react-icons/fa';
import './Numerologia.css';

const tabelaGematria = {
  'A': 1, 'B': 2, 'C': 3, 'D': 4, 'E': 5, 'F': 6, 'G': 7, 'H': 8, 'I': 9,
  'J': 10, 'K': 20, 'L': 30, 'M': 40, 'N': 50, 'O': 60, 'P': 70, 'Q': 80,
  'R': 90, 'S': 100, 'T': 200, 'U': 300, 'V': 400, 'W': 500, 'X': 600,
  'Y': 700, 'Z': 800, 'Ç': 900, 'Ã': 1, 'Õ': 70, 'Á': 1, 'É': 5, 'Í': 9,
  'Ó': 60, 'Ú': 300, 'Â': 1, 'Ê': 5, 'Ô': 60
};

const tabelaPitagorica = {
  'A': 1, 'J': 1, 'S': 1,
  'B': 2, 'K': 2, 'T': 2,
  'C': 3, 'L': 3, 'U': 3,
  'D': 4, 'M': 4, 'V': 4,
  'E': 5, 'N': 5, 'W': 5,
  'F': 6, 'O': 6, 'X': 6,
  'G': 7, 'P': 7, 'Y': 7,
  'H': 8, 'Q': 8, 'Z': 8,
  'I': 9, 'R': 9
};

const significadosNumeros = {
  1: { nome: "O Pioneiro", simbolo: "☉", cor: "#ff4500", elemento: "Fogo", descricao: "Liderança, independência, originalidade. O número do início, da ação e da individualidade.", positivo: "Corajoso, criativo, determinado", negativo: "Arrogante, impulsivo, teimoso", carreira: "Empreendedor, líder, inovador", amor: "Independente, busca parceiro que admire sua força", mantra: "Eu sou, eu inicio, eu lidero." },
  2: { nome: "O Pacificador", simbolo: "☽", cor: "#1e90ff", elemento: "Água", descricao: "Cooperação, diplomacia, sensibilidade. A força da parceria, do equilíbrio e da intuição.", positivo: "Diplomático, paciente, intuitivo", negativo: "Indeciso, dependente, tímido", carreira: "Mediador, psicólogo, conselheiro", amor: "Romântico, busca parceria harmoniosa", mantra: "Eu sinto, eu equilíbrio, eu coopero." },
  3: { nome: "O Comunicador", simbolo: "♃", cor: "#ffd700", elemento: "Ar", descricao: "Criatividade, expressão, otimismo. A energia da alegria, da arte e da comunicação.", positivo: "Criativo, sociável, inspirador", negativo: "Disperso, superficial, crítico", carreira: "Artista, escritor, comunicador", amor: "Divertido, busca parceiro que compartilhe sua alegria", mantra: "Eu expresso, eu crio, eu inspiro." },
  4: { nome: "O Construtor", simbolo: "♄", cor: "#2e8b57", elemento: "Terra", descricao: "Estabilidade, disciplina, praticidade. A base sólida, o trabalho duro e a ordem.", positivo: "Confiável, disciplinado, leal", negativo: "Rígido, teimoso, sem flexibilidade", carreira: "Arquiteto, engenheiro, administrador", amor: "Leal, busca estabilidade e segurança", mantra: "Eu construo, eu organizo, eu sustento." },
  5: { nome: "O Aventureiro", simbolo: "☿", cor: "#ff8c00", elemento: "Ar", descricao: "Liberdade, mudança, versatilidade. A busca por experiências e a adaptabilidade.", positivo: "Versátil, curioso, progressista", negativo: "Inquieto, irresponsável, impulsivo", carreira: "Viajante, vendedor, comunicador", amor: "Aventureiro, busca parceiro que acompanhe seu ritmo", mantra: "Eu mudo, eu exploro, eu evoluo." },
  6: { nome: "O Cuidador", simbolo: "♀", cor: "#ff69b4", elemento: "Terra", descricao: "Responsabilidade, amor, harmonia. A energia da família, do serviço e da beleza.", positivo: "Responsável, amoroso, harmonioso", negativo: "Mártir, interferente, ansioso", carreira: "Professor, terapeuta, conselheiro familiar", amor: "Dedicado, busca relacionamento familiar e estável", mantra: "Eu amo, eu cuido, eu harmonizo." },
  7: { nome: "O Buscador", simbolo: "♆", cor: "#9370db", elemento: "Água", descricao: "Análise, espiritualidade, sabedoria. A busca pelo conhecimento oculto e pela verdade.", positivo: "Analítico, espiritual, sábio", negativo: "Desconfiado, isolado, crítico demais", carreira: "Pesquisador, filósofo, cientista", amor: "Seletivo, busca conexão profunda e intelectual", mantra: "Eu analiso, eu busco, eu compreendo." },
  8: { nome: "O Realizador", simbolo: "♅", cor: "#8b0000", elemento: "Terra", descricao: "Poder, abundância, autoridade. A energia do sucesso material e da realização.", positivo: "Ambição, eficiente, visionário", negativo: "Materialista, workaholic, autoritário", carreira: "Empresário, executivo, investidor", amor: "Intenso, busca parceiro que respeite seu poder", mantra: "Eu realizo, eu prospero, eu lidero." },
  9: { nome: "O Humanitário", simbolo: "♂", cor: "#ffd700", elemento: "Fogo", descricao: "Compaixão, generosidade, sabedoria universal. A energia do serviço à humanidade.", positivo: "Generoso, compassivo, idealista", negativo: "Mártir, distante, materialista", carreira: "Filantropo, artista, líder humanitário", amor: "Idealista, busca amor universal e incondicional", mantra: "Eu sirvo, eu completo, eu transcendo." },
  11: { nome: "O Mestre Visionário", simbolo: "✨", cor: "#00ffff", elemento: "Luz", descricao: "Intuição elevada, iluminação espiritual.", positivo: "Visionário, intuitivo, inspirador", negativo: "Nervoso", carreira: "Mestre espiritual", amor: "Propósito superior", mantra: "Eu intuo.", mestre: true },
  22: { nome: "O Mestre Construtor", simbolo: "⚡", cor: "#ffa500", elemento: "Terra", descricao: "Materialização de sonhos.", positivo: "Realizador", negativo: "Rígido", carreira: "Líder mundial", amor: "Legado", mantra: "Eu manifesto.", mestre: true },
  33: { nome: "O Mestre Curador", simbolo: "💫", cor: "#ff69b4", elemento: "Amor", descricao: "Amor incondicional e compaixão.", positivo: "Compassivo", negativo: "Exausto", carreira: "Curador", amor: "Incondicional", mantra: "Eu curo.", mestre: true }
};

const Numerologia = () => {
  const [nomeInput, setNomeInput] = useState('');
  const [dataInput, setDataInput] = useState('');
  const [resultadoGematria, setResultadoGematria] = useState(null);
  const [resultadoPitagorico, setResultadoPitagorico] = useState(null);
  const [resultadoData, setResultadoData] = useState(null);
  const [abaAtiva, setAbaAtiva] = useState('gematria');

  const reduzirNumero = (num) => {
    if (num === 11 || num === 22 || num === 33) return num;
    while (num > 9) {
      num = num.toString().split('').reduce((acc, digit) => acc + parseInt(digit), 0);
    }
    return num;
  };

  const calcularGematria = () => {
    if (!nomeInput.trim()) return;
    const nomeLimpo = nomeInput.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    let soma = 0;
    for (let char of nomeLimpo) {
      if (tabelaGematria[char]) soma += tabelaGematria[char];
    }
    const numeroReduzido = reduzirNumero(soma);
    setResultadoGematria({
      nomeOriginal: nomeInput,
      valorTotal: soma,
      valorReduzido: numeroReduzido,
      significado: significadosNumeros[numeroReduzido] || significadosNumeros[reduzirNumero(numeroReduzido)]
    });
  };

  const calcularPitagorico = () => {
    if (!nomeInput.trim()) return;
    const nomeLimpo = nomeInput.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const palavras = nomeLimpo.split(' ');
    let somaTotal = 0;
    const valoresPorPalavra = palavras.map(palavra => {
      let somaPalavra = 0;
      for (let char of palavra) {
        if (tabelaPitagorica[char]) somaPalavra += tabelaPitagorica[char];
      }
      somaTotal += somaPalavra;
      return { palavra, valor: somaPalavra, reduzido: reduzirNumero(somaPalavra) };
    });
    const numeroDestino = reduzirNumero(somaTotal);
    const vogais = 'AEIOU';
    let somaAlma = 0;
    for (let char of nomeLimpo) {
      if (vogais.includes(char) && tabelaPitagorica[char]) somaAlma += tabelaPitagorica[char];
    }
    const numeroAlma = reduzirNumero(somaAlma);
    let somaAparencia = 0;
    for (let char of nomeLimpo) {
      if (!vogais.includes(char) && tabelaPitagorica[char]) somaAparencia += tabelaPitagorica[char];
    }
    const numeroAparencia = reduzirNumero(somaAparencia);
    setResultadoPitagorico({
      nomeOriginal: nomeInput,
      valoresPorPalavra,
      numeroDestino,
      numeroAlma,
      numeroAparencia,
      significadoDestino: significadosNumeros[numeroDestino],
      significadoAlma: significadosNumeros[numeroAlma],
      significadoAparencia: significadosNumeros[numeroAparencia]
    });
  };

  const calcularDataNascimento = () => {
    if (!dataInput) return;
    const [ano, mes, dia] = dataInput.split('-').map(Number);
    const soma = dia + mes + ano;
    const somaDigitos = soma.toString().split('').reduce((acc, d) => acc + parseInt(d), 0);
    const numeroDestino = reduzirNumero(somaDigitos);
    const hoje = new Date();
    const mesAtual = hoje.getMonth() + 1;
    const anoAtual = hoje.getFullYear();
    const mesPessoal = reduzirNumero(dia + mesAtual + anoAtual);
    setResultadoData({
      data: `${dia}/${mes}/${ano}`,
      numeroDestino,
      mesPessoal,
      significadoDestino: significadosNumeros[numeroDestino],
      significadoMes: significadosNumeros[mesPessoal]
    });
  };

  return (
    <div className="numerologia-page">
      <section className="numerologia-hero">
        <div className="numerologia-hero-overlay"></div>
        <div className="numerologia-hero-content">
          <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <GiSpellBook className="hero-icon" /> Numerologia
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            O universo se expressa através de números. Descubra a vibração do seu nome e data de nascimento.
          </motion.p>
        </div>
      </section>

      <section className="numerologia-abas">
        <div className="container">
          <div className="abas-container">
            <motion.button className={`aba-btn ${abaAtiva === 'gematria' ? 'ativa' : ''}`} onClick={() => setAbaAtiva('gematria')} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <GiThorHammer /> Gematria
            </motion.button>
            <motion.button className={`aba-btn ${abaAtiva === 'pitagorico' ? 'ativa' : ''}`} onClick={() => setAbaAtiva('pitagorico')} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <GiWisdom /> Pitagórico
            </motion.button>
            <motion.button className={`aba-btn ${abaAtiva === 'data' ? 'ativa' : ''}`} onClick={() => setAbaAtiva('data')} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <FaBirthdayCake /> Data
            </motion.button>
          </div>
        </div>
      </section>

      <section className="numerologia-calculadoras">
        <div className="container">
          <AnimatePresence mode="wait">
            {abaAtiva === 'gematria' && (
              <motion.div key="gematria" className="calculadora-card glass-effect" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <h2><GiThorHammer /> Gematria</h2>
                <div className="input-group">
                  <input type="text" placeholder="Seu nome completo..." value={nomeInput} onChange={(e) => setNomeInput(e.target.value)} className="calculadora-input" />
                  <motion.button className="calculadora-btn" onClick={calcularGematria} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <FaCalculator /> Calcular
                  </motion.button>
                </div>
                {resultadoGematria && (
                  <div className="resultado-card">
                    <div className="resultado-numero" style={{ background: resultadoGematria.significado.cor + '30', borderColor: resultadoGematria.significado.cor }}>
                      <span className="numero-principal">{resultadoGematria.valorTotal}</span>
                      <span className="numero-reduzido">→ {resultadoGematria.valorReduzido}</span>
                    </div>
                    <div className="resultado-significado">
                      <h4 style={{ color: resultadoGematria.significado.cor }}>{resultadoGematria.significado.nome}</h4>
                      <p>{resultadoGematria.significado.descricao}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
            {abaAtiva === 'pitagorico' && (
              <motion.div key="pitagorico" className="calculadora-card glass-effect" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <h2><GiWisdom /> Pitagórico</h2>
                <div className="input-group">
                  <input type="text" placeholder="Seu nome completo..." value={nomeInput} onChange={(e) => setNomeInput(e.target.value)} className="calculadora-input" />
                  <motion.button className="calculadora-btn" onClick={calcularPitagorico} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <FaCalculator /> Calcular
                  </motion.button>
                </div>
                {resultadoPitagorico && (
                  <div className="resultado-card">
                    <div className="resultado-grid">
                      <div className="resultado-item" style={{ borderColor: resultadoPitagorico.significadoDestino.cor }}>
                        <h4>Destino</h4>
                        <span className="numero-grande">{resultadoPitagorico.numeroDestino}</span>
                      </div>
                      <div className="resultado-item" style={{ borderColor: resultadoPitagorico.significadoAlma.cor }}>
                        <h4>Alma</h4>
                        <span className="numero-grande">{resultadoPitagorico.numeroAlma}</span>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
            {abaAtiva === 'data' && (
              <motion.div key="data" className="calculadora-card glass-effect" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                <h2><FaBirthdayCake /> Data</h2>
                <div className="input-group">
                  <input type="date" value={dataInput} onChange={(e) => setDataInput(e.target.value)} className="calculadora-input data-input" />
                  <motion.button className="calculadora-btn" onClick={calcularDataNascimento} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <FaCalculator /> Calcular
                  </motion.button>
                </div>
                {resultadoData && (
                  <div className="resultado-card">
                    <div className="resultado-numero" style={{ background: resultadoData.significadoDestino.cor + '30', borderColor: resultadoData.significadoDestino.cor }}>
                      <span className="numero-principal">{resultadoData.numeroDestino}</span>
                    </div>
                    <div className="resultado-significado">
                      <h4 style={{ color: resultadoData.significadoDestino.cor }}>{resultadoData.significadoDestino.nome}</h4>
                      <p>{resultadoData.significadoDestino.descricao}</p>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <section className="numerologia-tabela">
        <div className="container">
          <h2><GiStarsStack /> Significado dos Números</h2>
          <div className="numeros-grid">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 22, 33].map(num => (
              <div key={num} className="numero-card glass-effect" style={{ borderColor: significadosNumeros[num]?.cor }}>
                <div className="numero-cabecalho">
                  <span className="numero-valor" style={{ background: significadosNumeros[num]?.cor }}>{num}</span>
                  <h3>{significadosNumeros[num]?.nome}</h3>
                </div>
                <p className="numero-descricao">{significadosNumeros[num]?.descricao}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Numerologia;
