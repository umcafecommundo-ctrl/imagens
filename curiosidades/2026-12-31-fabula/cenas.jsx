// Fábula "O fogo do vô" (31/12/2026, véspera de Ano-Novo) — original, com as MUDANÇAS DE 05/12.
// Nesta cidade, todo fogo da virada desenha o seu desejo. O fogo do Lipe nunca foi dele: era o do vô, que entrava no dele.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, SofaFrente, Quarto, Rua, Quintal, Ceu,
  Brilho, Poeira, Pufe, Fogos, FogosLoop, Estrela, TextoPalco, BalaoPalco, Cachorro,
  LIPE, PAI, MAE, GENTE, KID, ADU, INK, mul,
  wt, boca, dur, lerp, ramp, smooth, easeOut, kick, pulse, clamp, rnd, camClose} from '../kit';

const CAPA = 36;
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const fala = (f, v = 0.5) => 0.25 + v * Math.abs(Math.sin(f * 0.5));
const AVO = {pele: '#efc6a0', cabelo: '#e4e1da', penteado: 'careca', roupa: '#5f9e6e', calca: '#6a5a48', velho: true, oculos: true, barba: true};
const VH = 950;
const Lipe = (p) => <Pessoa h={KID} seed={2} {...LIPE} {...p} />;
const Vo = (p) => <Pessoa h={VH} seed={13} {...AVO} {...p} />;
const Pai = (p) => <Pessoa h={ADU} seed={9} {...PAI} {...p} />;
const Mae = (p) => <Pessoa h={ADU} seed={7} {...MAE} {...p} />;
const CL = (p) => <Close s={0.86} {...LIPE} {...p} />;
const CV = (p) => <Close s={0.78} {...AVO} {...p} />;
const CP = (p) => <Close s={0.76} {...PAI} {...p} />;
const Desf = ({f, de = 0, luz = 'noite_fab', children, z0 = 1.2, cy = 1150}) => (<Palco cam={[1104, cy, camClose(f, z0, 1.0, de), 1.0]} luz={luz} desfoque={14}>{children}</Palco>);
const Verm = ({f, de}) => <div style={{position: 'absolute', inset: 0, background: '#ff2a2a', opacity: 0.22 * ramp(f, de, de + 10), mixBlendMode: 'multiply'}} />;
/** mão de quem segura algo na frente (gesto 'segura') */
const mao = (x, y, h) => [x + 30 * h / 760, y - 225 * h / 760];

// ---------------------------------------------------------------- desenhos de fogo (linhas de luz que se desenham)
const circ = (cx, cy, r) => `M${cx - r},${cy} a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0`;
const FORMAS = {
  coracao: ['M0,-60 C-60,-150 -200,-90 -150,10 C-110,90 -30,130 0,170 C30,130 110,90 150,10 C200,-90 60,-150 0,-60 Z'],
  estrela: ['M0,-200 L50,-65 L190,-62 L80,25 L120,165 L0,85 L-120,165 L-80,25 L-190,-62 L-50,-65 Z'],
  praia: [circ(-120, -130, 60), 'M-240,90 q60,-55 120,0 t120,0 t120,0 t120,0', 'M-240,170 q60,-55 120,0 t120,0 t120,0 t120,0',
    'M150,110 q-25,-130 10,-230', 'M160,-120 q-90,-40 -140,15', 'M160,-120 q90,-50 140,5', 'M160,-120 q-10,-80 -80,-95'],
  carro: ['M-230,60 L-230,0 L-130,-15 L-60,-100 L90,-100 L160,-15 L230,0 L230,60 Z', circ(-125, 75, 48), circ(125, 75, 48), 'M-50,-90 L-50,-15 M70,-90 L70,-15'],
  osso: ['M-140,-28 L140,-28 A48,48 0 1,1 178,0 A48,48 0 1,1 140,28 L-140,28 A48,48 0 1,1 -178,0 A48,48 0 1,1 -140,-28 Z'],
  bicicleta: [circ(-145, 60, 85), circ(145, 60, 85), 'M-145,60 L-40,-55 L95,-55 L145,60 M-40,-55 L10,60 L95,-55 M-70,-95 L-15,-95 M-40,-55 L-45,-95 M95,-55 L85,-110 L130,-118'],
  videogame: ['M-200,-40 Q-200,-95 -140,-95 L140,-95 Q200,-95 200,-40 L225,60 Q235,115 180,115 Q140,115 110,55 L-110,55 Q-140,115 -180,115 Q-235,115 -225,60 Z',
    'M-130,-35 L-130,35 M-165,0 L-95,0', circ(110, -20, 18), circ(155, 15, 18)],
  tenis: ['M-210,40 L-210,-45 Q-170,-65 -130,-105 L-50,-105 Q-10,-30 120,-20 Q215,-10 215,40 Z', 'M-210,40 L215,40', 'M-120,-70 L-60,-70 M-110,-40 L-40,-40',
    'M60,-150 l-35,55 l45,0 l-35,55'],
  dois: [circ(-95, -140, 42), 'M-95,-98 L-95,30 M-95,30 L-140,125 M-95,30 L-50,125 M-95,-55 L-10,-10',
    circ(85, -55, 34), 'M85,-21 L85,55 M85,55 L55,125 M85,55 L115,125 M85,0 L-10,-10',
    'M0,-215 C-35,-260 -85,-215 0,-160 C85,-215 35,-260 0,-215 Z'],
};
const Desenho = ({tipo, x, y, s = 1, k = 1, cor = '#ffd640', op = 1, f = 0}) => {
  if (k <= 0 || op <= 0) return null;
  const ds = FORMAS[tipo] || FORMAS.estrela;
  return (<g transform={`translate(${x},${y}) scale(${s})`} opacity={op}>
    {ds.map((d, i) => <path key={'g' + i} d={d} fill="none" stroke={cor} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" opacity={0.28} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} />)}
    {ds.map((d, i) => <path key={'c' + i} d={d} fill="none" stroke={cor} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} />)}
    {ds.map((d, i) => <path key={'w' + i} d={d} fill="none" stroke="#fffbe6" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} />)}
    {k >= 1 && [0, 1, 2, 3, 4].map((i) => <Brilho key={i} x={-200 + rnd(`d${tipo}${i}`) * 400} y={-180 + rnd(`e${tipo}${i}`) * 330} r={18 + 14 * Math.abs(Math.sin(f * 0.25 + i))} />)}
  </g>);
};
/** rastro de faíscas atrás de um ponto que sobe */
const Rastro = ({pts, cor = '#ffd640'}) => (<g>{pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={Math.max(2, 16 - i * 2)} fill={i < 2 ? '#fffbe6' : cor} opacity={1 - i / pts.length} />)}</g>);
/** fogo: sobe de (x0,y0) a (x1,y1) e estoura desenhando `tipo` */
const Fogo = ({f, de, x0, y0, x1, y1, tipo = 'estrela', cor = '#ffd640', s = 1, sobe = 18, fica = 400, n = 18, r = 300}) => {
  const t = f - de; if (t < 0) return null;
  const pos = (tt) => { const e = easeOut(clamp(tt / sobe)); return [lerp(x0, x1, e), lerp(y0, y1, e)]; };
  if (t < sobe) return <Rastro pts={Array.from({length: 7}, (_, i) => pos(t - i * 1.5))} cor={cor} />;
  const q = t - sobe;
  return (<g><Fogos f={q} x={x1} y={y1} de={0} r={r * s} cor={cor} n={n} />
    <Desenho tipo={tipo} x={x1} y={y1} s={s} k={easeOut(ramp(q, 2, 18))} cor={cor} op={1 - ramp(q, fica, fica + 20)} f={f} /></g>);
};
/** fogo murcho: sobe torto chiando e some num pufe */
const Chiado = ({f, de, x0, y0, sobe = 50, alto = 600, some = null}) => {
  const t = f - de; if (t < 0) return null;
  const fim = some === null ? sobe : some;
  const pos = (tt) => { const k = clamp(tt / sobe); return [x0 + Math.sin(tt * 0.45) * 70 * k + 160 * k * k, y0 - alto * easeOut(k)]; };
  if (t < fim) return (<g><Rastro pts={Array.from({length: 8}, (_, i) => pos(t - i * 1.2))} cor="#ff9a3c" />
    {[0, 1, 2, 3].map((i) => { const [px, py] = pos(t); const a = rnd(`c${i}${Math.floor(t / 3)}`) * 6.28; return <line key={i} x1={px} y1={py} x2={px + 40 * Math.cos(a)} y2={py + 40 * Math.sin(a)} stroke="#ffd640" strokeWidth={6} strokeLinecap="round" />; })}</g>);
  const [px, py] = pos(fim);
  return <Pufe f={t} x={px} y={py} de={fim} r={110} />;
};
/** faísca pequenininha que viaja num arco de (x0,y0) a (x1,y1) */
const Faisca = ({f, de, ate, x0, y0, x1, y1, arco = 500}) => {
  if (f < de || f > ate + 2) return null;
  const pos = (ff) => { const k = smooth(clamp((ff - de) / (ate - de))); return [lerp(x0, x1, k), lerp(y0, y1, k) - arco * Math.sin(Math.PI * k)]; };
  const [x, y] = pos(f);
  return (<g><Rastro pts={Array.from({length: 9}, (_, i) => pos(f - i * 1.6))} cor="#ffe9a0" /><Brilho x={x} y={y} r={34 + 8 * Math.sin(f * 0.8)} /></g>);
};
/** rojão de mão */
const Rojao = ({x, y, s = 1, rot = 0, aceso = false, f = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-26} y={-120} width={52} height={140} rx={10} fill="#e0322a" stroke={INK} strokeWidth={7} />
  <rect x={-26} y={-85} width={52} height={22} fill="#ffd640" /><rect x={-26} y={-35} width={52} height={22} fill="#ffd640" />
  <rect x={-26} y={-120} width={52} height={140} rx={10} fill="none" stroke={INK} strokeWidth={7} />
  <path d="M-32,-120 L0,-175 L32,-120 Z" fill="#4d79b3" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <path d="M0,20 q14,20 -4,40" fill="none" stroke={INK} strokeWidth={5} />
  {aceso && <g>{[0, 1, 2, 3, 4].map((i) => { const a = i * 1.26 + f * 0.9; return <line key={i} x1={-4} y1={60} x2={-4 + 30 * Math.cos(a)} y2={60 + 30 * Math.sin(a)} stroke="#ffd640" strokeWidth={6} strokeLinecap="round" />; })}<circle cx={-4} cy={60} r={10} fill="#fffbe6" /></g>}
</g>);
const Fosforo = ({x, y, s = 1, aceso = true, f = 0}) => (<g transform={`translate(${x},${y}) scale(${s}) rotate(-30)`}>
  <rect x={-6} y={-90} width={12} height={90} fill="#f2d9a8" stroke={INK} strokeWidth={4} /><circle cx={0} cy={-94} r={12} fill="#c8322a" stroke={INK} strokeWidth={4} />
  {aceso && <path d={`M0,-100 Q${-22 + 6 * Math.sin(f)},-140 0,${-170 - 8 * Math.sin(f * 0.7)} Q${22},-140 0,-100 Z`} fill="#ffb03a" stroke="#ff7a1a" strokeWidth={4} />}</g>);

// ---------------------------------------------------------------- cenários
const PREDIOS = [[-40, 760, 330, '#3d3f6e'], [300, 880, 260, '#4a4378'], [560, 700, 300, '#3a4a70'], [1480, 820, 280, '#47406e'], [1760, 680, 300, '#3b4670'], [2060, 900, 220, '#4a4378']];
/** praça de noite, com varal de lâmpadas, árvores e bancos (chão a partir de y 1600; pés ~1780-1820) */
const Praca = ({f}) => (<g>
  <Ceu luz="noite" f={f} />
  {PREDIOS.map(([x, y, w, c], i) => <g key={i}><rect x={x} y={y} width={w} height={1600 - y} fill={c} stroke={INK} strokeWidth={8} />
    {Array.from({length: 8}, (_, k) => <rect key={k} x={x + 40 + (k % 3) * (w / 3.4)} y={y + 60 + Math.floor(k / 3) * 150} width={46} height={70} fill={Math.sin(f * 0.04 + i * 3 + k) > -0.6 ? '#ffe08a' : '#5a5a7a'} stroke={INK} strokeWidth={4} />)}</g>)}
  {[180, 2030].map((x) => <g key={x}><rect x={x - 26} y={1230} width={52} height={380} fill="#6a4a2e" stroke={INK} strokeWidth={8} />
    <circle cx={x} cy={1120} r={210} fill="#2f6b4a" stroke={INK} strokeWidth={9} /><circle cx={x - 110} cy={1210} r={130} fill="#357a52" stroke={INK} strokeWidth={8} /><circle cx={x + 120} cy={1200} r={130} fill="#2b6346" stroke={INK} strokeWidth={8} /></g>)}
  <rect x={0} y={1600} width={2208} height={608} fill="#b9a98f" />
  {Array.from({length: 12}, (_, i) => <line key={i} x1={i * 200} y1={1600} x2={i * 200 - 160} y2={2208} stroke="#a39478" strokeWidth={6} />)}
  {[1760, 1960].map((y) => <line key={y} x1={0} y1={y} x2={2208} y2={y} stroke="#a39478" strokeWidth={6} />)}
  <line x1={0} y1={1600} x2={2208} y2={1600} stroke={INK} strokeWidth={9} />
  <path d="M0,980 Q552,1180 1104,980 Q1656,1180 2208,980" fill="none" stroke={INK} strokeWidth={6} />
  {Array.from({length: 17}, (_, i) => { const t = (i % 8.5) / 8.5, x = i * 138, y = 980 + 200 * t * (1 - t) * 2 * 0.98; const c = ['#ffd640', '#e0322a', '#5fd0ff', '#7dff9a'][i % 4];
    return <g key={i}><circle cx={x} cy={y + 22} r={60} fill={c} opacity={0.18 + 0.12 * Math.sin(f * 0.2 + i)} /><circle cx={x} cy={y + 22} r={20} fill={c} stroke={INK} strokeWidth={5} /></g>; })}
  <g><rect x={760} y={1470} width={680} height={36} rx={10} fill="#8a5a32" stroke={INK} strokeWidth={7} /><rect x={760} y={1400} width={680} height={36} rx={10} fill="#8a5a32" stroke={INK} strokeWidth={7} />
    <rect x={800} y={1500} width={24} height={110} fill="#3a3a48" /><rect x={1376} y={1500} width={24} height={110} fill="#3a3a48" /></g>
</g>);
/** varanda da casa do vô, de noite (assoalho a partir de 1600) */
const Varanda = ({f, luz = 'noite'}) => (<g>
  <Ceu luz={luz} f={f} />
  <rect x={0} y={260} width={2208} height={1340} fill={luz === 'noite' ? '#d9b48a' : '#e8c79a'} stroke={INK} strokeWidth={9} />
  {Array.from({length: 11}, (_, i) => <line key={i} x1={0} y1={360 + i * 120} x2={2208} y2={360 + i * 120} stroke="#c49c70" strokeWidth={6} />)}
  <rect x={230} y={760} width={420} height={840} fill="#7a4a2a" stroke={INK} strokeWidth={10} /><circle cx={590} cy={1200} r={20} fill="#ffd640" stroke={INK} strokeWidth={5} />
  <rect x={1520} y={680} width={460} height={440} fill="#ffd98a" stroke={INK} strokeWidth={10} /><line x1={1750} y1={680} x2={1750} y2={1120} stroke={INK} strokeWidth={8} /><line x1={1520} y1={900} x2={1980} y2={900} stroke={INK} strokeWidth={8} />
  <circle cx={1750} cy={900} r={320} fill="url(#kLuzAmarela)" opacity={0.6} />
  <polygon points="-40,330 2248,330 2248,170 -40,170" fill="#a0442e" stroke={INK} strokeWidth={10} />
  {[120, 2090].map((x) => <rect key={x} x={x - 30} y={330} width={60} height={1270} fill="#f4ecd8" stroke={INK} strokeWidth={8} />)}
  <rect x={0} y={1600} width={2208} height={608} fill="#a8744a" /><line x1={0} y1={1600} x2={2208} y2={1600} stroke={INK} strokeWidth={9} />
  {Array.from({length: 4}, (_, i) => <line key={i} x1={0} y1={1700 + i * 130} x2={2208} y2={1700 + i * 130} stroke="#8a5a32" strokeWidth={7} />)}
  <circle cx={1104} cy={380} r={36} fill="#ffe08a" stroke={INK} strokeWidth={6} /><circle cx={1104} cy={420} r={260} fill="url(#kLuzAmarela)" />
</g>);
/** cadeira do vô: encosto (atrás) e frente (por cima das pernas). Assento em y=1330 */
const CadeiraTras = ({x = 1300}) => (<g><rect x={x - 220} y={940} width={440} height={420} rx={40} fill="#8a5a32" stroke={INK} strokeWidth={9} />
  {[-120, 0, 120].map((d) => <line key={d} x1={x + d} y1={980} x2={x + d} y2={1320} stroke="#6a4224" strokeWidth={10} />)}</g>);
const CadeiraFrente = ({x = 1300}) => (<g><rect x={x - 240} y={1330} width={480} height={60} rx={14} fill="#a06a3a" stroke={INK} strokeWidth={9} />
  <rect x={x - 220} y={1390} width={30} height={240} fill="#6a4224" stroke={INK} strokeWidth={6} /><rect x={x + 190} y={1390} width={30} height={240} fill="#6a4224" stroke={INK} strokeWidth={6} />
  <path d={`M${x - 300},1640 Q${x},1700 ${x + 300},1640`} fill="none" stroke="#6a4224" strokeWidth={16} strokeLinecap="round" /></g>);
const VY = 1330 + 0.28 * VH; // pés do vô sentado
/** caixa velha no colo, com tampa que abre */
const Caixa = ({x, y, aberta = 0, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-170} y={-40} width={340} height={150} rx={10} fill="#b07a44" stroke={INK} strokeWidth={8} /><rect x={-170} y={20} width={340} height={20} fill="#8a5a32" />
  <g transform={`rotate(${-75 * aberta},-170,-40)`}><rect x={-180} y={-80} width={360} height={44} rx={10} fill="#c48a50" stroke={INK} strokeWidth={8} /></g>
  {aberta > 0.3 && [-110, -40, 30, 100].map((d, i) => <rect key={d} x={d - 30} y={-70 - (i % 2) * 18} width={60} height={50} fill="#fffbea" stroke={INK} strokeWidth={4} transform={`rotate(${(i - 1.5) * 8},${d},-50)`} />)}
</g>);
/** papelzinho voando com o ano */
const Papel = ({x, y, rot = 0, s = 1, ano = ''}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-90} y={-60} width={180} height={120} fill="#fffbea" stroke={INK} strokeWidth={6} />
  {[-25, 0, 25].map((d) => <line key={d} x1={-65} y1={d} x2={65} y2={d} stroke="#7a8ab8" strokeWidth={4} />)}
  <text x={0} y={-30} textAnchor="middle" fontFamily="Anton" fontSize={34} fill="#c8322a">{ano}</text></g>);
const ANOS = ['2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'];
/** tênis que acende (balão de pensamento) */
const Tenis = ({x, y, s = 1, f = 0}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-210,40 L-210,-45 Q-170,-65 -130,-105 L-50,-105 Q-10,-30 120,-20 Q215,-10 215,40 Z" fill="#ffffff" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <rect x={-215} y={30} width={435} height={36} rx={14} fill="#4d79b3" stroke={INK} strokeWidth={8} />
  {[-160, -80, 0, 80, 160].map((d, i) => <circle key={d} cx={d} cy={48} r={10} fill={Math.sin(f * 0.5 + i) > 0 ? '#ffd640' : '#7dff9a'} />)}
  <path d="M-120,-70 L-60,-70 M-110,-40 L-40,-40" stroke={INK} strokeWidth={7} strokeLinecap="round" /></g>);
const Bici = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`} fill="none" strokeLinecap="round">
  {[-145, 145].map((d) => <g key={d}><circle cx={d} cy={-85} r={85} stroke={INK} strokeWidth={22} /><circle cx={d} cy={-85} r={85} stroke="#5a5f6b" strokeWidth={10} /></g>)}
  <path d="M-145,-85 L-40,-200 L95,-200 L145,-85 M-40,-200 L10,-85 L95,-200" stroke={INK} strokeWidth={30} /><path d="M-145,-85 L-40,-200 L95,-200 L145,-85 M-40,-200 L10,-85 L95,-200" stroke="#e0322a" strokeWidth={16} />
  <path d="M-70,-235 L-15,-235 M95,-200 L85,-255 L130,-262" stroke={INK} strokeWidth={18} /></g>);
const Controle = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-100,-20 Q-100,-48 -70,-48 L70,-48 Q100,-48 100,-20 L112,30 Q118,58 90,58 Q70,58 55,28 L-55,28 Q-70,58 -90,58 Q-118,58 -112,30 Z" fill="#2a2d3a" stroke={INK} strokeWidth={6} />
  <circle cx={55} cy={-10} r={10} fill="#e0322a" /><circle cx={78} cy={8} r={10} fill="#7dff9a" /><path d="M-65,-20 L-65,15 M-82,-2 L-48,-2" stroke="#fff" strokeWidth={7} /></g>);
const Turma = ({f, ri = 0, xs = [450, 1750, 2000], y = 1810}) => xs.map((x, i) => <Pessoa key={x} f={f} x={x} y={y} h={KID} {...GENTE[[0, 4, 1, 2][i % 4]]} seed={60 + i}
  expr="sorriso" gesto={ri ? (i % 2 ? 'aponta' : 'comemora') : 'cintura'} look={x < 1104 ? 0.7 : -0.7} flip={x > 1104} tilt={ri ? 7 * Math.sin(f * 0.4 + i) : null} boca={ri ? fala(f + i * 4) : 0} />);
const Gente = ({f, olha = 1, xs = [420, 760, 1500, 1840], y = 1800, rojao = false}) => xs.map((x, i) => (<g key={x}>
  <Pessoa f={f} x={x} y={y} h={i % 2 ? ADU : 900} {...GENTE[i % 5]} seed={30 + i} expr={olha ? 'sorriso' : 'curioso'} look={olha ? (x < 1104 ? 0.4 : -0.4) : 0}
    gesto={rojao ? 'segura' : (i % 2 ? 'aponta' : 'acena')} flip={x > 1104} />
  {rojao && <Rojao x={x + (x > 1104 ? -35 : 35)} y={y - 225 * (i % 2 ? ADU : 900) / 760 - 10} s={0.9} f={f} aceso={false} />}</g>));

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, todo fogo da virada desenha o seu desejo.
const s0 = (f) => {
  if (f < CAPA) return (<><Palco cam={[1104, 1000, 1.05 + 0.002 * f, 1.0, -2]} luz="noite_fab" desfoque={14}><Praca f={f} /><Desenho tipo="coracao" x={1104} y={560} s={1.4} cor="#ff6a9a" f={f} /></Palco>
    <CL f={f} expr="choque" look={-0.3} s={0.8 + 0.0014 * f} shake={0.3} />
    <Texto f={f} linhas={['NESTA CIDADE, TODO *FOGO*', 'DA VIRADA DESENHA', 'O SEU *DESEJO*']} y={110} size={84} stagger={0} de={-8} /></>);
  const de = wt(0, 'desenha') - 4;
  if (f < de) return (<Palco cam={[lerp(950, 1250, smooth(ramp(f, CAPA, de))), 1350, zoom(f - CAPA, 1.3), 1.1]} luz="noite_fab"><Praca f={f} />
    <Gente f={f} rojao olha={0} /><Lipe f={f} x={1150} y={1830} gesto="segura" expr="sorriso" look={0} /><Rojao x={mao(1150, 1830, KID)[0] - 30} y={1830 - 215} s={0.9} f={f} aceso={f > de - 14} />
    <Selo f={f} t="NA VIRADA..." y={360} de={wt(0, 'virada') - 3} size={84} cor="#3e6fb8" /></Palco>);
  return (<Palco cam={[1104, lerp(1300, 950, smooth(ramp(f, de, de + 30))), zoom(f - de, 1.15), 1.0, kick(f, de + 16, 0.8)]} luz="noite_fab"><Praca f={f} />
    <Gente f={f} olha={1} />
    <Fogo f={f} de={de - 4} x0={1150} y0={1600} x1={1104} y1={620} tipo="coracao" cor="#ff6a9a" s={1.3} />
    <Selo f={f} t="...O SEU DESEJO!" y={360} de={wt(0, 'desejo') - 3} size={80} cor="#e0583a" /></Palco>);
};
// 1: E o Lipe tinha um problema: O fogo do meu vô é tão fraquinho que ano passado subiu, pensou e voltou pro bolso dele!
const s1 = (f) => {
  const fo = wt(1, 'fogo') - 5, su = wt(1, 'subiu') - 6, pe = wt(1, 'pensou'), vo = wt(1, 'voltou'), bo = wt(1, 'bolso') - 4, B = boca(1, f, 'fogo', 'dele');
  if (f < fo) return (<><Desf f={f}><Praca f={f} /></Desf><CL f={f} expr="preocupado" look={0.3} /><Selo f={f} t="O PROBLEMA" y={360} de={wt(1, 'problema') - 4} size={84} cor="#e0583a" /></>);
  if (f < su) return (<Palco cam={[lerp(1000, 1200, smooth(ramp(f, fo, su))), 1350, zoom(f - fo, 1.4), 1.2]} luz="noite_fab"><Praca f={f} />
    <Lipe f={f} x={900} y={1820} gesto={f < wt(1, 'fraquinho') ? 'aponta' : 'ombros'} expr={f < wt(1, 'fraquinho') ? 'desconfiado' : 'sorriso'} look={0.6} boca={B} />
    <Vo f={f} x={1420} y={1820} gesto="segura" expr="sorriso" look={-0.5} flip />
    <Rojao x={mao(1420, 1820, VH)[0] - 75} y={1820 - 292} s={0.9} f={f} aceso={f > su - 20} /></Palco>);
  if (f < bo) {
    const ry = f < pe ? lerp(1500, 860, easeOut(ramp(f, su + 4, pe))) : f < vo ? 860 + 10 * Math.sin(f * 0.6) : lerp(860, 1500, ramp(f, vo, bo + 4) ** 2);
    const rot = f < pe ? 0 : f < vo ? 18 * Math.sin(f * 0.35) : 180;
    return (<Palco cam={[1350, 1150, zoom(f - su, 1.35), 1.2]} luz="noite_fab"><Praca f={f} />
      <Vo f={f} x={1420} y={1820} gesto="up" expr={f < vo ? 'curioso' : 'choque'} look={-0.2} flip />
      <Rojao x={1350} y={ry} s={1.1} rot={rot} f={f} aceso={f < pe} />{f < pe && <Rastro pts={Array.from({length: 6}, (_, i) => [1350, ry + 60 + i * 26])} cor="#ff9a3c" />}
      {f >= pe && f < vo && <TextoPalco f={f} t="?" x={1480} y={700} de={pe} size={200} rot={10} cor="#ffd640" />}
      {f >= vo && <TextoPalco f={f} t="VOLTOU!" x={1150} y={760} de={vo} size={120} rot={-6} cor="#ffffff" />}</Palco>);
  }
  return (<Palco cam={[1250, 1400, zoom(f - bo, 1.5), 1.3, kick(f, bo + 4, 1.2)]} luz="noite_fab"><Praca f={f} />
    <Lipe f={f} x={950} y={1820} gesto="cabeca" expr="sorriso" look={0.5} boca={B} tilt={6 * Math.sin(f * 0.5)} />
    <Vo f={f} x={1450} y={1820} gesto="ombros" expr="sorriso" look={-0.5} flip />
    <Rojao x={1395} y={lerp(1300, 1560, ramp(f, bo, bo + 6))} s={0.8} rot={175} f={f} />
    <TextoPalco f={f} t="PLOFT!" x={1200} y={1480} de={bo + 4} size={120} rot={8} cor="#ffd640" /></Palco>);
};
// 2: Funciona assim: cada um acende o seu fogo, e lá em cima ele desenha o que você mais quer.
const s2 = (f) => {
  const fo = wt(2, 'fogo') - 4, ci = wt(2, 'cima') - 6;
  if (f < fo) return (<Palco cam={[1104, 1450, zoom(f, 1.45), 1.25]} luz="noite_fab"><Praca f={f} />
    {[[750, 0], [1104, 3], [1460, 4]].map(([x, g], i) => <g key={x}><Pessoa f={f} x={x} y={1820} h={i === 1 ? ADU : 900} {...GENTE[g]} seed={40 + i} gesto="segura" expr={f > wt(2, 'acende') ? 'sorriso' : 'curioso'} look={0} />
      <Rojao x={x + 35} y={1820 - 225 * (i === 1 ? ADU : 900) / 760 - 10} s={0.9} f={f} aceso={f > wt(2, 'acende') - 3 + i * 3} /></g>)}
    <Selo f={f} t="FUNCIONA ASSIM" y={360} de={2} size={80} cor="#3e6fb8" /></Palco>);
  return (<Palco cam={[1104, lerp(1200, 900, smooth(ramp(f, fo, ci))), zoom(f - fo, 1.2), 1.0]} luz="noite_fab"><Praca f={f} />
    <Gente f={f} olha={1} xs={[750, 1460]} />
    <Fogo f={f} de={fo} x0={750} y0={1560} x1={700} y1={700} tipo="estrela" cor="#ffd640" s={0.9} sobe={22} />
    <Fogo f={f} de={fo + 8} x0={1460} y0={1560} x1={1500} y1={780} tipo="coracao" cor="#ff6a9a" s={0.9} sobe={22} />
    <Fogo f={f} de={ci - 18} x0={1104} y0={1560} x1={1104} y1={480} tipo="tenis" cor="#5fd0ff" s={0.8} sobe={18} />
    <Selo f={f} t="O QUE VOCÊ MAIS QUER" y={360} de={wt(2, 'mais') - 3} size={72} cor="#e0583a" /></Palco>);
};
// 3: O da mãe desenhou uma praia. O do vizinho, um carro. O do cachorro, um osso do tamanho da lua.
const s3 = (f) => {
  const vz = wt(3, 'O', 1) - 4, ca = wt(3, 'O', 2) - 4, pr = wt(3, 'praia'), cr = wt(3, 'carro'), os = wt(3, 'osso');
  if (f < vz) return (<Palco cam={[1000, lerp(1300, 1050, smooth(ramp(f, 0, vz))), zoom(f, 1.3), 1.1]} luz="noite_fab"><Praca f={f} />
    <Mae f={f} x={850} y={1820} gesto={f < pr - 10 ? 'segura' : 'comemora'} expr="sorriso" look={0.3} />
    <Fogo f={f} de={pr - 22} x0={880} y0={1500} x1={1050} y1={640} tipo="praia" cor="#5fd0ff" s={1.1} /></Palco>);
  if (f < ca) return (<Palco cam={[1250, lerp(1050, 1250, smooth(ramp(f, vz, ca))), zoom(f - vz, 1.35), 1.15]} luz="noite_fab"><Praca f={f} />
    <Pessoa f={f} x={1450} y={1820} h={ADU} {...GENTE[2]} seed={51} gesto={f < cr - 8 ? 'segura' : 'up'} expr="sorriso" look={-0.3} flip />
    <Fogo f={f} de={cr - 22} x0={1420} y0={1500} x1={1200} y1={700} tipo="carro" cor="#ff6a5a" s={1.1} /></Palco>);
  return (<Palco cam={[lerp(1300, 1400, smooth(ramp(f, ca, os + 30))), 1000, zoom(f - ca, 1.05), 1.0, kick(f, os + 18, 0.8)]} luz="noite_fab"><Praca f={f} />
    <Cachorro f={f} x={1000} y={1800} h={340} /><Fogo f={f} de={os - 20} x0={1000} y0={1600} x1={1250} y1={420} tipo="osso" cor="#fff0b0" s={1.8} r={400} />
    <TextoPalco f={f} t="AU!" x={850} y={1350} de={os} size={100} rot={-10} cor="#ffd640" /></Palco>);
};
// 4: E o do Lipe era sempre o maior da praça: uma bicicleta, um videogame brilhando no céu.
const s4 = (f) => {
  const um = wt(4, 'uma') - 6, vg = wt(4, 'videogame'), bi = wt(4, 'bicicleta');
  if (f < um) return (<Palco cam={[1104, 1400, zoom(f, 1.5), 1.3]} luz="noite_fab"><Praca f={f} />
    <Gente f={f} olha={1} xs={[500, 1700]} />
    <Lipe f={f} x={1104} y={1820 - (f > wt(4, 'maior') ? Math.abs(Math.sin(f * 0.3)) * 40 : 0)} gesto={f < wt(4, 'maior') ? 'segura' : 'comemora'} expr="sorriso" look={0} />
    {f < wt(4, 'maior') && <Rojao x={1140} y={1610} s={0.9} f={f} />}
    <Selo f={f} t="O MAIOR DA PRAÇA" y={360} de={wt(4, 'maior') - 3} size={80} cor="#e0583a" /></Palco>);
  const p2 = f >= vg - 6;
  return (<Palco cam={[p2 ? lerp(1000, 1300, smooth(ramp(f, vg - 6, vg + 20))) : 1000, 900, zoom(f - um, p2 ? 1.05 : 0.95), 1.0, kick(f, bi + 2, 0.8)]} luz="noite_fab"><Praca f={f} />
    <Lipe f={f} x={1104} y={1830} gesto="comemora" expr="sorriso" look={0} />
    <Fogo f={f} de={bi - 20} x0={1104} y0={1560} x1={800} y1={600} tipo="bicicleta" cor="#ffd640" s={1.5} r={420} />
    <Fogo f={f} de={vg - 20} x0={1104} y0={1560} x1={1450} y1={1000} tipo="videogame" cor="#7dff9a" s={1.3} r={380} /></Palco>);
};
// 5: E todo desejo do Lipe dava certo. Todo ano.
const s5 = (f) => {
  const to = wt(5, 'Todo') - 4;
  if (f < to) return (<Palco cam={[1150, 1450, zoom(f, 1.5), 1.3]} luz="vivo"><Quintal luz="dia" f={f} />
    <Bici x={lerp(800, 1250, ramp(f, 0, to))} y={1820} s={1.15} /><Lipe f={f} x={lerp(780, 1230, ramp(f, 0, to))} y={1560 - Math.abs(Math.sin(f * 0.4)) * 10} gesto="up" expr="sorriso" look={0.5} />
    <Selo f={f} t="DAVA CERTO!" y={360} de={wt(5, 'certo') - 3} size={84} cor="#2f8a4a" /></Palco>);
  return (<Palco cam={[1104, 1250, zoom(f - to, 1.6), 1.35]} luz="vivo"><Sala f={f} />
    <Lipe f={f} x={1104} y={1526} gesto="segura" expr="sorriso" look={0} tilt={5 * Math.sin(f * 0.6)} /><SofaFrente /><Controle x={1130} y={1330} s={1} />
    <Selo f={f} t="TODO ANO!" y={360} de={to} size={84} cor="#e0583a" /></Palco>);
};
// 6: Já o fogo do vô Tião só chiava, subia torto e sumia. Sem desenho nenhum.
const s6 = (f) => {
  const ch = wt(6, 'chiava') - 6, se = wt(6, 'Sem') - 4, sm = wt(6, 'sumia');
  if (f < ch) return (<Palco cam={[1300, 1400, zoom(f, 1.5), 1.3]} luz="noite_fab"><Praca f={f} />
    <Lipe f={f} x={950} y={1820} gesto="segura" expr="curioso" look={0.6} />
    <Vo f={f} x={1450} y={1820} gesto="segura" expr="sorriso" look={-0.2} flip /><Rojao x={1390} y={1530} s={0.9} f={f} aceso={f > ch - 15} />
    <Fosforo x={1480} y={1560} f={f} /><Selo f={f} t="VÔ TIÃO" y={360} de={wt(6, 'Tiao') - 3} size={84} cor="#2f8a4a" /></Palco>);
  if (f < se) return (<Palco cam={[1350, lerp(1250, 950, smooth(ramp(f, ch, sm))), zoom(f - ch, 1.3), 1.1]} luz="noite_fab"><Praca f={f} />
    <Vo f={f} x={1450} y={1820} gesto="up" expr="curioso" look={0} flip />
    <Chiado f={f} de={ch + 2} x0={1390} y0={1500} sobe={sm - ch} alto={750} />
    <TextoPalco f={f} t="FSSS..." x={1150} y={1150} de={wt(6, 'chiava')} size={100} rot={-8} cor="#ffffff" /></Palco>);
  return (<Palco cam={[1250, 1000, zoom(f - se, 1.25), 1.05]} luz="noite_fab"><Praca f={f} />
    <Vo f={f} x={1450} y={1820} gesto="ombros" expr="sorriso" look={0} flip /><Lipe f={f} x={950} y={1820} gesto="cabeca" expr="sorriso" look={0.4} />
    <TextoPalco f={f} t="?" x={1300} y={650} de={se} size={220} rot={8} cor="#ffd640" />
    <Selo f={f} t="SEM DESENHO NENHUM" y={360} de={wt(6, 'desenho') - 3} size={76} cor="#e0583a" /></Palco>);
};
// 7: A praça inteira ria: O vô Tião nem sabe desejar!
const s7 = (f) => {
  const o = wt(7, 'O') - 4, B = boca(7, f, 'O', 'desejar');
  if (f < o) return (<Palco cam={[lerp(900, 1300, smooth(ramp(f, 0, o))), 1450, zoom(f, 1.35), 1.2, kick(f, wt(7, 'ria'), 0.6)]} luz="noite_fab"><Praca f={f} />
    <Turma f={f} ri xs={[500, 820, 1500, 1800]} /><Vo f={f} x={1150} y={1830} gesto="ombros" expr="sorriso" look={0} /></Palco>);
  return (<><Palco cam={[1000, 1350, zoom(f - o, 1.55), 1.3]} luz="noite_fab"><Praca f={f} />
    <Pessoa f={f} x={820} y={1820} h={ADU} {...GENTE[2]} seed={51} gesto="aponta" expr="sorriso" look={0.6} boca={B} tilt={5 * Math.sin(f * 0.4)} />
    <Vo f={f} x={1350} y={1830} gesto="ombros" expr="sorriso" look={-0.4} flip /></Palco>
    <Balao f={f} t="O vô Tião nem sabe desejar!" x={540} y={470} de={o + 2} size={58} /></>);
};
// 8: Mas tinha uma coisa estranha. O vô sempre acendia o dele por último, logo depois do Lipe.
const s8 = (f) => {
  const o = wt(8, 'O') - 4, lo = wt(8, 'logo') - 4, ul = wt(8, 'ultimo');
  if (f < o) return (<><Desf f={f}><Praca f={f} /></Desf><CL f={f} expr="desconfiado" look={0.5} /><Selo f={f} t="COISA ESTRANHA..." y={360} de={wt(8, 'estranha') - 3} size={80} cor="#7a5ab0" /></>);
  if (f < lo) return (<Palco cam={[1150, 1400, zoom(f - o, 1.35), 1.2]} luz="noite_fab"><Praca f={f} />
    <Lipe f={f} x={850} y={1820} gesto="segura" expr="sorriso" look={-0.3} /><Rojao x={880} y={1610} s={0.9} f={f} aceso />
    <Vo f={f} x={1650} y={1820} gesto="segura" expr="curioso" look={-0.6} flip /><Rojao x={1600} y={1530} s={0.9} f={f} aceso={f > ul - 3} />
    <Fosforo x={1690} y={1560} f={f} aceso={f > ul - 12} />
    <Selo f={f} t="SEMPRE POR ÚLTIMO" y={360} de={ul - 3} size={76} cor="#3e6fb8" /></Palco>);
  return (<Palco cam={[1600, 1300, zoom(f - lo, 1.8), 1.5]} luz="noite_fab"><Praca f={f} />
    <Vo f={f} x={1650} y={1820} gesto="segura" expr="sorriso" look={-0.8} flip /><Rojao x={1600} y={1530} s={0.9} f={f} aceso />
    <TextoPalco f={f} t="DEPOIS DO LIPE" x={1600} y={950} de={wt(8, 'depois') - 3} size={58} rot={-5} cor="#ffd640" /></Palco>);
};
// 9: E uma faísca pequenininha atravessava o céu e entrava no fogo do Lipe.
const s9 = (f) => {
  const at = wt(9, 'atravessava') - 6, en = wt(9, 'entrava'), li = wt(9, 'Lipe');
  const lipeY = (ff) => lerp(1450, 760, easeOut(ramp(ff, 0, en)));
  const fx = <Faisca f={f} de={wt(9, 'faisca') - 4} ate={en} x0={1650} y0={1450} x1={760} y1={lipeY(en)} arco={420} />;
  if (f < at) return (<Palco cam={[1500, 1250, zoom(f, 1.5), 1.25]} luz="noite_fab"><Praca f={f} />
    <Vo f={f} x={1700} y={1820} gesto="up" expr="sorriso" look={-0.6} flip />{fx}
    <Selo f={f} t="UMA FAÍSCA..." y={360} de={wt(9, 'faisca') - 3} size={80} cor="#e08a3a" /></Palco>);
  if (f < en - 4) return (<Palco cam={[lerp(1400, 850, smooth(ramp(f, at, en))), 1000, zoom(f - at, 1.25), 1.05]} luz="noite_fab"><Praca f={f} />{fx}
    <Rastro pts={Array.from({length: 7}, (_, i) => [760, lipeY(f) + i * 28])} cor="#ffd640" /><Rojao x={760} y={lipeY(f)} s={1} f={f} /></Palco>);
  return (<Palco cam={[800, 900, zoom(f - en, 1.3), 1.1, kick(f, en, 1)]} luz="noite_fab" flash={0.5 * (1 - ramp(f, en, en + 8))}><Praca f={f} />{fx}
    {f < li - 18 && <><Rojao x={760} y={760} s={lerp(1, 1.6, ramp(f, en, en + 8))} f={f} /><Brilho x={760} y={700} r={80} /></>}
    <Fogo f={f} de={li - 18} x0={760} y0={760} x1={780} y1={560} tipo="estrela" cor="#ffd640" s={1.5} sobe={6} r={460} n={26} /></Palco>);
};
// 10: O pai sorria: Esse brilho a mais não é seu, filho.
const s10 = (f) => {
  const es = wt(10, 'Esse') - 6, B = boca(10, f, 'Esse', 'filho');
  if (f < es) return (<Palco cam={[1150, 1350, zoom(f, 1.45), 1.25]} luz="noite_fab"><Praca f={f} /><FogosLoop f={f} lista={[[700, 500, '#ffd640'], [1500, 600, '#ff6a9a']]} />
    <Pai f={f} x={1350} y={1820} gesto="maos_peito" expr="sorriso" look={-0.4} flip /><Lipe f={f} x={950} y={1820} gesto="comemora" expr="sorriso" look={0} /></Palco>);
  return (<><Desf f={f} de={es}><Praca f={f} /><FogosLoop f={f} lista={[[700, 500, '#ffd640'], [1500, 600, '#ff6a9a']]} /></Desf>
    <CP f={f} expr="sorriso" look={-0.3} boca={B} /><Selo f={f} t="ESSE BRILHO NÃO É SEU" y={330} de={wt(10, 'brilho') - 3} size={70} cor="#3e6fb8" /></>);
};
// 11: Esse ano, o Lipe ia desejar o tênis que acende, pra impressionar a turma.
const s11 = (f) => {
  const te = wt(11, 'tenis') - 6, pr = wt(11, 'pra') - 4;
  if (f < te) return (<Palco cam={[1104, 1300, zoom(f, 1.5), 1.3]} luz="tarde"><Quarto luz="tarde" f={f} />
    <Lipe f={f} x={1104} y={1700} gesto="segura" expr="curioso" look={0.4} /><Rojao x={1140} y={1490} s={0.9} f={f} />
    <Selo f={f} t="ESSE ANO..." y={360} de={2} size={84} cor="#e0583a" /></Palco>);
  if (f < pr) return (<Palco cam={[1250, 1150, zoom(f - te, 1.4), 1.2]} luz="tarde"><Quarto luz="tarde" f={f} />
    <Lipe f={f} x={1000} y={1700} gesto="up" expr="sorriso" look={0.6} />
    <BalaoPalco x={1450} y={900} w={620} h={360} s={easeOut(ramp(f, te, te + 8))}><Tenis x={0} y={0} s={1.15} f={f} /></BalaoPalco>
    {f > te + 6 && <Brilho x={1700} y={760} r={40} />}<Selo f={f} t="O TÊNIS QUE ACENDE" y={360} de={te + 4} size={76} cor="#3e6fb8" /></Palco>);
  return (<Palco cam={[1104, 1400, zoom(f - pr, 1.6), 1.35]} luz="tarde"><Quarto luz="tarde" f={f} />
    <Lipe f={f} x={1104} y={1700} gesto="comemora" expr="sorriso" look={0} tilt={6 * Math.sin(f * 0.4)} />
    <TextoPalco f={f} t="A TURMA VAI PIRAR!" x={1104} y={760} de={wt(11, 'turma') - 4} size={80} rot={-4} cor="#ffd640" /></Palco>);
};
// 12: Mas, no caminho da praça, a turma apontou: Olha lá o vô do fogo murcho!
const s12 = (f) => {
  const tu = wt(12, 'a', 0) - 4, ol = wt(12, 'Olha') - 4, B = boca(12, f, 'Olha', 'murcho');
  if (f < tu) return (<Palco cam={[1104, 1450, zoom(f, 1.35), 1.2]} luz="noite_fab"><Rua luz="noite" f={f} scroll={f * 9} />
    <Lipe f={f} x={950} y={1800} walk={0.6} gesto={null} braco_d={-0.4} expr="sorriso" look={0.5} /><Vo f={f} x={1250} y={1800} walk={0.5} braco_e={-0.4} expr="sorriso" look={-0.3} /></Palco>);
  if (f < ol) return (<Palco cam={[1350, 1400, zoom(f - tu, 1.3), 1.15, kick(f, wt(12, 'apontou'), 0.6)]} luz="noite_fab"><Rua luz="noite" f={f} />
    <Lipe f={f} x={900} y={1800} braco_d={-0.4} expr="curioso" look={0.7} /><Vo f={f} x={1150} y={1800} braco_e={-0.4} expr="sorriso" look={0.5} />
    <Turma f={f} ri={f > wt(12, 'apontou') - 3} xs={[1600, 1850, 2080]} /></Palco>);
  return (<><Palco cam={[1600, 1350, zoom(f - ol, 1.55), 1.3]} luz="noite_fab"><Rua luz="noite" f={f} />
    <Turma f={f} ri xs={[1450, 1900]} /><Pessoa f={f} x={1680} y={1810} h={KID} {...GENTE[3]} seed={70} gesto="aponta" expr="sorriso" look={-0.7} flip boca={B} /></Palco>
    <Balao f={f} t="Olha lá o vô do fogo murcho!" x={540} y={470} de={ol + 2} size={58} /></>);
};
// 13: O Lipe ficou vermelho e soltou a mão do vô: Vô, fica em casa esse ano. Seu fogo me dá vergonha.
const s13 = (f) => {
  const so = wt(13, 'soltou') - 4, v2 = wt(13, 'vo', 1) - 4, se = wt(13, 'Seu') - 4, B = boca(13, f, 'vo', 'vergonha');
  const Bl = (ff) => (ff >= v2 - 2 ? B : 0);
  if (f < so) return (<><Desf f={f} luz="noite_fab"><Rua luz="noite" f={f} /></Desf><CL f={f} expr={f < wt(13, 'vermelho') ? 'preocupado' : 'bravo'} look={0.4} /><Verm f={f} de={wt(13, 'vermelho') - 3} /></>);
  if (f < se) return (<Palco cam={[1104, 1400, zoom(f - so, 1.5), 1.3, kick(f, so + 4, 0.7)]} luz="noite_fab"><Rua luz="noite" f={f} />
    <Lipe f={f} x={lerp(980, 860, ramp(f, so, so + 10))} y={1800} gesto={f < v2 ? 'cintura' : 'aponta'} flip={false} expr="bravo" look={0.7} boca={Bl(f)} />
    <Vo f={f} x={1250} y={1800} gesto="segura" expr={f < v2 ? 'curioso' : 'preocupado'} look={-0.6} flip /></Palco>);
  return (<><Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, se), 1.0]} luz="noite_fab" desfoque={14}><Rua luz="noite" f={f} /></Palco>
    <CL f={f} expr="bravo" look={0.5} boca={B} /><Verm f={f} de={se} />
    <Selo f={f} t="VERGONHA" y={330} de={wt(13, 'vergonha') - 3} size={84} cor="#c8322a" /></>);
};
// 14: O vô guardou o fósforo no bolso. E voltou sozinho pela rua escura.
const s14 = (f) => {
  const gu = wt(14, 'guardou') - 4, vo = wt(14, 'voltou') - 6;
  if (f < gu + 6) return (<><Desf f={f}><Rua luz="noite" f={f} /></Desf><CV f={f} expr="preocupado" look={0.2} lagrima={0.3} /></>);
  if (f < vo) return (<Palco cam={[1250, 1400, zoom(f - gu, 1.7), 1.4]} luz="noite_fab"><Rua luz="noite" f={f} />
    <Vo f={f} x={1250} y={1800} gesto="segura" expr="preocupado" look={0} /><Fosforo x={1280} y={lerp(1520, 1600, ramp(f, wt(14, 'bolso') - 6, wt(14, 'bolso')))} f={f} aceso={false} s={1.2} /></Palco>);
  return (<Palco cam={[1104, lerp(1300, 1200, smooth(ramp(f, vo, vo + 80))), zoom(f - vo, 1.25) / (1 + 0.003 * (f - vo)), 1.0]} luz="noite"><Rua luz="noite" f={f} scroll={-(f - vo) * 4} />
    <Vo f={f} x={lerp(1150, 1500, ramp(f, vo, vo + 90))} y={1800} walk={0.5} expr="preocupado" look={0.5} />
    <Lipe f={f} x={500} y={1800} gesto="cintura" expr="desconfiado" look={0.6} /></Palco>);
};
// 15: Na hora da virada, o Lipe acendeu o fogo dele.
const s15 = (f) => {
  const li = wt(15, 'o') - 4, ac = wt(15, 'acendeu');
  if (f < li) return (<Palco cam={[1104, lerp(1400, 1250, smooth(ramp(f, 0, li))), zoom(f, 1.25), 1.05]} luz="noite_fab"><Praca f={f} />
    <Gente f={f} rojao olha={0} /><FogosLoop f={f} lista={[[500, 500, '#ffd640'], [1700, 450, '#5fd0ff'], [1100, 350, '#ff6a9a']]} />
    <Selo f={f} t="HORA DA VIRADA!" y={360} de={wt(15, 'virada') - 3} size={84} cor="#e0583a" /></Palco>);
  return (<Palco cam={[1104, 1450, zoom(f - li, 1.7), 1.45]} luz="noite_fab"><Praca f={f} />
    <Lipe f={f} x={1104} y={1820} gesto="segura" expr={f < ac ? 'curioso' : 'sorriso'} look={0} /><Rojao x={1140} y={1610} s={0.9} f={f} aceso={f > ac - 3} />
    <Fosforo x={1180} y={1640} f={f} aceso={f < ac + 10} /></Palco>);
};
// 16: E o fogo só chiou. Subiu torto. E sumiu. Sem desenho nenhum.
const s16 = (f) => {
  const ch = wt(16, 'chiou') - 4, E2 = wt(16, 'E', 1) - 4, se = wt(16, 'Sem') - 4, sm = wt(16, 'sumiu');
  if (f < ch + 14) return (<Palco cam={[1104, 1450, zoom(f, 1.8), 1.5]} luz="noite_fab"><Praca f={f} />
    <Lipe f={f} x={1104} y={1820} gesto="up" expr="curioso" look={0} />
    <Chiado f={f} de={0} x0={1140} y0={1560} sobe={sm} alto={700} />
    <TextoPalco f={f} t="FSSS..." x={1350} y={1250} de={ch} size={100} rot={-8} cor="#ffffff" /></Palco>);
  if (f < se) return (<Palco cam={[1250, lerp(1300, 1000, smooth(ramp(f, ch, E2))), zoom(f - ch, 1.3), 1.1]} luz="noite_fab"><Praca f={f} />
    <Lipe f={f} x={1104} y={1820} gesto="up" expr={f < E2 ? 'curioso' : 'choque'} look={0} />
    <Chiado f={f} de={0} x0={1140} y0={1560} sobe={sm} alto={700} /></Palco>);
  return (<><Desf f={f} de={se}><Praca f={f} /></Desf><CL f={f} expr="choque" look={0} shake={0.4} />
    <Selo f={f} t="SEM DESENHO NENHUM" y={330} de={wt(16, 'desenho') - 3} size={76} cor="#e0583a" /></>);
};
// 17: A turma riu. Mas o Lipe olhava pro céu vazio. A faísca não veio.
const s17 = (f) => {
  const ma = wt(17, 'Mas') - 4, a2 = wt(17, 'A', 1) - 4;
  if (f < ma) return (<Palco cam={[1300, 1400, zoom(f, 1.45), 1.2, kick(f, wt(17, 'riu'), 0.7)]} luz="noite_fab"><Praca f={f} />
    <Turma f={f} ri xs={[1300, 1600, 1900]} /><Lipe f={f} x={800} y={1820} gesto="ombros" expr="preocupado" look={0.6} /></Palco>);
  if (f < a2) return (<Palco cam={[1104, lerp(1350, 950, smooth(ramp(f, ma, a2))), zoom(f - ma, 1.15), 1.0]} luz="noite"><Praca f={f} />
    <FogosLoop f={f} lista={[[250, 600, '#ffd640'], [2000, 520, '#5fd0ff']]} />
    <Lipe f={f} x={1104} y={1820} gesto="caido" expr="preocupado" look={0} /><TextoPalco f={f} t="VAZIO" x={1104} y={620} de={wt(17, 'vazio') - 3} size={110} rot={0} cor="#9fb0d8" /></Palco>);
  return (<><Desf f={f} de={a2} luz="noite"><Praca f={f} /></Desf><CL f={f} expr="preocupado" look={0} lagrima={0.4} />
    <Selo f={f} t="A FAÍSCA NÃO VEIO" y={330} de={wt(17, 'faisca') - 3} size={76} cor="#7a5ab0" /></>);
};
// 18: O Lipe correu pra casa. O vô estava na varanda, com uma caixa velha no colo.
const s18 = (f) => {
  const o = wt(18, 'O', 1) - 4, cx = wt(18, 'caixa') - 6;
  if (f < o) return (<Palco cam={[1104, 1450, zoom(f, 1.4), 1.2]} luz="noite_fab"><Rua luz="noite" f={f} scroll={f * 22} />
    <Lipe f={f} x={1104} y={1800} run gesto="run" expr="preocupado" look={0.8} /><Poeira f={f} x={900} y={1780} de={4} r={120} n={10} cor="#e9e2d6" /></Palco>);
  if (f < cx) return (<Palco cam={[1250, 1300, zoom(f - o, 1.25), 1.05]} luz="noite_fab"><Varanda f={f} /><CadeiraTras />
    <Vo f={f} x={1300} y={VY} gesto="segura" expr="preocupado" look={0.2} /><CadeiraFrente /><Caixa x={1300} y={1290} />
    <Lipe f={f} x={lerp(400, 750, ramp(f, o, o + 30))} y={1800} walk={f < o + 30 ? 0.8 : 0} expr="preocupado" look={0.6} /></Palco>);
  return (<Palco cam={[1300, 1250, zoom(f - cx, 1.85), 1.5]} luz="noite_fab"><Varanda f={f} /><CadeiraTras />
    <Vo f={f} x={1300} y={VY} gesto="segura" expr="curioso" look={-0.4} /><CadeiraFrente /><Caixa x={1300} y={1290} />
    <Brilho x={1450} y={1230} r={30 + 10 * Math.sin(f * 0.3)} /></Palco>);
};
// 19: Dentro, os papeizinhos de todos os anos, com a letra tremida do vô: O meu desejo é que o desejo do Lipe dê certo.
const s19 = (f) => {
  const pa = wt(19, 'papeizinhos') - 4, co = wt(19, 'com') - 4, o = wt(19, 'O') - 6;
  if (f < co) return (<Palco cam={[1300, lerp(1300, 1050, smooth(ramp(f, 0, co))), zoom(f, 1.4), 1.2]} luz="noite_fab"><Varanda f={f} /><CadeiraTras />
    <Vo f={f} x={1300} y={VY} gesto="segura" expr="sorriso" look={-0.5} /><CadeiraFrente />
    <Lipe f={f} x={850} y={1800} gesto="maos_peito" expr="curioso" look={0.6} /><Caixa x={1300} y={1290} aberta={ramp(f, 0, 12)} />
    {ANOS.map((a, i) => { const t = ramp(f, pa + i * 4, pa + i * 4 + 30); return t > 0 ? <Papel key={a} x={1300 + (i - 3.5) * 190 * t} y={1250 - 650 * easeOut(t) + (i % 2) * 120} rot={(i - 3.5) * 9 + 6 * Math.sin(f * 0.1 + i)} s={0.9} ano={a} /> : null; })}
    <Selo f={f} t="TODOS OS ANOS" y={360} de={wt(19, 'todos') - 3} size={80} cor="#e08a3a" /></Palco>);
  if (f < o) return (<><Desf f={f} de={co}><Varanda f={f} /></Desf><CV f={f} expr="sorriso" look={-0.3} />
    <Selo f={f} t="A LETRA TREMIDA DO VÔ" y={330} de={wt(19, 'letra') - 3} size={70} cor="#2f8a4a" /></>);
  const pal = ['O MEU DESEJO É', 'QUE O DESEJO', 'DO LIPE', 'DÊ CERTO.'], ws = [wt(19, 'O'), wt(19, 'que'), wt(19, 'do', 1), wt(19, 'de', 1)];
  return (<Palco cam={[1104, 1050, zoom(f - o, 0.98), 1.0, 0.6 * Math.sin(f * 0.07)]} luz="tarde"><Varanda f={f} luz="noite" />
    <rect x={0} y={0} width={2208} height={2208} fill="#1e1422" opacity={0.45} />
    <g transform={`rotate(-3,1104,1050) translate(-30,0) scale(0.97)`}><rect x={520} y={640} width={1168} height={820} fill="#fffbea" stroke={INK} strokeWidth={12} />
      {[0, 1, 2, 3, 4, 5].map((k) => <line key={k} x1={580} y1={790 + k * 120} x2={1630} y2={790 + k * 120} stroke="#9fb0d8" strokeWidth={5} />)}
      <text x={1600} y={720} textAnchor="end" fontFamily="Anton" fontSize={60} fill="#c8322a">2026</text>
      {pal.map((l, i) => f >= ws[i] - 3 ? <text key={i} x={600 + (i % 2) * 20} y={860 + i * 140} fontFamily="Archivo" fontStyle="italic" fontSize={104} fill="#2a3a7a"
        transform={`rotate(${Math.sin(i * 2.1) * 1.2},1104,${860 + i * 140}) translate(${2 * Math.sin(f * 0.9 + i)},0)`}>{l}</text> : null)}</g>
    <Brilho x={1700} y={640} r={40} /></Palco>);
};
// 20: A bicicleta. O videogame. Nunca foi o fogo do Lipe. Era o do vô, que entrava no dele.
const s20 = (f) => {
  const vg = wt(20, 'videogame') - 6, nu = wt(20, 'Nunca') - 4, er = wt(20, 'Era') - 6, en = wt(20, 'entrava');
  if (f < vg) return (<Palco cam={[1000, 900, zoom(f, 1.15), 1.0]} luz="sepia"><Praca f={f} />
    <Faisca f={f} de={-10} ate={10} x0={1700} y0={1500} x1={800} y1={700} arco={300} />
    <Fogo f={f} de={-2} x0={800} y0={720} x1={800} y1={650} tipo="bicicleta" cor="#ffd640" s={1.5} sobe={4} r={420} /></Palco>);
  if (f < nu) return (<Palco cam={[1300, 950, zoom(f - vg, 1.15), 1.0]} luz="sepia"><Praca f={f} />
    <Faisca f={f} de={vg - 12} ate={vg + 6} x0={1900} y0={1500} x1={1300} y1={800} arco={250} />
    <Fogo f={f} de={vg + 4} x0={1300} y0={800} x1={1300} y1={720} tipo="videogame" cor="#7dff9a" s={1.4} sobe={4} r={380} /></Palco>);
  if (f < er) return (<><Desf f={f} de={nu} luz="noite_fab"><Varanda f={f} /></Desf><CL f={f} expr="choque" look={0} shake={0.5} />
    <Selo f={f} t="NUNCA FOI O FOGO DO LIPE" y={330} de={nu + 2} size={64} cor="#c8322a" /></>);
  return (<Palco cam={[lerp(1600, 1100, smooth(ramp(f, er, en + 10))), 1150, zoom(f - er, 1.1), 1.0]} luz="tarde"><Praca f={f} />
    <Lipe f={f} x={700} y={1820} gesto="up" expr="sorriso" look={0} /><Vo f={f} x={1750} y={1820} gesto="up" expr="sorriso" look={-0.6} flip />
    <Rastro pts={Array.from({length: 7}, (_, i) => [700, lerp(1450, 780, easeOut(ramp(f, er, en))) + i * 28])} cor="#ffd640" />
    <Faisca f={f} de={er + 4} ate={en} x0={1700} y0={1480} x1={700} y1={780} arco={380} />
    {f > en && <Brilho x={700} y={760} r={90} />}
    <Selo f={f} t="ERA O DO VÔ" y={360} de={er + 4} size={84} cor="#2f8a4a" /></Palco>);
};
// 21: O vô nunca desejou nada pra ele. Gastava tudo com o neto.
const s21 = (f) => {
  const ga = wt(21, 'Gastava') - 4;
  if (f < ga) return (<><Desf f={f} luz="tarde"><Varanda f={f} /></Desf><CV f={f} expr="sorriso" look={-0.2} lagrima={0.35} /></>);
  return (<Palco cam={[1300, 1250, zoom(f - ga, 1.5), 1.25]} luz="tarde"><Varanda f={f} /><CadeiraTras />
    <Vo f={f} x={1300} y={VY} gesto="abraco" expr="sorriso" look={-0.4} /><CadeiraFrente /><Caixa x={1300} y={1290} aberta={1} />
    {ANOS.map((a, i) => <Papel key={a} x={900 + (i % 4) * 260} y={1700 + Math.floor(i / 4) * 160} rot={(i - 3.5) * 12} s={0.8} ano={a} />)}
    <Selo f={f} t="TUDO PRO NETO" y={360} de={ga + 2} size={84} cor="#e0583a" /></Palco>);
};
// 22: O Lipe engoliu o choro: Vô, e o seu desejo? O vô deu de ombros: Nem lembro mais.
const s22 = (f) => {
  const vo = wt(22, 'Vo') - 4, o2 = wt(22, 'O', 3) - 4, ne = wt(22, 'Nem') - 4, BL = boca(22, f, 'Vo', 'desejo'), BV = boca(22, f, 'Nem', 'mais');
  if (f < vo) return (<><Desf f={f}><Varanda f={f} /></Desf><CL f={f} expr="preocupado" look={0.3} lagrima={0.6} /></>);
  if (f < o2) return (<Palco cam={[1050, 1350, zoom(f - vo, 1.5), 1.25]} luz="noite_fab"><Varanda f={f} /><CadeiraTras />
    <Vo f={f} x={1300} y={VY} gesto="segura" expr="sorriso" look={-0.5} /><CadeiraFrente /><Caixa x={1300} y={1290} aberta={1} />
    <Lipe f={f} x={800} y={1800} gesto="maos_peito" expr="preocupado" look={0.7} boca={BL} lagrima={0.5} /></Palco>);
  if (f < ne) return (<Palco cam={[1300, 1250, zoom(f - o2, 1.7), 1.4]} luz="noite_fab"><Varanda f={f} /><CadeiraTras />
    <Vo f={f} x={1300} y={VY} gesto="ombros" expr="sorriso" look={-0.5} /><CadeiraFrente /><Caixa x={1300} y={1290} aberta={1} /></Palco>);
  return (<><Desf f={f} de={ne}><Varanda f={f} /></Desf><CV f={f} expr="sorriso" look={-0.3} boca={BV} /></>);
};
// 23: O Lipe pegou o último fogo que tinha e pôs na mão do vô: Esse é seu. Deseja.
const s23 = (f) => {
  const po = wt(23, 'pos') - 6, es = wt(23, 'Esse') - 6, B = boca(23, f, 'Esse', 'Deseja');
  if (f < po) return (<Palco cam={[900, 1450, zoom(f, 1.7), 1.4]} luz="noite_fab"><Varanda f={f} />
    <Lipe f={f} x={900} y={1800} gesto="segura" expr={f < wt(23, 'ultimo') ? 'preocupado' : 'curioso'} look={0} />
    <Rojao x={930} y={lerp(1720, 1590, ramp(f, wt(23, 'pegou') - 4, wt(23, 'pegou') + 6))} s={0.9} f={f} />
    <Selo f={f} t="O ÚLTIMO FOGO" y={360} de={wt(23, 'ultimo') - 3} size={80} cor="#e0583a" /></Palco>);
  if (f < es) return (<Palco cam={[1150, 1300, zoom(f - po, 1.45), 1.2]} luz="noite_fab"><Varanda f={f} /><CadeiraTras />
    <Vo f={f} x={1300} y={VY} gesto="segura" expr="curioso" look={-0.6} /><CadeiraFrente />
    <Lipe f={f} x={900} y={1800} gesto="aponta" expr="sorriso" look={0.6} />
    <Rojao x={lerp(1170, 1290, ramp(f, po, po + 10))} y={lerp(1420, 1260, ramp(f, po, po + 10))} s={0.9} f={f} /></Palco>);
  return (<><Desf f={f} de={es}><Varanda f={f} /></Desf><CL f={f} expr="sorriso" look={0.3} boca={B} lagrima={0.3} />
    <Selo f={f} t="DESEJA." y={330} de={wt(23, 'Deseja') - 3} size={96} cor="#e0583a" /></>);
};
// 24: O fogo subiu reto, devagar. E, pela primeira vez, desenhou o desejo do vô: os dois, de mão dada, mais um ano.
const s24 = (f) => {
  const E = wt(24, 'E') - 4, de = wt(24, 'desenhou'), os = wt(24, 'os') - 4, ma = wt(24, 'mais') - 6;
  const ry = lerp(1300, 600, ramp(f, 4, de - 4));
  if (f < E) return (<Palco cam={[1300, lerp(1350, 1100, smooth(ramp(f, 0, E))), zoom(f, 1.35), 1.15]} luz="noite_fab"><Varanda f={f} /><CadeiraTras />
    <Vo f={f} x={1300} y={VY} gesto="up" expr="curioso" look={0} /><CadeiraFrente /><Lipe f={f} x={850} y={1800} gesto="up" expr="sorriso" look={0.5} />
    <Rastro pts={Array.from({length: 8}, (_, i) => [1300, Math.min(1500, ry + 40 + i * 30)])} cor="#ffb0d0" /><Rojao x={1300} y={ry} s={0.9} f={f} />
    <Selo f={f} t="RETO, DEVAGAR" y={360} de={wt(24, 'reto') - 3} size={80} cor="#3e6fb8" /></Palco>);
  if (f < os) return (<Palco cam={[1104, 750, zoom(f - E, 1.2), 1.0]} luz="noite_fab"><Ceu luz="noite" f={f} />
    {f < de - 4 ? <><Rastro pts={Array.from({length: 8}, (_, i) => [1104, ry + 40 + i * 30])} cor="#ffb0d0" /><Rojao x={1104} y={ry} s={0.9} f={f} /></> : null}
    <Fogo f={f} de={de - 4} x0={1104} y0={620} x1={1104} y1={700} tipo="dois" cor="#ffb0d0" s={2.0} sobe={4} r={520} n={28} />
    <Selo f={f} t="PELA PRIMEIRA VEZ" y={360} de={wt(24, 'primeira') - 3} size={80} cor="#e0583a" /></Palco>);
  if (f < ma) return (<Palco cam={[1104, lerp(800, 1000, smooth(ramp(f, os, ma))), zoom(f - os, 1.0), 1.0]} luz="noite_fab"><Varanda f={f} />
    <rect x={0} y={0} width={2208} height={330} fill="#1a1c44" opacity={0.0} />
    <Desenho tipo="dois" x={1104} y={560} s={1.5} k={1} cor="#ffb0d0" f={f} /><FogosLoop f={f} lista={[[500, 500, '#ffd640'], [1700, 520, '#5fd0ff']]} />
    <Lipe f={f} x={850} y={1800} gesto="acena" expr="sorriso" look={0.4} /><Vo f={f} x={1350} y={1800} gesto="acena" expr="sorriso" look={-0.4} flip /></Palco>);
  return (<><Desf f={f} de={ma}><Ceu luz="noite" f={f} /><Desenho tipo="dois" x={1104} y={700} s={2.0} k={1} cor="#ffb0d0" f={f} /></Desf>
    <CV f={f} expr="sorriso" look={0} lagrima={0.5} /><Texto f={f} linhas={['*MAIS UM ANO*']} y={150} size={110} de={ma + 4} /></>);
};
// 25: E o tênis que acende? O Lipe nem lembrou de pedir.
const s25 = (f) => {
  const o = wt(25, 'O', 1) - 4;
  if (f < o) return (<Palco cam={[1250, 1250, zoom(f, 1.5), 1.25]} luz="noite_fab"><Varanda f={f} />
    <Lipe f={f} x={1000} y={1800} gesto="abraco" expr="sorriso" look={0.3} /><Vo f={f} x={1300} y={1800} gesto="abraco" expr="sorriso" look={-0.3} flip />
    <BalaoPalco x={1500} y={850} w={560} h={330} s={easeOut(ramp(f, 2, 10))}><Tenis x={0} y={0} s={1} f={f} /></BalaoPalco>
    <TextoPalco f={f} t="?" x={1780} y={700} de={8} size={160} rot={10} cor="#ffd640" /></Palco>);
  return (<Palco cam={[1150, 1350, zoom(f - o, 1.6), 1.35]} luz="noite_fab"><Varanda f={f} /><FogosLoop f={f} lista={[[700, 500, '#ffd640'], [1600, 450, '#ff6a9a']]} />
    <Lipe f={f} x={1000} y={1800} gesto="ombros" expr="sorriso" look={0.4} tilt={5 * Math.sin(f * 0.5)} /><Vo f={f} x={1300} y={1800} gesto="abraco" expr="sorriso" look={-0.3} flip />
    <Selo f={f} t="NEM LEMBROU" y={360} de={wt(25, 'lembrou') - 3} size={84} cor="#3e6fb8" /></Palco>);
};
// 26: Tem avô que gasta todos os desejos com você.
const s26 = (f) => (<><Palco cam={[lerp(1104, 1150, smooth(ramp(f, 0, 150))), lerp(1250, 1200, smooth(ramp(f, 0, 150))), 1.3 * (1 + 0.0014 * f), 1.15]} luz="noite_fab"><Varanda f={f} />
  <FogosLoop f={f} lista={[[600, 480, '#ffd640'], [1600, 430, '#ff6a9a'], [1100, 330, '#5fd0ff']]} />
  <Lipe f={f} x={950} y={1800} gesto="abraco" expr="sorriso" look={0.3} /><Vo f={f} x={1250} y={1800} gesto="abraco" expr="sorriso" look={-0.3} flip /></Palco>
  <Moral f={f} de={2} size={80} linhas={['TEM AVÔ QUE GASTA', 'TODOS OS *DESEJOS*', 'COM VOCÊ.']} /></>);

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24, s25, s26];
