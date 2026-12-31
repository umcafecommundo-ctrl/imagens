// Fábula "A cantiga da mãe" (01/01/2027) — original, com as MUDANÇAS DE 05/12.
// Nesta cidade, cada pessoa tem uma música que toca quando ela chega. A cantiga de ninar da mãe nunca foi dela: era a do Lipe.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, SofaFrente, Cozinha, Quarto, Rua, Escola, SalaAula, Ceu,
  Brilho, Poeira, Pufe, Estrela, TextoPalco, Cachorro, Foco,
  LIPE, LIPE_PIJAMA, PAI, MAE, VO, GENTE, KID, ADU, INK, mul,
  wt, boca, lerp, ramp, smooth, easeOut, kick, pulse, clamp, rnd, camClose} from '../kit';

const CAPA = 36;
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const fala = (f, v = 0.5) => 0.25 + v * Math.abs(Math.sin(f * 0.5));
const MAE_ROCK = {...MAE, roupa: '#2b2b3a', calca: '#2a2a40'};
const Lipe = (p) => <Pessoa h={KID} seed={2} {...LIPE} {...p} />;
const LipeP = (p) => <Pessoa h={KID} seed={2} {...LIPE_PIJAMA} {...p} />;
const Mae = (p) => <Pessoa h={ADU} seed={7} {...MAE} {...p} />;
const Vo = (p) => <Pessoa h={930} seed={13} {...VO} {...p} />;
const Pai = (p) => <Pessoa h={ADU} seed={9} {...PAI} {...p} />;
const CL = (p) => <Close s={0.86} {...LIPE} {...p} />;
const CLP = (p) => <Close s={0.86} {...LIPE_PIJAMA} {...p} />;
const CM = (p) => <Close s={0.78} {...MAE} {...p} />;
const CV = (p) => <Close s={0.78} {...VO} {...p} />;
const Desf = ({f, de = 0, luz = 'vivo', children, z0 = 1.2, cy = 1150}) => (<Palco cam={[1104, cy, camClose(f, z0, 1.0, de), 1.0]} luz={luz} desfoque={14}>{children}</Palco>);
const Verm = ({f, de}) => <div style={{position: 'absolute', inset: 0, background: '#ff2a2a', opacity: 0.22 * ramp(f, de, de + 10), mixBlendMode: 'multiply'}} />;
/** boca de quem fala (ponta da boca no palco), para objetos na boca */
const bocaXY = (x, y, h) => [x, y - 560 * h / 760];

// ---------------------------------------------------------------- notas musicais
const Nota = ({x, y, s = 1, cor = '#5fd0ff', rot = 0, dupla = false}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <ellipse cx={0} cy={0} rx={30} ry={22} transform="rotate(-20)" fill={cor} stroke={INK} strokeWidth={7} />
  <line x1={24} y1={-6} x2={24} y2={-120} stroke={INK} strokeWidth={9} strokeLinecap="round" />
  {dupla ? <><ellipse cx={100} cy={-20} rx={30} ry={22} transform="rotate(-20,100,-20)" fill={cor} stroke={INK} strokeWidth={7} />
    <line x1={124} y1={-26} x2={124} y2={-140} stroke={INK} strokeWidth={9} strokeLinecap="round" />
    <path d="M24,-120 L124,-140 L124,-110 L24,-90 Z" fill={cor} stroke={INK} strokeWidth={7} strokeLinejoin="round" /></>
    : <path d="M24,-120 q40,20 44,60 q-14,-26 -44,-28 Z" fill={cor} stroke={INK} strokeWidth={6} strokeLinejoin="round" />}
</g>);
const Coracao = ({x, y, s = 1, cor = '#ff6a9a', rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M0,30 C-70,-20 -50,-80 0,-50 C50,-80 70,-20 0,30 Z" fill={cor} stroke={INK} strokeWidth={7} strokeLinejoin="round" /></g>);
const Raio = ({x, y, s = 1, cor = '#ff3a3a', rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M10,-70 L-30,5 L0,5 L-15,70 L35,-15 L5,-15 Z" fill={cor} stroke={INK} strokeWidth={7} strokeLinejoin="round" /></g>);
const ESTILOS = {
  ninar: {cores: ['#9fd8ff', '#c8b0ff', '#ffffff'], vel: 0.6, sway: 70, rotA: 10},
  corneta: {cores: ['#ff9a3c', '#ffd640'], vel: 1.4, sway: 40, rotA: 35},
  afinada: {cores: ['#ffd640', '#fff3a0'], vel: 1.0, sway: 50, rotA: 10},
  rock: {cores: ['#ff3a3a', '#ffd640'], vel: 1.8, sway: 30, rotA: 30},
  samba: {cores: ['#ffd640', '#7dff9a'], vel: 1.3, sway: 60, rotA: 25},
  suspense: {cores: ['#7a5ab0', '#3a2a5a'], vel: 0.7, sway: 20, rotA: 5},
  violino: {cores: ['#ff6a9a', '#ffb0d0'], vel: 0.8, sway: 60, rotA: 15},
  mix: {cores: ['#ffd640', '#ff3a3a', '#9fd8ff', '#7dff9a', '#ff6a9a'], vel: 1.2, sway: 60, rotA: 20},
};
/** notas que sobem de (x,y) sem parar; tipo = estilo */
const Notas = ({f, x, y, tipo = 'ninar', n = 6, sobe = 650, larg = 260, s = 1, de = -999, op = 1, seed = 'n'}) => {
  if (f < de || op <= 0) return null;
  const E = ESTILOS[tipo]; const per = 70;
  return (<g opacity={op}>{Array.from({length: n}, (_, i) => {
    const t = (((f - de) * E.vel + i * per / n) % per) / per;
    const px = x + (rnd(seed + i) - 0.5) * larg + Math.sin(f * 0.08 + i * 2) * E.sway * t;
    const py = y - t * sobe;
    const a = Math.min(1, t * 6) * Math.min(1, (1 - t) * 4) * clamp((f - de) / 6);
    const cor = E.cores[i % E.cores.length];
    const rot = Math.sin(f * 0.2 + i) * E.rotA;
    const sc = s * (0.7 + 0.4 * rnd(seed + 'k' + i));
    return (<g key={i} opacity={a}>
      {tipo === 'violino' && i % 2 ? <Coracao x={px} y={py} s={sc} cor={cor} rot={rot} />
        : tipo === 'rock' && i % 3 === 2 ? <Raio x={px} y={py} s={sc * 1.2} cor={cor} rot={rot} />
          : <Nota x={px} y={py} s={sc} cor={cor} rot={rot} dupla={i % 2 === 1} />}
    </g>);
  })}</g>);
};
/** Zzz subindo */
const Zzz = ({f, x, y, s = 1, de = 0}) => (f < de ? null : <g>{[0, 1, 2].map((i) => { const t = (((f - de) * 0.8 + i * 20) % 60) / 60;
  return <text key={i} x={x + 40 * i + 20 * Math.sin(f * 0.1 + i)} y={y - t * 260} fontFamily="Anton" fontSize={(70 + i * 20) * s} fill="#ffffff" stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={Math.min(1, (1 - t) * 3)}>Z</text>; })}</g>);

// ---------------------------------------------------------------- objetos
/** corneta saindo da boca para o lado (dir=1 direita) */
const Corneta = ({x, y, s = 1, dir = 1, treme = 0, f = 0}) => (<g transform={`translate(${x},${y + treme * 6 * Math.sin(f * 2)}) scale(${dir * s},${s}) rotate(-6)`}>
  <rect x={0} y={-14} width={150} height={28} rx={10} fill="#ffc83a" stroke={INK} strokeWidth={7} />
  <rect x={50} y={-44} width={20} height={34} rx={6} fill="#e0a020" stroke={INK} strokeWidth={5} /><rect x={85} y={-44} width={20} height={34} rx={6} fill="#e0a020" stroke={INK} strokeWidth={5} />
  <path d="M150,-16 L240,-70 L240,70 L150,16 Z" fill="#ffd640" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <ellipse cx={240} cy={0} rx={22} ry={72} fill="#e0a020" stroke={INK} strokeWidth={8} />
</g>);
const Guitarra = ({x, y, s = 1, rot = -35}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={60} y={-16} width={300} height={32} rx={6} fill="#6a4224" stroke={INK} strokeWidth={7} />
  <rect x={350} y={-28} width={70} height={56} rx={12} fill="#2a2a3a" stroke={INK} strokeWidth={7} />
  <path d="M-130,0 C-130,-110 -40,-120 0,-70 C30,-110 110,-80 90,0 C110,80 30,110 0,70 C-40,120 -130,110 -130,0 Z" fill="#e0322a" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <circle cx={-20} cy={0} r={22} fill="#2a2a3a" stroke={INK} strokeWidth={5} />
  {[-8, 0, 8].map((d) => <line key={d} x1={-60} y1={d} x2={410} y2={d * 0.6} stroke="#f4ecd8" strokeWidth={3} />)}
</g>);
/** foto antiga num porta-retrato: a mãe jovem de jaqueta e guitarra */
const Foto = ({x, y, s = 1, f = 0, rot = 0, rock = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-260} y={-330} width={520} height={660} rx={14} fill="#a06a3a" stroke={INK} strokeWidth={12} />
  <rect x={-215} y={-285} width={430} height={570} fill={rock ? '#ffcf7a' : '#e9d6ae'} stroke={INK} strokeWidth={7} />
  <g transform="translate(0,270) scale(0.62)"><Pessoa f={f} x={0} y={0} h={760} seed={7} {...MAE_ROCK} expr="sorriso" gesto="segura" look={0} tilt={rock ? 8 * Math.sin(f * 0.6) : 0} sombra={false} />
    <Guitarra x={30} y={-240} s={0.9} rot={-25} /></g>
  {rock > 0 && <rect x={-215} y={-285} width={430} height={570} fill="#ffffff" opacity={0.15 * Math.abs(Math.sin(f * 0.8))} />}
</g>);
const Estante = ({x = 1780, f = 0, treme = 0}) => (<g transform={`translate(${treme * 10 * Math.sin(f * 2.2)},0)`}>
  <rect x={x - 230} y={760} width={460} height={800} fill="#8a5a32" stroke={INK} strokeWidth={9} />
  {[960, 1170, 1380].map((y) => <rect key={y} x={x - 210} y={y} width={420} height={18} fill="#6f4a2a" />)}
  {Array.from({length: 7}, (_, i) => <rect key={i} x={x - 200 + i * 56} y={830 + (i % 2) * 14} width={44} height={120 - (i % 2) * 14} fill={['#c0453a', '#4f8fc0', '#e0a43c', '#5aa36f', '#7a5ab0', '#d9634f', '#4f8fc0'][i]} stroke={INK} strokeWidth={4}
    transform={treme ? `rotate(${6 * Math.sin(f * 1.7 + i)},${x - 178 + i * 56},950)` : undefined} />)}
  {Array.from({length: 6}, (_, i) => <rect key={'b' + i} x={x - 190 + i * 64} y={1050 + (i % 2) * 10} width={50} height={110 - (i % 2) * 10} fill={['#e0a43c', '#5aa36f', '#c0453a', '#7a5ab0', '#4f8fc0', '#d9634f'][i]} stroke={INK} strokeWidth={4} />)}
  <circle cx={x} cy={1290} r={60} fill="#e8a0c8" stroke={INK} strokeWidth={6} />
</g>);
const Aquario = ({x, y, f = 0, peixe = null}) => (<g>
  <rect x={x - 170} y={y} width={340} height={40} fill="#8a5a32" stroke={INK} strokeWidth={7} />
  <rect x={x - 150} y={y - 230} width={300} height={230} rx={16} fill="#bfe8ff" stroke={INK} strokeWidth={8} opacity={0.95} />
  <rect x={x - 142} y={y - 190} width={284} height={184} fill="#6cc0f0" opacity={0.8} />
  {peixe === null && <Peixe x={x + 30 * Math.sin(f * 0.1)} y={y - 100} />}
</g>);
const Peixe = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M-55,0 C-30,-40 40,-40 55,0 C40,40 -30,40 -55,0 Z" fill="#ff8a2a" stroke={INK} strokeWidth={6} />
  <path d="M-50,0 L-90,-30 L-90,30 Z" fill="#ff8a2a" stroke={INK} strokeWidth={6} strokeLinejoin="round" /><circle cx={28} cy={-8} r={8} fill={INK} /></g>);
const Bebe = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={0} rx={120} ry={70} fill="#9fd8ff" stroke={INK} strokeWidth={8} />
  <circle cx={-60} cy={-15} r={48} fill="#f3c9a2" stroke={INK} strokeWidth={7} />
  <path d="M-78,-20 q8,-8 16,0 M-50,-20 q8,-8 16,0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
  <path d="M-75,0 q14,10 28,0" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" /><path d="M-85,-58 q20,-20 40,-4" fill="none" stroke="#5b3a1e" strokeWidth={10} strokeLinecap="round" /></g>);
/** coberta por cima de quem está sentado na cama do Quarto */
const Coberta = ({x0 = 1560, x1 = 2160, y = 1400, cor = '#6fa8d6'}) => (<path d={`M${x0},${y} Q${(x0 + x1) / 2},${y - 50} ${x1},${y} L${x1},${y + 170} L${x0},${y + 170} Z`} fill={cor} stroke={INK} strokeWidth={9} strokeLinejoin="round" />);
const Raios = ({f, de}) => (f < de ? null : <rect x={-200} y={-200} width={2600} height={2600} fill="#ffffff" opacity={0.6 * (1 - ramp(f, de, de + 6))} />);

// ---------------------------------------------------------------- cenários
/** mercado: prateleiras coloridas, caixa com esteira (sem marcas) */
const Mercado = ({f}) => (<g>
  <rect x={0} y={0} width={2208} height={1560} fill="#eef3e6" />
  {[200, 760, 1320].map((x) => <g key={x}><rect x={x} y={420} width={500} height={1140} fill="#d9dfe4" stroke={INK} strokeWidth={8} />
    {[620, 860, 1100, 1340].map((y, j) => <g key={y}><rect x={x + 10} y={y} width={480} height={16} fill="#9aa4ae" />
      {Array.from({length: 6}, (_, k) => <rect key={k} x={x + 24 + k * 78} y={y - 120 + (k % 2) * 16} width={62} height={120 - (k % 2) * 16} rx={6} fill={['#e0583a', '#ffd640', '#5aa36f', '#4f8fc0', '#e8a0c8', '#f2a65a'][(k + j) % 6]} stroke={INK} strokeWidth={4} />)}</g>)}</g>)}
  <rect x={0} y={1560} width={2208} height={648} fill="#cfd6dc" />
  {Array.from({length: 12}, (_, i) => <line key={i} x1={i * 200} y1={1560} x2={i * 200 - 140} y2={2208} stroke="#b8c0c8" strokeWidth={5} />)}
  <line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={8} />
  <rect x={1880} y={1180} width={360} height={420} fill="#5a6a7a" stroke={INK} strokeWidth={8} /><rect x={1860} y={1150} width={400} height={50} fill="#2a2d3a" stroke={INK} strokeWidth={7} />
</g>);
/** auditório da escola visto da plateia: palco com cortinas (piso do palco y=1600, pés ~1640) */
const PalcoEscola = ({f, luzOn = 1}) => (<g>
  <rect x={0} y={0} width={2208} height={2208} fill="#3a2a4a" />
  <rect x={260} y={260} width={1688} height={1340} fill="#5a4a8a" stroke={INK} strokeWidth={9} />
  <rect x={600} y={340} width={1008} height={140} rx={20} fill="#fff6e2" stroke={INK} strokeWidth={8} />
  <text x={1104} y={440} textAnchor="middle" fontFamily="Anton" fontSize={92} fill="#e0583a">APRESENTAÇÃO</text>
  {[[0, 1], [2208, -1]].map(([x, d]) => <g key={x}><path d={`M${x},0 L${x + d * 460},0 Q${x + d * 380},800 ${x + d * 300},1600 L${x},1600 Z`} fill="#b8283a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    {[100, 200, 300].map((k) => <path key={k} d={`M${x + d * k},20 Q${x + d * (k - 40)},800 ${x + d * (k - 60)},1580`} fill="none" stroke="#8a1a2a" strokeWidth={8} />)}</g>)}
  <path d="M0,0 L2208,0 L2208,180 Q1104,300 0,180 Z" fill="#c8323e" stroke={INK} strokeWidth={10} />
  <rect x={0} y={1600} width={2208} height={160} fill="#c08a52" stroke={INK} strokeWidth={9} />
  {Array.from({length: 10}, (_, i) => <line key={i} x1={i * 240} y1={1600} x2={i * 240} y2={1760} stroke="#a0703f" strokeWidth={6} />)}
  <rect x={0} y={1760} width={2208} height={448} fill="#2a1e36" />
  {[[1880, 0], [1990, 1]].map(([y, r]) => Array.from({length: 12}, (_, i) => { const x = i * 200 + (r ? 100 : 0) - 50; const c = ['#5b3a1e', '#2e2420', '#c8742a', '#1b1410', '#7a3a1f'][(i + r) % 5];
    return <g key={`${r}${i}`}><circle cx={x} cy={y + 4 * Math.sin(f * 0.15 + i)} r={78} fill={c} stroke={INK} strokeWidth={7} /></g>; }))}
  {luzOn > 0 && <ellipse cx={1104} cy={1650} rx={420} ry={90} fill="#fff6c0" opacity={0.35 * luzOn} />}
</g>);
/** plateia vista do palco: fileiras de rostos olhando */
const Plateia = ({f, ri = 0, dorme = 0}) => (<g>
  <rect x={0} y={0} width={2208} height={2208} fill="#2a1e36" />
  <rect x={900} y={300} width={400} height={560} fill="#4a3a5a" stroke={INK} strokeWidth={8} />
  {[0, 1, 2, 3, 4].map((r) => Array.from({length: 9 - (r % 2)}, (_, i) => {
    const s = 0.55 + r * 0.16, x = 140 + i * 250 + (r % 2) * 125, y = 820 + r * 290;
    const pele = ['#f3c9a2', '#e4b48c', '#c98d62', '#a86b45', '#8a5a3c'][(i + r) % 5], cab = ['#5b3a1e', '#2e2420', '#c8742a', '#1b1410', '#7a3a1f'][(i * 2 + r) % 5];
    const bob = ri ? 14 * Math.sin(f * 0.7 + i + r) : 2 * Math.sin(f * 0.1 + i);
    const tl = dorme ? 14 * Math.sin(f * 0.05 + i) * dorme : 0;
    return (<g key={`${r}${i}`} transform={`translate(${x},${y + bob}) rotate(${tl}) scale(${s})`}>
      <rect x={-110} y={60} width={220} height={200} rx={60} fill={['#e06a55', '#4d79b3', '#5aa36f', '#f4b63f', '#9b6bb5'][(i + r * 2) % 5]} stroke={INK} strokeWidth={8} />
      <circle cx={0} cy={0} r={92} fill={pele} stroke={INK} strokeWidth={8} /><path d="M-92,-10 Q-90,-100 0,-100 Q90,-100 92,-10 Q60,-60 0,-62 Q-60,-60 -92,-10 Z" fill={cab} stroke={INK} strokeWidth={7} />
      {dorme > 0.5 ? <><path d="M-46,4 q14,10 28,0 M18,4 q14,10 28,0" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" /></>
        : <><circle cx={-32} cy={4} r={14} fill={INK} /><circle cx={32} cy={4} r={14} fill={INK} /></>}
      {ri ? <path d="M-34,38 Q0,80 34,38 Z" fill="#7a2030" stroke={INK} strokeWidth={6} /> : <path d="M-20,46 q20,10 40,0" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />}
    </g>);
  }))}
</g>);
/** fundo do auditório: porta no meio, fileiras de cabeças de costas */
const Fundo = ({f, abre = 0}) => (<g>
  <rect x={0} y={0} width={2208} height={2208} fill="#3a2a4a" />
  <rect x={0} y={1400} width={2208} height={808} fill="#2a1e36" />
  <rect x={884} y={600} width={440} height={820} fill="#1a1222" stroke={INK} strokeWidth={10} />
  {abre > 0 && <polygon points={`904,620 ${904 + 400 * abre},620 ${1104 + 700 * abre},2208 ${1104 - 700 * abre},2208`} fill="#fff1b8" opacity={0.25} />}
  {abre > 0 && <rect x={904} y={620} width={400 * abre} height={790} fill="#fff1b8" />}
  <g transform={`translate(904,620) scale(${1 - 0.85 * abre},1)`}><rect x={0} y={0} width={400} height={790} fill="#8a5a32" stroke={INK} strokeWidth={9} /><circle cx={340} cy={420} r={18} fill="#ffd640" stroke={INK} strokeWidth={5} /></g>
  {[0, 1, 2].map((r) => Array.from({length: 10}, (_, i) => { const x = 100 + i * 230 + (r % 2) * 115, y = 1640 + r * 210, c = ['#5b3a1e', '#2e2420', '#c8742a', '#1b1410', '#7a3a1f'][(i + r) % 5];
    return <circle key={`${r}${i}`} cx={x} cy={y + 3 * Math.sin(f * 0.1 + i)} r={88 + r * 10} fill={c} stroke={INK} strokeWidth={8} />; }))}
</g>);
const SalaVo = ({f, luz = 'dia'}) => <Sala f={f} luz={luz} parede="#efd6ee" />;
const Turma = ({f, ri = 0, dorme = 0, xs = [500, 820, 1500, 1800], y = 1800}) => xs.map((x, i) => <Pessoa key={x} f={f} x={x} y={y} h={KID} {...GENTE[[0, 4, 1, 2][i % 4]]} seed={60 + i}
  expr={dorme ? 'neutro' : 'sorriso'} gesto={ri ? (i % 2 ? 'aponta' : 'comemora') : dorme ? 'caido' : 'cintura'} look={x < 1104 ? 0.7 : -0.7} flip={x > 1104}
  tilt={dorme ? 18 * (i % 2 ? 1 : -1) : ri ? 7 * Math.sin(f * 0.4 + i) : null} boca={ri ? fala(f + i * 4) : 0} blink={dorme ? 1 : null} />);

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, cada pessoa tem uma música que toca quando ela chega.
const s0 = (f) => {
  if (f < CAPA) return (<><Palco cam={[1104, 1000, 1.05 + 0.002 * f, 1.0, -2]} luz="vivo" desfoque={14}><Rua f={f} /><Notas f={f + 40} x={1104} y={1500} tipo="mix" n={10} larg={1400} sobe={1200} s={1.6} /></Palco>
    <CL f={f} expr="choque" look={-0.3} s={0.8 + 0.0014 * f} shake={0.3} />
    <Texto f={f} linhas={['NESTA CIDADE,', 'CADA UM TEM', 'A SUA *MÚSICA*']} y={110} size={100} stagger={0} de={-8} /></>);
  const to = wt(0, 'toca') - 4;
  if (f < to) return (<Palco cam={[lerp(900, 1300, smooth(ramp(f, CAPA, to))), 1300, zoom(f - CAPA, 1.25), 1.05]} luz="vivo"><Rua f={f} scroll={f * 6} />
    {[[500, 0, 'samba'], [1104, 3, 'violino'], [1700, 1, 'suspense']].map(([x, g, t], i) => <g key={x}><Pessoa f={f} x={x} y={1800} h={i === 1 ? ADU : 920} {...GENTE[g]} seed={30 + i} walk={0.6} expr="sorriso" look={0.3} />
      <Notas f={f} x={x} y={1800 - (i === 1 ? ADU : 920) - 60} tipo={t} n={5} larg={200} sobe={500} seed={'a' + i} /></g>)}
    <Selo f={f} t="CADA UM COM A SUA" y={360} de={wt(0, 'pessoa') - 3} size={76} cor="#3e6fb8" /></Palco>);
  const ch = wt(0, 'chega') - 4;
  return (<Palco cam={[1104, 1250, zoom(f - to, 1.5) + 0.12 * pulse(f, ch, 10), 1.25]} luz="vivo"><Sala f={f} />
    <Pessoa f={f} x={lerp(500, 1104, ramp(f, to, ch))} y={1700} h={ADU} {...GENTE[2]} seed={51} walk={f < ch ? 0.7 : 0} gesto={f > ch ? 'acena' : null} expr="sorriso" look={0.2} />
    <Notas f={f} x={lerp(500, 1104, ramp(f, to, ch))} y={600} tipo="mix" n={7} larg={400} sobe={420} de={ch - 6} s={1.2} />
    <Selo f={f} t="QUANDO CHEGA!" y={360} de={ch} size={84} cor="#e0583a" /></Palco>);
};
// 1: E o Lipe tinha um problema: A minha é uma corneta desafinada! Quando eu entro, o cachorro uiva e o peixe pula do aquário!
const s1 = (f) => {
  const mi = wt(1, 'minha') - 4, qu = wt(1, 'Quando') - 4, ca = wt(1, 'cachorro') - 4, pe = wt(1, 'peixe') - 4, B = boca(1, f, 'A', 'aquario');
  if (f < mi) return (<><Desf f={f}><Sala f={f} /></Desf><CL f={f} expr="preocupado" look={0.3} /><Selo f={f} t="O PROBLEMA" y={360} de={wt(1, 'problema') - 4} size={84} cor="#e0583a" /></>);
  if (f < qu) { const [bx, by] = bocaXY(950, 1720, KID);
    return (<Palco cam={[1150, 1250, zoom(f - mi, 1.55) + 0.1 * pulse(f, wt(1, 'desafinada') - 2, 10), 1.3, kick(f, wt(1, 'corneta'), 0.8)]} luz="vivo"><Sala f={f} />
      <Lipe f={f} x={950} y={1720} gesto="cabeca" expr={f < wt(1, 'desafinada') ? 'sorriso' : 'choque'} look={0.6} boca={B} />
      <Corneta x={bx + 40} y={by + 30} s={1} f={f} treme={1} /><Notas f={f} x={bx + 330} y={by} tipo="corneta" n={7} larg={200} sobe={500} de={wt(1, 'corneta') - 2} s={1.2} />
      <TextoPalco f={f} t="FÓÓÓN!" x={1380} y={820} de={wt(1, 'desafinada') - 3} size={130} rot={-8} cor="#ff9a3c" /></Palco>); }
  if (f < pe) return (<Palco cam={[1250, 1350, zoom(f - qu, 1.45), 1.2]} luz="vivo"><Sala f={f} />
    <Lipe f={f} x={lerp(700, 950, ramp(f, qu, ca))} y={1720} walk={f < ca ? 0.7 : 0} gesto={f < ca ? null : 'ombros'} expr="sorriso" look={0.6} boca={B} />
    <Notas f={f} x={lerp(700, 950, ramp(f, qu, ca))} y={900} tipo="corneta" n={6} larg={200} sobe={400} />
    <Cachorro f={f} x={1550} y={1760} h={330} flip />
    {f > ca && <TextoPalco f={f} t="AUUUU!" x={1600} y={1250} de={wt(1, 'uiva') - 3} size={120} rot={8} cor="#ffd640" />}</Palco>);
  const pu = wt(1, 'pula');
  const fx = f < pu ? 1650 : lerp(1650, 1300, ramp(f, pu, pu + 16)), fy = f < pu ? 1380 : 1380 - 420 * Math.sin(Math.PI * ramp(f, pu, pu + 16));
  return (<Palco cam={[1450, 1250, zoom(f - pe, 1.6), 1.35, kick(f, pu + 16, 1)]} luz="vivo"><Sala f={f} />
    <Aquario x={1650} y={1480} f={f} peixe={1} /><Peixe x={fx} y={fy} rot={f < pu ? 0 : -40 + 80 * ramp(f, pu, pu + 16)} s={1.2} />
    <Lipe f={f} x={1050} y={1720} gesto="cabeca" expr="choque" look={0.6} boca={B} />
    <TextoPalco f={f} t="PLOFT!" x={1500} y={900} de={pu + 6} size={120} rot={-6} cor="#5fd0ff" /></Palco>);
};
// 2: O pai chega com um samba. A professora, com música de suspense. E o vizinho, com um violino apaixonado.
const s2 = (f) => {
  const pr = wt(2, 'A') - 4, vi = wt(2, 'E') - 4;
  if (f < pr) return (<Palco cam={[1104, 1300, zoom(f, 1.45), 1.2]} luz="vivo"><Sala f={f} />
    <Pai f={f} x={1104} y={1700 - Math.abs(Math.sin(f * 0.4)) * 30} gesto="comemora" expr="sorriso" look={0} tilt={10 * Math.sin(f * 0.4)} />
    <Notas f={f} x={1104} y={620} tipo="samba" n={8} larg={600} sobe={400} s={1.2} />
    <TextoPalco f={f} t="TUM-TCHICA!" x={1104} y={480} de={wt(2, 'samba') - 3} size={110} rot={-5} cor="#ffd640" /></Palco>);
  if (f < vi) return (<Palco cam={[1104, 1200, zoom(f - pr, 1.5), 1.25]} luz="dusk"><SalaAula f={f} />
    <Pessoa f={f} x={1104} y={1700} h={ADU} {...GENTE[1]} seed={44} walk={0.3} gesto="cintura" expr="desconfiado" look={0} />
    <Notas f={f} x={1104} y={620} tipo="suspense" n={6} larg={700} sobe={350} s={1.3} />
    <TextoPalco f={f} t="TAN TAN TAAAN..." x={1104} y={420} de={wt(2, 'suspense') - 3} size={96} rot={3} cor="#c8b0ff" /></Palco>);
  return (<Palco cam={[1150, 1350, zoom(f - vi, 1.45), 1.2]} luz="vivo"><Rua f={f} />
    <Pessoa f={f} x={1150} y={1800} h={ADU} {...GENTE[3]} seed={47} gesto="maos_peito" expr="sorriso" look={0} tilt={8 * Math.sin(f * 0.2)} />
    <Notas f={f} x={1150} y={740} tipo="violino" n={8} larg={600} sobe={450} s={1.3} />
    <Selo f={f} t="APAIXONADO" y={360} de={wt(2, 'apaixonado') - 3} size={84} cor="#e0587a" /></Palco>);
};
// 3: Mas a música da mãe do Lipe era a pior de todas: uma cantiga de ninar.
const s3 = (f) => {
  const um = wt(3, 'uma') - 4;
  if (f < um) return (<Palco cam={[1104, 1300, zoom(f, 1.4), 1.2]} luz="vivo"><Cozinha f={f} />
    <Mae f={f} x={lerp(1500, 1300, ramp(f, 0, 30))} y={1700} walk={f < 30 ? 0.6 : 0} gesto={f < 30 ? null : 'acena'} expr="sorriso" look={-0.3} flip />
    <Lipe f={f} x={800} y={1700} gesto="cabeca" expr="preocupado" look={0.6} />
    <Selo f={f} t="A PIOR DE TODAS" y={360} de={wt(3, 'pior') - 3} size={84} cor="#e0583a" /></Palco>);
  return (<><Desf f={f} de={um}><Cozinha f={f} /><Notas f={f} x={1104} y={1300} tipo="ninar" n={9} larg={1300} sobe={1000} s={1.5} /></Desf>
    <CM f={f} expr="sorriso" look={0} tilt={4 * Math.sin(f * 0.08)} /><Selo f={f} t="CANTIGA DE NINAR" y={330} de={wt(3, 'cantiga') - 3} size={80} cor="#7a5ab0" /></>);
};
// 4: Quando ela entrava no mercado, o caixa bocejava. E o segurança dormia em pé.
const s4 = (f) => {
  const E = wt(4, 'E') - 4, bo = wt(4, 'bocejava') - 3;
  if (f < E) return (<Palco cam={[lerp(1300, 1700, smooth(ramp(f, 0, E))), 1300, zoom(f, 1.35), 1.15]} luz="vivo"><Mercado f={f} />
    <Mae f={f} x={lerp(900, 1350, ramp(f, 0, E))} y={1780} walk={0.6} expr="sorriso" look={0.4} />
    <Notas f={f} x={lerp(900, 1350, ramp(f, 0, E))} y={700} tipo="ninar" n={6} larg={300} sobe={450} />
    <Pessoa f={f} x={2040} y={1780} h={ADU} {...GENTE[0]} seed={52} gesto={f > bo ? 'cabeca' : 'segura'} expr={f > bo ? 'choque' : 'neutro'} boca={f > bo ? 0.9 : 0} look={-0.5} flip tilt={f > bo ? -10 : null} />
    {f > bo && <TextoPalco f={f} t="AAAHHH..." x={1800} y={900} de={bo} size={90} rot={6} cor="#ffffff" />}</Palco>);
  return (<Palco cam={[1000, 1250, zoom(f - E, 1.55), 1.3]} luz="vivo"><Mercado f={f} />
    <Pessoa f={f} x={1000} y={1780} h={ADU} roupa="#2a2d3a" calca="#2a2d3a" pele="#c98d62" cabelo="#1b1410" penteado="careca" seed={53} gesto="caido" expr="neutro" blink={1} tilt={6 + 4 * Math.sin(f * 0.1)} look={0} />
    <Zzz f={f} x={1080} y={900} de={4} s={1.2} /><Notas f={f} x={1600} y={900} tipo="ninar" n={4} larg={300} sobe={400} />
    <Selo f={f} t="DORMIA EM PÉ" y={360} de={wt(4, 'dormia') - 3} size={84} cor="#3e6fb8" /></Palco>);
};
// 5: Na porta da escola, a turma inteira caía no sono. E acordava rindo: Música de bebê!
const s5 = (f) => {
  const E = wt(5, 'E') - 4, mu = wt(5, 'Musica') - 4, B = boca(5, f, 'Musica', 'bebe');
  if (f < E) return (<Palco cam={[1104, lerp(1250, 1400, smooth(ramp(f, 0, E))), zoom(f, 1.3), 1.1]} luz="vivo"><Escola f={f} />
    <Mae f={f} x={1104} y={1800} gesto="acena" expr="sorriso" look={0} /><Notas f={f} x={1104} y={700} tipo="ninar" n={7} larg={500} sobe={500} />
    <Turma f={f} dorme={f > wt(5, 'sono') - 4} xs={[400, 700, 1500, 1800]} />
    {f > wt(5, 'sono') - 4 && <><Zzz f={f} x={420} y={1000} de={wt(5, 'sono') - 4} /><Zzz f={f} x={1780} y={1000} de={wt(5, 'sono')} /></>}</Palco>);
  return (<><Palco cam={[1250, 1350, zoom(f - E, 1.5), 1.25, kick(f, wt(5, 'rindo'), 0.6)]} luz="vivo"><Escola f={f} />
    <Turma f={f} ri xs={[900, 1250, 1600]} /><Pessoa f={f} x={1950} y={1810} h={KID} {...GENTE[3]} seed={70} gesto="aponta" expr="sorriso" look={-0.7} flip boca={B} /></Palco>
    {f > mu && <Balao f={f} t="Música de bebê!" x={540} y={470} de={mu + 2} size={64} />}</>);
};
// 6: E o Lipe morria de vergonha.
const s6 = (f) => (<><Desf f={f}><Escola f={f} /></Desf><CL f={f} expr={f < wt(6, 'morria') ? 'preocupado' : 'bravo'} look={0.4} shake={0.2} /><Verm f={f} de={wt(6, 'vergonha') - 6} />
  <Selo f={f} t="VERGONHA" y={330} de={wt(6, 'vergonha') - 3} size={90} cor="#c8322a" /></>);
// 7: Mas tinha uma coisa estranha. Na casa da vó, tinha uma foto antiga da mãe, de jaqueta e guitarra.
const s7 = (f) => {
  const na = wt(7, 'Na') - 4, fo = wt(7, 'foto') - 4;
  if (f < na) return (<><Desf f={f}><SalaVo f={f} /></Desf><CL f={f} expr="desconfiado" look={0.5} /><Selo f={f} t="COISA ESTRANHA..." y={360} de={wt(7, 'estranha') - 3} size={80} cor="#7a5ab0" /></>);
  if (f < fo) return (<Palco cam={[1250, 1300, zoom(f - na, 1.35), 1.15]} luz="vivo"><SalaVo f={f} /><Estante />
    <Foto x={1780} y={1120} s={0.3} f={f} />
    <Vo f={f} x={1300} y={1720} gesto="acena" expr="sorriso" look={-0.5} flip /><Lipe f={f} x={lerp(500, 850, ramp(f, na, na + 24))} y={1720} walk={f < na + 24 ? 0.7 : 0} expr="curioso" look={0.6} />
    <Selo f={f} t="CASA DA VÓ" y={360} de={na + 2} size={84} cor="#9b6bb5" /></Palco>);
  return (<Palco cam={[1104, 1104, zoom(f - fo, 1.25), 1.05]} luz="tarde"><SalaVo f={f} />
    <rect x={0} y={0} width={2208} height={2208} fill="#1e1422" opacity={0.4} />
    <Foto x={1104} y={1080} s={1.35 + 0.1 * ramp(f, fo, fo + 30)} f={f} rot={-2} />
    <Selo f={f} t="DE JAQUETA E GUITARRA" y={360} de={wt(7, 'jaqueta') - 3} size={72} cor="#c8322a" /></Palco>);
};
// 8: E, quando o Lipe pegava a foto, saía dela um rock tão alto que tremia a estante.
const s8 = (f) => {
  const sa = wt(8, 'saia') - 4, ro = wt(8, 'rock') - 2, tr = wt(8, 'tremia') - 3;
  if (f < sa) return (<Palco cam={[1300, 1350, zoom(f, 1.6), 1.35]} luz="vivo"><SalaVo f={f} /><Estante />
    <Lipe f={f} x={1300} y={1720} gesto="segura" expr="curioso" look={0.2} /><Foto x={1330} y={lerp(1300, 1360, ramp(f, 0, 10))} s={0.32} f={f} /></Palco>);
  const tre = f > tr ? 1 : 0;
  return (<Palco cam={[1450 + 20 * Math.sin(f * 1.5) * ramp(f, ro, ro + 4), 1250, zoom(f - sa, 1.3) + 0.08 * pulse(f, ro, 14), 1.1, kick(f, ro, 1.4) + kick(f, tr, 1.2)]} luz="vivo"><SalaVo f={f} />
    <Estante f={f} treme={tre} />
    <Lipe f={f} x={1150} y={1720 - (f > ro ? Math.abs(Math.sin(f * 0.6)) * 30 : 0)} gesto="segura" expr={f < ro ? 'curioso' : 'choque'} look={0.3} />
    <Foto x={1180} y={1360} s={0.32} f={f} rock={f > ro ? 1 : 0} />
    <Notas f={f} x={1180} y={1250} tipo="rock" n={9} larg={300} sobe={700} de={ro} s={1.3} />
    <TextoPalco f={f} t="TUM! TUM! TSSS!" x={1400} y={760} de={ro + 2} size={88} rot={-6} cor="#ff3a3a" /></Palco>);
};
// 9: A vó só sorria: Sua mãe já foi a mais barulhenta da cidade.
const s9 = (f) => {
  const su = wt(9, 'Sua') - 4, B = boca(9, f, 'Sua', 'cidade');
  if (f < su) return (<Palco cam={[1150, 1300, zoom(f, 1.5), 1.25]} luz="vivo"><SalaVo f={f} />
    <Lipe f={f} x={900} y={1720} gesto="segura" expr="choque" look={0.6} /><Foto x={930} y={1360} s={0.32} f={f} />
    <Vo f={f} x={1400} y={1720} gesto="maos_peito" expr="sorriso" look={-0.5} flip /></Palco>);
  return (<><Desf f={f} de={su}><SalaVo f={f} /></Desf><CV f={f} expr="sorriso" look={-0.2} boca={B} />
    <Selo f={f} t="A MAIS BARULHENTA" y={330} de={wt(9, 'barulhenta') - 3} size={76} cor="#c8322a" /></>);
};
// 10: E toda noite que o Lipe tinha pesadelo, a corneta dele ficava quietinha. E a cantiga tocava baixinho, do lado da cama.
const LIPE_CAMA = [1860, 1390 + 0.28 * KID];
const s10 = (f) => {
  const co = wt(10, 'corneta') - 6, E2 = wt(10, 'E', 1) - 4, pz = wt(10, 'pesadelo') - 4;
  if (f < co) return (<Palco cam={[1700, 1250, zoom(f, 1.5), 1.25, kick(f, pz, 1)]} luz="noite_fab"><Quarto f={f} luz="noite" />
    <Raios f={f} de={pz} />
    <LipeP f={f} x={LIPE_CAMA[0]} y={LIPE_CAMA[1]} gesto="maos_peito" expr={f < pz ? 'preocupado' : 'medo'} look={-0.6} tilt={f > pz ? 3 * Math.sin(f * 1.3) : null} /><Coberta />
    <TextoPalco f={f} t="BRUUUM!" x={600} y={500} de={pz} size={120} rot={-8} cor="#9fd8ff" /></Palco>);
  if (f < E2) return (<Palco cam={[1450, 1350, zoom(f - co, 1.9), 1.6]} luz="noite_fab"><Quarto f={f} luz="noite" />
    <rect x={1300} y={1300} width={220} height={260} fill="#8a5a32" stroke={INK} strokeWidth={8} /><Corneta x={1330} y={1270} s={0.8} f={f} />
    <TextoPalco f={f} t="..." x={1530} y={1080} de={wt(10, 'quietinha') - 3} size={140} rot={0} cor="#ffffff" />
    <Selo f={f} t="QUIETINHA" y={360} de={wt(10, 'quietinha') - 3} size={84} cor="#3e6fb8" /></Palco>);
  return (<Palco cam={[1600, 1250, zoom(f - E2, 1.45), 1.2]} luz="noite_fab"><Quarto f={f} luz="noite" />
    <polygon points="1500,1560 1540,1560 1540,620 1500,620" fill="#fff1b8" opacity={0.7} />
    <Notas f={f} x={1520} y={1300} tipo="ninar" n={7} larg={160} sobe={600} de={E2} s={1.1} />
    <LipeP f={f} x={LIPE_CAMA[0]} y={LIPE_CAMA[1]} gesto="maos_peito" expr={f < wt(10, 'baixinho') ? 'curioso' : 'sorriso'} look={-0.6} blink={f > wt(10, 'cama') ? 1 : null} /><Coberta />
    <Selo f={f} t="BAIXINHO..." y={360} de={wt(10, 'baixinho') - 3} size={84} cor="#7a5ab0" /></Palco>);
};
// 11: Na sexta, ia ter a apresentação da escola. E o Lipe ia tocar a corneta no palco.
const s11 = (f) => {
  const E = wt(11, 'E') - 4;
  if (f < E) return (<Palco cam={[1104, 1250, zoom(f, 1.25), 1.05]} luz="vivo"><Escola f={f} />
    <Lipe f={f} x={900} y={1800} gesto="comemora" expr="sorriso" look={0.3} /><Pessoa f={f} x={1350} y={1800} h={KID} {...GENTE[4]} seed={61} gesto="aponta" expr="sorriso" look={-0.5} flip />
    <Selo f={f} t="APRESENTAÇÃO NA SEXTA!" y={360} de={wt(11, 'apresentacao') - 3} size={70} cor="#e0583a" /></Palco>);
  const [bx, by] = bocaXY(1050, 1650, KID);
  return (<Palco cam={[1104, 1300, zoom(f - E, 1.4), 1.2]} luz="vivo"><PalcoEscola f={f} />
    <Lipe f={f} x={1050} y={1650} gesto="cabeca" expr="sorriso" look={0.6} /><Corneta x={bx + 40} y={by + 30} f={f} />
    <Notas f={f} x={bx + 330} y={by} tipo="corneta" n={5} larg={200} sobe={400} de={wt(11, 'tocar') - 2} />
    <Selo f={f} t="NO PALCO!" y={360} de={wt(11, 'palco') - 3} size={90} cor="#e0583a" /></Palco>);
};
// 12: Ele falou sem olhar pra mãe: Mãe, não vai, tá? Sua música faz todo mundo dormir. Vai ser uma vergonha.
const s12 = (f) => {
  const m2 = wt(12, 'mae', 1) - 4, va = wt(12, 'Vai', 1) - 4, B = boca(12, f, 'mae', 'vergonha');
  const Bl = f >= m2 ? B : 0;
  if (f < m2) return (<Palco cam={[1104, 1300, zoom(f, 1.45), 1.2]} luz="tarde"><Cozinha f={f} />
    <Mae f={f} x={1450} y={1700} gesto="segura" expr="curioso" look={-0.5} flip /><Lipe f={f} x={800} y={1700} gesto="cintura" expr="desconfiado" look={-0.6} flip />
    <Selo f={f} t="SEM OLHAR PRA MÃE" y={360} de={wt(12, 'olhar') - 3} size={76} cor="#3e6fb8" /></Palco>);
  if (f < va) return (<Palco cam={[1000, 1250, zoom(f - m2, 1.6), 1.35]} luz="tarde"><Cozinha f={f} />
    <Mae f={f} x={1450} y={1700} gesto="maos_peito" expr="preocupado" look={-0.5} flip /><Lipe f={f} x={850} y={1700} gesto="cintura" expr="bravo" look={-0.4} flip boca={Bl} />
    <Notas f={f} x={1450} y={600} tipo="ninar" n={4} larg={200} sobe={300} op={1 - ramp(f, wt(12, 'dormir') - 6, wt(12, 'dormir'))} /></Palco>);
  return (<><Desf f={f} de={va} luz="tarde"><Cozinha f={f} /></Desf><CL f={f} expr="bravo" look={-0.6} boca={B} /><Verm f={f} de={va} />
    <Selo f={f} t="VAI SER UMA VERGONHA" y={330} de={wt(12, 'vergonha') - 3} size={70} cor="#c8322a" /></>);
};
// 13: A mãe sorriu. Mas, naquela noite, a cantiga não tocou.
const s13 = (f) => {
  const ma = wt(13, 'Mas') - 4;
  if (f < ma) return (<><Desf f={f} luz="tarde"><Cozinha f={f} /></Desf><CM f={f} expr="sorriso" look={0.2} lagrima={0.35} /></>);
  return (<Palco cam={[1750, lerp(1300, 1220, smooth(ramp(f, ma, ma + 60))), zoom(f - ma, 1.7), 1.4]} luz="noite"><Quarto f={f} luz="noite" />
    <LipeP f={f} x={LIPE_CAMA[0]} y={LIPE_CAMA[1]} gesto="maos_peito" expr="preocupado" look={-0.7} /><Coberta />
    <TextoPalco f={f} t="..." x={1500} y={1000} de={wt(13, 'cantiga')} size={140} rot={0} cor="#9fb0d8" />
    <Selo f={f} t="A CANTIGA NÃO TOCOU" y={360} de={wt(13, 'nao') - 3} size={72} cor="#7a5ab0" /></Palco>);
};
// 14: No dia, o Lipe subiu no palco. Viu a escola inteira olhando. E travou.
const s14 = (f) => {
  const vi = wt(14, 'Viu') - 4, E = wt(14, 'E') - 4;
  if (f < vi) return (<Palco cam={[1104, 1250, zoom(f, 1.3), 1.1]} luz="vivo"><PalcoEscola f={f} />
    <Lipe f={f} x={lerp(500, 1104, ramp(f, 0, vi - 6))} y={1650} walk={f < vi - 6 ? 0.7 : 0} gesto={null} expr="sorriso" look={0.3} /><Foco x={lerp(500, 1104, ramp(f, 0, vi - 6))} y={1300} r={420} /></Palco>);
  if (f < E) return (<Palco cam={[1104, lerp(1250, 1450, smooth(ramp(f, vi, E))), zoom(f - vi, 1.0), 1.0]} luz="dusk"><Plateia f={f} /></Palco>);
  return (<><Desf f={f} de={E} luz="dusk"><PalcoEscola f={f} /></Desf><CL f={f} expr="medo" look={0} shake={0.6} /><Selo f={f} t="TRAVOU" y={330} de={wt(14, 'travou') - 3} size={96} cor="#c8322a" /></>);
};
// 15: A corneta soltou um pum. A plateia riu. E depois, silêncio. A música dele tinha sumido.
const s15 = (f) => {
  const a1 = wt(15, 'A', 1) - 4, E = wt(15, 'E') - 4, a2 = wt(15, 'A', 2) - 4, pu = wt(15, 'pum') - 3;
  const [bx, by] = bocaXY(1104, 1650, KID);
  if (f < a1) return (<Palco cam={[1250, 1250, zoom(f, 1.7), 1.4, kick(f, pu, 1)]} luz="vivo"><PalcoEscola f={f} />
    <Lipe f={f} x={1104} y={1650} gesto="cabeca" expr={f < pu ? 'medo' : 'choque'} look={0.6} /><Corneta x={bx + 40} y={by + 30} f={f} />
    <Pufe f={f} x={bx + 330} y={by} de={pu} r={110} /><TextoPalco f={f} t="PRRRT!" x={bx + 420} y={by - 200} de={pu} size={120} rot={8} cor="#c89a5a" /></Palco>);
  if (f < E) return (<Palco cam={[1104, 1350, zoom(f - a1, 1.05), 1.0, kick(f, a1 + 6, 0.6)]} luz="dusk"><Plateia f={f} ri />
    <TextoPalco f={f} t="HAHAHA!" x={1104} y={560} de={wt(15, 'riu') - 3} size={150} rot={-5} cor="#ffd640" /></Palco>);
  if (f < a2) return (<Palco cam={[1104, 1350, zoom(f - E, 1.25), 1.05]} luz="noite"><PalcoEscola f={f} />
    <Lipe f={f} x={1104} y={1650} gesto="segura" expr="preocupado" look={0} /><Corneta x={1150} y={1450} s={0.8} dir={1} f={f} /><Foco x={1104} y={1300} r={360} />
    <Selo f={f} t="SILÊNCIO" y={360} de={wt(15, 'silencio') - 3} size={90} cor="#3e6fb8" /></Palco>);
  return (<><Desf f={f} de={a2} luz="noite"><PalcoEscola f={f} /></Desf><CL f={f} expr="preocupado" look={0} lagrima={0.6} />
    <Selo f={f} t="A MÚSICA SUMIU" y={330} de={wt(15, 'sumido') - 3} size={80} cor="#7a5ab0" /></>);
};
// 16: Foi aí que a porta do fundo abriu, devagarinho.
const s16 = (f) => {
  const po = wt(16, 'porta') - 4, ab = wt(16, 'abriu') - 3;
  if (f < po) return (<><Desf f={f} luz="noite"><PalcoEscola f={f} /></Desf><CL f={f} expr="curioso" look={0} lagrima={0.4} /></>);
  return (<Palco cam={[1104, lerp(1300, 1050, smooth(ramp(f, po, po + 60))), zoom(f - po, 1.15), 1.0]} luz="noite"><Fundo f={f} abre={0.9 * smooth(ramp(f, ab, ab + 40))} />
    <TextoPalco f={f} t="NHÉÉÉC..." x={1300} y={480} de={ab} size={100} rot={6} cor="#ffffff" /></Palco>);
};
// 17: E a cantiga de ninar começou a tocar. A mãe tinha vindo. Escondida, lá no fundo.
const s17 = (f) => {
  const am = wt(17, 'mae') - 6, es = wt(17, 'Escondida') - 4;
  if (f < am) return (<Palco cam={[1104, 1350, zoom(f, 1.0), 1.0]} luz="noite_fab"><Plateia f={f} dorme={ramp(f, 10, 50) > 0.5 ? 0.3 : 0} />
    <Notas f={f} x={1104} y={1100} tipo="ninar" n={12} larg={2000} sobe={1000} s={1.6} de={wt(17, 'cantiga') - 6} />
    <Selo f={f} t="A CANTIGA!" y={360} de={wt(17, 'cantiga') - 3} size={90} cor="#7a5ab0" /></Palco>);
  if (f < es) return (<Palco cam={[1104, 1150, zoom(f - am, 1.35), 1.15]} luz="noite_fab"><Fundo f={f} abre={0.9} />
    <Mae f={f} x={1104} y={1420} gesto="maos_peito" expr="sorriso" look={0} boca={fala(f, 0.4)} />
    <Notas f={f} x={1104} y={480} tipo="ninar" n={8} larg={500} sobe={420} s={1.2} /></Palco>);
  return (<><Desf f={f} de={es} luz="noite_fab"><Fundo f={f} abre={0.9} /><Notas f={f} x={1104} y={1400} tipo="ninar" n={9} larg={1400} sobe={1000} s={1.5} /></Desf>
    <CM f={f} expr="sorriso" look={0.1} boca={fala(f, 0.35)} /><Selo f={f} t="ESCONDIDA, LÁ NO FUNDO" y={330} de={wt(17, 'Escondida') - 3} size={70} cor="#3e6fb8" /></>);
};
// 18: O medo do Lipe foi dormindo. E a corneta voltou, afinadinha pela primeira vez.
const s18 = (f) => {
  const E = wt(18, 'E') - 4, af = wt(18, 'afinadinha') - 4;
  if (f < E) return (<><Desf f={f} luz="noite_fab"><PalcoEscola f={f} /><Notas f={f} x={1104} y={1500} tipo="ninar" n={8} larg={1400} sobe={1000} s={1.4} /></Desf>
    <CL f={f} expr={f < wt(18, 'dormindo') ? 'medo' : 'sorriso'} look={0} />
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}><Zzz f={f} x={760} y={560} de={wt(18, 'dormindo') - 4} s={1.1} /></svg>
    <Selo f={f} t="O MEDO DORMIU" y={330} de={wt(18, 'dormindo') - 3} size={80} cor="#7a5ab0" /></>);
  const [bx, by] = bocaXY(1104, 1650, KID);
  return (<Palco cam={[1250, 1250, zoom(f - E, 1.4), 1.2]} luz="vivo"><PalcoEscola f={f} />
    <Lipe f={f} x={1104} y={1650} gesto="cabeca" expr="sorriso" look={0.6} tilt={5 * Math.sin(f * 0.3)} /><Corneta x={bx + 40} y={by + 30} f={f} />
    <Notas f={f} x={bx + 330} y={by} tipo="afinada" n={9} larg={300} sobe={700} de={wt(18, 'voltou') - 4} s={1.3} />
    <Selo f={f} t="AFINADINHA!" y={360} de={af + 1} size={90} cor="#2f8a4a" /></Palco>);
};
// 19: Depois, a vó contou: Sabe quando a música dela virou cantiga? Na noite em que você nasceu.
const s19 = (f) => {
  const na = wt(19, 'Na') - 4, B = boca(19, f, 'Sabe', 'nasceu');
  if (f < na) return (<Palco cam={[1150, 1250, zoom(f, 1.5), 1.25]} luz="tarde"><SalaVo f={f} luz="tarde" />
    <Vo f={f} x={1350} y={1330 + 0.28 * 930} gesto="maos_peito" expr="sorriso" look={-0.5} flip boca={B} />
    <Lipe f={f} x={900} y={1330 + 0.28 * KID} gesto="segura" expr="curioso" look={0.6} /><SofaFrente />
    <Selo f={f} t="A VÓ CONTOU..." y={360} de={2} size={84} cor="#9b6bb5" /></Palco>);
  return (<Palco cam={[1300, 1250, zoom(f - na, 1.5), 1.25]} luz="sepia"><Quarto f={f} luz="noite" />
    <Mae f={f} x={1300} y={1700} gesto="segura" expr="sorriso" look={0.2} boca={fala(f, 0.3)} tilt={5 * Math.sin(f * 0.1)} /><Bebe x={1330} y={1430} s={1} />
    <Notas f={f} x={1300} y={600} tipo="ninar" n={6} larg={400} sobe={400} />
    <Selo f={f} t="NA NOITE EM QUE VOCÊ NASCEU" y={360} de={wt(19, 'nasceu') - 6} size={62} cor="#c8322a" /></Palco>);
};
// 20: Ela cantou pra você dormir todas as noites. Tantas vezes, que o rock dela foi embora e nunca mais voltou.
const s20 = (f) => {
  const ta = wt(20, 'Tantas') - 4, nu = wt(20, 'nunca') - 4, em = wt(20, 'embora') - 4;
  if (f < ta) { const meio = f > (ta * 0.5);
    return (<Palco cam={[1300, 1300, zoom(f, 1.45), 1.2]} luz="sepia"><Quarto f={f} luz="noite" />
      {!meio ? <><Mae f={f} x={1300} y={1700} gesto="segura" expr="sorriso" look={0.2} boca={fala(f, 0.3)} tilt={6 * Math.sin(f * 0.1)} /><Bebe x={1330} y={1430} /></>
        : <><Mae f={f} x={1450} y={1700} gesto="maos_peito" expr="sorriso" look={0.6} flip boca={fala(f, 0.3)} /><Pessoa f={f} x={LIPE_CAMA[0]} y={1390 + 0.28 * 480} h={480} seed={2} {...LIPE_PIJAMA} expr="sorriso" blink={1} gesto="maos_peito" /><Coberta /></>}
      <Notas f={f} x={1350} y={700} tipo="ninar" n={6} larg={500} sobe={400} />
      <Selo f={f} t="TODAS AS NOITES" y={360} de={wt(20, 'todas') - 3} size={84} cor="#9b6bb5" /></Palco>); }
  if (f < nu) return (<Palco cam={[1000, 1150, zoom(f - ta, 1.35), 1.15]} luz="sepia"><Quarto f={f} luz="noite" />
    <Guitarra x={1110} y={1380} s={0.9} rot={-70} /><rect x={900} y={900} width={420} height={660} fill="#d8c8a8" opacity={0.25 * ramp(f, ta, ta + 30)} />
    <Notas f={f} x={lerp(1100, 500, ramp(f, em, em + 30))} y={1100} tipo="rock" n={6} larg={200} sobe={500} op={1 - ramp(f, em + 10, em + 30)} />
    <TextoPalco f={f} t="TCHAU, ROCK..." x={1500} y={700} de={em} size={90} rot={-5} cor="#ffffff" /></Palco>);
  return (<><Desf f={f} de={nu} luz="tarde"><Quarto f={f} luz="tarde" /></Desf><CM f={f} expr="sorriso" look={0} lagrima={0.45} />
    <Selo f={f} t="NUNCA MAIS VOLTOU" y={330} de={nu + 2} size={80} cor="#c8322a" /></>);
};
// 21: A cantiga de ninar nunca foi a música da mãe. Era a música do Lipe, que ela carregava por ele.
const s21 = (f) => {
  const er = wt(21, 'Era') - 4;
  if (f < er) return (<><Desf f={f} luz="tarde"><SalaVo f={f} luz="tarde" /></Desf><CL f={f} expr="choque" look={0} shake={0.5} />
    <Selo f={f} t="NUNCA FOI DA MÃE" y={330} de={wt(21, 'nunca') - 3} size={84} cor="#c8322a" /></>);
  return (<Palco cam={[1104, 1250, zoom(f - er, 1.4), 1.2]} luz="tarde"><Rua f={f} luz="tarde" scroll={(f - er) * 5} />
    <Mae f={f} x={1104} y={1800} walk={0.4} gesto="abraco" expr="sorriso" look={0} />
    <circle cx={1104} cy={1420} r={150} fill="#9fd8ff" opacity={0.35 + 0.1 * Math.sin(f * 0.3)} stroke="#ffffff" strokeWidth={8} />
    <Nota x={1080} y={1480} s={1.2} cor="#9fd8ff" rot={6 * Math.sin(f * 0.2)} />
    <Notas f={f} x={1104} y={1150} tipo="ninar" n={5} larg={300} sobe={300} />
    <Selo f={f} t="ERA A MÚSICA DO LIPE" y={360} de={er + 2} size={76} cor="#2f8a4a" /></Palco>);
};
// 22: Naquela noite, o Lipe sentou na cama da mãe: Hoje sou eu que canto.
const MAE_CAMA = [1880, 1390 + 0.28 * ADU];
const s22 = (f) => {
  const ho = wt(22, 'Hoje') - 4, B = boca(22, f, 'Hoje', 'canto');
  if (f < ho) return (<Palco cam={[1600, 1250, zoom(f, 1.4), 1.2]} luz="noite_fab"><Quarto f={f} luz="noite" />
    <Mae f={f} x={MAE_CAMA[0]} y={MAE_CAMA[1]} gesto="maos_peito" expr="curioso" look={-0.6} /><Coberta cor="#e8a0c8" />
    <LipeP f={f} x={lerp(1000, 1450, ramp(f, 0, ho - 10))} y={f < ho - 10 ? 1700 : 1700} walk={f < ho - 10 ? 0.6 : 0} expr="sorriso" look={0.6} gesto={f < ho - 10 ? null : 'maos_peito'} /></Palco>);
  return (<><Desf f={f} de={ho} luz="noite_fab"><Quarto f={f} luz="noite" /></Desf><CLP f={f} expr="sorriso" look={0.3} boca={B} />
    <Selo f={f} t="HOJE SOU EU QUE CANTO" y={330} de={ho + 2} size={70} cor="#3e6fb8" /></>);
};
// 23: E cantou, todo desafinado. E, do peito da mãe, saiu um rock baixinho, que ninguém ouvia fazia oito anos.
const s23 = (f) => {
  const E2 = wt(23, 'E', 1) - 4, qu = wt(23, 'que') - 4, sa = wt(23, 'saiu') - 3;
  if (f < E2) return (<Palco cam={[1650, 1250, zoom(f, 1.6), 1.35]} luz="noite_fab"><Quarto f={f} luz="noite" />
    <Mae f={f} x={MAE_CAMA[0]} y={MAE_CAMA[1]} gesto="maos_peito" expr="sorriso" look={-0.6} tilt={5 * Math.sin(f * 0.3)} /><Coberta cor="#e8a0c8" />
    <LipeP f={f} x={1450} y={1700} gesto="acena" expr="sorriso" look={0.6} boca={fala(f, 0.6)} />
    <Notas f={f} x={1500} y={1100} tipo="corneta" n={6} larg={200} sobe={400} />
    <TextoPalco f={f} t="LÁ-LÁ-LÁÁÁ" x={1300} y={800} de={wt(23, 'desafinado') - 3} size={90} rot={-6} cor="#ff9a3c" /></Palco>);
  if (f < qu) return (<Palco cam={[1750, 1250, zoom(f - E2, 1.4), 1.2]} luz="noite_fab"><Quarto f={f} luz="noite" />
    <Mae f={f} x={MAE_CAMA[0]} y={MAE_CAMA[1]} gesto="maos_peito" expr={f < sa + 8 ? 'choque' : 'sorriso'} look={-0.3} /><Coberta cor="#e8a0c8" />
    {f > sa && <Brilho x={1880} y={1260} r={70 + 10 * Math.sin(f * 0.5)} cor="#ffb0b0" />}
    <Notas f={f} x={1700} y={1250} tipo="rock" n={5} larg={140} sobe={450} de={sa} s={0.8} /></Palco>);
  return (<><Desf f={f} de={qu} luz="noite_fab"><Quarto f={f} luz="noite" /><Notas f={f} x={1104} y={1500} tipo="rock" n={6} larg={1200} sobe={900} s={1.2} /></Desf>
    <CM f={f} expr="sorriso" look={0} lagrima={0.5} /><Selo f={f} t="OITO ANOS" y={330} de={wt(23, 'oito') - 3} size={90} cor="#c8322a" /></>);
};
// 24: Agora, quando os dois chegam juntos, toca uma música nova: corneta, guitarra e cantiga.
const s24 = (f) => {
  const to = wt(24, 'toca') - 4;
  if (f < to) return (<Palco cam={[1104, 1350, zoom(f, 1.35), 1.15]} luz="vivo"><Rua f={f} scroll={f * 8} />
    <Mae f={f} x={1250} y={1800} walk={0.6} braco_e={-0.3} expr="sorriso" look={-0.3} /><Lipe f={f} x={950} y={1800} walk={0.6} braco_d={-0.3} expr="sorriso" look={0.4} /></Palco>);
  const [bx, by] = bocaXY(850, 1800, KID);
  return (<Palco cam={[1104, 1250, zoom(f - to, 1.2) + 0.08 * pulse(f, wt(24, 'nova') - 2, 12), 1.05]} luz="vivo"><Rua f={f} />
    {[350, 1850].map((x, i) => <Pessoa key={x} f={f} x={x} y={1800 - Math.abs(Math.sin(f * 0.35 + i)) * 30} h={ADU} {...GENTE[i + 1]} seed={80 + i} gesto="comemora" expr="sorriso" tilt={8 * Math.sin(f * 0.35 + i)} />)}
    <Lipe f={f} x={850} y={1800} gesto="cabeca" expr="sorriso" look={0.5} /><Corneta x={bx + 40} y={by + 30} s={0.9} f={f} />
    <Mae f={f} x={1350} y={1800} gesto="segura" expr="sorriso" look={-0.4} flip tilt={8 * Math.sin(f * 0.5)} /><Guitarra x={1320} y={1520} s={0.8} rot={-25} />
    <Notas f={f} x={1104} y={900} tipo="mix" n={12} larg={1300} sobe={700} s={1.3} de={to} />
    <Selo f={f} t="MÚSICA NOVA!" y={360} de={wt(24, 'nova') - 3} size={90} cor="#e0583a" /></Palco>);
};
// 25: Só o cachorro continua uivando.
const s25 = (f) => (<Palco cam={[1250, 1350, zoom(f, 1.3), 1.1, kick(f, wt(25, 'uivando'), 0.6)]} luz="vivo"><Rua f={f} />
  <Cachorro f={f} x={1500} y={1800} h={360} flip /><TextoPalco f={f} t="AUUUUU!" x={1550} y={1280} de={wt(25, 'uivando') - 4} size={120} rot={8} cor="#ffd640" />
  <Lipe f={f} x={900} y={1800} gesto="ombros" expr="sorriso" look={0.6} tilt={6 * Math.sin(f * 0.5)} /><Mae f={f} x={1150} y={1800} gesto="cabeca" expr="sorriso" look={0.6} /></Palco>);
// 26: Tem mãe que trocou a própria música pra você dormir em paz.
const s26 = (f) => (<><Palco cam={[lerp(1600, 1650, smooth(ramp(f, 0, 150))), lerp(1250, 1200, smooth(ramp(f, 0, 150))), 1.4 * (1 + 0.0014 * f), 1.2]} luz="noite_fab"><Quarto f={f} luz="noite" />
  <Notas f={f} x={1650} y={1000} tipo="ninar" n={8} larg={700} sobe={600} s={1.2} />
  <Mae f={f} x={1700} y={1700} gesto="abraco" expr="sorriso" look={-0.3} flip /><LipeP f={f} x={1450} y={1700} gesto="abraco" expr="sorriso" look={0.3} /></Palco>
  <Moral f={f} de={2} size={74} linhas={['TEM MÃE QUE', 'TROCOU A PRÓPRIA', '*MÚSICA* PRA VOCÊ', 'DORMIR EM PAZ.']} /></>);

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24, s25, s26];
