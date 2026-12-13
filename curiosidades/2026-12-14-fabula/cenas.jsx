// Fábula "A coroa do Lipe" (14/12/2026) — original, com as MUDANÇAS DE 05/12 (Lipe no começo, piada nos 15 s, reviravolta no fim, planos de até 5 s).
// Nesta cidade, quem é admirado por alguém ganha uma coroa na cabeça. O irmãozinho Nino copia tudo o que o Lipe faz.
// Reviravolta: a coroa nunca foi do time de futebol. Era do Nino.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, SofaFrente, Cozinha, MesaFrente, Quarto, Rua, Patio, Quintal,
  Brilho, Poeira, Pufe, TextoPalco, Confete, LinhasVel, Bola, BolaVoo, LIPE, LIPE_PIJAMA, PAI, MAE, GENTE, KID, ADU, INK, mul,
  wt, boca, dur, lerp, ramp, smooth, easeOut, pop, kick, pulse, camClose, clamp, rnd} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const NINO = {...LIPE, cabelo: '#8a5a2e'};
const NINO_PIJ = {...NINO, roupa: '#b7e4a8', calca: '#8fcf7f'};
const NH = 500;                                 // altura do Nino (5 anos)
const MESA_Y = (h) => 1300 + 0.28 * h;          // pés de quem senta à mesa da Cozinha
const LX = 860, NX = 1360;                      // lugares à mesa: Lipe e Nino
const fala = (f, a = 0.5) => a * (0.4 + 0.6 * Math.abs(Math.sin(f * 0.45)));

// ---------------------------------------------------------------- coroa
const CoroaForma = ({cor = '#ffd23f', f = 0}) => (<g>
  <polygon points="-130,0 -130,-170 -65,-88 0,-192 65,-88 130,-170 130,0" fill={cor} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <rect x={-136} y={-54} width={272} height={58} rx={10} fill={mul(cor, 0.85)} stroke={INK} strokeWidth={10} />
  {[-80, 0, 80].map((x, i) => <circle key={i} cx={x} cy={-25} r={15} fill={['#e0463a', '#3f86d8', '#5aa36f'][i]} stroke={INK} strokeWidth={5} />)}
  {[[-130, -170], [0, -192], [130, -170]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={17} fill="#fff6c0" stroke={INK} strokeWidth={6} />)}
  <path d="M-100,-70 L-100,-130" stroke="#fff6c0" strokeWidth={12} strokeLinecap="round" opacity={0.7} />
  <circle cx={70} cy={-120} r={10 + 4 * Math.sin(f * 0.3)} fill="#fff" opacity={0.8} />
</g>);
/** Pessoa com coroa na cabeça (k = tamanho da coroa; pulo = sobe a coroa, em unidades do boneco) */
const PessoaC = ({k = 1, pulo = 0, coroaCor, ...p}) => {
  const {f = 0, x, y, h = 1000, seed = 2, flip = false, walk = 0, run = null, tilt = null} = p;
  const s = h / 760, anda = walk || (run ? 1 : 0), fase = run ? f * 0.55 : f * 0.32;
  const bob = anda ? Math.abs(Math.sin(fase)) * 16 : 3 * Math.sin(f * 0.11 + seed);
  const tl = tilt === null ? 1.2 * Math.sin(f * 0.045 + seed) : tilt;
  return (<g><Pessoa {...p} />
    {k > 0.01 && <g transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1)`}><g transform={`translate(0,${-bob}) rotate(${tl}) scale(${s})`}>
      <g transform={`translate(0,${-700 - pulo}) scale(${k})`}><CoroaForma f={f} cor={coroaCor} /></g></g></g>}
  </g>);
};
/** close com coroa (coordenadas da saída vertical 1080x1920) */
const CloseC = ({k = 1, pulo = 0, s = 0.85, ...p}) => {
  const f = p.f || 0, kk = 2.75 * s, cx = 540 + (p.shake || 0) * 8 * Math.sin(f * 2.3), cy = 1920 * 0.6 + 6 * Math.sin(f * 0.11);
  return (<><Close s={s} {...p} />
    {k > 0.01 && <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <g transform={`translate(${cx},${cy + 575 * kk}) scale(${kk})`}><g transform={`translate(0,${-700 - pulo}) scale(${k * 0.8})`}><CoroaForma f={f} /></g></g></svg>}
  </>);
};
/** tamanho da coroa do Lipe por cena */
const KL = (si) => (si < 12 ? 1 : si < 21 ? 0.24 : 1.35);
const Tela = ({children}) => (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>{children}</svg>);

// ---------------------------------------------------------------- objetos
/** posição da mão (side -1 = esquerda do boneco, 1 = direita) no palco */
const mao = (x, y, h, side, ang, flip = false) => {
  const s = h / 760, lx = side * 140 + side * 205 * Math.sin(ang), ly = -400 + 205 * Math.cos(ang);
  return [x + (flip ? -1 : 1) * lx * s, y + ly * s];
};
const Luva = ({x, y, s = 1, cor = '#e0463a'}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-50} y={-62} width={100} height={110} rx={40} fill={cor} stroke={INK} strokeWidth={8} />
  <rect x={-54} y={30} width={108} height={36} rx={12} fill="#fff6e2" stroke={INK} strokeWidth={7} />
  <path d="M-20,-40 L-20,0 M10,-44 L10,0" stroke={mul(cor, 0.7)} strokeWidth={8} strokeLinecap="round" />
</g>);
const Bicicleta = ({x, y, s = 1, rot = 0, f = 0, gira = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  {[-200, 200].map((dx) => <g key={dx} transform={`translate(${dx},-130)`}><circle r={125} fill="none" stroke={INK} strokeWidth={22} /><circle r={125} fill="none" stroke="#3a3f52" strokeWidth={10} />
    {[0, 1, 2].map((i) => <line key={i} x1={0} y1={0} x2={115 * Math.cos(gira * f + i * 2.1)} y2={115 * Math.sin(gira * f + i * 2.1)} stroke="#9aa4ae" strokeWidth={6} />)}</g>)}
  <path d="M-200,-130 L-40,-130 L60,-330 L-110,-330 Z M-40,-130 L-110,-330 M60,-330 L200,-130" fill="none" stroke={INK} strokeWidth={26} strokeLinejoin="round" />
  <path d="M-200,-130 L-40,-130 L60,-330 L-110,-330 Z M-40,-130 L-110,-330 M60,-330 L200,-130" fill="none" stroke="#e0463a" strokeWidth={14} strokeLinejoin="round" />
  <rect x={-170} y={-372} width={120} height={34} rx={16} fill="#2a2330" stroke={INK} strokeWidth={6} />
  <path d="M60,-330 L90,-420 L150,-420" fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />
</g>);
/** ônibus de lado com a porta aberta (porta entre px e px+260, topo da porta em 1030) */
const Onibus = ({px = 1000}) => (<g>
  <rect x={-100} y={720} width={2500} height={1020} rx={70} fill="#f4b63f" stroke={INK} strokeWidth={12} />
  <rect x={-100} y={1460} width={2500} height={70} fill="#e0583a" stroke={INK} strokeWidth={8} />
  {[0, 1, 2, 3, 4, 5, 6].map((i) => { const x = 60 + i * 300; if (x > px - 260 && x < px + 280) return null;
    return <rect key={i} x={x} y={800} width={220} height={190} rx={18} fill="#bfe3f5" stroke={INK} strokeWidth={8} />; })}
  <rect x={px} y={1030} width={260} height={720} fill="#3a3f52" stroke={INK} strokeWidth={10} />
  {[0, 1].map((i) => <rect key={i} x={px + 10 + i * 125} y={1050} width={115} height={420} rx={10} fill="#8fc7e0" stroke={INK} strokeWidth={6} opacity={0.7} />)}
  {[300, 1950].map((x) => <g key={x}><circle cx={x} cy={1760} r={130} fill="#2a2330" stroke={INK} strokeWidth={10} /><circle cx={x} cy={1760} r={50} fill="#9aa4ae" stroke={INK} strokeWidth={8} /></g>)}
</g>);
const PortaTopo = ({px = 1000}) => (<g><rect x={px - 20} y={980} width={300} height={56} fill="#f4b63f" stroke={INK} strokeWidth={10} /></g>);
/** gol de pátio (trave entre x0 e x1, travessão em yt, chão em yc) */
const Gol = ({x0 = 600, x1 = 1608, yt = 1100, yc = 1800}) => (<g>
  <g stroke="#ffffff" strokeWidth={5} opacity={0.75}>{Array.from({length: 12}, (_, i) => <line key={i} x1={x0 + 40 + i * (x1 - x0 - 80) / 11} y1={yt + 40} x2={x0 + 40 + i * (x1 - x0 - 80) / 11} y2={yc - 80} />)}
    {Array.from({length: 8}, (_, i) => <line key={`h${i}`} x1={x0 + 40} y1={yt + 40 + i * (yc - yt - 120) / 7} x2={x1 - 40} y2={yt + 40 + i * (yc - yt - 120) / 7} />)}</g>
  <path d={`M${x0},${yc} L${x0},${yt} L${x1},${yt} L${x1},${yc}`} fill="none" stroke={INK} strokeWidth={46} strokeLinejoin="round" />
  <path d={`M${x0},${yc} L${x0},${yt} L${x1},${yt} L${x1},${yc}`} fill="none" stroke="#ffffff" strokeWidth={30} strokeLinejoin="round" />
</g>);
const Xicara = ({x, y, s = 1, cor = '#e0583a'}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-60,-110 L60,-110 L50,0 L-50,0 Z" fill={cor} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <path d="M60,-85 Q105,-75 92,-35 Q82,-12 52,-22" fill="none" stroke={INK} strokeWidth={10} />
  <ellipse cx={0} cy={-110} rx={60} ry={14} fill="#7a4a24" stroke={INK} strokeWidth={6} />
</g>);
const Pao = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}><ellipse cx={0} cy={0} rx={130} ry={36} fill="#fff" stroke={INK} strokeWidth={8} />
  <ellipse cx={0} cy={-34} rx={80} ry={44} fill="#e0a43c" stroke={INK} strokeWidth={7} /><path d="M-40,-50 Q-20,-30 0,-50 Q20,-30 40,-50" stroke="#b9772a" strokeWidth={6} fill="none" /></g>);
/** espelho de parede (x,y = centro). reflete = função que desenha o reflexo (já espelhado aqui dentro) */
const Espelho = ({x, y, w = 520, h = 900, id = 'esp', children}) => (<g>
  <clipPath id={id}><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={40} /></clipPath>
  <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={40} fill="#cfe7f2" />
  <g clipPath={`url(#${id})`}>{children}
    <path d={`M${x - w / 2 + 60},${y - h / 2} L${x - w / 2 + 200},${y - h / 2} L${x - w / 2},${y - h / 2 + 300} L${x - w / 2},${y - h / 2 + 120} Z`} fill="#fff" opacity={0.35} /></g>
  <rect x={x - w / 2 - 22} y={y - h / 2 - 22} width={w + 44} height={h + 44} rx={56} fill="none" stroke="#c08a52" strokeWidth={34} />
  <rect x={x - w / 2 - 40} y={y - h / 2 - 40} width={w + 80} height={h + 80} rx={64} fill="none" stroke={INK} strokeWidth={8} />
  <rect x={x - w / 2 - 6} y={y - h / 2 - 6} width={w + 12} height={h + 12} rx={44} fill="none" stroke={INK} strokeWidth={8} />
</g>);
const Travesseiro = ({x, y, rot = 0, s = 1}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M-130,-70 Q0,-95 130,-70 Q150,0 130,70 Q0,95 -130,70 Q-150,0 -130,-70 Z" fill="#ffffff" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <path d="M-80,-20 Q0,0 80,-20" stroke="#dde6ee" strokeWidth={10} fill="none" />
</g>);
/** desenho de criança: Lipe de giz com coroa gigante */
const Desenho = ({x, y, rot = 0, s = 1, txt = null, cor = '#fffdf4'}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-170} y={-220} width={340} height={440} fill={cor} stroke={INK} strokeWidth={8} />
  <circle cx={0} cy={-210} r={14} fill="#e0463a" stroke={INK} strokeWidth={4} />
  <polygon points="-70,-110 -70,-190 -35,-140 0,-205 35,-140 70,-190 70,-110" fill="#ffd23f" stroke="#e0a43c" strokeWidth={8} strokeLinejoin="round" />
  <circle cx={0} cy={-60} r={52} fill="none" stroke="#c98d62" strokeWidth={9} />
  <circle cx={-18} cy={-68} r={6} fill="#3f86d8" /><circle cx={18} cy={-68} r={6} fill="#3f86d8" /><path d="M-20,-40 Q0,-25 20,-40" stroke="#e0463a" strokeWidth={6} fill="none" />
  <path d="M-40,-5 L40,-5 L45,90 L-45,90 Z" fill="#f4b63f" stroke="#e0a43c" strokeWidth={6} />
  <path d="M-25,90 L-35,160 M25,90 L35,160 M-45,10 L-95,60 M45,10 L95,-30" stroke="#3e6fb8" strokeWidth={10} strokeLinecap="round" />
  {txt && <text x={0} y={200} textAnchor="middle" fontFamily="Comic" fontSize={46} fill="#e0463a">{txt}</text>}
</g>);
/** quarto do Nino: Quarto com espelho e desenhos na parede */
const QuartoNino = ({f, luz = 'noite', espelho = true, desenhos = true, reflexo = null, lampada = true}) => (<g>
  <Quarto luz={luz} f={f} />
  {desenhos && [[1460, 560, -6], [1720, 520, 5], [1980, 580, -3], [1590, 920, 4], [1860, 900, -5]].map(([x, y, r], i) => <Desenho key={i} x={x} y={y} rot={r} s={0.55} />)}
  {espelho && <Espelho x={520} y={1150} w={420} h={800} id="espN">{reflexo}</Espelho>}
  {lampada && luz === 'noite' && <><rect x={1300} y={1380} width={180} height={180} fill="#8a5a32" stroke={INK} strokeWidth={8} /><path d="M1320,1380 L1460,1380 L1430,1270 L1350,1270 Z" fill="#ffd56a" stroke={INK} strokeWidth={7} />
    <circle cx={1390} cy={1300} r={420} fill="url(#kLuzAmarela)" /></>}
</g>);
/** corredor de noite com a porta do quarto do Nino entreaberta (luz saindo) */
const Corredor = ({f, abre = 0.3}) => (<g>
  <rect x={0} y={0} width={2208} height={1560} fill="#3f4c7a" />
  {Array.from({length: 23}, (_, i) => <rect key={i} x={i * 100} y={0} width={46} height={1560} fill="#3a466f" />)}
  <rect x={0} y={1500} width={2208} height={60} fill="#323d63" />
  <rect x={0} y={1560} width={2208} height={648} fill="#6a5440" /><line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} />
  <rect x={300} y={600} width={260} height={200} fill="#8a6a9a" stroke={INK} strokeWidth={8} />
  <rect x={1400} y={700} width={520} height={860} fill="#ffe9a8" stroke={INK} strokeWidth={10} />
  <polygon points={`1400,1560 ${1400 + 520 * abre},1560 ${1200 + 900 * abre},2208 900,2208`} fill="#ffe9a8" opacity={0.55} />
  <polygon points={`1400,700 ${1400 + 520 * (1 - abre)},${700 + 60 * abre} ${1400 + 520 * (1 - abre)},${1560 - 60 * abre} 1400,1560`} fill="#a8723f" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <circle cx={1400 + 520 * (1 - abre) - 50} cy={1150} r={20} fill="#ffd640" stroke={INK} strokeWidth={6} />
  <circle cx={1660} cy={1100} r={500} fill="url(#kLuzAmarela)" />
</g>);

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, quem é admirado por alguém ganha uma coroa na cabeça.
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1100, 1.0 + 0.002 * f, 1.0]} luz="vivo" desfoque={14}><Rua luz="dia" f={f} /></Palco>
    <CloseC f={f} {...LIPE} expr="choque" look={0} s={0.78} lagrima={0.45} k={1} />
    <Texto f={f} linhas={['NESTA CIDADE, QUEM', 'É *ADMIRADO* GANHA', 'UMA *COROA*']} y={110} size={88} stagger={0} de={-8} />
  </>);
  const ad = wt(0, 'admirado') - 4, co = wt(0, 'coroa') - 4;
  const ap = f >= ad;
  return (<Palco cam={[lerp(1250, 1104, smooth(ramp(f, CAPA, D(0)))), 1220, zoom(f - CAPA, 1.4) * (1 + 0.1 * pulse(f, co, 12)), 1.25]} luz="vivo">
    <Rua luz="dia" f={f} />
    <PessoaC f={f} x={1104} y={1800} h={ADU} {...GENTE[1]} seed={31} expr={f >= co ? 'sorriso' : 'curioso'} look={0} gesto={f >= co ? 'comemora' : 'segura'} k={pop(f, co, 10)} />
    <Pessoa f={f} x={560} y={1810} h={KID} {...GENTE[3]} seed={32} expr="sorriso" look={0.8} gesto={ap ? 'acena' : 'segura'} />
    <Pessoa f={f} x={1650} y={1810} h={KID} {...GENTE[4]} seed={33} expr="sorriso" look={-0.8} gesto={ap ? 'aponta' : 'segura'} flip />
    {f >= co && <Poeira f={f} x={1104} y={1000} de={co} r={320} n={22} />}
    {ap && <TextoPalco f={f} t="UAU!" x={560} y={1000} de={ad} size={90} rot={-8} cor="#ffd640" />}
  </Palco>);
};

// 1: E o Lipe tinha um problema: o irmãozinho dele, o Nino, de cinco anos, copiava tudo o que ele fazia.
const s1 = (f) => {
  const pr = wt(1, 'problema') - 4, ni = wt(1, 'Nino') - 4, ci = wt(1, 'cinco') - 4, co = wt(1, 'copiava') - 4;
  if (f < ni) return (<Palco cam={[1104, 1150, zoom(f, 1.6) * (1 + 0.08 * pulse(f, pr, 12)), 1.35]} luz="vivo">
    <Sala luz="dia" f={f} />
    <PessoaC f={f} x={1000} y={1790} h={KID} {...LIPE} seed={2} expr={f >= pr ? 'preocupado' : 'neutro'} look={0.4} gesto={f >= pr ? 'ombros' : 'acena'} />
    {f >= pr && <TextoPalco f={f} t="?" x={1250} y={900} de={pr} size={150} rot={8} cor="#ffd640" />}
  </Palco>);
  const g = f >= co ? (Math.floor((f - co) / 14) % 2 ? 'cintura' : 'up') : 'cintura';
  return (<>
    <Palco cam={[1150, 1250, zoom(f - ni, 1.55) * (1 + 0.08 * pulse(f, co, 12)), 1.3]} luz="vivo">
      <Sala luz="dia" f={f} />
      <PessoaC f={f} x={900} y={1790} h={KID} {...LIPE} seed={2} expr="desconfiado" look={0.8} gesto={g} />
      <Pessoa f={f} x={1400} y={1800} h={NH} {...NINO} seed={2} expr="sorriso" look={-0.8} gesto={f >= co ? g : 'acena'} flip />
      <Pufe f={f} x={1400} y={1700} de={ni} r={160} />
    </Palco>
    <Selo f={f} t="NINO, 5 ANOS" y={360} de={ci} size={72} cor="#5aa36f" />
  </>);
};

// 2: O Lipe espirrava, o Nino espirrava. O Lipe coçava o nariz, o Nino coçava o nariz.
const s2 = (f) => {
  const e1 = wt(2, 'espirrava') - 3, e2 = wt(2, 'espirrava', 1) - 3, o2 = wt(2, 'O', 2) - 3, c1 = wt(2, 'cocava') - 3, c2 = wt(2, 'cocava', 1) - 3;
  if (f < o2) {
    const sp = (k) => (f >= k ? Math.max(0, 1 - (f - k) / 10) : 0);
    return (<Palco cam={[1130 + kick(f, e1, 10) + kick(f, e2, 10), 1320, zoom(f, 1.42), 1.25, kick(f, e2, 2)]} luz="vivo">
      <Cozinha luz="dia" f={f} />
      <PessoaC f={f} x={880} y={1790} h={KID} {...LIPE} seed={2} expr={f >= e1 && f < e1 + 12 ? 'choque' : 'neutro'} look={0.3} gesto="segura" tilt={-14 * sp(e1)} k={1} />
      <Pessoa f={f} x={1380} y={1800} h={NH} {...NINO} seed={2} expr={f >= e2 && f < e2 + 12 ? 'choque' : 'curioso'} look={-0.6} gesto="segura" tilt={14 * sp(e2)} flip />
      {f >= e1 && f < e2 + 4 && <TextoPalco f={f} t="ATCHIM!" x={760} y={900} de={e1} size={90} rot={-8} cor="#ffffff" />}
      {f >= e2 && <TextoPalco f={f} t="ATCHIM!" x={1450} y={1150} de={e2} size={64} rot={8} cor="#ffd640" />}
    </Palco>);
  }
  return (<Palco cam={[1130, 1250, zoom(f - o2, 2.0) * (1 + 0.08 * pulse(f, c2, 12)), 1.7]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <PessoaC f={f} x={880} y={1790} h={KID} {...LIPE} seed={2} expr="desconfiado" look={0.6} braco_d={f >= c1 ? -2.75 + 0.15 * Math.sin(f * 1.2) : 0.3} braco_e={0.3} k={1} />
    <Pessoa f={f} x={1380} y={1800} h={NH} {...NINO} seed={2} expr="sorriso" look={-0.6} braco_d={f >= c2 ? -2.75 + 0.15 * Math.sin(f * 1.2) : 0.3} braco_e={0.3} flip />
    {f >= c2 && <TextoPalco f={f} t="COÇA COÇA" x={1130} y={900} de={c2} size={70} rot={-5} cor="#ffffff" />}
  </Palco>);
};

// 3: O Lipe caiu da bicicleta. E o Nino se jogou no chão do lado, só pra cair igual.
const s3 = (f) => {
  const ca = wt(3, 'caiu') - 4, e = wt(3, 'E') - 3, jo = wt(3, 'jogou') - 2, ig = wt(3, 'igual') - 4;
  const queda = easeOut(ramp(f, ca, ca + 8));
  const bx = lerp(600, 1050, ramp(f, 0, ca)), gy = 1800;
  if (f < e) return (<Palco cam={[lerp(900, 1104, ramp(f, 0, ca)) + kick(f, ca + 8, 14), 1350, zoom(f, 1.35), 1.2, kick(f, ca + 8, 3)]} luz="vivo">
    <Quintal luz="dia" f={f} />
    <g transform={`rotate(${78 * queda},${bx + 200},${gy})`}>
      <Bicicleta x={bx} y={gy} s={0.9} f={f} gira={queda > 0 ? 0 : 0.4} />
      <PessoaC f={f} x={bx - 30} y={gy - 160} h={KID} {...LIPE} seed={2} expr={f >= ca ? 'choque' : 'sorriso'} look={0.6} braco_d={1.5} braco_e={1.5} k={1} />
    </g>
    {f < ca && <LinhasVel f={f} x={bx} y={gy - 100} h={KID} dir={-1} />}
    <Pufe f={f} x={bx + 300} y={gy} de={ca + 8} r={200} />
    {f >= ca + 6 && <TextoPalco f={f} t="CRASH!" x={1250} y={950} de={ca + 6} size={110} rot={-8} cor="#ffffff" />}
  </Palco>);
  const mergulho = easeOut(ramp(f, jo, jo + 8));
  return (<Palco cam={[1300 + kick(f, jo + 8, 10), 1420, zoom(f - e, 1.32) * (1 + 0.1 * pulse(f, ig, 12)), 1.35]} luz="vivo">
    <Quintal luz="dia" f={f} />
    <Bicicleta x={1700} y={gy} s={0.9} rot={-78} />
    <PessoaC f={f} x={950} y={gy - 95} h={KID} {...LIPE} seed={2} expr={f >= ig ? 'desconfiado' : 'preocupado'} look={0.8} tilt={84} gesto="caido" sombra={false} k={1} />
    <Pessoa f={f} x={lerp(1650, 1400, mergulho)} y={gy - 80 * mergulho - 120 * Math.sin(mergulho * Math.PI)} h={NH} {...NINO} seed={2} expr="sorriso" look={-0.8} tilt={-84 * mergulho} gesto={mergulho < 1 ? 'up' : 'comemora'} flip />
    <Pufe f={f} x={1350} y={gy} de={jo + 8} r={160} />
    {f >= jo + 6 && <TextoPalco f={f} t="PLAFT!" x={1400} y={1150} de={jo + 6} size={100} rot={8} cor="#ffd640" />}
  </Palco>);
};

// 4: Papagaio! Sai do meu pé!
const s4 = (f) => (<>
  <Palco cam={[1104, 1300, camClose(f, 1.2, 1.0, 0), 1.0]} luz="vivo" desfoque={14}><Quintal luz="dia" f={f} /></Palco>
  <CloseC f={f} {...LIPE} expr="bravo" look={0.5} shake={0.4} boca={boca(4, f, 'Papagaio', 'pe')} k={1} />
  <Balao f={f} t="PAPAGAIO! SAI DO MEU PÉ!" x={540} y={270} de={1} size={64} />
</>);

// 5: Mas a coroa do Lipe era enorme. Tão grande que entalava na porta do ônibus.
const s5 = (f) => {
  const en = wt(5, 'enorme') - 4, ta = wt(5, 'Tao') - 3, et = wt(5, 'entalava') - 4, on = wt(5, 'onibus') - 4;
  if (f < ta) return (<Palco cam={[1104, lerp(1300, 1000, smooth(ramp(f, 0, en))), zoom(f, 2.2) * (1 + 0.12 * pulse(f, en, 14)), 1.8]} luz="vivo">
    <Rua luz="dia" f={f} />
    <PessoaC f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0} gesto="cintura" k={1 + 0.15 * pulse(f, en, 14)} />
    {f >= en && [[880, 760], [1330, 800], [1104, 620]].map(([x, y], i) => <Brilho key={i} x={x} y={y} r={40 + 10 * Math.sin(f * 0.4 + i)} />)}
    {f >= en && <TextoPalco f={f} t="ENORME!" x={1104} y={1450} de={en} size={90} rot={-5} cor="#ffd640" />}
  </Palco>);
  const lx = Math.min(lerp(1650, 1130, ramp(f, ta, et)), 1130), bate = f >= et;
  return (<Palco cam={[1150 + kick(f, et, 14), 1300, zoom(f - ta, 1.35) * (1 + 0.1 * pulse(f, on, 12)), 1.2, kick(f, et, 3)]} luz="vivo">
    <Ceu />
    <rect x={0} y={1720} width={2208} height={488} fill="#6f7680" /><rect x={0} y={1700} width={2208} height={40} fill="#b8b0a0" />
    <Onibus px={1000} />
    <PessoaC f={f} x={lx} y={1820} h={KID} {...LIPE} seed={2} expr={bate ? 'choque' : 'sorriso'} look={-0.6} walk={bate ? 0 : 0.5} tilt={bate ? 8 + 3 * Math.sin(f * 0.5) : null} gesto={bate ? 'cabeca' : null} flip k={1} />
    <PortaTopo px={1000} />
    {bate && <TextoPalco f={f} t="TÓIM!" x={1450} y={850} de={et} size={100} rot={8} cor="#ffffff" />}
  </Palco>);
};
const Ceu = () => (<g><rect x={-50} y={-50} width={2308} height={1800} fill="#8fd0f0" /><circle cx={1900} cy={360} r={110} fill="#ffe36a" stroke={INK} strokeWidth={8} /></g>);

// 6: Ele achava que era por causa do futebol. O Lipe era o goleiro do time, e a turma gritava o nome dele.
const s6 = (f) => {
  const fu = wt(6, 'futebol') - 4, o = wt(6, 'O') - 3, go = wt(6, 'goleiro') - 4, e = wt(6, 'e', 1) - 3, gr = wt(6, 'gritava') - 4;
  if (f < o) return (<Palco cam={[1104, 1250, zoom(f, 1.6) * (1 + 0.08 * pulse(f, fu, 12)), 1.35]} luz="vivo">
    <Patio luz="dia" f={f} />
    <PessoaC f={f} x={1000} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.5} gesto="aponta" k={1} />
    <Bola x={1350} y={1760 - Math.abs(Math.sin(f * 0.25)) * 200} r={60} f={f} />
    {f >= fu && <TextoPalco f={f} t="FUTEBOL?" x={1104} y={900} de={fu} size={90} rot={-6} cor="#ffd640" />}
  </Palco>);
  const def = go + 4;
  const ad = 2.6 + 0.1 * Math.sin(f * 0.4), [hx, hy] = mao(1104, 1800, KID, 1, ad), [hx2, hy2] = mao(1104, 1800, KID, -1, ad);
  if (f < e) return (<Palco cam={[1104 + kick(f, def + 10, 10), 1300, zoom(f - o, 1.5) * (1 + 0.1 * pulse(f, def + 10, 12)), 1.3]} luz="vivo">
    <Patio luz="dia" f={f} />
    <Gol x0={560} x1={1648} yt={1000} yc={1820} />
    <PessoaC f={f} x={1104} y={1800 - (f >= def + 8 ? 40 * Math.abs(Math.sin((f - def) * 0.3)) : 0)} h={KID} {...LIPE} seed={2} expr={f >= def + 10 ? 'sorriso' : 'curioso'} look={0} gesto="up" k={1} />
    <Luva x={hx} y={hy} s={0.9} /><Luva x={hx2} y={hy2} s={0.9} />
    {f < def + 10 ? <BolaVoo f={f} de={def} duracao={10} x0={1104} y0={2300} x1={1104} y1={hy - 40} r0={110} r1={56} arco={60} /> : <Bola x={(hx + hx2) / 2} y={hy - 40} r={56} f={0} />}
    {f >= def + 10 && <TextoPalco f={f} t="DEFENDEU!" x={1104} y={780} de={def + 10} size={100} rot={-5} cor="#ffd640" />}
  </Palco>);
  return (<Palco cam={[1104, 1250, zoom(f - e, 1.35) * (1 + 0.1 * pulse(f, gr, 12)), 1.2]} luz="vivo">
    <Patio luz="dia" f={f} />
    {[[420, GENTE[3], 41], [760, GENTE[0], 42], [1450, GENTE[4], 43], [1790, GENTE[2], 44]].map(([x, c, sd], i) => <Pessoa key={i} f={f} x={x} y={1820 - Math.abs(Math.sin(f * 0.3 + i)) * 50} h={KID} {...c} seed={sd}
      expr="sorriso" look={x < 1104 ? 0.8 : -0.8} gesto="comemora" flip={x > 1104} boca={0.4 + 0.5 * Math.abs(Math.sin(f * 0.4 + i))} />)}
    <PessoaC f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0} gesto="comemora" k={1 + 0.08 * Math.abs(Math.sin(f * 0.3))} />
    {f >= gr && <TextoPalco f={f} t="LIPE! LIPE!" x={1104} y={800} de={gr} size={100} rot={-5} cor="#ffffff" />}
  </Palco>);
};

// 7: Engraçado é que, toda manhã, no café, a coroa dava um pulinho. Bem na hora em que o Nino dizia: eu também.
const Cafe = ({f, kp = 0, ninoBoca = 0, ninoGesto = 'segura', lipeExpr = 'neutro', luz = 'vivo', lipeLook = 0.6}) => (<g>
  <Cozinha luz={luz === 'tarde' ? 'tarde' : 'dia'} f={f} />
  <PessoaC f={f} x={LX} y={MESA_Y(KID)} h={KID} {...LIPE} seed={2} expr={lipeExpr} look={lipeLook} braco_d={1.1 + 0.2 * Math.sin(f * 0.3)} braco_e={0.3} k={1} pulo={kp * 120} />
  <Pessoa f={f} x={NX} y={MESA_Y(NH) - 40} h={NH} {...NINO} seed={2} expr="sorriso" look={-0.7} gesto={ninoGesto} boca={ninoBoca} flip />
  <MesaFrente />
  <Xicara x={LX + 60} y={1305} s={0.7} /><Pao x={1104} y={1310} s={0.8} /><Xicara x={NX - 40} y={1305} s={0.6} cor="#5aa36f" />
</g>);
const s7 = (f) => {
  const ma = wt(7, 'manha') - 4, pu = wt(7, 'pulinho') - 4, be = wt(7, 'Bem') - 3, ta = wt(7, 'tambem') - 4, eu = wt(7, 'eu') - 3;
  const hop = (k) => (f >= k ? Math.sin(clamp((f - k) / 10) * Math.PI) : 0);
  if (f < be) return (<Palco cam={[lerp(1000, 900, smooth(ramp(f, 0, be))), lerp(1150, 1000, smooth(ramp(f, ma, pu))), zoom(f, 1.6) * (1 + 0.1 * pulse(f, pu, 12)), 1.35]} luz="vivo">
    <Cafe f={f} kp={hop(pu)} lipeExpr={f >= pu ? 'curioso' : 'neutro'} />
    {f >= pu && <TextoPalco f={f} t="PLIM!" x={LX + 150} y={720} de={pu} size={80} rot={8} cor="#ffd640" />}
  </Palco>);
  return (<>
    <Palco cam={[1110, 960, zoom(f - be, 1.5) * (1 + 0.1 * pulse(f, eu, 12)), 1.5]} luz="vivo">
      <Cafe f={f} kp={hop(eu)} ninoBoca={boca(7, f, 'eu', 'tambem')} ninoGesto="up" lipeExpr="curioso" />
      {f >= eu && <TextoPalco f={f} t="PLIM!" x={LX + 150} y={720} de={eu} size={80} rot={8} cor="#ffd640" />}
    </Palco>
    {f >= eu && <Balao f={f} t="EU TAMBÉM!" x={720} y={380} de={eu} size={66} />}
  </>);
};

// 8: Até o dia da final. O último pênalti passou entre as pernas dele. E o time perdeu.
const s8 = (f) => {
  const fi = wt(8, 'final') - 4, ul = wt(8, 'ultimo') - 3, pa = wt(8, 'passou') - 4, e = wt(8, 'E') - 3, pe = wt(8, 'perdeu') - 4;
  if (f < ul) return (<>
    <Palco cam={[1104, 1200, zoom(f, 1.3) * (1 + 0.08 * pulse(f, fi, 12)), 1.15]} luz="vivo">
      <Patio luz="dia" f={f} />
      <Gol x0={560} x1={1648} yt={1000} yc={1820} />
      <PessoaC f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr="preocupado" look={0} gesto="cintura" k={1} />
    </Palco>
    <Selo f={f} t="A FINAL" y={360} de={fi} size={84} cor="#e0463a" />
  </>);
  if (f < e) {
    const sl = Math.max(pa - 6, ul);
    return (<Palco cam={[1104 + kick(f, pa + 8, 12), 1500, zoom(f - ul, 1.9) * (1 + 0.12 * pulse(f, pa + 8, 12)), 1.6, kick(f, pa + 8, 3)]} luz="vivo">
      <Patio luz="dia" f={f} />
      <Gol x0={560} x1={1648} yt={1000} yc={1820} />
      <PessoaC f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr={f >= pa + 6 ? 'choque' : 'medo'} look={0} gesto="segura" k={1} />
      <BolaVoo f={f} de={sl} duracao={14} x0={1104} y0={2400} x1={1104} y1={1700} r0={120} r1={46} arco={-30} />
      {f >= pa + 8 && <TextoPalco f={f} t="GOL..." x={1104} y={1050} de={pa + 8} size={90} rot={-5} cor="#ffffff" />}
    </Palco>);
  }
  return (<Palco cam={[1104, 1300, zoom(f - e, 1.4) * (1 + 0.08 * pulse(f, pe, 12)), 1.25]} luz="tarde">
    <Patio luz="tarde" f={f} />
    {[[480, GENTE[3], 41], [800, GENTE[0], 42], [1420, GENTE[4], 43], [1740, GENTE[2], 44]].map(([x, c, sd], i) => <Pessoa key={i} f={f} x={x} y={1820} h={KID} {...c} seed={sd}
      expr="preocupado" look={x < 1104 ? 0.6 : -0.6} gesto="cabeca" flip={x > 1104} tilt={6} />)}
    <PessoaC f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr="preocupado" look={0} gesto="maos_peito" tilt={10} k={1} />
    {f >= pe && <TextoPalco f={f} t="PERDEU..." x={1104} y={900} de={pe} size={90} rot={-4} cor="#b8c0cc" />}
  </Palco>);
};

// 9: Ele chegou em casa de cabeça baixa. E o Nino, atrás dele, abaixou a cabeça igualzinho.
const s9 = (f) => {
  const ba = wt(9, 'baixa') - 4, e = wt(9, 'E') - 3, ab = wt(9, 'abaixou') - 4, ig = wt(9, 'igualzinho') - 4;
  if (f < e) return (<Palco cam={[1104, 1250, zoom(f, 1.4), 1.25]} luz="tarde">
    <Rua luz="tarde" f={f} scroll={f * 12} />
    <PessoaC f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr="preocupado" look={0.3} walk={0.5} tilt={f >= ba ? 12 : 4} k={1} />
  </Palco>);
  const tn = 12 * easeOut(ramp(f, ab, ab + 8));
  return (<Palco cam={[1200, 1150, zoom(f - e, 1.55) * (1 + 0.1 * pulse(f, ig, 12)), 1.35]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <PessoaC f={f} x={1000} y={1790} h={KID} {...LIPE} seed={2} expr="preocupado" look={-0.3} gesto="caido" tilt={12} k={1} />
    <Pessoa f={f} x={1450} y={1800} h={NH} {...NINO} seed={2} expr={f >= ab ? 'preocupado' : 'curioso'} look={-0.6} gesto="caido" tilt={-tn} flip />
    {f >= ig && <TextoPalco f={f} t="IGUALZINHO" x={1300} y={1050} de={ig} size={70} rot={6} cor="#ffffff" />}
  </Palco>);
};

// 10: Aí o Lipe explodiu: Para de me copiar! Eu não sou seu herói! Vai brincar sozinho!
const s10 = (f) => {
  const ex = wt(10, 'explodiu') - 4, pa = wt(10, 'Para') - 3, eu = wt(10, 'Eu') - 3, va = wt(10, 'Vai') - 3;
  if (f < pa) return (<Palco cam={[1200 + kick(f, ex, 16), 1250, zoom(f, 1.6) * (1 + 0.12 * pulse(f, ex, 12)), 1.35, kick(f, ex, 4)]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <PessoaC f={f} x={1000} y={1790} h={KID} {...LIPE} seed={2} expr={f >= ex ? 'bravo' : 'preocupado'} look={0.8} gesto={f >= ex ? 'punho' : 'caido'} k={1} />
    <Pessoa f={f} x={1450} y={1800} h={NH} {...NINO} seed={2} expr={f >= ex ? 'choque' : 'preocupado'} look={-0.6} gesto="segura" flip />
    {f >= ex && <TextoPalco f={f} t="BUM!" x={1000} y={900} de={ex} size={110} rot={-8} cor="#ff4a3a" />}
  </Palco>);
  if (f < va) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, pa), 1.0]} luz="tarde" desfoque={14}><Sala luz="tarde" f={f} /></Palco>
    <CloseC f={f} {...LIPE} expr="bravo" look={0.4} shake={0.6} boca={boca(10, f, 'Para', 'heroi')} k={1} />
    <Balao f={f} t={f < eu ? 'PARA DE ME COPIAR!' : 'EU NÃO SOU SEU HERÓI!'} x={540} y={270} de={pa} size={66} />
  </>);
  return (<>
    <Palco cam={[1450, 1350, camClose(f, 2.4, 2.1, va), 1.8]} luz="tarde"><Sala luz="tarde" f={f} />
      <Pessoa f={f} x={1450} y={1800} h={NH} {...NINO} seed={2} expr="medo" look={-0.4} gesto="maos_peito" flip lagrima={ramp(f, va + 10, va + 40)} /></Palco>
    <Balao f={f} t="VAI BRINCAR SOZINHO!" x={540} y={330} de={va} size={66} />
  </>);
};

// 11: O Nino soltou a bolinha, igualzinha à do Lipe, e saiu sem falar nada.
const s11 = (f) => {
  const so = wt(11, 'soltou') - 3, ig = wt(11, 'igualzinha') - 4, sa = wt(11, 'saiu') - 3, na = wt(11, 'nada') - 4;
  if (f < sa) {
    const t = f - so, by = t < 0 ? 1500 : Math.min(1780, 1500 + t * t * 3) - (t > 10 ? 120 * Math.abs(Math.sin((t - 10) * 0.25)) * Math.exp(-(t - 10) * 0.05) : 0);
    return (<Palco cam={[1250, lerp(1300, 1450, ramp(f, so, ig)), zoom(f, 1.9) * (1 + 0.08 * pulse(f, ig, 12)), 1.6]} luz="tarde">
      <Quarto luz="tarde" f={f} />
      <Pessoa f={f} x={1250} y={1800} h={NH} {...NINO} seed={2} expr="preocupado" look={0.3} gesto={t < 0 ? 'segura' : 'caido'} lagrima={(f / 40) % 1} />
      <Bola x={1250 + (t > 0 ? t * 3 : 0)} y={t < 0 ? 1520 : by} r={50} f={t > 0 ? t : 0} />
      <Bola x={850} y={1760} r={50} f={0} />
      {f >= ig && <circle cx={850} cy={1760} r={110} fill="url(#kBrilho)" opacity={0.6} />}
      {f >= so + 8 && f < so + 30 && <TextoPalco f={f} t="TUM..." x={1450} y={1400} de={so + 8} size={60} rot={8} cor="#ffffff" />}
    </Palco>);
  }
  return (<Palco cam={[lerp(1250, 1500, ramp(f, sa, D(11))), 1300, zoom(f - sa, 1.5), 1.3]} luz="tarde">
    <Quarto luz="tarde" f={f} />
    <Pessoa f={f} x={lerp(1250, 2050, ramp(f, sa, D(11)))} y={1800} h={NH} {...NINO} seed={2} expr="preocupado" look={0.8} walk={0.5} lagrima={(f / 40) % 1} />
    <Bola x={1500} y={1780} r={50} f={0} />
    <PessoaC f={f} x={700} y={1790} h={KID} {...LIPE} seed={2} expr="bravo" look={0.8} gesto="cintura" k={1} />
    {f >= na && <TextoPalco f={f} t="..." x={1700} y={1100} de={na} size={110} rot={0} cor="#ffffff" />}
  </Palco>);
};

// 12: No dia seguinte, a coroa do Lipe tinha encolhido. Do tamanho de uma tampinha de garrafa.
const s12 = (f) => {
  const se = wt(12, 'seguinte') - 4, en = wt(12, 'encolhido') - 4, d = wt(12, 'Do') - 3, tp = wt(12, 'tampinha') - 4;
  const kc = lerp(1, 0.24, easeOut(ramp(f, en, en + 14)));
  if (f < d) return (<Palco cam={[lerp(760, 830, smooth(ramp(f, 0, d))), 1200, zoom(f, 1.6) * (1 + 0.1 * pulse(f, en, 12)), 1.35]} luz="vivo">
    <QuartoNino f={f} luz="dia" desenhos={false} lampada={false}
      reflexo={<g transform="translate(1040,0) scale(-1,1)"><PessoaC f={f} x={520} y={1560} h={KID * 0.9} {...LIPE_PIJAMA} seed={2} expr={f >= en ? 'choque' : 'neutro'} look={0} gesto={f >= en ? 'cabeca' : 'caido'} k={kc} /></g>} />
    <PessoaC f={f} x={1000} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= en ? 'choque' : 'neutro'} look={-0.8} gesto={f >= en ? 'cabeca' : 'caido'} flip k={kc} />
    {f >= en && <Pufe f={f} x={1000} y={1100} de={en} r={140} />}
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, d), 1.0]} luz="vivo" desfoque={14}><Quarto luz="dia" f={f} /></Palco>
    <CloseC f={f} {...LIPE_PIJAMA} expr="choque" look={0} k={0.24} />
    <Tela><circle cx={540} cy={1152 - 315 * 2.34 + 120} r={140} fill="url(#kBrilho)" opacity={0.5 * pulse(f, tp, 20)} /></Tela>
    <Selo f={f} t="UMA TAMPINHA?!" y={340} de={tp} size={80} cor="#e0463a" />
  </>);
};

// 13: Ele achou que era o time. Mas no recreio, ninguém nem lembrava do pênalti. E a coroa continuava pequenininha.
const s13 = (f) => {
  const ti = wt(13, 'time') - 4, ma = wt(13, 'Mas') - 3, ni = wt(13, 'ninguem') - 4, e = wt(13, 'E') - 3, pq = wt(13, 'pequenininha') - 4;
  if (f < ma) return (<Palco cam={[1104, 1250, zoom(f, 1.7) * (1 + 0.08 * pulse(f, ti, 12)), 1.45]} luz="vivo">
    <Patio luz="dia" f={f} />
    <Gol x0={560} x1={1648} yt={1000} yc={1820} />
    <PessoaC f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr="preocupado" look={0.4} gesto="ombros" k={0.24} />
    {f >= ti && <TextoPalco f={f} t="O TIME?" x={1104} y={950} de={ti} size={90} rot={-6} cor="#ffd640" />}
  </Palco>);
  if (f < e) return (<>
    <Palco cam={[1104, 1250, zoom(f - ma, 1.35), 1.2]} luz="vivo">
      <Patio luz="dia" f={f} />
      {[[480, GENTE[3], 41], [800, GENTE[0], 42], [1420, GENTE[4], 43], [1740, GENTE[2], 44]].map(([x, c, sd], i) => <Pessoa key={i} f={f} x={x} y={1820 - (f >= ni ? Math.abs(Math.sin(f * 0.3 + i)) * 40 : 0)} h={KID} {...c} seed={sd}
        expr="sorriso" look={x < 1104 ? 0.8 : -0.8} gesto={i % 2 ? 'acena' : 'comemora'} flip={x > 1104} />)}
      <Bola x={1104 + 200 * Math.sin(f * 0.15)} y={1760 - Math.abs(Math.sin(f * 0.3)) * 160} r={56} f={f} />
      <PessoaC f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr="curioso" look={0} gesto="segura" k={0.24} />
    </Palco>
    {f >= ni && <Balao f={f} t="VEM JOGAR, LIPE!" x={540} y={360} de={ni} size={64} />}
  </>);
  return (<>
    <Palco cam={[1104, lerp(1150, 1050, ramp(f, e, pq)), zoom(f - e, 2.6) * (1 + 0.1 * pulse(f, pq, 12)), 2.2]} luz="vivo">
      <Patio luz="dia" f={f} />
      <PessoaC f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr="preocupado" look={0} gesto="cabeca" k={0.24} />
    </Palco>
    <Selo f={f} t="PEQUENININHA" y={360} de={pq} size={80} cor="#4d79b3" />
  </>);
};

// 14: De noite, o Lipe viu uma luz no quarto do Nino. E espiou pela porta.
const s14 = (f) => {
  const lu = wt(14, 'luz') - 4, e = wt(14, 'E') - 3, es = wt(14, 'espiou') - 4;
  if (f < e) return (<Palco cam={[lerp(850, 1150, smooth(ramp(f, 0, e))), 1250, zoom(f, 1.35) * (1 + 0.08 * pulse(f, lu, 12)), 1.2]} luz="noite_fab">
    <Corredor f={f} abre={0.25} />
    <PessoaC f={f} x={lerp(700, 1150, ramp(f, 0, e))} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= lu ? 'curioso' : 'neutro'} look={0.8} walk={0.35} k={0.24} />
  </Palco>);
  return (<Palco cam={[1330, 1150, zoom(f - e, 2.0) * (1 + 0.1 * pulse(f, es, 12)), 1.7]} luz="noite_fab">
    <Corredor f={f} abre={0.25} />
    <PessoaC f={f} x={1320} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr="curioso" look={1} gesto="segura" tilt={8} k={0.24} />
  </Palco>);
};

// 15: O Nino estava na frente do espelho, com a luva velha de goleiro do Lipe, defendendo um travesseiro.
const NinoEspelho = ({f, lanca = null, expr = 'curioso', lag = 0, bocaN = 0, luva = true}) => {
  const t = lanca === null ? -1 : f - lanca, ty = t < 0 ? 1350 : 1350 - 380 * Math.sin(clamp(t / 18) * Math.PI);
  const ang = t >= 0 && t < 18 ? 2.6 : 1.2;
  const NinoP = (x, flip, py) => { const [ax, ay] = mao(x, py, NH, 1, ang, flip), [bx, by] = mao(x, py, NH, -1, ang, flip);
    return <g><Pessoa f={f} x={x} y={py} h={NH} {...NINO_PIJ} seed={2} expr={expr} look={flip ? 0.9 : -0.9} braco_e={ang} braco_d={ang} flip={flip} lagrima={lag} boca={bocaN} />
      {luva && <><Luva x={ax} y={ay} s={0.6} /><Luva x={bx} y={by} s={0.6} /></>}</g>; };
  return (<g>
    <QuartoNino f={f} luz="noite" reflexo={<g>{NinoP(560, false, 1530)}{t >= 0 && <Travesseiro x={600} y={ty - 230} s={0.6} rot={t * 8} />}</g>} />
    {NinoP(900, true, 1800)}
    {t >= 0 ? <Travesseiro x={880} y={ty - 160} rot={-t * 8} s={0.75} /> : <Travesseiro x={1250} y={1760} rot={-4} s={0.75} />}
  </g>);
};
const s15 = (f) => {
  const es = wt(15, 'espelho') - 4, lu = wt(15, 'luva') - 4, de = wt(15, 'defendendo') - 3, tr = wt(15, 'travesseiro') - 4;
  if (f < lu) return (<Palco cam={[lerp(900, 750, smooth(ramp(f, 0, lu))), 1200, zoom(f, 1.4) * (1 + 0.08 * pulse(f, es, 12)), 1.25]} luz="noite_fab">
    <NinoEspelho f={f} expr="curioso" luva={false} />
  </Palco>);
  if (f < de) return (<Palco cam={[880, 1400, zoom(f - lu, 2.3) * (1 + 0.1 * pulse(f, lu + 6, 12)), 1.9]} luz="noite_fab">
    <NinoEspelho f={f} expr="sorriso" />
    <Brilho x={820} y={1350} r={40 + 10 * Math.sin(f * 0.4)} />
  </Palco>);
  return (<Palco cam={[760, 1250, zoom(f - de, 1.55) * (1 + 0.1 * pulse(f, tr + 14, 12)), 1.35]} luz="noite_fab">
    <NinoEspelho f={f} lanca={de} expr={f >= de + 14 ? 'sorriso' : 'curioso'} />
    {f >= de + 16 && <TextoPalco f={f} t="DEFENDEU!" x={760} y={760} de={de + 16} size={80} rot={-6} cor="#ffd640" />}
  </Palco>);
};

// 16: Na parede, um monte de desenhos. Todos do Lipe, com uma coroa gigante. E embaixo: meu herói.
const ParedeDesenhos = ({f}) => (<g>
  <rect x={0} y={0} width={2208} height={2208} fill="#4a5a8a" />
  {Array.from({length: 23}, (_, i) => <rect key={i} x={i * 100} y={0} width={46} height={2208} fill="#45547f" />)}
  {[[300, 500, -6], [720, 450, 4], [1150, 520, -3], [1580, 470, 5], [1980, 540, -4], [380, 1050, 3], [800, 1010, -5], [1460, 1040, 4], [1900, 1080, -6],
    [300, 1600, -2], [720, 1580, 6], [1550, 1620, -4], [1960, 1600, 3]].map(([x, y, r], i) => <Desenho key={i} x={x} y={y} rot={r} s={0.85} cor={['#fffdf4', '#fff4d8', '#eef8ff'][i % 3]} />)}
  <Desenho x={1150} y={1300} rot={-2} s={1.25} txt="MEU HERÓI" />
  <circle cx={1150} cy={1100} r={700} fill="url(#kLuzAmarela)" />
</g>);
const s16 = (f) => {
  const mo = wt(16, 'monte') - 4, to = wt(16, 'Todos') - 3, gi = wt(16, 'gigante') - 4, e = wt(16, 'E') - 3, he = wt(16, 'heroi') - 4;
  if (f < to) return (<Palco cam={[lerp(500, 1300, smooth(ramp(f, 0, to))), 900, zoom(f, 1.35), 1.2]} luz="noite_fab"><ParedeDesenhos f={f} /></Palco>);
  if (f < e) return (<Palco cam={[lerp(1550, 1800, smooth(ramp(f, to, e))), 1000, zoom(f - to, 1.9) * (1 + 0.1 * pulse(f, gi, 12)), 1.6]} luz="noite_fab">
    <ParedeDesenhos f={f} />
    {f >= gi && <Brilho x={1580} y={300} r={50} />}
  </Palco>);
  return (<Palco cam={[1150, lerp(1250, 1450, smooth(ramp(f, e, he))), zoom(f - e, 1.9) * (1 + 0.12 * pulse(f, he, 14)), 1.6]} luz="noite_fab">
    <ParedeDesenhos f={f} />
    {f >= he && <Poeira f={f} x={1150} y={1500} de={he} r={340} n={20} />}
  </Palco>);
};

// 17: E o Nino falou baixinho pro espelho: Eu queria ser igual ao Lipe. Mas ele não quer mais.
const s17 = (f) => {
  const eu = wt(17, 'Eu') - 3, ma = wt(17, 'Mas') - 3;
  if (f < eu) return (<Palco cam={[730, 1350, zoom(f, 1.8), 1.5]} luz="noite_fab">
    <NinoEspelho f={f} expr="preocupado" />
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, eu), 1.0]} luz="noite_fab" desfoque={14}><QuartoNino f={f} luz="noite" /></Palco>
    <Close f={f} {...NINO_PIJ} expr="preocupado" look={-0.4} s={0.85} lagrima={ramp(f, ma, ma + 20)} boca={boca(17, f, 'Eu', 'mais') * 0.6} />
    <Balao f={f} t={f < ma ? 'EU QUERIA SER IGUAL AO LIPE.' : 'MAS ELE NÃO QUER MAIS.'} x={540} y={340} de={eu} size={62} />
  </>);
};

// 18: A coroa nunca foi do time. Era do Nino.
const s18 = (f) => {
  const nu = wt(18, 'nunca') - 4, er = wt(18, 'Era') - 3, ni = wt(18, 'Nino') - 4;
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.25, 1.0, 0), 1.0]} luz="noite_fab" desfoque={14}><Corredor f={f} /></Palco>
    <CloseC f={f} {...LIPE_PIJAMA} expr={f >= er ? 'preocupado' : 'choque'} look={0} k={0.24} lagrima={ramp(f, er, er + 20)} />
    {f < er ? <Selo f={f} t="NUNCA FOI DO TIME" y={340} de={nu} size={68} cor="#4d79b3" /> : <Selo key="n" f={f} t="ERA DO NINO" y={340} de={ni} size={86} cor="#e0463a" rot={4} />}
  </>);
};

// 19: Cada vez que ele copiava o Lipe, era um jeito de dizer: eu quero ser você.
const s19 = (f) => {
  const co = wt(19, 'copiava') - 4, er = wt(19, 'era') - 3, eu = wt(19, 'eu') - 3, vo = wt(19, 'voce') - 4;
  if (f < er) return (<Palco cam={[1110, 1050, zoom(f, 1.7), 1.45]} luz="tarde">
    <Cafe f={f} luz="tarde" kp={f >= co ? Math.sin(clamp((f - co) / 10) * Math.PI) : 0} ninoBoca={fala(f, f >= co ? 0.6 : 0)} ninoGesto="up" lipeExpr="sorriso" />
  </Palco>);
  return (<>
    <Palco cam={[1104, 1250, zoom(f - er, 1.55) * (1 + 0.1 * pulse(f, vo, 12)), 1.3]} luz="tarde">
      <Quintal luz="tarde" f={f} />
      <PessoaC f={f} x={900} y={1790} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} gesto="comemora" k={1} />
      <Pessoa f={f} x={1350} y={1800 - Math.abs(Math.sin(f * 0.3)) * 50} h={NH} {...NINO} seed={2} expr="sorriso" look={-0.7} gesto="comemora" flip />
      {f >= vo && <Poeira f={f} x={1350} y={1300} de={vo} r={260} n={18} />}
    </Palco>
    <Selo f={f} t="EU QUERO SER VOCÊ" y={360} de={eu} size={74} cor="#e0583a" />
  </>);
};

// 20: O Lipe entrou, ajeitou a luva na mão do Nino e falou: Amanhã a gente treina junto. Mas agora, me ensina a sua dancinha.
const s20 = (f) => {
  const en = wt(20, 'entrou') - 4, lv = wt(20, 'luva') - 4, am = wt(20, 'Amanha') - 3, ma = wt(20, 'Mas') - 3;
  if (f < ma) {
    const lx = lerp(1800, 1250, easeOut(ramp(f, 0, lv)));
    const [hx, hy] = mao(900, 1800, NH, 1, 1.4, true);
    const cam = f < am ? [lerp(1300, 1080, smooth(ramp(f, 0, am))), 1300, zoom(f, 1.55) * (1 + 0.08 * pulse(f, lv, 12)), 1.35] : [1080, 1250, zoom(f - am, 2.1), 1.8];
    return (<Palco cam={cam} luz="noite_fab">
      <QuartoNino f={f} luz="noite" espelho={false} />
      <Pessoa f={f} x={900} y={1800} h={NH} {...NINO_PIJ} seed={2} expr={f >= lv ? 'curioso' : 'preocupado'} look={0.9} braco_e={0.3} braco_d={1.4} flip lagrima={f < lv ? 0.5 : 0} />
      <Luva x={hx} y={hy} s={0.6 * (f >= lv ? 1 + 0.2 * pulse(f, lv, 8) : 1)} />
      <PessoaC f={f} x={lx} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr="sorriso" look={-0.8} walk={f < lv ? 0.4 : 0} gesto={f >= lv ? 'segura' : null} boca={boca(20, f, 'Amanha', 'junto')} flip k={0.24} />
      {f >= lv && <Brilho x={hx} y={hy - 60} r={36} />}
    </Palco>);
  }
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, ma), 1.0]} luz="noite_fab" desfoque={14}><QuartoNino f={f} luz="noite" espelho={false} /></Palco>
    <CloseC f={f} {...LIPE_PIJAMA} expr="sorriso" look={0.3} k={0.24} boca={boca(20, f, 'Mas', 'dancinha')} lagrima={0.3} />
    <Balao f={f} t="ME ENSINA A SUA DANCINHA?" x={540} y={340} de={ma} size={64} />
  </>);
};

// 21: E o Lipe copiou o Nino, passo por passo, rindo. A coroa dele cresceu de novo, até bater no teto.
const s21 = (f) => {
  const ri = wt(21, 'rindo') - 4, a = wt(21, 'A') - 3, cr = wt(21, 'cresceu') - 4, te = wt(21, 'teto') - 4;
  const passo = (ff) => ['comemora', 'acena', 'up', 'cintura'][Math.floor(Math.max(0, ff) / 12) % 4];
  const pulo = (ff, i) => Math.abs(Math.sin(ff * 0.3 + i)) * 50;
  if (f < a) return (<Palco cam={[1104, 1300, zoom(f, 1.4) * (1 + 0.08 * pulse(f, ri, 12)), 1.25]} luz="noite_fab">
    <QuartoNino f={f} luz="noite" espelho={false} />
    <Pessoa f={f} x={1350} y={1800 - pulo(f, 0)} h={NH} {...NINO_PIJ} seed={2} expr="sorriso" look={-0.7} gesto={passo(f)} flip boca={f >= ri ? fala(f) : 0} />
    <PessoaC f={f} x={850} y={1800 - pulo(f - 6, 0)} h={KID} {...LIPE_PIJAMA} seed={2} expr="sorriso" look={0.7} gesto={passo(f - 6)} boca={f >= ri ? fala(f + 3) : 0} k={0.24} />
    {f >= ri && <TextoPalco f={f} t="HAHAHA!" x={1104} y={900} de={ri} size={100} rot={-6} cor="#ffd640" />}
  </Palco>);
  const kc = lerp(0.24, 1.55, easeOut(ramp(f, cr, te)));
  return (<Palco cam={[1000 + kick(f, te + 2, 10), lerp(1250, 1050, smooth(ramp(f, a, te))), zoom(f - a, 1.6) * (1 + 0.1 * pulse(f, te + 2, 12)), 1.4, kick(f, te + 2, 3)]} luz="noite_fab">
    <QuartoNino f={f} luz="noite" espelho={false} />
    <rect x={-20} y={-20} width={2248} height={800} fill="#3d4a78" /><rect x={-20} y={760} width={2248} height={40} fill="#f4f1ea" stroke={INK} strokeWidth={8} />
    <Pessoa f={f} x={1350} y={1800 - pulo(f, 0)} h={NH} {...NINO_PIJ} seed={2} expr="sorriso" look={-0.7} gesto={passo(f)} flip />
    <PessoaC f={f} x={850} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= te ? 'choque' : 'sorriso'} look={0.4} gesto={passo(f - 6)} k={kc} />
    {f >= cr && f < te + 30 && <Poeira f={f} x={850} y={950} de={cr} r={260} n={18} />}
    {f >= te && <TextoPalco f={f} t="TOC!" x={1100} y={900} de={te + 2} size={100} rot={8} cor="#ffffff" />}
  </Palco>);
};

// 22: E na cabecinha do Nino, pela primeira vez, nasceu uma coroa pequenininha.
const s22 = (f) => {
  const ca = wt(22, 'cabecinha') - 4, pr = wt(22, 'primeira') - 4, co = wt(22, 'coroa') - 4;
  if (f < pr) return (<Palco cam={[1250, 1350, zoom(f, 1.9) * (1 + 0.08 * pulse(f, ca, 12)), 1.6]} luz="noite_fab">
    <QuartoNino f={f} luz="noite" espelho={false} />
    <PessoaC f={f} x={900} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr="sorriso" look={0.8} gesto="aponta" k={1.35} />
    <Pessoa f={f} x={1350} y={1800} h={NH} {...NINO_PIJ} seed={2} expr="curioso" look={-0.6} gesto="cabeca" flip />
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, pr), 1.0]} luz="noite_fab" desfoque={14}><QuartoNino f={f} luz="noite" espelho={false} /></Palco>
    <CloseC f={f} {...NINO_PIJ} expr={f >= co ? 'sorriso' : 'curioso'} look={0} k={0.55 * pop(f, co, 10)} />
    <Tela>{f >= co && <><Poeira f={f} x={540} y={420} de={co} r={300} n={22} />{[[220, 700], [860, 680], [180, 1200], [900, 1250]].map(([x, y], i) => <Brilho key={i} x={x} y={y} r={34 + 10 * Math.sin(f * 0.3 + i)} />)}</>}</Tela>
    <Selo f={f} t="PELA PRIMEIRA VEZ" y={300} de={pr} size={70} cor="#5aa36f" />
  </>);
};

// 23: Tem alguém pequeno seguindo cada passo seu. Olha pra trás de vez em quando.
const s23 = (f) => {
  const ol = wt(23, 'Olha') - 3;
  const z = f < ol ? 1.3 * (1 + 0.0015 * f) : 1.75 * (1 + 0.0015 * (f - ol));
  return (<>
    <Palco cam={[f < ol ? lerp(1000, 1150, smooth(ramp(f, 0, ol))) : 1300, f < ol ? 1250 : 1350, z, z * 0.85]} luz="tarde">
      <Rua luz="tarde" f={f} scroll={f * 8} />
      <PessoaC f={f} x={1000} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.8} walk={0.5} k={1.35} />
      <PessoaC f={f} x={1420} y={1810} h={NH} {...NINO} seed={2} expr="sorriso" look={-0.4} walk={0.5} k={0.55} />
    </Palco>
    <Moral f={f} de={4} size={72} linhas={['TEM ALGUÉM PEQUENO', 'SEGUINDO CADA', '*PASSO* SEU. OLHA', 'PRA TRÁS DE VEZ', 'EM QUANDO.']} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23];
