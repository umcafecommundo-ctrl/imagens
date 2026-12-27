// Fábula "A orelha quente" (28/12/2026) — original, com as MUDANÇAS DE 05/12.
// Nesta cidade, quando pensam em você, a orelha esquenta. Quem esquentava a orelha do Lipe era a mãe; e ninguém pensava nela.
import React from 'react';
import {Palco, Pessoa, Close, Cabeca, Texto, Selo, Moral, Balao, Sala, SofaFrente, Cozinha, MesaFrente, Quarto, Rua, Patio, Escola, Quintal,
  SalaAula, CarteirasFrente, Escritorio, Relogio, Celular, Casas, Brilho, Poeira, Pufe, Confete, TextoPalco, Nuvem,
  LIPE, LIPE_PIJAMA, MAE, PAI, VO, GENTE, KID, ADU, INK, mul,
  wt, boca, dur, lerp, ramp, smooth, easeOut, back, kick, pulse, camClose} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const Tela = ({children}) => (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>{children}</svg>);
const At = ({x, y, s = 1, rot = 0, children}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>{children}</g>;
const fala = (f, v = 0.5) => 0.25 + v * Math.abs(Math.sin(f * 0.5));
const hx = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mix = (a, b, t) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, t))).toString(16).padStart(2, '0')).join(''); };
const VERM = '#ff3b2f', GELO = '#9fd8ff', TOUCA = '#5b7fd6';

// ---------------------------------------------------------------- orelhas, touca, ovo (coordenadas do boneco de 760)
/** meia-orelha de fora (a cabeça cobre a outra metade), com cor q (0 pele .. 1 vermelha) ou gelo g */
const Orelhas = ({f = 0, pele, q = 0, g = 0, fogo = 0, ondas = true}) => {
  const cor = g > 0 ? mix(pele, GELO, g) : mix(pele, VERM, q);
  const um = (sd) => { const x0 = 146 * sd;
    return (<g key={sd}>
      {q > 0.3 && <circle cx={190 * sd} cy={-560} r={44 + 6 * Math.sin(f * 0.3)} fill={VERM} opacity={0.25 * q} />}
      {g > 0.3 && <circle cx={190 * sd} cy={-560} r={44} fill={GELO} opacity={0.35 * g} />}
      <path d={`M${x0},-592 A34,34 0 1,${sd > 0 ? 1 : 0} ${x0},-528 Z`} fill={cor} />
      <path d={`M${x0},-592 A34,34 0 1,${sd > 0 ? 1 : 0} ${x0},-528`} fill="none" stroke={INK} strokeWidth={9} />
      {ondas && q > 0.4 && [0, 1, 2].map((i) => { const k = ((f * 2 + i * 22) % 66) / 66;
        return <path key={i} d={`M${(185 + i * 18) * sd},${-600 - k * 140} q${14 * sd},-22 0,-44 q${-14 * sd},-22 0,-44`} stroke={VERM} strokeWidth={9} fill="none" opacity={(1 - k) * q} strokeLinecap="round" />; })}
      {g > 0.4 && [0, 1, 2].map((i) => <g key={i} transform={`translate(${(190 + i * 26) * sd},${-620 + i * 50}) rotate(${f * 2 + i * 30}) scale(${0.6 + 0.2 * i})`}>
        {[0, 60, 120].map((a) => <line key={a} x1={-22} y1={0} x2={22} y2={0} transform={`rotate(${a})`} stroke="#ffffff" strokeWidth={7} strokeLinecap="round" />)}</g>)}
      {fogo > 0 && [0, 1, 2].map((i) => { const fl = 1 + 0.18 * Math.sin(f * 0.9 + i * 2);
        return <path key={'f' + i} transform={`translate(${(165 + i * 12) * sd},${-590 + i * 8}) scale(${fogo * fl * (1 - i * 0.22)})`} d="M0,0 C-40,-30 -30,-90 0,-150 C30,-90 40,-30 0,0 Z" fill={['#ff7a1a', '#ffb020', '#ffe14a'][i]} stroke={i ? 'none' : INK} strokeWidth={7} />; })}
    </g>); };
  return <g>{um(1)}{um(-1)}</g>;
};
/** touca de lã com orelheiras (cobre as orelhas) */
const Touca = ({cor = TOUCA, cai = 0}) => (<g transform={`translate(${cai * 120},${cai * 260}) rotate(${cai * 40})`} opacity={1 - Math.max(0, cai - 0.8) * 5}>
  <path d="M-170,-585 C-175,-800 175,-800 170,-585 Z" fill={cor} stroke={INK} strokeWidth={9} />
  {[-1, 1].map((sd) => <ellipse key={sd} cx={150 * sd} cy={-548} rx={42} ry={62} fill={cor} stroke={INK} strokeWidth={9} />)}
  <path d="M-168,-630 Q0,-650 168,-630" stroke="#ffffff" strokeWidth={18} fill="none" />
  <rect x={-178} y={-612} width={356} height={46} rx={20} fill={mul(cor, 0.8)} stroke={INK} strokeWidth={8} />
  <circle cx={0} cy={-790} r={44} fill="#ffffff" stroke={INK} strokeWidth={8} /></g>);
/** ovo frito em cima da orelha (lado +x) */
const Ovo = ({f = 0, sd = 1}) => (<g transform={`translate(${200 * sd},-610)`}>
  <path d="M-70,10 C-90,-40 -40,-60 0,-50 C50,-70 90,-30 75,10 C60,50 -50,55 -70,10 Z" fill="#ffffff" stroke={INK} strokeWidth={8} />
  <circle cx={2} cy={-8} r={28} fill="#ffc21a" stroke={INK} strokeWidth={7} /><circle cx={-6} cy={-16} r={8} fill="#fff6c0" />
  {[0, 1, 2].map((i) => { const k = ((f * 2 + i * 20) % 60) / 60; return <path key={i} d={`M${-40 + i * 40},${-60 - k * 100} q16,-20 0,-40`} stroke="#ffffff" strokeWidth={9} fill="none" opacity={(1 - k) * 0.9} strokeLinecap="round" />; })}
</g>);
/** mão (do Lipe) encostada na orelha (lado +x) */
const MaoOrelha = ({de = 0, f = 0, pele = '#f3c9a2'}) => { const t = easeOut(ramp(f, de, de + 10));
  return <g transform={`translate(${lerp(330, 205, t)},${lerp(-300, -545, t)})`}><rect x={-30} y={0} width={60} height={260} rx={30} fill="#8ec3e8" stroke={INK} strokeWidth={9} /><circle cx={0} cy={0} r={52} fill={pele} stroke={INK} strokeWidth={9} /></g>; };

/** desenha `children` (coordenadas do boneco) no mesmo lugar da cabeça de uma <Pessoa> */
const Sobre = ({f = 0, x, y, h = 1000, seed = 2, flip = false, walk = 0, run = null, tilt = null, children}) => {
  const s = h / 760, corre = run !== null && run !== false, anda = walk || (corre ? 1 : 0), fase = corre ? f * 0.55 : f * 0.32;
  const bob = anda ? Math.abs(Math.sin(fase)) * 16 : 3 * Math.sin(f * 0.11 + seed), tl = tilt === null ? 1.2 * Math.sin(f * 0.045 + seed) : tilt;
  return <g transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1) translate(0,${-bob}) rotate(${tl}) scale(${s})`}>{children}</g>;
};
/** <Pessoa> com orelhas (q quente / g gelo / fogo), touca e ovo */
const P = ({q = 0, g = 0, fogo = 0, touca = false, cai = 0, ovo = false, ...p}) => (<g><Pessoa {...p} />
  <Sobre {...p}>{(!touca || cai > 0.3) && <Orelhas f={p.f} pele={p.pele} q={q} g={g} fogo={fogo} />}{touca && <Touca cai={cai} />}{ovo && <Ovo f={p.f} />}</Sobre></g>);
/** close com orelhas/touca/ovo/mão (mesma conta do <Close> no vertical) */
const C = ({f = 0, s = 0.86, dx = 0, shake = 0, q = 0, g = 0, fogo = 0, touca = false, cai = 0, ovo = false, mao = null, ...p}) => {
  const k = 2.75 * s, cx = 540 + dx + shake * 8 * Math.sin(f * 2.3), cy = 1152 + 6 * Math.sin(f * 0.11);
  return (<><Close f={f} s={s} dx={dx} shake={shake} {...p} />
    <Tela><g transform={`translate(${cx},${cy + 575 * k}) scale(${k})`}>{(!touca || cai > 0.3) && <Orelhas f={f} pele={p.pele} q={q} g={g} fogo={fogo} />}
      {touca && <Touca cai={cai} />}{ovo && <Ovo f={f} />}{mao !== null && <MaoOrelha f={f} de={mao} />}</g></Tela></>);
};
const Lipe = (p) => <P h={KID} seed={2} {...LIPE} {...p} />;
const LipeP = (p) => <P h={KID} seed={2} {...LIPE_PIJAMA} {...p} />;
const Mae = (p) => <P h={ADU} seed={8} {...MAE} touca {...p} />;
const Pai = (p) => <P h={ADU} seed={9} {...PAI} {...p} />;
const DUDA = {...GENTE[1]};
const Duda = (p) => <P h={KID} seed={44} {...DUDA} {...p} />;
const CL = (p) => <C {...LIPE} {...p} />;
const CLP = (p) => <C {...LIPE_PIJAMA} {...p} />;
const CM = (p) => <C {...MAE} touca s={0.74} {...p} />;
const Desf = ({f, de = 0, luz = 'vivo', children, z0 = 1.2}) => (<Palco cam={[1104, 1150, camClose(f, z0, 1.0, de), 1.0]} luz={luz} desfoque={14}>{children}</Palco>);

// ---------------------------------------------------------------- objetos
/** balão de pensamento com um conteúdo dentro */
const Pensa = ({f, x, y, s = 1, de = 0, ax = -160, ay = 260, children}) => { if (f < de) return null; const k = back(ramp(f, de, de + 8)) * s;
  return (<g><circle cx={x + ax * 0.55 * s} cy={y + ay * 0.6 * s} r={22 * k} fill="#fff" stroke={INK} strokeWidth={6} /><circle cx={x + ax * 0.85 * s} cy={y + ay * 0.9 * s} r={13 * k} fill="#fff" stroke={INK} strokeWidth={5} />
    <g transform={`translate(${x},${y + 6 * Math.sin(f * 0.12)}) scale(${k})`}>
      {[[-120, 10, 90], [120, 10, 90], [-60, -60, 100], [60, -60, 100], [0, 50, 110], [0, -20, 120]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill="#fff" stroke={INK} strokeWidth={9} />)}
      {[[-120, 10, 90], [120, 10, 90], [-60, -60, 100], [60, -60, 100], [0, 50, 110], [0, -20, 120]].map(([a, b, r], i) => <circle key={'i' + i} cx={a} cy={b} r={r - 5} fill="#fff" />)}
      {children}</g></g>);
};
const Rosto = ({x = 0, y = 0, s = 0.32, f = 0, cores = LIPE, expr = 'sorriso'}) => (<g transform={`translate(${x},${y}) scale(${s}) translate(0,575)`}><Cabeca f={f} {...cores} expr={expr} /></g>);
const Coracao = ({x, y, s = 1, f = 0}) => <path transform={`translate(${x},${y}) scale(${s * (1 + 0.08 * Math.sin(f * 0.3))})`} d="M0,30 C-60,-20 -30,-60 0,-25 C30,-60 60,-20 0,30 Z" fill="#e0322a" stroke={INK} strokeWidth={6} />;
const Frigideira = ({x, y, s = 1, rot = 0}) => (<At x={x} y={y} s={s} rot={rot}><ellipse cx={0} cy={0} rx={130} ry={40} fill="#3a3f52" stroke={INK} strokeWidth={8} />
  <rect x={120} y={-14} width={200} height={28} rx={12} fill="#6b4a2a" stroke={INK} strokeWidth={7} /></At>);
const Prato = ({x, y, s = 1, f = 0}) => (<At x={x} y={y} s={s}><ellipse cx={0} cy={0} rx={140} ry={42} fill="#ffffff" stroke={INK} strokeWidth={8} />
  <g transform="translate(0,600) scale(0.9)"><Ovo f={f} sd={0} /></g></At>);
const Envelope = ({x, y, s = 1, rot = 0}) => (<At x={x} y={y} s={s} rot={rot}><rect x={-70} y={-45} width={140} height={90} fill="#fffbea" stroke={INK} strokeWidth={6} />
  <path d="M-70,-45 L0,10 L70,-45" fill="none" stroke={INK} strokeWidth={6} /><Coracao x={0} y={22} s={0.35} /></At>);
const Bolsa = ({x, y}) => (<g><path d={`M${x - 120},${y - 320} L${x + 60},${y - 60}`} stroke="#6b4a2a" strokeWidth={16} /><rect x={x - 10} y={y - 120} width={180} height={140} rx={20} fill="#b0703a" stroke={INK} strokeWidth={8} />
  <Envelope x={x + 80} y={y - 120} s={0.6} rot={-10} /></g>);
const Vulcao = ({x, y, f}) => (<g><rect x={x - 300} y={y} width={600} height={40} fill="#c08a52" stroke={INK} strokeWidth={8} />
  <rect x={x - 270} y={y + 40} width={30} height={300} fill="#8a5a32" stroke={INK} strokeWidth={6} /><rect x={x + 240} y={y + 40} width={30} height={300} fill="#8a5a32" stroke={INK} strokeWidth={6} />
  <path d={`M${x - 220},${y} L${x - 50},${y - 300} L${x + 50},${y - 300} L${x + 220},${y} Z`} fill="#8a5a3a" stroke={INK} strokeWidth={9} />
  <path d={`M${x - 50},${y - 300} Q${x},${y - 260} ${x + 50},${y - 300} L${x + 70},${y - 230} Q${x + 30},${y - 200} ${x + 10},${y - 240} Q${x - 30},${y - 190} ${x - 70},${y - 240} Z`} fill="#e0322a" stroke={INK} strokeWidth={6} />
  {[0, 1, 2, 3].map((i) => { const k = ((f * 3 + i * 20) % 80) / 80; return <circle key={i} cx={x - 30 + i * 20 + 30 * Math.sin(i + f * 0.1)} cy={y - 320 - k * 220} r={22 * (1 - k * 0.5)} fill={i % 2 ? '#ff7a1a' : '#e0322a'} stroke={INK} strokeWidth={4} opacity={1 - k} />; })}</g>);
const Faixa = ({f, x = 1104, y = 380, t = 'FEIRA DE CIÊNCIAS'}) => (<g>
  <rect x={x - 640} y={y + 120} width={1280} height={170} rx={20} fill="#fff6e2" stroke={INK} strokeWidth={10} />
  <text x={x} y={y + 245} textAnchor="middle" fontFamily="Anton" fontSize={108} fill="#2f6fb8">{t}</text>
  {Array.from({length: 12}, (_, i) => <circle key={i} cx={x - 600 + i * 109} cy={y + 90 + 8 * Math.sin(f * 0.2 + i)} r={22} fill={['#e0322a', '#ffd640', '#4d79b3', '#5aa36f'][i % 4]} stroke={INK} strokeWidth={5} />)}</g>);
const Marmita = ({x, y, s = 1}) => (<At x={x} y={y} s={s}><rect x={-90} y={-60} width={180} height={110} rx={16} fill="#c8ccd6" stroke={INK} strokeWidth={8} /><rect x={-100} y={-80} width={200} height={34} rx={12} fill="#e06a55" stroke={INK} strokeWidth={7} /></At>);
const Casaco = ({x, y, s = 1, rot = 0}) => (<At x={x} y={y} s={s} rot={rot}><path d="M-90,-120 L90,-120 L120,120 L-120,120 Z" fill="#2f8a6a" stroke={INK} strokeWidth={8} /><line x1={0} y1={-120} x2={0} y2={120} stroke={INK} strokeWidth={6} />
  {[-60, 0, 60].map((yy) => <circle key={yy} cx={14} cy={yy} r={8} fill="#ffd640" stroke={INK} strokeWidth={3} />)}</At>);
const Porta = ({f, abre = 0}) => (<g><rect x={380} y={760} width={360} height={800} fill="#2a2440" stroke={INK} strokeWidth={10} />
  {abre > 0 && <polygon points={`${740},${760} ${740},${1560} ${lerp(740, 1500, abre)},${1560 + 300 * abre} ${lerp(740, 1300, abre)},${760 + 100}`} fill="#ffe8a0" opacity={0.35 * abre} />}
  {abre > 0 && <rect x={380} y={760} width={360} height={800} fill="#ffe8a0" opacity={0.85 * abre} />}
  <polygon points={`380,760 ${lerp(740, 470, abre)},${lerp(760, 720, abre)} ${lerp(740, 470, abre)},${lerp(1560, 1600, abre)} 380,1560`} fill="#9a6a3e" stroke={INK} strokeWidth={10} />
  <circle cx={lerp(700, 455, abre)} cy={1170} r={16} fill="#ffd640" stroke={INK} strokeWidth={5} /></g>);
/** Lipe deitado na cama do Quarto (cabeça no travesseiro), coberto */
const LipeDeitado = ({f, olhos = false, q = 0, fogo = 0, expr = null}) => (<g>
  <path d="M1700,1200 Q1900,1120 2160,1180 L2160,1390 L1640,1390 Z" fill="#6fa8d6" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <g transform="translate(1690,1170) rotate(-80) scale(0.42) translate(0,575)"><Cabeca f={f} seed={2} {...LIPE_PIJAMA} blink={!olhos} expr={expr || (olhos ? 'curioso' : 'neutro')} />
    <Orelhas f={f} pele={LIPE.pele} q={q} fogo={fogo} ondas={false} /></g>
  {q > 0.4 && [0, 1, 2].map((i) => { const k = ((f * 2 + i * 22) % 66) / 66; return <path key={i} d={`M${1720 + i * 30},${1080 - k * 150} q14,-22 0,-44 q-14,-22 0,-44`} stroke={VERM} strokeWidth={8} fill="none" opacity={(1 - k) * q} strokeLinecap="round" />; })}
  <path d="M1640,1390 L2160,1390" stroke={INK} strokeWidth={9} /></g>);
const Cobre = ({cor = '#6fa8d6'}) => <path d="M1560,1300 L2160,1300 L2160,1570 L1560,1570 Z" fill={cor} stroke={INK} strokeWidth={9} />;
const Onibus = ({x, y}) => (<g><rect x={x} y={y - 560} width={1100} height={480} rx={40} fill="#f0b43a" stroke={INK} strokeWidth={10} />
  {[0, 1, 2, 3].map((i) => <rect key={i} x={x + 60 + i * 250} y={y - 500} width={200} height={170} rx={14} fill="#bfe3f5" stroke={INK} strokeWidth={7} />)}
  {[x + 220, x + 880].map((cx) => <circle key={cx} cx={cx} cy={y - 80} r={70} fill="#2a2d3a" stroke={INK} strokeWidth={9} />)}</g>);
const Ponto = ({x, y = 1800}) => (<g><rect x={x - 14} y={y - 820} width={28} height={820} fill="#5a5f6b" stroke={INK} strokeWidth={7} />
  <rect x={x - 130} y={y - 900} width={260} height={110} rx={14} fill="#2f6fb8" stroke={INK} strokeWidth={7} /><text x={x} y={y - 828} textAnchor="middle" fontFamily="Anton" fontSize={58} fill="#fff">PONTO</text></g>);
/** celular grande com a foto do Lipe */
const Foto = ({x, y, s = 1, f = 0}) => (<At x={x} y={y} s={s}><rect x={-120} y={-210} width={240} height={420} rx={30} fill="#2a2d3a" stroke={INK} strokeWidth={9} />
  <rect x={-100} y={-180} width={200} height={340} rx={10} fill="#ffe8a0" /><Rosto x={0} y={-20} s={0.5} f={f} />
  <Coracao x={60} y={-130} s={0.5} f={f} /></At>);
const Despertador = ({x, y, s = 1, f = 0, hora = 6, de = 0, toca = true}) => { if (f < de) return null; const k = back(ramp(f, de, de + 8)) * s, tr = toca ? 5 * Math.sin(f * 1.6) : 0;
  return (<At x={x} y={y} s={k} rot={tr}><circle cx={-70} cy={-120} r={40} fill="#e0322a" stroke={INK} strokeWidth={7} /><circle cx={70} cy={-120} r={40} fill="#e0322a" stroke={INK} strokeWidth={7} />
    <circle r={120} fill="#e0322a" stroke={INK} strokeWidth={9} /><circle r={92} fill="#fff" stroke={INK} strokeWidth={6} />
    <line x1={0} y1={0} x2={0} y2={-70} stroke={INK} strokeWidth={9} strokeLinecap="round" transform={`rotate(${(hora % 12) * 30})`} />
    <line x1={0} y1={0} x2={0} y2={-80} stroke={INK} strokeWidth={6} strokeLinecap="round" /></At>);
};
const Hora = ({f, t, x = 540, y = 470, de = 0, cor = '#ffd640'}) => { if (f < de) return null; const k = back(ramp(f, de, de + 8));
  return (<g transform={`translate(${x},${y}) scale(${k})`}><rect x={-230} y={-95} width={460} height={190} rx={30} fill="#1d2233" stroke={INK} strokeWidth={10} />
    <text x={0} y={55} textAnchor="middle" fontFamily="Anton" fontSize={150} fill={cor}>{t}</text></g>);
};
const Sol = ({x, y, f}) => (<g>{Array.from({length: 10}, (_, i) => <line key={i} x1={x} y1={y} x2={x + 230 * Math.cos(i * 0.628 + f * 0.01)} y2={y + 230 * Math.sin(i * 0.628 + f * 0.01)} stroke="#ffb020" strokeWidth={16} strokeLinecap="round" />)}
  <circle cx={x} cy={y} r={150} fill="#ffd640" stroke={INK} strokeWidth={9} /></g>);

const topo = (x, y, h) => [x, y - 735 * h / 760];

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, quando pensam em você, a orelha esquenta.
const s0 = (f) => {
  if (f < CAPA) return (<><Palco cam={[1104, 1150, 1.05 + 0.002 * f, 1.0, -2]} luz="vivo" desfoque={14}><Sala f={f} /></Palco>
    <CL f={f} expr="choque" look={0.4} s={0.8 + 0.0014 * f} shake={0.4} q={1} fogo={0.8} />
    <Texto f={f} linhas={['NESTA CIDADE, QUANDO', 'PENSAM EM VOCÊ, A', '*ORELHA* *ESQUENTA*']} y={110} size={86} stagger={0} de={-8} /></>);
  const es = wt(0, 'esquenta') - 3, pe = wt(0, 'pensam') - 3;
  return (<Palco cam={[lerp(1000, 1200, smooth(ramp(f, CAPA, D(0)))), 1250, zoom(f - CAPA, 1.35), 1.2]} luz="vivo"><Rua f={f} />
    <P f={f} x={700} y={1800} h={ADU} {...GENTE[4]} seed={21} expr="sorriso" gesto="maos_peito" look={0.6} />
    <Pensa f={f} x={560} y={700} s={0.9} de={pe} ax={160}><Rosto f={f} cores={GENTE[3]} s={0.3} y={20} /></Pensa>
    <P f={f} x={1500} y={1800} h={ADU} {...GENTE[3]} seed={22} expr={f < es ? 'neutro' : 'choque'} gesto={f < es ? 'segura' : 'cabeca'} look={-0.5} flip q={ramp(f, es, es + 10)} /></Palco>);
};
// 1: E o Lipe tinha um problema: A minha orelha é tão quente que a minha mãe fritou um ovo nela! E ficou no ponto!
const s1 = (f) => {
  const mi = wt(1, 'minha') - 4, fi = wt(1, 'ficou') - 4, B = boca(1, f, 'minha', 'ponto');
  if (f < mi) return (<Palco cam={[1104, 1250, zoom(f, 1.6), 1.35]} luz="vivo"><Sala f={f} />
    <Lipe f={f} x={1104} y={1810} expr="preocupado" gesto="cabeca" look={0.3} q={1} /><Selo f={f} t="O PROBLEMA" y={360} de={wt(1, 'problema') - 4} size={84} cor="#e0583a" /></Palco>);
  if (f < fi) { const ov = wt(1, 'ovo') - 3;
    return (<><Desf f={f} de={mi}><Cozinha f={f} /></Desf><CL f={f} expr={f < ov ? 'desconfiado' : 'choque'} look={0.6} q={1} ovo={f >= ov} boca={B} />
      <Tela><g transform={`translate(${lerp(1200, 900, easeOut(ramp(f, mi, mi + 12)))},${700 - 40 * pulse(f, ov - 6, 6)}) rotate(-20)`}><Frigideira x={0} y={0} s={1.2} /></g></Tela></>); }
  return (<Palco cam={[1104, 1200, zoom(f - fi, 1.5), 1.3, kick(f, wt(1, 'ponto'), 1)]} luz="vivo"><Cozinha f={f} />
    <Mae f={f} x={1400} y={1800} gesto="comemora" expr="sorriso" look={-0.6} flip /><Lipe f={f} x={850} y={1810} expr="sorriso" gesto="ombros" look={0.6} q={1} boca={B} />
    <Prato x={1300} y={1080} s={0.8} f={f} /><TextoPalco f={f} t="NO PONTO!" x={1104} y={760} de={wt(1, 'ponto') - 3} size={100} rot={-5} cor="#ffd640" /></Palco>);
};
// 2: Aqui, todo mundo sente. Se a avó lembra do neto, a orelha dele fica vermelhinha.
const s2 = (f) => {
  const se = wt(2, 'Se') - 3;
  if (f < se) return (<Palco cam={[1104, 1200, zoom(f, 1.1), 1.0]} luz="vivo"><Rua f={f} scroll={f * 4} />
    {[[600, 0], [1104, 3], [1600, 4]].map(([x, i], j) => <P key={x} f={f} x={x} y={1800} h={j === 1 ? KID : ADU} {...GENTE[i]} seed={30 + j} expr="sorriso" gesto={['acena', 'comemora', 'maos_peito'][j]} look={0} q={0.5 + 0.5 * Math.sin(f * 0.1 + j)} />)}</Palco>);
  const ve = wt(2, 'vermelhinha') - 3, ne = wt(2, 'neto') - 3;
  if (f < ne + 10) return (<Palco cam={[1150, 1250, zoom(f - se, 1.5), 1.3]} luz="tarde"><Sala luz="tarde" f={f} />
    <P f={f} x={1104} y={1800} h={920} {...VO} seed={7} expr="sorriso" gesto="maos_peito" look={0.4} />
    <Pensa f={f} x={1500} y={700} s={0.9} de={wt(2, 'lembra') - 3}><Rosto f={f} cores={GENTE[3]} s={0.3} y={20} /></Pensa></Palco>);
  return (<Palco cam={[1104, 1050, zoom(f - ne, 2.4), 2.0]} luz="vivo"><Escola f={f} />
    <P f={f} x={1104} y={1810} h={KID} {...GENTE[3]} seed={33} expr={f < ve ? 'neutro' : 'sorriso'} gesto={f < ve ? 'segura' : 'cabeca'} look={0} q={ramp(f, ve, ve + 8)} /></Palco>);
};
// 3: O carteiro vive com as duas orelhas pegando fogo. Metade da cidade espera carta dele.
const s3 = (f) => {
  const me = wt(3, 'Metade') - 3;
  if (f < me) return (<Palco cam={[1104, 1150, zoom(f, 1.5), 1.3, kick(f, wt(3, 'fogo'), 1)]} luz="vivo"><Rua f={f} scroll={f * 10} />
    <P f={f} x={1104} y={1800} h={ADU} {...GENTE[2]} bone="#2f6fb8" seed={34} expr={f < wt(3, 'fogo') - 3 ? 'sorriso' : 'choque'} walk={0.6} look={0.5} q={1} fogo={ramp(f, wt(3, 'fogo') - 4, wt(3, 'fogo') + 4)} />
    <Bolsa x={1104} y={1500} /></Palco>);
  return (<Palco cam={[1104, lerp(1100, 1250, smooth(ramp(f, me, D(3)))), zoom(f - me, 1.05), 1.0]} luz="vivo"><Rua f={f} />
    {[[450, 1], [800, 0], [1400, 4], [1750, 3]].map(([x, i], j) => <P key={x} f={f} x={x} y={1800} h={j % 2 ? KID : ADU} {...GENTE[i]} seed={50 + j} expr="sorriso" gesto={j % 2 ? 'comemora' : 'acena'} look={x < 1104 ? 0.7 : -0.7} flip={x > 1104} />)}
    <P f={f} x={1104} y={1800} h={ADU} {...GENTE[2]} bone="#2f6fb8" seed={34} expr="choque" gesto="up" look={0} q={1} fogo={1} />
    {Array.from({length: 7}, (_, i) => f > me + i * 4 && <Envelope key={i} x={1104 + (i - 3) * 200} y={900 - ((f - me - i * 4) * 6) % 400} s={0.9} rot={(i - 3) * 12} />)}
    <TextoPalco f={f} t="CARTA DE AMOR?" x={1104} y={520} de={wt(3, 'carta') - 3} size={80} rot={-4} cor="#ffd640" /></Palco>);
};
// 4: Mas a do Lipe era a mais quente da escola. E ele tinha certeza: era a Duda, a menina mais bonita da sala.
const s4 = (f) => {
  const ee = wt(4, 'E') - 3, du = wt(4, 'Duda') - 3;
  if (f < ee) return (<Palco cam={[1104, 1250, zoom(f, 1.4), 1.2]} luz="vivo"><Escola f={f} />
    <Lipe f={f} x={1104} y={1810} expr="sorriso" gesto="comemora" look={0} q={1} />
    {[650, 1560].map((x, i) => <P key={x} f={f} x={x} y={1810} h={KID} {...GENTE[i ? 4 : 0]} seed={40 + i} expr="choque" gesto="aponta" look={i ? -0.7 : 0.7} flip={i > 0} />)}
    <Selo f={f} t="A MAIS QUENTE" y={360} de={wt(4, 'quente') - 4} size={84} cor="#e0322a" /></Palco>);
  if (f < du) return (<><Desf f={f} de={ee}><Escola f={f} /></Desf><CL f={f} expr="sorriso" look={0.7} q={1} />
    <Selo f={f} t="CERTEZA!" y={360} de={wt(4, 'certeza') - 3} size={84} cor="#7a5ab0" /></>);
  return (<Palco cam={[lerp(1300, 1104, smooth(ramp(f, du, D(4)))), 1150, zoom(f - du, 1.3), 1.15]} luz="vivo"><SalaAula f={f} />
    <Duda f={f} x={1380} y={1640} expr="neutro" gesto="segura" look={0.2} sombra={false} /><Lipe f={f} x={820} y={1640} expr="sorriso" gesto="maos_peito" look={0.8} q={1} sombra={false} />
    <CarteirasFrente /><Brilho x={1450} y={900} r={40 + 10 * Math.sin(f * 0.4)} />
    {[0, 1, 2].map((i) => <Coracao key={i} x={900 + i * 120} y={850 - ((f + i * 15) * 3) % 200} s={0.8} f={f} />)}
    <Selo f={f} t="DUDA" y={360} de={du + 2} size={90} cor="#d65a8a" /></Palco>);
};
// 5: Só que tinha uma coisa estranha. A orelha esquentava sempre nas mesmas horas.
const s5 = (f) => {
  const ao = wt(5, 'A') - 3;
  if (f < ao) return (<><Desf f={f} de={0}><SalaAula f={f} /></Desf><CL f={f} expr={f < wt(5, 'estranha') - 3 ? 'curioso' : 'desconfiado'} look={-0.5} q={0.7} />
    <Selo f={f} t="ESTRANHO..." y={360} de={wt(5, 'estranha') - 3} size={84} cor="#7a5ab0" /></>);
  return (<Palco cam={[1104, 1050, zoom(f - ao, 1.5), 1.3]} luz="vivo"><Sala f={f} />
    <Relogio x={1104} y={620} r={190} hora={(f - ao) * 0.12} minuto={((f - ao) * 1.5) % 60} />
    <Lipe f={f} x={1104} y={1810} expr="desconfiado" gesto="cabeca" look={-0.2} q={0.5 + 0.5 * Math.sin(f * 0.2)} /></Palco>);
};
// 6: Às seis da manhã. Ao meio-dia. E às duas da madrugada, quando a casa inteira dormia.
const s6 = (f) => {
  const ao = wt(6, 'Ao') - 3, ee = wt(6, 'E') - 3;
  if (f < ao) return (<><Palco cam={[1700, 1150, zoom(f, 1.6), 1.35]} luz="vivo"><Quarto luz="dia" f={f} estrelas={false} /><LipeDeitado f={f} q={1} /></Palco>
    <Tela><Hora f={f} t="06:00" de={wt(6, 'seis') - 4} /></Tela></>);
  if (f < ee) return (<><Palco cam={[1104, 1250, zoom(f - ao, 1.4), 1.2]} luz="vivo"><Patio f={f} />
    <Lipe f={f} x={1104} y={1810} expr="choque" gesto="cabeca" look={0} q={1} /></Palco><Tela><Hora f={f} t="12:00" de={ao + 3} /></Tela></>);
  return (<><Palco cam={[1700, 1150, zoom(f - ee, 1.7), 1.4]} luz="noite_fab"><Quarto luz="noite" f={f} /><LipeDeitado f={f} q={1} /></Palco>
    <Tela><Hora f={f} t="02:00" de={wt(6, 'duas') - 4} cor="#9fd8ff" /></Tela></>);
};
// 7: E tinha outra coisa: a mãe usava touca de lã até no calor. É que a minha orelha vive gelada, filho.
const s7 = (f) => {
  const eq = wt(7, 'que') - 6, B = boca(7, f, 'que', 'filho');
  if (f < eq) return (<Palco cam={[lerp(1000, 1200, smooth(ramp(f, 0, eq))), 1150, zoom(f, 1.35), 1.2]} luz="vivo"><Rua f={f} /><Sol x={1700} y={420} f={f} />
    <Mae f={f} x={lerp(700, 1150, easeOut(ramp(f, 0, eq - 10)))} y={1800} walk={f < eq - 10 ? 0.6 : 0} gesto={f < eq - 10 ? null : 'segura'} expr="sorriso" look={0.3} />
    <P f={f} x={1650} y={1800} h={ADU} {...GENTE[2]} seed={36} expr="choque" gesto="aponta" look={-0.7} flip />
    <TextoPalco f={f} t="40 °C" x={1600} y={760} de={wt(7, 'calor') - 3} size={90} rot={-6} cor="#ff7a1a" />
    <Selo f={f} t="A TOUCA" y={360} de={wt(7, 'touca') - 3} size={84} cor={TOUCA} /></Palco>);
  return (<><Desf f={f} de={eq}><Rua f={f} /></Desf><CM f={f} expr="sorriso" look={0.2} boca={B} />
    <Balao f={f} t="É QUE A MINHA ORELHA VIVE GELADA, FILHO." x={540} y={280} de={eq + 3} size={56} cor="#3a5ab0" /></>);
};
// 8: A mãe perguntava tudo: Comeu? Levou casaco? Escovou o dente?
const s8 = (f) => {
  const le = wt(8, 'Levou') - 3, ec = wt(8, 'Escovou') - 3, B = boca(8, f, 'Comeu', 'dente');
  if (f < le) return (<><Palco cam={[1150, 1250, zoom(f, 1.4), 1.2]} luz="vivo"><Cozinha f={f} />
    <Lipe f={f} x={800} y={1810} expr="neutro" gesto="segura" look={0.7} q={1} /><Mae f={f} x={1400} y={1800} gesto="aponta" expr="curioso" look={-0.7} flip boca={B} /></Palco>
    <Balao f={f} t="COMEU?" x={540} y={330} de={wt(8, 'Comeu') - 2} size={76} cor="#c8322a" /></>);
  if (f < ec) return (<><Palco cam={[1250, 1200, zoom(f - le, 1.7), 1.5, kick(f, le + 3, 0.8)]} luz="vivo"><Cozinha f={f} />
    <Lipe f={f} x={950} y={1810} expr="desconfiado" gesto="ombros" look={0.7} q={1} /><Mae f={f} x={1450} y={1800} gesto="segura" expr="preocupado" look={-0.7} flip boca={B} />
    <Casaco x={1280} y={1330} s={0.9} rot={-10} /></Palco><Balao f={f} t="LEVOU CASACO?" x={540} y={330} de={le + 2} size={72} cor="#c8322a" /></>);
  return (<><Desf f={f} de={ec}><Cozinha f={f} /></Desf><CM f={f} expr="curioso" look={-0.3} boca={B} />
    <Balao f={f} t="ESCOVOU O DENTE?" x={540} y={300} de={ec + 2} size={72} cor="#c8322a" /></>);
};
// 9: O Lipe foi ficando cansado: Mãe, para de pegar no meu pé!
const s9 = (f) => {
  const ma = wt(9, 'Mae') - 3, B = boca(9, f, 'Mae', 'pe');
  if (f < ma) return (<Palco cam={[1104, 1250, zoom(f, 1.5), 1.3]} luz="vivo"><Sala f={f} />
    <Lipe f={f} x={1000} y={1810} expr="preocupado" gesto="cabeca" look={0.5} tilt={-6} q={1} />
    {['COMEU?', 'CASACO?', 'DENTE?'].map((t, i) => <TextoPalco key={t} f={f} t={t} x={1450 + (i % 2) * 150} y={700 + i * 220} de={4 + i * 5} size={64} rot={i % 2 ? 6 : -6} cor="#ffffff" />)}</Palco>);
  return (<><Desf f={f} de={ma}><Sala f={f} /></Desf><CL f={f} expr="bravo" look={0.3} q={1} boca={B} shake={0.3} />
    <Balao f={f} t="MÃE, PARA DE PEGAR NO MEU PÉ!" x={540} y={300} de={ma + 2} size={62} /></>);
};
// 10: Até que, na feira de ciências, a mãe apareceu na escola. De touca, com casaco e marmita.
const s10 = (f) => {
  const ma = wt(10, 'mae') - 6;
  if (f < ma) return (<Palco cam={[1104, lerp(900, 1200, smooth(ramp(f, 0, ma))), zoom(f, 1.15), 1.0]} luz="vivo"><Patio f={f} /><Faixa f={f} />
    <Vulcao x={1250} y={1300} f={f} /><Lipe f={f} x={750} y={1810} expr="sorriso" gesto="comemora" look={0.6} q={0.6} />
    <Duda f={f} x={1700} y={1810} expr="curioso" gesto="segura" look={-0.6} flip /></Palco>);
  const de = wt(10, 'De') - 3;
  return (<Palco cam={[lerp(1300, 1104, smooth(ramp(f, ma, D(10)))), 1250, zoom(f - ma, 1.3), 1.15]} luz="vivo"><Patio f={f} /><Vulcao x={800} y={1300} f={f} />
    <Lipe f={f} x={600} y={1810} expr={f < de ? 'curioso' : 'choque'} gesto="cabeca" look={0.8} q={1} />
    <Mae f={f} x={lerp(2100, 1400, easeOut(ramp(f, ma, ma + 30)))} y={1800} walk={f < ma + 30 ? 0.6 : 0} gesto={f < ma + 30 ? null : 'acena'} expr="sorriso" look={-0.7} flip />
    {f >= wt(10, 'casaco') - 3 && <Casaco x={lerp(2100, 1400, easeOut(ramp(f, ma, ma + 30))) + 170} y={1430} s={0.8} rot={10} />}
    {f >= wt(10, 'marmita') - 3 && <Marmita x={lerp(2100, 1400, easeOut(ramp(f, ma, ma + 30))) - 170} y={1500} s={0.9} />}
    <Selo f={f} t="DE TOUCA!" y={360} de={de} size={84} cor={TOUCA} /></Palco>);
};
// 11: A turma inteira riu. E o Lipe falou alto: Mãe, você não tem mais nada pra pensar, não?
const s11 = (f) => {
  const ee = wt(11, 'E') - 3, ma = wt(11, 'Mae') - 3, B = boca(11, f, 'Mae', 'nao');
  if (f < ma) { const ri = wt(11, 'riu') - 3;
    return (<Palco cam={[1104, 1250, zoom(f, 1.2), 1.05, kick(f, ri + 2, 1)]} luz="vivo"><Patio f={f} />
      {[450, 800, 1450, 1800].map((x, i) => <P key={x} f={f} x={x} y={1810} h={KID} {...GENTE[[0, 4, 3, 1][i]]} seed={60 + i} expr={f < ri ? 'curioso' : 'sorriso'} gesto={f < ri ? 'segura' : 'aponta'} look={x < 1104 ? 0.7 : -0.7} flip={x > 1104} boca={f >= ri ? fala(f + i * 4) : 0} />)}
      <Mae f={f} x={1150} y={1800} gesto="segura" expr="preocupado" look={0} /><Marmita x={1000} y={1500} s={0.8} />
      {f >= ri && <TextoPalco f={f} t="HA HA HA!" x={1104} y={620} de={ri} size={90} rot={-6} cor="#ffd640" />}</Palco>); }
  return (<><Desf f={f} de={ma}><Patio f={f} /></Desf><CL f={f} expr="bravo" look={0.5} q={1} boca={B} shake={0.5} />
    <Balao f={f} t="MÃE, VOCÊ NÃO TEM MAIS NADA PRA PENSAR, NÃO?" x={540} y={290} de={ma + 2} size={56} /></>);
};
// 12: A mãe abaixou a cabeça. Puxou a touca. E foi embora sem falar nada.
const s12 = (f) => {
  const pu = wt(12, 'Puxou') - 3;
  if (f < pu) return (<><Desf f={f} de={0} luz="tarde" z0={1.3}><Patio f={f} /></Desf><CM f={f} expr="preocupado" look={0.3} />
    <Selo f={f} t="..." y={360} de={wt(12, 'cabeca') - 3} size={100} cor="#555" /></>);
  const fo = wt(12, 'foi') - 4;
  return (<Palco cam={[lerp(1104, 1450, smooth(ramp(f, fo, D(12)))), 1250, zoom(f - pu, 1.3), 1.15]} luz="tarde"><Patio f={f} />
    <Lipe f={f} x={700} y={1810} expr="preocupado" gesto="segura" look={0.7} q={1} />
    <Mae f={f} x={f < fo ? 1250 : lerp(1250, 2400, easeOut(ramp(f, fo, D(12) + 10)))} y={1800} gesto={f < fo ? 'cabeca' : null} expr="preocupado" look={0.6} walk={f >= fo ? 0.5 : 0} tilt={6} /></Palco>);
};
// 13: Pra piorar, a Duda olhou pra ele e disse: Pensar em você? Eu nem sei o seu nome.
const s13 = (f) => {
  const pe = wt(13, 'Pensar') - 3, eu = wt(13, 'Eu') - 3, B = boca(13, f, 'Pensar', 'nome');
  if (f < eu) return (<><Palco cam={[1250, 1250, zoom(f, 1.5), 1.3]} luz="tarde"><Patio f={f} />
    <Lipe f={f} x={850} y={1810} expr="sorriso" gesto="maos_peito" look={0.7} q={1} /><Duda f={f} x={1450} y={1810} expr={f < pe ? 'neutro' : 'desconfiado'} gesto="cintura" look={-0.7} flip boca={B} /></Palco>
    {f >= pe && <Balao f={f} t="PENSAR EM VOCÊ?" x={540} y={330} de={pe} size={72} cor="#d65a8a" />}</>);
  return (<><Desf f={f} de={eu} luz="tarde"><Patio f={f} /></Desf><CL f={f} expr="choque" look={0.5} q={1} shake={0.3} />
    <Balao f={f} t="EU NEM SEI O SEU NOME." x={540} y={300} de={eu + 2} size={68} cor="#d65a8a" /></>);
};
// 14: Então, quem era? Naquela noite, o Lipe ficou acordado, esperando.
const s14 = (f) => {
  const na = wt(14, 'Naquela') - 3;
  if (f < na) return (<><Desf f={f} de={0} luz="noite_fab"><Quarto luz="noite" f={f} /></Desf><CLP f={f} expr="desconfiado" look={-0.6} q={0.6} />
    <Texto f={f} linhas={['QUEM *ERA*?']} y={300} size={120} de={wt(14, 'quem') - 4} /></>);
  return (<><Palco cam={[1700, 1150, zoom(f - na, 1.5), 1.3]} luz="noite_fab"><Quarto luz="noite" f={f} /><LipeDeitado f={f} olhos q={0.3} />
    <Relogio x={1104} y={620} r={150} hora={1} minuto={55 + (f - na) * 0.04} /></Palco>
    <Selo f={f} t="ACORDADO" y={360} de={wt(14, 'acordado') - 3} size={84} cor="#3e6fb8" /></>);
};
// 15: Duas da madrugada. A orelha pegou fogo. E a porta do quarto abriu devagar.
const s15 = (f) => {
  const ao = wt(15, 'A') - 3, ep = wt(15, 'E') - 3;
  if (f < ao) return (<><Palco cam={[1104, 1050, zoom(f, 1.4), 1.2]} luz="noite_fab"><Quarto luz="noite" f={f} /><LipeDeitado f={f} olhos q={1} /></Palco>
    <Tela><Hora f={f} t="02:00" de={0} cor="#9fd8ff" /></Tela></>);
  if (f < ep) { const fo = wt(15, 'fogo') - 3;
    return (<><Desf f={f} de={ao} luz="noite_fab"><Quarto luz="noite" f={f} /></Desf>
      <CLP f={f} expr={f < fo ? 'curioso' : 'choque'} look={0.6} q={1} fogo={ramp(f, fo, fo + 6)} shake={f >= fo ? 0.6 : 0} /></>); }
  const ab = smooth(ramp(f, wt(15, 'abriu') - 3, D(15) - 4));
  return (<Palco cam={[lerp(1300, 900, smooth(ramp(f, ep, D(15)))), 1150, zoom(f - ep, 1.25), 1.1]} luz="noite_fab"><Quarto luz="noite" f={f} /><Porta f={f} abre={ab} />
    <LipeDeitado f={f} olhos q={1} expr="medo" />
    {ab > 0.5 && <g opacity={ramp(ab, 0.5, 1)}><Mae f={f} x={560} y={1640} gesto="segura" expr="neutro" look={0.6} sombra={false} /></g>}</Palco>);
};
// 16: Era a mãe. Ela cobriu o Lipe, olhou pra ele um tempão e sussurrou: Será que ele ainda gosta de mim?
const s16 = (f) => {
  const se = wt(16, 'Sera') - 3, B = boca(16, f, 'Sera', 'mim');
  if (f < se) { const co = wt(16, 'cobriu') - 3;
    return (<Palco cam={[1600, 1200, zoom(f, 1.5), 1.3]} luz="noite_fab"><Quarto luz="noite" f={f} />
      <LipeDeitado f={f} q={1} /><Mae f={f} x={1380} y={1800} gesto={f < co ? 'acena' : 'segura'} expr="sorriso" look={0.8} />
      <Selo f={f} t="ERA A MÃE" y={360} de={2} size={84} cor="#e06a55" /></Palco>); }
  return (<><Desf f={f} de={se} luz="noite_fab"><Quarto luz="noite" f={f} /></Desf><CM f={f} expr="preocupado" look={0.4} boca={B} lagrima={((f / 30) % 1) * 0.7} />
    <Balao f={f} t="SERÁ QUE ELE AINDA GOSTA DE MIM?" x={540} y={280} de={se + 2} size={58} cor="#3a5ab0" /></>);
};
// 17: E o Lipe entendeu. Seis da manhã: a hora do ônibus dela. Meio-dia: o almoço dela, com a foto dele no celular.
const s17 = (f) => {
  const se = wt(17, 'Seis') - 3, me = wt(17, 'almoco') - 8;
  if (f < se) return (<><Desf f={f} de={0} luz="noite_fab"><Quarto luz="noite" f={f} /></Desf><CLP f={f} expr="choque" look={0} q={1} />
    <Selo f={f} t="ENTENDEU!" y={360} de={wt(17, 'entendeu') - 3} size={88} cor="#e0a020" /></>);
  if (f < me) return (<><Palco cam={[1150, 1250, zoom(f - se, 1.3), 1.15]} luz="tarde"><Rua luz="tarde" f={f} />
    <Onibus x={lerp(2300, 1350, easeOut(ramp(f, se + 10, se + 50)))} y={1800} /><Ponto x={1250} />
    <Mae f={f} x={850} y={1800} gesto="segura" expr="sorriso" look={0.3} /><Celular x={930} y={1200} h={110} /></Palco>
    <Tela><Hora f={f} t="06:00" y={430} de={se + 2} /></Tela></>);
  const sy = 1300 + 0.28 * ADU;
  return (<><Palco cam={[1104, 1150, zoom(f - me, 1.6), 1.35]} luz="vivo"><Escritorio f={f} />
    <Mae f={f} x={1104} y={sy} gesto="segura" expr="sorriso" look={0.4} sombra={false} /><MesaFrente /><Marmita x={850} y={1280} s={0.9} />
    <Foto x={1360} y={1150} s={0.9} f={f} /></Palco>
    <Tela><Hora f={f} t="12:00" y={430} de={me + 2} /></Tela></>);
};
// 18: Não era a Duda. Nunca foi. Era a mãe, pensando nele o dia inteiro.
const s18 = (f) => {
  const er = wt(18, 'Era') - 3;
  if (f < er) return (<Palco cam={[1104, 1250, zoom(f, 1.5), 1.3]} luz="vivo"><SalaAula f={f} />
    <Duda f={f} x={1104} y={1640} expr="neutro" gesto="ombros" look={0} sombra={false} /><CarteirasFrente />
    <TextoPalco f={f} t="NUNCA FOI" x={1104} y={760} de={wt(18, 'Nunca') - 3} size={90} rot={-5} cor="#ffffff" /></Palco>);
  return (<Palco cam={[1104, 1150, zoom(f - er, 1.35), 1.2]} luz="tarde"><Sala luz="tarde" f={f} />
    <Mae f={f} x={1104} y={1800} gesto="maos_peito" expr="sorriso" look={0} />
    <Pensa f={f} x={1500} y={620} s={1} de={er + 4}><Rosto f={f} s={0.32} y={20} /></Pensa>
    {[0, 1, 2].map((i) => <Coracao key={i} x={1250 + i * 90} y={1000 - ((f + i * 20) * 3) % 220} s={0.7} f={f} />)}</Palco>);
};
// 19: Aí a touca escorregou. E o Lipe encostou a mão na orelha da mãe. Estava gelada. Gelada como gelo.
const s19 = (f) => {
  const en = wt(19, 'E') - 3, es = wt(19, 'Estava') - 3, ca = ramp(f, wt(19, 'escorregou') - 3, wt(19, 'escorregou') + 12);
  if (f < en) return (<Palco cam={[1600, 1150, zoom(f, 1.6), 1.4]} luz="noite_fab"><Quarto luz="noite" f={f} />
    <LipeDeitado f={f} olhos q={1} /><Mae f={f} x={1420} y={1800} gesto="segura" expr="sorriso" look={0.8} cai={ca} g={1} /></Palco>);
  if (f < es) return (<><Desf f={f} de={en} luz="noite_fab"><Quarto luz="noite" f={f} /></Desf><CM f={f} touca={false} expr="curioso" look={0.6} g={1} mao={en + 6} /></>);
  return (<><Desf f={f} de={es} luz="noite_fab" z0={1.3}><Quarto luz="noite" f={f} /></Desf><CM f={f} touca={false} expr="preocupado" look={0.3} g={1} mao={-20} shake={0.2} />
    <TextoPalco f={f} t="GELADA!" x={540} y={420} de={wt(19, 'gelada') - 3} size={120} rot={-5} cor={GELO} /></>);
};
// 20: Ela pensava em todo mundo. Mas fazia anos que ninguém lembrava de pensar nela.
const s20 = (f) => {
  const ma = wt(20, 'Mas') - 3;
  if (f < ma) return (<Palco cam={[1104, 1050, zoom(f, 1.15), 1.0]} luz="tarde"><Sala luz="tarde" f={f} />
    <Mae f={f} x={1104} y={1800} gesto="abraco" expr="sorriso" look={0} />
    <Pensa f={f} x={600} y={560} s={0.75} de={4} ax={200}><Rosto f={f} s={0.3} y={20} /></Pensa>
    <Pensa f={f} x={1104} y={420} s={0.75} de={10} ax={0}><Rosto f={f} s={0.3} y={20} cores={PAI} /></Pensa>
    <Pensa f={f} x={1600} y={560} s={0.75} de={16} ax={-200}><Rosto f={f} s={0.3} y={20} cores={VO} /></Pensa></Palco>);
  return (<Palco cam={[1104, 1250, zoom(f - ma, 1.5), 1.3]} luz="noite_fab"><Cozinha luz="noite" f={f} />
    <Mae f={f} x={1104} y={1800} gesto="segura" expr="preocupado" look={-0.3} touca={false} g={1} tilt={4} />
    <Selo f={f} t="NINGUÉM" y={360} de={wt(20, 'ninguem') - 3} size={90} cor="#3a5ab0" /></Palco>);
};
// 21: O Lipe abraçou a mãe e pensou nela com tanta força que a cabeça até tremeu.
const s21 = (f) => {
  const pe = wt(21, 'pensou') - 3, sy = 1390 + 0.28 * KID - 40;
  if (f < pe) return (<Palco cam={[1700, 1180, zoom(f, 1.7), 1.45]} luz="noite_fab"><Quarto luz="noite" f={f} />
    <Mae f={f} x={1500} y={1800} gesto="abraco" expr="curioso" look={0.6} touca={false} g={1} />
    <LipeP f={f} x={1850} y={sy} gesto="abraco" expr="sorriso" look={-0.7} flip sombra={false} q={1} /><Cobre /></Palco>);
  const tr = wt(21, 'tremeu') - 3;
  return (<><Desf f={f} de={pe} luz="noite_fab"><Quarto luz="noite" f={f} /></Desf><CLP f={f} expr="bravo" blink look={0} q={1} shake={0.4 + (f >= tr ? 1.2 : 0.4 * ramp(f, pe, tr))} />
    <Tela>{[0, 1, 2, 3].map((i) => { const r = 120 + ((f * 6 + i * 70) % 280); return <circle key={i} cx={540} cy={700} r={r} fill="none" stroke="#ffd640" strokeWidth={10} opacity={1 - r / 400} />; })}</Tela>
    <TextoPalco f={f} t="PENSA!" x={540} y={380} de={wt(21, 'forca') - 3} size={120} rot={-5} cor="#ffd640" /></>);
};
// 22: E a orelha da mãe foi ficando rosa. Depois vermelha. Pela primeira vez em anos. Ela chorou rindo: Tá quentinha, filho!
const s22 = (f) => {
  const ro = wt(22, 'rosa') - 3, ve = wt(22, 'vermelha') - 3, pr = wt(22, 'Pela') - 3, el = wt(22, 'Ela') - 3, B = boca(22, f, 'Ta', 'filho');
  if (f < pr) { const g = 1 - ramp(f, ro - 10, ro + 4), q = 0.45 * ramp(f, ro - 4, ro + 6) + 0.55 * ramp(f, ve, ve + 8);
    return (<><Desf f={f} de={0} luz="tarde"><Quarto luz="noite" f={f} /></Desf><CM f={f} touca={false} expr={f < ve ? 'curioso' : 'choque'} look={0.4} g={g} q={q} /></>); }
  if (f < el) return (<Palco cam={[1600, 1180, zoom(f - pr, 1.5), 1.3]} luz="tarde"><Quarto luz="noite" f={f} />
    <Mae f={f} x={1500} y={1800} gesto="abraco" expr="sorriso" look={0.6} touca={false} q={1} lagrima={((f / 30) % 1) * 0.6} />
    <LipeP f={f} x={1850} y={1390 + 0.28 * KID - 40} gesto="comemora" expr="sorriso" look={-0.7} flip sombra={false} q={1} /><Cobre />
    <Poeira f={f} x={1600} y={900} de={pr + 2} r={300} /><Selo f={f} t="PRIMEIRA VEZ EM ANOS" y={360} de={pr + 2} size={70} cor="#e0322a" /></Palco>);
  return (<><Desf f={f} de={el} luz="tarde"><Quarto luz="noite" f={f} /></Desf><CM f={f} touca={false} expr="sorriso" look={0.2} q={1} boca={B} lagrima={((f / 30) % 1) * 0.8} />
    <Balao f={f} t="TÁ QUENTINHA, FILHO!" x={540} y={300} de={wt(22, 'Ta') - 2} size={70} cor="#c8322a" /></>);
};
// 23: Agora o Lipe tem três alarmes. Seis da manhã, meio-dia e duas da madrugada. Só pra pensar nela.
const s23 = (f) => {
  const se = wt(23, 'Seis') - 3, so = wt(23, 'So') - 3;
  if (f < so) return (<Palco cam={[1104, 1250, zoom(f, 1.08), 1.0]} luz="vivo"><Quarto luz="dia" f={f} estrelas={false} />
    <Lipe f={f} x={1104} y={1810} expr="sorriso" gesto="comemora" look={0} q={0.5} />
    <Despertador x={760} y={980} f={f} hora={6} de={se} /><Despertador x={1104} y={860} f={f} hora={12} de={wt(23, 'meio-dia') - 3} />
    <Despertador x={1450} y={980} f={f} hora={2} de={wt(23, 'duas') - 3} />
    <Selo f={f} t="3 ALARMES" y={360} de={wt(23, 'alarmes') - 3} size={88} cor="#e0322a" /></Palco>);
  return (<Palco cam={[1104, 1150, zoom(f - so, 1.6), 1.35]} luz="vivo"><Escritorio f={f} />
    <Mae f={f} x={1104} y={1300 + 0.28 * ADU} gesto="maos_peito" expr="sorriso" look={0} sombra={false} touca={false} q={1} /><MesaFrente />
    <Foto x={1380} y={1150} s={0.8} f={f} /></Palco>);
};
// 24: E o pai, quando descobriu, pensou tanto na mãe que agora é ela que frita ovo na orelha.
const s24 = (f) => {
  const pe = wt(24, 'pensou') - 3, ag = wt(24, 'agora') - 3;
  if (f < ag) return (<Palco cam={[1104, 1200, zoom(f, 1.45), 1.25]} luz="vivo"><Sala f={f} />
    <Pai f={f} x={1104} y={1800} gesto={f < pe ? 'segura' : 'maos_peito'} expr={f < pe ? 'curioso' : 'sorriso'} look={0.2} />
    <Pensa f={f} x={1550} y={600} s={0.9} de={pe}><Rosto f={f} s={0.3} y={20} cores={MAE} /><Coracao x={110} y={-90} s={0.8} f={f} /></Pensa></Palco>);
  const ov = wt(24, 'ovo') - 3;
  return (<Palco cam={[1150, 1150, zoom(f - ag, 1.5), 1.3, kick(f, ov + 2, 1)]} luz="vivo"><Cozinha f={f} />
    <Pai f={f} x={700} y={1800} gesto="comemora" expr="sorriso" look={0.6} />
    <Mae f={f} x={1300} y={1800} gesto="segura" expr="sorriso" look={0.3} touca={false} q={1} ovo={f >= ov} />
    <Lipe f={f} x={1750} y={1810} expr="sorriso" gesto="aponta" look={-0.7} flip q={0.6} />
    <TextoPalco f={f} t="NO PONTO!" x={1150} y={560} de={wt(24, 'orelha') - 3} size={100} rot={-5} cor="#ffd640" /></Palco>);
};
// 25: Pense em quem passa o dia inteiro pensando em você.
const s25 = (f) => (<><Palco cam={[lerp(1104, 1125, smooth(ramp(f, 0, 150))), lerp(1300, 1260, smooth(ramp(f, 0, 150))), 1.45 * (1 + 0.0014 * f), 1.25]} luz="tarde"><Quintal luz="tarde" f={f} />
  <Mae f={f} x={1250} y={1800} expr="sorriso" look={-0.6} gesto="abraco" flip touca={false} q={0.8} />
  <Lipe f={f} x={950} y={1810} expr="sorriso" look={0.6} gesto="abraco" q={0.8} /></Palco>
  <Moral f={f} de={2} size={88} linhas={['PENSE EM QUEM', 'PASSA O DIA INTEIRO', 'PENSANDO EM *VOCÊ*.']} /></>);

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24, s25];
