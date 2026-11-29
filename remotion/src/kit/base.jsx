// Base do kit Remotion (29/11/2026): tempo da voz, câmera (Palco), luz, matemática e fontes.
// Palco: TODA cena desenha num palco SVG de 2208 x 2208 (chão de interiores em y≈1560, rua/campo com pés em y≈1780-1900).
// A câmera escolhe o pedaço: no vertical (1080x1920) zoom 1 mostra 1242 x 2208; no horizontal (1920x1080) zoom 1 mostra 2208 x 1242.
import React from 'react';
import {useVideoConfig, staticFile, delayRender, continueRender, random as rrandom, Easing} from 'remotion';

export const INK = '#241726';
export const PW = 2208, PH = 2208;
export const FPS = 30;

// ---------------------------------------------------------------- matemática
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ramp = (f, a, b) => (b === a ? (f >= a ? 1 : 0) : clamp((f - a) / (b - a)));
export const smooth = (t) => t * t * (3 - 2 * t);
export const easeOut = (t) => 1 - Math.pow(1 - t, 3);
export const back = (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
/** entra com pulo (0 -> 1 com sobra) entre f0 e f0+dur */
export const pop = (f, f0, dur = 8) => (f < f0 ? 0 : back(ramp(f, f0, f0 + dur)));
/** 0->1 rápido, segura dur quadros, solta */
export const pulse = (f, f0, dur = 26) => clamp((f - f0) / 4) * (1 - clamp((f - f0 - dur) / 6));
/** tremida de impacto de 7 quadros (use em cy e roll) */
export const kick = (f, f0, amp = 1) => { const d = f - f0; return d >= 0 && d < 7 ? (d % 2 ? 1 : -1) * (1 - d / 7) * amp : 0; };
/** mola amortecida 0->1 (parecida com spring do Remotion, sem precisar de fps) */
export const mola = (f, f0, rigidez = 0.28, amort = 0.16) => {
  const t = f - f0; if (t <= 0) return 0;
  return 1 - Math.exp(-amort * t) * Math.cos(rigidez * t);
};
export const rnd = (seed) => rrandom(String(seed));
export const ondula = (f, vel = 0.1, fase = 0) => Math.sin(f * vel + fase);
export {Easing};

// ---------------------------------------------------------------- tempo da voz (preenchido pelo motor a cada quadro)
export const T = {tempos: null, hor: false, noCta: false};
const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
export const normaliza = norm;

/** quadro LOCAL (na cena si) em que a narração começa a palavra `palavra` (acento tanto faz). nth = qual ocorrência (0, 1...). */
export const wt = (si, palavra, nth = 0) => {
  const ws = T.tempos.palavras[si] || [];
  const hits = ws.filter((w) => norm(w.w) === norm(palavra));
  if (!hits.length) throw new Error(`palavra '${palavra}' não está na fala da cena ${si}: ${ws.map((w) => w.w).join(' ')}`);
  return hits[Math.min(nth, hits.length - 1)].f;
};
/** duração (quadros) da cena si */
export const dur = (si) => { const [a, b] = T.tempos.SC[si]; return b - a; };
/** abertura da boca (0..1) de quem fala na cena si, pelo tempo de cada palavra; de/ate = 1ª e última palavra da fala do personagem */
export const boca = (si, f, de = null, ate = null) => {
  const ws = T.tempos.palavras[si] || [];
  let i0 = 0, i1 = ws.length - 1;
  if (de) { const k = ws.findIndex((w) => norm(w.w) === norm(de)); if (k >= 0) i0 = k; }
  if (ate) { for (let k = ws.length - 1; k >= 0; k--) if (norm(ws[k].w) === norm(ate)) { i1 = k; break; } }
  for (const w of ws.slice(i0, i1 + 1)) {
    if (f >= w.f - 1 && f <= w.f + w.d) return Math.round((0.35 + 0.65 * Math.abs(Math.sin(f * 0.45))) * 4) / 4;
  }
  return 0;
};

// ---------------------------------------------------------------- câmera / palco
export const useHorizontal = () => { const {width, height} = useVideoConfig(); return width > height; };
/** escolhe valor pelo formato da saída: V(valor_no_vertical, valor_no_horizontal) */
export const V = (v, h, hor = T.hor) => (hor ? h : v);

const LUZES = {
  vivo: {f: 'saturate(1.12) contrast(1.02)', vig: 0.18},
  day: {f: 'saturate(1.12) contrast(1.02)', vig: 0.18},
  dia: {f: 'saturate(1.12) contrast(1.02)', vig: 0.18},
  tarde: {f: 'sepia(0.12) saturate(1.15) brightness(1.02)', vig: 0.26, tint: 'rgba(255,150,70,0.10)'},
  golden: {f: 'sepia(0.12) saturate(1.15) brightness(1.02)', vig: 0.26, tint: 'rgba(255,150,70,0.10)'},
  dusk: {f: 'saturate(1.05) brightness(0.92)', vig: 0.34, tint: 'rgba(40,60,140,0.12)'},
  noite: {f: 'saturate(0.92) brightness(0.86)', vig: 0.42, tint: 'rgba(30,40,120,0.16)'},
  noite_fab: {f: 'saturate(0.92) brightness(0.9)', vig: 0.4, tint: 'rgba(40,50,140,0.14)'},
  sombrio: {f: 'saturate(0.7) brightness(0.85)', vig: 0.5, tint: 'rgba(20,30,40,0.2)'},
  frio: {f: 'saturate(0.8) brightness(0.98) hue-rotate(-6deg)', vig: 0.3, tint: 'rgba(120,170,220,0.12)'},
  sepia: {f: 'sepia(0.85) saturate(0.9) brightness(1.02)', vig: 0.35},
};

/**
 * <Palco cam={[cx, cy, zv, zh, roll]} luz="vivo" desfoque={0}> ...SVG no palco 2208x2208... </Palco>
 * zv = zoom no vertical (1 = 1242 de largura), zh = zoom no horizontal (1 = 2208 de largura; padrão max(1, zv*.85)), roll em graus.
 */
export const Palco = ({cam = [1104, 1104, 1], luz = 'vivo', desfoque = 0, flash = 0, children, extra = null}) => {
  const {width, height} = useVideoConfig();
  const hor = width > height;
  let [cx, cy, zv, zh, roll = 0] = cam;
  if (zh === undefined || zh === null) zh = Math.max(1, zv * 0.85);
  const z = hor ? zh : zv;
  const A = height / width;
  let vw = hor ? PW / z : 1242 / z; vw = Math.min(vw, PW, PH / A);
  const vh = vw * A;
  const pad = 1 + Math.abs(roll) * 0.065;
  cx = clamp(cx, (vw * pad) / 2, PW - (vw * pad) / 2); cy = clamp(cy, (vh * pad) / 2, PH - (vh * pad) / 2);
  const L = LUZES[luz] || LUZES.vivo;
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', filter: `${L.f}${desfoque ? ` blur(${desfoque}px)` : ''}`}}>
      <svg viewBox={`${cx - vw / 2} ${cy - vh / 2} ${vw} ${vh}`} width={width} height={height} style={{position: 'absolute', inset: 0,
        transform: roll ? `rotate(${roll}deg) scale(${pad})` : undefined}} preserveAspectRatio="xMidYMid slice">
        <Defs />
        {children}
      </svg>
      {L.tint && <div style={{position: 'absolute', inset: 0, background: L.tint, mixBlendMode: 'multiply'}} />}
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(10,6,20,${L.vig}) 100%)`}} />
      {flash > 0 && <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: flash}} />}
      {extra}
    </div>
  );
};

/** câmera de close (rosto grande): zoom rápido que entra e segue respirando */
export const camClose = (f, z0 = 1.15, z1 = 1.0, f0 = 0, d = 10) => lerp(z0, z1, easeOut(ramp(f, f0, f0 + d))) * (1 + 0.0012 * Math.max(0, f - f0));

export const Defs = () => (
  <defs>
    <radialGradient id="kBrilho"><stop offset="0" stopColor="#fff6c0" stopOpacity="1" /><stop offset="1" stopColor="#fff6c0" stopOpacity="0" /></radialGradient>
    <radialGradient id="kRefletor"><stop offset="0" stopColor="#ffffff" stopOpacity=".95" /><stop offset=".35" stopColor="#dfe9ff" stopOpacity=".5" /><stop offset="1" stopColor="#dfe9ff" stopOpacity="0" /></radialGradient>
    <radialGradient id="kSombra"><stop offset="0" stopColor="#140a1e" stopOpacity=".35" /><stop offset="1" stopColor="#140a1e" stopOpacity="0" /></radialGradient>
    <radialGradient id="kLuzAmarela"><stop offset="0" stopColor="#ffe9a0" stopOpacity=".55" /><stop offset="1" stopColor="#ffe9a0" stopOpacity="0" /></radialGradient>
    <filter id="kBlur8"><feGaussianBlur stdDeviation="8" /></filter>
    <filter id="kBlur20"><feGaussianBlur stdDeviation="20" /></filter>
  </defs>
);

// ---------------------------------------------------------------- fontes (carregadas antes do 1º quadro)
let fontesOk = false;
export const useFontes = () => {
  if (fontesOk || typeof document === 'undefined') return;
  fontesOk = true;
  const h = delayRender('fontes');
  const lista = [['Archivo', 'ArchivoBlack.ttf'], ['Anton', 'Anton.ttf'], ['DejaVu', 'DejaVuSans-Bold.ttf'], ['Comic', 'ComicRelief.ttf']];
  Promise.all(lista.map(([n, a]) => new FontFace(n, `url(${staticFile('fonts/' + a)})`).load().then((ff) => document.fonts.add(ff))))
    .then(() => continueRender(h)).catch(() => continueRender(h));
};

/** cor hex -> escurece/clareia (k<1 escurece) */
export const mul = (hex, k) => {
  const n = parseInt(hex.replace('#', ''), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(clamp(v * k, 0, 255)));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
};
