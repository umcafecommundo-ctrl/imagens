// Fábula "A boina do vô" (17/12/2026) — original, com as MUDANÇAS DE 05/12 e de 13/12 (teste 13/12).
// Nesta cidade, toda promessa vira um papelzinho que gruda na testa e só cai quando é cumprida. O vô Tonico nunca tira a boina.
// Reviravolta: o papel dele ("Prometo estar sempre lá") nunca caiu porque é uma promessa cumprida todo dia.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, SofaFrente, Cozinha, Quarto, Quintal, Rua, Patio, Escola, Ceu, Cabeca, Cachorro,
  Brilho, Poeira, Pufe, TextoPalco, LinhasVel, Bola, LIPE, PAI, GENTE, KID, ADU, INK, mul,
  wt, boca, dur, lerp, ramp, smooth, easeOut, back, kick, pulse, camClose, clamp, rnd} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const AVO = {pele: '#efc6a0', cabelo: '#e4e1da', penteado: 'careca', roupa: '#5f9e6e', calca: '#6a5a48', velho: true, oculos: true, barba: true};
const AVO_NOVO = {...AVO, cabelo: '#8a7f78', velho: false};
const DUDA = GENTE[4];
const BOINA = '#8a5a3c', VELHO = '#ecd49a', OURO = '#ffd23f';
const Tela = ({children}) => (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>{children}</svg>);

// ---------------------------------------------------------------- papéis e boina (coordenadas da cabeça do boneco: centro 0,-575)
const CORES = ['#ffe14d', '#ff9ec0', '#8fe0a0', '#8fd0ff', '#ffb45a'];
const POS = [[0, -702, -4], [-92, -688, -14], [92, -686, 12], [-50, -768, 8], [52, -770, -9], [126, -622, 20], [-128, -624, -18], [-54, -600, 7]];
/** papelzinho: w,h em unidades da cabeça; t = linhas de texto (senão rabiscos) */
const Papel = ({x = 0, y = 0, rot = 0, s = 1, cor = '#ffe14d', t = null, w = 88, h = 80, size = 22, velho = false, flip = false, op = 1}) => (s <= 0.02 ? null :
  <g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`} opacity={op}>
    <path d={`M${-w / 2},${-h / 2} L${w / 2},${-h / 2} L${w / 2},${h / 2 - 16} L${w / 2 - 16},${h / 2} L${-w / 2},${h / 2} Z`} fill={cor} stroke={INK} strokeWidth={Math.min(7, w * 0.08)} strokeLinejoin="round" />
    <path d={`M${w / 2},${h / 2 - 16} L${w / 2 - 16},${h / 2 - 16} L${w / 2 - 16},${h / 2} Z`} fill={mul(cor, 0.8)} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    {velho && <><path d={`M${-w * 0.3},${-h / 2} l10,16 l8,-16`} fill={mul(cor, 0.7)} /><circle cx={w * 0.3} cy={-h * 0.22} r={w * 0.08} fill={mul(cor, 0.85)} /></>}
    {t ? t.map((l, i) => <text key={i} x={0} y={(i - (t.length - 1) / 2) * size * 1.12 + size * 0.34} textAnchor="middle" fontFamily="Comic" fontWeight="bold" fontSize={size} fill={velho ? '#5a3a20' : '#2b3a66'}>{l}</text>)
      : [-0.2, 0.02, 0.24].map((k, i) => <path key={i} d={`M${-w * 0.32},${h * k} q${w * 0.08},-7 ${w * 0.16},0 t${w * 0.16},0 t${w * (i === 2 ? 0.06 : 0.2)},0`} stroke="#4a4a78" strokeWidth={5} fill="none" strokeLinecap="round" />)}
  </g>);
const PapeisLipe = ({f, n = 5, de = null, olho = false}) => (<g>{POS.slice(0, olho ? 8 : 7).map((p, i) => {
  if (i >= n && !(olho && i === 7)) return null;
  const s = de && de[i] !== undefined ? back(ramp(f, de[i], de[i] + 7)) : 1;
  return <Papel key={i} x={p[0]} y={p[1]} rot={p[2] + 3 * Math.sin(f * 0.17 + i * 1.7)} s={(i === 7 ? 1.25 : 1) * s} cor={CORES[i % 5]} />; })}</g>);
/** boina: dy sobe/desce, rot gira */
const BoinaG = ({dx = 0, dy = 0, rot = 0, s = 1, sy = 1}) => (<g transform={`translate(${dx},${-690 + dy}) rotate(${rot}) scale(${s},${s * sy})`}>
  <path d="M-168,48 C-196,-58 -80,-112 30,-106 C150,-100 196,-40 166,46 Q60,14 0,14 Q-90,14 -168,48 Z" fill={BOINA} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <path d="M-158,46 Q0,-18 158,44 Q178,66 150,70 Q0,20 -150,72 Q-178,66 -158,46 Z" fill={mul(BOINA, 0.78)} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <path d="M-96,-34 Q-60,-74 4,-78" stroke={mul(BOINA, 1.35)} strokeWidth={11} fill="none" strokeLinecap="round" /><circle cx={20} cy={-106} r={15} fill={mul(BOINA, 0.78)} stroke={INK} strokeWidth={7} />
  <path d="M-30,-100 Q-40,-40 -60,8 M70,-100 Q80,-40 92,10" stroke={mul(BOINA, 0.85)} strokeWidth={7} fill="none" />
</g>);
const BoinaSolta = ({x, y, rot = 0, s = 1}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><g transform="translate(0,690)"><BoinaG /></g></g>);
/** repete o transform da Pessoa para grudar coisas na cabeça dela */
const NaCabeca = ({f = 0, x, y, h = 1000, seed = 2, flip = false, tilt = null, walk = 0, run = null, children}) => {
  const corre = run !== null && run !== false, anda = walk || (corre ? 1 : 0), fase = corre ? f * 0.55 : f * 0.32;
  const bob = anda ? Math.abs(Math.sin(fase)) * 16 : 3 * Math.sin(f * 0.11 + seed), tl = tilt === null ? 1.2 * Math.sin(f * 0.045 + seed) : tilt;
  return (<g transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1) translate(0,${-bob}) rotate(${tl}) scale(${h / 760})`}>{children}</g>);
};
const Lipe = ({n = 5, de = null, olho = false, extra = null, ...p}) => (<g><Pessoa h={KID} {...LIPE} seed={2} {...p} /><NaCabeca h={KID} seed={2} {...p}><PapeisLipe f={p.f} n={n} de={de} olho={olho} />{extra}</NaCabeca></g>);
const Vo = ({boina = true, sy = 1, dy = 0, dx = 0, rot = 0, papel = true, brilho = 0, cores = AVO, ...p}) => (<g><Pessoa h={ADU} {...cores} seed={11} {...p} /><NaCabeca h={ADU} seed={11} {...p}>
  {papel && brilho > 0 && <circle cx={0} cy={-690} r={170} fill="url(#kBrilho)" opacity={brilho} />}
  {papel && <Papel y={-694} rot={-4} cor={VELHO} velho />}{boina && <BoinaG dx={dx} dy={dy} rot={rot} sy={sy} />}</NaCabeca></g>);
/** gruda coisas no rosto do <Close> */
const NoClose = ({f, s = 1, dx = 0, shake = 0, children}) => { const k = 2.75 * s;
  return (<Tela><g transform={`translate(${540 + dx + shake * 8 * Math.sin(f * 2.3)},${1152 + 6 * Math.sin(f * 0.11) + 575 * k}) scale(${k})`}>{children}</g></Tela>); };
const CloseLipe = ({f, s = 0.85, dx = 0, shake = 0, n = 5, de = null, olho = false, extra = null, ...p}) => (<><Close f={f} {...LIPE} s={s} dx={dx} shake={shake} {...p} /><NoClose f={f} s={s} dx={dx} shake={shake}><PapeisLipe f={f} n={n} de={de} olho={olho} />{extra}</NoClose></>);
const CloseVo = ({f, s = 0.85, dx = 0, boina = true, dy = 0, rot = 0, papel = null, brilho = 0, extra = null, ...p}) => (<><Close f={f} {...AVO} s={s} dx={dx} {...p} /><NoClose f={f} s={s} dx={dx}>
  {brilho > 0 && <circle cx={0} cy={-690} r={190} fill="url(#kBrilho)" opacity={brilho} />}
  {papel || <Papel y={-694} rot={-4} cor={VELHO} velho />}{boina && <BoinaG dy={dy} rot={rot} />}{extra}</NoClose></>);

// ---------------------------------------------------------------- objetos e cenários
const Chuva = ({f, n = 80, x0 = 0, x1 = 2208, y0 = 0, y1 = 2208}) => (<g stroke="#a8c8f0" strokeWidth={7} strokeLinecap="round" opacity={0.8}>{Array.from({length: n}, (_, i) => {
  const h = y1 - y0, yy = y0 + ((rnd(`cy${i}`) * h + f * (34 + 10 * rnd(`cv${i}`))) % h), xx = x0 + rnd(`cx${i}`) * (x1 - x0);
  return <line key={i} x1={xx} y1={yy} x2={xx - 14} y2={Math.min(y1, yy + 64)} />; })}</g>);
const Vento = ({f, y0 = 500, y1 = 1500, n = 8, dir = 1}) => (<g fill="none" stroke="#ffffff" strokeWidth={12} strokeLinecap="round" opacity={0.85}>{Array.from({length: n}, (_, i) => {
  const L = 2900, xx = (rnd(`vx${i}`) * L + f * (44 + 16 * rnd(`vv${i}`))) % L - 350, yy = lerp(y0, y1, (i + 0.5) / n) + 40 * rnd(`vy${i}`);
  return <path key={i} d="M0,0 q80,-26 160,0 t160,0 q60,-10 60,-44 q-6,-34 -40,-24" transform={`translate(${dir > 0 ? xx : 2208 - xx},${yy}) scale(${dir},1)`} />; })}</g>);
const Vara = ({x, y, rot = 0, L = 1150}) => (<g transform={`translate(${x},${y}) rotate(${rot})`}>
  <path d={`M0,0 Q10,${-L * 0.5} 26,${-L}`} stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" /><path d={`M0,0 Q10,${-L * 0.5} 26,${-L}`} stroke="#d9a05b" strokeWidth={16} fill="none" strokeLinecap="round" />
  <rect x={-17} y={-170} width={34} height={180} rx={14} fill="#3a3f52" stroke={INK} strokeWidth={7} /><circle cx={24} cy={-230} r={32} fill="#c0453a" stroke={INK} strokeWidth={8} /><circle cx={24} cy={-230} r={9} fill="#fff6e2" />
</g>);
/** vara na beira do lago: do punho (x,y) até a ponta (px,py), linha até a água */
const VaraLago = ({f, x, y, px, py, ay = 2010, boia = true}) => { const b = 8 * Math.sin(f * 0.12 + x);
  return (<g><path d={`M${x},${y} Q${(x + px) / 2},${(y + py) / 2 - 70} ${px},${py}`} stroke={INK} strokeWidth={28} fill="none" strokeLinecap="round" /><path d={`M${x},${y} Q${(x + px) / 2},${(y + py) / 2 - 70} ${px},${py}`} stroke="#d9a05b" strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d={`M${px},${py} Q${px + 14},${(py + ay) / 2} ${px},${ay + b}`} stroke="#fdfdf6" strokeWidth={5} fill="none" />
    {boia && <><ellipse cx={px} cy={ay + 18} rx={56} ry={12} fill="none" stroke="#d6f0fb" strokeWidth={6} /><circle cx={px} cy={ay + b} r={24} fill="#e0463a" stroke={INK} strokeWidth={7} /><path d={`M${px - 22},${ay + b + 6} a24,24 0 0 0 44,0 Z`} fill="#fff" /></>}</g>); };
const CadeiraTras = ({x, cor = '#3a8fc0'}) => (<g><rect x={x - 170} y={1290} width={340} height={400} rx={26} fill={cor} stroke={INK} strokeWidth={10} />
  {[-100, 0, 100].map((d) => <rect key={d} x={x + d - 22} y={1298} width={44} height={380} fill="#fff6e2" opacity={0.85} />)}</g>);
const CadeiraFrente = ({x, cor = '#3a8fc0', calca = null, crianca = false, f = 0}) => (<g>
  <path d={`M${x - 160},1680 L${x + 140},1880 M${x + 160},1680 L${x - 140},1880`} stroke={INK} strokeWidth={28} strokeLinecap="round" /><path d={`M${x - 160},1680 L${x + 140},1880 M${x + 160},1680 L${x - 140},1880`} stroke="#c9ccd4" strokeWidth={14} strokeLinecap="round" />
  <rect x={x - 185} y={1640} width={370} height={74} rx={24} fill={cor} stroke={INK} strokeWidth={10} />
  {calca && [-1, 1].map((k) => { const w = crianca ? 56 : 80, d = k * (crianca ? 46 : 66), b = crianca ? 1800 : 1862, sw = crianca ? 8 * Math.sin(f * 0.14 + k) : 0;
    return <g key={k} transform={`rotate(${sw},${x + d},1690)`}><rect x={x + d - w / 2} y={1660} width={w} height={b - 1660} rx={24} fill={calca} stroke={INK} strokeWidth={10} /><ellipse cx={x + d + k * 12} cy={b} rx={w * 0.86} ry={w * 0.4} fill="#2a2330" stroke={INK} strokeWidth={10} /></g>; })}
</g>);
/** alguém sentado na cadeira de pesca (recorta as pernas da Pessoa em pé) */
const Sentado = ({x, id, cor, calca, crianca, f, children}) => (<g><CadeiraTras x={x} cor={cor} /><clipPath id={id}><rect x={x - 900} y={-200} width={1800} height={1880} /></clipPath>
  <g clipPath={`url(#${id})`}>{children}</g><CadeiraFrente x={x} cor={cor} calca={calca} crianca={crianca} f={f} /></g>);
const PEV = 1640 + 0.28 * ADU, PEL = 1640 + 0.28 * KID;
const Lago = ({luz = 'dia', f = 0}) => { const ag = luz === 'tarde' ? ['#e58a5e', '#ffd09a'] : ['#3f9fd0', '#bfe6f7'];
  return (<g><Ceu luz={luz} f={f} />
    <path d="M-50,1180 Q300,820 700,1080 Q1050,760 1480,1060 Q1850,820 2260,1120 L2260,1420 L-50,1420 Z" fill={luz === 'tarde' ? '#a8785c' : '#7fc08a'} stroke={INK} strokeWidth={8} />
    {[140, 420, 1760, 2080].map((x, i) => <g key={x}><rect x={x - 26} y={1080} width={52} height={260} fill="#8a5a32" stroke={INK} strokeWidth={7} /><circle cx={x} cy={1000 - (i % 2) * 50} r={150} fill={luz === 'tarde' ? '#6f8a3e' : '#4f9a4a'} stroke={INK} strokeWidth={8} /><circle cx={x - 46} cy={960 - (i % 2) * 50} r={34} fill="#fff" opacity={0.14} /></g>)}
    <rect x={-50} y={1300} width={2308} height={620} fill={luz === 'tarde' ? '#8fa84a' : '#6cbf58'} /><line x1={-50} y1={1300} x2={2258} y2={1300} stroke={INK} strokeWidth={8} />
    {Array.from({length: 18}, (_, i) => <path key={i} d={`M${60 + i * 125},${1420 + (i * 97) % 420} l10,-34 l10,34 l12,-26 l6,28`} stroke={luz === 'tarde' ? '#6b8436' : '#4f9a4a'} strokeWidth={8} fill="none" strokeLinecap="round" />)}
    <path d="M-50,1930 Q500,1890 1104,1926 T2258,1916 L2258,2260 L-50,2260 Z" fill={ag[0]} stroke={INK} strokeWidth={9} />
    {Array.from({length: 12}, (_, i) => { const xx = (i * 211 + f * (1 + (i % 3))) % 2300 - 50; return <path key={i} d={`M${xx},${1985 + (i % 4) * 56} q30,-14 60,0 t60,0`} stroke={ag[1]} strokeWidth={8} fill="none" strokeLinecap="round" />; })}
  </g>); };
const Balde = ({x, y}) => (<g><path d={`M${x - 60},${y - 130} L${x + 60},${y - 130} L${x + 46},${y} L${x - 46},${y} Z`} fill="#e0583a" stroke={INK} strokeWidth={9} strokeLinejoin="round" /><path d={`M${x - 60},${y - 130} Q${x},${y - 220} ${x + 60},${y - 130}`} stroke={INK} strokeWidth={9} fill="none" /></g>);
const Bota = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M-70,-190 L50,-190 L54,-60 Q150,-50 160,20 L-76,20 Z" fill="#6f8a3e" stroke={INK} strokeWidth={10} strokeLinejoin="round" /><rect x={-84} y={14} width={252} height={26} rx={10} fill="#3f5a2a" stroke={INK} strokeWidth={8} />
  <rect x={-80} y={-206} width={140} height={36} rx={14} fill="#8fae52" stroke={INK} strokeWidth={8} /><path d="M-40,-130 Q-50,-60 -40,-20" stroke="#8fae52" strokeWidth={10} fill="none" strokeLinecap="round" />
  {[-50, 20, 90].map((d, i) => <path key={d} d={`M${d},48 q12,24 0,40 q-12,-16 0,-40`} fill="#9fd6fb" stroke={INK} strokeWidth={5} />)}</g>);
/** casa do Lipe com portãozinho; porta em x≈1104 */
const Casa = ({luz = 'dia', f = 0, aberta = false}) => (<g>
  <Rua luz={luz} f={f} />
  <path d="M430,700 L1104,330 L1780,700 Z" fill="#c0453a" stroke={INK} strokeWidth={11} strokeLinejoin="round" /><rect x={520} y={690} width={1170} height={780} fill="#ffe7b0" stroke={INK} strokeWidth={10} />
  {[760, 860, 960, 1060, 1160, 1260, 1360].map((y) => <line key={y} x1={526} y1={y} x2={1684} y2={y} stroke="#f0d596" strokeWidth={7} />)}
  <rect x={960} y={880} width={290} height={590} fill={aberta ? '#5a4632' : '#3a9a78'} stroke={INK} strokeWidth={11} />
  {!aberta && <><rect x={1000} y={930} width={210} height={180} rx={10} fill="#2f8264" stroke={INK} strokeWidth={6} /><rect x={1000} y={1170} width={210} height={230} rx={10} fill="#2f8264" stroke={INK} strokeWidth={6} /><circle cx={1220} cy={1190} r={17} fill="#ffd640" stroke={INK} strokeWidth={6} /></>}
  <rect x={1380} y={900} width={220} height={250} fill="#bfe3f5" stroke={INK} strokeWidth={10} /><path d="M1490,900 V1150 M1380,1025 H1600" stroke="#fff6e2" strokeWidth={11} />
  <rect x={600} y={900} width={220} height={250} fill="#bfe3f5" stroke={INK} strokeWidth={10} /><path d="M710,900 V1150 M600,1025 H820" stroke="#fff6e2" strokeWidth={11} />
  <rect x={930} y={1462} width={350} height={40} fill="#c9bfa8" stroke={INK} strokeWidth={8} />
</g>);
const Grade = ({x, w = 560, y = 1640, h = 260}) => (<g>{Array.from({length: Math.floor(w / 80)}, (_, i) => <path key={i} d={`M${x + i * 80},${y} V${y - h + 30} l28,-30 l28,30 V${y} Z`} fill="#fff6e2" stroke={INK} strokeWidth={8} strokeLinejoin="round" />)}
  <rect x={x - 14} y={y - h + 70} width={w} height={26} fill="#fff6e2" stroke={INK} strokeWidth={7} /><rect x={x - 14} y={y - 80} width={w} height={26} fill="#fff6e2" stroke={INK} strokeWidth={7} /></g>);
const Capa = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M-40,-10 Q0,-60 40,-10 L110,30 L150,200 L96,214 L84,130 L92,330 L-92,330 L-84,130 L-96,214 L-150,200 L-110,30 Z" fill="#ffd23f" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <path d="M0,-6 V326" stroke={mul('#ffd23f', 0.75)} strokeWidth={8} />{[70, 150, 230].map((d) => <circle key={d} cx={18} cy={d} r={9} fill="#c0453a" stroke={INK} strokeWidth={4} />)}</g>);
const Controle = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}><path d="M-90,-34 Q-120,-40 -134,30 Q-136,70 -96,56 L-60,26 L60,26 L96,56 Q136,70 134,30 Q120,-40 90,-34 Z" fill="#3a3f52" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <path d="M-84,-4 h36 M-66,-22 v36" stroke="#fff6e2" strokeWidth={10} strokeLinecap="round" /><circle cx={56} cy={-10} r={10} fill="#e0463a" /><circle cx={80} cy={6} r={10} fill="#37c06a" /></g>);
const Poste = ({x, rot = 0}) => (<g transform={`rotate(${rot},${x},1800)`}><rect x={x - 24} y={420} width={48} height={1390} rx={16} fill="#5a6274" stroke={INK} strokeWidth={10} /><rect x={x - 50} y={1740} width={100} height={76} rx={12} fill="#454c5c" stroke={INK} strokeWidth={9} />
  <path d={`M${x},430 Q${x},330 ${x - 130},330`} stroke={INK} strokeWidth={38} fill="none" /><path d={`M${x},430 Q${x},330 ${x - 130},330`} stroke="#5a6274" strokeWidth={22} fill="none" /><path d={`M${x - 200},380 L${x - 80},380 L${x - 106},310 L${x - 174},310 Z`} fill="#ffe08a" stroke={INK} strokeWidth={9} /></g>);
const Estrelas = ({x, y, f, n = 5, r = 150}) => (<g>{Array.from({length: n}, (_, i) => { const a = f * 0.16 + i * (6.283 / n); return <Brilho key={i} x={x + r * Math.cos(a)} y={y + r * 0.35 * Math.sin(a)} r={34} cor="#ffe14d" />; })}</g>);
const Pia = ({f, jorra = 0}) => (<g>
  <path d="M1640,980 V860 Q1640,800 1580,800 H1540 Q1510,800 1510,850" stroke={INK} strokeWidth={48} fill="none" strokeLinecap="round" /><path d="M1640,980 V860 Q1640,800 1580,800 H1540 Q1510,800 1510,850" stroke="#c9d2da" strokeWidth={30} fill="none" strokeLinecap="round" />
  <rect x={1606} y={760} width={70} height={30} rx={12} fill="#e0463a" stroke={INK} strokeWidth={8} />
  {jorra ? Array.from({length: 22}, (_, i) => { const t = ((f * 0.06 + i / 22) % 1), a = -2.6 + 2.1 * rnd(`j${i}`), v = 420 + 260 * rnd(`k${i}`); return <circle key={i} cx={1550 + Math.cos(a) * v * t} cy={830 + Math.sin(a) * v * t + 800 * t * t} r={20} fill="#9fd6fb" stroke={INK} strokeWidth={5} />; })
    : [0, 1].map((i) => { const t = ((f / 22 + i * 0.5) % 1); return <path key={i} d={`M1510,${870 + t * 110} q18,30 0,44 q-18,-14 0,-44`} fill="#9fd6fb" stroke={INK} strokeWidth={5} />; })}
</g>);
const Praia = ({f}) => (<g><Ceu luz="dia" f={f} /><rect x={0} y={1060} width={2208} height={420} fill="#3f9fd0" stroke={INK} strokeWidth={8} />
  {Array.from({length: 10}, (_, i) => <path key={i} d={`M${(i * 260 + f * 2) % 2400 - 100},${1130 + (i % 4) * 80} q40,-22 80,0 t80,0`} stroke="#d6f0fb" strokeWidth={10} fill="none" strokeLinecap="round" />)}
  <path d="M-20,1480 Q500,1430 1104,1480 T2230,1470 V2230 H-20 Z" fill="#f6dc9a" stroke={INK} strokeWidth={8} />
  <path d="M1640,1800 L1560,880" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M1640,1800 L1560,880" stroke="#fff6e2" strokeWidth={14} strokeLinecap="round" /><path d="M1200,960 Q1540,620 1930,880 Q1740,880 1680,930 Q1600,870 1520,950 Q1420,890 1370,970 Q1280,920 1200,960 Z" fill="#e0583a" stroke={INK} strokeWidth={10} strokeLinejoin="round" /></g>);
const BoiaPato = ({x, y}) => (<g><ellipse cx={x} cy={y} rx={300} ry={96} fill="#ffd23f" stroke={INK} strokeWidth={11} /><ellipse cx={x} cy={y - 26} rx={180} ry={36} fill="#e0a92e" opacity={0.6} />
  <path d={`M${x + 210},${y - 20} Q${x + 230},${y - 170} ${x + 290},${y - 190}`} stroke={INK} strokeWidth={92} fill="none" strokeLinecap="round" /><path d={`M${x + 210},${y - 20} Q${x + 230},${y - 170} ${x + 290},${y - 190}`} stroke="#ffd23f" strokeWidth={72} fill="none" strokeLinecap="round" />
  <path d={`M${x + 326},${y - 206} l74,18 l-74,28 Z`} fill="#f08a3a" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><circle cx={x + 296} cy={y - 206} r={10} fill={INK} /></g>);
const Banho = ({f}) => (<g><rect x={0} y={0} width={2208} height={1700} fill="#bfe6ea" />{Array.from({length: 15}, (_, i) => <g key={i}><line x1={i * 160} y1={0} x2={i * 160} y2={1700} stroke="#9fd0d6" strokeWidth={8} /><line x1={0} y1={i * 130} x2={2208} y2={i * 130} stroke="#9fd0d6" strokeWidth={8} /></g>)}
  <rect x={0} y={1700} width={2208} height={508} fill="#8fb6c0" /><path d="M1104,0 V300" stroke={INK} strokeWidth={40} /><path d="M1104,0 V300" stroke="#c9d2da" strokeWidth={24} /><path d="M960,380 Q1104,230 1250,380 Z" fill="#c9d2da" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  {Array.from({length: 46}, (_, i) => { const t = ((f * 0.05 + rnd(`b${i}`)) % 1), x = 1104 + (rnd(`bx${i}`) - 0.5) * (260 + 460 * t); return <line key={i} x1={x} y1={400 + t * 1200} x2={x} y2={450 + t * 1200} stroke="#eefaff" strokeWidth={9} strokeLinecap="round" />; })}</g>);
const BanhoFrente = ({f}) => (<g><path d={`M480,1240 Q1104,1210 1728,1240 L1728,2300 L480,2300 Z`} fill="#ff9ec0" stroke={INK} strokeWidth={11} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${560 + i * 135},1236 Q${540 + i * 135 + 12 * Math.sin(f * 0.1 + i)},1600 ${560 + i * 135},2300`} stroke="#e07aa2" strokeWidth={10} fill="none" />)}
  {Array.from({length: 12}, (_, i) => { const t = ((f * 0.012 + rnd(`s${i}`)) % 1); return <circle key={i} cx={620 + rnd(`sx${i}`) * 980} cy={1250 - t * 700} r={22 + 30 * rnd(`sr${i}`)} fill="#ffffff" fillOpacity={0.6} stroke="#8fd0ff" strokeWidth={6} />; })}</g>);
const Campo = ({f}) => (<g><Ceu luz="dia" f={f} /><rect x={0} y={1200} width={2208} height={1008} fill="#5fae4f" /><line x1={0} y1={1200} x2={2208} y2={1200} stroke={INK} strokeWidth={8} />
  {[0, 2, 4, 6].map((i) => <rect key={i} x={i * 320} y={1204} width={320} height={1004} fill="#6cbf58" />)}
  <g stroke="#e8f2f6" strokeWidth={6} opacity={0.8}>{Array.from({length: 13}, (_, i) => <line key={i} x1={590 + i * 85} y1={830} x2={590 + i * 85} y2={1560} />)}{Array.from({length: 9}, (_, i) => <line key={i} x1={580} y1={850 + i * 85} x2={1620} y2={850 + i * 85} />)}</g>
  <path d="M570,1580 V820 H1640 V1580" stroke={INK} strokeWidth={46} fill="none" strokeLinejoin="round" /><path d="M570,1580 V820 H1640 V1580" stroke="#fff" strokeWidth={28} fill="none" strokeLinejoin="round" /></g>);
const Placar = ({x, y, s = 1, a = 8}) => (<g transform={`translate(${x},${y}) scale(${s})`}><rect x={-330} y={-150} width={660} height={300} rx={30} fill="#2a2330" stroke={INK} strokeWidth={12} /><rect x={-300} y={-120} width={600} height={240} rx={18} fill="#16201c" stroke="#ffd640" strokeWidth={7} />
  <text x={-165} y={72} textAnchor="middle" fontFamily="Archivo" fontSize={200} fill="#ffd640">{a}</text><text x={0} y={46} textAnchor="middle" fontFamily="Archivo" fontSize={110} fill="#fff">x</text><text x={165} y={72} textAnchor="middle" fontFamily="Archivo" fontSize={200} fill="#ffd640">0</text></g>);
const Arquibancada = ({f}) => (<g><Ceu luz="dia" f={f} />{[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={-20} y={1000 + i * 170} width={2250} height={110} fill={i % 2 ? '#e08a3a' : '#4d9fc0'} stroke={INK} strokeWidth={8} /><rect x={-20} y={1110 + i * 170} width={2250} height={60} fill="#8f8a94" stroke={INK} strokeWidth={6} /></g>)}
  <rect x={0} y={1850} width={2208} height={360} fill="#5fae4f" /><line x1={0} y1={1850} x2={2208} y2={1850} stroke={INK} strokeWidth={8} /></g>);
const palma = (f) => -0.82 - 0.26 * (Math.sin(f * 0.8) > 0 ? 1 : 0);
const Bebe = ({x, y, f, s = 1}) => (<g transform={`translate(${x},${y}) rotate(${-14 + 4 * Math.sin(f * 0.08)}) scale(${s})`}><path d="M-190,0 Q-190,-110 -40,-110 Q170,-100 190,10 Q170,120 -40,110 Q-190,110 -190,0 Z" fill="#f4b63f" stroke={INK} strokeWidth={10} />
  <circle cx={-90} cy={0} r={86} fill={LIPE.pele} stroke={INK} strokeWidth={9} /><path d="M-120,-82 Q-90,-124 -66,-80 M-92,-84 Q-70,-112 -50,-74" stroke={LIPE.cabelo} strokeWidth={14} fill="none" strokeLinecap="round" />
  <path d="M-136,0 q16,16 32,0 M-80,0 q16,16 32,0" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /><path d="M-108,36 q16,14 32,0" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={-142} cy={26} r={14} fill="#f29ab0" opacity={0.6} /><circle cx={-40} cy={26} r={14} fill="#f29ab0" opacity={0.6} />
  <path d="M10,-104 Q60,0 10,104 M80,-96 Q120,0 80,98" stroke={mul('#f4b63f', 0.8)} strokeWidth={9} fill="none" /></g>);
const Desf = ({f, de = 0, luz = 'vivo', children, z0 = 1.2}) => (<Palco cam={[1104, 1150, camClose(f, z0, 1.0, de), 1.0]} luz={luz} desfoque={14}>{children}</Palco>);

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, toda promessa gruda na sua testa.
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1100, 1.0 + 0.002 * f, 1.0]} luz="vivo" desfoque={14}><Rua luz="dia" f={f} /></Palco>
    <CloseLipe f={f} expr="preocupado" look={0.5} s={0.86 + 0.0012 * f} lagrima={0.35} n={7} olho />
    <Texto f={f} linhas={['NESTA CIDADE, TODA', '*PROMESSA* GRUDA', 'NA SUA *TESTA*']} y={150} size={84} stagger={0} de={-8} />
  </>);
  const gr = wt(0, 'gruda') - 3, te = wt(0, 'testa') - 3;
  const voa = (i, de, x1, y1) => { const t = easeOut(ramp(f, de, de + 10)); return f < de || f >= de + 10 ? null : <Papel key={i} x={lerp(x1 + 500, x1, t)} y={lerp(y1 - 500, y1, t)} rot={200 * (1 - t)} s={1.3} cor={CORES[i]} />; };
  return (<Palco cam={[lerp(1090, 1140, smooth(ramp(f, CAPA, D(0)))), 1200, zoom(f - CAPA, 1.12) * (1 + 0.08 * pulse(f, gr, 10)), 1.15]} luz="vivo">
    <Rua luz="dia" f={f} scroll={f * 2} />
    {[[750, GENTE[0], 11, gr, 0.5], [1120, GENTE[3], 12, gr + 8, -0.5]].map(([x, g, sd, de, lk], i) => { const p = {f, x, y: 1800, h: ADU, seed: sd};
      return <g key={i}><Pessoa {...p} {...g} expr={f >= de + 8 ? 'choque' : 'sorriso'} look={lk} gesto={f >= de + 8 ? 'cabeca' : 'maos_peito'} />{f >= de + 10 && <NaCabeca {...p}><Papel y={-690} rot={-6 + i * 12} cor={CORES[i + 2]} /></NaCabeca>}{voa(i + 2, de, x, 890)}</g>; })}
    <Lipe f={f} x={1440} y={1810} expr="desconfiado" look={-0.6} gesto="ombros" flip n={7} />
  </Palco>);
};

// 1: E o Lipe reclamava: Eu prometi tanta coisa que não enxergo mais nada! Já pedi desculpa pra dois postes!
const s1 = (f) => {
  const eu = wt(1, 'Eu') - 4, na = wt(1, 'nao') - 4, ja = wt(1, 'Ja') - 4, de = wt(1, 'desculpa'), po = wt(1, 'postes') - 6;
  const bt = wt(1, 'pra') - 2, B = boca(1, f, 'Eu', 'postes');
  if (f < na) return (<Palco cam={[lerp(960, 1100, ramp(f, 0, na)), 1300, zoom(f, 1.45) * (1 + 0.08 * pulse(f, eu, 12)), 1.3]} luz="vivo">
    <Rua luz="dia" f={f} scroll={f * 5} />
    <Lipe f={f} x={lerp(930, 1080, ramp(f, 0, na))} y={1800} expr="bravo" look={0.4} walk={f < eu ? 0.6 : 0} gesto={f < eu ? null : 'ombros'} braco_e={f < eu ? -1.2 : null} braco_d={f < eu ? 1.3 : null} boca={B} n={7} />
  </Palco>);
  if (f < ja) return (<><Desf f={f} de={na}><Rua luz="dia" f={f} /></Desf>
    <CloseLipe f={f} s={0.88} shake={0.5} expr="choque" look={0.9 * Math.sin(f * 0.25)} boca={B} n={7} olho /></>);
  const hit = po + 4, x = f < hit ? lerp(820, 1080, easeOut(ramp(f, bt - 20, hit))) : lerp(1080, 960, easeOut(ramp(f, hit, hit + 8)));
  return (<>
    <Palco cam={[1150 + kick(f, hit, 24), 1180 + kick(f, hit, 20), zoom(f - ja, 1.22) * (1 + 0.07 * pulse(f, hit, 10)), 1.2, kick(f, hit, 3)]} luz="vivo">
      <Rua luz="dia" f={f} />
      <Poste x={1230} rot={f >= hit ? 3 * Math.sin((f - hit) * 0.9) * Math.exp(-(f - hit) * 0.08) : 0} />
      <Lipe f={f} x={x} y={1800} expr={f >= hit ? 'choque' : 'preocupado'} look={0.8} gesto={f >= hit ? 'cabeca' : 'acena'} boca={B} n={7} olho tilt={f >= hit ? -8 : 2} />
      {f >= hit && <><TextoPalco f={f} t="TOIM!" x={1250} y={920} de={hit} size={150} rot={-8} cor="#ffd640" /><Estrelas x={x} y={1080} f={f} /></>}
    </Palco>
    {f >= de - 3 && f < hit && <Balao f={f} t="DESCULPA, MOÇO!" x={480} y={360} de={de - 3} size={70} />}
  </>);
};

// 2: Funciona assim: prometeu, o papelzinho gruda. Cumpriu, ele cai.
const s2 = (f) => {
  const pr = wt(2, 'prometeu') - 4, gr = wt(2, 'gruda') - 2, cu = wt(2, 'Cumpriu') - 4, cai = wt(2, 'cai') - 4;
  if (f < cu) { const t = easeOut(ramp(f, gr - 12, gr)), p = {f, x: 960, y: 1800, h: KID, seed: 51};
    return (<>
      <Palco cam={[1080, 1290, zoom(f, 1.5) * (1 + 0.1 * pulse(f, gr, 10)), 1.35]} luz="vivo">
        <Quintal luz="dia" f={f} />
        <Cachorro f={f} x={1330} y={1810} h={330} flip />
        <Pessoa {...p} {...DUDA} expr={f >= gr ? 'choque' : 'sorriso'} look={f >= gr ? 0 : 0.8} gesto={f >= gr ? 'cabeca' : (f >= pr ? 'punho' : 'aponta')} boca={f >= pr && f < gr - 8 ? 0.5 + 0.5 * Math.sin(f * 0.6) : 0} />
        {f >= gr && <NaCabeca {...p}><Papel y={-690} rot={-6} cor={CORES[1]} s={1.15} /></NaCabeca>}
        {f >= gr - 12 && f < gr && <Papel x={lerp(1500, 960, t)} y={lerp(800, 1165, t)} rot={260 * (1 - t)} s={1.2} cor={CORES[1]} />}
      </Palco>
      {f >= pr && f < gr && <Balao f={f} t="PROMETO PASSEAR COM VOCÊ!" x={520} y={340} de={pr} size={60} />}
    </>); }
  const t = ramp(f, cai, cai + 26), x = lerp(900, 1060, ramp(f, cu, D(2))), p = {f, x, y: 1800, h: KID, seed: 51, walk: 0.6};
  return (<>
    <Palco cam={[x + 130, 1320, zoom(f - cu, 1.45), 1.3]} luz="vivo">
      <Rua luz="dia" f={f} scroll={(f - cu) * 9} />
      <path d={`M${x + 130},1560 Q${x + 260},1660 ${x + 390},1620`} stroke="#c0453a" strokeWidth={12} fill="none" />
      <Cachorro f={f} x={x + 360} y={1810} h={330} andando />
      <Pessoa {...p} {...DUDA} expr="sorriso" look={0.6} braco_d={0.9} braco_e={0.3} />
      {f < cai ? <NaCabeca {...p}><Papel y={-690} rot={-6 + 10 * Math.sin(f * 0.9)} cor={CORES[1]} s={1.15} /></NaCabeca> : <Papel x={x - 60 - 260 * t + 60 * Math.sin(t * 9)} y={1165 + 620 * t} rot={-200 * t} s={1.15} cor={CORES[1]} />}
      <Poeira f={f} x={x} y={1150} de={cai} r={200} n={14} />
    </Palco>
    {f >= cai && <Selo f={f} t="CUMPRIU!" y={350} de={cai} size={88} cor="#2f9a55" />}
  </>);
};

// 3: O pai do Lipe tinha três: consertar a torneira, consertar a torneira e consertar a torneira.
const s3 = (f) => {
  const t1 = wt(3, 'consertar') - 4, t2 = wt(3, 'consertar', 1) - 4, t3 = wt(3, 'consertar', 2) - 4, fi = wt(3, 'torneira', 2) + 14;
  const PP = ({n = 3}) => [[-92, -690, -12], [92, -690, 11], [0, -706, -2]].slice(0, n).map((q, i) => <Papel key={i} x={q[0]} y={q[1]} rot={q[2]} cor={CORES[3]} />);
  if (f < t1) { const p = {f, x: 1060, y: 1800, h: ADU, seed: 5};
    return (<Palco cam={[1200, 1150, zoom(f, 1.25), 1.2]} luz="vivo"><Cozinha luz="dia" f={f} /><Pia f={f} />
      <Pessoa {...p} {...PAI} expr="sorriso" look={-0.4} gesto="ombros" /><NaCabeca {...p}><PP /></NaCabeca></Palco>); }
  if (f < fi) { const q = [t1, t2, t3], sel = f < t2 ? 0 : (f < t3 ? 1 : 2), sx = [-92, 92, 0];
    return (<><Desf f={f} de={t1}><Cozinha luz="dia" f={f} /></Desf>
      <Close f={f} {...PAI} expr={sel === 0 ? 'neutro' : (sel === 1 ? 'preocupado' : 'medo')} look={[-0.7, 0.7, 0][sel]} s={0.82} />
      <NoClose f={f} s={0.82}>{[0, 1, 2].map((i) => (i === sel ? null : <Papel key={i} x={sx[i]} y={i === 2 ? -706 : -690} rot={[-12, 11, -2][i]} cor={CORES[3]} />))}
        <Papel x={sx[sel] * 0.5} y={-736} rot={[-7, 7, -2][sel]} s={back(ramp(f, q[sel], q[sel] + 7))} cor={CORES[3]} w={250} h={130} size={33} t={['CONSERTAR', 'A TORNEIRA']} /></NoClose></>); }
  const p = {f, x: 1120, y: 1800, h: ADU, seed: 5};
  return (<Palco cam={[1290 + kick(f, fi, 16), 1120, zoom(f - fi, 1.3), 1.2, kick(f, fi, 3)]} luz="vivo"><Cozinha luz="dia" f={f} /><Pia f={f} jorra={1} />
    <Pessoa {...p} {...PAI} expr="choque" look={0.6} gesto="cabeca" /><NaCabeca {...p}><PP /></NaCabeca></Palco>);
};

// 4: Mas estranho mesmo era o vô Tonico. Ele nunca tirava a boina. Nem na praia. Nem no banho.
const s4 = (f) => {
  const to = wt(4, 'Tonico') - 4, el = wt(4, 'Ele') - 4, pr = wt(4, 'Nem') - 3, ba = wt(4, 'Nem', 1) - 3;
  if (f < el) return (<>
    <Palco cam={[1104, 1130, zoom(f, 1.25) * (1 + 0.08 * pulse(f, to, 12)), 1.2]} luz="vivo"><Rua luz="dia" f={f} scroll={f * 4} />
      <Vo f={f} x={1104} y={1800} expr="sorriso" look={0.3 * Math.sin(f * 0.1)} gesto={f >= to ? 'acena' : 'cintura'} /></Palco>
    {f >= to && <Selo f={f} t="VÔ TONICO" y={330} de={to} size={84} cor="#2f8a4a" />}</>);
  if (f < pr) return (<><Desf f={f} de={el}><Rua luz="dia" f={f} /></Desf><CloseVo f={f} expr="desconfiado" look={0.7 * Math.sin(f * 0.16)} s={0.84} dy={4 * Math.sin(f * 0.5)} /></>);
  if (f < ba) return (<Palco cam={[1130, 1150, zoom(f - pr, 1.28), 1.2]} luz="vivo"><Praia f={f} /><Vo f={f} x={1060} y={1830} expr="sorriso" look={0.4} gesto="comemora" /><BoiaPato x={1060} y={1500} /></Palco>);
  return (<Palco cam={[1104, 900, zoom(f - ba, 1.3) * (1 + 0.06 * pulse(f, ba + 14, 12)), 1.2]} luz="vivo"><Banho f={f} /><Vo f={f} x={1104} y={1840} expr="sorriso" look={0} blink={f < ba + 22} gesto="cheek" /><BanhoFrente f={f} /></Palco>);
};

// 5: Um dia, ventou. A boina levantou, e o Lipe viu: tinha um papel velho ali embaixo.
const s5 = (f) => {
  const ve = wt(5, 'ventou') - 6, le = wt(5, 'levantou') - 4, vi = wt(5, 'viu') - 10, ti = wt(5, 'tinha') - 3, pa = wt(5, 'papel') - 3;
  const up = -120 * smooth(ramp(f, le, le + 10)) + (f > le ? 12 * Math.sin(f * 0.8) : 0);
  if (f < vi) return (<Palco cam={[1130, 1130, zoom(f, 1.22) * (1 + 0.1 * pulse(f, le, 12)), 1.2]} luz="vivo"><Rua luz="dia" f={f} />
    <Vo f={f} x={960} y={1800} expr={f >= le ? 'medo' : (f >= ve ? 'preocupado' : 'sorriso')} look={0.4} gesto={f >= le ? 'up' : 'acena'} dy={up} rot={f > le ? -14 : 0} />
    <Lipe f={f} x={1380} y={1800} expr={f >= le ? 'curioso' : 'sorriso'} look={-0.8} gesto={f >= le ? 'ombros' : 'segura'} flip n={5} />{f >= ve && <Vento f={f} y0={420} y1={1500} />}</Palco>);
  if (f < ti) return (<><Desf f={f} de={vi}><Rua luz="dia" f={f} /></Desf><CloseLipe f={f} expr="choque" look={-0.8} s={0.88} n={5} /></>);
  return (<Palco cam={[1104 + 10 * Math.sin(f * 0.2), 900, lerp(1.7, 2.5, smooth(ramp(f, ti, ti + 20))) * (1 + 0.0015 * (f - ti)), 1.6]} luz="vivo"><Rua luz="dia" f={f} />
    <Vo f={f} x={1104} y={1800} expr="medo" look={0.8 * Math.sin(f * 0.2)} gesto="up" dy={-128 + 10 * Math.sin(f * 0.8)} rot={-12} brilho={ramp(f, pa, pa + 8)} /><Vento f={f} y0={560} y1={1100} n={6} />
    <Brilho x={1230} y={830} r={30 * pulse(f, pa, 30) + 6} /></Palco>);
};

// 6: Vô, o que você prometeu? Coisa antiga, filho. E puxou a boina até o nariz.
const s6 = (f) => {
  const co = wt(6, 'Coisa') - 4, e = wt(6, 'E') - 3, pu = wt(6, 'boina') - 4;
  if (f < co) return (<>
    <Palco cam={[1130, 1180, zoom(f, 1.3), 1.2]} luz="vivo"><Rua luz="dia" f={f} />
      <Vo f={f} x={1330} y={1800} expr="preocupado" look={f > 30 ? 0.8 : -0.7} gesto="cheek" flip />
      <Lipe f={f} x={920} y={1800} expr="curioso" look={0.7} gesto="aponta" boca={boca(6, f, 'Vo', 'prometeu')} n={5} /></Palco>
    <Balao f={f} t="VÔ, O QUE VOCÊ PROMETEU?" x={440} y={340} de={3} size={62} /></>);
  if (f < e) return (<><Desf f={f} de={co}><Rua luz="dia" f={f} /></Desf><CloseVo f={f} expr="sorriso" look={0.7} s={0.84} boca={boca(6, f, 'Coisa', 'filho')} />
    <Balao f={f} t="COISA ANTIGA, FILHO." x={540} y={330} de={co} size={66} /></>);
  const d = 84 * easeOut(ramp(f, pu, pu + 8)) + kick(f, pu + 8, 10);
  return (<Palco cam={[1150, 1000, zoom(f - e, 1.55) * (1 + 0.08 * pulse(f, pu, 12)), 1.4]} luz="vivo"><Rua luz="dia" f={f} />
    <Vo f={f} x={1240} y={1800} expr="sorriso" look={0} gesto="cheek" dy={d} sy={1 + 0.34 * easeOut(ramp(f, pu, pu + 8))} flip />
    <Lipe f={f} x={860} y={1800} expr={f >= pu + 6 ? 'desconfiado' : 'curioso'} look={0.8} gesto="cintura" n={5} /></Palco>);
};

// 7: O Lipe fez as contas: se o papel nunca caiu, o vô nunca cumpriu.
const s7 = (f) => {
  const se = wt(7, 'se') - 4, ca = wt(7, 'caiu') - 4, vo = wt(7, 'o', 1) - 4, cu = wt(7, 'cumpriu') - 4;
  if (f < vo) return (<Palco cam={[1080, 1120, zoom(f, 1.3) * (1 + 0.07 * pulse(f, ca, 12)), 1.2]} luz="vivo"><Quarto luz="dia" f={f} />
    <Lipe f={f} x={1000} y={1810} expr="curioso" look={0.7} gesto="cheek" n={5} />
    {f >= se && <g transform={`translate(1230,800) scale(${back(ramp(f, se, se + 8))})`}>
      <circle cx={-110} cy={280} r={26} fill="#fff" stroke={INK} strokeWidth={8} /><circle cx={-70} cy={220} r={40} fill="#fff" stroke={INK} strokeWidth={8} />
      <rect x={-260} y={-190} width={520} height={370} rx={120} fill="#fff" stroke={INK} strokeWidth={10} /><Papel x={-105} y={0} s={2} rot={-5} cor={VELHO} velho />
      <text x={30} y={26} fontFamily="Archivo" fontSize={90} fill={INK}>=</text><text x={178} y={56} textAnchor="middle" fontFamily="Archivo" fontSize={150} fill={INK}>?</text></g>}</Palco>);
  return (<><Desf f={f} de={vo}><Quarto luz="dia" f={f} /></Desf><CloseLipe f={f} expr="desconfiado" look={0.3} s={0.88} n={5} />
    {f >= cu && <Selo f={f} t="NUNCA CUMPRIU!" y={340} de={cu} size={88} cor="#e0463a" />}</>);
};

// 8: Naquela semana, choveu na saída da escola. Todo mundo correu. O vô tava no portão, encharcado, com a capa do Lipe na mão.
const Portal = () => (<g>{[560, 1650].map((x) => <g key={x}><rect x={x - 60} y={900} width={120} height={920} fill="#e08a5a" stroke={INK} strokeWidth={10} /><rect x={x - 80} y={860} width={160} height={60} fill="#fff6e2" stroke={INK} strokeWidth={9} /></g>)}</g>);
const s8 = (f) => {
  const td = wt(8, 'Todo') - 4, vo = wt(8, 'O') - 4, en = wt(8, 'encharcado') - 4, cm = wt(8, 'com') - 3;
  const Ch = {f, y: 1800, expr: 'preocupado'};
  if (f < td) return (<Palco cam={[1104, lerp(1000, 1130, smooth(ramp(f, 0, td))), zoom(f, 1.12), 1.1]} luz="frio"><Escola luz="dia" f={f} /><rect x={0} y={0} width={2208} height={2208} fill="#4a5a7a" opacity={0.35} />
    <Lipe f={f} x={1104} y={1800} expr={f > wt(8, 'choveu') ? 'choque' : 'neutro'} look={0} gesto={f > wt(8, 'choveu') ? 'cabeca' : 'acena'} n={5} />{f > wt(8, 'choveu') - 8 && <Chuva f={f} />}</Palco>);
  if (f < vo) return (<Palco cam={[1104, 1280, zoom(f - td, 1.3), 1.2]} luz="frio"><Escola luz="dia" f={f} /><rect x={0} y={0} width={2208} height={2208} fill="#4a5a7a" opacity={0.35} />
    {[[500, 0, DUDA], [980, 1, {...GENTE[3]}], [1400, 2, {...GENTE[1]}]].map(([x, i, g]) => <Pessoa key={i} f={f + i * 5} x={x + (f - td) * 17} y={1800 + i * 14} h={KID} {...g} seed={20 + i} expr="medo" look={1} run={1} gesto="cabeca" />)}<Chuva f={f} /></Palco>);
  if (f < en) return (<Palco cam={[1104, 1180, zoom(f - vo, 1.18), 1.1]} luz="frio"><Escola luz="dia" f={f} /><rect x={0} y={0} width={2208} height={2208} fill="#4a5a7a" opacity={0.35} /><Portal />
    <Vo f={f} x={1150} y={1830} expr="sorriso" look={-0.4} gesto="acena" /><Chuva f={f} n={110} /></Palco>);
  if (f < cm) return (<><Palco cam={[1104, 1150, camClose(f, 1.2, 1, en), 1]} luz="frio" desfoque={14}><Escola luz="dia" f={f} /><Chuva f={f} /></Palco>
    <CloseVo f={f} expr="sorriso" look={-0.3} s={0.86} /><Tela>{Array.from({length: 16}, (_, i) => { const t = ((f * 0.035 + rnd(`e${i}`)) % 1), x = 180 + rnd(`ex${i}`) * 720; return <path key={i} d={`M${x},${620 + t * 900} q22,36 0,54 q-22,-18 0,-54`} fill="#9fd6fb" stroke={INK} strokeWidth={6} />; })}</Tela></>);
  return (<Palco cam={[1080, 1200, zoom(f - cm, 1.35), 1.2]} luz="frio"><Escola luz="dia" f={f} /><rect x={0} y={0} width={2208} height={2208} fill="#4a5a7a" opacity={0.35} /><Portal />
    <Vo f={f} x={1260} y={1830} expr="sorriso" look={-0.7} braco_e={1.25} braco_d={0.3} />
    <Capa x={985} y={1330} s={0.95} rot={5 * Math.sin(f * 0.12)} />
    <Lipe f={f} x={780} y={1830} expr="sorriso" look={0.8} gesto="up" n={5} /><Chuva f={f} n={110} /></Palco>);
};

// 9: No jogo, o time do Lipe perdeu de oito a zero. Só uma pessoa bateu palma até o fim: o vô.
const s9 = (f) => {
  const pe = wt(9, 'perdeu') - 4, so = wt(9, 'So') - 4, vo = wt(9, 'o', 2) - 4;
  if (f < pe) { const g = 24, t = ramp(f, g, g + 10);
    return (<Palco cam={[1104, 1230, zoom(f, 1.12), 1.1]} luz="vivo"><Campo f={f} /><Lipe f={f} x={lerp(1010, 910, smooth(ramp(f, g - 6, g + 8)))} y={1760 - 80 * Math.sin(Math.PI * ramp(f, g - 4, g + 12))} expr={f > g + 6 ? 'choque' : 'medo'} look={0.6} gesto="comemora" tilt={f > g ? -16 * ramp(f, g, g + 6) : 0} n={5} />
      <Bola x={lerp(1500, 1380, t)} y={lerp(2150, 1010, t)} r={lerp(90, 46, t)} f={f} />{f > g + 10 && <TextoPalco f={f} t="GOL!" x={1250} y={760} de={g + 10} size={140} cor="#ffffff" />}</Palco>); }
  if (f < so) return (<Palco cam={[1104, 1060, zoom(f - pe, 1.28) * (1 + 0.08 * pulse(f, wt(9, 'oito') - 3, 12)), 1.15]} luz="vivo"><Campo f={f} />
    <Placar x={1104} y={620} s={1.15} a={Math.min(8, 3 + Math.floor(ramp(f, pe, wt(9, 'oito')) * 5.01))} /><Lipe f={f} x={1104} y={1740} expr="preocupado" look={0} gesto="ombros" lagrima={0.4} n={5} /></Palco>);
  if (f < vo) return (<Palco cam={[lerp(1000, 1104, smooth(ramp(f, so, vo))), 1300, lerp(1.02, 1.35, smooth(ramp(f, so, vo))), 1.1]} luz="vivo"><Arquibancada f={f} />
    <Vo f={f} x={1104} y={1840} expr="sorriso" look={0} braco_e={palma(f)} braco_d={palma(f)} />{Math.sin(f * 0.8) > 0 && <><TextoPalco f={f} t="CLAP" x={760} y={1300} de={0} size={90} rot={-14} /><TextoPalco f={f} t="CLAP" x={1450} y={1260} de={0} size={90} rot={12} /></>}</Palco>);
  return (<><Desf f={f} de={vo}><Arquibancada f={f} /></Desf><CloseVo f={f} expr="sorriso" look={0} s={0.88} /></>);
};

// 10: E todo sábado, o vô chamava pra pescar. E o Lipe prometia: Sábado que vem eu vou, vô!
const s10 = (f) => {
  const e2 = wt(10, 'E', 1) - 4, sa = wt(10, 'Sabado', 1) - 4, vv = wt(10, 'vou') - 3;
  if (f < e2) return (<Palco cam={[1060, 1180, zoom(f, 1.2), 1.1]} luz="vivo"><Casa luz="dia" f={f} /><Vara x={950} y={1640} rot={-6} L={900} />
    <Vo f={f} x={1150} y={1830} expr="sorriso" look={-0.3} braco_e={0.9} braco_d={2.5 + 0.35 * Math.sin(f * 0.5)} boca={f > wt(10, 'chamava') - 2 ? 0.5 + 0.5 * Math.sin(f * 0.6) : 0} /><Balde x={1450} y={1830} /></Palco>);
  if (f < sa) return (<Palco cam={[1080, 1200, zoom(f - e2, 1.5), 1.3]} luz="vivo"><Sala luz="dia" f={f} /><Lipe f={f} x={1104} y={1330 + 0.28 * KID} expr="neutro" look={0.6} gesto="segura" n={5} /><SofaFrente /><Controle x={1104} y={1310} /></Palco>);
  return (<><Desf f={f} de={sa}><Sala luz="dia" f={f} /></Desf><CloseLipe f={f} expr="sorriso" look={0.7} s={0.86} boca={boca(10, f, 'que', 'vou')} n={6} de={[-20, -20, -20, -20, -20, vv + 8]} />
    <Balao f={f} t="SÁBADO QUE VEM EU VOU, VÔ!" x={540} y={330} de={sa} size={62} /></>);
};

// 11: Mais um papel na testa. E mais um. E mais um.
const s11 = (f) => {
  const b = wt(11, 'E') - 4, c = wt(11, 'E', 1) - 4, v = [-20, -20, -20, -20, -20, -20, -20];
  const a1 = wt(11, 'papel') - 4, b1 = wt(11, 'mais', 1), c1 = wt(11, 'mais', 2);
  if (f < b) return (<><Desf f={f} de={0}><Quarto luz="dia" f={f} /></Desf><CloseLipe f={f} expr={f >= a1 ? 'choque' : 'neutro'} look={0} s={0.86 * (1 + 0.04 * pulse(f, a1, 8))} n={5} extra={<Papel x={-10} y={-745} rot={5} s={back(ramp(f, a1, a1 + 7))} w={190} h={118} size={34} t={['SÁBADO', 'EU VOU']} cor={CORES[0]} />} />
    <Selo f={f} t="2º SÁBADO" y={350} de={2} size={80} cor="#4d79b3" /></>);
  if (f < c) return (<><Palco cam={[1104, 1260, zoom(f - b, 1.7) * (1 + 0.08 * pulse(f, b1, 8)), 1.4]} luz="vivo"><Cozinha luz="dia" f={f} />
    <Lipe f={f} x={1104} y={1820} expr={f >= b1 ? 'choque' : 'sorriso'} look={0.3} gesto="ombros" n={6} extra={<Papel x={10} y={-735} rot={-6} s={1.25 * back(ramp(f, b1, b1 + 7))} cor={CORES[0]} />} /></Palco><Selo f={f} t="3º SÁBADO" y={350} de={b} size={80} cor="#e08a3a" /></>);
  return (<><Desf f={f} de={c}><Sala luz="dia" f={f} /></Desf><CloseLipe f={f} expr="preocupado" look={0.7} s={0.88} n={7} de={v} olho={f >= c1} extra={f >= c1 && <Papel x={52} y={-700} rot={-8} s={1.2 * back(ramp(f, c1, c1 + 7))} cor={CORES[0]} />} />
    <Selo f={f} t="4º SÁBADO" y={350} de={c} size={80} cor="#e0463a" /></>);
};

// 12: No quinto sábado, o vô apareceu com duas varas: Hoje você vem, filho?
const s12 = (f) => {
  const ho = wt(12, 'Hoje') - 4;
  if (f < ho) return (<><Palco cam={[1104, lerp(1230, 1150, smooth(ramp(f, 0, ho))), zoom(f, 1.15) * (1 + 0.07 * pulse(f, wt(12, 'duas') - 2, 12)), 1.1]} luz="vivo"><Casa luz="dia" f={f} />
    <Vara x={890} y={1650} rot={-9} L={940} /><Vara x={1320} y={1650} rot={7} L={940} /><Vo f={f} x={1104} y={1830} expr="sorriso" look={0} braco_e={0.95} braco_d={0.95} /></Palco>
    <Selo f={f} t="5º SÁBADO" y={330} de={2} size={84} cor="#2f8a4a" /></>);
  return (<><Desf f={f} de={ho}><Casa luz="dia" f={f} /></Desf><CloseVo f={f} expr="curioso" look={-0.3} s={0.86} boca={boca(12, f, 'Hoje', 'filho')} />
    <Balao f={f} t="HOJE VOCÊ VEM, FILHO?" x={540} y={330} de={ho} size={66} /></>);
};

// 13: O Lipe nem tirou o olho do jogo: Para de me cobrar! Você também não cumpriu a sua promessa!
const s13 = (f) => {
  const pa = wt(13, 'Para') - 4, vc = wt(13, 'Voce') - 4, pr = wt(13, 'promessa') - 8;
  const cena = (z, cx, cy) => (<Palco cam={[cx, cy, z, 1.2]} luz="vivo"><Sala luz="dia" f={f} /><Lipe f={f} x={960} y={1330 + 0.28 * KID} expr="bravo" look={f < pa ? -0.4 : 0.9} gesto={f < vc ? 'segura' : 'punho'} boca={boca(13, f, 'Para', 'promessa')} n={7} /><SofaFrente />{f < vc && <Controle x={960} y={1310} />}
    <Vo f={f} x={1640} y={1820} expr={f < vc ? 'curioso' : 'preocupado'} look={-0.8} gesto={f < vc ? 'segura' : 'maos_peito'} flip /></Palco>);
  if (f < pa) return cena(zoom(f, 1.2), 1290, 1150);
  if (f < vc) return (<><Desf f={f} de={pa}><Sala luz="dia" f={f} /></Desf><CloseLipe f={f} expr="bravo" look={0.4} s={0.9} shake={0.5} boca={boca(13, f, 'Para', 'cobrar')} n={7} /><Balao f={f} t="PARA DE ME COBRAR!" x={540} y={330} de={pa} size={72} /></>);
  if (f < pr) return (<>{cena(zoom(f - vc, 1.28), 1330, 1130)}<Balao f={f} t="VOCÊ TAMBÉM NÃO CUMPRIU!" x={480} y={330} de={vc} size={60} /></>);
  return (<><Desf f={f} de={pr}><Sala luz="dia" f={f} /></Desf><CloseVo f={f} expr="preocupado" look={-0.4} s={0.88} /></>);
};

// 14: O vô ficou quieto. Deixou uma vara encostada na porta. E foi sozinho.
const s14 = (f) => {
  const de = wt(14, 'Deixou') - 4, e = wt(14, 'E') - 4, en = wt(14, 'encostada') - 2;
  if (f < de) return (<><Desf f={f} de={0} luz="tarde"><Casa luz="tarde" f={f} /></Desf><CloseVo f={f} expr="preocupado" look={-0.6 + 0.6 * smooth(ramp(f, 10, 34))} s={0.86} dy={f > 24 ? 12 * smooth(ramp(f, 24, 32)) : 0} lagrima={0.3} /></>);
  if (f < e) { const t = smooth(ramp(f, de, en)); return (<Palco cam={[1320, 1180, zoom(f - de, 1.28), 1.2]} luz="tarde"><Casa luz="tarde" f={f} />
    <Vo f={f} x={lerp(1560, 1600, smooth(ramp(f, en, e)))} y={1830} expr="preocupado" look={-0.7} braco_e={lerp(1.15, 0.3, smooth(ramp(f, en, en + 12)))} braco_d={0.3} /><Vara x={lerp(1150, 1120, t)} y={lerp(1600, 1520, t)} rot={lerp(-4, 6, t)} L={760} /></Palco>); }
  const x = lerp(900, 1300, ramp(f, e, D(14)));
  return (<Palco cam={[1104, 1280, lerp(1.15, 1.0, smooth(ramp(f, e, D(14)))), 1.0]} luz="tarde"><Rua luz="tarde" f={f} scroll={(f - e) * 3} /><Vara x={x + 150} y={1640} rot={14} L={860} />
    <Vo f={f} x={x} y={1800} h={860} expr="preocupado" look={0.4} walk={0.6} braco_d={0.9} braco_e={0.2} tilt={4} /></Palco>);
};

// 15: Só que, no caminho, o vento levou a boina. E ela voltou rolando até o portão do Lipe.
const s15 = (f) => {
  const ve = wt(15, 'vento') - 6, le = wt(15, 'levou') - 3, e = wt(15, 'E') - 4, po = wt(15, 'portao') - 4;
  if (f < e) { const t = ramp(f, le, e), p = {f, x: 1150, y: 1800, h: ADU, seed: 11};
    return (<Palco cam={[lerp(1120, 1000, t), 1130, zoom(f, 1.2) * (1 + 0.08 * pulse(f, le, 10)), 1.1]} luz="tarde"><Rua luz="tarde" f={f} scroll={Math.min(f, le) * 4} /><Vara x={1320} y={1640} rot={12} L={940} />
      <Vo {...p} boina={f < le} walk={f < ve ? 0.6 : 0} expr={f >= le ? 'choque' : 'preocupado'} look={f >= le ? -0.9 : 0.4} braco_e={f >= le ? 2.4 : 0.2} braco_d={0.9} />
      {f >= le && <BoinaSolta x={1150 - 720 * t} y={880 - 330 * Math.sin(t * 2.4)} rot={-420 * t} s={1.25} />}{f >= ve && <Vento f={f} y0={450} y1={1500} dir={-1} />}</Palco>); }
  if (f < po) { const x = lerp(1500, 900, ramp(f, e, po)); return (<Palco cam={[x - 40, 1500, zoom(f - e, 1.55), 1.3]} luz="tarde"><Rua luz="tarde" f={f} scroll={-(f - e) * 14} /><BoinaSolta x={x} y={1690 - 90 * Math.abs(Math.sin(f * 0.22))} rot={-f * 17} s={1.35} /><Vento f={f} y0={1200} y1={1750} n={5} dir={-1} /></Palco>); }
  const x = lerp(1560, 1225, easeOut(ramp(f, po, po + 14)));
  return (<Palco cam={[1080, 1380, zoom(f - po, 1.45), 1.3]} luz="tarde"><Casa luz="tarde" f={f} /><Grade x={540} w={400} y={1700} /><Vara x={1120} y={1520} rot={6} L={760} />
    <Lipe f={f} x={960} y={1820} expr={f > po + 10 ? 'choque' : 'curioso'} look={0.8} gesto={f > po + 10 ? 'cabeca' : 'ombros'} n={7} /><BoinaSolta x={x} y={1800} rot={-360 * (1 - easeOut(ramp(f, po, po + 14)))} s={1.05} /></Palco>);
};

// 16: Ele correu até o lago pra devolver. O vô tinha cochilado, do lado de uma cadeira vazia.
const VoDorme = ({f, x = 1330, acorda = null, brilho = 0, ...p}) => (<Sentado x={x} id={`cv${x}`} cor="#3a8fc0" calca={AVO.calca} f={f}><Vo f={f} x={x} y={PEV} boina={false} expr="neutro" blink={acorda === null ? true : f < acorda} gesto="segura" tilt={acorda !== null && f >= acorda ? 0 : 5 + 1.2 * Math.sin(f * 0.07)} brilho={brilho} {...p} /></Sentado>);
const s16 = (f) => {
  const vo = wt(16, 'O', 1) - 4, la = wt(16, 'lado') - 6, cd = wt(16, 'cadeira') - 4;
  if (f < vo) return (<Palco cam={[1130, 1300, zoom(f, 1.35), 1.2]} luz="tarde"><Rua luz="tarde" f={f} scroll={f * 22} /><LinhasVel f={f} x={1060} y={1500} h={KID} dir={-1} />
    <Lipe f={f} x={1080} y={1800} expr="preocupado" look={0.9} run={1} braco_e={0.6} braco_d={1.4} n={7} /><BoinaSolta x={1310} y={1400 + 14 * Math.sin(f * 0.5)} rot={10} s={0.95} /></Palco>);
  if (f < la) return (<Palco cam={[1300, 1250, zoom(f - vo, 1.45), 1.2]} luz="tarde"><Lago luz="tarde" f={f} /><VoDorme f={f} /><VaraLago f={f} x={1230} y={1500} px={960} py={1230} /><TextoPalco f={f} t="ZZZ" x={1480} y={850} de={vo + 6} size={110} rot={10} /></Palco>);
  return (<Palco cam={[lerp(1250, 1080, smooth(ramp(f, la, cd + 6))), 1350, lerp(1.35, 1.12, smooth(ramp(f, la, cd + 6))) * (1 + 0.0015 * (f - la)), 1.1]} luz="tarde"><Lago luz="tarde" f={f} /><VoDorme f={f} /><VaraLago f={f} x={1430} y={1500} px={1640} py={1230} />
    <CadeiraTras x={820} cor="#f4b63f" /><CadeiraFrente x={820} cor="#f4b63f" /><Balde x={540} y={1870} /></Palco>);
};

// 17: Com a testa descoberta. E o Lipe leu o papel.
const s17 = (f) => {
  const e = wt(17, 'E') - 4;
  if (f < e) return (<Palco cam={[lerp(1360, 1400, ramp(f, 0, 36)), lerp(1230, 1170, smooth(ramp(f, 0, 36))), lerp(1.6, 2.3, smooth(ramp(f, 0, 36))) * (1 + 0.001 * f), 1.6]} luz="tarde"><Lago luz="tarde" f={f} /><VoDorme f={f} brilho={ramp(f, 12, 30)} /></Palco>);
  return (<><Desf f={f} de={e} luz="tarde"><Lago luz="tarde" f={f} /></Desf><CloseLipe f={f} expr={f > wt(17, 'papel') ? 'choque' : 'curioso'} look={0.3 * Math.sin(f * 0.5)} s={0.88 * (1 + 0.0016 * (f - e))} n={7} /></>);
};

// 18: Era do dia em que ele nasceu. Tava escrito: Prometo estar sempre lá.
const PapelGrande = ({f, de, linhas, novo = false}) => (<g><rect x={0} y={0} width={2208} height={2208} fill={novo ? '#f7b267' : '#c98f5a'} /><circle cx={1104} cy={1000} r={1000} fill="url(#kBrilho)" opacity={0.75} />
  <g transform={`rotate(${-3 + 0.6 * Math.sin(f * 0.06)},1104,1000)`}><path d="M660,560 L1548,560 L1548,1320 L1440,1430 L660,1430 Z" fill={novo ? OURO : VELHO} stroke={INK} strokeWidth={15} strokeLinejoin="round" /><path d="M1548,1320 L1440,1320 L1440,1430 Z" fill={mul(novo ? OURO : VELHO, 0.78)} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    {!novo && <><circle cx={1400} cy={680} r={46} fill={mul(VELHO, 0.9)} /><circle cx={790} cy={1320} r={64} fill={mul(VELHO, 0.92)} /><path d="M660,980 L1548,1000" stroke={mul(VELHO, 0.86)} strokeWidth={8} /></>}
    {linhas.map(([t, q, y, s]) => f >= q && <text key={t} x={1104} y={y} textAnchor="middle" fontFamily="Comic" fontWeight="bold" fontSize={s * (1 + 0.08 * (1 - ramp(f, q, q + 6)))} fill={novo ? '#2b3a66' : '#5a3a20'}>{t}</text>)}</g></g>);
const s18 = (f) => {
  const ta = wt(18, 'Tava') - 4, pr = wt(18, 'Prometo') - 3, se = wt(18, 'estar') - 3, sp = wt(18, 'sempre') - 3;
  if (f < ta) { const p = {f, x: 1104, y: 1810, h: ADU, seed: 11}, gr = wt(18, 'ele') - 2;
    return (<Palco cam={[1104, 1130, zoom(f, 1.32), 1.2]} luz="tarde"><Quarto luz="dia" f={f} /><rect x={0} y={0} width={2208} height={2208} fill="#ffc98a" opacity={0.22} />
      <Pessoa {...p} {...AVO_NOVO} expr="sorriso" look={-0.3} gesto="abraco" lagrima={0.35} /><Bebe x={1120} y={1430} f={f} s={1.05} />
      {f >= gr && <NaCabeca {...p}><Papel y={-694} rot={-4} s={back(ramp(f, gr, gr + 8))} cor="#fff0b8" /></NaCabeca>}<Poeira f={f} x={1104} y={900} de={gr} r={300} n={20} /></Palco>); }
  return (<Palco cam={[1104, 1030, lerp(1.02, 1.16, smooth(ramp(f, ta, D(18)))) * (1 + 0.05 * pulse(f, sp, 14)), 1.0]} luz="tarde"><PapelGrande f={f} de={ta} linhas={[['PROMETO', pr, 790, 140], ['ESTAR', se, 985, 140], ['SEMPRE LÁ', sp, 1180, 132]]} /></Palco>);
};

// 19: A chuva no portão. A palma no oito a zero. Os cinco sábados.
const s19 = (f) => {
  const b = wt(19, 'A', 1) - 4, c = wt(19, 'Os') - 4;
  if (f < b) return (<Palco cam={[1060, 1080, zoom(f, 1.35), 1.2]} luz="tarde"><Escola luz="tarde" f={f} /><Portal /><Vo f={f} x={1150} y={1830} boina={false} expr="sorriso" look={-0.3} braco_e={1.2} braco_d={0.3} brilho={1} /><Capa x={880} y={1330} s={0.95} rot={5 * Math.sin(f * 0.12)} /><Chuva f={f} n={110} /></Palco>);
  if (f < c) return (<Palco cam={[1104, 1080, zoom(f - b, 1.5), 1.2]} luz="tarde"><Arquibancada f={f} /><Vo f={f} x={1104} y={1840} boina={false} expr="sorriso" look={0} braco_e={palma(f)} braco_d={palma(f)} brilho={1} /></Palco>);
  return (<Palco cam={[1104, 1130, zoom(f - c, 1.3) * (1 + 0.06 * pulse(f, wt(19, 'sabados') - 3, 12)), 1.1]} luz="tarde"><Casa luz="tarde" f={f} /><Vara x={890} y={1650} rot={-9} L={940} /><Vara x={1320} y={1650} rot={7} L={940} /><Vo f={f} x={1104} y={1830} boina={false} expr="sorriso" look={0} braco_e={0.95} braco_d={0.95} brilho={1} /></Palco>);
};

// 20: O papel nunca caiu porque essa promessa não acaba. O vô cumpria todo dia.
const s20 = (f) => {
  const es = wt(20, 'essa') - 4, o = wt(20, 'O', 1) - 4;
  const PT = <Papel y={-712} rot={-4} cor={VELHO} velho w={244} h={124} size={26} t={['PROMETO ESTAR', 'SEMPRE LÁ']} />;
  if (f < es) return (<Palco cam={[1100, 1250, zoom(f, 1.22), 1.15]} luz="tarde"><Lago luz="tarde" f={f} /><VoDorme f={f} brilho={1} /><CadeiraTras x={660} cor="#f4b63f" /><CadeiraFrente x={660} cor="#f4b63f" />
    <Lipe f={f} x={1010} y={1850} expr="preocupado" look={0.8} gesto="segura" n={7} lagrima={0.4} /><BoinaSolta x={1010} y={1560} s={0.8} /></Palco>);
  if (f < o) return (<><Desf f={f} de={es} luz="tarde"><Lago luz="tarde" f={f} /></Desf><CloseVo f={f} boina={false} blink expr="neutro" s={0.88} brilho={1} papel={PT} /></>);
  return (<><Desf f={f} de={o} luz="tarde"><Lago luz="tarde" f={f} /></Desf><CloseLipe f={f} expr={f > wt(20, 'todo') ? 'sorriso' : 'preocupado'} look={0.4} s={0.9} n={7} lagrima={(f / 45) % 1} /></>);
};

// 21: O Lipe sentou na cadeira vazia. E os papéis da testa dele caíram, um por um.
const LipeSenta = ({f, x = 820, n = 0, extra = null, children = null, ...p}) => (<Sentado x={x} id={`cl${x}`} cor="#f4b63f" calca={LIPE.calca} crianca f={f}><Lipe f={f} x={x} y={PEL} n={n} gesto="segura" extra={extra} {...p} />{children}</Sentado>);
const s21 = (f) => {
  const se = wt(21, 'sentou') - 4, e = wt(21, 'E') - 4, ca = wt(21, 'cairam') - 5;
  const cai = [0, 1, 2, 3, 4, 5, 6].map((i) => ca + i * 8);
  if (f < e) { const sent = f >= se + 6; return (<Palco cam={[1030, 1330, zoom(f, 1.08) * (1 + 0.06 * pulse(f, se + 6, 10)), 1.1]} luz="tarde"><Lago luz="tarde" f={f} /><VoDorme f={f} brilho={0.7} /><VaraLago f={f} x={1430} y={1500} px={1640} py={1230} />
    {sent ? <LipeSenta f={f} n={7} expr="preocupado" look={0.7} /> : <><CadeiraTras x={820} cor="#f4b63f" /><CadeiraFrente x={820} cor="#f4b63f" /><Lipe f={f} x={lerp(600, 760, ramp(f, 0, se + 6))} y={1860} expr="preocupado" look={0.8} walk={0.6} n={7} /></>}
    <Pufe f={f} x={820} y={1660} de={se + 6} r={180} /></Palco>); }
  return (<><Desf f={f} de={e} luz="tarde"><Lago luz="tarde" f={f} /></Desf><Close f={f} {...LIPE} s={0.88} expr={f > ca + 14 ? 'sorriso' : (f > ca ? 'choque' : 'neutro')} look={f > ca + 30 ? 0.5 : 0} lagrima={0.4} />
    <NoClose f={f} s={0.88}>{POS.slice(0, 7).map((q, i) => { const o = [6, 5, 2, 1, 4, 3, 0].indexOf(i), t = ramp(f, cai[o], cai[o] + 30), sd = i % 2 ? -1 : 1; return t >= 1 ? null : <Papel key={i} x={q[0] + sd * 130 * t + 30 * Math.sin(t * 9)} y={q[1] + 620 * t * t} rot={q[2] + sd * 160 * t} cor={CORES[i % 5]} />; })}</NoClose></>);
};

// 22: O vô abriu o olho: Você veio! E o Lipe: Desculpa a demora, vô.
const s22 = (f) => {
  const ab = wt(22, 'abriu') - 2, vc = wt(22, 'Voce') - 4, e = wt(22, 'E') - 4, de = wt(22, 'Desculpa') - 4;
  if (f < vc) return (<Palco cam={[1375, 1060, zoom(f, 1.8), 1.5]} luz="tarde"><Lago luz="tarde" f={f} /><VoDorme f={f} acorda={ab} expr={f >= ab ? 'curioso' : 'neutro'} look={-0.8} brilho={0.5} /></Palco>);
  if (f < e) return (<><Desf f={f} de={vc} luz="tarde"><Lago luz="tarde" f={f} /></Desf><CloseVo f={f} boina={false} expr="sorriso" look={-0.5} s={0.86} lagrima={0.35} boca={boca(22, f, 'Voce', 'veio')} /><Balao f={f} t="VOCÊ VEIO!" x={540} y={330} de={vc} size={84} /></>);
  if (f < de) return (<Palco cam={[1105, 1300, zoom(f - e, 1.2), 1.1]} luz="tarde"><Lago luz="tarde" f={f} /><VoDorme f={f} acorda={0} expr="sorriso" look={-0.8} /><LipeSenta f={f} expr="sorriso" look={0.8} /></Palco>);
  return (<><Desf f={f} de={de} luz="tarde"><Lago luz="tarde" f={f} /></Desf><Close f={f} {...LIPE} expr="sorriso" look={0.6} s={0.86} lagrima={0.6} boca={boca(22, f, 'Desculpa', 'demora')} /><Balao f={f} t="DESCULPA A DEMORA, VÔ." x={540} y={330} de={de} size={66} /></>);
};

// 23: Naquele dia, eles só pescaram uma bota. Foi o melhor sábado da vida dos dois.
const s23 = (f) => {
  const pe = wt(23, 'pescaram') - 4, bo = wt(23, 'bota') - 6, fo = wt(23, 'Foi') - 4;
  const t = easeOut(ramp(f, bo, bo + 10)), by = lerp(2060, 1560, t);
  if (f < fo) return (<Palco cam={[1105, f < pe ? 1330 : 1400, zoom(f, f < pe ? 1.1 : 1.13) * (1 + 0.07 * pulse(f, bo, 12)), 1.1]} luz="tarde"><Lago luz="tarde" f={f} />
    <VoDorme f={f} acorda={0} expr={f >= bo ? 'choque' : 'sorriso'} look={-0.7} gesto={f >= bo ? 'up' : 'segura'} /><LipeSenta f={f} expr={f >= bo ? 'choque' : 'curioso'} look={0.6} gesto={f >= pe ? 'aponta' : 'segura'} />
    <VaraLago f={f} x={1430} y={1500} px={1640} py={1230} /><VaraLago f={f} x={930} y={1560} px={1075} py={f >= pe ? 1330 + 20 * Math.sin(f * 0.9) : 1300} ay={f >= bo ? by - 180 : 2010} boia={f < bo} />
    {f >= bo && <Bota x={1060} y={by} s={1.05} rot={10 * Math.sin(f * 0.25)} />}<Pufe f={f} x={1060} y={1990} de={bo} r={240} /></Palco>);
  return (<Palco cam={[1105, 1300, zoom(f - fo, 1.18), 1.1]} luz="tarde"><Lago luz="tarde" f={f} /><VoDorme f={f} acorda={0} expr="sorriso" look={-0.6} gesto="comemora" boca={0.5 + 0.5 * Math.sin(f * 0.5)} /><LipeSenta f={f} expr="sorriso" look={0.6} gesto="comemora" boca={0.5 + 0.5 * Math.sin(f * 0.55 + 1)} />
    <Bota x={1075} y={1880} s={0.8} /><Poeira f={f} x={1075} y={1150} de={fo} r={460} n={30} /></Palco>);
};

// 24: Na volta, o Lipe sentiu uma coisa grudar na testa. O vô leu e começou a chorar.
const PapelNovo = ({f = 0, s = 1}) => <Papel y={-702} rot={-4} s={s} cor={OURO} w={100} h={88} />;
const s24 = (f) => {
  const se = wt(24, 'sentiu') - 4, gr = wt(24, 'grudar') - 2, o = wt(24, 'O', 1) - 4, le = wt(24, 'leu') - 2;
  if (f < se) return (<Palco cam={[1120, 1260, zoom(f, 1.15), 1.1]} luz="tarde"><Rua luz="tarde" f={f} scroll={f * 8} /><Vara x={1500} y={1640} rot={14} L={860} /><Vo f={f} x={1310} y={1800} expr="sorriso" look={-0.6} walk={0.6} braco_d={1} braco_e={1.0} />
    <Lipe f={f + 4} x={960} y={1810} expr="sorriso" look={0.7} walk={0.6} braco_d={1.2} braco_e={0.3} n={0} /></Palco>);
  if (f < o) { const t = easeOut(ramp(f, gr - 14, gr)); return (<><Desf f={f} de={se} luz="tarde"><Rua luz="tarde" f={f} /></Desf><Close f={f} {...LIPE} s={0.88} expr={f >= gr ? 'choque' : 'curioso'} look={0} />
    <NoClose f={f} s={0.88}>{f >= gr ? <PapelNovo s={1 + 0.2 * (1 - ramp(f, gr, gr + 6))} /> : f >= gr - 14 && <Papel x={lerp(240, 0, t)} y={lerp(-960, -702, t)} rot={lerp(220, -4, t)} cor={OURO} w={100} h={88} />}</NoClose></>); }
  return (<><Desf f={f} de={o} luz="tarde"><Rua luz="tarde" f={f} /></Desf><CloseVo f={f} expr={f >= wt(24, 'comecou') ? 'sorriso' : 'curioso'} look={f < le + 8 ? -0.5 + 0.8 * ramp(f, le - 6, le + 8) : -0.1} s={0.86 * (1 + 0.001 * (f - o))} lagrima={f >= wt(24, 'e') ? 0.2 + ((f / 40) % 0.8) : 0} /></>);
};

// 25: Tava escrito: Eu também.
const s25 = (f) => { const eu = wt(25, 'Eu') - 3, ta = wt(25, 'tambem') - 3;
  return (<Palco cam={[1104, 1030, lerp(1.0, 1.18, smooth(ramp(f, 0, D(25)))) * (1 + 0.06 * pulse(f, ta, 14)), 1.0]} luz="tarde"><PapelGrande f={f} de={0} novo linhas={[['EU', eu, 920, 220], ['TAMBÉM', ta, 1180, 168]]} />
    {[[720, 480], [1540, 520], [640, 1480]].map(([x, y], i) => <Brilho key={i} x={x} y={y} r={50 + 14 * Math.sin(f * 0.3 + i)} />)}</Palco>); };

// 26: E o Lipe pediu: Vô, me empresta a boina?
const s26 = (f) => {
  const vo = wt(26, 'Vo') - 4, bo = wt(26, 'boina') + 12;
  if (f < vo) return (<Palco cam={[1120, 1200, zoom(f, 1.35), 1.2]} luz="tarde"><Rua luz="tarde" f={f} /><Vo f={f} x={1330} y={1800} dy={0} expr="sorriso" look={-0.7} gesto="maos_peito" lagrima={0.4} /><Lipe f={f} x={900} y={1800} expr="curioso" look={0.8} gesto="segura" n={0} extra={<PapelNovo />} /></Palco>);
  if (f < bo) return (<><Desf f={f} de={vo} luz="tarde"><Rua luz="tarde" f={f} /></Desf><Close f={f} {...LIPE} expr="sorriso" look={0.7} s={0.86} boca={boca(26, f, 'Vo', 'boina')} /><NoClose f={f} s={0.86}><PapelNovo /></NoClose><Balao f={f} t="VÔ, ME EMPRESTA A BOINA?" x={540} y={330} de={vo} size={64} /></>);
  const t = easeOut(ramp(f, bo, bo + 8));
  return (<Palco cam={[1130, 1240, zoom(f - bo, 1.4) * (1 + 0.08 * pulse(f, bo + 7, 8)), 1.3]} luz="tarde"><Rua luz="tarde" f={f} /><Vo f={f} x={1330} y={1800} boina={false} expr="sorriso" look={-0.7} gesto="maos_peito" lagrima={0.4} />
    <Lipe f={f} x={930} y={1800} expr="sorriso" look={0.6} gesto="comemora" n={0} extra={<><PapelNovo /><BoinaG dy={lerp(-420, 34, t)} rot={lerp(-40, -5, t)} s={1.12} /></>} /><Poeira f={f} x={930} y={1150} de={bo + 7} r={260} n={18} /></Palco>);
};

// 27: Quem ama não promete muito. Aparece.
const s27 = (f) => (<>
  <Palco cam={[lerp(1080, 1105, smooth(ramp(f, 0, 200))), 985, 1.12 * (1 + 0.0005 * f), 1.05]} luz="tarde"><Lago luz="tarde" f={f} />
    <VoDorme f={f} acorda={0} expr="sorriso" look={-0.7} braco_e={-0.55} braco_d={lerp(-0.55, 2.6, smooth(ramp(f, 58, 68))) + (f > 68 ? 0.3 * Math.sin((f - 68) * 0.45) : 0)} brilho={0.6} /><LipeSenta f={f} expr="sorriso" look={0.7} extra={<><PapelNovo /><BoinaG dy={34} rot={-5} s={1.12} /></>} />
    <VaraLago f={f} x={1430} y={1500} px={1640} py={1230} /><VaraLago f={f} x={740} y={1560} px={560} py={1330} /><Bota x={1075} y={1880} s={0.8} /></Palco>
  <Moral f={f} de={4} size={88} linhas={['QUEM *AMA* NÃO', 'PROMETE MUITO.', ...(f >= wt(27, 'Aparece') - 3 ? ['*APARECE.*'] : [' '])]} />
</>);

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24, s25, s26, s27];
