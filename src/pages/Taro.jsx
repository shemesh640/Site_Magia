import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  GiCrystalBall,
  GiCardPick,
  GiCardRandom,
  GiSpellBook,
  GiStarsStack,
  GiSun,
  GiMoon,
  GiStarSwirl
} from 'react-icons/gi';
import { FaHistory, FaBook, FaStar, FaHeart, FaBriefcase } from 'react-icons/fa';
import './Taro.css';

// Dados dos Arcanos Maiores baseados em informações históricas [citation:1][citation:5][citation:9]
const arcanosMaiores = [
  { numero: 0, nome: "Le Mat", nomePt: "O Louco", imagem: "🎭",
    descricao: "Início de uma nova jornada, espontaneidade, potencial infinito",
    elemento: "Ar", cor: "#9c27b0",
    significado: "Novos começos, fé no desconhecido, aventura espiritual" },
  { numero: 1, nome: "Le Bateleur", nomePt: "O Mago", imagem: "🪄",
    descricao: "Manifestação, poder pessoal, habilidade, criatividade",
    elemento: "Terra", cor: "#ffd700",
    significado: "Domínio das ferramentas mágicas, ação consciente, potencial criativo" },
  { numero: 2, nome: "La Papesse", nomePt: "A Papisa", imagem: "📿",
    descricao: "Sabedoria interior, intuição, mistérios ocultos",
    elemento: "Água", cor: "#4a148c",
    significado: "Conhecimento oculto, paciência, sabedoria interior" },
  { numero: 3, nome: "L'Impératrice", nomePt: "A Imperatriz", imagem: "👑",
    descricao: "Criatividade, abundância, natureza, fertilidade",
    elemento: "Terra", cor: "#2e8b57",
    significado: "Crescimento, nutrição, amor incondicional, criatividade" },
  { numero: 4, nome: "L'Empereur", nomePt: "O Imperador", imagem: "⚔️",
    descricao: "Autoridade, estrutura, poder, realização",
    elemento: "Fogo", cor: "#8b0000",
    significado: "Liderança, estabilidade, proteção, autoridade justa" },
  { numero: 5, nome: "Le Pape", nomePt: "O Papa", imagem: "⛪",
    descricao: "Sabedoria tradicional, ensino, espiritualidade",
    elemento: "Terra", cor: "#b8860b",
    significado: "Orientação espiritual, aprendizado, tradição" },
  { numero: 6, nome: "L'Amoureux", nomePt: "O Enamorado", imagem: "💘",
    descricao: "Escolhas, amor, dualidade, decisões",
    elemento: "Ar", cor: "#ff69b4",
    significado: "Decisões do coração, escolhas importantes, alinhamento" },
  { numero: 7, nome: "Le Chariot", nomePt: "O Carro", imagem: "🏎️",
    descricao: "Vitória, vontade, determinação, controle",
    elemento: "Água", cor: "#4169e1",
    significado: "Triunfo sobre obstáculos, direção clara, autodomínio" },
  { numero: 8, nome: "La Justice", nomePt: "A Justiça", imagem: "⚖️",
    descricao: "Equilíbrio, verdade, lei, consequências",
    elemento: "Ar", cor: "#c0c0c0",
    significado: "Karma, equilíbrio, decisões justas, responsabilidade" },
  { numero: 9, nome: "L'Ermite", nomePt: "O Eremita", imagem: "🏮",
    descricao: "Introspecção, sabedoria, busca interior",
    elemento: "Terra", cor: "#708090",
    significado: "Solidão consciente, busca pela verdade, orientação interior" },
  { numero: 10, nome: "La Roue de Fortune", nomePt: "A Roda da Fortuna", imagem: "🎡",
    descricao: "Ciclos, destino, mudança, sorte",
    elemento: "Fogo", cor: "#ff8c00",
    significado: "Mudanças inevitáveis, ciclos de vida, oportunidades" },
  { numero: 11, nome: "La Force", nomePt: "A Força", imagem: "🦁",
    descricao: "Coragem, compaixão, força interior",
    elemento: "Fogo", cor: "#ff4500",
    significado: "Força interior, domínio das paixões, coragem gentil" },
  { numero: 12, nome: "Le Pendu", nomePt: "O Pendurado", imagem: "🪢",
    descricao: "Rendição, nova perspectiva, sacrifício",
    elemento: "Água", cor: "#4682b4",
    significado: "Olhar diferente, deixar ir, sacrifício necessário" },
  { numero: 13, nome: "L'Arcane sans Nom", nomePt: "A Morte", imagem: "💀",
    descricao: "Transformação, fim de ciclo, renovação",
    elemento: "Água", cor: "#2f4f4f",
    significado: "Transformação profunda, renascimento, fim de ciclos" },
  { numero: 14, nome: "Tempérance", nomePt: "A Temperança", imagem: "⚗️",
    descricao: "Equilíbrio, moderação, paciência, harmonia",
    elemento: "Fogo", cor: "#32cd32",
    significado: "Equilíbrio, alquimia interior, paciência divina" },
  { numero: 15, nome: "Le Diable", nomePt: "O Diabo", imagem: "👹",
    descricao: "Apegos, materialismo, sombra, vícios",
    elemento: "Terra", cor: "#4b0082",
    significado: "Apegos materiais, ilusão, enfrentar as sombras" },
  { numero: 16, nome: "La Maison Dieu", nomePt: "A Torre", imagem: "🏛️",
    descricao: "Ruína repentina, revelação, libertação",
    elemento: "Fogo", cor: "#dc143c",
    significado: "Mudança abrupta, colapso de estruturas falsas, libertação" },
  { numero: 17, nome: "L'Étoile", nomePt: "A Estrela", imagem: "⭐",
    descricao: "Esperança, inspiração, cura, serenidade",
    elemento: "Água", cor: "#1e90ff",
    significado: "Esperança renovada, cura espiritual, inspiração divina" },
  { numero: 18, nome: "La Lune", nomePt: "A Lua", imagem: "🌙",
    descricao: "Intuição, sonhos, ilusão, inconsciente",
    elemento: "Água", cor: "#483d8b",
    significado: "Mergulho no inconsciente, intuição profunda, medos ocultos" },
  { numero: 19, nome: "Le Soleil", nomePt: "O Sol", imagem: "☀️",
    descricao: "Sucesso, alegria, vitalidade, clareza",
    elemento: "Fogo", cor: "#ffd700",
    significado: "Felicidade plena, sucesso, clareza, vitalidade" },
  { numero: 20, nome: "Le Jugement", nomePt: "O Julgamento", imagem: "📯",
    descricao: "Renascimento, chamado interior, absolvição",
    elemento: "Fogo", cor: "#daa520",
    significado: "Despertar espiritual, chamado interior, renovação" },
  { numero: 21, nome: "Le Monde", nomePt: "O Mundo", imagem: "🌍",
    descricao: "Completude, realização, sucesso, integração",
    elemento: "Terra", cor: "#9400d3",
    significado: "Conclusão de ciclo, realização plena, integração total" }
];

// Dados dos Arcanos Menores
const arcanosMenores = {
  bastoes: {
    nome: "Bastões",
    icon: "🪵",
    elemento: "Fogo",
    cor: "#ff4500",
    descricao: "Criatividade, ação, energia, paixão",
    cartas: [
      { numero: "Ás", significado: "Inspiração, novo começo criativo" },
      { numero: "2", significado: "Planejamento, decisão, futuro" },
      { numero: "3", significado: "Realização, expansão, visão" },
      { numero: "4", significado: "Celebração, harmonia, conclusão" },
      { numero: "5", significado: "Conflito, competição, desafios" },
      { numero: "6", significado: "Vitória, reconhecimento, sucesso" },
      { numero: "7", significado: "Defesa, coragem, persistência" },
      { numero: "8", significado: "Movimento rápido, notícias, progresso" },
      { numero: "9", significado: "Resiliência, força interior, resistência" },
      { numero: "10", significado: "Sobrecarga, responsabilidade, fardo" },
      { figura: "Valete", significado: "Entusiasmo, mensageiro, exploração" },
      { figura: "Cavaleiro", significado: "Ação rápida, jornada, impulsividade" },
      { figura: "Rainha", significado: "Calor humano, criatividade, carisma" },
      { figura: "Rei", significado: "Liderança, visão, autoridade criativa" }
    ]
  },
  copas: {
    nome: "Copas",
    icon: "🥂",
    elemento: "Água",
    cor: "#1e90ff",
    descricao: "Emoções, amor, relacionamentos, intuição",
    cartas: [
      { numero: "Ás", significado: "Amor novo, abertura emocional" },
      { numero: "2", significado: "Conexão, parceria, amor" },
      { numero: "3", significado: "Alegria, amizade, celebração" },
      { numero: "4", significado: "Apatia, introspecção, tédio" },
      { numero: "5", significado: "Perda, arrependimento, luto" },
      { numero: "6", significado: "Nostalgia, memórias, reencontro" },
      { numero: "7", significado: "Ilusão, escolhas emocionais, fantasias" },
      { numero: "8", significado: "Abandono, seguir em frente, deixar ir" },
      { numero: "9", significado: "Realização emocional, desejos realizados" },
      { numero: "10", significado: "Felicidade plena, harmonia familiar" },
      { figura: "Valete", significado: "Mensagem de amor, sensibilidade" },
      { figura: "Cavaleiro", significado: "Proposta, romance, charme" },
      { figura: "Rainha", significado: "Intuição, compaixão, cuidado" },
      { figura: "Rei", significado: "Maturidade emocional, equilíbrio" }
    ]
  },
  espadas: {
    nome: "Espadas",
    icon: "⚔️",
    elemento: "Ar",
    cor: "#c0c0c0",
    descricao: "Pensamento, conflito, verdade, decisões",
    cartas: [
      { numero: "Ás", significado: "Clareza mental, nova ideia, verdade" },
      { numero: "2", significado: "Indecisão, bloqueio, impasse" },
      { numero: "3", significado: "Dor, separação, sofrimento" },
      { numero: "4", significado: "Descanso, recuperação, pausa" },
      { numero: "5", significado: "Conflito, derrota, tensão" },
      { numero: "6", significado: "Transição, mudança, viagem" },
      { numero: "7", significado: "Estratégia, engano, fuga" },
      { numero: "8", significado: "Restrição, confusão, limitação" },
      { numero: "9", significado: "Ansiedade, preocupação, insônia" },
      { numero: "10", significado: "Ruína, colapso, fim doloroso" },
      { figura: "Valete", significado: "Vigilância, curiosidade, alerta" },
      { figura: "Cavaleiro", significado: "Ação rápida, urgência, ataque" },
      { figura: "Rainha", significado: "Percepção aguçada, independência" },
      { figura: "Rei", significado: "Autoridade mental, verdade absoluta" }
    ]
  },
  ouros: {
    nome: "Ouros",
    icon: "🪙",
    elemento: "Terra",
    cor: "#2e8b57",
    descricao: "Material, trabalho, dinheiro, corpo",
    cartas: [
      { numero: "Ás", significado: "Oportunidade material, prosperidade" },
      { numero: "2", significado: "Equilíbrio financeiro, fluxo" },
      { numero: "3", significado: "Habilidade, trabalho, aprendizado" },
      { numero: "4", significado: "Segurança, controle, avareza" },
      { numero: "5", significado: "Dificuldade, isolamento, preocupação" },
      { numero: "6", significado: "Generosidade, compartilhamento, ajuda" },
      { numero: "7", significado: "Paciência, investimento, espera" },
      { numero: "8", significado: "Dedicação, aprendizado, trabalho" },
      { numero: "9", significado: "Abundância, conquista, luxo" },
      { numero: "10", significado: "Riqueza, legado, tradição" },
      { figura: "Valete", significado: "Estudo, aprendizado, notícias" },
      { figura: "Cavaleiro", significado: "Trabalho duro, responsabilidade" },
      { figura: "Rainha", significado: "Nutrição, conforto, abundância" },
      { figura: "Rei", significado: "Segurança, sucesso material, poder" }
    ]
  }
};

const Taro = () => {
  const [arcanoSelecionado, setArcanoSelecionado] = useState(null);
  const [naipeSelecionado, setNaipeSelecionado] = useState('bastoes');
  const [cartaDoDia, setCartaDoDia] = useState(null);
  const [tiragemAberta, setTiragemAberta] = useState(false);

  const tirarCartaDoDia = () => {
    const randomIndex = Math.floor(Math.random() * arcanosMaiores.length);
    setCartaDoDia(arcanosMaiores[randomIndex]);
    setTiragemAberta(true);
  };

  return (
    <div className="taro-page">
      {/* Hero Section */}
      <section className="taro-hero">
        <div className="taro-hero-overlay"></div>
        <div className="taro-hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Tarô de Marseille
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            O mais antigo e tradicional baralho de tarô, com origens na Itália do século XV
            e aperfeiçoado em Marselha, França [citation:1][citation:3]
          </motion.p>
        </div>
      </section>

      {/* História do Tarô */}
      <section className="taro-historia">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <FaHistory /> História do Tarô de Marseille
          </motion.h2>

          <div className="historia-grid">
            <motion.div
              className="historia-card glass-effect"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3>Origens Italianas</h3>
              <p>O tarô foi inventado no norte da Itália no início do século XV, provavelmente em Milão ou Florença, por volta de 1430. Os primeiros baralhos conhecidos, como o Visconti-Sforza, eram ricamente ilustrados e destinados à elite. [citation:1][citation:3]</p>
              <p>Foi introduzido no sul da França quando os franceses conquistaram Milão e Piemonte em 1499. [citation:1]</p>
            </motion.div>

            <motion.div
              className="historia-card glass-effect"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3>O Nascimento do Estilo Marselha</h3>
              <p>O termo "Tarot de Marseille" foi cunhado em 1856 pelo historiador Romain Merlin e popularizado por ocultistas como Eliphas Levi, Papus e Paul Marteau. [citation:1]</p>
              <p>O baralho mais antigo conhecido foi produzido por Philippe Vachier em Marselha em 1639, desaparecido por quase 400 anos e redescoberto recentemente. [citation:1][citation:8]</p>
            </motion.div>

            <motion.div
              className="historia-card glass-effect"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3>Figuras Históricas</h3>
              <ul>
                <li><strong>Jean Noblet</strong> - Mestre cartier parisiense (c. 1650) [citation:3]</li>
                <li><strong>Nicolas Conver</strong> - Gravou seu tarô em 1760 [citation:3]</li>
                <li><strong>Paul Marteau</strong> - Reeditou o tarô em 1930 [citation:3]</li>
                <li><strong>Philippe Camoin</strong> - Restaurou o baralho tradicional [citation:3]</li>
                <li><strong>Florent Giraud</strong> - Mestre cartier contemporâneo [citation:3]</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mini Tiragem do Dia */}
      <section className="taro-tiragem-dia">
        <div className="container">
          <motion.div
            className="tiragem-card glass-effect"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2><GiCardPick /> Carta do Dia</h2>
            <p>Tire uma carta para receber orientação para o seu dia</p>
            
            <motion.button
              className="tirar-carta-btn"
              onClick={tirarCartaDoDia}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <GiCardRandom /> Tirar Minha Carta
            </motion.button>

            <AnimatePresence>
              {cartaDoDia && tiragemAberta && (
                <motion.div
                  className="carta-do-dia-resultado"
                  initial={{ opacity: 0, y: 20, rotateX: -90 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, y: -20, rotateX: 90 }}
                  transition={{ type: "spring", damping: 15 }}
                >
                  <div className="carta-numero">{cartaDoDia.numero}</div>
                  <div className="carta-emoji">{cartaDoDia.imagem}</div>
                  <h3>{cartaDoDia.nome} - {cartaDoDia.nomePt}</h3>
                  <p className="carta-significado">{cartaDoDia.significado}</p>
                  <p className="carta-descricao">{cartaDoDia.descricao}</p>
                  <div className="carta-elemento" style={{ background: cartaDoDia.cor }}>
                    {cartaDoDia.elemento}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Arcanos Maiores */}
      <section className="taro-arcanos-maiores">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GiStarsStack /> Os 22 Arcanos Maiores
          </motion.h2>
          <p className="subtitulo">Os arcanos maiores representam um percurso iniciático para alcançar a ascensão espiritual. Cada carta é um guia no ciclo da existência. [citation:9]</p>

          <div className="arcanos-grid">
            {arcanosMaiores.map((arcano, index) => (
              <motion.div
                key={arcano.numero}
                className={`arcano-card glass-effect ${arcanoSelecionado === index ? 'selecionado' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.03 }}
                onClick={() => setArcanoSelecionado(arcanoSelecionado === index ? null : index)}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="arcano-numero">{arcano.numero}</div>
                <div className="arcano-imagem" style={{ background: `linear-gradient(135deg, ${arcano.cor}40, transparent)` }}>
                  {arcano.imagem}
                </div>
                <h3>{arcano.nomePt}</h3>
                <p className="arcano-nome-original">{arcano.nome}</p>
                
                <AnimatePresence>
                  {arcanoSelecionado === index && (
                    <motion.div
                      className="arcano-detalhes"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <p><strong>Significado:</strong> {arcano.significado}</p>
                      <p><strong>Elemento:</strong> {arcano.elemento}</p>
                      <p className="arcano-descricao">{arcano.descricao}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Arcanos Menores */}
      <section className="taro-arcanos-menores">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GiSpellBook /> Os Arcanos Menores
          </motion.h2>
          <p className="subtitulo">56 cartas divididas em quatro naipes, cada um representando um aspecto da experiência humana [citation:1][citation:5]</p>

          <div className="naipes-tabs">
            {Object.entries(arcanosMenores).map(([key, naipe]) => (
              <motion.button
                key={key}
                className={`naipe-tab ${naipeSelecionado === key ? 'ativo' : ''}`}
                onClick={() => setNaipeSelecionado(key)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{ borderColor: naipe.cor }}
              >
                <span>{naipe.icon}</span>
                {naipe.nome}
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={naipeSelecionado}
              className="naipe-content"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="naipe-header" style={{ borderColor: arcanosMenores[naipeSelecionado].cor }}>
                <h3>
                  {arcanosMenores[naipeSelecionado].icon} {arcanosMenores[naipeSelecionado].nome}
                </h3>
                <p><strong>Elemento:</strong> {arcanosMenores[naipeSelecionado].elemento}</p>
                <p>{arcanosMenores[naipeSelecionado].descricao}</p>
              </div>

              <div className="naipe-cartas-grid">
                {arcanosMenores[naipeSelecionado].cartas.map((carta, idx) => (
                  <motion.div
                    key={idx}
                    className="naipe-carta glass-effect"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.02 }}
                    whileHover={{ scale: 1.05, y: -3 }}
                  >
                    <div className="carta-numero-menor">
                      {carta.numero || carta.figura}
                    </div>
                    <p className="carta-significado-menor">{carta.significado}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Métodos de Tiragem */}
      <section className="taro-tiragens">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GiCrystalBall /> Métodos de Tiragem Tradicionais
          </motion.h2>

          <div className="tiragens-grid">
            <motion.div
              className="tiragem-card glass-effect"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <h3>Tiragem em Cruz</h3>
              <p>Método clássico para questões específicas, com 5 posições:</p>
              <ul>
                <li><strong>1 - O Coração:</strong> A situação atual</li>
                <li><strong>2 - O que ajuda:</strong> Forças a favor</li>
                <li><strong>3 - O que desafia:</strong> Obstáculos</li>
                <li><strong>4 - A base:</strong> Raízes da questão</li>
                <li><strong>5 - O conselho:</strong> Orientação final</li>
              </ul>
            </motion.div>

            <motion.div
              className="tiragem-card glass-effect"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -5 }}
            >
              <h3>Tiragem dos 3 Caminhos</h3>
              <p>Para decisões entre duas opções:</p>
              <ul>
                <li><strong>Esquerda:</strong> O caminho A</li>
                <li><strong>Centro:</strong> Onde você está</li>
                <li><strong>Direita:</strong> O caminho B</li>
                <li><strong>Acima:</strong> O conselho espiritual</li>
                <li><strong>Abaixo:</strong> O resultado mais provável</li>
              </ul>
            </motion.div>

            <motion.div
              className="tiragem-card glass-effect"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ y: -5 }}
            >
              <h3>Tiragem do Ano</h3>
              <p>Para visão geral dos próximos 12 meses:</p>
              <ul>
                <li><strong>1 carta:</strong> Energia do mês atual</li>
                <li><strong>12 cartas:</strong> Uma para cada mês</li>
                <li><strong>13ª carta:</strong> Tema principal do ano</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Simbolismo das Cores */}
      <section className="taro-cores">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GiStarSwirl /> Simbolismo das Cores
          </motion.h2>
          <p className="subtitulo">No Tarô de Marseille, as cores carregam significados esotéricos profundos [citation:5]</p>

          <div className="cores-grid">
            <div className="cor-item"><span className="cor-label" style={{ background: '#9c27b0' }}></span> <strong>Roxo:</strong> Sabedoria, transcendência</div>
            <div className="cor-item"><span className="cor-label" style={{ background: '#ffffff', border: '1px solid #666' }}></span> <strong>Branco:</strong> Pureza, espiritualidade</div>
            <div className="cor-item"><span className="cor-label" style={{ background: '#87CEEB' }}></span> <strong>Azul Celeste:</strong> Recepção celestial</div>
            <div className="cor-item"><span className="cor-label" style={{ background: '#00008B' }}></span> <strong>Azul Escuro:</strong> Poder terreno</div>
            <div className="cor-item"><span className="cor-label" style={{ background: '#FFD700' }}></span> <strong>Amarelo:</strong> Consciência, intelecto</div>
            <div className="cor-item"><span className="cor-label" style={{ background: '#F5DEB3' }}></span> <strong>Pele:</strong> Humanidade, vida</div>
            <div className="cor-item"><span className="cor-label" style={{ background: '#FF0000' }}></span> <strong>Vermelho:</strong> Vitalidade, força</div>
            <div className="cor-item"><span className="cor-label" style={{ background: '#90EE90' }}></span> <strong>Verde Claro:</strong> Natureza celestial</div>
            <div className="cor-item"><span className="cor-label" style={{ background: '#006400' }}></span> <strong>Verde Escuro:</strong> Natureza terrena</div>
            <div className="cor-item"><span className="cor-label" style={{ background: '#000000' }}></span> <strong>Preto:</strong> Mistério, profundidade</div>
          </div>
        </div>
      </section>

      {/* CTA para produtos relacionados */}
      <section className="taro-cta">
        <div className="container">
          <motion.div
            className="cta-content glass-effect"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2>Comece sua jornada com o Tarô</h2>
            <p>Explore nossos baralhos autênticos do Tarô de Marseille e livros para aprofundar seus estudos</p>
            <motion.button
              className="cta-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = '/loja?categoria=taro'}
            >
              Ver Produtos de Tarô
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Taro;
