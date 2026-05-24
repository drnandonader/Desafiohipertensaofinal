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
  button{transition:all .18s cubic-bezier(.4,0,.2,1);cursor:pointer}
  button:active{transform:scale(.97)!important}
  input,textarea{transition:border-color .2s}
  ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-track{background:transparent}
  ::-webkit-scrollbar-thumb{background:${C.borderHi};border-radius:99px}
`;

// ═══════════════════════════════════════════════════════════════════════════════
// MÓDULO 1 — QUIZ DE RISCO PESSOAL
// ═══════════════════════════════════════════════════════════════════════════════
const QUIZ_QUESTIONS = [
  {id:1,cat:"🍔 Alimentação",q:"Com que frequência você come ultraprocessados?",sub:"(salgadinhos, fast food, macarrão instantâneo)",
   opts:[{t:"Raramente ou nunca",pts:0,risk:0},{t:"1–2x por semana",pts:10,risk:5},{t:"Quase todo dia",pts:20,risk:15},{t:"Todo dia, várias vezes",pts:30,risk:25}]},
  {id:2,cat:"🧂 Sal",q:"Como você usa o sal nas refeições?",sub:"Incluindo sal de mesa e temperos prontos",
   opts:[{t:"Nunca adiciono sal extra",pts:0,risk:0},{t:"Às vezes coloco um pouco",pts:8,risk:5},{t:"Sempre coloco antes de provar",pts:20,risk:12},{t:"Adoro comida bem salgada",pts:30,risk:20}]},
  {id:3,cat:"🏃 Exercício",q:"Quantos dias por semana você faz atividade física?",sub:"(caminhada rápida, esporte, academia, dança...)",
   opts:[{t:"5 dias ou mais",pts:0,risk:0},{t:"3–4 dias",pts:5,risk:3},{t:"1–2 dias",pts:15,risk:10},{t:"Não faço atividade física",pts:25,risk:20}]},
  {id:4,cat:"😴 Sono",q:"Quantas horas você dorme por noite?",sub:"Adolescentes precisam de 8–10h",
   opts:[{t:"8–10 horas",pts:0,risk:0},{t:"7–8 horas",pts:5,risk:3},{t:"5–7 horas",pts:15,risk:12},{t:"Menos de 5 horas",pts:25,risk:20}]},
  {id:5,cat:"📱 Tela",q:"Quantas horas parado usando telas por dia?",sub:"(celular, computador, TV — somando tudo)",
   opts:[{t:"Menos de 2 horas",pts:0,risk:0},{t:"2–4 horas",pts:8,risk:5},{t:"4–8 horas",pts:18,risk:12},{t:"Mais de 8 horas",pts:28,risk:18}]},
  {id:6,cat:"😤 Estresse",q:"Seu nível de estresse e ansiedade:",sub:"Cortisol elevado = vasoconstrição = pressão alta",
   opts:[{t:"Tranquilo, raramente estresso",pts:0,risk:0},{t:"Estresso às vezes, passa logo",pts:8,risk:5},{t:"Estressado frequentemente",pts:20,risk:15},{t:"Ansiedade constante",pts:30,risk:22}]},
  {id:7,cat:"⚖️ Peso",q:"Como está seu peso corporal?",sub:"Obesidade é o principal fator de HAS em adolescentes",
   opts:[{t:"Peso adequado",pts:0,risk:0},{t:"Levemente acima do ideal",pts:10,risk:8},{t:"Sobrepeso (médico comentou)",pts:22,risk:18},{t:"Obesidade diagnosticada",pts:35,risk:30}]},
  {id:8,cat:"🧬 Família",q:"Alguém na família tem hipertensão?",sub:"Pai, mãe, avós, tios",
   opts:[{t:"Ninguém que eu saiba",pts:0,risk:0},{t:"Avós ou tios distantes",pts:10,risk:8},{t:"Pai ou mãe tem hipertensão",pts:20,risk:15},{t:"Pai E mãe têm hipertensão",pts:30,risk:25}]},
  {id:9,cat:"🥤 Bebidas",q:"Frequência de energéticos ou refrigerantes?",sub:"Cafeína e açúcar em excesso elevam a pressão",
   opts:[{t:"Nunca ou raramente",pts:0,risk:0},{t:"Finais de semana",pts:8,risk:5},{t:"Várias vezes por semana",pts:18,risk:12},{t:"Todo dia",pts:28,risk:18}]},
  {id:10,cat:"🩺 Saúde",q:"Você já mediu sua pressão arterial?",sub:"75% dos adolescentes hipertensos não sabem",
   opts:[{t:"Sim, regularmente — normal",pts:0,risk:0},{t:"Medi uma vez, estava normal",pts:5,risk:3},{t:"Nunca medi na vida",pts:15,risk:10},{t:"Sim, e já tive valores altos",pts:35,risk:30}]},
];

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
function calcRisk(ans){const t=ans.reduce((s,a)=>s+(a?.risk||0),0);const mx=QUIZ_QUESTIONS.reduce((s,q)=>s+Math.max(...q.opts.map(o=>o.risk)),0);return Math.min(100,Math.round((t/mx)*100));}
function calcScore(ans){const t=ans.reduce((s,a)=>s+(a?.pts||0),0);const mx=QUIZ_QUESTIONS.reduce((s,q)=>s+Math.max(...q.opts.map(o=>o.pts)),0);return Math.max(0,Math.round(100-(t/mx)*100));}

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
  {id:"father",label:"Pai",icon:"👨",gw:1.4},
  {id:"mother",label:"Mãe",icon:"👩",gw:1.4},
  {id:"grandpa",label:"Avô",icon:"👴",gw:0.8},
  {id:"grandma",label:"Avó",icon:"👵",gw:0.8},
  {id:"brother",label:"Irmão",icon:"👦",gw:1.2},
  {id:"sister",label:"Irmã",icon:"👧",gw:1.2},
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
  const a=members.filter(m=>m.added).length;
  const w=members.filter(m=>m.added&&m.factors&&m.factors.length>0).length;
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
];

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
  return <div style={{width:"100%",height:h,background:C.border,borderRadius:99,overflow:"hidden"}}>
    <div style={{width:`${Math.min(100,(value/max)*100)}%`,height:"100%",background:`linear-gradient(90deg,${color}bb,${color},${color}bb)`,backgroundSize:"200% 100%",borderRadius:99,transition:"width .7s cubic-bezier(.4,0,.2,1)",boxShadow:`0 0 10px ${color}99`,animation:"shimmer 1.8s linear infinite"}}/>
  </div>;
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
  return(
    <div style={{position:"sticky",top:0,zIndex:200,background:`${C.bg}ee`,backdropFilter:"blur(20px)",borderBottom:`1px solid ${C.border}`,padding:"11px 14px",display:"flex",alignItems:"center",gap:10}}>
      {onBack&&<button onClick={onBack} style={{background:"transparent",border:`1px solid ${C.border}`,borderRadius:8,padding:"4px 10px",color:C.gray,fontSize:12}}>←</button>}
      <span style={{fontSize:18}}>{icons[module]}</span>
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
function M1Home({onStart,playerName}){
  return(
    <div style={{padding:"20px 16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"}}>
      <div style={{textAlign:"center"}}>
        <div style={{fontSize:80,animation:"hb 1.4s ease infinite"}}>❤️</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:44,letterSpacing:4,background:`linear-gradient(135deg,${C.red},${C.orange})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",lineHeight:1}}>PRESSÃO</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:28,letterSpacing:8,color:C.gray,marginBottom:8}}>QUEST</div>
        <Tag label="6 Módulos" color={C.red}/>
      </div>
      <div style={{background:C.card,border:`1px solid ${C.borderHi}`,borderRadius:16,padding:18}}>
        <p style={{color:C.grayLt,fontSize:14,lineHeight:1.8,margin:0}}>
          Um game completo sobre hipertensão em <strong style={{color:C.white}}>6 módulos</strong>: descubra seu risco, mapeie sua família, aprenda a prevenir, identifique sintomas e muito mais!
        </p>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
        {[["❤️","Módulo 1","Quiz de Risco",C.red],["🧬","Módulo 2","Família",C.amber],["🛡️","Módulo 3","Prevenção",C.green],["🔍","Módulo 4","Sintomas",C.red],["⚠️","Módulo 5","Consequências",C.orange],["🏥","Módulo 6","Como Ajudar",C.teal]].map(([ic,m,sub,col])=>(
          <div key={m} style={{background:C.surface,border:`1px solid ${col}22`,borderRadius:12,padding:"10px 6px",textAlign:"center"}}>
            <div style={{fontSize:22}}>{ic}</div>
            <div style={{color:col,fontWeight:800,fontSize:11}}>{m}</div>
            <div style={{color:C.grayDk,fontSize:10}}>{sub}</div>
          </div>
        ))}
      </div>
      <div style={{background:C.surface,border:`1px solid ${C.border}`,borderRadius:14,padding:14}}>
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
      <Btn onClick={onStart} color={C.red} size="lg" style={{width:"100%"}}>INICIAR QUEST ▶</Btn>
      <p style={{color:C.grayDk,fontSize:11,textAlign:"center"}}>⚕️ Ferramenta educativa — não substitui diagnóstico médico</p>
    </div>
  );
}

function M1Name({onConfirm}){
  const [name,setName]=useState("");
  return(
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",padding:"48px 16px",gap:20,animation:"fadeUp .4s ease"}}>
      <div style={{fontSize:60}}>🎮</div>
      <div style={{fontFamily:"Impact,sans-serif",fontSize:26,letterSpacing:4,color:C.white,textAlign:"center"}}>COMO TE CHAMAS?</div>
      <input type="text" value={name} onChange={e=>setName(e.target.value)} placeholder="Nickname..." maxLength={16}
        style={{width:"100%",maxWidth:320,padding:"13px 16px",background:C.surface,border:`2px solid ${C.borderHi}`,borderRadius:13,color:C.white,fontSize:18,textAlign:"center",outline:"none",fontFamily:"Impact,sans-serif",letterSpacing:2}}
        onFocus={e=>e.target.style.borderColor=C.red} onBlur={e=>e.target.style.borderColor=C.borderHi}
        onKeyDown={e=>e.key==="Enter"&&onConfirm(name||"Anônimo")}/>
      <Btn onClick={()=>onConfirm(name||"Anônimo")} color={C.red} size="lg" style={{width:"100%",maxWidth:320}}>ENTRAR →</Btn>
      <button onClick={()=>onConfirm("Anônimo")} style={{background:"transparent",border:"none",color:C.grayDk,fontSize:13}}>Jogar anônimo</button>
    </div>
  );
}

function M1Quiz({questions,onFinish}){
  const [qi,setQi]=useState(0);const [answers,setAnswers]=useState(Array(questions.length).fill(null));const [sel,setSel]=useState(null);
  const catColors={"🍔 Alimentação":C.orange,"🧂 Sal":C.yellow,"🏃 Exercício":C.green,"😴 Sono":C.teal,"📱 Tela":C.purple,"😤 Estresse":C.red,"⚖️ Peso":C.orange,"🧬 Família":C.teal,"🥤 Bebidas":C.yellow,"🩺 Saúde":C.green};
  const q=questions[qi];const cc=catColors[q.cat]||C.white;
  const choose=(i,opt)=>{
    const na=[...answers];na[qi]=opt;setAnswers(na);setSel(i);
    setTimeout(()=>{
      if(qi<questions.length-1){setQi(v=>v+1);setSel(null);}
      else onFinish(na);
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

function M1Result({answers,score,risk,playerName,onNext}){
  const prof=getRiskProfile(risk);
  const [phase,setPhase]=useState(0);
  useEffect(()=>{const t1=setTimeout(()=>setPhase(1),800);const t2=setTimeout(()=>setPhase(2),2000);return()=>{clearTimeout(t1);clearTimeout(t2);};},[]);
  const worst=answers.map((a,i)=>({q:QUIZ_QUESTIONS[i],a,risk:a?.risk||0})).sort((x,y)=>y.risk-x.risk).slice(0,3);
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
          <div style={{background:`linear-gradient(135deg,${C.amber}11,${C.teal}11)`,border:`1px solid ${C.amber}44`,borderRadius:18,padding:20,textAlign:"center"}}>
            <div style={{fontSize:40,marginBottom:8,animation:"float 2s ease infinite"}}>🔓</div>
            <div style={{fontFamily:"Impact,sans-serif",fontSize:16,letterSpacing:4,color:C.amber,marginBottom:6}}>MÓDULO 2 DESBLOQUEADO!</div>
            <p style={{color:C.grayLt,fontSize:14,lineHeight:1.6,margin:"0 0 14px"}}>Agora mapeie sua família e descubra o risco genético que você carrega!</p>
            <Btn onClick={onNext} color={C.amber} size="lg" style={{width:"100%",color:"#000"}}>🧬 MISSÃO FAMÍLIA →</Btn>
          </div>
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
      <div>
        <Tag label="Módulo 2" color={C.amber}/>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:22,color:C.white,letterSpacing:2,marginTop:6}}>MISSÃO FAMÍLIA</div>
        <div style={{color:C.gray,fontSize:13,marginTop:4}}>Selecione um familiar para informar os fatores de saúde dele</div>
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
  const added=members.filter(m=>m.added);
  const inh=calcInheritedRisk(added);
  const exp=calcExplorerScore(added,(extraMembers||[]).length);
  const rc=inh>60?C.red:inh>40?C.orange:inh>20?C.yellow:C.green;
  const total=Math.min(100,Math.round(playerRisk*.5+inh*.5));
  const tc=total>50?C.red:total>30?C.orange:total>15?C.yellow:C.green;
  const sides={paterno:added.filter(m=>FAM_DEFS.find(f=>f.id===m.id)?.side==="paterno"),materno:added.filter(m=>FAM_DEFS.find(f=>f.id===m.id)?.side==="materno"),direto:added.filter(m=>FAM_DEFS.find(f=>f.id===m.id)?.side==="direto")};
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
      <div style={{background:`linear-gradient(135deg,${C.green}11,${C.teal}11)`,border:`1px solid ${C.green}44`,borderRadius:18,padding:20,textAlign:"center"}}>
        <div style={{fontSize:40,marginBottom:8,animation:"float 2s ease infinite"}}>🔓</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:16,letterSpacing:4,color:C.green,marginBottom:6}}>MÓDULO 3 DESBLOQUEADO!</div>
        <p style={{color:C.grayLt,fontSize:14,lineHeight:1.6,margin:"0 0 14px"}}>Hora de lutar contra a hipertensão! Prove que sabe como se prevenir.</p>
        <Btn onClick={onFinish} color={C.green} size="lg" style={{width:"100%",color:"#000"}}>🛡️ BATALHA DA PREVENÇÃO →</Btn>
      </div>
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
        <div style={{fontSize:72,animation:"float 2s ease infinite"}}>🛡️</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:34,letterSpacing:4,background:`linear-gradient(135deg,${C.green},${C.teal})`,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",lineHeight:1}}>BATALHA DA</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:34,letterSpacing:4,color:C.white}}>PREVENÇÃO</div>
        <div style={{color:C.gray,fontSize:14,marginTop:8}}>Módulo 3 · O mais desafiador</div>
      </div>
      <div style={{background:`${C.green}11`,border:`1px solid ${C.green}33`,borderRadius:16,padding:18}}>
        <div style={{color:C.green,fontSize:13,fontWeight:800,letterSpacing:2,marginBottom:10}}>⚔️ COMO FUNCIONA</div>
        {[["✍️","Escreva com suas palavras","Cada pergunta tem uma caixa de texto livre — responda naturalmente."],["🔑","Palavras-chave desbloqueiam pontos","O sistema reconhece as respostas certas automaticamente."],["⚡","Combos multiplicam pontos","Palavras bônus valem mais. Acumule combos!"],["🤝","Desbloqueie Aliados","Mencione os aliados certos para ganhar cartas especiais."]].map(([ic,t,d])=>(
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

// Challenge card com input livre
function M3Challenge({challenge,onSubmit,challengeIndex,totalChallenges,unlockedAllies,combo}){
  const [text,setText]=useState("");const [submitted,setSubmitted]=useState(false);
  const [result,setResult]=useState(null);const [shake,setShake]=useState(false);
  const [xp,setXp]=useState(null);const textareaRef=useRef(null);

  const handleSubmit=()=>{
    if(!text.trim()||submitted)return;
    const found=checkKeywords(text,challenge.keywords);
    const bonus=checkKeywords(text,challenge.bonusKeywords);
    const newAllies=checkAllies(text);
    const hit=found.length>=challenge.minKeywords;
    if(!hit){setShake(true);setTimeout(()=>setShake(false),600);return;}
    const basePoints=hit?challenge.points:0;
    const bonusPoints=bonus.length>0?challenge.bonusPoints:0;
    const comboMultiplier=combo>=3?1.5:combo>=2?1.25:1;
    const total=Math.round((basePoints+bonusPoints)*comboMultiplier);
    setResult({hit,found,bonus,newAllies,total,basePoints,bonusPoints,comboMultiplier});
    setSubmitted(true);
    setXp(total);
  };

  const wordCount=text.trim().split(/\s+/).filter(Boolean).length;
  const charCount=text.length;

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

      {/* Text input */}
      {!submitted?(
        <div style={{animation:shake?"shake .5s ease":"none"}}>
          <div style={{color:C.gray,fontSize:12,marginBottom:8,display:"flex",justifyContent:"space-between"}}>
            <span>✍️ Escreva sua resposta (mínimo 3 palavras)</span>
            <span style={{color:wordCount>=3?C.green:C.grayDk}}>{wordCount} pal.</span>
          </div>
          <textarea value={text} onChange={e=>setText(e.target.value)} ref={textareaRef}
            placeholder={challenge.hint}
            rows={4} style={{width:"100%",padding:"13px 15px",background:C.surface,border:`2px solid ${text.length>10?challenge.categoryColor+"55":C.borderHi}`,borderRadius:14,color:C.white,fontSize:15,lineHeight:1.6,resize:"vertical",outline:"none",fontFamily:"inherit",boxShadow:text.length>10?`0 0 16px ${challenge.categoryColor}22`:"none"}}
            onFocus={e=>e.target.style.borderColor=challenge.categoryColor+"88"} onBlur={e=>e.target.style.borderColor=text.length>10?challenge.categoryColor+"55":C.borderHi}/>
          <div style={{display:"flex",gap:10,marginTop:10,alignItems:"center"}}>
            <div style={{flex:1,height:4,background:C.border,borderRadius:99,overflow:"hidden"}}>
              <div style={{width:`${Math.min(100,(wordCount/8)*100)}%`,height:"100%",background:wordCount>=3?challenge.categoryColor:C.grayDk,borderRadius:99,transition:"width .3s"}}/>
            </div>
            <Btn onClick={handleSubmit} disabled={wordCount<2} color={challenge.categoryColor} size="lg" style={{color:"#000",minWidth:120}}>
              ENVIAR ⚡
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
                  {result.bonus.map(kw=>(
                    <span key={kw} style={{background:`${C.yellow}22`,color:C.yellow,border:`1px solid ${C.yellow}55`,borderRadius:20,padding:"3px 10px",fontSize:12,fontWeight:700,animation:"popIn .3s ease"}}>⭐ {kw}</span>
                  ))}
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
          <Btn onClick={()=>onSubmit({text,found:result?.found||[],bonus:result?.bonus||[],newAllies:result?.newAllies||[],total:result?.total||0,hit:result?.hit||false})}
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
        <div style={{color:C.green,fontSize:12,fontWeight:800,letterSpacing:2,marginBottom:10}}>🔑 PALAVRAS-CHAVE ENCONTRADAS ({allFound.length})</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
          {allFound.length>0?allFound.map(kw=>(
            <span key={kw} style={{background:`${C.green}22`,color:C.green,border:`1px solid ${C.green}44`,borderRadius:20,padding:"3px 10px",fontSize:12,fontWeight:700}}>{kw}</span>
          )):<span style={{color:C.grayDk,fontSize:13}}>Nenhuma palavra-chave registrada.</span>}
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
  useEffect(()=>{const t1=setTimeout(()=>setPhase(1),800);const t2=setTimeout(()=>setPhase(2),2000);return()=>{clearTimeout(t1);clearTimeout(t2);};},[]);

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
        <div style={{fontSize:64,marginBottom:8}}>{hitCount>=6?"🏆":hitCount>=4?"🛡️":hitCount>=2?"⚔️":"💪"}</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:56,color:gradeColor,filter:`drop-shadow(0 0 14px ${gradeColor})`,lineHeight:1}}>{grade}</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:20,color:C.white,letterSpacing:2,margin:"10px 0 6px"}}>
          {hitCount>=6?"MESTRE DA PREVENÇÃO":hitCount>=4?"GUARDIÃO DA SAÚDE":hitCount>=2?"APRENDIZ CONSCIENTE":"INICIANTE"}
        </div>
        <div style={{color:C.gray,fontSize:14}}>{hitCount}/{PREVENTION_CHALLENGES.length} desafios acertados</div>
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
            <div style={{fontFamily:"Impact,sans-serif",fontSize:44,color:gradeColor,lineHeight:1,filter:`drop-shadow(0 0 8px ${gradeColor})`}}><CountUp target={hitCount}/><span style={{fontSize:24,color:C.gray}}>/{PREVENTION_CHALLENGES.length}</span></div>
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
            <Btn onClick={onNext} color={C.purple} size="lg" style={{width:"100%"}}>🔍 MÓDULO 4 — CAÇADOR DE SINTOMAS →</Btn>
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
  // Sintomas reais da hipertensão severa
  {id:1,text:"Dor de cabeça intensa na nuca",emoji:"🤕",real:true,tip:"Clássico da hipertensão severa — costuma piorar de manhã ao acordar"},
  {id:2,text:"Tontura e vertigem",emoji:"😵",real:true,tip:"O fluxo sanguíneo elevado afeta o equilíbrio e o ouvido interno"},
  {id:3,text:"Visão turva ou embaçada",emoji:"👁️",real:true,tip:"Os vasos da retina sofrem com a pressão — pode causar dano permanente"},
  {id:4,text:"Sangramento nasal",emoji:"🩸",real:true,tip:"Vasos frágeis no nariz rompem facilmente sob pressão elevada"},
  {id:5,text:"Falta de ar repentina",emoji:"😮‍💨",real:true,tip:"O coração sobrecarregado compromete a oxigenação do sangue"},
  {id:6,text:"Dor ou aperto no peito",emoji:"💔",real:true,tip:"Sinal de alerta cardíaco sério — procure emergência imediatamente"},
  {id:7,text:"Zumbido no ouvido",emoji:"👂",real:true,tip:"A pressão alta ressoa nos vasos do ouvido interno (acúfeno)"},
  {id:8,text:"Palpitações / coração acelerado",emoji:"💓",real:true,tip:"O coração compensa a resistência dos vasos com batimentos mais fortes"},
  {id:9,text:"Cansaço e fadiga extrema",emoji:"😴",real:true,tip:"O esforço extra do coração drena a energia do corpo"},
  {id:10,text:"Rosto vermelho e quente",emoji:"🥵",real:true,tip:"Vasodilatação facial causada pela pressão elevada"},
  {id:11,text:"Náusea e enjoo",emoji:"🤢",real:true,tip:"Em crises hipertensivas severas, o sistema nervoso reage com náusea"},
  {id:12,text:"Sensação de peso na cabeça",emoji:"🧠",real:true,tip:"Pressão intracraniana aumentada — sinal de que algo está errado"},
  // Distratores (não são sintomas de hipertensão)
  {id:13,text:"Tosse seca persistente",emoji:"🤧",real:false,tip:"Típico de infecções respiratórias ou certos remédios — não da pressão"},
  {id:14,text:"Coceira intensa na pele",emoji:"🦟",real:false,tip:"Relacionado a alergias ou condições dermatológicas, não cardiovascular"},
  {id:15,text:"Dor de garganta",emoji:"😤",real:false,tip:"Sinal de infecção viral ou bacteriana — sem relação com pressão arterial"},
  {id:16,text:"Diarreia frequente",emoji:"🚽",real:false,tip:"Gastrointestinal — pode ser intoxicação, vírus ou ansiedade"},
  {id:17,text:"Febre alta",emoji:"🌡️",real:false,tip:"A hipertensão não causa febre — febre é sinal de infecção"},
  {id:18,text:"Manchas vermelhas na pele",emoji:"🌸",real:false,tip:"Típico de reações alérgicas ou doenças como sarampo e rubéola"},
  {id:19,text:"Espirros frequentes",emoji:"🤧",real:false,tip:"Sinal de rinite alérgica, gripe ou poeira — não hipertensão"},
  {id:20,text:"Dor forte nos joelhos",emoji:"🦵",real:false,tip:"Articulações — área de ortopedia, não cardiologia"},
];

function shuffleArr(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

function M4Intro({onStart}){
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"}}>
      <div style={{textAlign:"center",background:`${C.red}11`,border:`1px solid ${C.red}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 50px ${C.red}15`}}>
        <div style={{fontSize:64,marginBottom:12,animation:"float 3s ease infinite"}}>🔍</div>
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
            ["🎯","Selecione todos os sintomas que pertencem à hipertensão severa"],
            ["✅","Acerte um sintoma real: +8 pontos"],
            ["❌","Marque um que não é sintoma: −4 pontos"],
            ["🏆","Encontre todos os 12 sem errar: badge especial!"],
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

  const toggle=(id)=>{if(submitted)return;setSelected(p=>{const n=new Set(p);n.has(id)?n.delete(id):n.add(id);return n;});};

  const realSymptoms=M4_SYMPTOMS.filter(s=>s.real);
  const correctHits=submitted?realSymptoms.filter(s=>selected.has(s.id)).length:0;
  const wrongHits=submitted?M4_SYMPTOMS.filter(s=>!s.real&&selected.has(s.id)).length:0;
  const score=submitted?Math.max(0,correctHits*8-wrongHits*4):0;
  const perfect=correctHits===12&&wrongHits===0;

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
            ?`${correctHits} de 12 sintomas encontrados · ${wrongHits} erro${wrongHits!==1?"s":""}`
            :`${selected.size} selecionados — marque todos os sintomas da hipertensão severa`}
        </div>
      </div>

      {submitted&&(
        <div style={{textAlign:"center",background:perfect?`${C.green}15`:`${C.amber}11`,border:`1px solid ${perfect?C.green:C.amber}44`,borderRadius:16,padding:"16px 12px",animation:"popIn .4s ease"}}>
          <div style={{fontSize:44,marginBottom:4}}>{perfect?"🏆":correctHits>=9?"🥇":correctHits>=6?"🥈":"🥉"}</div>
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
              style={{background:cs.bg,border:cs.bd,transform:cs.transform,boxShadow:cs.shadow,borderRadius:14,padding:"12px 8px",display:"flex",flexDirection:"column",alignItems:"center",gap:5,cursor:submitted?"default":"pointer",transition:"all .18s",minHeight:86,color:C.white}}>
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
        <Btn onClick={()=>selected.size>0&&setSubmitted(true)} color={C.red} size="lg" style={{width:"100%",opacity:selected.size===0?.4:1}}>
          ⚡ VERIFICAR RESPOSTAS ({selected.size} selecionados)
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
  useEffect(()=>{const t1=setTimeout(()=>setPhase(1),600),t2=setTimeout(()=>setPhase(2),1400);return()=>{clearTimeout(t1);clearTimeout(t2);};},[]);
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease"}}>
      <div style={{textAlign:"center",background:`${C.purple}11`,border:`1px solid ${C.purple}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 40px ${C.purple}18`}}>
        <div style={{fontSize:64,marginBottom:8}}>{perfect?"🏆":"🔍"}</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:C.purple,marginBottom:6}}>JORNADA COMPLETA</div>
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
      <Btn onClick={onNext} color={C.orange} size="lg" style={{width:"100%"}}>⚠️ MÓDULO 5 — CONSEQUÊNCIAS →</Btn>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// MÓDULO 5 — CONSEQUÊNCIAS (SIMULAÇÃO NARRATIVA)
// ═══════════════════════════════════════════════════════════════════════════════
const M5_SCENARIOS=[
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
   lesson:"HAS é a 2ª causa de insuficiência renal no Brasil. Controle precoce pode evitar a diálise."}
];

function M5Intro({onStart}){
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"}}>
      <div style={{textAlign:"center",background:`${C.red}11`,border:`1px solid ${C.red}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 50px ${C.red}15`}}>
        <div style={{fontSize:64,marginBottom:12,animation:"float 3s ease infinite"}}>💀</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:C.red,marginBottom:8}}>MÓDULO 5</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:30,color:C.white,lineHeight:1.1,marginBottom:12}}>CONSEQUÊNCIAS REAIS</div>
        <p style={{color:C.grayLt,fontSize:14,lineHeight:1.7}}>
          Três histórias reais. Suas decisões determinam o que acontece.<br/><br/>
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
  const [scenIdx,setScenIdx]=useState(0);
  const [stepIdx,setStepIdx]=useState(0);
  const [totalDmg,setTotalDmg]=useState(0);
  const [sel,setSel]=useState(null);
  const [showFb,setShowFb]=useState(false);
  const [phase,setPhase]=useState("intro");
  const sc=M5_SCENARIOS[scenIdx];
  const step=sc?.steps[stepIdx];

  const choose=(ci)=>{
    if(showFb)return;
    setSel(ci);setShowFb(true);
    setTotalDmg(d=>d+sc.steps[stepIdx].choices[ci].dmg);
  };
  const advance=()=>{
    if(stepIdx<sc.steps.length-1){setStepIdx(i=>i+1);setSel(null);setShowFb(false);}
    else setPhase("lesson");
  };
  const nextScen=()=>{
    if(scenIdx<M5_SCENARIOS.length-1){setScenIdx(i=>i+1);setStepIdx(0);setSel(null);setShowFb(false);setPhase("intro");}
    else onFinish(Math.max(0,60-totalDmg),totalDmg);
  };

  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"fadeUp .4s ease"}}>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <Tag label={`Caso ${scenIdx+1}/${M5_SCENARIOS.length}`} color={sc.color}/>
        <div style={{marginLeft:"auto",background:`${C.red}22`,border:`1px solid ${C.red}44`,borderRadius:8,padding:"4px 10px"}}>
          <span style={{color:C.red,fontWeight:800,fontSize:13}}>💀 {totalDmg}% dano</span>
        </div>
      </div>
      <ProgressBar value={scenIdx*2+stepIdx} max={M5_SCENARIOS.length*2} color={sc.color}/>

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
                <button key={i} onClick={()=>choose(i)} style={{display:"flex",alignItems:"flex-start",gap:12,padding:"13px 15px",background:bg,border:bdr,borderRadius:13,textAlign:"left",width:"100%",cursor:showFb?"default":"pointer"}}>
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
          <Btn onClick={nextScen} color={scenIdx<M5_SCENARIOS.length-1?C.teal:C.green} size="lg" style={{width:"100%",color:"#000"}}>
            {scenIdx<M5_SCENARIOS.length-1?`PRÓXIMO: ${M5_SCENARIOS[scenIdx+1].title} →`:"📊 VER RELATÓRIO DE DANO →"}
          </Btn>
        </div>
      )}
    </div>
  );
}

function M5Result({score,totalDamage,totalScore,onNext}){
  const [phase,setPhase]=useState(0);
  useEffect(()=>{const t=setTimeout(()=>setPhase(1),600);return()=>clearTimeout(t);},[]);
  const dmgColor=totalDamage===0?C.green:totalDamage<=40?C.yellow:totalDamage<=80?C.orange:C.red;
  const dmgLabel=totalDamage===0?"ZERO DANO — PERFEITO!":totalDamage<=40?"DANO LEVE":totalDamage<=80?"DANO MODERADO":"DANO GRAVE";
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease"}}>
      <div style={{textAlign:"center",background:`${dmgColor}11`,border:`2px solid ${dmgColor}33`,borderRadius:20,padding:"28px 20px"}}>
        <div style={{fontSize:56,marginBottom:8}}>💀</div>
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
      <Btn onClick={onNext} color={C.teal} size="lg" style={{width:"100%",color:"#000"}}>🌍 MÓDULO 6 — AGIR NA FAMÍLIA →</Btn>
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
        <div style={{fontSize:64,marginBottom:12,animation:"float 3s ease infinite"}}>🏥</div>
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
  const commit=(id)=>setCommitted(p=>{const n=new Set(p);n.add(id);return n;});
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
            <div key={action.id} style={{background:isDone?`${action.color}11`:C.card,border:`2px solid ${isDone?action.color+"55":C.border}`,borderRadius:16,padding:"16px",transition:"all .3s",boxShadow:isDone?`0 0 14px ${action.color}22`:"none"}}>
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
const FINAL_QUIZ=[
  {id:1,module:"Módulo 1",moduleColor:C.red,icon:"❤️",q:"Qual desses hábitos aumenta MAIS o risco de hipertensão?",
   opts:["Comer pouca fruta","Fumar cigarro","Dormir 8 horas por dia","Praticar esportes"],correct:1,
   exp:"O cigarro contrai imediatamente os vasos, elevando a PA em 10-20 mmHg por 30 minutos após cada cigarro."},
  {id:2,module:"Módulo 2",moduleColor:C.amber,icon:"🧬",q:"Se seu pai E sua mãe têm hipertensão, o que isso significa para você?",
   opts:["Nada — apenas hábitos importam","Risco dobrado por herança genética","Zero risco se você fizer exercícios","Somente risco se for obeso"],correct:1,
   exp:"Pais hipertensos conferem peso genético 1.4× maior. Histórico bilateral aumenta muito o risco herdado."},
  {id:3,module:"Módulo 3",moduleColor:C.green,icon:"🛡️",q:"Qual dieta foi criada especificamente para combater a hipertensão?",
   opts:["Dieta Keto","Dieta DASH","Dieta Paleolítica","Jejum Intermitente"],correct:1,
   exp:"A dieta DASH (Dietary Approaches to Stop Hypertension) reduz a PA sistólica em até 11 mmHg. Rica em frutas, vegetais e pobre em sódio."},
  {id:4,module:"Módulo 4",moduleColor:C.red,icon:"🔍",q:"Qual é o sintoma mais clássico de uma crise hipertensiva severa?",
   opts:["Febre alta","Tosse seca intensa","Dor de cabeça forte na nuca","Coceira na pele"],correct:2,
   exp:"A cefaleia occipital (nuca) é o sintoma mais característico da hipertensão severa, especialmente ao acordar."},
  {id:5,module:"Módulo 5",moduleColor:C.orange,icon:"⚠️",q:"Qual é a consequência mais grave da hipertensão não controlada no cérebro?",
   opts:["Dor de cabeça crônica","Perda de memória leve","AVC (derrame cerebral)","Alergia cerebral"],correct:2,
   exp:"O AVC é a consequência mais grave — a HAS é responsável por 70% dos AVCs no Brasil."},
  {id:6,module:"Módulo 6",moduleColor:C.teal,icon:"🏥",q:"Onde você pode medir a pressão arterial GRATUITAMENTE no Brasil?",
   opts:["Só em hospitais particulares","Na UBS (Unidade Básica de Saúde)","Apenas com receita médica","Só em laboratórios especializados"],correct:1,
   exp:"As UBSs (postos de saúde do SUS) oferecem medição gratuita da PA em todo o Brasil — sem precisar de receita."},
];

function QuizFinalIntro({onStart}){
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:20,animation:"fadeUp .4s ease"}}>
      <div style={{textAlign:"center",background:`${C.purple}11`,border:`1px solid ${C.purple}33`,borderRadius:20,padding:"28px 20px",boxShadow:`0 0 50px ${C.purple}15`}}>
        <div style={{fontSize:64,marginBottom:12,animation:"hb 1.4s ease infinite"}}>🎯</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:C.purple,marginBottom:8}}>QUIZ FINAL</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:30,color:C.white,lineHeight:1.1,marginBottom:12}}>DESAFIO DO MESTRE</div>
        <p style={{color:C.grayLt,fontSize:14,lineHeight:1.7}}>Uma pergunta de cada módulo para testar tudo que você aprendeu. Você está pronto?</p>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
        {FINAL_QUIZ.map(q=>(
          <div key={q.id} style={{background:C.surface,border:`1px solid ${q.moduleColor}33`,borderRadius:12,padding:"10px 8px",textAlign:"center"}}>
            <div style={{fontSize:20}}>{q.icon}</div>
            <div style={{color:q.moduleColor,fontWeight:800,fontSize:11}}>{q.module}</div>
          </div>
        ))}
      </div>
      <div style={{background:C.card,borderRadius:14,padding:14,border:`1px solid ${C.border}`}}>
        {[["🎯","6 perguntas — uma de cada módulo"],["✅","Acerto: +20 pontos"],["❌","Erro: feedback educativo"],["🏆","Acerte tudo: título MESTRE DA SAÚDE"]].map(([ic,tx])=>(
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

function QuizFinal({onFinish}){
  const [qi,setQi]=useState(0);
  const [answers,setAnswers]=useState([]);
  const [sel,setSel]=useState(null);
  const [showFeedback,setShowFeedback]=useState(false);
  const q=FINAL_QUIZ[qi];
  const isCorrect=sel===q?.correct;

  const choose=(i)=>{
    if(showFeedback)return;
    setSel(i);
    setShowFeedback(true);
  };
  const next=()=>{
    const newAnswers=[...answers,{qi,sel,correct:sel===q.correct}];
    setAnswers(newAnswers);
    if(qi<FINAL_QUIZ.length-1){setQi(v=>v+1);setSel(null);setShowFeedback(false);}
    else{const sc=newAnswers.filter(a=>a.correct).length*20;onFinish(sc,newAnswers);}
  };

  if(!q)return null;
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:14,animation:"slideIn .35s ease"}}>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <Tag label={q.module} color={q.moduleColor}/>
        <span style={{color:C.gray,fontSize:13,marginLeft:"auto"}}>{qi+1}/{FINAL_QUIZ.length}</span>
      </div>
      <ProgressBar value={qi} max={FINAL_QUIZ.length} color={q.moduleColor}/>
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
            <button key={i} onClick={()=>choose(i)} style={{display:"flex",alignItems:"center",gap:12,padding:"13px 15px",background:bg,border,borderRadius:13,textAlign:"left"}}>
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
            {qi<FINAL_QUIZ.length-1?"PRÓXIMA PERGUNTA →":"🏆 VER RESULTADO FINAL"}
          </Btn>
        </div>
      )}
    </div>
  );
}

function VictoryScreen({totalScore,quizScore,quizAnswers,playerName,onRestart}){
  const [phase,setPhase]=useState(0);
  useEffect(()=>{
    const t1=setTimeout(()=>setPhase(1),600);
    const t2=setTimeout(()=>setPhase(2),1400);
    const t3=setTimeout(()=>setPhase(3),2200);
    return()=>{clearTimeout(t1);clearTimeout(t2);clearTimeout(t3);};
  },[]);
  const correct=quizAnswers.filter(a=>a.correct).length;
  const perfect=correct===FINAL_QUIZ.length;
  const title=perfect?"MESTRE DA SAÚDE":correct>=4?"GUARDIÃO CARDIOVASCULAR":correct>=2?"APRENDIZ CONSCIENTE":"INICIANTE DA SAÚDE";
  return(
    <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:18,animation:"fadeUp .4s ease"}}>
      <div style={{textAlign:"center",background:`linear-gradient(135deg,${C.yellow}11,${C.green}11)`,border:`2px solid ${C.yellow}44`,borderRadius:20,padding:"32px 20px",boxShadow:`0 0 60px ${C.yellow}20`}}>
        <div style={{fontSize:80,marginBottom:10,animation:"hb 1.2s ease infinite"}}>🏆</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:13,letterSpacing:4,color:C.yellow,marginBottom:8}}>PARABÉNS, {playerName.toUpperCase()}!</div>
        <div style={{fontFamily:"Impact,sans-serif",fontSize:28,color:C.white,lineHeight:1.1,marginBottom:12}}>{title}</div>
        <p style={{color:C.grayLt,fontSize:14,lineHeight:1.7}}>
          Você completou o <strong style={{color:C.white}}>Pressão Quest</strong>!<br/>
          Agora você tem o conhecimento para proteger sua saúde e ajudar sua família.
        </p>
      </div>
      {phase>=1&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,animation:"popIn .4s ease"}}>
          <div style={{background:C.card,border:`1px solid ${C.yellow}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"}}>
            <div style={{color:C.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6}}>PONTUAÇÃO TOTAL</div>
            <div style={{fontFamily:"Impact,sans-serif",fontSize:44,color:C.yellow,lineHeight:1,filter:`drop-shadow(0 0 10px ${C.yellow})`}}><CountUp target={totalScore}/></div>
            <div style={{color:C.gray,fontSize:12}}>6 módulos + quiz</div>
          </div>
          <div style={{background:C.card,border:`1px solid ${C.green}33`,borderRadius:16,padding:"18px 12px",textAlign:"center"}}>
            <div style={{color:C.gray,fontSize:10,fontWeight:700,letterSpacing:2,marginBottom:6}}>QUIZ FINAL</div>
            <div style={{fontFamily:"Impact,sans-serif",fontSize:44,color:C.green,lineHeight:1}}><CountUp target={correct}/><span style={{fontSize:22,color:C.gray}}>/{FINAL_QUIZ.length}</span></div>
            <div style={{color:C.gray,fontSize:12}}>acertos</div>
          </div>
        </div>
      )}
      {phase>=2&&(
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,animation:"fadeUp .4s ease"}}>
          {[["❤️","M1",C.red],["🧬","M2",C.amber],["🛡️","M3",C.green],["🔍","M4",C.red],["⚠️","M5",C.orange],["🏥","M6",C.teal]].map(([ic,lb,col])=>(
            <div key={lb} style={{background:`${col}11`,border:`1px solid ${col}44`,borderRadius:12,padding:"12px 6px",textAlign:"center"}}>
              <div style={{fontSize:24}}>{ic}</div>
              <div style={{color:col,fontWeight:800,fontSize:12}}>{lb}</div>
              <div style={{color:C.green,fontSize:16}}>✓</div>
            </div>
          ))}
        </div>
      )}
      {phase>=3&&(
        <>
          <div style={{background:C.surface,borderLeft:`4px solid ${C.teal}`,borderRadius:"0 14px 14px 0",padding:"14px 16px",animation:"fadeUp .4s ease"}}>
            <div style={{color:C.teal,fontSize:13,fontWeight:800,marginBottom:6}}>💚 Sua missão agora</div>
            <p style={{color:C.grayLt,fontSize:13,lineHeight:1.7,margin:0}}>
              Compartilhe o que aprendeu, leve sua família ao posto de saúde e lembre: <strong style={{color:C.white}}>controlar a pressão é cuidar da vida</strong>.
            </p>
          </div>
          <Btn onClick={onRestart} color={C.red} outline size="lg" style={{width:"100%"}}>🔄 JOGAR NOVAMENTE</Btn>
          <p style={{color:C.grayDk,fontSize:11,textAlign:"center"}}>⚕️ SBC 2020 · AHA Pediatric Hypertension · WHO Prevention Guidelines</p>
        </>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ORQUESTRADOR PRINCIPAL
// ═══════════════════════════════════════════════════════════════════════════════
export default function PressaoQuest(){
  const [screen,setScreen]=useState("home");
  const [playerName,setPlayerName]=useState("Jogador");
  const [m1Answers,setM1Answers]=useState([]);
  const [m1Score,setM1Score]=useState(0);
  const [m1Risk,setM1Risk]=useState(0);
  const [members,setMembers]=useState(initMembers());
  const [extraMembers,setExtraMembers]=useState([]);
  const [detailQueue,setDetailQueue]=useState([]);
  const [detailIdx,setDetailIdx]=useState(0);
  const [m2InheritedRisk,setM2InheritedRisk]=useState(0);
  const [m3Responses,setM3Responses]=useState([]);
  const [m3ChalIdx,setM3ChalIdx]=useState(0);
  const [m3UnlockedAllies,setM3UnlockedAllies]=useState([]);
  const [m3Combo,setM3Combo]=useState(0);
  const [showCompendium,setShowCompendium]=useState(false);
  const [m4Score,setM4Score]=useState(0);
  const [m4Perfect,setM4Perfect]=useState(false);
  const [m5Score,setM5Score]=useState(0);
  const [m6Score,setM6Score]=useState(0);
  const [quizScore,setQuizScore]=useState(0);
  const [quizAnswers,setQuizAnswers]=useState([]);

  const totalScore=m1Score+calcExplorerScore(members.filter(m=>m.added),extraMembers.length)+m3Responses.filter(r=>r?.hit).reduce((s,r)=>s+(r?.total||0),0)+m4Score+m5Score+m6Score+quizScore;
  const currentModule=["home","name"].includes(screen)?"1":["m2sel","m2detail","m2tree"].includes(screen)?"2":["m4intro","m4game","m4result"].includes(screen)?"4":["m5intro","m5game","m5result"].includes(screen)?"5":["m6intro","m6game"].includes(screen)?"6":["quizfinalintro","quizfinal","victory"].includes(screen)?"Quiz":"3";

  // M1
  const finishM1=(ans)=>{
    const sc=calcScore(ans);const rk=calcRisk(ans);
    setM1Answers(ans);setM1Score(sc);setM1Risk(rk);setScreen("m1result");
  };

  // M2
  const toggleMember=id=>setMembers(p=>p.map(m=>m.id===id?{...m,added:!m.added}:m));
  const addExtra=(name)=>setExtraMembers(p=>[...p,{id:Date.now(),label:name}]);
  const removeExtra=(id)=>setExtraMembers(p=>p.filter(m=>m.id!==id));
  const startDetail=()=>{const q=members.filter(m=>m.added).map(m=>m.id);setDetailQueue(q);setDetailIdx(0);setScreen("m2detail");};
  const saveMember=(upd)=>{
    setMembers(p=>p.map(m=>m.id===upd.id?{...m,...upd}:m));
    const added=members.map(m=>m.id===upd.id?{...m,...upd}:m).filter(m=>m.added);
    setM2InheritedRisk(calcInheritedRisk(added));
    // Não avança automaticamente, permite editar outros membros
  };
  const editMember=(id)=>{const idx=detailQueue.indexOf(id);if(idx>=0){setDetailIdx(idx);setScreen("m2detail");}else{const nq=[...detailQueue,id];setDetailQueue(nq);setDetailIdx(nq.length-1);setScreen("m2detail");}};
  const finishM2=()=>{setM3Responses([]);setM3ChalIdx(0);setM3UnlockedAllies([]);setM3Combo(0);setScreen("m3intro");};

  // M3
  const submitM3=(resp)=>{
    const newResp=[...m3Responses];newResp[m3ChalIdx]=resp;
    setM3Responses(newResp);
    const newAllies=[...new Set([...m3UnlockedAllies,...(resp.newAllies||[])])];
    setM3UnlockedAllies(newAllies);
    const newCombo=resp.hit?m3Combo+1:0;
    setM3Combo(newCombo);
    if(m3ChalIdx<PREVENTION_CHALLENGES.length-1){setM3ChalIdx(i=>i+1);}
    else{setScreen("m3result");}
  };

  const finishM4=(sc,perf)=>{setM4Score(sc);setM4Perfect(perf);setScreen("m4result");};
  const finishM5=(sc)=>{setM5Score(sc);setScreen("m5result");};
  const finishM6=(sc)=>{setM6Score(sc);setScreen("quizfinalintro");};
  const finishQuiz=(sc,ans)=>{setQuizScore(sc);setQuizAnswers(ans);setScreen("victory");};

  const restart=()=>{
    setScreen("home");setPlayerName("Jogador");setM1Answers([]);setM1Score(0);setM1Risk(0);
    setMembers(initMembers());setExtraMembers([]);setDetailQueue([]);setDetailIdx(0);setM2InheritedRisk(0);
    setM3Responses([]);setM3ChalIdx(0);setM3UnlockedAllies([]);setM3Combo(0);setShowCompendium(false);
    setM4Score(0);setM4Perfect(false);setM5Score(0);setM6Score(0);setQuizScore(0);setQuizAnswers([]);
  };

  const currentMemberDef=FAM_DEFS.find(f=>f.id===detailQueue[detailIdx]);
  const currentMember=members.find(m=>m.id===detailQueue[detailIdx]);

  const moduleColorMap={"1":C.red,"2":C.amber,"3":C.green,"4":C.red,"5":C.orange,"6":C.teal,"Quiz":C.purple};
  const moduleColor=moduleColorMap[currentModule]||C.red;

  return(
    <div style={{minHeight:"100vh",background:C.bg,color:C.white,fontFamily:"'Segoe UI',system-ui,sans-serif",position:"relative"}}>
      <style>{GLOBAL_CSS}</style>
      <ThreeBackground moduleColor={moduleColor}/>

      {screen!=="home"&&<TopBar module={currentModule} score={totalScore} onBack={screen==="m3intro"||screen==="m2sel"||screen==="m1quiz"?undefined:undefined}/>}

      <div key={screen} style={{maxWidth:440,margin:"0 auto",position:"relative",zIndex:1,animation:"screenEnter .32s cubic-bezier(.4,0,.2,1)"}}>
        {screen==="home"&&<M1Home onStart={()=>setScreen("name")} playerName={playerName}/>}
        {screen==="name"&&<M1Name onConfirm={n=>{setPlayerName(n);setScreen("m1quiz");}}/>}
        {screen==="m1quiz"&&<M1Quiz questions={QUIZ_QUESTIONS} onFinish={finishM1}/>}
        {screen==="m1result"&&<M1Result answers={m1Answers} score={m1Score} risk={m1Risk} playerName={playerName} onNext={()=>setScreen("m2sel")}/>}
        {screen==="m2sel"&&<M2Selector members={members} onToggle={toggleMember} onNext={startDetail} extraMembers={extraMembers} onAddExtra={addExtra} onRemoveExtra={removeExtra}/>}
        {screen==="m2detail"&&currentMember&&currentMemberDef&&<M2Detail member={currentMember} memberDef={currentMemberDef} onSave={saveMember} onBack={()=>setScreen("m2sel")} totalMembers={detailQueue.length} currentIdx={detailIdx} onNext={()=>setDetailIdx(i=>Math.min(i+1, detailQueue.length-1))} onPrev={()=>setDetailIdx(i=>Math.max(i-1, 0))} onFinish={()=>setScreen("m2tree")}/>}
        {screen==="m2tree"&&<M2Tree members={members} onEdit={editMember} onFinish={finishM2} playerRisk={m1Risk} extraMembers={extraMembers}/>}
        {screen==="m3intro"&&<M3Intro playerRisk={m1Risk} onStart={()=>setScreen("m3challenge")}/>}
        {screen==="m3challenge"&&(
          <M3Challenge
            key={m3ChalIdx}
            challenge={PREVENTION_CHALLENGES[m3ChalIdx]}
            onSubmit={submitM3}
            challengeIndex={m3ChalIdx}
            totalChallenges={PREVENTION_CHALLENGES.length}
            unlockedAllies={m3UnlockedAllies}
            combo={m3Combo}
          />
        )}
        {screen==="m3result"&&!showCompendium&&(
          <M3Result
            responses={m3Responses} score={0} prevScore={m1Score+calcExplorerScore(members.filter(m=>m.added),extraMembers.length)}
            playerName={playerName} familyRisk={m2InheritedRisk} personalRisk={m1Risk}
            unlockedAllies={m3UnlockedAllies} onRestart={restart}
            onCompendium={()=>setShowCompendium(true)} onNext={()=>setScreen("m4intro")}
          />
        )}
        {screen==="m3result"&&showCompendium&&(
          <M3Compendium responses={m3Responses} onBack={()=>setShowCompendium(false)}/>
        )}
        {screen==="m4intro"&&<M4Intro onStart={()=>setScreen("m4game")}/>}
        {screen==="m4game"&&<M4Game onFinish={finishM4}/>}
        {screen==="m4result"&&<M4Result score={m4Score} perfect={m4Perfect} totalScore={totalScore} playerName={playerName} onNext={()=>setScreen("m5intro")} onRestart={restart}/>}
        {screen==="m5intro"&&<M5Intro onStart={()=>setScreen("m5game")}/>}
        {screen==="m5game"&&<M5Game onFinish={finishM5}/>}
        {screen==="m5result"&&<M5Result score={m5Score} totalScore={totalScore} onNext={()=>setScreen("m6intro")}/>}
        {screen==="m6intro"&&<M6Intro onStart={()=>setScreen("m6game")}/>}
        {screen==="m6game"&&<M6Game onFinish={finishM6}/>}
        {screen==="quizfinalintro"&&<QuizFinalIntro onStart={()=>setScreen("quizfinal")}/>}
        {screen==="quizfinal"&&<QuizFinal onFinish={finishQuiz}/>}
        {screen==="victory"&&<VictoryScreen totalScore={totalScore} quizScore={quizScore} quizAnswers={quizAnswers} playerName={playerName} onRestart={restart}/>}
      </div>
    </div>
  );
}
