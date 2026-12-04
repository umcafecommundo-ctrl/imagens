// Fábula "Do tamanho que a gente sente" (05/12/2026) — original. Mesmas cenas no vertical e no horizontal.
// Nesta cidade, as pessoas ficam do tamanho que se sentem por dentro. O Lipe encolhe de vergonha e acha o amigo Theo, menor ainda, no armário.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, Cozinha, Quarto, Escola, Patio, SalaAula, Rua, Quintal, Brilho, Poeira, Pufe,
  TextoPalco, Foco, LIPE, MAE, GENTE, KID, ADU, INK, wt, boca, dur, V, lerp, ramp, smooth, easeOut, pop, kick, pulse, camClose, clamp, mola} from '../kit';

const CAPA = 36;
const THEO = {pele: '#a86b45', cabelo: '#1e1612', penteado: 'curto', roupa: '#e0463a', calca: '#3a3f55'};
const ri = (f, on, k = 0.7) => (on ? 0.5 + 0.5 * Math.abs(Math.sin(f * k)) : 0);
const D = (si) => dur(si);
const cam = (f, si, x0, x1, y0, y1, z0, z1, zh0, zh1) => {
  const t = smooth(ramp(f, 0, D(si)));
  return [lerp(x0, x1, t), lerp(y0, y1, t), lerp(z0, z1, t), lerp(zh0, zh1, ramp(f, 0, D(si)))];
};

// ---------------------------------------------------------------- objetos desenhados
const Padaria = ({x = 900}) => (<g>
  <rect x={x - 620} y={560} width={1240} height={1000} fill="#f6d9a8" stroke={INK} strokeWidth={10} />
  <path d={`M${x - 680},560 L${x + 680},560 L${x + 620},700 L${x - 620},700 Z`} fill="#e0463a" stroke={INK} strokeWidth={9} />
  {Array.from({length: 8}, (_, i) => <path key={i} d={`M${x - 620 + i * 155},700 Q${x - 542 + i * 155},780 ${x - 465 + i * 155},700`} fill={i % 2 ? '#fff6e2' : '#e0463a'} stroke={INK} strokeWidth={7} />)}
  <rect x={x - 300} y={420} width={600} height={130} rx={30} fill="#7e5430" stroke={INK} strokeWidth={9} />
  <text x={x} y={515} textAnchor="middle" fontFamily="Anton" fontSize={92} fill="#fff6e2">PADARIA</text>
  <rect x={x - 560} y={880} width={380} height={420} fill="#bfe3f5" stroke={INK} strokeWidth={9} />
  {[0, 1, 2].map((k) => <ellipse key={k} cx={x - 470 + k * 100} cy={1230} rx={45} ry={28} fill="#d99a4a" stroke={INK} strokeWidth={6} />)}
  <rect x={x - 120} y={900} width={340} height={660} fill="#5a3a20" stroke={INK} strokeWidth={10} />
  <rect x={x + 300} y={880} width={260} height={420} fill="#bfe3f5" stroke={INK} strokeWidth={9} />
</g>);

const Bolo = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-130} y={-120} width={260} height={120} rx={20} fill="#f2a0b8" stroke={INK} strokeWidth={8} />
  <rect x={-100} y={-210} width={200} height={95} rx={18} fill="#fff6e2" stroke={INK} strokeWidth={8} />
  <path d="M-130,-80 Q-100,-50 -70,-80 Q-40,-50 -10,-80 Q20,-50 50,-80 Q80,-50 110,-80 Q125,-60 130,-80" fill="none" stroke="#fff6e2" strokeWidth={14} />
  <circle cx={0} cy={-235} r={26} fill="#e0463a" stroke={INK} strokeWidth={6} />
</g>);

const Poste = ({x, y = 1800}) => (<g>
  <rect x={x - 22} y={y - 1350} width={44} height={1350} fill="#5a5f6b" stroke={INK} strokeWidth={8} />
  <path d={`M${x},${y - 1340} Q${x + 60},${y - 1440} ${x + 200},${y - 1400}`} fill="none" stroke={INK} strokeWidth={30} />
  <path d={`M${x},${y - 1340} Q${x + 60},${y - 1440} ${x + 200},${y - 1400}`} fill="none" stroke="#5a5f6b" strokeWidth={18} />
  <path d={`M${x + 150},${y - 1410} L${x + 270},${y - 1400} L${x + 250},${y - 1350} L${x + 160},${y - 1360} Z`} fill="#ffe9a0" stroke={INK} strokeWidth={8} />
</g>);

const Bicicleta = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  {[-170, 170].map((d) => <g key={d}><circle cx={d} cy={-110} r={110} fill="none" stroke={INK} strokeWidth={22} /><circle cx={d} cy={-110} r={110} fill="none" stroke="#3a3f55" strokeWidth={10} /></g>)}
  <path d="M-170,-110 L-40,-110 L60,-260 L-80,-260 Z M60,-260 L170,-110 M-80,-260 L-100,-310 M60,-260 L80,-330" fill="none" stroke="#3f86d8" strokeWidth={20} strokeLinejoin="round" strokeLinecap="round" />
</g>);

const Xicara = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={-6} rx={190} ry={30} fill="#fff6e2" stroke={INK} strokeWidth={8} />
  <path d="M-130,-260 L130,-260 Q130,-20 0,-20 Q-130,-20 -130,-260 Z" fill="#4d9ad8" stroke={INK} strokeWidth={9} />
  <path d="M125,-210 Q230,-210 210,-120 Q195,-70 110,-90" fill="none" stroke={INK} strokeWidth={24} />
  <path d="M125,-210 Q230,-210 210,-120 Q195,-70 110,-90" fill="none" stroke="#4d9ad8" strokeWidth={12} />
  <ellipse cx={0} cy={-260} rx={130} ry={30} fill="#7a4a2a" stroke={INK} strokeWidth={8} />
</g>);

/** palco da escola: cortinas vermelhas, tablado de madeira (tampo y=1560) */
const PalcoEscola = ({f = 0, foco = 1}) => (<g>
  <rect x={0} y={0} width={2208} height={2208} fill="#3a2440" />
  <rect x={160} y={260} width={1888} height={1300} fill="#5a3a6a" />
  <path d="M0,0 L2208,0 L2208,260 Q1104,360 0,260 Z" fill="#c8322a" stroke={INK} strokeWidth={10} />
  {[0, 1].map((k) => { const sx = k ? 2208 : 0, d = k ? -1 : 1; return (<g key={k}>
    <path d={`M${sx},0 L${sx + d * 520},0 Q${sx + d * 380},800 ${sx + d * 300},1560 L${sx},1560 Z`} fill="#c8322a" stroke={INK} strokeWidth={10} />
    {[120, 240, 360].map((q) => <path key={q} d={`M${sx + d * q},40 Q${sx + d * (q - 40)},800 ${sx + d * (q - 80)},1540`} fill="none" stroke="#9a2420" strokeWidth={14} />)}
  </g>); })}
  <rect x={0} y={1560} width={2208} height={220} fill="#c08a52" stroke={INK} strokeWidth={10} />
  {Array.from({length: 9}, (_, i) => <line key={i} x1={i * 260} y1={1560} x2={i * 260 - 40} y2={1780} stroke="#a0703e" strokeWidth={7} />)}
  <rect x={0} y={1780} width={2208} height={428} fill="#2a1c30" />
  {foco > 0 && <Foco x={1104} y={1300} r={560} k={foco} />}
</g>);

/** plateia de crianças (cabeças e braços) na frente do palco */
const Plateia = ({f, ri: rindo = 0}) => (<g>
  {[200, 520, 840, 1160, 1480, 1800, 2100].map((x, i) => (
    <Pessoa key={i} f={f} x={x} y={2420 + (i % 2) * 40} h={KID * 1.05} {...GENTE[i % 5]} seed={30 + i} look={0} flip={i % 2 === 1}
      expr={rindo ? 'sorriso' : 'curioso'} boca={rindo ? ri(f, true, 0.6 + i * 0.07) : 0} gesto={rindo ? (i % 2 ? 'cabeca' : 'aponta') : null} sombra={false} />))}
</g>);

const Estojo = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-260} y={-150} width={520} height={150} rx={60} fill="#5aa36f" stroke={INK} strokeWidth={9} />
  <path d="M-230,-120 L230,-120" stroke="#ffd640" strokeWidth={12} strokeDasharray="22 12" />
  <rect x={190} y={-140} width={40} height={60} rx={10} fill="#cfd3e0" stroke={INK} strokeWidth={6} />
</g>);

const Copo = ({x, y, s = 1, cai = 0}) => (<g>
  {cai > 0.3 && <ellipse cx={x + 260 * s} cy={y + 4} rx={340 * s * clamp((cai - 0.3) * 2)} ry={36 * s} fill="#f4a43a" stroke={INK} strokeWidth={7} />}
  <g transform={`translate(${x},${y}) rotate(${90 * easeOut(cai)}) scale(${s})`}>
    <path d="M-120,-420 L120,-420 L95,0 L-95,0 Z" fill="#e4f2fa" stroke={INK} strokeWidth={9} />
    {cai < 0.4 && <path d="M-110,-300 L110,-300 L95,0 L-95,0 Z" fill="#f4a43a" />}
    <path d="M-120,-420 L120,-420 L95,0 L-95,0 Z" fill="none" stroke={INK} strokeWidth={9} />
  </g>
</g>);

const Caderno = ({x, y, s = 1, x2 = 0}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-280} y={-60} width={560} height={60} fill="#fff6e2" stroke={INK} strokeWidth={8} transform="skewX(-30)" />
  <text x={-150} y={-12} fontFamily="Comic" fontSize={46} fill="#3e6fb8" transform="skewX(-30)">7 + 5 = 11</text>
  {x2 > 0 && <text x={120} y={-8} fontFamily="Archivo" fontSize={90 * x2} fill="#e0463a">✗</text>}
</g>);

const Videogame = ({x, y, s = 1, perdeu = 0}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-420} y={-560} width={840} height={500} rx={30} fill="#2a2d3a" stroke={INK} strokeWidth={10} />
  <rect x={-380} y={-520} width={760} height={420} fill={perdeu ? '#3a1c2a' : '#3f86d8'} />
  {perdeu ? <text x={0} y={-280} textAnchor="middle" fontFamily="Anton" fontSize={110} fill="#e0463a">PERDEU</text>
    : <g><rect x={-300} y={-260} width={80} height={80} fill="#ffd640" /><rect x={120} y={-330} width={120} height={150} fill="#5aa36f" /></g>}
  <rect x={-60} y={-60} width={120} height={60} fill="#3a3f55" stroke={INK} strokeWidth={8} />
</g>);

/** tênis gigante (Lipe minúsculo dentro). x,y = sola no chão */
const Tenis = ({x, y, s = 1, frente = false}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  {!frente && <path d="M-420,-40 L-420,-260 Q-380,-330 -250,-330 L-60,-330 Q0,-200 120,-180 L330,-150 Q440,-130 440,-40 Z" fill="#e0463a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />}
  {!frente && <ellipse cx={-230} cy={-320} rx={150} ry={34} fill="#3a1c1c" stroke={INK} strokeWidth={8} />}
  {frente && <g>
    <path d="M-420,-40 L-420,-200 Q-300,-150 -60,-170 Q0,-160 120,-170 L330,-150 Q440,-130 440,-40 Z" fill="#e0463a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    {[-40, 60, 160].map((d) => <path key={d} d={`M${d - 40},-170 L${d + 40},-140`} stroke="#fff6e2" strokeWidth={14} strokeLinecap="round" />)}
    <rect x={-440} y={-50} width={900} height={60} rx={26} fill="#fff6e2" stroke={INK} strokeWidth={9} />
  </g>}
</g>);

/** cômoda com gaveta aberta e meias (y = chão) */
const Comoda = ({x, y = 1600, abre = 1}) => (<g>
  <rect x={x - 420} y={y - 760} width={840} height={760} fill="#c08a52" stroke={INK} strokeWidth={10} />
  {[0, 1].map((k) => <g key={k}><rect x={x - 380} y={y - 340 - k * 210 + 20} width={760} height={170} fill="#b57a42" stroke={INK} strokeWidth={8} />
    <circle cx={x} cy={y - 255 - k * 210 + 20} r={18} fill="#ffd640" stroke={INK} strokeWidth={6} /></g>)}
  <rect x={x - 380} y={y - 760 + 40} width={760} height={140} fill="#b57a42" stroke={INK} strokeWidth={8} />
  {/* gaveta de cima aberta, puxada pra frente */}
  <g transform={`translate(0,${-20 * abre})`}>
    <path d={`M${x - 400},${y - 800} L${x + 400},${y - 800} L${x + 430},${y - 640} L${x - 430},${y - 640} Z`} fill="#8a5a32" stroke={INK} strokeWidth={8} />
    {[[-250, '#8fd6a0'], [-80, '#f2a0b8'], [100, '#ffd640'], [260, '#8ec3e8']].map(([d, c], i) => <ellipse key={i} cx={x + d} cy={y - 800} rx={90} ry={50} fill={c} stroke={INK} strokeWidth={7} />)}
  </g>
</g>);
const ComodaFrente = ({x, y = 1600}) => (<g transform="translate(0,-20)">
  <rect x={x - 430} y={y - 700} width={860} height={70} fill="#b57a42" stroke={INK} strokeWidth={8} /></g>);

/** interior do armário da sala (visto de dentro, em escala de bonequinho). Prateleira (chão) em y=1720 */
const Armario = ({luz = 1, porta = 0}) => (<g>
  <rect x={0} y={0} width={2208} height={2208} fill="#6a4426" />
  {Array.from({length: 8}, (_, i) => <line key={i} x1={i * 300 + 80} y1={0} x2={i * 300 + 80} y2={1720} stroke="#5a3a20" strokeWidth={10} />)}
  <rect x={0} y={1720} width={2208} height={488} fill="#c08a52" stroke={INK} strokeWidth={10} />
  <rect x={0} y={1720} width={2208} height={40} fill="#a0703e" />
  {/* fresta de luz da porta */}
  <rect x={2080 - 900 * porta} y={0} width={60 + 900 * porta} height={1720} fill="#ffe9a0" opacity={0.9} />
  <path d={`M${2080 - 900 * porta},1720 L${2140},1720 L${1500 - 600 * porta},2208 L${900 - 900 * porta},2208 Z`} fill="#ffe9a0" opacity={0.35 * luz} />
  {/* livros gigantes à direita */}
  {[[1520, 980, '#3f86d8'], [1700, 1080, '#5aa36f'], [1860, 900, '#9b6bb5']].map(([x, h, c], i) => <g key={i}>
    <rect x={x - 80} y={1720 - h} width={160} height={h} fill={c} stroke={INK} strokeWidth={9} />
    <rect x={x - 80} y={1720 - h + 80} width={160} height={40} fill="#fff6e2" opacity={0.7} /></g>)}
</g>);

const Lancheira = ({x, y = 1720, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-150,-620 Q-150,-760 0,-760 Q150,-760 150,-620" fill="none" stroke={INK} strokeWidth={40} />
  <path d="M-150,-620 Q-150,-760 0,-760 Q150,-760 150,-620" fill="none" stroke="#e0463a" strokeWidth={22} />
  <rect x={-380} y={-640} width={760} height={640} rx={60} fill="#3aa0b0" stroke={INK} strokeWidth={11} />
  <rect x={-380} y={-460} width={760} height={50} fill="#2a7a88" />
  <circle cx={-180} cy={-240} r={70} fill="#ffd640" stroke={INK} strokeWidth={8} />
  <circle cx={120} cy={-200} r={50} fill="#f2a0b8" stroke={INK} strokeWidth={8} />
</g>);

const Borracha = ({x, y = 1720, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-170} y={-170} width={200} height={170} rx={20} fill="#f2a0b8" stroke={INK} strokeWidth={9} />
  <rect x={20} y={-170} width={150} height={170} rx={20} fill="#3f86d8" stroke={INK} strokeWidth={9} />
</g>);

const Lapis = ({x, y = 1720, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-500} y={-90} width={820} height={90} fill="#ffd640" stroke={INK} strokeWidth={9} />
  <polygon points="320,-90 470,-45 320,0" fill="#f6d9a8" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <polygon points="420,-60 470,-45 420,-30" fill={INK} />
  <rect x={-600} y={-90} width={100} height={90} fill="#f2a0b8" stroke={INK} strokeWidth={9} />
</g>);

/** armário fechado na parede da sala (visto de fora) */
const ArmarioFora = ({x, y = 1600, abre = 0}) => (<g>
  <rect x={x - 380} y={y - 1000} width={760} height={1000} fill="#8a5a32" stroke={INK} strokeWidth={10} />
  <rect x={x - 350} y={y - 970} width={700} height={940} fill="#3a2418" />
  {abre > 0 && <rect x={x - 350} y={y - 970} width={700} height={940} fill="#ffe9a0" opacity={0.25} />}
  <rect x={x - 350} y={y - 970} width={350 * (1 - 0.85 * abre)} height={940} fill="#c08a52" stroke={INK} strokeWidth={8} />
  <rect x={x + 350 - 350 * (1 - 0.85 * abre)} y={y - 970} width={350 * (1 - 0.85 * abre)} height={940} fill="#c08a52" stroke={INK} strokeWidth={8} />
  <rect x={x - 380} y={y - 520} width={760} height={30} fill="#6a4426" />
</g>);

const Banco = ({x, y = 1800}) => (<g>
  <rect x={x - 400} y={y - 300} width={800} height={60} rx={14} fill="#3f86d8" stroke={INK} strokeWidth={9} />
  {[-340, 340].map((d) => <rect key={d} x={x + d - 20} y={y - 250} width={40} height={250} fill="#5a5f6b" stroke={INK} strokeWidth={7} />)}
</g>);

// ---------------------------------------------------------------- cenas
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1150, 1.0, 1.0 + 0.002 * f]} luz="tarde" desfoque={14}><PalcoEscola f={f} /></Palco>
    <Close f={f} {...LIPE} expr="preocupado" look={V(0.3, 0.5)} dx={V(0, 420)} s={0.95} lagrima={(f / 40) % 1} />
    <Texto f={f} linhas={['NESTA CIDADE, VOCÊ FICA', 'DO *TAMANHO*', 'QUE SE SENTE']} y={V(170, 120)} size={V(98, 100)} stagger={0} x={V(null, 80)} alinha={V('center', 'left')} maxw={V(null, 1050)} />
  </>);
  const ta = wt(0, 'tamanho') - 3, de = wt(0, 'dentro') - 3;
  const g = Math.max(0, f - ta);
  const hG = lerp(ADU, 1350, smooth(ramp(f, ta, ta + 12))), hP = lerp(ADU, 330, smooth(ramp(f, ta + 6, ta + 18)));
  return (<Palco cam={[lerp(1050, 1150, smooth(ramp(f, CAPA, D(0)))), 1150, lerp(1.0, 1.08, smooth(ramp(f, CAPA, D(0)))) * (1 + 0.06 * pulse(f, ta, 14)), lerp(1.0, 1.12, ramp(f, 0, D(0)))]} luz="vivo">
    <Rua luz="dia" f={f} scroll={f * 1.2} />
    <Pessoa f={f} x={760} y={1800} h={hG} {...GENTE[2]} seed={3} expr="sorriso" look={0.6} gesto={f >= ta ? 'comemora' : 'acena'} />
    <Pessoa f={f} x={1130} y={1800} h={ADU} {...GENTE[1]} seed={5} expr={f >= ta ? 'curioso' : 'neutro'} look={f >= ta + 10 ? 0.7 : -0.6} gesto="segura" walk={f < ta ? 0.5 : 0} />
    <Pessoa f={f} x={1480} y={1800} h={hP} {...GENTE[3]} seed={7} expr="preocupado" look={-0.5} gesto={f >= de ? 'maos_peito' : 'segura'} flip />
    {f >= ta && <Pufe f={f} x={760} y={1700 - hG * 0.5} de={ta} r={200} />}
    {f >= ta + 6 && <Pufe f={f} x={1480} y={1650} de={ta + 6} r={140} />}
    {g > 0 && f >= de && <Poeira f={f} x={1104} y={1100} de={de} r={300} n={12} seed={1} />}
  </Palco>);
};

const s1 = (f) => {
  const cr = wt(1, 'cresce') - 3, bo = wt(1, 'bolo') - 3, po = wt(1, 'porta') - 3, me = wt(1, 'menina') - 3, ps = wt(1, 'poste') - 3;
  if (f < me) {
    const h = lerp(ADU * 0.95, 1450, smooth(ramp(f, cr, po + 8)));
    return (<Palco cam={[lerp(900, 950, ramp(f, 0, me)), lerp(1250, 1050, smooth(ramp(f, cr, po + 8))), lerp(1.35, 1.05, smooth(ramp(f, cr, po + 8))) * (1 + 0.0015 * f), lerp(1.15, 1.0, ramp(f, 0, me)) + 0.0015 * f]} luz="vivo">
      <Rua luz="dia" f={f} />
      <Padaria x={900} />
      <Pessoa f={f} x={980} y={1800} h={h} {...GENTE[2]} roupa="#fff6e2" seed={4} expr="sorriso" look={0.3} gesto={f >= bo ? 'segura' : 'acena'} boca={0} />
      {f >= bo && <Bolo x={1080} y={1800 - h * 0.28} s={h / 1300} />}
      {f >= po && <TextoPalco f={f} t="APERTA!" x={1400} y={700} de={po} size={110} rot={6} cor="#ffd640" />}
    </Palco>);
  }
  const g = f - me, h = lerp(KID * 0.95, 1500, smooth(ramp(f, ps - 18, ps + 4)));
  return (<Palco cam={[lerp(1000, 1150, ramp(g, 0, 60)), lerp(1300, 1000, smooth(ramp(f, ps - 18, ps + 4))), lerp(1.4, 1.0, smooth(ramp(f, ps - 18, ps + 4))) * (1 + 0.06 * pulse(f, ps, 12)), lerp(1.15, 1.0, ramp(g, 0, 60)) + 0.001 * g]} luz="vivo">
    <Rua luz="dia" f={f} scroll={g * 2} />
    <Poste x={1500} />
    <Bicicleta x={lerp(500, 800, ramp(g, 0, 30))} y={1810} s={0.9} />
    <Pessoa f={f} x={1150} y={1800} h={h} {...GENTE[1]} seed={6} expr="sorriso" look={0.5} gesto="comemora" />
    {f >= ps && <Poeira f={f} x={1300} y={700} de={ps} r={280} n={14} seed={2} />}
  </Palco>);
};

const s2 = (f) => {
  const ve = wt(2, 'vergonha') - 3, en = wt(2, 'encolhe') - 3, xi = wt(2, 'xicara') - 3;
  const h = lerp(ADU, 260, smooth(ramp(f, en, en + 16)));
  return (<Palco cam={[lerp(1104, 1180, ramp(f, 0, D(2))), lerp(1150, 1500, smooth(ramp(f, en, xi))), lerp(1.2, 2.0, smooth(ramp(f, en, xi + 6))) * (1 + 0.0015 * f), lerp(1.05, 1.6, smooth(ramp(f, en, xi + 6)))]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <Pessoa f={f} x={1050} y={1780} h={h} {...GENTE[3]} seed={8} expr={f >= ve ? 'preocupado' : 'neutro'} look={-0.4} gesto={f >= ve ? 'cabeca' : 'segura'} />
    {f >= en && <Pufe f={f} x={1050} y={1700} de={en} r={140} />}
    {f >= xi && <g transform={`translate(1350,1780) scale(${pop(f, xi)})`}><Xicara x={0} y={0} s={1.05} /></g>}
  </Palco>);
};

const s3 = (f) => {
  const ce = wt(3, 'certinho') - 3, ap = wt(3, 'apresentacao') - 3;
  return (<>
    <Palco cam={[lerp(900, 1150, smooth(ramp(f, 0, D(3)))), 1280, lerp(1.4, 1.6, smooth(ramp(f, 0, D(3)))) * (1 + 0.08 * pulse(f, ce, 12)), lerp(1.1, 1.3, ramp(f, 0, D(3)))]} luz="vivo">
      <Escola luz="dia" f={f} />
      <Pessoa f={f} x={lerp(750, 1100, ramp(f, 0, ap))} y={1800} h={KID} {...LIPE} seed={2} expr={f >= ap ? 'curioso' : 'sorriso'} look={0.6} walk={f < ap ? 0.6 : 0} gesto={f >= ap ? 'segura' : null} />
      <Pessoa f={f} x={1550} y={1800} h={KID * 1.02} {...THEO} seed={9} expr="sorriso" look={-0.6} gesto={f >= ap ? 'acena' : 'segura'} flip />
    </Palco>
    <Selo f={f} t="DIA DA APRESENTAÇÃO" y={V(360, 160)} de={ap} size={60} cor="#4d79b3" />
  </>);
};

const s4 = (f) => {
  const es = wt(4, 'esqueceu') - 3, fa = wt(4, 'fala') - 3, ri2 = wt(4, 'riu') - 3;
  const rindo = f >= ri2 - 6;
  return (<>
    <Palco cam={[1104 + kick(f, ri2, 10), lerp(1350, 1500, smooth(ramp(f, ri2 - 8, ri2 + 10))), lerp(1.55, 1.15, smooth(ramp(f, ri2 - 8, ri2 + 10))) * (1 + 0.1 * pulse(f, fa, 12)), lerp(1.25, 1.0, smooth(ramp(f, ri2 - 8, ri2 + 10))) + 0.001 * f]} luz="vivo">
      <PalcoEscola f={f} />
      <Pessoa f={f} x={1104} y={1640} h={KID} {...LIPE} seed={2} expr={f >= fa ? 'choque' : f >= es ? 'preocupado' : 'sorriso'} look={f >= es ? -0.6 + 0.3 * Math.sin(f * 0.3) : 0}
        gesto={f >= fa ? 'maos_peito' : 'acena'} boca={f < es ? ri(f, true, 0.5) : 0} />
      <Plateia f={f} ri={rindo ? 1 : 0} />
      {rindo && ['HA', 'HA', 'HA'].map((t, i) => <TextoPalco key={i} f={f} t={t} x={[650, 1560, 1450][i]} y={[1150, 1000, 760][i]} de={ri2 - 4 + i * 4} size={120} rot={-8 + i * 8} cor="#ffd640" />)}
    </Palco>
  </>);
};

const s5 = (f) => {
  const en = wt(5, 'encolheu') - 3, es = wt(5, 'estojo') - 3;
  const h = lerp(KID, 220, smooth(ramp(f, en, en + 16)));
  return (<>
    <Palco cam={[1104, lerp(1300, 1520, smooth(ramp(f, en, es + 4))), lerp(1.45, 2.3, smooth(ramp(f, en, es + 4))) * (1 + 0.0015 * f), lerp(1.2, 1.8, smooth(ramp(f, en, es + 4)))]} luz="vivo">
      <PalcoEscola f={f} />
      <Pessoa f={f} x={1104} y={1640} h={h} {...LIPE} seed={2} expr={f >= en ? 'preocupado' : 'choque'} look={0.3 * Math.sin(f * 0.2)} gesto="maos_peito" lagrima={f >= es ? ((f - es) / 40) % 1 : 0} />
      {f >= en && <Pufe f={f} x={1104} y={1560} de={en} r={160} />}
      {f >= es && <g transform={`translate(1400,1640) scale(${pop(f, es)})`}><Estojo x={0} y={0} s={0.6} /></g>}
    </Palco>
    <Selo f={f} t="DO TAMANHO DE UM ESTOJO" y={V(360, 160)} de={es} size={56} cor="#5aa36f" />
  </>);
};

const s6 = (f) => {
  const su = wt(6, 'suco') - 3, co = wt(6, 'conta') - 3, vi = wt(6, 'videogame') - 3, me = wt(6, 'menor') - 3;
  const h = f < su + 6 ? 230 : f < co + 6 ? 200 : f < vi + 6 ? 170 : f < me ? 150 : lerp(150, 120, ramp(f, me, me + 8));
  if (f < co) return (<Palco cam={[1150, 1650, 2.0 * (1 + 0.002 * f) * (1 + 0.06 * pulse(f, su, 10)), 1.5 + 0.002 * f]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <Copo x={1300} y={1780} s={0.9} cai={smooth(ramp(f, su, su + 8))} />
    <Pessoa f={f} x={1000} y={1780} h={h} {...LIPE} seed={2} expr={f >= su ? 'choque' : 'neutro'} look={0.7} gesto={f >= su ? 'cabeca' : 'segura'} />
  </Palco>);
  if (f < vi) return (<Palco cam={[1104, 1650, 2.1 * (1 + 0.003 * (f - co)), 1.6 + 0.002 * f]} luz="vivo">
    <Sala luz="dia" f={f} />
    <Caderno x={1180} y={1760} s={1.2} x2={easeOut(ramp(f, co + 6, co + 12))} />
    <Pessoa f={f} x={960} y={1780} h={h} {...LIPE} seed={2} expr="preocupado" look={0.7} gesto="ombros" />
  </Palco>);
  return (<Palco cam={[1100, lerp(1550, 1650, ramp(f, vi, me)), 1.8 * (1 + 0.003 * (f - vi)) * (1 + 0.06 * pulse(f, me, 10)), 1.4 + 0.002 * f]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <Videogame x={1350} y={1780} s={0.9} perdeu={f >= vi + 14 ? 1 : 0} />
    <Pessoa f={f} x={960} y={1780} h={h} {...LIPE} seed={2} expr={f >= me ? 'preocupado' : 'bravo'} look={0.7} gesto={f >= me ? 'maos_peito' : 'punho'} />
    {f >= me && <Pufe f={f} x={960} y={1730} de={me} r={100} />}
  </Palco>);
};

const s7 = (f) => (<>
  <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, 0), 1.0 + 0.002 * f]} luz="tarde" desfoque={14}><Quarto luz="tarde" f={f} /></Palco>
  <Close f={f} {...LIPE} expr={f > 20 ? 'preocupado' : 'neutro'} look={V(-0.5, 0.5)} dx={V(0, 380)} s={0.95} lagrima={((f + 10) / 40) % 1} />
  <Balao f={f} t="Eu não sirvo pra nada..." x={V(540, 560)} y={V(330, 240)} de={4} size={V(60, 56)} cor="#4d79b3" />
</>);

const s8 = (f) => {
  const te = wt(8, 'tenis') - 3;
  return (<>
    <Palco cam={[lerp(1104, 1180, ramp(f, 0, D(8))), lerp(1250, 1560, smooth(ramp(f, 0, te + 6))), lerp(1.05, 2.3, smooth(ramp(f, 0, te + 6))) * (1 + 0.0015 * f), lerp(1.0, 1.7, smooth(ramp(f, 0, te + 6)))]} luz="vivo">
      <Quarto luz="dia" f={f} />
      <Tenis x={1150} y={1800} s={0.55} />
      <Pessoa f={f} x={1050} y={1735} h={110} {...LIPE} seed={2} expr={f >= te ? 'curioso' : 'preocupado'} look={0.4 * Math.sin(f * 0.15)} gesto="segura" sombra={false} />
      <Tenis x={1150} y={1800} s={0.55} frente />
      {f >= te && <Poeira f={f} x={1080} y={1600} de={te} r={120} n={8} seed={4} />}
    </Palco>
    <Selo f={f} t="CABIA NUM TÊNIS" y={V(360, 160)} de={te} size={60} cor="#e0463a" />
  </>);
};

const s9 = (f) => {
  const ca = wt(9, 'cade') - 3, ba = wt(9, 'baixinho') - 3, ga = wt(9, 'gaveta') - 3;
  if (f < ba) return (<>
    <Palco cam={[lerp(900, 1150, smooth(ramp(f, 0, ba))), 1200, 1.4 * (1 + 0.002 * f), 1.15 + 0.002 * f]} luz="vivo">
      <Quarto luz="dia" f={f} />
      <Comoda x={1650} />
      <ComodaFrente x={1650} />
      <Pessoa f={f} x={lerp(600, 1000, ramp(f, 0, ca))} y={1790} h={ADU} {...MAE} seed={11} expr={f >= ca ? 'preocupado' : 'curioso'} look={Math.sin(f * 0.12)} walk={f < ca ? 0.6 : 0}
        gesto={f >= ca ? 'acena' : null} boca={boca(9, f, 'Lipe', 'voce')} />
    </Palco>
    <Balao f={f} t="LIPE, CADÊ VOCÊ?" x={V(540, 760)} y={V(380, 220)} de={wt(9, 'Lipe') - 2} size={60} />
  </>);
  return (<>
    <Palco cam={[1650, lerp(950, 820, ramp(f, ba, ba + 40)), lerp(2.2, 2.7, smooth(ramp(f, ba, ga + 10))) * (1 + 0.0015 * f), lerp(1.7, 2.0, ramp(f, ba, ga + 20))]} luz="vivo">
      <Quarto luz="dia" f={f} />
      <Comoda x={1650} />
      <Pessoa f={f} x={1600} y={lerp(860, 830, smooth(ramp(f, ba, ba + 10)))} h={100} {...LIPE} seed={2} expr="preocupado" look={-0.4} gesto="acena" sombra={false} boca={ri(f, f < ga + 10, 0.8) * 0.6} />
      <ComodaFrente x={1650} />
      <ellipse cx={1720} cy={810} rx={70} ry={38} fill="#ffd640" stroke={INK} strokeWidth={6} />
    </Palco>
    <Selo f={f} t="NA GAVETA DE MEIAS" y={V(360, 160)} de={ga} size={56} cor="#9b6bb5" />
  </>);
};

const s10 = (f) => {
  const es = wt(10, 'escondeu') - 3, la = wt(10, 'lancheira') - 3;
  if (f < es) return (<Palco cam={[lerp(800, 1300, ramp(f, 0, es)), 1680, 1.6 * (1 + 0.002 * f), 1.3 + 0.002 * f]} luz="vivo">
    <SalaAula luz="dia" f={f} />
    {[[500, 0], [1500, 1], [1900, 4]].map(([x, i]) => <Pessoa key={x} f={f} x={x - 3 * f * (i === 1 ? 1 : -1)} y={1820} h={KID} {...GENTE[i]} seed={40 + i} expr="sorriso" look={i === 1 ? -0.6 : 0.6} walk={0.6} flip={i === 1} />)}
    <Pessoa f={f} x={lerp(700, 1300, ramp(f, 0, es))} y={1800} h={120} {...LIPE} seed={2} expr="preocupado" look={0.5} walk={0.7} sombra={false} />
  </Palco>);
  return (<Palco cam={[lerp(900, 1050, ramp(f, es, D(10))), 1380, lerp(1.2, 1.4, smooth(ramp(f, es, D(10)))) * (1 + 0.06 * pulse(f, la, 12)), lerp(1.0, 1.15, ramp(f, es, D(10)))]} luz="tarde">
    <Armario porta={lerp(0.3, 0.05, smooth(ramp(f, es, es + 15)))} />
    <Pessoa f={f} x={lerp(1500, 1150, smooth(ramp(f, es, la)))} y={1720} h={480} {...LIPE} seed={2} expr="preocupado" look={0.7} walk={f < la ? 0.6 : 0} gesto={f >= la ? 'maos_peito' : null} flip />
    <Lancheira x={800} s={1.0} />
  </Palco>);
};

const s11 = (f) => {
  const ch = wt(11, 'choro') - 3;
  return (<Palco cam={[lerp(1000, 1250, smooth(ramp(f, ch, ch + 20))), 1350, lerp(1.5, 1.7, ramp(f, 0, D(11))) * (1 + 0.08 * pulse(f, ch, 12)), lerp(1.15, 1.3, ramp(f, 0, D(11)))]} luz="tarde">
    <Armario porta={0.05} />
    <Lancheira x={700} s={1.0} />
    <Lapis x={1380} y={1720} s={0.7} />
    <Pessoa f={f} x={1050} y={1720} h={480} {...LIPE} seed={2} expr={f >= ch ? 'curioso' : 'preocupado'} look={f >= ch ? 0.9 : -0.3} gesto={f >= ch ? 'aponta' : 'maos_peito'} />
    {f >= ch && <TextoPalco f={f} t="snif..." x={1550} y={1250} de={ch} size={90} rot={-6} cor="#bfe3f5" />}
  </Palco>);
};

const s12 = (f) => {
  const th = wt(12, 'Theo') - 3, bo = wt(12, 'borracha') - 3;
  return (<>
    <Palco cam={[lerp(1200, 1420, ramp(f, 0, D(12))), lerp(1450, 1580, smooth(ramp(f, th, bo))), lerp(1.6, 2.4, smooth(ramp(f, th, bo + 6))) * (1 + 0.0015 * f), lerp(1.2, 1.8, smooth(ramp(f, th, bo + 6)))]} luz="tarde">
      <Armario porta={0.05} />
      <Lapis x={1380} y={1720} s={0.7} />
      <Borracha x={1650} y={1720} s={0.8} />
      <Pessoa f={f} x={1450} y={1720} h={150} {...THEO} seed={9} expr="preocupado" look={f >= th + 10 ? -0.7 : 0} gesto="cabeca" lagrima={(f / 35) % 1} />
      <Pessoa f={f} x={1100} y={1720} h={480} {...LIPE} seed={2} expr={f >= th ? 'choque' : 'curioso'} look={0.9} gesto={f >= th ? 'maos_peito' : 'aponta'} />
    </Palco>
    <Selo f={f} t="DO TAMANHO DE UMA BORRACHA" y={V(360, 160)} de={bo} size={52} cor="#e0463a" />
  </>);
};

const BgArm = (f) => (<Palco cam={[1300, 1350, camClose(f, 1.15, 1.0, 0), 1.0 + 0.002 * f]} luz="tarde" desfoque={14}><Armario porta={0.05} /><Lancheira x={700} /><Borracha x={1650} s={0.8} /></Palco>);

const s13 = (f) => (<>
  {BgArm(f)}
  <Close f={f} {...LIPE} expr={f >= wt(13, 'tambem') - 3 ? 'preocupado' : 'choque'} look={V(0.5, 0.5)} dx={V(0, 380)} s={0.95} boca={boca(13, f)} />
</>);

const s14 = (f) => {
  const su = wt(14, 'sumi') - 3;
  return (<>
    {BgArm(f)}
    <Close f={f} {...THEO} expr="preocupado" look={V(-0.5, -0.5)} dx={V(0, -380)} s={0.95} boca={boca(14, f)} lagrima={(f / 35) % 1} shake={f >= su ? 0.4 : 0} />
  </>);
};

const s15 = (f) => {
  const tu = wt(15, 'tudo') - 3;
  return (<Palco cam={[lerp(1250, 1320, ramp(f, 0, D(15))), lerp(1350, 1450, smooth(ramp(f, 0, D(15)))), lerp(1.5, 1.9, smooth(ramp(f, 0, D(15)))) * (1 + 0.08 * pulse(f, tu, 12)), lerp(1.15, 1.45, ramp(f, 0, D(15)))]} luz="tarde">
    <Armario porta={0.05} />
    <Borracha x={1650} y={1720} s={0.8} />
    <Pessoa f={f} x={1450} y={1720} h={150} {...THEO} seed={9} expr="preocupado" look={-0.7} gesto="maos_peito" lagrima={(f / 35) % 1} />
    <Pessoa f={f} x={1100} y={1720} h={480} {...LIPE} seed={2} expr={f >= tu ? 'sorriso' : 'curioso'} look={0.9} gesto={f >= tu ? 'maos_peito' : 'segura'} />
    {f >= tu && <Poeira f={f} x={1150} y={1300} de={tu} r={260} n={14} seed={6} />}
    {f >= tu && <Brilho x={1150} y={1250} r={50 * Math.abs(Math.sin(f * 0.15))} />}
  </Palco>);
};

const s16 = (f) => {
  const di = wt(16, 'divide') - 3, ps = wt(16, 'pessoa') - 3, le = wt(16, 'legal') - 3;
  if (f >= di && f < ps) return (<>
    <Palco cam={[lerp(1000, 1200, ramp(f, di, ps)), 1300, 1.4 * (1 + 0.002 * (f - di)), 1.15 + 0.002 * f]} luz="tarde">
      <Patio luz="tarde" f={f} />
      <Pessoa f={f} x={1104} y={1800} h={KID} {...THEO} seed={9} expr="sorriso" look={-0.5} gesto="segura" />
      {[[700, 1], [1500, 4]].map(([x, i]) => <Pessoa key={x} f={f} x={x} y={1800} h={KID} {...GENTE[i]} seed={50 + i} expr="sorriso" look={x < 1104 ? 0.7 : -0.7} gesto="segura" flip={x > 1104} boca={ri(f, true, 0.5)} />)}
      <rect x={1020} y={1340} width={170} height={70} rx={20} fill="#f6d9a8" stroke={INK} strokeWidth={8} /><rect x={1020} y={1360} width={170} height={18} fill="#5aa36f" />
    </Palco>
    <Selo f={f} t="LEMBRANÇA" y={V(360, 160)} de={di} size={56} cor="#f4b63f" />
  </>);
  const tarde = f >= ps;
  return (<Palco cam={[1250, lerp(1350, 1420, ramp(f, 0, D(16))), (tarde ? 1.75 : 1.55) * (1 + 0.002 * f) * (1 + 0.06 * pulse(f, le, 12)), (tarde ? 1.5 : 1.25) + 0.002 * f]} luz="tarde">
    <Armario porta={0.05} />
    <Borracha x={1650} y={1720} s={0.8} />
    <Pessoa f={f} x={1450} y={1720} h={150} {...THEO} seed={9} expr={f >= ps ? 'curioso' : 'preocupado'} look={-0.7} gesto="maos_peito" lagrima={f < ps ? (f / 35) % 1 : 0} />
    <Pessoa f={f} x={1100} y={1720} h={480} {...LIPE} seed={2} expr="sorriso" look={0.9} gesto={f >= ps ? 'abraco' : 'aponta'} boca={boca(16, f)} />
    {f >= le && <Poeira f={f} x={1300} y={1400} de={le} r={200} n={12} seed={7} />}
  </Palco>);
};

const s17 = (f) => {
  const cr = wt(17, 'cresceu') - 3, pa = wt(17, 'palmo') - 3;
  const h = lerp(150, 300, smooth(ramp(f, cr, cr + 14)));
  return (<>
    <Palco cam={[1300, lerp(1450, 1400, ramp(f, 0, D(17))), lerp(1.9, 1.6, smooth(ramp(f, cr, pa))) * (1 + 0.08 * pulse(f, pa, 12)), lerp(1.5, 1.3, ramp(f, 0, D(17)))]} luz="tarde">
      <Armario porta={0.05} />
      <Borracha x={1650} y={1720} s={0.8} />
      <Pessoa f={f} x={1450} y={1720} h={h} {...THEO} seed={9} expr={f >= cr ? 'sorriso' : 'curioso'} look={-0.7} gesto={f >= cr ? 'comemora' : 'maos_peito'} />
      <Pessoa f={f} x={1100} y={1720} h={480} {...LIPE} seed={2} expr={f >= cr ? 'choque' : 'sorriso'} look={0.9} gesto={f >= pa ? 'comemora' : 'segura'} />
      {f >= cr && <Pufe f={f} x={1450} y={1600} de={cr} r={120} />}
      {f >= cr && <Brilho x={1450} y={1450} r={50 * Math.abs(Math.sin(f * 0.2))} />}
    </Palco>
    <Selo f={f} t="UM PALMO INTEIRO!" y={V(360, 160)} de={pa} size={60} cor="#5aa36f" />
  </>);
};

const s18 = (f) => {
  const li = wt(18, 'Lipe') - 3;
  return (<>
    {BgArm(f)}
    <Close f={f} {...THEO} expr={f >= li ? 'sorriso' : 'curioso'} look={V(-0.5, -0.5)} dx={V(0, -380)} s={0.95} boca={boca(18, f, 'Lipe', 'coragem')} lagrima={f < li ? (f / 35) % 1 : 0} />
  </>);
};

const s19 = (f) => {
  const cr = wt(19, 'cresceu') - 3;
  const h = lerp(480, 640, smooth(ramp(f, cr, cr + 14)));
  return (<Palco cam={[1250, lerp(1400, 1300, smooth(ramp(f, cr, cr + 14))), lerp(1.8, 1.4, smooth(ramp(f, cr, cr + 14))) * (1 + 0.08 * pulse(f, cr, 12)), lerp(1.45, 1.15, ramp(f, 0, D(19)))]} luz="tarde">
    <Armario porta={0.05} />
    <Borracha x={1650} y={1720} s={0.8} />
    <Pessoa f={f} x={1450} y={1720} h={300} {...THEO} seed={9} expr="sorriso" look={-0.7} gesto="aponta" />
    <Pessoa f={f} x={1100} y={1720} h={h} {...LIPE} seed={2} expr={f >= cr ? 'sorriso' : 'curioso'} look={0.9} gesto={f >= cr ? 'comemora' : 'maos_peito'} />
    {f >= cr && <Pufe f={f} x={1100} y={1600} de={cr} r={160} />}
    {f >= cr && <Poeira f={f} x={1100} y={1250} de={cr} r={260} n={14} seed={8} />}
  </Palco>);
};

const s20 = (f) => {
  const ri2 = wt(20, 'rindo') - 3, ce = wt(20, 'certo') - 3;
  const ab = smooth(ramp(f, 0, 14)), cres = smooth(ramp(f, ri2 + 6, ce));
  const hL = lerp(330, KID, cres), hT = lerp(240, KID * 1.02, cres);
  return (<>
    <Palco cam={[lerp(1000, 1104, ramp(f, 0, D(20))), lerp(1450, 1250, cres), lerp(1.9, 1.3, cres) * (1 + 0.06 * pulse(f, ce, 12)), lerp(1.4, 1.05, cres) + 0.001 * f]} luz="vivo">
      <SalaAula luz="dia" f={f} />
      <ArmarioFora x={1000} abre={ab} />
      <Pessoa f={f} x={lerp(900, 800, cres)} y={1800} h={hL} {...LIPE} seed={2} expr="sorriso" look={0.7} gesto={f >= ri2 ? 'comemora' : 'acena'} boca={ri(f, f >= ri2, 0.6)} walk={f < ri2 + 6 ? 0.6 : 0} />
      <Pessoa f={f} x={lerp(1100, 1300, cres)} y={1800} h={hT} {...THEO} seed={9} expr="sorriso" look={-0.7} gesto={f >= ri2 ? 'cabeca' : 'acena'} boca={ri(f, f >= ri2, 0.7)} flip walk={f < ri2 + 6 ? 0.6 : 0} />
      {f >= ce && <Poeira f={f} x={1050} y={1200} de={ce} r={360} n={18} seed={5} />}
    </Palco>
    <Selo f={f} t="DO TAMANHO CERTO" y={V(360, 160)} de={ce} size={60} cor="#4d79b3" />
  </>);
};

const s21 = (f) => {
  const pe = wt(21, 'pequena') - 3, di = wt(21, 'dizer') - 3, bo = wt(21, 'bom') - 3;
  const hk = lerp(220, KID * 0.95, smooth(ramp(f, bo, bo + 16)));
  return (<>
    <Palco cam={[lerp(1000, 1400, smooth(ramp(f, 0, pe + 10))), lerp(1250, 1350, ramp(f, 0, D(21))), lerp(1.3, 1.55, smooth(ramp(f, 0, D(21)))) * (1 + 0.06 * pulse(f, bo, 12)), lerp(1.05, 1.25, ramp(f, 0, D(21)))]} luz="vivo">
      <Patio luz="dia" f={f} />
      <Banco x={1700} />
      <Pessoa f={f} x={1700} y={1800} h={hk} {...GENTE[1]} seed={60} expr={f >= bo ? 'sorriso' : 'preocupado'} look={-0.6} gesto={f >= bo + 10 ? 'comemora' : 'segura'} flip />
      <Pessoa f={f} x={lerp(700, 1050, ramp(f, 0, pe))} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.7} walk={f < pe ? 0.6 : 0} gesto={f >= pe ? 'aponta' : null} boca={f >= di ? ri(f, true, 0.6) : 0} />
      <Pessoa f={f} x={lerp(450, 1300, ramp(f, 0, pe))} y={1800} h={KID * 1.02} {...THEO} seed={9} expr="sorriso" look={0.7} walk={f < pe ? 0.6 : 0} gesto={f >= di ? 'acena' : null} />
      {f >= bo && <Pufe f={f} x={1700} y={1650} de={bo} r={140} />}
    </Palco>
    <Balao f={f} t="VOCÊ DESENHA MUITO BEM!" x={V(540, 900)} y={V(380, 200)} de={di} size={V(56, 52)} />
  </>);
};

const s22 = (f) => {
  const pq = wt(22, 'pequeno');
  return (<>
    <Palco cam={[1104, 1000, 1.05 * (1 + 0.0015 * f), 1.0 + 0.0015 * f]} luz="tarde">
      <Quintal luz="tarde" f={f} />
      <Pessoa f={f} x={850} y={1810} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} gesto="comemora" />
      <Pessoa f={f} x={1350} y={1810} h={KID * 1.02} {...THEO} seed={9} expr="sorriso" look={-0.6} gesto="comemora" flip />
      <Poeira f={(f % 70)} x={1104} y={1000} de={0} r={320} n={20} seed={9} />
    </Palco>
    <Moral f={f} de={4} size={84} linhas={['ÀS VEZES, QUEM', 'SE SENTE *PEQUENO*', 'SÓ PRECISA OUVIR', 'O *TAMANHO* QUE', 'TEM PRA VOCÊ.']} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22];
