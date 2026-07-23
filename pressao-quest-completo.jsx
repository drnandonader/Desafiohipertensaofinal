import { useState, useEffect, useRef, useCallback } from "react";
import * as THREE from 'three';

// ═══════════════════════════════════════════════════════════════════════════════
// DESIGN SYSTEM
// ═══════════════════════════════════════════════════════════════════════════════
const C = {
  bg:"#07090f",surface:"#0d1320",card:"#111827",border:"#1a2540",borderHi:"#2a3a5a",
  red:"#e51b3f",redL:"#ff4d6d",orange:"#ff8c42",yellow:"#ffd166",
  green:"#00f5a0",teal:"#00c9ff",purple:"#a855f7",amber:"#f59e0b",
  navy:"#3b82f6",white:"#f0f4ff",gray:"#64748b",grayDk:"#334155",grayLt:"#94a3b8",
};

const MODULE_ART = {
  1: "/modules/m1-quiz-risco.png",
  2: "/modules/m2-familia.png",
  3: "/modules/m3-prevencao.png",
  4: "/modules/m4-sintomas.png",
  5: "/modules/m5-consequencias.png",
  6: "/modules/m6-como-ajudar.png",
};

const MEDIA = {
  cover: "/media/capa-desafio-hipertensao.png",
  trophyStill: "/media/trophy-still.png",
  trophyVideo: "/media/trophy-victory.mp4",
};

function ModuleArt({ mod, size = 120, color, style }) {
  const src = MODULE_ART[mod];
  if (!src) return null;
  return (
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      draggable={false}
      style={{
        width: size,
        height: size,
        objectFit: "cover",
        borderRadius: Math.max(10, size * 0.12),
        display: "block",
        boxShadow: color ? `0 0 28px ${color}44` : "none",
        ...style,
      }}
    />
  );
}

const GLOBAL_CSS = `
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{background:#07090f}
  @keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
  @keyframes popIn{from{opacity:0;transform:scale(.86)}to{opacity:1;transform:scale(1)}}
  @keyframes hb{0%,100%{transform:scale(1)}14%{transform:scale(1.12)}28%{transform:scale(1)}42%{transform:scale(1.07)}56%{transform:scale(1)}}
  @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
  @keyframes ping{0%{transform:scale(1);opacity:1}75%,100%{transform:scale(2);opacity:0}}
  @keyframes spin{to{transform:rotate(360deg)}}
  @keyframes slideIn{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}}
  @keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-6px)}80%{transform:translateX(6px)}}
  @keyframes burst{0%{transform:scale(0);opacity:1}100%{transform:scale(3);opacity:0}}
  @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
  @keyframes ripple{from{transform:scale(0);opacity:1}to{transform:scale(1);opacity:0}}
  @keyframes screenEnter{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
  @keyframes neonSweep{0%{transform:translateX(-120%) skewX(-18deg)}100%{transform:translateX(220%) skewX(-18deg)}}
  @keyframes auraPulse{0%,100%{opacity:.38;transform:scale(.96)}50%{opacity:.8;transform:scale(1.04)}}
  @keyframes correctPop{0%{transform:scale(.98)}45%{transform:scale(1.035)}100%{transform:scale(1)}}
  @keyframes wrongBuzz{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px)}40%{transform:translateX(7px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}
  @keyframes unlockGlow{0%{opacity:0;transform:scale(.9) rotate(-2deg)}55%{opacity:1;transform:scale(1.04) rotate(1deg)}100%{opacity:1;transform:scale(1) rotate(0)}}
  @keyframes badgeFlip{0%{opacity:0;transform:rotateY(80deg) scale(.8)}100%{opacity:1;transform:rotateY(0) scale(1)}}
  @keyframes beatLine{0%{transform:translateX(-10%)}100%{transform:translateX(110%)}}
  @keyframes trophyIn{0%{transform:scale(0) rotate(-15deg);opacity:0}55%{transform:scale(1.25) rotate(6deg);opacity:1}75%{transform:scale(0.93) rotate(-3deg)}100%{transform:scale(1) rotate(0)}}
  @keyframes trophyGlow{0%,100%{filter:drop-shadow(0 0 12px #ffd166) drop-shadow(0 0 30px #ffd16660)}50%{filter:drop-shadow(0 0 24px #ffd166) drop-shadow(0 0 60px #ffd16699)}}
  @keyframes confettiFall{0%{transform:translateY(-30px) rotate(0deg) scale(1);opacity:1}85%{opacity:.8}100%{transform:translateY(110vh) rotate(800deg) scale(.5);opacity:0}}
  @keyframes starPop{0%{transform:scale(0) rotate(0deg);opacity:0}60%{transform:scale(1.3) rotate(180deg);opacity:1}100%{transform:scale(1) rotate(360deg);opacity:1}}
  @keyframes celebPulse{0%,100%{opacity:.6;transform:scale(1)}50%{opacity:1;transform:scale(1.04)}}
  @keyframes textReveal{from{opacity:0;transform:translateY(20px) scale(.9)}to{opacity:1;transform:translateY(0) scale(1)}}
  button{transition:all .18s cubic-bezier(.4,0,.2,1);cursor:pointer}
  button:active{transform:scale(.97)!important}
  input,textarea{transition:border-color .2s}
  ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-track{background:transparent}
  ::-webkit-scrollbar-thumb{background:${C.borderHi};border-radius:99px}
  @media print{
    .no-print{display:none!important}
    canvas{display:none!important}
    body *{visibility:hidden}
    [data-report],[data-report] *{visibility:visible}
    [data-report]{position:absolute;top:0;left:0;width:100%;background:#07090f!important;-webkit-print-color-adjust:exact;color-adjust:exact}
  }
`;

// ═══════════════════════════════════════════════════════════════════════════════
// MÓDULO 1 — QUIZ DE RISCO PESSOAL
// ═══════════════════════════════════════════════════════════════════════════════
// Banco completo — 45 perguntas. A cada jogo, 10 são sorteadas.
const QUIZ_QUESTIONS_BANK = [
  // ── Alimentação ──────────────────────────────────────────────────────────
  {id:1,cat:"🍔 Alimentação",q:"Com que frequência você come ultraprocessados?",sub:"(salgadinhos, fast food, macarrão instantâneo)",
   opts:[{t:"Raramente ou nunca",pts:0,risk:0},{t:"1–2x por semana",pts:10,risk:5},{t:"Quase todo dia",pts:20,risk:15},{t:"Todo dia, várias vezes",pts:30,risk:25}]},
  {id:11,cat:"🍔 Alimentação",q:"Você costuma pular o café da manhã antes da escola?",sub:"Pular refeições leva a escolhas piores depois",
   opts:[{t:"Nunca, como todo dia",pts:0,risk:0},{t:"Às vezes pulo",pts:8,risk:4},{t:"Frequentemente pulo",pts:16,risk:10},{t:"Quase nunca como de manhã",pts:24,risk:16}]},
  {id:12,cat:"🍔 Alimentação",q:"Na cantina da escola, o que você costuma pedir?",sub:"Escolhas no intervalo impactam sua saúde",
   opts:[{t:"Frutas ou sanduíche natural",pts:0,risk:0},{t:"Misto quente ou lanche simples",pts:8,risk:4},{t:"Salgado frito ou coxinha",pts:18,risk:12},{t:"Chips, chocolate ou biscoito recheado",pts:26,risk:18}]},
  // ── Sal ──────────────────────────────────────────────────────────────────
  {id:2,cat:"🧂 Sal",q:"Como você usa o sal nas refeições?",sub:"Incluindo sal de mesa e temperos prontos",
   opts:[{t:"Nunca adiciono sal extra",pts:0,risk:0},{t:"Às vezes coloco um pouco",pts:8,risk:5},{t:"Sempre coloco antes de provar",pts:20,risk:12},{t:"Adoro comida bem salgada",pts:30,risk:20}]},
  {id:13,cat:"🧂 Sal",q:"Com que frequência você come Miojo ou macarrão instantâneo?",sub:"1 pacote tem 75% do sal diário recomendado",
   opts:[{t:"Raramente ou nunca",pts:0,risk:0},{t:"1–2x por mês",pts:8,risk:5},{t:"1–2x por semana",pts:20,risk:14},{t:"Vários dias da semana",pts:30,risk:22}]},
  {id:14,cat:"🧂 Sal",q:"Você come salgadinhos de pacote com frequência?",sub:"Chips, Doritos e similares têm sódio oculto",
   opts:[{t:"Quase nunca",pts:0,risk:0},{t:"Só no final de semana",pts:8,risk:5},{t:"Várias vezes por semana",pts:18,risk:13},{t:"Todo dia",pts:28,risk:20}]},
  // ── Exercício ─────────────────────────────────────────────────────────────
  {id:3,cat:"🏃 Exercício",q:"Quantos dias por semana você faz atividade física?",sub:"(caminhada rápida, esporte, academia, dança...)",
   opts:[{t:"5 dias ou mais",pts:0,risk:0},{t:"3–4 dias",pts:5,risk:3},{t:"1–2 dias",pts:15,risk:10},{t:"Não faço atividade física",pts:25,risk:20}]},
  {id:15,cat:"🏃 Exercício",q:"Você participa ativamente das aulas de Educação Física?",sub:"EF na escola conta como atividade física!",
   opts:[{t:"Sim, jogo e me esforço sempre",pts:0,risk:0},{t:"Às vezes participo",pts:8,risk:5},{t:"Fico parado na maioria das aulas",pts:18,risk:12},{t:"Sempre fico de fora ou no celular",pts:26,risk:18}]},
  // ── Sono ──────────────────────────────────────────────────────────────────
  {id:4,cat:"😴 Sono",q:"Quantas horas você dorme por noite?",sub:"Adolescentes precisam de 8–10h",
   opts:[{t:"8–10 horas",pts:0,risk:0},{t:"7–8 horas",pts:5,risk:3},{t:"5–7 horas",pts:15,risk:12},{t:"Menos de 5 horas",pts:25,risk:20}]},
  {id:16,cat:"😴 Sono",q:"Você fica no celular depois de deitar para dormir?",sub:"A luz azul atrasa a produção de melatonina",
   opts:[{t:"Não, apago o celular antes de deitar",pts:0,risk:0},{t:"Fico uns 15 min só",pts:8,risk:5},{t:"Fico 1–2 horas deitado no celular",pts:18,risk:14},{t:"Fico até dormir, sem horário",pts:28,risk:22}]},
  {id:17,cat:"😴 Sono",q:"Como você se sente ao acordar para a escola?",sub:"Sono de qualidade = pressão arterial controlada",
   opts:[{t:"Descansado e pronto",pts:0,risk:0},{t:"Cansado, mas acordo bem",pts:6,risk:3},{t:"Precisando de muito mais sono",pts:16,risk:10},{t:"Exausto — durmo na aula às vezes",pts:26,risk:18}]},
  // ── Tela ──────────────────────────────────────────────────────────────────
  {id:5,cat:"📱 Tela",q:"Quantas horas parado usando telas por dia?",sub:"(celular, computador, TV — somando tudo)",
   opts:[{t:"Menos de 2 horas",pts:0,risk:0},{t:"2–4 horas",pts:8,risk:5},{t:"4–8 horas",pts:18,risk:12},{t:"Mais de 8 horas",pts:28,risk:18}]},
  {id:18,cat:"📱 Tela",q:"Quanto tempo você passa no TikTok, Instagram ou YouTube por dia?",sub:"Tempo de tela sedentário acumula risco",
   opts:[{t:"Menos de 1 hora",pts:0,risk:0},{t:"1–3 horas",pts:10,risk:6},{t:"3–5 horas",pts:20,risk:14},{t:"Mais de 5 horas",pts:30,risk:20}]},
  // ── Estresse ──────────────────────────────────────────────────────────────
  {id:6,cat:"😤 Estresse",q:"Seu nível de estresse e ansiedade:",sub:"Cortisol elevado = vasoconstrição = pressão alta",
   opts:[{t:"Tranquilo, raramente estresso",pts:0,risk:0},{t:"Estresso às vezes, passa logo",pts:8,risk:5},{t:"Estressado frequentemente",pts:20,risk:15},{t:"Ansiedade constante",pts:30,risk:22}]},
  {id:19,cat:"😤 Estresse",q:"Como provas, ENEM e trabalhos te afetam?",sub:"Estresse crônico por cobranças escolares eleva a PA",
   opts:[{t:"Fico nervoso mas passa logo",pts:0,risk:0},{t:"Tenho insônia perto das provas",pts:10,risk:7},{t:"Fico ansioso por semanas",pts:20,risk:15},{t:"Ansiedade constante ao longo do ano",pts:30,risk:22}]},
  {id:20,cat:"😤 Estresse",q:"Você tem conflitos frequentes com amigos, família ou no relacionamento?",sub:"Conflitos relacionais são fonte de estresse crônico",
   opts:[{t:"Relacionamentos tranquilos em geral",pts:0,risk:0},{t:"Alguns conflitos, mas resolvo",pts:8,risk:5},{t:"Conflitos frequentes me afetam bastante",pts:20,risk:13},{t:"Ambiente muito difícil no dia a dia",pts:30,risk:22}]},
  // ── Peso ──────────────────────────────────────────────────────────────────
  {id:7,cat:"⚖️ Peso",q:"Como está seu peso corporal?",sub:"Obesidade é o principal fator de HAS em adolescentes",
   opts:[{t:"Peso adequado",pts:0,risk:0},{t:"Levemente acima do ideal",pts:10,risk:8},{t:"Sobrepeso (médico comentou)",pts:22,risk:18},{t:"Obesidade diagnosticada",pts:35,risk:30}]},
  {id:21,cat:"⚖️ Peso",q:"Você já deixou de participar de atividades físicas por causa do seu peso?",sub:"Evitar movimento por autoestima cria ciclo negativo",
   opts:[{t:"Não, participo normalmente",pts:0,risk:0},{t:"Às vezes me sinto desconfortável mas vou",pts:8,risk:4},{t:"Frequentemente evito por causa disso",pts:20,risk:14},{t:"Sempre evito por causa do peso",pts:30,risk:22}]},
  // ── Família ───────────────────────────────────────────────────────────────
  {id:8,cat:"🧬 Família",q:"Alguém na sua família tem hipertensão?",sub:"Pai, mãe, avós, tios",
   opts:[{t:"Ninguém que eu saiba",pts:0,risk:0},{t:"Avós ou tios distantes",pts:10,risk:8},{t:"Pai ou mãe tem hipertensão",pts:20,risk:15},{t:"Pai E mãe têm hipertensão",pts:30,risk:25}]},
  {id:25,cat:"🧬 Família",q:"Você conhece o histórico de saúde dos seus avós?",sub:"Conhecer a história familiar é poder agir preventivamente",
   opts:[{t:"Sim, sei bem o histórico deles",pts:0,risk:0},{t:"Sei algumas coisas",pts:5,risk:3},{t:"Sei muito pouco",pts:12,risk:7},{t:"Não sei nada sobre isso",pts:18,risk:12}]},
  // ── Bebidas ───────────────────────────────────────────────────────────────
  {id:9,cat:"🥤 Bebidas",q:"Frequência de energéticos ou refrigerantes?",sub:"Cafeína e açúcar em excesso elevam a pressão",
   opts:[{t:"Nunca ou raramente",pts:0,risk:0},{t:"Finais de semana",pts:8,risk:5},{t:"Várias vezes por semana",pts:18,risk:12},{t:"Todo dia",pts:28,risk:18}]},
  {id:22,cat:"🥤 Bebidas",q:"Com que frequência você toma energéticos (Monster, Red Bull)?",sub:"Cafeína em excesso eleva PA e frequência cardíaca",
   opts:[{t:"Nunca tomei",pts:0,risk:0},{t:"Raramente, em ocasiões especiais",pts:6,risk:3},{t:"Às vezes — antes de provas ou jogos",pts:18,risk:12},{t:"Regularmente, várias vezes por semana",pts:30,risk:22}]},
  {id:23,cat:"🥤 Bebidas",q:"Quanto refrigerante você consome por semana?",sub:"Açúcar + sódio do refrigerante = risco duplo",
   opts:[{t:"Quase nunca bebo",pts:0,risk:0},{t:"Só no final de semana",pts:8,risk:4},{t:"A maioria dos dias",pts:18,risk:12},{t:"Todo dia, como bebida principal",pts:28,risk:20}]},
  // ── Saúde ─────────────────────────────────────────────────────────────────
  {id:10,cat:"🩺 Saúde",q:"Você já mediu sua pressão arterial?",sub:"75% dos adolescentes hipertensos não sabem",
   opts:[{t:"Sim, regularmente — normal",pts:0,risk:0},{t:"Medi uma vez, estava normal",pts:5,risk:3},{t:"Nunca medi na vida",pts:15,risk:10},{t:"Sim, e já tive valores altos",pts:35,risk:30}]},
  {id:24,cat:"🩺 Saúde",q:"Você faz acompanhamento médico pelo menos 1x por ano?",sub:"Check-up periódico detecta pressão alta silenciosa",
   opts:[{t:"Sim, vou ao médico todo ano",pts:0,risk:0},{t:"Só quando estou doente",pts:10,risk:6},{t:"Fui ao médico uma vez, faz tempo",pts:18,risk:12},{t:"Nunca fui com regularidade",pts:28,risk:20}]},
  {id:26,cat:"🍔 Alimentação",q:"Depois da escola, qual lanche aparece mais na sua rotina?",sub:"O lanche da tarde pode virar hábito de risco ou proteção",
   opts:[{t:"Fruta, iogurte ou comida de verdade",pts:0,risk:0},{t:"Pão ou lanche simples",pts:7,risk:4},{t:"Biscoito recheado ou salgadinho",pts:18,risk:12},{t:"Fast food ou fritura quase sempre",pts:28,risk:20}]},
  {id:27,cat:"🍔 Alimentação",q:"Quantas vezes por semana você come comida de fast food?",sub:"Hambúrguer, batata frita, pizza, nuggets e similares",
   opts:[{t:"Quase nunca",pts:0,risk:0},{t:"1 vez por semana",pts:8,risk:5},{t:"2–3 vezes por semana",pts:18,risk:13},{t:"4 vezes ou mais",pts:30,risk:22}]},
  {id:28,cat:"🧂 Sal",q:"Você costuma usar temperos prontos em casa?",sub:"Caldo em cubo, sachês e molhos prontos podem ter muito sódio",
   opts:[{t:"Quase nunca usamos",pts:0,risk:0},{t:"Às vezes",pts:8,risk:5},{t:"Na maioria das refeições",pts:18,risk:13},{t:"Sempre, em tudo",pts:28,risk:20}]},
  {id:29,cat:"🧂 Sal",q:"Você lê no rótulo se o alimento tem muito sódio?",sub:"Olhar o rótulo ajuda a escolher melhor",
   opts:[{t:"Sim, olho com frequência",pts:0,risk:0},{t:"Às vezes olho",pts:6,risk:3},{t:"Quase nunca olho",pts:14,risk:9},{t:"Nem sei onde ver isso",pts:22,risk:15}]},
  {id:30,cat:"🏃 Exercício",q:"No fim de semana, você costuma se movimentar?",sub:"Vale caminhada, dança, bike, futebol, vôlei ou qualquer esporte",
   opts:[{t:"Sim, quase sempre",pts:0,risk:0},{t:"Às vezes",pts:7,risk:4},{t:"Raramente",pts:16,risk:11},{t:"Fico parado quase o tempo todo",pts:25,risk:18}]},
  {id:31,cat:"🏃 Exercício",q:"Como você vai para a escola ou lugares próximos?",sub:"Pequenos deslocamentos também contam como movimento",
   opts:[{t:"Vou a pé ou de bicicleta quando dá",pts:0,risk:0},{t:"Misturo caminhada e transporte",pts:6,risk:3},{t:"Quase sempre vou sentado em transporte",pts:14,risk:9},{t:"Evito andar até distâncias curtas",pts:24,risk:17}]},
  {id:32,cat:"😴 Sono",q:"Seu horário de dormir muda muito entre semana e fim de semana?",sub:"Rotina irregular bagunça sono e estresse",
   opts:[{t:"Quase não muda",pts:0,risk:0},{t:"Muda 1–2 horas",pts:6,risk:4},{t:"Muda 3–4 horas",pts:16,risk:11},{t:"Viro a noite com frequência",pts:28,risk:21}]},
  {id:33,cat:"😴 Sono",q:"Você toma cafeína à noite?",sub:"Café, energético, refrigerante cola ou pré-treino",
   opts:[{t:"Não tomo à noite",pts:0,risk:0},{t:"Raramente",pts:6,risk:3},{t:"Algumas noites por semana",pts:16,risk:11},{t:"Quase toda noite",pts:26,risk:18}]},
  {id:34,cat:"📱 Tela",q:"Você faz pausas quando passa muito tempo sentado?",sub:"Levantar por poucos minutos já ajuda a quebrar o sedentarismo",
   opts:[{t:"Sim, levanto bastante",pts:0,risk:0},{t:"Às vezes lembro",pts:7,risk:4},{t:"Quase nunca lembro",pts:16,risk:11},{t:"Fico horas sem levantar",pts:26,risk:18}]},
  {id:35,cat:"📱 Tela",q:"Durante refeições, você costuma comer olhando tela?",sub:"Comer distraído pode aumentar quantidade e escolhas ruins",
   opts:[{t:"Quase nunca",pts:0,risk:0},{t:"Às vezes",pts:6,risk:3},{t:"Na maioria das refeições",pts:15,risk:10},{t:"Sempre como com tela",pts:24,risk:16}]},
  {id:36,cat:"😤 Estresse",q:"Quando você fica estressado, como costuma lidar?",sub:"Estratégias de alívio influenciam coração e pressão",
   opts:[{t:"Converso, respiro ou faço algo saudável",pts:0,risk:0},{t:"Ouço música ou tento descansar",pts:5,risk:3},{t:"Desconto em comida/tela",pts:16,risk:11},{t:"Guardo tudo e fico muito ansioso",pts:26,risk:19}]},
  {id:37,cat:"😤 Estresse",q:"Você sente pressão para dar conta de tudo?",sub:"Escola, futuro, família, aparência e redes sociais",
   opts:[{t:"Raramente",pts:0,risk:0},{t:"Às vezes",pts:7,risk:4},{t:"Frequentemente",pts:18,risk:13},{t:"Quase todos os dias",pts:28,risk:21}]},
  {id:38,cat:"⚖️ Peso",q:"Você percebe ganho de peso nos últimos meses?",sub:"Mudanças rápidas podem indicar rotina desregulada",
   opts:[{t:"Não, está estável",pts:0,risk:0},{t:"Pouco, sem grande mudança",pts:6,risk:4},{t:"Sim, ganhei um pouco",pts:16,risk:11},{t:"Ganhei bastante peso",pts:28,risk:20}]},
  {id:39,cat:"⚖️ Peso",q:"Como você se sente com fôlego em escadas ou jogos?",sub:"Fôlego baixo pode sinalizar sedentarismo e peso em excesso",
   opts:[{t:"Subo/jogo bem",pts:0,risk:0},{t:"Canso um pouco",pts:7,risk:4},{t:"Canso rápido",pts:17,risk:12},{t:"Evito porque fico sem ar",pts:28,risk:21}]},
  {id:40,cat:"🧬 Família",q:"Alguém da sua família teve AVC ou infarto cedo?",sub:"Homens antes de 55 anos ou mulheres antes de 65 anos",
   opts:[{t:"Não que eu saiba",pts:0,risk:0},{t:"Parente distante",pts:8,risk:5},{t:"Avô/avó ou tio/tia",pts:18,risk:13},{t:"Pai, mãe ou irmão/irmã",pts:30,risk:24}]},
  {id:41,cat:"🧬 Família",q:"Na sua casa, as pessoas falam sobre pressão alta e saúde?",sub:"Conversar ajuda a descobrir riscos escondidos",
   opts:[{t:"Sim, falamos e acompanhamos",pts:0,risk:0},{t:"Falamos às vezes",pts:5,risk:3},{t:"Quase nunca falamos",pts:12,risk:8},{t:"Ninguém sabe ou evita o assunto",pts:20,risk:14}]},
  {id:42,cat:"🥤 Bebidas",q:"O que você costuma beber nas refeições?",sub:"Trocar bebida açucarada por água faz diferença",
   opts:[{t:"Água na maioria das vezes",pts:0,risk:0},{t:"Suco natural às vezes",pts:6,risk:3},{t:"Refrigerante ou suco de caixinha",pts:18,risk:12},{t:"Bebida doce quase sempre",pts:28,risk:20}]},
  {id:43,cat:"🥤 Bebidas",q:"Você usa pré-treino ou estimulante para estudar/treinar?",sub:"Estimulantes podem subir pressão e batimentos",
   opts:[{t:"Nunca uso",pts:0,risk:0},{t:"Usei uma ou duas vezes",pts:8,risk:5},{t:"Uso em semanas puxadas",pts:20,risk:14},{t:"Uso com frequência",pts:32,risk:24}]},
  {id:44,cat:"🩺 Saúde",q:"Se você medisse pressão alta uma vez, o que faria?",sub:"A atitude certa evita susto e atraso",
   opts:[{t:"Repetiria e procuraria orientação",pts:0,risk:0},{t:"Avisaria alguém, mas sem pressa",pts:6,risk:4},{t:"Ignoraria se eu estivesse bem",pts:18,risk:13},{t:"Tomaria remédio de outra pessoa",pts:32,risk:24}]},
  {id:45,cat:"🩺 Saúde",q:"Você sabe onde medir pressão perto de casa?",sub:"UBS, farmácia e ações de saúde podem ajudar",
   opts:[{t:"Sim, sei exatamente onde",pts:0,risk:0},{t:"Tenho uma ideia",pts:5,risk:3},{t:"Não sei direito",pts:14,risk:9},{t:"Nunca pensei nisso",pts:22,risk:15}]},

  // ── Anabolizantes / estimulantes ─────────────────────────────────────────
  {id:46,cat:"💉 Anabolizantes",q:"Você já usou ou pensou em usar anabolizante para 'secar' ou ganhar músculo?",sub:"Anabolizantes podem elevar pressão e prejudicar coração/fígado",
   opts:[{t:"Nunca usei e não penso nisso",pts:0,risk:0},{t:"Já pensei, mas não usei",pts:8,risk:5},{t:"Usei poucas vezes",pts:24,risk:18},{t:"Uso ou usaria com frequência",pts:36,risk:30}]},
  {id:47,cat:"💉 Anabolizantes",q:"Alguém já te ofereceu anabolizante, 'bomba' ou ciclo sem receita?",sub:"Oferta informal é comum e perigosa na adolescência",
   opts:[{t:"Nunca me ofereceram",pts:0,risk:0},{t:"Já ouvi falar, mas recusei",pts:6,risk:3},{t:"Já fiquei em dúvida",pts:16,risk:12},{t:"Já aceitei ou quase aceitei",pts:30,risk:24}]},
  {id:48,cat:"💉 Anabolizantes",q:"O que você acha sobre usar anabolizante sem orientação médica?",sub:"Sem acompanhamento o risco cardiovascular sobe muito",
   opts:[{t:"É perigoso e eu evito",pts:0,risk:0},{t:"Só usaria com médico",pts:6,risk:4},{t:"Se der resultado rápido, vale a pena",pts:22,risk:16},{t:"Todo mundo usa, não deve ser tão ruim",pts:34,risk:28}]},
  {id:49,cat:"💉 Anabolizantes",q:"Você usa ou usaria 'termogênico' / estimulante forte para emagrecer?",sub:"Muitos elevam batimentos e pressão arterial",
   opts:[{t:"Não uso esse tipo de produto",pts:0,risk:0},{t:"Usei 1–2 vezes",pts:10,risk:7},{t:"Uso em fases de dieta",pts:22,risk:16},{t:"Uso com frequência",pts:34,risk:26}]},
  {id:50,cat:"💉 Anabolizantes",q:"Se um amigo quiser começar anabolizante por conta própria, o que você faria?",sub:"Rede de apoio também protege saúde cardiovascular",
   opts:[{t:"Desencorajaria e sugeriria falar com profissional",pts:0,risk:0},{t:"Diria para pesquisar bem",pts:8,risk:5},{t:"Acharia normal e não interferiria",pts:18,risk:13},{t:"Ajudaria a conseguir ou usaria junto",pts:32,risk:25}]},
  // ── Mais hábitos / risco ─────────────────────────────────────────────────
  {id:51,cat:"🍔 Alimentação",q:"Com que frequência você come embutidos (salsicha, mortadela, bacon)?",sub:"Embutidos costumam ter muito sódio oculto",
   opts:[{t:"Raramente ou nunca",pts:0,risk:0},{t:"1–2x por semana",pts:8,risk:5},{t:"Quase todo dia",pts:20,risk:14},{t:"Várias vezes por dia",pts:30,risk:22}]},
  {id:52,cat:"🧂 Sal",q:"Você costuma pedir comida com 'mais sal' ou bem temperada de sal?",sub:"Preferência por sal intensifica risco ao longo do tempo",
   opts:[{t:"Peço sem sal extra",pts:0,risk:0},{t:"Às vezes peço um pouco",pts:8,risk:5},{t:"Quase sempre peço mais sal",pts:20,risk:14},{t:"Sem sal extra a comida 'não tem gosto'",pts:30,risk:22}]},
  {id:53,cat:"🏃 Exercício",q:"Depois de treinar, você usa estimulante ou anabolizante 'pra recuperar'?",sub:"Recuperação não precisa de substância que sobe pressão",
   opts:[{t:"Não uso nada disso",pts:0,risk:0},{t:"Só proteína/comida normal",pts:4,risk:2},{t:"Já usei estimulante pós-treino",pts:18,risk:13},{t:"Uso estimulante/anabolizante com frequência",pts:34,risk:26}]},
  {id:54,cat:"😴 Sono",q:"Você usa remédio para dormir ou ficar acordado sem orientação?",sub:"Automedicação bagunça sono e pode afetar pressão",
   opts:[{t:"Não uso",pts:0,risk:0},{t:"Já usei uma vez",pts:8,risk:5},{t:"Uso em semanas de prova",pts:18,risk:13},{t:"Uso com frequência",pts:28,risk:20}]},
  {id:55,cat:"📱 Tela",q:"Quantas horas seguidas você fica no jogo/celular sem levantar?",sub:"Maratonas sentado somam sedentarismo",
   opts:[{t:"No máximo 1 hora",pts:0,risk:0},{t:"2–3 horas",pts:8,risk:5},{t:"4–5 horas",pts:18,risk:13},{t:"6 horas ou mais",pts:28,risk:20}]},
  {id:56,cat:"😤 Estresse",q:"Você já sentiu coração acelerado por ansiedade ou estimulante?",sub:"Palpitação + estimulante merece atenção",
   opts:[{t:"Raramente ou nunca",pts:0,risk:0},{t:"Às vezes, sem estimulante",pts:8,risk:5},{t:"Já, depois de energético/pré-treino",pts:20,risk:15},{t:"Acontece com frequência",pts:30,risk:22}]},
  {id:57,cat:"⚖️ Peso",q:"Você já fez dieta radical ou jejum extremo para emagrecer rápido?",sub:"Dietas extremas estressam o corpo e a pressão",
   opts:[{t:"Não, evito extremos",pts:0,risk:0},{t:"Já tentei por poucos dias",pts:8,risk:5},{t:"Faço com alguma frequência",pts:18,risk:13},{t:"É meu padrão principal",pts:28,risk:20}]},
  {id:58,cat:"🧬 Família",q:"Alguém na família usa remédio contínuo para pressão?",sub:"Tratamento familiar é pista de risco herdado e de cuidado",
   opts:[{t:"Não que eu saiba",pts:0,risk:0},{t:"Parente distante",pts:6,risk:4},{t:"Avô/avó ou tio/tia",pts:14,risk:10},{t:"Pai, mãe ou irmão/irmã",pts:24,risk:18}]},
  {id:59,cat:"🥤 Bebidas",q:"Você mistura energético com exercício intenso?",sub:"Cafeína + esforço pode elevar batimentos e pressão",
   opts:[{t:"Nunca",pts:0,risk:0},{t:"Já fiz uma ou duas vezes",pts:10,risk:7},{t:"Faço em treinos fortes",pts:22,risk:16},{t:"Faço quase sempre",pts:34,risk:26}]},
  {id:60,cat:"🩺 Saúde",q:"Você já sentiu dor de cabeça forte na nuca e ignorou?",sub:"Pode ser alerta — especialmente com outros sintomas",
   opts:[{t:"Não costuma acontecer / procuro ajuda se precisar",pts:0,risk:0},{t:"Já senti e contei para um adulto",pts:6,risk:3},{t:"Já ignorei algumas vezes",pts:16,risk:11},{t:"Ignoro sempre e sigo o dia",pts:28,risk:20}]},

];

// Sorteia array sem mutar o original
function shuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

// Seleciona 10 perguntas equilibradas (1 por categoria; se >10 cats, sorteia quais entram)
function pickQuizQuestions(){
  const byCat={};
  QUIZ_QUESTIONS_BANK.forEach(q=>{if(!byCat[q.cat])byCat[q.cat]=[];byCat[q.cat].push(q);});
  const cats=shuffle(Object.keys(byCat));
  const picked=[];
  cats.forEach(cat=>{const pool=shuffle(byCat[cat]);picked.push(pool[0]);});
  if(picked.length<10){
    const rest=shuffle(QUIZ_QUESTIONS_BANK.filter(q=>!picked.includes(q)));
    while(picked.length<10&&rest.length)picked.push(rest.shift());
  }
  return shuffle(picked).slice(0,10);
}

const RISK_PROFILES=[
  {min:0,max:15,title:"HERÓI CARDIOVASCULAR",emoji:"🦸",color:C.green,rank:"S",rankColor:"#ffd700",desc:"Seus hábitos são um escudo pro seu coração!",tip:"Monitore a pressão 1x/ano. Você é o exemplo!"},
  {min:16,max:30,title:"GUARDIÃO DA PRESSÃO",emoji:"⚔️",color:C.teal,rank:"A",rankColor:C.teal,desc:"Você está bem, mas alguns hábitos podem melhorar.",tip:"Foco nos pontos que pesaram mais. Pequenas mudanças = grande diferença."},
  {min:31,max:50,title:"GUERREIRO EM RISCO",emoji:"⚠️",color:C.yellow,rank:"B",rankColor:C.yellow,desc:"Zona de atenção. Seus hábitos constroem risco silencioso.",tip:"Meça sua pressão esta semana. Mude o que marcou mais pontos."},
  {min:51,max:70,title:"PRESSÃO NO LIMITE",emoji:"🔴",color:C.orange,rank:"C",rankColor:C.orange,desc:"Múltiplos fatores de risco se acumulando.",tip:"Procure um médico para medir sua pressão. Ação agora!"},
  {min:71,max:100,title:"ZONA DE PERIGO",emoji:"💀",color:C.red,rank:"D",rankColor:C.red,desc:"Combinação de alto risco. Atenção urgente.",tip:"Marque consulta médica esta semana."},
];

const LB_SEED=[
  {name:"Pedro_RS",score:95,risk:8,avatar:"🦸"},{name:"Ana_Fit",score:92,risk:10,avatar:"💪"},
  {name:"Gabs2k",score:88,risk:14,avatar:"🎮"},{name:"Ju_Saúde",score:85,risk:17,avatar:"🌟"},
  {name:"Breno_SP",score:80,risk:22,avatar:"🏋️"},{name:"Carol_RJ",score:74,risk:28,avatar:"🎯"},
  {name:"Leo_MG",score:68,risk:34,avatar:"🔥"},{name:"Malu_BA",score:62,risk:40,avatar:"⚡"},
];

function getRiskProfile(r){return RISK_PROFILES.find(p=>r>=p.min&&r<=p.max)||RISK_PROFILES[0];}
function calcRisk(ans,qs){const t=ans.reduce((s,a)=>s+(a?.risk||0),0);const mx=(qs||QUIZ_QUESTIONS_BANK).reduce((s,q)=>s+Math.max(...q.opts.map(o=>o.risk)),0);return Math.min(100,Math.round((t/mx)*100));}
function calcScore(ans,qs){const t=ans.reduce((s,a)=>s+(a?.pts||0),0);const mx=(qs||QUIZ_QUESTIONS_BANK).reduce((s,q)=>s+Math.max(...q.opts.map(o=>o.pts)),0);return Math.max(0,Math.round(100-(t/mx)*100));}

// ═══════════════════════════════════════════════════════════════════════════════
// MÓDULO 2 — MISSÃO FAMÍLIA
// ═══════════════════════════════════════════════════════════════════════════════
const FAM_FACTORS=[
  {id:"hypertension",label:"Hipertensão arterial",icon:"💉",weight:15},
  {id:"diabetes",label:"Diabetes mellitus",icon:"🩸",weight:12},
  {id:"dyslipidemia",label:"Colesterol alto",icon:"🫀",weight:10},
  {id:"smoking",label:"Fumante / ex-fumante",icon:"🚬",weight:14},
  {id:"obesity",label:"Obesidade",icon:"⚖️",weight:10},
  {id:"sedentary",label:"Sedentarismo",icon:"🛋️",weight:8},
  {id:"heartAttack",label:"Infarto do miocárdio",icon:"💔",weight:20},
  {id:"stroke",label:"AVC / derrame",icon:"🧠",weight:18},
  {id:"heartFailure",label:"Insuf. cardíaca",icon:"🫁",weight:15},
  {id:"earlyCAD",label:"Doença cardíaca < 55a",icon:"⚡",weight:22},
  {id:"alcoholism",label:"Álcool excessivo",icon:"🍺",weight:8},
  {id:"kidneyDisease",label:"Doença renal",icon:"🫘",weight:10},
];
const FAM_DEFS=[
  {id:"father",label:"Pai",icon:"👨",gw:1.4,side:"direto"},
  {id:"mother",label:"Mãe",icon:"👩",gw:1.4,side:"direto"},
  {id:"grandpa",label:"Avô",icon:"👴",gw:0.8,side:"paterno"},
  {id:"grandma",label:"Avó",icon:"👵",gw:0.8,side:"materno"},
  {id:"brother",label:"Irmão",icon:"👦",gw:1.2,side:"direto"},
  {id:"sister",label:"Irmã",icon:"👧",gw:1.2,side:"direto"},
];
function classifyMember(factors,age){
  if(!factors||!factors.length)return{level:"baixo",color:C.green,label:"Baixo",score:0};
  const t=factors.reduce((s,fid)=>{const f=FAM_FACTORS.find(r=>r.id===fid);return s+(f?f.weight:0);},0);
  const am=age>=60?1.3:age>=45?1.1:1.0;const sc=Math.min(100,Math.round(t*am));
  if(sc>=60)return{level:"muito_alto",color:C.red,label:"Muito Alto",score:sc};
  if(sc>=40)return{level:"alto",color:C.orange,label:"Alto",score:sc};
  if(sc>=20)return{level:"moderado",color:C.yellow,label:"Moderado",score:sc};
  return{level:"baixo",color:C.green,label:"Baixo",score:sc};
}
function calcInheritedRisk(members){
  let t=0,mx=0;
  members.forEach(m=>{
    const d=FAM_DEFS.find(f=>f.id===m.id);
    if(!d||!m.factors||!m.factors.length)return;
    const{score}=classifyMember(m.factors,m.age||50);
    t+=score*d.gw;mx+=100*d.gw;
  });
  if(!mx)return 0;return Math.min(100,Math.round((t/mx)*100));
}
function calcExplorerScore(members,extraCount=0){
  const a=members.length;
  const w=members.filter(m=>m.factors&&m.factors.length>0).length;
  return Math.min(60,a*10)+Math.min(40,w*8)+Math.min(40,extraCount*10);
}

// ═══════════════════════════════════════════════════════════════════════════════
// MÓDULO 3 — BATALHA DA PREVENÇÃO
// ═══════════════════════════════════════════════════════════════════════════════

// Desafios com perguntas abertas e palavras-chave aceitas
const PREVENTION_CHALLENGES = [
  {
    id: 1,
    type: "open",
    icon: "🏃",
    category: "Exercício",
    categoryColor: C.green,
    question: "Como você evitaria pressão alta através da atividade física?",
    subtitle: "Descreva o que faria no dia a dia para se mover mais.",
    hint: "Pense em frequência, tipo de exercício e quanto tempo...",
    keywords: ["exercício","exercício físico","atividade física","caminhar","caminhada","correr","corrida","esporte","academia","nadar","natação","dançar","dança","pedalar","bicicleta","ginástica","30 minutos","150 minutos","aeróbico","treinar","treino","musculação","futebol","vôlei","basquete","handebol","tênis","yoga","pilates","movimento"],
    minKeywords: 1,
    points: 25,
    bonusKeywords: ["150 minutos","aeróbico","30 minutos","5 dias","atividade física","exercício físico"],
    bonusPoints: 10,
    tip: "💡 A OMS recomenda 150 min/semana de atividade aeróbica. Isso equivale a 30 min por dia, 5 dias na semana!",
    perfect: "🏆 Resposta clínica! Exatamente o que os guidelines recomendam.",
  },
  {
    id: 2,
    type: "open",
    icon: "🥗",
    category: "Alimentação",
    categoryColor: C.yellow,
    question: "Que mudanças na alimentação ajudam a prevenir hipertensão?",
    subtitle: "O que você cortaria ou adicionaria no prato?",
    hint: "Pense em sal, frutas, vegetais, ultraprocessados...",
    keywords: ["sal","sódio","fruta","frutas","vegetal","vegetais","verdura","verduras","dieta","alimentação","saudável","ultraprocessado","ultraprocessados","processado","refrigerante","açúcar","potássio","banana","feijão","grão","integral","fibra","fibras","menos sal","pouco sal","sem sal","tempero natural","DASH","mediterrânea","legumes","proteína","peixe","ômega"],
    minKeywords: 1,
    points: 25,
    bonusKeywords: ["sódio","potássio","DASH","ultraprocessado","menos sal","sem sal","sódio"],
    bonusPoints: 10,
    tip: "💡 A dieta DASH (Dietary Approaches to Stop Hypertension) reduz a PA em até 11 mmHg. Rica em frutas, vegetais e pobre em sódio.",
    perfect: "🏆 Você mencionou os pilares da dieta anti-hipertensiva!",
  },
  {
    id: 3,
    type: "open",
    icon: "😴",
    category: "Sono & Estresse",
    categoryColor: C.teal,
    question: "Como o sono e o controle do estresse protegem seu coração?",
    subtitle: "O que você faria para dormir melhor e se estressar menos?",
    hint: "Pense em rotina, tempo de tela, técnicas de relaxamento...",
    keywords: ["dormir","sono","descanso","horas de sono","8 horas","relaxar","relaxamento","meditação","meditar","respiração","ansiedade","estresse","stress","desligar","celular","tela","rotina","hora de dormir","descansar","calma","yoga","mindfulness","conversar","psicólogo","terapia","natureza","lazer","hobby","música","pausas","descompressão"],
    minKeywords: 1,
    points: 25,
    bonusKeywords: ["8 horas","meditação","mindfulness","estresse","ansiedade","respiração","rotina"],
    bonusPoints: 10,
    tip: "💡 Cada hora de sono a menos aumenta a PA sistólica em ~2 mmHg. Dormir 8h reduz o risco cardiovascular em 34%.",
    perfect: "🏆 Perfeito! Sono e gestão do estresse são pilares da saúde cardiovascular.",
  },
  {
    id: 4,
    type: "open",
    icon: "🚭",
    category: "Hábitos Tóxicos",
    categoryColor: C.orange,
    question: "Quais substâncias ou hábitos você evitaria para proteger sua pressão?",
    subtitle: "O que faz mal ao coração e às artérias?",
    hint: "Pense em cigarro, álcool, energéticos, drogas...",
    keywords: ["cigarro","fumar","fumo","tabaco","álcool","bebida","beber","energético","energéticos","cafeína","droga","drogas","substância","vício","cocaína","anfetamina","corticoide","anabolizante","sal","sódio","gordura","trans","açúcar","refrigerante","tóxico","prejudicial","fazer mal","evitar","parar de fumar","não fumar","não beber"],
    minKeywords: 1,
    points: 25,
    bonusKeywords: ["tabaco","cigarro","álcool","energético","anabolizante","não fumar","parar de fumar"],
    bonusPoints: 10,
    tip: "💡 Fumar aumenta imediatamente a PA em 10–20 mmHg. Cada cigarro = artérias contraídas por 30 minutos.",
    perfect: "🏆 Você conhece os vilões cardiovasculares!",
  },
  {
    id: 5,
    type: "open",
    icon: "👥",
    category: "Aliados",
    categoryColor: C.purple,
    question: "Quem são seus ALIADOS nessa batalha contra a hipertensão?",
    subtitle: "Cite pessoas, profissionais e recursos que podem te ajudar.",
    hint: "Pense em pessoas ao redor, profissionais de saúde, ambientes...",
    keywords: ["médico","cardiologista","pediatra","enfermeiro","enfermeira","nutricionista","psicólogo","professor","educador físico","personal","família","pais","mãe","pai","amigos","amigo","equipe","escola","posto de saúde","UBS","SUS","academia","time","parceiro","parceira","apoio","parceria","rede","comunidade","app","tecnologia","PressãoCheck","farmacêutico"],
    minKeywords: 1,
    points: 30,
    bonusKeywords: ["médico","cardiologista","nutricionista","educador físico","família","psicólogo","UBS","SUS"],
    bonusPoints: 15,
    tip: "💡 Aliados-chave: médico/pediatra (triagem), nutricionista (dieta), educador físico (exercício), família (ambiente saudável) e você mesmo!",
    perfect: "🏆 Excelente! Saúde é trabalho de equipe.",
  },
  {
    id: 6,
    type: "open",
    icon: "📊",
    category: "Monitoramento",
    categoryColor: C.amber,
    question: "Como você monitoraria sua pressão e saberia se está em risco?",
    subtitle: "Quais ferramentas ou atitudes usaria para se monitorar?",
    hint: "Pense em medição regular, sinais de alerta, check-up...",
    keywords: ["medir","medição","medir pressão","esfigmomanômetro","aparelho","MRPA","monitorar","acompanhar","check-up","consulta","médico","exame","sangue","colesterol","glicemia","diagnóstico","sinais","sintoma","dor de cabeça","tontura","visão","borrada","app","aplicativo","tecnologia","wearable","smartwatch","regularmente","anual","semestral","frequente","histórico","registro","anotar"],
    minKeywords: 1,
    points: 30,
    bonusKeywords: ["MRPA","esfigmomanômetro","medir pressão","check-up","monitorar","regularmente","app"],
    bonusPoints: 15,
    tip: "💡 O MRPA (Monitorização Residencial) é o padrão-ouro para adolescentes: 3 medições manhã e noite por 5 dias.",
    perfect: "🏆 Você domina o monitoramento cardiovascular!",
  },
  {
    id: 7,
    type: "open",
    icon: "🧠",
    category: "Educação",
    categoryColor: C.navy,
    question: "Como você ensinaria outras pessoas sobre hipertensão?",
    subtitle: "Como espalharia essa informação? O que contaria?",
    hint: "Pense em redes sociais, conversas, escola, família...",
    keywords: ["redes sociais","instagram","tiktok","youtube","compartilhar","postar","falar","conversar","ensinar","explicar","escola","aula","família","amigos","palestra","vídeo","conteúdo","educação","informar","conscientizar","campanha","post","história","story","viral","prevenção","consciência","alertar","divulgar","blog","podcast"],
    minKeywords: 1,
    points: 20,
    bonusKeywords: ["instagram","tiktok","redes sociais","escola","conscientizar","campanha","prevenção"],
    bonusPoints: 10,
    tip: "💡 Conteúdo educativo nas redes sociais é uma das formas mais eficazes de prevenção em saúde para adolescentes!",
    perfect: "🏆 Agente de saúde em ação!",
  },
  {
    id: 8,
    type: "open",
    icon: "💉",
    category: "Anabolizantes",
    categoryColor: C.red,
    question: "Como você protegeria sua pressão longe de anabolizantes e 'bombas'?",
    subtitle: "O que faria se alguém oferecesse ciclo sem receita?",
    hint: "Pense em recusar, buscar profissional, não compartilhar...",
    keywords: ["anabolizante","anabolizantes","bomba","ciclo","recusar","não usar","médico","profissional","perigoso","pressão","coração","orientação","sem receita","evitar","não aceitar","academia","coach","personal"],
    minKeywords: 1,
    points: 25,
    bonusKeywords: ["anabolizante","médico","recusar","orientação","sem receita"],
    bonusPoints: 10,
    tip: "💡 Anabolizantes sem acompanhamento podem elevar a PA, sobrecarregar o coração e trazer danos hepáticos.",
    perfect: "🏆 Decisão segura: longe de ciclo informal!",
  },
  {
    id: 9,
    type: "open",
    icon: "🥤",
    category: "Energéticos",
    categoryColor: C.purple,
    question: "Como reduzir o risco dos energéticos na sua rotina?",
    subtitle: "Estudo, treino e festa sem disparar a pressão.",
    hint: "Água, sono, limitar cafeína, não misturar com exercício extremo...",
    keywords: ["energético","cafeína","água","sono","limitar","reduzir","evitar","pré-treino","estimulante","misturar","exercício","noite","prova","estudar"],
    minKeywords: 1,
    points: 25,
    bonusKeywords: ["energético","cafeína","água","evitar","limitar"],
    bonusPoints: 10,
    tip: "💡 Dois energéticos em sequência podem disparar batimentos, ansiedade e pressão — especialmente em adolescentes.",
    perfect: "🏆 Estratégia sem estimulante desnecessário!",
  },
  {
    id: 10,
    type: "open",
    icon: "🧂",
    category: "Sódio oculto",
    categoryColor: C.amber,
    question: "Como você cortaria sódio escondido nos industrializados?",
    subtitle: "Miojo, embutidos, molhos e temperos prontos.",
    hint: "Rótulo, tempero natural, menos embutido...",
    keywords: ["sódio","sal","rótulo","miojo","embutido","temperos","alho","cebola","ervas","industrializado","ultraprocessado","menos sal","molho","shoyu"],
    minKeywords: 1,
    points: 25,
    bonusKeywords: ["sódio","rótulo","temperos","embutido","miojo"],
    bonusPoints: 10,
    tip: "💡 Grande parte do sódio não vem do saleiro — vem de produtos prontos.",
    perfect: "🏆 Você caça sódio oculto como um pro!",
  },
  {
    id: 11,
    type: "open",
    icon: "🎮",
    category: "Sedentarismo digital",
    categoryColor: C.navy,
    question: "Como jogar ou usar tela sem virar risco cardiovascular?",
    subtitle: "Pausas, água, postura e horário.",
    hint: "Levantar a cada hora, hidratar, não virar a noite...",
    keywords: ["pausa","pausas","levantar","água","hidratar","sono","horário","caminhar","alongar","tela","jogo","sentado","intervalo","1 hora"],
    minKeywords: 1,
    points: 25,
    bonusKeywords: ["pausa","levantar","água","sono","1 hora"],
    bonusPoints: 10,
    tip: "💡 O problema não é jogar — é horas sentado + sal + pouco sono.",
    perfect: "🏆 Game com pausa = coração no modo fácil!",
  },
  {
    id: 12,
    type: "open",
    icon: "🧠",
    category: "Saúde mental",
    categoryColor: C.purple,
    question: "Como cuidar da pressão emocional para proteger o coração?",
    subtitle: "Ansiedade, bullying e sobrecarga escolar.",
    hint: "Conversar, respirar, pedir ajuda, terapia...",
    keywords: ["conversar","ajuda","adulto","psicólogo","respiração","ansiedade","estresse","bullying","apoio","escola","família","terapia","confiança"],
    minKeywords: 1,
    points: 25,
    bonusKeywords: ["psicólogo","conversar","ansiedade","apoio","respiração"],
    bonusPoints: 10,
    tip: "💡 Estresse crônico eleva cortisol e pode manter a pressão mais alta.",
    perfect: "🏆 Coração e mente no mesmo time!",
  },
  {
    id: 13,
    type: "open",
    icon: "🏥",
    category: "UBS e SUS",
    categoryColor: C.teal,
    question: "Como usar a UBS/SUS para prevenir hipertensão na prática?",
    subtitle: "Medir pressão, check-up e levar a família.",
    hint: "Posto de saúde, medição gratuita, acompanhamento...",
    keywords: ["UBS","SUS","posto","medir","pressão","gratuito","família","consulta","check-up","farmácia","acompanhamento","saúde"],
    minKeywords: 1,
    points: 30,
    bonusKeywords: ["UBS","SUS","medir","pressão","check-up"],
    bonusPoints: 15,
    tip: "💡 UBS mede pressão de graça no Brasil — dá para ir com a família.",
    perfect: "🏆 Cidadão que usa o SUS com inteligência!",
  },
  {
    id: 14,
    type: "open",
    icon: "🏋️",
    category: "Treino seguro",
    categoryColor: C.orange,
    question: "Como montar um treino que fortalece sem sabotagem cardiovascular?",
    subtitle: "Sem anabolizante, sem excesso de estimulante.",
    hint: "Progressão, professor, alimentação, descanso...",
    keywords: ["treino","progressão","professor","educador físico","descanso","sono","alimentação","água","sem anabolizante","sem estimulante","técnica","aquecimento"],
    minKeywords: 1,
    points: 25,
    bonusKeywords: ["educador físico","progressão","sem anabolizante","descanso"],
    bonusPoints: 10,
    tip: "💡 Resultado sustentável vem de treino + sono + comida — não de ciclo informal.",
    perfect: "🏆 Treino inteligente > atalho perigoso!",
  },
];

// Quantos desafios jogar por partida (sorteados do banco)
const M3_CHALLENGES_PER_GAME = 7;
function pickPreventionChallenges(){
  return shuffle(PREVENTION_CHALLENGES).slice(0, Math.min(M3_CHALLENGES_PER_GAME, PREVENTION_CHALLENGES.length));
}

// Aliados especiais — cartas desbloqueáveis
const ALLIES = [
  {id:"medic",name:"Dr. Coração",icon:"👨‍⚕️",color:C.teal,power:"Reduz risco herdado em 20%",unlockWords:["médico","cardiologista","pediatra","clínico"],desc:"O médico é a âncora. Ele diagnostica, trata e acompanha."},
  {id:"nutri",name:"Nutricionista",icon:"🥗",color:C.green,power:"Bônus +15 pts na alimentação",unlockWords:["nutricionista","dieta","alimentação","DASH","nutrição"],desc:"A dieta certa é remédio. O nutricionista é seu aliado alimentar."},
  {id:"prof",name:"Prof. Educação Física",icon:"🏋️",color:C.orange,power:"Bônus +15 pts no exercício",unlockWords:["educador físico","personal","professor","academia","treino","esporte"],desc:"Movimento é medicina. Prescrição de exercício é clínica."},
  {id:"psico",name:"Psicólogo",icon:"🧠",color:C.purple,power:"Reduz pontuação de estresse",unlockWords:["psicólogo","terapia","saúde mental","ansiedade","mindfulness","meditação"],desc:"Estresse crônico mata silenciosamente. Cuidado mental = cuidado cardiovascular."},
  {id:"family",name:"Família Saudável",icon:"👨‍👩‍👧",color:C.amber,power:"Bônus +20 pts no total",unlockWords:["família","pais","mãe","pai","apoio","casa","lar"],desc:"Ambiente familiar saudável é o maior protetor cardiovascular."},
  {id:"school",name:"Escola Aliada",icon:"🏫",color:C.navy,power:"Multiplica pontos ×1.5",unlockWords:["escola","professor","aula","educação","UBS","posto","comunidade"],desc:"A escola como espaço terapêutico: onde prevenção escala."},
];

// Verifica keywords no texto (normalizado)
function checkKeywords(text, keywords) {
  const norm = text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const found = [];
  keywords.forEach(kw => {
    const normKw = kw.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (norm.includes(normKw)) found.push(kw);
  });
  return found;
}

function checkAllies(text) {
  const unlocked = [];
  ALLIES.forEach(ally => {
    const found = checkKeywords(text, ally.unlockWords);
    if (found.length > 0) unlocked.push(ally.id);
  });
  return unlocked;
}

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENTES COMPARTILHADOS
// ═══════════════════════════════════════════════════════════════════════════════
function Btn({children,onClick,color=C.teal,outline,disabled,style={},size="md"}){
  const p=size==="sm"?"6px 12px":size==="lg"?"16px 24px":"10px 18px";
  const f=size==="sm"?12:size==="lg"?17:14;
  const handleClick=(e)=>{
    if(disabled)return;
    SFX.click();
    const btn=e.currentTarget;
    const ripple=document.createElement("span");
    const rect=btn.getBoundingClientRect();
    const sz=Math.max(rect.width,rect.height)*2;
    ripple.style.cssText=`position:absolute;width:${sz}px;height:${sz}px;border-radius:50%;background:${outline?color+"55":"#ffffff44"};left:${e.clientX-rect.left-sz/2}px;top:${e.clientY-rect.top-sz/2}px;animation:ripple .55s ease forwards;pointer-events:none;z-index:0`;
    btn.appendChild(ripple);
    setTimeout(()=>ripple.remove(),560);
    onClick&&onClick(e);
  };
  return <button onClick={handleClick} disabled={disabled} style={{padding:p,fontSize:f,fontWeight:800,letterSpacing:.5,background:outline?"transparent":color,color:outline?color:"#000",border:`2px solid ${color}`,borderRadius:11,opacity:disabled?.45:1,boxShadow:!outline?`0 0 16px ${color}44`:"none",position:"relative",overflow:"hidden",...style}}
    onMouseEnter={e=>{if(!disabled){e.currentTarget.style.transform="scale(1.04)";e.currentTarget.style.boxShadow=`0 0 28px ${color}77`;}}}
    onMouseLeave={e=>{e.currentTarget.style.transform="scale(1)";e.currentTarget.style.boxShadow=!outline?`0 0 16px ${color}44`:"none";}}
  >{children}</button>;
}

function Tag({label,color}){return <span style={{background:`${color}22`,color,border:`1px solid ${color}55`,borderRadius:20,padding:"2px 10px",fontSize:11,fontWeight:800,letterSpacing:1.5,textTransform:"uppercase"}}>{label}</span>;}

function RiskBadge({color,label}){return <div style={{background:`${color}22`,border:`2px solid ${color}`,borderRadius:8,padding:"3px 10px",color,fontSize:12,fontWeight:900,boxShadow:`0 0 10px ${color}44`,whiteSpace:"nowrap"}}>{label}</div>;}

function ProgressBar({value,max=100,color,h=6}){
  const pct=Math.min(100,(value/max)*100);
  return <div style={{width:"100%",height:h,background:C.border,borderRadius:99,overflow:"hidden",position:"relative",boxShadow:`inset 0 0 0 1px ${color}22`}}>
    <div style={{width:`${pct}%`,height:"100%",background:`linear-gradient(90deg,${color}99,${color},#fff,${color})`,backgroundSize:"220% 100%",borderRadius:99,transition:"width .7s cubic-bezier(.4,0,.2,1)",boxShadow:`0 0 14px ${color}cc`,animation:"shimmer 1.5s linear infinite"}}/>
    {pct>0&&<div style={{position:"absolute",left:`calc(${pct}% - 7px)`,top:"50%",width:14,height:14,borderRadius:"50%",background:color,transform:"translateY(-50%)",boxShadow:`0 0 18px ${color}`,animation:"auraPulse 1.2s ease infinite"}}/>}
  </div>;
}

function SoundToggle({on, onToggle}){
  return(
    <button onClick={onToggle} title={on?"Desligar som":"Ligar som"}
      style={{position:"fixed",right:14,bottom:14,zIndex:500,display:"flex",alignItems:"center",justifyContent:"center",width:44,height:44,borderRadius:12,background:on?`${C.teal}22`:C.surface,border:`1px solid ${on?C.teal:C.borderHi}`,color:on?C.teal:C.gray,boxShadow:on?`0 0 20px ${C.teal}44`:"none",fontSize:19}}>
      {on?"🔊":"🔇"}
    </button>
  );
}

function ModuleAura({color,label}){
  return(
    <div aria-hidden="true" style={{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",overflow:"hidden"}}>
      <div style={{position:"absolute",left:"50%",top:70,width:360,height:360,borderRadius:"50%",background:`radial-gradient(circle,${color}26 0%,${color}10 42%,transparent 70%)`,filter:"blur(4px)",transform:"translateX(-50%)",animation:"auraPulse 3s ease infinite"}}/>
      <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:`linear-gradient(90deg,transparent,${color},transparent)`,animation:"beatLine 2.8s linear infinite",opacity:.7}}/>
      <div style={{position:"absolute",left:14,top:86,color:`${color}55`,fontFamily:"Impact,sans-serif",fontSize:10,letterSpacing:3,textTransform:"uppercase",writingMode:"vertical-rl"}}>{label}</div>
    </div>
  );
}

function UnlockCard({icon,title,body,color,children,mod}){
  return(
    <div style={{background:`linear-gradient(135deg,${color}16,${C.teal}0f)`,border:`1px solid ${color}55`,borderRadius:18,padding:20,textAlign:"center",position:"relative",overflow:"hidden",animation:"unlockGlow .55s cubic-bezier(.34,1.56,.64,1)"}}>
      <div style={{position:"absolute",inset:0,background:`linear-gradient(90deg,transparent,${color}22,transparent)`,animation:"neonSweep 1.6s ease .2s both"}}/>
      <div style={{position:"relative"}}>
        <div style={{display:"flex",justifyContent:"center",marginBottom:10,animation:"float 2s ease infinite"}}>
          {mod
            ? <ModuleArt mod={mod} size={96} color={color}/>
            : <div style={{fontSize:40}}>{icon}</div>}
        </div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:16,letterSpacing:4,color,marginBottom:6}}>{title}</div>
        <p style={{color:C.grayLt,fontSize:14,lineHeight:1.6,margin:"0 0 14px"}}>{body}</p>
        {children}
      </div>
    </div>
  );
}

function CountUp({target,suffix="",duration=1200}){
  const [v,setV]=useState(0);
  useEffect(()=>{let s=null;const step=ts=>{if(!s)s=ts;const p=Math.min((ts-s)/duration,1);setV(Math.round((1-Math.pow(1-p,3))*target));if(p<1)requestAnimationFrame(step);};requestAnimationFrame(step);},[target]);
  return <>{v}{suffix}</>;
}

function TopBar({module,score,onBack}){
  const colors={"1":C.red,"2":C.amber,"3":C.green,"4":C.red,"5":C.orange,"6":C.teal,"quiz":C.purple};
  const icons={"1":"❤️","2":"🧬","3":"🛡️","4":"🔍","5":"⚠️","6":"🏥","quiz":"🎯"};
  const labels={"1":"Pressão Quest","2":"Missão Família","3":"Batalha da Prevenção","4":"Caçador de Sintomas","5":"Consequências","6":"Como Ajudar","quiz":"Quiz Final"};
  const col=colors[module]||C.white;
  const artMod = MODULE_ART[module] ? Number(module) : null;
  return(
    <div style={{position:"sticky",top:0,zIndex:200,background:`${C.bg}ee`,backdropFilter:"blur(20px)",borderBottom:`1px solid ${C.border}`,padding:"11px 14px",display:"flex",alignItems:"center",gap:10}}>
      {onBack&&<button onClick={onBack} style={{background:"transparent",border:`1px solid ${C.border}`,borderRadius:8,padding:"4px 10px",color:C.gray,fontSize:12}}>←</button>}
      {artMod
        ? <ModuleArt mod={artMod} size={28} color={col} style={{borderRadius:8,flexShrink:0}}/>
        : <span style={{fontSize:18}}>{icons[module]}</span>}
      <span style={{fontFamily:"Impact,sans-serif",fontSize:16,letterSpacing:3,background:`linear-gradient(135deg,${col},${col}aa)`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>{labels[module]}</span>
      <span style={{marginLeft:"auto",color:C.yellow,fontWeight:800,fontSize:14}}>⭐ {score}</span>
    </div>
  );
}

function XPPopup({points,x,y,onDone}){
  useEffect(()=>{const t=setTimeout(onDone,1000);return()=>clearTimeout(t);},[]);
  return <div style={{position:"fixed",left:x,top:y,pointerEvents:"none",zIndex:999,fontFamily:"Impact,sans-serif",fontSize:26,color:C.yellow,fontWeight:900,animation:"fadeUp .8s ease forwards",filter:`drop-shadow(0 0 8px ${C.yellow})`}}>+{points} XP!</div>;
}

// ═══════════════════════════════════════════════════════════════════════════════
// THREE.JS BACKGROUND
// ═══════════════════════════════════════════════════════════════════════════════
function ThreeBackground({ moduleColor }) {
  const canvasRef = useRef(null);
  const stateRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const COUNT = 420;
    const positions = new Float32Array(COUNT * 3);
    const colors = new Float32Array(COUNT * 3);
    const velY = new Float32Array(COUNT);
    const phases = new Float32Array(COUNT);
    const brightnesses = new Float32Array(COUNT);

    const initCol = new THREE.Color(moduleColor || '#e51b3f');
    const currentCol = initCol.clone();

    for (let i = 0; i < COUNT; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 2] = -1 + Math.random() * -9;
      velY[i]       = 0.008 + Math.random() * 0.022;
      phases[i]     = Math.random() * Math.PI * 2;
      brightnesses[i] = 0.12 + Math.random() * 0.88;
      colors[i * 3]     = initCol.r * brightnesses[i];
      colors[i * 3 + 1] = initCol.g * brightnesses[i];
      colors[i * 3 + 2] = initCol.b * brightnesses[i];
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color',    new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({ size: 0.18, vertexColors: true, transparent: true, opacity: 0.75, sizeAttenuation: true });
    const pts = new THREE.Points(geo, mat);
    scene.add(pts);

    stateRef.current = { scene, camera, renderer, geo, mat, positions, colors, velY, phases, brightnesses, COUNT, currentCol };

    let rafId, tick = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      tick++;
      const pos = geo.attributes.position.array;
      for (let i = 0; i < COUNT; i++) {
        pos[i * 3 + 1] += velY[i];
        pos[i * 3]     += Math.sin(tick * 0.012 + phases[i]) * 0.003;
        if (pos[i * 3 + 1] > 12) {
          pos[i * 3 + 1] = -12;
          pos[i * 3]     = (Math.random() - 0.5) * 22;
        }
      }
      geo.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    const s = stateRef.current;
    if (!s) return;
    const target = new THREE.Color(moduleColor || '#e51b3f');
    const { currentCol, colors, brightnesses, COUNT, geo } = s;
    let rafId2, frame = 0;
    const lerp = () => {
      currentCol.r += (target.r - currentCol.r) * 0.045;
      currentCol.g += (target.g - currentCol.g) * 0.045;
      currentCol.b += (target.b - currentCol.b) * 0.045;
      for (let i = 0; i < COUNT; i++) {
        colors[i * 3]     = currentCol.r * brightnesses[i];
        colors[i * 3 + 1] = currentCol.g * brightnesses[i];
        colors[i * 3 + 2] = currentCol.b * brightnesses[i];
      }
      geo.attributes.color.needsUpdate = true;
      if (++frame < 90) rafId2 = requestAnimationFrame(lerp);
    };
    rafId2 = requestAnimationFrame(lerp);
    return () => cancelAnimationFrame(rafId2);
  }, [moduleColor]);

  return (
    <canvas ref={canvasRef} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }} />
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MÓDULO 1 SCREENS
// ═══════════════════════════════════════════════════════════════════════════════
function M1Home({onStart,playerName,onDevUnlock}){
  const [showDevModal,setShowDevModal]=useState(false);
  const [devInput,setDevInput]=useState("");
  const [devErr,setDevErr]=useState(false);
  const openDevModal=()=>{setShowDevModal(true);setDevErr(false);setDevInput("");};
  const tryUnlock=()=>{
    if(devInput==="1806"){setShowDevModal(false);setDevInput("");setDevErr(false);onDevUnlock();}
    else{setDevErr(true);setDevInput("");}
  };
  return(
    <div style={{position:"relative",minHeight:"100vh",animation:"fadeUp .4s ease"}}>
      {/* Background da apresentação — capa full-bleed */}
      <div aria-hidden style={{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",overflow:"hidden"}}>
        <img
          src={MEDIA.cover}
          alt=""
          style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",objectPosition:"center top",display:"block",filter:"saturate(1.05) brightness(0.72)"}}
        />
        <div style={{position:"absolute",inset:0,background:`linear-gradient(180deg,${C.bg}55 0%,${C.bg}88 35%,${C.bg}cc 70%,${C.bg}f2 100%)`}}/>
        <div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse at 50% 18%,${C.red}22 0%,transparent 55%)`}}/>
      </div>

      <div style={{position:"relative",zIndex:1,padding:"16px 16px 28px",display:"flex",flexDirection:"column",gap:16,minHeight:"100vh"}}>
        <button onClick={openDevModal}
          style={{alignSelf:"flex-end",display:"flex",alignItems:"center",gap:8,background:`${C.bg}88`,border:`1px solid ${C.teal}55`,color:C.teal,borderRadius:10,padding:"8px 12px",fontSize:12,fontWeight:900,letterSpacing:1,textTransform:"uppercase",backdropFilter:"blur(10px)"}}
          title="Abrir modo dev">⚙️ Modo Dev</button>

        {/* Hero sobre o background — título já está na capa */}
        <div style={{flex:1,display:"flex",flexDirection:"column",justifyContent:"flex-end",alignItems:"center",gap:14,padding:"12vh 8px 24px",textAlign:"center"}}>
          <div style={{width:"100%",maxWidth:360,aspectRatio:"9 / 14",maxHeight:"42vh",borderRadius:20,overflow:"hidden",border:`1px solid ${C.red}44`,boxShadow:`0 0 50px ${C.red}33`,position:"relative"}}>
            <img src={MEDIA.cover} alt="Desafio Hipertensão" style={{width:"100%",height:"100%",objectFit:"cover",display:"block"}}/>
          </div>
          <Tag label="6 Módulos · Game educativo" color={C.red}/>
          <Btn onClick={onStart} color={C.red} size="lg" style={{width:"100%",maxWidth:320,boxShadow:`0 0 28px ${C.red}66`}}>INICIAR QUEST ▶</Btn>
        </div>

        {showDevModal&&(
          <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.85)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:9999}}>
            <div style={{background:C.card,border:`1px solid ${C.borderHi}`,borderRadius:18,padding:28,width:280,display:"flex",flexDirection:"column",gap:14,alignItems:"center"}}>
              <div style={{fontSize:32}}>🔧</div>
              <div style={{fontFamily:"Impact,sans-serif",fontSize:20,letterSpacing:3,color:C.white}}>MODO DEV</div>
              <div style={{color:C.gray,fontSize:13}}>Senha de acesso</div>
              <input
                autoFocus
                type="password"
                value={devInput}
                onChange={e=>{setDevInput(e.target.value);setDevErr(false);}}
                onKeyDown={e=>e.key==="Enter"&&tryUnlock()}
                placeholder="••••"
                style={{width:"100%",padding:"11px 14px",background:C.surface,border:`2px solid ${devErr?C.red:C.borderHi}`,borderRadius:10,color:C.white,fontSize:20,textAlign:"center",outline:"none",letterSpacing:6}}
              />
              {devErr&&<div style={{color:C.red,fontSize:12}}>Senha incorreta</div>}
              <div style={{display:"flex",gap:10,width:"100%"}}>
                <Btn onClick={()=>{setShowDevModal(false);setDevInput("");setDevErr(false);}} color={C.gray} style={{flex:1,fontSize:13}}>Cancelar</Btn>
                <Btn onClick={tryUnlock} color={C.teal} style={{flex:1,fontSize:13}}>Entrar</Btn>
              </div>
            </div>
          </div>
        )}

        <div style={{background:`${C.card}cc`,border:`1px solid ${C.borderHi}`,borderRadius:16,padding:18,backdropFilter:"blur(12px)"}}>
          <p style={{color:C.grayLt,fontSize:14,lineHeight:1.8,margin:0}}>
            Um game completo sobre hipertensão em <strong style={{color:C.white}}>6 módulos</strong>: descubra seu risco, mapeie sua família, aprenda a prevenir, identifique sintomas e muito mais!
          </p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
          {[[1,"Módulo 1","Quiz de Risco",C.red],[2,"Módulo 2","Família",C.amber],[3,"Módulo 3","Prevenção",C.green],[4,"Módulo 4","Sintomas",C.red],[5,"Módulo 5","Consequências",C.orange],[6,"Módulo 6","Como Ajudar",C.teal]].map(([mod,m,sub,col])=>(
            <div key={m} style={{background:`${C.surface}dd`,border:`1px solid ${col}44`,borderRadius:14,padding:"8px 6px 10px",textAlign:"center",overflow:"hidden",boxShadow:`0 0 18px ${col}18`,backdropFilter:"blur(10px)"}}>
              <ModuleArt mod={mod} size={72} color={col} style={{margin:"0 auto 6px",borderRadius:12}}/>
              <div style={{color:col,fontWeight:800,fontSize:11}}>{m}</div>
              <div style={{color:C.grayDk,fontSize:10}}>{sub}</div>
            </div>
          ))}
        </div>
        <div style={{background:`${C.surface}dd`,border:`1px solid ${C.border}`,borderRadius:14,padding:14,backdropFilter:"blur(10px)"}}>
          <div style={{color:C.gray,fontSize:11,fontWeight:700,letterSpacing:2,marginBottom:10}}>🏅 TOP JOGADORES</div>
          {LB_SEED.slice(0,4).map((p,i)=>{
            const prof=getRiskProfile(p.risk);
            return(
              <div key={p.name} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:i<3?`1px solid ${C.border}`:"none"}}>
                <span style={{fontSize:16,width:24,textAlign:"center"}}>{["🥇","🥈","🥉","#4"][i]}</span>
                <span style={{fontSize:16}}>{p.avatar}</span>
                <span style={{flex:1,color:C.grayLt,fontSize:13,fontWeight:600}}>{p.name}</span>
                <span style={{color:p.score>=80?C.green:p.score>=60?C.yellow:C.red,fontFamily:"Impact,sans-serif",fontSize:16}}>{p.score}</span>
                <RiskBadge color={prof.rankColor} label={prof.rank}/>
              </div>
            );
          })}
        </div>
        <p style={{color:C.grayDk,fontSize:11,textAlign:"center"}}>⚕️ Ferramenta educativa — não substitui diagnóstico médico</p>
      </div>
    </div>
  );
}

function DevPanel({onJump,onClose}){
  const modules=[
    {label:"M1 — Quiz de Risco",color:C.red,screens:[
      {name:"m1quiz",icon:"❤️",label:"Quiz"},
      {name:"m1result",icon:"📊",label:"Resultado M1"},
    ]},
    {label:"M2 — Família",color:C.amber,screens:[
      {name:"m2sel",icon:"👨‍👩‍👧",label:"Seletor"},
      {name:"m2tree",icon:"🧬",label:"Árvore"},
    ]},
    {label:"M3 — Prevenção",color:C.green,screens:[
      {name:"m3intro",icon:"🛡️",label:"Intro"},
      {name:"m3challenge",icon:"⚔️",label:"Desafio"},
      {name:"m3result",icon:"🏆",label:"Resultado M3"},
    ]},
    {label:"M4 — Sintomas",color:C.orange,screens:[
      {name:"m4intro",icon:"🔍",label:"Intro"},
      {name:"m4game",icon:"🎯",label:"Game"},
      {name:"m4result",icon:"✅",label:"Resultado M4"},
    ]},
    {label:"M5 — Consequências",color:C.red,screens:[
      {name:"m5intro",icon:"⚠️",label:"Intro"},
      {name:"m5game",icon:"💥",label:"Game"},
      {name:"m5result",icon:"📈",label:"Resultado M5"},
    ]},
    {label:"M6 — Como Ajudar",color:C.teal,screens:[
      {name:"m6intro",icon:"🏥",label:"Intro"},
      {name:"m6game",icon:"🤝",label:"Game"},
    ]},
    {label:"Quiz Final + Vitória",color:C.purple,screens:[
      {name:"quizfinalintro",icon:"📝",label:"Quiz Intro"},
      {name:"quizfinal",icon:"🧠",label:"Quiz"},
      {name:"victory",icon:"🎉",label:"Vitória"},
    ]},
  ];
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:16,animation:"fadeUp .3s ease"}}>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <div style={{fontSize:28}}>🔧</div>
        <div>
          <div style={{fontFamily:"Impact,sans-serif",fontSize:22,letterSpacing:3,color:C.white}}>MODO DEV</div>
          <div style={{color:C.grayDk,fontSize:11}}>Acesso direto aos módulos</div>
        </div>
        <button onClick={onClose} style={{marginLeft:"auto",background:"transparent",border:`1px solid ${C.border}`,color:C.gray,borderRadius:8,padding:"4px 10px",cursor:"pointer",fontSize:12}}>✕ Sair</button>
      </div>
      {modules.map(({label,color,screens})=>(
        <div key={label} style={{background:C.card,border:`1px solid ${color}33`,borderRadius:14,padding:12}}>
          <div style={{color,fontWeight:800,fontSize:12,letterSpacing:1,marginBottom:8}}>{label}</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
            {screens.map(({name,icon,label:sl})=>(
              <button key={name} onClick={()=>onJump(name)}
                style={{background:C.surface,border:`1px solid ${color}55`,borderRadius:10,padding:"8px 14px",cursor:"pointer",display:"flex",alignItems:"center",gap:6,color:C.white,fontSize:13,fontWeight:600}}>
                <span style={{fontSize:16}}>{icon}</span>{sl}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function M1Name({onConfirm}){
  const [name,setName]=useState("");
  return(
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"48px 16px",gap:20,animation:"fadeUp .4s ease"}}>
      <div style={{fontSize:60}}>🎮</div>
      <div style={{fontFamily:"Impact,sans-serif",fontSize:26,letterSpacing:4,color:C.white,textAlign:"center"}}>QUAL SEU NOME?</div>
      <input type="text" value={name} onChange={e=>setName(e.target.value)} placeholder="Nickname..." maxLength={16}
        style={{width:"100%",maxWidth:320,padding:"13px 16px",background:C.surface,border:`2px solid ${C.borderHi}`,borderRadius:13,color:C.white,fontSize:18,textAlign:"center",outline:"none",fontFamily:"Impact,sans-serif",letterSpacing:2}}
        onFocus={e=>e.target.style.borderColor=C.red} onBlur={e=>e.target.style.borderColor=C.borderHi}
        onKeyDown={e=>e.key==="Enter"&&onConfirm(name||"Anônimo")}/>
      <Btn onClick={()=>onConfirm(name||"Anônimo")} color={C.red} size="lg" style={{width:"100%",maxWidth:320}}>ENTRAR →</Btn>
      <button onClick={()=>onConfirm("Anônimo")} style={{background:"transparent",border:"none",color:C.grayDk,fontSize:13}}>Jogar anônimo</button>
    </div>
  );
}

function M1Quiz({onFinish}){
  const [selected]=useState(()=>pickQuizQuestions());
  const [qi,setQi]=useState(0);const [answers,setAnswers]=useState(Array(10).fill(null));const [sel,setSel]=useState(null);
  const catColors={"🍔 Alimentação":C.orange,"🧂 Sal":C.yellow,"🏃 Exercício":C.green,"😴 Sono":C.teal,"📱 Tela":C.purple,"😤 Estresse":C.red,"⚖️ Peso":C.orange,"🧬 Família":C.teal,"🥤 Bebidas":C.yellow,"🩺 Saúde":C.green};
  const q=selected[qi];const cc=catColors[q.cat]||C.white;
  const questions=selected;
  const choose=(i,opt)=>{
    SFX.click();
    const na=[...answers];na[qi]=opt;setAnswers(na);setSel(i);
    setTimeout(()=>{
      if(qi<selected.length-1){setQi(v=>v+1);setSel(null);}
      else onFinish(na,selected);
    },600);
  };
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"slideIn .35s ease"}}>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <Tag label={q.cat} color={cc}/>
        <span style={{color:C.gray,fontSize:13,marginLeft:"auto"}}>{qi+1}/{questions.length}</span>
      </div>
      <ProgressBar value={qi} max={questions.length} color={cc}/>
      <div style={{background:C.card,border:`1px solid ${cc}33`,borderRadius:16,padding:18,boxShadow:`0 0 20px ${cc}12`}}>
        <p style={{color:C.white,fontSize:17,fontWeight:800,lineHeight:1.4,margin:"0 0 8px"}}>{q.q}</p>
        <p style={{color:C.gray,fontSize:13,margin:0,lineHeight:1.5}}>{q.sub}</p>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:9}}>
        {q.opts.map((opt,i)=>{
          const isS=sel===i;const oc=[C.green,C.teal,C.yellow,C.red][i];
          return(
            <button key={i} onClick={()=>choose(i,opt)} style={{display:"flex",alignItems:"center",gap:12,padding:"13px 15px",background:isS?`${oc}22`:C.surface,border:`2px solid ${isS?oc:C.border}`,borderRadius:13,textAlign:"left",boxShadow:isS?`0 0 18px ${oc}44`:"none"}}
              onMouseEnter={e=>{if(!isS){e.currentTarget.style.border=`2px solid ${oc}55`;e.currentTarget.style.background=`${oc}0d`;}}}
              onMouseLeave={e=>{if(!isS){e.currentTarget.style.border=`2px solid ${C.border}`;e.currentTarget.style.background=C.surface;}}}>
              <div style={{width:30,height:30,borderRadius:8,flexShrink:0,background:isS?oc:`${oc}22`,border:`2px solid ${oc}`,display:"flex",alignItems:"center",justifyContent:"center",color:isS?"#000":oc,fontWeight:900,fontSize:13}}>
                {isS?"✓":String.fromCharCode(65+i)}
              </div>
              <span style={{color:isS?C.white:C.grayLt,fontWeight:isS?700:500,fontSize:14,lineHeight:1.4}}>{opt.t}</span>
              {isS&&<span style={{marginLeft:"auto",color:oc,fontSize:11,fontWeight:700,flexShrink:0}}>{opt.risk===0?"✅ seguro":`⚠️ +${opt.risk}%`}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function M1Result({answers,score,risk,playerName,onNext,questions}){
  const prof=getRiskProfile(risk);
  const [phase,setPhase]=useState(0);
  useEffect(()=>{SFX.levelUp();const t1=setTimeout(()=>setPhase(1),800);const t2=setTimeout(()=>setPhase(2),2000);return()=>{clearTimeout(t1);clearTimeout(t2);};},[]);
  const qs=questions||QUIZ_QUESTIONS_BANK.slice(0,10);
  const worst=answers.map((a,i)=>({q:qs[i],a,risk:a?.risk||0})).filter(x=>x.q).sort((x,y)=>y.risk-x.risk).slice(0,3);
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease"}}>
      <div style={{textAlign:"center",background:`${prof.color}11`,border:`1px solid ${prof.color}33`,borderRadius:20,padding:"24px 16px",boxShadow:`0 0 40px ${prof.color}18`}}>
        <div style={{fontSize:64,marginBottom:8}}>{prof.emoji}</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:44,color:prof.rankColor,filter:`drop-shadow(0 0 12px ${prof.rankColor})`,lineHeight:1}}>{prof.rank}</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:20,color:prof.color,letterSpacing:2,margin:"8px 0"}}>{prof.title}</div>
        <p style={{color:C.grayLt,fontSize:14,lineHeight:1.6,margin:0}}>{prof.desc}</p>
      </div>
      {phase>=1&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,animation:"popIn .4s ease"}}>
          <div style={{background:C.card,border:`1px solid ${C.green}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"}}>
            <div style={{color:C.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6}}>PONTUAÇÃO</div>
            <div style={{fontFamily:"Impact,sans-serif",fontSize:48,color:score>=70?C.green:score>=50?C.yellow:C.red,lineHeight:1,filter:`drop-shadow(0 0 8px ${score>=70?C.green:score>=50?C.yellow:C.red})`}}><CountUp target={score}/></div>
            <div style={{color:C.gray,fontSize:12}}>de 100 pts</div>
          </div>
          <div style={{background:C.card,border:`1px solid ${prof.color}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"}}>
            <div style={{color:C.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6}}>RISCO DE HAS</div>
            <div style={{fontFamily:"Impact,sans-serif",fontSize:48,color:prof.color,lineHeight:1,filter:`drop-shadow(0 0 8px ${prof.color})`}}><CountUp target={risk} suffix="%"/></div>
            <div style={{color:C.gray,fontSize:12}}>probabilidade</div>
          </div>
        </div>
      )}
      {phase>=2&&(
        <>
          <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:16,animation:"fadeUp .4s ease"}}>
            <div style={{color:C.gray,fontSize:11,fontWeight:700,letterSpacing:2,marginBottom:12}}>📊 MAIORES RISCOS</div>
            {worst.map(({q,a,risk:r})=>(
              <div key={q.id} style={{marginBottom:10}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                  <span style={{color:C.grayLt,fontSize:13}}>{q.cat}</span>
                  <span style={{color:r>15?C.red:C.yellow,fontWeight:700,fontSize:13}}>+{r}%</span>
                </div>
                <ProgressBar value={r} max={30} color={r>15?C.red:C.yellow}/>
              </div>
            ))}
          </div>
          <div style={{background:`${prof.color}11`,border:`1px solid ${prof.color}33`,borderRadius:14,padding:14}}>
            <div style={{color:prof.color,fontWeight:800,fontSize:13,marginBottom:6}}>💡 O que fazer agora:</div>
            <p style={{color:C.grayLt,fontSize:14,margin:0,lineHeight:1.6}}>{prof.tip}</p>
          </div>
          <UnlockCard mod={2} icon="🔓" title="MÓDULO 2 DESBLOQUEADO!" body="Agora mapeie sua família e descubra o risco genético que você carrega!" color={C.amber}>
            <Btn onClick={onNext} color={C.amber} size="lg" style={{width:"100%",color:"#000"}}>🧬 MISSÃO FAMÍLIA →</Btn>
          </UnlockCard>
        </>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MÓDULO 2 SCREENS (compacto)
// ═══════════════════════════════════════════════════════════════════════════════
function initMembers(){return FAM_DEFS.map(d=>({id:d.id,factors:[],age:null,deceased:false,visited:false}));}

function M2Selector({members,onEdit,onFinish}){
  const configured=members.filter(m=>m.visited).length;
  const withFactors=members.filter(m=>m.factors&&m.factors.length>0).length;
  const pts=Math.min(60,configured*10)+Math.min(40,withFactors*8);
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:16,animation:"fadeUp .4s ease"}}>
      <div style={{display:"flex",alignItems:"center",gap:14}}>
        <ModuleArt mod={2} size={72} color={C.amber}/>
        <div>
          <Tag label="Módulo 2" color={C.amber}/>
          <div style={{fontFamily:"Impact,sans-serif",fontSize:22,color:C.white,letterSpacing:2,marginTop:6}}>MISSÃO FAMÍLIA</div>
          <div style={{color:C.gray,fontSize:13,marginTop:4}}>Selecione um familiar para informar os fatores de saúde dele</div>
        </div>
      </div>
      {configured>0&&(
        <div style={{background:`${C.amber}11`,border:`1px solid ${C.amber}44`,borderRadius:12,padding:"10px 14px",display:"flex",alignItems:"center",gap:10}}>
          <span style={{fontSize:22}}>✅</span>
          <div style={{flex:1}}>
            <div style={{color:C.white,fontWeight:800,fontSize:14}}>{configured} de {FAM_DEFS.length} familiares configurados</div>
            <div style={{color:C.gray,fontSize:12}}>Pontuação atual de explorador</div>
          </div>
          <span style={{fontFamily:"Impact,sans-serif",fontSize:20,color:C.yellow}}>+{pts} pts</span>
        </div>
      )}
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {FAM_DEFS.map(def=>{
          const m=members.find(f=>f.id===def.id);
          const hasFactors=m?.factors&&m.factors.length>0;
          const risk=hasFactors?classifyMember(m.factors,m.age||50):null;
          return(
            <button key={def.id} onClick={()=>onEdit(def.id)}
              style={{display:"flex",alignItems:"center",gap:14,padding:"14px 16px",background:m?.visited?`${C.amber}11`:C.surface,border:`2px solid ${m?.visited?C.amber+"55":C.border}`,borderRadius:14,textAlign:"left",boxShadow:m?.visited?`0 0 12px ${C.amber}22`:"none"}}>
              <span style={{fontSize:32,flexShrink:0}}>{def.icon}</span>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontWeight:800,fontSize:16,color:C.white}}>{def.label}</div>
                <div style={{fontSize:12,color:C.gray,marginTop:2}}>
                  {hasFactors
                    ?<span style={{color:risk.color}}>{risk.label} risco · {m.factors.length} fator{m.factors.length>1?"es":""}</span>
                    :m?.visited?"Sem fatores registrados":"Toque para configurar"}
                </div>
              </div>
              {hasFactors&&<RiskBadge color={risk.color} label={risk.score+"%"}/>}
              <span style={{color:C.amber,fontSize:20,flexShrink:0}}>{m?.visited?"✏️":"›"}</span>
            </button>
          );
        })}
      </div>
      <Btn onClick={onFinish} disabled={configured===0} color={C.amber} size="lg" style={{width:"100%",color:"#000"}}>
        🏁 FINALIZAR MÓDULO 2
      </Btn>
    </div>
  );
}

function M2Detail({member,memberDef,onSave,onBack}){
  const [factors,setFactors]=useState(member.factors||[]);
  const [age,setAge]=useState(member.age||"");
  const [deceased,setDeceased]=useState(member.deceased||false);
  const toggle=id=>setFactors(p=>p.includes(id)?p.filter(x=>x!==id):[...p,id]);
  const risk=classifyMember(factors,parseInt(age)||50);
  const cats=[
    {label:"🩺 Condições",ids:["hypertension","diabetes","dyslipidemia","kidneyDisease"]},
    {label:"💔 Eventos CV",ids:["heartAttack","stroke","heartFailure","earlyCAD"]},
    {label:"🚩 Comportamentais",ids:["smoking","obesity","sedentary","alcoholism"]},
  ];
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"slideIn .35s ease"}}>
      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
        <button onClick={onBack} style={{background:"transparent",border:`1px solid ${C.border}`,borderRadius:8,padding:"4px 10px",color:C.gray,fontSize:12}}>← Voltar</button>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:12}}>
        <span style={{fontSize:44}}>{memberDef.icon}</span>
        <div>
          <div style={{fontFamily:"Impact,sans-serif",fontSize:22,color:C.white,letterSpacing:2}}>{memberDef.label.toUpperCase()}</div>
          <div style={{color:C.gray,fontSize:12}}>Peso genético: <strong style={{color:C.amber}}>×{memberDef.gw}</strong></div>
        </div>
      </div>
      <div style={{display:"flex",gap:10}}>
        <label style={{flex:1,color:C.gray,fontSize:13}}>Idade
          <input type="number" value={age} onChange={e=>setAge(e.target.value)} placeholder="Ex: 52" min="1" max="110"
            style={{display:"block",width:"100%",marginTop:5,padding:"9px 11px",background:C.surface,border:`1px solid ${C.borderHi}`,borderRadius:9,color:C.white,fontSize:15,outline:"none"}}/>
        </label>
        <div style={{flex:1}}>
          <div style={{color:C.gray,fontSize:13,marginBottom:5}}>Status</div>
          <button onClick={()=>setDeceased(d=>!d)} style={{width:"100%",padding:"9px 11px",background:deceased?`${C.red}22`:C.surface,border:`1px solid ${deceased?C.red+"66":C.borderHi}`,borderRadius:9,color:deceased?C.red:C.gray,fontWeight:700,fontSize:13}}>{deceased?"💀 Falecido":"❤️ Vivo"}</button>
        </div>
      </div>
      <div style={{background:`${risk.color}11`,border:`1px solid ${risk.color}33`,borderRadius:13,padding:"11px 14px",display:"flex",alignItems:"center",gap:12}}>
        <div style={{textAlign:"center",flexShrink:0}}>
          <div style={{color:C.gray,fontSize:10,fontWeight:700}}>RISCO CV</div>
          <div style={{fontFamily:"Impact,sans-serif",fontSize:28,color:risk.color,filter:`drop-shadow(0 0 6px ${risk.color})`}}>{risk.score}%</div>
          <RiskBadge color={risk.color} label={risk.label}/>
        </div>
        <p style={{color:C.grayLt,fontSize:13,lineHeight:1.6,margin:0}}>{factors.length===0?"Marque os fatores para calcular.":`${factors.length} fator${factors.length>1?"es":""} identificado${factors.length>1?"s":""}.`}</p>
      </div>
      {cats.map(cat=>(
        <div key={cat.label}>
          <div style={{color:C.grayLt,fontSize:13,fontWeight:700,marginBottom:7}}>{cat.label}</div>
          <div style={{display:"flex",flexDirection:"column",gap:6}}>
            {cat.ids.map(fid=>{
              const f=FAM_FACTORS.find(r=>r.id===fid);const sel=factors.includes(fid);
              return(
                <button key={fid} onClick={()=>toggle(fid)} style={{display:"flex",alignItems:"center",gap:11,padding:"9px 13px",background:sel?`${C.redL}15`:C.surface,border:`1.5px solid ${sel?C.redL+"66":C.border}`,borderRadius:10,textAlign:"left",boxShadow:sel?`0 0 12px ${C.redL}22`:"none"}}
                  onMouseEnter={e=>{if(!sel)e.currentTarget.style.border=`1.5px solid ${C.borderHi}`;}}
                  onMouseLeave={e=>{if(!sel)e.currentTarget.style.border=`1.5px solid ${C.border}`;}}>
                  <span style={{fontSize:18,flexShrink:0}}>{f.icon}</span>
                  <span style={{color:sel?C.white:C.grayLt,fontWeight:sel?700:500,fontSize:14,flex:1}}>{f.label}</span>
                  <span style={{color:C.grayDk,fontSize:11}}>+{f.weight}</span>
                  {sel&&<span style={{color:C.redL,fontSize:14}}>✓</span>}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <Btn onClick={()=>onSave({...member,factors,age:parseInt(age)||50,deceased,visited:true})} color={risk.level==="muito_alto"||risk.level==="alto"?C.orange:C.green} size="lg" style={{width:"100%",color:"#000"}}>
        💾 SALVAR E VOLTAR À LISTA
      </Btn>
    </div>
  );
}

function M2Tree({members,onEdit,onFinish,playerRisk,extraMembers}){
  const added=members.filter(m=>m.visited);
  const inh=calcInheritedRisk(added);
  const exp=calcExplorerScore(added,(extraMembers||[]).length);
  const rc=inh>60?C.red:inh>40?C.orange:inh>20?C.yellow:C.green;
  const total=Math.min(100,Math.round(playerRisk*.5+inh*.5));
  const tc=total>50?C.red:total>30?C.orange:total>15?C.yellow:C.green;
  const sides={paterno:members.filter(m=>FAM_DEFS.find(f=>f.id===m.id)?.side==="paterno"),materno:members.filter(m=>FAM_DEFS.find(f=>f.id===m.id)?.side==="materno"),direto:members.filter(m=>FAM_DEFS.find(f=>f.id===m.id)?.side==="direto")};
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:16,animation:"fadeUp .4s ease"}}>
      <div><Tag label="Árvore Familiar" color={C.amber}/><div style={{fontFamily:"Impact,sans-serif",fontSize:20,color:C.white,letterSpacing:2,marginTop:6}}>MAPA CARDIOVASCULAR</div></div>
      <div style={{background:`${rc}11`,border:`1px solid ${rc}33`,borderRadius:16,padding:18,boxShadow:`0 0 24px ${rc}15`}}>
        <div style={{color:C.gray,fontSize:11,fontWeight:700,letterSpacing:2,marginBottom:12}}>RISCO GENÉTICO HERDADO</div>
        <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:12}}>
          <div style={{fontFamily:"Impact,sans-serif",fontSize:52,color:rc,filter:`drop-shadow(0 0 10px ${rc})`,flexShrink:0}}><CountUp target={inh} suffix="%"/></div>
          <div style={{flex:1}}>
            <div style={{color:C.grayLt,fontSize:12,marginBottom:4}}>Risco pessoal: <strong style={{color:C.teal}}>{playerRisk}%</strong></div>
            <ProgressBar value={playerRisk} max={100} color={C.teal} h={5}/>
            <div style={{color:C.grayLt,fontSize:12,margin:"8px 0 4px"}}>Risco combinado: <strong style={{color:tc}}>{total}%</strong></div>
            <ProgressBar value={total} max={100} color={tc} h={7}/>
          </div>
        </div>
        <p style={{color:C.grayLt,fontSize:13,lineHeight:1.6,margin:0}}>{inh>60?"🚨 Alto risco genético. Consulte um médico para triagem precoce.":inh>40?"⚠️ Risco familiar elevado. Monitoramento regular essencial.":inh>20?"📊 Risco moderado. Hábitos saudáveis podem quebrar esse ciclo.":"✅ Bom perfil familiar! Continue monitorando."}</p>
      </div>
      <div style={{background:C.surface,border:`1px solid ${C.yellow}33`,borderRadius:13,padding:"12px 14px",display:"flex",alignItems:"center",gap:12}}>
        <span style={{fontSize:28}}>🏅</span>
        <div style={{flex:1}}><div style={{color:C.white,fontWeight:800,fontSize:14}}>Pontuação de Explorador</div><div style={{color:C.gray,fontSize:12}}>{added.length+((extraMembers||[]).length)} mapeados</div></div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:28,color:C.yellow,filter:`drop-shadow(0 0 8px ${C.yellow})`}}>{exp}</div>
      </div>
      {[{key:"paterno",label:"👨 Lado Paterno",color:C.navy},{key:"materno",label:"👩 Lado Materno",color:C.purple},{key:"direto",label:"👫 1º Grau",color:C.teal}].map(({key,label,color})=>sides[key].length>0&&(
        <div key={key}>
          <div style={{color:C.grayLt,fontSize:13,fontWeight:700,marginBottom:7}}>{label}</div>
          <div style={{display:"flex",flexDirection:"column",gap:7}}>
            {sides[key].map(m=>{const def=FAM_DEFS.find(f=>f.id===m.id);const risk=classifyMember(m.factors,m.age||50);const hf=m.factors&&m.factors.length>0;
              return(
                <div key={m.id} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 13px",background:hf?`${risk.color}0d`:C.surface,border:`1px solid ${hf?risk.color+"44":C.border}`,borderRadius:11}}>
                  <span style={{fontSize:24,flexShrink:0}}>{def.icon}</span>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{color:C.white,fontWeight:700,fontSize:13}}>{def.label} {m.deceased?"💀":""} {m.age?`· ${m.age}a`:""}</div>
                    <div style={{color:C.gray,fontSize:11}}>{hf?m.factors.map(fid=>FAM_FACTORS.find(r=>r.id===fid)?.icon).join(" "):"Sem fatores"}</div>
                  </div>
                  {hf?<RiskBadge color={risk.color} label={risk.label}/>:<Tag label="Sem dados" color={C.grayDk}/>}
                  <button onClick={()=>onEdit(m.id)} style={{background:"transparent",border:`1px solid ${C.borderHi}`,borderRadius:7,padding:"3px 9px",color:C.gray,fontSize:12}}>✏️</button>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      <UnlockCard mod={3} icon="🔓" title="MÓDULO 3 DESBLOQUEADO!" body="Hora de lutar contra a hipertensão! Prove que sabe como se prevenir." color={C.green}>
        <Btn onClick={onFinish} color={C.green} size="lg" style={{width:"100%",color:"#000"}}>🛡️ BATALHA DA PREVENÇÃO →</Btn>
      </UnlockCard>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MÓDULO 3 — BATALHA DA PREVENÇÃO (screens)
// ═══════════════════════════════════════════════════════════════════════════════

function M3Intro({playerRisk,onStart}){
  return(
    <div style={{padding:"20px 16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"}}>
      <div style={{textAlign:"center"}}>
        <div style={{display:"flex",justifyContent:"center",marginBottom:12,animation:"float 2s ease infinite"}}>
          <ModuleArt mod={3} size={160} color={C.green}/>
        </div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:34,letterSpacing:4,background:`linear-gradient(135deg,${C.green},${C.teal})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",lineHeight:1}}>BATALHA DA</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:34,letterSpacing:4,color:C.white}}>PREVENÇÃO</div>
        <div style={{color:C.gray,fontSize:14,marginTop:8}}>Módulo 3 · O mais desafiador</div>
      </div>
      <div style={{background:`${C.green}11`,border:`1px solid ${C.green}33`,borderRadius:16,padding:18}}>
        <div style={{color:C.green,fontSize:13,fontWeight:800,letterSpacing:2,marginBottom:10}}>⚔️ COMO FUNCIONA</div>
        {[["🃏","Monte um plano com cartas","Escolha 1 ação, 1 frequência e 1 motivo. Sem precisar escrever."],["🎯","Cartas boas somam pontos","Quanto mais coerente o plano, maior a pontuação."],["⚡","Combos multiplicam pontos","Planos completos e fortes acumulam combo."],["🤝","Desbloqueie Aliados","Algumas cartas chamam aliados especiais para sua missão."]].map(([ic,t,d])=>(
          <div key={t} style={{display:"flex",gap:12,marginBottom:10,alignItems:"flex-start"}}>
            <span style={{fontSize:20,flexShrink:0,marginTop:1}}>{ic}</span>
            <div><div style={{color:C.white,fontWeight:700,fontSize:14}}>{t}</div><div style={{color:C.gray,fontSize:12,lineHeight:1.5}}>{d}</div></div>
          </div>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
        {[["🎯","7 Desafios","crescentes"],["🤝","6 Aliados","desbloqueáveis"],["🏆","200+ pts","possíveis"]].map(([ic,v,l])=>(
          <div key={v} style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:12,padding:"12px 8px",textAlign:"center"}}>
            <div style={{fontSize:22}}>{ic}</div>
            <div style={{color:C.white,fontWeight:800,fontSize:14}}>{v}</div>
            <div style={{color:C.grayDk,fontSize:11}}>{l}</div>
          </div>
        ))}
      </div>
      <Btn onClick={onStart} color={C.green} size="lg" style={{width:"100%",color:"#000",fontSize:18}}>⚔️ INICIAR BATALHA →</Btn>
    </div>
  );
}

const M3_PLAN_DECKS={
  1:{
    action:[
      {label:"Caminhar, dançar ou jogar esporte",detail:"Movimento aeróbico no dia a dia",ok:true,bonus:true},
      {label:"Fazer só alongamento sentado",detail:"Ajuda o corpo, mas não basta para pressão",ok:false},
      {label:"Trocar toda atividade por descanso",detail:"Descanso é bom, sedentarismo não",ok:false},
    ],
    frequency:[
      {label:"30 min por dia, 5 dias/semana",detail:"Meta simples e forte",ok:true,bonus:true},
      {label:"1 vez por mês",detail:"Muito pouco para proteger vasos",ok:false},
      {label:"Só quando lembrar",detail:"Sem rotina, efeito cai",ok:false},
    ],
    reason:[
      {label:"Ajuda coração, vasos e controle de peso",detail:"Prevenção completa",ok:true,bonus:true},
      {label:"Porque cansa menos que estudar",detail:"Motivo não conecta com saúde",ok:false},
      {label:"Porque aumenta pressão para treinar melhor",detail:"Ideia perigosa",ok:false},
    ],
  },
  2:{
    action:[
      {label:"Comer mais frutas, verduras e comida de verdade",detail:"Base alimentar protetora",ok:true,bonus:true},
      {label:"Trocar água por refrigerante diet",detail:"Não resolve sódio nem hábito",ok:false},
      {label:"Pular refeições para compensar",detail:"Pode piorar escolhas depois",ok:false},
    ],
    frequency:[
      {label:"Na maioria das refeições",detail:"Rotina vence exceção",ok:true,bonus:true},
      {label:"Só depois de passar mal",detail:"Prevenção vem antes",ok:false},
      {label:"Uma semana por ano",detail:"Efeito não sustenta",ok:false},
    ],
    reason:[
      {label:"Menos sódio e mais potássio protegem vasos",detail:"Conexão direta com pressão",ok:true,bonus:true},
      {label:"Porque sal sempre dá energia",detail:"Sal em excesso aumenta risco",ok:false},
      {label:"Porque ultraprocessado é sempre leve",detail:"Pode ter muito sódio escondido",ok:false},
    ],
  },
  3:{
    action:[
      {label:"Criar rotina de sono e reduzir tela à noite",detail:"Sono mais estável",ok:true,bonus:true},
      {label:"Virar noite para terminar tudo",detail:"Aumenta estresse fisiológico",ok:false},
      {label:"Tomar energético para aguentar",detail:"Pode subir batimentos e pressão",ok:false},
    ],
    frequency:[
      {label:"Todo dia de escola",detail:"Consistência ajuda corpo",ok:true,bonus:true},
      {label:"Só no domingo à noite",detail:"Pouco para regular sono",ok:false},
      {label:"Depois da meia-noite",detail:"Tarde demais para muita gente",ok:false},
    ],
    reason:[
      {label:"Menos estresse ajuda o corpo a regular pressão",detail:"Cortisol menor, vasos mais tranquilos",ok:true,bonus:true},
      {label:"Porque dormir pouco não muda nada",detail:"Sono ruim mexe com pressão",ok:false},
      {label:"Porque ansiedade sempre passa sozinha",detail:"Às vezes precisa apoio e cuidado",ok:false},
    ],
  },
  4:{
    action:[
      {label:"Evitar cigarro, álcool, energético e anabolizante",detail:"Vilões cardiovasculares",ok:true,bonus:true},
      {label:"Usar estimulante para render mais",detail:"Pode acelerar coração e pressão",ok:false},
      {label:"Fumar só quando estiver estressado",detail:"Cigarro contrai vasos",ok:false},
    ],
    frequency:[
      {label:"Evitar sempre que possível",detail:"Proteção contínua",ok:true,bonus:true},
      {label:"Só evitar antes de medir pressão",detail:"Risco acontece no dia a dia",ok:false},
      {label:"Usar em semana de prova",detail:"Estresse + estimulante não combina",ok:false},
    ],
    reason:[
      {label:"Essas substâncias podem contrair vasos e subir pressão",detail:"Explicação correta",ok:true,bonus:true},
      {label:"Porque deixam a pressão mais saudável",detail:"Errado e perigoso",ok:false},
      {label:"Porque só fazem mal em adultos",detail:"Adolescente também sofre efeito",ok:false},
    ],
  },
  5:{
    action:[
      {label:"Chamar família, médico, nutricionista e professor",detail:"Rede de apoio real",ok:true,bonus:true},
      {label:"Resolver tudo sozinho",detail:"Saúde precisa rede",ok:false},
      {label:"Seguir dica aleatória da internet",detail:"Pode ter informação errada",ok:false},
    ],
    frequency:[
      {label:"Quando surgir dúvida ou risco",detail:"Pedir ajuda cedo",ok:true,bonus:true},
      {label:"Só em emergência grave",detail:"Prevenção precisa chegar antes",ok:false},
      {label:"Nunca falar sobre isso",detail:"Silêncio atrasa cuidado",ok:false},
    ],
    reason:[
      {label:"Apoio torna mudança mais fácil e segura",detail:"Ninguém cuida sozinho",ok:true,bonus:true},
      {label:"Porque profissional complica tudo",detail:"Profissional orienta com segurança",ok:false},
      {label:"Porque família não influencia hábitos",detail:"Casa influencia muito",ok:false},
    ],
  },
  6:{
    action:[
      {label:"Medir pressão e anotar resultado",detail:"Monitoramento simples",ok:true,bonus:true},
      {label:"Adivinhar pela dor de cabeça",detail:"Hipertensão pode não dar sintoma",ok:false},
      {label:"Tomar remédio de outra pessoa",detail:"Perigoso sem orientação",ok:false},
    ],
    frequency:[
      {label:"Pelo menos 1x por ano ou quando houver alerta",detail:"Acompanhamento preventivo",ok:true,bonus:true},
      {label:"Só quando desmaiar",detail:"Tarde demais",ok:false},
      {label:"Nunca, se estiver se sentindo bem",detail:"Pressão alta pode ser silenciosa",ok:false},
    ],
    reason:[
      {label:"Medir descobre risco antes de virar problema",detail:"Diagnóstico depende de medida",ok:true,bonus:true},
      {label:"Porque sintoma sempre avisa antes",detail:"Nem sempre avisa",ok:false},
      {label:"Porque aparelho substitui consulta",detail:"Medição ajuda, consulta orienta",ok:false},
    ],
  },
  7:{
    action:[
      {label:"Explicar em casa, escola ou redes com fonte confiável",detail:"Informação vira proteção",ok:true,bonus:true},
      {label:"Assustar todo mundo com fake news",detail:"Medo não educa",ok:false},
      {label:"Receitar remédio para amigos",detail:"Só profissional pode orientar remédio",ok:false},
    ],
    frequency:[
      {label:"Quando aprender algo útil ou ver risco",detail:"Compartilhar no momento certo",ok:true,bonus:true},
      {label:"Só depois de alguém passar mal",detail:"Prevenção chega antes",ok:false},
      {label:"Nunca tocar no assunto",detail:"Silêncio mantém risco escondido",ok:false},
    ],
    reason:[
      {label:"Conhecimento ajuda pessoas a medir e buscar cuidado",detail:"Educação salva tempo",ok:true,bonus:true},
      {label:"Porque hipertensão é assunto só de idoso",detail:"Tema vale para família toda",ok:false},
      {label:"Porque curtida importa mais que cuidado",detail:"Objetivo é saúde real",ok:false},
    ],
  },
  8:{
    action:[
      {label:"Recusar anabolizante e buscar orientação profissional",detail:"Sem ciclo informal",ok:true,bonus:true},
      {label:"Aceitar 'só um ciclo curto'",detail:"Mesmo curto pode subir pressão",ok:false},
      {label:"Comprar bomba por indicação de amigo",detail:"Sem receita = alto risco",ok:false},
    ],
    frequency:[
      {label:"Nunca usar sem médico",detail:"Regra de ouro",ok:true,bonus:true},
      {label:"Usar só antes de campeonato",detail:"Atalho perigoso",ok:false},
      {label:"Usar quando a academia pressionar",detail:"Pressão social ≠ indicação clínica",ok:false},
    ],
    reason:[
      {label:"Anabolizante pode elevar PA e sobrecarregar o coração",detail:"Risco cardiovascular real",ok:true,bonus:true},
      {label:"Porque deixa a pressão mais estável",detail:"Falso e perigoso",ok:false},
      {label:"Porque só faz mal depois dos 40",detail:"Adolescente também sofre efeito",ok:false},
    ],
  },
  9:{
    action:[
      {label:"Trocar energético por água e dormir melhor",detail:"Menos cafeína, mais recuperação",ok:true,bonus:true},
      {label:"Dobrar o energético na semana de prova",detail:"Dispara batimentos e pressão",ok:false},
      {label:"Misturar energético com treino pesado",detail:"Combinação de risco",ok:false},
    ],
    frequency:[
      {label:"Evitar no dia a dia; no máximo raro",detail:"Limite claro",ok:true,bonus:true},
      {label:"Todo dia antes da escola",detail:"Estimulante virando rotina",ok:false},
      {label:"Sempre que sentir sono",detail:"Sono se resolve dormindo",ok:false},
    ],
    reason:[
      {label:"Cafeína em excesso eleva frequência cardíaca e PA",detail:"Fisiologia correta",ok:true,bonus:true},
      {label:"Porque energético hidrata melhor que água",detail:"Falso",ok:false},
      {label:"Porque adolescente tolera qualquer dose",detail:"Não tolera sem risco",ok:false},
    ],
  },
  10:{
    action:[
      {label:"Ler rótulo e trocar tempero pronto por ervas",detail:"Menos sódio oculto",ok:true,bonus:true},
      {label:"Trocar sal por shoyu à vontade",detail:"Shoyu também tem sódio alto",ok:false},
      {label:"Comer miojo todo dia sem o caldo",detail:"Ainda é ultraprocessado frequente",ok:false},
    ],
    frequency:[
      {label:"Na maioria das compras e refeições",detail:"Hábito sustentável",ok:true,bonus:true},
      {label:"Só quando o médico brigar",detail:"Prevenção chega tarde",ok:false},
      {label:"Nunca olhar rótulo",detail:"Sódio passa batido",ok:false},
    ],
    reason:[
      {label:"Sódio escondido eleva pressão sem você perceber",detail:"Conexão correta",ok:true,bonus:true},
      {label:"Porque só o saleiro importa",detail:"Industrializados pesam mais",ok:false},
      {label:"Porque adolescente não sente efeito do sal",detail:"Efeito acumula cedo",ok:false},
    ],
  },
  11:{
    action:[
      {label:"Pausar a cada hora, beber água e alongar",detail:"Quebra sedentarismo",ok:true,bonus:true},
      {label:"Jogar 6h seguidas sem levantar",detail:"Tela + imobilidade",ok:false},
      {label:"Virar a noite na ranked",detail:"Sono e pressão sofrem",ok:false},
    ],
    frequency:[
      {label:"Em toda sessão longa de tela",detail:"Regra prática",ok:true,bonus:true},
      {label:"Só quando der dor de cabeça",detail:"Tarde demais",ok:false},
      {label:"Nunca preciso pausar",detail:"Corpo precisa de movimento",ok:false},
    ],
    reason:[
      {label:"Pausas reduzem tensão, sedentarismo e risco",detail:"Motivo certo",ok:true,bonus:true},
      {label:"Porque ficar sentado treina o coração",detail:"Falso",ok:false},
      {label:"Porque jogo substitui exercício",detail:"Não substitui",ok:false},
    ],
  },
  12:{
    action:[
      {label:"Conversar com adulto de confiança e pedir apoio",detail:"Rede emocional protege",ok:true,bonus:true},
      {label:"Guardar tudo e se isolar",detail:"Estresse cronifica",ok:false},
      {label:"Usar estimulante para 'agitar e esquecer'",detail:"Piora ansiedade e PA",ok:false},
    ],
    frequency:[
      {label:"Sempre que o estresse pesar",detail:"Pedir ajuda cedo",ok:true,bonus:true},
      {label:"Só depois de crise forte",detail:"Prevenção emocional também conta",ok:false},
      {label:"Nunca falar de sentimento",detail:"Silêncio aumenta carga",ok:false},
    ],
    reason:[
      {label:"Estresse crônico eleva cortisol e pressão",detail:"Elo mente-coração",ok:true,bonus:true},
      {label:"Porque saúde mental não mexe com pressão",detail:"Mexe sim",ok:false},
      {label:"Porque aguentar sozinho fortalece o coração",detail:"Isolamento não é força",ok:false},
    ],
  },
  13:{
    action:[
      {label:"Ir à UBS medir pressão e levar a família",detail:"Cuidado gratuito e acessível",ok:true,bonus:true},
      {label:"Só ir ao hospital em emergência",detail:"Perde chance de prevenção",ok:false},
      {label:"Ignorar porque 'posto é só para doente'",detail:"UBS também previne",ok:false},
    ],
    frequency:[
      {label:"Pelo menos 1x ao ano ou com sintomas/alerta",detail:"Rotina preventiva",ok:true,bonus:true},
      {label:"Nunca, se estiver se sentindo bem",detail:"HAS pode ser silenciosa",ok:false},
      {label:"Só quando alguém da casa desmaiar",detail:"Tarde demais",ok:false},
    ],
    reason:[
      {label:"Medir cedo descobre risco e abre acompanhamento",detail:"SUS como aliado",ok:true,bonus:true},
      {label:"Porque UBS não mede pressão",detail:"Mede sim, de graça",ok:false},
      {label:"Porque só particular serve",detail:"SUS cobre prevenção básica",ok:false},
    ],
  },
  14:{
    action:[
      {label:"Treinar com progressão, sono e sem atalho químico",detail:"Ganho sustentável",ok:true,bonus:true},
      {label:"Acelerar resultado com anabolizante",detail:"Atalho de alto risco",ok:false},
      {label:"Treinar em jejum extremo + pré-treino forte",detail:"Estresse metabólico + estimulante",ok:false},
    ],
    frequency:[
      {label:"3–5 sessões/semana com descanso",detail:"Frequência saudável",ok:true,bonus:true},
      {label:"Todo dia sem descanso",detail:"Overtraining e estresse",ok:false},
      {label:"Só quando quiser 'secar rápido'",detail:"Sem consistência",ok:false},
    ],
    reason:[
      {label:"Treino + recuperação protege coração sem substâncias perigosas",detail:"Fórmula correta",ok:true,bonus:true},
      {label:"Porque atalho químico é mais seguro que treino longo",detail:"Falso",ok:false},
      {label:"Porque descanso atrapalha resultado",detail:"Descanso faz parte do treino",ok:false},
    ],
  },
};

const PLAN_GROUPS=[
  {id:"action",title:"1. Ação",icon:"⚡"},
  {id:"frequency",title:"2. Frequência",icon:"⏱️"},
  {id:"reason",title:"3. Motivo",icon:"🧠"},
];

function getPlanDeck(challenge){
  return M3_PLAN_DECKS[challenge.id]||M3_PLAN_DECKS[1];
}

// Challenge card com cartas de plano
function M3Challenge({challenge,onSubmit,challengeIndex,totalChallenges,unlockedAllies,combo}){
  const [selected,setSelected]=useState({});
  const [submitted,setSubmitted]=useState(false);
  const [result,setResult]=useState(null);const [shake,setShake]=useState(false);
  const [miss,setMiss]=useState("");
  const deck=getPlanDeck(challenge);

  const handleSubmit=()=>{
    if(submitted)return;
    const cards=PLAN_GROUPS.map(g=>selected[g.id]).filter(Boolean);
    if(cards.length<PLAN_GROUPS.length){setMiss("Escolha 1 carta de cada linha para montar seu plano.");SFX.wrong();setShake(true);setTimeout(()=>setShake(false),600);return;}
    const correctCards=cards.filter(c=>c.ok);
    const bonusCards=cards.filter(c=>c.bonus);
    const hit=correctCards.length>=2;
    if(!hit){setMiss("Plano fraco. Troque cartas até ter pelo menos 2 escolhas que protegem a pressão.");SFX.wrong();setShake(true);setTimeout(()=>setShake(false),600);return;}
    const text=`Eu faria: ${selected.action.label}. Frequência: ${selected.frequency.label}. Motivo: ${selected.reason.label}.`;
    const found=correctCards.map(c=>c.label);
    const bonus=bonusCards.length===PLAN_GROUPS.length?bonusCards.map(c=>c.label):[];
    const newAllies=checkAllies(text);
    const basePoints=Math.round(challenge.points*(correctCards.length/PLAN_GROUPS.length));
    const bonusPoints=bonus.length>0?challenge.bonusPoints:0;
    const comboMultiplier=combo>=3?1.5:combo>=2?1.25:1;
    const total=Math.round((basePoints+bonusPoints)*comboMultiplier);
    setResult({hit,found,bonus,newAllies,total,basePoints,bonusPoints,comboMultiplier,text,cards,correctCount:correctCards.length});
    if(comboMultiplier>=1.5)SFX.combo();else SFX.correct();
    setSubmitted(true);
    setMiss("");
  };

  const complete=PLAN_GROUPS.every(g=>selected[g.id]);

  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"slideIn .35s ease"}}>
      {/* Header */}
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <Tag label={challenge.category} color={challenge.categoryColor}/>
        <span style={{color:C.gray,fontSize:13,marginLeft:"auto"}}>{challengeIndex+1}/{totalChallenges}</span>
        {combo>=2&&<span style={{background:`${C.orange}22`,color:C.orange,border:`1px solid ${C.orange}44`,borderRadius:20,padding:"2px 10px",fontSize:12,fontWeight:800,animation:"float 1s ease infinite"}}>×{combo} COMBO!</span>}
      </div>
      <ProgressBar value={challengeIndex} max={totalChallenges} color={challenge.categoryColor}/>

      {/* Aliados desbloqueados */}
      {unlockedAllies.length>0&&(
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
          {unlockedAllies.map(aid=>{const a=ALLIES.find(x=>x.id===aid);return a?(
            <div key={aid} style={{background:`${a.color}22`,border:`1px solid ${a.color}44`,borderRadius:10,padding:"5px 10px",display:"flex",alignItems:"center",gap:6,animation:"popIn .3s ease"}}>
              <span style={{fontSize:16}}>{a.icon}</span>
              <span style={{color:a.color,fontSize:12,fontWeight:700}}>{a.name}</span>
            </div>
          ):null;})}
        </div>
      )}

      {/* Question card */}
      <div style={{background:C.card,border:`1px solid ${challenge.categoryColor}33`,borderRadius:16,padding:18,boxShadow:`0 0 24px ${challenge.categoryColor}10`}}>
        <div style={{fontSize:40,marginBottom:8}}>{challenge.icon}</div>
        <p style={{color:C.white,fontSize:17,fontWeight:800,lineHeight:1.4,margin:"0 0 8px"}}>{challenge.question}</p>
        <p style={{color:C.gray,fontSize:13,margin:0,lineHeight:1.5}}>{challenge.subtitle}</p>
      </div>

      {/* Plan cards */}
      {!submitted?(
        <div style={{animation:shake?"shake .5s ease":"none"}}>
          <div style={{color:C.gray,fontSize:12,marginBottom:10,display:"flex",justifyContent:"space-between",gap:10}}>
            <span>Monte seu plano: 1 ação + 1 frequência + 1 motivo</span>
            <span style={{color:complete?C.green:C.grayDk}}>{Object.keys(selected).length}/3 cartas</span>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:12}}>
            {PLAN_GROUPS.map(group=>(
              <div key={group.id} style={{background:C.surface,border:`1px solid ${challenge.categoryColor}22`,borderRadius:14,padding:12}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:9}}>
                  <span style={{fontSize:17}}>{group.icon}</span>
                  <span style={{color:challenge.categoryColor,fontWeight:900,fontSize:12,letterSpacing:1.5}}>{group.title}</span>
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:8}}>
                  {deck[group.id].map(card=>{
                    const isSelected=selected[group.id]?.label===card.label;
                    return(
                      <button key={card.label} onClick={()=>{SFX.click();setSelected(p=>({...p,[group.id]:card}));setMiss("");}}
                        style={{width:"100%",display:"flex",alignItems:"flex-start",gap:10,padding:"10px 11px",background:isSelected?`${challenge.categoryColor}22`:C.card,border:`2px solid ${isSelected?challenge.categoryColor:C.border}`,borderRadius:12,textAlign:"left",boxShadow:isSelected?`0 0 14px ${challenge.categoryColor}33`:"none"}}>
                        <span style={{width:24,height:24,borderRadius:7,background:isSelected?challenge.categoryColor:`${challenge.categoryColor}18`,border:`1px solid ${challenge.categoryColor}66`,color:isSelected?"#000":challenge.categoryColor,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,flexShrink:0}}>
                          {isSelected?"✓":"+"}
                        </span>
                        <span>
                          <span style={{display:"block",color:isSelected?C.white:C.grayLt,fontSize:13,fontWeight:800,lineHeight:1.35}}>{card.label}</span>
                          <span style={{display:"block",color:C.gray,fontSize:11,lineHeight:1.35,marginTop:2}}>{card.detail}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          {miss&&<div style={{marginTop:10,background:`${C.red}12`,border:`1px solid ${C.red}44`,borderRadius:10,padding:"8px 10px",color:C.red,fontSize:12,fontWeight:800}}>{miss}</div>}
          <div style={{display:"flex",gap:10,marginTop:10,alignItems:"center"}}>
            <div style={{flex:1,height:4,background:C.border,borderRadius:99,overflow:"hidden"}}>
              <div style={{width:`${(Object.keys(selected).length/3)*100}%`,height:"100%",background:complete?challenge.categoryColor:C.grayDk,borderRadius:99,transition:"width .3s"}}/>
            </div>
            <Btn onClick={handleSubmit} disabled={!complete} color={challenge.categoryColor} size="lg" style={{color:"#000",minWidth:140}}>
              MONTAR ⚡
            </Btn>
          </div>
        </div>
      ):(
        <div style={{display:"flex",flexDirection:"column",gap:12,animation:"popIn .4s ease"}}>
          {/* Result */}
          <div style={{background:result?.hit?`${C.green}15`:`${C.red}15`,border:`2px solid ${result?.hit?C.green:C.red}55`,borderRadius:16,padding:18}}>
            <div style={{fontFamily:"Impact,sans-serif",fontSize:28,color:result?.hit?C.green:C.red,marginBottom:8,filter:`drop-shadow(0 0 8px ${result?.hit?C.green:C.red})`}}>
              {result?.hit?"✅ ACERTOU!":"❌ TENTE NOVAMENTE"}
            </div>
            {result?.hit&&(
              <>
                <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:10}}>
                  {result.found.map(kw=>(
                    <span key={kw} style={{background:`${C.green}22`,color:C.green,border:`1px solid ${C.green}55`,borderRadius:20,padding:"3px 10px",fontSize:12,fontWeight:700,animation:"popIn .3s ease"}}>✓ {kw}</span>
                  ))}
                  {result.bonus.length>0&&<span style={{background:`${C.yellow}22`,color:C.yellow,border:`1px solid ${C.yellow}55`,borderRadius:20,padding:"3px 10px",fontSize:12,fontWeight:700,animation:"popIn .3s ease"}}>⭐ plano perfeito</span>}
                </div>
                <div style={{background:C.surface,borderRadius:10,padding:"10px 12px",marginBottom:10}}>
                  <div style={{color:C.gray,fontSize:11,fontWeight:800,letterSpacing:1,marginBottom:5}}>SEU PLANO</div>
                  <p style={{color:C.grayLt,fontSize:13,lineHeight:1.6,margin:0}}>{result.text}</p>
                </div>
                <div style={{display:"flex",gap:10,flexWrap:"wrap",marginBottom:10}}>
                  <div style={{color:C.grayLt,fontSize:13}}>Base: <strong style={{color:C.white}}>+{result.basePoints}</strong></div>
                  {result.bonus.length>0&&<div style={{color:C.yellow,fontSize:13}}>Bônus: <strong>+{result.bonusPoints}</strong></div>}
                  {result.comboMultiplier>1&&<div style={{color:C.orange,fontSize:13}}>Combo ×{result.comboMultiplier}: <strong>×{result.comboMultiplier}</strong></div>}
                  <div style={{fontFamily:"Impact,sans-serif",fontSize:18,color:C.yellow,marginLeft:"auto"}}>= +{result.total} pts!</div>
                </div>
                {result.newAllies.length>0&&(
                  <div style={{borderTop:`1px solid ${C.border}`,paddingTop:10,marginTop:6}}>
                    {result.newAllies.map(aid=>{const a=ALLIES.find(x=>x.id===aid);return a?(
                      <div key={aid} style={{display:"flex",gap:10,alignItems:"center",animation:"popIn .4s ease"}}>
                        <span style={{fontSize:28}}>{a.icon}</span>
                        <div><div style={{color:a.color,fontWeight:800,fontSize:14}}>🔓 {a.name} desbloqueado!</div><div style={{color:C.gray,fontSize:12}}>{a.power}</div></div>
                      </div>
                    ):null;})}
                  </div>
                )}
                {result.bonus.length>0&&<p style={{color:C.yellow,fontSize:13,margin:"8px 0 0",fontWeight:700}}>{challenge.perfect}</p>}
              </>
            )}
          </div>
          {/* Educational tip */}
          <div style={{background:C.surface,borderLeft:`4px solid ${challenge.categoryColor}`,borderRadius:"0 12px 12px 0",padding:"12px 14px"}}>
            <p style={{color:C.grayLt,fontSize:13,lineHeight:1.7,margin:0}}>{challenge.tip}</p>
          </div>
          <Btn onClick={()=>onSubmit({text:result?.text||"",found:result?.found||[],bonus:result?.bonus||[],newAllies:result?.newAllies||[],total:result?.total||0,hit:result?.hit||false})}
            color={challenge.categoryColor} size="lg" style={{width:"100%",color:"#000"}}>
            {challengeIndex<totalChallenges-1?"PRÓXIMA PERGUNTA →":"🏁 FINALIZAR MÓDULO 3"}
          </Btn>
        </div>
      )}
    </div>
  );
}

// Compilado de respostas
function M3Compendium({responses,onBack}){
  const [open,setOpen]=useState(null);
  const allFound=[...new Set(responses.flatMap(r=>r.found||[]))];
  const allAllies=[...new Set(responses.flatMap(r=>r.newAllies||[]))];
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:16,animation:"fadeUp .4s ease"}}>
      <div><Tag label="Compêndio" color={C.teal}/><div style={{fontFamily:"Impact,sans-serif",fontSize:20,color:C.white,letterSpacing:2,marginTop:6}}>SUAS RESPOSTAS</div></div>

      {/* Palavras encontradas */}
      <div style={{background:C.surface,border:`1px solid ${C.green}33`,borderRadius:14,padding:16}}>
        <div style={{color:C.green,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:10}}>🃏 CARTAS-CHAVE ESCOLHIDAS ({allFound.length})</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
          {allFound.length>0?allFound.map(kw=>(
            <span key={kw} style={{background:`${C.green}22`,color:C.green,border:`1px solid ${C.green}44`,borderRadius:20,padding:"3px 10px",fontSize:12,fontWeight:700}}>{kw}</span>
          )):<span style={{color:C.grayDk,fontSize:13}}>Nenhuma carta-chave registrada.</span>}
        </div>
      </div>

      {/* Aliados */}
      {allAllies.length>0&&(
        <div style={{background:C.surface,border:`1px solid ${C.amber}33`,borderRadius:14,padding:16}}>
          <div style={{color:C.amber,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:10}}>🤝 ALIADOS DESBLOQUEADOS ({allAllies.length})</div>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {allAllies.map(aid=>{const a=ALLIES.find(x=>x.id===aid);return a?(
              <div key={aid} style={{display:"flex",gap:12,alignItems:"center",padding:"8px 12px",background:`${a.color}11`,border:`1px solid ${a.color}33`,borderRadius:10}}>
                <span style={{fontSize:24}}>{a.icon}</span>
                <div><div style={{color:a.color,fontWeight:800,fontSize:14}}>{a.name}</div><div style={{color:C.gray,fontSize:12}}>{a.desc}</div></div>
              </div>
            ):null;})}
          </div>
        </div>
      )}

      {/* Per-question */}
      {PREVENTION_CHALLENGES.map((ch,i)=>{
        const r=responses[i];const answered=r&&r.hit;
        return(
          <div key={ch.id}>
            <button onClick={()=>setOpen(open===i?null:i)} style={{width:"100%",display:"flex",alignItems:"center",gap:12,padding:"14px 16px",background:answered?`${ch.categoryColor}15`:C.surface,border:`1px solid ${answered?ch.categoryColor+"44":C.border}`,borderRadius:open===i?"14px 14px 0 0":14,textAlign:"left"}}>
              <span style={{fontSize:24}}>{ch.icon}</span>
              <div style={{flex:1}}>
                <div style={{color:answered?C.white:C.grayLt,fontWeight:700,fontSize:14}}>{ch.category}</div>
                <div style={{color:C.gray,fontSize:12}}>{ch.question.substring(0,55)}...</div>
              </div>
              {answered?<Tag label={`+${r.total} pts`} color={ch.categoryColor}/>:<Tag label="Não respondido" color={C.grayDk}/>}
              <span style={{color:C.gray,fontSize:18}}>{open===i?"−":"+"}</span>
            </button>
            {open===i&&(
              <div style={{background:C.surface,border:`1px solid ${ch.categoryColor}33`,borderTop:"none",borderRadius:"0 0 14px 14px",padding:"14px 16px"}}>
                {r?.text&&<p style={{color:C.grayLt,fontSize:13,lineHeight:1.7,margin:"0 0 10px",fontStyle:"italic"}}>"{r.text}"</p>}
                <p style={{color:C.grayLt,fontSize:13,lineHeight:1.7,margin:0}}>{ch.tip}</p>
              </div>
            )}
          </div>
        );
      })}
      <Btn onClick={onBack} color={C.teal} outline size="lg" style={{width:"100%"}}>← VOLTAR AO RESULTADO</Btn>
    </div>
  );
}

function M3Result({responses,score,prevScore,playerName,familyRisk,personalRisk,unlockedAllies,onRestart,onCompendium,onNext}){
  const [phase,setPhase]=useState(0);
  useEffect(()=>{SFX.levelUp();const t1=setTimeout(()=>setPhase(1),800);const t2=setTimeout(()=>setPhase(2),2000);return()=>{clearTimeout(t1);clearTimeout(t2);};},[]);

  const prevPoints=responses.filter(r=>r&&r.hit).reduce((s,r)=>s+(r.total||0),0);
  const totalScore=Math.min(300,prevScore+prevPoints+score);
  const hitCount=responses.filter(r=>r&&r.hit).length;
  const totalAllies=[...new Set(responses.flatMap(r=>r?.newAllies||[]))];

  const grade=hitCount>=6?"S":hitCount>=5?"A":hitCount>=4?"B":hitCount>=3?"C":"D";
  const gradeColor=grade==="S"?C.green:grade==="A"?C.teal:grade==="B"?C.yellow:grade==="C"?C.orange:C.red;

  // Ranking simulado
  const lb=[
    {name:"PreventMaster",pts:280,grade:"S",avatar:"🦸"},{name:"CardioHero",pts:255,grade:"S",avatar:"💪"},
    {name:"FitGuardian",pts:230,grade:"A",avatar:"⚔️"},{name:"HealthPro",pts:205,grade:"A",avatar:"🌟"},
    {name:"SportKing",pts:175,grade:"B",avatar:"🏋️"},{name:playerName||"Você",pts:totalScore,grade,avatar:"⭐",isPlayer:true},
  ].sort((a,b)=>b.pts-a.pts);
  const playerRankPos=lb.findIndex(e=>e.isPlayer)+1;

  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease"}}>
      {/* Hero */}
      <div style={{textAlign:"center",background:`${gradeColor}11`,border:`1px solid ${gradeColor}33`,borderRadius:20,padding:"24px 16px",boxShadow:`0 0 40px ${gradeColor}18`}}>
        <div style={{display:"flex",justifyContent:"center",marginBottom:10}}>
          <ModuleArt mod={3} size={110} color={C.green}/>
        </div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:56,color:gradeColor,filter:`drop-shadow(0 0 14px ${gradeColor})`,lineHeight:1}}>{grade}</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:20,color:C.white,letterSpacing:2,margin:"10px 0 6px"}}>
          {hitCount>=6?"MESTRE DA PREVENÇÃO":hitCount>=4?"GUARDIÃO DA SAÚDE":hitCount>=2?"APRENDIZ CONSCIENTE":"INICIANTE"}
        </div>
        <div style={{color:C.gray,fontSize:14}}>{hitCount}/{responses.length||PREVENTION_CHALLENGES.length} desafios acertados</div>
      </div>

      {phase>=1&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,animation:"popIn .4s ease"}}>
          <div style={{background:C.card,border:`1px solid ${C.yellow}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"}}>
            <div style={{color:C.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6}}>PONTOS TOTAIS</div>
            <div style={{fontFamily:"Impact,sans-serif",fontSize:44,color:C.yellow,lineHeight:1,filter:`drop-shadow(0 0 8px ${C.yellow})`}}><CountUp target={totalScore}/></div>
            <div style={{color:C.gray,fontSize:12}}>3 módulos</div>
          </div>
          <div style={{background:C.card,border:`1px solid ${gradeColor}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"}}>
            <div style={{color:C.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6}}>DESAFIOS</div>
            <div style={{fontFamily:"Impact,sans-serif",fontSize:44,color:gradeColor,lineHeight:1,filter:`drop-shadow(0 0 8px ${gradeColor})`}}><CountUp target={hitCount}/><span style={{fontSize:24,color:C.gray}}>/{responses.length||PREVENTION_CHALLENGES.length}</span></div>
            <div style={{color:C.gray,fontSize:12}}>acertados</div>
          </div>
        </div>
      )}

      {phase>=2&&(
        <>
          {/* Aliados desbloqueados */}
          {totalAllies.length>0&&(
            <div style={{background:C.surface,border:`1px solid ${C.amber}33`,borderRadius:14,padding:16,animation:"fadeUp .4s ease"}}>
              <div style={{color:C.amber,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:10}}>🤝 ALIADOS CONQUISTADOS ({totalAllies.length}/{ALLIES.length})</div>
              <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                {ALLIES.map(a=>{
                  const owned=totalAllies.includes(a.id);
                  return(
                    <div key={a.id} style={{display:"flex",alignItems:"center",gap:6,padding:"6px 12px",background:owned?`${a.color}22`:C.surface,border:`1px solid ${owned?a.color+"55":C.border}`,borderRadius:10,opacity:owned?1:.4}}>
                      <span style={{fontSize:20}}>{a.icon}</span>
                      <span style={{color:owned?a.color:C.gray,fontWeight:700,fontSize:12}}>{a.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Ranking */}
          <div style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:14,padding:16,animation:"fadeUp .4s ease"}}>
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
              <span style={{fontSize:22}}>🏆</span>
              <div style={{fontFamily:"Impact,sans-serif",fontSize:18,color:C.yellow,letterSpacing:2}}>RANKING FINAL</div>
              <Tag label={`#${playerRankPos}`} color={C.yellow}/>
            </div>
            {lb.map((entry,i)=>(
              <div key={entry.name+i} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 11px",background:entry.isPlayer?`${C.yellow}11`:"transparent",border:`1px solid ${entry.isPlayer?C.yellow+"44":"transparent"}`,borderRadius:10,marginBottom:5}}>
                <span style={{width:26,textAlign:"center",fontSize:i<3?18:13,color:i>=3?C.grayDk:undefined}}>{["🥇","🥈","🥉"][i]||`#${i+1}`}</span>
                <span style={{fontSize:20}}>{entry.avatar}</span>
                <span style={{flex:1,color:entry.isPlayer?C.white:C.grayLt,fontWeight:entry.isPlayer?800:500,fontSize:14}}>{entry.name}{entry.isPlayer?" 👈":""}</span>
                <span style={{fontFamily:"Impact,sans-serif",fontSize:20,color:C.yellow}}>{entry.pts}</span>
                <RiskBadge color={entry.grade==="S"?C.green:entry.grade==="A"?C.teal:entry.grade==="B"?C.yellow:C.orange} label={entry.grade}/>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div style={{background:C.surface,borderLeft:`4px solid ${C.teal}`,borderRadius:"0 14px 14px 0",padding:"14px 16px",animation:"fadeUp .4s ease"}}>
            <div style={{color:C.teal,fontSize:13,fontWeight:800,marginBottom:6}}>💡 Conclusão clínica</div>
            <p style={{color:C.grayLt,fontSize:13,lineHeight:1.7,margin:0}}>
              Prevenção da hipertensão começa nos hábitos — exercício, alimentação, sono e gestão do estresse.
              Seus aliados: médico, nutricionista, educador físico, família e <strong style={{color:C.white}}>você mesmo</strong>.
              Com consciência e ação, o risco cardiovascular pode ser cortado pela metade.
            </p>
          </div>

          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            <UnlockCard mod={4} icon="🔓" title="MÓDULO 4 DESBLOQUEADO!" body="Agora caçe os sintomas reais da hipertensão severa." color={C.red}>
              <Btn onClick={onNext} color={C.red} size="lg" style={{width:"100%"}}>🔍 MÓDULO 4 — CAÇADOR DE SINTOMAS →</Btn>
            </UnlockCard>
          </div>
          <p style={{color:C.grayDk,fontSize:11,textAlign:"center"}}>⚕️ SBC 2020 · AHA Pediatric Hypertension · WHO Prevention Guidelines</p>
        </>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MÓDULO 4 — CAÇADOR DE SINTOMAS
// ═══════════════════════════════════════════════════════════════════════════════
const M4_SYMPTOMS=[
  // 5 sintomas reais da hipertensão severa
  {id:1,text:"Dor de cabeça intensa na nuca",emoji:"🤕",real:true,tip:"Clássico da hipertensão severa — costuma piorar de manhã ao acordar"},
  {id:2,text:"Tontura e vertigem",emoji:"😵",real:true,tip:"O fluxo sanguíneo elevado afeta o equilíbrio e o ouvido interno"},
  {id:3,text:"Visão turva ou embaçada",emoji:"👁️",real:true,tip:"Os vasos da retina sofrem com a pressão — pode causar dano permanente"},
  {id:4,text:"Sangramento nasal",emoji:"🩸",real:true,tip:"Vasos frágeis no nariz rompem facilmente sob pressão elevada"},
  {id:5,text:"Falta de ar repentina",emoji:"😮‍💨",real:true,tip:"O coração sobrecarregado compromete a oxigenação do sangue"},
  // Distratores (não são sintomas típicos de hipertensão)
  {id:6,text:"Dor ou aperto no peito",emoji:"💔",real:false,tip:"Aperto no peito é sinal cardíaco geral — isolado não indica hipertensão"},
  {id:7,text:"Zumbido no ouvido",emoji:"👂",real:false,tip:"Pode ocorrer em outras condições; não é sinal específico de pressão alta"},
  {id:8,text:"Palpitações / coração acelerado",emoji:"💓",real:false,tip:"Palpitações têm muitas causas — ansiedade, café, arritmia"},
  {id:9,text:"Cansaço e fadiga extrema",emoji:"😴",real:false,tip:"Fadiga é inespecífica — pode ser anemia, estresse, má alimentação"},
  {id:10,text:"Rosto vermelho e quente",emoji:"🥵",real:false,tip:"Pode ser calor, vergonha ou bebida — não é diagnóstico de pressão alta"},
  {id:11,text:"Tosse seca persistente",emoji:"🤧",real:false,tip:"Típico de infecções respiratórias ou certos remédios — não da pressão"},
  {id:12,text:"Coceira intensa na pele",emoji:"🦟",real:false,tip:"Relacionado a alergias ou condições dermatológicas, não cardiovascular"},
  {id:13,text:"Dor de garganta",emoji:"😤",real:false,tip:"Sinal de infecção viral ou bacteriana — sem relação com pressão arterial"},
  {id:14,text:"Febre alta",emoji:"🌡️",real:false,tip:"A hipertensão não causa febre — febre é sinal de infecção"},
  {id:15,text:"Dor forte nos joelhos",emoji:"🦵",real:false,tip:"Articulações — área de ortopedia, não cardiologia"},
];

function shuffleArr(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

function M4Intro({onStart}){
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"}}>
      <div style={{textAlign:"center",background:`${C.red}11`,border:`1px solid ${C.red}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 50px ${C.red}15`}}>
        <div style={{display:"flex",justifyContent:"center",marginBottom:14,animation:"float 3s ease infinite"}}>
          <ModuleArt mod={4} size={150} color={C.red}/>
        </div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:C.red,marginBottom:8}}>MÓDULO 4</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:32,color:C.white,lineHeight:1.1,marginBottom:12}}>CAÇADOR DE SINTOMAS</div>
        <p style={{color:C.grayLt,fontSize:14,lineHeight:1.7}}>
          A hipertensão é chamada de <strong style={{color:C.yellow}}>"assassina silenciosa"</strong> — mas quando a pressão está <em>muito</em> alta, o corpo dá sinais de socorro.<br/><br/>
          Você consegue identificar quais são os verdadeiros sintomas?
        </p>
      </div>
      <div style={{background:C.card,borderRadius:14,padding:16,border:`1px solid ${C.border}`}}>
        <div style={{color:C.amber,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:12}}>📋 COMO JOGAR</div>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {[
            ["🎯","Escolha exatamente 5 sintomas da hipertensão severa entre as 15 opções"],
            ["✅","Acerte um sintoma real: +16 pontos"],
            ["❌","Marque um que não é sintoma: −8 pontos"],
            ["🏆","Acerte todos os 5 sem errar: badge especial!"],
          ].map(([ic,tx])=>(
            <div key={tx} style={{display:"flex",alignItems:"flex-start",gap:10}}>
              <span style={{fontSize:18,flexShrink:0}}>{ic}</span>
              <span style={{color:C.grayLt,fontSize:13,lineHeight:1.5}}>{tx}</span>
            </div>
          ))}
        </div>
      </div>
      <Btn onClick={onStart} color={C.red} size="lg" style={{width:"100%"}}>🔍 COMEÇAR A CAÇADA</Btn>
    </div>
  );
}

function M4Game({onFinish}){
  const symptoms=useRef(shuffleArr(M4_SYMPTOMS)).current;
  const [selected,setSelected]=useState(new Set());
  const [submitted,setSubmitted]=useState(false);

  const MAX_SEL=5;
  const toggle=(id)=>{if(submitted)return;setSelected(p=>{const n=new Set(p);if(n.has(id)){n.delete(id);SFX.click();return n;}if(n.size>=MAX_SEL)return p;SFX.click();n.add(id);return n;});};

  const realSymptoms=M4_SYMPTOMS.filter(s=>s.real);
  const correctHits=submitted?realSymptoms.filter(s=>selected.has(s.id)).length:0;
  const wrongHits=submitted?M4_SYMPTOMS.filter(s=>!s.real&&selected.has(s.id)).length:0;
  const score=submitted?Math.max(0,correctHits*16-wrongHits*8):0;
  const perfect=correctHits===5&&wrongHits===0;

  const getCardSt=(s)=>{
    const isSel=selected.has(s.id);
    if(!submitted) return{bg:isSel?`${C.red}22`:C.card,bd:`2px solid ${isSel?C.red:C.border}`,transform:isSel?"scale(1.02)":"scale(1)",shadow:isSel?`0 0 16px ${C.red}40`:"none"};
    if(isSel&&s.real)  return{bg:`${C.green}22`,bd:`2px solid ${C.green}`,transform:"scale(1)",shadow:`0 0 12px ${C.green}30`};
    if(isSel&&!s.real) return{bg:`${C.red}22`,bd:`2px solid ${C.red}`,transform:"scale(1)",shadow:`0 0 12px ${C.red}30`};
    if(!isSel&&s.real) return{bg:`${C.yellow}11`,bd:`2px dashed ${C.yellow}66`,transform:"scale(1)",shadow:"none"};
    return{bg:C.card,bd:`2px solid ${C.border}`,transform:"scale(1)",shadow:"none"};
  };

  const tipSymptoms=submitted
    ?M4_SYMPTOMS.filter(s=>(selected.has(s.id)&&!s.real)||(!selected.has(s.id)&&s.real)).slice(0,8)
    :[];

  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"fadeUp .4s ease"}}>
      <div style={{textAlign:"center"}}>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:22,color:C.red,letterSpacing:2}}>🔍 CAÇADOR DE SINTOMAS</div>
        <div style={{color:C.gray,fontSize:13,marginTop:4}}>
          {submitted
            ?`${correctHits} de 5 sintomas encontrados · ${wrongHits} erro${wrongHits!==1?"s":""}`
            :`${selected.size}/5 selecionados — escolha exatamente 5 sintomas da hipertensão severa`}
        </div>
      </div>

      {submitted&&(
        <div style={{textAlign:"center",background:perfect?`${C.green}15`:`${C.amber}11`,border:`1px solid ${perfect?C.green:C.amber}44`,borderRadius:16,padding:"16px 12px",animation:"popIn .4s ease"}}>
          <div style={{fontSize:44,marginBottom:4}}>{perfect?"🏆":correctHits>=4?"🥇":correctHits>=3?"🥈":"🥉"}</div>
          <div style={{fontFamily:"Impact,sans-serif",fontSize:40,color:perfect?C.green:C.amber,filter:`drop-shadow(0 0 10px ${perfect?C.green:C.amber})`}}>{score} <span style={{fontSize:18,color:C.gray}}>pts</span></div>
          {perfect&&<div style={{color:C.green,fontSize:13,fontWeight:700,marginTop:4}}>🎉 PERFEITO! Todos os sintomas encontrados!</div>}
        </div>
      )}

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
        {symptoms.map(s=>{
          const isSel=selected.has(s.id);
          const cs=getCardSt(s);
          return(
            <button key={s.id} onClick={()=>toggle(s.id)}
              style={{background:cs.bg,border:cs.bd,transform:cs.transform,boxShadow:cs.shadow,borderRadius:14,padding:"12px 8px",display:"flex",flexDirection:"column",alignItems:"center",gap:5,cursor:submitted?"default":"pointer",transition:"all .18s",minHeight:86,color:C.white,animation:submitted&&isSel?(s.real?"correctPop .42s ease":"wrongBuzz .42s ease"):"none"}}>
              <span style={{fontSize:26}}>{s.emoji}</span>
              <span style={{fontSize:10,fontWeight:700,textAlign:"center",lineHeight:1.3}}>{s.text}</span>
              {submitted&&(
                <span style={{fontSize:9,fontWeight:800,color:isSel&&s.real?C.green:isSel&&!s.real?C.red:!isSel&&s.real?C.yellow:C.gray}}>
                  {isSel&&s.real?"✓ CERTO":isSel&&!s.real?"✗ ERRADO":!isSel&&s.real?"← PERDEU":""}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {submitted&&tipSymptoms.length>0&&(
        <div style={{display:"flex",flexDirection:"column",gap:8,animation:"fadeUp .4s ease"}}>
          <div style={{color:C.teal,fontSize:11,fontWeight:800,letterSpacing:2}}>💡 APRENDA COM OS ERROS</div>
          {tipSymptoms.map(s=>(
            <div key={s.id} style={{background:C.card,borderLeft:`3px solid ${s.real?C.yellow:C.red}`,borderRadius:"0 10px 10px 0",padding:"10px 12px"}}>
              <div style={{fontSize:11,fontWeight:700,color:s.real?C.yellow:C.red,marginBottom:3}}>{s.emoji} {s.text} {s.real?"(é sintoma)":"(não é sintoma)"}</div>
              <div style={{fontSize:12,color:C.grayLt}}>{s.tip}</div>
            </div>
          ))}
        </div>
      )}

      {!submitted?(
        <Btn onClick={()=>{if(selected.size===MAX_SEL){const rh=M4_SYMPTOMS.filter(s=>s.real&&selected.has(s.id)).length;const wh=M4_SYMPTOMS.filter(s=>!s.real&&selected.has(s.id)).length;if(rh===5&&wh===0)SFX.levelUp();else if(rh>wh)SFX.correct();else SFX.wrong();setSubmitted(true);}}} color={C.red} size="lg" style={{width:"100%",opacity:selected.size<MAX_SEL?.4:1}}>
          ⚡ VERIFICAR RESPOSTAS {selected.size<MAX_SEL?`(${MAX_SEL-selected.size} restantes)`:"→"}
        </Btn>
      ):(
        <Btn onClick={()=>onFinish(score,perfect)} color={C.green} size="lg" style={{width:"100%",color:"#000"}}>
          CONTINUAR → RESULTADO FINAL
        </Btn>
      )}
    </div>
  );
}

function M4Result({score,perfect,totalScore,playerName,onNext,onRestart}){
  const [phase,setPhase]=useState(0);
  useEffect(()=>{if(perfect)SFX.combo();else SFX.levelUp();const t1=setTimeout(()=>setPhase(1),600),t2=setTimeout(()=>setPhase(2),1400);return()=>{clearTimeout(t1);clearTimeout(t2);};},[]);
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease"}}>
      <div style={{textAlign:"center",background:`${C.red}11`,border:`1px solid ${C.red}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 40px ${C.red}18`}}>
        <div style={{display:"flex",justifyContent:"center",marginBottom:10}}>
          <ModuleArt mod={4} size={110} color={C.red}/>
        </div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:C.red,marginBottom:6}}>JORNADA COMPLETA</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:28,color:C.white,lineHeight:1.1,marginBottom:8}}>
          {perfect?"EXPERT EM SINTOMAS!":"INVESTIGAÇÃO CONCLUÍDA"}
        </div>
        <p style={{color:C.grayLt,fontSize:13,lineHeight:1.6}}>
          Você completou todos os 4 módulos do <strong style={{color:C.white}}>Pressão Quest</strong>!<br/>
          Agora você sabe identificar riscos, histórico familiar, hábitos de prevenção e sintomas da hipertensão.
        </p>
      </div>
      {phase>=1&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,animation:"popIn .4s ease"}}>
          <div style={{background:C.card,border:`1px solid ${C.yellow}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"}}>
            <div style={{color:C.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6}}>PONTUAÇÃO TOTAL</div>
            <div style={{fontFamily:"Impact,sans-serif",fontSize:40,color:C.yellow,lineHeight:1}}><CountUp target={totalScore}/></div>
            <div style={{color:C.gray,fontSize:12}}>4 módulos</div>
          </div>
          <div style={{background:C.card,border:`1px solid ${C.purple}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"}}>
            <div style={{color:C.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6}}>MÓDULO 4</div>
            <div style={{fontFamily:"Impact,sans-serif",fontSize:40,color:C.purple,lineHeight:1}}><CountUp target={score}/></div>
            <div style={{color:C.gray,fontSize:12}}>pts sintomas</div>
          </div>
        </div>
      )}
      {phase>=2&&(
        <div style={{background:C.surface,borderLeft:`4px solid ${C.red}`,borderRadius:"0 14px 14px 0",padding:"14px 16px",animation:"fadeUp .4s ease"}}>
          <div style={{color:C.red,fontSize:13,fontWeight:800,marginBottom:6}}>⚕️ Mensagem final</div>
          <p style={{color:C.grayLt,fontSize:13,lineHeight:1.7,margin:0}}>
            A hipertensão afeta <strong style={{color:C.white}}>1 em cada 3 adultos</strong> no Brasil — e muitos não sabem que têm.
            Meça sua pressão regularmente e, se notar esses sintomas, <strong style={{color:C.yellow}}>procure ajuda imediatamente</strong>.
          </p>
        </div>
      )}
      <UnlockCard mod={5} icon="🔓" title="MÓDULO 5 DESBLOQUEADO!" body="Histórias reais sorteadas. Suas decisões determinam o que acontece." color={C.orange}>
        <Btn onClick={onNext} color={C.orange} size="lg" style={{width:"100%"}}>⚠️ MÓDULO 5 — CONSEQUÊNCIAS →</Btn>
      </UnlockCard>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MÓDULO 5 — CONSEQUÊNCIAS (SIMULAÇÃO NARRATIVA)
// ═══════════════════════════════════════════════════════════════════════════════
// Banco de cenários M5 — 10 casos, 3 sorteados por jogo
const M5_SCENARIOS_BANK=[
  {id:"avc",icon:"🧠",title:"AVC",color:C.red,
   intro:"João, 45 anos. Pressão 180/110 mmHg há meses sem tratamento. Hoje tudo muda.",
   steps:[
     {sit:"João acorda com fraqueza no lado direito do corpo e fala embaralhada.",
      choices:[
        {t:"Deitar e esperar passar",dmg:40,ok:false,fb:"❌ Cada minuto sem atendimento destrói neurônios. João perdeu função permanentemente."},
        {t:"Tomar analgésico e observar",dmg:25,ok:false,fb:"⚠️ Analgésico não trata AVC. O atraso agravou o dano cerebral."},
        {t:"Ligar SAMU (192) agora",dmg:0,ok:true,fb:"✅ O SAMU iniciou tratamento no caminho. Neurônios foram salvos."}]},
     {sit:"No hospital, o médico pergunta quando os sintomas começaram exatamente.",
      choices:[
        {t:"\"Não sei ao certo…\"",dmg:30,ok:false,fb:"❌ Sem horário exato, o trombolítico não pode ser usado. Tratamento limitado."},
        {t:"\"Vi no relógio — faz 2 horas\"",dmg:0,ok:true,fb:"✅ O trombolítico age até 4,5h. Saber o horário salvou João da paralisia permanente."},
        {t:"\"É desde ontem\"",dmg:40,ok:false,fb:"❌ Com mais de 4,5h, o trombolítico é perigoso. João ficou com sequelas graves."}]}],
   lesson:"A HAS é responsável por 70% dos AVCs no Brasil. Controlar a PA reduz o risco em 41%."},
  {id:"infarto",icon:"💔",title:"Infarto",color:C.red,
   intro:"Ana, 52 anos. Hipertensa sem controle há 10 anos. Sente dor intensa no peito irradiando para o braço.",
   steps:[
     {sit:"Ana sente dor no peito, suor frio e náusea. PA: 200/120 mmHg.",
      choices:[
        {t:"\"É estresse, vou respirar fundo\"",dmg:35,ok:false,fb:"❌ Ignorar infarto pode ser fatal. A dor isquêmica não passa sozinha."},
        {t:"Pedir carona para o hospital",dmg:15,ok:false,fb:"⚠️ Melhor que esperar, mas o SAMU tem desfibrilador e começa o tratamento antes."},
        {t:"Ligar 192 e mastigar AAS disponível",dmg:0,ok:true,fb:"✅ AAS inibe o coágulo. SAMU reduz o tempo até reperfusão. Ana sobreviveu!"}]},
     {sit:"No hospital, a família precisa autorizar cateterismo de urgência.",
      choices:[
        {t:"Pedir segunda opinião antes",dmg:30,ok:false,fb:"❌ Cada minuto = músculo cardíaco morto. 'Tempo é músculo'."},
        {t:"Autorizar imediatamente",dmg:0,ok:true,fb:"✅ Cateterismo em < 90 minutos salvou o coração de Ana."},
        {t:"Aguardar médico de confiança chegar",dmg:40,ok:false,fb:"❌ A espera custou músculo cardíaco permanente."}]}],
   lesson:"Hipertensos têm 3× mais risco de infarto. Controlar a PA reduz o risco em 25%."},
  {id:"renal",icon:"🫘",title:"Insuf. Renal",color:C.orange,
   intro:"Pedro, 38 anos. Hipertenso sem medicação regular por 15 anos. Creatinina: 4.2 mg/dL (normal: até 1.2).",
   steps:[
     {sit:"Pedro tem apenas 20% de função renal. Médico prescreveu medicação e dieta.",
      choices:[
        {t:"Tomar remédio só quando sentir mal",dmg:40,ok:false,fb:"❌ HAS destrói os rins silenciosamente. Sem medicação contínua, o dano acelera."},
        {t:"Seguir medicação + dieta rigorosa",dmg:0,ok:true,fb:"✅ Controle rigoroso pode estabilizar a função renal e adiar a diálise."},
        {t:"Beber mais água para 'lavar os rins'",dmg:20,ok:false,fb:"❌ Com insuficiência avançada, mais água sobrecarrega os rins doentes."}]},
     {sit:"Médico sugere preparo de fístula (acesso preventivo para diálise). Pedro resiste.",
      choices:[
        {t:"Recusar — tenho certeza que não vou precisar",dmg:35,ok:false,fb:"❌ Sem fístula pronta, diálise de emergência é mais arriscada."},
        {t:"Aceitar e manter tratamento rigoroso",dmg:0,ok:true,fb:"✅ Preparar acesso não é desistir. É estar pronto. Decisão sábia."},
        {t:"Pesquisar remédios naturais online",dmg:30,ok:false,fb:"❌ Sem evidência e potencialmente nefrotóxicos. Situação piorou."}]}],
   lesson:"HAS é a 2ª causa de insuficiência renal no Brasil. Controle precoce pode evitar a diálise."},
  {id:"jovem_hta",icon:"🧑‍⚕️",title:"Hipertensão Jovem",color:C.amber,
   intro:"Bia, 16 anos. Na triagem escolar, PA: 155/100 mmHg. O médico quer investigar. O pai acha exagero.",
   steps:[
     {sit:"Médico confirma hipertensão. Pai de Bia diz: 'é nervo, vai passar'. Bia precisa decidir.",
      choices:[
        {t:"Concordar com o pai e ignorar",dmg:40,ok:false,fb:"❌ HAS juvenil ignorada danifica coração, rins e cérebro silenciosamente por anos."},
        {t:"Pedir segunda opinião e investigar a causa",dmg:0,ok:true,fb:"✅ Bia descobriu doença renal leve causando HAS. Tratamento precoce impediu danos permanentes."},
        {t:"Tomar remédio 1 mês e parar",dmg:25,ok:false,fb:"⚠️ Abandonar o tratamento fez a pressão voltar ainda mais alta."}]},
     {sit:"Com tratamento, médico orienta mudanças de estilo de vida. Bia escolhe o que vai fazer.",
      choices:[
        {t:"Só tomar o remédio, sem mudar hábitos",dmg:20,ok:false,fb:"⚠️ Remédio ajuda, mas sem mudança de hábitos a dose aumenta progressivamente."},
        {t:"Mudar a alimentação E manter a medicação",dmg:0,ok:true,fb:"✅ Bia normalizou a PA em 6 meses e reduziu a dose do remédio pela metade!"},
        {t:"Parar o remédio quando se sentir bem",dmg:35,ok:false,fb:"❌ HAS não tem sintoma. Sentir-se bem não significa estar controlada. Crise horas depois."}]}],
   lesson:"HAS em adolescentes é subestimada — afeta 5% dos jovens no Brasil. Diagnóstico precoce muda tudo."},
  {id:"crise_familiar",icon:"👨‍👩‍👧",title:"Crise em Casa",color:C.orange,
   intro:"Lucas, 15 anos. São 23h. Sua mãe hipertensa acorda com PA 190/115, dor na nuca e visão embaçada. O pai não está.",
   steps:[
     {sit:"São 23h. Mãe com PA muito alta, sintomas neurológicos. Lucas está sozinho com ela.",
      choices:[
        {t:"Dar o remédio dela e colocar pra dormir",dmg:35,ok:false,fb:"❌ Crise hipertensiva com visão embaçada é emergência. Remédio em casa não é suficiente."},
        {t:"Ligar para o SAMU (192) imediatamente",dmg:0,ok:true,fb:"✅ Lucas agiu certo! A mãe foi atendida em 12 minutos. Sem sequelas."},
        {t:"Esperar o pai chegar para decidir",dmg:40,ok:false,fb:"❌ Esperar 40 min com PA 190/115 e sintomas neurológicos causou dano vascular."}]},
     {sit:"No hospital, médico pergunta os remédios que a mãe usa. Lucas não sabe de cabeça.",
      choices:[
        {t:"Dizer que não sabe nada",dmg:15,ok:false,fb:"⚠️ Sem saber os remédios, equipe perdeu tempo valioso buscando informações."},
        {t:"Voltar em casa buscar as caixas dos remédios",dmg:5,ok:false,fb:"⚠️ Útil, mas Lucas poderia ter fotografado antes de sair de casa."},
        {t:"Mostrar fotos das caixas salvas no celular",dmg:0,ok:true,fb:"✅ Lucas tinha fotos! O médico ajustou o tratamento em segundos."}]}],
   lesson:"Salve fotos dos remédios de quem você ama. Em emergência, essa informação salva minutos — e vidas."},
  {id:"obesidade",icon:"⚖️",title:"Peso e Pressão",color:C.yellow,
   intro:"Rodrigo, 17 anos, sobrepeso. Médico detecta PA 148/95. 'Pré-hipertensão grave. Seu peso está afetando a pressão.'",
   steps:[
     {sit:"Médico recomenda perda de peso antes de remédios. Rodrigo decide como agir.",
      choices:[
        {t:"Fazer dieta radical para emagrecer rápido",dmg:25,ok:false,fb:"⚠️ Dietas radicais causam efeito sanfona e estresse metabólico. PA ficou instável."},
        {t:"Acompanhamento com nutricionista + caminhada",dmg:0,ok:true,fb:"✅ Perda de 8kg em 4 meses normalizou a PA de Rodrigo sem precisar de remédio!"},
        {t:"Ignorar — pressão assim não mata jovem",dmg:40,ok:false,fb:"❌ Em 2 anos sem controle, Rodrigo desenvolveu hipertrofia cardíaca. Dano permanente."}]},
     {sit:"Colegas oferecem termogênicos 'para secar'. Rodrigo está tentado.",
      choices:[
        {t:"Tomar — é natural, não faz mal",dmg:30,ok:false,fb:"❌ Termogênicos e estimulantes elevam PA. Com pré-HAS, o risco de crise é real."},
        {t:"Consultar o médico antes de qualquer coisa",dmg:0,ok:true,fb:"✅ Médico explicou que os suplementos eram contraindicados. Rodrigo evitou uma crise."},
        {t:"Tomar só nos dias de academia",dmg:20,ok:false,fb:"⚠️ Efeito cumulativo. Mesmo uso esporádico elevou a PA nos dias seguintes."}]}],
   lesson:"Obesidade é a principal causa de HAS em jovens. Perda de 5–10% do peso pode normalizar a pressão sem remédios."},
  {id:"energetico",icon:"🥤",title:"Maratona de Estudos",color:C.purple,
   intro:"Nina, 16 anos, vai virar a noite estudando para prova. Ela tomou dois energéticos e agora sente palpitação e dor de cabeça.",
   steps:[
     {sit:"Nina sente o coração acelerado, tremor e pressão 160/100 depois dos energéticos.",
      choices:[
        {t:"Tomar mais energético para não dormir",dmg:40,ok:false,fb:"❌ Mais estimulante pode piorar palpitação, ansiedade e pressão. A situação ficou perigosa."},
        {t:"Parar os estimulantes, beber água e avisar um adulto",dmg:0,ok:true,fb:"✅ Ela interrompeu o gatilho e teve ajuda para monitorar a pressão com segurança."},
        {t:"Tomar remédio de pressão da avó",dmg:35,ok:false,fb:"❌ Remédio de outra pessoa pode causar queda brusca ou mascarar algo grave."}]},
     {sit:"A prova é amanhã. Nina precisa decidir como se organizar depois do susto.",
      choices:[
        {t:"Dormir poucas horas e compensar no fim de semana",dmg:25,ok:false,fb:"⚠️ Sono ruim mantém estresse alto e pode repetir o ciclo."},
        {t:"Planejar estudo em blocos e dormir 8h",dmg:0,ok:true,fb:"✅ Rotina, sono e menos cafeína protegem cérebro, aprendizado e pressão."},
        {t:"Usar pré-treino para estudar",dmg:35,ok:false,fb:"❌ Pré-treino é estimulante. Não é ferramenta de estudo e pode elevar a PA."}]}],
   lesson:"Energetico não é estratégia de estudo. Cafeína em excesso pode elevar batimentos, ansiedade e pressão arterial."},
  {id:"gamer",icon:"🎮",title:"Rankeada Sem Pausa",color:C.navy,
   intro:"Caio, 15 anos, passou 7 horas jogando sem levantar, com salgadinho e refrigerante. À noite sente tontura e dor de cabeça.",
   steps:[
     {sit:"Caio está tonto, irritado e não bebeu água direito. A mãe quer medir a pressão.",
      choices:[
        {t:"Recusar porque 'é coisa de velho'",dmg:30,ok:false,fb:"❌ Jovem também pode ter pressão alta. Ignorar atrasa cuidado."},
        {t:"Medir a pressão e fazer pausa",dmg:0,ok:true,fb:"✅ Medir trouxe informação. Pausa, água e descanso ajudaram a controlar o susto."},
        {t:"Continuar jogando para terminar a partida",dmg:25,ok:false,fb:"⚠️ Mais estresse, tela e sedentarismo prolongaram os sintomas."}]},
     {sit:"No dia seguinte, Caio quer manter os games sem prejudicar a saúde.",
      choices:[
        {t:"Pausas a cada hora, água e lanche melhor",dmg:0,ok:true,fb:"✅ Dá para jogar e cuidar da saúde. Pausas reduzem sedentarismo e tensão."},
        {t:"Trocar água por refrigerante zero",dmg:15,ok:false,fb:"⚠️ Pode reduzir açúcar, mas não resolve hidratação, sono e sedentarismo."},
        {t:"Jogar só de madrugada para não ser interrompido",dmg:35,ok:false,fb:"❌ Virar a noite prejudica sono, estresse e controle da pressão."}]}],
   lesson:"O problema não é jogar. É juntar muitas horas sentado, pouco sono, sal, açúcar e zero pausas."},
  {id:"bullying",icon:"😟",title:"Pressão Emocional",color:C.purple,
   intro:"Lara, 14 anos, sofre comentários sobre seu corpo na escola. Ela começou a comer escondido e dormir mal.",
   steps:[
     {sit:"Lara sente ansiedade antes da aula, dor de cabeça e evita Educação Física.",
      choices:[
        {t:"Guardar tudo e faltar às aulas",dmg:35,ok:false,fb:"❌ Isolamento aumenta sofrimento, sedentarismo e piora a rotina."},
        {t:"Conversar com adulto de confiança e pedir ajuda",dmg:0,ok:true,fb:"✅ Apoio reduz estresse e abre caminho para proteger saúde mental e física."},
        {t:"Fazer dieta extrema por conta própria",dmg:30,ok:false,fb:"❌ Dieta radical pode causar efeito sanfona, culpa e piora do estresse."}]},
     {sit:"A escola chama Lara para montar um plano de cuidado.",
      choices:[
        {t:"Atividade física gradual e acompanhamento",dmg:0,ok:true,fb:"✅ Movimento com acolhimento melhora autoestima, sono e risco cardiovascular."},
        {t:"Tomar remédio para emagrecer sem médico",dmg:40,ok:false,fb:"❌ Remédios e estimulantes sem orientação podem elevar pressão e trazer riscos sérios."},
        {t:"Só ignorar os comentários e seguir sozinha",dmg:20,ok:false,fb:"⚠️ Ignorar sem rede de apoio deixa Lara vulnerável ao estresse crônico."}]}],
   lesson:"Saúde cardiovascular também passa por saúde mental, acolhimento e ambiente seguro."},
  {id:"sal_oculto",icon:"🍜",title:"Sódio Escondido",color:C.amber,
   intro:"Vitor, 16 anos, acha que não come sal porque quase não usa saleiro. Mas vive de macarrão instantâneo, embutidos e molhos prontos.",
   steps:[
     {sit:"Na consulta, a pressão de Vitor deu 150/95. O médico pergunta sobre alimentos industrializados.",
      choices:[
        {t:"Dizer que não usa sal e encerrar assunto",dmg:25,ok:false,fb:"⚠️ O sal oculto dos industrializados continuou fora do radar."},
        {t:"Mostrar a rotina real de lanches e rótulos",dmg:0,ok:true,fb:"✅ O médico identificou sódio escondido e orientou trocas possíveis."},
        {t:"Cortar água para 'não reter líquido'",dmg:35,ok:false,fb:"❌ Desidratação não trata pressão alta e pode causar outros problemas."}]},
     {sit:"Vitor precisa escolher uma mudança para começar esta semana.",
      choices:[
        {t:"Trocar temperos prontos por alho, cebola e ervas",dmg:0,ok:true,fb:"✅ Uma troca realista reduziu sódio sem deixar a comida sem sabor."},
        {t:"Comer miojo sem o caldo, mas todo dia",dmg:18,ok:false,fb:"⚠️ Ajuda um pouco, mas ainda mantém ultraprocessado como base da rotina."},
        {t:"Usar molho shoyu para substituir sal",dmg:30,ok:false,fb:"❌ Shoyu costuma ter muito sódio. A troca pode piorar."}]}],
   lesson:"Muito sódio não vem só do saleiro. Ele aparece em temperos prontos, embutidos, salgadinhos e refeições instantâneas."},
  {id:"anabolico",icon:"💉",title:"Ciclo na Academia",color:C.red,
   intro:"Diego, 17 anos. Um 'coach' da academia ofereceu anabolizante para secar em 8 semanas. Diego quer resultado rápido para o verão.",
   steps:[
     {sit:"O coach diz que 'todo mundo usa' e que a bomba é segura sem médico.",
      choices:[
        {t:"Aceitar o ciclo para emagrecer rápido",dmg:40,ok:false,fb:"❌ Anabolizante sem orientação pode elevar PA, prejudicar fígado e coração."},
        {t:"Recusar e pedir plano com personal/nutri de verdade",dmg:0,ok:true,fb:"✅ Diego montou treino + alimentação. Em 3 meses mudou o shape sem risco químico."},
        {t:"Usar só metade da dose 'para testar'",dmg:30,ok:false,fb:"⚠️ Dose menor ainda é substância sem controle. A PA dele subiu nas semanas seguintes."}]},
     {sit:"Amigos zoam Diego por não aceitar. Ele precisa decidir o próximo passo.",
      choices:[
        {t:"Ceder à pressão do grupo",dmg:35,ok:false,fb:"❌ Pressão social não é indicação médica. O risco permanece."},
        {t:"Conversar com adulto/profissional de saúde",dmg:0,ok:true,fb:"✅ Apoio reforçou a escolha segura e afastou o 'coach' irregular."},
        {t:"Comprar termogênico forte no lugar",dmg:25,ok:false,fb:"⚠️ Estimulante forte também pode disparar batimentos e pressão."}]}],
   lesson:"Anabolizante e estimulante sem receita não são atalho de shape — são risco cardiovascular real."},
  {id:"fest_alcool",icon:"🍺",title:"Festa e Bebida",color:C.orange,
   intro:"Marina, 16 anos, vai a uma festa. Oferecem bebida + energético. Ela já está ansiosa por causa de prova.",
   steps:[
     {sit:"Alguém entrega um copo e diz que 'é só para animar'.",
      choices:[
        {t:"Beber o mix de álcool e energético",dmg:35,ok:false,fb:"❌ A mistura mascara embriaguez e pode elevar batimentos e pressão."},
        {t:"Recusar e ficar com água",dmg:0,ok:true,fb:"✅ Marina curtiu a festa sem risco extra no coração."},
        {t:"Beber só o energético, sem álcool",dmg:18,ok:false,fb:"⚠️ Melhor que misturar, mas cafeína alta ainda pode acelerar o coração."}]},
     {sit:"Uma amiga passa mal: coração acelerado e dor de cabeça.",
      choices:[
        {t:"Deixar dormir no sofá e 'passar'",dmg:30,ok:false,fb:"❌ Sintomas + estimulante pedem atenção de adulto/ajuda."},
        {t:"Chamar um adulto e monitorar sinais",dmg:0,ok:true,fb:"✅ A amiga foi avaliada a tempo. Decisão responsável."},
        {t:"Dar café para 'acordar'",dmg:25,ok:false,fb:"⚠️ Mais estimulante piora taquicardia."}]}],
   lesson:"Álcool + energético é combinação de risco. Em festa, água e limite protegem."},
  {id:"vape_fumo",icon:"🚬",title:"Vape na Escola",color:C.red,
   intro:"Rafa, 15 anos, começou a usar vape nos intervalos. Diz que 'não é cigarro'. Sente tontura depois de usar.",
   steps:[
     {sit:"Amigos oferecem um trago rápido antes da prova.",
      choices:[
        {t:"Aceitar para 'acalmar o nervoso'",dmg:30,ok:false,fb:"❌ Nicotina contrai vasos e pode elevar a pressão — piora ansiedade depois."},
        {t:"Recusar e usar respiração/conversa",dmg:0,ok:true,fb:"✅ Rafa enfrentou a prova sem nicotina. Menos taquicardia."},
        {t:"Trocar vape por energético",dmg:20,ok:false,fb:"⚠️ Troca ruim: outro estimulante no lugar."}]},
     {sit:"Na UBS, a enfermeira pergunta sobre vape e pressão.",
      choices:[
        {t:"Negar e esconder",dmg:25,ok:false,fb:"❌ Esconder atrasa orientação e acompanhamento."},
        {t:"Contar a verdade e pedir ajuda para parar",dmg:0,ok:true,fb:"✅ Com apoio, Rafa reduziu o uso e mediu a pressão com segurança."},
        {t:"Dizer que vape é inofensivo",dmg:30,ok:false,fb:"❌ Nicotina e aerossóis não são inofensivos para vasos e pulmão."}]}],
   lesson:"Vape não é 'seguro'. Nicotina mexe com vasos, batimentos e pressão."},
  {id:"jejum_extremo",icon:"⏱️",title:"Jejum Extremo",color:C.yellow,
   intro:"Sofia, 16 anos, está em jejum de 20h + treino pesado para 'secar'. Sente fraqueza e dor de cabeça.",
   steps:[
     {sit:"A amiga oferece café forte e pré-treino para aguentar o treino em jejum.",
      choices:[
        {t:"Aceitar e treinar assim mesmo",dmg:35,ok:false,fb:"❌ Jejum extremo + estimulante eleva risco de mal-estar e pressão instável."},
        {t:"Parar o extremo, comer e treinar com segurança",dmg:0,ok:true,fb:"✅ Sofia ajustou a rotina com nutri. Resultado veio sem desmaio."},
        {t:"Só cortar o pré-treino e manter o jejum radical",dmg:20,ok:false,fb:"⚠️ Melhor, mas jejum extremo ainda estressa o corpo."}]},
     {sit:"O médico pergunta o objetivo do jejum.",
      choices:[
        {t:"Mentir que come normal",dmg:22,ok:false,fb:"❌ Sem honestidade, a orientação fica incompleta."},
        {t:"Explicar a pressão estética e pedir plano realista",dmg:0,ok:true,fb:"✅ Plano alimentar sustentável baixou o estresse e estabilizou a PA."},
        {t:"Pedir remédio para emagrecer rápido",dmg:30,ok:false,fb:"❌ Remédio sem indicação pode ser perigoso para pressão."}]}],
   lesson:"Secar com extremo + estimulante não é saúde. Progresso sustentável protege o coração."},
  {id:"remedio_alheio",icon:"💊",title:"Remédio da Avó",color:C.orange,
   intro:"Tiago, 15 anos, mediu 150/95 na farmácia. Com medo, pensou em tomar o remédio de pressão da avó.",
   steps:[
     {sit:"A pressão veio alta uma vez. O que fazer agora?",
      choices:[
        {t:"Tomar o comprimido da avó escondido",dmg:40,ok:false,fb:"❌ Remédio de outra pessoa pode derrubar a PA ou mascarar causa."},
        {t:"Repetir a medida e procurar UBS/adulto",dmg:0,ok:true,fb:"✅ Confirmação + orientação correta. Tiago evitou automedicação."},
        {t:"Ignorar porque 'foi só uma vez'",dmg:25,ok:false,fb:"⚠️ Uma medida alta pede atenção, especialmente com sintomas."}]},
     {sit:"Na consulta, perguntam se ele tomou alguma coisa por conta própria.",
      choices:[
        {t:"Esconder a ideia do remédio alheio",dmg:15,ok:false,fb:"⚠️ Informação incompleta atrasa cuidado."},
        {t:"Contar tudo com honestidade",dmg:0,ok:true,fb:"✅ Transparência ajudou o plano certo."},
        {t:"Pedir o mesmo remédio da avó",dmg:30,ok:false,fb:"❌ Dose e medicamento são individuais."}]}],
   lesson:"Nunca tome remédio de outra pessoa. Medida alta pede repetir e buscar orientação."},
  {id:"pretreino_aula",icon:"⚡",title:"Pré-treino na Aula",color:C.purple,
   intro:"Helena toma pré-treino antes da aula de educação física para 'render mais'. No meio do jogo, sente tremor e pressão na cabeça.",
   steps:[
     {sit:"Helena está trêmula, com coração acelerado.",
      choices:[
        {t:"Tomar mais pré-treino para 'passar o efeito'",dmg:40,ok:false,fb:"❌ Mais estimulante piora taquicardia e risco."},
        {t:"Parar, beber água, avisar o professor",dmg:0,ok:true,fb:"✅ O professor acionou a enfermaria. Situação controlada."},
        {t:"Continuar jogando para não passar vergonha",dmg:28,ok:false,fb:"⚠️ Esforço + estimulante prolonga o risco."}]},
     {sit:"Depois, ela quer manter performance sem susto.",
      choices:[
        {t:"Trocar pré-treino por sono, água e aquecimento",dmg:0,ok:true,fb:"✅ Performance melhorou sem palpitação."},
        {t:"Usar só em dia de jogo oficial",dmg:20,ok:false,fb:"⚠️ Uso esporádico ainda pode disparar sintomas."},
        {t:"Misturar café + pré-treino em dose menor",dmg:30,ok:false,fb:"❌ Soma de cafeína continua arriscada."}]}],
   lesson:"Pré-treino não é obrigatório para render. Sono, água e técnica vencem estimulante."},
  {id:"pressao_escola",icon:"🏫",title:"Triagem Escolar",color:C.teal,
   intro:"Na feira de saúde da escola, a PA de Enzo deu 142/92. Ele quer esconder o papelzinho dos pais.",
   steps:[
     {sit:"A professora sugere avisar a família e repetir a medida.",
      choices:[
        {t:"Rasgar o papel e fingir que nada aconteceu",dmg:30,ok:false,fb:"❌ Esconder atrasa diagnóstico e cuidado."},
        {t:"Mostrar aos responsáveis e ir à UBS",dmg:0,ok:true,fb:"✅ Investigação precoce achou hábitos de risco. Enzo mudou a tempo."},
        {t:"Medir de novo sozinho só daqui a 1 ano",dmg:22,ok:false,fb:"⚠️ Esperar demais perde janela de prevenção."}]},
     {sit:"Na UBS, perguntam sobre energético, sal e sono.",
      choices:[
        {t:"Mentir para 'não levar bronca'",dmg:20,ok:false,fb:"❌ Sem dados reais, o plano fica fraco."},
        {t:"Contar a rotina completa com honestidade",dmg:0,ok:true,fb:"✅ Ajuste de sono e sódio baixou a PA nas reavaliações."},
        {t:"Pedir remédio na hora sem mudança de hábito",dmg:18,ok:false,fb:"⚠️ Às vezes precisa medicação, mas hábitos são base — e só médico indica."}]}],
   lesson:"Triagem escolar existe para proteger. Medida alterada pede conversa e acompanhamento — não segredo."},
  {id:"suplemento_duvidoso",icon:"📦",title:"Suplemento Importado",color:C.amber,
   intro:"Caio quer comprar um 'emagrecedor importado' sem rótulo claro, vendido no grupo da academia.",
   steps:[
     {sit:"O vendedor promete secar em 10 dias sem efeito colateral.",
      choices:[
        {t:"Comprar porque 'é natural'",dmg:35,ok:false,fb:"❌ Sem rótulo/registro, pode ter estimulante escondido que sobe a PA."},
        {t:"Recusar e consultar nutricionista/médico",dmg:0,ok:true,fb:"✅ Profissional explicou o golpe. Caio evitou risco."},
        {t:"Pedir amostra grátis para testar",dmg:25,ok:false,fb:"⚠️ Mesmo amostra pode conter substâncias perigosas."}]},
     {sit:"Um amigo já está usando e oferece compartilhar.",
      choices:[
        {t:"Aceitar metade da dose do amigo",dmg:30,ok:false,fb:"❌ Compartilhar substância desconhecida é perigoso."},
        {t:"Convencer o amigo a parar e buscar orientação",dmg:0,ok:true,fb:"✅ Os dois foram à UBS. Melhor prevenção em rede."},
        {t:"Filmar e postar o 'antes e depois'",dmg:20,ok:false,fb:"⚠️ Glamourizar risco espalha comportamento perigoso."}]}],
   lesson:"Suplemento sem procedência pode esconder estimulante. Saúde não se compra em grupo de mensagem."},
];

function M5Intro({onStart}){
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"}}>
      <div style={{textAlign:"center",background:`${C.orange}11`,border:`1px solid ${C.orange}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 50px ${C.orange}15`}}>
        <div style={{display:"flex",justifyContent:"center",marginBottom:14,animation:"float 3s ease infinite"}}>
          <ModuleArt mod={5} size={150} color={C.orange}/>
        </div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:C.orange,marginBottom:8}}>MÓDULO 5</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:30,color:C.white,lineHeight:1.1,marginBottom:12}}>CONSEQUÊNCIAS REAIS</div>
        <p style={{color:C.grayLt,fontSize:14,lineHeight:1.7}}>
          Quatro histórias sorteadas do banco ampliado. Suas decisões determinam o que acontece.<br/><br/>
          Cada escolha errada acumula dano ao corpo. Você está pronto?
        </p>
      </div>
      <div style={{background:C.card,borderRadius:14,padding:16,border:`1px solid ${C.border}`}}>
        <div style={{color:C.amber,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:10}}>📋 COMO FUNCIONA</div>
        {[["🎭","Você toma decisões em situações de emergência"],["💀","Escolhas erradas acumulam '% de dano'"],["✅","Escolhas certas salvam vidas"],["📊","Relatório final mostra o impacto das suas decisões"]].map(([ic,tx])=>(
          <div key={tx} style={{display:"flex",alignItems:"flex-start",gap:10,marginBottom:8}}>
            <span style={{fontSize:18,flexShrink:0}}>{ic}</span>
            <span style={{color:C.grayLt,fontSize:13,lineHeight:1.5}}>{tx}</span>
          </div>
        ))}
      </div>
      <Btn onClick={onStart} color={C.red} size="lg" style={{width:"100%"}}>💀 ENTRAR NAS HISTÓRIAS</Btn>
    </div>
  );
}

function M5Game({onFinish}){
  const [scenarios]=useState(()=>shuffle([...M5_SCENARIOS_BANK]).slice(0,4));
  const [scenIdx,setScenIdx]=useState(0);
  const [stepIdx,setStepIdx]=useState(0);
  const [totalDmg,setTotalDmg]=useState(0);
  const [sel,setSel]=useState(null);
  const [showFb,setShowFb]=useState(false);
  const [phase,setPhase]=useState("intro");
  const sc=scenarios[scenIdx];
  const step=sc?.steps[stepIdx];

  const choose=(ci)=>{
    if(showFb)return;
    const choice=sc.steps[stepIdx].choices[ci];
    if(choice.ok)SFX.correct();else SFX.wrong();
    setSel(ci);setShowFb(true);
    setTotalDmg(d=>d+choice.dmg);
  };
  const advance=()=>{
    if(stepIdx<sc.steps.length-1){setStepIdx(i=>i+1);setSel(null);setShowFb(false);}
    else setPhase("lesson");
  };
  const nextScen=()=>{
    if(scenIdx<scenarios.length-1){setScenIdx(i=>i+1);setStepIdx(0);setSel(null);setShowFb(false);setPhase("intro");}
    else onFinish(Math.max(0,60-totalDmg),totalDmg);
  };

  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"fadeUp .4s ease"}}>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <Tag label={`Caso ${scenIdx+1}/${scenarios.length}`} color={sc.color}/>
        <div style={{marginLeft:"auto",background:`${C.red}22`,border:`1px solid ${C.red}44`,borderRadius:8,padding:"4px 10px"}}>
          <span style={{color:C.red,fontWeight:800,fontSize:13}}>💀 {totalDmg}% dano</span>
        </div>
      </div>
      <ProgressBar value={scenIdx*2+stepIdx} max={scenarios.length*2} color={sc.color}/>

      {phase==="intro"&&(
        <div style={{animation:"fadeUp .4s ease"}}>
          <div style={{background:`${sc.color}11`,border:`2px solid ${sc.color}33`,borderRadius:16,padding:"20px 16px",marginBottom:14}}>
            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
              <span style={{fontSize:40}}>{sc.icon}</span>
              <div style={{fontFamily:"Impact,sans-serif",fontSize:20,color:sc.color}}>{sc.title}</div>
            </div>
            <p style={{color:C.white,fontSize:14,lineHeight:1.7,margin:0}}>{sc.intro}</p>
          </div>
          <Btn onClick={()=>setPhase("playing")} color={sc.color} size="lg" style={{width:"100%"}}>🎭 ENTRAR NO CASO</Btn>
        </div>
      )}

      {phase==="playing"&&step&&(
        <div style={{animation:"slideIn .35s ease"}}>
          <div style={{background:C.card,border:`1px solid ${sc.color}44`,borderRadius:16,padding:"18px 16px",marginBottom:14}}>
            <div style={{color:C.gray,fontSize:11,fontWeight:700,letterSpacing:2,marginBottom:8}}>SITUAÇÃO</div>
            <p style={{color:C.white,fontSize:15,fontWeight:600,lineHeight:1.5,margin:0}}>{step.sit}</p>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:9}}>
            {step.choices.map((ch,i)=>{
              let bg=C.surface,bdr=`2px solid ${C.border}`,col=C.grayLt;
              if(showFb){
                if(i===sel&&ch.ok){bg=`${C.green}22`;bdr=`2px solid ${C.green}`;col=C.white;}
                else if(i===sel&&!ch.ok){bg=`${C.red}22`;bdr=`2px solid ${C.red}`;col=C.white;}
                else if(ch.ok){bg=`${C.green}11`;bdr=`2px solid ${C.green}55`;}
                else{bdr=`2px solid ${C.border}44`;}
              }else if(sel===i){bg=`${sc.color}22`;bdr=`2px solid ${sc.color}`;col=C.white;}
              return(
                <button key={i} onClick={()=>choose(i)} style={{display:"flex",alignItems:"flex-start",gap:12,padding:"13px 15px",background:bg,border:bdr,borderRadius:13,textAlign:"left",width:"100%",cursor:showFb?"default":"pointer",animation:showFb&&i===sel?(ch.ok?"correctPop .45s ease":"wrongBuzz .42s ease"):"none"}}>
                  <div style={{width:28,height:28,borderRadius:8,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:12,background:showFb&&i===sel&&ch.ok?C.green:showFb&&i===sel&&!ch.ok?C.red:`${sc.color}22`,border:`2px solid ${showFb&&i===sel&&ch.ok?C.green:showFb&&i===sel&&!ch.ok?C.red:sc.color}`,color:showFb&&i===sel?"#000":sc.color}}>
                    {showFb&&i===sel?(ch.ok?"✓":"✗"):String.fromCharCode(65+i)}
                  </div>
                  <span style={{color:col,fontWeight:sel===i||showFb?700:500,fontSize:14,lineHeight:1.4}}>{ch.t}</span>
                </button>
              );
            })}
          </div>
          {showFb&&(
            <div style={{animation:"fadeUp .3s ease",marginTop:12}}>
              <div style={{background:step.choices[sel].ok?`${C.green}15`:`${C.red}15`,border:`1px solid ${step.choices[sel].ok?C.green:C.red}44`,borderRadius:12,padding:"12px 14px",marginBottom:10}}>
                <p style={{color:C.grayLt,fontSize:13,lineHeight:1.6,margin:0}}>{step.choices[sel].fb}</p>
                {step.choices[sel].dmg>0&&<div style={{color:C.red,fontWeight:800,fontSize:12,marginTop:6}}>💀 +{step.choices[sel].dmg}% dano acumulado</div>}
              </div>
              <Btn onClick={advance} color={sc.color} size="lg" style={{width:"100%"}}>
                {stepIdx<sc.steps.length-1?"PRÓXIMA SITUAÇÃO →":"VER LIÇÃO →"}
              </Btn>
            </div>
          )}
        </div>
      )}

      {phase==="lesson"&&(
        <div style={{animation:"fadeUp .4s ease"}}>
          <div style={{background:`${sc.color}11`,border:`2px solid ${sc.color}33`,borderRadius:16,padding:"20px 16px",marginBottom:14}}>
            <div style={{fontSize:40,marginBottom:8}}>{sc.icon}</div>
            <div style={{fontFamily:"Impact,sans-serif",fontSize:16,color:sc.color,marginBottom:10}}>LIÇÃO DO CASO</div>
            <p style={{color:C.grayLt,fontSize:14,lineHeight:1.7,margin:0}}>{sc.lesson}</p>
          </div>
          <Btn onClick={nextScen} color={scenIdx<scenarios.length-1?C.teal:C.green} size="lg" style={{width:"100%",color:"#000"}}>
            {scenIdx<scenarios.length-1?`PRÓXIMO: ${scenarios[scenIdx+1].title} →`:"📊 VER RELATÓRIO DE DANO →"}
          </Btn>
        </div>
      )}
    </div>
  );
}

function M5Result({score,totalDamage,totalScore,onNext}){
  const [phase,setPhase]=useState(0);
  useEffect(()=>{if(totalDamage===0)SFX.combo();else SFX.levelUp();const t=setTimeout(()=>setPhase(1),600);return()=>clearTimeout(t);},[]);
  const dmgColor=totalDamage===0?C.green:totalDamage<=40?C.yellow:totalDamage<=80?C.orange:C.red;
  const dmgLabel=totalDamage===0?"ZERO DANO — PERFEITO!":totalDamage<=40?"DANO LEVE":totalDamage<=80?"DANO MODERADO":"DANO GRAVE";
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease"}}>
      <div style={{textAlign:"center",background:`${dmgColor}11`,border:`2px solid ${dmgColor}33`,borderRadius:20,padding:"28px 20px"}}>
        <div style={{display:"flex",justifyContent:"center",marginBottom:10}}>
          <ModuleArt mod={5} size={110} color={C.orange}/>
        </div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:dmgColor,marginBottom:6}}>RELATÓRIO DE DANO</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:48,color:dmgColor,lineHeight:1,marginBottom:4}}>{totalDamage}%</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:16,color:dmgColor,marginBottom:12}}>{dmgLabel}</div>
        <p style={{color:C.grayLt,fontSize:13,lineHeight:1.6}}>
          {totalDamage===0?"Suas decisões foram perfeitas. Nenhuma vida foi comprometida.":
           totalDamage<=40?"Algumas escolhas atrasaram o atendimento, mas o impacto foi controlável.":
           totalDamage<=80?"Decisões erradas causaram dano significativo. Na vida real, isso muda o prognóstico.":
           "Acúmulo grave de decisões erradas. Cada minuto e cada escolha têm consequências reais."}
        </p>
      </div>
      {phase>=1&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,animation:"popIn .4s ease"}}>
          <div style={{background:C.card,border:`1px solid ${C.yellow}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"}}>
            <div style={{color:C.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6}}>PONTOS M5</div>
            <div style={{fontFamily:"Impact,sans-serif",fontSize:40,color:C.yellow,lineHeight:1}}><CountUp target={score}/></div>
          </div>
          <div style={{background:C.card,border:`1px solid ${dmgColor}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"}}>
            <div style={{color:C.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6}}>DANO ACUMULADO</div>
            <div style={{fontFamily:"Impact,sans-serif",fontSize:40,color:dmgColor,lineHeight:1}}>{totalDamage}%</div>
          </div>
        </div>
      )}
      <UnlockCard mod={6} icon="🔓" title="MÓDULO 6 DESBLOQUEADO!" body="Hora de agir: monte o plano de ação para ajudar sua família." color={C.teal}>
        <Btn onClick={onNext} color={C.teal} size="lg" style={{width:"100%",color:"#000"}}>🌍 MÓDULO 6 — AGIR NA FAMÍLIA →</Btn>
      </UnlockCard>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MÓDULO 6 — COMO AJUDAR MINHA FAMÍLIA ONDE MORO
// ═══════════════════════════════════════════════════════════════════════════════
const M6_ACTIONS=[
  {id:1,icon:"🩺",title:"Ir ao posto de saúde",desc:"Leve sua família à UBS (Unidade Básica de Saúde) para medir a pressão arterial. O serviço é gratuito pelo SUS em todo o Brasil.",commitment:"Me comprometo a levar minha família à UBS este mês",color:C.teal},
  {id:2,icon:"🧂",title:"Cozinhar com menos sal",desc:"Proponha receitas com menos sódio em casa. Use temperos naturais como alho, cebola, orégano e limão no lugar do sal.",commitment:"Me comprometo a ajudar a cozinhar com menos sal",color:C.green},
  {id:3,icon:"🚶",title:"Caminhar junto em família",desc:"Convide seus familiares para caminhar 30 minutos, pelo menos 3 vezes por semana. A atividade física em grupo é mais fácil de manter.",commitment:"Me comprometo a caminhar com minha família 3x/semana",color:C.amber},
  {id:4,icon:"💬",title:"Conversar sobre o histórico",desc:"Pergunte aos seus pais e avós sobre doenças da família. Conhecer o histórico é o primeiro passo para a prevenção.",commitment:"Me comprometo a conversar com minha família sobre saúde",color:C.purple},
  {id:5,icon:"📱",title:"Compartilhar o que aprendi",desc:"Use suas redes sociais para conscientizar amigos e colegas sobre hipertensão. Você pode salvar vidas com informação!",commitment:"Me comprometo a compartilhar sobre hipertensão nas redes",color:C.navy},
  {id:6,icon:"💊",title:"Ajudar com a medicação",desc:"Se alguém na família usa remédio para pressão, ajude a lembrar de tomar. A adesão ao tratamento é um dos maiores desafios.",commitment:"Me comprometo a ajudar minha família com o tratamento",color:C.red},
];

function M6Intro({onStart}){
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"}}>
      <div style={{textAlign:"center",background:`${C.teal}11`,border:`1px solid ${C.teal}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 50px ${C.teal}15`}}>
        <div style={{display:"flex",justifyContent:"center",marginBottom:14,animation:"float 3s ease infinite"}}>
          <ModuleArt mod={6} size={150} color={C.teal}/>
        </div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:C.teal,marginBottom:8}}>MÓDULO 6</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:30,color:C.white,lineHeight:1.1,marginBottom:12}}>COMO AJUDAR MINHA FAMÍLIA</div>
        <p style={{color:C.grayLt,fontSize:14,lineHeight:1.7}}>
          Você aprendeu sobre riscos, sintomas e consequências.<br/><br/>
          Agora é hora de agir! Monte seu plano de ação familiar.
        </p>
      </div>
      <div style={{background:C.card,borderRadius:14,padding:16,border:`1px solid ${C.border}`}}>
        <div style={{color:C.amber,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:10}}>📋 COMO FUNCIONA</div>
        {[["🤝","Veja 6 ações concretas que você pode fazer"],["✅","Clique em 'Me comprometo!' em cada uma"],["⭐","+15 pontos por compromisso assumido"],["🏆","Leve seu plano para a vida real!"]].map(([ic,tx])=>(
          <div key={tx} style={{display:"flex",alignItems:"flex-start",gap:10,marginBottom:8}}>
            <span style={{fontSize:18,flexShrink:0}}>{ic}</span>
            <span style={{color:C.grayLt,fontSize:13,lineHeight:1.5}}>{tx}</span>
          </div>
        ))}
      </div>
      <Btn onClick={onStart} color={C.teal} size="lg" style={{width:"100%",color:"#000"}}>🏥 VER MEU PLANO DE AÇÃO</Btn>
    </div>
  );
}

function M6Game({onFinish}){
  const [committed,setCommitted]=useState(new Set());
  const score=committed.size*15;
  const allDone=committed.size===M6_ACTIONS.length;
  const commit=(id)=>setCommitted(p=>{const n=new Set(p);if(!n.has(id)){SFX.correct();n.add(id);}return n;});
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"fadeUp .4s ease"}}>
      <div style={{textAlign:"center"}}>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:20,color:C.teal,letterSpacing:2}}>🏥 PLANO DE AÇÃO FAMILIAR</div>
        <div style={{color:C.gray,fontSize:13,marginTop:4}}>{committed.size} compromissos assumidos · {score} pts</div>
      </div>
      <ProgressBar value={committed.size} max={M6_ACTIONS.length} color={C.teal}/>
      <div style={{display:"flex",flexDirection:"column",gap:12}}>
        {M6_ACTIONS.map(action=>{
          const isDone=committed.has(action.id);
          return(
            <div key={action.id} style={{background:isDone?`${action.color}11`:C.card,border:`2px solid ${isDone?action.color+"55":C.border}`,borderRadius:16,padding:"16px",transition:"all .3s",boxShadow:isDone?`0 0 14px ${action.color}22`:"none",animation:isDone?"correctPop .38s ease":"none"}}>
              <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:10}}>
                <span style={{fontSize:32}}>{action.icon}</span>
                <div style={{fontWeight:800,fontSize:15,color:isDone?action.color:C.white}}>{action.title}</div>
                {isDone&&<span style={{marginLeft:"auto",color:action.color,fontSize:14,fontWeight:800}}>✓ +15</span>}
              </div>
              <p style={{color:C.grayLt,fontSize:13,lineHeight:1.6,margin:"0 0 12px"}}>{action.desc}</p>
              {!isDone?(
                <Btn onClick={()=>commit(action.id)} color={action.color} style={{width:"100%",color:"#000",fontSize:13}}>
                  🤝 {action.commitment}
                </Btn>
              ):(
                <div style={{background:`${action.color}22`,border:`1px solid ${action.color}44`,borderRadius:10,padding:"10px 14px",color:action.color,fontWeight:700,fontSize:13,textAlign:"center"}}>
                  ✅ {action.commitment}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {committed.size>0&&(
        <Btn onClick={()=>onFinish(score,committed.size)} color={allDone?C.green:C.amber} size="lg" style={{width:"100%",color:"#000",animation:"popIn .4s ease"}}>
          {allDone?"🎯 QUIZ FINAL →":`🎯 CONTINUAR COM ${committed.size} COMPROMISSO${committed.size>1?"S":""} →`}
        </Btn>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// QUIZ FINAL + TELA DE VITÓRIA
// ═══════════════════════════════════════════════════════════════════════════════
// Banco do quiz final — 8 perguntas por módulo = 48 total
// A cada jogo 1 é sorteada de cada módulo = 6 perguntas únicas
const FINAL_QUIZ_BANK=[
  // ── Módulo 1 ──────────────────────────────────────────────────────────────
  {id:"m1a",module:"Módulo 1",moduleColor:C.red,icon:"❤️",
   q:"Qual desses hábitos aumenta MAIS o risco de hipertensão?",
   opts:["Comer pouca fruta","Fumar cigarro","Dormir 8 horas por dia","Praticar esportes"],correct:1,
   exp:"O cigarro contrai os vasos imediatamente, elevando a PA em 10–20 mmHg por 30 min após cada cigarro."},
  {id:"m1b",module:"Módulo 1",moduleColor:C.red,icon:"❤️",
   q:"Qual é o valor de pressão arterial considerado NORMAL para um adolescente saudável?",
   opts:["180/100 mmHg","140/90 mmHg","120/80 mmHg","100/60 mmHg"],correct:2,
   exp:"120/80 mmHg é o valor ideal. Acima de 130/80 já é considerado elevado — mesmo em adolescentes."},
  {id:"m1c",module:"Módulo 1",moduleColor:C.red,icon:"❤️",
   q:"Por que adolescentes com obesidade têm maior risco de hipertensão?",
   opts:["Porque não praticam esportes","Porque o tecido adiposo libera substâncias que elevam a PA","Porque dormem tarde","Porque ficam muito no celular"],correct:1,
   exp:"O tecido adiposo produz hormônios inflamatórios e ativa o sistema nervoso simpático, elevando diretamente a pressão arterial."},
  {id:"m1d",module:"Módulo 1",moduleColor:C.red,icon:"❤️",
   q:"Qual hábito ajuda a descobrir cedo se a pressão está alta?",
   opts:["Medir a pressão periodicamente","Evitar beber água","Tomar energético antes da escola","Comer mais sal no almoço"],correct:0,
   exp:"Medir a pressão de tempos em tempos é essencial porque a hipertensão pode não causar sintomas no começo."},
  {id:"m1e",module:"Módulo 1",moduleColor:C.red,icon:"❤️",
   q:"Qual combinação aumenta o risco de pressão alta em adolescentes?",
   opts:["Sono adequado e esporte","Ultraprocessados, sedentarismo e pouco sono","Frutas, água e caminhada","Consulta anual e alimentação equilibrada"],correct:1,
   exp:"Sódio em excesso, pouca atividade física e sono ruim somam risco cardiovascular desde a adolescência."},
  {id:"m1f",module:"Módulo 1",moduleColor:C.red,icon:"❤️",
   q:"Por que o consumo frequente de energéticos merece atenção?",
   opts:["Porque sempre hidrata melhor que água","Porque pode elevar frequência cardíaca e pressão","Porque reduz o sódio do corpo","Porque cura dor de cabeça"],correct:1,
   exp:"Energéticos têm cafeína e estimulantes que podem elevar os batimentos e a pressão, especialmente em excesso."},
  {id:"m1g",module:"Módulo 1",moduleColor:C.red,icon:"❤️",
   q:"Qual situação merece medir a pressão e contar para um adulto?",
   opts:["Dor de cabeça forte, tontura e palpitação","Vontade de ouvir música","Fome antes do almoço","Sono depois da aula"],correct:0,
   exp:"Sintomas fortes ou diferentes do normal merecem atenção, principalmente se vierem com histórico familiar ou hábitos de risco."},
  {id:"m1h",module:"Módulo 1",moduleColor:C.red,icon:"❤️",
   q:"Qual hábito diário protege mais contra pressão alta?",
   opts:["Adicionar mais sal antes de provar","Dormir bem, se movimentar e comer melhor","Ficar sentado para economizar energia","Tomar estimulante para render mais"],correct:1,
   exp:"Pressão saudável depende de rotina: sono, movimento, alimentação com menos sódio e acompanhamento quando necessário."},
  // ── Módulo 2 ──────────────────────────────────────────────────────────────
  {id:"m2a",module:"Módulo 2",moduleColor:C.amber,icon:"🧬",
   q:"Se seu pai E sua mãe têm hipertensão, o que isso significa para você?",
   opts:["Nada — apenas hábitos importam","Risco aumentado por herança genética","Zero risco se fizer exercícios","Risco só se for obeso"],correct:1,
   exp:"Pais hipertensos conferem peso genético 1.4× maior. Histórico bilateral aumenta muito o risco herdado."},
  {id:"m2b",module:"Módulo 2",moduleColor:C.amber,icon:"🧬",
   q:"O que é a 'herança genética' no contexto da hipertensão?",
   opts:["Dívidas da família","Tendência de desenvolver HAS transmitida pelos genes","Dinheiro herdado","Histórico escolar dos pais"],correct:1,
   exp:"Genes que predispõem à HAS são transmitidos entre gerações. Conhecer o histórico familiar é o primeiro passo para a prevenção."},
  {id:"m2c",module:"Módulo 2",moduleColor:C.amber,icon:"🧬",
   q:"Além da genética, o que mais a família transmite que influencia a hipertensão?",
   opts:["Trauma de infância","Hábitos alimentares e de vida aprendidos em casa","Tipo sanguíneo","Cor dos olhos"],correct:1,
   exp:"Famílias compartilham ambiente, alimentação e hábitos. Esses comportamentos aprendidos têm tanto impacto quanto a genética."},
  {id:"m2d",module:"Módulo 2",moduleColor:C.amber,icon:"🧬",
   q:"Qual informação familiar é mais útil para prevenir hipertensão?",
   opts:["Histórico de pressão alta, AVC, infarto e diabetes","Marca de celular dos familiares","Time de futebol da família","Altura exata dos primos"],correct:0,
   exp:"Conhecer doenças cardiovasculares na família ajuda a identificar risco aumentado e agir mais cedo."},
  {id:"m2e",module:"Módulo 2",moduleColor:C.amber,icon:"🧬",
   q:"Se há hipertensão na família, qual atitude é melhor?",
   opts:["Ignorar porque é inevitável","Monitorar, melhorar hábitos e procurar orientação","Tomar remédio sem consulta","Parar todas as atividades físicas"],correct:1,
   exp:"Histórico familiar aumenta risco, mas hábitos saudáveis e acompanhamento reduzem muito a chance de complicações."},
  {id:"m2f",module:"Módulo 2",moduleColor:C.amber,icon:"🧬",
   q:"Por que conversar com avós e pais sobre saúde ajuda?",
   opts:["Porque substitui consulta médica","Porque revela padrões de risco que podem se repetir","Porque muda instantaneamente seus genes","Porque evita qualquer exame"],correct:1,
   exp:"A conversa familiar revela pistas importantes para prevenção, como hipertensão, AVC e doenças cardíacas precoces."},
  {id:"m2g",module:"Módulo 2",moduleColor:C.amber,icon:"🧬",
   q:"Qual pergunta é útil para mapear risco familiar?",
   opts:["Alguém mede pressão ou usa remédio para pressão?","Qual série todo mundo assiste?","Quem tem o celular mais novo?","Quem dorme mais tarde nas férias?"],correct:0,
   exp:"Perguntar sobre pressão, remédios, AVC, infarto e diabetes ajuda a entender o risco familiar."},
  {id:"m2h",module:"Módulo 2",moduleColor:C.amber,icon:"🧬",
   q:"Se a família tem muito caso de hipertensão, o que isso muda?",
   opts:["Nada, porque adolescente nunca tem risco","Mostra que vale prevenir e medir mais cedo","Obriga todos a tomar o mesmo remédio","Impede qualquer esporte"],correct:1,
   exp:"Histórico familiar não é sentença, mas é sinal para cuidar antes: medir, conversar com profissionais e melhorar hábitos."},
  // ── Módulo 3 ──────────────────────────────────────────────────────────────
  {id:"m3a",module:"Módulo 3",moduleColor:C.green,icon:"🛡️",
   q:"Qual dieta foi criada especificamente para combater a hipertensão?",
   opts:["Dieta Keto","Dieta DASH","Dieta Paleolítica","Jejum Intermitente"],correct:1,
   exp:"A dieta DASH (Dietary Approaches to Stop Hypertension) reduz a PA em até 11 mmHg. Rica em frutas, vegetais e pobre em sódio."},
  {id:"m3b",module:"Módulo 3",moduleColor:C.green,icon:"🛡️",
   q:"Quantos minutos de exercício moderado por semana são recomendados para reduzir o risco de HAS?",
   opts:["30 minutos","60 minutos","150 minutos","500 minutos"],correct:2,
   exp:"A OMS recomenda 150 min/semana de atividade moderada — equivale a apenas 30 minutos, 5 dias por semana!"},
  {id:"m3c",module:"Módulo 3",moduleColor:C.green,icon:"🛡️",
   q:"Qual alimento protege ativamente contra a hipertensão por ser rico em potássio?",
   opts:["Salsicha","Banana","Refrigerante diet","Macarrão instantâneo"],correct:1,
   exp:"O potássio da banana relaxa os vasos e neutraliza parte do efeito do sódio. Banana diária = aliada do coração!"},
  {id:"m3d",module:"Módulo 3",moduleColor:C.green,icon:"🛡️",
   q:"Qual troca ajuda a reduzir o sódio no dia a dia?",
   opts:["Temperos naturais no lugar de temperos prontos","Mais salgadinho no lanche","Miojo com todo o sachê","Refrigerante no lugar de água"],correct:0,
   exp:"Temperos naturais como alho, cebola, limão e ervas dão sabor com menos sódio."},
  {id:"m3e",module:"Módulo 3",moduleColor:C.green,icon:"🛡️",
   q:"Qual prática ajuda sono e pressão ao mesmo tempo?",
   opts:["Usar celular até dormir","Criar rotina de sono e reduzir tela à noite","Virar a noite estudando sempre","Tomar energético de madrugada"],correct:1,
   exp:"Sono regular e menos tela à noite reduzem estresse fisiológico e ajudam no controle da pressão."},
  {id:"m3f",module:"Módulo 3",moduleColor:C.green,icon:"🛡️",
   q:"Qual é uma meta simples de movimento para começar?",
   opts:["Ficar sentado o dia todo","Caminhar 30 minutos em vários dias da semana","Fazer só um treino por ano","Evitar educação física"],correct:1,
   exp:"Caminhadas regulares já contam como atividade física e ajudam coração, vasos e controle de peso."},
  {id:"m3g",module:"Módulo 3",moduleColor:C.green,icon:"🛡️",
   q:"Qual escolha é melhor antes de dormir?",
   opts:["Energetico para estudar mais","Diminuir telas e manter rotina de sono","Salgadinho bem salgado","Virar a noite no celular"],correct:1,
   exp:"Sono regular reduz estresse fisiológico e ajuda o corpo a regular pressão, fome e energia."},
  {id:"m3h",module:"Módulo 3",moduleColor:C.green,icon:"🛡️",
   q:"Qual lanche combina melhor com prevenção?",
   opts:["Fruta e água","Salgadinho com refrigerante","Miojo com sachê completo","Embutido com molho pronto"],correct:0,
   exp:"Frutas, água e comida menos processada ajudam a reduzir açúcar, sódio e excesso de calorias."},
  // ── Módulo 4 ──────────────────────────────────────────────────────────────
  {id:"m4a",module:"Módulo 4",moduleColor:C.red,icon:"🔍",
   q:"Qual é o sintoma mais clássico de uma crise hipertensiva severa?",
   opts:["Febre alta","Tosse seca intensa","Dor de cabeça forte na nuca","Coceira na pele"],correct:2,
   exp:"A cefaleia occipital (nuca) é o sintoma mais característico da hipertensão severa, especialmente ao acordar."},
  {id:"m4b",module:"Módulo 4",moduleColor:C.red,icon:"🔍",
   q:"Por que a hipertensão é chamada de 'assassina silenciosa'?",
   opts:["Porque mata à noite","Porque não tem sintomas na maioria dos casos","Porque é discreta nas consultas","Porque só aparece em idosos"],correct:1,
   exp:"Cerca de 75% dos hipertensos não sabem que têm a doença. Sem sintomas visíveis, a PA alta danifica órgãos silenciosamente por anos."},
  {id:"m4c",module:"Módulo 4",moduleColor:C.red,icon:"🔍",
   q:"Qual sintoma NÃO é associado à hipertensão severa?",
   opts:["Dor de cabeça na nuca","Visão embaçada","Tontura","Febre acima de 39°C"],correct:3,
   exp:"Febre não é sintoma de HAS. Os sinais de crise hipertensiva incluem cefaleia occipital, visão turva, tontura e sangramento nasal."},
  {id:"m4d",module:"Módulo 4",moduleColor:C.red,icon:"🔍",
   q:"O que torna a hipertensão perigosa mesmo sem sintomas?",
   opts:["Ela pode danificar vasos e órgãos lentamente","Ela muda a cor da pele","Ela sempre dá febre","Ela só aparece durante esportes"],correct:0,
   exp:"A pressão alta pode machucar coração, rins, cérebro e olhos por muito tempo antes de gerar sinais claros."},
  {id:"m4e",module:"Módulo 4",moduleColor:C.red,icon:"🔍",
   q:"Qual sinal pode aparecer em uma crise hipertensiva?",
   opts:["Visão embaçada ou dor forte na cabeça","Crescimento instantâneo","Cabelo ficando branco","Alergia a frutas"],correct:0,
   exp:"Visão embaçada, dor forte na cabeça, tontura e falta de ar podem indicar situação de alerta."},
  {id:"m4f",module:"Módulo 4",moduleColor:C.red,icon:"🔍",
   q:"Qual é a melhor forma de confirmar pressão alta?",
   opts:["Adivinhar pelos sintomas","Medir com aparelho adequado e repetir quando necessário","Olhar a cor dos olhos","Contar quantas horas usou celular"],correct:1,
   exp:"A confirmação depende de medidas corretas da pressão, idealmente com orientação de profissional de saúde."},
  {id:"m4g",module:"Módulo 4",moduleColor:C.red,icon:"🔍",
   q:"Qual frase sobre sintomas de hipertensão está correta?",
   opts:["Sempre dá sintoma forte","Pode não dar sintoma por muito tempo","Só dá coceira","Só aparece quando a pessoa corre"],correct:1,
   exp:"A hipertensão muitas vezes é silenciosa. Por isso medir a pressão é tão importante."},
  {id:"m4h",module:"Módulo 4",moduleColor:C.red,icon:"🔍",
   q:"Qual conjunto de sinais pede atenção urgente?",
   opts:["Dor no peito, falta de ar e confusão","Unha grande e cabelo seco","Fome e sono depois da escola","Vontade de jogar"],correct:0,
   exp:"Dor no peito, falta de ar, confusão, fraqueza em um lado do corpo ou visão alterada podem indicar emergência."},
  // ── Módulo 5 ──────────────────────────────────────────────────────────────
  {id:"m5a",module:"Módulo 5",moduleColor:C.orange,icon:"⚠️",
   q:"Qual é a consequência mais grave da hipertensão não controlada no cérebro?",
   opts:["Dor de cabeça crônica","Perda de memória leve","AVC (derrame cerebral)","Alergia cerebral"],correct:2,
   exp:"O AVC é a consequência mais grave — a HAS é responsável por 70% dos AVCs no Brasil."},
  {id:"m5b",module:"Módulo 5",moduleColor:C.orange,icon:"⚠️",
   q:"Quantos AVCs no Brasil têm hipertensão como principal fator de risco?",
   opts:["20%","45%","70%","95%"],correct:2,
   exp:"70% dos AVCs têm HAS como principal causa. Controlar a PA sistólica em 10 mmHg reduz o risco em 41%."},
  {id:"m5c",module:"Módulo 5",moduleColor:C.orange,icon:"⚠️",
   q:"O que pode acontecer com os olhos de quem tem hipertensão severa sem controle?",
   opts:["Mudança de cor dos olhos","Danos na retina podendo causar cegueira","Necessidade de óculos mais fortes","Olhos permanentemente avermelhados"],correct:1,
   exp:"A retinopatia hipertensiva danifica os vasos da retina, podendo causar perda parcial ou total da visão. Uma das complicações mais graves da HAS."},
  {id:"m5d",module:"Módulo 5",moduleColor:C.orange,icon:"⚠️",
   q:"Qual órgão pode ser afetado pela hipertensão além do coração?",
   opts:["Rins","Cabelo","Unhas apenas","Dentes de leite"],correct:0,
   exp:"Os rins têm muitos vasos pequenos e podem ser danificados pela pressão alta persistente."},
  {id:"m5e",module:"Módulo 5",moduleColor:C.orange,icon:"⚠️",
   q:"Como a hipertensão prejudica o coração com o tempo?",
   opts:["Faz o coração trabalhar contra mais pressão","Faz o coração virar músculo do braço","Impede qualquer batimento","Sempre causa febre"],correct:0,
   exp:"Com pressão alta, o coração precisa fazer mais força para bombear sangue, o que pode causar sobrecarga."},
  {id:"m5f",module:"Módulo 5",moduleColor:C.orange,icon:"⚠️",
   q:"Qual é a melhor ideia sobre as consequências da hipertensão?",
   opts:["Só importam depois dos 80 anos","Podem ser prevenidas com controle e hábitos desde cedo","Não atingem adolescentes nunca","Desaparecem com refrigerante diet"],correct:1,
   exp:"Prevenção precoce reduz risco de AVC, infarto, doença renal e danos nos olhos ao longo da vida."},
  {id:"m5g",module:"Módulo 5",moduleColor:C.orange,icon:"⚠️",
   q:"Por que cuidar da pressão ainda jovem importa?",
   opts:["Porque dano nos vasos pode acumular com o tempo","Porque pressão alta melhora com mais sal","Porque só vale para atletas","Porque evita precisar dormir"],correct:0,
   exp:"Pressão alta repetida machuca vasos e órgãos aos poucos. Quanto antes cuidar, menor o risco futuro."},
  {id:"m5h",module:"Módulo 5",moduleColor:C.orange,icon:"⚠️",
   q:"Qual consequência pode aparecer quando a pressão fica alta por anos?",
   opts:["Rins sobrecarregados e coração mais exigido","Visão noturna de super-herói","Crescimento mais rápido","Imunidade perfeita"],correct:0,
   exp:"Hipertensão persistente pode afetar rins, coração, cérebro e olhos."},
  // ── Módulo 6 ──────────────────────────────────────────────────────────────
  {id:"m6a",module:"Módulo 6",moduleColor:C.teal,icon:"🏥",
   q:"Onde você pode medir a pressão arterial GRATUITAMENTE no Brasil?",
   opts:["Só em hospitais particulares","Na UBS (Unidade Básica de Saúde)","Apenas com receita médica","Só em laboratórios especializados"],correct:1,
   exp:"As UBSs (postos de saúde do SUS) oferecem medição gratuita em todo o Brasil — sem precisar de receita."},
  {id:"m6b",module:"Módulo 6",moduleColor:C.teal,icon:"🏥",
   q:"Qual é o número correto para chamar o SAMU no Brasil?",
   opts:["190","192","193","197"],correct:1,
   exp:"192 é o número do SAMU. Funciona 24h, gratuitamente, em todo o Brasil. Salve agora no seu celular!"},
  {id:"m6c",module:"Módulo 6",moduleColor:C.teal,icon:"🏥",
   q:"Ao perceber que alguém está em crise hipertensiva, o que NÃO se deve fazer?",
   opts:["Manter a pessoa deitada e calma","Ligar para o SAMU (192)","Dar os remédios prescritos se consciente","Dar aspirina para 'diluir o sangue'"],correct:3,
   exp:"Aspirina não trata crise hipertensiva. O correto é manter calma, chamar o SAMU e dar apenas os remédios já prescritos para HAS."},
  {id:"m6d",module:"Módulo 6",moduleColor:C.teal,icon:"🏥",
   q:"Quem pode ajudar a acompanhar pressão alta na comunidade?",
   opts:["UBS, equipe de saúde e familiares","Apenas influenciadores","Só lojas de suplemento","Ninguém, deve ser segredo"],correct:0,
   exp:"UBS, profissionais de saúde e rede familiar ajudam no acompanhamento e na adesão aos cuidados."},
  {id:"m6e",module:"Módulo 6",moduleColor:C.teal,icon:"🏥",
   q:"Qual atitude é correta ao ajudar alguém com pressão alta?",
   opts:["Incentivar acompanhamento e hábitos saudáveis","Mandar parar remédio sozinho","Oferecer muito sal para animar","Esconder sintomas graves"],correct:0,
   exp:"Apoio prático, acompanhamento e hábitos saudáveis são formas seguras de ajudar."},
  {id:"m6f",module:"Módulo 6",moduleColor:C.teal,icon:"🏥",
   q:"Quando há dor no peito, falta de ar ou confusão mental junto com pressão muito alta, o que fazer?",
   opts:["Esperar passar jogando videogame","Procurar ajuda urgente ou chamar o SAMU 192","Tomar qualquer remédio de outra pessoa","Fazer exercício intenso"],correct:1,
   exp:"Sinais graves junto com pressão alta pedem atendimento urgente. No Brasil, o SAMU atende pelo 192."},
  {id:"m6g",module:"Módulo 6",moduleColor:C.teal,icon:"🏥",
   q:"Qual atitude ajuda sua família de forma segura?",
   opts:["Guardar foto dos remédios usados pelos familiares","Misturar remédios para fazer efeito rápido","Mandar parar tratamento quando melhorar","Trocar consulta por dicas de internet"],correct:0,
   exp:"Saber quais remédios a pessoa usa ajuda muito em emergências e consultas."},
  {id:"m6h",module:"Módulo 6",moduleColor:C.teal,icon:"🏥",
   q:"Qual é um bom jeito de virar multiplicador de saúde?",
   opts:["Compartilhar informação confiável e incentivar medição","Assustar todo mundo com fake news","Prometer cura rápida","Receitar remédio para amigos"],correct:0,
   exp:"Adolescente também pode ajudar: falar sobre prevenção, orientar a medir pressão e buscar serviços de saúde."},
  // ── extras M1 ─────────────────────────────────────────────────────────────
  {id:"m1i",module:"Módulo 1",moduleColor:C.red,icon:"❤️",
   q:"Por que anabolizante sem orientação médica é risco para a pressão?",
   opts:["Porque sempre hidrata melhor","Porque pode elevar a PA e sobrecarregar o coração","Porque reduz o sódio automaticamente","Porque só afeta a pele"],correct:1,
   exp:"Anabolizantes e muitos estimulantes podem elevar pressão, batimentos e trazer danos a órgãos."},
  {id:"m1j",module:"Módulo 1",moduleColor:C.red,icon:"❤️",
   q:"Qual combinação é especialmente arriscada para o coração do adolescente?",
   opts:["Água + caminhada","Sono + fruta","Energético + treino intenso / anabolizante","Alongamento + respiração"],correct:2,
   exp:"Estimulante + esforço (ou anabolizante) pode disparar batimentos, pressão e mal-estar."},
  {id:"m1k",module:"Módulo 1",moduleColor:C.red,icon:"❤️",
   q:"O que fazer se um 'emagrecedor' sem rótulo for oferecido na academia?",
   opts:["Comprar porque é natural","Recusar e buscar orientação profissional","Dividir a dose com amigo","Postar o antes e depois"],correct:1,
   exp:"Produto sem procedência pode esconder estimulantes que sobem a pressão."},
  {id:"m1l",module:"Módulo 1",moduleColor:C.red,icon:"❤️",
   q:"Qual hábito ajuda mais que atalho químico para mudar o corpo?",
   opts:["Treino consistente, sono e alimentação","Ciclo curto de anabolizante","Jejum extremo todo dia","Pré-treino em dose dupla"],correct:0,
   exp:"Resultado sustentável vem de rotina — não de substância irregular."},
  // ── extras M2 ─────────────────────────────────────────────────────────────
  {id:"m2i",module:"Módulo 2",moduleColor:C.amber,icon:"🧬",
   q:"Se alguém da família usa remédio para pressão, o que isso sugere?",
   opts:["Que você nunca precisará medir","Que vale acompanhar hábitos e medir mais cedo","Que todos devem tomar o mesmo remédio","Que esporte fica proibido"],correct:1,
   exp:"Tratamento na família é pista de risco e de cuidado preventivo — não cópia de remédio."},
  {id:"m2j",module:"Módulo 2",moduleColor:C.amber,icon:"🧬",
   q:"Qual atitude familiar protege contra hipertensão?",
   opts:["Esconder diagnósticos","Conversar sobre PA, AVC, diabetes e hábitos","Usar remédio um do outro","Evitar UBS juntos"],correct:1,
   exp:"Conversar revela padrões e abre caminho para prevenção em rede."},
  {id:"m2k",module:"Módulo 2",moduleColor:C.amber,icon:"🧬",
   q:"Histórico familiar de HAS significa que:",
   opts:["A doença é inevitável","O risco sobe, mas hábitos ainda mudam o jogo","Só importa depois dos 70 anos","Exercício piora tudo"],correct:1,
   exp:"Genes aumentam risco; prevenção e acompanhamento reduzem complicações."},
  {id:"m2l",module:"Módulo 2",moduleColor:C.amber,icon:"🧬",
   q:"Por que perguntar sobre AVC/infarto precoce na família ajuda?",
   opts:["Porque é fofoca inútil","Porque sinaliza risco cardiovascular mais alto","Porque substitui todo exame","Porque cura hipertensão"],correct:1,
   exp:"Eventos precoces na família são alerta para medir e cuidar mais cedo."},
  // ── extras M3 ─────────────────────────────────────────────────────────────
  {id:"m3i",module:"Módulo 3",moduleColor:C.green,icon:"🛡️",
   q:"Qual é a melhor resposta se oferecerem anabolizante na academia?",
   opts:["Aceitar para secar rápido","Recusar e buscar plano com profissional","Usar metade da dose","Misturar com energético"],correct:1,
   exp:"Recusar ciclo informal e buscar orientação é prevenção cardiovascular."},
  {id:"m3j",module:"Módulo 3",moduleColor:C.green,icon:"🛡️",
   q:"Como reduzir sódio oculto de verdade?",
   opts:["Só tirar o saleiro e manter miojo diário","Ler rótulo e trocar temperos prontos por ervas","Trocar sal por shoyu à vontade","Beber menos água"],correct:1,
   exp:"Sódio escondido está em industrializados; rótulo e tempero natural ajudam."},
  {id:"m3k",module:"Módulo 3",moduleColor:C.green,icon:"🛡️",
   q:"Qual estratégia deixa o game/tela menos arriscado para a pressão?",
   opts:["Pausas, água e horário de sono","Maratonar 6h sem levantar","Virar a noite na ranked","Salgadinho + refrigerante sem pausa"],correct:0,
   exp:"Pausas e sono quebram o combo sedentarismo + estresse."},
  {id:"m3l",module:"Módulo 3",moduleColor:C.green,icon:"🛡️",
   q:"Qual uso do SUS/UBS ajuda na prevenção?",
   opts:["Só ir em emergência grave","Medir pressão e fazer acompanhamento gratuito","Nunca ir se estiver bem","Pedir remédio de outra pessoa"],correct:1,
   exp:"UBS mede pressão de graça e apoia prevenção familiar."},
  // ── extras M4 ─────────────────────────────────────────────────────────────
  {id:"m4i",module:"Módulo 4",moduleColor:C.red,icon:"🔍",
   q:"Qual sintoma combina mais com alerta de pressão muito alta?",
   opts:["Dor de cabeça na nuca com visão turva","Dor de joelho isolada","Coceira leve","Unha quebradiça"],correct:0,
   exp:"Cefaleia occipital + visão turva são sinais clássicos de alerta."},
  {id:"m4j",module:"Módulo 4",moduleColor:C.red,icon:"🔍",
   q:"Por que febre alta NÃO confirma hipertensão?",
   opts:["Porque febre é típica de infecção, não de HAS","Porque febre sempre baixa a pressão","Porque só idoso tem febre","Porque febre cura vasos"],correct:0,
   exp:"Febre aponta infecção; HAS severa tem outros sinais."},
  {id:"m4k",module:"Módulo 4",moduleColor:C.red,icon:"🔍",
   q:"Se houver falta de ar + dor de cabeça forte, o melhor é:",
   opts:["Ignorar e dormir","Contar para adulto e buscar avaliação","Tomar energético","Aumentar o sal"],correct:1,
   exp:"Sinais fortes pedem ajuda — não automedicação."},
  {id:"m4l",module:"Módulo 4",moduleColor:C.red,icon:"🔍",
   q:"Qual frase é verdadeira sobre sintomas de HAS?",
   opts:["Sempre doem todos os dias","Podem faltar por anos enquanto o dano acumula","Só aparecem ao correr","Sempre vêm com coceira"],correct:1,
   exp:"A 'assassina silenciosa' pode não dar sintoma cedo."},
  // ── extras M5 ─────────────────────────────────────────────────────────────
  {id:"m5i",module:"Módulo 5",moduleColor:C.orange,icon:"⚠️",
   q:"Qual consequência está ligada à HAS não controlada?",
   opts:["AVC, infarto e dano renal","Crescimento ilimitado de músculo","Imunidade perfeita","Visão noturna"],correct:0,
   exp:"Órgãos-alvo: cérebro, coração, rins e olhos."},
  {id:"m5j",module:"Módulo 5",moduleColor:C.orange,icon:"⚠️",
   q:"Em suspeita de AVC, a melhor ação inicial é:",
   opts:["Esperar passar","Ligar SAMU 192","Dar aspirina de qualquer jeito","Fazer exercício"],correct:1,
   exp:"Tempo é cérebro. SAMU inicia cuidado rápido."},
  {id:"m5k",module:"Módulo 5",moduleColor:C.orange,icon:"⚠️",
   q:"Por que anabolizante entra na conversa de consequências?",
   opts:["Porque melhora sempre a PA","Porque pode acelerar dano cardiovascular","Porque substitui treino","Porque é obrigatório na academia"],correct:1,
   exp:"Uso irregular eleva risco de pressão alta e sobrecarga cardíaca."},
  {id:"m5l",module:"Módulo 5",moduleColor:C.orange,icon:"⚠️",
   q:"Obesidade na adolescência aumenta risco de HAS porque:",
   opts:["Não tem relação","Excesso de peso e inflamação mexe com a pressão","Só afeta a pele","Impede qualquer esporte para sempre"],correct:1,
   exp:"Peso em excesso é grande motor de HAS jovem; perda moderada ajuda."},
  // ── extras M6 ─────────────────────────────────────────────────────────────
  {id:"m6i",module:"Módulo 6",moduleColor:C.teal,icon:"🏥",
   q:"Qual número chama o SAMU no Brasil?",
   opts:["190","192","193","180"],correct:1,
   exp:"192 = SAMU, 24h, gratuito."},
  {id:"m6j",module:"Módulo 6",moduleColor:C.teal,icon:"🏥",
   q:"Como ajudar um familiar hipertenso no dia a dia?",
   opts:["Lembrar medicação e hábitos, sem trocar remédio sozinho","Misturar remédios para 'acelerar'","Esconder a pressão alta","Oferecer sal extra"],correct:0,
   exp:"Apoio prático + adesão + hábitos; mudança de remédio é com profissional."},
  {id:"m6k",module:"Módulo 6",moduleColor:C.teal,icon:"🏥",
   q:"Por que guardar foto das caixas de remédio ajuda?",
   opts:["Porque fica bonito no feed","Porque em emergência a equipe precisa saber o que a pessoa usa","Porque substitui consulta","Porque evita beber água"],correct:1,
   exp:"Informação de medicação poupa minutos críticos."},
  {id:"m6l",module:"Módulo 6",moduleColor:C.teal,icon:"🏥",
   q:"Onde medir pressão de graça com a família?",
   opts:["Somente hospital particular","UBS / posto de saúde (SUS)","Só em competição esportiva","Em casa sem aparelho, adivinhando"],correct:1,
   exp:"UBS oferece medição gratuita em todo o Brasil."},
];

// Sorteia perguntas do quiz final: 2 por módulo (12 total), intercaladas para módulos diferentes em sequência
const FINAL_QUIZ_PER_MODULE = 2;
function pickFinalQuiz(){
  const modules=["Módulo 1","Módulo 2","Módulo 3","Módulo 4","Módulo 5","Módulo 6"];
  const piles=modules.map(mod=>{
    const pool=shuffle(FINAL_QUIZ_BANK.filter(q=>q.module===mod));
    return pool.slice(0, FINAL_QUIZ_PER_MODULE);
  });
  // intercala: rodada1 uma de cada módulo (ordem sorteada), depois rodada2
  const out=[];
  for(let round=0; round<FINAL_QUIZ_PER_MODULE; round++){
    const order=shuffle([...piles.keys()]);
    order.forEach(i=>{ if(piles[i][round]) out.push(piles[i][round]); });
  }
  return out;
}

function QuizFinalIntro({finalQuiz,onStart}){
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"}}>
      <div style={{textAlign:"center",background:`${C.purple}11`,border:`1px solid ${C.purple}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 50px ${C.purple}15`}}>
        <div style={{fontSize:64,marginBottom:12,animation:"hb 1.4s ease infinite"}}>🎯</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:C.purple,marginBottom:8}}>QUIZ FINAL</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:30,color:C.white,lineHeight:1.1,marginBottom:12}}>DESAFIO DO MESTRE</div>
        <p style={{color:C.grayLt,fontSize:14,lineHeight:1.7}}>12 perguntas sorteadas do banco ampliado — 2 de cada módulo, intercaladas. Você está pronto?</p>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
        {finalQuiz.map(q=>(
          <div key={q.id} style={{background:C.surface,border:`1px solid ${q.moduleColor}33`,borderRadius:12,padding:"10px 8px",textAlign:"center"}}>
            <div style={{fontSize:20}}>{q.icon}</div>
            <div style={{color:q.moduleColor,fontWeight:800,fontSize:11}}>{q.module}</div>
          </div>
        ))}
      </div>
      <div style={{background:C.card,borderRadius:14,padding:14,border:`1px solid ${C.border}`}}>
        {[["🎯","12 perguntas — 2 de cada módulo, intercaladas"],["✅","Acerto: +20 pontos"],["❌","Erro: feedback educativo"],["🏆","Acerte tudo: título MESTRE DA SAÚDE"]].map(([ic,tx])=>(
          <div key={tx} style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
            <span style={{fontSize:16,flexShrink:0}}>{ic}</span>
            <span style={{color:C.grayLt,fontSize:13}}>{tx}</span>
          </div>
        ))}
      </div>
      <Btn onClick={onStart} color={C.purple} size="lg" style={{width:"100%"}}>🎯 INICIAR QUIZ FINAL</Btn>
    </div>
  );
}

function QuizFinal({finalQuiz,onFinish}){
  const [qi,setQi]=useState(0);
  const [answers,setAnswers]=useState([]);
  const [sel,setSel]=useState(null);
  const [showFeedback,setShowFeedback]=useState(false);
  const q=finalQuiz[qi];
  const isCorrect=sel===q?.correct;

  const choose=(i)=>{
    if(showFeedback)return;
    if(i===q.correct)SFX.correct();else SFX.wrong();
    setSel(i);
    setShowFeedback(true);
  };
  const next=()=>{
    const newAnswers=[...answers,{qi,sel,correct:sel===q.correct}];
    setAnswers(newAnswers);
    if(qi<finalQuiz.length-1){setQi(v=>v+1);setSel(null);setShowFeedback(false);}
    else{const sc=newAnswers.filter(a=>a.correct).length*20;onFinish(sc,newAnswers);}
  };

  if(!q)return null;
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"slideIn .35s ease"}}>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <Tag label={q.module} color={q.moduleColor}/>
        <span style={{color:C.gray,fontSize:13,marginLeft:"auto"}}>{qi+1}/{finalQuiz.length}</span>
      </div>
      <ProgressBar value={qi} max={finalQuiz.length} color={q.moduleColor}/>
      <div style={{background:C.card,border:`1px solid ${q.moduleColor}33`,borderRadius:16,padding:20,boxShadow:`0 0 24px ${q.moduleColor}10`}}>
        <div style={{fontSize:36,marginBottom:8}}>{q.icon}</div>
        <p style={{color:C.white,fontSize:17,fontWeight:800,lineHeight:1.4,margin:0}}>{q.q}</p>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:9}}>
        {q.opts.map((opt,i)=>{
          let bg=C.surface,border=`2px solid ${C.border}`,color=C.grayLt;
          if(showFeedback){
            if(i===q.correct){bg=`${C.green}22`;border=`2px solid ${C.green}`;color=C.white;}
            else if(i===sel&&i!==q.correct){bg=`${C.red}22`;border=`2px solid ${C.red}`;color=C.white;}
            else{border=`2px solid ${C.border}44`;}
          } else if(sel===i){bg=`${q.moduleColor}22`;border=`2px solid ${q.moduleColor}`;color=C.white;}
          return(
            <button key={i} onClick={()=>choose(i)} style={{display:"flex",alignItems:"center",gap:12,padding:"13px 15px",background:bg,border,borderRadius:13,textAlign:"left",animation:showFeedback&&i===sel?(i===q.correct?"correctPop .45s ease":"wrongBuzz .42s ease"):"none"}}>
              <div style={{width:28,height:28,borderRadius:8,flexShrink:0,background:showFeedback&&i===q.correct?C.green:showFeedback&&i===sel&&i!==q.correct?C.red:`${q.moduleColor}22`,border:`2px solid ${showFeedback&&i===q.correct?C.green:showFeedback&&i===sel&&i!==q.correct?C.red:q.moduleColor}`,display:"flex",alignItems:"center",justifyContent:"center",color:"#000",fontWeight:900,fontSize:12}}>
                {showFeedback&&i===q.correct?"✓":showFeedback&&i===sel&&i!==q.correct?"✗":String.fromCharCode(65+i)}
              </div>
              <span style={{color,fontWeight:sel===i||showFeedback?700:500,fontSize:14,lineHeight:1.4}}>{opt}</span>
            </button>
          );
        })}
      </div>
      {showFeedback&&(
        <div style={{animation:"fadeUp .3s ease"}}>
          <div style={{background:isCorrect?`${C.green}15`:`${C.red}15`,border:`1px solid ${isCorrect?C.green:C.red}44`,borderRadius:12,padding:"12px 14px",marginBottom:10}}>
            <div style={{fontWeight:800,color:isCorrect?C.green:C.red,fontSize:14,marginBottom:4}}>{isCorrect?"✅ Correto! +20 pts":"❌ Não foi dessa vez..."}</div>
            <p style={{color:C.grayLt,fontSize:13,lineHeight:1.6,margin:0}}>{q.exp}</p>
          </div>
          <Btn onClick={next} color={q.moduleColor} size="lg" style={{width:"100%",color:"#000"}}>
            {qi<finalQuiz.length-1?"PRÓXIMA PERGUNTA →":"🏆 VER RESULTADO FINAL"}
          </Btn>
        </div>
      )}
    </div>
  );
}

function playVictorySound(){
  try{
    const ctx=new(window.AudioContext||window.webkitAudioContext)();
    const play=()=>{
    // Arpejo ascendente
    [[523,0],[659,0.14],[784,0.28],[1047,0.42]].forEach(([f,d])=>{
      const o=ctx.createOscillator(),g=ctx.createGain();
      o.connect(g);g.connect(ctx.destination);
      o.frequency.value=f;o.type="triangle";
      const t=ctx.currentTime+d;
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(0.28,t+0.04);g.gain.linearRampToValueAtTime(0,t+0.28);
      o.start(t);o.stop(t+0.32);
    });
    // Acorde final sustentado
    [523,659,784,1047].forEach(f=>{
      const o=ctx.createOscillator(),g=ctx.createGain();
      o.connect(g);g.connect(ctx.destination);
      o.frequency.value=f;o.type="sine";
      const t=ctx.currentTime+0.65;
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(0.16,t+0.06);g.gain.linearRampToValueAtTime(0,t+1.1);
      o.start(t);o.stop(t+1.2);
    });
    // Shimmer de estrelas (notas altas rápidas)
    [1319,1568,2093,1568,1319].forEach((f,i)=>{
      const o=ctx.createOscillator(),g=ctx.createGain();
      o.connect(g);g.connect(ctx.destination);
      o.frequency.value=f;o.type="sine";
      const t=ctx.currentTime+1.9+i*0.09;
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(0.09,t+0.02);g.gain.linearRampToValueAtTime(0,t+0.12);
      o.start(t);o.stop(t+0.15);
    });
    };
    if(ctx.state==="suspended"){ctx.resume().then(play);}else{play();}
  }catch(e){}
}

const SFX={
  _ctx:null,
  muted:false,
  setMuted(v){this.muted=v;},
  _get(){if(!this._ctx)this._ctx=new(window.AudioContext||window.webkitAudioContext)();return this._ctx;},
  _play(fn){if(this.muted)return;try{const ctx=this._get();if(ctx.state==="suspended"){ctx.resume().then(()=>fn(ctx));}else{fn(ctx);}}catch(e){}},
  _tone(ctx,freq,delay=0,dur=.16,type="sine",vol=.14,dest=ctx.destination){
    const o=ctx.createOscillator(),g=ctx.createGain();o.connect(g);g.connect(dest);
    o.type=type;o.frequency.value=freq;const t=ctx.currentTime+delay;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    o.start(t);o.stop(t+dur+.02);
  },
  click(){this._play(ctx=>{
    this._tone(ctx,920,0,.07,"sine",.08);
  })},
  correct(){this._play(ctx=>{
    [[523,0],[659,0.08],[784,0.16],[1047,0.25]].forEach(([f,d])=>this._tone(ctx,f,d,.22,"triangle",.17));
  })},
  wrong(){this._play(ctx=>{
    [[196,0],[164,0.11],[130,0.22]].forEach(([f,d])=>this._tone(ctx,f,d,.18,"sawtooth",.13));
  })},
  levelUp(){this._play(ctx=>{
    [[392,0],[523,0.1],[659,0.2],[784,0.3],[1175,0.45]].forEach(([f,d])=>this._tone(ctx,f,d,.25,"triangle",.18));
  })},
  combo(){this._play(ctx=>{
    [[784,0],[1047,0.07],[1319,0.14],[1760,0.22],[2093,0.3]].forEach(([f,d])=>this._tone(ctx,f,d,.14,"sine",.16));
  })},
  unlock(){this._play(ctx=>{
    [[330,0],[392,0.08],[523,0.17],[784,0.32]].forEach(([f,d])=>this._tone(ctx,f,d,.28,"triangle",.16));
    [1175,1568,1976].forEach((f,i)=>this._tone(ctx,f,.55+i*.06,.13,"sine",.08));
  })},
  heartbeat(){this._play(ctx=>{
    this._tone(ctx,72,0,.1,"sine",.09);
    this._tone(ctx,58,.16,.12,"sine",.07);
  })},
};

const CONFETTI_COLORS=["#ffd166","#00f5a0","#e51b3f","#00c9ff","#a855f7","#ff8c42","#f0f4ff","#ff4d6d"];

function Confetti(){
  const pieces=useRef(
    Array.from({length:48},(_,i)=>({
      id:i,
      x:Math.random()*100,
      color:CONFETTI_COLORS[i%CONFETTI_COLORS.length],
      size:6+Math.random()*8,
      delay:Math.random()*1.4,
      dur:2.2+Math.random()*1.8,
      shape:Math.random()>.5?"circle":"rect",
      rotate:Math.random()*360,
    }))
  ).current;
  return(
    <div style={{position:"fixed",inset:0,zIndex:10,pointerEvents:"none",overflow:"hidden"}}>
      {pieces.map(p=>(
        <div key={p.id} style={{
          position:"absolute",top:-20,left:`${p.x}%`,
          width:p.size,height:p.size,
          background:p.color,
          borderRadius:p.shape==="circle"?"50%":"3px",
          opacity:0,
          animation:`confettiFall ${p.dur}s ${p.delay}s ease-in forwards`,
          transform:`rotate(${p.rotate}deg)`,
        }}/>
      ))}
    </div>
  );
}

function TrophyAnim({phase}){
  return(
    <div style={{
      position:"relative",display:"inline-block",marginBottom:8,
      width:180,height:180,
      animation:phase===0?"":"trophyIn .7s cubic-bezier(.34,1.56,.64,1) forwards, trophyGlow 2s 0.7s ease infinite",
      opacity:phase===0?0:1,
    }}>
      {phase>=1&&[0,45,90,135,180,225,270,315].map(deg=>(
        <div key={deg} style={{
          position:"absolute",top:"50%",left:"50%",
          width:phase>=2?90:50,height:3,
          background:`linear-gradient(90deg,${C.yellow},transparent)`,
          transformOrigin:"0 50%",
          transform:`translate(0,-50%) rotate(${deg}deg)`,
          opacity:phase>=2?0.45:0.2,
          transition:"all .6s ease",
          borderRadius:2,
          zIndex:0,
        }}/>
      ))}
      <div style={{
        position:"absolute",top:"50%",left:"50%",
        width:phase>=1?160:0,height:phase>=1?160:0,
        borderRadius:"50%",
        background:`radial-gradient(circle,${C.yellow}28,transparent 70%)`,
        transform:"translate(-50%,-50%)",
        transition:"all .5s ease",
        zIndex:0,
      }}/>
      <video
        src={MEDIA.trophyVideo}
        poster={MEDIA.trophyStill}
        autoPlay
        muted
        loop
        playsInline
        style={{
          width:180,height:180,objectFit:"cover",borderRadius:20,
          display:"block",position:"relative",zIndex:1,
          boxShadow:`0 0 36px ${C.yellow}55`,
          background:C.bg,
        }}
      />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// RELATÓRIO EDUCACIONAL
// ═══════════════════════════════════════════════════════════════════════════════
const CAT_TIPS={
  "🍔 Alimentação":{good:"Show! Você come bem 🥗",tip:"Ultraprocessado tem sódio escondido que estressa as artérias sem você perceber. Tenta trocar por comida de verdade!"},
  "🧂 Sal":{good:"Arrasou no sal! 💪",tip:"Sal em excesso deixa as artérias tensas. Tenta usar alho, limão e ervas no lugar — fica até mais gostoso!"},
  "🏃 Exercício":{good:"Corpo em movimento! 🏃",tip:"Ficar parado demais é um dos maiores riscos cardiovasculares. 30 min de movimento por dia já faz diferença real!"},
  "😴 Sono":{good:"Dormindo bem, coração feliz! 😴",tip:"Dormir mal eleva a pressão arterial. Apaga o celular antes de deitar — luz azul atrapalha muito o sono!"},
  "📱 Tela":{good:"Bom equilíbrio com as telas! 📱",tip:"Horas sentado olhando tela = sedentarismo puro. Levanta a cada 1h, dá uma volta, estica o corpo!"},
  "😤 Estresse":{good:"Você gerencia bem o estresse! 😤",tip:"Estresse constante libera cortisol, que sobe a pressão. Respiração, música, conversa — tudo isso ajuda!"},
  "⚖️ Peso":{good:"Peso saudável protege o coração! ⚖️",tip:"Excesso de peso é o principal fator de hipertensão em adolescentes. Pequenas mudanças de hábito somam muito!"},
  "🧬 Família":{good:"Bom conhecimento familiar! 🧬",tip:"Se tem HAS na família seu risco é maior — mas hábitos saudáveis podem quebrar esse ciclo geracional!"},
  "🥤 Bebidas":{good:"Ótimas escolhas de bebida! 🥤",tip:"Energético, refrigerante e álcool sobem a pressão. Água é o melhor drink pra saúde — sem discussão!"},
  "🩺 Saúde":{good:"Você cuida da sua saúde! 🩺",tip:"Medir pressão pelo menos 1x/ano é essencial — a hipertensão não dói, mas faz estrago silenciosamente."},
  "💉 Anabolizantes":{good:"Longe de atalhos perigosos! 💪",tip:"Anabolizante e estimulante sem orientação podem elevar a PA, sobrecarregar o coração e trazer dano sério. Treino + sono + comida vencem 'bomba'."},
};

const MODULE_REPORT={
  "Módulo 1":{name:"Risco e hábitos",color:C.red,tip:"Você entendeu como rotina, sal, sono, tela, peso e saúde preventiva mexem com a pressão."},
  "Módulo 2":{name:"Família e genética",color:C.amber,tip:"Histórico familiar não é sentença. É aviso para medir mais cedo e cuidar melhor."},
  "Módulo 3":{name:"Prevenção",color:C.green,tip:"Prevenção funciona quando vira rotina pequena: movimento, comida menos salgada, sono e apoio."},
  "Módulo 4":{name:"Sintomas e alerta",color:C.red,tip:"Hipertensão pode ficar silenciosa. Sintoma grave junto com pressão alta pede ajuda rápida."},
  "Módulo 5":{name:"Consequências",color:C.orange,tip:"Pressão alta sem controle pode afetar cérebro, coração, rins e olhos. Controle cedo muda futuro."},
  "Módulo 6":{name:"Ação familiar",color:C.teal,tip:"Informação boa vira cuidado quando chega em casa: medir pressão, conversar e buscar UBS."},
};

const CATEGORY_ACTIONS={
  "🍔 Alimentação":"Escolha 1 lanche da semana para trocar por fruta, iogurte, sanduíche simples ou comida de verdade.",
  "🧂 Sal":"Antes de colocar sal, prove. Em casa, teste alho, limão, cebola e ervas no lugar de tempero pronto.",
  "🏃 Exercício":"Marque 30 minutos de movimento em 3 dias da semana. Caminhada, dança, bike ou esporte contam.",
  "😴 Sono":"Escolha um horário para largar celular 30 minutos antes de dormir em dias de escola.",
  "📱 Tela":"A cada 1 hora sentado, levante por 3 minutos. Parece pouco, mas quebra sedentarismo.",
  "😤 Estresse":"Quando bater ansiedade, faça 5 respirações lentas ou fale com alguém de confiança antes de guardar tudo.",
  "⚖️ Peso":"Foque em rotina, não em culpa: água, movimento e comida de verdade na maioria dos dias.",
  "🧬 Família":"Pergunte em casa quem tem pressão alta, AVC, infarto, diabetes ou usa remédio contínuo.",
  "🥤 Bebidas":"Troque refrigerante ou energético por água em pelo menos uma refeição por dia.",
  "🩺 Saúde":"Descubra onde medir pressão perto de casa: UBS, farmácia ou ação de saúde da escola.",
  "💉 Anabolizantes":"Recuse ciclo/estimulante sem receita e converse com profissional de saúde ou adulto de confiança.",
};

function pct(n,max){return max>0?Math.max(0,Math.min(100,Math.round((n/max)*100))):0;}
function levelColor(v){return v>=80?C.green:v>=60?C.teal:v>=40?C.yellow:v>=25?C.orange:C.red;}
function levelLabel(v){return v>=85?"muito forte":v>=70?"forte":v>=50?"em construção":v>=30?"precisa treinar":"ponto crítico";}

function buildSmartReport({m1Answers,m1Questions,m1Risk,quizAnswers,finalQuiz,m3Responses,m4Score,m4Perfect,m5Score,m6Score}){
  const catMap={};
  (m1Questions||[]).forEach((q,i)=>{
    if(!catMap[q.cat])catMap[q.cat]=[];
    catMap[q.cat].push({q,ans:m1Answers?.[i]});
  });
  const catRisk=Object.entries(catMap).map(([cat,items])=>{
    const totalRisk=items.reduce((s,{ans})=>s+(ans?.risk||0),0);
    const maxRisk=items.reduce((s,{q})=>s+Math.max(...q.opts.map(o=>o.risk)),0);
    const avgChoice=items.length?items.reduce((s,{ans})=>s+(ans?.risk||0),0)/items.length:0;
    return{cat,score:100-pct(totalRisk,maxRisk),riskPct:pct(totalRisk,maxRisk),avgChoice,items};
  }).sort((a,b)=>a.score-b.score);

  const quizResults=(quizAnswers||[]).map(a=>{
    const q=finalQuiz?.[a.qi];
    return{...a,question:q,chosen:q?.opts?.[a.sel],correctText:q?.opts?.[q?.correct]};
  });
  const quizCorrect=quizResults.filter(r=>r.correct).length;
  const quizTotal=finalQuiz?.length||0;
  const quizPct=pct(quizCorrect,quizTotal||1);
  const moduleStats=Object.entries(MODULE_REPORT).map(([module,meta])=>{
    const qs=quizResults.filter(r=>r.question?.module===module);
    const correct=qs.filter(r=>r.correct).length;
    const value=qs.length?pct(correct,qs.length):0;
    return{module,...meta,correct,total:qs.length,value,questions:qs};
  });

  const preventionHits=(m3Responses||[]).filter(r=>r?.hit).length;
  const preventionPoints=(m3Responses||[]).reduce((s,r)=>s+(r?.total||0),0);
  const playedN=Math.max(1,(m3Responses||[]).length||M3_CHALLENGES_PER_GAME);
  const avgPts=PREVENTION_CHALLENGES.reduce((s,ch)=>s+ch.points+ch.bonusPoints,0)/PREVENTION_CHALLENGES.length;
  const preventionMax=Math.round(avgPts*playedN);
  const preventionPct=pct(preventionPoints,preventionMax);
  const foundKeywords=[...new Set((m3Responses||[]).flatMap(r=>[...(r?.found||[]),...(r?.bonus||[])]))];
  const allies=[...new Set((m3Responses||[]).flatMap(r=>r?.newAllies||[]))];
  const symptomPct=pct(m4Score||0,80);
  const consequencePct=pct(m5Score||0,60);
  const actionPct=pct(m6Score||0,M6_ACTIONS.length*15);
  const habitScore=100-(m1Risk||0);
  const smartScore=Math.round(
    habitScore*.30+
    quizPct*.25+
    preventionPct*.20+
    symptomPct*.10+
    consequencePct*.10+
    actionPct*.05
  );

  const domains=[
    {id:"habits",label:"Hábitos de risco",value:habitScore,color:levelColor(habitScore),note:`Risco pessoal estimado: ${m1Risk||0}%`},
    {id:"knowledge",label:"Conhecimento geral",value:quizPct,color:levelColor(quizPct),note:`Quiz final: ${quizCorrect}/${quizTotal||0}`},
    {id:"prevention",label:"Prevenção prática",value:preventionPct,color:levelColor(preventionPct),note:`${preventionHits}/${(m3Responses||[]).length||M3_CHALLENGES_PER_GAME} planos fortes`},
    {id:"symptoms",label:"Sinais de alerta",value:symptomPct,color:levelColor(symptomPct),note:m4Perfect?"Caçada perfeita":"Reconhecimento de sintomas severos"},
    {id:"consequences",label:"Decisão em crise",value:consequencePct,color:levelColor(consequencePct),note:`Dano evitado: ${Math.max(0,m5Score||0)}/60 pts`},
    {id:"action",label:"Ação familiar",value:actionPct,color:levelColor(actionPct),note:`Compromissos assumidos: ${Math.round((m6Score||0)/15)}/${M6_ACTIONS.length}`},
  ];

  const strengths=[
    ...catRisk.filter(c=>c.score>=80).slice(-3).map(c=>({title:c.cat,body:CAT_TIPS[c.cat]?.good||"Bom desempenho nesse tema.",color:C.green})),
    ...moduleStats.filter(m=>m.value===100&&m.total>0).map(m=>({title:m.name,body:m.tip,color:m.color})),
    ...(preventionPct>=75?[{title:"Prevenção prática",body:`Você escolheu ${foundKeywords.length} cartas-chave e conectou prevenção com vida real.`,color:C.green}]:[]),
    ...(actionPct>=80?[{title:"Influência positiva",body:"Você saiu do jogo com plano para ajudar família, não só com pontos.",color:C.teal}]:[]),
  ].slice(0,5);

  const weakCats=catRisk.filter(c=>c.riskPct>=25).slice(0,4);
  const weakModules=moduleStats.filter(m=>m.value<100&&m.total>0).slice(0,3);
  const weaknesses=[
    ...weakCats.map(c=>({title:c.cat,body:CAT_TIPS[c.cat]?.tip||"Tema merece atenção.",action:CATEGORY_ACTIONS[c.cat]||"Escolha um hábito pequeno para mudar esta semana.",color:c.riskPct>=60?C.red:c.riskPct>=35?C.orange:C.yellow,value:c.riskPct})),
    ...weakModules.map(m=>({title:m.name,body:m.tip,action:"Revise explicação do quiz final e tente explicar para alguém em voz alta.",color:m.color,value:100-m.value})),
    ...(preventionPct<60?[{title:"Prevenção em palavras próprias",body:"Suas respostas abertas ainda podem ficar mais completas.",action:"Use fórmula simples: hábito + frequência + motivo. Ex.: caminhar 30 min, 5 dias, porque ajuda vasos e coração.",color:C.yellow,value:100-preventionPct}]:[]),
    ...(symptomPct<60?[{title:"Sintomas de alerta",body:"Confundir sintoma grave com sinal comum pode atrasar ajuda.",action:"Guarde tríade de alerta: dor forte, falta de ar, confusão/fraqueza ou visão alterada = buscar ajuda.",color:C.red,value:100-symptomPct}]:[]),
  ].sort((a,b)=>(b.value||0)-(a.value||0)).slice(0,6);

  const profile=smartScore>=85
    ?{title:"Leitor de sinais do coração",text:"Você juntou conhecimento, atitude e prevenção. Seu desafio agora é manter rotina e puxar sua família junto.",color:C.green}
    :smartScore>=70
    ?{title:"Guardião em evolução",text:"Você pegou bem a lógica da hipertensão. Alguns pontos ainda pedem treino, mas sua base está forte.",color:C.teal}
    :smartScore>=50
    ?{title:"Aprendiz consciente",text:"Você entendeu partes importantes, mas ainda tem buracos que podem confundir decisões na vida real.",color:C.yellow}
    :{title:"Começo de jornada",text:"Você começou. Agora precisa transformar informação solta em escolhas práticas e repetidas.",color:C.orange};

  return{catRisk,quizResults,quizCorrect,quizTotal,quizPct,moduleStats,preventionPct,preventionHits,preventionPoints,foundKeywords,allies,symptomPct,consequencePct,actionPct,smartScore,domains,strengths,weaknesses,profile};
}

function ReportScreen({playerName,m1Answers,m1Questions,m1Risk,m1Score,quizAnswers,finalQuiz,totalScore,m3Responses,m4Score,m4Perfect,m5Score,m6Score,onBack}){
  const prof=getRiskProfile(m1Risk||0);
  const riskColor=m1Risk>50?C.red:m1Risk>30?C.orange:m1Risk>15?C.yellow:C.green;
  const analysis=buildSmartReport({m1Answers,m1Questions,m1Risk,quizAnswers,finalQuiz,m3Responses,m4Score,m4Perfect,m5Score,m6Score});
  const {catRisk,quizResults,quizCorrect,quizTotal,domains,strengths,weaknesses,profile,smartScore,moduleStats,preventionHits,foundKeywords,allies}=analysis;

  const CONCLUSION=[
    {emoji:"❤️",title:"O que é hipertensão?",text:"É quando a pressão do sangue nas artérias fica alta de forma constante — tipo o coração trabalhando no limite o tempo todo. Parece nada no começo, mas a longo prazo danifica coração, rins, olhos e cérebro."},
    {emoji:"🤫",title:"Por que é 'assassina silenciosa'?",text:"Porque geralmente NÃO DÓI. A maioria das pessoas não sabe que tem pressão alta até acontecer algo sério, tipo um AVC ou infarto. Por isso medir a pressão periodicamente é tão importante!"},
    {emoji:"🧬",title:"Por que aprender isso jovem?",text:"Porque hipertensão é assunto de família, bairro e futuro. Você pode reconhecer risco em adultos ao seu redor e também criar hábitos que protegem seu coração por décadas."},
    {emoji:"🔄",title:"A boa notícia",text:"Muita coisa muda com atitudes simples: menos sódio, mais movimento, sono melhor, menos energético/refrigerante e medição regular. Pequeno no dia. Gigante no futuro."},
    {emoji:"📏",title:"Como medir?",text:"Na UBS (postinho), farmácias e em ações de saúde na escola — de graça! O ideal é medir pelo menos 1x por ano. 5 minutinhos que podem salvar sua vida."},
    {emoji:"🚀",title:"Seu próximo passo",text:"Compartilha o que aprendeu com sua família! Convida seus pais pra medir a pressão. Isso pode salvar uma vida — talvez a deles. E continue cuidando dos seus hábitos: você tem a chance de mudar a história da sua família! 💚"},
  ];

  return(
    <div data-report style={{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"}}>

      {/* Header */}
      <div style={{textAlign:"center",background:`linear-gradient(135deg,${C.yellow}18,${C.green}10)`,border:`2px solid ${C.yellow}44`,borderRadius:20,padding:"24px 16px"}}>
        <div style={{fontSize:52}}>📊</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:26,letterSpacing:3,color:C.yellow,lineHeight:1.1}}>SEU RELATÓRIO</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:14,color:C.white,letterSpacing:2,marginTop:4}}>DE SAÚDE CARDIOVASCULAR</div>
        <p style={{color:C.grayLt,fontSize:14,marginTop:10,marginBottom:0}}>
          Ei, <strong style={{color:C.white}}>{playerName}</strong>! Seu relatório analisa escolhas, respostas e decisões do desafio. Sem sermão: só mapa claro do que você já manda bem e do que vale treinar.
        </p>
      </div>

      {/* Score summary */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
        {[
          {label:"RISCO HAS",val:`${m1Risk||0}%`,sub:"pessoal",color:riskColor},
          {label:"ÍNDICE SMART",val:`${smartScore}%`,sub:"análise",color:profile.color},
          {label:"QUIZ FINAL",val:`${quizCorrect}/${quizTotal||0}`,sub:"acertos",color:C.green},
        ].map(({label,val,sub,color})=>(
          <div key={label} style={{background:C.card,border:`1px solid ${color}44`,borderRadius:14,padding:"14px 8px",textAlign:"center"}}>
            <div style={{color:C.gray,fontSize:9,fontWeight:700,letterSpacing:1.5,marginBottom:4}}>{label}</div>
            <div style={{fontFamily:"Impact,sans-serif",fontSize:28,color,lineHeight:1,filter:`drop-shadow(0 0 6px ${color})`}}>{val}</div>
            <div style={{color:C.gray,fontSize:10,marginTop:2}}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Perfil inteligente */}
      <div style={{background:`${profile.color}12`,border:`1px solid ${profile.color}44`,borderRadius:16,padding:16}}>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
          <span style={{fontSize:34,flexShrink:0}}>🧭</span>
          <div>
            <div style={{fontFamily:"Impact,sans-serif",fontSize:17,color:profile.color,letterSpacing:2}}>{profile.title}</div>
            <p style={{color:C.grayLt,fontSize:13,margin:"4px 0 0",lineHeight:1.55}}>{profile.text}</p>
          </div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:9}}>
          {domains.map(d=>(
            <div key={d.id}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
                <span style={{color:C.white,fontWeight:800,fontSize:12}}>{d.label}</span>
                <span style={{color:d.color,fontWeight:900,fontSize:12}}>{d.value}% · {levelLabel(d.value)}</span>
              </div>
              <ProgressBar value={d.value} max={100} color={d.color} h={7}/>
              <div style={{color:C.gray,fontSize:11,marginTop:3}}>{d.note}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Perfil de risco */}
      <div style={{background:`${prof.color}12`,border:`1px solid ${prof.color}44`,borderRadius:16,padding:16}}>
        <div style={{display:"flex",alignItems:"center",gap:12}}>
          <span style={{fontSize:36,flexShrink:0}}>{prof.emoji}</span>
          <div>
            <div style={{fontFamily:"Impact,sans-serif",fontSize:15,color:prof.color,letterSpacing:2}}>{prof.title}</div>
            <p style={{color:C.grayLt,fontSize:13,margin:"4px 0 0",lineHeight:1.5}}>{prof.desc}</p>
          </div>
        </div>
        <div style={{marginTop:10,background:`${prof.color}18`,borderRadius:10,padding:"10px 12px"}}>
          <span style={{color:prof.color,fontSize:12,fontWeight:700}}>💡 Dica pra você: </span>
          <span style={{color:C.grayLt,fontSize:13}}>{prof.tip}</span>
        </div>
      </div>

      {/* Forças e pontos fracos */}
      <div style={{display:"grid",gridTemplateColumns:"1fr",gap:12}}>
        <div style={{background:C.card,border:`1px solid ${C.green}33`,borderRadius:16,padding:16}}>
          <div style={{fontFamily:"Impact,sans-serif",fontSize:17,color:C.green,letterSpacing:2,marginBottom:10}}>✅ PONTOS FORTES</div>
          {(strengths.length?strengths:[{title:"Você completou o desafio",body:"Persistência conta. Agora dá para transformar jogo em ação real.",color:C.green}]).map((s,i)=>(
            <div key={`${s.title}-${i}`} style={{background:`${s.color}10`,borderLeft:`3px solid ${s.color}`,borderRadius:"0 10px 10px 0",padding:"9px 11px",marginBottom:8}}>
              <div style={{color:s.color,fontWeight:900,fontSize:12}}>{s.title}</div>
              <div style={{color:C.grayLt,fontSize:12,lineHeight:1.5,marginTop:2}}>{s.body}</div>
            </div>
          ))}
        </div>

        <div style={{background:C.card,border:`1px solid ${C.orange}33`,borderRadius:16,padding:16}}>
          <div style={{fontFamily:"Impact,sans-serif",fontSize:17,color:C.orange,letterSpacing:2,marginBottom:10}}>🎯 PONTOS PARA EVOLUIR</div>
          {(weaknesses.length?weaknesses:[{title:"Manutenção",body:"Você foi bem. Próximo nível é manter hábito fora do jogo.",action:"Escolha 1 pessoa da família para medir pressão com você esta semana.",color:C.teal}]).map((w,i)=>(
            <div key={`${w.title}-${i}`} style={{background:`${w.color}10`,borderLeft:`3px solid ${w.color}`,borderRadius:"0 10px 10px 0",padding:"9px 11px",marginBottom:8}}>
              <div style={{color:w.color,fontWeight:900,fontSize:12}}>{w.title}</div>
              <div style={{color:C.grayLt,fontSize:12,lineHeight:1.5,marginTop:2}}>{w.body}</div>
              <div style={{color:C.white,fontSize:12,lineHeight:1.5,marginTop:5}}><strong style={{color:w.color}}>Dica prática: </strong>{w.action}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Estatísticas dos módulos */}
      <div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:18,color:C.white,letterSpacing:3,marginBottom:4}}>📈 ESTATÍSTICAS DO DESAFIO</div>
        <p style={{color:C.gray,fontSize:12,marginTop:0,marginBottom:14}}>Pontuação total: {totalScore} pts · planos fortes: {preventionHits}/{(m3Responses||[]).length||M3_CHALLENGES_PER_GAME} · cartas-chave: {foundKeywords.length} · aliados: {allies.length}/{ALLIES.length}</p>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {moduleStats.map(m=>(
            <div key={m.module} style={{background:C.surface,border:`1px solid ${m.color}33`,borderRadius:12,padding:"10px 13px"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                <span style={{color:C.white,fontWeight:800,fontSize:13}}>{m.name}</span>
                <span style={{color:m.color,fontWeight:900,fontSize:12}}>{m.total?`${m.correct}/${m.total}`:"jogado"}</span>
              </div>
              <ProgressBar value={m.value} max={100} color={m.color} h={6}/>
              <p style={{color:C.grayLt,fontSize:12,margin:"7px 0 0",lineHeight:1.5}}>{m.tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* M1 Quiz por categoria */}
      {catRisk.length>0&&(
        <div>
          <div style={{fontFamily:"Impact,sans-serif",fontSize:18,color:C.white,letterSpacing:3,marginBottom:4}}>📋 QUIZ DE RISCO</div>
          <p style={{color:C.gray,fontSize:12,marginTop:0,marginBottom:14}}>Veja como foi sua pontuação em cada tema 👇</p>

          {/* Barras por categoria */}
          <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:18}}>
            {catRisk.map(({cat,riskPct})=>{
              const col=riskPct>60?C.red:riskPct>35?C.orange:riskPct>15?C.yellow:C.green;
              const tip=CAT_TIPS[cat];
              return(
                <div key={cat} style={{background:C.card,border:`1px solid ${col}33`,borderRadius:12,padding:"10px 13px"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                    <span style={{color:C.white,fontWeight:700,fontSize:13}}>{cat}</span>
                    <span style={{color:col,fontWeight:800,fontSize:12}}>{riskPct>0?`⚠️ ${riskPct}% risco`:"✅ Ótimo!"}</span>
                  </div>
                  <div style={{height:6,background:C.border,borderRadius:99,overflow:"hidden",marginBottom:riskPct>15?8:0}}>
                    <div style={{width:`${riskPct}%`,height:"100%",background:`linear-gradient(90deg,${col}88,${col})`,borderRadius:99}}/>
                  </div>
                  {riskPct>15&&<p style={{color:C.grayLt,fontSize:12,margin:0,lineHeight:1.5}}>{tip?.tip||"Fique de olho nesse tema!"}</p>}
                  {riskPct===0&&<p style={{color:C.green,fontSize:12,margin:0}}>{tip?.good||"Continue assim!"}</p>}
                </div>
              );
            })}
          </div>

          {/* Pergunta a pergunta */}
          <div style={{fontWeight:700,fontSize:13,color:C.white,letterSpacing:1,marginBottom:10}}>🔍 PERGUNTA A PERGUNTA</div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {(m1Questions||[]).map((q,i)=>{
              const ans=m1Answers?.[i];
              if(!ans)return null;
              const risk=ans.risk||0;
              const isGood=risk===0;
              const col=risk>15?C.red:risk>5?C.yellow:C.green;
              const safest=q.opts[0];
              return(
                <div key={q.id} style={{background:C.surface,border:`1px solid ${col}33`,borderRadius:13,padding:"12px 14px"}}>
                  <div style={{display:"flex",gap:6,alignItems:"center",marginBottom:6,flexWrap:"wrap"}}>
                    <Tag label={q.cat.split(" ")[0]} color={col}/>
                    <span style={{marginLeft:"auto",color:col,fontWeight:800,fontSize:12}}>
                      {isGood?"✅ Boa escolha!":`⚠️ +${risk}% risco`}
                    </span>
                  </div>
                  <p style={{color:C.white,fontSize:13,fontWeight:700,margin:"0 0 4px",lineHeight:1.4}}>{q.q}</p>
                  <p style={{color:C.gray,fontSize:11,margin:"0 0 8px"}}>{q.sub}</p>
                  <div style={{background:`${col}15`,borderRadius:8,padding:"7px 10px",fontSize:12,color:C.grayLt}}>
                    <span style={{color:col,fontWeight:700}}>Você respondeu: </span>{ans.t}
                  </div>
                  {!isGood&&(
                    <div style={{background:`${C.green}10`,borderRadius:8,padding:"7px 10px",fontSize:12,color:C.grayLt,marginTop:6,borderLeft:`3px solid ${C.green}`}}>
                      <span style={{color:C.green,fontWeight:700}}>Opção mais segura: </span>{safest.t}
                      <p style={{margin:"4px 0 0",fontSize:11,color:C.gray}}>Muda aos poucos — pequenos hábitos fazem diferença real! 💪</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Quiz Final */}
      {quizResults.length>0&&(
        <div>
          <div style={{fontFamily:"Impact,sans-serif",fontSize:18,color:C.white,letterSpacing:3,marginBottom:4}}>🧠 QUIZ FINAL</div>
          <p style={{color:C.gray,fontSize:12,marginTop:0,marginBottom:14}}>Acertou {quizCorrect} de {quizTotal||0} 🎯</p>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {quizResults.map((r,i)=>{
              if(!r.question)return null;
              const q=r.question;
              return(
                <div key={i} style={{background:C.card,border:`1px solid ${r.correct?C.green:C.red}44`,borderRadius:14,padding:14}}>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:8}}>
                    <span style={{fontSize:20}}>{q.icon}</span>
                    <Tag label={q.module} color={q.moduleColor}/>
                    <span style={{marginLeft:"auto",fontWeight:800,fontSize:13,color:r.correct?C.green:C.red}}>
                      {r.correct?"✅ Acertou!":"❌ Errou"}
                    </span>
                  </div>
                  <p style={{color:C.white,fontSize:13,fontWeight:700,margin:"0 0 8px",lineHeight:1.4}}>{q.q}</p>
                  <div style={{background:`${r.correct?C.green:C.red}12`,borderRadius:8,padding:"7px 10px",fontSize:12,color:C.grayLt,marginBottom:r.correct?0:6}}>
                    <span style={{color:r.correct?C.green:C.red,fontWeight:700}}>Você respondeu: </span>{r.chosen||"—"}
                  </div>
                  {!r.correct&&r.correctText&&(
                    <div style={{background:`${C.green}10`,borderRadius:8,padding:"7px 10px",fontSize:12,color:C.grayLt,marginBottom:6,borderLeft:`3px solid ${C.green}`}}>
                      <span style={{color:C.green,fontWeight:700}}>Resposta certa: </span>{r.correctText}
                    </div>
                  )}
                  <div style={{background:C.surface,borderLeft:`3px solid ${q.moduleColor}`,borderRadius:"0 8px 8px 0",padding:"8px 10px",fontSize:12,color:C.grayLt,lineHeight:1.6}}>
                    💡 {q.exp}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Conclusão */}
      <div style={{background:`linear-gradient(135deg,${C.teal}15,${C.purple}10)`,border:`1px solid ${C.teal}44`,borderRadius:18,padding:20}}>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:18,color:C.teal,letterSpacing:3,marginBottom:14}}>🎓 O QUE VOCÊ PRECISA SABER</div>
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          {CONCLUSION.map(({emoji,title,text})=>(
            <div key={title} style={{display:"flex",gap:12,alignItems:"flex-start"}}>
              <span style={{fontSize:22,flexShrink:0}}>{emoji}</span>
              <div>
                <div style={{color:C.white,fontWeight:800,fontSize:13,marginBottom:3}}>{title}</div>
                <p style={{color:C.grayLt,fontSize:13,margin:0,lineHeight:1.6}}>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Rodapé */}
      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:13,padding:14,textAlign:"center"}}>
        <p style={{color:C.grayDk,fontSize:11,margin:"0 0 3px"}}>⚕️ SBC 2020 · AHA Pediatric Hypertension · WHO Prevention Guidelines</p>
        <p style={{color:C.grayDk,fontSize:11,margin:0}}>Relatório educativo — não substitui diagnóstico ou orientação médica profissional.</p>
      </div>

      {/* Botões — sumem no PDF */}
      <div style={{display:"flex",flexDirection:"column",gap:10}} className="no-print">
        <Btn onClick={()=>window.print()} color={C.teal} size="lg" style={{width:"100%"}}>📄 SALVAR PDF / IMPRIMIR</Btn>
        <Btn onClick={onBack} color={C.gray} outline size="lg" style={{width:"100%"}}>← VOLTAR À VITÓRIA</Btn>
      </div>
    </div>
  );
}

function VictoryScreen({totalScore,quizScore,quizAnswers,playerName,finalQuiz,onRestart,onShowReport}){
  const [phase,setPhase]=useState(0);
  const soundFired=useRef(false);
  useEffect(()=>{
    const t0=setTimeout(()=>{setPhase(1);if(!soundFired.current&&!SFX.muted){playVictorySound();soundFired.current=true;}},300);
    const t1=setTimeout(()=>setPhase(2),1000);
    const t2=setTimeout(()=>setPhase(3),1900);
    const t3=setTimeout(()=>setPhase(4),2800);
    return()=>{clearTimeout(t0);clearTimeout(t1);clearTimeout(t2);clearTimeout(t3);};
  },[]);
  const correct=quizAnswers.filter(a=>a.correct).length;
  const quizTotal=finalQuiz.length||6;
  const perfect=correct===quizTotal;
  const title=perfect?"MESTRE DA SAÚDE":correct>=4?"GUARDIÃO CARDIOVASCULAR":correct>=2?"APRENDIZ CONSCIENTE":"INICIANTE DA SAÚDE";
  const achievements=[
    {ok:true,icon:"❤️",title:"Explorador do Risco",color:C.red},
    {ok:totalScore>=160,icon:"⭐",title:"Pontuação Alta",color:C.yellow},
    {ok:correct>=4,icon:"🧠",title:"Memória Clínica",color:C.purple},
    {ok:perfect,icon:"🏆",title:"Mestre da Saúde",color:C.green},
  ].filter(a=>a.ok);
  return(
    <>
      {phase>=1&&<Confetti/>}
      {/* Background full-screen — vídeo do troféu */}
      <div aria-hidden style={{position:"fixed",inset:0,zIndex:0,pointerEvents:"none",overflow:"hidden"}}>
        <video
          src={MEDIA.trophyVideo}
          poster={MEDIA.trophyStill}
          autoPlay
          muted
          loop
          playsInline
          style={{position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover",filter:"saturate(1.15) brightness(0.55)"}}
        />
        <div style={{position:"absolute",inset:0,background:`linear-gradient(180deg,${C.bg}88 0%,${C.bg}bb 45%,${C.bg}f0 100%)`}}/>
        <div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse at 50% 30%,${C.yellow}22 0%,transparent 60%)`}}/>
      </div>
      <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease",position:"relative",zIndex:2}}>

        {/* Hero card */}
        <div style={{textAlign:"center",background:`linear-gradient(160deg,${C.yellow}22,${C.green}14,${C.purple}12)`,border:`2px solid ${C.yellow}55`,borderRadius:24,padding:"36px 20px 28px",boxShadow:`0 0 80px ${C.yellow}25`,position:"relative",overflow:"hidden",animation:"celebPulse 2.5s ease infinite",backdropFilter:"blur(8px)"}}>
          {/* Estrelas decorativas */}
          {phase>=1&&["⭐","✨","🌟","✨","⭐"].map((s,i)=>(
            <span key={i} style={{position:"absolute",fontSize:18+i*4,opacity:.7,animation:`starPop .5s ${i*0.12}s cubic-bezier(.34,1.56,.64,1) forwards`,top:`${10+i*12}%`,left:i%2===0?`${5+i*5}%`:`${75-i*4}%`,display:"inline-block",transform:"scale(0)",zIndex:1}}>
              {s}
            </span>
          ))}
          <div style={{position:"relative",zIndex:2}}>
          <TrophyAnim phase={phase}/>
          {phase>=1&&(
            <>
              <div style={{fontFamily:"Impact,sans-serif",fontSize:12,letterSpacing:5,color:C.yellow,marginBottom:6,animation:"textReveal .5s .1s ease forwards",opacity:0}}>
                PARABÉNS, {playerName.toUpperCase()}!
              </div>
              <div style={{fontFamily:"Impact,sans-serif",fontSize:30,color:C.white,lineHeight:1.1,marginBottom:10,animation:"textReveal .5s .25s ease forwards",opacity:0}}>
                VOCÊ COMPLETOU<br/>O DESAFIO!
              </div>
              <div style={{fontFamily:"Impact,sans-serif",fontSize:16,color:C.yellow,letterSpacing:2,animation:"textReveal .5s .4s ease forwards",opacity:0}}>
                {title}
              </div>
            </>
          )}
          </div>
        </div>

        {/* Pontuação */}
        {phase>=2&&(
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,animation:"popIn .45s ease"}}>
            <div style={{background:C.card,border:`1px solid ${C.yellow}44`,borderRadius:16,padding:"18px 12px",textAlign:"center",boxShadow:`0 0 20px ${C.yellow}15`}}>
              <div style={{color:C.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6}}>PONTUAÇÃO TOTAL</div>
              <div style={{fontFamily:"Impact,sans-serif",fontSize:44,color:C.yellow,lineHeight:1,filter:`drop-shadow(0 0 10px ${C.yellow})`}}><CountUp target={totalScore}/></div>
              <div style={{color:C.gray,fontSize:12}}>6 módulos + quiz</div>
            </div>
            <div style={{background:C.card,border:`1px solid ${C.green}44`,borderRadius:16,padding:"18px 12px",textAlign:"center",boxShadow:`0 0 20px ${C.green}15`}}>
              <div style={{color:C.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6}}>QUIZ FINAL</div>
              <div style={{fontFamily:"Impact,sans-serif",fontSize:44,color:C.green,lineHeight:1}}><CountUp target={correct}/><span style={{fontSize:22,color:C.gray}}>/{quizTotal}</span></div>
              <div style={{color:C.gray,fontSize:12}}>acertos</div>
            </div>
          </div>
        )}

        {/* Módulos concluídos */}
        {phase>=3&&(
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,animation:"fadeUp .4s ease"}}>
            {[[1,"M1",C.red],[2,"M2",C.amber],[3,"M3",C.green],[4,"M4",C.red],[5,"M5",C.orange],[6,"M6",C.teal]].map(([mod,lb,col],i)=>(
              <div key={lb} style={{background:`${col}15`,border:`1px solid ${col}55`,borderRadius:13,padding:"10px 6px",textAlign:"center",animation:`starPop .4s ${i*0.07}s ease forwards`,opacity:0}}>
                <ModuleArt mod={mod} size={44} color={col} style={{margin:"0 auto 4px",borderRadius:10}}/>
                <div style={{color:col,fontWeight:800,fontSize:11,marginTop:2}}>{lb}</div>
                <div style={{color:C.green,fontSize:18,fontWeight:900}}>✓</div>
              </div>
            ))}
          </div>
        )}

        {phase>=3&&(
          <div style={{background:C.card,border:`1px solid ${C.yellow}33`,borderRadius:16,padding:16,animation:"fadeUp .45s ease"}}>
            <div style={{color:C.yellow,fontSize:12,fontWeight:900,letterSpacing:2,marginBottom:12}}>CONQUISTAS</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {achievements.map((a,i)=>(
                <div key={a.title} style={{background:`${a.color}14`,border:`1px solid ${a.color}55`,borderRadius:12,padding:"11px 10px",display:"flex",alignItems:"center",gap:9,animation:`badgeFlip .45s ${i*.08}s ease both`}}>
                  <span style={{fontSize:22}}>{a.icon}</span>
                  <span style={{color:a.color,fontSize:12,fontWeight:900,lineHeight:1.2}}>{a.title}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA final */}
        {phase>=4&&(
          <>
            <div style={{background:C.surface,borderLeft:`4px solid ${C.teal}`,borderRadius:"0 14px 14px 0",padding:"14px 16px",animation:"fadeUp .4s ease"}}>
              <div style={{color:C.teal,fontSize:13,fontWeight:800,marginBottom:6}}>💚 Sua missão agora</div>
              <p style={{color:C.grayLt,fontSize:13,lineHeight:1.7,margin:0}}>
                Compartilhe o que aprendeu, leve sua família ao posto de saúde e lembre: <strong style={{color:C.white}}>controlar a pressão é cuidar da vida</strong>.
              </p>
            </div>
            <Btn onClick={onShowReport} color={C.teal} size="lg" style={{width:"100%",color:"#000"}}>📊 VER MEU RELATÓRIO →</Btn>
            <Btn onClick={onRestart} color={C.red} outline size="lg" style={{width:"100%"}}>🔄 JOGAR NOVAMENTE</Btn>
            <p style={{color:C.grayDk,fontSize:11,textAlign:"center"}}>⚕️ SBC 2020 · AHA Pediatric Hypertension · WHO Prevention Guidelines</p>
          </>
        )}
      </div>
    </>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ORQUESTRADOR PRINCIPAL
// ═══════════════════════════════════════════════════════════════════════════════
export default function PressaoQuest(){
  const [screen,setScreen]=useState("home");
  const [soundOn,setSoundOn]=useState(true);
  const [playerName,setPlayerName]=useState("Jogador");
  const [m1Answers,setM1Answers]=useState([]);
  const [m1Questions,setM1Questions]=useState([]);
  const [m1Score,setM1Score]=useState(0);
  const [m1Risk,setM1Risk]=useState(0);
  const [members,setMembers]=useState(initMembers());
  const [extraMembers,setExtraMembers]=useState([]);
  const [detailQueue,setDetailQueue]=useState([]);
  const [detailIdx,setDetailIdx]=useState(0);
  const [m2InheritedRisk,setM2InheritedRisk]=useState(0);
  const [m3Challenges,setM3Challenges]=useState(()=>pickPreventionChallenges());
  const [m3Responses,setM3Responses]=useState([]);
  const [m3ChalIdx,setM3ChalIdx]=useState(0);
  const [m3UnlockedAllies,setM3UnlockedAllies]=useState([]);
  const [m3Combo,setM3Combo]=useState(0);
  const [showCompendium,setShowCompendium]=useState(false);
  const [m4Score,setM4Score]=useState(0);
  const [m4Perfect,setM4Perfect]=useState(false);
  const [m5Score,setM5Score]=useState(0);
  const [m6Score,setM6Score]=useState(0);
  const [finalQuiz,setFinalQuiz]=useState(()=>pickFinalQuiz());
  const [quizScore,setQuizScore]=useState(0);
  const [quizAnswers,setQuizAnswers]=useState([]);

  const totalScore=m1Score+calcExplorerScore(members.filter(m=>m.visited),extraMembers.length)+m3Responses.filter(r=>r?.hit).reduce((s,r)=>s+(r?.total||0),0)+m4Score+m5Score+m6Score+quizScore;
  const currentModule=["home","name","devpanel"].includes(screen)?"1":["m2sel","m2detail","m2tree"].includes(screen)?"2":["m4intro","m4game","m4result"].includes(screen)?"4":["m5intro","m5game","m5result"].includes(screen)?"5":["m6intro","m6game"].includes(screen)?"6":["quizfinalintro","quizfinal","victory"].includes(screen)?"Quiz":"3";
  const currentModuleLabel={1:"Risco pessoal",2:"Família",3:"Prevenção",4:"Sintomas",5:"Consequências",6:"Ação familiar",Quiz:"Quiz final"}[currentModule]||"Pressão Quest";

  useEffect(()=>{SFX.setMuted(!soundOn);},[soundOn]);

  // M1
  const finishM1=(ans,questions)=>{
    const sc=calcScore(ans,questions);const rk=calcRisk(ans,questions);
    setM1Answers(ans);setM1Questions(questions);setM1Score(sc);setM1Risk(rk);setScreen("m1result");
  };

  // M2
  const toggleMember=id=>setMembers(p=>p.map(m=>m.id===id?{...m,added:!m.added}:m));
  const addExtra=(name)=>setExtraMembers(p=>[...p,{id:Date.now(),label:name}]);
  const removeExtra=(id)=>setExtraMembers(p=>p.filter(m=>m.id!==id));
  const startDetail=()=>{const q=members.filter(m=>m.added).map(m=>m.id);setDetailQueue(q);setDetailIdx(0);setScreen("m2detail");};
  const saveMember=(upd)=>{
    const updated=members.map(m=>m.id===upd.id?{...m,...upd}:m);
    setMembers(updated);
    setM2InheritedRisk(calcInheritedRisk(updated.filter(m=>m.visited)));
    setScreen("m2sel");
  };
  const editMember=(id)=>{const idx=detailQueue.indexOf(id);if(idx>=0){setDetailIdx(idx);setScreen("m2detail");}else{const nq=[...detailQueue,id];setDetailQueue(nq);setDetailIdx(nq.length-1);setScreen("m2detail");}};
  const finishM2=()=>{SFX.unlock();setM3Challenges(pickPreventionChallenges());setM3Responses([]);setM3ChalIdx(0);setM3UnlockedAllies([]);setM3Combo(0);setScreen("m3intro");};

  // M3
  const submitM3=(resp)=>{
    const newResp=[...m3Responses];newResp[m3ChalIdx]=resp;
    setM3Responses(newResp);
    const newAllies=[...new Set([...m3UnlockedAllies,...(resp.newAllies||[])])];
    setM3UnlockedAllies(newAllies);
    const newCombo=resp.hit?m3Combo+1:0;
    setM3Combo(newCombo);
    if(m3ChalIdx<m3Challenges.length-1){setM3ChalIdx(i=>i+1);}
    else{setScreen("m3result");}
  };

  const finishM4=(sc,perf)=>{setM4Score(sc);setM4Perfect(perf);setScreen("m4result");};
  const finishM5=(sc)=>{setM5Score(sc);setScreen("m5result");};
  const prepareFinalQuiz=()=>setFinalQuiz(pickFinalQuiz());
  const finishM6=(sc)=>{SFX.unlock();setM6Score(sc);prepareFinalQuiz();setScreen("quizfinalintro");};
  const finishQuiz=(sc,ans)=>{setQuizScore(sc);setQuizAnswers(ans);setScreen("victory");};

  const restart=()=>{
    setScreen("home");setPlayerName("Jogador");setM1Answers([]);setM1Score(0);setM1Risk(0);
    setM1Questions([]);
    setMembers(initMembers());setExtraMembers([]);setDetailQueue([]);setDetailIdx(0);setM2InheritedRisk(0);
    setM3Challenges(pickPreventionChallenges());setM3Responses([]);setM3ChalIdx(0);setM3UnlockedAllies([]);setM3Combo(0);setShowCompendium(false);
    setM4Score(0);setM4Perfect(false);setM5Score(0);setM6Score(0);setFinalQuiz(pickFinalQuiz());setQuizScore(0);setQuizAnswers([]);
  };

  const devJumpTo=(target)=>{
    // Inicializa estado mínimo para cada módulo funcionar
    setPlayerName("DEV");
    if(["m1result"].includes(target)){setM1Score(40);setM1Risk(2);setM1Answers([]);setM1Questions(QUIZ_QUESTIONS_BANK.slice(0,10));}
    if(["m2sel","m2detail","m2tree"].includes(target)){setM1Risk(2);}
    if(["m3intro","m3challenge","m3result"].includes(target)){
      setM1Risk(2);
      if(target==="m3result"){const ch=pickPreventionChallenges();setM3Challenges(ch);setM3Responses(ch.map(()=>({hit:true,total:10,newAllies:[]})));setM3ChalIdx(0);}
      else{setM3Responses([]);setM3ChalIdx(0);setM3UnlockedAllies([]);setM3Combo(0);}
    }
    if(target==="m4result"){setM4Score(80);setM4Perfect(true);}
    if(target==="m5result"){setM5Score(60);}
    if(["quizfinalintro","quizfinal","victory"].includes(target)){prepareFinalQuiz();}
    if(target==="victory"){setQuizScore(50);setM1Score(40);setM4Score(80);setQuizAnswers([]);}
    setScreen(target);
  };

  const currentMemberDef=FAM_DEFS.find(f=>f.id===detailQueue[detailIdx]);
  const currentMember=members.find(m=>m.id===detailQueue[detailIdx]);

  const moduleColorMap={"1":C.red,"2":C.amber,"3":C.green,"4":C.red,"5":C.orange,"6":C.teal,"Quiz":C.purple};
  const moduleColor=moduleColorMap[currentModule]||C.red;

  return(
    <div style={{minHeight:"100vh",background:C.bg,color:C.white,fontFamily:"'Segoe UI',system-ui,sans-serif",position:"relative"}}>
      <style>{GLOBAL_CSS}</style>
      <ThreeBackground moduleColor={moduleColor}/>
      <ModuleAura color={moduleColor} label={currentModuleLabel}/>
      <SoundToggle on={soundOn} onToggle={()=>setSoundOn(v=>!v)}/>

      {screen!=="home"&&screen!=="devpanel"&&<TopBar module={currentModule} score={totalScore} onBack={screen==="m3intro"||screen==="m2sel"||screen==="m1quiz"?undefined:undefined}/>}

      <div key={screen} style={{maxWidth:440,margin:"0 auto",position:"relative",zIndex:1,animation:"screenEnter .32s cubic-bezier(.4,0,.2,1)"}}>
        {screen==="home"&&<M1Home onStart={()=>setScreen("name")} playerName={playerName} onDevUnlock={()=>setScreen("devpanel")}/>}
        {screen==="devpanel"&&<DevPanel onJump={devJumpTo} onClose={()=>setScreen("home")}/>}
        {screen==="name"&&<M1Name onConfirm={n=>{setPlayerName(n);setScreen("m1quiz");}}/>}
        {screen==="m1quiz"&&<M1Quiz onFinish={finishM1}/>}
        {screen==="m1result"&&<M1Result answers={m1Answers} score={m1Score} risk={m1Risk} playerName={playerName} questions={m1Questions} onNext={()=>{SFX.unlock();setScreen("m2sel");}}/>}
        {screen==="m2sel"&&<M2Selector members={members} onEdit={editMember} onFinish={()=>setScreen("m2tree")}/>}
        {screen==="m2detail"&&currentMember&&currentMemberDef&&<M2Detail member={currentMember} memberDef={currentMemberDef} onSave={saveMember} onBack={()=>setScreen("m2sel")} totalMembers={detailQueue.length} currentIdx={detailIdx} onNext={()=>setDetailIdx(i=>Math.min(i+1, detailQueue.length-1))} onPrev={()=>setDetailIdx(i=>Math.max(i-1, 0))} onFinish={()=>setScreen("m2tree")}/>}
        {screen==="m2tree"&&<M2Tree members={members} onEdit={editMember} onFinish={finishM2} playerRisk={m1Risk} extraMembers={extraMembers}/>}
        {screen==="m3intro"&&<M3Intro playerRisk={m1Risk} onStart={()=>setScreen("m3challenge")}/>}
        {screen==="m3challenge"&&(
          <M3Challenge
            key={m3ChalIdx}
            challenge={m3Challenges[m3ChalIdx]}
            onSubmit={submitM3}
            challengeIndex={m3ChalIdx}
            totalChallenges={m3Challenges.length}
            unlockedAllies={m3UnlockedAllies}
            combo={m3Combo}
          />
        )}
        {screen==="m3result"&&!showCompendium&&(
          <M3Result
            responses={m3Responses} score={0} prevScore={m1Score+calcExplorerScore(members.filter(m=>m.visited),extraMembers.length)}
            playerName={playerName} familyRisk={m2InheritedRisk} personalRisk={m1Risk}
            unlockedAllies={m3UnlockedAllies} onRestart={restart}
            onCompendium={()=>setShowCompendium(true)} onNext={()=>{SFX.unlock();setScreen("m4intro");}}
          />
        )}
        {screen==="m3result"&&showCompendium&&(
          <M3Compendium responses={m3Responses} onBack={()=>setShowCompendium(false)}/>
        )}
        {screen==="m4intro"&&<M4Intro onStart={()=>setScreen("m4game")}/>}
        {screen==="m4game"&&<M4Game onFinish={finishM4}/>}
        {screen==="m4result"&&<M4Result score={m4Score} perfect={m4Perfect} totalScore={totalScore} playerName={playerName} onNext={()=>{SFX.unlock();setScreen("m5intro");}} onRestart={restart}/>}
        {screen==="m5intro"&&<M5Intro onStart={()=>setScreen("m5game")}/>}
        {screen==="m5game"&&<M5Game onFinish={finishM5}/>}
        {screen==="m5result"&&<M5Result score={m5Score} totalScore={totalScore} onNext={()=>{SFX.unlock();setScreen("m6intro");}}/>}
        {screen==="m6intro"&&<M6Intro onStart={()=>setScreen("m6game")}/>}
        {screen==="m6game"&&<M6Game onFinish={finishM6}/>}
        {screen==="quizfinalintro"&&<QuizFinalIntro finalQuiz={finalQuiz} onStart={()=>setScreen("quizfinal")}/>}
        {screen==="quizfinal"&&<QuizFinal finalQuiz={finalQuiz} onFinish={finishQuiz}/>}
        {screen==="victory"&&<VictoryScreen totalScore={totalScore} quizScore={quizScore} quizAnswers={quizAnswers} playerName={playerName} finalQuiz={finalQuiz} onRestart={restart} onShowReport={()=>setScreen("report")}/>}
        {screen==="report"&&(
          <ReportScreen
            playerName={playerName}
            m1Answers={m1Answers}
            m1Questions={m1Questions}
            m1Risk={m1Risk}
            m1Score={m1Score}
            quizAnswers={quizAnswers}
            finalQuiz={finalQuiz}
            totalScore={totalScore}
            m3Responses={m3Responses}
            m4Score={m4Score}
            m4Perfect={m4Perfect}
            m5Score={m5Score}
            m6Score={m6Score}
            onBack={()=>setScreen("victory")}
          />
        )}
      </div>
    </div>
  );
}
