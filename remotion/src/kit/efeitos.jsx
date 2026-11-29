// Efeitos e objetos (SVG no palco): confete, fogos, estrela, taça genérica, bandeira lisa, brilho, poeira, bola, rastro, explosão, foco, texto no palco.
import React from 'react';
import {INK, clamp, ramp, back, easeOut, rnd, lerp, mul} from './base';

export const Confete = ({f, x = 1104, y = 0, de = 0, n = 110, larg = 1300, cores = ['#ffd640', '#2fa35c', '#ffffff', '#1b7a42', '#bfe8cf', '#e85a5a', '#4d79b3'], seed = 'c'}) => {
  const t = f - de; if (t < 0) return null;
  return (<g>{Array.from({length: n}, (_, i) => {
    const r1 = rnd(`${seed}x${i}`), r2 = rnd(`${seed}y${i}`), r3 = rnd(`${seed}v${i}`);
    const px = x - larg / 2 + r1 * larg + Math.sin(t * 0.08 + i) * 40;
    const py = y - 80 - r2 * 900 + t * (9 + r3 * 7);
    if (py > y + 2400) return null;
    const w = 20 + 14 * r3, rot = t * (4 + 6 * r2) + i * 40;
    return <rect key={i} x={px} y={py} width={w} height={w * 0.55} fill={cores[i % cores.length]} transform={`rotate(${rot},${px + w / 2},${py})`} />;
  })}</g>);
};

export const Fogos = ({f, x, y, de, r = 260, cor = '#ffd640', n = 18}) => {
  const age = f - de; if (age < 0 || age > 40) return null;
  const k = easeOut(Math.min(1, age / 22)); const op = clamp(1 - (age - 18) / 22);
  return (<g opacity={op}>{Array.from({length: n}, (_, i) => {
    const a = (i * Math.PI * 2) / n, r0 = r * k * 0.45, r1 = r * k;
    return (<g key={i}><line x1={x + r0 * Math.cos(a)} y1={y + r0 * Math.sin(a)} x2={x + r1 * Math.cos(a)} y2={y + r1 * Math.sin(a)} stroke={cor} strokeWidth={11} strokeLinecap="round" />
      <circle cx={x + r1 * Math.cos(a)} cy={y + r1 * Math.sin(a) + age * 0.8} r={9} fill="#fff" /></g>);
  })}</g>);
};
/** fogos em loop: lista [[x, y, cor], ...] estourando um atrás do outro */
export const FogosLoop = ({f, lista, periodo = 38, r = 240}) => (<g>{lista.map(([x, y, cor], i) => <Fogos key={i} f={((f + i * 11) % periodo)} x={x} y={y} de={0} cor={cor} r={r} />)}</g>);

export const Estrela = ({x, y, r = 70, s = 1, brilho = 0.8, cor = '#ffd640'}) => {
  if (s <= 0.01) return null;
  const pts = Array.from({length: 10}, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 === 0 ? r : r * 0.45; return `${x + rr * Math.cos(a)},${y + rr * Math.sin(a)}`; }).join(' ');
  return (<g transform={`translate(${x},${y}) scale(${s}) translate(${-x},${-y})`}>
    <circle cx={x} cy={y} r={r * 1.6} fill="url(#kBrilho)" opacity={brilho} />
    <polygon points={pts} fill={cor} stroke={INK} strokeWidth={8} strokeLinejoin="round" /></g>);
};

/** taça GENÉRICA dourada (não é a taça real de nenhum torneio). (x, y) = centro; h = altura */
export const Trofeu = ({x, y, h = 400, rot = 0, s = 1}) => {
  const k = (h / 330) * s; if (k <= 0.01) return null;
  return (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${k})`}>
    <path d="M-60,110 L60,110 L80,160 L-80,160 Z" fill="#5b3a22" stroke={INK} strokeWidth={8} />
    <path d="M-25,20 L25,20 L35,110 L-35,110 Z" fill="#e8b93c" stroke={INK} strokeWidth={8} />
    <path d="M-110,-160 C-110,0 110,0 110,-160 Z" fill="#f2c94c" stroke={INK} strokeWidth={9} />
    <path d="M-108,-130 C-170,-130 -170,-30 -80,-30" fill="none" stroke={INK} strokeWidth={26} /><path d="M-108,-130 C-170,-130 -170,-30 -80,-30" fill="none" stroke="#f2c94c" strokeWidth={14} />
    <path d="M108,-130 C170,-130 170,-30 80,-30" fill="none" stroke={INK} strokeWidth={26} /><path d="M108,-130 C170,-130 170,-30 80,-30" fill="none" stroke="#f2c94c" strokeWidth={14} />
    <ellipse cx={0} cy={-160} rx={110} ry={22} fill="#f7dc7a" stroke={INK} strokeWidth={8} />
    <path d="M-60,-130 C-62,-70 -40,-40 -20,-30" fill="none" stroke="#fff8d2" strokeWidth={12} strokeLinecap="round" /></g>);
};

/** bandeira lisa em listras (sem escudo), balançando. (x, y) = topo do mastro */
export const Bandeira = ({f, x, y, cores = ['#1b7a42', '#ffffff', '#1b7a42'], s = 1, seed = 0, mastro = 640}) => {
  const top = [], bot = [];
  for (let i = 0; i <= 12; i++) { const t = i / 12, wv = 26 * t * Math.sin(f * 0.3 + t * 5 + seed); top.push([x + t * 330 * s, y + wv]); bot.push([x + t * 330 * s, y + 210 * s + wv]); }
  const n = cores.length;
  return (<g>
    <line x1={x} y1={y - 10} x2={x} y2={y + mastro * s} stroke="#6e4a2c" strokeWidth={16} strokeLinecap="round" />
    {cores.map((c, k) => { const a = top.map(([px, py]) => `${px},${py + (210 * s * k) / n}`); const b = top.map(([px, py]) => `${px},${py + (210 * s * (k + 1)) / n}`).reverse(); return <polygon key={k} points={[...a, ...b].join(' ')} fill={c} />; })}
    <polygon points={[...top, ...bot.slice().reverse()].map((p) => p.join(',')).join(' ')} fill="none" stroke={INK} strokeWidth={8} /></g>);
};

export const Brilho = ({x, y, r = 40, cor = '#fff6c0'}) => {
  if (r <= 1) return null;
  return (<g><circle cx={x} cy={y} r={r * 1.6} fill="url(#kBrilho)" opacity={0.7} />
    <path d={`M${x},${y - r} L${x + r * 0.22},${y - r * 0.22} L${x + r},${y} L${x + r * 0.22},${y + r * 0.22} L${x},${y + r} L${x - r * 0.22},${y + r * 0.22} L${x - r},${y} L${x - r * 0.22},${y - r * 0.22} Z`} fill={cor} /></g>);
};

/** poeira dourada / partículas que sobem e espalham a partir de de (dura ~70 quadros) */
export const Poeira = ({f, x, y, de = 0, r = 260, n = 26, cor = '#ffd65a', seed = 3}) => {
  const age = f - de; if (age < 0 || age > 70) return null;
  return (<g>{Array.from({length: n}, (_, k) => {
    const a = rnd(`${seed}a${k}`) * 2 * Math.PI, sp = 0.4 + 0.6 * rnd(`${seed}s${k}`);
    const rr = r * sp * easeOut(age / 40), px = x + rr * Math.cos(a), py = y + rr * Math.sin(a) - age * 3 * sp, al = clamp(1 - age / 70), s_ = [8, 11, 14][k % 3];
    return k % 4 === 0 ? <Brilho key={k} x={px} y={py} r={26 * al * sp} /> : <circle key={k} cx={px} cy={py} r={s_} fill={cor} opacity={al} />;
  })}</g>);
};

/** nuvenzinha de poeira ao surgir/cair (6-12 quadros) */
export const Pufe = ({f, x, y, de, r = 120}) => {
  const age = f - de; if (age < 0 || age > 14) return null;
  const k = easeOut(age / 14);
  return (<g opacity={1 - k}>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={x + Math.cos(i * 1.3) * r * k} cy={y - Math.abs(Math.sin(i * 1.3)) * r * 0.5 * k} r={r * 0.35 * (0.6 + k)} fill="#e9e2d6" stroke={INK} strokeWidth={5} />)}</g>);
};

/** bola de futebol (gira com f) */
export const Bola = ({x, y, r = 40, f = 0}) => {
  const rot = f * 25;
  return (<g transform={`translate(${x},${y}) rotate(${rot})`}>
    <circle r={r} fill="#ffffff" stroke={INK} strokeWidth={Math.max(3, r * 0.1)} />
    <polygon points={[0, 1, 2, 3, 4].map((i) => `${r * 0.38 * Math.cos(i * 1.2566 - 1.57)},${r * 0.38 * Math.sin(i * 1.2566 - 1.57)}`).join(' ')} fill="#2a2330" />
    {[0, 1, 2, 3, 4].map((i) => { const a = i * 1.2566 - 1.57 + 0.63; return <circle key={i} cx={r * 0.86 * Math.cos(a)} cy={r * 0.86 * Math.sin(a)} r={r * 0.2} fill="#2a2330" />; })}
  </g>);
};
/** raio da bola proporcional à altura do jogador perto dela */
export const raioBola = (h) => h * 0.055;

/** bola em voo de (x0,y0) a (x1,y1) entre de e de+duracao, com arco e rastro */
export const BolaVoo = ({f, de, duracao = 10, x0, y0, x1, y1, r0, r1, arco = 120}) => {
  const t = ramp(f, de, de + duracao);
  const pos = (t) => [lerp(x0, x1, t), lerp(y0, y1, t) - arco * Math.sin(t * Math.PI), lerp(r0, r1, t)];
  const [x, y, r] = pos(t);
  return (<g>{t > 0 && t < 1 && [6, 5, 4, 3, 2, 1].map((k) => { const [px, py, pr] = pos(Math.max(0, t - k * 0.06)); return <circle key={k} cx={px} cy={py} r={pr * 1.05} fill="#fffff0" opacity={0.45 * (1 - k / 7)} />; })}
    <Bola x={x} y={y} r={r} f={f} /></g>);
};

export const LinhasVel = ({f, x, y, h, dir = -1, n = 6}) => (<g>{Array.from({length: n}, (_, i) => {
  const s = Math.floor(f / 2); const r1 = rnd(`lv${s}-${i}`), r2 = rnd(`lw${s}-${i}`), r3 = rnd(`lx${s}-${i}`);
  const yy = y - h * (0.2 + 0.6 * r1), L = h * (0.3 + 0.4 * r2), x0 = x + dir * h * (0.3 + 0.2 * r3);
  return <line key={i} x1={x0} y1={yy} x2={x0 + dir * L} y2={yy} stroke="#fff" strokeOpacity={0.7} strokeWidth={Math.max(4, h * 0.012)} strokeLinecap="round" />;
})}</g>);

/** estrela de impacto (atrás de GOL!, números) */
export const Explosao = ({f, x, y, de, r = 330, cor = '#ffd640'}) => {
  if (f < de) return null;
  const s = back(ramp(f, de, de + 8)), rot = (f - de) * 1.5;
  const pts = Array.from({length: 32}, (_, i) => { const a = (Math.PI * i) / 16, rr = i % 2 === 0 ? r : r * 0.62; return `${rr * Math.cos(a)},${rr * Math.sin(a)}`; }).join(' ');
  return <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><polygon points={pts} fill={cor} stroke={INK} strokeWidth={10} strokeLinejoin="round" /></g>;
};

/** holofote: escurece tudo menos um círculo (k 0..1) */
export const Foco = ({x, y, r, k = 1}) => {
  if (k <= 0.02) return null;
  return (<g><defs><radialGradient id={`foco${Math.round(x)}${Math.round(y)}`} cx={x} cy={y} r={r * 1.5} gradientUnits="userSpaceOnUse">
    <stop offset="0.55" stopColor="#080614" stopOpacity="0" /><stop offset="1" stopColor="#080614" stopOpacity={0.6 * k} /></radialGradient></defs>
    <rect x={-500} y={-500} width={3300} height={3300} fill={`url(#foco${Math.round(x)}${Math.round(y)})`} /></g>);
};

/** texto de efeito NO PALCO (escala com a câmera): pula na tela a partir de de. */
export const TextoPalco = ({f, t, x, y, de = 0, size = 150, rot = -3, cor = '#ffffff', contorno = INK, fonte = 'Archivo'}) => {
  if (f < de) return null;
  const s = back(ramp(f, de, de + 8));
  return (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <text x={0} y={size * 0.08} textAnchor="middle" dominantBaseline="middle" fontFamily={fonte} fontSize={size} fill={INK} stroke={INK} strokeWidth={size * 0.2} strokeLinejoin="round" transform={`translate(${size * 0.04},${size * 0.06})`}>{t}</text>
    <text x={0} y={size * 0.08} textAnchor="middle" dominantBaseline="middle" fontFamily={fonte} fontSize={size} fill={cor} stroke={contorno} strokeWidth={size * 0.13} strokeLinejoin="round" paintOrder="stroke">{t}</text>
  </g>);
};

/** balão de pensamento/fala no palco */
export const BalaoPalco = ({x, y, w = 520, h = 220, s = 1, children}) => (s <= 0.02 ? null :
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={60} fill="#fff" stroke={INK} strokeWidth={9} />
    <path d={`M${-w * 0.15},${h / 2 - 4} L${-w * 0.28},${h / 2 + 70} L${-w * 0.02},${h / 2 - 4}`} fill="#fff" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <rect x={-w * 0.15 + 4} y={h / 2 - 12} width={w * 0.13} height={14} fill="#fff" />
    {children}
  </g>);
