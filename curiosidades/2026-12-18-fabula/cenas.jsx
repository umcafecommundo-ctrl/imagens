// Fábula "O menino de borracha" (18/12/2026) — original, com as MUDANÇAS DE 05/12 e de 13/12 (teste 13/12, 4º dos 7).
// Nesta cidade, criança cai e não sente dor. O pai do Lipe grita "Ai!" do nada e vive cheio de curativo.
// Reviravolta: a dor vai pra quem mais ama a criança. No fim, o pai martela o dedão e quem grita é o Lipe.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, Cozinha, MesaFrente, Quarto, Quintal, Rua, Escritorio, SalaAula, Ceu, Casas, Cabeca, GESTOS,
  Brilho, Poeira, Pufe, TextoPalco, LinhasVel, Explosao, BalaoPalco, LIPE, LIPE_PIJAMA, PAI, MAE, GENTE, KID, ADU, INK, mul,
  wt, boca, dur, lerp, ramp, smooth, easeOut, back, kick, pulse, camClose, rnd} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const DUDA = GENTE[4];
const Tela = ({children}) => (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>{children}</svg>);

// ---------------------------------------------------------------- curativo e dor
const Coracao = ({x = 0, y = 0, s = 1, cor = '#e0463a', sw = 6}) => (<path transform={`translate(${x},${y}) scale(${s})`} d="M0,40 C-80,-10 -50,-60 0,-25 C50,-60 80,-10 0,40 Z" fill={cor} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />);
const Curativo = ({x = 0, y = 0, rot = 0, s = 1, cor = '#ffe0b8'}) => (s <= 0.02 ? null : <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-62} y={-21} width={124} height={42} rx={21} fill={cor} stroke={INK} strokeWidth={7} /><rect x={-24} y={-20} width={48} height={40} fill="#fffdf6" stroke={INK} strokeWidth={4} />
  {[-46, 46].map((d) => [-7, 7].map((e) => <circle key={`${d}${e}`} cx={d} cy={e} r={3.4} fill={mul(cor, 0.72)} />))}<Coracao y={3} s={0.24} sw={0} /></g>);
/** a dor: estrelinha vermelha de pontas (azul = tristeza) */
const Dor = ({f = 0, x, y, s = 1, cor = '#f0483c'}) => { if (s <= 0.02) return null;
  const pts = (r0, r1) => Array.from({length: 18}, (_, i) => { const a = (Math.PI * i) / 9, r = i % 2 ? r1 : r0; return `${r * Math.cos(a)},${r * Math.sin(a)}`; }).join(' ');
  return (<g transform={`translate(${x},${y}) rotate(${f * 4}) scale(${s * (1 + 0.1 * Math.sin(f * 0.9))})`}><circle r={130} fill="url(#kBrilho)" opacity={0.6} /><polygon points={pts(84, 46)} fill={cor} stroke={INK} strokeWidth={9} strokeLinejoin="round" /><polygon points={pts(44, 25)} fill="#ffe14d" /></g>); };
const Grito = ({f, de, x, y, size = 190, r = 250, t = 'AI!'}) => (<g><Explosao f={f} x={x} y={y} de={de} r={r} cor="#ffd640" /><TextoPalco f={f} t={t} x={x} y={y} de={de} size={size} rot={-6} cor="#ff5a48" contorno="#ffffff" /></g>);
const Estrelas = ({x, y, f, n = 5, r = 150}) => (<g>{Array.from({length: n}, (_, i) => { const a = f * 0.16 + i * (6.283 / n); return <Brilho key={i} x={x + r * Math.cos(a)} y={y + r * 0.35 * Math.sin(a)} r={34} cor="#ffe14d" />; })}</g>);

// ---------------------------------------------------------------- boneco com coisas grudadas (mesmo transform da Pessoa)
const NaCabeca = ({f = 0, x, y, h = 1000, seed = 2, flip = false, tilt = null, walk = 0, run = null, squash = 1, children}) => {
  const corre = run !== null && run !== false, anda = walk || (corre ? 1 : 0), fase = corre ? f * 0.55 : f * 0.32, s = h / 760;
  const bob = anda ? Math.abs(Math.sin(fase)) * 16 : 3 * Math.sin(f * 0.11 + seed), tl = tilt === null ? 1.2 * Math.sin(f * 0.045 + seed) : tilt;
  return (<g transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1) translate(0,${-bob}) rotate(${tl}) scale(${s * (2 - squash)},${s * squash})`}>{children}</g>); };
const angs = ({f = 0, gesto = null, braco_e = null, braco_d = null}) => { const a = (GESTOS[gesto] || GESTOS.caido)(f); return [braco_e === null ? a[0] : braco_e, braco_d === null ? a[1] : braco_d]; };
const NoBraco = ({lado = 1, ang, children}) => <g transform={`translate(${lado * 140},-400) rotate(${lado * -ang * 57.3})`}>{children}</g>;
const ROSTO = {testa: [10, -668, 10], bochecha: [100, -518, -28], nariz: [0, -532, 4], queixo: [0, -436, -4]};
const CurRosto = ({lista, f = 999, pops = {}}) => lista.filter((k) => ROSTO[k]).map((k) => { const [x, y, r] = ROSTO[k]; return <Curativo key={k} x={x} y={y} rot={r} s={(k === 'nariz' ? 0.7 : 0.95) * (pops[k] !== undefined ? back(ramp(f, pops[k], pops[k] + 7)) : 1)} />; });
const Boneco = ({cur = [], pops = {}, extra = null, antes = null, maoD = null, maoE = null, h = ADU, seed = 5, ...p}) => { const [ae, ad] = angs(p), q = {h, seed, ...p};
  const k = (n) => (pops[n] !== undefined ? back(ramp(p.f, pops[n], pops[n] + 7)) : 1);
  return (<g>{antes && <NaCabeca {...q}>{antes}</NaCabeca>}<Pessoa {...q} /><NaCabeca {...q}>
    {cur.includes('joelho') && <Curativo x={-47} y={-100} rot={-12} s={0.6 * k('joelho')} />}{cur.includes('joelho2') && <Curativo x={47} y={-84} rot={14} s={0.6 * k('joelho2')} />}
    <NoBraco lado={-1} ang={ae}>{cur.includes('cotovelo2') && <Curativo y={92} rot={70} s={0.6} />}{maoE}</NoBraco><NoBraco lado={1} ang={ad}>{cur.includes('cotovelo') && <Curativo y={92} rot={-70} s={0.6 * k('cotovelo')} />}{maoD}</NoBraco>
    <CurRosto lista={cur} f={p.f} pops={pops} />{extra}</NaCabeca></g>); };
const Pai = ({cur = ['joelho', 'cotovelo', 'testa', 'bochecha'], ...p}) => <Boneco cur={cur} {...PAI} {...p} />;
const Lipe = (p) => <Boneco h={KID} seed={2} {...LIPE} {...p} />;
/** gira o boneco em volta dos pés (tombo) e mantém no chão */
const Gira = ({x, y, ang, sobe = 118, children}) => <g transform={`translate(0,${-sobe * Math.abs(Math.sin((ang * Math.PI) / 180))}) rotate(${ang},${x},${y})`}>{children}</g>;
const NoClose = ({f, s = 1, dx = 0, shake = 0, children}) => { const k = 2.75 * s;
  return (<Tela><g transform={`translate(${540 + dx + shake * 8 * Math.sin(f * 2.3)},${1152 + 6 * Math.sin(f * 0.11) + 575 * k}) scale(${k})`}>{children}</g></Tela>); };
const ClosePai = ({f, s = 0.84, shake = 0, cur = ['testa', 'bochecha'], pops, extra = null, ...p}) => (<><Close f={f} {...PAI} s={s} shake={shake} {...p} /><NoClose f={f} s={s} shake={shake}><CurRosto lista={cur} f={f} pops={pops} />{extra}</NoClose></>);
const CloseLipe = ({f, s = 0.88, shake = 0, extra = null, ...p}) => (<><Close f={f} {...LIPE} s={s} shake={shake} {...p} />{extra && <NoClose f={f} s={s} shake={shake}>{extra}</NoClose>}</>);
const Desf = ({f, de = 0, luz = 'vivo', children, z0 = 1.2}) => (<Palco cam={[1104, 1150, camClose(f, z0, 1.0, de), 1.0]} luz={luz} desfoque={14}>{children}</Palco>);

// ---------------------------------------------------------------- objetos e cenários
const Skate = ({x, y, rot = 0, s = 1, f = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>{[-95, 95].map((d) => <g key={d}><rect x={d - 12} y={-44} width={24} height={20} fill="#9aa0ae" stroke={INK} strokeWidth={6} /><circle cx={d} cy={-18} r={23} fill="#fff6e2" stroke={INK} strokeWidth={8} /><circle cx={d + 8 * Math.cos(f)} cy={-18 + 8 * Math.sin(f)} r={5} fill={INK} /></g>)}
  <path d="M-190,-84 Q-170,-52 -130,-50 L130,-50 Q170,-52 190,-84" stroke={INK} strokeWidth={36} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M-190,-84 Q-170,-52 -130,-50 L130,-50 Q170,-52 190,-84" stroke="#e0463a" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>);
const Roda = ({x, y, r, f}) => (<g><circle cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth={28} /><circle cx={x} cy={y} r={r} fill="none" stroke="#5a6274" strokeWidth={12} />{[0, 1, 2, 3].map((i) => { const a = f * 0.3 + (i * Math.PI) / 4; return <line key={i} x1={x - r * Math.cos(a)} y1={y - r * Math.sin(a)} x2={x + r * Math.cos(a)} y2={y + r * Math.sin(a)} stroke="#c9ccd4" strokeWidth={5} />; })}<circle cx={x} cy={y} r={14} fill="#ffd640" stroke={INK} strokeWidth={6} /></g>);
const Bicicleta = ({x, y, rot = 0, f = 0, s = 1}) => { const q = 'M-170,-110 L-50,-290 L110,-290 L-10,-110 Z M-50,-290 L-10,-110 M110,-290 L170,-110'; return (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><Roda x={-170} y={-110} r={106} f={f} /><Roda x={170} y={-110} r={106} f={f} />
  <path d={q} stroke={INK} strokeWidth={34} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={q} stroke="#3aa05a" strokeWidth={18} fill="none" strokeLinejoin="round" strokeLinecap="round" />
  <path d="M110,-290 L96,-370 L30,-390" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M-50,-290 L-60,-330" stroke={INK} strokeWidth={20} /><rect x={-120} y={-356} width={110} height={34} rx={17} fill="#3a3f52" stroke={INK} strokeWidth={8} /></g>); };
const Balanco = ({x, y, ang}) => (<g><path d={`M${x - 330},${y} L${x - 220},${y - 980} M${x + 330},${y} L${x + 220},${y - 980} M${x - 270},${y - 980} L${x + 270},${y - 980}`} stroke={INK} strokeWidth={46} strokeLinecap="round" /><path d={`M${x - 330},${y} L${x - 220},${y - 980} M${x + 330},${y} L${x + 220},${y - 980} M${x - 270},${y - 980} L${x + 270},${y - 980}`} stroke="#e08a3a" strokeWidth={28} strokeLinecap="round" />
  <g transform={`rotate(${ang},${x},${y - 980})`}><path d={`M${x - 90},${y - 970} V${y - 270} M${x + 90},${y - 970} V${y - 270}`} stroke={INK} strokeWidth={12} /><rect x={x - 130} y={y - 285} width={260} height={40} rx={14} fill="#4d79b3" stroke={INK} strokeWidth={9} /></g></g>);
/** cama vista de frente; quem = cores (dormindo com o lençol até o pescoço); levanta 0..1 senta */
const Cama = ({f, x = 1104, quem = null, levanta = 0, cor = '#5f8fd0', expr = 'neutro', cur = [], blink = true, children}) => (<g>
  <rect x={x - 430} y={760} width={860} height={860} rx={50} fill="#8a5a32" stroke={INK} strokeWidth={11} /><rect x={x - 370} y={830} width={740} height={300} rx={30} fill="#a8723f" stroke={INK} strokeWidth={7} />
  <rect x={x - 270} y={1010} width={540} height={230} rx={80} fill="#ffffff" stroke={INK} strokeWidth={10} />
  {quem && <Boneco f={f} x={x} y={1960 - 190 * levanta} {...quem} h={ADU} expr={expr} blink={blink} cur={cur} gesto={levanta > 0.4 ? 'up' : 'caido'} sombra={false} look={0} />}
  <path d={`M${x - 400},${1400} Q${x},${1340 - 10 * Math.sin(f * 0.08)} ${x + 400},1400 L${x + 420},2300 L${x - 420},2300 Z`} fill={cor} stroke={INK} strokeWidth={11} /><path d={`M${x - 402},1400 Q${x},1340 ${x + 402},1400 L${x + 404},1490 Q${x},1430 ${x - 404},1490 Z`} fill="#fff6e2" stroke={INK} strokeWidth={9} />
  {[-220, 20, 240].map((d, i) => <circle key={d} cx={x + d} cy={1640 + (i % 2) * 130} r={44} fill={mul(cor, 1.25)} />)}{children}</g>);
const Padaria = ({f}) => (<g><rect x={0} y={0} width={2208} height={1560} fill="#ffe2b0" />{Array.from({length: 12}, (_, i) => <rect key={i} x={i * 190} y={0} width={95} height={1560} fill="#ffd89a" />)}<rect x={0} y={1560} width={2208} height={648} fill="#d98a5a" /><line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} />
  <rect x={720} y={270} width={780} height={150} rx={30} fill="#c0453a" stroke={INK} strokeWidth={10} /><text x={1110} y={382} textAnchor="middle" fontFamily="Archivo" fontSize={96} fill="#fff6e2">PADARIA</text>
  {[620, 800].map((y, j) => <g key={y}><rect x={420} y={y} width={1400} height={30} fill="#8a5a32" stroke={INK} strokeWidth={8} />{Array.from({length: 8}, (_, i) => <g key={i}><ellipse cx={510 + i * 172} cy={y - 34} rx={72} ry={38} fill={(i + j) % 2 ? '#e0a050' : '#d08a3c'} stroke={INK} strokeWidth={7} /><path d={`M${480 + i * 172},${y - 50} l20,26 M${515 + i * 172},${y - 54} l20,28`} stroke="#fff0c8" strokeWidth={7} strokeLinecap="round" /></g>)}</g>)}</g>);
const Pao = ({x, y, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot})`}><ellipse rx={150} ry={42} fill="#e0a050" stroke={INK} strokeWidth={9} />{[-70, -15, 40].map((d) => <path key={d} d={`M${d},-26 l30,44`} stroke="#fff0c8" strokeWidth={9} strokeLinecap="round" />)}</g>);
const Arvorezinhas = () => [100, 500, 1800, 2100].map((x, i) => <circle key={x} cx={x} cy={1330} r={150 - (i % 2) * 30} fill="#4f9a4a" stroke={INK} strokeWidth={8} />);
const Pista = ({f = 0, luz = 'dia', faixa = true, scroll = 0}) => (<g><Ceu luz={luz} f={f} /><Casas luz={luz} f={f} scroll={scroll * 0.4} /><Arvorezinhas />
  {faixa && <g><path d="M380,1480 V560 M1830,1480 V560" stroke={INK} strokeWidth={40} /><path d="M380,1480 V560 M1830,1480 V560" stroke="#fff6e2" strokeWidth={22} /><path d="M350,560 H1860 V780 H350 Z" fill="#e0463a" stroke={INK} strokeWidth={11} /><text x={1104} y={710} textAnchor="middle" fontFamily="Archivo" fontSize={100} fill="#fff6e2">CAMPEONATO</text></g>}
  <rect x={-20} y={1440} width={2250} height={790} fill="#b9c0cf" stroke={INK} strokeWidth={9} /><path d="M-20,1440 L-20,1200 Q200,1440 520,1600 L-20,1600 Z" fill="#8f9ab4" stroke={INK} strokeWidth={10} /><path d="M2228,1440 L2228,1200 Q2008,1440 1688,1600 L2228,1600 Z" fill="#8f9ab4" stroke={INK} strokeWidth={10} />
  {Array.from({length: 9}, (_, i) => { const x = ((i * 300 - scroll) % 2700 + 2700) % 2700 - 200; return <rect key={i} x={x} y={1950} width={150} height={20} rx={8} fill="#f4c84a" />; })}</g>);
const Plateia = ({f, rindo = false, susto = false}) => (<g><Ceu luz="dia" f={f} />{[0, 1, 2].map((i) => <g key={i}><rect x={-20} y={940 + i * 300} width={2250} height={190} fill={i % 2 ? '#e08a3a' : '#4d9fc0'} stroke={INK} strokeWidth={8} />
  {Array.from({length: 7}, (_, k) => { const g = GENTE[(k * 2 + i) % 5], x = 190 + k * 300 + (i % 2) * 120, p = {f: f + k * 7 + i * 3, x, y: 1270 + i * 300, h: 760, seed: k + i * 7 + 20}; if (i === 1 && Math.abs(x - 1104) < 260) return null; const lado = x < 1104 ? 1 : -1;
    return <Pessoa key={k} {...p} {...g} expr={rindo ? 'sorriso' : (susto ? 'curioso' : 'sorriso')} look={rindo || susto ? lado * 0.9 : 0} boca={rindo ? 0.4 + 0.6 * Math.abs(Math.sin(f * 0.5 + k)) : 0} gesto={rindo ? (k % 2 ? 'maos_peito' : 'ombros') : 'segura'} sombra={false} />; })}
  <rect x={-20} y={1130 + i * 300} width={2250} height={110} fill="#8f8a94" stroke={INK} strokeWidth={6} /></g>)}</g>);
const PlateiaFrente = () => (<g><rect x={-20} y={1840} width={2250} height={400} fill="#3f6fa8" stroke={INK} strokeWidth={10} /><path d="M-20,1900 H2230" stroke="#ffd640" strokeWidth={16} /></g>);
const Ladrilho = ({noite = false}) => (<g><rect x={0} y={0} width={2208} height={1700} fill={noite ? '#a8d4dc' : '#bfe6ea'} />{Array.from({length: 15}, (_, i) => <g key={i}><line x1={i * 160} y1={0} x2={i * 160} y2={1700} stroke="#8fc2cc" strokeWidth={8} /><line x1={0} y1={i * 130} x2={2208} y2={i * 130} stroke="#8fc2cc" strokeWidth={8} /></g>)}
  <rect x={0} y={1690} width={2208} height={520} fill="#7fa8b8" /><line x1={0} y1={1690} x2={2208} y2={1690} stroke={INK} strokeWidth={9} /></g>);
const Banheiro = ({f, armario = true}) => (<g><Ladrilho noite /><circle cx={1104} cy={520} r={620} fill="url(#kLuzAmarela)" /><circle cx={1104} cy={380} r={60} fill="#fff3b8" stroke={INK} strokeWidth={9} />
  {armario && <g><rect x={1420} y={680} width={360} height={440} rx={20} fill="#fff6e2" stroke={INK} strokeWidth={11} /><rect x={1450} y={710} width={300} height={380} rx={10} fill="#d6f0fb" stroke={INK} strokeWidth={7} /><path d="M1480,800 l90,-70 M1480,880 l170,-140" stroke="#fff" strokeWidth={14} strokeLinecap="round" /></g>}
  <rect x={480} y={1470} width={1250} height={330} rx={90} fill="#ffffff" stroke={INK} strokeWidth={11} /><rect x={440} y={1440} width={1330} height={74} rx={36} fill="#f2f6fa" stroke={INK} strokeWidth={10} />{[620, 1590].map((x) => <path key={x} d={`M${x - 40},1800 q40,70 80,0`} fill="#e8b93c" stroke={INK} strokeWidth={9} />)}</g>);
/** Pai sentado na beira (assento y = seat): pernas desenhadas por cima */
const Sentado = ({x, seat, id, calca, kid = false, f = 0, joelho = 0, children}) => { const d0 = kid ? 46 : 66, w = kid ? 56 : 80, b = seat + (kid ? 190 : 260);
  return (<g><clipPath id={id}><rect x={x - 1200} y={-300} width={2400} height={seat + 310} /></clipPath><g clipPath={`url(#${id})`}>{children}</g>
    {[-1, 1].map((k) => <g key={k} transform={kid ? `rotate(${8 * Math.sin(f * 0.14 + k)},${x + k * d0},${seat})` : undefined}><rect x={x + k * d0 - w / 2} y={seat - 30} width={w} height={b - seat + 30} rx={28} fill={calca} stroke={INK} strokeWidth={10} /><ellipse cx={x + k * d0 + k * 12} cy={b} rx={w * 0.86} ry={w * 0.4} fill="#2a2330" stroke={INK} strokeWidth={10} /></g>)}
    {joelho > 0 && <Curativo x={x - 66} y={seat + 78} rot={-12} s={0.95 * joelho} />}</g>); };
const SEAT = 1450;
const PaiBanho = ({f, x = 1000, joelho = 1, ...p}) => (<Sentado x={x} seat={SEAT} id={`pb${x}`} calca={PAI.calca} f={f} joelho={joelho}><Pai f={f} x={x} y={SEAT + 0.28 * ADU} sombra={false} {...p} /></Sentado>);
const Cebola = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}><path d="M0,-92 Q-10,-130 -34,-150 M0,-92 Q8,-136 30,-146" stroke="#7a9a3a" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M0,-96 Q30,-64 80,-40 Q116,20 60,66 Q0,96 -60,66 Q-116,20 -80,-40 Q-30,-64 0,-96 Z" fill="#c77ab0" stroke={INK} strokeWidth={10} strokeLinejoin="round" /><path d="M-6,-70 Q-60,-10 -30,66 M8,-70 Q60,-6 34,64 M0,-70 V74" stroke="#9a4f86" strokeWidth={7} fill="none" /></g>);
const Pizza = ({x, y, s = 1, f = 0}) => (<g transform={`translate(${x},${y}) scale(${s})`}><rect x={-560} y={-440} width={1120} height={920} rx={30} fill="#e8d2a8" stroke={INK} strokeWidth={14} /><rect x={-500} y={-390} width={1000} height={820} rx={20} fill="#f6e6c4" stroke={INK} strokeWidth={7} />
  <circle r={370} fill="#d08a3c" stroke={INK} strokeWidth={14} /><circle r={318} fill="#ffd25a" stroke="#e8a83a" strokeWidth={12} />{[0, 1, 2, 3].map((i) => { const a = (i * Math.PI) / 4; return <line key={i} x1={-330 * Math.cos(a)} y1={-330 * Math.sin(a)} x2={330 * Math.cos(a)} y2={330 * Math.sin(a)} stroke="#c9822e" strokeWidth={8} />; })}
  {Array.from({length: 12}, (_, i) => { const a = i * 2.4, r = 90 + (i * 53) % 190; return <ellipse key={i} cx={r * Math.cos(a)} cy={r * Math.sin(a)} rx={30} ry={22} fill="#fff0b0" />; })}
  {[-180, 0, 180].map((d, i) => <path key={d} d={`M${d},${-300 - 30 * Math.sin(f * 0.1 + i)} q30,-50 0,-100 q-30,-50 0,-100`} stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" opacity={0.7} />)}</g>);
const Capacete = () => (<g><path d="M-166,-604 C-176,-800 176,-800 166,-604 Q0,-660 -166,-604 Z" fill="#37a06a" stroke={INK} strokeWidth={10} strokeLinejoin="round" /><path d="M-60,-752 Q-76,-690 -70,-634 M60,-752 Q76,-690 70,-634" stroke="#fff6e2" strokeWidth={16} fill="none" strokeLinecap="round" /><path d="M-150,-600 Q-140,-460 0,-426 Q140,-460 150,-600" stroke="#2a3f6a" strokeWidth={12} fill="none" /></g>);
const Almofada = ({x = 0, y = -290, w = 330, h = 250, cor = '#ffffff'}) => (<g><path d={`M${x - w / 2},${y - h / 2} Q${x},${y - h / 2 + 24} ${x + w / 2},${y - h / 2} Q${x + w / 2 - 22},${y} ${x + w / 2},${y + h / 2} Q${x},${y + h / 2 - 24} ${x - w / 2},${y + h / 2} Q${x - w / 2 + 22},${y} ${x - w / 2},${y - h / 2} Z`} fill={cor} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  {[-0.25, 0, 0.25].map((k) => <path key={k} d={`M${x + w * k},${y - h / 2 + 26} V${y + h / 2 - 26}`} stroke="#8fc0e8" strokeWidth={14} />)}</g>);
const Martelo = ({x = 0, y = 0, rot = 0, s = 1}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><rect x={-17} y={-280} width={34} height={320} rx={14} fill="#d9a05b" stroke={INK} strokeWidth={9} /><path d="M-100,-340 H70 Q110,-340 130,-300 L60,-268 H-100 Z" fill="#8f98a8" stroke={INK} strokeWidth={10} strokeLinejoin="round" /></g>);
/** dedão vermelho latejando (na mão do boneco: y = 205) */
const Dedao = ({f, s = 1, cur = false}) => (<g transform={`translate(0,232) scale(${s * (1 + 0.14 * Math.sin(f * 0.7))})`}><path d="M-30,0 Q-40,74 0,82 Q40,74 30,0 Z" fill="#f0483c" stroke={INK} strokeWidth={9} /><path d="M-12,52 Q0,66 14,52" stroke="#ffc0b8" strokeWidth={9} fill="none" strokeLinecap="round" />{cur && <Curativo y={34} s={0.72} />}</g>);
const Haha = ({f, lista, size = 110}) => lista.map(([x, y, r], i) => <TextoPalco key={i} f={f} t="HAHA" x={x + 8 * Math.sin(f * 0.7 + i)} y={y - 14 * Math.abs(Math.sin(f * 0.4 + i))} de={i * 5} size={size} rot={r} cor={['#ffd640', '#ffffff', '#8fe0ff'][i % 3]} />);
/** Lipe caído, com a dor saindo da parte que bateu */
const Caido = ({f, x, y, ang = 84, parte = null, de = 0, cores = LIPE, expr = 'sorriso', ...p}) => { const k = back(ramp(f, de, de + 7)), o = parte === 'joelho' ? [-47, -98] : [0, -428];
  return (<Gira x={x} y={y} ang={ang}><Boneco h={KID} seed={2} {...cores} f={f} x={x} y={y} expr={expr} tilt={0} sombra={false} braco_e={0.7} braco_d={1.7} {...p}
    maoD={parte === 'cotovelo' && f >= de ? <Dor f={f} x={0} y={96} s={0.9 * k} /> : null} extra={parte && parte !== 'cotovelo' && f >= de ? <Dor f={f} x={o[0]} y={o[1]} s={0.9 * k} /> : null} /></Gira>); };

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, criança cai e não sente dor nenhuma.
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1100, 1.06 + 0.002 * f, 1.0, -5]} luz="vivo" desfoque={14}><Rua luz="dia" f={f} /></Palco>
    <div style={{position: 'absolute', inset: 0, transform: `rotate(${-6 + 2 * Math.sin(f * 0.3)}deg) scale(1.16)`, transformOrigin: '50% 62%'}}><CloseLipe f={f} expr="sorriso" look={0} blink={false} boca={0.75 + 0.25 * Math.sin(f * 0.5)} s={0.76 + 0.0014 * f} extra={<Estrelas x={0} y={-760} f={f} n={6} r={180} />} /></div>
    <Texto f={f} linhas={['NESTA CIDADE,', '*CRIANÇA* CAI E', 'NÃO SENTE *DOR*']} y={150} size={100} stagger={0} de={-8} />
  </>);
  const cai = Math.max(CAPA + 2, wt(0, 'cai') + 2), se = wt(0, 'sente') + 4, t = easeOut(ramp(f, CAPA - 4, cai)), up = back(ramp(f, se, se + 10));
  const ang = f < se ? 88 * easeOut(ramp(f, cai - 3, cai + 5)) : 88 * (1 - up), x = lerp(640, 770, t);
  return (<Palco cam={[1104 + kick(f, cai + 4, 16), 1290 + kick(f, cai + 4, 22), zoom(f - CAPA, 1.3) * (1 + 0.07 * pulse(f, se, 12)), 1.15, kick(f, cai + 4, 2.5)]} luz="vivo"><Rua luz="dia" f={f} />
    <path d="M930,1822 q10,-70 70,-64 q70,4 60,64 Z" fill="#8f98a8" stroke={INK} strokeWidth={9} />
    <Pessoa f={f + 9} x={1400} y={1740} h={KID} {...GENTE[1]} seed={31} expr="sorriso" look={-0.9} gesto="comemora" />
    <Gira x={x} y={1810} ang={ang}><Boneco f={f} x={x} y={1810} h={KID} {...DUDA} seed={51} expr="sorriso" look={0.4} gesto="comemora" boca={f > se ? 0.6 : 0} sombra={false} /></Gira>
    <Pufe f={f} x={1080} y={1800} de={cai + 3} r={200} />{f >= cai + 3 && f < se + 6 && <TextoPalco f={f} t="PLOFT!" x={1030} y={1150} de={cai + 3} size={130} cor="#ffd640" />}
    {f >= se + 6 && <TextoPalco f={f} t="DE NOVO!" x={1010} y={960} de={se + 6} size={110} cor="#ffffff" />}</Palco>);
};

// 1: E o Lipe se gabava: Eu já caí da bicicleta, do balanço e da cama! Da cama, eu nem acordei!
const s1 = (f) => {
  const bi = wt(1, 'da') - 2, ba = wt(1, 'do') - 3, ca = wt(1, 'da', 1) - 2, nem = wt(1, 'Da', 2) - 3, B = boca(1, f, 'Eu', 'acordei');
  if (f < bi) return (<Palco cam={[1104, 1280, zoom(f, 1.6) * (1 + 0.08 * pulse(f, wt(1, 'Eu') - 3, 12)), 1.3]} luz="vivo"><Quintal luz="dia" f={f} /><Lipe f={f} x={1104} y={1810} expr="sorriso" look={0} gesto={f < wt(1, 'Eu') - 3 ? 'cintura' : 'punho'} boca={B} /></Palco>);
  if (f < ba) { const h = bi + 9, t = easeOut(ramp(f, bi, h + 4)); return (<Palco cam={[1104, 1300 + kick(f, h, 22), zoom(f - bi, 1.25), 1.15, kick(f, h, 3)]} luz="vivo"><Rua luz="dia" f={f} /><Bicicleta x={lerp(1100, 1180, t)} y={1770} rot={-18 * t} f={f} />
    <Caido f={f} x={lerp(1250, 1480, t)} y={1810 - 260 * Math.sin(Math.PI * t)} ang={-110 * t + 20} expr="sorriso" boca={B} /><Pufe f={f} x={1050} y={1800} de={h} r={200} /><TextoPalco f={f} t="POU!" x={1180} y={1180} de={h} size={150} cor="#ffd640" /></Palco>); }
  if (f < ca) { const t = ramp(f, ba, ca); return (<Palco cam={[1104, 1180, zoom(f - ba, 1.12), 1.1]} luz="vivo"><Quintal luz="dia" f={f} /><Balanco x={930} y={1860} ang={-46 * Math.cos(t * 5)} />
    <Gira x={1260} y={1200} ang={-40 + 75 * t} sobe={0}><Lipe f={f} x={lerp(1080, 1300, t)} y={1480 - 260 * Math.sin(t * 2.4)} expr="choque" boca={B} gesto="comemora" sombra={false} tilt={0} /></Gira><LinhasVel f={f} x={1150} y={1500} h={700} dir={-1} /></Palco>); }
  if (f < nem) { const h = wt(1, 'cama') + 8, t = ramp(f, ca, h); return (<Palco cam={[1480, 1380 + kick(f, h, 22), zoom(f - ca, 1.4), 1.2, kick(f, h, 3)]} luz="noite_fab"><Quarto luz="noite" f={f} />
    <Gira x={1200} y={lerp(1400, 1830, t * t)} ang={lerp(60, 92, t)} sobe={110}><Boneco h={KID} seed={2} {...LIPE_PIJAMA} f={f} x={1200} y={lerp(1400, 1830, t * t)} expr="neutro" blink sombra={false} tilt={0} /></Gira><Pufe f={f} x={1480} y={1800} de={h} r={220} /><TextoPalco f={f} t="TUM!" x={1480} y={1010} de={h} size={150} cor="#ffd640" /></Palco>); }
  return (<Palco cam={[1530, 1560, zoom(f - nem, 1.45), 1.3, -2]} luz="noite_fab"><Quarto luz="noite" f={f} /><Gira x={1190} y={1850} ang={90} sobe={110}><Boneco h={KID} seed={2} {...LIPE_PIJAMA} f={f} x={1190} y={1850} expr="sorriso" blink sombra={false} tilt={0} boca={0.35 + 0.3 * Math.sin(f * 0.15)} /></Gira>
    <TextoPalco f={f} t="Z" x={1730} y={1480 - 10 * Math.sin(f * 0.1)} de={nem} size={110} cor="#8fd0ff" /><TextoPalco f={f} t="Z" x={1800} y={1370} de={nem + 6} size={90} cor="#8fd0ff" /><TextoPalco f={f} t="Z" x={1850} y={1270} de={nem + 12} size={70} cor="#8fd0ff" /></Palco>);
};

// 2: Ninguém sabia pra onde a dor ia. E ninguém perguntava.
const s2 = (f) => {
  const dor = wt(2, 'dor') - 6, ia = wt(2, 'ia') - 3, e = wt(2, 'E') - 3;
  if (f < e) { const t = ramp(f, ia, e + 6); return (<Palco cam={[lerp(1080, 1200, t), lerp(1330, 1090, smooth(ramp(f, ia - 6, e))), lerp(1.55, 1.1, smooth(ramp(f, ia - 8, e))), 1.1]} luz="vivo"><Rua luz="dia" f={f} />
    <Lipe f={f} x={960} y={1810} expr={f > dor ? 'curioso' : 'neutro'} look={f > ia ? 0.9 : 0.3} gesto={f > ia ? 'aponta' : 'segura'} />{f >= dor && <Dor f={f} x={lerp(1080, 1640, t * t) + 30 * Math.sin(f * 0.5)} y={lerp(1690, 560, smooth(t))} s={1.0 * back(ramp(f, dor, dor + 7)) * (1 - 0.5 * t)} />}</Palco>); }
  return (<Palco cam={[1104, 1180, zoom(f - e, 1.28), 1.15]} luz="vivo"><Rua luz="dia" f={f} scroll={300} />{[[800, 0], [1120, 2], [1440, 3]].map(([x, g], i) => <Pessoa key={i} f={f + i * 6} x={x} y={1800 + (i % 2) * 20} h={ADU} {...GENTE[g]} seed={11 + i} expr={['neutro', 'curioso', 'desconfiado'][i]} look={[0.6, -0.5, -0.8][i]} gesto="ombros" braco_e={0.8 + 0.2 * Math.sin(f * 0.25 + i)} braco_d={0.8 + 0.2 * Math.sin(f * 0.25 + i)} />)}<TextoPalco f={f} t="???" x={1120} y={740} de={e + 4} size={170} cor="#ffffff" /></Palco>);
};

// 3: Já o pai do Lipe vivia cheio de curativo. Era o homem mais desastrado da cidade.
const s3 = (f) => {
  const vi = wt(3, 'vivia') - 3, era = wt(3, 'Era') - 3, de = wt(3, 'desastrado'), P = {bochecha: wt(3, 'cheio') - 3, nariz: wt(3, 'de') - 1, queixo: wt(3, 'curativo') + 2, testa: vi};
  if (f < vi) return (<><Palco cam={[1104, 1180, zoom(f, 1.3), 1.2]} luz="vivo"><Rua luz="dia" f={f} scroll={f * 4} /><Pai f={f} x={1104} y={1800} expr="sorriso" look={0.2} gesto="acena" cur={['joelho', 'joelho2', 'cotovelo', 'cotovelo2', 'testa', 'bochecha']} /></Palco><Selo f={f} t="O PAI DO LIPE" y={330} de={4} size={78} cor="#4d79b3" /></>);
  if (f < era) return (<><Desf f={f} de={vi}><Rua luz="dia" f={f} /></Desf><ClosePai f={f} expr="sorriso" look={0.5 * Math.sin(f * 0.15)} cur={['testa', 'bochecha', 'nariz', 'queixo']} pops={P} /></>);
  const h = de + 6, t = easeOut(ramp(f, de - 4, h + 2)), x = lerp(640, 800, ramp(f, era, h)); return (<Palco cam={[1120, 1200 + kick(f, h, 22), zoom(f - era, 1.12), 1.15, kick(f, h, 3)]} luz="vivo"><Rua luz="dia" f={f} scroll={Math.min(f, h) * 6} />
    <Gira x={x} y={1810} ang={64 * t} sobe={150}><Pai f={f} x={x} y={1810} expr={t > 0.1 ? 'choque' : 'sorriso'} look={0.7} walk={t > 0 ? 0 : 0.6} gesto={t > 0.1 ? 'up' : null} braco_e={t > 0.1 ? null : 0.4} cur={['joelho', 'joelho2', 'cotovelo', 'cotovelo2', 'testa', 'bochecha']} sombra={false} tilt={0} /></Gira>
    {t > 0 && [0, 1, 2, 3].map((i) => { const a = ramp(f, de, de + 24 + i * 4); return <g key={i} transform={`translate(${1180 + i * 60 + a * 100},${1250 - 560 * Math.sin(a * 2.6) - i * 30}) rotate(${a * 300 + i * 50})`}><circle r={44} fill={['#e0463a', '#ffb45a', '#8fc04a', '#e0463a'][i]} stroke={INK} strokeWidth={8} /></g>; })}<Pufe f={f} x={1400} y={1800} de={h} r={260} /></Palco>);
};

// 4: Gritava do nada. Na fila do pão: Ai! No meio da reunião: Ai! Até dormindo: Ai!
const cenaPao = (f, g, de = 0) => (<Palco cam={[1080, 1000 + kick(f, g, 20), zoom(f - de, 1.12) * (1 + 0.08 * pulse(f, g, 12)), 1.1, kick(f, g, 3)]} luz="vivo"><Padaria f={f} />
  {[[640, 1, 0.8], [1500, 3, -0.8]].map(([x, k, l]) => <Pessoa key={x} f={f + x} x={x} y={1800} h={ADU} {...GENTE[k]} seed={k + 8} expr={f >= g + 3 ? 'choque' : 'neutro'} look={l} gesto={f >= g + 3 ? 'cabeca' : 'segura'} />)}
  <Pai f={f} x={1080} y={1800 - 90 * Math.sin(Math.PI * ramp(f, g - 2, g + 12))} expr={f >= g ? 'choque' : 'neutro'} look={0} gesto={f >= g ? 'up' : 'segura'} boca={f >= g ? 1 : 0} />
  {f < g ? <Pao x={1080} y={1370} rot={-8} /> : <Pao x={1080 + 16 * (f - g)} y={1100 - 60 * (f - g) + 2.4 * (f - g) ** 2} rot={(f - g) * 22} />}<Grito f={f} de={g} x={1080} y={700} /></Palco>);
const MesaReuniao = () => (<g><rect x={300} y={1290} width={1640} height={80} rx={20} fill="#c08a52" stroke={INK} strokeWidth={10} /><rect x={360} y={1370} width={1520} height={700} fill="#a8723f" stroke={INK} strokeWidth={10} /></g>);
const Quadrinho = () => (<g><rect x={1210} y={430} width={460} height={340} fill="#fff" stroke={INK} strokeWidth={11} /><path d="M1250,720 L1350,640 L1440,680 L1620,490" stroke="#37a06a" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>);
const cenaReuniao = (f, g, de = 0, bolha = null, gritou = true) => (<Palco cam={[1080, 1010 + kick(f, g, 18), zoom(f - de, 1.2) * (1 + 0.08 * pulse(f, g, 12)), 1.1, kick(f, g, -3)]} luz={bolha ? 'tarde' : 'vivo'}><Escritorio luz="dia" f={f} /><Quadrinho />
  {[[650, 0, 0.9], [1500, 2, -0.9]].map(([x, k, l]) => <Pessoa key={x} f={f + x} x={x} y={1590} h={ADU} {...GENTE[k]} seed={k + 8} expr={f >= g + 3 ? 'choque' : 'sorriso'} look={l} gesto="segura" sombra={false} />)}
  <Pai f={f} x={1080} y={1590 - 110 * Math.sin(Math.PI * ramp(f, g - 2, g + 12))} expr={f >= g ? 'choque' : 'neutro'} look={0} gesto={f >= g ? 'cabeca' : 'segura'} boca={f >= g ? 1 : 0} sombra={false} /><MesaReuniao />
  {f >= g && [0, 1, 2, 3].map((i) => <rect key={i} x={760 + i * 190 + 4 * (f - g) * (i - 1.5)} y={1180 - 34 * (f - g) + 1.5 * (f - g) ** 2} width={90} height={120} fill="#fff" stroke={INK} strokeWidth={7} transform={`rotate(${(f - g) * (i % 2 ? 11 : -9)},${800 + i * 190},1200)`} />)}
  {bolha || <Grito f={f} de={g} x={1080} y={620} />}</Palco>);
const cenaCama = (f, g, de = 0, bolha = null) => { const l = easeOut(ramp(f, g - 2, g + 5)); return (<Palco cam={[1104, (bolha ? 1040 : 1160) + kick(f, g, 18), zoom(f - de, bolha ? 1.15 : 1.25) * (1 + 0.08 * pulse(f, g, 12)), 1.1, kick(f, g, 3)]} luz="noite_fab"><Quarto luz="noite" f={f} /><Cama f={f} quem={PAI} cur={['testa', 'bochecha']} levanta={l} expr={l > 0.3 ? 'choque' : 'neutro'} blink={l < 0.3} />
  {f < g && <><TextoPalco f={f} t="Z" x={1340} y={960} de={de + 4} size={120} cor="#8fd0ff" /><TextoPalco f={f} t="Z" x={1430} y={850} de={de + 10} size={90} cor="#8fd0ff" /></>}{bolha || <Grito f={f} de={g} x={1104} y={640} />}</Palco>); };
const s4 = (f) => {
  const na = wt(4, 'Na') - 2, no = wt(4, 'No') - 2, at = wt(4, 'Ate') - 2, g = [0, 1, 2].map((k) => wt(4, 'Ai', k) - 2);
  if (f < na) return (<><Desf f={f} de={0}><Rua luz="dia" f={f} /></Desf><ClosePai f={f} expr={f > 14 ? 'medo' : 'neutro'} look={0.8 * Math.sin(f * 0.3)} cur={['testa', 'bochecha', 'nariz']} shake={f > 14 ? 0.6 : 0} /></>);
  if (f < no) return cenaPao(f, g[0], na);
  if (f < at) return cenaReuniao(f, g[1], no);
  return cenaCama(f, g[2], at);
};

// 5: O que foi, pai? Nada, filho. Bati na mesa. Só que não tinha mesa nenhuma.
const Grilo = ({f, de}) => [0, 1, 2].map((i) => f >= de + i * 11 && <TextoPalco key={i} f={f} t="CRI" x={760 + i * 340} y={860 - (i % 2) * 70} de={de + i * 11} size={86} rot={-8 + i * 8} cor="#e6ffd0" />);
const s5 = (f) => {
  const na = wt(5, 'Nada') - 4, so = wt(5, 'So') - 3, me = wt(5, 'mesa', 1) - 4;
  if (f < na) return (<><Palco cam={[1104, 1200, zoom(f, 1.3), 1.2]} luz="vivo"><Quintal luz="dia" f={f} /><Pai f={f} x={1310} y={1820} expr="preocupado" look={-0.6} braco_e={-0.7} braco_d={0.2} /><Lipe f={f} x={900} y={1820} expr="curioso" look={0.8} gesto="aponta" boca={boca(5, f, 'O', 'pai')} /></Palco><Balao f={f} t="O QUE FOI, PAI?" x={430} y={420} de={2} size={72} /></>);
  if (f < so) return (<><Desf f={f} de={na}><Quintal luz="dia" f={f} /></Desf><ClosePai f={f} expr="sorriso" look={f > wt(5, 'Bati') ? 0.9 : -0.5} boca={boca(5, f, 'Nada', 'mesa')} s={0.82} extra={<path d={`M128,${-690 + 40 * ((f * 0.04) % 1)} q26,40 0,60 q-26,-20 0,-60`} fill="#9fd6fb" stroke={INK} strokeWidth={6} />} /><Balao f={f} t="NADA, FILHO. BATI NA MESA." x={540} y={330} de={na} size={64} /></>);
  return (<Palco cam={[1104, lerp(1250, 1160, smooth(ramp(f, so, so + 30))), lerp(1.25, 1.03, smooth(ramp(f, so, so + 24))) * (1 + 0.0012 * (f - so)), 1.05]} luz="vivo"><Quintal luz="dia" f={f} />
    <Pai f={f} x={1260} y={1830} expr={f > me + 14 ? 'preocupado' : 'sorriso'} look={f > me + 14 ? 0.9 : -0.4} gesto="ombros" /><Lipe f={f} x={900} y={1830} expr="desconfiado" look={f < me ? -0.9 : (f < me + 14 ? 0.9 : 0)} gesto={f < me + 14 ? 'cintura' : 'ombros'} /><Grilo f={f} de={wt(5, 'nenhuma') + 12} /></Palco>);
};

// 6: E o Lipe ria: Meu pai é fraquinho. Eu é que sou de borracha!
const s6 = (f) => {
  const me = wt(6, 'Meu') - 3, eu = wt(6, 'Eu') - 3, bo = wt(6, 'sou') - 2, B = boca(6, f, 'Meu', 'borracha');
  if (f < me) return (<Palco cam={[1104, 1280, zoom(f, 1.55), 1.3]} luz="vivo"><Quintal luz="dia" f={f} /><Lipe f={f} x={1104} y={1820 - 18 * Math.abs(Math.sin(f * 0.5))} expr="sorriso" look={0.2} gesto="maos_peito" boca={0.5 + 0.5 * Math.sin(f * 0.8)} /><Haha f={f} lista={[[830, 1040, -14], [1380, 1000, 12]]} size={90} /></Palco>);
  if (f < eu) return (<><Desf f={f} de={me}><Quintal luz="dia" f={f} /></Desf><CloseLipe f={f} expr="desconfiado" look={0.6} boca={B} s={0.86} /><Balao f={f} t="MEU PAI É FRAQUINHO." x={540} y={330} de={me} size={68} /></>);
  const p = Math.max(0, f - bo), q = Math.abs(Math.sin(p * 0.2244)), sq = p > 0 ? lerp(0.72, 1.12, Math.min(1, q * 1.6)) : 1;
  return (<Palco cam={[1104, 1190, zoom(f - eu, 1.25), 1.15]} luz="vivo"><Rua luz="dia" f={f} /><ellipse cx={1104} cy={1806} rx={170 * (1 - 0.4 * q)} ry={24} fill="rgba(20,10,30,.25)" />
    <Lipe f={f} x={1104} y={1800 - 420 * q} expr="sorriso" look={0} boca={B} gesto="comemora" squash={sq} sombra={false} tilt={p > 0 ? 8 * Math.sin(p * 0.22) : 0} />{[0, 1, 2].map((i) => <TextoPalco key={i} f={f} t="BOING" x={[800, 1410, 820][i]} y={[1500, 1330, 1060][i]} de={bo + 2 + i * 14} size={96} rot={[-14, 10, -8][i]} cor="#8fe0a0" />)}</Palco>);
};

// 7: E, como nada doía, ele tentava de tudo: muro, árvore, ladeira, manobra de skate.
const s7 = (f) => {
  const el = wt(7, 'ele') - 3, mu = wt(7, 'muro') - 3, ar = wt(7, 'arvore') - 3, la = wt(7, 'ladeira') - 3, ma = wt(7, 'manobra') - 3;
  if (f < el) return (<><Desf f={f} de={0}><Rua luz="dia" f={f} /></Desf><CloseLipe f={f} expr="sorriso" look={0.7} s={0.86 * (1 + 0.001 * f)} /></>);
  if (f < mu) return (<Palco cam={[1104, 1290, zoom(f - el, 1.4), 1.2]} luz="vivo"><Rua luz="dia" f={f} scroll={f * 22} /><LinhasVel f={f} x={1060} y={1500} h={KID} dir={-1} /><Lipe f={f} x={1104} y={1800} expr="sorriso" look={0.8} run={1} braco_e={0.6} braco_d={2.2} /></Palco>);
  if (f < ar) { const t = ramp(f, mu + 4, ar); return (<Palco cam={[1104, 1050, zoom(f - mu, 1.2), 1.1]} luz="vivo"><Ceu luz="dia" f={f} /><rect x={-20} y={1260} width={2250} height={960} fill="#e9a070" stroke={INK} strokeWidth={11} />{Array.from({length: 8}, (_, j) => Array.from({length: 14}, (_, i) => <rect key={`${i}-${j}`} x={i * 180 - (j % 2) * 90} y={1290 + j * 118} width={166} height={104} rx={8} fill={(i + j) % 3 ? '#d98a5a' : '#e2986a'} />))}
    <Gira x={1104} y={1262} ang={-12 + 24 * Math.sin(f * 0.35) + 40 * t * t} sobe={0}><Lipe f={f} x={1104} y={1262} expr={t > 0.3 ? 'choque' : 'sorriso'} look={0.5} braco_e={1.6 + 0.3 * Math.sin(f * 0.6)} braco_d={1.6 - 0.3 * Math.sin(f * 0.6)} tilt={0} /></Gira></Palco>); }
  if (f < la) return (<Palco cam={[1700, 1050, zoom(f - ar, 1.3), 1.15]} luz="vivo"><Quintal luz="dia" f={f} /><path d="M1500,700 H1900" stroke={INK} strokeWidth={62} strokeLinecap="round" /><path d="M1500,700 H1900" stroke="#8a5a32" strokeWidth={44} strokeLinecap="round" /><g transform={`rotate(${180 + 16 * Math.sin(f * 0.28)},1600,720)`}><Lipe f={f} x={1600} y={730} expr="sorriso" look={0} braco_e={2.9} braco_d={2.9} sombra={false} tilt={0} /></g></Palco>);
  if (f < ma) return (<Palco cam={[1104, 1334, zoom(f - la, 1.15), 1.2, 6]} luz="vivo"><Rua luz="dia" f={f} scroll={f * 46} /><LinhasVel f={f} x={1000} y={1500} h={900} dir={-1} n={10} /><Skate x={1104} y={1800} f={f} /><Lipe f={f} x={1104} y={1745} expr="choque" look={0.9} braco_e={2.0} braco_d={1.9} tilt={-12} boca={0.8} /></Palco>);
  const t = ramp(f, ma, D(7)), y = 1500 - 330 * Math.sin(t * 2.8); return (<Palco cam={[1104, 1060, zoom(f - ma, 1.12), 1.1]} luz="vivo"><Pista f={f} faixa={false} /><Gira x={1104} y={y} ang={-28 + 60 * t} sobe={0}><Skate x={1104} y={y + 60} rot={f * 9} f={f} /><Lipe f={f} x={1104} y={y - 60} expr="sorriso" look={0} gesto="comemora" sombra={false} tilt={0} /></Gira>{[[700, 700], [1500, 620], [1560, 1200]].map(([x, yy], i) => <Brilho key={i} x={x} y={yy} r={50 + 16 * Math.sin(f * 0.4 + i)} />)}</Palco>);
};

// 8: Um dia, a turma inteira riu dele na escola. E o Lipe achou estranho: não ficou nem um pouquinho triste.
const Bigode = () => (<path d="M0,-522 C-30,-552 -70,-540 -92,-508 C-66,-510 -30,-498 0,-512 C30,-498 66,-510 92,-508 C70,-540 30,-552 0,-522 Z" fill="#2b4fa8" stroke={INK} strokeWidth={5} strokeLinejoin="round" />);
const s8 = (f) => {
  const e = wt(8, 'E') - 3, nao = wt(8, 'nao') - 3, po = wt(8, 'pouquinho'), tu = wt(8, 'turma') - 4;
  const Turma = [[640, 1840, 0, 0.9], [860, 1700, 1, 0.8], [1380, 1700, 2, -0.8], [1590, 1840, 3, -0.9]].map(([x, y, g, l], i) => <Pessoa key={i} f={f + i * 5} x={x} y={y - 16 * Math.abs(Math.sin(f * 0.5 + i))} h={KID} {...[DUDA, GENTE[1], GENTE[0], GENTE[3]][g]} seed={21 + i} expr="sorriso" look={l} gesto={i % 2 ? 'maos_peito' : 'aponta'} flip={l < 0} boca={0.4 + 0.6 * Math.abs(Math.sin(f * 0.6 + i))} />);
  if (f < tu) return (<><Desf f={f} de={0}><SalaAula f={f} /></Desf><CloseLipe f={f} expr="neutro" look={0.6} s={0.86} extra={<Bigode />} /></>);
  if (f < e) return (<Palco cam={[1104, 1240, zoom(f - tu, 1.16), 1.1]} luz="vivo"><SalaAula f={f} /><Lipe f={f} x={1104} y={1800} expr="preocupado" look={f % 40 < 20 ? -0.8 : 0.8} gesto="ombros" extra={<Bigode />} />{Turma}<Haha f={f - tu} lista={[[760, 940, -12], [1400, 900, 10], [1090, 740, 4]]} size={120} /></Palco>);
  if (f < nao) return (<><Desf f={f} de={e}><SalaAula f={f} /></Desf><CloseLipe f={f} expr="curioso" look={0.8 * Math.sin(f * 0.18)} s={0.88} extra={<Bigode />} /></>);
  const t = ramp(f, nao + 4, D(8)); return (<Palco cam={[1104, lerp(1290, 1200, t), zoom(f - nao, 1.35), 1.2]} luz="vivo"><SalaAula f={f} /><Lipe f={f} x={1060} y={1800} expr={f > po ? 'sorriso' : 'curioso'} look={f > po ? 0 : 0.7} gesto="ombros" extra={<Bigode />} /><Dor f={f} x={lerp(1090, 1440, t * t)} y={lerp(1520, 700, smooth(t))} s={back(ramp(f, nao + 4, nao + 11))} cor="#4d8fe0" /></Palco>);
};

// 9: Naquela noite, o pai chorou na cozinha por duas horas. Disse que era a cebola. O jantar era pizza.
const paiCozinha = (f, p = {}) => (<><Cozinha luz="noite" f={f} /><Pai f={f} x={1104} y={1590} expr="preocupado" look={0} gesto="segura" sombra={false} lagrima={((f / 38) % 1) + 0.01} {...p} /><MesaFrente /></>);
const s9 = (f) => {
  const ch = wt(9, 'chorou') - 4, di = wt(9, 'Disse') - 3, ja = wt(9, 'O', 1) - 3;
  if (f < ch) return (<Palco cam={[1104, lerp(1000, 1090, ramp(f, 0, ch)), zoom(f, 1.2), 1.1]} luz="noite_fab">{paiCozinha(f)}<Cebola x={1104} y={1235} /></Palco>);
  if (f < di) return (<><Desf f={f} de={ch} luz="noite_fab"><Cozinha luz="noite" f={f} /></Desf><ClosePai f={f} expr="preocupado" look={0} lagrima={((f / 30) % 1) + 0.01} s={0.86} cur={['testa', 'bochecha', 'nariz']} />
    <Tela>{Array.from({length: 14}, (_, i) => { const t = (f * 0.03 + rnd(`l${i}`)) % 1, sd = i % 2 ? 1 : -1, x = 540 + sd * (190 + 260 * t), y = 1060 - 260 * Math.sin(t * 2.2) + 560 * t * t; return <path key={i} d={`M${x},${y} q20,34 0,52 q-20,-18 0,-52`} fill="#9fd6fb" stroke={INK} strokeWidth={6} />; })}</Tela></>);
  if (f < ja) return (<><Palco cam={[1080, 1130, zoom(f - di, 1.3), 1.2]} luz="noite_fab"><Cozinha luz="noite" f={f} /><Pai f={f} x={1230} y={1590} expr="sorriso" look={-0.7} braco_e={1.0} braco_d={-0.5} sombra={false} lagrima={((f / 38) % 1) + 0.01} maoE={<g transform="rotate(-57)"><Cebola y={110} x={110} s={0.95} /></g>} /><MesaFrente /><Boneco h={KID} seed={2} {...LIPE_PIJAMA} f={f} x={760} y={1830} expr="desconfiado" look={0.8} gesto="cintura" /></Palco><Balao f={f} t="É A CEBOLA..." x={690} y={225} de={di + 4} size={70} /></>);
  return (<><Palco cam={[1104, 1130, zoom(f - ja, 1.02) * (1 + 0.07 * pulse(f, wt(9, 'pizza') - 3, 12)), 1.0]} luz="vivo"><rect x={0} y={0} width={2208} height={2208} fill="#a8723f" />{Array.from({length: 9}, (_, i) => <line key={i} x1={0} y1={i * 270} x2={2208} y2={i * 270} stroke="#8f5f32" strokeWidth={9} />)}<Pizza x={1104} y={1080} f={f} /></Palco>{f >= wt(9, 'pizza') - 3 && <Selo f={f} t="SEM CEBOLA!" y={330} de={wt(9, 'pizza') - 3} size={88} />}</>);
};

// 10: Aí chegou o campeonato de skate. O Lipe caiu uma vez. E, na arquibancada: Ai!
const NaPlateia = ({f, g = 9999, gr = 0, z = 1.15, de = 0, rindo = false, texto = true, ...p}) => (<Palco cam={[1104, 1190 + kick(f, g, 20), zoom(f - de, z) * (1 + 0.1 * pulse(f, g, 12)), 1.1, kick(f, g, 3)]} luz="vivo"><Plateia f={f} rindo={rindo} susto={f >= g + 3} />
  <Pai f={f} x={1104} y={1830 - 130 * Math.sin(Math.PI * ramp(f, g - 2, g + 12))} expr={f >= g ? 'choque' : 'sorriso'} look={0} gesto={f >= g ? ['up', 'cabeca', 'cheek'][gr] : 'maos_peito'} boca={f >= g ? 1 : 0} sombra={false} {...p} /><PlateiaFrente />{texto && <Grito f={f} de={g} x={1104} y={730} />}</Palco>);
const queda = (f, de, parte, {luz = 'vivo', rep = false, z = 1.3, ang0 = 0} = {}) => { const h = de + 8, t = rep ? 1 : easeOut(ramp(f, de, h + 3)), x = lerp(820, 900, t), ang = {joelho: 62, cotovelo: 82, queixo: 98}[parte];
  return (<Palco cam={[1170, (rep ? 1380 : 1330) + (rep ? 0 : kick(f, h, 24)), zoom(f - de, z), 1.15, rep ? 2 : kick(f, h, 3.5)]} luz={luz}><Pista f={f} luz={luz === 'tarde' ? 'tarde' : 'dia'} scroll={rep ? 0 : (f - de) * 12} /><Skate x={lerp(900, 640, t)} y={(rep ? 1650 : 1830) - 260 * Math.sin(Math.PI * t * (rep ? 0 : 1))} rot={rep ? 160 : -260 * t} f={f} />
    <Caido f={f} x={x} y={(rep ? 1650 : 1830) - 190 * Math.sin(Math.PI * t)} ang={lerp(ang0, ang, t)} parte={parte} de={h} expr={f < h && !rep ? 'choque' : 'sorriso'} look={0.3} />{!rep && <><Pufe f={f} x={1180} y={1820} de={h} r={240} /><TextoPalco f={f} t={{joelho: 'PLOFT!', cotovelo: 'CATAPLUM!', queixo: 'TUM!'}[parte]} x={1150} y={1120} de={h} size={parte === 'cotovelo' ? 110 : 140} cor="#ffd640" /></>}</Palco>); };
const s10 = (f) => {
  const o = wt(10, 'O', 1) - 3, ca = wt(10, 'caiu') - 3, e = wt(10, 'E') - 3, g = wt(10, 'Ai', 1) - 2;
  if (f < ca) { const x = lerp(760, 1180, ramp(f, 0, ca)); return (<Palco cam={[lerp(1040, 1120, ramp(f, 0, ca)), f < o ? 1120 : 1290, zoom(f < o ? f : f - o, f < o ? 1.02 : 1.35), 1.05]} luz="vivo"><Pista f={f} scroll={f * 12} /><Skate x={x} y={1830} f={f} /><Lipe f={f} x={x} y={1775} expr="sorriso" look={0.7} braco_e={1.2} braco_d={2.5 + 0.3 * Math.sin(f * 0.4)} tilt={4 * Math.sin(f * 0.2)} /></Palco>); }
  if (f < e) return queda(f, ca, 'joelho');
  return <NaPlateia f={f} g={g} gr={0} de={e} />;
};

// 11: Caiu de novo. Ai! Caiu de novo. Ai! E a plateia inteira riu do pai dele.
const s11 = (f) => {
  const a1 = wt(11, 'Ai') - 5, c2 = wt(11, 'Caiu', 1) - 3, a2 = wt(11, 'Ai', 1) - 5, e = wt(11, 'E') - 2, pa = wt(11, 'do') - 2;
  if (f < a1) return queda(f, 0, 'cotovelo', {z: 1.36});
  if (f < c2) return (<><Desf f={f} de={a1}><Plateia f={f} /></Desf><ClosePai f={f} expr="choque" look={0} boca={1} shake={1} s={0.84} cur={['testa', 'bochecha', 'nariz']} /><Texto f={f} linhas={['*AI!*']} y={170} size={230} de={a1 + 2} rot={-6} /></>);
  if (f < a2) return queda(f, c2, 'queixo', {z: 1.24});
  if (f < e) return <NaPlateia f={f} g={a2 + 3} gr={2} de={a2} z={1.35} />;
  if (f < pa) return (<Palco cam={[1104, 1180, zoom(f - e, 1.02), 1.05]} luz="vivo"><Plateia f={f} rindo /><Pai f={f} x={1104} y={1830} expr="preocupado" look={f % 30 < 15 ? -0.8 : 0.8} gesto="cheek" sombra={false} /><PlateiaFrente /><Haha f={f - e} lista={[[700, 800, -12], [1500, 780, 12], [1104, 600, 3]]} size={140} /></Palco>);
  return (<><Desf f={f} de={pa}><Plateia f={f} rindo /></Desf><ClosePai f={f} expr="preocupado" look={-0.5} s={0.8} cur={['testa', 'bochecha', 'nariz', 'queixo']} /></>);
};

// 12: O Lipe explodiu: Para com isso, pai! Quem caiu fui eu! E nem doeu!
const Brava = () => (<g stroke={INK} strokeWidth={20} strokeLinecap="round"><path d="M-104,-668 L-18,-632" /><path d="M104,-668 L18,-632" /></g>);
const s12 = (f) => {
  const pa = wt(12, 'Para') - 3, qu = wt(12, 'Quem') - 3, ne = wt(12, 'E') - 3, B = boca(12, f, 'Para', 'doeu');
  if (f < pa) return (<Palco cam={[1104 + 5 * Math.sin(f * 1.7), 1270, zoom(f, 1.5), 1.3]} luz="vivo"><Pista f={f} faixa={false} /><Lipe f={f} x={1104} y={1820} expr="bravo" look={0.2} braco_e={0.5} braco_d={0.5} tilt={3 * Math.sin(f * 1.3)} extra={<Brava />} />{[-1, 1].map((k) => <Pufe key={k} f={f} x={1104 + k * 190} y={1180} de={wt(12, 'explodiu') - 2} r={130} />)}</Palco>);
  if (f < qu) return (<><Desf f={f} de={pa}><Pista f={f} /></Desf><CloseLipe f={f} expr="bravo" look={0.3} boca={B} shake={0.6} s={0.9} extra={<Brava />} /><Balao f={f} t="PARA COM ISSO, PAI!" x={540} y={330} de={pa} size={70} /></>);
  if (f < ne) return (<><Palco cam={[1120, 1200, zoom(f - qu, 1.28), 1.15]} luz="vivo"><Pista f={f} faixa={false} /><Pai f={f} x={1330} y={1820} expr="preocupado" look={-0.7} gesto="maos_peito" /><Lipe f={f} x={880} y={1830} expr="bravo" look={0.8} gesto="punho" boca={B} extra={<Brava />} /></Palco><Balao f={f} t="QUEM CAIU FUI EU!" x={430} y={400} de={qu} size={66} /></>);
  return (<><Desf f={f} de={ne}><Pista f={f} faixa={false} /></Desf><CloseLipe f={f} expr="bravo" look={0.7} boca={B} s={0.98} extra={<Brava />} /><Balao f={f} t="E NEM DOEU!" x={540} y={300} de={ne} size={84} /></>);
};

// 13: O pai pediu desculpa. E foi embora mancando.
const s13 = (f) => {
  const e = wt(13, 'E') - 3;
  if (f < e) return (<><Desf f={f} de={0} luz="tarde"><Pista f={f} luz="tarde" /></Desf><ClosePai f={f} expr="preocupado" look={-0.6 + 0.6 * smooth(ramp(f, 20, 34))} s={0.86} cur={['testa', 'bochecha', 'nariz', 'queixo']} boca={f > wt(13, 'pediu') ? 0.35 + 0.35 * Math.sin(f * 0.6) : 0} /></>);
  const t = f - e, m = Math.sin(t * 0.35), x = lerp(900, 1230, t / (D(13) - e)); return (<Palco cam={[1104, 1250, lerp(1.22, 1.06, ramp(f, e, D(13))), 1.0]} luz="tarde"><Rua luz="tarde" f={f} scroll={t * 4} /><Pai f={f} x={x} y={1800 - 26 * Math.max(0, m)} h={900} expr="preocupado" look={0.5} walk={0.6} tilt={5 + 9 * m} braco_d={0.3} braco_e={-0.3} cur={['joelho', 'joelho2', 'cotovelo', 'testa', 'bochecha']} /></Palco>);
};

// 14: De madrugada, o Lipe levantou pra beber água. E viu a luz do banheiro acesa.
const Corredor = ({f, aberta = 0.3}) => (<g><rect x={0} y={0} width={2208} height={1560} fill="#4a4f86" />{Array.from({length: 14}, (_, i) => <rect key={i} x={i * 170} y={0} width={80} height={1560} fill="#434878" />)}<rect x={0} y={1560} width={2208} height={648} fill="#6a4f52" /><line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} />
  <rect x={480} y={640} width={260} height={320} fill="#8a5a32" stroke={INK} strokeWidth={9} /><rect x={510} y={670} width={200} height={260} fill="#8fb6c9" /><Coracao x={610} y={800} s={1.1} />
  <rect x={1180} y={560} width={460} height={1010} fill="#fff0a8" stroke={INK} strokeWidth={14} /><path d={`M${1194 + 432 * aberta},574 L1626,574 L1626,1560 L${1194 + 432 * aberta},1600 Z`} fill="#6f8fc0" stroke={INK} strokeWidth={11} strokeLinejoin="round" /><circle cx={1194 + 432 * aberta + 44} cy={1090} r={20} fill="#ffd640" stroke={INK} strokeWidth={7} />
  <path d={`M1190,1566 L${1190 + 432 * aberta},1566 L${1000 + 432 * aberta},2208 L640,2208 Z`} fill="#fff0a8" opacity={0.55} /><circle cx={1230} cy={1000} r={460} fill="url(#kLuzAmarela)" /></g>);
const s14 = (f) => {
  const e = wt(14, 'E') - 4;
  if (f < e) { const x = lerp(1250, 840, ramp(f, 8, e)); return (<Palco cam={[lerp(1150, 980, ramp(f, 0, e)), 1260, zoom(f, 1.3), 1.15]} luz="noite_fab"><Quarto luz="noite" f={f} /><Boneco h={KID} seed={2} {...LIPE_PIJAMA} f={f} x={x} y={1810} expr="neutro" look={-0.6} walk={0.6} flip blink={f < 30} boca={f < 30 ? 0.8 : 0} braco_d={0.3} braco_e={f < 30 ? 2.5 : 0.3} /></Palco>); }
  return (<Palco cam={[lerp(1040, 1130, smooth(ramp(f, e, D(14)))), 1180, zoom(f - e, 1.2) * (1 + 0.06 * pulse(f, wt(14, 'luz') - 2, 14)), 1.1]} luz="noite_fab"><Corredor f={f} /><Boneco h={KID} seed={2} {...LIPE_PIJAMA} f={f} x={860} y={1830} expr="curioso" look={0.9} gesto={f > wt(14, 'luz') ? 'segura' : 'ombros'} /></Palco>);
};

// 15: O pai tava lá, sozinho, colando curativo. No joelho. No cotovelo. No queixo.
const s15 = (f) => {
  const jo = wt(15, 'No') - 3, co = wt(15, 'No', 1) - 3, qu = wt(15, 'No', 2) - 3, kj = wt(15, 'joelho') - 2, kc = wt(15, 'cotovelo') - 2, kq = wt(15, 'queixo') - 2;
  if (f < jo) return (<Palco cam={[lerp(1140, 1060, smooth(ramp(f, 0, jo))), 1080, lerp(1.0, 1.22, smooth(ramp(f, 0, jo))) * (1 + 0.001 * f), 1.05]} luz="tarde"><Banheiro f={f} /><PaiBanho f={f} joelho={0} cur={['testa', 'bochecha']} expr="preocupado" look={0.3} braco_e={-0.35} braco_d={-0.5 + 0.08 * Math.sin(f * 0.3)} maoD={<Curativo y={215} rot={40} s={0.7} />} /></Palco>);
  if (f < co) return (<Palco cam={[960, 1600, lerp(2.1, 2.4, easeOut(ramp(f, jo, jo + 8))) * (1 + 0.0015 * (f - jo)), 1.6]} luz="tarde"><Banheiro f={f} /><PaiBanho f={f} joelho={back(ramp(f, kj, kj + 7))} cur={['testa', 'bochecha']} expr="preocupado" braco_e={-0.2} braco_d={-0.3} />{f >= kj && <Brilho x={1010} y={1470} r={44 * (1 - ramp(f, kj + 4, kj + 22))} />}</Palco>);
  if (f < qu) return (<Palco cam={[1150, 1150, lerp(1.6, 1.85, easeOut(ramp(f, co, co + 8))) * (1 + 0.0015 * (f - co)), 1.5]} luz="tarde"><Banheiro f={f} /><PaiBanho f={f} joelho={1} cur={['testa', 'bochecha', 'cotovelo']} pops={{cotovelo: kc}} expr="preocupado" look={0.8} braco_e={-0.4} braco_d={1.3} /></Palco>);
  return (<><Desf f={f} de={qu} luz="tarde"><Banheiro f={f} /></Desf><ClosePai f={f} expr={f > kq + 8 ? 'preocupado' : 'medo'} look={0} s={0.86} cur={['testa', 'bochecha', 'queixo']} pops={{queixo: kq}} lagrima={0.35} /></>);
};

// 16: O Lipe gelou. Joelho, cotovelo e queixo. Os três tombos dele.
const s16 = (f) => {
  const jo = wt(16, 'Joelho') - 3, co = wt(16, 'cotovelo') - 3, qu = wt(16, 'queixo') - 4, os = wt(16, 'Os') - 3, ge = wt(16, 'gelou') - 3;
  if (f < jo) return (<><Palco cam={[1104, 1150, camClose(f, 1.2, 1), 1]} luz={f >= ge ? 'frio' : 'noite_fab'} desfoque={14}><Corredor f={f} /></Palco><CloseLipe f={f} {...LIPE_PIJAMA} expr={f >= ge ? 'choque' : 'curioso'} look={f >= ge ? 0 : 0.6} s={0.86 * (1 + 0.1 * easeOut(ramp(f, ge, ge + 8)))} shake={f >= ge ? 0.5 : 0} /></>);
  if (f < co) return (<>{queda(f, jo, 'joelho', {rep: true, luz: 'tarde', z: 1.12})}<Selo f={f} t="JOELHO" y={330} de={jo} size={88} /></>);
  if (f < qu) return (<>{queda(f, co, 'cotovelo', {rep: true, luz: 'tarde', z: 1.12})}<Selo f={f} t="COTOVELO" y={330} de={co} size={88} /></>);
  if (f < os) return (<>{queda(f, qu, 'queixo', {rep: true, luz: 'tarde', z: 1.12})}<Selo f={f} t="QUEIXO" y={330} de={qu} size={88} /></>);
  return (<Palco cam={[1050, 1180, zoom(f - os, 1.22), 1.1]} luz="tarde"><Banheiro f={f} /><PaiBanho f={f} x={1230} cur={['testa', 'bochecha', 'queixo', 'cotovelo']} expr="preocupado" look={0.6} braco_e={-0.3} braco_d={1.0} /><rect x={-20} y={-20} width={620} height={2260} fill="#6f8fc0" stroke={INK} strokeWidth={12} /><Boneco h={KID} seed={2} {...LIPE_PIJAMA} f={f} x={740} y={1850} expr="preocupado" look={0.9} gesto="maos_peito" lagrima={0.4} /></Palco>);
};

// 17: E, no armário, tinha uma caixinha cheia de curativos, cada um com uma data. O primeiro era do dia em que o Lipe aprendeu a andar.
const Etiqueta = ({x, y, rot = 0, s = 1, l1, l2}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><rect x={-210} y={-75} width={420} height={320} rx={26} fill="#fffaf0" stroke={INK} strokeWidth={10} /><Curativo y={20} s={2.2} /><text x={0} y={138} textAnchor="middle" fontFamily="Comic" fontWeight="bold" fontSize={Math.min(58, 560 / l1.length)} fill="#2b3a66">{l1}</text><text x={0} y={206} textAnchor="middle" fontFamily="Comic" fontWeight="bold" fontSize={50} fill="#e0463a">{l2}</text></g>);
const TAGS = [['BICICLETA', '3 de março'], ['BALANÇO', '12 de maio'], ['CAMA', '20 de julho'], ['MURO', '8 de agosto'], ['ÁRVORE', '2 de outubro'], ['SKATE (3x)', 'hoje']];
const s17 = (f) => {
  const ca = wt(17, 'cheia') - 3, cd = wt(17, 'cada') - 2, pr = wt(17, 'O') - 3, di = wt(17, 'dia') - 3, cx = wt(17, 'caixinha') - 4;
  if (f < ca) return (<Palco cam={[lerp(1200, 1480, smooth(ramp(f, 0, 24))), 930, lerp(1.2, 1.9, smooth(ramp(f, 4, 34))) * (1 + 0.001 * f), 1.3]} luz="tarde"><Banheiro f={f} /><rect x={1420} y={680} width={360} height={440} rx={20} fill="#c9a878" stroke={INK} strokeWidth={11} /><rect x={1420} y={890} width={360} height={18} fill="#8a5a32" stroke={INK} strokeWidth={5} />
    <path d="M1420,680 L1290,640 V1170 L1420,1120 Z" fill="#fff6e2" stroke={INK} strokeWidth={11} strokeLinejoin="round" /><rect x={1470} y={750} width={60} height={136} rx={16} fill="#5aa36f" stroke={INK} strokeWidth={7} /><rect x={1660} y={780} width={70} height={106} rx={16} fill="#e08a3a" stroke={INK} strokeWidth={7} />
    <g transform={`translate(1600,1030) scale(${1 + 0.12 * pulse(f, cx, 12)})`}>{[-70, -24, 24, 70].map((d, i) => <Curativo key={d} x={d} y={-62} rot={80 + i * 7} s={0.62} />)}<rect x={-120} y={-56} width={240} height={136} rx={10} fill="#e0583a" stroke={INK} strokeWidth={9} /><Coracao y={18} s={0.8} cor="#fff6e2" /></g>{f > cx && <Brilho x={1730} y={940} r={40 + 12 * Math.sin(f * 0.4)} />}</Palco>);
  if (f < pr) { const t = smooth(ramp(f, ca, pr)), z = f < cd ? 1.0 : 1.17; return (<Palco cam={[f < cd ? 1104 : lerp(1040, 1150, smooth(ramp(f, cd, pr))), f < cd ? lerp(1000, 1100, t) : lerp(1060, 1140, smooth(ramp(f, cd, pr))), zoom(f < cd ? f - ca : f - cd, z), 1.0]} luz="tarde"><rect x={0} y={0} width={2208} height={2208} fill="#d9634a" /><rect x={60} y={60} width={2088} height={2088} rx={40} fill="#c24f3a" stroke={INK} strokeWidth={16} />
    {TAGS.map(([a, b], i) => <Etiqueta key={a} x={830 + (i % 2) * 520} y={480 + Math.floor(i / 2) * 385} rot={[-5, 4, 3, -4, -3, 5][i]} s={1.12 * back(ramp(f, ca + i * 3, ca + i * 3 + 8))} l1={a} l2={b} />)}</Palco>); }
  if (f < di) return (<Palco cam={[1104, 1040, lerp(1.0, 1.15, easeOut(ramp(f, pr, pr + 10))) * (1 + 0.0015 * (f - pr)), 1.0]} luz="tarde"><rect x={0} y={0} width={2208} height={2208} fill="#c98f5a" /><circle cx={1104} cy={1000} r={1000} fill="url(#kBrilho)" opacity={0.8} /><Etiqueta x={1104} y={900} rot={-4 + Math.sin(f * 0.08)} s={2.1} l1="1º PASSINHO" l2="11 meses" /><Poeira f={f} x={1104} y={1000} de={pr} r={600} n={26} /></Palco>);
  const an = wt(17, 'andar'), t = ramp(f, di, an), cai = ramp(f, an + 4, an + 12), x = lerp(840, 1060, t); return (<Palco cam={[1150, 1300, zoom(f - di, 1.32), 1.15]} luz="tarde"><Sala luz="dia" f={f} /><rect x={0} y={0} width={2208} height={2208} fill="#ffc98a" opacity={0.2} /><Pai f={f} x={1420} y={1830} cur={[]} expr="sorriso" look={-0.8} braco_e={1.2} braco_d={1.0} />
    <Gira x={x} y={1830} ang={-34 * easeOut(cai)} sobe={0}><Pessoa f={f} x={x} y={1830} h={400} {...LIPE} expr={cai > 0 ? 'choque' : 'sorriso'} look={0.8} braco_e={1.5} braco_d={1.5} tilt={cai > 0 ? 0 : 9 * Math.sin(f * 0.32)} /></Gira><Pufe f={f} x={x} y={1830} de={an + 9} r={130} /></Palco>);
};

// 18: A dor nunca sumiu. Ela ia pra quem mais amava a criança.
const s18 = (f) => {
  const el = wt(18, 'Ela') - 3, am = wt(18, 'amava') - 4;
  if (f < el) { const t = ramp(f, 8, el); return (<Palco cam={[lerp(1080, 1200, t), lerp(1360, 1180, smooth(t)), zoom(f, 1.4), 1.2]} luz="tarde"><Rua luz="tarde" f={f} /><Bicicleta x={720} y={1830} rot={-12} /><Caido f={f} x={930} y={1840} ang={80} /><Dor f={f} x={lerp(1120, 1330, t)} y={lerp(1600, 1080, smooth(t))} s={1.25} />{f > 8 && <Poeira f={f} x={1120} y={1600} de={8} r={180} n={14} />}</Palco>); }
  if (f < am) { const t = ramp(f, el, am), x = lerp(780, 1330, t), y = 1010 + 120 * Math.sin(t * 5); return (<Palco cam={[x + 60, 1000, zoom(f - el, 1.15), 1.05]} luz="tarde"><Ceu luz="tarde" f={f} /><g transform="translate(0,330)"><Casas luz="tarde" f={f} scroll={(f - el) * 40} /><rect x={0} y={1460} width={2208} height={800} fill="#e8d2b4" /></g>{[6, 5, 4, 3, 2, 1].map((k) => <circle key={k} cx={x - k * 62} cy={1010 + 120 * Math.sin((t - k * 0.05) * 5)} r={44 - k * 5} fill="#ffe14d" opacity={0.75 - k * 0.1} />)}<Dor f={f * 2} x={x} y={y} s={1.5} /></Palco>); }
  const h = am + 7, t = easeOut(ramp(f, am, h)); return (<><Desf f={f} de={am} luz="tarde"><Escritorio luz="tarde" f={f} /></Desf><ClosePai f={f} expr={f < h ? 'curioso' : (f < h + 14 ? 'medo' : 'sorriso')} blink={f >= h && f < h + 12 ? true : null} look={f < h ? -0.8 : 0} s={0.86 * (1 - 0.04 * pulse(f, h, 6))} shake={f >= h && f < h + 10 ? 1 : 0} cur={['testa', 'bochecha']} lagrima={f > h + 14 ? 0.1 + ((f / 50) % 0.9) : 0} />
    <Tela>{f < h + 2 ? <Dor f={f * 2} x={lerp(-80, 470, t)} y={lerp(500, 1620, t)} s={1.8} /> : <Coracao x={540} y={1690} s={2.1 * back(ramp(f, h + 4, h + 12)) * (1 + 0.08 * Math.sin(f * 0.4))} />}</Tela></>);
};

// 19: A reunião. A cama. A cebola. Era tudo do Lipe.
const Bolha = ({f, de, x, y, children}) => (<g><BalaoPalco x={x} y={y} w={640} h={470} s={back(ramp(f, de, de + 7))}><g>{children}</g></BalaoPalco></g>);
const s19 = (f) => {
  const b = wt(19, 'A', 1) - 3, c = wt(19, 'A', 2) - 3, e = wt(19, 'Era') - 3;
  if (f < b) return cenaReuniao(f, 4, 0, <Bolha f={f} de={4} x={1080} y={385}><g transform="scale(.5)"><Bicicleta x={-240} y={330} rot={-14} f={f} /></g><g transform="scale(.5)"><Caido f={f} x={-120} y={330} ang={84} /></g></Bolha>);
  if (f < c) return cenaCama(f, b + 4, b, <Bolha f={f} de={b + 4} x={1104} y={440}><rect x={-290} y={-205} width={580} height={410} rx={50} fill="#4a5a8a" /><g transform="scale(.5)"><Gira x={-330} y={280} ang={90} sobe={110}><Boneco h={KID} seed={2} {...LIPE_PIJAMA} f={f} x={-330} y={280} blink expr="sorriso" sombra={false} tilt={0} /></Gira></g><TextoPalco f={f} t="TUM!" x={-60} y={-120} de={b + 4} size={90} cor="#ffd640" /></Bolha>);
  if (f < e) return (<Palco cam={[1104, 1040, zoom(f - c, 1.25), 1.1]} luz="noite_fab">{paiCozinha(f)}<Cebola x={1104} y={1235} /><Bolha f={f} de={c + 3} x={1104} y={415}><g transform="scale(.5)"><Lipe f={f} x={0} y={450} expr="preocupado" gesto="ombros" extra={<Bigode />} sombra={false} /></g>{[-200, 200].map((d, i) => <text key={d} x={d} y={-60 + 12 * Math.sin(f * 0.6 + i)} textAnchor="middle" fontFamily="Archivo" fontSize={70} fill="#e0463a" transform={`rotate(${d / 18},${d},-60)`}>HAHA</text>)}</Bolha></Palco>);
  return (<><Desf f={f} de={e} luz="tarde"><Corredor f={f} /></Desf><CloseLipe f={f} {...LIPE_PIJAMA} expr="preocupado" look={0.5} s={0.9 * (1 + 0.001 * (f - e))} lagrima={0.1 + ((f / 40) % 0.9)} /></>);
};

// 20: Pai, por que você nunca me contou? Porque aí você ia ter medo de cair, filho.
const s20 = (f) => {
  const pq = wt(20, 'por') - 3, po = wt(20, 'Porque') - 3, fi = wt(20, 'medo') - 3;
  if (f < pq) return (<Palco cam={[1060, 1180, zoom(f, 1.25), 1.1]} luz="tarde"><Banheiro f={f} /><PaiBanho f={f} x={1230} cur={['testa', 'bochecha', 'queixo', 'cotovelo']} expr={f > 14 ? 'choque' : 'preocupado'} look={-0.8} braco_e={-0.3} braco_d={0.5} /><Boneco h={KID} seed={2} {...LIPE_PIJAMA} f={f} x={780} y={1850} expr="preocupado" look={0.8} gesto="segura" boca={boca(20, f, 'Pai', 'Pai')} lagrima={0.5} /></Palco>);
  if (f < po) return (<><Desf f={f} de={pq} luz="tarde"><Banheiro f={f} /></Desf><CloseLipe f={f} {...LIPE_PIJAMA} expr="preocupado" look={0.5} boca={boca(20, f, 'por', 'contou')} lagrima={0.1 + ((f / 40) % 0.9)} s={0.86} /><Balao f={f} t="POR QUE VOCÊ NUNCA ME CONTOU?" x={540} y={330} de={pq} size={62} /></>);
  if (f < fi) return (<><Desf f={f} de={po} luz="tarde"><Banheiro f={f} armario={false} /></Desf><ClosePai f={f} expr="sorriso" look={-0.4} boca={boca(20, f, 'Porque', 'filho')} cur={['testa', 'bochecha', 'queixo']} s={0.82} /></>);
  return (<><Palco cam={[1090, 1210, zoom(f - fi, 1.42), 1.2]} luz="tarde"><Banheiro f={f} /><PaiBanho f={f} x={1180} cur={['testa', 'bochecha', 'queixo', 'cotovelo']} expr="sorriso" look={-0.8} braco_e={1.0} braco_d={-0.3} boca={boca(20, f, 'medo', 'filho')} /><Boneco h={KID} seed={2} {...LIPE_PIJAMA} f={f} x={860} y={1850} expr="preocupado" look={0.8} gesto="maos_peito" lagrima={0.6} /></Palco><Balao f={f} t="VOCÊ IA TER MEDO DE CAIR." x={560} y={300} de={fi} size={62} /></>);
};

// 21: O Lipe não falou nada. Só abraçou o pai. Bem devagarinho, pra não doer.
const Abraco = ({f, k = 1}) => (<g><PaiBanho f={f} x={1104} cur={['testa', 'bochecha', 'queixo', 'cotovelo']} expr="sorriso" blink={k >= 1 ? true : null} look={-0.5} braco_e={lerp(1.0, -0.35, k)} braco_d={lerp(0.5, -0.5, k)} lagrima={((f / 46) % 1) + 0.01} tilt={-4 * k} />
  <Boneco h={KID} seed={2} {...LIPE_PIJAMA} f={f} x={lerp(720, 975, k)} y={1860} expr="sorriso" blink={k >= 1 ? true : null} look={0.7} walk={k > 0 && k < 1 ? 0.5 : 0} braco_e={lerp(0.2, -1.0, k)} braco_d={lerp(0.6, -1.0, k)} tilt={9 * k} lagrima={((f / 40) % 1) + 0.01} />
  {k >= 1 && <g><path d="M1290,1235 Q1330,1400 1120,1530" stroke={INK} strokeWidth={88} fill="none" strokeLinecap="round" /><path d="M1290,1235 Q1330,1400 1120,1530" stroke={PAI.roupa} strokeWidth={66} fill="none" strokeLinecap="round" /><circle cx={1104} cy={1536} r={50} fill={PAI.pele} stroke={INK} strokeWidth={11} /><Curativo x={1275} y={1420} rot={-64} s={0.8} /></g>}</g>);
const s21 = (f) => {
  const so = wt(21, 'So') - 3, be = wt(21, 'Bem') - 3, ab = wt(21, 'abracou') - 2, doe = wt(21, 'doer');
  if (f < so) return (<><Desf f={f} de={0} luz="tarde"><Banheiro f={f} /></Desf><CloseLipe f={f} {...LIPE_PIJAMA} expr="preocupado" look={0.3} s={0.88} lagrima={((f / 34) % 1) + 0.01} /></>);
  if (f < be) return (<Palco cam={[1040, 1200, zoom(f - so, 1.25), 1.1]} luz="tarde"><Banheiro f={f} /><Abraco f={f} k={smooth(ramp(f, so, ab + 10))} /><Poeira f={f} x={1050} y={1200} de={ab + 10} r={420} n={26} /></Palco>);
  return (<Palco cam={[1060, 1140, lerp(1.5, 1.7, smooth(ramp(f, be, D(21)))), 1.4]} luz="tarde"><Banheiro f={f} /><Abraco f={f} />{f >= doe && <TextoPalco f={f} t="ai..." x={1290} y={800} de={doe} size={84} rot={6} cor="#ffffff" fonte="Comic" />}{[0, 1, 2].map((i) => { const t = ((f - be) * 0.014 + i * 0.33) % 1; return <Coracao key={i} x={840 + i * 210} y={1050 - 260 * t} s={0.6 * Math.sin(t * Math.PI)} />; })}</Palco>);
};

// 22: No outro dia, ele foi andar de skate de capacete, joelheira, cotoveleira e dois travesseiros.
const Joelheira = ({s}) => [-47, 47].map((x) => <rect key={x} x={x - 42 * s} y={-100 - 34 * s} width={84 * s} height={68 * s} rx={22} fill="#e0583a" stroke={INK} strokeWidth={8} />);
const LipeTanque = ({f, k = [1, 1, 1, 1], ...p}) => { const cot = k[2] > 0.02 ? <g transform={`translate(0,92) scale(${k[2]})`}><rect x={-40} y={-34} width={80} height={68} rx={20} fill="#e0583a" stroke={INK} strokeWidth={8} /></g> : null;
  return (<Lipe f={f} {...p} antes={k[3] > 0.02 && <g transform={`translate(0,-290) scale(${k[3]}) translate(0,290)`}><Almofada w={440} h={330} cor="#ffd0de" /></g>} maoE={cot} maoD={cot} extra={<>{k[1] > 0.02 && <Joelheira s={k[1]} />}{k[0] > 0.02 && <g transform={`translate(0,${-260 * (1 - k[0])})`}><Capacete /></g>}{k[3] > 0.02 && <g transform={`translate(0,-290) scale(${k[3]}) translate(0,290)`}><Almofada /><path d="M-170,-290 H170" stroke="#8a5a32" strokeWidth={16} /></g>}</>} />); };
const s22 = (f) => {
  const ca = wt(22, 'capacete') - 3, jo = wt(22, 'joelheira') - 3, co = wt(22, 'cotoveleira') - 3, tr = wt(22, 'travesseiros') - 4, p = (a) => back(ramp(f, a, a + 7));
  if (f < ca) return (<Palco cam={[1104, 1270, zoom(f, 1.38), 1.2]} luz="vivo"><Rua luz="dia" f={f} scroll={f * 3} /><Lipe f={f} x={1060} y={1810} expr="sorriso" look={0.4} walk={0.5} braco_e={0.3} braco_d={0.9} /><Skate x={1330} y={1480} rot={-72} s={0.8} /></Palco>);
  if (f < jo) return (<><Desf f={f} de={ca}><Rua luz="dia" f={f} /></Desf><CloseLipe f={f} expr="sorriso" look={0} s={0.84} extra={<g transform={`translate(0,${-420 * (1 - easeOut(ramp(f, ca, ca + 8)))})`}><Capacete /></g>} /></>);
  if (f < tr) return (<Palco cam={[1104, 1330 + kick(f, co, 10), zoom(f - jo, 1.6), 1.3]} luz="vivo"><Rua luz="dia" f={f} /><LipeTanque f={f} x={1104} y={1810} expr="desconfiado" look={f < co ? -0.5 : 0.6} braco_e={0.9} braco_d={0.9} k={[1, p(jo), f < co ? 0 : p(co), 0]} /></Palco>);
  const t = f - tr; return (<Palco cam={[1104, 1270, zoom(t, 1.25) * (1 + 0.07 * pulse(f, tr, 10)), 1.15]} luz="vivo"><Rua luz="dia" f={f} scroll={t * 14} /><Skate x={1104} y={1820} f={f} /><LipeTanque f={f} x={1104} y={1765} expr="sorriso" look={0.6} braco_e={1.35} braco_d={1.35} k={[1, 1, 1, p(tr)]} tilt={4 * Math.sin(f * 0.22)} /><LinhasVel f={f} x={1000} y={1500} h={700} dir={-1} n={4} /></Palco>);
};

// 23: E o pai foi pregar um quadro. Errou o prego. O martelo acertou bem no dedão.
const QuadroFam = ({x, y, rot = 0, s = 1}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><rect x={-190} y={-150} width={380} height={300} fill="#8a5a32" stroke={INK} strokeWidth={10} /><rect x={-160} y={-120} width={320} height={240} fill="#bfe3f5" stroke={INK} strokeWidth={6} /><clipPath id="qfam"><rect x={-160} y={-120} width={320} height={240} /></clipPath><g clipPath="url(#qfam)"><Pessoa f={0} x={-60} y={260} h={420} {...PAI} expr="sorriso" sombra={false} /><Pessoa f={0} x={74} y={270} h={330} {...LIPE} expr="sorriso" sombra={false} /></g></g>);
const s23 = (f) => {
  const er = wt(23, 'Errou') - 3, ma = wt(23, 'O') - 3, ac = wt(23, 'acertou') + 3;
  if (f < er) return (<Palco cam={[1190, 1150, zoom(f, 1.14), 1.1]} luz="vivo"><Sala luz="dia" f={f} /><rect x={960} y={470} width={700} height={340} fill="#f6e1b8" /><Pai f={f} x={1060} y={1830} expr="sorriso" look={0.6} braco_e={0.4} braco_d={2.3 + 0.2 * Math.sin(f * 0.4)} maoD={<Martelo y={205} rot={180} s={0.75} />} /><QuadroFam x={835} y={1620} rot={-6} s={0.95} /><rect x={1380} y={760} width={60} height={14} fill="#8f98a8" stroke={INK} strokeWidth={5} /></Palco>);
  if (f < ma) return (<><Palco cam={[1200, 900, zoom(f - er, 1.7), 1.4]} luz="vivo"><Sala luz="dia" f={f} /><rect x={960} y={470} width={700} height={340} fill="#f6e1b8" /><Pai f={f} x={1060} y={1830} expr="medo" look={0.8} braco_e={0.4} braco_d={lerp(2.9, 1.9, easeOut(ramp(f, er + 4, er + 10)))} maoD={<Martelo y={205} rot={180} s={0.75} />} /><g transform="translate(1410,767) rotate(40)"><rect x={-36} y={-8} width={72} height={16} fill="#8f98a8" stroke={INK} strokeWidth={6} /></g><Pufe f={f} x={1400} y={780} de={er + 10} r={110} /></Palco><Selo f={f} t="ERROU!" y={330} de={er + 6} size={88} /></>);
  const t = f < ac ? easeOut(ramp(f, ma, ac - 5)) : 0, rot = f < ac - 5 ? lerp(-40, 35, t) : (f < ac + 2 ? lerp(35, -50, ramp(f, ac - 5, ac)) : lerp(-50, 22, easeOut(ramp(f, ac + 2, ac + 12)))), inc = f >= ac ? 1 + 0.5 * back(ramp(f, ac + 2, ac + 12)) : 1, verm = f >= ac;
  return (<Palco cam={[1104, 1040 + kick(f, ac, 40), zoom(f - ma, 1.15) * (1 + 0.12 * pulse(f, ac, 12)), 1.05, kick(f, ac, 5)]} luz="vivo"><rect x={0} y={0} width={2208} height={2208} fill="#f6e1b8" />{Array.from({length: 12}, (_, i) => <rect key={i} x={i * 200} y={0} width={92} height={2208} fill="#ecd5a6" />)}
    {f >= ac && <Explosao f={f} x={1000} y={640} de={ac} r={330} />}
    <path d="M480,2260 L760,1560 L1080,1640 L980,2260 Z" fill={PAI.roupa} stroke={INK} strokeWidth={14} strokeLinejoin="round" /><rect x={1112} y={830} width={26} height={150} fill="#8f98a8" stroke={INK} strokeWidth={8} /><rect x={1086} y={808} width={78} height={28} rx={8} fill="#b9c0cf" stroke={INK} strokeWidth={8} />
    <path d="M760,1590 Q660,1380 800,1260 Q980,1180 1130,1280 Q1230,1400 1150,1560 Q1080,1690 920,1670 Q800,1660 760,1590 Z" fill={PAI.pele} stroke={INK} strokeWidth={14} />{[0, 1, 2].map((i) => <path key={i} d={`M${1010 + i * 6},${1340 + i * 90} q90,-30 160,10`} stroke={INK} strokeWidth={11} fill="none" strokeLinecap="round" />)}
    <g transform={`translate(930,1290) rotate(14) scale(${inc})`}><path d="M-72,30 Q-92,-230 0,-262 Q92,-230 72,30 Q0,110 -72,30 Z" fill={verm ? '#f0483c' : PAI.pele} stroke={INK} strokeWidth={14 / inc} /><path d="M-42,-190 Q0,-236 42,-190 Q40,-130 0,-124 Q-40,-130 -42,-190 Z" fill={verm ? '#ffc0b8' : '#f6d2b0'} stroke={INK} strokeWidth={8 / inc} /></g>
    <g transform={`translate(1520,1180) rotate(${rot - 20}) scale(1.8)`}><Martelo rot={0} /></g>{f >= ac && <><TextoPalco f={f} t="TOC!" x={1000} y={640} de={ac} size={190} rot={-8} cor="#ff5a48" contorno="#fff" /></>}</Palco>);
};

// 24: Ele fechou o olho e esperou. Não doeu nada. Aí, lá do quintal, alguém gritou: Ai!
const s24 = (f) => {
  const na = wt(24, 'Nao') - 3, ai = wt(24, 'Ai') - 3, al = wt(24, 'alguem') - 3, g = wt(24, 'Ai', 1) - 2, SP = <><Sala luz="dia" f={f} /></>;
  if (f < na) return (<><Desf f={f} de={0}><Sala luz="dia" f={f} /></Desf><ClosePai f={f} expr="medo" blink={f > wt(24, 'fechou') - 2} look={0} shake={0.9} s={0.86 * (1 + 0.0012 * f)} /></>);
  if (f < ai) return (<Palco cam={[1270, 1010, zoom(f - na, 1.5), 1.4]} luz="vivo">{SP}<Pai f={f} x={1104} y={1830} expr={f > na + 12 ? 'curioso' : 'medo'} look={0.8} braco_e={0.2} braco_d={2.35} maoD={<Dedao f={f} s={1.5} />} /><TextoPalco f={f} t="?" x={1180} y={740} de={na + 12} size={200} cor="#ffd640" /></Palco>);
  if (f < al) return (<Palco cam={[lerp(1080, 900, smooth(ramp(f, ai, al))), 1080, zoom(f - ai, 1.25), 1.1]} luz="vivo">{SP}<Pai f={f} x={1180} y={1830} expr="curioso" look={-0.9} braco_e={0.5} braco_d={1.2} maoD={<Dedao f={f} s={1.4} />} /></Palco>);
  return (<Palco cam={[lerp(900, 760, smooth(ramp(f, al, g))), lerp(1000, 860, smooth(ramp(f, al, g))) + kick(f, g, 22), zoom(f - al, 1.35) * (1 + 0.08 * pulse(f, g, 14)), 1.15, kick(f, g, 3)]} luz="vivo">{SP}<Pai f={f} x={1060} y={1830} expr={f >= g ? 'choque' : 'curioso'} look={-0.9} gesto={f >= g ? 'cabeca' : 'segura'} /><Grito f={f} de={g} x={600} y={640} r={290} size={210} /></Palco>);
};

// 25: O pai correu: O que foi, filho? E o Lipe escondeu o dedão: Nada, pai. Bati na mesa.
const s25 = (f) => {
  const oq = wt(25, 'O', 1) - 3, e = wt(25, 'E') - 3, es = wt(25, 'escondeu') - 2, na = wt(25, 'Nada') - 3, B = boca(25, f, 'Nada', 'mesa');
  if (f < oq) return (<Palco cam={[1104, 1220, zoom(f, 1.2), 1.1]} luz="vivo"><Quintal luz="dia" f={f} /><LinhasVel f={f} x={lerp(500, 800, ramp(f, 0, oq))} y={1500} h={900} dir={-1} /><Pai f={f} x={lerp(560, 860, easeOut(ramp(f, 0, oq)))} y={1820} expr="choque" look={0.9} run={1} gesto="run" /><Lipe f={f} x={1420} y={1830 - 50 * Math.abs(Math.sin(f * 0.4))} expr="medo" look={0.2} braco_e={0.5} braco_d={2.2} maoD={<Dedao f={f} s={1.5} />} /></Palco>);
  if (f < e) return (<><Desf f={f} de={oq}><Quintal luz="dia" f={f} /></Desf><ClosePai f={f} expr="preocupado" look={0.6} boca={boca(25, f, 'foi', 'filho')} s={0.84} /><Balao f={f} t="O QUE FOI, FILHO?" x={540} y={330} de={oq} size={74} /></>);
  if (f < na) { const k = smooth(ramp(f, es, es + 8)); return (<Palco cam={[1180, 1340, zoom(f - e, 1.55), 1.3]} luz="vivo"><Quintal luz="dia" f={f} /><Lipe f={f} x={1150} y={1830} expr={k > 0.5 ? 'sorriso' : 'choque'} look={-0.8} braco_e={0.3} braco_d={lerp(2.2, 0.75, k)} maoD={<Dedao f={f} s={1.6} />} /><Pufe f={f} x={1350} y={1600} de={es + 6} r={90} /></Palco>); }
  return (<><Desf f={f} de={na}><Quintal luz="dia" f={f} /></Desf><CloseLipe f={f} expr="sorriso" look={f > wt(25, 'Bati') ? 0.9 : -0.5} boca={B} s={0.84} extra={<path d={`M128,${-690 + 40 * ((f * 0.04) % 1)} q26,40 0,60 q-26,-20 0,-60`} fill="#9fd6fb" stroke={INK} strokeWidth={6} />} /><Balao f={f} t="NADA, PAI. BATI NA MESA." x={540} y={330} de={na} size={64} /></>);
};

// 26: E não tinha mesa nenhuma.
const s26 = (f) => { const ne = wt(26, 'nenhuma'), r = ne + 30;
  return (<Palco cam={[1104, lerp(1250, 1160, smooth(ramp(f, 0, 24))), lerp(1.14, 1.03, smooth(ramp(f, 0, 20))) * (1 + 0.0016 * f), 1.05]} luz="vivo"><Quintal luz="dia" f={f} />
    <Pai f={f} x={1300} y={1830} expr={f > r ? 'sorriso' : 'desconfiado'} look={f < ne ? -0.9 : (f < r ? 0.9 : -0.6)} gesto={f > r ? 'maos_peito' : 'cintura'} lagrima={f > r ? 0.4 : 0} /><Lipe f={f} x={950} y={1830} expr="sorriso" look={f < ne ? 0.5 : (f < r ? -0.9 : 0.8)} braco_e={0.75} braco_d={0.5} maoE={<Dedao f={f} s={1.6} />} /><Grilo f={f} de={ne + 12} /></Palco>); };

// 27: Quem ama sente primeiro. E diz que não foi nada.
const Banco = ({y = 1685}) => (<g>{[640, 1560].map((x) => <rect key={x} x={x - 26} y={y} width={52} height={260} fill="#6f4a2a" stroke={INK} strokeWidth={9} />)}<rect x={540} y={y - 12} width={1130} height={62} rx={18} fill="#c08a52" stroke={INK} strokeWidth={10} /></g>);
const s27 = (f) => { const e = wt(27, 'E') - 3;
  return (<><Palco cam={[lerp(1080, 1110, smooth(ramp(f, 0, 160))), 985, 1.12 * (1 + 0.0007 * f), 1.05]} luz="tarde"><Quintal luz="tarde" f={f} /><Banco />
    <Sentado x={1260} seat={1685} id="m1" calca={PAI.calca} f={f} joelho={1}><Pai f={f} x={1260} y={1685 + 0.28 * ADU} expr="sorriso" look={-0.7} braco_e={0.75} braco_d={-0.4} sombra={false} cur={['testa', 'bochecha', 'cotovelo']} /></Sentado>
    <Sentado x={880} seat={1685} id="m2" calca={LIPE.calca} kid f={f}><Lipe f={f} x={880} y={1685 + 0.28 * KID} expr="sorriso" look={0.7} braco_e={-0.4} braco_d={1.05} sombra={false} maoD={<Dedao f={f * 0.3} s={1.5} cur />} /></Sentado>
    {[0, 1, 2].map((i) => { const t = (f * 0.011 + i * 0.33) % 1; return <Coracao key={i} x={1040 + 16 * Math.sin(f * 0.1 + i)} y={1400 - 230 * t} s={0.42 * Math.sin(t * Math.PI)} />; })}</Palco>
    <Moral f={f} de={3} size={88} linhas={['QUEM *AMA*', 'SENTE *PRIMEIRO.*', ...(f >= e ? ['E DIZ QUE NÃO', 'FOI NADA.'] : [' ', ' '])]} /></>); };

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24, s25, s26, s27];
