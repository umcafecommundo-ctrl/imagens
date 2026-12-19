// Fábula "O lenço da vó" (20/12/2026) — original, com as MUDANÇAS DE 05/12 e de 13/12 (teste 13/12, 6º dos 7).
// Nesta cidade, quem fica feliz abana as orelhas. A vó vive de lenço e cara fechada; o barulho de todo domingo era ela, feliz demais.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, Cozinha, MesaFrente, Rua, SalaAula, Ceu, Janela, Cachorro, GESTOS,
  Brilho, Poeira, Pufe, TextoPalco, LinhasVel, Explosao, Confete, LIPE, MAE, PAI, VO, GENTE, KID, ADU, INK, mul,
  wt, boca, dur, lerp, ramp, smooth, easeOut, back, kick, pulse, camClose, rnd} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const Tela = ({children}) => (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>{children}</svg>);
const VOV = {...VO};
const LENCO = '#d8453a';
const TIA = GENTE[1], PRIMO = {pele: '#e4b48c', cabelo: '#c8902e', penteado: 'curto', roupa: '#3aa0b0', calca: '#3a3a48'};
const CARTEIRO = {...GENTE[2], bone: '#4d79b3', roupa: '#4d79b3'};
const PADEIRO = {...GENTE[3], roupa: '#f4f1ea', bone: '#ffffff'};
const PROF = GENTE[4];

// ---------------------------------------------------------------- orelhas que abanam e o lenço (coordenadas da cabeça: centro 0,-575)
const Orelhas = ({f = 0, aba = 0, pele = '#f3c9a2'}) => (<g>{[-1, 1].map((sd) => {
  const osc = 0.5 + 0.5 * Math.sin(f * 1.7 + (sd > 0 ? 0 : 0.6)), rot = -sd * aba * 48 * osc + (aba > 0 ? -sd * 6 : 0);
  return (<g key={sd} transform={`translate(${sd * 146},-560) rotate(${rot})`}>
    <ellipse cx={sd * 56} cy={-14} rx={58} ry={82} fill={pele} stroke={INK} strokeWidth={9} />
    <ellipse cx={sd * 58} cy={-14} rx={28} ry={50} fill="#f29ab0" opacity={0.8} />
    {aba > 0.45 && <path d={`M${sd * 128},-90 q${sd * 30},30 0,70 M${sd * 150},-60 q${sd * 22},22 0,46`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />}
  </g>);
})}</g>);
const Lenco = ({torto = 0, cor = LENCO}) => (<g transform={`rotate(${torto * 16},0,-575) translate(${torto * 14},0)`}>
  <path fillRule="evenodd" d="M-188,-520 C-222,-930 222,-930 188,-520 C178,-440 120,-404 0,-398 C-120,-404 -178,-440 -188,-520 Z M0,-690 C-96,-690 -134,-622 -132,-560 C-130,-486 -82,-424 0,-420 C82,-424 130,-486 132,-560 C134,-622 96,-690 0,-690 Z" fill={cor} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  {[[-152, -650], [-100, -770], [0, -815], [100, -770], [152, -650], [-170, -540], [170, -540], [-55, -735], [55, -735]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={13} fill="#fff6e2" />)}
  <path d="M-8,-404 L-96,-340 L-44,-322 Z M8,-404 L96,-340 L44,-322 Z" fill={cor} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <circle cx={0} cy={-404} r={24} fill={mul(cor, 0.85)} stroke={INK} strokeWidth={8} />
</g>);

// mesmo transform da Pessoa, para pôr coisas na cabeça/mãos
const NaCabeca = ({f = 0, x, y, h = 1000, seed = 2, flip = false, tilt = null, walk = 0, run = null, squash = 1, children}) => {
  const corre = run !== null && run !== false, anda = walk || (corre ? 1 : 0), fase = corre ? f * 0.55 : f * 0.32, s = h / 760;
  const bob = anda ? Math.abs(Math.sin(fase)) * 16 : 3 * Math.sin(f * 0.11 + seed), tl = tilt === null ? 1.2 * Math.sin(f * 0.045 + seed) : tilt;
  return (<g transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1) translate(0,${-bob}) rotate(${tl}) scale(${s * (2 - squash)},${s * squash})`}>{children}</g>); };
const angs = ({f = 0, gesto = null, braco_e = null, braco_d = null}) => { const a = (GESTOS[gesto] || GESTOS.caido)(f); return [braco_e === null ? a[0] : braco_e, braco_d === null ? a[1] : braco_d]; };
const NoBraco = ({lado = 1, ang, children}) => <g transform={`translate(${lado * 140},-400) rotate(${lado * -ang * 57.3})`}>{children}</g>;
/** pessoa + orelhas (aba 0..1; null = orelhas normais do kit) + lenço + coisas nas mãos */
const Gente = ({aba = null, lenco = null, maoD = null, maoE = null, extra = null, h = ADU, seed = 5, ...p}) => { const [ae, ad] = angs(p), q = {h, seed, ...p};
  return (<g><Pessoa {...q} /><NaCabeca {...q}>{aba !== null && lenco === null && <Orelhas f={p.f} aba={aba} pele={p.pele} />}{lenco !== null && <Lenco torto={lenco} />}
    <NoBraco lado={-1} ang={ae}>{maoE}</NoBraco><NoBraco lado={1} ang={ad}>{maoD}</NoBraco>{extra}</NaCabeca></g>); };
const Lipe = (p) => <Gente h={KID} seed={2} aba={0} {...LIPE} {...p} />;
const Vo = (p) => <Gente h={ADU} seed={9} saia lenco={0} {...VOV} {...p} />;
/** close com orelhas/lenço (vertical 1080x1920, mesmo transform do Close do kit) */
const CloseX = ({f = 0, s = 1, dx = 0, shake = 0, aba = null, lenco = null, pele, extraCab = null, ...p}) => {
  const k = 2.75 * s, cx = 540 + dx + shake * 8 * Math.sin(f * 2.3), cy = 1920 * 0.6 + 6 * Math.sin(f * 0.11);
  return (<><Close f={f} s={s} dx={dx} shake={shake} pele={pele} {...p} />
    <Tela><g transform={`translate(${cx},${cy + 575 * k}) scale(${k})`}>{aba !== null && lenco === null && <Orelhas f={f} aba={aba} pele={pele} />}{lenco !== null && <Lenco torto={lenco} />}{extraCab}</g></Tela></>); };
const CloseLipe = (p) => <CloseX {...LIPE} s={0.86} aba={0} {...p} />;
const CloseVo = (p) => <CloseX {...VOV} s={0.86} lenco={0} {...p} />;
const Desf = ({f, de = 0, luz = 'vivo', children, z0 = 1.2}) => (<Palco cam={[1104, 1150, camClose(f, z0, 1.0, de), 1.0]} luz={luz} desfoque={14}>{children}</Palco>);
const Vermelho = ({a = 0.5}) => <Tela><ellipse cx={400} cy={1080} rx={80} ry={44} fill="#ff4a4a" opacity={a} /><ellipse cx={680} cy={1080} rx={80} ry={44} fill="#ff4a4a" opacity={a} /></Tela>;

// ---------------------------------------------------------------- objetos
const Cao = ({f, x, y, h = 300, flip = false, aba = 0}) => { const k = h / 300;
  return (<g><Cachorro f={f} x={x} y={y} h={h} flip={flip} /><g transform={`translate(${x},${y}) scale(${flip ? -k : k},${k})`}>
    {[0, 1].map((i) => { const rot = (i ? 1 : -1) * aba * 50 * (0.5 + 0.5 * Math.sin(f * 1.9 + i)); return <g key={i} transform={`translate(${[78, 162][i]},-262) rotate(${rot - (i ? -20 : 20)})`}>
      <ellipse cx={0} cy={-46} rx={30} ry={58} fill="#b8803e" stroke={INK} strokeWidth={6} /></g>; })}</g></g>); };
const Vaso = ({x = 0, y = 0, s = 1, cor = '#4d9fd0', quebra = 0, pula = 0, f = 0}) => (<g transform={`translate(${x},${y - pula}) scale(${s})`}>
  {quebra <= 0 ? (<g><path d="M-40,-200 L40,-200 L55,-150 Q90,-80 50,0 L-50,0 Q-90,-80 -55,-150 Z" fill={cor} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-50,-110 L50,-110" stroke="#fff" strokeWidth={10} opacity={0.6} />
    {[-30, 0, 30].map((dx, i) => <g key={i}><path d={`M${dx * 0.4},-200 Q${dx},-260 ${dx * 1.6},-300`} stroke="#3a8a3a" strokeWidth={8} fill="none" /><circle cx={dx * 1.6} cy={-305} r={24} fill={['#ffd640', '#e06a8a', '#ff9a4a'][i]} stroke={INK} strokeWidth={6} /></g>)}</g>)
    : (<g>{[[-90, -10, -40], [-20, 0, 15], [60, -6, 60], [110, 2, -20]].map(([dx, dy, r], i) => <path key={i} transform={`translate(${dx * quebra},${dy}) rotate(${r * quebra})`} d="M-30,0 L20,-6 L30,-50 L-14,-40 Z" fill={cor} stroke={INK} strokeWidth={7} strokeLinejoin="round" />)}
      {[0, 1, 2].map((i) => <circle key={i} cx={(-120 + i * 110) * quebra} cy={-10} r={20} fill={['#ffd640', '#e06a8a', '#ff9a4a'][i]} stroke={INK} strokeWidth={6} />)}</g>)}
</g>);
const Bolo = ({x = 0, y = 0, s = 1, bilhete = false, f = 0}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={8} rx={240} ry={34} fill="#fff6e2" stroke={INK} strokeWidth={8} />
  <path d="M-180,-200 L180,-200 L180,0 L-180,0 Z" fill="#6a3a22" stroke={INK} strokeWidth={9} />
  <path d="M-180,-110 L180,-110" stroke="#4a2414" strokeWidth={14} />
  <path d="M-190,-200 Q-180,-250 0,-252 Q180,-250 190,-200 L190,-180 Q160,-150 130,-180 Q100,-140 70,-180 Q30,-140 0,-180 Q-40,-140 -70,-180 Q-100,-140 -130,-180 Q-160,-150 -190,-180 Z" fill="#4a2414" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  {[-110, 0, 110].map((dx) => <circle key={dx} cx={dx} cy={-262} r={24} fill="#e0303a" stroke={INK} strokeWidth={6} />)}
  {bilhete && <g transform={`translate(150,-40) rotate(${8 + 2 * Math.sin(f * 0.15)})`}><rect x={0} y={-90} width={300} height={170} fill="#fff6c8" stroke={INK} strokeWidth={7} />
    <text x={150} y={-30} textAnchor="middle" fontFamily="Comic" fontWeight="bold" fontSize={40} fill="#5a3a7a">pra quando</text>
    <text x={150} y={22} textAnchor="middle" fontFamily="Comic" fontWeight="bold" fontSize={40} fill="#5a3a7a">ele voltar</text>
    <path d="M140,48 c-20,-20 -40,4 0,24 c40,-20 20,-44 0,-24" fill="#e0463a" /></g>}
</g>);
const Prato = ({x = 0, y = 0, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}><ellipse cx={0} cy={0} rx={170} ry={40} fill="#fff6e2" stroke={INK} strokeWidth={8} />
  <ellipse cx={-30} cy={-20} rx={70} ry={30} fill="#f4f1ea" stroke={INK} strokeWidth={6} /><ellipse cx={50} cy={-22} rx={60} ry={28} fill="#8a4a22" stroke={INK} strokeWidth={6} /><ellipse cx={0} cy={-40} rx={40} ry={20} fill="#5aa36f" stroke={INK} strokeWidth={6} /></g>);
const Foto = ({s = 1}) => (<g transform={`scale(${s})`}><rect x={-80} y={-110} width={160} height={130} rx={6} fill="#c08a52" stroke={INK} strokeWidth={8} /><rect x={-62} y={-92} width={124} height={94} fill="#bfe3f5" />
  <circle cx={0} cy={-52} r={26} fill={LIPE.pele} stroke={INK} strokeWidth={5} /><path d="M-26,-60 Q0,-92 26,-60 Z" fill={LIPE.cabelo} /><rect x={-26} y={-26} width={52} height={28} fill={LIPE.roupa} /></g>);
const Copo = ({x = 0, y = 0, rot = 0, s = 1}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><path d="M-40,-110 L40,-110 L32,0 L-32,0 Z" fill="#d6f0fb" stroke={INK} strokeWidth={8} /><path d="M-36,-70 L36,-70 L32,-4 L-32,-4 Z" fill="#ffa030" /></g>);
const Abajur = ({x = 0, y = 0, rot = 0, s = 1}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><rect x={-60} y={-20} width={120} height={20} fill="#8a5a32" stroke={INK} strokeWidth={7} /><line x1={0} y1={-20} x2={0} y2={-180} stroke={INK} strokeWidth={12} /><path d="M-90,-170 L90,-170 L60,-290 L-60,-290 Z" fill="#ffd56a" stroke={INK} strokeWidth={8} /></g>);
const Gato = ({x = 0, y = 0, rot = 0, s = 1, f = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d={`M60,-40 Q140,${-80 + 20 * Math.sin(f * 0.6)} 120,-160`} stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" /><path d={`M60,-40 Q140,${-80 + 20 * Math.sin(f * 0.6)} 120,-160`} stroke="#9aa0aa" strokeWidth={14} fill="none" strokeLinecap="round" />
  <ellipse cx={0} cy={-50} rx={90} ry={60} fill="#9aa0aa" stroke={INK} strokeWidth={7} /><circle cx={-70} cy={-120} r={56} fill="#9aa0aa" stroke={INK} strokeWidth={7} />
  <path d="M-115,-150 L-110,-205 L-80,-170 M-60,-172 L-30,-205 L-25,-150" fill="#9aa0aa" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <ellipse cx={-90} cy={-125} rx={13} ry={18} fill="#fff" stroke={INK} strokeWidth={4} /><ellipse cx={-50} cy={-125} rx={13} ry={18} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={-90} cy={-122} r={6} fill={INK} /><circle cx={-50} cy={-122} r={6} fill={INK} />
  <ellipse cx={-70} cy={-95} rx={12} ry={9} fill="#6a1f2c" /></g>);
const Lustre = ({x = 1104, y = 520, queda = 0, f = 0}) => { const yy = y + 1100 * queda * queda;
  return (<g>{queda < 0.05 && <line x1={x} y1={0} x2={x} y2={y - 80} stroke={INK} strokeWidth={10} />}
    <g transform={`translate(${x},${yy}) rotate(${queda > 0 ? 20 * queda : 4 * Math.sin(f * 0.2)})`}><path d="M-200,0 Q0,90 200,0 L150,-80 L-150,-80 Z" fill="#f2c64a" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {[-160, -80, 0, 80, 160].map((dx) => <g key={dx}><line x1={dx} y1={10} x2={dx} y2={60} stroke={INK} strokeWidth={6} /><circle cx={dx} cy={72} r={18} fill="#bfe8ff" stroke={INK} strokeWidth={5} /></g>)}</g></g>); };
const Balaozinho = ({x, y, cor, f, i = 0}) => (<g transform={`translate(${x},${y + 14 * Math.sin(f * 0.1 + i)})`}><path d="M0,0 Q-20,120 10,260" stroke={INK} strokeWidth={4} fill="none" /><ellipse cx={0} cy={-70} rx={66} ry={80} fill={cor} stroke={INK} strokeWidth={7} /><ellipse cx={-20} cy={-100} rx={12} ry={22} fill="#fff" opacity={0.6} /></g>);
const Notas = ({f, x, y}) => [0, 1, 2].map((i) => { const t = ((f * 0.03 + i / 3) % 1); return <TextoPalco key={i} f={99} t="♪" x={x + (i - 1) * 180 + 40 * Math.sin(t * 6)} y={y - 300 * t} size={110 * (1 - 0.4 * t)} cor={['#ffd640', '#8fe0ff', '#ff9ab4'][i]} rot={0} />; });
const Grito = ({f, de, x, y, t, size = 170, r = 230, cor = '#ffd640'}) => (<g><Explosao f={f} x={x} y={y} de={de} r={r} cor={cor} /><TextoPalco f={f} t={t} x={x} y={y} de={de} size={size} rot={-6} cor="#ff5a48" contorno="#ffffff" /></g>);

// ---------------------------------------------------------------- cenários novos
/** fachada da casa da vó: porta grande (x 880-1330, chão da porta y=1720), campainha em (1420,1240) */
const CasaVo = ({f, luz = 'dia', aberta = 0, treme = 0, dentro = null}) => { const tx = treme ? 6 * Math.sin(f * 2.4) * treme : 0;
  return (<g><Ceu luz={luz} f={f} />
    <g transform={`translate(${tx},0)`}><polygon points="180,560 1104,120 2028,560" fill="#c0453a" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
      <rect x={260} y={540} width={1688} height={1200} fill="#f4d6a0" stroke={INK} strokeWidth={12} />
      {Array.from({length: 10}, (_, i) => <line key={i} x1={260} y1={640 + i * 110} x2={1948} y2={640 + i * 110} stroke="#e8c48a" strokeWidth={6} />)}
      <Janela x0={380} y0={800} x1={720} y1={1180} luz={luz} f={f} cortina="#9b6bb5" />
      <Janela x0={1520} y0={800} x1={1840} y1={1180} luz={luz} f={f} cortina="#9b6bb5" />
      <rect x={880} y={650} width={450} height={1070} fill="#3a2a30" stroke={INK} strokeWidth={11} />
      {dentro}
      <g transform={`translate(880,0) scale(${1 - 0.85 * aberta},1)`}><rect x={0} y={650} width={450} height={1070} fill="#8a4a7a" stroke={INK} strokeWidth={11} />
        <rect x={60} y={720} width={330} height={400} rx={14} fill="none" stroke={mul('#8a4a7a', 0.75)} strokeWidth={14} /><rect x={60} y={1200} width={330} height={440} rx={14} fill="none" stroke={mul('#8a4a7a', 0.75)} strokeWidth={14} />
        <circle cx={390} cy={1200} r={24} fill="#ffd640" stroke={INK} strokeWidth={7} /></g>
      <circle cx={1420} cy={1240} r={34} fill="#fff6e2" stroke={INK} strokeWidth={8} /><circle cx={1420} cy={1240} r={14} fill="#e0463a" />
      {[[400, 1500], [1700, 1520]].map(([x, y], i) => <g key={i}>{[0, 1, 2].map((k) => <circle key={k} cx={x + k * 70} cy={y - (k % 2) * 40} r={70} fill="#5aa856" stroke={INK} strokeWidth={8} />)}</g>)}</g>
    <rect x={0} y={1720} width={2208} height={488} fill="#d9d2c2" /><line x1={0} y1={1720} x2={2208} y2={1720} stroke={INK} strokeWidth={8} />
    <rect x={840} y={1720} width={530} height={60} fill="#b8b0a0" stroke={INK} strokeWidth={7} />
  </g>); };
/** cozinha da vó (Cozinha do kit + prateleira de vasos + quadro) */
const CozinhaVo = ({f, luz = 'dia', vasos = true, plastico = false}) => (<g><Cozinha luz={luz} f={f} />
  <rect x={860} y={760} width={420} height={24} fill="#8a5a32" stroke={INK} strokeWidth={7} />
  {vasos && [0, 1].map((i) => <Vaso key={i} x={940 + i * 260} y={760} s={0.55} cor={plastico ? ['#ff5a9a', '#40d0a0'][i] : ['#4d9fd0', '#e0a03a'][i]} pula={plastico ? Math.abs(Math.sin(f * 0.3 + i)) * 20 : 0} />)}
</g>);
/** parede de fora com a janela da cozinha (furo: x 440-1760, y 380-1420) */
const ParedeJanela = ({luz = 'tarde'}) => (<g>
  <path fillRule="evenodd" d="M0,0 L2208,0 L2208,2208 L0,2208 Z M640,520 L1560,520 L1560,1300 L640,1300 Z" fill={luz === 'noite' ? '#a08a70' : '#f4d6a0'} stroke={INK} strokeWidth={12} />
  {Array.from({length: 18}, (_, i) => <line key={i} x1={0} y1={60 + i * 120} x2={2208} y2={60 + i * 120} stroke="#e8c48a" strokeWidth={6} opacity={i > 3 && i < 11 ? 0 : 1} />)}
  <rect x={640} y={520} width={920} height={780} fill="none" stroke="#f4f1ea" strokeWidth={30} />  <rect x={600} y={1300} width={1000} height={60} fill="#c08a52" stroke={INK} strokeWidth={9} />
  {[[300, 2000], [1950, 2020]].map(([x, y], i) => <g key={i}>{[0, 1, 2].map((k) => <circle key={k} cx={x + k * 90 - 90} cy={y - (k % 2) * 50} r={110} fill="#5aa856" stroke={INK} strokeWidth={8} />)}</g>)}
</g>);
const Padaria = ({f}) => (<g><rect x={0} y={0} width={2208} height={2208} fill="#f7e3c0" />{Array.from({length: 12}, (_, i) => <rect key={i} x={i * 190} y={0} width={95} height={1560} fill="#f2d8ae" />)}
  {[500, 820].map((y) => <rect key={y} x={180} y={y} width={1850} height={26} fill="#8a5a32" stroke={INK} strokeWidth={7} />)}
  {Array.from({length: 7}, (_, i) => <g key={i}><ellipse cx={300 + i * 260} cy={470} rx={100} ry={38} fill="#d9963a" stroke={INK} strokeWidth={6} /><ellipse cx={300 + i * 260} cy={790} rx={70} ry={30} fill="#e8a84a" stroke={INK} strokeWidth={6} /></g>)}
  <rect x={0} y={1560} width={2208} height={648} fill="#c9a06a" /><line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} />
  <rect x={300} y={1300} width={1600} height={300} fill="#b07a44" stroke={INK} strokeWidth={10} /><rect x={280} y={1270} width={1640} height={50} fill="#d9a05b" stroke={INK} strokeWidth={9} /></g>);
const Festa = ({f, luz = 'dia', lustre = 0, balas = true}) => (<g><Sala luz={luz} f={f} parede="#fde6ef" />
  <path d="M100,260 Q1104,520 2108,260" stroke={INK} strokeWidth={6} fill="none" />
  {Array.from({length: 11}, (_, i) => { const x = 160 + i * 190, y = 290 + 220 * Math.sin((x / 2208) * Math.PI) * 0.9; return <polygon key={i} points={`${x - 40},${y} ${x + 40},${y} ${x},${y + 80}`} fill={['#ffd640', '#e06a8a', '#8fc0e8'][i % 3]} stroke={INK} strokeWidth={5} />; })}
  {balas && [[300, 900, '#e0463a'], [480, 820, '#ffd640'], [1820, 880, '#4d79b3'], [1980, 960, '#3aa05a']].map(([x, y, c], i) => <Balaozinho key={i} x={x} y={y} cor={c} f={f} i={i} />)}
  <Lustre x={1104} y={520} queda={lustre} f={f} /></g>);

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, quem fica feliz abana as orelhas.
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.06 + 0.002 * f, 1.0, -3]} luz="vivo" desfoque={14}><CasaVo f={f} /></Palco>
    <div style={{position: 'absolute', inset: 0, transform: `rotate(${-3 + 2 * Math.sin(f * 0.4)}deg) scale(1.08)`, transformOrigin: '50% 62%'}}>
      <CloseLipe f={f} expr="choque" look={0} boca={0.9} s={0.8 + 0.0014 * f} aba={1} shake={0.6} lagrima={0.45} /></div>
    <Tela><LinhasVel f={f} x={130} y={1050} h={380} dir={-1} n={4} /><LinhasVel f={f} x={950} y={1050} h={380} dir={1} n={4} /></Tela>
    <Texto f={f} linhas={['NESTA CIDADE,', 'QUEM FICA *FELIZ*', 'ABANA AS *ORELHAS*']} y={150} size={96} stagger={0} de={-8} />
  </>);
  const ab = wt(0, 'abana') - 4;
  if (f < ab) return (<Palco cam={[lerp(980, 1150, ramp(f, CAPA, ab)), 1300, zoom(f - CAPA, 1.3), 1.15]} luz="vivo"><Rua luz="dia" f={f} scroll={f * 6} />
    <Gente f={f + 20} x={1550} y={1790} {...GENTE[0]} seed={8} expr="sorriso" look={-0.6} walk={0.6} flip aba={0.8} />
    <Lipe f={f} x={850} y={1800} expr="sorriso" look={0.5} walk={0.6} aba={0.3} /></Palco>);
  return (<><Desf f={f} de={ab}><Rua luz="dia" f={f} /></Desf><CloseLipe f={f} expr="sorriso" look={0.2} aba={easeOut(ramp(f, ab, ab + 6))} />
    <Tela><TextoPalco f={f} t="FLAP FLAP" x={540} y={560} de={ab + 4} size={110} cor="#ffd640" /></Tela></>);
};

// 1: E o Lipe reclamava: A orelha da minha vó nunca abanou! Nem quando eu tirei dez! A do cachorro dela abana até pro carteiro!
const Dez = ({s = 1}) => (<g transform={`scale(${s})`}><rect x={-110} y={-150} width={220} height={280} fill="#fff" stroke={INK} strokeWidth={8} />{[0, 1, 2, 3].map((i) => <line key={i} x1={-80} y1={-90 + i * 50} x2={80} y2={-90 + i * 50} stroke="#9fc0e0" strokeWidth={6} />)}
  <circle cx={30} cy={20} r={80} fill="none" stroke="#e0303a" strokeWidth={12} /><text x={30} y={52} textAnchor="middle" fontFamily="Archivo" fontSize={96} fill="#e0303a">10</text></g>);
const s1 = (f) => {
  const ne = wt(1, 'Nem') - 3, a2 = wt(1, 'A', 1) - 3, B = boca(1, f, 'A', 'carteiro');
  if (f < ne) return (<><Desf f={f} de={0}><CasaVo f={f} /></Desf><CloseLipe f={f} expr="preocupado" look={0.4 * Math.sin(f * 0.2)} boca={B} /></>);
  if (f < a2) return (<Palco cam={[1104, 1250, zoom(f - ne, 1.35), 1.2]} luz="vivo"><Sala luz="dia" f={f} />
    <Vo f={f} x={1380} y={1800} expr="neutro" look={-0.6} gesto="cintura" />
    <Lipe f={f} x={800} y={1810 - 40 * Math.abs(Math.sin(f * 0.3))} expr="sorriso" look={0.8} braco_e={0.3} braco_d={2.2} aba={0.9} boca={B} maoD={<g transform="rotate(180) translate(0,-260)"><Dez s={0.9} /></g>} />
    {f > wt(1, 'dez') - 2 && <TextoPalco f={f} t="..." x={1380} y={560} de={wt(1, 'dez')} size={140} cor="#ffffff" />}</Palco>);
  return (<Palco cam={[lerp(1000, 1180, ramp(f, a2, D(1))), 1350, zoom(f - a2, 1.3) * (1 + 0.07 * pulse(f, wt(1, 'carteiro') - 3, 12)), 1.15]} luz="vivo"><CasaVo f={f} />
    <Gente f={f} x={1550} y={1820} {...CARTEIRO} seed={11} expr="choque" look={-0.8} braco_e={0.4} braco_d={1.2} maoD={<g transform="rotate(180) translate(0,-230)"><rect x={-80} y={-50} width={160} height={100} fill="#fff6e2" stroke={INK} strokeWidth={7} /><path d="M-80,-50 L0,10 L80,-50" stroke={INK} strokeWidth={6} fill="none" /></g>} />
    <Cao f={f} x={950} y={1830 - 30 * Math.abs(Math.sin(f * 0.4))} h={360} aba={1} /><TextoPalco f={f} t="FLAP FLAP FLAP" x={950} y={1280} de={a2 + 10} size={90} cor="#ffd640" /></Palco>);
};

// 2: Aqui, orelha não mente. O padeiro abana quando o pão cresce. A professora abana na sexta-feira.
const Pao = ({x, y, s}) => (<g transform={`translate(${x},${y}) scale(${s})`}><path d="M-160,0 Q-180,-130 0,-150 Q180,-130 160,0 Z" fill="#d9963a" stroke={INK} strokeWidth={9} />{[-60, 0, 60].map((dx) => <path key={dx} d={`M${dx - 25},-110 l40,40`} stroke="#a8682a" strokeWidth={10} strokeLinecap="round" />)}</g>);
const s2 = (f) => {
  const o = wt(2, 'O') - 3, a = wt(2, 'A') - 3, pc = wt(2, 'cresce') - 4, sx = wt(2, 'sexta-feira') - 4;
  if (f < o) return (<><Palco cam={[1104, 1250, zoom(f, 1.2), 1.1]} luz="vivo"><Rua luz="dia" f={f} scroll={f * 3} />
    {[[620, GENTE[0], 0.7], [1104, GENTE[4], 0.9], [1590, GENTE[3], 0.5]].map(([x, c, ab], i) => <Gente key={i} f={f + i * 7} x={x} y={1800} {...c} seed={20 + i} expr="sorriso" look={i - 1} gesto={['acena', 'comemora', 'maos_peito'][i]} aba={ab} />)}</Palco>
    <Selo f={f} t="ORELHA NÃO MENTE" y={330} de={6} size={80} cor="#e0583a" /></>);
  if (f < a) { const c = 0.6 + 0.6 * easeOut(ramp(f, pc, pc + 12));
    return (<Palco cam={[1104, 1150, zoom(f - o, 1.3), 1.2]} luz="vivo"><Padaria f={f} />
      <Gente f={f} x={1104} y={1810} {...PADEIRO} seed={13} expr={f > pc ? 'sorriso' : 'curioso'} look={0} braco_e={0.9} braco_d={0.9} aba={f > pc ? 1 : 0} />
      <Pao x={1104} y={1270} s={c} />{f > pc && <Brilho x={1104} y={1080} r={50 + 12 * Math.sin(f * 0.5)} />}</Palco>); }
  return (<Palco cam={[lerp(1000, 1150, ramp(f, a, D(2))), 1180, zoom(f - a, 1.25), 1.15]} luz="vivo"><SalaAula luz="dia" f={f} />
    <g transform="translate(1600,620)"><rect x={-170} y={-110} width={340} height={230} fill="#fff6e2" stroke={INK} strokeWidth={8} /><rect x={-170} y={-110} width={340} height={60} fill="#e0463a" stroke={INK} strokeWidth={8} />
      <text x={0} y={70} textAnchor="middle" fontFamily="Archivo" fontSize={80} fill={INK}>SEXTA</text></g>
    <Gente f={f} x={1000} y={1800 - (f > sx ? 50 * Math.abs(Math.sin(f * 0.35)) : 0)} {...PROF} seed={15} expr="sorriso" look={0.5} gesto={f > sx ? 'comemora' : 'aponta'} aba={f > sx ? 1 : 0.2} />{f > sx && <Notas f={f} x={1000} y={700} />}</Palco>);
};

// 3: E as orelhas do Lipe abanavam tanto que derrubavam tudo. O copo, o abajur, o gato.
const s3 = (f) => {
  const de = wt(3, 'derrubavam') - 3, co = wt(3, 'copo') - 3, ab = wt(3, 'abajur') - 3, ga = wt(3, 'gato') - 3;
  if (f < de) return (<><Desf f={f} de={0}><Sala f={f} /></Desf><CloseLipe f={f} expr="sorriso" look={0} aba={1} s={0.86 * (1 + 0.002 * f)} />
    <Tela><LinhasVel f={f} x={160} y={900} h={400} dir={-1} n={4} /><LinhasVel f={f} x={920} y={900} h={400} dir={1} n={4} /></Tela></>);
  const voa = (k0) => easeOut(ramp(f, k0, k0 + 14));
  return (<Palco cam={[1104, 1260 + kick(f, ga + 6, 14), zoom(f - de, 1.3), 1.15, kick(f, ga + 6, 2)]} luz="vivo"><Sala luz="dia" f={f} />
    <rect x={1300} y={1300} width={420} height={40} fill="#c08a52" stroke={INK} strokeWidth={8} /><rect x={1320} y={1340} width={30} height={260} fill="#8a5a32" /><rect x={1670} y={1340} width={30} height={260} fill="#8a5a32" />
    <Copo x={lerp(1360, 2000, voa(co))} y={lerp(1300, 900, voa(co)) + 900 * Math.max(0, voa(co) - 0.6)} rot={600 * voa(co)} />
    <Abajur x={lerp(1560, 2100, voa(ab))} y={1300 - 400 * Math.sin(Math.PI * voa(ab))} rot={-200 * voa(ab)} />
    <Gato x={lerp(650, 120, voa(ga))} y={lerp(1800, 700, voa(ga))} rot={-300 * voa(ga)} s={0.9} f={f} />
    {f > ga + 2 && <TextoPalco f={f} t="MIAU!" x={420} y={600} de={ga + 4} size={130} cor="#ffffff" />}
    <Lipe f={f} x={1080} y={1810} expr="sorriso" look={0} gesto="comemora" aba={1} /></Palco>);
};

// 4: Mas a vó era séria. Sempre de lenço bem amarrado na cabeça. E de cara fechada.
const s4 = (f) => {
  const se = wt(4, 'Sempre') - 3, e = wt(4, 'E') - 3;
  if (f < se) return (<Palco cam={[1104, 1150, zoom(f, 1.3), 1.15]} luz="vivo"><Sala luz="dia" f={f} /><Vo f={f} x={1104} y={1800} expr="desconfiado" look={0} gesto="cintura" /></Palco>);
  if (f < e) return (<><Desf f={f} de={se}><Sala f={f} /></Desf><CloseVo f={f} expr="neutro" look={0.3} s={0.86 * (1 + 0.15 * easeOut(ramp(f, se, se + 20)))} />
    <Tela><path d="M540,1560 L540,1700 M500,1660 L540,1700 L580,1660" stroke="#ffd640" strokeWidth={14} fill="none" strokeLinecap="round" /></Tela>
    <Selo f={f} t="NÓ BEM APERTADO" y={330} de={wt(4, 'amarrado') - 3} size={76} cor={LENCO} /></>);
  return (<><Desf f={f} de={e}><Sala f={f} /></Desf><CloseVo f={f} expr="bravo" look={-0.4} s={0.9} shake={pulse(f, wt(4, 'fechada') - 2, 6) * 0.6} /></>);
};

// 5: Todo domingo, o Lipe tocava a campainha. E lá de dentro vinha um barulho: Créc! Pof! Plim!
const s5 = (f) => {
  const to = wt(5, 'tocava') - 3, e = wt(5, 'E') - 3, cr = wt(5, 'Crec') - 2, po = wt(5, 'Pof') - 2, pl = wt(5, 'Plim') - 2;
  if (f < to) return (<><Palco cam={[lerp(900, 1104, ramp(f, 0, to)), 1350, zoom(f, 1.15), 1.05]} luz="vivo"><CasaVo f={f} />
    <Lipe f={f} x={lerp(500, 1250, ramp(f, 0, to - 10))} y={1850} walk={f < to - 10 ? 0.6 : 0} expr="sorriso" look={0.7} aba={0.6} /></Palco><Selo f={f} t="DOMINGO" y={330} de={4} size={96} cor="#4d79b3" /></>);
  if (f < e) return (<Palco cam={[1380, 1250, zoom(f - to, 2.0), 1.6]} luz="vivo"><CasaVo f={f} />
    <Lipe f={f} x={1250} y={1850} expr="sorriso" look={0.8} braco_e={0.2} braco_d={1.75} aba={0.6} />{f > to + 6 && <TextoPalco f={f} t="DIM-DOM!" x={1420} y={1050} de={to + 6} size={90} cor="#ffd640" />}</Palco>);
  const k = f >= pl ? 2 : f >= po ? 1 : f >= cr ? 0 : -1, tr = f >= cr ? 1 : 0;
  return (<Palco cam={[1104, 1150 + kick(f, cr, 14) + kick(f, po, 14) + kick(f, pl, 14), zoom(f - e, 1.25) * (1 + 0.06 * (pulse(f, cr, 8) + pulse(f, po, 8) + pulse(f, pl, 8))), 1.15]} luz="vivo"><CasaVo f={f} treme={tr * (1 - 0.6 * ramp(f, pl + 10, pl + 30))} />
    <Lipe f={f} x={1450} y={1850} expr={k >= 0 ? 'choque' : 'curioso'} look={-0.7} gesto={k >= 0 ? 'cabeca' : 'segura'} aba={0} />
    {k >= 0 && <Grito f={f} de={cr} x={760} y={560} t="CRÉC!" size={140} r={200} />}{k >= 1 && <Grito f={f} de={po} x={1480} y={520} t="POF!" size={140} r={200} />}{k >= 2 && <Grito f={f} de={pl} x={1104} y={900} t="PLIM!" size={140} r={200} />}</Palco>);
};

// 6: A vó abria a porta com o lenço torto, e dizia só: Ah. É você.
const s6 = (f) => {
  const co = wt(6, 'com') - 3, ah = wt(6, 'Ah') - 4, ab = easeOut(ramp(f, 4, 18));
  if (f < co) return (<Palco cam={[1104, 1250, zoom(f, 1.35), 1.15]} luz="vivo"><CasaVo f={f} aberta={ab} dentro={<Vo f={f} x={1104} y={1720} expr="neutro" look={0.3} gesto="segura" lenco={0.5} />} />
    <Lipe f={f} x={1450} y={1880} expr="sorriso" look={-0.7} gesto="acena" aba={0.5} /></Palco>);
  if (f < ah) return (<><Desf f={f} de={co}><CasaVo f={f} aberta={1} /></Desf><CloseVo f={f} expr="desconfiado" look={0.5} lenco={0.7} s={0.86} />
    <Tela><path d="M820,520 q60,-80 120,-10" stroke="#ffd640" strokeWidth={12} fill="none" strokeLinecap="round" /><TextoPalco f={f} t="TORTO" x={880} y={440} de={co + 6} size={80} cor="#ffd640" /></Tela></>);
  return (<><Desf f={f} de={ah}><CasaVo f={f} aberta={1} /></Desf><CloseVo f={f} expr="neutro" look={0.6} lenco={0.7} s={0.9} boca={boca(6, f, 'Ah', 'voce')} /><Balao f={f} t="AH. É VOCÊ." x={540} y={330} de={ah} size={90} /></>);
};

// 7: Na cozinha, sempre tinha um vaso quebrado. Foi o vento, ela dizia. Mas a janela tava fechada.
const s7 = (f) => {
  const fo = wt(7, 'Foi') - 3, ma = wt(7, 'Mas') - 3;
  if (f < fo) return (<Palco cam={[lerp(1100, 1104, ramp(f, 0, fo)), lerp(1300, 1550, smooth(ramp(f, 0, fo))), zoom(f, 1.3), 1.15]} luz="vivo"><CozinhaVo f={f} />
    <Vaso x={1104} y={1760} s={1.3} quebra={1} /><Lipe f={f} x={700} y={1820} expr="curioso" look={0.6} gesto="aponta" aba={0} /></Palco>);
  if (f < ma) return (<Palco cam={[1250, 1200, zoom(f - fo, 1.3), 1.15]} luz="vivo"><CozinhaVo f={f} />
    <Vo f={f} x={1300} y={1800} expr="neutro" look={-0.6} gesto="aponta" flip boca={boca(7, f, 'Foi', 'vento')} /><Vaso x={1700} y={1760} s={1.1} quebra={1} /></Palco>);
  return (<Palco cam={[460, 640, zoom(f - ma, 2.3) * (1 + 0.06 * pulse(f, wt(7, 'fechada') - 3, 10)), 1.8]} luz="vivo"><CozinhaVo f={f} />
    <rect x={430} y={600} width={40} height={90} rx={10} fill="#ffd640" stroke={INK} strokeWidth={7} />
    {f > wt(7, 'fechada') - 3 && <TextoPalco f={f} t="?" x={460} y={460} de={wt(7, 'fechada') - 3} size={200} cor="#ffd640" />}</Palco>);
};

// 8: No almoço, ela só falava: Come. Tá magro. E sempre tinha bolo de chocolate, que ela dizia que sobrou.
const s8 = (f) => {
  const ta = wt(8, 'Ta') - 3, e = wt(8, 'E') - 3, qu = wt(8, 'que') - 3;
  if (f < ta) return (<Palco cam={[1104, 1150, zoom(f, 1.25), 1.15]} luz="vivo"><CozinhaVo f={f} />
    <Lipe f={f} x={850} y={1300 + 0.28 * KID} expr="curioso" look={0.6} gesto="segura" sombra={false} /><Vo f={f} x={1400} y={1800} expr="neutro" look={-0.6} braco_e={0.3} braco_d={1.3} boca={boca(8, f, 'Come', 'Come')} />
    <MesaFrente /><Prato x={lerp(1250, 880, easeOut(ramp(f, wt(8, 'Come') - 6, wt(8, 'Come') + 6)))} y={1290} /></Palco>);
  if (f < e) return (<><Desf f={f} de={ta}><CozinhaVo f={f} /></Desf><CloseVo f={f} expr="desconfiado" look={-0.3} boca={boca(8, f, 'Ta', 'magro')} /><Balao f={f} t="COME. TÁ MAGRO." x={540} y={330} de={ta} size={84} /></>);
  if (f < qu) return (<Palco cam={[1104, 1150, zoom(f - e, 1.7), 1.4]} luz="vivo"><CozinhaVo f={f} /><MesaFrente /><Bolo x={1104} y={1300} s={1.1 * back(ramp(f, e, e + 10))} />
    {[0, 1, 2].map((i) => <Brilho key={i} x={[860, 1350, 1104][i]} y={[1000, 960, 880][i]} r={40 + 10 * Math.sin(f * 0.4 + i)} />)}</Palco>);
  return (<><Palco cam={[1250, 1150, zoom(f - qu, 1.35), 1.15]} luz="vivo"><CozinhaVo f={f} />
    <Vo f={f} x={1400} y={1800} expr="neutro" look={-0.5} gesto="ombros" boca={boca(8, f, 'que', 'sobrou')} /><MesaFrente /><Bolo x={950} y={1300} s={0.9} /></Palco>
    <Balao f={f} t="SOBROU." x={700} y={360} de={wt(8, 'sobrou') - 3} size={90} /></>);
};

// 9: No aniversário do Lipe, a família inteira abanou. A tia, o primo, até o cachorro.
const s9 = (f) => {
  const ab = wt(9, 'abanou') - 4, a = wt(9, 'A') - 3, ca = wt(9, 'cachorro') - 4;
  if (f < a) return (<><Palco cam={[1104, 1200, zoom(f, 1.15), 1.05]} luz="vivo"><Festa f={f} />
    {[[480, MAE, ADU], [1720, PAI, ADU]].map(([x, c, h], i) => <Gente key={i} f={f + i * 9} x={x} y={1800} h={h} {...c} seed={3 + i} expr="sorriso" look={i ? -0.6 : 0.6} gesto="comemora" aba={f > ab ? 1 : 0.2} />)}
    <Lipe f={f} x={1104} y={1820 - 40 * Math.abs(Math.sin(f * 0.3))} expr="sorriso" look={0} gesto="comemora" aba={1} /><Bolo x={1104} y={1540} s={0.55} /></Palco>
    <Selo f={f} t="ANIVERSÁRIO" y={330} de={6} size={86} cor="#e06a8a" /></>);
  const k = f >= ca ? 2 : f >= wt(9, 'primo') - 3 ? 1 : 0, cx = [700, 1250, 1500][k];
  return (<Palco cam={[cx, 1400, zoom(f - a, 1.7), 1.3]} luz="vivo"><Festa f={f} />
    <Gente f={f} x={700} y={1800} {...TIA} seed={6} expr="sorriso" look={0.4} gesto="acena" aba={1} />
    <Gente f={f + 5} x={1200} y={1810} h={KID} {...PRIMO} seed={7} expr="sorriso" look={0} gesto="comemora" aba={1} />
    <Cao f={f} x={1560} y={1830 - (k === 2 ? 40 * Math.abs(Math.sin(f * 0.5)) : 0)} h={330} aba={k === 2 ? 1 : 0.4} /></Palco>);
};

// 10: A vó, não. Ficou no canto, de braço cruzado, segurando o lenço com as duas mãos.
const s10 = (f) => {
  const fi = wt(10, 'Ficou') - 3, se = wt(10, 'segurando') - 3;
  if (f < fi) return (<><Desf f={f} de={0}><Festa f={f} /></Desf><CloseVo f={f} expr="desconfiado" look={0.6} s={0.86} /></>);
  if (f < se) return (<Palco cam={[lerp(1104, 1850, smooth(ramp(f, fi, fi + 30))), 1250, zoom(f - fi, 1.35), 1.2]} luz="vivo"><Festa f={f} />
    <Gente f={f} x={900} y={1800} {...TIA} seed={6} expr="sorriso" look={0.4} gesto="acena" aba={1} /><Vo f={f} x={1900} y={1790} expr="neutro" look={-0.6} gesto="maos_peito" /></Palco>);
  return (<Palco cam={[1900, 1050, zoom(f - se, 1.8), 1.4]} luz="vivo"><Festa f={f} />
    <Vo f={f} x={1900} y={1790} expr="preocupado" look={-0.4} gesto="cabeca" tilt={-3 + 2 * Math.sin(f * 0.3)} /></Palco>);
};

// 11: No domingo seguinte, o Lipe explodiu: Você nunca fica feliz comigo, vó! Eu não venho mais!
const s11 = (f) => {
  const vo = wt(11, 'Voce') - 3, eu = wt(11, 'Eu') - 3;
  if (f < vo) return (<Palco cam={[1104, 1300, zoom(f, 1.3), 1.15]} luz="tarde"><CasaVo f={f} luz="tarde" aberta={1} dentro={<Vo f={f} x={1104} y={1720} expr="neutro" look={0.5} gesto="segura" />} />
    <Lipe f={f} x={1450} y={1880} expr="bravo" look={-0.8} gesto="cintura" shake={0} tilt={4 * Math.sin(f * 0.5)} /></Palco>);
  if (f < eu) return (<><Desf f={f} de={vo} luz="tarde"><CasaVo f={f} luz="tarde" aberta={1} /></Desf><CloseLipe f={f} expr="bravo" look={-0.5} boca={boca(11, f, 'Voce', 'vo')} shake={0.5} lagrima={0.3} />
    <Balao f={f} t="VOCÊ NUNCA FICA FELIZ COMIGO!" x={540} y={330} de={vo} size={62} /></>);
  return (<><Palco cam={[1250, 1250 + kick(f, wt(11, 'mais') - 2, 16), zoom(f - eu, 1.5), 1.25]} luz="tarde"><CasaVo f={f} luz="tarde" aberta={1} dentro={<Vo f={f} x={1104} y={1720} expr="choque" look={0.5} gesto="maos_peito" />} />
    <Lipe f={f} x={1450} y={1880} expr="bravo" look={-0.8} gesto="punho" boca={boca(11, f, 'Eu', 'mais')} /></Palco><Balao f={f} t="EU NÃO VENHO MAIS!" x={540} y={330} de={eu} size={80} /></>);
};

// 12: A vó não disse nada. Só fechou a porta, devagarinho.
const s12 = (f) => {
  const so = wt(12, 'So') - 3;
  if (f < so) return (<><Desf f={f} de={0} luz="tarde"><CasaVo f={f} luz="tarde" aberta={1} /></Desf><CloseVo f={f} expr="preocupado" look={0} s={0.86 * (1 - 0.04 * smooth(ramp(f, 4, 30)))} lagrima={0.15 + ((f / 50) % 0.6)} /></>);
  const fe = 1 - smooth(ramp(f, so + 6, D(12) + 10));
  return (<Palco cam={[1104, 1250, zoom(f - so, 1.4), 1.2]} luz="tarde"><CasaVo f={f} luz="tarde" aberta={fe} dentro={<Vo f={f} x={1104} y={1720} expr="preocupado" look={0} gesto="segura" />} /></Palco>);
};

// 13: Mas no meio da rua, o Lipe lembrou: tinha esquecido a bola. E voltou.
const Bolinha = ({x, y, r = 60}) => (<g><circle cx={x} cy={y} r={r} fill="#e0463a" stroke={INK} strokeWidth={8} /><path d={`M${x - r},${y} Q${x},${y - r * 0.6} ${x + r},${y}`} stroke="#fff" strokeWidth={10} fill="none" /></g>);
const s13 = (f) => {
  const le = wt(13, 'lembrou') - 3, e = wt(13, 'E', 0) - 3;
  if (f < le) return (<Palco cam={[1104, 1270, zoom(f, 1.3), 1.15]} luz="tarde"><Rua luz="tarde" f={f} scroll={f * 8} /><Lipe f={f} x={1104} y={1800} expr="bravo" look={0.6} walk={0.6} tilt={4} /></Palco>);
  if (f < e) return (<><Desf f={f} de={le} luz="tarde"><Rua luz="tarde" f={f} /></Desf><CloseLipe f={f} expr={f > le + 10 ? 'choque' : 'curioso'} look={-0.5} gesto="cabeca" />
    <Tela><g transform={`translate(860,${520 + 10 * Math.sin(f * 0.3)})`}><circle cx={0} cy={0} r={130} fill="#fff6e2" stroke={INK} strokeWidth={8} /><Bolinha x={0} y={0} r={80} /></g></Tela></>);
  return (<Palco cam={[1104, 1270, zoom(f - e, 1.3), 1.15]} luz="tarde"><Rua luz="tarde" f={f} scroll={-(f - e) * 14} /><Lipe f={f} x={1104} y={1800} expr="preocupado" look={-0.8} run={1} flip /><LinhasVel f={f} x={1350} y={1500} h={400} dir={1} n={4} /></Palco>);
};

// 14: Pela janela da cozinha, ele viu a vó. Sozinha. Olhando uma foto dele.
const s14 = (f) => {
  const so = wt(14, 'Sozinha') - 3, ol = wt(14, 'Olhando') - 3;
  if (f < so) return (<Palco cam={[1104, 1250, zoom(f, 1.0), 1.0]} luz="tarde"><g transform="translate(497,435) scale(0.55)"><CozinhaVo f={f} luz="tarde" /><Vo f={f} x={1104} y={1300 + 0.28 * ADU} expr="preocupado" look={0} gesto="segura" sombra={false} /><MesaFrente /></g>
    <ParedeJanela /><Lipe f={f} x={lerp(560, 720, ramp(f, 0, 20))} y={1960} expr="curioso" look={0.9} gesto="segura" sombra={false} /></Palco>);
  if (f < ol) return (<Palco cam={[1104, 1000, zoom(f - so, 1.9), 1.5]} luz="tarde"><g transform="translate(497,435) scale(0.55)"><CozinhaVo f={f} luz="tarde" /><Vo f={f} x={1104} y={1300 + 0.28 * ADU} expr="preocupado" look={0} gesto="segura" sombra={false} /><MesaFrente /></g><ParedeJanela /></Palco>);
  return (<><Desf f={f} de={ol} luz="tarde"><CozinhaVo f={f} luz="tarde" /></Desf><CloseVo f={f} expr="sorriso" look={0} lagrima={0.2 + ((f / 46) % 0.7)} />
    <Tela><g transform={`translate(540,${1640 + 6 * Math.sin(f * 0.2)}) rotate(-6)`}><Foto s={2.2} /></g></Tela></>);
};

// 15: Ela desamarrou o lenço. E as orelhas dela abanaram tanto que derrubaram o vaso. Créc!
const s15 = (f) => {
  const ds = wt(15, 'desamarrou') - 3, e = wt(15, 'E') - 3, de = wt(15, 'derrubaram') - 3, cr = wt(15, 'Crec') - 2;
  if (f < e) { const t = easeOut(ramp(f, ds, e - 2)); return (<><Desf f={f} de={0} luz="tarde"><CozinhaVo f={f} luz="tarde" /></Desf>
    <CloseVo f={f} expr="curioso" look={0} gesto="cabeca" lenco={t < 0.6 ? t : null} aba={t >= 0.6 ? 0 : null} s={0.86 * (1 + 0.06 * t)} />
    {t >= 0.6 && <Tela><g transform={`translate(${540 + 500 * (t - 0.6)},${700 - 500 * (t - 0.6)}) rotate(${200 * (t - 0.6)})`}><path d="M-120,0 Q0,-80 120,0 Q0,60 -120,0 Z" fill={LENCO} stroke={INK} strokeWidth={8} /></g></Tela>}</>); }
  if (f < de) return (<><Desf f={f} de={e} luz="vivo"><CozinhaVo f={f} luz="tarde" /></Desf><CloseVo f={f} expr="sorriso" look={0} lenco={null} aba={easeOut(ramp(f, e, e + 8))} s={0.86} />
    <Tela><LinhasVel f={f} x={120} y={800} h={400} dir={-1} n={4} /><LinhasVel f={f} x={960} y={800} h={400} dir={1} n={4} /><TextoPalco f={f} t="FLAP FLAP FLAP" x={540} y={520} de={e + 6} size={100} cor="#ffd640" /></Tela></>);
  const q = f >= cr ? 1 : 0;
  return (<Palco cam={[1104, 1150 + kick(f, cr, 22), zoom(f - de, 1.25) * (1 + 0.08 * pulse(f, cr, 10)), 1.15, kick(f, cr, 3)]} luz="tarde"><CozinhaVo f={f} luz="tarde" vasos={false} />
    <Vo f={f} x={880} y={1800 - 70 * Math.abs(Math.sin(f * 0.35))} expr="sorriso" look={0.4} gesto="comemora" lenco={null} aba={1} />
    <rect x={1250} y={1180} width={300} height={24} fill="#8a5a32" stroke={INK} strokeWidth={7} />
    {q ? <Vaso x={1420} y={1760} s={0.9} quebra={easeOut(ramp(f, cr, cr + 6))} /> : <Vaso x={lerp(1400, 1440, ramp(f, de, cr))} y={lerp(1180, 1760, Math.pow(ramp(f, de + 6, cr), 2))} s={0.9} />}
    {q > 0 && <Grito f={f} de={cr} x={1350} y={1050} t="CRÉC!" />}</Palco>);
};

// 16: Era isso. Todo domingo, quando a campainha tocava, ela abanava tanto que quebrava a cozinha.
const s16 = (f) => {
  const to = wt(16, 'Todo') - 3, el = wt(16, 'ela') - 3, qb = wt(16, 'quebrava') - 3;
  if (f < to) return (<><Desf f={f} de={0} luz="tarde"><ParedeJanela /></Desf><CloseLipe f={f} expr={f > 8 ? 'choque' : 'curioso'} look={0} shake={f > 8 ? 0.5 : 0} s={0.86 * (1 + 0.1 * easeOut(ramp(f, 8, 16)))} /></>);
  if (f < el) return (<><Palco cam={[1380, 1250, zoom(f - to, 2.0), 1.6]} luz="sepia"><CasaVo f={f} /><Lipe f={f} x={1250} y={1850} expr="sorriso" look={0.8} braco_e={0.2} braco_d={1.75} aba={0.6} />
    {f > wt(16, 'tocava') - 3 && <TextoPalco f={f} t="DIM-DOM!" x={1420} y={1050} de={wt(16, 'tocava') - 3} size={90} cor="#ffd640" />}</Palco><Selo f={f} t="TODO DOMINGO" y={330} de={to + 3} size={84} cor="#c08a52" /></>);
  const pulos = Math.abs(Math.sin((f - el) * 0.35));
  return (<Palco cam={[1104, 1150 + kick(f, qb, 18), zoom(f - el, 1.25), 1.15, kick(f, qb, 3)]} luz="sepia"><CozinhaVo f={f} vasos={f < qb} />
    <Vo f={f} x={1104} y={1800 - 120 * pulos} expr="sorriso" look={0} gesto="comemora" lenco={null} aba={1} />
    {f >= qb && <><Vaso x={700} y={1780} s={0.9} quebra={easeOut(ramp(f, qb, qb + 6))} /><Prato x={1600} y={1780 - 300 * Math.sin(Math.PI * ramp(f, qb, qb + 14))} s={0.8} /><Grito f={f} de={qb} x={1104} y={560} t="CRÉC! POF!" size={120} r={240} /></>}</Palco>);
};

// 17: E amarrava o lenço correndo, antes de abrir a porta. As orelhas da vó abanavam igual às dele.
const s17 = (f) => {
  const an = wt(17, 'antes') - 3, as = wt(17, 'As') - 3, ig = wt(17, 'igual') - 3;
  if (f < an) { const t = ramp(f, 6, an - 4); return (<><Desf f={f} de={0} luz="sepia"><CozinhaVo f={f} /></Desf><CloseVo f={f} expr="choque" look={0.6 * Math.sin(f * 0.6)} lenco={t > 0.4 ? 0.8 * (1 - t) : null} aba={t <= 0.4 ? 1 : null} shake={0.6} /></>); }
  if (f < as) return (<Palco cam={[1104, 1250, zoom(f - an, 1.35), 1.2]} luz="sepia"><CasaVo f={f} dentro={<Vo f={f} x={lerp(900, 1104, ramp(f, an, an + 12))} y={1720} walk={f < an + 12 ? 0.8 : 0} expr="neutro" look={0.4} gesto="segura" lenco={0.7} />} aberta={easeOut(ramp(f, an + 12, an + 24))} /></Palco>);
  return (<><Palco cam={[1104, 1150, zoom(f - as, 1.25), 1.15]} luz="tarde"><Sala luz="tarde" f={f} />
    <Vo f={f} x={1400} y={1800} expr="sorriso" look={-0.6} gesto="comemora" lenco={null} aba={1} /><Lipe f={f} x={780} y={1810} expr="sorriso" look={0.6} gesto="comemora" aba={1} />
    {f >= ig && <TextoPalco f={f} t="=" x={1104} y={900} de={ig} size={220} cor="#ffd640" />}</Palco></>);
};

// 18: E na mesa, um bolo de chocolate. O favorito do Lipe. Com um bilhete: Pra quando ele voltar.
const s18 = (f) => {
  const o = wt(18, 'O') - 3, cm = wt(18, 'Com') - 3;
  if (f < o) return (<Palco cam={[1104, 1150, zoom(f, 1.5), 1.3]} luz="tarde"><CozinhaVo f={f} luz="tarde" vasos={false} /><MesaFrente /><Bolo x={1104} y={1300} s={1.1} /><Poeira f={f} x={1104} y={1000} de={4} r={400} n={16} /></Palco>);
  if (f < cm) return (<><Desf f={f} de={o} luz="tarde"><CozinhaVo f={f} luz="tarde" /></Desf><CloseLipe f={f} expr="sorriso" look={0} lagrima={0.2 + ((f / 40) % 0.7)} /><Selo f={f} t="O FAVORITO" y={330} de={o + 4} size={86} cor="#6a3a22" /></>);
  return (<Palco cam={[1290, 1250, zoom(f - cm, 2.3), 1.8]} luz="tarde"><CozinhaVo f={f} luz="tarde" vasos={false} /><MesaFrente /><Bolo x={1104} y={1300} s={1.1} bilhete f={f} />
    <Brilho x={1440} y={1150} r={40 + 10 * Math.sin(f * 0.4)} /></Palco>);
};

// 19: O Lipe entrou correndo: Vó! Por que você escondia?
const s19 = (f) => {
  const vo = wt(19, 'Vo') - 3, po = wt(19, 'Por') - 3;
  if (f < vo) return (<Palco cam={[1104, 1250, zoom(f, 1.25), 1.15]} luz="tarde"><CozinhaVo f={f} luz="tarde" vasos={false} />
    <Vo f={f} x={1500} y={1800} expr="choque" look={-0.8} gesto="up" lenco={null} aba={1} /><Lipe f={f} x={lerp(200, 800, easeOut(ramp(f, 0, vo)))} y={1810} run={1} expr="sorriso" look={0.8} aba={0.8} /><LinhasVel f={f} x={500} y={1500} h={400} dir={-1} n={4} /></Palco>);
  if (f < po) return (<Palco cam={[1150, 1150, zoom(f - vo, 1.5), 1.25]} luz="tarde"><CozinhaVo f={f} luz="tarde" vasos={false} />
    <Vo f={f} x={1450} y={1800} expr="choque" look={-0.8} gesto="cabeca" lenco={null} aba={0.6} /><Lipe f={f} x={850} y={1810} expr="sorriso" look={0.8} gesto="acena" aba={0.8} boca={boca(19, f, 'Vo', 'Vo')} /></Palco>);
  return (<><Desf f={f} de={po} luz="tarde"><CozinhaVo f={f} luz="tarde" /></Desf><CloseLipe f={f} expr="curioso" look={0.4} aba={0.5} boca={boca(19, f, 'Por', 'escondia')} /><Balao f={f} t="POR QUE VOCÊ ESCONDIA?" x={540} y={330} de={po} size={72} /></>);
};

// 20: A vó ficou vermelha: Vó tem que ser séria, ué. E vaso é caro.
const s20 = (f) => {
  const v2 = wt(20, 'Vo', 1) - 3, e = wt(20, 'E') - 3;
  if (f < e) return (<><Desf f={f} de={0} luz="tarde"><CozinhaVo f={f} luz="tarde" /></Desf><CloseVo f={f} expr={f < v2 ? 'preocupado' : 'neutro'} look={-0.5 * Math.sin(f * 0.15)} lenco={null} aba={0.5}
    boca={boca(20, f, 'Vo', 'ue')} s={0.86 * (1 + 0.04 * smooth(ramp(f, 0, e)))} /><Vermelho a={0.3 + 0.35 * ramp(f, 4, 20)} />{f >= v2 && <Balao f={f} t="VÓ TEM QUE SER SÉRIA, UÉ." x={540} y={330} de={v2} size={70} />}</>);
  return (<><Palco cam={[1250, 1250, zoom(f - e, 1.35), 1.15]} luz="tarde"><CozinhaVo f={f} luz="tarde" vasos={false} />
    <Vo f={f} x={1100} y={1800} expr="desconfiado" look={0.6} gesto="aponta" lenco={null} aba={0.6} boca={boca(20, f, 'E', 'caro')} /><Vaso x={1650} y={1780} s={1} quebra={1} />
    <Lipe f={f} x={650} y={1810} expr="sorriso" look={0.6} gesto="maos_peito" aba={1} /></Palco><Balao f={f} t="E VASO É CARO." x={540} y={330} de={e} size={84} /></>);
};

// 21: O Lipe riu e abraçou a vó bem forte. As quatro orelhas abanaram juntas. E o lustre? Já era.
const s21 = (f) => {
  const as = wt(21, 'As') - 3, e = wt(21, 'E', 1) - 3, ja = wt(21, 'Ja') - 3;
  const par = (yy = 1800, cor = 'tarde') => (<><Vo f={f} x={1230} y={yy} expr="sorriso" look={-0.6} gesto="abraco" lenco={null} aba={f > as ? 1 : 0.4} lagrima={0.3} />
    <Lipe f={f} x={960} y={yy + 10} expr="sorriso" look={0.6} gesto="abraco" aba={f > as ? 1 : 0.5} /></>);
  if (f < as) return (<Palco cam={[1104, 1350, zoom(f, 1.5), 1.25]} luz="tarde"><Festa f={f} luz="tarde" balas={false} />{par()}
    {[0, 1].map((i) => { const t = (f * 0.012 + i * 0.5) % 1; return <path key={i} transform={`translate(${1100 + 20 * Math.sin(f * 0.1 + i)},${880 - 200 * t}) scale(${0.6 * Math.sin(t * Math.PI)})`} d="M0,40 C-80,-10 -50,-60 0,-25 C50,-60 80,-10 0,40 Z" fill="#e0463a" stroke={INK} strokeWidth={6} />; })}</Palco>);
  if (f < e) return (<Palco cam={[1104, 1150, zoom(f - as, 1.2), 1.1]} luz="vivo"><Festa f={f} balas={false} />{par()}
    <LinhasVel f={f} x={700} y={1000} h={400} dir={-1} n={4} /><LinhasVel f={f} x={1500} y={1000} h={400} dir={1} n={4} /><TextoPalco f={f} t="FLAP FLAP FLAP FLAP" x={1104} y={760} de={as + 8} size={90} cor="#ffd640" /></Palco>);
  const q = easeOut(ramp(f, e + 4, ja));
  return (<Palco cam={[1104, lerp(900, 1200, q) + kick(f, ja + 2, 26), zoom(f - e, 1.15) * (1 + 0.08 * pulse(f, ja + 2, 10)), 1.05, kick(f, ja + 2, 3)]} luz="vivo"><Festa f={f} lustre={f < ja ? 0.04 + 0.5 * q : 0.5} balas={false} />
    {f < ja + 2 && <Lustre x={1104} y={520 + 420 * Math.pow(ramp(f, e + 10, ja + 2), 2)} f={f} />}
    {par()}{f >= ja + 2 && <><Pufe f={f} x={1500} y={1800} de={ja + 2} r={260} /><Grito f={f} de={ja + 2} x={1500} y={1100} t="CRASH!" /></>}</Palco>);
};

// 22: Desde aquele domingo, a vó abre a porta sem lenço. E só compra vaso de plástico.
const s22 = (f) => {
  const e = wt(22, 'E') - 3, pl = wt(22, 'plastico') - 4;
  if (f < e) return (<Palco cam={[1104, 1250, zoom(f, 1.35), 1.15]} luz="vivo"><CasaVo f={f} aberta={easeOut(ramp(f, 6, 20))} dentro={<Vo f={f} x={1104} y={1720 - 50 * Math.abs(Math.sin(f * 0.35))} expr="sorriso" look={0.4} gesto="comemora" lenco={null} aba={1} />} />
    <Lipe f={f} x={1450} y={1880} expr="sorriso" look={-0.7} gesto="comemora" aba={1} /></Palco>);
  return (<><Palco cam={[1080, 900, zoom(f - e, 2.0), 1.6]} luz="vivo"><CozinhaVo f={f} plastico />
    {f >= pl && [0, 1].map((i) => <TextoPalco key={i} f={f} t="BOING" x={[920, 1260][i]} y={[480, 440][i]} de={pl + i * 5} size={70} cor="#ffffff" />)}</Palco>
    <Selo f={f} t="VASO DE PLÁSTICO" y={330} de={pl} size={80} cor="#40b090" /></>);
};

// 23: Tem amor que não abana. Mas faz bolo todo domingo.
const s23 = (f) => {
  const ma = wt(23, 'Mas') - 3;
  return (<><Palco cam={[lerp(1104, 1130, smooth(ramp(f, 0, 150))), lerp(1250, 1200, smooth(ramp(f, 0, 150))), 1.35 * (1 + 0.0012 * f), 1.2]} luz="tarde"><CozinhaVo f={f} luz="tarde" plastico />
    <Lipe f={f} x={850} y={1300 + 0.28 * KID} expr="sorriso" look={0.6} gesto="segura" aba={0.6} sombra={false} />
    <Vo f={f} x={1380} y={1300 + 0.28 * ADU} expr="sorriso" look={-0.6} gesto="segura" lenco={null} aba={0.6} sombra={false} /><MesaFrente /><Bolo x={1104} y={1300} s={0.8} /></Palco>
    <Moral f={f} de={3} size={88} linhas={['TEM AMOR', 'QUE NÃO *ABANA.*', ...(f >= ma ? ['MAS FAZ *BOLO*', 'TODO DOMINGO.'] : [' ', ' '])]} /></>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23];
