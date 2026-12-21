// Fábula "O presente que não gritou" (22/12/2026) — original, com as MUDANÇAS DE 05/12.
// Nesta cidade, todo presente grita quanto custou. A bolinha do Caio não gritou: ela só falava baixinho.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, SofaFrente, Quarto, Quintal, Rua, SalaAula, CarteirasFrente, Patio, Escola,
  Brilho, Poeira, Pufe, Confete, TextoPalco, LinhasVel, Explosao, LIPE, LIPE_PIJAMA, PAI, GENTE, KID, ADU, INK, mul,
  wt, boca, dur, lerp, ramp, smooth, easeOut, back, kick, pulse, camClose} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const Tela = ({children}) => (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>{children}</svg>);
const CAIO = {pele: '#8a5a3c', cabelo: '#1e1614', penteado: 'curto', roupa: '#5aa36f', calca: '#4a4560'};
const DUDA = {pele: '#f0d0b0', cabelo: '#c8902e', penteado: 'longo', roupa: '#d65a8a', calca: '#3b4f7a'};
const BIEL = {pele: '#e4b48c', cabelo: '#3a2a20', penteado: 'curto', roupa: '#7a5ab0', calca: '#4a4036'};
const TIA = GENTE[0], VIZ = GENTE[2];
const VERDE = '#3fbf7a';

const Lipe = (p) => <Pessoa h={KID} seed={2} {...LIPE} {...p} />;
const LipeP = (p) => <Pessoa h={KID} seed={2} {...LIPE_PIJAMA} {...p} />;
/** Caio: casaco verde com bolso. bolso=true -> a mão some dentro do bolso */
const Caio = ({x, y, flip = false, bolso = false, h = KID, ...p}) => {
  const s = h / 760, ex = bolso ? {braco_d: -0.25, braco_e: 0.2} : {};
  return (<g><Pessoa seed={5} {...CAIO} x={x} y={y} h={h} flip={flip} tilt={0} {...p} {...ex} />
    <g transform={`translate(${x},${y - 3 * s * Math.sin((p.f || 0) * 0.11 + 5)}) scale(${flip ? -s : s},${s})`}>
      <path d="M22,-226 L118,-244 L116,-200 Q108,-166 84,-160 L44,-157 Q24,-159 22,-178 Z" fill={mul(CAIO.roupa, 0.82)} stroke={INK} strokeWidth={9} strokeLinejoin="round" /></g></g>);
};
const CloseLipe = (p) => <Close {...LIPE} s={0.86} {...p} />;
const CloseLipeP = (p) => <Close {...LIPE_PIJAMA} s={0.86} {...p} />;
const CloseCaio = (p) => <Close {...CAIO} seed={5} s={0.86} {...p} />;
const Desf = ({f, de = 0, luz = 'vivo', children, z0 = 1.2}) => (<Palco cam={[1104, 1150, camClose(f, z0, 1.0, de), 1.0]} luz={luz} desfoque={14}>{children}</Palco>);
const Rubor = ({k = 1}) => <Tela>{[352, 728].map((x) => <ellipse key={x} cx={x} cy={1338} rx={60} ry={38} fill="#ff4a3a" opacity={0.5 * Math.min(1, k)} />)}</Tela>;

// ---------------------------------------------------------------- presentes que gritam
const fala = (f, on = true) => (on ? 0.35 + 0.65 * Math.abs(Math.sin(f * 0.45)) : 0);
const Rosto = ({b = 0, s = 1, bravo = false, medo = false}) => (<g transform={`scale(${s})`}>
  {[-1, 1].map((d) => <g key={d}><ellipse cx={d * 42} cy={-34} rx={27} ry={medo ? 36 : 31} fill="#fff" stroke={INK} strokeWidth={7} /><circle cx={d * 42} cy={-30} r={medo ? 9 : 14} fill={INK} />
    {bravo && <path d={`M${d * 14},-62 L${d * 74},-82`} stroke={INK} strokeWidth={11} strokeLinecap="round" />}
    {medo && <path d={`M${d * 18},-92 L${d * 72},-76`} stroke={INK} strokeWidth={10} strokeLinecap="round" />}</g>)}
  {b > 0.05 ? <ellipse cx={0} cy={42} rx={42 + 8 * b} ry={12 + 36 * b} fill="#6a1f2c" stroke={INK} strokeWidth={8} /> : <path d="M-28,34 Q0,54 28,34" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />}
</g>);
const Berro = ({f, r = 200, n = 9, cor = '#fff'}) => (<g>{Array.from({length: n}, (_, i) => { const a = -Math.PI * (0.05 + 0.9 * i / (n - 1)), k = 1 + 0.12 * Math.sin(f * 0.8 + i);
  return <line key={i} x1={r * k * Math.cos(a)} y1={r * k * Math.sin(a)} x2={(r + 60) * k * Math.cos(a)} y2={(r + 60) * k * Math.sin(a)} stroke={cor} strokeWidth={13} strokeLinecap="round" />; })}</g>);
const At = ({x, y, s = 1, rot = 0, children}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>{children}</g>;
const Caixa = ({f, x, y, s = 1, cor = '#e0463a', fita = '#ffd640', on = true, berro = true}) => { const b = fala(f, on);
  return (<At x={x} y={y - (on ? 10 * b : 0)} s={s} rot={on ? 3 * Math.sin(f * 0.9) : 0}>{on && berro && <Berro f={f} r={210} />}
    <rect x={-130} y={-110} width={260} height={230} rx={14} fill={cor} stroke={INK} strokeWidth={10} /><rect x={-150} y={-150 - 14 * b} width={300} height={60} rx={12} fill={mul(cor, 0.85)} stroke={INK} strokeWidth={10} />
    <path d={`M0,${-150 - 14 * b} q-90,-90 -110,-20 q10,40 110,20 q90,-90 110,-20 q-10,40 -110,20`} fill={fita} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <At x={0} y={10}><Rosto b={b} /></At></At>); };
const Meia = ({f, x, y, s = 1, rot = 0, on = true, brava = false}) => { const b = fala(f, on);
  return (<At x={x} y={y - 8 * b} s={s} rot={rot + (on ? 4 * Math.sin(f * 0.9) : 0)}>{on && <Berro f={f} r={270} n={9} />}
    <path d="M-95,-230 L95,-230 L95,60 Q95,90 130,105 L220,140 Q275,170 255,225 Q240,262 190,262 L-10,262 Q-95,262 -95,170 Z" fill="#6fbdf0" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
    <path d="M-95,-230 L95,-230 L95,-170 L-95,-170 Z" fill="#e0463a" stroke={INK} strokeWidth={10} /><path d="M165,120 L220,140 Q275,170 255,225 Q240,262 190,262 L165,262 Q190,190 165,120 Z" fill="#e0463a" stroke={INK} strokeWidth={9} />
    {[150, 205].map((yy) => <path key={yy} d={`M-88,${yy} L150,${yy}`} stroke="#fff6e2" strokeWidth={18} />)}
    <At x={0} y={-40}><Rosto b={b} s={0.95} bravo={brava} /></At></At>); };
const RelogioG = ({f, x, y, s = 1, on = true}) => { const b = fala(f, on);
  return (<At x={x} y={y} s={s} rot={on ? 4 * Math.sin(f * 0.9) : 0}>{on && <Berro f={f} r={215} n={11} cor="#ffd640" />}
    <rect x={-62} y={-290} width={124} height={580} rx={30} fill="#7e5430" stroke={INK} strokeWidth={11} /><circle r={165} fill="#e8b93c" stroke={INK} strokeWidth={12} /><circle r={132} fill="#fffdf2" stroke={INK} strokeWidth={8} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-6} y={-126} width={12} height={24} fill={INK} transform={`rotate(${i * 90})`} />)}<Rosto b={b} s={0.9} /></At>); };
const Flor = ({f, x, y, s = 1, on = false, medo = false}) => { const b = fala(f, on);
  return (<At x={x} y={y} s={s} rot={on ? 6 * Math.sin(f * 0.9) : 2 * Math.sin(f * 0.1)}>
    <path d="M0,60 Q20,250 0,420" stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M0,60 Q20,250 0,420" stroke="#4f9a4a" strokeWidth={18} fill="none" strokeLinecap="round" />
    <path d="M8,280 Q90,200 140,250 Q90,320 8,280 Z" fill="#5fae4f" stroke={INK} strokeWidth={8} />
    {Array.from({length: 9}, (_, i) => <ellipse key={i} cx={0} cy={-140} rx={58} ry={72} fill="#ff8ab0" stroke={INK} strokeWidth={9} transform={`rotate(${i * 40})`} />)}
    <circle r={112} fill="#ffd640" stroke={INK} strokeWidth={10} /><Rosto b={b} medo={medo} s={0.95} /></At>); };
/** bolinha de gude verde, velha e riscada. face=0..1 mostra o rostinho */
const Gude = ({f = 0, x, y, r = 40, face = false, b = 0, brilho = 0, risco = true, rot = 0}) => { const k = r / 100;
  return (<g>{brilho > 0 && <circle cx={x} cy={y} r={r * (2.3 + 0.15 * Math.sin(f * 0.15))} fill="url(#kBrilho)" opacity={brilho} />}
    <g transform={`translate(${x},${y}) scale(${k}) rotate(${rot})`}><circle r={100} fill={VERDE} stroke={INK} strokeWidth={Math.min(26, 9 / k)} />
      <path d="M-70,30 Q-20,-70 40,-10 Q80,30 60,60 Q10,20 -20,60 Q-50,80 -70,30 Z" fill="#c8f5d8" opacity={face ? 0.35 : 0.85} /><path d="M-60,-10 Q0,-90 70,-30" stroke="#1f8a52" strokeWidth={16} fill="none" strokeLinecap="round" opacity={face ? 0.4 : 1} />
      {risco && r > 30 && <g stroke="#14502f" strokeWidth={8} strokeLinecap="round" fill="none"><path d="M-84,-20 L-40,-66 M-20,70 L30,84" /><path d="M40,66 L76,40" /><path d="M56,-66 L74,-44 L84,-20" fill="none" /></g>}
      <ellipse cx={-38} cy={-58} rx={22} ry={13} fill="#fff" opacity={0.9} transform="rotate(-35,-38,-58)" />
      {face && <At x={0} y={6}>{[-1, 1].map((d) => <g key={d}><circle cx={d * 34} cy={-14} r={17} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={d * 34} cy={-12} r={9} fill={INK} /></g>)}
        {b > 0.05 ? <ellipse cx={0} cy={32} rx={13} ry={5 + 10 * b} fill="#6a1f2c" stroke={INK} strokeWidth={5} /> : <path d="M-14,28 Q0,40 14,28" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />}</At>}
    </g></g>); };
const CaixinhaTorta = ({x, y, s = 1, aberta = false, rot = -7}) => (<At x={x} y={y} s={s} rot={rot}>
  <path d="M-95,-70 L100,-82 L88,84 L-84,74 Z" fill="#c9a06a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  {!aberta && <><path d="M-108,-66 L112,-94 L108,-44 L-104,-24 Z" fill="#b88a52" stroke={INK} strokeWidth={10} strokeLinejoin="round" /><path d="M-10,-60 L4,80" stroke="#e06a55" strokeWidth={16} /><path d="M-4,-72 q-60,-50 -66,-4 q20,22 66,4 q50,-60 66,-14 q-14,30 -66,14" fill="#e06a55" stroke={INK} strokeWidth={8} /></>}
  <rect x={26} y={-8} width={60} height={30} fill="#fff" opacity={0.75} transform="rotate(12,56,8)" stroke="#d8cfc0" strokeWidth={4} /></At>);

// ---------------------------------------------------------------- cenários novos
const CORESB = ['#e0463a', '#ffd640', '#4d79b3', '#5aa36f', '#d65a8a'];
const Festa = ({f}) => (<g><SalaAula luz="dia" f={f} />
  <rect x={590} y={410} width={1040} height={560} fill="#2f6a4a" /><text x={1110} y={650} textAnchor="middle" fontFamily="Comic" fontSize={150} fill="#fff6e2">AMIGO</text><text x={1110} y={830} textAnchor="middle" fontFamily="Comic" fontSize={150} fill="#ffd640">SECRETO</text>
  <path d="M0,220 Q550,400 1104,240 Q1650,400 2208,220" stroke={INK} strokeWidth={8} fill="none" />
  {Array.from({length: 20}, (_, i) => { const x = 60 + i * 110, t = (x % 1104) / 1104, y = 225 + 85 * Math.sin(Math.PI * t) + 4 * Math.sin(f * 0.1 + i); return <polygon key={i} points={`${x - 40},${y} ${x + 40},${y} ${x},${y + 90}`} fill={CORESB[i % 5]} stroke={INK} strokeWidth={7} strokeLinejoin="round" />; })}</g>);
const Teatro = ({f, luz = 1}) => (<g><rect width={2208} height={2208} fill="#3a1f4a" />
  <rect x={300} y={0} width={1608} height={1560} fill="#5a3a7a" />{[[600, 500], [1100, 380], [1600, 520], [850, 760], [1380, 800]].map(([x, y], i) => <Brilho key={i} x={x} y={y} r={34 + 10 * Math.sin(f * 0.15 + i)} cor="#ffe98a" />)}
  {[0, 1].map((k) => <g key={k} transform={k ? 'translate(2208,0) scale(-1,1)' : undefined}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${i * 130},0 L${i * 130 + 140},0 Q${i * 130 + 90 + 8 * Math.sin(f * 0.06 + i)},900 ${i * 110 + 110},1600 L${i * 110 - 10},1600 Z`} fill={i % 2 ? '#c0352f' : '#d9443a'} stroke={INK} strokeWidth={9} />)}</g>)}
  <path d="M0,0 L2208,0 L2208,190 Q1930,330 1656,190 Q1380,330 1104,190 Q828,330 552,190 Q276,330 0,190 Z" fill="#d9443a" stroke={INK} strokeWidth={10} />
  <rect x={0} y={1560} width={2208} height={648} fill="#c98a4a" />{Array.from({length: 12}, (_, i) => <line key={i} x1={i * 200} y1={1560} x2={i * 260 - 330} y2={2208} stroke="#a86f38" strokeWidth={6} />)}<line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} />
  {luz > 0 && <><polygon points="900,0 1300,0 1700,1900 500,1900" fill="#fff6c0" opacity={0.22 * luz} /><ellipse cx={1104} cy={1800} rx={620} ry={110} fill="#fff6c0" opacity={0.4 * luz} /></>}</g>);
const Coxia = ({f}) => (<g><rect width={2208} height={2208} fill="#46406a" />{Array.from({length: 12}, (_, i) => <rect key={i} x={i * 190} y={0} width={90} height={1560} fill="#3d385e" />)}
  <path d="M1500,0 L2208,0 L2208,1560 L1640,1560 Q1560,800 1500,0 Z" fill="#c0352f" stroke={INK} strokeWidth={10} />{[1700, 1880, 2050].map((x) => <path key={x} d={`M${x - 60},0 Q${x},800 ${x},1560`} stroke="#9a2822" strokeWidth={14} fill="none" />)}
  <path d="M1500,0 L1640,1560 L1000,1560 Z" fill="#fff6c0" opacity={0.13} />
  <rect x={0} y={1560} width={2208} height={648} fill="#8a6440" /><line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} />
  {[[180, 1300, 300, 260, '#a8723f'], [240, 1100, 220, 200, '#c08a52'], [520, 1380, 200, 180, '#7a5ab0']].map(([x, y, w, h, c], i) => <rect key={i} x={x} y={y} width={w} height={h} fill={c} stroke={INK} strokeWidth={9} />)}
  <line x1={860} y1={0} x2={860} y2={700} stroke={INK} strokeWidth={8} /><path d="M790,700 L930,700 L900,620 L820,620 Z" fill="#ffd56a" stroke={INK} strokeWidth={8} /><circle cx={860} cy={760} r={420} fill="url(#kLuzAmarela)" /></g>);
const Microfone = ({x, y, h = 560}) => (<g><line x1={x} y1={y} x2={x} y2={y - h} stroke={INK} strokeWidth={20} /><line x1={x} y1={y} x2={x} y2={y - h} stroke="#9aa0ae" strokeWidth={9} /><ellipse cx={x} cy={y} rx={70} ry={16} fill="#4a4e5c" stroke={INK} strokeWidth={8} /><ellipse cx={x} cy={y - h - 30} rx={32} ry={44} fill="#5a6072" stroke={INK} strokeWidth={9} /></g>);
const Notas = ({f, x, y}) => (<g>{[0, 1, 2, 3, 4].map((i) => { const t = ((f * 0.02 + i * 0.2) % 1); return <g key={i} opacity={1 - t} transform={`translate(${x + (i - 2) * 190 + 40 * Math.sin(f * 0.1 + i)},${y - t * 420}) rotate(${(i % 2 ? 1 : -1) * 30 * t + (i - 2) * 9}) scale(1.5)`}>
  <ellipse cx={0} cy={0} rx={26} ry={19} fill={CORESB[i]} stroke={INK} strokeWidth={6} /><path d="M23,-4 L23,-90 Q60,-80 56,-48" stroke={INK} strokeWidth={9} fill="none" /></g>; })}</g>);
const Plateia = ({f, y = 2150}) => (<g>{Array.from({length: 9}, (_, i) => { const x = 60 + i * 260, yy = y - 26 * Math.abs(Math.sin(f * 0.35 + i * 1.3)); return <g key={i}><circle cx={x} cy={yy - 150} r={95} fill="#2a1c3e" stroke={INK} strokeWidth={8} /><path d={`M${x - 130},${yy + 160} Q${x},${yy - 130} ${x + 130},${yy + 160} Z`} fill="#2a1c3e" />
  {[-1, 1].map((d) => <circle key={d} cx={x + d * (50 + 24 * Math.sin(f * 0.8 + i))} cy={yy - 280} r={32} fill="#3a2a54" stroke={INK} strokeWidth={7} />)}</g>; })}</g>);
const Raio = ({x = 1500, y = 200, s = 1}) => (<path transform={`translate(${x},${y}) scale(${s})`} d="M0,0 L-80,220 L-10,220 L-90,460 L120,160 L40,160 L110,0 Z" fill="#fff36a" stroke={INK} strokeWidth={8} strokeLinejoin="round" />);

// ---------------------------------------------------------------- planos de detalhe (tela 1080x1920)
/** o bolso do Caio de perto. mao: 0 = dentro do bolso, 1 = parada em cima dele. xray: 0..1 mostra a bolinha lá dentro */
const Bolso = ({f, mao = 0, xray = 0, fundo = '#d6e8d0', treme = 1}) => { const dy = -330 * mao, dx = 60 * mao, t = treme * 5 * Math.sin(f * 0.7);
  return (<Tela><rect width={1080} height={1920} fill={fundo} />
    <path d="M-40,-20 L760,-20 Q800,700 790,1330 L-40,1330 Z" fill={CAIO.roupa} stroke={INK} strokeWidth={14} /><path d="M-40,1330 L790,1330 L800,1940 L-40,1940 Z" fill={CAIO.calca} stroke={INK} strokeWidth={14} />
    <path d="M-40,1255 L790,1255" stroke={mul(CAIO.roupa, 0.75)} strokeWidth={14} /><path d="M120,-20 L120,1250" stroke={mul(CAIO.roupa, 0.75)} strokeWidth={12} />
    <g transform={`translate(${dx + t},${dy})`}><path d="M760,-400 L1010,-400 Q960,300 720,800 L500,730 Q700,300 760,-400 Z" fill={mul(CAIO.roupa, 1.08)} stroke={INK} strokeWidth={14} strokeLinejoin="round" />
      <path d="M494,700 L728,776 L700,850 L466,776 Z" fill={mul(CAIO.roupa, 0.75)} stroke={INK} strokeWidth={12} strokeLinejoin="round" />
      <path d="M490,790 L680,850 Q690,960 610,1040 Q520,1090 450,1020 Q420,900 490,790 Z" fill={CAIO.pele} stroke={INK} strokeWidth={13} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${490 + i * 48},${1040 - i * 14} q6,-60 18,-90`} stroke={mul(CAIO.pele, 0.7)} strokeWidth={9} fill="none" strokeLinecap="round" />)}</g>
    <path d="M280,860 L740,900 L740,1180 Q730,1225 680,1225 L340,1225 Q286,1220 282,1160 Z" fill={mul(CAIO.roupa, 0.84)} stroke={INK} strokeWidth={14} strokeLinejoin="round" />
    <path d="M310,900 L712,934" stroke="#fff6e2" strokeWidth={7} strokeDasharray="26 18" opacity={0.7} />
    {mao < 0.5 && <path d={`M470,1010 q70,${60 + t} 150,0`} stroke={mul(CAIO.roupa, 0.65)} strokeWidth={11} fill="none" strokeLinecap="round" />}
    {xray > 0 && <g opacity={xray}><Gude f={f} x={530} y={1060} r={92} brilho={1} /><path d="M440,985 q90,-60 180,0 M452,1130 q80,50 160,0" stroke={CAIO.pele} strokeWidth={34} fill="none" strokeLinecap="round" /></g>}
  </Tela>); };
/** gaveta aberta vista de cima */
const Gaveta = ({f, children, escura = 0}) => (<Tela><rect width={1080} height={1920} fill="#b98a58" /><rect x={40} y={420} width={1000} height={1060} rx={20} fill="#8a5a32" stroke={INK} strokeWidth={14} /><rect x={100} y={480} width={880} height={900} fill="#5f3c20" stroke={INK} strokeWidth={11} />
  <rect x={40} y={1380} width={1000} height={210} rx={16} fill="#a8723f" stroke={INK} strokeWidth={14} /><circle cx={540} cy={1700} r={0} />
  <path d="M140,1250 L330,1130 L420,1290 L230,1370 Z" fill="#f4b63f" stroke={INK} strokeWidth={9} /><rect x={760} y={540} width={170} height={210} fill="#fff6e2" stroke={INK} strokeWidth={9} transform="rotate(12,840,640)" />
  {escura > 0 && <rect width={1080} height={1920} fill="#141a48" opacity={escura} />}{children}</Tela>);
/** duas mãos com a bolinha no meio. k: 0 = abertas, 1 = fechadas uma na outra */
const Maos = ({f, k = 0}) => (<Tela><defs><radialGradient id="fMaos"><stop offset="0" stopColor="#ffe9a0" /><stop offset="1" stopColor="#6a4a8a" /></radialGradient></defs><rect width={1080} height={1920} fill="url(#fMaos)" />
  <path d="M1140,1240 L760,1130 L700,1300 L1140,1520 Z" fill={CAIO.roupa} stroke={INK} strokeWidth={14} /><path d={`M790,1120 L${520 - 30 * k},1060 Q400,1060 370,1120 Q380,1200 470,1220 L740,1300 Z`} fill={CAIO.pele} stroke={INK} strokeWidth={13} strokeLinejoin="round" />
  <Gude f={f} x={540} y={985 + 20 * k} r={105} brilho={0.9} rot={-10} />
  <g transform={`translate(0,${lerp(-330, 0, k)})`}><path d="M-60,560 L330,790 L250,960 L-60,840 Z" fill={LIPE.roupa} stroke={INK} strokeWidth={14} />
    <path d="M300,790 L560,850 Q690,890 730,980 Q740,1070 660,1070 L560,1010 Q420,1010 250,950 Z" fill={LIPE.pele} stroke={INK} strokeWidth={13} strokeLinejoin="round" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${560 + i * 50},${900 + i * 22} q50,30 64,84`} stroke={mul(LIPE.pele, 0.75)} strokeWidth={9} fill="none" strokeLinecap="round" />)}</g></Tela>);
const GudeTela = ({f, face, b = 0, fundo = '#c9a06a', caixa = true, brilho = 0.3, r = 210, y = 1000}) => (<Tela><rect width={1080} height={1920} fill={fundo} />
  {caixa && <><path d="M60,380 L1010,330 L960,1560 L110,1520 Z" fill="#e8cfa0" stroke={INK} strokeWidth={16} strokeLinejoin="round" /><path d="M150,470 L925,430 L885,1450 L200,1425 Z" fill="#a87c46" stroke={INK} strokeWidth={11} />
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M${210 + i * 78},${1330 + (i % 3) * 26} q40,-120 70,-10`} stroke={i % 2 ? '#ffe9a0' : '#fff6e2'} strokeWidth={22} fill="none" strokeLinecap="round" />)}</>}
  <ellipse cx={540} cy={y + r + 8} rx={r * 0.9} ry={r * 0.16} fill="rgba(20,10,30,.35)" /><Gude f={f} x={540} y={y} r={r} face={face} b={b} brilho={brilho} /></Tela>);

const Turma = ({f, rindo = false, xs = [560, 1650], ex = 'sorriso', gesto = null}) => (<g>{xs.map((x, i) => { const c = [DUDA, BIEL, GENTE[4], GENTE[0]][i % 4], esq = x < 1104;
  return <Pessoa key={i} f={f + i * 9} x={x} y={1800 - (rindo ? 34 * Math.abs(Math.sin(f * 0.4 + i)) : 0)} h={KID} {...c} seed={30 + i} expr={ex} look={esq ? 0.7 : -0.7} gesto={gesto || (rindo ? (i % 2 ? 'aponta' : 'comemora') : 'segura')} flip={!esq} />; })}</g>);

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, todo presente grita quanto custou.
const s0 = (f) => {
  if (f < CAPA) return (<><Palco cam={[1104, 1150, 1.05 + 0.002 * f, 1.0, -2]} luz="vivo" desfoque={14}><Rua f={f} /></Palco>
    <CloseLipe f={f} expr="choque" look={-0.5} s={0.8 + 0.0014 * f} shake={0.5} /><Rubor />
    <Tela><Caixa f={f} x={215} y={1700} s={1.15} berro={false} /><Caixa f={f + 6} x={885} y={1710} s={1.05} cor="#4d79b3" berro={false} /></Tela>
    <Texto f={f} linhas={['NESTA CIDADE,', 'TODO *PRESENTE*', '*GRITA* O PREÇO']} y={150} size={104} stagger={0} de={-8} /></>);
  return (<Palco cam={[lerp(1060, 1140, ramp(f, CAPA, D(0))), 1280, zoom(f - CAPA, 1.03), 1.02]} luz="vivo"><Rua f={f} scroll={f * 4} />
    <Pessoa f={f} x={800} y={1800} h={ADU} {...GENTE[1]} seed={21} expr="sorriso" gesto="segura" look={0.5} walk={0.5} /><Caixa f={f} x={800} y={1400} s={0.75} cor="#7a5ab0" />
    <Pessoa f={f} x={1420} y={1800} h={ADU} {...GENTE[3]} seed={22} expr="choque" gesto="segura" look={-0.5} flip walk={0.5} /><Caixa f={f + 5} x={1420} y={1400} s={0.75} />
    <Lipe f={f} x={1110} y={1830} expr="medo" gesto="cabeca" look={0.6 * Math.sin(f * 0.2)} />
    <TextoPalco f={f} t="NOVENTA!" x={850} y={890} de={CAPA + 2} size={74} cor="#ffd640" /><TextoPalco f={f} t="MIL REAIS!" x={1340} y={740} de={CAPA + 14} size={74} rot={4} /></Palco>);
};
// 1: E o Lipe morria de vergonha. No aniversário dele, a meia da tia gritou: Três por dez! Três por dez!
const s1 = (f) => {
  const no = wt(1, 'No') - 3, t1 = wt(1, 'Tres') - 3, t2 = wt(1, 'Tres', 1) - 3;
  if (f < no) return (<><Desf f={f}><Rua f={f} /></Desf><CloseLipe f={f} expr="preocupado" look={0.7 * Math.sin(f * 0.18)} /><Rubor k={ramp(f, 4, 30)} /></>);
  if (f < t1) return (<Palco cam={[1104, 1220, zoom(f - no, 1.3), 1.15]} luz="vivo"><Sala f={f} /><Pessoa f={f} x={1420} y={1790} h={ADU} {...TIA} seed={12} expr="sorriso" look={-0.7} gesto="aponta" flip />
    <Lipe f={f} x={850} y={1800} expr="curioso" look={0.6} gesto="segura" /><Meia f={f} x={860} y={1470} s={0.5} on={false} /></Palco>);
  if (f < t2) return (<Palco cam={[1104, 1200, zoom(f - t1, 1.35), 1.2, kick(f, t1 + 2, 2)]} luz="vivo"><Sala f={f} /><Explosao f={f} x={1080} y={1150} de={t1} r={520} cor="#ffe36a" /><Meia f={f} x={1060} y={1180} s={1.35} />
    <TextoPalco f={f} t="TRÊS POR DEZ!" x={1104} y={620} de={t1} size={90} cor="#ff5a48" contorno="#ffffff" /></Palco>);
  return (<><Palco cam={[1104, 1250, zoom(f - t2, 1.45), 1.2]} luz="vivo"><Sala f={f} /><Turma f={f} rindo xs={[700, 1510]} />
    <Lipe f={f} x={1104} y={1800} expr="medo" look={0} gesto="segura" /><Meia f={f} x={1104} y={1500} s={0.62} rot={8} /></Palco><Selo f={f} t="TRÊS POR DEZ!" y={330} de={t2} size={100} /></>);
};
// 2: O relógio do vizinho berrava... flor
const s2 = (f) => {
  const mi = wt(2, 'Mil') - 3, e2 = wt(2, 'E') - 3, so = wt(2, 'Socorro') - 3;
  // o 1º "e" pode ser o de "Mil e duzentos": usa a palavra flor
  const fl = wt(2, 'flor') - 8, eu = wt(2, 'Eu') - 3;
  if (f < fl) return (<Palco cam={[lerp(1000, 1200, smooth(ramp(f, 0, fl))), 1200, zoom(f, 1.25) * (1 + 0.08 * pulse(f, mi, 14)), 1.15]} luz="vivo"><Rua f={f} />
    <Pessoa f={f} x={900} y={1800} h={ADU} {...VIZ} seed={13} expr="sorriso" look={0.6} braco_d={1.9} braco_e={0.4} /><RelogioG f={f} x={1360} y={1130} s={0.85} on={f > 6} />
    {f >= mi && <TextoPalco f={f} t="MIL E DUZENTOS!" x={1145} y={680} de={mi} size={74} cor="#ffd640" />}</Palco>);
  if (f < so) return (<Palco cam={[1104, 1300, zoom(f - fl, 1.3), 1.15]} luz="vivo"><Quintal luz="dia" f={f} /><Flor f={f} x={1420} y={1390} s={0.75} />
    <Pessoa f={f} x={1080} y={1800} h={ADU} {...PAI} seed={6} expr="desconfiado" look={f % 40 < 20 ? -0.9 : 0.9} braco_d={1.25} braco_e={0.3} tilt={4} /></Palco>);
  if (f < eu) return (<Palco cam={[1104, 1150, zoom(f - so, 1.35), 1.2, kick(f, so + 2, 3)]} luz="vivo"><Quintal luz="dia" f={f} /><Explosao f={f} x={1104} y={1150} de={so} r={560} cor="#ff9a7a" /><Flor f={f} x={1104} y={1150} s={1.5} on medo /><TextoPalco f={f} t="SOCORRO!" x={1104} y={640} de={so} size={128} cor="#ff5a48" contorno="#ffffff" /></Palco>);
  return (<Palco cam={[1104, 1250, zoom(f - eu, 1.25), 1.15]} luz="vivo"><Rua f={f} scroll={f * 14} /><Pessoa f={f} x={1000} y={1800} h={ADU} {...PAI} seed={6} expr="medo" look={-0.8} run braco_d={1.7} braco_e={0.5} />
    <Flor f={f} x={1330} y={1090} s={0.75} on medo /><LinhasVel f={f} x={900} y={1700} h={700} /><TextoPalco f={f} t="EU FUI ROUBADA!" x={1104} y={730} de={eu} size={82} cor="#ff5a48" contorno="#ffffff" /></Palco>);
};
// 3: Aí chegou o amigo secreto da escola. E o Lipe só queria uma coisa: um presente que gritasse bem alto.
const s3 = (f) => {
  const e = wt(3, 'E') - 3, um = wt(3, 'um') - 3;
  if (f < e) return (<Palco cam={[1104, lerp(850, 1250, smooth(ramp(f, 0, 50))), zoom(f, 1.15), 1.05]} luz="vivo"><Festa f={f} /><Turma f={f} rindo xs={[660, 1550]} gesto="maos_peito" /><Lipe f={f} x={1104} y={1800} expr="sorriso" gesto="comemora" /></Palco>);
  if (f < um) return (<><Desf f={f} de={e}><Festa f={f} /></Desf><CloseLipe f={f} expr="sorriso" look={0.5} /></>);
  return (<Palco cam={[1104, 1130, zoom(f - um, 1.12), 1.05]} luz="vivo"><Festa f={f} /><Lipe f={f} x={900} y={1900} expr="sorriso" look={0.6} gesto="maos_peito" />
    <Explosao f={f} x={1230} y={860} de={um} r={470} cor="#fff" /><Caixa f={f} x={1230} y={890} s={1.5 * back(ramp(f, um, um + 9))} /><TextoPalco f={f} t="CARO! CARO!" x={1160} y={480} de={wt(3, 'gritasse') - 3} size={110} cor="#ffd640" /></Palco>);
};
// 4: Do lado dele sentava o Caio...
const s4 = (f) => {
  const um = wt(4, 'Um') - 3, vi = wt(4, 'vivia') - 3, na = wt(4, 'Na') - 3, nt = wt(4, 'trovao') - 7;
  if (f < um) return (<><Palco cam={[lerp(1000, 1250, smooth(ramp(f, 0, um))), 1250, zoom(f, 1.35), 1.15]} luz="vivo"><SalaAula f={f} /><Lipe f={f} x={900} y={1586} expr="sorriso" look={0.7} gesto="acena" sombra={false} /><Caio f={f} x={1380} y={1586} expr="neutro" look={-0.5} sombra={false} /><CarteirasFrente /></Palco>
    <Selo f={f} t="CAIO" y={330} de={wt(4, 'Caio') - 3} size={100} cor="#3a8a5a" /></>);
  if (f < vi) return (<><Desf f={f} de={um}><SalaAula f={f} /></Desf><CloseCaio f={f} expr="neutro" look={0.5 * Math.sin(f * 0.12)} /></>);
  if (f < na) return (<Palco cam={[1130, lerp(1350, 1450, smooth(ramp(f, vi, na))), zoom(f - vi, 1.75), 1.3]} luz="vivo"><Patio f={f} /><Caio f={f} x={1104} y={1800} bolso expr="neutro" look={0.4} /></Palco>);
  if (f < nt) return (<><div style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.0015 * (f - na)})`}}><Bolso f={f} fundo="#d6e8d0" /></div><Selo f={f} t="NA PROVA" y={330} de={na + 2} size={96} cor="#4d79b3" /></>);
  return (<Palco cam={[1130, 1300, zoom(f - nt, 1.5), 1.2, kick(f, nt + 7, 3)]} luz="noite_fab" flash={0.7 * pulse(f, nt + 6, 3)}><Sala luz="noite" f={f} /><Raio x={540} y={480} s={0.9} /><Caio f={f} x={1130} y={1800} bolso expr="medo" look={-0.8} /></Palco>);
};
// 5: Um dia, o Lipe contou pra ele: Sábado eu vou cantar...
const s5 = (f) => {
  const sa = wt(5, 'Sabado') - 3, to = wt(5, 'To') - 3, na = wt(5, 'na') - 3, B = boca(5, f, 'Sabado', 'medo');
  if (f < sa) return (<Palco cam={[1104, 1300, zoom(f, 1.3), 1.15]} luz="tarde"><Escola luz="tarde" f={f} /><Lipe f={f} x={930} y={1800} expr="preocupado" look={0.7} walk={0.5} /><Caio f={f} x={1290} y={1800} bolso expr="curioso" look={-0.6} walk={0.5} /></Palco>);
  if (f < na) return (<><Desf f={f} de={sa} luz="tarde"><Escola luz="tarde" f={f} /></Desf><CloseLipe f={f} expr="preocupado" look={0.4} boca={B} /></>);
  if (f < to) return (<Palco cam={[1130, 1480, zoom(f - na, 1.45), 1.2]} luz="vivo"><Teatro f={f} /><Microfone x={1104} y={1800} h={430} /><Lipe f={f} x={1230} y={1800} h={560} expr="medo" gesto="cabeca" look={0} /><Plateia f={f} y={2080} /></Palco>);
  return (<Palco cam={[1150, 1350, zoom(f - to, 1.6), 1.25]} luz="tarde"><Escola luz="tarde" f={f} /><Lipe f={f} x={960} y={1800} expr="medo" look={0.7} gesto="maos_peito" boca={B} /><Caio f={f} x={1310} y={1800} bolso expr="preocupado" look={-0.7} /></Palco>);
};
// 6: Chegou a hora. O presente da Duda gritou: Duzentos reais! E a turma toda: Uau!
const s6 = (f) => {
  const o = wt(6, 'O') - 3, du = wt(6, 'Duzentos') - 3, ua = wt(6, 'toda') - 8;
  if (f < o) return (<Palco cam={[1104, 1150, zoom(f, 1.1), 1.02]} luz="vivo"><Festa f={f} /><Turma f={f} xs={[560, 1660, 1380, 820]} gesto="segura" />
    {[560, 820, 1380, 1660].map((x, i) => <Caixa key={x} f={f + i * 7} x={x} y={1540} s={0.45} cor={CORESB[i]} fita={CORESB[(i + 2) % 5]} berro={false} />)}<Lipe f={f} x={1104} y={1830} expr="sorriso" gesto="maos_peito" /></Palco>);
  if (f < du) return (<Palco cam={[1104, 1300, zoom(f - o, 1.5), 1.2]} luz="vivo"><Festa f={f} /><Pessoa f={f} x={1104} y={1800} h={KID} {...DUDA} seed={30} expr="sorriso" gesto="segura" look={0} /><Caixa f={f} x={1104} y={1530} s={0.7} cor="#7a5ab0" on={false} /></Palco>);
  if (f < ua) return (<Palco cam={[1104, 1150, zoom(f - du, 1.3), 1.15, kick(f, du + 2, 2)]} luz="vivo"><Festa f={f} /><Explosao f={f} x={1104} y={1180} de={du} r={560} /><Caixa f={f} x={1104} y={1200} s={1.7} cor="#7a5ab0" /><TextoPalco f={f} t="DUZENTOS REAIS!" x={1104} y={640} de={du} size={84} cor="#ffd640" /></Palco>);
  return (<Palco cam={[1104, 1280, zoom(f - ua, 1.3), 1.1]} luz="vivo"><Festa f={f} /><Turma f={f} xs={[770, 1440]} ex="choque" gesto="maos_peito" rindo /><Lipe f={f} x={1104} y={1810} expr="choque" gesto="cabeca" />
    <TextoPalco f={f} t="UAU!" x={1104} y={830} de={wt(6, 'Uau') - 3} size={210} cor="#ffd640" /></Palco>);
};
// 7: E quem tirou o Lipe foi o Caio.
const s7 = (f) => (<Palco cam={[1150, 1320, zoom(f, 1.5), 1.2]} luz="vivo"><Festa f={f} /><Caio f={f} x={1130} y={1800} expr="sorriso" look={0} gesto="segura" /><CaixinhaTorta x={1130} y={1560} s={0.72} rot={-7 + 3 * Math.sin(f * 0.2)} /></Palco>);
// 8: Era uma caixinha torta. Dentro, uma bolinha de gude. Velha. Riscada.
const s8 = (f) => {
  const de = wt(8, 'Dentro') - 3, ve = wt(8, 'Velha') - 3, ri = wt(8, 'Riscada') - 3;
  if (f < de) return (<Palco cam={[1104, 1350, zoom(f, 1.55), 1.25]} luz="vivo"><Festa f={f} /><Caio f={f} x={1330} y={1800} expr="sorriso" look={-0.7} gesto="segura" flip /><Lipe f={f} x={880} y={1800} expr="curioso" look={0.7} gesto="segura" /><CaixinhaTorta x={1104} y={1500} s={0.95} /></Palco>);
  if (f < ve) return (<><div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.0018 * (f - de)})`}}><GudeTela f={f} r={150 * back(ramp(f, de + 4, de + 14)) + 1} y={1040} /></div></>);
  return (<><div style={{position: 'absolute', inset: 0, transform: `scale(${(f < ri ? 1.35 : 1.7) + 0.002 * (f - ve)}) rotate(${f < ri ? 0 : 5}deg)`, transformOrigin: '50% 53%'}}><GudeTela f={f} r={200} y={1000} /></div>
    <Selo f={f} t={f < ri ? 'VELHA' : 'RISCADA'} y={330} de={f < ri ? ve : ri} size={110} cor="#3a8a5a" /></>);
};
// 9: Todo mundo chegou perto pra ouvir o preço. E a bolinha... nada. Silêncio.
const s9 = (f) => {
  const e = wt(9, 'E') - 3, si = wt(9, 'Silencio') - 3;
  if (f < e) return (<Palco cam={[1104, 1300, zoom(f, 1.35), 1.15]} luz="vivo"><Festa f={f} /><Pessoa f={f} x={lerp(560, 760, easeOut(ramp(f, 0, 40)))} y={1800} h={KID} {...DUDA} seed={30} expr="curioso" look={0.8} tilt={8} gesto="segura" /><Pessoa f={f} x={lerp(1600, 1410, easeOut(ramp(f, 0, 40)))} y={1800} h={KID} {...BIEL} seed={31} expr="curioso" look={-0.8} tilt={-8} gesto="segura" flip />
    <Lipe f={f} x={1104} y={1800} expr="curioso" gesto="segura" look={0} /><Gude f={f} x={1104} y={1540} r={46} /></Palco>);
  if (f < si) return <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.003 * (f - e)})`}}><GudeTela f={0} r={190} y={1000} brilho={0} /></div>;
  return (<><Desf f={f} de={si}><Festa f={f} /></Desf><CloseLipe f={f} expr="preocupado" look={0.8 * Math.sin((f - si) * 0.16)} /><Rubor k={ramp(f, si, si + 30)} /><Tela><TextoPalco f={f} t="cri... cri..." x={540} y={420} de={si + 8} size={100} cor="#ffffff" /></Tela></>);
};
// 10: A turma caiu na risada: Não custou nem um centavo!
const s10 = (f) => {
  const na = wt(10, 'Nao') - 3, B = boca(10, f, 'Nao', 'centavo');
  if (f < na) return (<Palco cam={[1104, 1280, zoom(f, 1.15), 1.05]} luz="vivo"><Festa f={f} /><Turma f={f} rindo xs={[600, 1600, 1840]} /><Lipe f={f} x={1000} y={1810} expr="preocupado" gesto="segura" look={0.4} /><Caio f={f} x={1290} y={1800} expr="preocupado" look={-0.4} gesto="maos_peito" /><TextoPalco f={f} t="HA HA HA!" x={1104} y={900} de={2} size={150} cor="#ffd640" /></Palco>);
  return (<><Palco cam={[1550, 1330, zoom(f - na, 1.7), 1.35]} luz="vivo"><Festa f={f} /><Pessoa f={f} x={1500} y={1800 - 20 * Math.abs(Math.sin(f * 0.4))} h={KID} {...BIEL} seed={31} expr="sorriso" boca={B} look={-0.7} gesto="aponta" flip /><Pessoa f={f + 8} x={1830} y={1800} h={KID} {...DUDA} seed={30} expr="sorriso" look={-0.7} gesto="cabeca" flip /></Palco>
    <Balao f={f} t="NÃO CUSTOU NEM UM CENTAVO!" x={540} y={360} de={na} size={70} /></>);
};
// 11: E o Lipe, morrendo de vergonha, falou: Isso nem é presente, Caio. É lixo.
const s11 = (f) => {
  const is = wt(11, 'Isso') - 3, li = wt(11, 'lixo') - 6, B = boca(11, f, 'Isso', 'lixo');
  if (f < is) return (<><Desf f={f}><Festa f={f} /></Desf><CloseLipe f={f} expr="preocupado" look={0.8 * Math.sin(f * 0.15)} /><Rubor k={1.3} /></>);
  if (f < li) return (<><Palco cam={[1104, 1330, zoom(f - is, 1.5), 1.2]} luz="vivo"><Festa f={f} /><Lipe f={f} x={900} y={1800} expr="bravo" look={0.8} boca={B} braco_d={1.35} braco_e={0.4} /><Gude f={f} x={1215} y={1380} r={40} /><Caio f={f} x={1370} y={1800} expr="preocupado" look={-0.8} gesto="maos_peito" /></Palco><Balao f={f} t={'ISSO NEM\u00a0É PRESENTE!'} x={540} y={350} de={is} size={78} /></>);
  return (<><Desf f={f} de={li}><Festa f={f} /></Desf><CloseCaio f={f} expr="choque" look={-0.2} shake={0.5} /><Balao f={f} t={'É\u00a0LIXO.'} x={540} y={350} de={li + 2} size={120} /></>);
};
// 12: O Caio não respondeu. Só foi colocar a mão no bolso. E parou no meio do caminho.
const s12 = (f) => {
  const so = wt(12, 'So') - 3, pa = wt(12, 'parou') - 5;
  if (f < so) return (<><Desf f={f} luz="tarde"><Festa f={f} /></Desf><CloseCaio f={f} expr="preocupado" look={0.2} lagrima={0.25 + ((f / 50) % 0.6)} /></>);
  if (f < pa) return (<Palco cam={[1130, 1450, zoom(f - so, 1.75), 1.35]} luz="tarde"><Festa f={f} /><Caio f={f} x={1104} y={1800} expr="preocupado" look={0.5} braco_d={lerp(0.9, 0.35, smooth(ramp(f, so, pa)))} braco_e={0.2} /></Palco>);
  return <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.0016 * (f - pa)})`}}><Bolso f={f} mao={lerp(1.3, 0.85, easeOut(ramp(f, pa, pa + 8)))} fundo="#e8c8a0" treme={1.6} /></div>;
};
// 13: De noite, o Lipe jogou a bolinha no fundo da gaveta. Apagou a luz. E a casa ficou quieta.
const s13 = (f) => {
  const jo = wt(13, 'jogou') - 4, ap = wt(13, 'Apagou') - 3, e = wt(13, 'casa') - 6;
  if (f < jo) return (<Palco cam={[1104, 1300, zoom(f, 1.4), 1.2]} luz="noite_fab"><Quarto f={f} /><LipeP f={f} x={1240} y={1800} expr="bravo" look={-0.6} gesto="segura" flip /><Gude f={f} x={1240} y={1540} r={42} /></Palco>);
  if (f < ap) { const t = ramp(f, jo, wt(13, 'fundo')); return (<div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.0015 * (f - jo)})`}}><Gaveta f={f}><g transform="translate(330,760)"><Meia f={f} x={0} y={0} s={0.55} rot={-14} on={false} /></g>
    <Gude f={f} x={lerp(900, 610, t)} y={lerp(-100, 1010, t * t) - 60 * Math.abs(Math.sin(Math.max(0, f - wt(13, 'fundo')) * 0.3)) * (1 - ramp(f, wt(13, 'fundo'), wt(13, 'fundo') + 30))} r={74} rot={f * 9} /></Gaveta></div>); }
  if (f < e) return (<Palco cam={[1650, 1200, zoom(f - ap, 1.55), 1.25]} luz={f < ap + 8 ? 'vivo' : 'noite'}><Quarto luz="noite" f={f} /><g transform="translate(1870,1290) rotate(-84)"><LipeP f={f} x={0} y={330} expr="bravo" gesto="segura" look={0.2} sombra={false} blink={f > ap + 20} /></g><path d="M1790,1500 L1775,1200 Q1950,1130 2190,1190 L2190,1560 L1770,1560 Z" fill="#6a8fd8" stroke={INK} strokeWidth={9} /></Palco>);
  return (<Palco cam={[lerp(1000, 1150, ramp(f, e, D(13))), 1150, zoom(f - e, 1.05), 1.02]} luz="noite"><Rua luz="noite" f={f} /></Palco>);
};
// 14: Foi aí que ele ouviu. A bolinha não era muda. Ela só falava baixo demais pra quem estava rindo.
const s14 = (f) => {
  const a = wt(14, 'A') - 3, el = wt(14, 'Ela') - 3;
  if (f < a) return (<><Desf f={f} luz="noite"><Quarto f={f} /></Desf><CloseLipeP f={f} expr="curioso" look={-0.9} /><Tela><TextoPalco f={f} t="psst..." x={250} y={470} de={wt(14, 'ouviu') - 6} size={96} cor="#c8f5d8" /></Tela></>);
  if (f < el) return (<div style={{position: 'absolute', inset: 0, transform: `scale(${1.05 + 0.002 * (f - a)})`}}><Gaveta f={f} escura={0.55}><Gude f={f} x={600} y={1000} r={95} face b={fala(f)} brilho={1} /></Gaveta></div>);
  return (<Palco cam={[1104, lerp(1300, 1420, smooth(ramp(f, el, D(14)))), zoom(f - el, 1.35) * (1 + 0.25 * smooth(ramp(f, el, D(14)))), 1.2]} luz="sepia"><Festa f={f} /><Turma f={f} rindo xs={[700, 1510]} /><Lipe f={f} x={1104} y={1800} expr="preocupado" gesto="segura" />
    <Gude f={f} x={1104} y={1540} r={64} face b={fala(f)} brilho={0.9} /><TextoPalco f={f} t="tudo..." x={1310} y={1450} de={el + 14} size={60} cor="#c8f5d8" /><TextoPalco f={f} t="HA HA HA!" x={1104} y={940} de={el} size={100} cor="#ffd640" /></Palco>);
};
// 15: Ele encostou no ouvido. E ela sussurrou: Tudo. Eu custei tudo.
const s15 = (f) => {
  const e = wt(15, 'E') - 3, eu = wt(15, 'Eu') - 3, tf = wt(15, 'tudo', 1) - 3;
  if (f < e) return (<><Desf f={f} luz="noite"><Quarto f={f} /></Desf><CloseLipeP f={f} dx={-70} expr="curioso" look={0.9} /><Tela><Gude f={f} x={lerp(1150, 925, easeOut(ramp(f, 0, 22)))} y={1180} r={88} face brilho={1} />
    <ellipse cx={lerp(1190, 965, easeOut(ramp(f, 0, 22)))} cy={1290} rx={95} ry={62} fill={LIPE.pele} stroke={INK} strokeWidth={13} /></Tela></>);
  if (f < eu) return (<><div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.0016 * (f - e)})`}}><GudeTela f={f} caixa={false} fundo="#1f2650" face b={boca(15, f, 'Tudo', 'tudo')} brilho={1} r={230} y={950} /></div><Texto f={f} linhas={['*TUDO.*']} y={330} size={130} de={wt(15, 'Tudo') - 2} /></>);
  return (<><Desf f={f} de={eu} luz="noite"><Quarto f={f} /></Desf><CloseLipeP f={f} dx={-70} expr="choque" look={0.7} s={0.86 * (1 + 0.06 * easeOut(ramp(f, tf, tf + 10)))} /><Tela><Gude f={f} x={925} y={1180} r={88} face b={boca(15, f, 'Eu', 'tudo')} brilho={1} /><ellipse cx={965} cy={1290} rx={95} ry={62} fill={LIPE.pele} stroke={INK} strokeWidth={13} /></Tela></>);
};
// 16: E o Lipe lembrou. Na prova. No trovão. A mão no bolso. Era a bolinha que o Caio segurava.
const s16 = (f) => {
  const na = wt(16, 'Na') - 3, no = wt(16, 'No') - 3, am = wt(16, 'mao') - 5, er = wt(16, 'Era') - 3;
  if (f < na) return (<><Desf f={f} luz="noite"><Quarto f={f} /></Desf><CloseLipeP f={f} expr="choque" look={0} s={0.86 * (1 + 0.1 * easeOut(ramp(f, 2, 20)))} /></>);
  if (f < no) return (<Palco cam={[1380, 1250, zoom(f - na, 1.7), 1.3]} luz="sepia"><SalaAula f={f} /><Caio f={f} x={1380} y={1586} expr="medo" look={0} bolso sombra={false} /><CarteirasFrente /><rect x={1310} y={1350} width={140} height={44} fill="#fff" stroke={INK} strokeWidth={6} /></Palco>);
  if (f < am) return (<Palco cam={[1130, 1350, zoom(f - no, 1.7), 1.3]} luz="sepia" flash={0.5 * pulse(f, no + 6, 3)}><Sala luz="noite" f={f} /><Caio f={f} x={1130} y={1800} bolso expr="medo" look={-0.8} /></Palco>);
  return (<><div style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.0016 * (f - am) + 0.06 * easeOut(ramp(f, er, er + 10))})`, transformOrigin: '50% 55%'}}><Bolso f={f} fundo="#f2dcae" xray={smooth(ramp(f, er, er + 14))} treme={0.5} /></div></>);
};
// 17: O Caio não deu uma bolinha velha. Ele deu a coragem dele.
const s17 = (f) => {
  const el = wt(17, 'Ele') - 3, co = wt(17, 'coragem') - 3;
  if (f < el) return (<><Desf f={f} luz="tarde"><Festa f={f} /></Desf><CloseCaio f={f} expr="sorriso" look={-0.3} /></>);
  return (<Palco cam={[1130, 1420, zoom(f - el, 1.75), 1.35]} luz="tarde"><Festa f={f} /><circle cx={1130} cy={1530} r={620 * easeOut(ramp(f, el, co + 10))} fill="url(#kBrilho)" /><Caio f={f} x={1130} y={1800} expr="sorriso" look={0} gesto="segura" /><Gude f={f} x={1130} y={1530} r={62} brilho={1} /><Poeira f={f} x={1130} y={1500} de={co} r={440} n={30} /></Palco>);
};
// 18: No sábado, o Lipe achou o Caio atrás do palco, com as duas mãos tremendo.
const s18 = (f) => {
  const co = wt(18, 'com') - 3;
  if (f < co) return (<><Palco cam={[lerp(900, 1130, smooth(ramp(f, 0, co))), 1280, zoom(f, 1.25), 1.12]} luz="vivo"><Coxia f={f} /><Lipe f={f} x={lerp(500, 880, easeOut(ramp(f, 0, 45)))} y={1800} run={f < 45} expr="curioso" look={0.8} /><Caio f={f} x={1380} y={1800} expr="medo" look={0.6} gesto="maos_peito" /></Palco><Selo f={f} t="SÁBADO" y={330} de={3} size={100} cor="#7a5ab0" /></>);
  const t = 0.09 * Math.sin(f * 1.7); return (<Palco cam={[1380 + 3 * Math.sin(f * 1.9), 1430, zoom(f - co, 1.9), 1.45]} luz="vivo"><Coxia f={f} /><Caio f={f} x={1380 + 3 * Math.sin(f * 1.7)} y={1800} expr="medo" look={-0.2} braco_e={-0.55 + t} braco_d={-0.55 - t} />
    {[-1, 1].map((d) => <g key={d} stroke="#fff" strokeWidth={8} strokeLinecap="round" fill="none"><path d={`M${1380 + d * 130},1540 q${d * 22},20 0,40`} /><path d={`M${1380 + d * 165},1530 q${d * 28},30 0,60`} /></g>)}</Palco>);
};
// 19: Desculpa, Caio. Por que você me deu ela? E o Caio: Porque você falou que tava com medo.
const s19 = (f) => {
  const po = wt(19, 'Por') - 3, e = wt(19, 'E') - 3, pq = wt(19, 'Porque') - 3;
  if (f < po) return (<><Desf f={f}><Coxia f={f} /></Desf><CloseLipe f={f} expr="preocupado" look={0.4} boca={boca(19, f, 'Desculpa', 'ela')} lagrima={0.2 + ((f / 50) % 0.6)} /></>);
  if (f < pq) return (<Palco cam={[1130, 1370, zoom(f - po, 1.55), 1.25]} luz="vivo"><Coxia f={f} /><Lipe f={f} x={930} y={1800} expr="preocupado" look={0.8} gesto="segura" boca={f < e ? boca(19, f, 'Desculpa', 'ela') : 0} /><Gude f={f} x={930} y={1540} r={46} brilho={0.8} /><Caio f={f} x={1360} y={1800} expr={f < e ? 'preocupado' : 'neutro'} look={-0.8} gesto="maos_peito" /></Palco>);
  return (<><Desf f={f} de={pq}><Coxia f={f} /></Desf><CloseCaio f={f} expr="sorriso" look={-0.4} boca={boca(19, f, 'Porque', 'medo')} lagrima={0.3} /></>);
};
// 20: O Lipe colocou a bolinha na mão dele. E não soltou.
const s20 = (f) => {
  const e = wt(20, 'E') - 4;
  if (f < e) return <div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.0016 * f})`}}><Maos f={f} k={0} /></div>;
  return <div style={{position: 'absolute', inset: 0, transform: `scale(${1.14 + 0.0016 * (f - e)})`}}><Maos f={f} k={easeOut(ramp(f, e, e + 14))} /><Tela><Poeira f={f} x={540} y={950} de={e + 10} r={460} n={24} /></Tela></div>;
};
// 21: Os dois cantaram assim, de mãos dadas, com a bolinha no meio. Desafinaram a música inteira. Foi lindo.
const Dupla = ({f, x = 1104, y = 1800, b = 0, ex = 'sorriso', walk = 0}) => (<g><Lipe f={f} x={x - 200} y={y} expr={ex} look={0.4} braco_d={0.386} braco_e={0.4 + 0.2 * Math.sin(f * 0.15)} boca={b} tilt={0} walk={walk} /><Caio f={f} x={x + 200} y={y} expr={ex} look={-0.4} braco_e={0.386} braco_d={0.4 + 0.2 * Math.sin(f * 0.15 + 1)} boca={b} walk={walk} />
  <Gude f={f} x={x} y={y - 196} r={34} brilho={1} /></g>);
const s21 = (f) => {
  const com = wt(21, 'com') - 3, de = wt(21, 'Desafinaram') - 3, fo = wt(21, 'Foi') - 3, B = 0.3 + 0.7 * Math.abs(Math.sin(f * 0.22));
  if (f < com) return (<Palco cam={[1104, 1280, zoom(f, 1.2), 1.1]} luz="vivo"><Teatro f={f} /><Dupla f={f} b={B} /><Microfone x={1104} y={1860} h={380} /><Notas f={f} x={1104} y={1050} /></Palco>);
  if (f < de) return (<Palco cam={[1104, 1440, zoom(f - com, 1.62), 1.3]} luz="vivo"><Teatro f={f} /><Dupla f={f} b={B} /></Palco>);
  if (f < fo) return (<Palco cam={[1104 + 8 * Math.sin(f * 0.5), 1230, zoom(f - de, 1.45), 1.2, 2.5 * Math.sin(f * 0.25)]} luz="vivo"><Teatro f={f} /><Dupla f={f} b={1} ex="medo" /><Notas f={f * 1.6} x={1104} y={1020} /><TextoPalco f={f} t="LÁÁÁÁ!" x={1104} y={730} de={de + 4} size={120} rot={-7} cor="#ff8ab0" /></Palco>);
  return (<Palco cam={[1104, 1450, zoom(f - fo, 1.0), 1.0]} luz="vivo"><Teatro f={f} /><Dupla f={f} ex="sorriso" /><Confete f={f} de={fo - 10} n={90} larg={1500} y={500} /><Plateia f={f} y={2140} /></Palco>);
};
// 22: Hoje, cada dia ela mora no bolso de um. E se alguém pergunta o preço, ela sussurra: Não tô à venda.
const s22 = (f) => {
  const e = wt(22, 'E') - 3, na = wt(22, 'Nao') - 3;
  if (f < e) { const t = smooth(ramp(f, 26, 56)); return (<Palco cam={[1104, 1350, zoom(f, 1.45), 1.2]} luz="vivo"><Rua f={f} scroll={f * 7} /><Lipe f={f} x={900} y={1800} expr="sorriso" look={0.7} walk={0.6} /><Caio f={f} x={1310} y={1800} expr="sorriso" look={-0.7} walk={0.6} /><Gude f={f} x={lerp(1010, 1330, t)} y={1600 - 420 * Math.sin(Math.PI * t)} r={46} brilho={0.7} rot={f * 9} /></Palco>); }
  if (f < na) return (<Palco cam={[1120, 1300, zoom(f - e, 1.06), 1.03]} luz="vivo"><Rua f={f} /><Lipe f={f} x={760} y={1800} expr="sorriso" look={0.7} gesto="segura" /><Caio f={f} x={1060} y={1800} expr="sorriso" look={0.7} bolso /><Gude f={f} x={760} y={1540} r={44} brilho={0.6} />
    <Pessoa f={f} x={1500} y={1800} h={ADU} {...VIZ} seed={13} expr="curioso" look={-0.8} gesto="cintura" flip /><TextoPalco f={f} t="QUANTO É?" x={1170} y={740} de={wt(22, 'pergunta') - 3} size={84} /></Palco>);
  return (<><div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.002 * (f - na)})`}}><GudeTela f={f} caixa={false} fundo="#ffd98a" face b={boca(22, f, 'Nao', 'venda')} brilho={0.9} r={240} y={980} /></div><Texto f={f} linhas={['NÃO TÔ', 'À *VENDA.*']} y={300} size={130} de={na} /></>);
};
// 23: Já a meia da tia, lá na gaveta, continua: Três por dez! Três por dez!
const s23 = (f) => {
  const t1 = wt(23, 'Tres') - 3, t2 = wt(23, 'Tres', 1) - 3;
  if (f < t1) return (<Palco cam={[lerp(1280, 1200, smooth(ramp(f, 0, t1))), 1250, zoom(f, 1.25), 1.15]} luz="noite_fab"><Quarto f={f} /><g transform={`translate(${4 * Math.sin(f * 1.8)},0)`}><rect x={905} y={1330} width={410} height={170} rx={10} fill="#a8723f" stroke={INK} strokeWidth={10} /><circle cx={1110} cy={1415} r={20} fill="#ffd640" stroke={INK} strokeWidth={7} /></g>
    <LipeP f={f} x={1530} y={1800} expr="desconfiado" look={-0.9} gesto="cintura" flip /></Palco>);
  if (f < t2) return (<><div style={{position: 'absolute', inset: 0, transform: `scale(${1.02 + 0.0016 * (f - t1)}) rotate(${kick(f, t1 + 2, 1.5)}deg)`}}><Gaveta f={f}><Meia f={f} x={520} y={960} s={1.25} brava /></Gaveta></div><Selo f={f} t="TRÊS POR DEZ!" y={330} de={t1} size={110} /></>);
  return (<><Desf f={f} de={t2} luz="noite_fab"><Quarto f={f} /></Desf><CloseLipeP f={f} expr="bravo" look={-0.9} shake={0.6} />
    <Tela>{[0, 1].map((d) => <ellipse key={d} cx={d ? 905 : 175} cy={1130} rx={95} ry={150} fill="#fff" stroke={INK} strokeWidth={13} transform={`rotate(${d ? 8 : -8},${d ? 905 : 175},1130)`} />)}<TextoPalco f={f} t="TRÊS POR DEZ!" x={540} y={430} de={t2} size={112} cor="#ff5a48" contorno="#ffffff" /></Tela></>);
};
// 24: Presente caro grita. Presente de verdade fala baixinho.
const s24 = (f) => {
  const p2 = wt(24, 'Presente', 1) - 3;
  return (<><Palco cam={[lerp(1104, 1125, smooth(ramp(f, 0, 150))), lerp(860, 830, smooth(ramp(f, 0, 150))), 1.35 * (1 + 0.0014 * f), 1.2]} luz="tarde"><Sala luz="tarde" f={f} />
    <Lipe f={f} x={950} y={1330 + 0.28 * KID} expr="sorriso" look={0.6} gesto="segura" sombra={false} /><Caio f={f} x={1260} y={1330 + 0.28 * KID} expr="sorriso" look={-0.6} gesto="segura" sombra={false} /><SofaFrente /><Gude f={f} x={1104} y={1290} r={48} brilho={1} face={f >= p2} b={f >= p2 ? 0.3 * fala(f) : 0} /></Palco>
    <Moral f={f} de={2} size={84} linhas={['PRESENTE CARO', '*GRITA.*', ...(f >= p2 ? ['O DE *VERDADE*', 'FALA *BAIXINHO.*'] : [' ', ' '])]} /></>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24];
