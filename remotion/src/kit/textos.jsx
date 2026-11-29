// Textos na TELA (coordenadas da saída: 1080x1920 no vertical, 1920x1080 no horizontal). Palavras entre *asteriscos* ficam amarelas.
import React from 'react';
import {useVideoConfig} from 'remotion';
import {INK, back, ramp, clamp, normaliza, T} from './base';
import {Bola} from './efeitos';

export const AMARELO = '#ffd640';
const Palavras = ({t, cor}) => t.split(' ').map((w, i) => {
  const am = w.startsWith('*'); const ww = w.replace(/\*/g, '');
  return <span key={i} style={{color: am ? AMARELO : cor}}>{ww}{' '}</span>;
});
const estilo = (size, cor, fonte = 'Archivo') => ({fontFamily: fonte, fontSize: size, color: cor, lineHeight: 1.12, WebkitTextStroke: `${Math.max(4, size * 0.11)}px ${INK}`,
  paintOrder: 'stroke fill', textShadow: `${size * 0.05}px ${size * 0.07}px 0 ${INK}`, letterSpacing: 1});

/** texto grande que pula na tela. linhas = ['PALMEIRAS É', '*TETRA* DA AMÉRICA']; y = topo (px da saída); de = quadro de entrada */
export const Texto = ({f, linhas, y = 220, size = 110, de = 0, cor = '#ffffff', fonte = 'Archivo', rot = 0, x = null, alinha = 'center', stagger = 5, maxw = null}) => {
  if (T.noCta) return null; // no cartão final, só o cartão aparece
  const {width} = useVideoConfig();
  if (f < de) return null;
  const mw = maxw || width - 70;
  return (<div style={{position: 'absolute', left: x === null ? 0 : x, right: x === null ? 0 : undefined, top: y, width: x === null ? undefined : mw, textAlign: alinha, transform: `rotate(${rot}deg)`}}>
    {linhas.map((l, i) => { const s = f < de + i * stagger ? 0 : back(ramp(f, de + i * stagger, de + i * stagger + 8));
      const len = l.replace(/\*/g, '').length, sz = Math.min(size, (mw / (len * 0.68)));
      return s > 0.02 ? <div key={i} style={{...estilo(sz, cor, fonte), transform: `scale(${s})`, transformOrigin: alinha === 'center' ? 'center' : 'left center', whiteSpace: 'nowrap'}}><Palavras t={l} cor={cor} /></div> : <div key={i} style={{height: sz * 1.12}} />; })}
  </div>);
};

/** etiqueta (fundo creme, texto colorido, levemente torta). x,y = centro */
export const Selo = ({f, t, x = null, y = 330, de = 0, size = 62, cor = '#e0583a', rot = -4, fundo = '#fff6e2'}) => {
  if (T.noCta) return null; // no cartão final, só o cartão aparece
  const {width} = useVideoConfig();
  if (f < de) return null;
  const s = back(ramp(f, de, de + 7));
  return (<div style={{position: 'absolute', left: (x === null ? width / 2 : x), top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`,
    background: fundo, border: `8px solid ${INK}`, borderRadius: 26, padding: `${size * 0.12}px ${size * 0.55}px`, fontFamily: 'Anton', fontSize: size, color: cor, whiteSpace: 'nowrap', boxShadow: `6px 8px 0 ${INK}`}}>{t}</div>);
};

/** faixa escura com texto grande no meio (MORAL da fábula / frase final) */
export const Moral = ({f, linhas, de = 0, size = 92}) => {
  if (T.noCta) return null; // no cartão final, só o cartão aparece
  const {width, height} = useVideoConfig();
  if (f < de) return null; const k = clamp((f - de) / 8);
  const hor = width > height; const hh = linhas.length * size * 1.18 + 120;
  return (<div style={{position: 'absolute', left: hor ? 260 : 40, right: hor ? 260 : 40, top: height * (hor ? 0.42 : 0.36) - hh / 2, height: hh, background: `rgba(30,20,34,${0.78 * k})`, borderRadius: 40,
    display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', opacity: k}}>
    {linhas.map((l, i) => <div key={i} style={{...estilo(size, '#fff'), transform: `scale(${back(ramp(f, de + i * 4, de + i * 4 + 8))})`}}><Palavras t={l} cor="#fff" /></div>)}
  </div>);
};

/** balão de fala (texto vermelho) em coordenadas da saída */
export const Balao = ({f, t, x, y, de = 0, size = 56, cor = '#c8322a', maxw = 860}) => {
  if (T.noCta) return null; // no cartão final, só o cartão aparece
  if (f < de) return null; const s = back(ramp(f, de, de + 6));
  return (<div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, maxWidth: maxw, background: '#fff', border: `8px solid ${INK}`, borderRadius: 40,
    padding: '24px 40px', fontFamily: 'Archivo', fontSize: size, color: cor, textAlign: 'center', lineHeight: 1.15}}>
    {t}<div style={{position: 'absolute', left: '28%', bottom: -52, width: 0, height: 0, borderLeft: '26px solid transparent', borderRight: '26px solid transparent', borderTop: `52px solid ${INK}`}} />
  </div>);
};

// ---------------------------------------------------------------- legenda
/** estilo 'frase' (futebol: a frase inteira, palavra atual em amarelo) ou 'palavra' (fábula: 1 palavra grande, CHAVES em amarelo) */
export const Legenda = ({grupo, lf, estilo: est = 'frase'}) => {
  const {width, height} = useVideoConfig();
  const hor = width > height;
  if (!grupo || lf < grupo[0][1] - 2) return null;
  if (est === 'palavra') {
    const cur = grupo.filter(([, t]) => lf >= t - 1); if (!cur.length) return null;
    const [w, t0] = cur[cur.length - 1]; const pal = w.replace(/[.,:;!?…"']/g, '').toUpperCase(); if (!pal) return null;
    const age = lf - t0, size = (hor ? 70 : 84) * (1 + 0.12 * (1 - clamp(age / 4)));
    const am = (T.tempos.chaves || []).includes(normaliza(w));
    return (<div style={{position: 'absolute', left: 0, right: 0, top: hor ? 915 : 1490, textAlign: 'center', ...estilo(size, am ? AMARELO : '#fff')}}>{pal}</div>);
  }
  const shown = grupo.filter(([, t]) => lf >= t - 1).length;
  return (<div style={{position: 'absolute', left: 40, right: 40, bottom: hor ? 70 : 250, textAlign: 'center', fontFamily: 'DejaVu', fontSize: hor ? 56 : 68, lineHeight: 1.3}}>
    {grupo.map(([w], i) => { const cur = i === shown - 1; const age = cur ? lf - (grupo[i][1] - 1) : 9;
      return <span key={i} style={{color: cur ? AMARELO : '#fff', opacity: i < shown ? 1 : 0, WebkitTextStroke: `9px ${INK}`, paintOrder: 'stroke fill', display: 'inline-block',
        transform: `translateY(${cur ? -10 * (1 - clamp(age / 4)) : 0}px)`, marginRight: '0.28em'}}>{w}</span>; })}
  </div>);
};

/** etiqueta fixa no topo (SELO = 'LIBERTADORES · FINAL'). cores = [fundo, texto] */
export const SeloTopo = ({t, cores = ['#16603a', '#ffffff']}) => {
  if (!t) return null;
  return (<div style={{position: 'absolute', top: 92, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
    <div style={{background: cores[0], color: cores[1], fontFamily: 'DejaVu', fontSize: 38, padding: '8px 30px', borderRadius: 40, border: `5px solid ${INK}`, maxWidth: 980, whiteSpace: 'nowrap', overflow: 'hidden'}}>{t}</div>
  </div>);
};

// ---------------------------------------------------------------- cartões finais (cl = quadro desde o começo do cartão)
/** Anima Futebol: cartão verde com a pergunta (CTA_TEXTO) e a pílula "COMENTA <CTA_PALAVRA>" */
export const CtaFutebol = ({cl, texto, palavra}) => {
  const {width, height} = useVideoConfig();
  const pa = back(ramp(cl, 0, 9)), s2 = back(ramp(cl, 8, 16));
  const tx = `COMENTA ${String(palavra || 'AQUI').toUpperCase()}`;
  return (<div style={{position: 'absolute', inset: 0, background: `rgba(0,0,0,${0.55 * clamp(cl / 8)})`}}>
    {pa > 0.05 && <div style={{position: 'absolute', left: width / 2 - 450, top: (height > width ? 760 : 540) - 280, width: 900, height: 560, transform: `scale(${pa})`, background: 'rgba(22,92,52,.96)',
      border: `10px solid ${INK}`, borderRadius: 56, boxShadow: `inset 0 0 0 10px #ffd640`, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <svg width={150} height={150} style={{marginTop: 30}} viewBox="-80 -80 160 160"><Bola x={0} y={0} r={68} f={cl * 0.5} /></svg>
      <div style={{...estilo(Math.min(104, 840 / (texto.length * 0.62)), '#fff'), marginTop: 10, whiteSpace: 'nowrap'}}>{texto}</div>
      {s2 > 0.05 && <div style={{marginTop: 26, transform: `scale(${s2})`, background: '#ffd640', border: `7px solid ${INK}`, borderRadius: 60, padding: '14px 46px', fontFamily: 'DejaVu',
        fontSize: Math.min(60, 560 / (tx.length * 0.6)), color: INK, whiteSpace: 'nowrap'}}>{tx}</div>}
    </div>}
  </div>);
};

/** Curiosidades/fábula: cartão creme com o pedido de compartilhar e coração */
export const CtaFabula = ({cl, texto}) => {
  const {width, height} = useVideoConfig();
  const s = back(ramp(cl, 0, 8)); if (s < 0.02) return null;
  return (<div style={{position: 'absolute', left: width / 2, top: height * (height > width ? 0.3 : 0.38), transform: `translate(-50%,-50%) scale(${s})`, background: 'rgba(255,246,226,.96)',
    border: `9px solid ${INK}`, borderRadius: 40, padding: '30px 60px 20px', textAlign: 'center', minWidth: 700}}>
    <div style={{fontFamily: 'Anton', fontSize: Math.min(104, 900 / (texto.length * 0.5)), color: '#e0463a', whiteSpace: 'nowrap'}}>{texto}</div>
    <svg width={120} height={100} viewBox="-60 -50 120 100"><path d="M0,40 C-80,-10 -50,-60 0,-25 C50,-60 80,-10 0,40 Z" fill="#e0463a" stroke={INK} strokeWidth={6} /></svg>
  </div>);
};
