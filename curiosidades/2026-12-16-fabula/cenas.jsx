// Fábula "O soluço da mãe" (16/12/2026) — original, com as MUDANÇAS DE 05/12 e de 13/12 (teste 13/12).
// Nesta cidade, quem guarda segredo começa a soluçar. O Lipe vira detetive pra descobrir o segredo da mãe.
// Reviravolta: cada soluço era uma coisa que ela deixou pra ele (o bolo, o descanso, o sapato novo).
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, SofaFrente, Cozinha, MesaFrente, Quarto, Quintal, Rua, Patio, Casas, Ceu,
  Brilho, Poeira, Pufe, TextoPalco, LinhasVel, LIPE, LIPE_PIJAMA, MAE, VO, GENTE, KID, ADU, INK, mul,
  wt, boca, dur, lerp, ramp, smooth, easeOut, back, kick, pulse, camClose, clamp, rnd} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const DUDA = GENTE[4];
const DET = {...LIPE, bone: '#8a6a45'};
const Tela = ({children}) => (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>{children}</svg>);

// ---------------------------------------------------------------- soluço
/** pulinho do soluço (px para cima) */
const pulo = (f, de, amp = 60) => (f < de || f > de + 9 ? 0 : amp * Math.sin(Math.PI * (f - de) / 9));
/** "HIC!" que pula e some */
const Hic = ({f, x, y, de, size = 110, t = 'HIC!', rot = -8, cor = '#ffd640', dura = 22}) => (f < de || f > de + dura ? null :
  <g opacity={1 - ramp(f, de + dura - 6, de + dura)}>
    {[0, 1, 2].map((i) => <circle key={i} cx={x + (i - 1) * size * 0.9} cy={y - size * 0.8 - (f - de) * 3 - (i % 2) * 24} r={size * (0.12 + 0.05 * (i % 2))} fill="#bfe8ff" stroke={INK} strokeWidth={6} />)}
    <TextoPalco f={f} t={t} x={x} y={y - (f - de) * 1.5} de={de} size={size} rot={rot} cor={cor} />
  </g>);

// ---------------------------------------------------------------- objetos
const Vaso = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M-50,-230 L50,-230 L38,-180 C110,-140 100,-20 50,0 L-50,0 C-100,-20 -110,-140 -38,-180 Z" fill="#5aa3c0" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <path d="M-84,-110 Q-42,-80 0,-110 T84,-110" fill="none" stroke="#fff6e2" strokeWidth={14} />
</g>);
const Cacos = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-150,0 L-120,-80 L-60,-60 L-40,0 Z" fill="#5aa3c0" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <path d="M-20,10 L0,-110 L70,-90 L90,10 Z" fill="#5aa3c0" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M2,-50 L78,-40" stroke="#fff6e2" strokeWidth={12} />
  <path d="M110,5 L130,-50 L180,-10 Z" fill="#4a8ca8" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <path d="M-220,10 L-200,-30 L-170,6 Z" fill="#4a8ca8" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
</g>);
const Bolo = ({x, y, s = 1, prato = true, fatia = true}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  {prato && <><ellipse cx={0} cy={0} rx={130} ry={26} fill="#ffffff" stroke={INK} strokeWidth={8} /><ellipse cx={0} cy={-4} rx={88} ry={14} fill="#e4ebf0" /></>}
  {fatia ? <><path d="M-80,-8 L-80,-100 L80,-70 L80,-8 Z" fill="#f2c27a" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-80,-60 L80,-42" stroke="#fff6e2" strokeWidth={14} />
    <path d="M-84,-100 Q-60,-134 0,-120 L84,-76 L80,-58 Q50,-60 40,-40 Q24,-66 0,-72 Q-20,-44 -38,-78 Q-60,-60 -84,-84 Z" fill="#8a4a2a" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <circle cx={-30} cy={-136} r={24} fill="#e0463a" stroke={INK} strokeWidth={7} /></>
    : <>{[[-40, -8], [-10, -14], [24, -6], [50, -12]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={7} fill="#8a4a2a" />)}</>}
</g>);
const Cadeira = ({x, y, s = 1, cor = '#a8723f'}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-150} y={-620} width={300} height={360} rx={20} fill={cor} stroke={INK} strokeWidth={10} />
  {[-70, 0, 70].map((d) => <rect key={d} x={d - 14} y={-590} width={28} height={300} fill={mul(cor, 0.75)} />)}
  <rect x={-170} y={-290} width={340} height={50} rx={10} fill={mul(cor, 1.12)} stroke={INK} strokeWidth={9} />
  {[-150, 120].map((d) => <rect key={d} x={d} y={-240} width={32} height={240} fill={mul(cor, 0.8)} stroke={INK} strokeWidth={8} />)}
</g>);
const Abajur = ({x, y, s = 1, rot = 0, aceso = true}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  {aceso && <circle cx={0} cy={-240} r={260} fill="url(#kLuzAmarela)" />}
  <ellipse cx={0} cy={-8} rx={70} ry={18} fill="#7a5ab0" stroke={INK} strokeWidth={8} />
  <rect x={-14} y={-190} width={28} height={180} fill="#7a5ab0" stroke={INK} strokeWidth={8} />
  <path d="M-110,-180 L110,-180 L70,-330 L-70,-330 Z" fill={aceso ? '#ffd56a' : '#c9a860'} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
</g>);
const Mesinha = ({x, y}) => (<g><rect x={x - 150} y={y - 330} width={300} height={40} rx={10} fill="#c08a52" stroke={INK} strokeWidth={9} />
  {[-120, 90].map((d) => <rect key={d} x={x + d} y={y - 290} width={30} height={290} fill="#7e5430" stroke={INK} strokeWidth={7} />)}</g>);
/** chuteira de lado (bico para a direita) */
const Chuteira = ({x, y, s = 1, rot = 0, flip = false}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`}>
  {[-90, -30, 60, 120].map((d) => <rect key={d} x={d - 14} y={-6} width={28} height={34} rx={6} fill="#f4f1ea" stroke={INK} strokeWidth={6} />)}
  <path d="M-130,0 L-136,-150 L-40,-160 C-20,-110 40,-100 110,-84 C170,-70 180,-30 172,0 Z" fill="#37c06a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <path d="M-130,-20 L174,-20" stroke="#fff" strokeWidth={14} /><path d="M-60,-40 L-10,-118 M-20,-40 L30,-104" stroke="#ffd640" strokeWidth={16} strokeLinecap="round" />
  {[0, 1, 2].map((i) => <line key={i} x1={-34 + i * 28} y1={-146 + i * 18} x2={-8 + i * 28} y2={-164 + i * 22} stroke="#fff" strokeWidth={9} strokeLinecap="round" />)}
</g>);
/** chuteiras nos pés de um KID (x, y = pés) */
const NosPes = ({x, y, f = 0}) => (<g>
  {[-1, 1].map((k) => <g key={k} transform={`translate(${x + k * 54},${y - 8}) scale(${k},1)`}>
    <path d="M-50,18 L-50,-34 Q0,-48 34,-26 Q66,-16 64,18 Z" fill="#37c06a" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M-48,6 L62,6" stroke="#fff" strokeWidth={9} /><path d="M-12,-6 L8,-32" stroke="#ffd640" strokeWidth={9} strokeLinecap="round" /></g>)}
</g>);
/** sapato velho da mãe, de lado */
const Sapato = ({x, y, s = 1, rot = 0, flip = false}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`}>
  <path d="M-130,0 L-130,-110 C-100,-130 -70,-120 -50,-90 C0,-60 60,-84 110,-70 C160,-56 170,-30 166,0 Z" fill="#8a5560" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <rect x={-136} y={-14} width={306} height={26} rx={12} fill="#5a3a34" stroke={INK} strokeWidth={8} />
  <path d="M60,-60 L86,-30 M84,-62 L64,-32" stroke="#e8c9b0" strokeWidth={7} strokeLinecap="round" />
  <path d="M-100,-60 l22,10 l-14,14" stroke={INK} strokeWidth={5} fill="none" />
</g>);
/** sola virada para a câmera, com o furo */
const Sola = ({x, y, s = 1, rot = 0, k = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M0,-420 C130,-420 175,-290 160,-150 C150,-50 120,20 125,120 C135,260 110,400 0,400 C-110,400 -135,260 -125,120 C-120,20 -170,-50 -165,-160 C-165,-300 -120,-420 0,-420 Z" fill="#5a3a34" stroke={INK} strokeWidth={14} />
  <path d="M0,-385 C105,-385 142,-280 130,-155 C120,-50 92,20 97,120 C105,240 85,366 0,366 C-85,366 -105,240 -97,120 C-92,20 -140,-60 -134,-160 C-132,-290 -95,-385 0,-385 Z" fill="#7a5248" />
  {[-330, -290, 190, 230, 270, 310].map((d) => <line key={d} x1={-70} y1={d} x2={70} y2={d} stroke="#5a3a34" strokeWidth={10} strokeLinecap="round" />)}
  <path d="M-70,-190 L-20,-232 L44,-216 L84,-150 L60,-82 L-4,-60 L-66,-96 Z" fill="#1c1218" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  {k > 0 && <g opacity={Math.min(1, k * 2)} transform={`translate(8,-146) scale(${lerp(1.5, 1, k)}) rotate(6)`}>
    <rect x={-64} y={-64} width={128} height={128} fill="#d0a468" stroke="#8f6a3a" strokeWidth={6} />
    {[-40, -16, 8, 32].map((d) => <line key={d} x1={-56} y1={d} x2={56} y2={d} stroke="#b3864c" strokeWidth={6} />)}</g>}
  <path d="M-70,-190 L-20,-232 L44,-216 L84,-150 L60,-82 L-4,-60 L-66,-96 Z" fill="none" stroke={INK} strokeWidth={14} strokeLinejoin="round" />
</g>);
const Mao = ({x, y, r = 90, cor = LIPE.pele, manga = LIPE_PIJAMA.roupa, ang = 0}) => (<g transform={`translate(${x},${y}) rotate(${ang})`}>
  <rect x={-70} y={40} width={140} height={900} rx={60} fill={manga} stroke={INK} strokeWidth={12} /><circle r={r} fill={cor} stroke={INK} strokeWidth={12} /></g>);
const Caderno = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-70} y={-90} width={140} height={180} rx={10} fill="#e0583a" stroke={INK} strokeWidth={8} /><rect x={-50} y={-60} width={100} height={46} fill="#fff6e2" stroke={INK} strokeWidth={5} />
  {[-70, -35, 0, 35, 70].map((d) => <circle key={d} cx={-70} cy={d} r={8} fill="#f4f1ea" stroke={INK} strokeWidth={4} />)}</g>);
const Lupa = ({x, y, s = 1, rot = 30}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-14} y={60} width={28} height={130} rx={12} fill="#7e5430" stroke={INK} strokeWidth={8} /><circle r={70} fill="#d8f0f8" fillOpacity={0.6} stroke={INK} strokeWidth={26} /><circle r={70} fill="none" stroke="#e0a43c" strokeWidth={12} />
  <path d="M-36,-20 Q-20,-46 10,-46" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" /></g>);
const Pano = ({x, y, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot})`}><path d="M-60,-30 L60,-30 L74,130 Q40,110 10,136 Q-30,112 -70,130 Z" fill="#fff6e2" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  {[10, 50, 90].map((d) => <line key={d} x1={-62} y1={d} x2={66} y2={d} stroke="#e0583a" strokeWidth={9} />)}</g>);
const Chuva = ({f, n = 70, x0 = 0, x1 = 2208, y0 = 0, y1 = 2208}) => (<g stroke="#a8c8f0" strokeWidth={6} strokeLinecap="round" opacity={0.75}>{Array.from({length: n}, (_, i) => {
  const h = y1 - y0, yy = y0 + ((rnd(`cy${i}`) * h + f * (34 + 10 * rnd(`cv${i}`))) % h), xx = x0 + rnd(`cx${i}`) * (x1 - x0);
  return <line key={i} x1={xx} y1={yy} x2={xx - 14} y2={Math.min(y1, yy + 60)} />;
})}</g>);
const Cofre = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-80,-200 L80,-200 L92,0 L-92,0 Z" fill="#d8f0f8" fillOpacity={0.75} stroke={INK} strokeWidth={9} strokeLinejoin="round" /><rect x={-90} y={-236} width={180} height={40} rx={10} fill="#e0583a" stroke={INK} strokeWidth={8} />
  {Array.from({length: 14}, (_, i) => <ellipse key={i} cx={-60 + (i % 5) * 30} cy={-14 - Math.floor(i / 5) * 34} rx={20} ry={12} fill="#ffd23f" stroke={INK} strokeWidth={4} />)}</g>);
const Estrelinha = ({x, y, r, f}) => <Brilho x={x} y={y} r={r + 8 * Math.sin(f * 0.4)} />;

/** a mãe de costas: mesma Pessoa, com o cabelo cobrindo a cabeça */
const MaeCostas = ({f, x, y, h = ADU, braco = -0.4, tilt = 0}) => (<g transform={`rotate(${tilt},${x},${y})`}>
  <Pessoa f={0} x={x} y={y} h={h} {...MAE} seed={0} tilt={0} braco_e={braco} braco_d={braco} blink />
  <g transform={`translate(${x},${y}) scale(${h / 760})`}>
    <path d="M-158,-585 C-168,-772 168,-772 158,-585 C192,-390 150,-300 118,-300 L-118,-300 C-150,-300 -192,-390 -158,-585 Z" fill={MAE.cabelo} stroke={INK} strokeWidth={9} />
    <path d="M-70,-690 Q-96,-520 -70,-330 M0,-712 Q-8,-520 0,-320 M70,-690 Q96,-520 70,-330" stroke={mul(MAE.cabelo, 0.75)} strokeWidth={9} fill="none" strokeLinecap="round" /></g>
</g>);
/** corredor da entrada: porta com vidro (chuva lá fora), tapete, cabide */
const Entrada = ({f}) => (<g>
  <rect x={0} y={0} width={2208} height={1560} fill="#6a6f9c" />
  {Array.from({length: 23}, (_, i) => <rect key={i} x={i * 100} y={0} width={46} height={1560} fill="#62678f" />)}
  <rect x={0} y={1500} width={2208} height={60} fill="#50557c" />
  <rect x={1180} y={560} width={560} height={1000} fill="#8a5a32" stroke={INK} strokeWidth={12} />
  <clipPath id="vidroP"><rect x={1270} y={650} width={380} height={420} /></clipPath>
  <rect x={1270} y={650} width={380} height={420} fill="#1d2758" />
  <g clipPath="url(#vidroP)"><Chuva f={f} n={34} x0={1270} x1={1670} y0={620} y1={1090} /></g>
  <rect x={1270} y={650} width={380} height={420} fill="none" stroke={INK} strokeWidth={10} /><line x1={1460} y1={650} x2={1460} y2={1070} stroke="#7e5430" strokeWidth={16} />
  <circle cx={1230} cy={1180} r={22} fill="#ffd640" stroke={INK} strokeWidth={7} />
  <rect x={300} y={760} width={420} height={30} fill="#7e5430" stroke={INK} strokeWidth={7} />
  <path d="M400,790 Q360,1000 400,1160 L520,1160 Q560,1000 500,790 Z" fill="#e06a55" stroke={INK} strokeWidth={8} /><path d="M580,790 L560,1060 L660,1060 L640,790 Z" fill="#4d79b3" stroke={INK} strokeWidth={8} />
  <rect x={0} y={1560} width={2208} height={648} fill="#b98a58" />
  {Array.from({length: 13}, (_, i) => <line key={i} x1={0} y1={1600 + i * 50} x2={2208} y2={1600 + i * 50} stroke="#a67a4c" strokeWidth={4} />)}
  <line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} />
  <ellipse cx={1450} cy={1720} rx={330} ry={70} fill="#5aa36f" stroke={INK} strokeWidth={8} /><ellipse cx={1450} cy={1720} rx={280} ry={50} fill="none" stroke="#d8f0c8" strokeWidth={7} />
</g>);
/** vitrine da loja de sapatos */
const Vitrine = ({f}) => (<g>
  <Ceu luz="tarde" f={f} /><rect x={0} y={380} width={2208} height={1090} fill="#f2c6a0" stroke={INK} strokeWidth={10} />
  <path d={`M300,560 L1900,560 L1980,760 L220,760 Z`} fill="#e0583a" stroke={INK} strokeWidth={10} />
  {Array.from({length: 8}, (_, i) => <path key={i} d={`M${330 + i * 205},560 L${430 + i * 205},560 L${430 + i * 210 - 8},760 L${320 + i * 210 - 30},760 Z`} fill="#fff6e2" opacity={0.85} />)}
  <text x={1104} y={510} textAnchor="middle" fontFamily="Anton" fontSize={110} fill="#8a3a2a">SAPATOS</text>
  <rect x={360} y={790} width={1480} height={620} fill="#fff0cc" stroke={INK} strokeWidth={12} />
  <rect x={360} y={1290} width={1480} height={30} fill="#c08a52" stroke={INK} strokeWidth={7} />
  <path d="M420,820 L620,820 L460,1100 L420,1100 Z" fill="#fff" opacity={0.6} />
  <rect x={0} y={1460} width={2208} height={748} fill="#e8e2d4" /><line x1={0} y1={1460} x2={2208} y2={1460} stroke={INK} strokeWidth={8} />
</g>);
const SapatoNovo = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-130,0 L-130,-110 C-100,-130 -70,-120 -50,-90 C0,-60 60,-84 110,-70 C160,-56 170,-30 166,0 Z" fill="#d0405a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <rect x={-136} y={-14} width={306} height={26} rx={12} fill="#f4f1ea" stroke={INK} strokeWidth={8} /><circle cx={60} cy={-66} r={18} fill="#ffd640" stroke={INK} strokeWidth={6} /></g>);
/** página do caderno em tela cheia: n = pista, item desenhado */
const Pagina = ({f, n, titulo, children}) => (<g>
  <rect x={0} y={0} width={2208} height={2208} fill="#b98a58" />
  {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={i * 190} x2={2208} y2={i * 190} stroke="#a67a4c" strokeWidth={8} />)}
  <g transform="rotate(-3,1104,1104)">
    <rect x={640} y={420} width={940} height={1300} rx={24} fill="#fffdf2" stroke={INK} strokeWidth={14} />
    {Array.from({length: 11}, (_, i) => <line key={i} x1={670} y1={760 + i * 84} x2={1550} y2={760 + i * 84} stroke="#bcd6ee" strokeWidth={6} />)}
    <line x1={760} y1={430} x2={760} y2={1710} stroke="#f0a0a0" strokeWidth={6} />
    {Array.from({length: 10}, (_, i) => <g key={i}><circle cx={690} cy={500 + i * 126} r={18} fill="#b98a58" stroke={INK} strokeWidth={6} /><path d={`M690,${500 + i * 126} Q600,${470 + i * 126} 640,${520 + i * 126}`} stroke="#8a8f98" strokeWidth={12} fill="none" /></g>)}
    <text x={1160} y={600} textAnchor="middle" fontFamily="Comic" fontWeight="bold" fontSize={120} fill="#c8322a">PISTA {n}</text>
    <text x={1160} y={722} textAnchor="middle" fontFamily="Comic" fontSize={84} fill="#2b4a86">{titulo}</text>
    {children}
  </g>
</g>);

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, quem guarda segredo começa a soluçar.
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1100, 1.0 + 0.002 * f, 1.0]} luz="vivo" desfoque={14}><Rua luz="dia" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="choque" look={0} s={0.82 + 0.03 * pulse(f, 8, 6)} lagrima={0.4} />
    <Tela><g transform="rotate(10,880,900)"><circle cx={880} cy={890} r={125} fill="#ffd640" stroke={INK} strokeWidth={10} /><text x={880} y={922} textAnchor="middle" fontFamily="Archivo" fontSize={88} fill={INK}>HIC!</text></g>
      <circle cx={775} cy={1010} r={22} fill="#ffd640" stroke={INK} strokeWidth={7} /></Tela>
    <Texto f={f} linhas={['NESTA CIDADE, QUEM', 'GUARDA *SEGREDO*', 'COMEÇA A *SOLUÇAR*']} y={150} size={76} stagger={0} de={-8} />
  </>);
  const se = Math.max(CAPA, wt(0, 'segredo') - 3), so = wt(0, 'solucar') + 4;
  return (<Palco cam={[lerp(1090, 1130, smooth(ramp(f, CAPA, D(0)))), 1200, zoom(f - CAPA, 1.08) * (1 + 0.08 * pulse(f, so, 10)), 1.15]} luz="vivo">
    <Rua luz="dia" f={f} />
    <Pessoa f={f} x={760} y={1800 - pulo(f, so, 90)} h={ADU} {...GENTE[0]} seed={11} expr={f >= so ? 'choque' : 'preocupado'} look={0.6} gesto={f >= se ? 'cabeca' : 'segura'} />
    <Pessoa f={f} x={1180} y={1800 - pulo(f, so + 5, 90)} h={ADU} {...GENTE[3]} seed={12} expr={f >= so + 5 ? 'choque' : 'desconfiado'} look={-0.6} gesto="maos_peito" flip />
    <Pessoa f={f} x={1490} y={1800} h={KID} {...LIPE} seed={2} expr="curioso" look={-0.8} gesto="segura" flip />
    <Hic f={f} x={760} y={760} de={so} size={110} /><Hic f={f} x={1180} y={760} de={so + 5} size={110} rot={8} cor="#ffffff" />
  </Palco>);
};

// 1: E o Lipe reclamava: Eu quebrei o vaso da vó e tô soluçando há três dias! Até dormindo!
const s1 = (f) => {
  const eu = wt(1, 'Eu') - 3, va = wt(1, 'vaso') - 3, so = wt(1, 'solucando') - 3, at = wt(1, 'Ate') - 3, dm = wt(1, 'dormindo') + 14;
  if (f < so) return (<Palco cam={[1080, 1280, zoom(f, 1.5) * (1 + 0.1 * pulse(f, va, 12)), 1.3]} luz="vivo">
    <Sala luz="dia" f={f} />
    <Pessoa f={f} x={960} y={1780 - pulo(f, eu - 12, 60)} h={KID} {...LIPE} seed={2} expr={f >= va ? 'preocupado' : 'choque'} look={f >= va ? 0.8 : 0} gesto={f >= eu ? 'cabeca' : 'ombros'} boca={boca(1, f, 'Eu', 'dormindo')} />
    <Cacos x={1270} y={1800} s={0.75} />
    {f >= va && <TextoPalco f={f} t="OPS..." x={1270} y={1500} de={va} size={80} rot={8} cor="#ffffff" />}
  </Palco>);
  if (f < at) { const h1 = so + 8, h2 = so + 26;
    return (<>
      <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, so), 1.0]} luz="vivo" desfoque={14}><Sala luz="dia" f={f} /></Palco>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-pulo(f, h1, 50) - pulo(f, h2, 50)}px)`}}><Close f={f} {...LIPE} expr="preocupado" look={0} s={0.85} lagrima={0.5} boca={boca(1, f, 'Eu', 'dormindo')} /></div>
      <Selo f={f} t="3 DIAS SOLUÇANDO" y={360} de={so + 4} size={78} cor="#e0583a" />
    </>); }
  const j = pulo(f, dm, 110) + pulo(f, at + 2, 70);
  return (<Palco cam={[1840, 1120, zoom(f - at, 1.75), 1.4]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <g transform={`translate(2260,${1105 - j}) rotate(-90)`}><Pessoa f={f} x={0} y={0} h={KID} {...LIPE_PIJAMA} seed={2} expr="neutro" blink sombra={false} tilt={0} /></g>
    <path d={`M1830,${990 - j * 0.8} Q2000,${950 - j} 2208,${990 - j * 0.8} L2208,1390 L1800,1390 Q1780,1150 1830,${990 - j * 0.8} Z`} fill="#e0583a" stroke={INK} strokeWidth={9} />
    {[1060, 1170, 1280].map((y) => <path key={y} d={`M1815,${y} Q2000,${y - 30} 2208,${y}`} stroke="#ffd640" strokeWidth={14} fill="none" />)}
    <TextoPalco f={f} t="ZZZ" x={1640} y={840} de={at} size={90} rot={-10} cor="#ffffff" />
    <Hic f={f} x={1800} y={760} de={dm} size={130} />
  </Palco>);
};

// 2: Funciona assim: segredo pequeno, soluço pequeno. Segredo grande, soluço de derrubar cadeira.
const s2 = (f) => {
  const p2 = wt(2, 'pequeno', 1) + 8, sg = wt(2, 'Segredo', 1) - 3, ca = wt(2, 'cadeira') - 8;
  if (f < sg) return (<>
    <Palco cam={[1104, 1250, zoom(f, 1.55), 1.35]} luz="vivo">
      <Patio luz="dia" f={f} />
      <Pessoa f={f} x={1104} y={1800 - pulo(f, p2, 24)} h={KID} {...DUDA} seed={51} expr={f >= p2 ? 'curioso' : 'sorriso'} look={0.3 * Math.sin(f * 0.08)} gesto="maos_peito" />
      <Hic f={f} x={1320} y={1060} de={p2} size={70} t="hic" cor="#ffffff" dura={26} />
    </Palco>
    <Selo f={f} t="SEGREDO PEQUENO" y={360} de={wt(2, 'segredo') - 3} size={74} cor="#5aa36f" />
  </>);
  const q = easeOut(ramp(f, ca, ca + 12)) * 78;
  return (<>
    <Palco cam={[lerp(1120, 660, smooth(ramp(f, ca, ca + 14))) + kick(f, ca + 12, 18), 1280 + kick(f, ca + 12, 20), zoom(f - sg, 1.12) * (1 + 0.08 * pulse(f, ca, 10)), 1.1, kick(f, ca + 12, 3)]} luz="vivo">
      <Sala luz="dia" f={f} />
      <g transform={`rotate(${-q},1000,1840)`}>
        <Cadeira x={1150} y={1830} />
        <Pessoa f={f} x={1150} y={1820} h={ADU} {...GENTE[2]} seed={33} expr={f >= ca ? 'choque' : 'preocupado'} look={f >= ca ? 0 : 0.4} gesto={f >= ca ? 'up' : 'cabeca'} sombra={false} />
      </g>
      <Pufe f={f} x={700} y={1800} de={ca + 11} r={260} />
      <Hic f={f} x={lerp(1080, 700, smooth(ramp(f, ca, ca + 14)))} y={760} de={ca} size={190} dura={46} />
    </Palco>
    {f < ca && <Selo f={f} t="SEGREDO GRANDE" y={360} de={sg} size={82} cor="#e0463a" />}
  </>);
};

// 3: O Lipe contou do vaso pra vó, e o soluço passou na hora. O da mãe dele, não.
const s3 = (f) => {
  const pa = wt(3, 'passou') - 4, o2 = wt(3, 'O', 2) - 3, na = wt(3, 'nao') + 8;
  if (f < o2) return (<Palco cam={[1080, 1230, zoom(f, 1.2) * (1 + 0.08 * pulse(f, pa, 12)), 1.15]} luz="vivo">
    <Sala luz="dia" f={f} />
    <Pessoa f={f} x={1320} y={1800} h={ADU * 0.92} {...VO} seed={61} expr={f >= pa ? 'sorriso' : 'curioso'} look={-0.7} gesto={f >= pa ? 'acena' : 'segura'} flip />
    <Pessoa f={f} x={860} y={1800} h={KID} {...LIPE} seed={2} expr={f >= pa ? 'sorriso' : 'preocupado'} look={0.8} gesto={f >= pa ? 'comemora' : 'segura'} boca={f < pa ? 0.5 * Math.abs(Math.sin(f * 0.45)) : 0} />
    {f < pa && <Cacos x={860} y={1560} s={0.5} />}
    {f >= pa && <><TextoPalco f={f} t="UFA!" x={860} y={960} de={pa} size={110} rot={-6} /><Poeira f={f} x={860} y={1250} de={pa} r={240} n={16} /></>}
  </Palco>);
  return (<Palco cam={[1150, 1180, zoom(f - o2, 1.5) * (1 + 0.1 * pulse(f, na, 12)), 1.3]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <Pessoa f={f} x={1150} y={1800 - pulo(f, na, 90)} h={ADU} {...MAE} seed={6} expr={f >= na ? 'choque' : 'neutro'} look={0.2} gesto={f >= na ? 'maos_peito' : 'segura'} />
    <Hic f={f} x={1150} y={760} de={na} size={130} dura={30} />
  </Palco>);
};

// 4: Ela soluçava de manhã, de tarde e de noite. E sempre dizia: Não é nada, filho.
const s4 = (f) => {
  const ma = wt(4, 'manha') + 8, ta = wt(4, 'tarde') + 8, no = wt(4, 'noite') + 8, t0 = wt(4, 'tarde') - 5, n0 = wt(4, 'noite') - 5, sp = wt(4, 'sempre') - 6;
  const M = (de, g, e = 'sorriso') => <Pessoa f={f} x={1104} y={1800 - pulo(f, de, 90)} h={ADU} {...MAE} seed={6} expr={f >= de ? 'choque' : e} look={0.2} gesto={f >= de ? 'maos_peito' : g} />;
  if (f < t0) return (<><Palco cam={[1104, 1200, zoom(f, 1.35), 1.2]} luz="vivo"><Cozinha luz="dia" f={f} />{M(ma, 'segura')}<Hic f={f} x={1345} y={860} de={ma} size={88} rot={10} /></Palco>
    <Selo f={f} t="DE MANHÃ" y={340} de={ma - 10} size={80} cor="#e08a3a" /></>);
  if (f < n0) return (<><Palco cam={[1104, 1200, zoom(f - t0, 1.45), 1.2]} luz="tarde"><Quintal luz="tarde" f={f} />{M(ta, 'acena')}<Hic f={f} x={1345} y={860} de={ta} size={88} rot={10} /></Palco>
    <Selo f={f} t="DE TARDE" y={340} de={t0} size={80} cor="#c0453a" /></>);
  if (f < sp) return (<><Palco cam={[1130, 1080, zoom(f - n0, 1.5), 1.2]} luz="noite_fab"><Sala luz="noite" f={f} />{M(no, 'cintura', 'neutro')}<Hic f={f} x={1345} y={860} de={no} size={88} rot={10} /></Palco>
    <Selo f={f} t="DE NOITE" y={340} de={n0} size={80} cor="#4d79b3" /></>);
  const ha = wt(4, 'filho') + 10, nn = wt(4, 'Nao') - 4;
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, sp), 1.0]} luz="vivo" desfoque={14}><Cozinha luz="dia" f={f} /></Palco>
    <div style={{position: 'absolute', inset: 0, transform: `translateY(${-pulo(f, ha, 60)}px)`}}><Close f={f} {...MAE} expr={f >= ha ? 'choque' : 'sorriso'} look={f >= nn ? 0.5 : 0} s={0.85} boca={boca(4, f, 'Nao', 'filho')} /></div>
    <Balao f={f} t="NÃO É NADA, FILHO." x={540} y={330} de={nn} size={70} />
  </>);
};

// 5: Aí tinha coisa. O Lipe pegou um caderno, uma lupa e virou detetive.
const s5 = (f) => {
  const o = wt(5, 'O') - 3, cd = wt(5, 'caderno') - 4, lu = wt(5, 'lupa') - 4, de = wt(5, 'virou') - 2;
  if (f < o) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="vivo" desfoque={14}><Cozinha luz="dia" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="desconfiado" look={-0.9 + 1.8 * smooth(ramp(f, 4, o))} s={0.88} />
  </>);
  if (f < de) return (<Palco cam={[1104, 1280, zoom(f - o, 1.55) * (1 + 0.08 * pulse(f, lu, 12)), 1.35]} luz="vivo">
    <Quarto luz="dia" f={f} />
    <Pessoa f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr={f >= lu ? 'sorriso' : 'curioso'} look={f >= lu ? 0.8 : -0.8} braco_e={f >= cd ? 1.7 : 0.4} braco_d={f >= lu ? 1.9 : 0.4} />
    {f >= cd && <Caderno x={850} y={1375} s={0.9 * back(ramp(f, cd, cd + 8))} rot={-10} />}
    {f >= lu && <Lupa x={1370} y={1250} s={0.95 * back(ramp(f, lu, lu + 8))} rot={10} />}
  </Palco>);
  const lx = lerp(250, 372, easeOut(ramp(f, de, de + 12)));
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.25, 1.0, de), 1.0]} luz="vivo" desfoque={14}><Quarto luz="dia" f={f} /></Palco>
    <Close f={f} {...DET} expr="curioso" look={0.1} s={0.85} blink={false} />
    <Tela><g transform={`translate(${lx},1145)`}>
      <rect x={-34} y={190} width={68} height={420} rx={30} fill="#7e5430" stroke={INK} strokeWidth={12} transform="rotate(24)" />
      <circle r={205} fill="#d8f0f8" stroke={INK} strokeWidth={44} /><circle r={205} fill="none" stroke="#e0a43c" strokeWidth={22} />
      <ellipse rx={150} ry={172} fill="#fff" stroke={INK} strokeWidth={14} /><circle cx={12 * Math.sin(f * 0.15)} cy={10} r={98} fill="#3f86d8" stroke="#2b5fa6" strokeWidth={14} /><circle cx={12 * Math.sin(f * 0.15)} cy={14} r={50} fill="#141018" /><circle cx={36} cy={-30} r={26} fill="#fff" />
    </g></Tela>
    <Selo f={f} t="DETETIVE LIPE" y={340} de={de + 4} size={96} cor="#8a5a32" />
  </>);
};

// 6: Primeira pista: sobrou um pedaço de bolo. Pode comer, filho. Eu já tô cheia. E soluçou.
const s6 = (f) => {
  const pr = wt(6, 'Primeira') - 2, po = wt(6, 'Pode') - 3, eu = wt(6, 'Eu') - 3, so = wt(6, 'solucou') + 8;
  if (f < eu) { const bx = lerp(1200, 930, easeOut(ramp(f, po, po + 14)));
    return (<>
      <Palco cam={[1100, 1130, zoom(f, 1.2) * (1 + 0.06 * pulse(f, po, 12)), 1.15]} luz="vivo">
        <Cozinha luz="noite" f={f} />
        <Pessoa f={f} x={1330} y={1600} h={ADU} {...MAE} seed={6} expr="sorriso" look={-0.7} gesto={f >= po ? 'segura' : 'ombros'} boca={boca(6, f, 'Pode', 'cheia')} flip />
        <Pessoa f={f} x={840} y={1540} h={KID} {...DET} seed={2} expr={f >= po ? 'sorriso' : 'desconfiado'} look={0.7} gesto="segura" />
        <MesaFrente /><Bolo x={bx} y={1300} s={1} />
      </Palco>
      {f < po && <Selo f={f} t="PISTA 1: O BOLO" y={340} de={pr} size={84} cor="#8a4a2a" />}
      {f >= po && <Balao f={f} t="PODE COMER, FILHO." x={400} y={330} de={po} size={64} />}
    </>); }
  return (<>
    <Palco cam={[1230, 1000, zoom(f - eu, 1.45) * (1 + 0.1 * pulse(f, so, 12)), 1.35]} luz="vivo">
      <Cozinha luz="noite" f={f} />
      <Pessoa f={f} x={1250} y={1600 - pulo(f, so, 80)} h={ADU} {...MAE} seed={6} expr={f >= so ? 'choque' : 'sorriso'} look={f >= so ? 0.8 : -0.5} gesto="maos_peito" boca={boca(6, f, 'Eu', 'cheia')} />
      <MesaFrente /><Bolo x={960} y={1300} />
      <Hic f={f} x={1430} y={680} de={so} size={84} rot={10} dura={30} />
    </Palco>
    {f < so && <Balao f={f} t="EU JÁ TÔ CHEIA." x={540} y={330} de={eu} size={70} />}
  </>);
};

// 7: Segunda pista: ele perguntou se ela tava cansada. Eu? Nem um pouco! E soluçou tão forte que o abajur caiu.
const Cesto = ({x, y}) => (<g><path d={`M${x - 150},${y - 130} L${x + 150},${y - 130} L${x + 120},${y} L${x - 120},${y} Z`} fill="#e0b070" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  {[[-90, '#4d79b3'], [-20, '#f4b63f'], [60, '#e06a55'], [100, '#8ec3e8']].map(([d, c], i) => <circle key={i} cx={x + d} cy={y - 150 - (i % 2) * 30} r={62} fill={c} stroke={INK} strokeWidth={8} />)}
  <path d={`M${x - 150},${y - 130} L${x + 150},${y - 130} L${x + 120},${y} L${x - 120},${y} Z`} fill="#e0b070" stroke={INK} strokeWidth={9} strokeLinejoin="round" /></g>);
const s7 = (f) => {
  const sg = wt(7, 'Segunda') - 2, pe = wt(7, 'perguntou') - 3, eu = wt(7, 'Eu') - 3, e = wt(7, 'E') - 3, so = wt(7, 'tao') - 2, ca = wt(7, 'caiu') - 8;
  if (f < eu) return (<>
    <Palco cam={[1060, 1230, zoom(f, 1.32) * (1 + 0.08 * pulse(f, pe, 12)), 1.2]} luz="noite_fab">
      <Sala luz="noite" f={f} />
      <Pessoa f={f} x={1280} y={1800} h={ADU} {...MAE} seed={6} expr="preocupado" look={-0.5} gesto="segura" tilt={5 + 2 * Math.sin(f * 0.08)} flip />
      <Cesto x={1280} y={1520} />
      <Pessoa f={f} x={800} y={1800} h={KID} {...DET} seed={2} expr="desconfiado" look={0.8} braco_e={0.3} braco_d={1.5} boca={f >= pe ? 0.6 * Math.abs(Math.sin(f * 0.45)) : 0} />
      <Caderno x={1000} y={1400} s={0.7} rot={8} />
    </Palco>
    <Selo f={f} t="PISTA 2: O CANSAÇO" y={340} de={sg} size={78} cor="#4d79b3" />
  </>);
  if (f < e) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, eu), 1.0]} luz="noite_fab" desfoque={14}><Sala luz="noite" f={f} /></Palco>
    <Close f={f} {...MAE} expr="sorriso" look={-0.3} s={0.85} boca={boca(7, f, 'Eu', 'pouco')} />
    <Balao f={f} t="EU? NEM UM POUCO!" x={540} y={330} de={eu} size={72} />
  </>);
  const q = easeOut(ramp(f, ca, ca + 10)), ap = q * 100;
  return (<Palco cam={[lerp(1210, 1340, smooth(ramp(f, ca - 6, ca + 10))) + kick(f, so, 14), 1230 + kick(f, ca + 10, 16), zoom(f - e, 1.15) * (1 + 0.08 * pulse(f, so, 12)), 1.1, kick(f, so, 3)]} luz="noite_fab">
    <Sala luz="noite" f={f} />
    <Pessoa f={f} x={1000} y={1800 - pulo(f, so, 130)} h={ADU} {...MAE} seed={6} expr={f >= so ? 'choque' : 'sorriso'} look={f >= ca ? 0.9 : 0} gesto={f >= so ? 'cabeca' : 'segura'} />
    <Mesinha x={1500} y={1800} />
    <Abajur x={1500 + q * 160} y={1470 + q * 320 + (f < ca && f >= so ? 0 : 0)} rot={ap + (f >= so && f < ca ? 8 * Math.sin(f * 1.2) : 0)} aceso={f < ca + 10} />
    <Pufe f={f} x={1680} y={1800} de={ca + 9} r={170} />
    <Hic f={f} x={1000} y={720} de={so} size={190} dura={36} />
  </Palco>);
};

// 8: Terceira pista: quando ele calçou a chuteira nova, ela soluçou sete vezes.
const s8 = (f) => {
  const te = wt(8, 'Terceira') - 2, ch = wt(8, 'chuteira') - 4, el = wt(8, 'ela') - 3;
  if (f < ch - 8) return (<>
    <Palco cam={[1104, 1300, zoom(f, 1.5), 1.3]} luz="vivo">
      <Quintal luz="dia" f={f} />
      <Pessoa f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0} gesto="comemora" /><NosPes x={1104} y={1800} />
    </Palco>
    <Selo f={f} t="PISTA 3: A CHUTEIRA" y={340} de={te} size={78} cor="#2f9a55" />
  </>);
  if (f < el) return (<Palco cam={[1110, 1640, zoom(f - ch + 8, 1.7), 1.6]} luz="vivo">
    <Quintal luz="dia" f={f} />
    <Chuteira x={960} y={1760 - pulo(f, ch + 10, 40)} s={1.0} rot={-4} /><Chuteira x={1250} y={1800 - pulo(f, ch + 16, 40)} s={1.0} />
    <Estrelinha x={1400} y={1560} r={44} f={f} /><Estrelinha x={860} y={1560} r={34} f={f + 9} />
  </Palco>);
  const t0 = el + 7, n = clamp(Math.floor((f - t0) / 7) + 1, 0, 7), dn = t0 + Math.max(0, n - 1) * 7;
  return (<Palco cam={[1070, 1130, zoom(f - el, 1.2) * (1 + 0.05 * pulse(f, dn, 3)), 1.2]} luz="vivo">
    <Quintal luz="dia" f={f} />
    <Pessoa f={f} x={1180} y={1800 - (n > 0 ? 80 * Math.abs(Math.sin(Math.PI * Math.min(7, (f - t0) / 7))) : 0)} h={ADU} {...MAE} seed={6} expr="choque" look={-0.4} gesto="maos_peito" />
    <Pessoa f={f} x={790} y={1800} h={KID} {...LIPE} seed={2} expr={n > 3 ? 'desconfiado' : 'choque'} look={0.8} gesto="cintura" /><NosPes x={790} y={1800} />
    {n > 0 && <TextoPalco key={n} f={f} t={`HIC! ${n}`} x={1180 + (n % 2 ? -60 : 60)} y={720} de={dn - 3} size={125} rot={n % 2 ? -8 : 8} cor={n === 7 ? '#ff8a6a' : '#ffd640'} />}
  </Palco>);
};

// 9: A Duda leu o caderno e nem piscou: Sua mãe é espiã.
const s9 = (f) => {
  const su = wt(9, 'Sua') - 3;
  if (f < su) return (<Palco cam={[1104, 1250, zoom(f, 1.24), 1.15]} luz="vivo">
    <Patio luz="dia" f={f} />
    <Pessoa f={f} x={860} y={1800} h={KID} {...DET} seed={2} expr="curioso" look={0.8} gesto="segura" />
    <Pessoa f={f} x={1340} y={1800} h={KID} {...DUDA} seed={51} expr="desconfiado" look={-0.3} gesto="abraco" flip blink={false} />
    <Caderno x={1330} y={1480} s={1.1} rot={-4} />
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.3, 1.0, su), 1.0]} luz="vivo" desfoque={14}><Patio luz="dia" f={f} /></Palco>
    <Close f={f} {...DUDA} expr="neutro" look={0} s={0.92} blink={false} boca={boca(9, f, 'Sua', 'espia')} />
    <Balao f={f} t="SUA MÃE É ESPIÃ." x={540} y={320} de={su} size={78} />
  </>);
};

// 10: O Lipe riu. Mas de noite, sentiu um aperto. E se o segredo fosse ruim? E se o problema fosse ele?
const s10 = (f) => {
  const ma = wt(10, 'Mas') - 3, ap = wt(10, 'aperto') + 8, e2 = wt(10, 'E', 1) - 3, pr = wt(10, 'ele') - 4;
  if (f < ma) return (<Palco cam={[1104, 1150, zoom(f, 1.35), 1.2]} luz="noite_fab">
    <Rua luz="noite" f={f} scroll={f * 8} />
    <Pessoa f={f} x={1104} y={1800} h={ADU} {...MAE} roupa="#3a3f52" seed={6} expr="desconfiado" look={0.6} gesto="segura" walk={0.5} bone="#2a2d3a" />
    <g transform="translate(1104,1043)"><rect x={-145} y={-45} width={130} height={84} rx={20} fill="#141018" stroke={INK} strokeWidth={8} /><rect x={15} y={-45} width={130} height={84} rx={20} fill="#141018" stroke={INK} strokeWidth={8} /><path d="M-20,-20 L20,-20" stroke={INK} strokeWidth={14} /><path d="M-120,-22 L-84,18 M40,-22 L76,18" stroke="#fff" strokeWidth={9} opacity={0.6} /></g>
    <TextoPalco f={f} t="MÃE ESPIÃ?" x={1104} y={620} de={2} size={100} rot={-5} />
  </Palco>);
  if (f < e2) return (<Palco cam={[lerp(1180, 1080, smooth(ramp(f, ma, e2))), 1250, zoom(f - ma, 1.5), 1.3]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <Pessoa f={f} x={1104} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr="preocupado" look={f >= ap ? -0.9 : 0.1} gesto={f >= ap ? 'maos_peito' : 'segura'} tilt={3} />
    <Hic f={f} x={860} y={930} de={ap} size={64} t="hic..." cor="#ffffff" dura={36} />
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, e2), 1.0]} luz="noite_fab" desfoque={14}><Quarto luz="noite" f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr="preocupado" look={f >= pr ? 0 : 0.6} s={0.88} lagrima={ramp(f, e2 + 6, D(10)) * 0.9} />
    {f >= pr && <Selo f={f} t="E SE FOSSE ELE?" y={340} de={pr} size={84} cor="#4d79b3" />}
  </>);
};

// 11: No sábado, ele não aguentou: Você esconde tudo de mim! Eu não confio mais em você!
const s11 = (f) => {
  const ag = wt(11, 'aguentou') - 3, vo = wt(11, 'Voce') - 3, eu = wt(11, 'Eu') - 3;
  if (f < eu) return (<>
    <Palco cam={[1100 + kick(f, vo, 14), 1180, zoom(f, 1.15) * (1 + 0.07 * pulse(f, vo, 12)), 1.1, kick(f, vo, 3)]} luz="vivo">
      <Sala luz="dia" f={f} />
      <Pessoa f={f} x={830} y={1800} h={KID} {...LIPE} seed={2} expr={f >= ag ? 'bravo' : 'preocupado'} look={0.9} gesto={f >= vo ? 'punho' : 'cintura'} boca={boca(11, f, 'Voce', 'mim')} />
      <Pessoa f={f} x={1320} y={1800} h={ADU} {...MAE} seed={6} expr={f >= vo ? 'choque' : 'curioso'} look={-0.8} gesto="segura" flip /><Pano x={1320} y={1500} />
    </Palco>
    {f >= vo && <Balao f={f} t="VOCÊ ESCONDE TUDO DE MIM!" x={440} y={330} de={vo} size={66} />}
  </>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.25, 1.0, eu), 1.0]} luz="vivo" desfoque={14}><Sala luz="dia" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="bravo" look={0.5} shake={0.6} s={0.88} lagrima={ramp(f, eu + 10, eu + 50) * 0.6} boca={boca(11, f, 'Eu', 'voce')} />
    <Balao f={f} t="EU NÃO CONFIO MAIS EM VOCÊ!" x={540} y={330} de={eu} size={66} />
  </>);
};

// 12: A mãe ficou parada, com o pano de prato na mão. E soluçou baixinho, de costas.
const s12 = (f) => {
  const e = wt(12, 'E') - 3, ba = wt(12, 'baixinho') + 2, pa = wt(12, 'pano') - 4;
  if (f < pa) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="vivo" desfoque={14}><Sala luz="dia" f={f} /></Palco>
    <Close f={f} {...MAE} expr="preocupado" look={-0.4} s={0.85} lagrima={ramp(f, 6, pa) * 0.6} />
  </>);
  if (f < e) return (<Palco cam={[1150, 1250, zoom(f - pa, 1.5), 1.3]} luz="vivo">
    <Sala luz="dia" f={f} />
    <Pessoa f={f} x={1150} y={1800} h={ADU} {...MAE} seed={6} expr="preocupado" look={-0.6} gesto="segura" tilt={2} lagrima={0.5} /><Pano x={1150} y={1490} rot={4 * Math.sin(f * 0.2)} />
  </Palco>);
  return (<Palco cam={[lerp(1200, 1240, smooth(ramp(f, e, D(12)))), 1200, zoom(f - e, 1.13), 1.1]} luz="tarde">
    <Cozinha luz="tarde" f={f} />
    <MaeCostas f={f} x={1480} y={1760 - pulo(f, ba, 40)} />
    <Pessoa f={f} x={960} y={1820} h={KID} {...LIPE} seed={2} expr="preocupado" look={0.8} gesto="caido" />
    <Hic f={f} x={1480} y={740} de={ba} size={70} t="hic..." cor="#ffffff" dura={40} />
  </Palco>);
};

// 13: Naquela noite, choveu. E perto da porta, o Lipe viu o sapato da mãe secando.
const s13 = (f) => {
  const e = wt(13, 'E') - 3, vi = wt(13, 'viu') - 3;
  if (f < e) return (<Palco cam={[lerp(1000, 1150, smooth(ramp(f, 0, e))), 1050, zoom(f, 1.2), 1.1]} luz="noite_fab">
    <Rua luz="noite" f={f} /><Chuva f={f} n={110} />
  </Palco>);
  if (f < vi) return (<Palco cam={[lerp(1000, 1120, smooth(ramp(f, e, vi))), 1300, zoom(f - e, 1.35), 1.2]} luz="noite_fab">
    <Entrada f={f} />
    <Sapato x={1330} y={1730} s={0.75} /><Sapato x={1580} y={1740} s={0.75} />
    <Pessoa f={f} x={lerp(760, 930, ramp(f, e, vi))} y={1840} h={KID} {...LIPE_PIJAMA} seed={2} expr="curioso" look={0.8} walk={0.5} />
  </Palco>);
  return (<Palco cam={[1435, 1560, zoom(f - vi, 1.8), 1.6]} luz="noite_fab">
    <Entrada f={f} />
    <Sapato x={1290} y={1730} s={0.95} /><Sapato x={1560} y={1760} s={0.95} />
    {[0, 1, 2].map((i) => { const t = ((f + i * 11) % 34) / 34; return <path key={i} d={`M${1220 + i * 190},${1740 + t * 70 - 16} q14,22 0,30 q-14,-8 0,-30 Z`} fill="#9fd6fb" stroke={INK} strokeWidth={4} opacity={1 - t} />; })}
    <ellipse cx={1430} cy={1800} rx={250} ry={26} fill="#9fd6fb" opacity={0.45} />
  </Palco>);
};

// 14: A sola tinha um furo. Tapado com papelão.
const s14 = (f) => {
  const fu = wt(14, 'furo') - 4, ta = wt(14, 'Tapado') - 3, pa = wt(14, 'papelao') - 6;
  const vira = easeOut(ramp(f, 0, 12));
  return (<Palco cam={[1104 + (f >= ta ? 20 : 0), f >= ta ? 900 : lerp(1180, 1060, smooth(ramp(f, 0, ta))), f >= ta ? zoom(f - ta, 1.9) : zoom(f, 1.25) * (1 + 0.1 * pulse(f, fu, 12)), 1.2]} luz="noite_fab">
    <Entrada f={f} /><rect x={0} y={0} width={2208} height={2208} fill="#241726" opacity={0.35} />
    <Mao x={900} y={1330} ang={14} /><Sola x={1104} y={1030} s={1.0} rot={lerp(-30, -4, vira)} k={f >= pa ? easeOut(ramp(f, pa, pa + 10)) : 0} /><Mao x={1300} y={1330} ang={-14} r={84} />
    {f >= fu && f < ta && <Estrelinha x={1250} y={760} r={40} f={f} />}
  </Palco>);
};

// 15: Ele olhou pro furo. Olhou pra chuteira nova. E correu pra abrir o caderno.
const s15 = (f) => {
  const ol = wt(15, 'Olhou', 1) - 3, e = wt(15, 'E') - 3;
  if (f < ol) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="noite_fab" desfoque={14}><Entrada f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr={f > 14 ? 'choque' : 'curioso'} look={-0.5} s={0.88} blink={false} />
  </>);
  if (f < e) return (<Palco cam={[lerp(1350, 1010, smooth(ramp(f, ol, ol + 18))), 1580, zoom(f - ol, 1.75), 1.5]} luz="noite_fab">
    <Entrada f={f} /><Sapato x={1380} y={1750} s={0.9} />
    <Chuteira x={960} y={1770} s={1.0} /><Estrelinha x={1090} y={1570} r={46} f={f} />
  </Palco>);
  return (<Palco cam={[1104, 1280, zoom(f - e, 1.4), 1.25]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <LinhasVel f={f} x={lerp(500, 1150, easeOut(ramp(f, e, D(15) - 12)))} y={1500} h={KID} dir={-1} />
    <Pessoa f={f} x={lerp(500, 1150, easeOut(ramp(f, e, D(15) - 12)))} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr="choque" look={1} run={1} gesto="run" />
    <Mesinha x={1480} y={1800} /><Caderno x={1480} y={1410} s={0.9} rot={-8} />
  </Palco>);
};

// 16: O último pedaço de bolo. Ela não tava cheia. Tava com fome.
const s16 = (f) => {
  const el = wt(16, 'Ela') - 3, fo = wt(16, 'fome') - 4;
  if (f < el) return (<Palco cam={[1112, 1120, zoom(f, 1.06), 1.0]} luz="noite_fab">
    <Pagina f={f} n={1} titulo="o bolo"><Bolo x={1160} y={1280} s={2.2 * back(ramp(f, 2, 10))} /></Pagina>
  </Palco>);
  return (<>
    <Palco cam={[1104, 990, zoom(f - el, 1.5) * (1 + 0.06 * pulse(f, fo, 12)), 1.35]} luz="tarde">
      <Cozinha luz="noite" f={f} />
      <Pessoa f={f} x={1104} y={1600} h={ADU} {...MAE} seed={6} expr="preocupado" look={-0.1} gesto="maos_peito" tilt={-3} lagrima={f >= fo ? 0.4 : 0} />
      <MesaFrente /><Bolo x={1104} y={1300} fatia={false} s={1.1} />
    </Palco>
    {f >= fo && <Selo f={f} t="ELA TAVA COM FOME" y={340} de={fo} size={80} cor="#c0453a" />}
  </>);
};

// 17: O abajur no chão. Ela tava exausta.
const s17 = (f) => {
  const el = wt(17, 'Ela') - 3, ex = wt(17, 'exausta') - 4;
  if (f < el) return (<Palco cam={[1112, 1120, zoom(f, 1.08), 1.0]} luz="noite_fab">
    <Pagina f={f} n={2} titulo="o abajur"><g transform="translate(1290,1330)"><Abajur x={0} y={0} s={1.7 * back(ramp(f, 2, 10))} rot={-78} aceso={false} /></g></Pagina>
  </Palco>);
  return (<>
    <Palco cam={[1104, 1020, zoom(f - el, 1.38), 1.25]} luz="tarde">
      <Sala luz="noite" f={f} />
      <Pessoa f={f} x={1104} y={1610} h={ADU} {...MAE} seed={6} expr="preocupado" look={0} gesto="segura" tilt={9 + 2 * Math.sin(f * 0.07)} blink />
      <SofaFrente /><Cesto x={1104} y={1440} />
      <TextoPalco f={f} t="ZZZ" x={1390} y={800} de={el + 4} size={90} rot={10} cor="#ffffff" />
    </Palco>
    {f >= ex && <Selo f={f} t="ELA TAVA EXAUSTA" y={340} de={ex} size={80} cor="#4d79b3" />}
  </>);
};

// 18: E a chuteira. A mãe juntou dinheiro o ano inteiro pra um sapato novo. E comprou o dele.
const s18 = (f) => {
  const a2 = wt(18, 'mae') - 6, pr = wt(18, 'sapato') - 6, e = wt(18, 'E', 1) - 3, de = wt(18, 'dele') - 4;
  if (f < a2) return (<Palco cam={[1112, 1120, zoom(f, 1.08), 1.0]} luz="noite_fab">
    <Pagina f={f} n={3} titulo="a chuteira"><Chuteira x={1140} y={1240} s={2.1 * back(ramp(f, 2, 10))} /></Pagina>
  </Palco>);
  if (f < pr) { const k = (f - a2) % 16, my = lerp(1050, 1240, (k / 16) ** 2);
    return (<>
      <Palco cam={[1170, 1010, zoom(f - a2, 1.42), 1.3]} luz="tarde">
        <Cozinha luz="noite" f={f} />
        <Pessoa f={f} x={1000} y={1600} h={ADU} {...MAE} seed={6} expr="sorriso" look={0.8} braco_e={0.3} braco_d={1.9} />
        <MesaFrente /><circle cx={1380} cy={my - 160} r={26} fill="#ffd23f" stroke={INK} strokeWidth={6} /><Cofre x={1380} y={1300} s={1.0} />
      </Palco>
      <Selo f={f} t="O ANO INTEIRO" y={340} de={a2 + 8} size={84} cor="#e08a3a" />
    </>); }
  if (f < e) return (<Palco cam={[1110, 1050, zoom(f - pr, 1.2), 1.15]} luz="tarde">
    <Vitrine f={f} /><SapatoNovo x={1380} y={1285} s={1.2} /><Estrelinha x={1540} y={1130} r={44} f={f} />
    <Pessoa f={f} x={900} y={1830} h={ADU} {...MAE} seed={6} expr="sorriso" look={0.9} gesto="aponta" />
  </Palco>);
  return (<Palco cam={[lerp(1150, 1100, smooth(ramp(f, e, D(18)))), 1170, zoom(f - e, 1.4) * (1 + 0.08 * pulse(f, de, 12)), 1.3]} luz="tarde">
    <Vitrine f={f} /><SapatoNovo x={1500} y={1285} s={1.1} />
    <Pessoa f={f} x={1080} y={1830} h={ADU} {...MAE} seed={6} expr="sorriso" look={-0.1} gesto="abraco" lagrima={0.35} />
    <rect x={930} y={1430} width={300} height={170} fill="#e0a43c" stroke={INK} strokeWidth={10} /><rect x={915} y={1400} width={330} height={50} fill="#f0bc5a" stroke={INK} strokeWidth={10} />
    <Chuteira x={1070} y={1395} s={0.85 * back(ramp(f, de - 8, de))} />
    <Estrelinha x={1240} y={1270} r={40} f={f} />
  </Palco>);
};

// 19: Não era um segredo ruim. Cada soluço era uma coisa que ela deixou pra ele.
const s19 = (f) => {
  const ca = wt(19, 'Cada') - 3, dx = wt(19, 'deixou') - 4;
  if (f < ca) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.25, 1.0, 0), 1.0]} luz="noite_fab" desfoque={14}><Quarto luz="noite" f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr="preocupado" look={0} s={0.9} lagrima={ramp(f, 4, ca)} />
  </>);
  const it = (i) => { const k = ca + 8 + i * 16, t = smooth(ramp(f, k, k + 30)); return f < k ? null : [lerp(1340, 830, t), lerp(1250, 1080, t) - 260 * Math.sin(Math.PI * t) - i * 165 * t, 0.55 + 0.1 * Math.sin(Math.PI * t)]; };
  const its = [it(0), it(1), it(2)];
  const hs = [0, 1, 2].map((i) => ca + 6 + i * 16);
  return (<Palco cam={[1110, 1180, zoom(f - ca, 1.15) * (1 + 0.06 * pulse(f, dx, 14)), 1.1]} luz="tarde">
    <Sala luz="dia" f={f} />
    <Pessoa f={f} x={1390} y={1800 - hs.reduce((a, h) => a + pulo(f, h, 60), 0)} h={ADU} {...MAE} seed={6} expr="sorriso" look={-0.7} gesto="abraco" flip lagrima={0.3} />
    <Pessoa f={f} x={820} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} gesto="comemora" />
    {its[0] && <Bolo x={its[0][0]} y={its[0][1]} s={its[0][2] * 1.2} />}
    {its[1] && <Abajur x={its[1][0]} y={its[1][1] + 60} s={its[1][2]} aceso={false} />}
    {its[2] && <Chuteira x={its[2][0]} y={its[2][1]} s={its[2][2] * 1.2} />}
    {hs.map((h, i) => <Hic key={i} f={f} x={1480} y={760} de={h} size={90} dura={14} rot={i % 2 ? 8 : -8} />)}
  </Palco>);
};

// 20: O Lipe correu e abraçou a mãe: Eu já descobri tudo. Não precisa mais esconder.
const s20 = (f) => {
  const ab = wt(20, 'abracou') - 4, eu = wt(20, 'Eu') - 3, na = wt(20, 'Nao') - 3;
  if (f < ab) return (<Palco cam={[lerp(950, 1100, ramp(f, 0, ab)), 1230, zoom(f, 1.35), 1.2]} luz="noite_fab">
    <Cozinha luz="noite" f={f} /><MaeCostas f={f} x={1390} y={1800} />
    <LinhasVel f={f} x={lerp(650, 1180, ramp(f, 0, ab))} y={1500} h={KID} dir={-1} />
    <Pessoa f={f} x={lerp(650, 1180, ramp(f, 0, ab))} y={1820} h={KID} {...LIPE_PIJAMA} seed={2} expr="preocupado" look={1} run={1} gesto="run" lagrima={0.6} />
  </Palco>);
  const Abr = ({z0}) => (<Palco cam={[1180, 1180, z0, 1.35]} luz="noite_fab">
    <Cozinha luz="noite" f={f} />
    <Pessoa f={f} x={1240} y={1800} h={ADU} {...MAE} seed={6} expr={f < eu ? 'choque' : 'preocupado'} look={-0.7} gesto="abraco" tilt={-4} flip lagrima={f >= eu ? 0.7 : 0} />
    <Pessoa f={f} x={1060} y={1810} h={KID} {...LIPE_PIJAMA} seed={2} expr="sorriso" look={0.4} gesto="abraco" tilt={5} lagrima={0.5} boca={boca(20, f, 'Eu', 'esconder')} />
    <Poeira f={f} x={1150} y={1200} de={ab} r={340} n={20} />
  </Palco>);
  if (f < na) return (<><Abr z0={zoom(f - ab, 1.38) * (1 + 0.1 * pulse(f, ab, 12))} />
    {f >= eu && <Balao f={f} t="EU JÁ DESCOBRI TUDO." x={540} y={330} de={eu} size={66} />}</>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, na), 1.0]} luz="noite_fab" desfoque={14}><Cozinha luz="noite" f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr="sorriso" look={0.3} s={0.88} lagrima={0.8} boca={boca(20, f, 'Nao', 'esconder')} />
    <Balao f={f} t="NÃO PRECISA MAIS ESCONDER." x={540} y={330} de={na} size={66} />
  </>);
};

// 21: Ela chorou, riu, e o soluço parou. Pela primeira vez em oito anos.
const s21 = (f) => {
  const ri = wt(21, 'riu') - 3, pa = wt(21, 'parou') - 4, pe = wt(21, 'Pela') - 3;
  if (f < pe) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="noite_fab" desfoque={14}><Cozinha luz="noite" f={f} /></Palco>
    <Close f={f} {...MAE} expr={f >= ri ? 'sorriso' : 'preocupado'} look={-0.2} s={0.88} lagrima={(0.2 + f / 40) % 1} />
    {f >= pa && <Selo f={f} t="SEM SOLUÇO!" y={340} de={pa} size={88} cor="#2f9a55" />}
  </>);
  return (<><Palco cam={[1180, lerp(1230, 1170, smooth(ramp(f, pe, D(21)))), zoom(f - pe, 1.4), 1.3]} luz="noite_fab">
    <Cozinha luz="noite" f={f} />
    <Pessoa f={f} x={1240} y={1800} h={ADU} {...MAE} seed={6} expr="sorriso" look={-0.5} gesto="abraco" tilt={-5 + 2 * Math.sin(f * 0.1)} flip />
    <Pessoa f={f} x={1060} y={1810} h={KID} {...LIPE_PIJAMA} seed={2} expr="sorriso" look={0.5} gesto="abraco" tilt={6 + 2 * Math.sin(f * 0.1)} />
    <Poeira f={f} x={1150} y={1100} de={pe} r={380} n={24} />
    {[[820, 900], [1480, 860], [880, 1250]].map(([x, y], i) => <Estrelinha key={i} x={x} y={y} r={30} f={f + i * 8} />)}
  </Palco></>);
};

// 22: No domingo, sobrou um pedaço de bolo. O Lipe empurrou o prato: Pode comer, mãe. Eu já tô cheio.
const s22 = (f) => {
  const em = wt(22, 'empurrou') - 2, po = wt(22, 'Pode') - 3, eu = wt(22, 'Eu') - 3, bo = wt(22, 'sobrou') - 3, o = wt(22, 'O') - 3;
  if (f < o) return (<>
    <Palco cam={[lerp(1020, 1100, smooth(ramp(f, 0, o))), 1190, zoom(f, 1.9) * (1 + 0.1 * pulse(f, bo, 12)), 1.6]} luz="vivo">
      <Cozinha luz="dia" f={f} />
      <MesaFrente /><Bolo x={1080} y={1306} s={1.5} /><Estrelinha x={1250} y={1060} r={34} f={f} />
    </Palco>
    <Selo f={f} t="DOMINGO" y={340} de={2} size={84} cor="#e08a3a" />
  </>);
  const cena = (z, cx) => { const bx = lerp(960, 1290, easeOut(ramp(f, em, em + 16)));
    return (<Palco cam={[cx, 1170, z, 1.25]} luz="vivo">
      <Cozinha luz="dia" f={f} />
      <Pessoa f={f} x={1370} y={1600} h={ADU} {...MAE} seed={6} expr={f >= em ? 'choque' : 'sorriso'} look={-0.7} gesto="maos_peito" flip />
      <Pessoa f={f} x={840} y={1540} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.8} braco_e={0.3} braco_d={f >= em ? 1.2 : 0.4} boca={boca(22, f, 'Pode', 'cheio')} />
      <MesaFrente /><Bolo x={bx} y={1300} s={1.1} />
    </Palco>); };
  if (f < eu) return (<>{cena(zoom(f - o, 1.2) * (1 + 0.08 * pulse(f, em, 12)), 1104)}
    {f >= po && <Balao f={f} t="PODE COMER, MÃE." x={400} y={330} de={po} size={66} />}</>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, eu), 1.0]} luz="vivo" desfoque={14}><Cozinha luz="dia" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="sorriso" look={f > eu + 30 ? -0.6 : 0.5} s={0.88} boca={boca(22, f, 'Eu', 'cheio')} />
    <Balao f={f} t="EU JÁ TÔ CHEIO." x={540} y={330} de={eu} size={74} />
  </>);
};

// 23: E soluçou.
const s23 = (f) => {
  const so = wt(23, 'solucou') + 12;
  if (f < so + 22) return (<Palco cam={[lerp(900, 930, ramp(f, 0, so)) + kick(f, so, 16), 1090, zoom(f, 1.45) * (1 + 0.1 * pulse(f, so, 10)), 1.35, kick(f, so, 4)]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <Pessoa f={f} x={900} y={1540 - pulo(f, so, 120)} h={KID} {...LIPE} seed={2} expr={f >= so ? 'choque' : 'neutro'} look={f >= so ? 0 : -0.8 + 1.6 * ramp(f, 0, so)} gesto={f >= so ? 'cabeca' : 'segura'} />
    <MesaFrente />
    <Hic f={f} x={910} y={690} de={so} size={165} dura={40} />
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, so + 22), 1.0]} luz="vivo" desfoque={14}><Cozinha luz="dia" f={f} /></Palco>
    <Close f={f} {...MAE} expr="sorriso" look={-0.4} s={0.88} lagrima={0.35} boca={0.4 + 0.5 * Math.abs(Math.sin(f * 0.5))} />
  </>);
};

// 24: Tem amor que não faz barulho. Só soluça.
const s24 = (f) => { const so = wt(24, 'soluca') + 4;
  return (<>
  <Palco cam={[lerp(1080, 1120, smooth(ramp(f, 0, 200))), 1200, 1.1 * (1 + 0.0004 * f), 1.05]} luz="tarde">
    <Quintal luz="tarde" f={f} />
    <path d="M560,1870 L1660,1870 L1860,2208 L360,2208 Z" fill="#fff6e2" stroke={INK} strokeWidth={9} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${640 + i * 220},1874 L${740 + i * 220},1874 L${700 + i * 300},2208 L${560 + i * 300},2208 Z`} fill="#e0583a" opacity={0.75} />)}
    <Pessoa f={f} x={1230} y={1985} h={860} {...MAE} seed={6} expr="sorriso" look={-0.5} gesto="abraco" tilt={-5 + 2 * Math.sin(f * 0.1)} flip boca={0.5 * Math.abs(Math.sin(f * 0.3))} />
    <Pessoa f={f} x={985} y={1995 - pulo(f, so, 70)} h={610} {...LIPE} seed={2} expr={f >= so && f < so + 24 ? 'choque' : 'sorriso'} look={0.5} gesto="abraco" tilt={6 + 2 * Math.sin(f * 0.1)} />
    <Bolo x={1110} y={2080} s={0.95} />
    <Hic f={f} x={760} y={1430} de={so} size={84} t="hic" cor="#ffffff" dura={28} />
  </Palco>
  <Moral f={f} de={4} size={84} linhas={['TEM *AMOR* QUE', 'NÃO FAZ BARULHO.', 'SÓ *SOLUÇA*.']} />
</>); };

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24];
