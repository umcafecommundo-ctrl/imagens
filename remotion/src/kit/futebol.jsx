// Futebol (Anima Futebol): times por cores/plaquinhas (NUNCA escudo, logo ou rosto real), estádio, telão, gol, prancheta, coletiva, vestiário, estúdio da conta.
// Palco 2208 x 2208. Estádio: arquibancada y≈700-1480, gramado a partir de y=1480, pés dos jogadores em primeiro plano y≈1900-2000.
import React from 'react';
import {INK, rnd, mul, clamp, back, ramp, lerp} from './base';
import {Pessoa} from './pessoa';

// cores dos times: [camisa, faixa/detalhe, short], faixa 'v' (listras verticais), 'h' (horizontais) ou null (lisa)
export const TIMES = {
  FLAMENGO: {cores: ['#c8102e', '#111111', '#ffffff'], faixa: 'h'}, PALMEIRAS: {cores: ['#1b6b3a', '#ffffff', '#ffffff'], faixa: null},
  CORINTHIANS: {cores: ['#ffffff', '#111111', '#111111'], faixa: null}, 'SÃO PAULO': {cores: ['#ffffff', '#c8102e', '#111111'], faixa: 'h'},
  SANTOS: {cores: ['#ffffff', '#111111', '#ffffff'], faixa: null}, VASCO: {cores: ['#111111', '#ffffff', '#111111'], faixa: 'h'},
  FLUMINENSE: {cores: ['#7a1f3d', '#1f7a4a', '#ffffff'], faixa: 'v'}, BOTAFOGO: {cores: ['#111111', '#ffffff', '#111111'], faixa: 'v'},
  GRÊMIO: {cores: ['#1e6fbf', '#111111', '#ffffff'], faixa: 'v'}, INTERNACIONAL: {cores: ['#c8102e', '#ffffff', '#ffffff'], faixa: null},
  'ATLÉTICO-MG': {cores: ['#111111', '#ffffff', '#111111'], faixa: 'v'}, CRUZEIRO: {cores: ['#1d4fa8', '#ffffff', '#ffffff'], faixa: null},
  BAHIA: {cores: ['#ffffff', '#1d4fa8', '#1d4fa8'], faixa: null}, VITÓRIA: {cores: ['#d4282c', '#1b1b1b', '#ffffff'], faixa: 'h'},
  'ATHLETICO-PR': {cores: ['#d4282c', '#111111', '#111111'], faixa: 'h'}, CORITIBA: {cores: ['#ffffff', '#1a6b3c', '#111111'], faixa: 'h'},
  BRAGANTINO: {cores: ['#ffffff', '#d4282c', '#ffffff'], faixa: null}, FORTALEZA: {cores: ['#1d4fa8', '#d4282c', '#ffffff'], faixa: 'h'},
  CEARÁ: {cores: ['#111111', '#ffffff', '#111111'], faixa: 'v'}, SPORT: {cores: ['#d4282c', '#111111', '#111111'], faixa: 'h'}, GUARANI: {cores: ['#1a7a45', '#ffffff', '#ffffff'], faixa: null},
  MIRASSOL: {cores: ['#f4d03f', '#1a7a3c', '#1a7a3c'], faixa: null}, JUVENTUDE: {cores: ['#1a7a3c', '#ffffff', '#ffffff'], faixa: null},
  CHAPECOENSE: {cores: ['#1a7a3c', '#ffffff', '#ffffff'], faixa: null}, REMO: {cores: ['#1b2f6b', '#ffffff', '#ffffff'], faixa: null},
  ESTUDIANTES: {cores: ['#d4282c', '#ffffff', '#ffffff'], faixa: 'v'}, 'RIVER PLATE': {cores: ['#ffffff', '#d4282c', '#111111'], faixa: null},
  'BOCA JUNIORS': {cores: ['#1d3f8a', '#f4c430', '#1d3f8a'], faixa: 'h'}, CHILE: {cores: ['#d52b1e', '#0039a6', '#ffffff'], faixa: null}, MARROCOS: {cores: ['#c1272d', '#006233', '#c1272d'], faixa: null}, BRASIL: {cores: ['#f6d32d', '#1a7a3c', '#1d4fa8'], faixa: null},
  JAPÃO: {cores: ['#1d3f8a', '#ffffff', '#1d3f8a'], faixa: null}, FERROVIÁRIA: {cores: ['#7a1f2b', '#ffffff', '#ffffff'], faixa: null},
  CHELSEA: {cores: ['#034694', '#ffffff', '#034694'], faixa: null}, ASTON_VILLA: {cores: ['#670e36', '#ffffff', '#95bfe5'], faixa: null}, LIVERPOOL: {cores: ['#c8102e', '#c8102e', '#c8102e'], faixa: null}, TOTTENHAM: {cores: ['#ffffff', '#132257', '#132257'], faixa: null}, ARSENAL: {cores: ['#db0007', '#ffffff', '#ffffff'], faixa: null}, MANCHESTER_UNITED: {cores: ['#da291c', '#111111', '#111111'], faixa: null}, 'NOTTINGHAM FOREST': {cores: ['#8e1020', '#ffffff', '#ffffff'], faixa: null}, 'CRYSTAL PALACE': {cores: ['#1b458f', '#c4122e', '#1b458f'], faixa: 'v'},
  'REAL MADRID': {cores: ['#ffffff', '#c9a227', '#ffffff'], faixa: null}, BARCELONA: {cores: ['#a3133a', '#1d3f8a', '#1d3f8a'], faixa: 'v'},
  PSG: {cores: ['#1d2f5e', '#d4282c', '#1d2f5e'], faixa: null}, TOLUCA: {cores: ['#d0102b', '#ffffff', '#d0102b'], faixa: null},
  PORTUGUESA: {cores: ['#c8102e', '#1a7a45', '#ffffff'], faixa: 'h'}, SUNDOWNS: {cores: ['#f5c400', '#1b6b3a', '#1b6b3a'], faixa: null}, EVERTON: {cores: ['#1d3f8f', '#f2c230', '#1d3f8f'], faixa: null}, 'AMÉRICA DE CALI': {cores: ['#c8102e', '#ffffff', '#ffffff'], faixa: null}, COQUIMBO: {cores: ['#f5c400', '#111111', '#111111'], faixa: null}, MILAN: {cores: ['#c8102e', '#111111', '#ffffff'], faixa: 'v'}, JUVENTUS: {cores: ['#ffffff', '#111111', '#111111'], faixa: 'v'}, INTER_MILAO: {cores: ['#0a3fa8', '#111111', '#111111'], faixa: 'v'}, LAZIO: {cores: ['#87c4ea', '#ffffff', '#ffffff'], faixa: null}, AL_NASSR: {cores: ['#f5d000', '#1a3a8f', '#1a3a8f'], faixa: null}, AL_AHLI: {cores: ['#0f7a3a', '#ffffff', '#ffffff'], faixa: null},
  HULL: {cores: ['#f5a300', '#111111', '#111111'], faixa: 'v'},
  NEWCASTLE: {cores: ['#ffffff', '#111111', '#111111'], faixa: 'v'}, 'MANCHESTER CITY': {cores: ['#6cabdd', '#ffffff', '#1c2c5b'], faixa: null},
  UDINESE: {cores: ['#ffffff', '#111111', '#111111'], faixa: 'v'}, ITALIA: {cores: ['#1f5fbf', '#ffffff', '#ffffff'], faixa: null}, FRANCA: {cores: ['#1d2f6b', '#ffffff', '#c8102e'], faixa: null},
};
export const time = (nome) => TIMES[nome] || {cores: ['#3a6fd8', '#ffffff', '#ffffff'], faixa: null};

/** plaquinha com o nome do time nas cores (no lugar do escudo). (x, y) = centro */
export const Placa = ({nome, cores, x, y, f = 0, de = 0, size = 90, rot = 0}) => {
  if (f < de) return null;
  const s = back(ramp(f, de, de + 8));
  const w = nome.length * size * 0.66 + size * 1.2, h = size * 1.75, band = Math.max(14, h / 6);
  return (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <clipPath id={`pl${nome.length}${size}`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 3} /></clipPath>
    <g clipPath={`url(#pl${nome.length}${size})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={cores[0]} />
      <rect x={-w / 2} y={h / 2 - band * 2} width={w} height={band} fill={cores[1]} />
      <rect x={-w / 2} y={h / 2 - band} width={w} height={band} fill={cores[2] !== cores[1] ? cores[2] : cores[0]} />
    </g>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 3} fill="none" stroke={INK} strokeWidth={8} />
    <text x={0} y={-band * 0.5} textAnchor="middle" dominantBaseline="middle" fontFamily="Archivo" fontSize={size} fill="#fff" stroke={INK} strokeWidth={size * 0.12} paintOrder="stroke">{nome}</text>
  </g>);
};

// ---------------------------------------------------------------- estádio
const CEU = {noite: ['#070c22', '#24356e'], dia: ['#2f78d6', '#bfe1fa'], tarde: ['#f0a35e', '#ffe0a8']};
export const Torcida = ({f, y0 = 760, linhas = 11, cores = ['#2fa35c', '#ffffff', '#0f5a30'], pulo = 1, luz = 'noite'}) => (
  <g>{Array.from({length: linhas}, (_, r) => {
    const y = y0 + r * 64, n = 50, off = (f * (0.25 + r * 0.04)) % 46;
    const fundo = luz === 'noite' ? (r % 2 ? '#1c2a52' : '#223260') : (r % 2 ? '#5d6c8a' : '#6b7b9a');
    return (<g key={r}><rect x={-100} y={y - 32} width={2400} height={64} fill={fundo} />
      {Array.from({length: n}, (_, i) => {
        const c = rnd(`t${r}-${i}`); const col = cores[Math.floor(c * cores.length)];
        const jump = Math.max(0, Math.sin(f * 0.45 + i * 1.7 + r)) * 14 * pulo; const x = i * 46 - off + (r % 2) * 23 - 40;
        return (<g key={i}><rect x={x - 15} y={y - 4 - jump} width={30} height={34} rx={10} fill={col} /><circle cx={x} cy={y - 18 - jump} r={12} fill={['#eac4a0', '#c98d62', '#8a5a3c', '#f3d1b0'][i % 4]} /></g>);
      })}</g>);
  })}</g>
);

/** estádio: luz 'noite' | 'dia' | 'tarde'; torcida = cores das camisas na arquibancada */
export const Estadio = ({f = 0, luz = 'noite', torcida, pulo = 1}) => {
  const [c0, c1] = CEU[luz] || CEU.noite;
  const flick = 0.75 + 0.25 * Math.abs(Math.sin(f * 0.9));
  return (<g>
    <defs><linearGradient id={`ceu${luz}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c0} /><stop offset="1" stopColor={c1} /></linearGradient></defs>
    <rect x={0} y={0} width={2208} height={1000} fill={`url(#ceu${luz})`} />
    {luz === 'noite' && Array.from({length: 30}, (_, i) => <circle key={i} cx={rnd(`ce${i}`) * 2208} cy={rnd(`cf${i}`) * 500} r={3 + 2 * Math.abs(Math.sin(f * 0.1 + i))} fill="#fff7c8" opacity={0.8} />)}
    {[260, 1948].map((x, i) => (<g key={i}><rect x={x - 10} y={240} width={20} height={520} fill="#3a4466" />
      <rect x={x - 90} y={190} width={180} height={80} rx={10} fill="#cfd8ee" stroke={INK} strokeWidth={7} />
      {luz === 'noite' && <circle cx={x} cy={230} r={320} fill="url(#kRefletor)" opacity={flick} />}</g>))}
    <rect x={0} y={700} width={2208} height={60} fill={luz === 'noite' ? '#2a2f48' : '#8a93a8'} />
    <Torcida f={f} cores={torcida} pulo={pulo} luz={luz} />
    {/* placas de publicidade lisas, sem marca */}
    <rect x={0} y={1440} width={2208} height={60} fill="#1d4f8a" />
    {Array.from({length: 9}, (_, i) => <rect key={i} x={i * 250 + 20} y={1450} width={200} height={40} rx={8} fill={['#2a6fb8', '#f2c94c', '#e85a5a'][i % 3]} opacity={0.85} />)}
    <rect x={0} y={1500} width={2208} height={708} fill={luz === 'noite' ? '#2a8a46' : '#36a352'} />
    {Array.from({length: 8}, (_, i) => <path key={i} d={`M${i * 300 - 100},1500 L${i * 300 + 50},1500 L${i * 380 - 80},2208 L${i * 380 - 270},2208 Z`} fill={luz === 'noite' ? '#319a4f' : '#3fb35c'} />)}
    <line x1={0} y1={1500} x2={2208} y2={1500} stroke="#e9f7ec" strokeWidth={10} />
    <path d="M300,2208 L700,1640 L1508,1640 L1908,2208" fill="none" stroke="#e9f7ec" strokeWidth={9} opacity={0.8} />
    {luz === 'noite' && <rect x={0} y={0} width={2208} height={2208} fill="#203a9a" opacity={0.08} />}
  </g>);
};

/** gol no FUNDO (longe, atrás dos jogadores). (x, base) = centro da linha do gol; s = escala. estufa 0..1 = rede estufando */
export const golBoca = (x = 1560, base = 1660, s = 1) => [x + 40 * s, base - 120 * s];
export const Gol = ({x = 1560, base = 1660, s = 1, estufa = 0}) => {
  const w = 420 * s, h = 190 * s, d = 70 * s;
  return (<g>
    <path d={`M${x - w / 2},${base} L${x - w / 2 + d},${base - d * 0.6} L${x + w / 2 + d},${base - d * 0.6} L${x + w / 2},${base} Z`} fill="rgba(255,255,255,.12)" />
    <g stroke="rgba(255,255,255,.45)" strokeWidth={3}>
      {Array.from({length: 12}, (_, i) => <line key={i} x1={x - w / 2 + d + (i * w) / 11} y1={base - h - d * 0.6} x2={x - w / 2 + d + (i * w) / 11} y2={base - d * 0.6} />)}
      {Array.from({length: 6}, (_, i) => <line key={`h${i}`} x1={x - w / 2 + d} y1={base - d * 0.6 - (i * h) / 5} x2={x + w / 2 + d} y2={base - d * 0.6 - (i * h) / 5} />)}
    </g>
    {estufa > 0 && <ellipse cx={x + 60 * s} cy={base - h * 0.55} rx={140 * s * estufa} ry={70 * s * estufa} fill="none" stroke="#fff" strokeWidth={5} opacity={0.8} />}
    <path d={`M${x - w / 2},${base} L${x - w / 2},${base - h} L${x + w / 2},${base - h} L${x + w / 2},${base}`} fill="none" stroke={INK} strokeWidth={18 * s} strokeLinejoin="round" />
    <path d={`M${x - w / 2},${base} L${x - w / 2},${base - h} L${x + w / 2},${base - h} L${x + w / 2},${base}`} fill="none" stroke="#fff" strokeWidth={10 * s} strokeLinejoin="round" />
  </g>);
};
/** goleiro pequeno dentro do gol do fundo */
export const Goleiro = ({f, time: tm, x = 1540, base = 1670, s = 1, gesto = 'cintura', expr = 'bravo', ...p}) => (
  <Pessoa f={f} x={x} y={base} h={300 * s} camisa={[mul(tm.cores[0], 0.8), tm.cores[1], tm.cores[2]]} faixa={null} pele="#c98d62" cabelo="#1b1410" gesto={gesto} expr={expr} seed={21} {...p} />
);

// ---------------------------------------------------------------- telão, prancheta, coletiva, vestiário, conta
export const Telao = ({f = 0, luz = 'noite', torcida}) => (<g>
  <Estadio f={f} luz={luz} torcida={torcida} />
  <rect x={1004} y={1180} width={50} height={330} fill="#3c4058" /><rect x={1154} y={1180} width={50} height={330} fill="#3c4058" />
  <rect x={470} y={500} width={1268} height={720} rx={30} fill="#16182a" stroke={INK} strokeWidth={12} />
  <rect x={500} y={530} width={1208} height={660} rx={16} fill="#0c1a3a" />
  {Array.from({length: 80}, (_, i) => <line key={i} x1={500} y1={530 + i * 8.25} x2={1708} y2={530 + i * 8.25} stroke="#fff" strokeOpacity={0.04} strokeWidth={2} />)}
  <rect x={470} y={500} width={1268} height={720} rx={30} fill="none" stroke="#78a8ff" strokeOpacity={0.35} strokeWidth={26} filter="url(#kBlur8)" />
</g>);
/** linhas grandes no telão (uma após a outra, 6 quadros de intervalo). linhas = [[texto, tamanho], ...] */
export const TelaoTexto = ({f, de = 0, linhas, y = 760, cor = '#ffffff'}) => {
  let yy = y;
  return (<g>{linhas.map(([t, s], i) => {
    const k = f < de + i * 6 ? 0 : back(ramp(f, de + i * 6, de + i * 6 + 8)); const el = k > 0.03 ? (
      <text key={i} x={1104} y={yy + s * 0.35} textAnchor="middle" fontFamily="DejaVu" fontSize={s} fill={cor} stroke="#000" strokeWidth={6} paintOrder="stroke" transform={`translate(1104,${yy}) scale(${k}) translate(-1104,${-yy})`}
        textLength={t.length * s * 0.62 > 880 ? 880 : undefined} lengthAdjust="spacingAndGlyphs">{t}</text>) : null;
    yy += Math.round(s * 1.4); return el;
  })}</g>);
};

export const Prancheta = () => (<g>
  <rect x={0} y={0} width={2208} height={2208} fill="#3b2a1e" />
  <rect x={180} y={260} width={1848} height={1800} rx={50} fill="#1f6b3d" stroke={INK} strokeWidth={16} />
  <g stroke="#e8f5ea" strokeWidth={9} fill="none" opacity={0.85}>
    <rect x={260} y={340} width={1688} height={1640} rx={10} /><line x1={260} y1={1160} x2={1948} y2={1160} /><circle cx={1104} cy={1160} r={190} />
    <rect x={700} y={340} width={808} height={300} /><rect x={700} y={1680} width={808} height={300} />
  </g>
  <rect x={980} y={210} width={248} height={90} rx={20} fill="#b9bcc6" stroke={INK} strokeWidth={10} />
</g>);
/** pino (jogador visto de cima) no quadro tático, com rótulo */
export const Pino = ({f, x, y, cores, de = 0, rotulo = '', s = 80}) => {
  if (f < de) return null;
  const k = back(ramp(f, de, de + 8));
  return (<g transform={`translate(${x},${y}) scale(${k})`}><circle r={s} fill={cores[0]} stroke={INK} strokeWidth={9} /><circle r={s * 0.55} fill={cores[1]} opacity={0.9} />
    {rotulo && <text y={s * 0.06} textAnchor="middle" dominantBaseline="middle" fontFamily="Archivo" fontSize={s * 0.9} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">{rotulo}</text>}</g>);
};
/** seta que se desenha de a até b entre de e de+duracao */
export const Seta = ({f, a, b, de = 0, duracao = 12, cor = '#ffd640', w = 16}) => {
  const t = ramp(f, de, de + duracao); if (t <= 0) return null;
  const x = lerp(a[0], b[0], t), y = lerp(a[1], b[1], t), ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  return (<g><line x1={a[0]} y1={a[1]} x2={x} y2={y} stroke={INK} strokeWidth={w + 10} strokeLinecap="round" /><line x1={a[0]} y1={a[1]} x2={x} y2={y} stroke={cor} strokeWidth={w} strokeLinecap="round" />
    <polygon points={`${x + 50 * Math.cos(ang)},${y + 50 * Math.sin(ang)} ${x + 40 * Math.cos(ang + 2.3)},${y + 40 * Math.sin(ang + 2.3)} ${x + 40 * Math.cos(ang - 2.3)},${y + 40 * Math.sin(ang - 2.3)}`} fill={cor} stroke={INK} strokeWidth={8} strokeLinejoin="round" /></g>);
};

export const Coletiva = ({cores = ['#1d4fa8', '#ffffff']}) => (<g>
  <rect x={0} y={0} width={2208} height={1700} fill={mul(cores[0], 0.55)} />
  {Array.from({length: 8}, (_, j) => Array.from({length: 11}, (_, i) => <rect key={`${i}-${j}`} x={i * 220 - 60} y={200 + j * 180} width={210} height={170} fill={(i + j) % 2 ? mul(cores[0], 0.9) : mul(cores[0], 0.75)} />))}
  <rect x={0} y={1500} width={2208} height={200} fill={mul(cores[0], 0.45)} />
  <rect x={0} y={1700} width={2208} height={508} fill="#2a2d3a" />
</g>);
/** mesa com microfones na frente de quem fala (desenhe a pessoa antes). y = tampo */
export const Mesa = ({y = 1700, x = 1104, w = 1300}) => (<g>
  <rect x={x - w / 2} y={y + 40} width={w} height={540} rx={12} fill="#1c1f2b" stroke={INK} strokeWidth={9} />
  <rect x={x - w / 2 - 20} y={y} width={w + 40} height={70} rx={10} fill="#3a3f52" stroke={INK} strokeWidth={9} />
  {[-150, 0, 150].map((dx) => (<g key={dx}><line x1={x + dx} y1={y + 5} x2={x + dx * 0.7} y2={y - 160} stroke="#2a2a2a" strokeWidth={14} strokeLinecap="round" />
    <ellipse cx={x + dx * 0.7} cy={y - 185} rx={36} ry={48} fill="#3b3b3b" stroke={INK} strokeWidth={7} /></g>))}
</g>);

export const Vestiario = ({cores = ['#c8102e', '#111111', '#ffffff']}) => (<g>
  <rect x={0} y={0} width={2208} height={1560} fill="#d8d2c4" />
  {Array.from({length: 9}, (_, i) => (<g key={i}><rect x={i * 250 - 20} y={300} width={230} height={1200} rx={8} fill={i % 2 ? '#5a6a80' : '#62728a'} stroke={INK} strokeWidth={8} />
    <rect x={i * 250 + 70} y={360} width={50} height={14} rx={6} fill="#2a2d3a" />
    <path d={`M${i * 250 + 20},560 L${i * 250 + 60},520 L${i * 250 + 150},520 L${i * 250 + 190},560 L${i * 250 + 170},600 L${i * 250 + 170},800 L${i * 250 + 40},800 L${i * 250 + 40},600 Z`} fill={cores[0]} stroke={INK} strokeWidth={7} />
    {cores[1] && <rect x={i * 250 + 40} y={640} width={130} height={30} fill={cores[1]} />}</g>))}
  <rect x={0} y={1560} width={2208} height={648} fill="#9aa4b2" />
  {Array.from({length: 12}, (_, i) => <line key={i} x1={i * 200} y1={1560} x2={i * 200 - 120} y2={2208} stroke="#8a94a2" strokeWidth={5} />)}
  <rect x={200} y={1500} width={1808} height={70} rx={12} fill="#a8723f" stroke={INK} strokeWidth={8} />
</g>);

export const ContaBg = () => (<g>
  <defs><linearGradient id="contaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1430" /><stop offset="1" stopColor="#1b2c5c" /></linearGradient></defs>
  <rect x={0} y={0} width={2208} height={2208} fill="url(#contaG)" />
  {Array.from({length: 30}, (_, i) => <line key={i} x1={i * 110 - 2208} y1={0} x2={i * 110} y2={2208} stroke="#fff" strokeOpacity={0.05} strokeWidth={30} />)}
  <ellipse cx={1104} cy={1060} rx={700} ry={520} fill="#5080ff" opacity={0.18} filter="url(#kBlur20)" />
  <rect x={0} y={1720} width={2208} height={488} fill="#0a0e1e" /><line x1={0} y1={1720} x2={2208} y2={1720} stroke="#ffd640" strokeWidth={10} />
</g>);

export const Calendario = ({x, y, dia, mes = 'NOV', s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-190} y={-170} width={380} height={380} rx={20} fill="#fff" stroke={INK} strokeWidth={9} />
  <rect x={-190} y={-170} width={380} height={100} rx={20} fill="#1f7a4a" stroke={INK} strokeWidth={9} />
  {[-100, 100].map((dx) => <line key={dx} x1={dx} y1={-200} x2={dx} y2={-130} stroke="#8a8f9e" strokeWidth={16} strokeLinecap="round" />)}
  <text x={0} y={-108} textAnchor="middle" fontFamily="Archivo" fontSize={52} fill="#fff">{mes}</text>
  <text x={0} y={140} textAnchor="middle" fontFamily="Archivo" fontSize={170} fill={INK}>{dia}</text>
</g>);

// ---------------------------------------------------------------- ESQUETE (05/12/2026, pedido do Luis): torcedores rivais FIXOS
// Mesmo rosto e cabelo em todos os vídeos; a camisa muda com os times do assunto: <Pessoa {...BIRA} camisa={time('X').cores} faixa={time('X').faixa}/>
// e no close: <Close {...BIRA} roupa={time('X').cores[0]}/>. Voz: Bira grave, Duda mais agudo (VOZ_LINHA no historia.py; ver futebol/2026-12-05-17h).
export const BIRA = {pele: '#8a5a3c', cabelo: '#1b1410', penteado: 'careca', barba: true, calca: '#3e4a6b', seed: 11};
export const DUDA = {pele: '#f3c9a2', cabelo: '#c8742a', penteado: 'curto', oculos: true, calca: '#2e3a52', seed: 12};
