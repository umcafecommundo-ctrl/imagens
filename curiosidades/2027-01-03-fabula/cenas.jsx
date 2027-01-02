// Fábula "As pegadas do pai" (03/01/2027) — original, com as MUDANÇAS DE 05/12.
// Nesta cidade, toda pegada brilha a noite inteira. As do pai só iam da cama ao sofá... e, toda noite, até a porta do Lipe.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, SofaFrente, Quarto, Rua, Cozinha, SalaAula, CarteirasFrente, CARTEIRAS, Ceu, Nuvem,
  Brilho, Poeira, Pufe, Estrela, TextoPalco, Cachorro, Foco,
  LIPE, LIPE_PIJAMA, PAI, MAE, VO, GENTE, KID, ADU, INK, mul,
  wt, boca, lerp, ramp, smooth, easeOut, kick, pulse, clamp, rnd, camClose} from '../kit';

const CAPA = 36;
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const fala = (f, v = 0.5) => 0.25 + v * Math.abs(Math.sin(f * 0.5));
const AZUL = '#6fe3ff', AMAR = '#ffd640', CORAL = '#ff8a70', LILAS = '#d9a0ff', LARANJA = '#ffb24a';
const PAI_PIJAMA = {...PAI, roupa: '#5a6fa8', calca: '#44507a'};
const Lipe = (p) => <Pessoa h={KID} seed={2} {...LIPE} {...p} />;
const LipeP = (p) => <Pessoa h={KID} seed={2} {...LIPE_PIJAMA} {...p} />;
const Pai = (p) => <Pessoa h={ADU} seed={9} {...PAI} {...p} />;
const PaiP = (p) => <Pessoa h={ADU} seed={9} {...PAI_PIJAMA} {...p} />;
const Mae = (p) => <Pessoa h={ADU} seed={7} {...MAE} {...p} />;
const Vo = (p) => <Pessoa h={930} seed={13} {...VO} {...p} />;
const CL = (p) => <Close s={0.86} {...LIPE} {...p} />;
const CLP = (p) => <Close s={0.86} {...LIPE_PIJAMA} {...p} />;
const CP = (p) => <Close s={0.82} {...PAI} {...p} />;
const Desf = ({f, de = 0, luz = 'vivo', children, z0 = 1.2, cy = 1150}) => (<Palco cam={[1104, cy, camClose(f, z0, 1.0, de), 1.0]} luz={luz} desfoque={14}>{children}</Palco>);
const Sepia = ({op = 0.25}) => <rect x={-300} y={-300} width={2800} height={2800} fill="#c8a070" opacity={op} />;
const Escuro = ({op = 0.35}) => <rect x={-300} y={-300} width={2800} height={2800} fill="#141a3a" opacity={op} />;

// ---------------------------------------------------------------- pegadas que brilham
/** uma pegada deitada no chão (perspectiva: achatada no y). ang = para onde o dedão aponta (graus, 0 = para cima da tela) */
const Pegada = ({x, y, s = 1, ang = 90, cor = AZUL, op = 1, pe = 'sapato'}) => (op <= 0 ? null : <g opacity={op} transform={`translate(${x},${y}) scale(${s},${s * 0.5}) rotate(${ang})`}>
  <ellipse cx={0} cy={0} rx={90} ry={130} fill={cor} opacity={0.16} />
  <ellipse cx={0} cy={0} rx={62} ry={100} fill={cor} opacity={0.22} />
  {pe === 'pata' ? <g><ellipse cx={0} cy={14} rx={30} ry={26} fill={cor} />{[-28, -10, 10, 28].map((dx, i) => <circle key={i} cx={dx} cy={-22 - (i === 1 || i === 2 ? 10 : 0)} r={11} fill={cor} />)}</g>
    : <g><ellipse cx={0} cy={-24} rx={30} ry={50} fill={cor} stroke="#ffffff" strokeWidth={5} /><ellipse cx={0} cy={52} rx={24} ry={28} fill={cor} stroke="#ffffff" strokeWidth={5} /></g>}
</g>);
/** trilha de pegadas ao longo de uma linha de pontos; n = quantas já apareceram (pode ser fracionário, com f/de) */
const Trilha = ({pts, passo = 90, cor = AZUL, s = 0.6, f = 0, de = null, vel = 2.2, lado = 22, op = 1, pe = 'sapato', camadas = 1, seed = 't'}) => {
  const out = [];
  let acc = 0, k = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
    const L = Math.hypot(bx - ax, (by - ay) * 2);
    let t = acc;
    while (t < L) {
      const u = t / L, x = lerp(ax, bx, u), y = lerp(ay, by, u);
      const ang = Math.atan2(bx - ax, -(by - ay) * 2) * 180 / Math.PI;
      const sd = k % 2 ? 1 : -1;
      const nx = Math.cos(ang * Math.PI / 180) * lado * sd, ny = Math.sin(ang * Math.PI / 180) * lado * sd * 0.5;
      const vis = de === null ? 1 : clamp((f - de) * vel / 6 - k / 6 + 1);
      for (let c = 0; c < camadas; c++) {
        const jx = c ? (rnd(seed + k + 'x' + c) - 0.5) * 60 : 0, jy = c ? (rnd(seed + k + 'y' + c) - 0.5) * 24 : 0, ja = c ? (rnd(seed + k + 'a' + c) - 0.5) * 40 : 0;
        out.push(<Pegada key={`${k}-${c}`} x={x + nx + jx} y={y + ny + jy} s={s} ang={ang + ja} cor={cor} op={vis * op * (c ? 0.7 : 1)} pe={pe} />);
      }
      k++; t += passo;
    }
    acc = t - L;
  }
  return <g>{out}</g>;
};
/** brilho pulsante grande no chão (o "tapete") */
const Tapete = ({x, y, rx = 260, f = 0, cor = AZUL, op = 1}) => (<g opacity={op}>
  <ellipse cx={x} cy={y} rx={rx * 1.5} ry={rx * 0.42} fill={cor} opacity={0.18 + 0.05 * Math.sin(f * 0.2)} />
  <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.28} fill={cor} opacity={0.35 + 0.08 * Math.sin(f * 0.2)} />
  <ellipse cx={x} cy={y} rx={rx * 0.55} ry={rx * 0.15} fill="#ffffff" opacity={0.35} /></g>);

// ---------------------------------------------------------------- cenários novos
const Praia = ({f = 0, luz = 'dia'}) => (<g>
  <Ceu luz={luz} f={f} estrelas />
  <circle cx={1750} cy={luz === 'noite' ? 420 : 460} r={120} fill={luz === 'noite' ? '#f4f1d0' : '#ffe27a'} stroke={INK} strokeWidth={8} />
  <rect x={0} y={1150} width={2208} height={420} fill={luz === 'noite' ? '#2a4a8a' : '#3fa4d8'} />
  {Array.from({length: 7}, (_, i) => <path key={i} d={`M${((i * 340 + f * 3) % 2500) - 200},${1250 + (i % 3) * 90} q60,-30 120,0`} fill="none" stroke="#ffffff" strokeWidth={8} opacity={0.6} />)}
  <path d={`M0,1520 Q600,${1490 + 10 * Math.sin(f * 0.08)} 1104,1530 T2208,1510 L2208,1560 L0,1560 Z`} fill="#ffffff" opacity={0.8} />
  <rect x={0} y={1540} width={2208} height={700} fill={luz === 'noite' ? '#8a7a68' : '#f0d79a'} />
  <line x1={0} y1={1540} x2={2208} y2={1540} stroke={INK} strokeWidth={6} />
  <g transform="translate(360,1620)"><path d="M0,0 L20,-520" stroke="#8a5a32" strokeWidth={30} /><path d="M20,-520 q-160,-40 -260,60 M20,-520 q160,-40 260,60 M20,-520 q-60,-150 -200,-160 M20,-520 q80,-140 220,-150" fill="none" stroke="#2fa35c" strokeWidth={36} strokeLinecap="round" /></g>
  {luz === 'noite' && <rect x={-300} y={-300} width={2800} height={2800} fill="#101a40" opacity={0.3} />}
</g>);
const Montanha = ({f = 0, luz = 'noite'}) => (<g>
  <Ceu luz={luz} f={f} estrelas />
  {luz === 'noite' && <circle cx={1700} cy={380} r={110} fill="#f4f1d0" stroke={INK} strokeWidth={8} />}
  <path d="M-200,1500 L500,620 L900,1100 L1300,520 L1900,1200 L2400,900 L2400,1700 L-200,1700 Z" fill={luz === 'noite' ? '#3a4a78' : '#7a8ab8'} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <path d="M430,710 L500,620 L580,720 L530,700 L490,740 Z M1230,610 L1300,520 L1390,640 L1330,610 L1290,650 Z" fill="#ffffff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-200,1560 Q700,1420 1400,1500 T2400,1430 L2400,2300 L-200,2300 Z" fill={luz === 'noite' ? '#2f6a4a' : '#5aa36f'} stroke={INK} strokeWidth={10} />
  {[220, 1900, 2080].map((x, i) => <g key={x} transform={`translate(${x},${1560 - (i ? 60 : 0)})`}><path d="M0,0 L-90,0 L0,-300 L90,0 Z" fill={luz === 'noite' ? '#1f4a34' : '#2f7a4a'} stroke={INK} strokeWidth={8} strokeLinejoin="round" /></g>)}
  {luz === 'noite' && <rect x={-300} y={-300} width={2800} height={2800} fill="#101a40" opacity={0.18} />}
</g>);
const Show = ({f = 0}) => (<g>
  <rect x={0} y={0} width={2208} height={2208} fill="#1e1430" />
  {[500, 1104, 1700].map((x, i) => <path key={x} d={`M${x},0 L${x - 260},1560 L${x + 260},1560 Z`} fill={['#ff6a9a', '#ffd640', '#6fe3ff'][i]} opacity={0.18 + 0.08 * Math.sin(f * 0.3 + i)} />)}
  <rect x={0} y={1560} width={2208} height={120} fill="#5a3a2a" stroke={INK} strokeWidth={9} /><rect x={0} y={1680} width={2208} height={600} fill="#2a1a22" />
  {Array.from({length: 11}, (_, i) => <circle key={i} cx={100 + i * 200} cy={1900 + 20 * Math.sin(f * 0.4 + i)} r={90} fill={['#5b3a1e', '#2e2420', '#c8742a', '#1b1410'][i % 4]} stroke={INK} strokeWidth={7} />)}
</g>);
const Violao = ({x, y, s = 1, rot = -30}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-14} y={-330} width={28} height={250} fill="#5a3a22" stroke={INK} strokeWidth={6} />
  <ellipse cx={0} cy={0} rx={95} ry={80} fill="#d9843a" stroke={INK} strokeWidth={8} /><ellipse cx={0} cy={-80} rx={70} ry={60} fill="#d9843a" stroke={INK} strokeWidth={8} />
  <circle cx={0} cy={-30} r={22} fill="#2a1a12" /></g>);
/** corredor: porta do pai (esq.) e porta do Lipe (dir.) */
const Corredor = ({f = 0, luz = 'noite', lipeAberta = 0}) => {
  const n = luz === 'noite';
  return (<g>
    <rect x={0} y={0} width={2208} height={1560} fill={n ? '#3a4672' : '#e8d8b8'} />
    {Array.from({length: 12}, (_, i) => <rect key={i} x={i * 190} y={0} width={95} height={1560} fill={n ? '#36416a' : '#e0cfae'} />)}
    <rect x={0} y={1500} width={2208} height={60} fill={n ? '#2a3358' : '#c8a878'} stroke={INK} strokeWidth={7} />
    {[[240, 'PAI'], [1620, 'LIPE']].map(([x, t]) => <g key={t}>
      <rect x={x} y={760} width={360} height={740} fill={n ? '#5a3a2a' : '#a8723f'} stroke={INK} strokeWidth={10} />
      {t === 'LIPE' && lipeAberta > 0 && <rect x={x} y={760} width={360 * lipeAberta} height={740} fill="#141a3a" />}
      <circle cx={x + 310} cy={1150} r={20} fill="#e8c860" stroke={INK} strokeWidth={6} />
      <rect x={x + 90} y={840} width={180} height={70} rx={10} fill="#fff6e2" stroke={INK} strokeWidth={6} />
      <text x={x + 180} y={895} textAnchor="middle" fontFamily="Anton" fontSize={56} fill="#2a3a6a">{t}</text>
      {t === 'LIPE' && <Estrela x={x + 180} y={1010} r={40} />}
    </g>)}
    <rect x={820} y={560} width={560} height={380} fill={n ? '#2a3156' : '#fff6e2'} stroke={INK} strokeWidth={9} />
    <circle cx={980} cy={720} r={70} fill="#f3c9a2" stroke={INK} strokeWidth={6} /><circle cx={1200} cy={700} r={85} fill="#d9a47a" stroke={INK} strokeWidth={6} />
    <rect x={0} y={1560} width={2208} height={700} fill={n ? '#4a3a40' : '#b98a58'} />
    {Array.from({length: 6}, (_, i) => <line key={i} x1={0} y1={1600 + i * 110} x2={2208} y2={1600 + i * 110} stroke={n ? '#3a2e34' : '#a8794a'} strokeWidth={6} />)}
    <line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={8} />
    {n && <rect x={-300} y={-300} width={2800} height={2800} fill="#101a40" opacity={0.3} />}
  </g>);
};
const TRILHA_CORR = [[420, 1640], [800, 1700], [1300, 1690], [1800, 1640]];
const Barraca = ({x, y, f = 0}) => (<g transform={`translate(${x},${y})`}>
  <rect x={-420} y={-560} width={20} height={560} fill="#8a5a32" stroke={INK} strokeWidth={5} /><rect x={400} y={-560} width={20} height={560} fill="#8a5a32" stroke={INK} strokeWidth={5} />
  {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-440 + i * 126},-600 L${-314 + i * 126},-600 L${-314 + i * 126},-500 q-63,40 -126,0 Z`} fill={i % 2 ? '#ffffff' : '#e0583a'} stroke={INK} strokeWidth={6} />)}
  <rect x={-440} y={-300} width={880} height={300} fill="#f4b63f" stroke={INK} strokeWidth={9} />
  <text x={0} y={-130} textAnchor="middle" fontFamily="Anton" fontSize={120} fill="#c8322a">PASTEL</text>
  {[-260, -80, 100, 280].map((xx, i) => <path key={xx} d={`M${xx - 70},-310 Q${xx},-${370 + 6 * Math.sin(f * 0.3 + i)} ${xx + 70},-310 Z`} fill="#e8b060" stroke={INK} strokeWidth={6} />)}
</g>);
/** mapa visto de cima: quarteirões e trilhas de luz (pontilhadas) que vão se desenhando */
const MapaCidade = ({f = 0, de = 0}) => {
  const linhas = [
    {d: 'M200,1700 L200,1100 L900,1100 L900,500 L1700,500', c: CORAL},
    {d: 'M1100,1900 L1100,1500 L1500,1500 L1500,1100 L2000,1100', c: LILAS},
    {d: 'M300,400 L700,400 L700,900 L1300,900 L1300,1300 L1900,1300 L1900,1800', c: AMAR},
    {d: 'M2000,300 L1600,300 L1600,800 L400,800 L400,1500 L700,1500', c: LARANJA},
    {d: 'M600,1900 L600,1300 L1000,1300', c: '#7dff9a'},
  ];
  return (<g>
    <rect x={-300} y={-300} width={2800} height={2800} fill="#151a36" />
    {Array.from({length: 6}, (_, i) => Array.from({length: 6}, (_, j) => <rect key={`${i}${j}`} x={-100 + i * 400 + 70} y={-100 + j * 400 + 70} width={260} height={260} rx={20} fill="#252d58" stroke="#323c72" strokeWidth={6} />))}
    {Array.from({length: 30}, (_, i) => <rect key={i} x={rnd('j' + i) * 2200} y={rnd('k' + i) * 2200} width={24} height={24} fill="#ffe08a" opacity={0.25 + 0.2 * Math.sin(f * 0.2 + i)} />)}
    {linhas.map((l, i) => { const p = clamp((f - de - i * 4) / 60);
      return <g key={i}><mask id={`mk${i}`} maskUnits="userSpaceOnUse" x={-300} y={-300} width={2800} height={2800}>
          <path d={l.d} fill="none" stroke="#ffffff" strokeWidth={90} strokeDasharray="4000" strokeDashoffset={4000 * (1 - p)} /></mask>
        <g mask={`url(#mk${i})`}><path d={l.d} fill="none" stroke={l.c} strokeWidth={70} opacity={0.18} strokeLinecap="round" />
          <path d={l.d} fill="none" stroke={l.c} strokeWidth={20} strokeDasharray="28 26" strokeLinecap="round" /></g></g>; })}
  </g>);
};
// ---------------------------------------------------------------- objetos
const Chinelo = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M-70,-180 Q0,-230 70,-180 L80,160 Q0,220 -80,160 Z" fill="#4a7ab8" stroke={INK} strokeWidth={9} />
  <path d="M-60,-160 Q0,-200 60,-160 L66,140 Q0,190 -66,140 Z" fill="#f4f1ea" stroke={INK} strokeWidth={5} />
  <ellipse cx={10} cy={60} rx={30} ry={42} fill="#4a7ab8" stroke={INK} strokeWidth={5} />
  <ellipse cx={-20} cy={-110} rx={22} ry={18} fill="#c8c0b0" /><path d="M-30,150 L-10,120 L10,160" fill="none" stroke={INK} strokeWidth={5} />
  <path d="M-66,-60 Q0,-140 66,-60" fill="none" stroke="#2a3a6a" strokeWidth={22} strokeLinecap="round" /></g>);
const Tenis = ({x, y, s = 1, rot = 0, f = 0, brilho = 0, flip = false}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})`}>
  {brilho > 0 && <ellipse cx={0} cy={40} rx={300} ry={90} fill="#ffd640" opacity={0.25 * brilho + 0.06 * Math.sin(f * 0.3)} />}
  <path d="M-230,40 L-220,-60 Q-200,-120 -120,-130 L-30,-130 Q0,-60 80,-50 Q200,-40 230,10 L230,40 Z" fill="#e0583a" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <path d="M-120,-130 L-30,-130 L-20,-60 L-110,-60 Z" fill="#f4f1ea" stroke={INK} strokeWidth={5} />
  {[-90, -60].map((yy) => <line key={yy} x1={-100} y1={yy} x2={-40} y2={yy - 10} stroke={INK} strokeWidth={6} />)}
  <rect x={-240} y={30} width={480} height={36} rx={14} fill="#f4f1ea" stroke={INK} strokeWidth={8} />
  {[[-160, AZUL], [-60, '#f0d79a'], [40, '#7dff9a'], [140, '#ff6a9a']].map(([xx, c]) => <circle key={xx} cx={xx} cy={48} r={12} fill={c} opacity={brilho} />)}
  <path d="M60,-30 l20,-14 M120,-20 l14,-18" stroke="#8a5a32" strokeWidth={6} strokeLinecap="round" />
</g>);
const Bilhete = ({x, y, s = 1, rot = 0, linhas = [], cor = '#fff6e2', size = 58}) => {
  const w = 780, h = 150 + linhas.length * size * 1.25;
  return (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={cor} stroke={INK} strokeWidth={9} />
    <rect x={-60} y={-h / 2 - 26} width={120} height={46} fill="#f4d67a" opacity={0.85} stroke={INK} strokeWidth={4} />
    {linhas.map((l, i) => <text key={i} x={0} y={-h / 2 + 100 + i * size * 1.25} textAnchor="middle" fontFamily="Archivo" fontStyle="italic" fontWeight={700} fontSize={size} fill="#2a3a6a">{l}</text>)}
  </g>);
};
/** cartaz de trabalho de escola (desenho dentro) */
const Cartaz = ({x, y, s = 1, rot = 0, children, titulo = ''}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-260} y={-200} width={520} height={400} rx={12} fill="#fff6e2" stroke={INK} strokeWidth={9} />
  <g>{children}</g>
  {titulo && <text x={0} y={-140} textAnchor="middle" fontFamily="Anton" fontSize={50} fill="#2a3a6a">{titulo}</text>}
</g>);
const DesMontanha = () => (<g><path d="M-220,170 L-60,-80 L40,40 L120,-110 L230,170 Z" fill="#7a8ab8" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-200,160 L-60,-60 L40,40 L120,-90" fill="none" stroke={CORAL} strokeWidth={10} strokeDasharray="14 12" /></g>);
const DesNeve = () => (<g><rect x={-230} y={60} width={460} height={110} fill="#e8f4ff" stroke={INK} strokeWidth={6} />
  {[-160, -40, 80, 180].map((xx) => <g key={xx}><line x1={xx - 18} y1={-60} x2={xx + 18} y2={-20} stroke="#8ab8e8" strokeWidth={6} /><line x1={xx + 18} y1={-60} x2={xx - 18} y2={-20} stroke="#8ab8e8" strokeWidth={6} /></g>)}
  <path d="M-200,110 L200,110" fill="none" stroke={LILAS} strokeWidth={10} strokeDasharray="14 12" /></g>);
const DesAviao = () => (<g><path d="M-200,40 L160,-20 Q220,-30 220,0 Q220,30 160,30 L-200,60 Z" fill="#f4f1ea" stroke={INK} strokeWidth={6} />
  <path d="M0,10 L-60,130 L10,130 L80,10 Z M-160,40 L-210,-40 L-170,-40 L-110,35 Z" fill="#5fb8ff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-230,150 Q-60,120 200,160" fill="none" stroke={AMAR} strokeWidth={10} strokeDasharray="14 12" /></g>);
const DesRisquinho = ({grande = false}) => (<g>
  <rect x={-220} y={-40} width={130} height={80} fill="#8ec3e8" stroke={INK} strokeWidth={6} /><rect x={-220} y={-60} width={40} height={30} fill="#ffffff" stroke={INK} strokeWidth={5} />
  <rect x={90} y={-30} width={140} height={70} rx={14} fill="#e0583a" stroke={INK} strokeWidth={6} />
  {grande ? <g><path d="M-160,50 Q-160,160 0,150 Q160,140 160,50" fill="none" stroke={AZUL} strokeWidth={26} strokeLinecap="round" opacity={0.9} />
    <path d="M-150,-60 Q0,-190 160,-40" fill="none" stroke={AZUL} strokeWidth={30} strokeLinecap="round" />
    <text x={0} y={-120} textAnchor="middle" fontFamily="Anton" fontSize={44} fill="#2a3a6a">MIL NOITES</text></g>
    : <line x1={-80} y1={0} x2={80} y2={0} stroke={AZUL} strokeWidth={10} strokeDasharray="12 10" />}
</g>);
const Geladeira = ({x, y, aberta = 0, f = 0}) => (<g transform={`translate(${x},${y})`}>
  <rect x={-220} y={-900} width={440} height={900} rx={30} fill="#f4f1ea" stroke={INK} strokeWidth={10} />
  <line x1={-220} y1={-560} x2={220} y2={-560} stroke={INK} strokeWidth={8} />
  {aberta > 0 ? <g><rect x={-200} y={-540} width={400} height={520} fill="#fff8d0" /><circle cx={0} cy={-300} r={300} fill="#fff6a0" opacity={0.3 + 0.05 * Math.sin(f * 0.4)} />
    {[-400, -220].map((yy) => <line key={yy} x1={-200} y1={yy} x2={200} y2={yy} stroke="#c8d4dc" strokeWidth={8} />)}
    <path d={`M-200,-560 L${-200 - 330 * aberta},-600 L${-200 - 330 * aberta},20 L-200,0 Z`} fill="#e8e6dc" stroke={INK} strokeWidth={9} /></g>
    : <rect x={150} y={-460} width={24} height={200} rx={10} fill="#c8d4dc" stroke={INK} strokeWidth={6} />}
  <rect x={150} y={-820} width={24} height={160} rx={10} fill="#c8d4dc" stroke={INK} strokeWidth={6} />
</g>);
const Armario = ({x, y, aberto = 0}) => (<g transform={`translate(${x},${y})`}>
  <rect x={-380} y={-1100} width={760} height={1100} fill="#8a5a32" stroke={INK} strokeWidth={10} />
  <rect x={-350} y={-1070} width={700} height={1040} fill="#3a2418" />
  <line x1={-330} y1={-900} x2={330} y2={-900} stroke="#c8a060" strokeWidth={12} />
  {[-260, -120, 40, 180].map((xx, i) => <path key={xx} d={`M${xx},-900 l-70,80 l0,360 l180,0 l0,-360 Z`} fill={['#4d79b3', '#e06a55', '#5aa36f', '#9b6bb5'][i]} stroke={INK} strokeWidth={6} />)}
  <rect x={-350} y={-200} width={700} height={20} fill="#6f4a2a" />
  <rect x={-380} y={-1100} width={380 * (1 - aberto)} height={1100} fill="#a8723f" stroke={INK} strokeWidth={9} />
  <rect x={380 * aberto} y={-1100} width={380 * (1 - aberto)} height={1100} fill="#a8723f" stroke={INK} strokeWidth={9} />
</g>);
const Coberta = ({x = 1860, y = 1380, w = 620, cor = '#f4b63f'}) => (<g><path d={`M${x - w / 2},${y - 40} Q${x},${y - 110} ${x + w / 2},${y - 40} L${x + w / 2},${y + 180} L${x - w / 2},${y + 180} Z`} fill={cor} stroke={INK} strokeWidth={9} />
  {[-1, 0, 1].map((k) => <line key={k} x1={x + k * 150} y1={y - 60} x2={x + k * 150} y2={y + 170} stroke={mul(cor, 0.85)} strokeWidth={10} />)}</g>);
const Trovao = ({f, x = 530, y = 640}) => (Math.sin(f * 0.7) > 0.6 ? <g><rect x={-300} y={-300} width={2800} height={2800} fill="#ffffff" opacity={0.25} />
  <path d={`M${x},${y - 250} l-60,160 l50,0 l-70,180 l130,-220 l-50,0 l50,-120 Z`} fill="#ffe86a" stroke={INK} strokeWidth={6} /></g> : null);
const Termometro = ({x, y}) => (<g transform={`translate(${x},${y}) rotate(-30)`}><rect x={-12} y={-90} width={24} height={110} rx={12} fill="#ffffff" stroke={INK} strokeWidth={5} /><circle cx={0} cy={30} r={22} fill="#ff3a3a" stroke={INK} strokeWidth={5} /><rect x={-5} y={-40} width={10} height={60} fill="#ff3a3a" /></g>);
const Lagrimas = ({x, y, f, de = 0}) => (f < de ? null : <g>{[0, 1].map((i) => { const t = ((f - de + i * 12) % 24) / 24; return <ellipse key={i} cx={x + (i ? 60 : -60)} cy={y + t * 80} rx={10} ry={16} fill="#8ec8ff" opacity={1 - t} />; })}</g>);

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, toda pegada brilha a noite inteira.
const s0 = (f) => {
  if (f < CAPA) return (<><Palco cam={[1104, 1300, 1.05 + 0.002 * f, 1.0, -2]} luz="noite_fab" desfoque={14}><Rua f={f} luz="noite" />
      <Trilha pts={[[100, 1650], [1104, 1700], [2100, 1620]]} cor={AZUL} s={0.8} /><Trilha pts={[[200, 1760], [2000, 1740]]} cor={CORAL} s={0.8} /></Palco>
    <CL f={f} expr="preocupado" look={0.3} s={0.8 + 0.0014 * f} lagrima={0.5} />
    <Texto f={f} linhas={['NESTA CIDADE,', 'TODA PEGADA', '*BRILHA*']} y={110} size={92} stagger={0} de={-8} /></>);
  const br = wt(0, 'brilha') - 4;
  return (<Palco cam={[lerp(900, 1250, smooth(ramp(f, CAPA, CAPA + 60))), 1350, zoom(f - CAPA, 1.3) + 0.1 * pulse(f, br, 10), 1.1]} luz="noite_fab"><Rua f={f} luz="noite" />
    <Trilha pts={[[0, 1700], [2208, 1650]]} cor={CORAL} s={0.7} />
    <Pessoa f={f} x={lerp(600, 1100, ramp(f, CAPA, 90))} y={1780} h={ADU} {...GENTE[2]} seed={31} walk={0.7} expr="sorriso" look={0.6} />
    <Trilha pts={[[0, 1760], [lerp(600, 1100, ramp(f, CAPA, 90)) - 80, 1770]]} cor={AMAR} s={0.7} />
    <Pessoa f={f} x={1700} y={1700} h={KID} {...GENTE[4]} seed={62} gesto="aponta" expr="curioso" look={-0.6} flip />
    <Selo f={f} t="A NOITE INTEIRA" y={360} de={wt(0, 'noite') - 3} size={84} cor="#3e6fb8" /></Palco>);
};
// 1: E o Lipe tinha um problema: As pegadas do meu pai não vão pra lugar nenhum! Até as do cachorro já foram na praia!
const s1 = (f) => {
  const as = wt(1, 'As') - 4, at = wt(1, 'Ate') - 4, B = boca(1, f, 'As', 'praia');
  if (f < as) return (<><Desf f={f} luz="noite_fab"><Sala f={f} luz="noite" /></Desf><CL f={f} expr="bravo" look={0.3} /><Selo f={f} t="O PROBLEMA" y={360} de={wt(1, 'problema') - 4} size={84} cor="#e0583a" /></>);
  if (f < at) return (<><Palco cam={[1250, 1300, zoom(f - as, 1.15) + 0.08 * pulse(f, wt(1, 'nenhum') - 2, 10), 1.05, kick(f, wt(1, 'nenhum'), 0.6)]} luz="noite_fab"><Sala f={f} luz="noite" />
      <Trilha pts={[[1250, 1700], [1600, 1690]]} cor={AZUL} s={0.7} />
      <PaiP f={f} x={1600} y={1330 + 0.28 * ADU} gesto="segura" expr="sorriso" look={-0.3} /><SofaFrente />
      <Lipe f={f} x={880} y={1760} gesto="aponta" expr="bravo" look={0.6} boca={B} /></Palco>
    <Balao f={f} t="As pegadas do meu pai não vão pra lugar nenhum!" x={540} y={470} de={as + 2} size={56} /></>);
  return (<Palco cam={[1104, 1350, zoom(f - at, 1.3), 1.1, kick(f, wt(1, 'praia'), 0.6)]} luz="tarde"><Praia f={f} luz="tarde" />
    <Trilha pts={[[0, 1760], [700, 1700], [1050, 1740]]} cor={LARANJA} s={0.6} pe="pata" passo={70} />
    <Cachorro f={f} x={lerp(900, 1150, ramp(f, at, at + 40))} y={1740} h={480} andando={f < at + 40} />
    <circle cx={lerp(900, 1150, ramp(f, at, at + 40)) + 110} cy={1460} r={40} fill="#ff6a9a" stroke={INK} strokeWidth={6} opacity={0} />
    <TextoPalco f={f} t="ATÉ O CACHORRO!" x={1104} y={850} de={wt(1, 'cachorro') - 3} size={78} rot={-5} cor={AMAR} /></Palco>);
};
// 2: De noite, a rua vira um mapa de luz. Dá pra ver por onde cada um andou.
const s2 = (f) => {
  const da = wt(2, 'Da') - 4;
  if (f < da) return (<Palco cam={[1104, 1104, zoom(f, 1.15), 1.0, 3 * Math.sin(f * 0.03)]} luz="noite_fab"><MapaCidade f={f} de={0} />
    <Selo f={f} t="MAPA DE LUZ" y={360} de={wt(2, 'mapa') - 3} size={92} cor="#3e6fb8" /></Palco>);
  return (<Palco cam={[lerp(1104, 1250, smooth(ramp(f, da, da + 60))), 1400, zoom(f - da, 1.5), 1.25]} luz="noite_fab"><Rua f={f} luz="noite" />
    <Trilha pts={[[0, 1640], [800, 1660], [1500, 1600], [2208, 1640]]} cor={LILAS} s={0.6} />
    <Trilha pts={[[0, 1760], [2208, 1720]]} cor={CORAL} s={0.6} />
    <Trilha pts={[[300, 1900], [1200, 1980], [2208, 1900]]} cor={AMAR} s={0.6} />
    <Lipe f={f} x={1250} y={1790} gesto="up" expr="sorriso" look={0} />
    <Brilho x={1000} y={1600} r={40} /><Brilho x={1600} y={1700} r={30} /></Palco>);
};
// 3: As pegadas da mãe vão até o trabalho. As da vó vão até a feira, e dão três voltas na barraca do pastel.
const s3 = (f) => {
  const a2 = wt(3, 'As', 1) - 4, tr = wt(3, 'tres') - 4;
  if (f < a2) return (<Palco cam={[1104, 1300, zoom(f, 1.35), 1.15]} luz="noite_fab"><Rua f={f} luz="noite" scroll={f * 8} />
    <Trilha pts={[[-100, 1780], [1020, 1790]]} cor={CORAL} s={0.7} />
    <Mae f={f} x={1104} y={1790} walk={0.7} gesto="segura" expr="sorriso" look={0.5} />
    <rect x={1160} y={1300} width={170} height={130} rx={12} fill="#5a3a2a" stroke={INK} strokeWidth={7} />
    <Selo f={f} t="MÃE: ATÉ O TRABALHO" y={360} de={a2 - 30} size={74} cor="#e06a55" /></Palco>);
  const ang = (f - a2) * 0.09;
  const vx = 1104 + Math.cos(ang) * 620, vy = 1790 + Math.sin(ang) * 120;
  return (<Palco cam={[1104, 1300, zoom(f - a2, 1.25) + 0.08 * pulse(f, wt(3, 'pastel') - 2, 10), 1.05]} luz="noite_fab"><Rua f={f} luz="noite" />
    <Trilha pts={Array.from({length: 40}, (_, i) => [1104 + Math.cos(i * 0.5) * 620, 1790 + Math.sin(i * 0.5) * 120])} cor={LILAS} s={0.55} passo={80} camadas={f > tr ? 2 : 1} seed="vo" />
    {Math.sin(ang) < 0 && <Vo f={f} x={vx} y={vy} walk={0.8} gesto="segura" expr="sorriso" look={0.4} flip={Math.cos(ang) > 0} />}
    <Barraca x={1104} y={1770} f={f} />
    {Math.sin(ang) >= 0 && <Vo f={f} x={vx} y={vy} walk={0.8} gesto="segura" expr="sorriso" look={0.4} flip={Math.cos(ang) > 0} />}
    <TextoPalco f={f} t="3 VOLTAS!" x={1104} y={780} de={tr} size={92} rot={-5} cor={LILAS} /></Palco>);
};
// 4: Já as do pai do Lipe? Da cama até a cozinha. Da cozinha até o sofá. E só.
const s4 = (f) => {
  const d1 = wt(4, 'Da') - 4, d2 = wt(4, 'Da', 1) - 4, so = wt(4, 'so') - 4;
  if (f < d1) return (<><Desf f={f} luz="noite_fab"><Rua f={f} luz="noite" /></Desf><CL f={f} expr="desconfiado" look={0.5} /><Selo f={f} t="E O PAI?" y={330} de={4} size={90} cor="#3e6fb8" /></>);
  if (f < d2) return (<Palco cam={[lerp(300, 1050, ramp(f, d1, d2)) + 150, 1300, zoom(f - d1, 1.35), 1.15]} luz="noite_fab"><Cozinha f={f} luz="noite" />
    <Trilha pts={[[200, 1700], [lerp(300, 1050, ramp(f, d1, d2)) - 60, 1720]]} cor={AZUL} s={0.7} />
    <PaiP f={f} x={lerp(300, 1050, ramp(f, d1, d2))} y={1720} walk={0.6} gesto="segura" expr="sorriso" look={0.5} />
    <circle cx={lerp(300, 1050, ramp(f, d1, d2)) + 110} cy={1330} r={40} fill="#ffffff" stroke={INK} strokeWidth={6} /></Palco>);
  return (<><Palco cam={[1250, 1200, zoom(f - d2, 1.1), 1.0, kick(f, so, 0.6)]} luz="noite_fab"><Sala f={f} luz="noite" />
      <Trilha pts={[[600, 1720], [1200, 1700]]} cor={AZUL} s={0.7} />
      <PaiP f={f} x={f < so ? lerp(900, 1400, ramp(f, d2, so)) : 1400} y={f < so ? 1720 : 1330 + 0.28 * ADU} walk={f < so ? 0.6 : 0} gesto={f < so ? 'segura' : 'ombros'} expr="sorriso" look={0} />
      {f >= so && <SofaFrente />}<Pufe f={f} x={1400} y={1610} de={so} /></Palco>
    <Selo f={f} t="E SÓ." y={290} de={so + 2} size={110} cor="#5a6a7a" /></>);
};
// 5: E o Lipe morria de vergonha: Meu pai é o homem mais parado da cidade.
const s5 = (f) => {
  const me = wt(5, 'Meu') - 4, B = boca(5, f, 'Meu', 'cidade');
  if (f < me + 20) return (<Palco cam={[1100, 1300, zoom(f, 1.2), 1.05]} luz="vivo"><Sala f={f} />
    <Pai f={f} x={1420} y={1330 + 0.28 * ADU} gesto="segura" expr="sorriso" look={-0.3} /><SofaFrente />
    <Lipe f={f} x={820} y={1760} gesto="cabeca" expr="preocupado" look={0.6} boca={B} />
    <rect x={430} y={1130} width={560} height={400} fill="#ff3a3a" opacity={0} /></Palco>);
  return (<><Desf f={f} de={me + 20}><Sala f={f} /></Desf><CL f={f} expr="bravo" look={0.2} boca={B} />
    <Selo f={f} t="O HOMEM MAIS PARADO" y={300} de={wt(5, 'homem') - 3} size={70} cor="#c8322a" /></>);
};
// 6: Só que tinha uma coisa estranha. Toda manhã, o chão na porta do quarto do Lipe brilhava igual um tapete.
const s6 = (f) => {
  const to = wt(6, 'Toda') - 4, ta = wt(6, 'tapete') - 4;
  if (f < to) return (<><Desf f={f}><Corredor f={f} luz="dia" /></Desf><CL f={f} expr="curioso" look={0.6} /><Selo f={f} t="COISA ESTRANHA..." y={330} de={wt(6, 'estranha') - 3} size={80} cor="#7a5ab0" /></>);
  return (<Palco cam={[lerp(1550, 1750, smooth(ramp(f, to, ta))), 1400, zoom(f - to, 1.5) + 0.1 * pulse(f, ta, 12), 1.25]} luz="vivo"><Corredor f={f} luz="dia" lipeAberta={0.8} />
    <Tapete x={1800} y={1660} f={f} rx={300} />
    <LipeP f={f} x={1800} y={1700} gesto={f < ta ? 'segura' : 'up'} expr={f < ta ? 'curioso' : 'choque'} look={0} />
    <TextoPalco f={f} t="UÉ?" x={1500} y={900} de={ta} size={110} rot={-6} cor={AZUL} /></Palco>);
};
// 7: E o pai acordava sempre cansado, de chinelo gasto, como quem andou a noite toda.
const s7 = (f) => {
  const ch = wt(7, 'chinelo') - 4;
  if (f < ch) return (<Palco cam={[1150, 1250, zoom(f, 1.7), 1.4]} luz="vivo"><Cozinha f={f} />
    <PaiP f={f} x={1150} y={1720} gesto="cabeca" expr="neutro" look={0} boca={0.4 + 0.4 * Math.sin(f * 0.15)} tilt={4 * Math.sin(f * 0.1)} />
    <TextoPalco f={f} t="AAAHHH..." x={1400} y={820} de={6} size={90} rot={6} cor="#ffffff" /></Palco>);
  return (<Palco cam={[1104, 1104, zoom(f - ch, 1.2), 1.0]} luz="vivo"><Cozinha f={f} /><rect x={-300} y={-300} width={2800} height={2800} fill="#b98a58" opacity={0.75} />
    <Chinelo x={900} y={1104} s={2.3} rot={-10} /><Chinelo x={1350} y={1104} s={2.3} rot={8} />
    <Selo f={f} t="CHINELO GASTO" y={360} de={ch + 2} size={84} cor="#4a7ab8" /></Palco>);
};
// 8: Até que a professora passou um trabalho: o mapa de pegadas da família.
const Professora = (p) => <Pessoa h={ADU} seed={44} {...GENTE[1]} {...p} />;
const s8 = (f) => (<Palco cam={[1200, lerp(1000, 1150, smooth(ramp(f, 0, 90))), zoom(f, 1.12), 1.0]} luz="vivo"><SalaAula f={f} />
  <rect x={590} y={410} width={1040} height={560} fill="#2f6a4a" stroke={INK} strokeWidth={6} />
  <text x={1110} y={600} textAnchor="middle" fontFamily="Comic" fontSize={92} fill="#f0f0e6" opacity={ramp(f, wt(8, 'mapa') - 6, wt(8, 'mapa'))}>MAPA DE PEGADAS</text>
  <text x={1110} y={760} textAnchor="middle" fontFamily="Comic" fontSize={92} fill="#f0f0e6" opacity={ramp(f, wt(8, 'familia') - 6, wt(8, 'familia'))}>DA FAMÍLIA</text>
  <Professora f={f} x={1640} y={1720} gesto="aponta" expr="sorriso" look={-0.6} flip boca={fala(f, 0.5)} />
  {CARTEIRAS.map((x, i) => (i === 1 ? <Lipe key={x} f={f} x={x} y={1300 + 0.28 * KID + 100} gesto="up" expr="curioso" look={0.6} /> :
    <Pessoa key={x} f={f} x={x} y={1300 + 0.28 * KID + 100} h={KID} {...GENTE[(i + 2) % 5]} seed={50 + i} expr="sorriso" look={0.6} />))}
  <CarteirasFrente /></Palco>);
// 9: Os colegas mostraram pegada na montanha, pegada na neve, pegada no avião.
const s9 = (f) => {
  const mo = wt(9, 'montanha') - 6, ne = wt(9, 'neve') - 6, av = wt(9, 'aviao') - 6;
  const plano = f < ne ? 0 : f < av ? 1 : 2;
  const kidc = GENTE[[2, 3, 4][plano]];
  return (<Palco cam={[1104, 1300, zoom(f - [0, ne, av][plano], 1.45) + 0.08 * pulse(f, [mo, ne, av][plano] + 4, 10), 1.3, kick(f, [ne, av][plano - 1] || -99, 0.6)]} luz="vivo"><SalaAula f={f} />
    <Pessoa f={f} x={940} y={1760} h={KID} {...kidc} seed={70 + plano} gesto="segura" expr="sorriso" look={0} boca={fala(f, 0.4)} />
    <Cartaz x={1320} y={lerp(1620, 1450, easeOut(ramp(f, [mo, ne, av][plano], [mo, ne, av][plano] + 8)))} s={0.85} rot={4}>{[<DesMontanha key="m" />, <DesNeve key="n" />, <DesAviao key="a" />][plano]}</Cartaz>
    <TextoPalco f={f} t={['MONTANHA!', 'NEVE!', 'AVIÃO!'][plano]} x={1104} y={760} de={[mo, ne, av][plano] + 4} size={80} rot={-4} cor={[CORAL, LILAS, AMAR][plano]} /></Palco>);
};
// 10: O Lipe mostrou a dele. Um risquinho da cama até o sofá. A sala inteira riu.
const s10 = (f) => {
  const um = wt(10, 'Um') - 4, a = wt(10, 'A', 1) - 4, ri = wt(10, 'riu') - 3;
  if (f < um) return (<Palco cam={[1104, 1250, zoom(f, 1.55), 1.3]} luz="vivo"><SalaAula f={f} />
    <Lipe f={f} x={1104} y={1760} gesto="segura" expr="preocupado" look={0} />
    <Cartaz x={1104} y={1470} s={0.9}><DesRisquinho /></Cartaz></Palco>);
  if (f < a) return (<Palco cam={[1104, 1440, zoom(f - um, 2.6), 2.2]} luz="vivo"><SalaAula f={f} />
    <Lipe f={f} x={1104} y={1760} gesto="segura" expr="preocupado" look={0} /><Cartaz x={1104} y={1470} s={0.9}><DesRisquinho /></Cartaz>
    <Selo f={f} t="UM RISQUINHO" y={360} de={um + 2} size={90} cor="#5a6a7a" /></Palco>);
  return (<Palco cam={[1104, 1250, zoom(f - a, 1.3), 1.1, kick(f, ri, 0.8)]} luz="vivo"><SalaAula f={f} />
    {CARTEIRAS.map((x, i) => <Pessoa key={x} f={f} x={x} y={1300 + 0.28 * KID + 100 - Math.abs(Math.sin(f * 0.5 + i)) * 20} h={KID} {...GENTE[(i + 1) % 5]} seed={80 + i} gesto={f > ri ? 'maos_peito' : null} expr="sorriso" look={0.3} boca={f > ri ? fala(f + i * 3, 0.7) : 0} tilt={f > ri ? 8 * Math.sin(f * 0.5 + i) : null} />)}
    <CarteirasFrente />
    <TextoPalco f={f} t="HAHAHA!" x={1104} y={720} de={ri} size={140} rot={-4} cor={AMAR} /></Palco>);
};
// 11: Em casa, ele jogou o mapa no chão: Pai, você nunca vai a lugar nenhum!
const s11 = (f) => {
  const pa = wt(11, 'Pai') - 4, ch = wt(11, 'chao') - 3, B = boca(11, f, 'Pai', 'nenhum');
  if (f < pa + 8) return (<Palco cam={[1180, 1300, zoom(f, 1.15), 1.0, kick(f, ch, 0.8)]} luz="tarde"><Sala f={f} luz="tarde" />
    <Pai f={f} x={1500} y={1330 + 0.28 * ADU} gesto="segura" expr="curioso" look={-0.4} /><SofaFrente />
    <Lipe f={f} x={860} y={1760} gesto={f < ch ? 'up' : 'aponta'} expr="bravo" look={0.6} lagrima={0.4} />
    <g transform={`translate(${lerp(840, 1100, ramp(f, ch - 8, ch))},${lerp(1250, 1760, easeOut(ramp(f, ch - 8, ch)))}) rotate(${lerp(0, 160, ramp(f, ch - 8, ch))}) scale(0.5)`}><Cartaz x={0} y={0}><DesRisquinho /></Cartaz></g></Palco>);
  return (<><Desf f={f} de={pa + 8} luz="tarde"><Sala f={f} luz="tarde" /></Desf><CL f={f} expr="bravo" look={0.2} boca={B} lagrima={0.5} />
    <Balao f={f} t="Pai, você nunca vai a lugar nenhum!" x={540} y={420} de={pa + 8} size={60} /></>);
};
// 12: O pai pegou o mapa, dobrou com cuidado e só disse: Tá bom, filho.
const s12 = (f) => {
  const ta = wt(12, 'Ta') - 4, B = boca(12, f, 'Ta', 'filho'), dob = ramp(f, wt(12, 'dobrou') - 4, wt(12, 'cuidado'));
  if (f < ta) return (<Palco cam={[1250, 1180, zoom(f, 1.5), 1.25]} luz="tarde"><Sala f={f} luz="tarde" />
    <Pai f={f} x={1250} y={1330 + 0.28 * ADU} gesto="segura" expr="preocupado" look={0} /><SofaFrente />
    <g transform={`translate(1250,1330) scale(${0.45 * (1 - 0.5 * dob)},0.45)`}><Cartaz x={0} y={0}><DesRisquinho /></Cartaz></g></Palco>);
  return (<><Desf f={f} de={ta} luz="tarde"><Sala f={f} luz="tarde" /></Desf><CP f={f} expr="preocupado" look={0.2} boca={B} lagrima={0.3} />
    <Balao f={f} t="Tá bom, filho." x={540} y={420} de={ta} size={64} /></>);
};
// 13: Naquela noite, o Lipe acordou com sede. E, no escuro, viu o chão do corredor.
const s13 = (f) => {
  const e = wt(13, 'E') - 4, ch = wt(13, 'chao') - 4;
  if (f < e) return (<Palco cam={[1700, 1300, zoom(f, 1.5), 1.25]} luz="noite_fab"><Quarto f={f} luz="noite" />
    <LipeP f={f} x={1860} y={1390 + 0.28 * KID - 60} gesto={f < 30 ? null : 'cabeca'} expr={f < 20 ? 'neutro' : 'curioso'} look={-0.5} /><Coberta x={1860} y={1420} w={560} cor="#8ec3e8" />
    <Selo f={f} t="COM SEDE..." y={360} de={wt(13, 'sede') - 3} size={84} cor="#3e6fb8" /></Palco>);
  return (<Palco cam={[lerp(1800, 1300, smooth(ramp(f, e, ch + 20))), 1400, zoom(f - e, 1.35), 1.15]} luz="noite_fab"><Corredor f={f} luz="noite" lipeAberta={0.9} />
    <Trilha pts={TRILHA_CORR} cor={AZUL} s={0.7} op={0.5 * ramp(f, ch, ch + 20)} />
    <LipeP f={f} x={lerp(1800, 1600, ramp(f, e, ch))} y={1700} walk={f < ch ? 0.5 : 0} gesto={f < ch ? null : 'maos_peito'} expr="curioso" look={-0.6} flip /></Palco>);
};
// 14: Era uma trilha grossa, de mil pegadas, uma em cima da outra. Da cama do pai até a porta dele.
const s14 = (f) => {
  const da = wt(14, 'Da', 1) - 4, mi = wt(14, 'mil') - 4;
  if (f < da) return (<Palco cam={[1104, 1620, zoom(f, 1.6) + 0.1 * pulse(f, mi, 12), 1.3]} luz="noite_fab"><Corredor f={f} luz="noite" lipeAberta={0.9} />
    <Trilha pts={TRILHA_CORR} cor={AZUL} s={0.75} camadas={1 + Math.floor(4 * ramp(f, mi - 10, mi + 20))} seed="mil" />
    <Poeira f={f} x={1104} y={1650} de={mi} r={700} cor={AZUL} />
    <TextoPalco f={f} t="MIL PEGADAS" x={1104} y={1300} de={mi + 2} size={78} rot={-4} cor={AZUL} /></Palco>);
  if (f < wt(14, 'porta') - 4) return (<Palco cam={[lerp(420, 1800, smooth(ramp(f, da, wt(14, 'porta') - 4))), 1400, zoom(f - da, 1.45), 1.2]} luz="noite_fab"><Corredor f={f} luz="noite" lipeAberta={0.9} />
    <Trilha pts={TRILHA_CORR} cor={AZUL} s={0.75} camadas={5} seed="mil" />
    <LipeP f={f} x={1800} y={1720} gesto="maos_peito" expr="choque" look={-0.6} flip /></Palco>);
  return (<><Desf f={f} de={wt(14, 'porta') - 4} luz="noite_fab"><Corredor f={f} luz="noite" lipeAberta={0.9} /><Trilha pts={TRILHA_CORR} cor={AZUL} s={0.75} camadas={5} seed="mil" /></Desf>
    <CLP f={f} expr="choque" look={0} shake={0.4} /><Selo f={f} t="ATÉ A PORTA DELE" y={330} de={wt(14, 'porta') - 2} size={80} cor="#3e6fb8" /></>);
};
// 15: A noite da febre. A noite do trovão. A noite do pesadelo.
const Lembra = ({f, tipo}) => (<Palco cam={[1720, 1250, zoom(f, 1.35), 1.15]} luz="tarde"><Quarto f={f} luz="noite" /><Sepia op={0.25} />
  <Trilha pts={[[600, 1720], [1400, 1700]]} cor={AZUL} s={0.7} />
  <LipeP f={f} x={1860} y={1390 + 0.28 * KID - 60} gesto={tipo === 'trovao' ? 'abraco' : 'maos_peito'} expr={tipo === 'febre' ? 'preocupado' : 'medo'} look={-0.5} lagrima={tipo === 'pesadelo' ? 0.8 : 0} />
  <Coberta x={1860} y={1420} w={560} cor="#8ec3e8" />
  {tipo === 'febre' && <g><rect x={1790} y={1040} width={150} height={50} rx={14} fill="#ffffff" stroke={INK} strokeWidth={6} /><Termometro x={1990} y={1220} /></g>}
  {tipo === 'trovao' && <Trovao f={f} />}
  <PaiP f={f} x={1500} y={1720} gesto={tipo === 'febre' ? 'segura' : tipo === 'trovao' ? 'abraco' : 'acena'} expr="preocupado" look={0.6} />
</Palco>);
const s15 = (f) => {
  const n2 = wt(15, 'A', 1) - 4, n3 = wt(15, 'A', 2) - 4;
  const tipo = f < n2 ? 'febre' : f < n3 ? 'trovao' : 'pesadelo', de = [0, n2, n3][f < n2 ? 0 : f < n3 ? 1 : 2];
  return (<><Lembra f={f - de} tipo={tipo} /><Selo f={f} t={['A NOITE DA FEBRE', 'A NOITE DO TROVÃO', 'A NOITE DO PESADELO'][f < n2 ? 0 : f < n3 ? 1 : 2]} y={360} de={de + 1} size={80} cor="#7a5ab0" /></>);
};
// 16: O pai nunca ficou parado. Ele andava a noite inteira. Só que sempre pro mesmo lugar.
const s16 = (f) => {
  const el = wt(16, 'Ele') - 4, so = wt(16, 'So') - 4;
  if (f < el) return (<><Desf f={f} luz="noite_fab"><Corredor f={f} luz="noite" /></Desf><CLP f={f} expr="curioso" look={-0.4} lagrima={0.4} /><Selo f={f} t="NUNCA FICOU PARADO" y={330} de={wt(16, 'nunca') - 3} size={76} cor="#3e6fb8" /></>);
  if (f < so) { const px = lerp(500, 1650, ramp(f, el, so));
    return (<Palco cam={[lerp(800, 1400, ramp(f, el, so)), 1350, zoom(f - el, 1.35), 1.15]} luz="noite_fab"><Corredor f={f} luz="noite" />
      <Trilha pts={TRILHA_CORR} cor={AZUL} s={0.75} camadas={3} seed="mil" />
      <g opacity={0.75}><PaiP f={f} x={px} y={1700} walk={0.6} gesto="segura" expr="preocupado" look={0.5} /></g>
      <Selo f={f} t="A NOITE INTEIRA" y={360} de={el + 2} size={84} cor="#3e6fb8" /></Palco>); }
  return (<Palco cam={[1750, 1300, zoom(f - so, 1.6), 1.35]} luz="noite_fab"><Corredor f={f} luz="noite" lipeAberta={0.5} />
    <Trilha pts={TRILHA_CORR} cor={AZUL} s={0.75} camadas={5} seed="mil" /><Tapete x={1800} y={1660} f={f} rx={300} />
    <g opacity={0.8}><PaiP f={f} x={1620} y={1700} gesto="maos_peito" expr="sorriso" look={0.6} /></g>
    <Selo f={f} t="SEMPRE PRO MESMO LUGAR" y={360} de={wt(16, 'mesmo') - 3} size={70} cor="#3e6fb8" /></Palco>);
};
// 17: No fundo do armário, o Lipe achou um par de tênis velhos. Com pegadas antigas.
const s17 = (f) => {
  const te = wt(17, 'tenis') - 4, co = wt(17, 'Com') - 4;
  if (f < co) return (<Palco cam={[1104, 1350, zoom(f, 1.4), 1.2]} luz="noite_fab"><Quarto f={f} luz="noite" />
    <Armario x={980} y={1560} aberto={ramp(f, 4, 20)} />
    <LipeP f={f} x={1480} y={1720} gesto={f < te ? 'segura' : 'up'} expr={f < te ? 'curioso' : 'choque'} look={-0.6} flip />
    {f >= te && <Tenis x={lerp(1000, 1250, ramp(f, te, te + 10))} y={lerp(1500, 1200, easeOut(ramp(f, te, te + 10)))} s={0.9} f={f} brilho={0.5} />}
    <Selo f={f} t="TÊNIS VELHOS" y={360} de={te + 2} size={90} cor="#e0583a" /></Palco>);
  return (<Palco cam={[1104, 1150, zoom(f - co, 1.2), 1.0]} luz="noite_fab"><Quarto f={f} luz="noite" /><Escuro op={0.5} />
    <Tenis x={1104} y={1050} s={2.6} rot={-6} f={f} brilho={1} />
    <Poeira f={f} x={1104} y={1150} de={co} r={600} />
    <Selo f={f} t="PEGADAS ANTIGAS" y={360} de={co + 2} size={84} cor="#7a5ab0" /></Palco>);
};
// 18: Pegada na montanha. Na praia. No palco de um show. O pai já tinha ido longe. Muito longe.
const s18 = (f) => {
  const pr = wt(18, 'praia') - 5, pa = wt(18, 'palco') - 5, o = wt(18, 'O') - 4, mu = wt(18, 'Muito') - 4;
  if (f < pr) return (<Palco cam={[1000, 1350, zoom(f, 1.35), 1.15]} luz="tarde"><Montanha f={f} luz="dia" /><Sepia op={0.2} />
    <Trilha pts={[[200, 1760], [700, 1720], [1000, 1700]]} cor={CORAL} s={0.6} f={f} de={0} vel={3} />
    <Pai f={f} x={1050} y={1700} walk={0.7} gesto="acena" expr="sorriso" look={0.5} /></Palco>);
  if (f < pa) return (<Palco cam={[1104, 1350, zoom(f - pr, 1.35), 1.15]} luz="tarde"><Praia f={f} luz="dia" /><Sepia op={0.2} />
    <Trilha pts={[[100, 1800], [900, 1780]]} cor="#f0d79a" s={0.6} f={f} de={pr} vel={3} />
    <Pai f={f} x={lerp(900, 1200, ramp(f, pr, pa))} y={1790} walk={0.7} gesto="comemora" expr="sorriso" look={0.5} /></Palco>);
  if (f < o) return (<Palco cam={[1104, 1250, zoom(f - pa, 1.45), 1.2]} luz="tarde"><Show f={f} /><Sepia op={0.15} />
    <Pai f={f} x={1104} y={1580} gesto="segura" expr="sorriso" look={0} boca={fala(f, 0.7)} tilt={5 * Math.sin(f * 0.4)} /><Violao x={1104} y={1230} s={1.2} />
    <Trilha pts={[[500, 1620], [1000, 1610]]} cor="#ff6a9a" s={0.6} /><Foco x={1104} y={1200} r={420} k={0.8} /></Palco>);
  if (f < mu) return (<Palco cam={[1104, 1104, zoom(f - o, 1.0), 1.0]} luz="tarde"><MapaCidade f={f + 200} de={0} />
    <path d={`M300,1900 Q900,${1500 - 300 * ramp(f, o, mu)} 1104,1100 T1900,200`} fill="none" stroke={AZUL} strokeWidth={24} strokeDasharray="30 26" strokeLinecap="round" />
    <Selo f={f} t="LONGE" y={360} de={wt(18, 'longe') - 3} size={110} cor="#3e6fb8" /></Palco>);
  return (<><Desf f={f} de={mu} luz="noite_fab"><Quarto f={f} luz="noite" /></Desf><CLP f={f} expr="choque" look={0} shake={0.3} />
    <Selo f={f} t="MUITO LONGE" y={330} de={mu + 2} size={90} cor="#3e6fb8" /></>);
};
// 19: Dentro do tênis, um bilhete: Guardei no dia em que o Lipe nasceu. Agora o meu caminho é outro.
const s19 = (f) => {
  const gu = wt(19, 'Guardei') - 4, ag = wt(19, 'Agora') - 4;
  return (<Palco cam={[1104, 1104, zoom(f, 1.15), 1.0]} luz="noite_fab"><Quarto f={f} luz="noite" /><Escuro op={0.5} />
    <Tenis x={1104} y={1600} s={1.6} f={f} brilho={0.6} />
    <Bilhete x={1104} y={lerp(1400, 1020, easeOut(ramp(f, 0, 18)))} s={0.95} rot={-3} size={54}
      linhas={f < gu ? ['...'] : f < ag ? ['GUARDEI NO DIA', 'EM QUE O LIPE', 'NASCEU.'] : ['GUARDEI NO DIA EM', 'QUE O LIPE NASCEU.', 'AGORA O MEU', 'CAMINHO É OUTRO.']} />
    <Poeira f={f} x={1104} y={1000} de={gu} r={560} /></Palco>);
};
// 20: O pai não parou de andar. Ele só escolheu pra onde ir. E escolheu o Lipe.
const s20 = (f) => {
  const el = wt(20, 'Ele') - 4, e = wt(20, 'E') - 4;
  if (f < el) return (<Palco cam={[1104, 1450, zoom(f, 1.25), 1.05]} luz="noite_fab"><Corredor f={f} luz="noite" />
    <Trilha pts={TRILHA_CORR} cor={AZUL} s={0.75} camadas={5} seed="mil" /><Poeira f={f} x={1104} y={1650} de={0} r={800} cor={AZUL} /></Palco>);
  if (f < e) return (<Palco cam={[1750, 1300, zoom(f - el, 1.45), 1.2]} luz="noite_fab"><Quarto f={f} luz="noite" />
    <LipeP f={f} x={1860} y={1390 + 0.28 * KID - 60} expr="neutro" look={-0.3} blink={1} /><Coberta x={1860} y={1420 + 20 * ramp(f, el, el + 30)} w={560} cor="#8ec3e8" />
    <PaiP f={f} x={1420} y={1720} gesto="segura" expr="sorriso" look={0.6} /><Tapete x={1420} y={1720} f={f} rx={220} /></Palco>);
  return (<><Desf f={f} de={e} luz="tarde"><Quarto f={f} luz="noite" /></Desf><CP f={f} expr="sorriso" look={0.3} lagrima={0.4} />
    <Selo f={f} t="ESCOLHEU O LIPE" y={330} de={wt(20, 'escolheu', 1) - 3} size={90} cor="#3e6fb8" /></>);
};
// 21: No sábado, o Lipe entregou os tênis pro pai: Agora é a sua vez. Me leva na montanha?
const s21 = (f) => {
  const ag = wt(21, 'Agora') - 4, me = wt(21, 'Me') - 4, B = boca(21, f, 'Agora', 'montanha');
  if (f < me) return (<><Palco cam={[1250, 1300, zoom(f, 1.2), 1.05]} luz="vivo"><Sala f={f} />
      <Pai f={f} x={1500} y={1330 + 0.28 * ADU} gesto={f < ag + 10 ? 'segura' : 'maos_peito'} expr={f < ag + 10 ? 'curioso' : 'sorriso'} look={-0.4} lagrima={f > ag + 10 ? 0.4 : 0} /><SofaFrente />
      <Lipe f={f} x={950} y={1760} gesto="segura" expr="sorriso" look={0.6} boca={B} />
      <Tenis x={lerp(1060, 1380, ramp(f, ag, ag + 14))} y={1420} s={0.55} f={f} brilho={0.5} /></Palco>
    <Balao f={f} t="Agora é a sua vez." x={540} y={470} de={ag} size={62} /></>);
  return (<><Desf f={f} de={me}><Sala f={f} /></Desf><CL f={f} expr="sorriso" look={0.3} boca={B} />
    <Balao f={f} t="Me leva na montanha?" x={540} y={420} de={me} size={64} /></>);
};
// 22: E lá no alto, de noite, brilhava uma trilha nova. Uma pegada grande. E uma pequenininha do lado.
const s22 = (f) => {
  const um = wt(22, 'Uma', 1) - 4, pq = wt(22, 'pequenininha') - 4;
  if (f < um) return (<Palco cam={[lerp(1000, 1400, smooth(ramp(f, 0, um))), 1250, zoom(f, 1.15), 1.0]} luz="noite_fab"><Montanha f={f} luz="noite" />
    <Trilha pts={[[0, 1760], [800, 1660], [lerp(900, 1300, ramp(f, 0, um)) - 60, 1640]]} cor={AZUL} s={0.7} />
    <Trilha pts={[[0, 1830], [800, 1730], [lerp(900, 1300, ramp(f, 0, um)) - 60, 1720]]} cor={AMAR} s={0.5} />
    <Pai f={f} x={lerp(900, 1300, ramp(f, 0, um))} y={1640} walk={0.6} gesto="abraco" expr="sorriso" look={0.5} />
    <Lipe f={f} x={lerp(900, 1300, ramp(f, 0, um)) + 280} y={1720} walk={0.6} gesto="acena" expr="sorriso" look={0.3} /></Palco>);
  return (<Palco cam={[1104, 1720, zoom(f - um, 2.6) + 0.1 * pulse(f, pq, 12), 2.0]} luz="noite_fab"><Montanha f={f} luz="noite" />
    <Pegada x={1000} y={1700} s={1.4} cor={AZUL} /><Pegada x={1150} y={1770} s={1.4} cor={AZUL} />
    <Pegada x={1000} y={1800} s={0.8 * ramp(f, pq, pq + 6)} cor={AMAR} /><Pegada x={1100} y={1840} s={0.8 * ramp(f, pq + 4, pq + 10)} cor={AMAR} />
    <Brilho x={1060} y={1760} r={50 + 10 * Math.sin(f * 0.4)} />
    <Selo f={f} t={f < pq ? 'UMA GRANDE...' : '...E UMA PEQUENININHA'} y={360} de={um + 2} size={80} cor="#3e6fb8" /></Palco>);
};
// 23: Na escola, o Lipe refez o mapa: Meu pai é o homem que mais andou na cidade.
const s23 = (f) => {
  const me = wt(23, 'Meu') - 4, B = boca(23, f, 'Meu', 'cidade');
  return (<><Palco cam={[1104, 1250, zoom(f, 1.45), 1.2]} luz="vivo"><SalaAula f={f} />
    <Lipe f={f} x={1104} y={1760} gesto="segura" expr="sorriso" look={0} boca={B} />
    <Cartaz x={1104} y={1470} s={0.95}><DesRisquinho grande /></Cartaz>
    <Pessoa f={f} x={400} y={1760} h={KID} {...GENTE[3]} seed={91} gesto="up" expr="choque" look={0.6} />
    <Pessoa f={f} x={1820} y={1760} h={KID} {...GENTE[4]} seed={92} gesto="maos_peito" expr="sorriso" look={-0.6} flip /></Palco>
    <Balao f={f} t="Meu pai é o homem que mais andou na cidade." x={540} y={420} de={me} size={56} /></>);
};
// 24: E o cachorro? As pegadas dele continuam indo direto pra geladeira.
const s24 = (f) => {
  const ge = wt(24, 'geladeira') - 4;
  return (<Palco cam={[lerp(950, 1300, smooth(ramp(f, 0, ge))), 1350, zoom(f, 1.12), 1.0, kick(f, ge + 4, 0.5)]} luz="noite_fab"><Cozinha f={f} luz="noite" />
    <Geladeira x={1750} y={1620} aberta={ramp(f, ge - 6, ge + 4)} f={f} />
    <Trilha pts={[[0, 1760], [1500, 1720]]} cor={LARANJA} s={0.55} pe="pata" passo={70} camadas={3} seed="dog" />
    <Cachorro f={f} x={lerp(1200, 1480, ramp(f, 0, ge))} y={1760} h={420} andando={f < ge} />
    <PaiP f={f} x={720} y={1720} gesto="maos_peito" expr="sorriso" look={0.6} boca={f > ge ? fala(f, 0.6) : 0} />
    <LipeP f={f} x={980} y={1720} gesto="aponta" expr="sorriso" look={0.6} boca={f > ge ? fala(f + 4, 0.6) : 0} />
    <TextoPalco f={f} t="DE NOVO!" x={1300} y={760} de={ge + 4} size={110} rot={-6} cor={LARANJA} /></Palco>);
};
// 25: Tem pai que parou de ir longe só pra nunca ficar longe de você.
const s25 = (f) => (<><Palco cam={[lerp(1104, 1150, smooth(ramp(f, 0, 150))), lerp(1350, 1300, smooth(ramp(f, 0, 150))), 1.35 * (1 + 0.0014 * f), 1.15]} luz="noite_fab"><Montanha f={f} luz="noite" />
  <Trilha pts={[[0, 1760], [1000, 1660]]} cor={AZUL} s={0.7} /><Trilha pts={[[0, 1830], [1040, 1740]]} cor={AMAR} s={0.5} />
  <Pai f={f} x={1050} y={1650} gesto="abraco" expr="sorriso" look={0.5} /><Lipe f={f} x={1250} y={1700} gesto="abraco" expr="sorriso" look={-0.5} flip /></Palco>
  <Moral f={f} de={2} size={74} linhas={['TEM PAI QUE PAROU', 'DE IR LONGE SÓ PRA', 'NUNCA FICAR', '*LONGE* DE VOCÊ.']} /></>);

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24, s25];
