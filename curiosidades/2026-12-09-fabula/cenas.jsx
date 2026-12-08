// Fábula "Vermelho de vergonha" (09/12/2026) — original, com as MUDANÇAS DE 05/12 (Lipe no começo, piada nos 15 s, reviravolta no fim, planos de até 5 s).
// Nesta cidade, quem sente vergonha fica vermelho e brilha. O pai dança no portão da escola; o cachecol escondia que ele também brilhava.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, Quarto, Escritorio, Rua, Quintal, Escola, Patio, Ceu, Nuvem,
  Celular, Brilho, Poeira, Pufe, TextoPalco, LinhasVel, Confete, Estrela, LIPE, PAI, MAE, GENTE, KID, ADU, INK,
  wt, boca, dur, lerp, ramp, smooth, easeOut, pop, kick, pulse, camClose, clamp, rnd} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * f);
const VERM = '#ff6f5a';
const LIPE_V = {...LIPE, pele: VERM};
const PAI_V = {...PAI, pele: '#f2775c'};
const MINI = 470; // Lipe pequeno (vídeo antigo)

// ---------------------------------------------------------------- brilho vermelho
/** brilho vermelho em volta de quem tem vergonha (palco) */
const Glow = ({f, x, y, r = 380, k = 1}) => (k <= 0.01 ? null : (<g opacity={k}>
  {[1, 0.78, 0.56, 0.36].map((m, i) => <circle key={i} cx={x} cy={y} r={r * m * (1 + 0.05 * Math.sin(f * 0.25 + i))} fill="#ff3b2f" opacity={0.13 + 0.05 * i} />)}
  {[0, 1, 2, 3, 4, 5].map((i) => { const a = i / 6 * 2 * Math.PI + f * 0.03; return <line key={`r${i}`} x1={x + Math.cos(a) * r * 0.62} y1={y + Math.sin(a) * r * 0.62} x2={x + Math.cos(a) * r * 0.95} y2={y + Math.sin(a) * r * 0.95} stroke="#ffb0a0" strokeWidth={14} strokeLinecap="round" opacity={0.7} />; })}
</g>));
/** brilho atrás de um <Close> (coordenadas da saída 1080x1920) */
const GlowTela = ({f, k = 1, y = 1250}) => (k <= 0.01 ? null : (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
    {[1, 0.8, 0.6, 0.42].map((m, i) => <circle key={i} cx={540} cy={y} r={560 * m * (1 + 0.04 * Math.sin(f * 0.25 + i))} fill="#ff3b2f" opacity={(0.14 + 0.05 * i) * k} />)}
  </svg>));

// ---------------------------------------------------------------- cachecol do pai
/** cachecol (listrado verde e amarelo), desenhado no boneco de 760: pescoço em y≈-445. alto 0..1 sobe até o nariz */
const CachecolForma = ({f = 0, alto = 0, vento = 0}) => {
  const y0 = -478 - 90 * alto, y1 = -395;
  const sw = 10 * Math.sin(f * 0.15) + vento * 40;
  return (<g>
    <path d={`M60,${y1 - 10} Q${90 + sw},-300 ${70 + sw * 1.5},-210 L${150 + sw * 1.5},-220 Q${150 + sw},-310 120,${y1 - 10} Z`} fill="#2fa35c" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d={`M${78 + sw * 1.3},-262 L${146 + sw * 1.3},-270`} stroke="#ffd640" strokeWidth={16} />
    {[0, 1, 2, 3].map((i) => <line key={i} x1={74 + sw * 1.5 + i * 22} y1={-212} x2={70 + sw * 1.6 + i * 22} y2={-182} stroke={INK} strokeWidth={6} strokeLinecap="round" />)}
    <rect x={-150} y={y0} width={300} height={y1 - y0} rx={40} fill="#2fa35c" stroke={INK} strokeWidth={9} />
    {Array.from({length: Math.max(1, Math.round((y1 - y0) / 45))}, (_, i) => <rect key={i} x={-146} y={y0 + 16 + i * 45} width={292} height={14} fill="#ffd640" />)}
    <rect x={-150} y={y0} width={300} height={y1 - y0} rx={40} fill="none" stroke={INK} strokeWidth={9} />
  </g>);
};
/** cachecol posto num <Pessoa> (x, y = pés; mesmo h e tilt da pessoa) */
const Cachecol = ({f, x, y, h = ADU, tilt = 0, flip = false, alto = 0, vento = 0}) => (
  <g transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1) rotate(${tilt}) scale(${h / 760})`}><CachecolForma f={f} alto={alto} vento={vento} /></g>);
/** passo de dança do pai (braços, inclinação, pulo, virada) */
const danca = (f, vel = 1, amp = 1) => {
  const t = f * vel;
  return {braco_e: 2.3 + 0.7 * Math.sin(t * 0.5), braco_d: 0.4 + 2.0 * (0.5 + 0.5 * Math.sin(t * 0.5 + Math.PI)), tilt: 12 * amp * Math.sin(t * 0.25),
    dy: Math.abs(Math.sin(t * 0.25)) * 60 * amp, flip: Math.sin(t * 0.125) < 0};
};
/** o pai (com cachecol se cach=true); dance=true faz o passinho */
const Pai = ({f, x, y, h = ADU, cach = true, alto = 0, dance = false, vel = 1, cores = PAI, tilt = 0, flip = false, glow = 0, ...p}) => {
  const d = dance ? danca(f, vel) : null;
  const tl = d ? d.tilt : tilt, fl = d ? d.flip : flip, yy = d ? y - d.dy : y;
  return (<g>
    <Glow f={f} x={x} y={yy - h * 0.6} r={h * 0.45} k={glow} />
    <Pessoa f={f} x={x} y={yy} h={h} {...cores} seed={3} tilt={tl} flip={fl} {...(d ? {braco_e: d.braco_e, braco_d: d.braco_d} : {})} {...p} />
    {cach && <Cachecol f={f} x={x} y={yy} h={h} tilt={tl} flip={fl} alto={alto} />}
  </g>);
};
/** close do pai com cachecol por cima (coordenadas da saída) */
const ClosePai = ({f, s = 0.95, alto = 0, cach = true, cores = PAI, ...p}) => {
  const k = 2.75 * s, cy = 1920 * 0.6 + 6 * Math.sin(f * 0.11);
  return (<>
    <Close f={f} {...cores} s={s} {...p} />
    {cach && <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <g transform={`translate(540,${cy + 575 * k}) scale(${k})`}><CachecolForma f={f} alto={alto} /></g>
    </svg>}
  </>);
};

// ---------------------------------------------------------------- objetos e cenários
const PortaoEscola = ({x = 1104}) => (<g>
  {[-1, 1].map((k) => <g key={k}><rect x={x + k * 330 - 45} y={1100} width={90} height={700} fill="#c97a55" stroke={INK} strokeWidth={9} />
    <rect x={x + k * 330 - 60} y={1080} width={120} height={40} fill="#a8623c" stroke={INK} strokeWidth={8} />
    <g transform={`translate(${x + k * 330},1250) skewY(${k * -6})`}>{Array.from({length: 5}, (_, i) => <rect key={i} x={k > 0 ? 50 + i * 50 : -70 - i * 50} y={0} width={18} height={540} fill="#3a3f52" />)}
      <rect x={k > 0 ? 40 : -290} y={40} width={250} height={18} fill="#3a3f52" /><rect x={k > 0 ? 40 : -290} y={440} width={250} height={18} fill="#3a3f52" /></g></g>)}
</g>);
const Carro = ({x, y, cor = '#e0463a', s = 1, flip = false}) => (<g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
  <path d="M-300,-60 L-300,-170 Q-290,-200 -240,-205 L-150,-210 L-90,-320 Q-80,-335 -50,-335 L150,-335 Q180,-335 200,-310 L270,-205 Q310,-200 310,-160 L310,-60 Z" fill={cor} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <path d="M-70,-300 L-10,-300 L-10,-215 L-120,-215 Z M20,-300 L140,-300 L200,-215 L20,-215 Z" fill="#bfe3f5" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <rect x={270} y={-170} width={40} height={30} fill="#ffe08a" stroke={INK} strokeWidth={6} />
  {[-180, 180].map((wx) => <g key={wx}><circle cx={wx} cy={-50} r={62} fill="#2a2330" stroke={INK} strokeWidth={9} /><circle cx={wx} cy={-50} r={24} fill="#bbb" /></g>)}
</g>);
const Semaforo = ({x, y, aceso = 'vermelho'}) => (<g>
  <rect x={x - 14} y={y - 760} width={28} height={760} fill="#3a3f52" stroke={INK} strokeWidth={6} />
  <rect x={x - 80} y={y - 1080} width={160} height={360} rx={30} fill="#2a2d3a" stroke={INK} strokeWidth={9} />
  {['vermelho', 'amarelo', 'verde'].map((c, i) => <circle key={c} cx={x} cy={y - 1020 + i * 115} r={44} stroke={INK} strokeWidth={6}
    fill={c === aceso ? {vermelho: '#ff3b2f', amarelo: '#ffd640', verde: '#3bd16f'}[c] : '#4a4d5a'} />)}
</g>);
const Livro = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M0,0 L-120,-20 L-120,110 L0,130 Z" fill="#fff6e2" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <path d="M0,0 L120,-20 L120,110 L0,130 Z" fill="#fff6e2" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  {[0, 1, 2].map((i) => <g key={i}><line x1={-100} y1={10 + i * 30} x2={-20} y2={22 + i * 30} stroke="#9aa" strokeWidth={5} /><line x1={20} y1={22 + i * 30} x2={100} y2={10 + i * 30} stroke="#9aa" strokeWidth={5} /></g>)}
  <path d="M-130,-14 L-130,124 L0,146 L130,124 L130,-14" fill="none" stroke="#4d79b3" strokeWidth={12} />
</g>);
const Apito = ({x, y}) => (<g><rect x={x - 30} y={y - 18} width={60} height={36} rx={14} fill="#c0c4cc" stroke={INK} strokeWidth={6} /><circle cx={x + 30} cy={y} r={24} fill="#c0c4cc" stroke={INK} strokeWidth={6} /></g>);
const Termometro = ({x, y, k = 1}) => (<g transform={`translate(${x},${y}) scale(${k})`}>
  <rect x={-40} y={-420} width={80} height={420} rx={40} fill="#fff" stroke={INK} strokeWidth={9} />
  <rect x={-18} y={-390} width={36} height={380} rx={18} fill="#e0463a" />
  <circle cx={0} cy={20} r={70} fill="#e0463a" stroke={INK} strokeWidth={9} />
  <text x={0} y={-450} textAnchor="middle" fontFamily="Anton" fontSize={130} fill="#e0463a" stroke={INK} strokeWidth={6} paintOrder="stroke">40°</text>
</g>);
const Sol = ({x, y, r = 170, f = 0}) => (<g>
  {Array.from({length: 12}, (_, i) => { const a = i / 12 * 2 * Math.PI + f * 0.02; return <line key={i} x1={x + Math.cos(a) * r * 1.2} y1={y + Math.sin(a) * r * 1.2} x2={x + Math.cos(a) * r * 1.6} y2={y + Math.sin(a) * r * 1.6} stroke="#ffb02e" strokeWidth={22} strokeLinecap="round" />; })}
  <circle cx={x} cy={y} r={r} fill="#ffd640" stroke={INK} strokeWidth={10} />
</g>);
const Praia = ({f}) => (<g>
  <Ceu luz="dia" f={f} />
  <rect x={0} y={1050} width={2208} height={420} fill="#4fb3d9" /><path d={`M0,1060 ${Array.from({length: 12}, (_, i) => `Q${i * 200 + 100},${1030 + 20 * Math.sin(f * 0.1 + i)} ${i * 200 + 200},1060`).join(' ')}`} fill="none" stroke="#fff" strokeWidth={10} />
  <rect x={0} y={1460} width={2208} height={748} fill="#f2d38a" /><line x1={0} y1={1460} x2={2208} y2={1460} stroke={INK} strokeWidth={7} />
  <line x1={1750} y1={1800} x2={1680} y2={1000} stroke={INK} strokeWidth={14} /><path d="M1680,1000 Q1450,1050 1400,1200 L1980,1100 Q1900,980 1680,1000 Z" fill="#e0463a" stroke={INK} strokeWidth={9} />
</g>);
const Churrasqueira = ({x, y, f}) => (<g>
  <rect x={x - 220} y={y - 520} width={440} height={90} rx={20} fill="#3a3f52" stroke={INK} strokeWidth={9} />
  {[-1, 1].map((k) => <rect key={k} x={x + k * 170 - 15} y={y - 440} width={30} height={440} fill="#3a3f52" stroke={INK} strokeWidth={7} />)}
  {[0, 1, 2].map((i) => <rect key={i} x={x - 160 + i * 110} y={y - 560} width={90} height={36} rx={16} fill="#a8622c" stroke={INK} strokeWidth={6} />)}
  {[0, 1, 2].map((i) => <path key={`f${i}`} d={`M${x - 120 + i * 120},${y - 600} q${20 * Math.sin(f * 0.2 + i)},-60 0,-120`} fill="none" stroke="#d8d8d8" strokeWidth={12} strokeLinecap="round" opacity={0.7} />)}
</g>);
const Piscina = ({f}) => (<g>
  <rect x={200} y={1500} width={1800} height={500} rx={30} fill="#5ac8e8" stroke={INK} strokeWidth={10} />
  {[0, 1, 2, 3].map((i) => <path key={i} d={`M${300 + i * 420},${1620 + 60 * (i % 2)} q60,${-20 + 10 * Math.sin(f * 0.2 + i)} 120,0`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" />)}
</g>);
const Armario = ({x = 1104, aberto = 0}) => (<g>
  <rect x={x - 500} y={500} width={1000} height={1300} fill="#a8723c" stroke={INK} strokeWidth={10} />
  <rect x={x - 470} y={530} width={940} height={1240} fill="#5a3a22" />
  {[900, 1250].map((yy) => <rect key={yy} x={x - 470} y={yy} width={940} height={26} fill="#8a5a32" stroke={INK} strokeWidth={6} />)}
  {[0, 1, 2, 3].map((i) => <rect key={i} x={x - 420 + i * 220} y={560} width={150} height={320} rx={20} fill={['#4d79b3', '#e06a55', '#5f9e6e', '#d9a05b'][i]} stroke={INK} strokeWidth={7} />)}
  {[-1, 1].map((k) => <rect key={`p${k}`} x={k < 0 ? x - 500 - 460 * aberto : x + 500 - 40 * (1 - aberto)} y={500} width={k < 0 ? 40 + 420 * (1 - aberto) + 20 * aberto : 40 + 420 * (1 - aberto)} height={1300}
    fill="#c08a52" stroke={INK} strokeWidth={10} opacity={aberto > 0.98 && k > 0 ? 0 : 1} />)}
</g>);
const Caixa = ({x, y, s = 1, aberta = 0}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-200} y={-220} width={400} height={220} fill="#d9a05b" stroke={INK} strokeWidth={9} />
  <path d={`M-200,-220 L${-200 - 60 * aberta},${-300 + 40 * (1 - aberta)} L${0 - 30 * aberta},${-300 + 40 * (1 - aberta)} L0,-220 Z`} fill="#c08a40" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <path d={`M200,-220 L${200 + 60 * aberta},${-300 + 40 * (1 - aberta)} L${0 + 30 * aberta},${-300 + 40 * (1 - aberta)} L0,-220 Z`} fill="#c08a40" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <rect x={-60} y={-150} width={120} height={60} fill="#fff6e2" stroke={INK} strokeWidth={5} />
</g>);
/** moldura de celular por cima da tela (coordenadas da saída): o "vídeo antigo" */
const TelaCel = ({f, t = '00:00'}) => (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
  <path fillRule="evenodd" d="M-10,-10 H1090 V1930 H-10 Z M110,330 H970 Q1000,330 1000,360 V1400 Q1000,1430 970,1430 H110 Q80,1430 80,1400 V360 Q80,330 110,330 Z" fill="#1e1c26" />
  <rect x={80} y={330} width={920} height={1100} rx={30} fill="none" stroke="#5a5866" strokeWidth={14} />
  {(f % 30) < 18 && <circle cx={150} cy={400} r={20} fill="#ff3b2f" />}
  <text x={185} y={415} fontFamily="Archivo" fontSize={42} fill="#fff">REC</text>
  <text x={940} y={415} fontFamily="Archivo" fontSize={42} fill="#fff" textAnchor="end">{t}</text>
  <rect x={140} y={1370} width={800} height={10} rx={5} fill="#5a5866" /><rect x={140} y={1370} width={800 * clamp(f / 300)} height={10} rx={5} fill="#ff3b2f" />
</svg>);
const tempo = (s) => `00:${String(Math.floor(s)).padStart(2, '0')}`;
/** criança/gente da escola rindo e apontando */
const Turma = ({f, ri = true, y = 1800, xs = [450, 700, 1500, 1760], olha = 0}) => (<g>
  {xs.map((x, k) => <Pessoa key={k} f={f} x={x} y={y - (ri ? Math.abs(Math.sin(f * 0.3 + k)) * 20 : 0)} h={KID * (0.95 + 0.05 * (k % 2))} {...GENTE[(k + 1) % 5]} seed={20 + k}
    expr={ri ? 'sorriso' : 'neutro'} look={olha !== 0 ? olha : (x < 1104 ? 0.6 : -0.6)} gesto={ri ? (k % 2 ? 'aponta' : 'maos_peito') : 'segura'} flip={x > 1104} boca={ri ? 0.5 + 0.5 * Math.abs(Math.sin(f * 0.5 + k)) : 0} />)}
</g>);
const Haha = ({f, de, x, y}) => (f < de ? null : <TextoPalco f={f} t="HAHA!" x={x} y={y - 10 * Math.sin(f * 0.4)} de={de} size={90} rot={-6} cor="#ffd640" />);
/** Lipe brilhando (x, y = pés) */
const LipeV = ({f, x, y, k = 1, h = KID, ...p}) => (<g>
  <Glow f={f} x={x} y={y - h * 0.6} r={h * 0.75} k={k} />
  <Pessoa f={f} x={x} y={y} h={h} {...(k > 0.5 ? LIPE_V : LIPE)} seed={2} {...p} />
</g>);

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, quem sente vergonha fica vermelho. E brilha.
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1100, 1.0 + 0.002 * f, 1.0]} luz="vivo" desfoque={14}><Escola luz="dia" f={f} /><PortaoEscola /></Palco>
    <GlowTela f={f} k={1} />
    <Close f={f} {...LIPE_V} expr="medo" look={0.3} s={0.95} shake={0.4} />
    <Texto f={f} linhas={['NESTA CIDADE, QUEM', 'SENTE *VERGONHA*', 'FICA *VERMELHO*']} y={150} size={90} stagger={0} de={-8} />
  </>);
  const ve = wt(0, 'vermelho') - 4, br = wt(0, 'brilha') - 3;
  const caiu = ramp(f, CAPA, CAPA + 14);
  return (<Palco cam={[lerp(950, 1150, smooth(ramp(f, CAPA, D(0)))), 1250, zoom(f, 1.25) * (1 + 0.1 * pulse(f, br, 12)), 1.1]} luz="vivo">
    <Rua luz="dia" f={f} scroll={f * 1.5} />
    <Pessoa f={f} x={1380} y={1790} h={KID} {...GENTE[3]} seed={6} expr="sorriso" look={-0.6} gesto="aponta" flip boca={0.5 + 0.5 * Math.abs(Math.sin(f * 0.5))} />
    <TextoPalco f={f} t="HAHA!" x={1250} y={1000} de={CAPA + 8} size={80} rot={6} cor="#ffd640" />
    <Glow f={f} x={900} y={1500} r={380} k={ramp(f, ve, ve + 8) * (1 + 0.2 * pulse(f, br, 10))} />
    <Pessoa f={f} x={900} y={1790} h={ADU} {...GENTE[0]} {...(f >= ve ? {pele: VERM} : {})} seed={5} tilt={-25 * caiu + 20 * ramp(f, CAPA + 30, CAPA + 44)}
      expr={f >= ve ? 'medo' : 'choque'} look={0.4} gesto={f >= ve ? 'cabeca' : 'up'} />
    <Pufe f={f} x={900} y={1790} de={CAPA + 12} r={140} />
  </Palco>);
};

// 1: E o Lipe brilhava todo dia, às sete da manhã. Por causa do pai.
const s1 = (f) => {
  const po = wt(1, 'Por') - 4, se = wt(1, 'sete') - 4;
  if (f < po) return (<>
    <Palco cam={[1104, lerp(1200, 1300, ramp(f, 0, po)), zoom(f, 1.5) * (1 + 0.08 * pulse(f, se, 12)), 1.3]} luz="vivo">
      <Escola luz="dia" f={f} /><PortaoEscola />
      <LipeV f={f} x={1104} y={1790} k={1} expr="preocupado" look={Math.sin(f * 0.12)} gesto="cabeca" />
    </Palco>
    <Selo f={f} t="7:00 DA MANHÃ" y={360} de={se} size={66} cor="#4d79b3" />
  </>);
  return (<Palco cam={[1300 + kick(f, po + 2, 10), 1150, zoom(f - po, 1.6), 1.35]} luz="vivo">
    <Escola luz="dia" f={f} /><PortaoEscola />
    <Pai f={f} x={1300} y={1790} expr="sorriso" look={-0.2} gesto="acena" />
    <TextoPalco f={f} t="FILHÃO!" x={1550} y={950} de={po + 6} size={90} rot={8} cor="#ffd640" />
  </Palco>);
};

// 2: É que, no portão da escola, o pai dele dançava. Na frente de todo mundo.
const s2 = (f) => {
  const da = wt(2, 'dancava') - 4, na = wt(2, 'Na') - 3;
  if (f < na) return (<Palco cam={[1104, lerp(1350, 1150, smooth(ramp(f, 0, da))), zoom(f, 1.3) * (1 + 0.1 * pulse(f, da, 12)), 1.15]} luz="vivo">
    <Escola luz="dia" f={f} /><PortaoEscola />
    <Pai f={f} x={1150} y={1790} dance={f >= da} expr={f >= da ? 'sorriso' : 'neutro'} look={0} gesto={f >= da ? null : 'cintura'} />
    <LipeV f={f} x={800} y={1790} k={ramp(f, da, da + 8)} expr={f >= da ? 'choque' : 'neutro'} look={0.7} gesto={f >= da ? 'cabeca' : null} />
    {f >= da && ['♪', '♫'].map((t, i) => <TextoPalco key={i} f={f} t={t} x={1300 + i * 140} y={950 - ((f - da) * 3 + i * 40) % 160} de={da + i * 5} size={100} rot={-8} cor="#ffd640" />)}
  </Palco>);
  return (<Palco cam={[1104, 1300, zoom(f - na, 1.05), 1.0]} luz="vivo">
    <Escola luz="dia" f={f} /><PortaoEscola />
    <Pai f={f} x={1104} y={1790} dance expr="sorriso" />
    <LipeV f={f} x={760} y={1790} expr="medo" look={0.7} gesto="cabeca" />
    <Turma f={f} y={1990} xs={[300, 520, 1700, 1930]} />
  </Palco>);
};

// 3: O Lipe ficava tão vermelho que os carros paravam achando que ele era o semáforo.
const s3 = (f) => {
  const ca = wt(3, 'carros') - 4, se = wt(3, 'semaforo') - 4;
  if (f < ca) return (<Palco cam={[1104, 1050, zoom(f, 1.7) * (1 + 0.1 * pulse(f, wt(3, 'vermelho') - 3, 12)), 1.4]} luz="vivo">
    <Rua luz="dia" f={f} />
    <LipeV f={f} x={1104} y={1790} k={0.6 + 0.4 * ramp(f, 0, ca)} expr="medo" look={0} gesto="cabeca" />
  </Palco>);
  const freia = ramp(f, ca, ca + 20);
  return (<Palco cam={[lerp(1250, 1104, smooth(ramp(f, ca, se))) + kick(f, ca + 18, 8), 1350, zoom(f - ca, 1.15) * (1 + 0.1 * pulse(f, se, 12)), 1.0]} luz="vivo">
    <Rua luz="dia" f={f} />
    <Semaforo x={1900} y={1820} aceso="verde" />
    <LipeV f={f} x={1550} y={1810} expr="medo" look={-0.6} gesto="cabeca" />
    <Carro x={lerp(200, 700, easeOut(freia))} y={2080} cor="#4d79b3" />
    <Carro x={lerp(-500, -60, easeOut(freia))} y={2080} cor="#ffd640" />
    {f >= ca + 18 && <TextoPalco f={f} t="FREIOU!" x={700} y={1500} de={ca + 18} size={90} rot={-6} cor="#ffffff" />}
  </Palco>);
};

// 4: Um dia, o guarda até apitou pra ele mudar pro verde.
const GUARDA = {...GENTE[2], roupa: '#2a4a8a', calca: '#22325a', bone: '#2a4a8a'};
const s4 = (f) => {
  const ap = wt(4, 'apitou') - 3, ve = wt(4, 'verde') - 4;
  return (<>
    <Palco cam={[lerp(1250, 1150, ramp(f, 0, D(4))), 1150, zoom(f, 1.45) * (1 + 0.1 * pulse(f, ap, 10)) + kick(f, ap, 0.02), 1.25]} luz="vivo">
      <Rua luz="dia" f={f} />
      <Pessoa f={f} x={1550} y={1800} h={ADU} {...GUARDA} seed={8} expr={f >= ve ? 'bravo' : 'desconfiado'} look={-0.7} gesto={f >= ve ? 'aponta' : 'maos_peito'} flip boca={f >= ap && f < ap + 20 ? 0.3 : 0} />
      <Apito x={1550 - 60} y={1800 - ADU * 0.6} />
      <LipeV f={f} x={850} y={1800} expr={f >= ve ? 'choque' : 'medo'} look={0.6} gesto={f >= ve ? 'ombros' : 'cabeca'} />
      {f >= ap && <TextoPalco f={f} t="PRIIII!" x={1300} y={900} de={ap} size={110} rot={8} cor="#ffffff" />}
    </Palco>
    {f >= ve && <Balao f={f} t="MUDA PRO VERDE, GAROTO!" x={540} y={380} de={ve} size={60} />}
  </>);
};

// 5: E o pai? Dançava mais. Rebolava, girava e gritava: Bom dia, campeão!
const s5 = (f) => {
  const da = wt(5, 'Dancava') - 3, re = wt(5, 'Rebolava') - 3, bo = wt(5, 'Bom') - 4;
  if (f < re) return (<Palco cam={[1104, 1150, zoom(f, 1.5) * (1 + 0.1 * pulse(f, da, 12)), 1.3]} luz="vivo">
    <Escola luz="dia" f={f} /><PortaoEscola />
    <Pai f={f} x={1104} y={1790} dance={f >= da} vel={1.4} expr={f >= da ? 'sorriso' : 'curioso'} look={0} gesto={f >= da ? null : 'ombros'} />
  </Palco>);
  if (f < bo) return (<Palco cam={[1104, 1250, zoom(f - re, 1.25), 1.1, 4 * Math.sin(f * 0.2)]} luz="vivo">
    <Escola luz="dia" f={f} /><PortaoEscola />
    <Pai f={f} x={1104 + 200 * Math.sin((f - re) * 0.12)} y={1790} dance vel={2} expr="sorriso" />
    <LinhasVel f={f} x={1104 + 200 * Math.sin((f - re) * 0.12) - 300} y={1300} h={500} />
    <TextoPalco f={f} t={f < wt(5, 'girava') - 3 ? 'REBOLA!' : 'GIRA!'} x={1400} y={900} de={re} size={100} rot={-6} cor="#ffd640" />
  </Palco>);
  return (<>
    <Palco cam={[1250, 1050, zoom(f - bo, 1.9), 1.55]} luz="vivo">
      <Escola luz="dia" f={f} /><PortaoEscola />
      <Pai f={f} x={1250} y={1790} expr="sorriso" look={-0.4} gesto="comemora" boca={boca(5, f, 'Bom', 'campeao')} />
    </Palco>
    <Balao f={f} t="BOM DIA, CAMPEÃO!" x={540} y={380} de={bo} size={70} />
  </>);
};

// 6: A turma ria. E o Lipe brilhava tanto que dava pra ler um livro do lado dele.
const s6 = (f) => {
  const e = wt(6, 'E') - 3, li = wt(6, 'livro') - 4;
  if (f < e) return (<Palco cam={[1104, 1250, zoom(f, 1.2), 1.05]} luz="vivo">
    <Patio luz="dia" f={f} />
    <Turma f={f} xs={[400, 700, 1000, 1350, 1700]} />
    <Haha f={f} de={4} x={1104} y={900} />
  </Palco>);
  return (<Palco cam={[1250, 1150, zoom(f - e, 1.55) * (1 + 0.08 * pulse(f, li, 12)), 1.3]} luz="noite_fab">
    <Patio luz="tarde" f={f} />
    <rect x={0} y={0} width={2208} height={2208} fill="#1a1830" opacity={0.45} />
    <LipeV f={f} x={1050} y={1800} k={1.2} expr="preocupado" look={0.5} gesto="cabeca" />
    <Pessoa f={f} x={1450} y={1800} h={KID} {...GENTE[1]} seed={22} expr="curioso" look={0.4} gesto="segura" flip />
    {f >= li - 10 && <Livro x={1420} y={1800 - KID * 0.62} s={0.9 * pop(f, li - 10)} rot={-6} />}
  </Palco>);
};

// 7: Até que, numa manhã, o Lipe explodiu: Pai, para! Você me faz passar vergonha!
const s7 = (f) => {
  const li = wt(7, 'Lipe') - 4, ex = wt(7, 'explodiu') - 3, pa = wt(7, 'Pai') - 3, vo = wt(7, 'Voce') - 2;
  if (f < li) return (<Palco cam={[1104, 1300, zoom(f, 1.1), 1.0]} luz="vivo">
    <Escola luz="dia" f={f} /><PortaoEscola />
    <Pai f={f} x={1250} y={1790} dance vel={1.3} expr="sorriso" />
    <LipeV f={f} x={850} y={1790} expr="bravo" look={0.7} gesto="cintura" />
  </Palco>);
  if (f < pa) return (<Palco cam={[1000 + kick(f, ex, 12), 1050, zoom(f - li, 1.8) * (1 + 0.12 * pulse(f, ex, 10)), 1.5]} luz="vivo">
    <Escola luz="dia" f={f} /><PortaoEscola />
    <LipeV f={f} x={1000} y={1790} k={1.3} expr="bravo" look={0.5} gesto="punho" />
    {f >= ex && [0, 1].map((i) => <path key={i} d={`M${960 + i * 80},${1790 - KID * 1.15} q${20 * Math.sin(f * 0.3 + i)},-80 0,-160`} fill="none" stroke="#d8d8d8" strokeWidth={22} strokeLinecap="round" opacity={0.8} />)}
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, pa), 1.0]} luz="vivo" desfoque={14}><Escola luz="dia" f={f} /><PortaoEscola /></Palco>
    <GlowTela f={f} k={1} />
    <Close f={f} {...LIPE_V} expr="bravo" look={0.3} s={0.95 * (1 + 0.05 * pulse(f, pa + 2, 10))} shake={0.6} boca={boca(7, f, 'Pai', 'vergonha')} />
    <Balao f={f} t={f < vo ? 'PAI, PARA!' : 'VOCÊ ME FAZ PASSAR VERGONHA!'} x={540} y={380} de={pa} size={62} />
  </>);
};

// 8: O pai parou no meio do passinho. Ajeitou o cachecol e disse baixinho: Tá bom, filho.
const s8 = (f) => {
  const pa = wt(8, 'parou') - 3, aj = wt(8, 'Ajeitou') - 4, ta = wt(8, 'Ta') - 3;
  if (f < aj) return (<Palco cam={[1150, 1150, zoom(f, 1.45) * (1 + 0.08 * pulse(f, pa, 10)), 1.25]} luz="vivo">
    <Escola luz="dia" f={f} /><PortaoEscola />
    <Pai f={f} x={1250} y={1790} tilt={-10} expr="choque" look={-0.5} braco_e={2.6} braco_d={0.6} />
    <LipeV f={f} x={850} y={1790} expr="bravo" look={0.6} gesto="cintura" />
  </Palco>);
  return (<>
    <Palco cam={[1250, 1000, zoom(f - aj, 1.9), 1.55]} luz="tarde">
      <Escola luz="dia" f={f} /><PortaoEscola />
      <Pai f={f} x={1250} y={1790} expr="preocupado" look={-0.5} gesto={f < ta ? 'maos_peito' : 'segura'} boca={boca(8, f, 'Ta', 'filho') * 0.6} />
    </Palco>
    {f >= ta && <Balao f={f} t="TÁ BOM, FILHO." x={540} y={380} de={ta} size={64} />}
  </>);
};

// 9: Ah, o cachecol. Essa era a coisa mais estranha do pai.
const s9 = (f) => {
  const ca = wt(9, 'cachecol') - 4, es = wt(9, 'estranha') - 4;
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, 0), 1.0]} luz="vivo" desfoque={14}><Escola luz="dia" f={f} /></Palco>
    <ClosePai f={f} s={0.95 * (1 + 0.06 * pulse(f, ca, 10))} expr={f >= es ? 'desconfiado' : 'neutro'} look={Math.sin(f * 0.1) * 0.5} />
    <Selo f={f} t="O CACHECOL" y={360} de={ca} size={72} cor="#2f8a4a" />
  </>);
};

// 10: Ele usava cachecol até no calor de quarenta graus. Na praia, no churrasco, na piscina.
const s10 = (f) => {
  const qu = wt(10, 'quarenta') - 4, pr = wt(10, 'praia') - 4, ch = wt(10, 'churrasco') - 4, pi = wt(10, 'piscina') - 4;
  if (f < pr) return (<Palco cam={[1104, 1050, zoom(f, 1.45) * (1 + 0.1 * pulse(f, qu, 12)), 1.25]} luz="vivo">
    <Rua luz="dia" f={f} />
    <Sol x={500} y={500} f={f} />
    <Pai f={f} x={950} y={1790} expr="sorriso" look={0.3} gesto="segura" />
    {[0, 1, 2].map((i) => <ellipse key={i} cx={850 + i * 100} cy={1790 - ADU * 0.9 + ((f * 4 + i * 30) % 120)} rx={12} ry={18} fill="#8ec3e8" stroke={INK} strokeWidth={4} />)}
    {f >= qu && <Termometro x={1300} y={1500} k={0.75 * pop(f, qu)} />}
  </Palco>);
  if (f < ch) return (<Palco cam={[1104, 1150, zoom(f - pr, 1.4), 1.2]} luz="vivo">
    <Praia f={f} />
    <Pai f={f} x={1104} y={1790} cores={{...PAI, roupa: '#ffd640', calca: '#e0463a'}} expr="sorriso" look={0} gesto="acena" />
  </Palco>);
  if (f < pi) return (<Palco cam={[1150, 1150, zoom(f - ch, 1.5), 1.25]} luz="vivo">
    <Quintal luz="dia" f={f} />
    <Churrasqueira x={1450} y={1790} f={f} />
    <Pai f={f} x={950} y={1790} expr="sorriso" look={0.6} gesto="aponta" />
  </Palco>);
  return (<Palco cam={[1104, 1300, zoom(f - pi, 1.35), 1.15]} luz="vivo">
    <Quintal luz="dia" f={f} />
    <Piscina f={f} />
    <Pai f={f} x={1104} y={1820 + 60 * Math.sin(f * 0.15)} cores={{...PAI, roupa: '#4fb3d9'}} expr="sorriso" look={0} gesto="comemora" sombra={false} />
    <rect x={200} y={1700} width={1800} height={300} fill="#5ac8e8" opacity={0.75} />
  </Palco>);
};

// 11: No dia seguinte, o pai deixou o Lipe na esquina. Sem dança. Sem bom dia, campeão.
const s11 = (f) => {
  const es = wt(11, 'esquina') - 4, se = wt(11, 'Sem') - 3;
  if (f < se) return (<Palco cam={[lerp(900, 1100, smooth(ramp(f, 0, se))), 1200, zoom(f, 1.25), 1.1]} luz="vivo">
    <Rua luz="dia" f={f} />
    <Carro x={700} y={2080} cor="#5f9e6e" />
    <Pai f={f} x={1050} y={1800} expr="neutro" look={0.6} gesto="acena" />
    <Pessoa f={f} x={lerp(1250, 1700, ramp(f, es - 10, se))} y={1800} h={KID} {...LIPE} seed={2} expr="neutro" look={0.4} walk={f >= es - 10 ? 0.6 : 0} />
  </Palco>);
  return (<Palco cam={[1050, 1000, zoom(f - se, 1.9), 1.55]} luz="tarde">
    <Rua luz="dia" f={f} />
    <Pai f={f} x={1050} y={1800} expr="preocupado" look={0.8} gesto="segura" />
  </Palco>);
};

// 12: E o Lipe entrou na escola apagadinho. Ninguém riu. Ninguém olhou.
const s12 = (f) => {
  const ap = wt(12, 'apagadinho') - 4, ni = wt(12, 'Ninguem') - 4;
  if (f < ni) return (<Palco cam={[1104, 1250, zoom(f, 1.35) * (1 + 0.08 * pulse(f, ap, 12)), 1.2]} luz="vivo">
    <Escola luz="dia" f={f} /><PortaoEscola />
    <Pessoa f={f} x={lerp(900, 1104, ramp(f, 0, ni))} y={1790} h={KID} {...LIPE} seed={2} expr="neutro" look={0.2} walk={0.6} />
  </Palco>);
  return (<Palco cam={[1104, 1250, zoom(f - ni, 1.2), 1.05]} luz="vivo">
    <Patio luz="dia" f={f} />
    <Turma f={f} ri={false} xs={[420, 720, 1500, 1800]} olha={0} />
    <Pessoa f={f} x={1104} y={1810} h={KID} {...LIPE} seed={2} expr="neutro" look={Math.sin(f * 0.15)} gesto="segura" />
  </Palco>);
};

// 13: Era tudo o que ele queria. Então, por que ficou tão sem graça?
const s13 = (f) => {
  const en = wt(13, 'Entao') - 4;
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, 0), 1.0]} luz="tarde" desfoque={14}><Patio luz="tarde" f={f} /></Palco>
    <Close f={f} {...LIPE} expr={f >= en ? 'preocupado' : 'neutro'} look={f >= en ? -0.5 : 0.3} s={0.95 * (1 + 0.04 * pulse(f, en, 10))} />
    {f >= en && <Selo f={f} t="SEM GRAÇA" y={360} de={wt(13, 'graca') - 6} size={66} cor="#6a6a7a" />}
  </>);
};

// 14: Uma semana depois, procurando o carregador, o Lipe achou uma caixa no armário do pai.
const s14 = (f) => {
  const ac = wt(14, 'achou') - 6, ca = wt(14, 'caixa') - 4;
  if (f < ac) return (<Palco cam={[lerp(900, 1250, smooth(ramp(f, 0, ac))), 1150, zoom(f, 1.4), 1.2]} luz="vivo">
    <Escritorio luz="dia" f={f} />
    <Pessoa f={f} x={lerp(700, 1300, ramp(f, 0, ac))} y={1800} h={KID} {...LIPE} seed={2} expr="curioso" look={Math.sin(f * 0.2)} walk={0.6} gesto="segura" />
    <Selo f={f} t="1 SEMANA DEPOIS" y={360} de={2} size={62} cor="#4d79b3" />
  </Palco>);
  return (<Palco cam={[1104, lerp(1150, 1350, smooth(ramp(f, ac, ca + 10))), zoom(f - ac, 1.3) * (1 + 0.1 * pulse(f, ca, 12)), 1.1]} luz="vivo">
    <Sala luz="dia" f={f} parede="#dfe4f0" />
    <Armario x={1104} aberto={ramp(f, ac, ac + 12)} />
    <Caixa x={1104} y={1770} s={1.1} />
    <Brilho x={1250} y={1500} r={50 + 12 * Math.sin(f * 0.3)} />
    <Pessoa f={f} x={1550} y={1810} h={KID} {...LIPE} seed={2} expr={f >= ca ? 'curioso' : 'choque'} look={-0.7} gesto="aponta" flip />
  </Palco>);
};

// 15: Dentro, tinha um celular velho, com um vídeo. O primeiro dia de aula do Lipe.
const s15 = (f) => {
  const ce = wt(15, 'celular') - 4, pr = wt(15, 'primeiro') - 6;
  if (f < pr) return (<Palco cam={[1104, 1350, zoom(f, 1.9) * (1 + 0.06 * pulse(f, ce, 10)), 1.6]} luz="vivo">
    <Sala luz="dia" f={f} parede="#dfe4f0" />
    <Armario x={1104} aberto={1} />
    <Caixa x={1104} y={1770} s={1.1} aberta={1} />
    {f >= ce && <g transform={`translate(1104,${lerp(1600, 1250, easeOut(ramp(f, ce, ce + 15)))}) rotate(${-8 + 4 * Math.sin(f * 0.2)}) scale(${1.4 * pop(f, ce)})`}><Celular x={0} y={0} h={240} /></g>}
    <Poeira f={f} x={1104} y={1400} de={ce} r={200} n={14} />
  </Palco>);
  return (<>
    <Palco cam={[1104, 1100, zoom(f - pr, 1.0), 1.0]} luz="sepia"><Escola luz="dia" f={f} /><PortaoEscola /></Palco>
    <TelaCel f={f - pr} t={tempo(0)} />
    <Selo f={f} t="1º DIA DE AULA" y={250} de={pr + 4} size={66} cor="#e0583a" />
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: 1 - ramp(f, pr + 25, pr + 35)}}>
      <circle cx={540} cy={880} r={110} fill="rgba(0,0,0,.45)" stroke="#fff" strokeWidth={8} /><path d="M505,820 L505,940 L605,880 Z" fill="#fff" />
    </svg>
  </>);
};

// 16: No vídeo, o Lipe pequenininho chorava agarrado no portão, sem querer entrar.
const s16 = (f) => {
  const ch = wt(16, 'chorava') - 4, se = wt(16, 'sem') - 4;
  const t0 = 2 + f / 30;
  if (f < se) return (<>
    <Palco cam={[1000, lerp(1350, 1400, ramp(f, 0, se)), zoom(f, 1.35), 1.2]} luz="sepia">
      <Escola luz="dia" f={f} /><PortaoEscola />
      <Pessoa f={f} x={835} y={1800} h={MINI} {...LIPE} seed={2} expr={f >= ch ? 'medo' : 'preocupado'} look={0.3} gesto="up" lagrima={f >= ch ? ((f - ch) / 30) % 1 : 0} tilt={4 * Math.sin(f * 0.5)} />
      <Pai f={f} x={550} y={1800} cach={false} expr="preocupado" look={0.6} gesto="segura" />
    </Palco>
    <TelaCel f={f} t={tempo(t0)} />
  </>);
  return (<>
    <Palco cam={[870, 1500, zoom(f - se, 2.1), 1.7]} luz="sepia">
      <Escola luz="dia" f={f} /><PortaoEscola />
      <Pessoa f={f} x={835} y={1800} h={MINI} {...LIPE} seed={2} expr="medo" look={-0.4} gesto="up" lagrima={((f - se) / 30) % 1} tilt={5 * Math.sin(f * 0.6)} />
      <TextoPalco f={f} t="BUÁÁ!" x={1050} y={1250} de={se + 4} size={80} rot={8} cor="#ffffff" />
    </Palco>
    <TelaCel f={f} t={tempo(t0)} />
  </>);
};

// 17: Aí o pai começou a dançar, todo desengonçado. E o Lipe pequeno parou de chorar e riu.
const s17 = (f) => {
  const da = wt(17, 'dancar') - 4, e = wt(17, 'E') - 3, ri = wt(17, 'riu') - 4;
  const t0 = 8 + f / 30;
  if (f < e) return (<>
    <Palco cam={[800, 1350, zoom(f, 1.35) * (1 + 0.08 * pulse(f, da, 12)), 1.2, 3 * Math.sin(f * 0.2)]} luz="sepia">
      <Escola luz="dia" f={f} /><PortaoEscola />
      <Pai f={f} x={560} y={1800} cach={false} dance={f >= da} vel={1.6} expr={f >= da ? 'sorriso' : 'neutro'} gesto={f >= da ? null : 'segura'} />
      <Pessoa f={f} x={835} y={1800} h={MINI} {...LIPE} seed={2} expr={f >= da + 20 ? 'curioso' : 'medo'} look={-0.6} gesto="up" lagrima={f < da + 20 ? ((f) / 30) % 1 : 0} />
      {f >= da && <TextoPalco f={f} t="OPA!" x={350} y={1000} de={da + 8} size={80} rot={-8} cor="#ffffff" />}
    </Palco>
    <TelaCel f={f + 160} t={tempo(t0)} />
  </>);
  return (<>
    <Palco cam={[835, 1450, zoom(f - e, 1.9) * (1 + 0.1 * pulse(f, ri, 12)), 1.6]} luz="sepia">
      <Escola luz="dia" f={f} /><PortaoEscola />
      <Pessoa f={f} x={835} y={1800 - (f >= ri ? Math.abs(Math.sin(f * 0.35)) * 30 : 0)} h={MINI} {...LIPE} seed={2} expr={f >= ri ? 'sorriso' : 'curioso'} look={-0.5} gesto={f >= ri ? 'comemora' : 'maos_peito'} boca={f >= ri ? 0.6 + 0.4 * Math.abs(Math.sin(f * 0.6)) : 0} />
      {f >= ri && <TextoPalco f={f} t="HIHI!" x={1050} y={1250} de={ri} size={80} rot={8} cor="#ffd640" />}
    </Palco>
    <TelaCel f={f + 160} t={tempo(t0)} />
  </>);
};

// 18: Riu tanto que entrou na escola correndo.
const s18 = (f) => {
  const co = wt(18, 'correndo') - 6;
  return (<>
    <Palco cam={[lerp(900, 1104, ramp(f, 0, D(18))), 1300, zoom(f, 1.15), 1.0]} luz="sepia">
      <Escola luz="dia" f={f} /><PortaoEscola />
      <Pai f={f} x={600} y={1800} cach={false} expr="sorriso" look={0.7} gesto="acena" />
      <Pessoa f={f} x={lerp(840, 1150, ramp(f, 4, D(18)))} y={1800 - (f >= co ? 40 * ramp(f, co, D(18)) : 0)} h={MINI * (1 - 0.15 * ramp(f, co, D(18)))} {...LIPE} seed={2} expr="sorriso" look={0.6} run={f >= 4 ? true : null} gesto={f >= 4 ? 'run' : 'acena'} />
    </Palco>
    <TelaCel f={f + 300} t={tempo(15 + f / 30)} />
  </>);
};

// 19: Mas o que fez o Lipe gelar foi outra coisa. No vídeo, o pai ainda não usava cachecol.
const s19 = (f) => {
  const ge = wt(19, 'gelar') - 4, no = wt(19, 'No') - 4, ca = wt(19, 'cachecol') - 4;
  if (f < no) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="noite_fab" desfoque={14}><Sala luz="tarde" f={f} parede="#dfe4f0" /><Armario x={1104} aberto={1} /></Palco>
    <Close f={f} {...LIPE} expr={f >= ge ? 'choque' : 'curioso'} look={0} s={0.95 * (1 + 0.05 * pulse(f, ge, 10))} shake={f >= ge ? 0.5 : 0} />
  </>);
  return (<>
    <Palco cam={[600, lerp(1350, 1150, smooth(ramp(f, no, ca))), zoom(f - no, 1.6) * (1 + 0.25 * smooth(ramp(f, ca - 6, ca + 10))), 1.35]} luz="sepia">
      <Escola luz="dia" f={f} /><PortaoEscola />
      <Pai f={f} x={560} y={1800} cach={false} dance vel={0.5} expr="sorriso" />
    </Palco>
    <TelaCel f={f + 360} t={tempo(17 + f / 30)} />
    <Selo f={f} t="SEM CACHECOL" y={250} de={ca} size={66} cor="#2f8a4a" />
  </>);
};

// 20: E o pescoço dele brilhava. Vermelho. Igualzinho ao do Lipe.
const s20 = (f) => {
  const br = wt(20, 'brilhava') - 4, ve = wt(20, 'Vermelho') - 3, ig = wt(20, 'Igualzinho') - 4;
  if (f < ve) return (<>
    <Palco cam={[560, 1800 - ADU * 0.6, zoom(f, 2.6) * (1 + 0.1 * pulse(f, br, 12)), 2.2]} luz="tarde">
      <Escola luz="dia" f={f} /><PortaoEscola />
      <Pai f={f} x={560} y={1800} cach={false} cores={f >= br ? PAI_V : PAI} glow={ramp(f, br, br + 10)} tilt={6 * Math.sin(f * 0.2)} expr="sorriso" gesto="up" />
    </Palco>
    <TelaCel f={f + 420} t={tempo(19 + f / 30)} />
  </>);
  if (f < ig) return (<>
    <Palco cam={[600, 1200, camClose(f, 1.2, 1.0, ve), 1.0]} luz="sepia" desfoque={14}><Escola luz="dia" f={f} /><PortaoEscola /></Palco>
    <GlowTela f={f} k={1} />
    <ClosePai f={f} cach={false} cores={PAI_V} expr="sorriso" look={0.2} s={0.95 * (1 + 0.05 * pulse(f, ve, 10))} />
  </>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, ig), 1.0]} luz="tarde" desfoque={14}><Escola luz="dia" f={f} /></Palco>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      {[[300, 1300], [780, 1300]].map(([x, y], i) => <g key={i}>{[1, 0.75, 0.5].map((m, j) => <circle key={j} cx={x} cy={y} r={300 * m * (1 + 0.04 * Math.sin(f * 0.25 + j))} fill="#ff3b2f" opacity={0.16 + 0.05 * j} />)}</g>)}
    </svg>
    <div style={{position: 'absolute', inset: 0, transform: 'translateX(-240px)'}}><ClosePai f={f} cach={false} cores={PAI_V} expr="sorriso" look={0.4} s={0.62} /></div>
    <div style={{position: 'absolute', inset: 0, transform: 'translateX(240px)'}}><Close f={f} {...LIPE_V} expr="choque" look={-0.4} s={0.62} /></div>
    <Selo f={f} t="IGUALZINHO" y={360} de={ig + 2} size={70} cor="#e0463a" />
  </>);
};

// 21: O pai morria de vergonha de dançar. Sempre morreu.
const s21 = (f) => {
  const se = wt(21, 'Sempre') - 4;
  return (<Palco cam={[1250, lerp(1050, 950, ramp(f, 0, D(21))), zoom(f, 1.7) * (1 + 0.06 * pulse(f, se, 12)), 1.4]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <rect x={1500} y={700} width={420} height={760} rx={200} fill="#cfe6f2" stroke={INK} strokeWidth={10} />
    <Pai f={f} x={1250} y={1800} cores={PAI_V} glow={0.9} alto={0.4 * ramp(f, se, se + 20)} expr="preocupado" look={0.6} gesto="maos_peito" />
  </Palco>);
};

// 22: E dançou todo dia, durante cinco anos, só pra ver o filho entrar rindo.
const s22 = (f) => {
  const ci = wt(22, 'cinco') - 4, so = wt(22, 'so') - 4;
  const ano = 1 + Math.min(4, Math.floor(ramp(f, 0, ci + 12) * 4.99));
  const luzes = ['dia', 'tarde', 'dia', 'tarde', 'dia'];
  if (f < so) return (<>
    <Palco cam={[1104, 1200, zoom(f, 1.3) * (1 + 0.08 * pulse(f, ci, 12)), 1.15]} luz={ano % 2 ? 'vivo' : 'tarde'}>
      <Escola luz={luzes[ano - 1]} f={f} /><PortaoEscola />
      {ano >= 4 && <rect x={0} y={0} width={2208} height={2208} fill="#8ec3e8" opacity={0.18} />}
      <Pai f={f} x={1104} y={1790} cores={PAI_V} cach={ano >= 2} glow={0.7} dance vel={1.2 + 0.2 * ano} expr="sorriso" />
      <Pessoa f={f} x={760} y={1790} h={MINI + ano * 45} {...LIPE} seed={2} expr="sorriso" look={0.7} gesto="maos_peito" boca={0.4 + 0.4 * Math.abs(Math.sin(f * 0.5))} />
    </Palco>
    <Selo f={f} t={`${['1º', '2º', '3º', '4º', '5º'][ano - 1]} ANO`} y={360} de={0} size={70} cor="#e0583a" rot={-4 + ano} />
  </>);
  return (<Palco cam={[lerp(900, 1104, ramp(f, so, D(22))), 1250, zoom(f - so, 1.6), 1.35]} luz="tarde">
    <Escola luz="tarde" f={f} /><PortaoEscola />
    <Pessoa f={f} x={lerp(800, 1150, ramp(f, so, D(22)))} y={1790} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} run gesto="run" boca={0.5 + 0.4 * Math.abs(Math.sin(f * 0.6))} />
    <Haha f={f} de={so + 6} x={1300} y={950} />
  </Palco>);
};

// 23: O cachecol era pra ninguém ver.
const s23 = (f) => (<>
  <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="tarde" desfoque={14}><Escola luz="tarde" f={f} /></Palco>
  <GlowTela f={f} k={0.5 + 0.2 * Math.sin(f * 0.2)} y={1350} />
  <ClosePai f={f} cores={PAI_V} alto={0.15 + 0.6 * smooth(ramp(f, 4, 40))} expr="preocupado" look={-0.3} s={0.95} lagrima={((f) / 40) % 1} />
</>);

// 24: Na manhã seguinte, o pai parou na esquina. Mas o Lipe puxou ele pela mão até o portão.
const s24 = (f) => {
  const ma = wt(24, 'Mas') - 4, pu = wt(24, 'puxou') - 3, po = wt(24, 'portao') - 4;
  if (f < ma) return (<Palco cam={[1000, 1150, zoom(f, 1.4), 1.2]} luz="vivo">
    <Rua luz="dia" f={f} />
    <Carro x={600} y={2080} cor="#5f9e6e" />
    <Pai f={f} x={1000} y={1800} expr="neutro" look={0.6} gesto="segura" />
    <Pessoa f={f} x={1350} y={1800} h={KID} {...LIPE} seed={2} expr="desconfiado" look={-0.6} gesto="cintura" flip />
  </Palco>);
  const t = ramp(f, pu, D(24));
  return (<Palco cam={[lerp(1000, 1250, t), 1250, zoom(f - ma, 1.25), 1.1]} luz="vivo">
    <Escola luz="dia" f={f} scroll={0} /><PortaoEscola x={1500} />
    <Pai f={f} x={lerp(750, 1150, t)} y={1790} expr={f >= pu ? 'choque' : 'neutro'} look={0.6} braco_e={0.2} braco_d={1.4} walk={f >= pu && f < po + 8 ? 0.6 : 0} />
    <Pessoa f={f} x={lerp(1050, 1450, t)} y={1790} h={KID} {...LIPE} seed={2} expr="sorriso" look={-0.6} braco_e={-1.4} braco_d={0.3} walk={f >= pu && f < po + 8 ? 0.6 : 0} tilt={f >= pu ? 10 : 0} />
  </Palco>);
};

// 25: Tirou o cachecol do pai. E começou a dançar.
const s25 = (f) => {
  const ti = wt(25, 'Tirou') - 3, co = wt(25, 'comecou') - 4;
  const voa = ramp(f, ti + 8, ti + 40);
  return (<Palco cam={[1250, lerp(1050, 1250, smooth(ramp(f, co - 6, co + 10))), zoom(f, 1.7) / (1 + 0.35 * smooth(ramp(f, co - 6, co + 10))), 1.3]} luz="vivo">
    <Escola luz="dia" f={f} /><PortaoEscola x={1500} />
    <Pai f={f} x={1150} y={1790} cores={f >= ti + 8 ? PAI_V : PAI} glow={ramp(f, ti + 8, ti + 16)} cach={f < ti + 8} expr={f >= co ? 'sorriso' : 'choque'} look={0.5} gesto={f >= co ? 'acena' : 'maos_peito'} />
    {f >= ti + 8 && <g transform={`translate(${lerp(1150, 1900, voa)},${lerp(1800 - ADU * 0.585, 500, voa)}) rotate(${voa * 260}) scale(${ADU / 760})`}><g transform="translate(0,445)"><CachecolForma f={f} vento={1} /></g></g>}
    <LipeV f={f} x={1500} k={ramp(f, co, co + 8)} expr="sorriso" look={-0.5} {...(f >= co ? danca(f, 1.3) : {})} y={1790 - (f >= co ? danca(f, 1.3).dy : 0)} gesto={f >= co ? null : 'up'} />
  </Palco>);
};

// 26: Os dois brilharam tão vermelho que a rua inteira parou. E todo mundo dançou junto.
const s26 = (f) => {
  const pa = wt(26, 'parou') - 4, e = wt(26, 'E') - 3, ju = wt(26, 'junto') - 4;
  if (f < e) return (<Palco cam={[1104, 1300, zoom(f, 1.1) * (1 + 0.08 * pulse(f, pa, 12)), 1.0]} luz="vivo">
    <Escola luz="dia" f={f} /><PortaoEscola x={1500} />
    <Carro x={300} y={2120} cor="#4d79b3" /><Carro x={1950} y={2120} cor="#ffd640" flip />
    <Pai f={f} x={1000} y={1790} cores={PAI_V} cach={false} glow={1} dance vel={1.2} expr="sorriso" />
    <LipeV f={f} x={1350} k={1.2} expr="sorriso" {...danca(f + 7, 1.2)} y={1790 - danca(f + 7, 1.2).dy} />
    <Turma f={f} ri={f >= pa} y={1990} xs={[250, 550, 1700, 1980]} />
    {f >= pa && <TextoPalco f={f} t="PAROU TUDO!" x={1104} y={850} de={pa} size={100} rot={-5} cor="#ffffff" />}
  </Palco>);
  return (<Palco cam={[1104, 1250, zoom(f - e, 1.0), 1.0, 3 * Math.sin(f * 0.15)]} luz="vivo">
    <Escola luz="dia" f={f} /><PortaoEscola x={1500} />
    <Confete f={f} x={1104} y={200} de={e} n={160} larg={2200} seed="fim" />
    {[[300, 0], [560, 3], [1650, 1], [1920, 4]].map(([x, g], k) => { const d = danca(f + k * 9, 1.1);
      return <Pessoa key={k} f={f} x={x} y={1990 - d.dy * 0.6} h={ADU * 0.85} {...GENTE[g]} seed={30 + k} expr="sorriso" tilt={d.tilt} flip={d.flip} braco_e={d.braco_e} braco_d={d.braco_d} />; })}
    <Pai f={f} x={950} y={1790} cores={PAI_V} cach={false} glow={1} dance vel={1.2} expr="sorriso" />
    <LipeV f={f} x={1300} k={1.2} expr="sorriso" {...danca(f + 7, 1.2)} y={1790 - danca(f + 7, 1.2).dy} />
    {f >= ju && <TextoPalco f={f} t="TODO MUNDO!" x={1104} y={800} de={ju} size={100} rot={4} cor="#ffd640" />}
  </Palco>);
};

// 27: Quem passa vergonha por você está te amando do jeito mais corajoso.
const s27 = (f) => (<>
  <Palco cam={[1104, 1150, 1.25 * (1 + 0.0015 * f), 1.0 + 0.0015 * f]} luz="tarde">
    <Escola luz="tarde" f={f} /><PortaoEscola x={1500} />
    <Pai f={f} x={1230} y={1800} cores={PAI_V} cach={false} glow={0.8} expr="sorriso" look={-0.6} gesto="abraco" flip />
    <LipeV f={f} x={980} y={1800} k={0.8} expr="sorriso" look={0.6} gesto="abraco" />
  </Palco>
  <Moral f={f} de={4} size={68} linhas={['QUEM PASSA', 'VERGONHA POR VOCÊ', 'ESTÁ TE AMANDO', 'DO JEITO MAIS', '*CORAJOSO*.']} />
</>);

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24, s25, s26, s27];
