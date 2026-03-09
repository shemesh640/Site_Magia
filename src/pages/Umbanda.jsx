import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  GiSpellBook,
  GiCrystalBall,
  GiStarsStack,
  GiTreeBranch,
  GiForest,
  GiWaterfall,
  GiRiver,
  GiLightningStorm,
  GiFireplace,
  GiHeartWings,
  GiCrown,
  GiSkull,
  GiCarnivalMask,
  GiWitchFlight,
  GiTribalMask,
  GiCrossedChains,
  GiPirateFlag,
  GiAxe,
  GiBowArrow,
  GiTrident,
  GiHarpoonTrident,
  GiDragonHead,
  GiSnake,
  GiFishMonster
} from 'react-icons/gi';
import { 
  FaHistory, 
  FaBook, 
  FaStar, 
  FaSun, 
  FaMoon, 
  FaGlobe, 
  FaPray, 
  FaHandsHelping,
  FaHeart,
  FaWater,
  FaFire,
  FaWind,
  FaMountain,
  FaTree,
  FaSkull,
  FaDragon,
  FaCrown
} from 'react-icons/fa';
import './Umbanda.css';

// Dados dos Orixás principais [citation:2][citation:5]
const orixasData = [
  {
    nome: "Oxalá",
    nomeIoruba: "Òrìṣà Oṣálá",
    significado: "O Criador, a Paz",
    descricao: "Oxalá é o mais importante dos Orixás, associado à criação do ser humano e ao poder de procriar. É o pai maior, símbolo da paz, da pureza e da sabedoria. Representa a luz divina e a fé [citation:2].",
    cor: "Branco",
    elemento: "Céu / Ar",
    diaSemana: "Sexta-feira",
    saudacao: "Èpa Òṣálá!",
    sincretismo: "Jesus Cristo",
    pontoForca: "Morros, colinas, campos [citation:5]",
    icon: <GiCrown />,
    imagem: "🏳️"
  },
  {
    nome: "Iemanjá",
    nomeIoruba: "Yemọjá",
    significado: "Mãe dos Peixes, Rainha do Mar",
    descricao: "Iemanjá é a grande mãe, a rainha das águas salgadas. Protetora dos lares, das famílias e da fertilidade. É a mãe que acolhe, nutre e protege todos os seus filhos [citation:2].",
    cor: "Azul claro / Branco / Prateado",
    elemento: "Água salgada",
    diaSemana: "Sábado",
    saudacao: "Odòyá!",
    sincretismo: "Nossa Senhora dos Navegantes / Nossa Senhora da Conceição",
    pontoForca: "Mares, praias, oceanos [citation:5]",
    icon: <GiWaterfall />,
    imagem: "🌊"
  },
  {
    nome: "Ogum",
    nomeIoruba: "Ògún",
    significado: "Guerreiro, Ferreiro, Senhor dos Caminhos",
    descricao: "Ogum é o Orixá da guerra, da tecnologia, dos ferreiros e dos caminhos. Abre as estradas materiais e espirituais, protegendo aqueles que lutam com fé e determinação [citation:2].",
    cor: "Vermelho / Azul escuro",
    elemento: "Fogo / Ferro",
    diaSemana: "Terça-feira",
    saudacao: "Ògún yé!",
    sincretismo: "São Jorge",
    pontoForca: "Estradas, ferrovias, forjas [citation:5]",
    icon: <GiAxe />,
    imagem: "⚔️"
  },
  {
    nome: "Xangô",
    nomeIoruba: "Ṣàngó",
    significado: "Rei de Oyó, Senhor da Justiça",
    descricao: "Xangô é o Orixá da justiça, do trovão, do fogo e da pedreira. Julga as causas com imparcialidade e pune os injustos. Representa o poder real e o equilíbrio entre razão e emoção [citation:2].",
    cor: "Marrom / Vermelho / Branco",
    elemento: "Fogo / Pedra",
    diaSemana: "Quarta-feira",
    saudacao: "Kàwó Kabiyèsílè!",
    sincretismo: "São Jerônimo / São João Batista",
    pontoForca: "Pedreiras, montanhas [citation:5]",
    icon: <GiLightningStorm />,
    imagem: "⚡"
  },
  {
    nome: "Oxóssi",
    nomeIoruba: "Òṣóòsì",
    significado: "Caçador, Senhor das Matas",
    descricao: "Oxóssi é o Orixá da caça, da fartura e do conhecimento. Rege as florestas e todos os seus mistérios. É o provedor, aquele que traz o sustento e a sabedoria da natureza [citation:5].",
    cor: "Verde / Azul turquesa",
    elemento: "Terra / Mata",
    diaSemana: "Quinta-feira",
    saudacao: "Òké Arô!",
    sincretismo: "São Sebastião",
    pontoForca: "Matas, florestas [citation:5]",
    icon: <GiBowArrow />,
    imagem: "🏹"
  },
  {
    nome: "Iansã",
    nomeIoruba: "Oyá",
    significado: "Senhora dos Ventos, Rainha dos Raios",
    descricao: "Iansã é a guerreira, a senhora dos ventos, das tempestades e dos raios. É a Orixá da transformação, da coragem e da liberdade. Domina os espíritos dos mortos [citation:5].",
    cor: "Vermelho / Laranja / Rosa",
    elemento: "Vento / Fogo",
    diaSemana: "Quarta-feira",
    saudacao: "Eparrêi Oyá!",
    sincretismo: "Santa Bárbara",
    pontoForca: "Ventos, tempestades, bambuzais [citation:5]",
    icon: <GiWind />,
    imagem: "🌪️"
  },
  {
    nome: "Oxum",
    nomeIoruba: "Òṣun",
    significado: "Senhora das Águas Doces, Deusa do Amor",
    descricao: "Oxum é a Orixá do amor, da fertilidade, da riqueza e da beleza. Rege as águas doces de rios e cachoeiras. É a mãe que acalenta, a mulher sensual e poderosa [citation:5].",
    cor: "Amarelo ouro / Dourado",
    elemento: "Água doce",
    diaSemana: "Sábado",
    saudacao: "Ora Yèyé ó!",
    sincretismo: "Nossa Senhora da Conceição / Nossa Senhora Aparecida",
    pontoForca: "Rios, cachoeiras, fontes [citation:5]",
    icon: <GiRiver />,
    imagem: "💛"
  },
  {
    nome: "Nanã",
    nomeIoruba: "Nàná",
    significado: "A Mais Velha, Mãe da Morte e do Renascimento",
    descricao: "Nanã é a Orixá mais velha, associada à lama primordial, à morte e ao renascimento. Representa a sabedoria ancestral, a paciência e o ciclo da vida [citation:5].",
    cor: "Lilás / Roxo",
    elemento: "Lama / Pântano",
    diaSemana: "Terça-feira",
    saudacao: "Salubá!",
    sincretismo: "Nossa Senhora Sant'Ana",
    pontoForca: "Pântanos, lagos, lama [citation:5]",
    icon: <GiSnake />,
    imagem: "🟣"
  }
];

// Dados das Principais Linhas de Entidades [citation:5][citation:6]
const linhasEntidades = [
  {
    nome: "Caboclos",
    descricao: "Entidades que representam os espíritos dos indígenas brasileiros. São sábios, guerreiros e conhecedores profundos das matas e da cura pelas ervas. Trabalham com firmeza e sabedoria [citation:5].",
    caracteristicas: "Firmeza, sabedoria, conhecimento das ervas, proteção",
    saudacao: "Okê Caboclo!",
    diaSemana: "Quinta-feira",
    icon: <GiTribalMask />,
    cor: "Verde",
    imagem: "🪶"
  },
  {
    nome: "Pretos Velhos",
    descricao: "Espíritos de antigos escravos africanos que viveram na senzala. São humildes, pacientes, conselheiros sábios. Representam a humildade, a fé inabalável e o poder da cura pela prece [citation:5].",
    caracteristicas: "Humildade, paciência, sabedoria, conselho",
    saudacao: "Adorei as Almas!",
    diaSemana: "Segunda-feira",
    icon: <GiCrownedSkull />,
    cor: "Roxo / Branco",
    imagem: "🕯️"
  },
  {
    nome: "Crianças (Erês)",
    descricao: "Entidades que se manifestam com a energia de crianças. São puras, alegres, brincalhonhas, mas trazem mensagens profundas e curam com sua simplicidade. Trabalham com a pureza e a alegria [citation:5].",
    caracteristicas: "Pureza, alegria, simplicidade, leveza",
    saudacao: "Onomilê!",
    diaSemana: "Sábado (dia de Cosme e Damião)",
    icon: <GiCarnivalMask />,
    cor: "Rosa / Azul / Branco",
    imagem: "🍭"
  },
  {
    nome: "Baianos",
    descricao: "Espíritos de pessoas que viveram na Bahia, representando a cultura nordestina. São alegres, descontraídos, mas extremamente trabalhadores. Ajudam com questões de prosperidade, alegria e descontração [citation:5].",
    caracteristicas: "Alegria, descontração, trabalho, prosperidade",
    saudacao: "Salve a Bahia!",
    diaSemana: "Sábado",
    icon: <GiPirateFlag />,
    cor: "Amarelo / Vermelho",
    imagem: "🌞"
  },
  {
    nome: "Boiadeiros",
    descricao: "Entidades que representam os vaqueiros e boiadeiros do sertão. São fortes, destemidos, conduzem boiadas e também guiam as almas. Trabalham com demandas, proteção e descarrego [citation:5].",
    caracteristicas: "Força, coragem, condução, proteção",
    saudacao: "Xô, boi!",
    diaSemana: "Quinta-feira",
    icon: <GiDragonHead />,
    cor: "Marrom / Verde",
    imagem: "🐂"
  },
  {
    nome: "Marinheiros",
    descricao: "Espíritos de navegantes e pescadores. São calmos, sábios, conhecem as marés da vida. Trabalham com limpeza espiritual, descarrego e trazem a calmaria após a tempestade [citation:5].",
    caracteristicas: "Calma, sabedoria, navegação, descarrego",
    saudacao: "Marujada!",
    diaSemana: "Sábado",
    icon: <GiFishMonster />,
    cor: "Azul / Branco",
    imagem: "⚓"
  }
];

// Dados de Exu e Pomba Gira [citation:1][citation:6]
const entidadesEsquerda = [
  {
    nome: "Exu",
    descricao: "Exu é o Orixá mensageiro, guardião dos caminhos, das encruzilhadas e da comunicação. Na Umbanda, é a entidade que trabalha na 'esquerda', abrindo e fechando caminhos, protegendo os terreiros e executando as magias. Não é o diabo cristão, como muitos pensam erroneamente, mas um guardião poderoso [citation:2][citation:6].",
    caracteristicas: "Guardião, mensageiro, abridor de caminhos, executor",
    saudacao: "Laroyê Exu!",
    diaSemana: "Segunda-feira",
    cores: "Vermelho e Preto",
    icon: <GiTrident />,
    imagem: "🔴⚫"
  },
  {
    nome: "Pomba Gira",
    descricao: "Pomba Gira é a entidade feminina da esquerda, representada como uma mulher poderosa, sensual e livre. Surgiu com mais força na Umbanda na década de 60, à medida que as mulheres ganhavam espaço nos cultos. É a guardiã dos caminhos amorosos, protetora das mulheres, trabalha com questões de amor, prosperidade e empoderamento feminino. Suas vestes são vermelhas e pretas, e aprecia objetos de feminilidade como perfumes, joias e rosas [citation:1].",
    caracteristicas: "Empoderamento feminino, amor, sensualidade, liberdade",
    saudacao: "Laroyê Pomba Gira!",
    diaSemana: "Segunda-feira",
    cores: "Vermelho e Preto",
    icon: <GiWitchFlight />,
    imagem: "🌹"
  }
];

// Tipos de Pomba Gira [citation:1]
const tiposPombaGira = [
  {
    nome: "Pomba Gira Cigana",
    descricao: "Manifesta as características do povo cigano: liberdade, desapego, clarividência e intuição. Usa lenço na cabeça, joias e carrega um punhal escondido sob as saias, representando atenção constante [citation:1].",
    icon: <GiStarsStack />
  },
  {
    nome: "Pomba Gira Sete Saias",
    descricao: "Divindade poderosa que atua em questões de saúde, dinheiro e amor. Tem trabalho espiritual forte, afetando os planos físico e espiritual [citation:1].",
    icon: <GiHeartWings />
  },
  {
    nome: "Maria Mulambo",
    descricao: "Trabalha com situações de miséria material e espiritual, ajudando a transformar a vida daqueles que vivem em situação de dificuldade [citation:6].",
    icon: <GiSkull />
  },
  {
    nome: "Pomba Gira do Brejo",
    descricao: "Entidade rara que habita pantanais e brejos do baixo astral, dedicando-se ao socorro de almas imundas. Trabalha com limpezas astrais profundas e não costuma beber ou usar flores [citation:9].",
    icon: <GiSnake />
  }
];

const Umbanda = () => {
  const [orixaSelecionado, setOrixaSelecionado] = useState(null);
  const [linhaSelecionada, setLinhaSelecionada] = useState(null);
  const [entidadeEsquerdaSelecionada, setEntidadeEsquerdaSelecionada] = useState(null);
  const [modoVisao, setModoVisao] = useState('orixas'); // 'orixas', 'linhas', 'esquerda'

  return (
    <div className="umbanda-page">
      {/* Hero Section */}
      <section className="umbanda-hero">
        <div className="umbanda-hero-overlay"></div>
        <div className="umbanda-hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <GiSpellBook className="hero-icon" /> Umbanda
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Religião brasileira que sintetiza a sabedoria africana, a fé cristã e a espiritualidade indígena — um culto à caridade e à natureza.
          </motion.p>
        </div>
      </section>

      {/* História e Origens */}
      <section className="umbanda-historia">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <FaHistory /> História da Umbanda
          </motion.h2>

          <div className="historia-grid">
            <motion.div 
              className="historia-card glass-effect"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3>Origens e Fundação</h3>
              <p>A palavra <strong>Umbanda</strong> vem do termo bantu <strong>"ymbanda"</strong>, que designava os sacerdotes ou chefes de culto das tribos africanas [citation:2][citation:4].</p>
              <p>A religião foi institucionalizada por volta de <strong>1930</strong>, em Niterói (RJ), pelo médium <strong>Zélio Fernandina de Moraes</strong>, que teria recebido a orientação do Caboclo das Sete Encruzilhadas para fundar um novo culto que acolhesse a todos, sem distinção [citation:2][citation:4].</p>
            </motion.div>

            <motion.div 
              className="historia-card glass-effect"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3>Formação Sincrética</h3>
              <p>A Umbanda é fruto do encontro de múltiplas tradições [citation:2][citation:8]:</p>
              <ul>
                <li><strong>Matriz Africana:</strong> Culto aos Orixás (iorubás, bantos, jejes)</li>
                <li><strong>Catolicismo:</strong> Santos, orações (Pai Nosso, Ave Maria), sincretismo</li>
                <li><strong>Espiritualidade Indígena:</strong> Caboclos, pajelança, ervas</li>
                <li><strong>Espiritismo Kardecista:</strong> Reencarnação, lei do Karma, comunicação com espíritos</li>
              </ul>
            </motion.div>

            <motion.div 
              className="historia-card glass-effect"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3>Princípios Fundamentais</h3>
              <p>A <strong>caridade</strong> é o fundamento principal da Umbanda. As entidades incorporam nos médiuns para prestar socorro espiritual gratuito a todos que buscam ajuda [citation:3].</p>
              <p>Cada terreiro possui autonomia, podendo haver diferenças doutrinárias e rituais entre eles, mas o objetivo permanece o mesmo: a prática do bem e da caridade [citation:2][citation:3].</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Abas de navegação */}
      <section className="umbanda-abas">
        <div className="container">
          <div className="abas-container">
            <motion.button
              className={`aba-btn ${modoVisao === 'orixas' ? 'ativa' : ''}`}
              onClick={() => setModoVisao('orixas')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <GiStarsStack /> Orixás
            </motion.button>
            <motion.button
              className={`aba-btn ${modoVisao === 'linhas' ? 'ativa' : ''}`}
              onClick={() => setModoVisao('linhas')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <GiForest /> Linhas de Entidades
            </motion.button>
            <motion.button
              className={`aba-btn ${modoVisao === 'esquerda' ? 'ativa' : ''}`}
              onClick={() => setModoVisao('esquerda')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <GiCrossedChains /> Exu e Pomba Gira
            </motion.button>
          </div>
        </div>
      </section>

      {/* Conteúdo das Abas */}
      <section className="umbanda-conteudo">
        <div className="container">
          <AnimatePresence mode="wait">
            {/* Aba Orixás */}
            {modoVisao === 'orixas' && (
              <motion.div
                key="orixas"
                className="conteudo-card"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <h2><GiStarsStack /> Os Orixás</h2>
                <p className="subtitulo">Divindades africanas que representam forças da natureza e aspectos da vida humana [citation:2][citation:5]</p>

                <div className="orixas-grid">
                  {orixasData.map((orixa, index) => (
                    <motion.div
                      key={orixa.nome}
                      className={`orixa-card glass-effect ${orixaSelecionado === index ? 'selecionado' : ''}`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => setOrixaSelecionado(orixaSelecionado === index ? null : index)}
                      style={{ borderColor: getCorHex(orixa.cor) }}
                    >
                      <div className="orixa-cabecalho">
                        <span className="orixa-imagem">{orixa.imagem}</span>
                        <div className="orixa-titulos">
                          <h3>{orixa.nome}</h3>
                          <p className="orixa-significado">{orixa.significado}</p>
                        </div>
                      </div>

                      <div className="orixa-caracteristicas">
                        <span className="orixa-cor" style={{ background: getCorHex(orixa.cor) }}>{orixa.cor}</span>
                        <span className="orixa-elemento">{orixa.elemento}</span>
                      </div>

                      <p className="orixa-descricao-resumo">{orixa.descricao.substring(0, 100)}...</p>

                      <AnimatePresence>
                        {orixaSelecionado === index && (
                          <motion.div 
                            className="orixa-detalhes"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                          >
                            <p><strong>Descrição completa:</strong> {orixa.descricao}</p>
                            <p><strong>Elemento:</strong> {orixa.elemento}</p>
                            <p><strong>Dia da semana:</strong> {orixa.diaSemana}</p>
                            <p><strong>Saudação:</strong> <span className="saudacao">{orixa.saudacao}</span></p>
                            <p><strong>Sincretismo:</strong> {orixa.sincretismo}</p>
                            <p><strong>Ponto de força:</strong> {orixa.pontoForca}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Aba Linhas de Entidades */}
            {modoVisao === 'linhas' && (
              <motion.div
                key="linhas"
                className="conteudo-card"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <h2><GiForest /> Linhas de Entidades</h2>
                <p className="subtitulo">Espíritos que trabalham na Umbanda, cada linha com sua característica e missão [citation:5][citation:6]</p>

                <div className="linhas-grid">
                  {linhasEntidades.map((linha, index) => (
                    <motion.div
                      key={linha.nome}
                      className={`linha-card glass-effect ${linhaSelecionada === index ? 'selecionado' : ''}`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => setLinhaSelecionada(linhaSelecionada === index ? null : index)}
                      style={{ borderColor: getCorHex(linha.cor) }}
                    >
                      <div className="linha-cabecalho">
                        <span className="linha-icon">{linha.icon}</span>
                        <div className="linha-titulos">
                          <h3>{linha.nome}</h3>
                          <span className="linha-saudacao">{linha.saudacao}</span>
                        </div>
                      </div>

                      <p className="linha-descricao-resumo">{linha.descricao.substring(0, 120)}...</p>

                      <div className="linha-caracteristicas">
                        <span className="linha-dia">{linha.diaSemana}</span>
                      </div>

                      <AnimatePresence>
                        {linhaSelecionada === index && (
                          <motion.div 
                            className="linha-detalhes"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                          >
                            <p><strong>Descrição completa:</strong> {linha.descricao}</p>
                            <p><strong>Características:</strong> {linha.caracteristicas}</p>
                            <p><strong>Dia de trabalho:</strong> {linha.diaSemana}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Aba Exu e Pomba Gira */}
            {modoVisao === 'esquerda' && (
              <motion.div
                key="esquerda"
                className="conteudo-card"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <h2><GiCrossedChains /> Exu e Pomba Gira</h2>
                <p className="subtitulo">Guardões da porteira, trabalhadores da esquerda que protegem e executam as magias [citation:1][citation:6]</p>

                <div className="esquerda-grid">
                  {entidadesEsquerda.map((entidade, index) => (
                    <motion.div
                      key={entidade.nome}
                      className={`esquerda-card glass-effect ${entidadeEsquerdaSelecionada === index ? 'selecionado' : ''}`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => setEntidadeEsquerdaSelecionada(entidadeEsquerdaSelecionada === index ? null : index)}
                    >
                      <div className="esquerda-cabecalho">
                        <span className="esquerda-imagem">{entidade.imagem}</span>
                        <h3>{entidade.nome}</h3>
                      </div>

                      <p className="esquerda-descricao-resumo">{entidade.descricao.substring(0, 150)}...</p>

                      <div className="esquerda-info">
                        <p><strong>Saudação:</strong> {entidade.saudacao}</p>
                        <p><strong>Cores:</strong> {entidade.cores}</p>
                        <p><strong>Dia:</strong> {entidade.diaSemana}</p>
                      </div>

                      <AnimatePresence>
                        {entidadeEsquerdaSelecionada === index && (
                          <motion.div 
                            className="esquerda-detalhes"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                          >
                            <p><strong>Descrição completa:</strong> {entidade.descricao}</p>
                            <p><strong>Características:</strong> {entidade.caracteristicas}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </div>

                {/* Tipos de Pomba Gira */}
                <div className="pombagira-tipos">
                  <h3>Tipos de Pomba Gira</h3>
                  <p>Existem diversas manifestações de Pomba Gira, cada uma com características específicas [citation:1]:</p>
                  
                  <div className="tipos-grid">
                    {tiposPombaGira.map((tipo, index) => (
                      <motion.div 
                        key={index}
                        className="tipo-card glass-effect"
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <div className="tipo-icon">{tipo.icon}</div>
                        <h4>{tipo.nome}</h4>
                        <p>{tipo.descricao}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* A Gira - O Ritual */}
      <section className="umbanda-gira">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <FaPray /> A Gira: O Ritual de Umbanda
          </motion.h2>

          <div className="gira-grid">
            <motion.div 
              className="gira-info glass-effect"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3>O que é uma Gira?</h3>
              <p>Gira ou Jira (do quimbundo njila: "caminho") é a reunião/agrupamento de vários espíritos de uma determinada categoria, que manifestam-se através da incorporação nos médiuns [citation:5].</p>
              
              <h4>Tipos de Gira [citation:5]:</h4>
              <ul>
                <li><strong>Gira Aberta:</strong> Para atendimento ao público (assistência)</li>
                <li><strong>Gira Fechada:</strong> Para estudo e desenvolvimento mediúnico</li>
                <li><strong>Gira Festiva:</strong> Comemorações e homenagens</li>
                <li><strong>Gira de Cura:</strong> Focada em tratamentos espirituais</li>
              </ul>
            </motion.div>

            <motion.div 
              className="gira-ritual glass-effect"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3>Estrutura do Ritual [citation:3]</h3>
              <ol>
                <li><strong>Abertura:</strong> Preces, defumação com ervas, saudações aos Orixás</li>
                <li><strong>Padê para Exu:</strong> Oferenda e cânticos para Exu guardar a porteira do terreiro</li>
                <li><strong>Chamada das Entidades:</strong> Pontos cantados para chamar os guias espirituais</li>
                <li><strong>Atendimento:</strong> Entidades incorporadas atendem individualmente a assistência</li>
                <li><strong>Encerramento:</strong> Pontos de subida para desincorporação</li>
              </ol>
              <p className="gira-nota">O branco é a cor predominante nas vestimentas dos médiuns [citation:7].</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Fundamentos e Práticas */}
      <section className="umbanda-fundamentos">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <FaBook /> Fundamentos e Práticas
          </motion.h2>

          <div className="fundamentos-grid">
            <motion.div 
              className="fundamento-card glass-effect"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3>Oferendas</h3>
              <p>As oferendas (ebós) têm função específica na religião. São representações materiais de agradecimento, não devendo ser banalizadas ou usadas como barganha espiritual. Devem ser feitas em locais apropriados, sempre respeitando a natureza [citation:7].</p>
            </motion.div>

            <motion.div 
              className="fundamento-card glass-effect"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h3>Caridade</h3>
              <p>"A caridade é o fundamento principal." Não há cobrança por consultas ou trabalhos espirituais. A manutenção do terreiro é responsabilidade dos dirigentes, não justificando cobranças à assistência [citation:3][citation:7].</p>
            </motion.div>

            <motion.div 
              className="fundamento-card glass-effect"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3>Sacrifício Animal</h3>
              <p>Diferentemente do Candomblé, na Umbanda o abate de animais (sacrifício) não faz parte, em nenhum momento, de qualquer rito, seja aberto ou fechado [citation:7].</p>
            </motion.div>

            <motion.div 
              className="fundamento-card glass-effect"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h3>Vestimenta</h3>
              <p>A vestimenta básica do trabalhador de Umbanda é toda branca, embora algumas casas admitam cores como vermelho e preto em trabalhos de esquerda [citation:5][citation:7].</p>
            </motion.div>
          </div>

          <motion.div 
            className="frase-importante glass-effect"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <p>"Amor, fé, estudo doutrinário e o desejo de fazer caridade desinteressada em retribuição, ofertadas com resignação e humildade — assim nos dispomos a ser médiuns."</p>
            <cite>— Caboclo Pery [citation:7]</cite>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="umbanda-cta">
        <div className="container">
          <motion.div 
            className="cta-content glass-effect"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2>Aprofunde seu conhecimento</h2>
            <p>Livros, guias e objetos para estudo da Umbanda e culto aos Orixás</p>
            <motion.button 
              className="cta-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = '/loja?categoria=umbanda'}
            >
              <GiSpellBook /> Ver Produtos
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

// Função auxiliar para converter nomes de cores em hex
function getCorHex(cor) {
  const mapa = {
    'Branco': '#ffffff', 
    'Azul claro': '#87CEEB',
    'Azul escuro': '#4682B4',
    'Vermelho': '#ff4500',
    'Marrom': '#8B4513',
    'Verde': '#2e8b57',
    'Azul turquesa': '#40E0D0',
    'Laranja': '#ffa500',
    'Rosa': '#ff69b4',
    'Amarelo ouro': '#ffd700',
    'Roxo': '#9370db',
    'Lilás': '#dda0dd',
    'Preto': '#000000'
  };
  return mapa[cor] || '#9c27b0';
}

export default Umbanda;
