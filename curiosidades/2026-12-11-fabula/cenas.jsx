// Fábula "O passarinho da mãe" (11/12/2026) — original, com as MUDANÇAS DE 05/12 (Lipe no começo, piada nos 15 s, reviravolta no fim, planos de até 5 s).
// Nesta cidade, todo sonho vira um passarinho no ombro. O do Lipe (desenhar) é gordinho e desajeitado; quem dava migalha pra ele toda noite era a mãe,
// cujo passarinho (cantora) foi embora porque ninguém deu migalha pra ele.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, SofaFrente, Cozinha, Quarto, Rua, Patio, SalaAula, Quintal, CarteirasFrente, Janela,
  Brilho, Poeira, Pufe, TextoPalco, Confete, LIPE, LIPE_PIJAMA, MAE, GENTE, KID, ADU, INK, mul,
  wt, boca, dur, lerp, ramp, smooth, easeOut, pop, kick, pulse, camClose, clamp, rnd} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * f);
const MAE_CAM = {...MAE, roupa: '#b9a6e0', calca: '#b9a6e0', saia: true};
const DUDA = GENTE[1];
const PROF = {...GENTE[0], oculos: true};
const VIZ = GENTE[2];
const AZUL = '#6fc3ff', ROSA = '#ff8fb8', AMAR = '#ffd640', CINZA = '#a7a9b8';

// ---------------------------------------------------------------- cores
const hx = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(t)).toString(16).padStart(2, '0')).join(''); };

// ---------------------------------------------------------------- passarinho (pés em x,y; olha para a direita)
const Passaro = ({f = 0, x, y, r = 55, cor = AZUL, gordo = 1, voa = 0, flip = false, esconde = 0, fraco = 0, rot = 0, fecha = false, bica = 0, s = 1}) => {
  if (s <= 0.01) return null;
  const c = mix(cor, '#9a9aa8', fraco * 0.65);
  const rx = r * gordo, ry = r * (1 - 0.12 * fraco), sw = r * 0.11;
  const cy = -ry - (voa > 0.5 ? 0 : r * 0.28);
  const bat = voa > 0.5 ? -55 * Math.sin(f * 0.9) : -8 + 4 * Math.sin(f * 0.15);
  const wx = lerp(-r * 0.15, rx * 0.35, esconde), wy = lerp(cy + ry * 0.12, cy - ry * 0.3, esconde);
  const cab = bica * Math.abs(Math.sin(f * 0.6)) * 18;
  return (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${(flip ? -1 : 1) * s},${s})`}>
    <polygon points={`${-rx * 0.8},${cy} ${-rx * 1.45},${cy - r * 0.4} ${-rx * 1.38},${cy + r * 0.18}`} fill={mul(c, 0.8)} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
    {voa < 0.5 && [-1, 1].map((k) => <path key={k} d={`M${k * r * 0.22},${cy + ry * 0.85} L${k * r * 0.26},0 M${k * r * 0.26 - r * 0.14},0 L${k * r * 0.26 + r * 0.16},0`} stroke="#f39a2e" strokeWidth={r * 0.1} strokeLinecap="round" fill="none" />)}
    <g transform={`rotate(${cab} ${rx * 0.3} ${cy})`}>
      <ellipse cx={0} cy={cy} rx={rx} ry={ry} fill={c} stroke={INK} strokeWidth={sw} />
      <ellipse cx={r * 0.18} cy={cy + ry * 0.32} rx={rx * 0.58} ry={ry * 0.5} fill={mix(c, '#ffffff', 0.45)} />
      <path d={`M${r * 0.05},${cy - ry * 0.95} q${-r * 0.1},${-r * 0.35} ${r * 0.18},${-r * 0.42} M${r * 0.22},${cy - ry * 0.92} q${r * 0.02},${-r * 0.3} ${r * 0.28},${-r * 0.3}`} stroke={INK} strokeWidth={sw * 0.8} fill="none" strokeLinecap="round" />
      {fecha || fraco > 0.75
        ? <path d={`M${rx * 0.28},${cy - ry * 0.28} q${r * 0.14},${r * 0.12} ${r * 0.28},0`} stroke={INK} strokeWidth={sw} fill="none" strokeLinecap="round" />
        : <g><circle cx={rx * 0.42} cy={cy - ry * 0.3} r={r * 0.26} fill="#fff" stroke={INK} strokeWidth={sw * 0.8} />
          <circle cx={rx * 0.47} cy={cy - ry * 0.28} r={r * 0.14} fill="#141018" /><circle cx={rx * 0.51} cy={cy - ry * 0.35} r={r * 0.05} fill="#fff" /></g>}
      <circle cx={rx * 0.3} cy={cy + ry * 0.02} r={r * 0.11} fill="#ff8fa8" opacity={0.7} />
      <polygon points={`${rx * 0.8},${cy - ry * 0.26} ${rx * 0.8 + r * 0.48},${cy - ry * 0.08} ${rx * 0.8},${cy + ry * 0.1}`} fill="#f39a2e" stroke={INK} strokeWidth={sw * 0.8} strokeLinejoin="round" />
    </g>
    <g transform={`translate(${wx},${wy}) rotate(${bat - 40 * esconde})`}>
      <ellipse cx={-r * 0.1} cy={0} rx={r * 0.55} ry={r * 0.34} fill={mul(c, 0.85)} stroke={INK} strokeWidth={sw} />
    </g>
  </g>);
};
/** passarinho no ombro de uma <Pessoa> (x,y = pés; h = altura) */
const NoOmbro = ({f, x, y, h = KID, flip = false, lado = 1, r = 66, de = null, ...p}) => {
  const s = h / 760, sx = flip ? -1 : 1;
  return <Passaro f={f} x={x + sx * lado * 192 * s} y={y - 432 * s} r={r * s} flip={(sx * lado) < 0} s={de === null ? 1 : pop(f, de, 8)} {...p} />;
};
/** desenha por cima de um <Close> (mesma escala da cabeça) */
const SobreClose = ({f, s = 0.95, dx = 0, children}) => {
  const k = 2.75 * s, cx = 540 + dx, cy = 1920 * 0.6 + 6 * Math.sin(f * 0.11);
  return (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
    <g transform={`translate(${cx},${cy + 575 * k}) scale(${k})`}>{children}</g>
  </svg>);
};
const PassaroClose = ({f, s = 0.85, dx = -70, lado = 1, ...p}) => (<SobreClose f={f} s={s} dx={dx}>
  <Passaro f={f} x={lado * 172} y={-318} r={60} flip={lado < 0} {...p} />
</SobreClose>);
const Corado = ({f, s = 0.95, dx = 0, k = 1}) => (<SobreClose f={f} s={s} dx={dx}>
  {[-1, 1].map((d) => <ellipse key={d} cx={d * 96} cy={-505} rx={46} ry={30} fill="#ff5a6a" opacity={0.55 * k} />)}
</SobreClose>);

// ---------------------------------------------------------------- objetos
const Migalhas = ({x, y, n = 9, k = 1, seed = 'm', larg = 120}) => (k <= 0.01 ? null : (<g opacity={k}>
  {Array.from({length: n}, (_, i) => <ellipse key={i} cx={x + (rnd(`${seed}x${i}`) - 0.5) * larg} cy={y - rnd(`${seed}y${i}`) * 10} rx={7 + 6 * rnd(`${seed}r${i}`)} ry={6} fill="#d9a05b" stroke={INK} strokeWidth={3} />)}
</g>));
const Saquinho = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M-55,-10 L55,-10 L70,120 L-70,120 Z" fill="#e8cfa0" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <path d="M-55,-10 L-40,-40 L40,-40 L55,-10" fill="#d6b884" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  {[[-20, 50], [15, 70], [-5, 90], [25, 40]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={7} fill="#c08a52" />)}
</g>);
const Gaiola = ({x, y, s = 1, placa = true}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-170,0 L-170,-300 Q0,-470 170,-300 L170,0 Z" fill="#fff8e6" opacity={0.35} />
  {Array.from({length: 9}, (_, i) => { const xx = -170 + i * 42.5; return <line key={i} x1={xx} y1={0} x2={xx} y2={-300 - 120 * Math.sin((Math.PI * i) / 8)} stroke="#c9a14a" strokeWidth={10} />; })}
  <path d="M-170,-300 Q0,-470 170,-300" fill="none" stroke="#c9a14a" strokeWidth={14} />
  <circle cx={0} cy={-420} r={26} fill="none" stroke="#c9a14a" strokeWidth={12} />
  <rect x={-190} y={-20} width={380} height={40} rx={10} fill="#b08a3a" stroke={INK} strokeWidth={8} />
  <line x1={-170} y1={-150} x2={170} y2={-150} stroke="#c9a14a" strokeWidth={8} />
  <line x1={-120} y1={-120} x2={120} y2={-120} stroke="#8a5a32" strokeWidth={10} />
  {placa && <g><rect x={-130} y={30} width={260} height={80} rx={14} fill="#fff6e2" stroke={INK} strokeWidth={7} />
    <text x={0} y={92} textAnchor="middle" fontFamily="Anton" fontSize={60} fill={INK}>CANTORA</text></g>}
</g>);
const Pena = ({x, y, s = 1, rot = 0, cor = AMAR}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M0,-60 Q30,-20 0,60 Q-30,-20 0,-60 Z" fill={cor} stroke={INK} strokeWidth={5} /><line x1={0} y1={-50} x2={0} y2={70} stroke={INK} strokeWidth={4} />
</g>);
/** desenho torto do Lipe (casinha torta e sol) */
const DesenhoTorto = ({x, y, s = 1, rot = 0, rasgo = 0}) => {
  const papel = (lado) => (<g>
    <rect x={-170} y={-130} width={340} height={260} fill="#fffdf4" stroke={INK} strokeWidth={8} />
    <circle cx={100} cy={-70} r={36} fill="#ffd640" stroke={INK} strokeWidth={5} />
    <path d="M-120,90 L-110,-10 L-40,-60 L30,0 L20,95 Z" fill="#ff8f6a" stroke={INK} strokeWidth={5} strokeLinejoin="round" transform="rotate(-9)" />
    <rect x={-80} y={30} width={40} height={60} fill="#6fc3ff" stroke={INK} strokeWidth={4} transform="rotate(-9)" />
    <path d="M-160,115 Q-60,95 40,120 T160,108" stroke="#5aa36f" strokeWidth={10} fill="none" />
  </g>);
  if (rasgo <= 0) return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>{papel()}</g>;
  return (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <g transform={`translate(${-rasgo * 160},${rasgo * 60}) rotate(${-rasgo * 35})`}><clipPath id="rE"><path d="M-200,-160 L10,-160 L-20,-40 L20,40 L-10,160 L-200,160 Z" /></clipPath><g clipPath="url(#rE)">{papel()}</g></g>
    <g transform={`translate(${rasgo * 160},${rasgo * 40}) rotate(${rasgo * 30})`}><clipPath id="rD"><path d="M200,-160 L10,-160 L-20,-40 L20,40 L-10,160 L200,160 Z" /></clipPath><g clipPath="url(#rD)">{papel()}</g></g>
  </g>);
};
const BolaPapel = ({x, y, r = 40}) => (<g><circle cx={x} cy={y} r={r} fill="#fffdf4" stroke={INK} strokeWidth={6} />
  <path d={`M${x - r * 0.6},${y - r * 0.2} L${x},${y + r * 0.2} L${x + r * 0.5},${y - r * 0.4} M${x - r * 0.2},${y + r * 0.6} L${x + r * 0.2},${y}`} stroke="#b8b2a0" strokeWidth={5} fill="none" /></g>);
const Lapis = ({x, y, rot = 30}) => (<g transform={`translate(${x},${y}) rotate(${rot})`}>
  <rect x={-12} y={-110} width={24} height={110} fill="#ffd640" stroke={INK} strokeWidth={5} /><polygon points="-12,0 12,0 0,30" fill="#f3d2a8" stroke={INK} strokeWidth={5} /></g>);
const Nota = ({x, y, s = 1, cor = '#ffffff', rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <ellipse cx={-18} cy={30} rx={26} ry={20} fill={cor} stroke={INK} strokeWidth={6} transform="rotate(-20 -18 30)" />
  <ellipse cx={52} cy={14} rx={26} ry={20} fill={cor} stroke={INK} strokeWidth={6} transform="rotate(-20 52 14)" />
  <path d="M4,28 L4,-70 L74,-86 L74,12" stroke={INK} strokeWidth={10} fill="none" />
  <path d="M4,-70 L74,-86 L74,-62 L4,-46 Z" fill={INK} />
</g>);
const Notas = ({f, x, y, n = 4, k = 1, larg = 300, alt = 500, s = 1, cor = '#fff6c0'}) => (k <= 0.01 ? null : (<g opacity={k}>
  {Array.from({length: n}, (_, i) => { const t = ((f * 0.02 + i / n) % 1); return <Nota key={i} x={x + Math.sin(f * 0.08 + i * 2) * larg * 0.5 + (i - n / 2) * 30} y={y - t * alt} s={s * (0.7 + 0.4 * rnd(`n${i}`))} cor={cor} rot={15 * Math.sin(f * 0.1 + i)} />; })}
</g>));
const Bolhas = ({f, x, y}) => (<g>{Array.from({length: 7}, (_, i) => { const t = (f * 0.03 + i / 7) % 1; return <circle key={i} cx={x + (rnd(`b${i}`) - 0.5) * 220} cy={y - t * 260} r={12 + 14 * rnd(`bb${i}`)} fill="#e8f6ff" stroke="#9cc6d8" strokeWidth={4} opacity={1 - t} />; })}</g>);
const Prato = ({x, y, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot})`}><ellipse rx={80} ry={22} fill="#ffffff" stroke={INK} strokeWidth={7} /><ellipse rx={45} ry={11} fill="#e8eef2" /></g>);
/** escrivaninha na frente (cobre as pernas de quem está atrás); papel em cima */
const Mesinha = ({x = 1104, papel = true, s = 1}) => (<g>
  <rect x={x - 420} y={1470} width={840} height={46} rx={10} fill="#c08a52" stroke={INK} strokeWidth={9} />
  <rect x={x - 380} y={1516} width={760} height={300} fill="#a8723f" stroke={INK} strokeWidth={9} />
  {papel && <polygon points={`${x - 150},1478 ${x + 170},1478 ${x + 200},1500 ${x - 180},1500`} fill="#fffdf4" stroke={INK} strokeWidth={5} />}
</g>);
const Parapeito = ({x0 = 270, x1 = 790, y = 905}) => <rect x={x0} y={y} width={x1 - x0} height={34} rx={8} fill="#f4f1ea" stroke={INK} strokeWidth={8} />;
/** geladeira com n desenhos presos */
const Geladeira = ({f, x = 450, n = 3, de = null}) => (<g>
  <rect x={x - 230} y={560} width={460} height={1000} rx={36} fill="#e9f1f5" stroke={INK} strokeWidth={10} />
  <line x1={x - 230} y1={900} x2={x + 230} y2={900} stroke={INK} strokeWidth={8} />
  <rect x={x + 170} y={640} width={22} height={180} rx={10} fill="#b9c2c8" stroke={INK} strokeWidth={5} /><rect x={x + 170} y={960} width={22} height={260} rx={10} fill="#b9c2c8" stroke={INK} strokeWidth={5} />
  {Array.from({length: n}, (_, i) => { const col = i % 3, row = Math.floor(i / 3); const sc = de === null ? 1 : pop(f, de + i * 2, 6);
    return <g key={i}><DesenhoTorto x={x - 140 + col * 135} y={680 + row * 175} s={0.36 * sc} rot={-10 + 20 * rnd(`g${i}`)} />
      <circle cx={x - 140 + col * 135} cy={680 + row * 175 - 44} r={12 * sc} fill={['#e0463a', '#4d79b3', '#5aa36f'][i % 3]} stroke={INK} strokeWidth={4} /></g>; })}
</g>);
/** armário do quarto da mãe (portas abrem com aberto 0..1); gaiola na prateleira de cima */
const Armario = ({aberto = 0, gaiola = true, f = 0}) => (<g>
  <rect x={860} y={420} width={820} height={1140} fill="#8a5a32" stroke={INK} strokeWidth={10} />
  <rect x={890} y={450} width={760} height={1080} fill="#5e3c20" />
  <rect x={890} y={760} width={760} height={22} fill="#7e5430" /><rect x={890} y={1100} width={760} height={22} fill="#7e5430" />
  {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={930 + i * 140} y={800} width={110} height={290} rx={20} fill={['#e06a55', '#4d79b3', '#f4b63f', '#5aa36f', '#b9a6e0'][i]} stroke={INK} strokeWidth={6} />)}
  {gaiola && <Gaiola x={1270} y={745} s={0.58} placa={false} />}
  {[0, 1].map((k) => { const w = 380 * (1 - 0.85 * aberto); const x0 = k === 0 ? 890 : 1650 - w;
    return <g key={k}><rect x={x0} y={450} width={w} height={1080} fill="#c9925a" stroke={INK} strokeWidth={9} />
      <circle cx={k === 0 ? x0 + w - 30 : x0 + 30} cy={990} r={16} fill="#ffd640" stroke={INK} strokeWidth={5} /></g>; })}
</g>);
const QuartoMae = ({f, luz = 'dia', aberto = 0}) => (<g><Quarto luz={luz} f={f} /><Armario aberto={aberto} f={f} /></g>);
/** palquinho (lembrança): cortinas vermelhas, holofote */
const Palquinho = ({f}) => (<g>
  <rect x={0} y={0} width={2208} height={2208} fill="#3a2a4a" />
  <path d="M0,0 L560,0 Q420,700 520,1500 L0,1500 Z" fill="#c8322a" stroke={INK} strokeWidth={10} />
  <path d="M2208,0 L1648,0 Q1788,700 1688,1500 L2208,1500 Z" fill="#c8322a" stroke={INK} strokeWidth={10} />
  <path d="M800,0 L1408,0 L1700,1560 L508,1560 Z" fill="#fff3a0" opacity={0.22} />
  <rect x={0} y={1500} width={2208} height={708} fill="#8a5a32" /><line x1={0} y1={1500} x2={2208} y2={1500} stroke={INK} strokeWidth={10} />
  {Array.from({length: 8}, (_, i) => <circle key={i} cx={200 + i * 260} cy={2000} r={70} fill="#2a1e36" />)}
</g>);
/** parede do concurso (4 desenhos com fitas; o do Lipe, à direita, com fita cinza ÚLTIMO) */
const Concurso = ({f}) => (<g>
  <SalaAula luz="dia" f={f} />
  <rect x={600} y={420} width={1020} height={130} fill="#4d79b3" stroke={INK} strokeWidth={8} />
  <text x={1110} y={515} textAnchor="middle" fontFamily="Anton" fontSize={80} fill="#fff6e2">CONCURSO DE DESENHO</text>
  {[['1º', '#ffd640'], ['2º', '#d8d8e0'], ['3º', '#e0a060']].map(([t, c], i) => <g key={i}>
    <rect x={640 + i * 330} y={620} width={280} height={220} fill="#fffdf4" stroke={INK} strokeWidth={7} />
    <circle cx={720 + i * 330} cy={700} r={40} fill={['#ff8f6a', '#6fc3ff', '#8be07a'][i]} /><path d={`M${660 + i * 330},820 L${780 + i * 330},700 L${900 + i * 330},820 Z`} fill="#5aa36f" />
    <circle cx={880 + i * 330} cy={640} r={46} fill={c} stroke={INK} strokeWidth={6} /><text x={880 + i * 330} y={658} textAnchor="middle" fontFamily="Anton" fontSize={44} fill={INK}>{t}</text>
  </g>)}
</g>);

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, todo sonho vira um passarinho que mora no seu ombro.
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1100, 1.0 + 0.002 * f, 1.0]} luz="vivo" desfoque={14}><Rua luz="dia" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="preocupado" look={0.5} s={0.85} dx={-70} lagrima={0.3} />
    <PassaroClose f={f} gordo={1.3} fraco={0.25} rot={-8} />
    <Texto f={f} linhas={['NESTA CIDADE, SEU', '*SONHO* VIRA UM', '*PASSARINHO*']} y={150} size={92} stagger={0} de={-8} />
  </>);
  const pa = wt(0, 'passarinho') - 4, om = wt(0, 'ombro') - 3;
  const gente = [[520, GENTE[0], ROSA, 31], [1000, GENTE[4], '#8be07a', 32], [1500, GENTE[3], '#c79bff', 33]];
  return (<Palco cam={[lerp(950, 1250, smooth(ramp(f, CAPA, D(0)))), 1250, zoom(f, 1.15) * (1 + 0.1 * pulse(f, om, 12)), 1.05]} luz="vivo">
    <Rua luz="dia" f={f} scroll={f * 2} />
    {gente.map(([x, c, cor, sd], i) => <g key={i}>
      <Pessoa f={f} x={x + (f - CAPA) * 0.8} y={1790} h={ADU} {...c} seed={sd} expr={f >= pa + i * 3 ? 'sorriso' : 'neutro'} look={0.5} walk={0.5} />
      <NoOmbro f={f} x={x + (f - CAPA) * 0.8} y={1790} h={ADU} cor={cor} de={pa + i * 3} r={58} />
    </g>)}
    {f >= pa && <Pufe f={f} x={1000 + 200} y={1790 - 600} de={pa + 3} r={110} />}
  </Palco>);
};

// 1: O do Lipe era desenhar. E o passarinho dele era gordinho, desajeitado e caía toda hora.
const s1 = (f) => {
  const de = wt(1, 'desenhar') - 4, e = wt(1, 'E') - 3, go = wt(1, 'gordinho') - 4, ca = wt(1, 'caia') - 4;
  if (f < e) return (<>
    <Palco cam={[1104, 1300, zoom(f, 1.5) * (1 + 0.08 * pulse(f, de, 12)), 1.3]} luz="vivo">
      <Quarto luz="dia" f={f} />
      <Pessoa f={f} x={1104} y={1790} h={KID} {...LIPE} seed={2} expr={f >= de ? 'sorriso' : 'curioso'} look={0.2} gesto="segura" />
      <NoOmbro f={f} x={1104} y={1790} h={KID} gordo={1.3} />
      <Mesinha />
      <Lapis x={1104 + 60 + 25 * Math.sin(f * 0.6)} y={1475} rot={30} />
    </Palco>
    <Selo f={f} t="O SONHO DO LIPE" y={360} de={4} size={62} cor="#4d79b3" />
  </>);
  const t = easeOut(ramp(f, ca, ca + 12)), bs = KID / 760;
  const bx = 1104 + 192 * bs + t * 120, by = lerp(1790 - 432 * bs, 1470, t);
  return (<Palco cam={[1220 + kick(f, ca + 12, 14), lerp(1350, 1420, t), zoom(f - e, 2.4) * (1 + 0.1 * pulse(f, go, 12)), 2.0]} luz="vivo">
    <Quarto luz="dia" f={f} />
    <Pessoa f={f} x={1104} y={1790} h={KID} {...LIPE} seed={2} expr={f >= ca + 6 ? 'choque' : 'sorriso'} look={0.8} gesto={f >= ca + 6 ? 'cabeca' : 'segura'} />
    <Mesinha />
    <Passaro f={f} x={bx} y={by} r={66 * bs} gordo={1.3 + 0.05 * Math.sin(f * 0.3)} rot={t * 150 + (f < ca ? 6 * Math.sin(f * 0.5) : 0)} />
    {f >= ca + 12 && <TextoPalco f={f} t="PLOFT!" x={1400} y={1180} de={ca + 12} size={90} rot={-8} cor="#ffd640" />}
  </Palco>);
};

// 2: O da Duda, que queria ser bailarina, dava piruetas no ar.
const s2 = (f) => {
  const ba = wt(2, 'bailarina') - 4, pi = wt(2, 'piruetas') - 4;
  const hd = 1800 - KID * 1.15;
  if (f < pi) return (<Palco cam={[1150, 1300, zoom(f, 1.35) * (1 + 0.08 * pulse(f, ba, 12)), 1.2]} luz="vivo">
    <Patio luz="dia" f={f} />
    <Pessoa f={f} x={1350} y={1800 - (f >= ba ? Math.abs(Math.sin(f * 0.25)) * 25 : 0)} h={KID} {...DUDA} seed={12} expr="sorriso" look={-0.4} gesto={f >= ba ? 'up' : 'acena'} />
    <NoOmbro f={f} x={1350} y={1800} h={KID} cor={ROSA} gordo={0.8} flip />
    <Pessoa f={f} x={800} y={1800} h={KID} {...LIPE} seed={2} expr="curioso" look={0.6} gesto="segura" />
    <NoOmbro f={f} x={800} y={1800} h={KID} gordo={1.3} />
  </Palco>);
  const a = (f - pi) * 0.28;
  return (<Palco cam={[1350, 1250, zoom(f - pi, 1.9) * (1 + 0.08 * pulse(f, pi + 4, 12)), 1.6]} luz="vivo">
    <Patio luz="dia" f={f} />
    <Pessoa f={f} x={1350} y={1800} h={KID} {...DUDA} seed={12} expr="sorriso" look={Math.sin(a) * 0.8} gesto="comemora" />
    <Passaro f={f} x={1350 + Math.cos(a) * 260} y={hd + Math.sin(a) * 90} r={55} cor={ROSA} gordo={0.8} voa={1} rot={(f - pi) * 18} flip={Math.sin(a) > 0} />
    {[0, 1, 2].map((i) => <Brilho key={i} x={1350 + Math.cos(a - 0.6 - i * 0.4) * 260} y={hd + Math.sin(a - 0.6 - i * 0.4) * 90} r={30 - i * 7} />)}
    <TextoPalco f={f} t="PLIÊ!" x={1350} y={hd - 330} de={pi + 6} size={80} rot={-6} cor="#ff8fb8" />
  </Palco>);
};

// 3: O do Lipe tentou uma pirueta e entalou no cabelo da professora.
const s3 = (f) => {
  const te = wt(3, 'tentou') - 4, en = wt(3, 'entalou') - 4, pr = wt(3, 'professora') - 3;
  const ps = ADU / 760, bunX = 1500, bunY = 1720 - 735 * ps;
  if (f < en) {
    const t = smooth(ramp(f, te, en)), bs = KID / 760;
    const x0 = 700 + 192 * bs, y0 = 1790 - 432 * bs;
    const x = lerp(x0, bunX, t), y = lerp(y0, bunY + 30, t) - Math.sin(t * Math.PI) * 420;
    return (<Palco cam={[1100, 1250, zoom(f, 1.15), 1.0]} luz="vivo">
      <SalaAula luz="dia" f={f} />
      <Pessoa f={f} x={bunX} y={1720} h={ADU} {...PROF} seed={13} expr="neutro" look={-0.5} gesto="segura" flip />
      <Pessoa f={f} x={700} y={1790} h={KID} {...LIPE} seed={2} expr={f >= te ? 'curioso' : 'sorriso'} look={0.6} gesto={f >= te ? 'aponta' : 'segura'} />
      <Passaro f={f} x={x} y={y} r={66 * bs} gordo={1.3} voa={f >= te ? 1 : 0} rot={f >= te ? (f - te) * 25 : 0} />
      {f >= te + 6 && <TextoPalco f={f} t="OPA..." x={x - 120} y={y - 180} de={te + 6} size={60} rot={-8} cor="#ffffff" />}
    </Palco>);
  }
  return (<Palco cam={[bunX + kick(f, en, 14), bunY + 260, zoom(f - en, 2.6) * (1 + 0.1 * pulse(f, pr, 10)), 2.1]} luz="vivo">
    <SalaAula luz="dia" f={f} />
    <Pessoa f={f} x={bunX} y={1720} h={ADU} {...PROF} seed={13} expr="choque" look={0.2} gesto="cabeca" flip />
    <Passaro f={f} x={bunX + 10 * Math.sin(f * 0.9)} y={bunY - 60} r={66 * KID / 760} gordo={1.3} rot={170 + 12 * Math.sin(f * 0.7)} fecha />
    <TextoPalco f={f} t="TÓIM!" x={bunX - 40} y={bunY - 330} de={en} size={110} rot={-8} cor="#ffd640" />
  </Palco>);
};

// 4: A turma inteira riu. E o passarinho escondeu a cabeça debaixo da asa.
const s4 = (f) => {
  const ri = wt(4, 'riu') - 4, e = wt(4, 'E') - 3, es = wt(4, 'escondeu') - 3;
  if (f < e) return (<Palco cam={[1104, 1250, zoom(f, 1.2) * (1 + 0.08 * pulse(f, ri, 12)), 1.05]} luz="vivo">
    <SalaAula luz="dia" f={f} />
    {[420, 900, 1380, 1860].map((x, k) => <g key={k}>
      <Pessoa f={f} x={x} y={1700 - Math.abs(Math.sin(f * 0.35 + k)) * 18} h={KID} {...GENTE[(k + 1) % 5]} seed={20 + k} expr="sorriso" look={k < 2 ? 0.5 : -0.5}
        gesto={k % 2 ? 'aponta' : 'maos_peito'} flip={k >= 2} boca={0.5 + 0.5 * Math.abs(Math.sin(f * 0.5 + k))} />
      <NoOmbro f={f} x={x} y={1700} h={KID} cor={['#8be07a', ROSA, '#c79bff', '#ffb02e'][k]} flip={k >= 2} />
    </g>)}
    <CarteirasFrente />
    {f >= ri && <TextoPalco f={f} t="HAHAHA!" x={1104} y={760} de={ri} size={110} rot={-5} cor="#ffd640" />}
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, e), 1.0]} luz="vivo" desfoque={14}><SalaAula luz="dia" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="preocupado" look={0.5} s={0.85} dx={-70} />
    <PassaroClose f={f} gordo={1.3} esconde={smooth(ramp(f, es, es + 10))} fecha={f >= es + 6} />
  </>);
};

// 5: Em casa, o Lipe desenhava todo dia. Mas o desenho sempre saía torto.
const s5 = (f) => {
  const to = wt(5, 'todo') - 4, ma = wt(5, 'Mas') - 3, tt = wt(5, 'torto') - 4;
  if (f < ma) return (<>
    <Palco cam={[1104, 1350, zoom(f, 1.6), 1.4]} luz="tarde">
      <Quarto luz="tarde" f={f} />
      <Pessoa f={f} x={1104} y={1790} h={KID} {...LIPE} seed={2} expr="curioso" look={0.3} gesto="segura" tilt={6} />
      <NoOmbro f={f} x={1104} y={1790} h={KID} gordo={1.3} fraco={0.15} />
      <Mesinha />
      <Lapis x={1104 + 40 + 40 * Math.sin(f * 0.7)} y={1475 + 6 * Math.cos(f * 0.9)} rot={30} />
      {[[700, 1700], [1500, 1730]].map(([x, y], i) => <BolaPapel key={i} x={x} y={y} r={38} />)}
    </Palco>
    <Selo f={f} t="TODO DIA" y={360} de={to} size={66} cor="#e0583a" />
  </>);
  return (<Palco cam={[1104, 1104, zoom(f - ma, 1.4) * (1 + 0.1 * pulse(f, tt, 12)), 1.2, 3 * Math.sin(f * 0.1)]} luz="tarde">
    <rect x={0} y={0} width={2208} height={2208} fill="#c08a52" />
    {Array.from({length: 12}, (_, i) => <line key={i} x1={0} y1={i * 190} x2={2208} y2={i * 190 + 40} stroke="#a8723f" strokeWidth={8} />)}
    <DesenhoTorto x={1104} y={1104} s={2.4} rot={-4} />
    <Lapis x={1500} y={1450} rot={35} />
    {f >= tt && <TextoPalco f={f} t="TORTO..." x={1104} y={620} de={tt} size={120} rot={-6} cor="#ffffff" />}
  </Palco>);
};

// 6: E cada vez que ele amassava uma folha, o passarinho ficava mais fraquinho.
const s6 = (f) => {
  const am = wt(6, 'amassava') - 4, pa = wt(6, 'passarinho') - 3, fr = wt(6, 'fraquinho') - 4;
  if (f < pa) {
    const n = 2 + Math.floor(Math.max(0, f - am) / 8);
    return (<Palco cam={[1104, 1300, zoom(f, 1.45) * (1 + 0.08 * pulse(f, am, 10)), 1.25]} luz="tarde">
      <Quarto luz="tarde" f={f} />
      <Pessoa f={f} x={1104} y={1790} h={KID} {...LIPE} seed={2} expr="bravo" look={0} gesto="maos_peito" />
      <NoOmbro f={f} x={1104} y={1790} h={KID} gordo={1.3} fraco={0.3} />
      <BolaPapel x={1104} y={1790 - KID * 0.55} r={45 + 10 * Math.sin(f * 0.8)} />
      {Array.from({length: Math.min(n, 9)}, (_, i) => <BolaPapel key={i} x={500 + i * 150} y={1780 + (i % 2) * 40} r={38} />)}
    </Palco>);
  }
  const k = lerp(0.3, 0.9, smooth(ramp(f, pa, fr + 10)));
  return (<>
    <Palco cam={[1104 + 110 * KID / 760, 1790 - KID * 0.66, zoom(f - pa, 3.2) * (1 + 0.08 * pulse(f, fr, 12)), 2.6]} luz="tarde">
      <Quarto luz="tarde" f={f} />
      <Pessoa f={f} x={1104} y={1790} h={KID} {...LIPE} seed={2} expr="preocupado" look={0.8} gesto="segura" />
      <NoOmbro f={f} x={1104} y={1790} h={KID} gordo={1.3 - 0.2 * k} fraco={k} rot={8 * k} />
    </Palco>
    <Selo f={f} t="CADA VEZ MAIS FRACO" y={360} de={fr} size={60} cor="#6a6a7a" />
  </>);
};

// 7: Só a mãe dele grudava os desenhos tortos na geladeira. Todos.
const s7 = (f) => {
  const ma = wt(7, 'mae') - 4, ge = wt(7, 'geladeira') - 4, to = wt(7, 'Todos') - 4;
  if (f < to) return (<Palco cam={[lerp(900, 800, smooth(ramp(f, 0, to))), 1200, zoom(f, 1.3) * (1 + 0.08 * pulse(f, ge, 12)), 1.15]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <Geladeira f={f} n={f >= ge ? 4 : 3} de={null} />
    <Pessoa f={f} x={920} y={1730} h={ADU} {...MAE} seed={5} expr="sorriso" look={-0.6} braco_d={1.6 + 0.15 * Math.sin(f * 0.3)} braco_e={0.3} flip />
    <Pessoa f={f} x={1500} y={1790} h={KID} {...LIPE} seed={2} expr="curioso" look={-0.7} gesto="maos_peito" flip />
    <NoOmbro f={f} x={1500} y={1790} h={KID} gordo={1.3} fraco={0.35} flip />
  </Palco>);
  return (<>
    <Palco cam={[450, 1000, zoom(f - to, 1.9) * (1 + 0.1 * pulse(f, to + 4, 12)), 1.6]} luz="vivo">
      <Cozinha luz="dia" f={f} />
      <Geladeira f={f} n={15} de={to - 30} />
      <Pessoa f={f} x={920} y={1730} h={ADU} {...MAE} seed={5} expr="sorriso" look={-0.4} gesto="comemora" flip />
    </Palco>
    <Selo f={f} t="TODOS" y={360} de={to + 2} size={80} cor="#e0583a" />
  </>);
};

// 8: E tinha uma coisa estranha. Toda manhã, tinha migalha de pão na janela do Lipe.
const s8 = (f) => {
  const es = wt(8, 'estranha') - 4, to = wt(8, 'Toda') - 3, mi = wt(8, 'migalha') - 4;
  if (f < to) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="vivo" desfoque={14}><Quarto luz="dia" f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr={f >= es ? 'desconfiado' : 'curioso'} look={-0.6} s={0.85} dx={-70} />
    <PassaroClose f={f} gordo={1.3} fraco={0.35} />
  </>);
  return (<>
    <Palco cam={[lerp(800, 560, smooth(ramp(f, to, mi + 10))), lerp(1100, 950, smooth(ramp(f, to, mi + 10))), zoom(f - to, lerp(1.5, 2.6, smooth(ramp(f, to, mi + 10)))), 2.0]} luz="vivo">
      <Quarto luz="dia" f={f} />
      <Parapeito />
      <Migalhas x={530} y={905} n={14} larg={300} k={ramp(f, mi, mi + 6)} seed="jan" />
      <Pessoa f={f} x={1150} y={1790} h={KID} {...LIPE_PIJAMA} seed={2} expr="curioso" look={-0.8} gesto="aponta" flip />
      <NoOmbro f={f} x={1150} y={1790} h={KID} gordo={1.3} fraco={0.35} flip />
    </Palco>
    <Selo f={f} t="TODA MANHÃ" y={360} de={to + 2} size={66} cor="#4d79b3" />
  </>);
};

// 9: Ele achava que era o vizinho, que dava comida pros pombos.
const s9 = (f) => {
  const vi = wt(9, 'vizinho') - 4, po = wt(9, 'pombos') - 4;
  const pombos = [[1450, 1830], [1620, 1850], [1780, 1825], [1300, 1860]];
  return (<Palco cam={[lerp(1000, 1350, smooth(ramp(f, 0, D(9)))), 1350, zoom(f, 1.3) * (1 + 0.1 * pulse(f, po, 12)), 1.15]} luz="vivo">
    <Rua luz="dia" f={f} />
    <Pessoa f={f} x={1100} y={1790} h={ADU} {...VIZ} seed={9} expr="sorriso" look={0.6} braco_d={1.3 + 0.4 * Math.abs(Math.sin(f * 0.3))} braco_e={-0.5} />
    <Saquinho x={1100 - 150} y={1790 - 560} s={0.8} />
    <Migalhas x={1550} y={1850} n={16} larg={500} k={ramp(f, 4, 12)} seed="rua" />
    {pombos.map(([x, y], i) => <Passaro key={i} f={f + i * 7} x={x} y={y} r={50} cor={CINZA} bica={1} flip={i % 2 === 1} s={pop(f, po - 6 + i * 3)} />)}
    <Pessoa f={f} x={500} y={1790} h={KID} {...LIPE} seed={2} expr={f >= vi ? 'sorriso' : 'curioso'} look={0.8} gesto={f >= vi ? 'aponta' : 'segura'} />
    <NoOmbro f={f} x={500} y={1790} h={KID} gordo={1.3} fraco={0.35} />
    {f >= po && <TextoPalco f={f} t="PRU PRU!" x={1600} y={1500} de={po} size={70} rot={6} cor="#ffffff" />}
  </Palco>);
};

// 10: E a mãe? A mãe não tinha passarinho nenhum. Ela dizia: Mãe não tem tempo pra sonho, filho.
const s10 = (f) => {
  const ne = wt(10, 'nenhum') - 4, el = wt(10, 'Ela') - 3, ma = wt(10, 'Mae', 2) - 3;
  const ms = ADU / 760, ox = 1150 + 192 * ms, oy = 1730 - 432 * ms;
  if (f < el) return (<Palco cam={[lerp(1150, ox - 60, smooth(ramp(f, 0, ne))), lerp(1250, oy - 120, smooth(ramp(f, 0, ne))), zoom(f, lerp(1.3, 2.4, smooth(ramp(f, 0, ne)))), 1.8]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <Pessoa f={f} x={1150} y={1730} h={ADU} {...MAE} seed={5} expr="neutro" look={-0.3} gesto="segura" />
    <Prato x={1150} y={1730 - 0.45 * ADU} />
    {f >= ne && <circle cx={ox} cy={oy - 70} r={80} fill="none" stroke="#ffffff" strokeWidth={10} strokeDasharray="18 16" opacity={pop(f, ne)} />}
    {f >= ne && <TextoPalco f={f} t="?" x={ox} y={oy - 220} de={ne + 2} size={130} rot={8} cor="#ffffff" />}
  </Palco>);
  return (<>
    <Palco cam={[1100, 1080, zoom(f - el, 1.6), 1.35]} luz="vivo">
      <Cozinha luz="dia" f={f} />
      <Pessoa f={f} x={1350} y={1730} h={ADU} {...MAE} seed={5} expr="sorriso" look={-0.6} gesto={f >= ma ? 'ombros' : 'segura'} flip boca={boca(10, f, 'tem', 'filho')} />
      <Pessoa f={f} x={800} y={1790} h={KID} {...LIPE} seed={2} expr="curioso" look={0.7} gesto="segura" />
      <NoOmbro f={f} x={800} y={1790} h={KID} gordo={1.3} fraco={0.35} />
    </Palco>
    {f >= ma - 2 && <Balao f={f} t="MÃE NÃO TEM TEMPO PRA SONHO, FILHO." x={540} y={380} de={ma - 2} size={58} />}
  </>);
};

// 11: Ela só cantarolava baixinho lavando a louça. E parava quando alguém chegava.
const s11 = (f) => {
  const ca = wt(11, 'cantarolava') - 4, pa = wt(11, 'parava') - 4, ch = wt(11, 'chegava') - 4;
  if (f < pa) return (<Palco cam={[1600, 1200, zoom(f, 1.9) * (1 + 0.06 * pulse(f, ca, 12)), 1.6]} luz="tarde">
    <Cozinha luz="tarde" f={f} />
    <Pessoa f={f} x={1650} y={1730} h={ADU} {...MAE} seed={5} expr="sorriso" look={0.2} gesto="segura" boca={0.15 + 0.15 * Math.abs(Math.sin(f * 0.3))} tilt={4 * Math.sin(f * 0.12)} />
    <Prato x={1650} y={1730 - 0.45 * ADU} rot={10 * Math.sin(f * 0.2)} />
    <Bolhas f={f} x={1650} y={1730 - 0.5 * ADU} />
    <Notas f={f} x={1700} y={900} n={3} k={ramp(f, ca, ca + 8)} s={0.8} />
  </Palco>);
  return (<Palco cam={[1250, 1250, zoom(f - pa, 1.4), 1.2]} luz="tarde">
    <Cozinha luz="tarde" f={f} />
    <Notas f={f} x={1700} y={900} n={3} k={1 - ramp(f, pa, pa + 6)} s={0.8} />
    <Pessoa f={f} x={1650} y={1730} h={ADU} {...MAE} seed={5} expr={f >= ch ? 'sorriso' : 'choque'} look={-0.7} gesto="segura" flip />
    <Prato x={1650} y={1730 - 0.45 * ADU} />
    <Pessoa f={f} x={lerp(600, 900, easeOut(ramp(f, pa, ch + 8)))} y={1790} h={KID} {...LIPE} seed={2} expr="curioso" look={0.7} walk={f < ch + 8 ? 0.6 : 0} gesto={f >= ch + 8 ? 'acena' : null} />
    <NoOmbro f={f} x={lerp(600, 900, easeOut(ramp(f, pa, ch + 8)))} y={1790} h={KID} gordo={1.3} fraco={0.35} />
    {f >= pa + 2 && <TextoPalco f={f} t="SILÊNCIO" x={1650} y={850} de={pa + 2} size={60} rot={-4} cor="#ffffff" />}
  </Palco>);
};

// 12: Um dia, no concurso de desenho da escola, o Lipe tirou o último lugar.
const s12 = (f) => {
  const co = wt(12, 'concurso') - 4, ul = wt(12, 'ultimo') - 4;
  if (f < ul) return (<>
    <Palco cam={[lerp(1000, 1300, smooth(ramp(f, 0, ul))), 1150, zoom(f, 1.15) * (1 + 0.06 * pulse(f, co, 12)), 1.0]} luz="vivo">
      <Concurso f={f} />
      <rect x={1640} y={620} width={280} height={220} fill="#fffdf4" stroke={INK} strokeWidth={7} />
      <DesenhoTorto x={1780} y={730} s={0.7} rot={-3} />
      <Pessoa f={f} x={1600} y={1790} h={KID} {...LIPE} seed={2} expr="curioso" look={0.4} gesto="segura" />
      <NoOmbro f={f} x={1600} y={1790} h={KID} gordo={1.3} fraco={0.4} />
      {[500, 850].map((x, k) => <Pessoa key={k} f={f} x={x} y={1790} h={KID} {...GENTE[k + 3]} seed={40 + k} expr="sorriso" look={0.4} gesto="comemora" />)}
    </Palco>
  </>);
  return (<>
    <Palco cam={[1720, 1050, zoom(f - ul, 1.6) * (1 + 0.1 * pulse(f, ul + 2, 12)), 1.7]} luz="vivo">
      <Concurso f={f} />
      <rect x={1640} y={620} width={280} height={220} fill="#fffdf4" stroke={INK} strokeWidth={7} />
      <DesenhoTorto x={1780} y={730} s={0.7} rot={-3} />
      <g transform={`translate(1880,640) scale(${pop(f, ul)})`}><circle r={58} fill="#9a9aa8" stroke={INK} strokeWidth={7} />
        <path d="M-30,40 L-45,130 L-10,110 L0,140 L15,40 Z" fill="#9a9aa8" stroke={INK} strokeWidth={6} />
        <text y={16} textAnchor="middle" fontFamily="Anton" fontSize={40} fill="#fff">ÚLTIMO</text></g>
      <Pessoa f={f} x={1600} y={1790} h={KID} {...LIPE} seed={2} expr="preocupado" look={0.6} gesto="cabeca" lagrima={((f - ul) / 40) % 1} />
      <NoOmbro f={f} x={1600} y={1790} h={KID} gordo={1.3} fraco={0.6} />
    </Palco>
    <Selo f={f} t="ÚLTIMO LUGAR" y={360} de={ul + 2} size={66} cor="#6a6a7a" />
  </>);
};

// 13: Ele rasgou o desenho e gritou: Chega! Eu não sirvo pra isso!
const s13 = (f) => {
  const ra = wt(13, 'rasgou') - 4, ch = wt(13, 'Chega') - 3;
  if (f < ch) return (<Palco cam={[1104 + kick(f, ra + 4, 12), 1350, zoom(f, 1.9) * (1 + 0.1 * pulse(f, ra, 10)), 1.6]} luz="tarde">
    <Quarto luz="tarde" f={f} />
    <Pessoa f={f} x={1104} y={1790} h={KID} {...LIPE} seed={2} expr="bravo" look={0} gesto={f >= ra ? 'ombros' : 'segura'} />
    <NoOmbro f={f} x={1104} y={1790} h={KID} gordo={1.3} fraco={0.6} />
    <DesenhoTorto x={1104} y={1790 - KID * 0.5} s={0.8} rasgo={easeOut(ramp(f, ra, ra + 10))} />
    {f >= ra && <TextoPalco f={f} t="RRRASG!" x={1104} y={1000} de={ra + 2} size={90} rot={-6} cor="#ffffff" />}
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, ch), 1.0]} luz="tarde" desfoque={14}><Quarto luz="tarde" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="bravo" look={0.2} s={0.85} dx={-70} shake={0.5} boca={boca(13, f, 'Chega', 'isso')} />
    <PassaroClose f={f} gordo={1.2} fraco={0.75} fecha />
    <Balao f={f} t="CHEGA! EU NÃO SIRVO PRA ISSO!" x={540} y={380} de={ch} size={62} />
  </>);
};

// 14: Naquela noite, o passarinho dele foi pra janela, pronto pra ir embora.
const s14 = (f) => {
  const ja = wt(14, 'janela') - 4, pr = wt(14, 'pronto') - 3, em = wt(14, 'embora') - 4;
  const ls = KID / 760, lx = 1850, ly = 1300 + 0.28 * KID;
  const t = smooth(ramp(f, 6, ja + 6));
  const x = lerp(lx - 192 * ls, 600, t), y = lerp(ly - 432 * ls, 905, t) - Math.abs(Math.sin(t * Math.PI * 3)) * 120;
  if (f < pr) return (<Palco cam={[clamp(x, 640, 1650), 1150, zoom(f, 1.3), 1.0]} luz="noite_fab">
    <Quarto luz="noite" f={f} /><Parapeito />
    <Pessoa f={f} x={lx} y={ly} h={KID} {...LIPE_PIJAMA} seed={2} expr="bravo" look={0.6} gesto="maos_peito" />
    <Passaro f={f} x={x} y={y} r={66 * ls} gordo={1.2} fraco={0.6} flip />
  </Palco>);
  return (<Palco cam={[560, 820, zoom(f - pr, 2.8) * (1 + 0.08 * pulse(f, em, 12)), 2.2]} luz="noite_fab">
    <Quarto luz="noite" f={f} /><Parapeito />
    <Passaro f={f} x={600} y={905} r={66 * ls} gordo={1.2} fraco={0.6} flip={f < em} rot={f >= em ? -10 : 0} />
    {f >= em && <TextoPalco f={f} t="TCHAU..." x={560} y={640} de={em} size={60} rot={-6} cor="#ffffff" />}
  </Palco>);
};

// 15: Mas de madrugada, o Lipe ouviu um barulhinho na janela.
const s15 = (f) => {
  const ou = wt(15, 'ouviu') - 4, ba = wt(15, 'barulhinho') - 4;
  const ls = KID / 760, lx = 1850, ly = 1300 + 0.28 * KID;
  if (f < ou) return (<>
    <Palco cam={[1700, 1150, zoom(f, 1.8), 1.5]} luz="noite_fab">
      <Quarto luz="noite" f={f} />
      <Pessoa f={f} x={lx} y={ly} h={KID} {...LIPE_PIJAMA} seed={2} expr="neutro" look={-0.4} gesto="cabeca" tilt={-8} />
    </Palco>
    <Selo f={f} t="DE MADRUGADA" y={360} de={2} size={62} cor="#4d79b3" />
  </>);
  return (<Palco cam={[lerp(900, 640, smooth(ramp(f, ou, D(15)))), 900, zoom(f - ou, 1.8) * (1 + 0.08 * pulse(f, ba, 12)), 1.2]} luz="noite_fab">
    <Quarto luz="noite" f={f} /><Parapeito />
    <path d="M760,520 Q700,600 760,700 L760,900 L700,900 Q640,700 700,560 Z" fill="#141030" opacity={0.6 * ramp(f, ba, ba + 6)} />
    <Pessoa f={f} x={lx} y={ly} h={KID} {...LIPE_PIJAMA} seed={2} expr="curioso" look={-1} gesto="segura" />
    {f >= ba && <TextoPalco f={f} t="TEC... TEC..." x={560} y={560} de={ba} size={70} rot={-6} cor="#fff6c0" />}
  </Palco>);
};

// 16: Era a mãe. De camisola, com um saquinho de migalha na mão.
const s16 = (f) => {
  const ma = wt(16, 'mae') - 4, de = wt(16, 'De') - 3, mi = wt(16, 'migalha') - 4;
  if (f < de) return (<>
    <Palco cam={[800, 1150, zoom(f, 1.6) * (1 + 0.12 * pulse(f, ma, 12)), 1.35]} luz="noite_fab" flash={pulse(f, ma, 5) * 0.5}>
      <Quarto luz="noite" f={f} /><Parapeito />
      <Pessoa f={f} x={950} y={1730} h={ADU} {...MAE_CAM} seed={5} expr="neutro" look={-0.8} braco_d={2.45} braco_e={-0.4} flip />
      <Passaro f={f} x={600} y={905} r={60} gordo={1.2} fraco={0.6} />
    </Palco>
    <Selo f={f} t="ERA A MÃE" y={360} de={ma} size={72} cor="#e0583a" />
  </>);
  return (<Palco cam={[640, 960, zoom(f - de, 2.5) * (1 + 0.08 * pulse(f, mi, 12)), 2.0]} luz="noite_fab">
    <Quarto luz="noite" f={f} /><Parapeito />
    <Pessoa f={f} x={950} y={1730} h={ADU} {...MAE_CAM} seed={5} expr="sorriso" look={-0.8} braco_d={2.45} braco_e={-0.4} flip />
    <Saquinho x={560} y={880} s={0.85 * pop(f, de)} rot={-15} />
    <Passaro f={f} x={430} y={935} r={60} gordo={1.2} fraco={0.6} bica={f >= mi ? 1 : 0} />
    <Migalhas x={520} y={935} n={10} larg={140} k={ramp(f, mi, mi + 6)} seed="s16" />
  </Palco>);
};

// 17: Ela dava de comer pro passarinho dele e sussurrava: Aguenta. Ele ainda vai precisar de você.
const s17 = (f) => {
  const co = wt(17, 'comer') - 4, su = wt(17, 'sussurrava') - 3, ag = wt(17, 'Aguenta') - 3;
  if (f < ag) return (<Palco cam={[lerp(700, 520, smooth(ramp(f, 0, ag))), 930, zoom(f, 3.0), 2.4]} luz="noite_fab">
    <Quarto luz="noite" f={f} /><Parapeito />
    <Pessoa f={f} x={950} y={1730} h={ADU} {...MAE_CAM} seed={5} expr="sorriso" look={-0.8} braco_d={2.45 + 0.1 * Math.sin(f * 0.5)} braco_e={-0.4} flip />
    {Array.from({length: 4}, (_, i) => { const t = ((f * 0.04 + i / 4) % 1); return <ellipse key={i} cx={560 - i * 10} cy={lerp(880, 935, t)} rx={8} ry={6} fill="#d9a05b" stroke={INK} strokeWidth={3} />; })}
    <Passaro f={f} x={430} y={935} r={60} gordo={1.2} fraco={lerp(0.6, 0.3, ramp(f, co, ag))} bica={1} />
    <Migalhas x={500} y={935} n={8} larg={120} seed="s17" />
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, ag), 1.0]} luz="noite_fab" desfoque={14}><Quarto luz="noite" f={f} /></Palco>
    <Close f={f} {...MAE_CAM} expr="sorriso" look={-0.5} s={0.95} boca={boca(17, f, 'Aguenta', 'voce') * 0.5} />
    <Balao f={f} t="AGUENTA. ELE AINDA VAI PRECISAR DE VOCÊ." x={540} y={370} de={ag} size={56} />
  </>);
};

// 18: As migalhas da janela. Todo dia. Era ela.
const s18 = (f) => {
  const to = wt(18, 'Todo') - 3, er = wt(18, 'Era') - 3;
  if (f < to) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="noite_fab" desfoque={14}><Quarto luz="noite" f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr="choque" look={-0.6} s={0.95} lagrima={(f / 40) % 1} />
  </>);
  if (f < er) {
    const n = Math.min(2, Math.floor((f - to) / 9));
    return (<>
      <Palco cam={[560, 900, zoom(f - to, 2.6 + 0.15 * n), 2.1]} luz={['noite_fab', 'tarde', 'noite_fab'][n]}>
        <Quarto luz={n === 1 ? 'tarde' : 'noite'} f={f} /><Parapeito />
        <Pessoa f={f} x={950} y={1730} h={ADU} {...MAE_CAM} seed={5} expr="sorriso" look={-0.8} braco_d={2.45} braco_e={-0.4} flip />
        <Migalhas x={500} y={935} n={10} larg={160} seed={`d${n}`} />
      </Palco>
      <Selo f={f} t="TODO DIA" y={360} de={to} size={72} cor="#4d79b3" rot={-4 + 3 * n} />
    </>);
  }
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, er), 1.0]} luz="tarde" desfoque={14}><Quarto luz="noite" f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr="preocupado" look={0} s={0.95} lagrima={((f - er) / 40) % 1} />
    <Selo f={f} t="ERA ELA" y={360} de={er + 2} size={80} cor="#e0583a" />
  </>);
};

// 19: No outro dia, o Lipe achou no armário da mãe uma gaiolinha velha e vazia. Na plaquinha: Cantora.
const s19 = (f) => {
  const ar = wt(19, 'armario') - 4, ga = wt(19, 'gaiolinha') - 4, va = wt(19, 'vazia') - 4, ca = wt(19, 'Cantora') - 4;
  if (f < ga) return (<Palco cam={[lerp(900, 1150, smooth(ramp(f, 0, ga))), 1200, zoom(f, 1.15), 1.05]} luz="vivo">
    <QuartoMae f={f} aberto={smooth(ramp(f, ar, ar + 14))} />
    <Pessoa f={f} x={lerp(500, 760, ramp(f, 0, ar))} y={1790} h={KID} {...LIPE} seed={2} expr={f >= ar + 10 ? 'choque' : 'curioso'} look={0.8} walk={f < ar ? 0.6 : 0} gesto={f >= ar ? 'aponta' : null} />
    <NoOmbro f={f} x={lerp(500, 760, ramp(f, 0, ar))} y={1790} h={KID} gordo={1.2} fraco={0.3} />
  </Palco>);
  return (<>
    <Palco cam={[1270, 620, zoom(f - ga, 3.0) * (1 + 0.1 * pulse(f, ca, 12)), 2.4]} luz={f >= va ? 'tarde' : 'vivo'}>
      <QuartoMae f={f} aberto={1} />
      <Poeira f={f} x={1270} y={600} de={ga} r={260} n={16} cor="#fff3c0" />
      <g opacity={pop(f, ca)}><rect x={1270 - 150} y={640} width={300} height={80} rx={14} fill="#fff6e2" stroke={INK} strokeWidth={7} />
        <text x={1270} y={702} textAnchor="middle" fontFamily="Anton" fontSize={64} fill={INK}>CANTORA</text></g>
    </Palco>
  </>);
};

// 20: O passarinho da mãe tinha ido embora fazia muito tempo. Ninguém deu migalha pra ele.
const s20 = (f) => {
  const em = wt(20, 'embora') - 4, ni = wt(20, 'Ninguem') - 3;
  if (f < ni) {
    const t = easeOut(ramp(f, em, em + 30)), ms = ADU / 760;
    return (<>
      <Palco cam={[1104, 1150, zoom(f, 1.35), 1.2]} luz="sepia">
        <Palquinho f={f} />
        <Pessoa f={f} x={1104} y={1700} h={ADU} {...MAE} seed={5} expr={f >= em + 10 ? 'preocupado' : 'sorriso'} look={f >= em ? -0.2 : 0.3} gesto={f >= em + 10 ? 'maos_peito' : 'up'}
          boca={f < em ? 0.3 + 0.3 * Math.abs(Math.sin(f * 0.25)) : 0} />
        <Passaro f={f} x={lerp(1104 + 192 * ms, 1900, t)} y={lerp(1700 - 432 * ms, 100, t)} r={55} cor={AMAR} voa={f >= em ? 1 : 0} />
        <Notas f={f} x={1104} y={900} n={3} k={1 - ramp(f, em, em + 10)} s={0.9} />
      </Palco>
      <Selo f={f} t="HÁ MUITO TEMPO" y={360} de={2} size={62} cor="#8a5a32" />
    </>);
  }
  return (<Palco cam={[1270, 640, zoom(f - ni, 2.8), 2.2, -3]} luz="tarde">
    <QuartoMae f={f} aberto={1} />
    <Pena x={1270 + 60 * Math.sin(f * 0.15)} y={lerp(300, 700, ramp(f, ni, ni + 60))} s={1.2} rot={30 * Math.sin(f * 0.15)} />
  </Palco>);
};

// 21: E ela passou a vida inteira dando migalha pro sonho dos outros.
const s21 = (f) => {
  const vi = wt(21, 'vida') - 4, ou = wt(21, 'outros') - 4;
  const aves = [[600, 1800, AZUL, 1.3], [1500, 1810, '#8be07a', 1], [1750, 1790, ROSA, 0.9], [380, 1820, '#ffb02e', 1]];
  return (<Palco cam={[lerp(1250, 1104, smooth(ramp(f, 0, D(21)))), 1300, zoom(f, 1.25) * (1 + 0.1 * pulse(f, ou, 12)), 1.1]} luz="tarde">
    <Quintal luz="tarde" f={f} />
    <Pessoa f={f} x={1104} y={1780} h={ADU} {...MAE} seed={5} expr="sorriso" look={Math.sin(f * 0.1)} braco_d={1.2 + 0.4 * Math.abs(Math.sin(f * 0.3))} braco_e={-0.5} />
    <Saquinho x={1104 - 150} y={1780 - 560} s={0.8} />
    <Migalhas x={1104} y={1830} n={22} larg={1400} seed="q" />
    {aves.map(([x, y, c, g], i) => <Passaro key={i} f={f + i * 9} x={x} y={y} r={55} cor={c} gordo={g} bica={1} flip={x > 1104} s={pop(f, vi - 10 + i * 4)} />)}
    {f >= ou && <circle cx={1104 + 192 * ADU / 760} cy={1780 - 520 * ADU / 760} r={70} fill="none" stroke="#ffffff" strokeWidth={10} strokeDasharray="18 16" opacity={pop(f, ou)} />}
  </Palco>);
};

// 22: À noite, o Lipe achou a mãe lavando a louça.
const s22 = (f) => {
  const la = wt(22, 'lavando') - 4;
  return (<Palco cam={[lerp(1000, 1350, smooth(ramp(f, 0, D(22)))), 1250, zoom(f, 1.35), 1.2]} luz="noite_fab">
    <Cozinha luz="noite" f={f} />
    <Pessoa f={f} x={1520} y={1730} h={ADU} {...MAE} seed={5} expr="neutro" look={0.2} gesto="segura" tilt={3 * Math.sin(f * 0.1)} />
    <Prato x={1520} y={1730 - 0.45 * ADU} rot={10 * Math.sin(f * 0.2)} />
    <Bolhas f={f} x={1520} y={1730 - 0.5 * ADU} />
    <Pessoa f={f} x={lerp(500, 1000, easeOut(ramp(f, 0, la + 10)))} y={1790} h={KID} {...LIPE_PIJAMA} seed={2} expr="curioso" look={0.8} walk={f < la + 10 ? 0.6 : 0} gesto={f >= la + 10 ? 'maos_peito' : null} />
    <NoOmbro f={f} x={lerp(500, 1000, easeOut(ramp(f, 0, la + 10)))} y={1790} h={KID} gordo={1.2} fraco={0.3} />
  </Palco>);
};

// 23: Mãe, canta pra mim? Aquela da louça.
const s23 = (f) => {
  const aq = wt(23, 'Aquela') - 3;
  if (f < aq) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="noite_fab" desfoque={14}><Cozinha luz="noite" f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr="preocupado" look={0.4} s={0.85} dx={-70} boca={boca(23, f, 'Mae', 'mim')} />
    <PassaroClose f={f} gordo={1.2} fraco={0.3} />
    <Balao f={f} t="MÃE, CANTA PRA MIM?" x={540} y={380} de={2} size={64} />
  </>);
  return (<>
    <Palco cam={[1550, 1100, zoom(f - aq, 2.0), 1.7]} luz="noite_fab">
      <Cozinha luz="noite" f={f} />
      <Pessoa f={f} x={1650} y={1730} h={ADU} {...MAE} seed={5} expr="choque" look={-0.8} gesto="segura" flip />
      <Prato x={1650} y={1730 - 0.45 * ADU} />
    </Palco>
    <Balao f={f} t="AQUELA DA LOUÇA." x={540} y={380} de={aq} size={64} />
  </>);
};

// 24: Ela ficou vermelha. Riu. E cantou. Baixinho no começo. Depois, alto.
const s24 = (f) => {
  const ve = wt(24, 'vermelha') - 4, ri = wt(24, 'Riu') - 3, ca = wt(24, 'cantou') - 4, al = wt(24, 'alto') - 4;
  if (f < ca) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="noite_fab" desfoque={14}><Cozinha luz="noite" f={f} /></Palco>
    <Close f={f} {...MAE} expr={f >= ri ? 'sorriso' : 'preocupado'} look={-0.3} s={0.95} boca={f >= ri ? 0.4 + 0.3 * Math.abs(Math.sin(f * 0.6)) : 0} />
    <Corado f={f} s={0.95} k={ramp(f, ve, ve + 8)} />
  </>);
  const forte = ramp(f, al, al + 8);
  return (<Palco cam={[1310, 1150, zoom(f - ca, lerp(1.7, 1.25, smooth(ramp(f, al - 10, al + 10)))) * (1 + 0.1 * pulse(f, al, 12)), 1.35]} luz="noite_fab">
    <Cozinha luz="noite" f={f} />
    <Notas f={f} x={1500} y={1000} n={lerp(3, 8, forte) | 0} s={lerp(0.6, 1.1, forte)} larg={lerp(250, 900, forte)} alt={lerp(400, 800, forte)} />
    <Pessoa f={f} x={1500} y={1730} h={ADU} {...MAE} seed={5} expr="sorriso" look={-0.5} gesto={f >= al ? 'up' : 'maos_peito'} flip boca={0.3 + 0.5 * Math.abs(Math.sin(f * 0.3)) * (0.5 + forte)} tilt={5 * Math.sin(f * 0.15)} />
    <Pessoa f={f} x={1080} y={1790} h={KID} {...LIPE_PIJAMA} seed={2} expr="sorriso" look={0.7} gesto={f >= al ? 'comemora' : 'maos_peito'} />
    <NoOmbro f={f} x={1080} y={1790} h={KID} gordo={1.2} fraco={lerp(0.3, 0, forte)} />
  </Palco>);
};

// 25: E pela janela entrou um passarinho pequeno, amarelo, que pousou no ombro dela.
const s25 = (f) => {
  const en = wt(25, 'entrou') - 4, am = wt(25, 'amarelo') - 4, po = wt(25, 'pousou') - 4;
  const ms = ADU / 760, mx = 1200;
  if (f < po) {
    const t = smooth(ramp(f, en, po));
    const x = lerp(450, mx - 192 * ms, t), y = lerp(620, 1730 - 432 * ms, t) - Math.sin(t * Math.PI) * 250;
    return (<Palco cam={[lerp(700, 1150, t), lerp(900, 1100, t), zoom(f, 1.5) * (1 + 0.08 * pulse(f, am, 12)), 1.3]} luz="noite_fab">
      <Cozinha luz="noite" f={f} />
      <Notas f={f} x={mx} y={1000} n={5} s={0.8} larg={500} />
      <Pessoa f={f} x={mx} y={1730} h={ADU} {...MAE} seed={5} expr="sorriso" look={-0.6} gesto="maos_peito" flip boca={0.3 + 0.3 * Math.abs(Math.sin(f * 0.3))} />
      <Passaro f={f} x={x} y={y} r={55} cor={AMAR} voa={1} s={pop(f, en - 4)} />
      {f >= am && <Brilho x={x + 60} y={y - 80} r={34} />}
    </Palco>);
  }
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, po), 1.0]} luz="noite_fab" desfoque={14}><Cozinha luz="noite" f={f} /></Palco>
    <Close f={f} {...MAE} expr="sorriso" look={0.6} s={0.85} dx={70} lagrima={((f - po) / 45) % 1} />
    <PassaroClose f={f} dx={70} lado={-1} cor={AMAR} s={0.85} />
    <SobreClose f={f} s={0.85} dx={70}>{[0, 1, 2].map((i) => <Brilho key={i} x={-260 + i * 40} y={-480 + 60 * Math.sin(f * 0.2 + i)} r={20} />)}</SobreClose>
  </>);
};

// 26: E o do Lipe, gordinho e desajeitado, voltou a voar. Torto, mas voou.
const s26 = (f) => {
  const vo = wt(26, 'voltou') - 4, to = wt(26, 'Torto') - 3, vu = wt(26, 'voou') - 4;
  const ls = KID / 760;
  if (f < to) {
    const t = ramp(f, vo, to);
    return (<Palco cam={[1000, 1250, zoom(f, 1.9), 1.6]} luz="noite_fab">
      <Cozinha luz="noite" f={f} />
      <Pessoa f={f} x={900} y={1790} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= vo ? 'choque' : 'curioso'} look={0.6} gesto={f >= vo ? 'up' : 'segura'} />
      <Passaro f={f} x={900 + 192 * ls + t * 200 + 30 * Math.sin(f * 0.5)} y={1790 - 432 * ls - t * 380 + 40 * Math.sin(f * 0.7)} r={66 * ls} gordo={1.3} voa={f >= vo ? 1 : 0} rot={f >= vo ? 25 * Math.sin(f * 0.4) : 0} />
    </Palco>);
  }
  return (<Palco cam={[1150, 1150, zoom(f - to, 1.3) * (1 + 0.1 * pulse(f, vu, 12)), 1.15]} luz="noite_fab">
    <Cozinha luz="noite" f={f} />
    <Passaro f={f} x={1104 + 500 * Math.cos(f * 0.07)} y={700 + 120 * Math.sin(f * 0.14) + 40 * Math.sin(f * 0.6)} r={60} gordo={1.3} voa={1} rot={20 * Math.sin(f * 0.5)} flip={Math.sin(f * 0.07) > 0} />
    <Passaro f={f} x={1104 + 420 * Math.cos(f * 0.07 + 2)} y={620 + 100 * Math.sin(f * 0.14 + 2)} r={50} cor={AMAR} voa={1} flip={Math.sin(f * 0.07 + 2) > 0} />
    <Pessoa f={f} x={1300} y={1730} h={ADU} {...MAE} seed={5} expr="sorriso" look={-0.5} gesto="comemora" flip />
    <Pessoa f={f} x={900} y={1790 - Math.abs(Math.sin(f * 0.3)) * 40} h={KID} {...LIPE_PIJAMA} seed={2} expr="sorriso" look={0.5} gesto="comemora" />
    {f >= vu && <Confete f={f} x={1104} y={200} de={vu} n={80} larg={1500} seed="fim" />}
    {f >= vu && <TextoPalco f={f} t="VOOU!" x={1104} y={420} de={vu} size={110} rot={-6} cor="#ffd640" />}
  </Palco>);
};

// 27: Quem alimenta o seu sonho também já teve um. Pergunta qual era.
const s27 = (f) => (<>
  <Palco cam={[1104, 1200, 1.3 * (1 + 0.0015 * f), 1.0 + 0.0015 * f]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <Pessoa f={f} x={1250} y={1330 + 0.28 * ADU} h={ADU} {...MAE} seed={5} expr="sorriso" look={-0.6} gesto="abraco" flip />
    <NoOmbro f={f} x={1250} y={1330 + 0.28 * ADU} h={ADU} cor={AMAR} r={52} flip />
    <Pessoa f={f} x={900} y={1330 + 0.28 * KID} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} gesto="abraco" />
    <NoOmbro f={f} x={900} y={1330 + 0.28 * KID} h={KID} gordo={1.3} />
    <SofaFrente />
  </Palco>
  <Moral f={f} de={4} size={70} linhas={['QUEM ALIMENTA', 'O SEU *SONHO*', 'TAMBÉM JÁ TEVE UM.', 'PERGUNTA *QUAL* ERA.']} />
</>);

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24, s25, s26, s27];
