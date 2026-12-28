// Fábula "Os nós do pai" (29/12/2026) — original, com as MUDANÇAS DE 05/12.
// Nesta cidade, toda promessa quebrada vira um nó no dedo. O nó não aparece em quem promete: aparece em quem fica esperando.
import React from 'react';
import {Palco, Pessoa, Close, Cabeca, Texto, Selo, Moral, Balao, Sala, SofaFrente, Cozinha, Quarto, Rua, Patio, Escola, Quintal,
  Brilho, Poeira, Pufe, TextoPalco, Bola, GESTOS,
  LIPE, LIPE_PIJAMA, PAI, GENTE, KID, ADU, INK, mul,
  wt, boca, dur, lerp, ramp, smooth, easeOut, back, kick, pulse, camClose} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const Tela = ({children}) => (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>{children}</svg>);
const At = ({x, y, s = 1, rot = 0, children}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>{children}</g>;
const fala = (f, v = 0.5) => 0.25 + v * Math.abs(Math.sin(f * 0.5));
const VERM = '#e0322a', PAPEL = '#fff6dc';

// ---------------------------------------------------------------- nós de barbante
/** um nó vermelho (laço) centrado em 0,0 */
const No = ({s = 1, rot = 0, f = 0, seed = 0}) => (<g transform={`rotate(${rot + 4 * Math.sin(f * 0.15 + seed)}) scale(${s})`}>
  <path d="M0,0 C-40,-40 -70,-5 -50,18 C-35,34 -10,14 0,0 C10,14 35,34 50,18 C70,-5 40,-40 0,0 Z" fill={VERM} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <path d="M-6,4 C-14,30 -22,48 -30,62 M6,4 C12,30 22,46 34,58" stroke={VERM} strokeWidth={10} fill="none" strokeLinecap="round" />
  <circle r={12} fill={mul(VERM, 0.8)} stroke={INK} strokeWidth={6} /></g>);

/** posição da mão (coordenadas do boneco de 760) para um ângulo de braço */
const mao = (side, a) => [side * (140 + 205 * Math.sin(a)), -400 + 205 * Math.cos(a)];
const angulos = (f, gesto, walk) => { let [ae, ad] = (GESTOS[gesto] || GESTOS.caido)(f);
  if (walk && !gesto) { const pe = 0.42 * Math.sin(f * 0.32); ae = 0.25 - pe * 0.8; ad = 0.25 + pe * 0.8; } return [ae, ad]; };

/** desenha `children` (coordenadas do boneco) no mesmo lugar do corpo de uma <Pessoa> */
const Sobre = ({f = 0, x, y, h = 1000, seed = 2, flip = false, walk = 0, tilt = null, children}) => {
  const s = h / 760, fase = f * 0.32;
  const bob = walk ? Math.abs(Math.sin(fase)) * 16 : 3 * Math.sin(f * 0.11 + seed), tl = tilt === null ? 1.2 * Math.sin(f * 0.045 + seed) : tilt;
  return <g transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1) translate(0,${-bob}) rotate(${tl}) scale(${s})`}>{children}</g>;
};
/** <Pessoa> com nós nas mãos (nos 0..1), vaso pendurado na mão direita, nós nos pés, mãos no bolso */
const P = ({nos = 0, vaso = false, pes = 0, bolso = false, ...p}) => {
  const [ae, ad] = bolso ? [-0.2, -0.2] : angulos(p.f, p.gesto, p.walk);
  const [xe, ye] = mao(-1, ae), [xd, yd] = mao(1, ad);
  return (<g><Pessoa {...p} gesto={bolso ? null : p.gesto} braco_e={bolso ? -0.2 : null} braco_d={bolso ? -0.2 : null} />
    <Sobre {...p}>
      {pes > 0 && [-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 57},-6)`}><No s={0.9 * pes} f={p.f} seed={sd} /></g>)}
      {nos > 0 && !bolso && [[xe, ye], [xd, yd]].map(([x, y], i) => <g key={i} transform={`translate(${x},${y})`}>
        {[0, 1, 2].map((k) => <g key={k} transform={`translate(${(k - 1) * 26},${-10 + k * 14})`}><No s={0.62 * nos * (1 - k * 0.12)} rot={(k - 1) * 30 + i * 20} f={p.f} seed={k + i} /></g>)}</g>)}
      {bolso && [-1, 1].map((sd) => <rect key={sd} x={sd * 99 - 46} y={-235} width={92} height={70} rx={12} fill={mul(p.calca || '#5a5f6b', 0.85)} stroke={INK} strokeWidth={9} />)}
      {vaso && <g transform={`translate(${xd},${yd})`}><Vaso f={p.f} /></g>}
    </Sobre></g>);
};
const Lipe = (p) => <P h={KID} seed={2} {...LIPE} {...p} />;
const LipeP = (p) => <P h={KID} seed={2} {...LIPE_PIJAMA} {...p} />;
const Pai = (p) => <P h={ADU} seed={9} nos={1} {...PAI} {...p} />;
const VIZ = {...GENTE[0]}, VEND = {...GENTE[2]};
const Desf = ({f, de = 0, luz = 'vivo', children, z0 = 1.2}) => (<Palco cam={[1104, 1150, camClose(f, z0, 1.0, de), 1.0]} luz={luz} desfoque={14}>{children}</Palco>);
const CL = (p) => <Close s={0.86} {...LIPE} {...p} />;
const CLP = (p) => <Close s={0.86} {...LIPE_PIJAMA} {...p} />;
const CP = (p) => <Close s={0.76} {...PAI} {...p} />;

// ---------------------------------------------------------------- objetos
/** vaso de planta pendurado por três cordinhas (o gancho fica em 0,0) */
const Vaso = ({f = 0}) => (<g transform={`rotate(${6 * Math.sin(f * 0.12)})`}>
  {[-60, 0, 60].map((dx) => <line key={dx} x1={0} y1={0} x2={dx} y2={190} stroke="#8a6a3a" strokeWidth={6} />)}
  <path d="M-80,190 L80,190 L60,320 L-60,320 Z" fill="#c8643a" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <rect x={-90} y={176} width={180} height={34} rx={10} fill="#d9774a" stroke={INK} strokeWidth={8} />
  {[[-70, -40], [-30, -80], [20, -95], [60, -50], [0, -60]].map(([a, b], i) => <ellipse key={i} cx={a} cy={176 + b} rx={34} ry={60} transform={`rotate(${a * 0.6},${a},${176 + b})`} fill={i % 2 ? '#3f9a52' : '#5ab86a'} stroke={INK} strokeWidth={7} />)}
  {[-40, 30].map((a) => <path key={a} d={`M${a},320 q${a > 0 ? 30 : -30},80 ${a > 0 ? 10 : -10},160`} stroke="#3f9a52" strokeWidth={14} fill="none" strokeLinecap="round" />)}</g>);

/** mão grande (coordenadas da saída). nos = nº de nós por dedo [mindinho..indicador, polegar]; tags = etiquetinhas */
const MaoG = ({f, x = 540, y = 1100, s = 1, rot = 0, pele = PAI.pele, manga = PAI.roupa, nos = [2, 2, 2, 2, 1], tags = false, de = -99, plim = null, brilho = false}) => {
  const k = back(ramp(f, de, de + 9)) * s; if (k <= 0.01) return null;
  const dedos = [[-120, -250, 170], [-42, -300, 210], [36, -310, 220], [114, -280, 195]];
  return (<g transform={`translate(${x},${y + 10 * Math.sin(f * 0.1)}) rotate(${rot}) scale(${k})`}>
    <path d="M-150,170 L150,170 L170,520 L-170,520 Z" fill={manga} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <rect x={-160} y={140} width={320} height={60} rx={20} fill={mul(manga, 0.82)} stroke={INK} strokeWidth={9} />
    {dedos.map(([dx, top, h], i) => <rect key={i} x={dx - 36} y={top} width={72} height={h + 120} rx={36} fill={pele} stroke={INK} strokeWidth={10} />)}
    <rect x={-190} y={-80} width={110} height={70} rx={35} transform="rotate(-38,-150,-40)" fill={pele} stroke={INK} strokeWidth={10} />
    <rect x={-165} y={-130} width={330} height={300} rx={90} fill={pele} stroke={INK} strokeWidth={10} />
    <rect x={-168} y={-160} width={110} height={60} fill={pele} />
    {dedos.map(([dx, top], i) => Array.from({length: nos[i] || 0}, (_, j) => <g key={i + '-' + j} transform={`translate(${dx},${top + 70 + j * 62})`}>
      <ellipse rx={44} ry={14} fill="none" stroke={VERM} strokeWidth={12} /><No s={0.7} rot={i * 15 - 20} f={f} seed={i * 3 + j} />
      {tags && j === 0 && <g transform={`rotate(${-10 + i * 8 + 5 * Math.sin(f * 0.1 + i)})`}><line x1={0} y1={30} x2={0} y2={120} stroke={VERM} strokeWidth={5} />
        <path d="M-34,120 L34,120 L34,190 L-34,190 Z" fill={PAPEL} stroke={INK} strokeWidth={6} /><circle cx={0} cy={132} r={6} fill={INK} /></g>}</g>))}
    {(nos[4] || 0) > 0 && <g transform="translate(-160,-60) rotate(-38)"><ellipse rx={40} ry={13} fill="none" stroke={VERM} strokeWidth={12} /><No s={0.65} f={f} seed={9} /></g>}
    {brilho && [[-150, -380], [170, -330], [0, -420]].map(([a, b], i) => <g key={i} transform={`translate(${a},${b}) scale(${0.8 + 0.3 * Math.sin(f * 0.3 + i)})`}>
      <path d="M0,-40 L10,-10 L40,0 L10,10 L0,40 L-10,10 L-40,0 L-10,-10 Z" fill="#fff6a0" stroke={INK} strokeWidth={5} /></g>)}
    {plim !== null && f >= plim && f < plim + 16 && <g transform={`translate(0,-470) scale(${back(ramp(f, plim, plim + 6))})`}>
      <text textAnchor="middle" fontFamily="Archivo" fontSize={120} fill="#ffd640" stroke={INK} strokeWidth={14} paintOrder="stroke">PLIM!</text></g>}
  </g>);
};
/** etiquetinha grande com uma promessa escrita (coordenadas da saída) */
const Etiqueta = ({f, linhas, x = 540, y = 760, de = 0, rot = -5, assina = true}) => {
  if (f < de) return null; const k = back(ramp(f, de, de + 8));
  return (<g transform={`translate(${x},${y + 8 * Math.sin(f * 0.12)}) rotate(${rot + 2 * Math.sin(f * 0.1)}) scale(${k * 0.95})`}>
    <path d="M0,-330 C-30,-400 30,-440 0,-520" stroke={VERM} strokeWidth={12} fill="none" />
    <path d="M-420,-260 L-330,-330 L420,-330 L420,300 L-420,300 Z" fill={PAPEL} stroke={INK} strokeWidth={12} strokeLinejoin="round" />
    <circle cx={-330} cy={-250} r={20} fill="#fff" stroke={INK} strokeWidth={8} />
    {[-150, -30, 90, 210].map((yy) => <line key={yy} x1={-360} y1={yy + 30} x2={370} y2={yy + 30} stroke="#9fc4e8" strokeWidth={4} />)}
    {linhas.map((l, i) => <text key={i} x={0} y={-130 + i * 120} textAnchor="middle" fontFamily="Archivo" fontSize={64} fill="#2f4f9a" transform="skewX(-8)">{l}</text>)}
    {assina && <text x={300} y={265} textAnchor="end" fontFamily="Archivo" fontSize={62} fill={VERM} transform="skewX(-8)">— LIPE</text>}</g>);
};
const Plim = ({f, de, x, y, size = 110, cor = '#ffd640'}) => <TextoPalco f={f} t="PLIM!" x={x} y={y} de={de} size={size} rot={-6} cor={cor} />;

const Carro = ({x, y, s = 1, capo = 0}) => (<At x={x} y={y} s={s}>
  <path d="M-520,-110 L-470,-260 L-250,-270 L-130,-420 L230,-420 L360,-270 L520,-240 L540,-110 Z" fill="#3aa0b0" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <path d="M-110,-395 L210,-395 L310,-275 L-200,-275 Z" fill="#bfe3f5" stroke={INK} strokeWidth={8} /><line x1={60} y1={-395} x2={60} y2={-275} stroke={INK} strokeWidth={8} />
  {[-330, 340].map((cx) => <g key={cx}><circle cx={cx} cy={-100} r={95} fill="#2a2d3a" stroke={INK} strokeWidth={10} /><circle cx={cx} cy={-100} r={38} fill="#c8ccd6" stroke={INK} strokeWidth={7} /></g>)}
  <circle cx={500} cy={-200} r={22} fill="#ffe27a" stroke={INK} strokeWidth={6} />
  {capo > 0 && <path d={`M360,-270 L${360 + 40 * capo},${-270 - 260 * capo} L${540},${-240 - 80 * capo}`} fill="#2f8a9a" stroke={INK} strokeWidth={9} strokeLinejoin="round" />}
</At>);
/** garagem (palco 2208): parede, chão de cimento, prateleira de ferramentas, lâmpada pendurada, porta à esquerda */
const Garagem = ({f = 0, luz = 'noite', lamp = 1, carro = true, capo = 0}) => {
  const noite = luz === 'noite', pisca = lamp * (0.85 + 0.15 * Math.sin(f * 0.7) * Math.sin(f * 0.23));
  return (<g>
    <rect x={0} y={0} width={2208} height={1560} fill={noite ? '#3a3f5c' : '#9fb4c8'} />
    {Array.from({length: 10}, (_, i) => <line key={i} x1={0} y1={160 + i * 150} x2={2208} y2={160 + i * 150} stroke={noite ? '#33384f' : '#8ea3b8'} strokeWidth={6} />)}
    <rect x={0} y={1560} width={2208} height={648} fill={noite ? '#4a4a58' : '#a8a8b4'} /><line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={10} />
    <rect x={120} y={600} width={340} height={960} fill={noite ? '#20233a' : '#6b7a8c'} stroke={INK} strokeWidth={10} />
    <rect x={1500} y={520} width={560} height={30} fill="#8a5a32" stroke={INK} strokeWidth={7} />
    {[[1560, '#e0322a'], [1680, '#3e6fb8'], [1800, '#ffd640'], [1940, '#5aa36f']].map(([x, c], i) => <rect key={i} x={x} y={400 + (i % 2) * 30} width={80} height={120 - (i % 2) * 30} rx={10} fill={c} stroke={INK} strokeWidth={6} />)}
    <rect x={1520} y={620} width={520} height={260} fill="#c08a52" stroke={INK} strokeWidth={8} />
    {[1580, 1680, 1790, 1900].map((x, i) => <g key={x}><line x1={x} y1={650} x2={x + (i % 2 ? 20 : -10)} y2={830} stroke="#5a5f6b" strokeWidth={18} strokeLinecap="round" /></g>)}
    <line x1={1104} y1={0} x2={1104} y2={330} stroke={INK} strokeWidth={6} />
    {noite && <polygon points={`1060,380 1148,380 ${1104 + 760},1560 ${1104 - 760},1560`} fill="#ffe8a0" opacity={0.22 * pisca} />}
    <path d="M1050,330 L1158,330 L1180,390 L1028,390 Z" fill="#5a5f6b" stroke={INK} strokeWidth={8} />
    <circle cx={1104} cy={405} r={30} fill={noite ? `rgba(255,236,150,${pisca})` : '#fff6c0'} stroke={INK} strokeWidth={6} />
    {carro && <Carro x={1500} y={1760} s={0.85} capo={capo} />}
  </g>);
};
/** auditório da escola com palco, cortinas e faixa */
const Auditorio = ({f = 0}) => (<g>
  <rect x={0} y={0} width={2208} height={2208} fill="#5a2a3a" />
  <rect x={200} y={200} width={1808} height={1360} fill="#f0d7a8" stroke={INK} strokeWidth={10} />
  {[0, 1].map((sd) => <g key={sd}>{Array.from({length: 4}, (_, i) => <path key={i} d={`M${sd ? 2008 - i * 70 : 200 + i * 70},200 q${sd ? -40 : 40},680 ${sd ? -10 : 10},1360 l${sd ? -70 : 70},0 q${sd ? 30 : -30},-680 0,-1360 Z`} fill={i % 2 ? '#b8283a' : '#d6334a'} stroke={INK} strokeWidth={6} />)}</g>)}
  <path d="M200,200 L2008,200 L2008,300 Q1104,380 200,300 Z" fill="#b8283a" stroke={INK} strokeWidth={9} />
  <rect x={480} y={360} width={1248} height={150} rx={20} fill="#fff6e2" stroke={INK} strokeWidth={9} />
  <text x={1104} y={470} textAnchor="middle" fontFamily="Anton" fontSize={100} fill="#2f6fb8">FESTA DA FAMÍLIA</text>
  {Array.from({length: 12}, (_, i) => <circle key={i} cx={530 + i * 104} cy={330 + 8 * Math.sin(f * 0.2 + i)} r={20} fill={['#e0322a', '#ffd640', '#4d79b3', '#5aa36f'][i % 4]} stroke={INK} strokeWidth={5} />)}
  <rect x={120} y={1560} width={1968} height={110} fill="#9a6a3e" stroke={INK} strokeWidth={10} />
  <rect x={0} y={1670} width={2208} height={538} fill="#3a2430" />
</g>);
/** plateia: nucas em primeiro plano */
const Plateia = ({f = 0, y = 2060, pulo = 0}) => (<g>{Array.from({length: 9}, (_, i) => { const c = GENTE[i % 5], yy = y - Math.abs(Math.sin(f * 0.4 + i)) * 20 * pulo;
  return <g key={i}><rect x={i * 260 - 40} y={yy - 40} width={240} height={300} rx={90} fill={c.roupa} stroke={INK} strokeWidth={9} />
    <circle cx={i * 260 + 80} cy={yy - 120} r={100} fill={c.cabelo} stroke={INK} strokeWidth={9} /></g>; })}</g>);
const LojaColchao = () => (<g>
  <rect x={300} y={700} width={1600} height={1080} fill="#f2e3c6" stroke={INK} strokeWidth={10} />
  <rect x={380} y={560} width={1440} height={200} rx={20} fill="#3e6fb8" stroke={INK} strokeWidth={10} />
  <text x={1104} y={705} textAnchor="middle" fontFamily="Anton" fontSize={130} fill="#fff">COLCHÕES</text>
  {[0, 1, 2, 3].map((i) => <rect key={i} x={1380} y={1640 - i * 110} width={460} height={100} rx={40} fill={i % 2 ? '#e8e8f4' : '#c8d8f0'} stroke={INK} strokeWidth={8} />)}
  {[0, 1, 2].map((i) => <rect key={'b' + i} x={360} y={1640 - i * 110} width={460} height={100} rx={40} fill={i % 2 ? '#f4d8e8' : '#e8e8f4'} stroke={INK} strokeWidth={8} />)}
  <rect x={900} y={1050} width={400} height={730} fill="#8a5a32" stroke={INK} strokeWidth={10} />
</g>);
/** roupas jogadas no chão do quarto */
const Bagunca = ({arrumado = 0}) => (<g opacity={1 - arrumado}>
  {[[500, 1620, '#e0322a', 20], [900, 1700, '#3e6fb8', -15], [1300, 1640, '#5aa36f', 30], [700, 1500, '#ffd640', -40], [1700, 1690, '#d65a8a', 10]].map(([x, y, c, r], i) =>
    <path key={i} transform={`translate(${x},${y}) rotate(${r})`} d="M-110,-30 L-40,-60 L0,-30 L40,-60 L110,-30 L90,40 L-90,40 Z" fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" />)}
  <Bola x={1500} y={1560} r={50} /></g>);
const Sol = ({x, y, f}) => (<g>{Array.from({length: 10}, (_, i) => <line key={i} x1={x} y1={y} x2={x + 230 * Math.cos(i * 0.628 + f * 0.01)} y2={y + 230 * Math.sin(i * 0.628 + f * 0.01)} stroke="#ffb020" strokeWidth={16} strokeLinecap="round" />)}
  <circle cx={x} cy={y} r={150} fill="#ffd640" stroke={INK} strokeWidth={9} /></g>);
/** Lipe deitado na cama do Quarto (cabeça no travesseiro), coberto */
const LipeDeitado = ({f, olhos = false, expr = null}) => (<g>
  <path d="M1700,1200 Q1900,1120 2160,1180 L2160,1390 L1640,1390 Z" fill="#6fa8d6" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <g transform="translate(1690,1170) rotate(-80) scale(0.42) translate(0,575)"><Cabeca f={f} seed={2} {...LIPE_PIJAMA} blink={!olhos} expr={expr || (olhos ? 'curioso' : 'neutro')} /></g>
  <path d="M1640,1390 L2160,1390" stroke={INK} strokeWidth={9} /></g>);
/** mãozinha do Lipe segurando (coordenadas da saída) */
const Maozinha = ({x, y, s = 1, f = 0, de = -99}) => { const t = easeOut(ramp(f, de, de + 10)); if (t <= 0) return null;
  return (<g transform={`translate(${lerp(x + 400, x, t)},${lerp(y + 300, y, t)}) scale(${s})`}><rect x={-40} y={0} width={80} height={420} rx={40} fill={LIPE_PIJAMA.roupa} stroke={INK} strokeWidth={10} />
    <ellipse cx={0} cy={-10} rx={95} ry={80} fill={LIPE.pele} stroke={INK} strokeWidth={10} /></g>); };

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, toda promessa quebrada vira um nó no dedo.
const s0 = (f) => {
  if (f < CAPA) return (<><Palco cam={[1104, 1150, 1.05 + 0.002 * f, 1.0, -2]} luz="vivo" desfoque={14}><Sala f={f} /></Palco>
    <CL f={f} expr="preocupado" look={0.4} s={0.8 + 0.0014 * f} lagrima={0.5} />
    <Tela><MaoG f={f} x={860} y={1500} s={0.55} rot={-18} /></Tela>
    <Texto f={f} linhas={['NESTA CIDADE, TODA', '*PROMESSA* QUEBRADA', 'VIRA UM *NÓ* NO DEDO']} y={110} size={80} stagger={0} de={-8} /></>);
  const no = wt(0, 'no') - 3;
  return (<><Desf f={f} de={CAPA}><Rua f={f} /></Desf>
    <Tela><MaoG f={f} x={540} y={1150} s={0.95} nos={[0, f >= no ? 1 : 0, 0, 0, 0]} plim={no} de={CAPA} /></Tela>
    <Selo f={f} t="PROMESSA QUEBRADA" y={360} de={wt(0, 'promessa') - 4} size={74} cor={VERM} /></>);
};
// 1: E o Lipe tinha um problema: Meu pai tem tanto nó nos dedos que a vizinha pendurou um vaso de planta nele!
const s1 = (f) => {
  const me = wt(1, 'Meu') - 4, vi = wt(1, 'vizinha') - 4, va = wt(1, 'vaso') - 3, B = boca(1, f, 'Meu', 'nele');
  if (f < me) return (<Palco cam={[1104, 1250, zoom(f, 1.6), 1.35]} luz="vivo"><Sala f={f} />
    <Lipe f={f} x={1104} y={1810} expr="preocupado" gesto="cabeca" look={0.3} /><Selo f={f} t="O PROBLEMA" y={360} de={wt(1, 'problema') - 4} size={84} cor="#e0583a" /></Palco>);
  if (f < vi) return (<Palco cam={[1250, 1200, zoom(f - me, 1.45), 1.25]} luz="vivo"><Rua f={f} />
    <Lipe f={f} x={850} y={1810} expr="desconfiado" gesto="aponta" look={0.7} boca={B} />
    <Pai f={f} x={1450} y={1800} gesto="segura" expr="sorriso" look={-0.6} flip /></Palco>);
  return (<Palco cam={[1250, 1250, zoom(f - vi, 1.15), 1.0, kick(f, va + 2, 1)]} luz="vivo"><Rua f={f} />
    <Pai f={f} x={1150} y={1800} gesto="ombros" expr={f < va ? 'curioso' : 'choque'} look={0.6} vaso={f >= va} />
    <P f={f} x={1790} y={1800} h={ADU} {...VIZ} seed={21} gesto={f < va ? 'segura' : 'comemora'} expr="sorriso" look={-0.7} flip />
    <Lipe f={f} x={830} y={1810} expr="sorriso" gesto="cabeca" look={0.6} boca={B} />
    <TextoPalco f={f} t="SERVE!" x={1550} y={700} de={va + 6} size={100} rot={-5} cor="#5ab86a" /></Palco>);
};
// 2: Funciona assim: prometeu e não cumpriu, plim, aparece um nó de barbante vermelho.
const s2 = (f) => {
  const pl = wt(2, 'plim') - 3;
  if (f < pl) return (<Palco cam={[1104, 1250, zoom(f, 1.35), 1.2]} luz="vivo"><Patio f={f} />
    <P f={f} x={800} y={1800} h={ADU} {...GENTE[3]} seed={31} gesto="acena" expr="sorriso" look={0.6} walk={f > wt(2, 'nao') ? 0.6 : 0} />
    <P f={f} x={1450} y={1810} h={KID} {...GENTE[1]} seed={32} gesto="maos_peito" expr="curioso" look={-0.6} flip />
    <Selo f={f} t="PROMETEU..." y={360} de={wt(2, 'prometeu') - 3} size={80} cor="#3e6fb8" /></Palco>);
  return (<><Desf f={f} de={pl}><Patio f={f} /></Desf>
    <Tela><MaoG f={f} x={540} y={1150} s={0.9} rot={8} pele={GENTE[1].pele} manga={GENTE[1].roupa} nos={[0, 0, 1, 0, 0]} plim={pl + 2} de={pl} /></Tela>
    <Selo f={f} t="BARBANTE VERMELHO" y={360} de={wt(2, 'barbante') - 3} size={74} cor={VERM} /></>);
};
// 3: O vendedor de colchão tem nó até no dedão do pé. Só anda de chinelo pra caber.
const s3 = (f) => {
  const so = wt(3, 'So') - 3, pe = wt(3, 'pe') - 3;
  if (f < so) return (<Palco cam={[1104, 1250, zoom(f, 1.15), 1.0, kick(f, pe + 2, 0.8)]} luz="vivo"><Rua f={f} /><LojaColchao />
    <P f={f} x={1104} y={1800} h={ADU} {...VEND} seed={34} gesto="acena" expr={f < pe ? 'sorriso' : 'choque'} look={0} nos={0.6} pes={ramp(f, pe, pe + 6)} />
    <Selo f={f} t="ATÉ NO DEDÃO!" y={360} de={pe} size={80} cor={VERM} /></Palco>);
  return (<Palco cam={[1104, 1640, zoom(f - so, 3.0), 2.4]} luz="vivo"><Rua f={f} /><LojaColchao />
    <P f={f} x={1104} y={1800} h={ADU} {...VEND} seed={34} gesto="ombros" expr="sorriso" look={0} walk={0.5} nos={0.6} pes={1} />
    <TextoPalco f={f} t="CHINELO!" x={1104} y={1450} de={wt(3, 'chinelo') - 3} size={70} rot={-5} cor="#ffd640" /></Palco>);
};
// 4: Mas ninguém tinha mais nós que o pai do Lipe. Parecia um novelo de lã.
const s4 = (f) => {
  const pa = wt(4, 'Parecia') - 4;
  if (f < pa) return (<Palco cam={[lerp(1050, 1150, smooth(ramp(f, 0, pa))), 1250, zoom(f, 1.25), 1.1]} luz="vivo"><Sala f={f} />
    <Pai f={f} x={1300} y={1800} gesto="ombros" expr="sorriso" look={-0.4} />
    <Lipe f={f} x={850} y={1810} expr="desconfiado" gesto="cintura" look={0.7} />
    <Selo f={f} t="O CAMPEÃO DE NÓS" y={360} de={wt(4, 'nos') - 3} size={78} cor={VERM} /></Palco>);
  return (<><Desf f={f} de={pa}><Sala f={f} /></Desf>
    <Tela><MaoG f={f} x={540} y={1150} s={0.95} rot={-6} nos={[3, 3, 3, 3, 2]} de={pa} /></Tela>
    <Selo f={f} t="NOVELO DE LÃ" y={360} de={wt(4, 'novelo') - 3} size={84} cor={VERM} /></>);
};
// 5: E o Lipe? Dedinho limpinho. Ele se achava o menino mais honesto da cidade.
const s5 = (f) => {
  const el = wt(5, 'Ele') - 3;
  if (f < el) return (<><Desf f={f} de={0}><Patio f={f} /></Desf>
    <Tela><MaoG f={f} x={540} y={1150} s={0.85} rot={6} pele={LIPE.pele} manga={LIPE.roupa} nos={[0, 0, 0, 0, 0]} brilho de={wt(5, 'Dedinho') - 4} /></Tela>
    <Selo f={f} t="LIMPINHO" y={360} de={wt(5, 'limpinho') - 3} size={88} cor="#2f8a6a" /></>);
  return (<Palco cam={[1104, 1300, zoom(f - el, 1.6), 1.35]} luz="vivo"><Patio f={f} />
    <Lipe f={f} x={1104} y={1810} expr="sorriso" gesto="comemora" look={0} />
    <Brilho x={900} y={950} r={40 + 10 * Math.sin(f * 0.4)} /><Brilho x={1320} y={1000} r={34 + 10 * Math.sin(f * 0.5)} />
    <Selo f={f} t="O MAIS HONESTO" y={360} de={wt(5, 'honesto') - 3} size={80} cor="#7a5ab0" /></Palco>);
};
// 6: Mesmo prometendo tudo: Amanhã eu arrumo o quarto, pai. Amanhã eu te ajudo no carro. Amanhã a gente joga bola.
const s6 = (f) => {
  const a2 = wt(6, 'Amanha', 1) - 4, a3 = wt(6, 'Amanha', 2) - 4, B = boca(6, f, 'Amanha', 'bola');
  if (f < a2) return (<><Palco cam={[1250, 1250, zoom(f, 1.35), 1.2]} luz="vivo"><Quarto luz="dia" f={f} estrelas={false} /><Bagunca />
    <Lipe f={f} x={900} y={1810} expr="sorriso" gesto="acena" look={0.7} boca={B} />
    <Pai f={f} x={1550} y={1800} gesto="segura" expr="curioso" look={-0.7} flip /></Palco>
    <Balao f={f} t="AMANHÃ EU ARRUMO O QUARTO, PAI." x={540} y={320} de={wt(6, 'Amanha') - 2} size={60} cor="#3e6fb8" /></>);
  if (f < a3) return (<><Palco cam={[1300, 1300, zoom(f - a2, 1.4), 1.25]} luz="vivo"><Garagem luz="dia" capo={1} />
    <Pai f={f} x={1650} y={1800} gesto="segura" expr="sorriso" look={-0.6} flip />
    <Lipe f={f} x={lerp(900, 600, easeOut(ramp(f, a2, a2 + 30)))} y={1810} expr="sorriso" gesto="acena" look={0.6} walk={0.6} boca={B} /></Palco>
    <Balao f={f} t="AMANHÃ EU TE AJUDO NO CARRO." x={540} y={320} de={a2 + 2} size={60} cor="#3e6fb8" /></>);
  return (<><Palco cam={[1104, 1250, zoom(f - a3, 1.3), 1.15]} luz="tarde"><Quintal luz="tarde" f={f} />
    <Pai f={f} x={1450} y={1800} gesto="segura" expr="sorriso" look={-0.6} flip /><Bola x={1330} y={1320} r={60} f={f} />
    <Lipe f={f} x={lerp(900, 500, easeOut(ramp(f, a3, a3 + 30)))} y={1810} expr="sorriso" gesto="acena" look={0.7} walk={0.6} boca={B} /></Palco>
    <Balao f={f} t="AMANHÃ A GENTE JOGA BOLA." x={540} y={320} de={a3 + 2} size={64} cor="#3e6fb8" /></>);
};
// 7: O pai só respondia: Tá bom, filho. E, toda noite, lá da sala, vinha um barulhinho: plim.
const s7 = (f) => {
  const ee = wt(7, 'E') - 3, vi = wt(7, 'vinha') - 4, B = boca(7, f, 'Ta', 'filho');
  if (f < ee) return (<><Desf f={f} de={0} luz="tarde"><Quintal luz="tarde" f={f} /></Desf><CP f={f} expr="sorriso" look={0.3} boca={B} />
    <Balao f={f} t="TÁ BOM, FILHO." x={540} y={300} de={wt(7, 'Ta') - 2} size={72} cor="#3a5ab0" /></>);
  if (f < vi) return (<Palco cam={[1104, 1250, zoom(f - ee, 1.45), 1.25]} luz="noite_fab"><Sala luz="noite" f={f} />
    <Pai f={f} x={1104} y={1330 + 0.28 * ADU} gesto="segura" expr="preocupado" look={-0.2} sombra={false} tilt={4} /><SofaFrente />
    <Selo f={f} t="TODA NOITE" y={360} de={wt(7, 'noite') - 3} size={80} cor="#3a5ab0" /></Palco>);
  const pl = wt(7, 'plim') - 3;
  return (<Palco cam={[1700, 1150, zoom(f - vi, 1.6), 1.35, kick(f, pl + 2, 0.8)]} luz="noite_fab"><Quarto luz="noite" f={f} /><LipeDeitado f={f} olhos={f >= pl - 6} />
    <Plim f={f} de={pl} x={1350} y={800} /></Palco>);
};
// 8: Na escola, os meninos riam: Teu pai é o maior mentiroso da rua!
const s8 = (f) => {
  const te = wt(8, 'Teu') - 3, B = boca(8, f, 'Teu', 'rua');
  const turma = (ri) => [450, 800, 1450, 1800].filter((x) => ri || x !== 1450).map((x, i) => <P key={x} f={f} x={x} y={1810} h={KID} {...GENTE[[0, 4, 3, 1][i]]} seed={60 + i} expr="sorriso" gesto={i % 2 ? 'aponta' : 'comemora'} look={x < 1104 ? 0.7 : -0.7} flip={x > 1104} boca={ri ? fala(f + i * 4) : 0} />);
  if (f < te) return (<Palco cam={[1104, 1250, zoom(f, 1.15), 1.0]} luz="vivo"><Escola f={f} />{turma(true)}
    <Lipe f={f} x={1104} y={1810} expr="preocupado" gesto="segura" look={0} /><TextoPalco f={f} t="HA HA HA!" x={1104} y={700} de={wt(8, 'riam') - 3} size={90} rot={-6} cor="#ffd640" /></Palco>);
  return (<><Palco cam={[1350, 1300, zoom(f - te, 1.6), 1.35, kick(f, wt(8, 'mentiroso'), 0.8)]} luz="vivo"><Escola f={f} />{turma(false)}
    <P f={f} x={1450} y={1810} h={KID} {...GENTE[3]} seed={62} expr="sorriso" gesto="aponta" look={-0.7} flip boca={B} />
    <Lipe f={f} x={1104} y={1810} expr="choque" gesto="segura" look={0.6} /></Palco>
    <Balao f={f} t="TEU PAI É O MAIOR MENTIROSO DA RUA!" x={540} y={320} de={te + 2} size={60} /></>);
};
// 9: O Lipe ficava vermelho. E começou a ter vergonha das mãos do pai.
const s9 = (f) => {
  const ee = wt(9, 'E') - 3;
  if (f < ee) return (<><Desf f={f} de={0}><Escola f={f} /></Desf><CL f={f} expr="preocupado" look={-0.4} />
    <div style={{position: 'absolute', inset: 0, background: '#ff2a2a', opacity: 0.22 * ramp(f, wt(9, 'vermelho') - 4, wt(9, 'vermelho') + 6), mixBlendMode: 'multiply'}} />
    <Selo f={f} t="VERMELHO" y={360} de={wt(9, 'vermelho') - 3} size={90} cor={VERM} /></>);
  return (<Palco cam={[lerp(1000, 1104, smooth(ramp(f, ee, D(9)))), 1250, zoom(f - ee, 1.25), 1.1]} luz="tarde"><Sala luz="tarde" f={f} />
    <Pai f={f} x={1350} y={1800} gesto="acena" expr="sorriso" look={-0.6} flip />
    <Lipe f={f} x={800} y={1810} expr="desconfiado" gesto="cabeca" look={0.6} tilt={-6} />
    <Selo f={f} t="VERGONHA" y={360} de={wt(9, 'vergonha') - 3} size={88} cor="#7a5ab0" /></Palco>);
};
// 10: Até que chegou a festa da família na escola. Cada pai tinha que segurar a mão do filho no palco.
const s10 = (f) => {
  const ca = wt(10, 'Cada') - 4;
  if (f < ca) return (<Palco cam={[1104, lerp(800, 1150, smooth(ramp(f, 0, ca))), zoom(f, 1.1), 1.0]} luz="vivo"><Auditorio f={f} />
    {[[600, 3, ADU], [800, 1, KID], [1350, 2, ADU], [1560, 4, KID]].map(([x, i, h], j) => <P key={x} f={f} x={x} y={1560} h={h} {...GENTE[i]} seed={70 + j} gesto={j % 2 ? 'acena' : 'segura'} expr="sorriso" look={0} sombra={false} />)}
    <Plateia f={f} pulo={1} /></Palco>);
  return (<Palco cam={[lerp(900, 1300, smooth(ramp(f, ca, D(10)))), 1300, zoom(f - ca, 1.35), 1.2]} luz="vivo"><Auditorio f={f} />
    <P f={f} x={500} y={1560} h={ADU} {...GENTE[3]} seed={70} gesto="segura" expr="sorriso" look={0.4} sombra={false} />
    <P f={f} x={720} y={1560} h={KID} {...GENTE[1]} seed={71} gesto="segura" expr="sorriso" look={-0.4} sombra={false} />
    <P f={f} x={1000} y={1560} h={ADU} {...GENTE[2]} seed={72} gesto="segura" expr="sorriso" look={0.4} sombra={false} />
    <P f={f} x={1220} y={1560} h={KID} {...GENTE[4]} seed={73} gesto="segura" expr="sorriso" look={-0.4} sombra={false} />
    <Lipe f={f} x={1650} y={1560} expr="preocupado" gesto="maos_peito" look={1} sombra={false} />
    <Plateia f={f} /><Selo f={f} t="DE MÃOS DADAS" y={360} de={wt(10, 'segurar') - 3} size={80} cor="#2f6fb8" /></Palco>);
};
// 11: O pai chegou com as mãos escondidas nos bolsos. E, quando tirou, a plateia inteira fez: Uuuh!
const s11 = (f) => {
  const ee = wt(11, 'E') - 3, pl = wt(11, 'plateia') - 4;
  if (f < ee) return (<Palco cam={[lerp(1600, 1350, smooth(ramp(f, 0, ee))), 1300, zoom(f, 1.4), 1.25]} luz="vivo"><Auditorio f={f} />
    <Lipe f={f} x={1050} y={1560} expr="sorriso" gesto="acena" look={0.7} sombra={false} />
    <Pai f={f} x={lerp(2100, 1500, easeOut(ramp(f, 0, 40)))} y={1560} bolso walk={f < 40 ? 0.6 : 0} expr="sorriso" look={-0.6} flip sombra={false} />
    <Plateia f={f} /><Selo f={f} t="NOS BOLSOS" y={360} de={wt(11, 'bolsos') - 3} size={84} cor="#5a5f6b" /></Palco>);
  if (f < pl) return (<><Desf f={f} de={ee}><Auditorio f={f} /></Desf>
    <Tela><MaoG f={f} x={lerp(380, 300, ramp(f, ee, pl))} y={lerp(1900, 1150, easeOut(ramp(f, wt(11, 'tirou') - 6, wt(11, 'tirou') + 6)))} s={0.75} rot={-12} nos={[3, 3, 3, 3, 2]} />
      <MaoG f={f} x={lerp(700, 780, ramp(f, ee, pl))} y={lerp(1900, 1150, easeOut(ramp(f, wt(11, 'tirou') - 3, wt(11, 'tirou') + 9)))} s={0.75} rot={12} nos={[2, 3, 3, 2, 1]} /></Tela></>);
  const uu = wt(11, 'Uuuh') - 3;
  return (<Palco cam={[1104, 1650, zoom(f - pl, 1.25), 1.1, kick(f, uu + 2, 1)]} luz="vivo"><Auditorio f={f} />
    <Pai f={f} x={1300} y={1560} gesto="up" expr="choque" look={0} sombra={false} />
    <Lipe f={f} x={900} y={1560} expr="choque" gesto="cabeca" look={0.6} sombra={false} />
    <Plateia f={f} y={2080} pulo={f >= uu ? 1 : 0} /><TextoPalco f={f} t="UUUH!" x={1104} y={1000} de={uu} size={150} rot={-6} cor="#ffd640" /></Palco>);
};
// 12: O Lipe soltou a mão dele e gritou: Esconde mesmo! Todo mundo sabe que você não cumpre nada!
const s12 = (f) => {
  const es = wt(12, 'Esconde') - 4, so = wt(12, 'soltou') - 3, B = boca(12, f, 'Esconde', 'nada');
  if (f < es) return (<Palco cam={[1150, 1300, zoom(f, 1.6), 1.35]} luz="tarde"><Auditorio f={f} />
    <Pai f={f} x={1300} y={1560} gesto="aponta" expr="preocupado" look={-0.6} flip sombra={false} />
    <Lipe f={f} x={f < so ? 1000 : lerp(1000, 820, easeOut(ramp(f, so, so + 10)))} y={1560} expr="bravo" gesto={f < so ? 'segura' : 'cintura'} look={0.6} sombra={false} /><Plateia f={f} /></Palco>);
  return (<><Desf f={f} de={es} luz="tarde"><Auditorio f={f} /></Desf><CL f={f} expr="bravo" look={0.4} boca={B} shake={0.4} />
    <Balao f={f} t="ESCONDE MESMO! TODO MUNDO SABE QUE VOCÊ NÃO CUMPRE NADA!" x={540} y={300} de={es + 2} size={54} /></>);
};
// 13: O pai guardou as mãos no bolso. Abaixou a cabeça. E foi embora sem falar nada.
const s13 = (f) => {
  const ab = wt(13, 'Abaixou') - 3, fo = wt(13, 'foi') - 4;
  if (f < ab) return (<><Desf f={f} de={0} luz="tarde" z0={1.3}><Auditorio f={f} /></Desf><CP f={f} expr="preocupado" look={0.3} /></>);
  if (f < fo) return (<Palco cam={[1300, 1250, zoom(f - ab, 1.5), 1.3]} luz="tarde"><Auditorio f={f} />
    <Pai f={f} x={1300} y={1560} bolso expr="preocupado" look={0} tilt={8} sombra={false} />
    <Lipe f={f} x={850} y={1560} expr="bravo" gesto="cintura" look={0.6} sombra={false} /><Plateia f={f} /></Palco>);
  return (<Palco cam={[lerp(1104, 1500, smooth(ramp(f, fo, D(13)))), 1300, zoom(f - fo, 1.25), 1.1]} luz="tarde"><Auditorio f={f} />
    <Pai f={f} x={lerp(1300, 2500, easeOut(ramp(f, fo, D(13) + 10)))} y={1560} bolso walk={0.5} expr="preocupado" look={0.6} tilt={6} sombra={false} />
    <Lipe f={f} x={850} y={1560} expr="preocupado" gesto="segura" look={0.8} sombra={false} /><Plateia f={f} /></Palco>);
};
// 14: Naquela noite, o Lipe ouviu o plim de novo. E desceu pra pegar o pai no flagra.
const s14 = (f) => {
  const ee = wt(14, 'E') - 3, pl = wt(14, 'plim') - 3;
  if (f < ee) return (<Palco cam={[1700, 1150, zoom(f, 1.5), 1.3, kick(f, pl + 2, 0.8)]} luz="noite_fab"><Quarto luz="noite" f={f} />
    <LipeDeitado f={f} olhos expr={f < pl ? 'curioso' : 'desconfiado'} /><Plim f={f} de={pl} x={1300} y={800} /></Palco>);
  return (<Palco cam={[lerp(900, 1250, smooth(ramp(f, ee, D(14)))), 1300, zoom(f - ee, 1.4), 1.25]} luz="noite_fab"><Sala luz="noite" f={f} />
    <LipeP f={f} x={lerp(700, 1300, ramp(f, ee, D(14)))} y={1810} walk={0.4} expr="desconfiado" look={0.6} tilt={-4} />
    <Selo f={f} t="NO FLAGRA" y={360} de={wt(14, 'flagra') - 3} size={88} cor="#3e6fb8" /></Palco>);
};
// 15: O pai estava na garagem, tentando desatar os nós com os dentes. Sozinho. No escuro.
const s15 = (f) => {
  const so = wt(15, 'Sozinho') - 4, sy = 1480 + 0.28 * ADU;
  if (f < so) return (<Palco cam={[1104, 1350, zoom(f, 1.6), 1.35]} luz="noite_fab"><Garagem f={f} carro={false} />
    <rect x={930} y={1480} width={340} height={200} fill="#b0703a" stroke={INK} strokeWidth={9} />
    <Pai f={f} x={1104} y={sy} gesto="maos_peito" expr="preocupado" look={0} sombra={false} tilt={-4} nos={0.8} />
    <Selo f={f} t="COM OS DENTES" y={360} de={wt(15, 'dentes') - 3} size={80} cor={VERM} /></Palco>);
  return (<Palco cam={[lerp(900, 1104, smooth(ramp(f, so, D(15)))), 1150, zoom(f - so, 1.05), 1.0]} luz="noite_fab"><Garagem f={f} />
    <rect x={930} y={1480} width={340} height={200} fill="#b0703a" stroke={INK} strokeWidth={9} />
    <Pai f={f} x={1104} y={sy} gesto="segura" expr="preocupado" look={0} sombra={false} tilt={6} />
    <g opacity={ramp(f, so + 10, so + 20)}><LipeP f={f} x={330} y={1640} expr="curioso" gesto="segura" look={0.8} sombra={false} /></g></Palco>);
};
// 16: Em cada nó tinha uma etiquetinha. E o Lipe leu a primeira: Amanhã eu arrumo o quarto, pai.
const s16 = (f) => {
  const ee = wt(16, 'E') - 3, am = wt(16, 'Amanha') - 4;
  if (f < ee) return (<><Desf f={f} de={0} luz="noite_fab"><Garagem f={f} /></Desf>
    <Tela><MaoG f={f} x={540} y={1150} s={0.95} rot={-6} nos={[3, 3, 3, 3, 2]} tags de={0} /></Tela>
    <Selo f={f} t="ETIQUETINHAS" y={360} de={wt(16, 'etiquetinha') - 3} size={84} cor="#e0a020" /></>);
  if (f < am) return (<><Desf f={f} de={ee} luz="noite_fab"><Garagem f={f} /></Desf><CLP f={f} expr="curioso" look={0.3} /></>);
  return (<><Desf f={f} de={am} luz="noite_fab"><Garagem f={f} /></Desf>
    <Tela><Etiqueta f={f} linhas={['AMANHÃ EU ARRUMO', 'O QUARTO, PAI.']} de={am} y={880} /></Tela></>);
};
// 17: A segunda: Amanhã eu te ajudo no carro. A terceira: Amanhã a gente joga bola.
const s17 = (f) => {
  const a3 = wt(17, 'A', 1) - 3;
  if (f < a3) return (<><Desf f={f} de={0} luz="noite_fab" z0={1.3}><Garagem f={f} /></Desf>
    <Tela><Etiqueta f={f} linhas={['AMANHÃ EU TE AJUDO', 'NO CARRO.']} de={2} y={880} rot={4} /></Tela></>);
  return (<><Palco cam={[1104, 1350, zoom(f - a3, 1.35), 1.2]} luz="noite_fab"><Garagem f={f} carro={false} />
    <rect x={1100} y={1480} width={340} height={200} fill="#b0703a" stroke={INK} strokeWidth={9} />
    <Pai f={f} x={1270} y={1480 + 0.28 * ADU} gesto="segura" expr="preocupado" look={-0.6} flip sombra={false} />
    <LipeP f={f} x={850} y={1810} gesto="segura" expr="choque" look={0.7} /></Palco>
    <Balao f={f} t="AMANHÃ A GENTE JOGA BOLA." x={540} y={320} de={wt(17, 'Amanha', 1) - 2} size={62} cor="#2f4f9a" /></>);
};
// 18: O Lipe gelou. Era a letra dele. Eram as promessas dele.
const s18 = (f) => {
  const er = wt(18, 'Era') - 3, ea = wt(18, 'Eram') - 3;
  if (f < er) return (<><Desf f={f} de={0} luz="noite_fab"><Garagem f={f} /></Desf><CLP f={f} expr="choque" look={0} shake={0.8} /></>);
  if (f < ea) return (<><Desf f={f} de={er} luz="noite_fab" z0={1.3}><Garagem f={f} /></Desf>
    <Tela><Etiqueta f={f} linhas={['AMANHÃ A GENTE', 'JOGA BOLA.']} de={er} y={880} rot={-3} />
      <TextoPalco f={f} t="A LETRA DELE!" x={540} y={1480} de={wt(18, 'letra') - 3} size={100} rot={-5} cor="#ffd640" /></Tela></>);
  return (<Palco cam={[1104, 1250, zoom(f - ea, 1.3), 1.15]} luz="noite_fab"><Garagem f={f} carro={false} />
    <rect x={1100} y={1480} width={340} height={200} fill="#b0703a" stroke={INK} strokeWidth={9} />
    <Pai f={f} x={1270} y={1480 + 0.28 * ADU} gesto="maos_peito" expr="preocupado" look={-0.6} flip sombra={false} />
    <LipeP f={f} x={lerp(850, 700, easeOut(ramp(f, ea, ea + 15)))} y={1810} gesto="cabeca" expr="medo" look={0.7} />
    <Selo f={f} t="AS PROMESSAS DELE" y={360} de={wt(18, 'promessas') - 3} size={76} cor={VERM} /></Palco>);
};
// 19: Porque, nesta cidade, o nó não aparece em quem promete. Aparece em quem fica esperando.
const s19 = (f) => {
  const ap = wt(19, 'Aparece', 1) - 4, pr = wt(19, 'promete') - 3;
  if (f < ap) return (<Palco cam={[lerp(800, 1000, smooth(ramp(f, 0, ap))), 1250, zoom(f, 1.35), 1.2]} luz="tarde"><Rua luz="tarde" f={f} />
    <P f={f} x={lerp(1000, 700, ramp(f, 0, ap))} y={1810} h={KID} {...GENTE[3]} seed={80} gesto="acena" expr="sorriso" look={-0.5} walk={0.6} flip />
    <P f={f} x={1550} y={1800} h={ADU} {...GENTE[0]} seed={81} gesto="acena" expr="sorriso" look={-0.6} flip />
    <TextoPalco f={f} t="LIMPINHO" x={950} y={850} de={pr} size={80} rot={-5} cor="#5ab86a" /></Palco>);
  const es = wt(19, 'esperando') - 3;
  return (<Palco cam={[1550, 1250, zoom(f - ap, 1.9), 1.6, kick(f, es + 2, 0.8)]} luz="noite_fab"><Rua luz="noite" f={f} />
    <P f={f} x={1550} y={1800} h={ADU} {...GENTE[0]} seed={81} gesto="segura" expr="preocupado" look={-0.6} flip nos={ramp(f, es, es + 6)} />
    <Plim f={f} de={es} x={1550} y={900} size={90} /><Selo f={f} t="QUEM ESPERA" y={360} de={es} size={88} cor={VERM} /></Palco>);
};
// 20: O pai olhou pra ele: Eu escondia pra você não ver o peso, filho.
const s20 = (f) => {
  const eu = wt(20, 'Eu') - 3, B = boca(20, f, 'Eu', 'filho');
  if (f < eu) return (<Palco cam={[1150, 1250, zoom(f, 1.6), 1.35]} luz="noite_fab"><Garagem f={f} carro={false} />
    <rect x={1100} y={1480} width={340} height={200} fill="#b0703a" stroke={INK} strokeWidth={9} />
    <Pai f={f} x={1270} y={1480 + 0.28 * ADU} gesto="maos_peito" expr="neutro" look={-0.6} flip sombra={false} />
    <LipeP f={f} x={800} y={1810} gesto="segura" expr="preocupado" look={0.7} /></Palco>);
  return (<><Desf f={f} de={eu} luz="noite_fab"><Garagem f={f} /></Desf><CP f={f} expr="preocupado" look={0.4} boca={B} lagrima={((f / 30) % 1) * 0.6} />
    <Balao f={f} t="EU ESCONDIA PRA VOCÊ NÃO VER O PESO, FILHO." x={540} y={290} de={eu + 2} size={56} cor="#3a5ab0" /></>);
};
// 21: O Lipe segurou a mão do pai. E, no dia seguinte, acordou antes do sol.
const s21 = (f) => {
  const ee = wt(21, 'E') - 3;
  if (f < ee) return (<><Desf f={f} de={0} luz="tarde"><Garagem f={f} /></Desf>
    <Tela><MaoG f={f} x={520} y={1200} s={0.95} rot={-14} nos={[3, 3, 3, 3, 2]} tags /><Maozinha f={f} x={640} y={1080} s={0.9} de={wt(21, 'segurou') - 3} /></Tela></>);
  const so = wt(21, 'sol') - 3;
  return (<Palco cam={[1500, 1250, zoom(f - ee, 1.4), 1.25]} luz="vivo"><Quarto luz="dia" f={f} estrelas={false} /><Bagunca />
    <g transform={`translate(0,${lerp(300, 0, easeOut(ramp(f, so - 10, so + 20)))})`}><Sol x={1300} y={640} f={f} /></g>
    <LipeP f={f} x={1700} y={1810 - Math.abs(Math.sin(f * 0.3)) * 50} gesto="comemora" expr="sorriso" look={-0.4} />
    <TextoPalco f={f} t="ANTES DO SOL!" x={1500} y={900} de={wt(21, 'antes') - 3} size={80} rot={-5} cor="#ffd640" /></Palco>);
};
// 22: Arrumou o quarto: plim, um nó soltou. Ajudou no carro: plim. Jogou bola até escurecer: plim, plim, plim.
const s22 = (f) => {
  const aj = wt(22, 'Ajudou') - 4, jo = wt(22, 'Jogou') - 4, p = [0, 1, 2, 3, 4].map((i) => wt(22, 'plim', i) - 3);
  const nos = 1 - ramp(f, p[0], p[0] + 4) * 0.2 - ramp(f, p[1], p[1] + 4) * 0.2 - ramp(f, p[2], p[2] + 4) * 0.2 - ramp(f, p[3], p[3] + 4) * 0.15 - ramp(f, p[4], p[4] + 4) * 0.15;
  if (f < aj) return (<Palco cam={[1250, 1250, zoom(f, 1.35), 1.2]} luz="vivo"><Quarto luz="dia" f={f} estrelas={false} /><Bagunca arrumado={ramp(f, 4, p[0])} />
    <Lipe f={f} x={900} y={1810} expr="sorriso" gesto={f < p[0] ? 'segura' : 'comemora'} look={0.6} />
    <Pai f={f} x={1550} y={1800} gesto="acena" expr={f < p[0] ? 'curioso' : 'sorriso'} look={-0.7} flip nos={nos} />
    <Plim f={f} de={p[0]} x={1550} y={800} /><Pufe f={f} x={1450} y={1430} de={p[0]} /></Palco>);
  if (f < jo) return (<Palco cam={[1350, 1300, zoom(f - aj, 1.4), 1.25]} luz="vivo"><Garagem luz="dia" capo={1} />
    <Lipe f={f} x={1150} y={1810} expr="sorriso" gesto="up" look={0.6} />
    <Pai f={f} x={1700} y={1800} gesto="segura" expr="sorriso" look={-0.6} flip nos={nos} />
    <Plim f={f} de={p[1]} x={1650} y={850} /><Pufe f={f} x={1600} y={1430} de={p[1]} /></Palco>);
  return (<Palco cam={[1104, 1250, zoom(f - jo, 1.2), 1.05]} luz="tarde"><Quintal luz="tarde" f={f} />
    <Lipe f={f} x={lerp(700, 800, Math.sin(f * 0.1))} y={1810} run={1} expr="sorriso" look={0.6} />
    <Pai f={f} x={lerp(1500, 1400, Math.sin(f * 0.1))} y={1800} gesto="comemora" expr="sorriso" look={-0.6} flip nos={nos} />
    <Bola x={1104 + 300 * Math.sin(f * 0.12)} y={1700 - Math.abs(Math.sin(f * 0.24)) * 350} r={60} f={f} />
    {[2, 3, 4].map((i) => <g key={i}><Plim f={f} de={p[i]} x={900 + (i - 2) * 300} y={700 + (i % 2) * 120} size={90} /><Pufe f={f} x={1420} y={1430} de={p[i]} /></g>)}</Palco>);
};
// 23: Sobrou só um nó, pequenininho, de quando o Lipe tinha três anos: Quando eu crescer, vou ser igual a você, pai.
const s23 = (f) => {
  const qu = wt(23, 'Quando', 1) - 4;
  if (f < qu) return (<><Desf f={f} de={0} luz="tarde"><Quintal luz="tarde" f={f} /></Desf>
    <Tela><MaoG f={f} x={540} y={1150} s={1.0} rot={-4} nos={[1, 0, 0, 0, 0]} tags brilho />
      <TextoPalco f={f} t="SÓ UM" x={540} y={560} de={wt(23, 'so') - 3} size={110} rot={-5} cor="#ffd640" /></Tela>
    <Selo f={f} t="TRÊS ANOS" y={360} de={wt(23, 'tres') - 3} size={88} cor="#e0a020" /></>);
  return (<><Palco cam={[1104, 1350, zoom(f - qu, 1.5), 1.3]} luz="tarde"><Sala luz="tarde" f={f} />
    <Pessoa f={f} x={1250} y={1800} h={ADU} seed={9} {...PAI} gesto="abraco" expr="sorriso" look={-0.6} flip />
    <Pessoa f={f} x={930} y={1800} h={440} seed={3} {...LIPE} gesto="comemora" expr="sorriso" look={0.7} boca={boca(23, f, 'Quando', 'pai')} />
    <Poeira f={f} x={1104} y={1100} de={qu} r={420} /></Palco>
    <div style={{position: 'absolute', inset: 0, background: '#e8c890', opacity: 0.25, mixBlendMode: 'multiply'}} />
    <Balao f={f} t="QUANDO EU CRESCER, VOU SER IGUAL A VOCÊ, PAI." x={540} y={320} de={qu + 3} size={56} cor="#c8322a" /></>);
};
// 24: O Lipe apertou o dedo do pai: Esse eu ainda vou cumprir. E o pai chorou rindo.
const s24 = (f) => {
  const ee = wt(24, 'E') - 3, B = boca(24, f, 'Esse', 'cumprir');
  if (f < ee) return (<><Desf f={f} de={0} luz="tarde"><Quintal luz="tarde" f={f} /></Desf><CL f={f} expr="sorriso" look={0.3} boca={B} />
    <Balao f={f} t="ESSE EU AINDA VOU CUMPRIR." x={540} y={300} de={wt(24, 'Esse') - 2} size={66} cor="#2f4f9a" /></>);
  return (<><Desf f={f} de={ee} luz="tarde" z0={1.3}><Quintal luz="tarde" f={f} /></Desf><CP f={f} expr="sorriso" look={-0.2} lagrima={((f / 30) % 1) * 0.9} boca={fala(f, 0.3)} />
    <Tela><Poeira f={f} x={540} y={700} de={ee + 4} r={380} /></Tela></>);
};
// 25: E o vaso da vizinha? Agora fica pendurado no vendedor de colchão.
const s25 = (f) => {
  const ag = wt(25, 'Agora') - 4;
  if (f < ag) return (<Palco cam={[1104, 1250, zoom(f, 1.45), 1.25]} luz="vivo"><Rua f={f} />
    <P f={f} x={1104} y={1800} h={ADU} {...VIZ} seed={21} gesto="segura" expr="desconfiado" look={f % 40 < 20 ? -0.7 : 0.7} />
    <g transform="translate(1104,1500)"><Vaso f={f} /></g></Palco>);
  return (<Palco cam={[1250, 1250, zoom(f - ag, 1.2), 1.1, kick(f, wt(25, 'colchao'), 0.8)]} luz="vivo"><Rua f={f} /><LojaColchao />
    <P f={f} x={1300} y={1800} h={ADU} {...VEND} seed={34} gesto="ombros" expr="choque" look={0.4} nos={1} pes={1} vaso />
    <P f={f} x={830} y={1800} h={ADU} {...VIZ} seed={21} gesto="comemora" expr="sorriso" look={0.6} />
    <TextoPalco f={f} t="SERVE!" x={1650} y={700} de={wt(25, 'colchao') - 3} size={100} rot={-5} cor="#5ab86a" /></Palco>);
};
// 26: Tem pai que carrega todas as promessas que você esqueceu.
const s26 = (f) => (<><Palco cam={[lerp(1104, 1125, smooth(ramp(f, 0, 150))), lerp(1300, 1260, smooth(ramp(f, 0, 150))), 1.45 * (1 + 0.0014 * f), 1.25]} luz="tarde"><Quintal luz="tarde" f={f} />
  <Pai f={f} x={1250} y={1800} expr="sorriso" look={-0.6} gesto="abraco" flip nos={0.25} />
  <Lipe f={f} x={950} y={1810} expr="sorriso" look={0.6} gesto="abraco" /><Bola x={1650} y={1745} r={55} f={f} /></Palco>
  <Moral f={f} de={2} size={72} linhas={['TEM PAI QUE CARREGA', 'TODAS AS PROMESSAS', 'QUE VOCÊ *ESQUECEU*.']} /></>);

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24, s25, s26];
