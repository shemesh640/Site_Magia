import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  GiStonePile,
  GiThorHammer,
  GiTreeBranch,
  GiRuneStone,
  GiCrystalBall,
  GiSpellBook,
  GiVikingHelmet,
  GiWisdom
} from 'react-icons/gi';
import { FaHistory, FaBook, FaMoon, FaSun, FaLeaf, FaMountain } from 'react-icons/fa';
import './Runas.css';

// Dados completos das 24 runas do Elder Futhark baseados em fontes históricas [citation:3][citation:5][citation:7]
const runasData = {
  freyr: {
    nome: "Freyr's Ætt",
    deus: "Freyr - Deus da Prosperidade",
    cor: "#2e8b57",
    descricao: "A primeira família de runas rege a criação, a riqueza e as forças primordiais",
    runas: [
      { simbolo: "ᚠ", nome: "Fehu", translit: "f", significado: "Riqueza, gado, prosperidade móvel",
        descricao: "Representa o gado, fonte de riqueza nas sociedades nômades. Simboliza prosperidade, sucesso e abundância que podem ser acumuladas e transportadas. No aspecto espiritual, representa a energia vital e o poder de realizar.",
        usoMagico: "Atrai prosperidade, protege bens móveis, energiza novos empreendimentos",
        elemento: "Terra", cor: "#ffd700", posicao: 1 },
      { simbolo: "ᚢ", nome: "Uruz", translit: "u", significado: "Auroque, força bruta, vitalidade",
        descricao: "O auroque era um bovino selvagem e indomável, símbolo de força física, coragem e resistência. Representa a saúde vigorosa, a força interior e a capacidade de enfrentar desafios com determinação.",
        usoMagico: "Aumenta vitalidade, cura, força física, superação de obstáculos",
        elemento: "Terra", cor: "#b87333", posicao: 2 },
      { simbolo: "ᚦ", nome: "Thurisaz", translit: "þ", significado: "Gigante, espinho, força protetora",
        descricao: "Representa os gigantes (Jotnar), forças primordiais do caos. É um espinho que tanto pode ferir quanto proteger. Simboliza defesa agressiva, poder de destruição necessário para a renovação.",
        usoMagico: "Proteção contra inimigos, quebra de bloqueios, força em conflitos",
        elemento: "Fogo", cor: "#8b0000", posicao: 3 },
      { simbolo: "ᚨ", nome: "Ansuz", translit: "a", significado: "Deus (Æsir), mensagem, sabedoria",
        descricao: "A runa dos deuses, particularmente Odin. Representa a comunicação divina, a inspiração poética, a sabedoria ancestral e o poder da palavra. É a runa dos líderes e conselheiros.",
        usoMagico: "Sabedoria, comunicação, inspiração, receber mensagens divinas",
        elemento: "Ar", cor: "#87CEEB", posicao: 4 },
      { simbolo: "ᚱ", nome: "Raidho", translit: "r", significado: "Jornada, carruagem, movimento cósmico",
        descricao: "Simboliza a jornada física e espiritual, o movimento ordenado do cosmos. Representa viagens, mudanças planejadas, o ciclo da vida e a busca pelo propósito.",
        usoMagico: "Proteção em viagens, direcionamento correto, evolução espiritual",
        elemento: "Ar", cor: "#4682b4", posicao: 5 },
      { simbolo: "ᚲ", nome: "Kenaz", translit: "k", significado: "Tocha, fogo interior, iluminação",
        descricao: "O fogo controlado que ilumina e aquece, mas também pode queimar. Simboliza a criatividade, a paixão, o conhecimento que ilumina as trevas da ignorância e o poder transformador.",
        usoMagico: "Criatividade, paixão, iluminação espiritual, poder transformador",
        elemento: "Fogo", cor: "#ff4500", posicao: 6 },
      { simbolo: "ᚷ", nome: "Gebo", translit: "g", significado: "Presente, troca, parceria",
        descricao: "Representa a troca sagrada, o dar e receber em equilíbrio. Simboliza presentes divinos, parcerias, hospitalidade e o sacrifício que gera união. É a runa do equilíbrio cósmico.",
        usoMagico: "Atrair presentes, fortalecer uniões, equilibrar energias",
        elemento: "Ar", cor: "#c0c0c0", posicao: 7 },
      { simbolo: "ᚹ", nome: "Wunjo", translit: "w", significado: "Alegria, harmonia, bem-aventurança",
        descricao: "A runa da felicidade plena e da harmonia. Representa a alegria que vem da superação de desafios, a união com os afetos e a satisfação espiritual.",
        usoMagico: "Atrair alegria, harmonizar relacionamentos, celebrar conquistas",
        elemento: "Terra", cor: "#ff69b4", posicao: 8 }
    ]
  },
  hagal: {
    nome: "Hagal's Ætt",
    deus: "Hagal - Forças da Natureza",
    cor: "#4682b4",
    descricao: "A segunda família governa as forças naturais, os desafios e a transformação",
    runas: [
      { simbolo: "ᚺ", nome: "Hagalaz", translit: "h", significado: "Granizo, destruição criativa",
        descricao: "Representa a força incontrolável da natureza, como uma tempestade de granizo. Simboliza crises que destroem o velho para dar espaço ao novo, eventos fora do nosso controle que nos transformam.",
        usoMagico: "Quebrar padrões negativos, purificação, transformação radical",
        elemento: "Água", cor: "#1e90ff", posicao: 9 },
      { simbolo: "ᚾ", nome: "Nauthiz", translit: "n", significado: "Necessidade, resistência, resiliência",
        descricao: "A runa da necessidade e da adversidade. Representa momentos de escassez que nos ensinam paciência e perseverança. É o fogo que forja o aço, a necessidade que gera invenção.",
        usoMagico: "Superar dificuldades, desenvolver paciência, autossuficiência",
        elemento: "Fogo", cor: "#708090", posicao: 10 },
      { simbolo: "ᛁ", nome: "Isa", translit: "i", significado: "Gelo, paralisação, introspecção",
        descricao: "O gelo que congela e preserva. Simboliza momentos de pausa necessária, introspecção profunda, a necessidade de esperar o momento certo. É a runa da clareza que vem da quietude.",
        usoMagico: "Congelar situações, pausa estratégica, meditação profunda",
        elemento: "Água", cor: "#b0e0e6", posicao: 11 },
      { simbolo: "ᛃ", nome: "Jera", translit: "j", significado: "Ano, colheita, ciclo completo",
        descricao: "Representa o ciclo anual, a colheita que vem após o trabalho paciente. Simboliza causa e efeito, a recompensa justa por esforços passados, a lei natural do retorno.",
        usoMagico: "Atrair colheita abundante, concluir ciclos, paciência recompensada",
        elemento: "Terra", cor: "#daa520", posicao: 12 },
      { simbolo: "ᛇ", nome: "Eihwaz", translit: "ï", significado: "Teixo, resistência, transcendência",
        descricao: "O teixo é uma árvore de vida longa que simboliza a morte e o renascimento. Representa a conexão entre os mundos, a resistência diante da adversidade e a capacidade de transcender.",
        usoMagico: "Proteção espiritual, conexão com ancestrais, transcendência",
        elemento: "Terra", cor: "#2f4f4f", posicao: 13 },
      { simbolo: "ᛈ", nome: "Perthro", translit: "p", significado: "Cálice do destino, mistério, sorte",
        descricao: "O cálice onde se lançam as sortes, representando o mistério do destino. Simboliza o desconhecido, a sorte, os segredos que serão revelados e o poder do acaso.",
        usoMagico: "Adivinhação, revelar segredos, atrair boa sorte",
        elemento: "Água", cor: "#9370db", posicao: 14 },
      { simbolo: "ᛉ", nome: "Algiz", translit: "z", significado: "Alce, proteção, conexão divina",
        descricao: "Representa o alce com seus chifres apontando para o céu, simbolizando proteção e conexão com o divino. É a runa da defesa espiritual e da orientação superior.",
        usoMagico: "Proteção espiritual, conexão com guias, defesa contra energias negativas",
        elemento: "Ar", cor: "#9acd32", posicao: 15 },
      { simbolo: "ᛊ", nome: "Sowilo", translit: "s", significado: "Sol, sucesso, totalidade",
        descricao: "O sol que ilumina e dá vida. Representa o sucesso, a energia vital, a força que guia através da escuridão. É a runa da vitória e da realização plena.",
        usoMagico: "Atrair sucesso, aumentar energia vital, iluminar caminhos",
        elemento: "Fogo", cor: "#ffd700", posicao: 16 }
    ]
  },
  tyr: {
    nome: "Tyr's Ætt",
    deus: "Tyr - Deus da Justiça e Guerra",
    cor: "#8b0000",
    descricao: "A terceira família trata da ordem social, da justiça e do legado ancestral",
    runas: [
      { simbolo: "ᛏ", nome: "Tiwaz", translit: "t", significado: "Deus Tyr, justiça, honra",
        descricao: "Representa o deus Tyr, que sacrificou a mão para aprisionar o lobo Fenrir. Simboliza a justiça, o sacrifício pelo bem maior, a honra inabalável e a liderança ética.",
        usoMagico: "Vitória em disputas justas, liderança, honra, sacrifício necessário",
        elemento: "Ar", cor: "#c0c0c0", posicao: 17 },
      { simbolo: "ᛒ", nome: "Berkana", translit: "b", significado: "Bétula, crescimento, renovação",
        descricao: "A bétula é a primeira árvore a brotar após o inverno, simbolizando renovação e novos começos. Representa o crescimento orgânico, a fertilidade, o cuidado maternal.",
        usoMagico: "Fertilidade, novos começos, crescimento espiritual, cura",
        elemento: "Terra", cor: "#90ee90", posicao: 18 },
      { simbolo: "ᛖ", nome: "Ehwaz", translit: "e", significado: "Cavalo, parceria, confiança",
        descricao: "O cavalo era o parceiro de confiança dos vikings em suas jornadas. Simboliza parcerias harmoniosas, confiança mútua, progresso conjunto e a comunicação entre mundos.",
        usoMagico: "Fortalece parcerias, viagens seguras, harmonia em relacionamentos",
        elemento: "Terra", cor: "#8b4513", posicao: 19 },
      { simbolo: "ᛗ", nome: "Mannaz", translit: "m", significado: "Humanidade, comunidade, cooperação",
        descricao: "Representa a humanidade em sua totalidade, a consciência coletiva. Simboliza a cooperação entre as pessoas, a herança cultural comum e o potencial humano.",
        usoMagico: "Trabalho em grupo, conexão com comunidade, desenvolvimento humano",
        elemento: "Ar", cor: "#696969", posicao: 20 },
      { simbolo: "ᛚ", nome: "Laguz", translit: "l", significado: "Água, fluxo, intuição",
        descricao: "A água que flui, se adapta e purifica. Representa o fluxo da vida, a intuição profunda, os sonhos e o inconsciente. É a runa da adaptabilidade e da sabedoria interior.",
        usoMagico: "Desenvolver intuição, fluir com a vida, purificação emocional",
        elemento: "Água", cor: "#1e90ff", posicao: 21 },
      { simbolo: "ᛜ", nome: "Inguz", translit: "ŋ", significado: "Deus Ing, fertilidade, potencial",
        descricao: "Representa o deus Ing (Freyr), símbolo da fertilidade masculina e da abundância. É a runa do potencial latente, da energia que aguarda para se manifestar.",
        usoMagico: "Fertilidade, manifestação de desejos, potencial criativo",
        elemento: "Terra", cor: "#32cd32", posicao: 22 },
      { simbolo: "ᛞ", nome: "Dagaz", translit: "d", significado: "Dia, despertar, transformação",
        descricao: "Representa o amanhecer, a luz que rompe as trevas. Simboliza transformações positivas, novos começos radiantes, o ponto de virada após um período difícil.",
        usoMagico: "Transformação positiva, novos começos, clareza mental",
        elemento: "Fogo", cor: "#ffa500", posicao: 23 },
      { simbolo: "ᛟ", nome: "Othala", translit: "o", significado: "Herança, lar, ancestralidade",
        descricao: "Representa a propriedade ancestral, o lar, a herança familiar. Simboliza o legado dos antepassados, as tradições que carregamos e o senso de pertencimento.",
        usoMagico: "Conexão com ancestrais, proteção do lar, valorizar herança",
        elemento: "Terra", cor: "#b8860b", posicao: 24 }
    ]
  }
};

const Runas = () => {
  const [runaSelecionada, setRunaSelecionada] = useState(null);
  const [familiaSelecionada, setFamiliaSelecionada] = useState('freyr');
  const [cartaDoDia, setCartaDoDia] = useState(null);
  const [tiragemAberta, setTiragemAberta] = useState(false);

  const tirarRunaDoDia = () => {
    const todasRunas = [
      ...runasData.freyr.runas,
      ...runasData.hagal.runas,
      ...runasData.tyr.runas
    ];
    const randomIndex = Math.floor(Math.random() * todasRunas.length);
    setCartaDoDia(todasRunas[randomIndex]);
    setTiragemAberta(true);
  };

  return (
    <div className="runas-page">
      {/* Hero Section com temática nórdica */}
      <section className="runas-hero">
        <div className="runas-hero-overlay"></div>
        <div className="runas-hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <GiRuneStone className="hero-icon" /> Runas
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            O alfabeto sagrado dos povos nórdicos, presente de Odin à humanidade
          </motion.p>
        </div>
      </section>

      {/* História e Origem */}
      <section className="runas-historia">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <FaHistory /> A História das Runas
          </motion.h2>

          <div className="historia-grid">
            <motion.div
              className="historia-card glass-effect"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3>Origens Antigas</h3>
              <p>As runas são letras de alfabetos usados pelos povos germânicos da Europa do Norte desde o <strong>século II d.C.</strong> até o século XI. As inscrições mais antigas datam de cerca de 150 d.C., encontradas em pedras, ossos e metais. [citation:1]</p>
              <p>A palavra "runa" vem do Proto-Germânico <strong>*rūnō</strong>, que significa 'segredo, mistério, conversa secreta'. [citation:2]</p>
            </motion.div>

            <motion.div
              className="historia-card glass-effect"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3>O Sacrifício de Odin</h3>
              <p>Segundo a <em>Edda Poética</em>, o deus Odin obteve o conhecimento das runas através de um auto-sacrifício: pendurou-se na árvore Yggdrasil por nove noites, ferido por sua própria lança, até que as runas se revelaram a ele. [citation:1]</p>
              <div className="poema">
                <p>"Sei que fiquei pendurado naquela árvore fustigada pelo vento,<br />
                Lá balancei por nove longas noites...<br />
                ...Meus olhos se voltaram para as mais entranháveis profundezas,<br />
                Até que vi as Runas."</p>
              </div>
            </motion.div>

            <motion.div
              className="historia-card glass-effect"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3>Os Três Alfabetos</h3>
              <ul>
                <li><strong>Elder Futhark (150–800 d.C.):</strong> 24 runas, o mais antigo [citation:3]</li>
                <li><strong>Anglo-Saxon Futhorc (400–1100):</strong> 28-33 runas</li>
                <li><strong>Younger Futhark (800–1100):</strong> 16 runas (versão viking)</li>
              </ul>
              <p>O nome "Futhark" vem das primeiras seis letras: Fehu, Uruz, Thurisaz, Ansuz, Raidho, Kenaz. [citation:3]</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mini Tiragem do Dia */}
      <section className="runas-tiragem-dia">
        <div className="container">
          <motion.div
            className="tiragem-card glass-effect"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2><GiCrystalBall /> Runa do Dia</h2>
            <p>Receba a orientação das runas para o seu dia</p>

            <motion.button
              className="tirar-runa-btn"
              onClick={tirarRunaDoDia}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <GiStonePile /> Tirar Minha Runa
            </motion.button>

            <AnimatePresence>
              {cartaDoDia && tiragemAberta && (
                <motion.div
                  className="runa-do-dia-resultado"
                  initial={{ opacity: 0, y: 20, rotateX: -90 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  exit={{ opacity: 0, y: -20, rotateX: 90 }}
                  transition={{ type: "spring", damping: 15 }}
                >
                  <div className="runa-simbolo-grande">{cartaDoDia.simbolo}</div>
                  <h3>{cartaDoDia.nome} ({cartaDoDia.translit})</h3>
                  <p className="runa-significado"><strong>Significado:</strong> {cartaDoDia.significado}</p>
                  <p className="runa-descricao">{cartaDoDia.descricao}</p>
                  <div className="runa-elemento" style={{ background: cartaDoDia.elemento === 'Fogo' ? '#ff4500' : cartaDoDia.elemento === 'Água' ? '#1e90ff' : cartaDoDia.elemento === 'Ar' ? '#87CEEB' : '#2e8b57' }}>
                    {cartaDoDia.elemento}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* As Três Famílias (Ættir) */}
      <section className="runas-familias">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GiThorHammer /> As Três Ættir (Famílias)
          </motion.h2>
          <p className="subtitulo">As 24 runas do Elder Futhark são divididas em três grupos de oito, cada um associado a um deus [citation:3]</p>

          <div className="familias-tabs">
            {Object.entries(runasData).map(([key, familia]) => (
              <motion.button
                key={key}
                className={`familia-tab ${familiaSelecionada === key ? 'ativo' : ''}`}
                onClick={() => setFamiliaSelecionada(key)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{ borderColor: familia.cor }}
              >
                <span>{familia.nome}</span>
                <small>{familia.deus}</small>
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={familiaSelecionada}
              className="familia-content"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="familia-header" style={{ borderColor: runasData[familiaSelecionada].cor }}>
                <h3>{runasData[familiaSelecionada].nome}</h3>
                <p><strong>Deus regente:</strong> {runasData[familiaSelecionada].deus}</p>
                <p>{runasData[familiaSelecionada].descricao}</p>
              </div>

              <div className="runas-grid">
                {runasData[familiaSelecionada].runas.map((runa, index) => (
                  <motion.div
                    key={runa.nome}
                    className={`runa-card glass-effect ${runaSelecionada?.nome === runa.nome ? 'selecionado' : ''}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => setRunaSelecionada(runaSelecionada?.nome === runa.nome ? null : runa)}
                    whileHover={{ y: -5 }}
                  >
                    <div className="runa-simbolo">{runa.simbolo}</div>
                    <div className="runa-info">
                      <h4>{runa.nome} <span className="runa-translit">({runa.translit})</span></h4>
                      <p className="runa-significado-curto">{runa.significado}</p>
                    </div>

                    <AnimatePresence>
                      {runaSelecionada?.nome === runa.nome && (
                        <motion.div
                          className="runa-detalhes"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                        >
                          <p><strong>Descrição:</strong> {runa.descricao}</p>
                          <p><strong>Uso mágico:</strong> {runa.usoMagico}</p>
                          <p><strong>Elemento:</strong> {runa.elemento}</p>
                          <p><strong>Posição:</strong> {runa.posicao}ª runa</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Métodos de Tiragem */}
      <section className="runas-tiragens">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GiCrystalBall /> Métodos de Tiragem
          </motion.h2>

          <div className="tiragens-grid">
            <motion.div
              className="tiragem-card glass-effect"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <h3>Tiragem de 1 Runa</h3>
              <p>Ideal para orientação diária ou respostas diretas. Basta concentrar-se na pergunta e retirar uma runa do saco. [citation:4]</p>
              <div className="tiragem-exemplo">
                <strong>Exemplo:</strong> "O que preciso saber hoje?"
              </div>
            </motion.div>

            <motion.div
              className="tiragem-card glass-effect"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ y: -5 }}
            >
              <h3>Tiragem das 3 Nornas</h3>
              <p>As Nornas são as três deusas do destino na mitologia nórdica. Esta tiragem revela: [citation:9]</p>
              <ul>
                <li><strong>ᚠ Passado:</strong> Urd (o que foi)</li>
                <li><strong>ᚢ Presente:</strong> Verdandi (o que está sendo)</li>
                <li><strong>ᚦ Futuro:</strong> Skuld (o que será)</li>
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
              <h3>Cruz de Thor</h3>
              <p>Tiragem em cruz para questões complexas: [citation:9]</p>
              <ul>
                <li><strong>Centro:</strong> A situação atual</li>
                <li><strong>Acima:</strong> O futuro próximo</li>
                <li><strong>Abaixo:</strong> Raízes do problema</li>
                <li><strong>Esquerda:</strong> Influências passadas</li>
                <li><strong>Direita:</strong> Ajuda externa</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Como Fazer uma Leitura */}
      <section className="runas-como-usar">
        <div className="container">
          <motion.div
            className="como-usar-card glass-effect"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2><GiWisdom /> Como Fazer uma Leitura de Runas</h2>

            <div className="como-usar-grid">
              <div className="passo">
                <span className="passo-numero">1</span>
                <h3>Crie um Espaço Sagrado</h3>
                <p>Encontre um local tranquilo, acenda uma vela ou incenso se desejar. Respire profundamente e centre-se. [citation:4]</p>
              </div>

              <div className="passo">
                <span className="passo-numero">2</span>
                <h3>Formule sua Pergunta</h3>
                <p>Seja claro e específico. Perguntas abertas funcionam melhor do que perguntas de sim/não. [citation:4]</p>
              </div>

              <div className="passo">
                <span className="passo-numero">3</span>
                <h3>Escolha o Método</h3>
                <p>Selecione uma das tiragens acima. Para iniciantes, a tiragem de 3 runas é mais recomendada. [citation:9]</p>
              </div>

              <div className="passo">
                <span className="passo-numero">4</span>
                <h3>Interprete</h3>
                <p>Observe os símbolos, suas posições e como se relacionam. Confie na sua intuição além dos significados tradicionais. [citation:4]</p>
              </div>
            </div>

            <p className="dica-importante">
              <strong>Dica:</strong> Mantenha um diário de runas para registrar suas leituras e acompanhar padrões ao longo do tempo. [citation:4]
            </p>
          </motion.div>
        </div>
      </section>

      {/* Curiosidades e Simbolismo */}
      <section className="runas-curiosidades">
        <div className="container">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <GiSpellBook /> Curiosidades e Simbolismo
          </motion.h2>

          <div className="curiosidades-grid">
            <div className="curiosidade-item glass-effect">
              <FaMoon className="curiosidade-icon" />
              <h3>Galdr - O Canto Mágico</h3>
              <p>Além de gravadas, as runas podiam ser cantadas em rituais chamados Galdr. Cada runa tem um som específico que vibra com sua energia. [citation:9]</p>
            </div>

            <div className="curiosidade-item glass-effect">
              <FaSun className="curiosidade-icon" />
              <h3>Blot - Sacrifício Ritualístico</h3>
              <p>As runas eram frequentemente tingidas com sangue (do próprio usuário ou de animais sacrificados) durante rituais para ativar seu poder mágico.</p>
            </div>

            <div className="curiosidade-item glass-effect">
              <FaLeaf className="curiosidade-icon" />
              <h3>Bindrunes - Runas Combinadas</h3>
              <p>Duas ou mais runas podem ser sobrepostas para criar um símbolo com poder combinado, chamado de bindrune. [citation:9]</p>
            </div>

            <div className="curiosidade-item glass-effect">
              <FaMountain className="curiosidade-icon" />
              <h3>Pedras de Röck</h3>
              <p>A Pedra de Rök (Suécia) tem a mais longa inscrição rúnica conhecida, com mais de 700 runas, datada do século IX. [citation:6]</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA para produtos */}
      <section className="runas-cta">
        <div className="container">
          <motion.div
            className="cta-content glass-effect"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2>Comece sua jornada com as Runas</h2>
            <p>Conjuntos completos de runas em madeira, cristal ou pedra para sua prática divinatória</p>
            <motion.button
              className="cta-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.location.href = '/loja?categoria=runas'}
            >
              <GiStonePile /> Ver Conjuntos de Runas
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Runas;
