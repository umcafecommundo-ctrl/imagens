// Fábula "A chuva de penas" (06/12/2026) — original, 1ª com as MUDANÇAS DE 05/12 (Lipe no começo, reviravolta no fim, planos de até 5 s).
// Nesta cidade, toda vez que alguém pensa em você, cai uma pena na sua cabeça. As penas do Lipe eram todas da vó Cida.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, Cozinha, Quarto, Escola, Patio, SalaAula, CarteirasFrente, CARTEIRAS, Rua, Quintal,
  Relogio, Cachorro, Brilho, Poeira, Pufe, TextoPalco, LinhasVel, LIPE, LIPE_PIJAMA, MAE, VO, GENTE, KID, ADU, INK, wt, boca, dur, V, lerp, ramp,
  smooth, easeOut, pop, kick, pulse, camClose, clamp, rnd} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const ri = (f, on, k = 0.7) => (on ? 0.5 + 0.5 * Math.abs(Math.sin(f * k)) : 0);
const zoom = (f, z) => z * (1 + 0.0015 * f);
const PADEIRO = {...GENTE[2], roupa: '#fff6e2'};
const PROF = GENTE[1];

// ---------------------------------------------------------------- penas
const CORP = ['#fff6e2', '#ffe9a0', '#f7c6d6', '#cfe6f7', '#ffffff', '#ffd9a0'];
export const Pena = ({x, y, s = 1, rot = 0, cor = '#fff6e2'}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M0,-95 Q52,-45 22,55 Q10,80 0,92 Q-10,80 -22,55 Q-52,-45 0,-95 Z" fill={cor} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <path d="M-8,-20 L-28,-38 M8,0 L30,-16 M-6,25 L-26,10" stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={0.5} />
  <line x1={0} y1={-80} x2={0} y2={120} stroke={INK} strokeWidth={5} strokeLinecap="round" />
</g>);

/** chuva de penas caindo e se acumulando no chão (chao) */
const Chuva = ({f, de = 0, x = 1104, larg = 1200, topo = -200, chao = 1800, n = 30, seed = 'c', vel = 9, s = 1, espalha = 40}) => {
  const t = f - de; if (t < 0) return null;
  return (<g>{Array.from({length: n}, (_, i) => {
    const r1 = rnd(`${seed}x${i}`), r2 = rnd(`${seed}d${i}`), r3 = rnd(`${seed}v${i}`);
    const tt = t - r2 * espalha; if (tt < 0) return null;
    const alvo = chao - r3 * 60;
    const y = Math.min(alvo, topo - r1 * 200 + tt * vel * (0.8 + 0.4 * r3));
    const no = y >= alvo;
    const px = x - larg / 2 + r1 * larg + (no ? Math.sin(alvo * 0.01) * 40 : Math.sin(tt * 0.12 + i) * 50);
    const rot = no ? -70 + r2 * 140 : Math.sin(tt * 0.12 + i) * 35;
    return <Pena key={i} x={px} y={y} s={s * (0.8 + 0.4 * r2)} rot={rot} cor={CORP[i % CORP.length]} />;
  })}</g>);
};

/** monte de penas parado (na cabeça ou no chão) */
const Pilha = ({x, y, n = 8, w = 160, seed = 'p', s = 1}) => (<g>{Array.from({length: n}, (_, i) => {
  const r1 = rnd(`${seed}a${i}`), r2 = rnd(`${seed}b${i}`);
  return <Pena key={i} x={x - w / 2 + r1 * w} y={y - r2 * w * 0.35} s={s * (0.7 + 0.4 * r2)} rot={-80 + 160 * r1} cor={CORP[i % CORP.length]} />;
})}</g>);

/** estouro de penas (sai do centro e cai devagar) */
const Estouro = ({f, de, x, y, n = 26, r = 600, seed = 'e', s = 1}) => {
  const t = f - de; if (t < 0) return null;
  return (<g>{Array.from({length: n}, (_, i) => {
    const a = rnd(`${seed}a${i}`) * 2 * Math.PI, sp = 0.4 + 0.6 * rnd(`${seed}s${i}`);
    const rr = r * sp * easeOut(Math.min(1, t / 18));
    const px = x + rr * Math.cos(a) + Math.sin(t * 0.1 + i) * 30, py = y + rr * Math.sin(a) * 0.7 + Math.max(0, t - 14) * 3;
    return <Pena key={i} x={px} y={py} s={s * (0.7 + 0.5 * sp)} rot={t * 4 * (i % 2 ? 1 : -1) + i * 30} cor={CORP[i % CORP.length]} />;
  })}</g>);
};

/** penas na tela (coordenadas da saída), por cima de um Close */
const PenasTela = ({f, de = 0, n = 10, seed = 't', y1 = 760, chuva = true, x0 = 140, x1 = 940}) => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
    {chuva ? <Chuva f={f} de={de} x={(x0 + x1) / 2} larg={x1 - x0} topo={-120} chao={y1} n={n} seed={seed} vel={14} s={0.75} espalha={25} />
      : <Pilha x={(x0 + x1) / 2} y={y1} n={n} w={x1 - x0} seed={seed} s={0.75} />}
  </svg>);

// ---------------------------------------------------------------- objetos
const CasaVo = ({x = 1104, penas = 0}) => (<g>
  <rect x={x - 560} y={820} width={1120} height={980} fill="#ffd56a" stroke={INK} strokeWidth={10} />
  <path d={`M${x - 660},840 L${x},380 L${x + 660},840 Z`} fill="#d9563a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  {Array.from({length: 5}, (_, i) => <path key={i} d={`M${x - 560 + i * 60},${770 - i * 70} L${x + 560 - i * 60},${770 - i * 70}`} stroke="#b8442c" strokeWidth={8} />)}
  <rect x={x - 450} y={1000} width={340} height={320} fill="#7ec8f0" stroke={INK} strokeWidth={9} />
  <line x1={x - 280} y1={1000} x2={x - 280} y2={1320} stroke={INK} strokeWidth={7} /><line x1={x - 450} y1={1160} x2={x - 110} y2={1160} stroke={INK} strokeWidth={7} />
  <rect x={x - 470} y={980} width={380} height={40} fill="#3f86d8" stroke={INK} strokeWidth={7} />
  <rect x={x + 80} y={1100} width={300} height={700} fill="#3f86d8" stroke={INK} strokeWidth={10} />
  <circle cx={x + 330} cy={1460} r={20} fill="#ffd640" stroke={INK} strokeWidth={6} />
  {[x - 520, x - 380, x - 240].map((px, i) => <circle key={i} cx={px} cy={1760} r={50} fill={['#e0463a', '#f2a0b8', '#ffd640'][i]} stroke={INK} strokeWidth={7} />)}
  {penas > 0 && <Pilha x={x} y={700} n={Math.round(18 * penas)} w={1000} seed="tel" s={1.3} />}
</g>);

const Saco = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M-150,0 Q-190,-200 -90,-300 L90,-300 Q190,-200 150,0 Z" fill="#f4f1ea" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <path d="M-90,-300 L-60,-340 L60,-340 L90,-300" fill="#f4f1ea" stroke={INK} strokeWidth={9} />
  <path d="M-80,-300 L80,-300" stroke="#e0463a" strokeWidth={14} strokeLinecap="round" />
  <Pena x={-30} y={-380} s={0.8} rot={-20} cor="#ffe9a0" /><Pena x={40} y={-390} s={0.8} rot={25} cor="#f7c6d6" />
</g>);

const Lixo = ({x, y = 1800, tampa = 0}) => (<g>
  <path d={`M${x - 170},${y - 420} L${x + 170},${y - 420} L${x + 140},${y} L${x - 140},${y} Z`} fill="#5aa36f" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  {[-70, 0, 70].map((d) => <line key={d} x1={x + d} y1={y - 380} x2={x + d * 0.85} y2={y - 40} stroke="#3e7a50" strokeWidth={10} />)}
  <g transform={`rotate(${-50 * tampa},${x - 190},${y - 430})`}><rect x={x - 195} y={y - 455} width={390} height={45} rx={14} fill="#4a8a5c" stroke={INK} strokeWidth={9} /></g>
</g>);

/** nuvem de pensamento com coração (no palco) */
const Pensa = ({x, y, s = 1, de = 0, f}) => (f < de ? null : <g transform={`translate(${x},${y}) scale(${s * pop(f, de)})`}>
  <circle cx={-110} cy={190} r={22} fill="#fff" stroke={INK} strokeWidth={6} /><circle cx={-70} cy={130} r={34} fill="#fff" stroke={INK} strokeWidth={6} />
  <ellipse cx={0} cy={0} rx={170} ry={120} fill="#fff" stroke={INK} strokeWidth={8} />
  <path d="M0,50 C-90,-10 -60,-80 0,-40 C60,-80 90,-10 0,50 Z" fill="#e0463a" stroke={INK} strokeWidth={6} transform={`scale(${1 + 0.08 * Math.sin(f * 0.3)})`} />
</g>);

/** cama do quarto da vó com cobertor de penas (cama: x 1150..2050, colchão y≈1300) */
const CamaVo = ({cob = 1, f = 0, brilha = 0}) => (<g>
  <rect x={1950} y={900} width={110} height={660} rx={20} fill="#8a5a32" stroke={INK} strokeWidth={9} />
  <rect x={1100} y={1300} width={940} height={180} fill="#f4f1ea" stroke={INK} strokeWidth={9} />
  <rect x={1100} y={1470} width={940} height={90} fill="#7e5430" stroke={INK} strokeWidth={9} />
  <rect x={1720} y={1210} width={220} height={100} rx={34} fill="#fff" stroke={INK} strokeWidth={8} />
  {cob > 0 && <g opacity={cob}>
    <path d="M1080,1270 Q1300,1180 1560,1250 Q1800,1180 1960,1290 L1990,1520 Q1560,1580 1080,1520 Z" fill="#fff6e2" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    {Array.from({length: 4}, (_, i) => Array.from({length: 7}, (_, j) => <rect key={`${i}-${j}`} x={1110 + j * 122} y={1280 + i * 58} width={118} height={54}
      fill={CORP[(i + j) % CORP.length]} opacity={0.85} />))}
    {Array.from({length: 7}, (_, j) => <Pena key={j} x={1170 + j * 122} y={1330 + (j % 3) * 50} s={0.55} rot={-60 + j * 20} cor={CORP[(j + 2) % CORP.length]} />)}
    {brilha > 0 && <Brilho x={1560} y={1260} r={60 * brilha * Math.abs(Math.sin(f * 0.15))} />}
  </g>}
</g>);

/** etiqueta costurada no cobertor (no palco) */
const Etiqueta = ({x, y, t, f, de, cor = '#4d79b3'}) => (f < de ? null : <g transform={`translate(${x},${y}) scale(${pop(f, de)}) rotate(-4)`}>
  <rect x={-150} y={-55} width={300} height={110} rx={18} fill="#fff" stroke={INK} strokeWidth={7} strokeDasharray="18 10" />
  <text x={0} y={22} textAnchor="middle" fontFamily="Anton" fontSize={64} fill={cor}>{t}</text>
</g>);

const Agulha = ({x, y, f}) => (<g transform={`translate(${x},${y + 20 * Math.sin(f * 0.5)})`}>
  <line x1={0} y1={-60} x2={0} y2={60} stroke="#cfd3e0" strokeWidth={10} strokeLinecap="round" />
  <path d="M0,-60 Q80,-120 160,-40" fill="none" stroke="#e0463a" strokeWidth={5} />
</g>);

const BoloFuba = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={0} rx={260} ry={60} fill="#fff" stroke={INK} strokeWidth={8} />
  <path d="M-200,-10 L-200,-150 Q0,-210 200,-150 L200,-10 Q0,40 -200,-10 Z" fill="#f2c24a" stroke={INK} strokeWidth={9} />
  <ellipse cx={0} cy={-160} rx={200} ry={48} fill="#f7d470" stroke={INK} strokeWidth={8} />
  <ellipse cx={0} cy={-165} rx={55} ry={16} fill="#fff" stroke={INK} strokeWidth={6} />
  {[0, 1, 2].map((k) => <path key={k} d={`M${-60 + k * 60},-260 q20,-30 0,-60`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />)}
</g>);

const Livro = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M0,0 L-220,-40 L-220,-260 L0,-220 Z" fill="#fff6e2" stroke={INK} strokeWidth={8} />
  <path d="M0,0 L220,-40 L220,-260 L0,-220 Z" fill="#fff6e2" stroke={INK} strokeWidth={8} />
  {[0, 1, 2, 3].map((k) => <g key={k}><line x1={-190} y1={-200 + k * 40} x2={-30} y2={-175 + k * 40} stroke="#9aa" strokeWidth={6} /><line x1={30} y1={-175 + k * 40} x2={190} y2={-200 + k * 40} stroke="#9aa" strokeWidth={6} /></g>)}
</g>);

const Prova = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-170} y={-30} width={340} height={40} fill="#fff" stroke={INK} strokeWidth={7} transform="skewX(-30)" />
  <text x={-110} y={0} fontFamily="Anton" fontSize={34} fill="#e0463a" transform="skewX(-30)">PROVA</text>
</g>);

// ---------------------------------------------------------------- cenas
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1150, 1.0, 1.0 + 0.002 * f]} luz="vivo" desfoque={14}><Rua luz="dia" f={f} /><Chuva f={f + 60} x={1104} larg={2000} chao={1800} n={24} seed="cb" /></Palco>
    <Close f={f} {...LIPE} expr="choque" look={V(0.2, 0.5)} dx={V(0, 420)} s={0.95} />
    <PenasTela f={f} n={9} seed="capp" y1={V(800, 430)} chuva={false} x0={360} x1={720} />
    <PenasTela f={f + 60} n={8} seed="cap" y1={V(1900, 1000)} />
    <Texto f={f} linhas={['NESTA CIDADE, CAI', 'UMA *PENA* QUANDO', 'PENSAM EM VOCÊ']} y={V(150, 120)} size={V(84, 96)} stagger={0} x={V(null, 80)} alinha={V('center', 'left')} maxw={V(null, 1050)} />
  </>);
  const pe = wt(0, 'pena') - 4, pn = wt(0, 'pensa') - 3;
  return (<Palco cam={[lerp(900, 1180, smooth(ramp(f, CAPA, D(0)))), lerp(1250, 1300, ramp(f, CAPA, D(0))), zoom(f, 1.25) * (1 + 0.08 * pulse(f, pe + 4, 12)), 1.1 + 0.002 * f]} luz="vivo">
    <Rua luz="dia" f={f} scroll={f * 1.5} />
    <Pessoa f={f} x={1650} y={1790} h={ADU} {...GENTE[4]} seed={5} expr="sorriso" look={-0.6} gesto="maos_peito" flip />
    <Pensa f={f} x={1800} y={720} de={pn} s={0.9} />
    <Pessoa f={f} x={lerp(800, 1150, ramp(f, CAPA, pe + 6))} y={1800} h={KID} {...LIPE} seed={2} expr={f >= pe + 10 ? 'curioso' : 'sorriso'} look={f >= pe + 10 ? 0.1 : 0.6}
      walk={f < pe + 6 ? 0.6 : 0} gesto={f >= pe + 10 ? 'cabeca' : null} />
    {f >= pe && <Pena x={lerp(1080, 1150, ramp(f, pe, pe + 10)) + 30 * Math.sin(f * 0.2)} y={lerp(300, 1800 - KID * 0.98, smooth(ramp(f, pe, pe + 12)))} s={1.1} rot={20 * Math.sin(f * 0.2)} cor="#ffe9a0" />}
    {f >= pe + 12 && <Brilho x={1150} y={1800 - KID} r={40 * Math.abs(Math.sin(f * 0.2))} />}
  </Palco>);
};

const s1 = (f) => {
  const pr = wt(1, 'problema') - 3, de = wt(1, 'demais') - 3;
  return (<Palco cam={[1104 + kick(f, de, 8), lerp(1350, 1150, smooth(ramp(f, pr, de + 10))), lerp(1.5, 1.15, smooth(ramp(f, pr, de + 10))) * (1 + 0.1 * pulse(f, de, 12)), 1.15 + 0.002 * f]} luz="vivo">
    <Rua luz="dia" f={f} />
    <Chuva f={f} de={pr - 10} x={1104} larg={520} chao={1790} n={36} seed="s1" vel={13} />
    <Pilha x={1104} y={1800 - KID * 0.97} n={Math.round(lerp(2, 9, ramp(f, pr, de + 10)))} w={220} seed="h1" />
    <Pessoa f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr={f >= de ? 'choque' : 'preocupado'} look={-0.2 + 0.4 * Math.sin(f * 0.25)} gesto={f >= de ? 'ombros' : 'cabeca'} />
    <Pilha x={1104} y={1800 - KID * 0.99} n={Math.round(lerp(2, 9, ramp(f, pr, de + 10)))} w={200} seed="h1b" />
    {f >= de && <TextoPalco f={f} t="DEMAIS!" x={1200} y={760} de={de} size={120} rot={8} cor="#ffd640" />}
  </Palco>);
};

const s2 = (f) => {
  const tr = wt(2, 'travesseiro') - 3, ex = wt(2, 'explodiu') - 4;
  return (<Palco cam={[lerp(1250, 1350, ramp(f, 0, D(2))), 1300, zoom(f, 1.55) * (1 + 0.1 * pulse(f, ex, 12)) + 0.0 * kick(f, ex), 1.25 + 0.002 * f]} luz="vivo">
    <Quarto luz="dia" f={f} />
    <Pilha x={1700} y={1200} n={14} w={500} seed="cama" />
    <Pilha x={1300} y={1790} n={12} w={700} seed="chao" />
    <Pessoa f={f} x={1300} y={1790} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= ex ? 'choque' : 'neutro'} look={0.3} gesto={f >= ex ? 'ombros' : 'cabeca'} tilt={f < tr ? 4 : null} />
    <Pilha x={1300} y={1790 - KID * 0.98} n={10} w={260} seed="cab2" />
    <Pilha x={1300} y={1790 - KID * 0.55} n={6} w={300} seed="cor2" />
    <Estouro f={f} de={ex} x={1300} y={1790 - KID * 0.6} n={28} r={700} seed="ex2" />
    {f >= ex && <Pufe f={f} x={1300} y={1400} de={ex} r={220} />}
  </Palco>);
};

const s3 = (f) => {
  const es = wt(3, 'espirrou') - 4, vo = wt(3, 'voou') - 4;
  const xL = CARTEIRAS[1];
  if (f < vo) return (<Palco cam={[xL, lerp(1200, 1150, ramp(f, 0, vo)), zoom(f, 2.4) * (1 + 0.12 * pulse(f, es, 10)) , 1.8 + 0.002 * f]} luz="vivo">
    <SalaAula luz="dia" f={f} />
    <Pessoa f={f} x={xL} y={1600} h={KID} {...LIPE} seed={2} expr={f >= es ? 'choque' : 'desconfiado'} look={0.1} gesto="segura" tilt={f >= es ? -10 * (1 - ramp(f, es, es + 8)) : 3 * Math.sin(f * 0.4)} />
    <Pilha x={xL} y={1600 - KID * 0.98} n={8} w={220} seed="esc" />
    <CarteirasFrente />
    <Prova x={xL} y={1380} s={1} />
    {f >= es && <TextoPalco f={f} t="ATCHIM!" x={xL} y={880} de={es} size={110} rot={-6} cor="#ffd640" />}
  </Palco>);
  return (<Palco cam={[1104 + kick(f, vo, 10), 1250, zoom(f - vo, 1.15), 1.0 + 0.002 * f]} luz="vivo">
    <SalaAula luz="dia" f={f} />
    {[0, 2, 3].map((k) => <Pessoa key={k} f={f} x={CARTEIRAS[k]} y={1600} h={KID} {...GENTE[k + 1]} seed={20 + k} expr="choque" look={k < 1 ? 0.6 : -0.6} gesto="cabeca" flip={k > 1} />)}
    <Pessoa f={f} x={xL} y={1600} h={KID} {...LIPE} seed={2} expr="preocupado" look={0} gesto="ombros" />
    <CarteirasFrente />
    <Estouro f={f} de={vo} x={xL} y={1150} n={34} r={1100} seed="es3" s={1.1} />
  </Palco>);
};

const s4 = (f) => {
  const ca = wt(4, 'cacarejar') - 4;
  const asa = (k) => (0.4 + 0.9 * Math.abs(Math.sin(f * 0.5 + k)));
  return (<Palco cam={[1104, lerp(1300, 1250, ramp(f, 0, D(4))), zoom(f, 1.25) * (1 + 0.08 * pulse(f, ca, 12)), 1.05 + 0.002 * f]} luz="vivo">
    <SalaAula luz="dia" f={f} />
    {[0, 2, 3].map((k) => <Pessoa key={k} f={f} x={CARTEIRAS[k]} y={1600 - Math.abs(Math.sin(f * 0.3 + k)) * 30} h={KID} {...GENTE[k + 1]} seed={20 + k} expr="sorriso" look={k < 1 ? 0.6 : -0.6}
      braco_e={-0.2 - asa(k) * 0.4} braco_d={-0.2 - asa(k + 1) * 0.4} boca={ri(f, f >= ca - 6, 0.6 + k * 0.1)} flip={k > 1} />)}
    <Pessoa f={f} x={CARTEIRAS[1]} y={1600} h={KID} {...LIPE} seed={2} expr="bravo" look={0.4 * Math.sin(f * 0.2)} gesto="cintura" />
    <Pilha x={CARTEIRAS[1]} y={1600 - KID * 0.98} n={8} w={220} seed="esc" />
    <CarteirasFrente />
    {f >= ca - 4 && ['CÓ', 'CÓ', 'CÓ!'].map((t, i) => <TextoPalco key={i} f={f} t={t} x={[500, 1600, 1150][i]} y={[900, 820, 620][i]} de={ca - 4 + i * 5} size={120} rot={-8 + i * 8} cor="#ffd640" />)}
  </Palco>);
};

const s5 = (f) => {
  const se = wt(5, 'semana') - 3, li = wt(5, 'Lipe') - 4, ci = wt(5, 'cinquenta') - 3;
  if (f < li) return (<>
    <Palco cam={[lerp(1000, 1100, ramp(f, 0, li)), 1350, zoom(f, 1.6), 1.25 + 0.002 * f]} luz="vivo">
      <Patio luz="dia" f={f} />
      <Pessoa f={f} x={1000} y={1800} h={KID} {...GENTE[3]} seed={31} expr="sorriso" look={0.5} gesto="aponta" />
      <Pena x={1000 + KID * 0.42} y={1800 - KID * 0.82 + 10 * Math.sin(f * 0.2)} s={0.9} rot={-30} cor="#cfe6f7" />
      <Pessoa f={f} x={1400} y={1800} h={KID} {...GENTE[0]} seed={32} expr="curioso" look={-0.5} gesto="segura" flip />
    </Palco>
    <Selo f={f} t="1 PENA POR SEMANA" y={V(360, 160)} de={se - 8} size={58} cor="#4d79b3" />
  </>);
  const h = lerp(1, 0, 0);
  return (<>
    <Palco cam={[1104 + kick(f, ci, 10), lerp(1500, 1400, ramp(f, li, D(5))), zoom(f - li, 1.7) * (1 + 0.1 * pulse(f, ci, 12)), 1.3 + 0.002 * f]} luz="vivo">
      <Patio luz="dia" f={f} />
      <Chuva f={f} de={li - 20} x={1104} larg={700} chao={1800} n={40} seed="s5" vel={14} espalha={20} />
      <Pilha x={1104} y={1800} n={30} w={800} seed="mon5" s={1.2} />
      <Pessoa f={f} x={1104} y={1800 - 0 * h} h={KID} {...LIPE} seed={2} expr="choque" look={0.3 * Math.sin(f * 0.3)} gesto="up" />
      <Pilha x={1104} y={1800 - KID * 0.98} n={10} w={240} seed="cab5" />
      <Pilha x={1104} y={1800 - KID * 0.25} n={16} w={500} seed="per5" s={1.2} />
    </Palco>
    <Selo f={f} t="50 POR DIA" y={V(360, 160)} de={ci} size={70} cor="#e0463a" />
  </>);
};

const s6 = (f) => {
  const ci = wt(6, 'cinco') - 4, po = wt(6, 'ponto') - 4;
  if (f < ci) return (<Palco cam={[1104, 900, zoom(f, 2.2), 1.6 + 0.002 * f]} luz="tarde">
    <Rua luz="tarde" f={f} />
    <rect x={1084} y={950} width={40} height={850} fill="#5a5f6b" stroke={INK} strokeWidth={8} />
    <Relogio x={1104} y={900} r={230} hora={4} minuto={lerp(52, 60, ramp(f, 0, ci))} />
  </Palco>);
  return (<Palco cam={[1104 + kick(f, po, 12), lerp(1150, 1250, ramp(f, ci, D(6))), zoom(f - ci, 1.05) * (1 + 0.1 * pulse(f, po, 12)), 1.0 + 0.002 * f]} luz="tarde">
    <Rua luz="tarde" f={f} />
    <rect x={1584} y={950} width={40} height={850} fill="#5a5f6b" stroke={INK} strokeWidth={8} />
    <Relogio x={1604} y={900} r={180} hora={5} minuto={0} />
    <Chuva f={f} de={ci - 6} x={900} larg={600} chao={1800} n={50} seed="s6" vel={18} espalha={14} />
    <Pessoa f={f} x={900} y={1800} h={KID} {...LIPE} seed={2} expr={f >= po ? 'bravo' : 'choque'} look={0.6} gesto="cabeca" />
    <Pilha x={900} y={1800 - KID * 0.98} n={10} w={240} seed="cab6" />
    {f >= po && <TextoPalco f={f} t="5 EM PONTO!" x={1604} y={600} de={po} size={100} rot={6} cor="#ffd640" />}
  </Palco>);
};

const s7 = (f) => {
  const so = wt(7, 'sorriu') - 6;
  if (f < so) return (<Palco cam={[lerp(1050, 1120, ramp(f, 0, so)), 1300, zoom(f, 1.4), 1.2 + 0.002 * f]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <Pessoa f={f} x={1300} y={1800} h={ADU} {...MAE} seed={11} expr="curioso" look={-0.6} gesto="segura" flip />
    <Pessoa f={f} x={900} y={1800} h={KID} {...LIPE} seed={2} expr="preocupado" look={0.7} gesto="ombros" boca={boca(7, f, 'Mae', 'mim')} />
    <Pilha x={900} y={1800 - KID * 0.98} n={9} w={230} seed="cab7" />
    <Pilha x={900} y={1800} n={10} w={400} seed="ch7" />
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, so), 1.0 + 0.002 * f]} luz="vivo" desfoque={14}><Cozinha luz="dia" f={f} /></Palco>
    <Close f={f} {...MAE} expr="sorriso" look={V(-0.4, -0.4)} dx={V(0, -380)} s={0.95} boca={boca(7, f, 'Nao', 'filho')} />
  </>);
};

const s8 = (f) => {
  const pa = wt(8, 'padeiro') - 4, ca = wt(8, 'cachorro') - 4;
  const des = (x, fl) => <Pessoa f={f} x={x} y={1800} h={KID} {...LIPE} seed={2} expr="desconfiado" look={fl ? -0.7 : 0.7} gesto="cintura" flip={fl} />;
  if (f < pa) return (<Palco cam={[1250, 1350, zoom(f, 1.6) * (1 + 0.06 * pulse(f, wt(8, 'professora') - 3, 10)), 1.3 + 0.002 * f]} luz="vivo">
    <SalaAula luz="dia" f={f} />
    <Pessoa f={f} x={1500} y={1800} h={ADU} {...PROF} seed={14} expr="curioso" look={-0.5} gesto="segura" flip />
    {des(1000, false)}
    <TextoPalco f={f} t="?" x={1000} y={1000} de={4} size={140} rot={-6} cor="#ffd640" />
  </Palco>);
  if (f < ca) return (<Palco cam={[1150, 1300, zoom(f - pa, 1.5), 1.2 + 0.002 * f]} luz="vivo">
    <Rua luz="dia" f={f} />
    <rect x={1250} y={800} width={900} height={1000} fill="#f6d9a8" stroke={INK} strokeWidth={10} />
    <path d="M1200,800 L2200,800 L2150,920 L1250,920 Z" fill="#e0463a" stroke={INK} strokeWidth={9} />
    <text x={1700} y={1100} textAnchor="middle" fontFamily="Anton" fontSize={110} fill="#7e5430">PÃO</text>
    <Pessoa f={f} x={1400} y={1800} h={ADU} {...PADEIRO} seed={15} expr="sorriso" look={-0.5} gesto="acena" flip />
    {des(950, false)}
  </Palco>);
  return (<Palco cam={[1150 + kick(f, ca + 4, 6), 1450, zoom(f - ca, 1.8), 1.4 + 0.002 * f]} luz="vivo">
    <Quintal luz="dia" f={f} />
    <Cachorro f={f} x={1450} y={1790} h={340} flip />
    {f >= ca + 8 && <Pensa f={f} x={1600} y={1250} de={ca + 8} s={0.6} />}
    {des(850, false)}
  </Palco>);
};

const s9 = (f) => {
  const ca = wt(9, 'Cida') - 3, sa = wt(9, 'saco') - 3;
  if (f < ca) return (<Palco cam={[1104, 1350, zoom(f, 1.4), 1.15 + 0.002 * f]} luz="vivo">
    <Rua luz="dia" f={f} scroll={f * 14} />
    <Pessoa f={f} x={1104} y={1800 - Math.abs(Math.sin(f * 0.55)) * 30} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.7} run gesto="run" />
    <Saco x={1104 + 160} y={1800 - KID * 0.3} s={0.55} rot={10 * Math.sin(f * 0.5)} />
    <LinhasVel f={f} x={1104} y={1800} h={KID} dir={-1} />
    <Pilha x={1104} y={1800 - KID * 0.98} n={6} w={220} seed="cab9" />
  </Palco>);
  return (<>
    <Palco cam={[lerp(1000, 1100, ramp(f, ca, D(9))), 1350, zoom(f - ca, 1.35) * (1 + 0.06 * pulse(f, sa, 12)), 1.1 + 0.002 * f]} luz="vivo">
      <Rua luz="dia" f={f} />
      <CasaVo x={1104} />
      <Pessoa f={f} x={1330} y={1800} h={ADU * 0.92} {...VO} seed={12} expr="sorriso" look={-0.6} gesto={f >= sa ? 'segura' : 'acena'} flip />
      <Pessoa f={f} x={lerp(600, 950, smooth(ramp(f, ca, sa)))} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.7} walk={f < sa ? 0.7 : 0} gesto="aponta" />
      <Saco x={lerp(lerp(600, 950, smooth(ramp(f, ca, sa))) + 200, 1180, smooth(ramp(f, sa, sa + 10)))} y={1800 - KID * 0.38} s={0.55} />
      <Pilha x={lerp(600, 950, smooth(ramp(f, ca, sa)))} y={1800 - KID * 0.98} n={6} w={220} seed="cab9" />
    </Palco>
    <Selo f={f} t="TODA SEXTA" y={V(360, 160)} de={ca} size={60} cor="#9b6bb5" />
  </>);
};

const s10 = (f) => {
  const nu = wt(10, 'nunca') - 10;
  if (f < nu) return (<Palco cam={[1250, lerp(1150, 1100, ramp(f, 0, nu)), zoom(f, 1.85), 1.45 + 0.002 * f]} luz="vivo">
    <Rua luz="dia" f={f} />
    <CasaVo x={1104} />
    <Pessoa f={f} x={1330} y={1800} h={ADU * 0.92} {...VO} seed={12} expr="sorriso" look={-0.6} gesto="segura" flip boca={boca(10, f, 'Junta', 'amor')} />
    <Saco x={1180} y={1800 - KID * 0.38} s={0.55} />
  </Palco>);
  return (<Palco cam={[lerp(1000, 800, ramp(f, nu, D(10))), 1350, zoom(f - nu, 1.3), 1.05 + 0.002 * f]} luz="vivo">
    <Rua luz="dia" f={f} />
    <CasaVo x={1104} />
    <Pessoa f={f} x={1330} y={1800} h={ADU * 0.92} {...VO} seed={12} expr="neutro" look={-0.7} gesto="acena" flip />
    <Saco x={1180} y={1800 - KID * 0.38} s={0.55} />
    <Pessoa f={f} x={lerp(900, 300, ramp(f, nu, D(10)))} y={1800 - Math.abs(Math.sin(f * 0.55)) * 30} h={KID} {...LIPE} seed={2} expr="sorriso" look={-0.7} run gesto="run" flip />
    <Pilha x={lerp(900, 300, ramp(f, nu, D(10)))} y={1800 - KID * 0.98} n={5} w={200} seed="cab10" />
  </Palco>);
};

const s11 = (f) => {
  const es = wt(11, 'estranha') - 4, te = wt(11, 'telhado') - 4, cb = wt(11, 'cabelo') - 4, ne = wt(11, 'nenhuma') - 3;
  if (f < te) return (<Palco cam={[lerp(1100, 1000, ramp(f, 0, te)), 1350, zoom(f, 1.6) * (1 + 0.08 * pulse(f, es, 12)), 1.3 + 0.002 * f]} luz="vivo">
    <Rua luz="dia" f={f} />
    <CasaVo x={1500} />
    <Pessoa f={f} x={800} y={1800} h={KID} {...LIPE} seed={2} expr={f >= es ? 'desconfiado' : 'curioso'} look={0.8} gesto={f >= es ? 'cabeca' : 'segura'} />
    <Pilha x={800} y={1800 - KID * 0.98} n={6} w={220} seed="cab11" />
    {f >= es && <TextoPalco f={f} t="?" x={950} y={1000} de={es} size={150} rot={8} cor="#ffd640" />}
  </Palco>);
  if (f < cb) return (<Palco cam={[lerp(900, 1300, smooth(ramp(f, te, cb))), lerp(700, 1500, smooth(ramp(f, te, cb))), zoom(f - te, 1.5), 1.2 + 0.002 * f]} luz="vivo">
    <Quintal luz="dia" f={f} />
    <CasaVo x={900} />
    <Brilho x={900} y={600} r={50 * Math.abs(Math.sin(f * 0.2))} />
  </Palco>);
  return (<>
    <Palco cam={[1104, lerp(1150, 1100, ramp(f, cb, D(11))), zoom(f - cb, 2.0) * (1 + 0.1 * pulse(f, ne, 12)), 1.6 + 0.002 * f]} luz="vivo">
      <Quintal luz="dia" f={f} />
      <Pessoa f={f} x={1104} y={1800} h={ADU * 0.92} {...VO} seed={12} expr="sorriso" look={0.2} gesto="segura" />
      {f >= ne && <circle cx={1104} cy={1800 - ADU * 0.92 * 0.8} r={260} fill="none" stroke="#e0463a" strokeWidth={14} strokeDasharray="30 18" />}
    </Palco>
    <Selo f={f} t="NENHUMA PENA" y={V(360, 160)} de={ne} size={64} cor="#e0463a" />
  </>);
};

const s12 = (f) => {
  const li = wt(12, 'lixo') - 4, gr = wt(12, 'gritou') - 4, ch = wt(12, 'Chega') - 3;
  if (f < gr) return (<Palco cam={[lerp(1000, 1150, ramp(f, 0, gr)), 1400, zoom(f, 1.6) * (1 + 0.08 * pulse(f, li, 10)), 1.3 + 0.002 * f]} luz="tarde">
    <Rua luz="tarde" f={f} />
    <Lixo x={1450} tampa={smooth(ramp(f, li - 14, li - 4)) * (1 - ramp(f, li + 4, li + 10))} />
    {f < li + 2 && <Saco x={lerp(1060, 1450, smooth(ramp(f, li - 12, li)))} y={lerp(1800 - KID * 0.45, 1340, smooth(ramp(f, li - 12, li))) - Math.sin(Math.PI * ramp(f, li - 12, li)) * 250} s={0.55} rot={360 * ramp(f, li - 12, li)} />}
    <Pessoa f={f} x={900} y={1800} h={KID} {...LIPE} seed={2} expr="bravo" look={0.7} gesto={f >= li - 12 ? 'aponta' : 'segura'} />
    <Pilha x={900} y={1800 - KID * 0.98} n={6} w={220} seed="cab12" />
    {f >= li && <Pufe f={f} x={1450} y={1380} de={li} r={160} />}
  </Palco>);
  return (<>
    <Palco cam={[1104 + kick(f, ch, 12), lerp(1450, 1250, smooth(ramp(f, gr, ch))), zoom(f - gr, 1.7) * (1 + 0.12 * pulse(f, ch, 14)), 1.3 + 0.002 * f]} luz="tarde">
      <Rua luz="tarde" f={f} />
      <Pessoa f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr="bravo" look={0} gesto="punho" boca={boca(12, f, 'Chega', 'pena')} />
      <Pilha x={1104} y={1800 - KID * 0.98} n={6} w={220} seed="cab12" />
    </Palco>
    <Balao f={f} t="CHEGA DE PENA!" x={V(540, 900)} y={V(380, 200)} de={ch} size={V(70, 60)} />
  </>);
};

const s13 = (f) => {
  const na = wt(13, 'nada') - 3, se = wt(13, 'seguinte') - 6, ou = wt(13, 'outro') - 6;
  const olha = (lz, de) => (<Pessoa f={f} x={1150} y={1800} h={KID} {...LIPE} seed={2} expr={f >= na ? 'curioso' : 'desconfiado'} look={0.3 * Math.sin(f * 0.15)} gesto="cintura" tilt={-4} />);
  if (f < se) return (<Palco cam={[1250, lerp(1100, 1300, smooth(ramp(f, 0, na))), zoom(f, 1.5) * (1 + 0.06 * pulse(f, na, 12)), 1.2 + 0.002 * f]} luz="tarde">
    <Rua luz="tarde" f={f} />
    <rect x={1584} y={950} width={40} height={850} fill="#5a5f6b" stroke={INK} strokeWidth={8} />
    <Relogio x={1604} y={900} r={180} hora={5} minuto={0} />
    {olha()}
    {f >= na && <TextoPalco f={f} t="..." x={1150} y={950} de={na} size={150} rot={0} cor="#ffffff" />}
  </Palco>);
  if (f < ou) return (<>
    <Palco cam={[1104, 1250, zoom(f - se, 1.45), 1.15 + 0.002 * f]} luz="vivo">
      <Quintal luz="dia" f={f} />
      <Pessoa f={f} x={1000} y={1800} h={KID} {...LIPE} seed={2} expr="curioso" look={-0.5} gesto="cabeca" />
    </Palco>
    <Selo f={f} t="DIA 2: NADA" y={V(360, 160)} de={se + 2} size={60} cor="#4d79b3" />
  </>);
  return (<>
    <Palco cam={[1250, 1300, zoom(f - ou, 1.55), 1.2 + 0.002 * f]} luz="noite_fab">
      <Quarto luz="noite" f={f} />
      <Pessoa f={f} x={1100} y={1790} h={KID} {...LIPE_PIJAMA} seed={2} expr="preocupado" look={0.6} gesto="segura" />
    </Palco>
    <Selo f={f} t="DIA 3: NADA" y={V(360, 160)} de={ou + 2} size={60} cor="#9b6bb5" />
  </>);
};

const s14 = (f) => {
  const co = wt(14, 'comemorou') - 4, dp = wt(14, 'Depois') - 4, le = wt(14, 'leve') - 4;
  if (f < dp) return (<Palco cam={[1104, 1300, zoom(f, 1.45) * (1 + 0.08 * pulse(f, co, 12)), 1.15 + 0.002 * f]} luz="vivo">
    <Quarto luz="dia" f={f} />
    <Pessoa f={f} x={1104} y={1790 - Math.abs(Math.sin(f * 0.35)) * 60} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.2} gesto="comemora" />
    {f >= co && <TextoPalco f={f} t="LIVRE!" x={1450} y={850} de={co} size={120} rot={6} cor="#ffd640" />}
  </Palco>);
  const sobe = smooth(ramp(f, le, le + 30)) * 90;
  return (<Palco cam={[1104, lerp(1200, 1150, ramp(f, dp, D(14))), zoom(f - dp, 1.9) * (1 + 0.06 * pulse(f, le, 12)), 1.5 + 0.002 * f]} luz="tarde">
    <Quarto luz="tarde" f={f} />
    <Pessoa f={f} x={1104} y={1790 - sobe + 10 * Math.sin(f * 0.15)} h={KID} {...LIPE} seed={2} expr={f >= le ? 'preocupado' : 'neutro'} look={-0.3} gesto="cabeca" tilt={4 * Math.sin(f * 0.1)} />
    <ellipse cx={1104} cy={1800} rx={160 - sobe * 0.6} ry={26} fill={INK} opacity={0.2} />
  </Palco>);
};

const s15 = (f) => {
  const ca = wt(15, 'casa') - 3;
  return (<Palco cam={[1104, 1300, zoom(f, 1.35) * (1 + 0.06 * pulse(f, ca, 10)), 1.1 + 0.002 * f]} luz="tarde">
    <Rua luz="tarde" f={f} scroll={f * 18} />
    <Pessoa f={f} x={1104} y={1800 - Math.abs(Math.sin(f * 0.6)) * 34} h={KID} {...LIPE} seed={2} expr="preocupado" look={0.8} run gesto="run" />
    <LinhasVel f={f} x={1104} y={1800} h={KID} dir={-1} />
    <Pufe f={(f % 12)} x={980} y={1790} de={0} r={80} />
  </Palco>);
};

const s16 = (f) => {
  const ca = wt(16, 'cama') - 4, co = wt(16, 'cobertor') - 3, pe = wt(16, 'penas') - 3;
  if (f < ca) return (<Palco cam={[lerp(800, 900, ramp(f, 0, ca)), 1350, zoom(f, 1.7), 1.35 + 0.002 * f]} luz="tarde">
    <Quarto luz="tarde" f={f} estrelas={false} />
    <Pessoa f={f} x={850} y={1790} h={ADU * 0.92} {...VO} seed={12} expr="neutro" look={0.5} gesto="maos_peito" />
    <Agulha x={850 + 60} y={1790 - ADU * 0.92 * 0.5} f={f} />
    <Pessoa f={f} x={300} y={1790} h={KID} {...LIPE} seed={2} expr="curioso" look={0.8} gesto="segura" />
  </Palco>);
  return (<Palco cam={[lerp(1450, 1560, ramp(f, ca, D(16))), lerp(1400, 1350, ramp(f, ca, D(16))), lerp(1.6, 1.9, smooth(ramp(f, ca, pe + 10))) * (1 + 0.08 * pulse(f, co, 12)), 1.35 + 0.002 * f]} luz="tarde">
    <Quarto luz="tarde" f={f} estrelas={false} />
    <rect x={1060} y={1150} width={1148} height={420} fill="#cfe3f2" />
    <CamaVo cob={smooth(ramp(f, co - 6, co + 6))} f={f} brilha={f >= pe ? 1 : 0} />
    {f >= co && <Poeira f={f} x={1560} y={1250} de={co} r={300} n={12} seed={16} />}
  </Palco>);
};

const s17 = (f) => {
  const to = wt(17, 'Todas') - 4, be = wt(17, 'bebe') - 4;
  if (f < to) return (<Palco cam={[1100, 1450, zoom(f, 1.6), 1.3 + 0.002 * f]} luz="tarde">
    <Quarto luz="tarde" f={f} estrelas={false} />
    <rect x={1060} y={1150} width={1148} height={420} fill="#cfe3f2" />
    <CamaVo f={f} />
    <Pessoa f={f} x={850} y={1790} h={KID} {...LIPE} seed={2} expr="choque" look={0.8} gesto="maos_peito" />
    <Pilha x={850} y={1790 - KID * 0.98} n={4} w={200} seed="cab17" />
  </Palco>);
  return (<Palco cam={[lerp(1450, 1650, ramp(f, to, D(17))), 1360, zoom(f - to, 2.4) * (1 + 0.08 * pulse(f, be, 12)), 1.8 + 0.002 * f]} luz="tarde">
    <Quarto luz="tarde" f={f} estrelas={false} />
    <rect x={1060} y={1150} width={1148} height={420} fill="#cfe3f2" />
    <CamaVo f={f} brilha={1} />
    <Etiqueta x={1300} y={1330} t="5 ANOS" f={f} de={to} cor="#e0463a" />
    <Etiqueta x={1620} y={1420} t="NATAL" f={f} de={to + 8} cor="#5aa36f" />
    <Etiqueta x={1850} y={1320} t="BEBÊ" f={f} de={be} cor="#4d79b3" />
  </Palco>);
};

const BgQuartoVo = (f, f0 = 0) => (<Palco cam={[1300, 1300, camClose(f, 1.15, 1.0, f0), 1.0 + 0.002 * f]} luz="tarde" desfoque={14}>
  <Quarto luz="tarde" f={f} estrelas={false} /><rect x={1060} y={1150} width={1148} height={420} fill="#cfe3f2" /><CamaVo f={f} /></Palco>);

const s18 = (f) => {
  const eu = wt(18, 'eu') - 3, td = wt(18, 'Todo') - 4, ci = wt(18, 'cinco') - 3;
  if (f < td) return (<>
    {BgQuartoVo(f)}
    <Close f={f} {...VO} expr={f >= eu ? 'sorriso' : 'neutro'} look={V(-0.3, -0.4)} dx={V(0, -380)} s={0.95} boca={boca(18, f, 'Sabe', 'eu')} lagrima={((f + 5) / 40) % 1} />
  </>);
  return (<Palco cam={[lerp(1100, 1200, ramp(f, td, D(18))), 1150, zoom(f - td, 1.7) * (1 + 0.06 * pulse(f, ci, 12)), 1.35 + 0.002 * f]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <Relogio x={1550} y={700} r={130} hora={5} minuto={0} />
    <Pessoa f={f} x={900} y={1790} h={ADU * 0.92} {...VO} seed={12} expr="sorriso" look={0.4} gesto="maos_peito" boca={boca(18, f, 'Todo', 'voce')} />
    {Array.from({length: 7}, (_, i) => { const t = ((f - td + i * 10) % 70) / 70; return <Pena key={i} x={lerp(950, 2100, t)} y={lerp(1050, 500, t) + 60 * Math.sin(t * 9 + i)} s={0.9} rot={t * 300} cor={CORP[i % CORP.length]} />; })}
  </Palco>);
};

const s19 = (f) => {
  const ai = wt(19, 'Ai') - 4;
  if (f < ai) return (<>
    {BgQuartoVo(f)}
    <Close f={f} {...VO} expr="preocupado" look={V(-0.6, -0.6)} dx={V(0, -380)} s={0.95} boca={boca(19, f, 'Essa', 'mim') * 0.6} lagrima={(f / 40) % 1} />
  </>);
  return (<>
    {BgQuartoVo(f, ai)}
    <Close f={f} {...LIPE} expr="choque" look={V(0.4, 0.4)} dx={V(0, 380)} s={0.95} lagrima={((f - ai) / 30) % 1} shake={0.3} />
  </>);
};

const s20 = (f) => {
  const el = wt(20, 'Ela') - 3;
  if (f < el) return (<Palco cam={[lerp(1050, 1150, ramp(f, 0, el)), 1300, zoom(f, 1.6), 1.3 + 0.002 * f]} luz="tarde">
    <Quarto luz="tarde" f={f} estrelas={false} />
    <Pessoa f={f} x={1450} y={1790} h={ADU * 0.92} {...VO} seed={12} expr="neutro" look={-0.6} gesto="segura" flip />
    <Pessoa f={f} x={850} y={1790} h={KID} {...LIPE} seed={2} expr="preocupado" look={0.8} gesto="aponta" boca={boca(20, f, 'Vo', 'voce')} />
    <Pilha x={850} y={1790 - KID * 0.98} n={3} w={180} seed="cab20" />
  </Palco>);
  return (<>
    {BgQuartoVo(f, el)}
    <Close f={f} {...VO} expr={f >= wt(20, 'esquece') - 3 ? 'sorriso' : 'neutro'} look={V(-0.2, -0.4)} dx={V(0, -380)} s={0.95} boca={boca(20, f, 'Vo', 'amor')} lagrima={((f - el) / 45) % 1} />
  </>);
};

const s21 = (f) => {
  const bo = wt(21, 'bolo') - 5, hi = wt(21, 'historias') - 4, cl = wt(21, 'colo') - 4, fo = wt(21, 'forca') - 3;
  if (f < bo) return (<>
    {BgQuartoVo(f)}
    <Close f={f} {...LIPE} expr="sorriso" blink={f >= wt(21, 'fechou') - 2} look={V(0, 0)} s={0.95 * (1 + 0.04 * pulse(f, fo, 10))} />
    {f >= fo && <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}><Poeira f={f} x={540} y={700} de={fo} r={380} n={18} seed={21} /></svg>}
  </>);
  if (f < hi) return (<Palco cam={[1104, 1300, zoom(f - bo, 1.5), 1.2 + 0.002 * f]} luz="sepia">
    <Cozinha luz="tarde" f={f} />
    <Pessoa f={f} x={850} y={1790} h={ADU * 0.92} {...VO} seed={12} expr="sorriso" look={0.6} gesto="segura" />
    <Pessoa f={f} x={1400} y={1790 - Math.abs(Math.sin(f * 0.35)) * 40} h={KID * 0.8} {...LIPE} seed={2} expr="sorriso" look={-0.6} gesto="comemora" flip />
    <BoloFuba x={1104} y={1290} s={0.9} />
  </Palco>);
  if (f < cl) return (<Palco cam={[1300, 1250, zoom(f - hi, 1.6), 1.25 + 0.002 * f]} luz="sepia">
    <Quarto luz="noite" f={f} />
    <Pessoa f={f} x={1150} y={1790} h={ADU * 0.92} {...VO} seed={12} expr="sorriso" look={0.6} gesto="segura" boca={ri(f, true, 0.5) * 0.7} />
    <Livro x={1290} y={1790 - ADU * 0.92 * 0.45} s={0.8} />
    <Pessoa f={f} x={1800} y={1370} h={KID * 0.75} {...LIPE_PIJAMA} seed={2} expr="sorriso" look={-0.6} gesto="maos_peito" flip />
  </Palco>);
  return (<Palco cam={[1104, 1250, zoom(f - cl, 1.8), 1.4 + 0.002 * f]} luz="sepia">
    <Sala luz="tarde" f={f} />
    <Pessoa f={f} x={1180} y={1790} h={ADU * 0.92} {...VO} seed={12} expr="sorriso" look={-0.5} gesto="abraco" flip />
    <Pessoa f={f} x={1000} y={1790} h={KID * 0.75} {...LIPE} seed={2} expr="sorriso" look={0.6} gesto="abraco" />
    <path d="M1090,1080 C1000,1010 1040,940 1090,980 C1140,940 1180,1010 1090,1080 Z" fill="#e0463a" stroke={INK} strokeWidth={6} transform={`translate(0,${-0.6 * (f - cl)})`} />
  </Palco>);
};

const s22 = (f) => {
  const pe = wt(22, 'pena') - 6, dz = wt(22, 'dez') - 6, ce = wt(22, 'cem') - 6;
  const hv = ADU * 0.92, xv = 1250;
  const base = (expr, gesto, extra) => (<>
    <Pessoa f={f} x={850} y={1790} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.8} gesto={f >= dz ? 'comemora' : 'maos_peito'} blink={f < pe + 4} />
    <Pessoa f={f} x={xv} y={1790} h={hv} {...VO} seed={12} expr={expr} look={-0.4} gesto={gesto} flip />
    {extra}
  </>);
  if (f < dz) return (<Palco cam={[lerp(1150, 1250, ramp(f, 0, dz)), lerp(1300, 1050, smooth(ramp(f, pe, pe + 14))), lerp(1.6, 2.2, smooth(ramp(f, pe, pe + 14))) * (1 + 0.0015 * f), 1.4 + 0.002 * f]} luz="tarde">
    <Quarto luz="tarde" f={f} estrelas={false} />
    {base(f >= pe + 14 ? 'choque' : 'neutro', f >= pe + 14 ? 'cabeca' : 'segura')}
    {f >= pe && <Pena x={xv + 20 * Math.sin(f * 0.2)} y={lerp(300, 1790 - hv * 0.97, smooth(ramp(f, pe, pe + 14)))} s={1.2} rot={20 * Math.sin(f * 0.2)} cor="#ffe9a0" />}
    {f >= pe + 14 && <Brilho x={xv} y={1790 - hv} r={50 * Math.abs(Math.sin(f * 0.2))} />}
  </Palco>);
  if (f < ce) return (<Palco cam={[1150, 1300, zoom(f - dz, 1.55) * (1 + 0.08 * pulse(f, dz + 4, 10)), 1.25 + 0.002 * f]} luz="tarde">
    <Quarto luz="tarde" f={f} estrelas={false} />
    <Chuva f={f} de={dz} x={xv} larg={500} chao={1790} n={10} seed="d10" vel={14} espalha={10} />
    {base('sorriso', 'ombros', <Pilha x={xv} y={1790 - hv * 0.97} n={5} w={220} seed="v10" />)}
    <TextoPalco f={f} t="10" x={1700} y={800} de={dz + 4} size={140} rot={6} cor="#ffd640" />
  </Palco>);
  return (<Palco cam={[1104 + kick(f, ce + 4, 8), 1250, zoom(f - ce, 1.2) * (1 + 0.1 * pulse(f, ce + 4, 12)), 1.0 + 0.002 * f]} luz="vivo">
    <Quarto luz="dia" f={f} estrelas={false} />
    <Chuva f={f} de={ce} x={1104} larg={1800} chao={1790} n={70} seed="d100" vel={16} espalha={20} />
    {base('sorriso', 'comemora', <Pilha x={xv} y={1790 - hv * 0.97} n={10} w={260} seed="v100" />)}
    <TextoPalco f={f} t="100!" x={1700} y={700} de={ce + 4} size={150} rot={6} cor="#ffd640" />
  </Palco>);
};

const s23 = (f) => {
  const ri2 = wt(23, 'riu') - 4, ex = wt(23, 'explodiu') - 4;
  const hv = ADU * 0.92;
  return (<Palco cam={[lerp(1150, 1250, ramp(f, 0, D(23))), lerp(1300, 1200, ramp(f, 0, D(23))), zoom(f, 1.5) * (1 + 0.1 * pulse(f, ex, 12)), 1.2 + 0.002 * f]} luz="vivo">
    <Quarto luz="dia" f={f} estrelas={false} />
    <Pilha x={1104} y={1800} n={30} w={1500} seed="ch23" s={1.2} />
    <Pessoa f={f} x={850} y={1790 - Math.abs(Math.sin(f * 0.35)) * 50} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.8} gesto="comemora" boca={ri(f, true, 0.6)} />
    <Pessoa f={f} x={1250} y={1790} h={hv} {...VO} seed={12} expr="sorriso" look={-0.4} gesto="cabeca" flip boca={ri(f, f >= ri2, 0.7)} tilt={5 * Math.sin(f * 0.4)} />
    <Pilha x={1250} y={1790 - hv * 0.97} n={12} w={300} seed="v23" />
    <Pilha x={1250} y={1790 - hv * 0.55} n={14} w={380} seed="v23b" />
    <Estouro f={f} de={ex} x={1250} y={1790 - hv * 0.6} n={30} r={800} seed="ex23" />
    {f >= ri2 && ['HA', 'HA'].map((t, i) => <TextoPalco key={i} f={f} t={t} x={[1600, 1750][i]} y={[900, 700][i]} de={ri2 + i * 5} size={110} rot={6 - 12 * i} cor="#ffd640" />)}
  </Palco>);
};

const s24 = (f) => (<>
  <Palco cam={[1104, 1050, 1.1 * (1 + 0.0015 * f), 1.0 + 0.0015 * f]} luz="tarde">
    <Quintal luz="tarde" f={f} />
    <Chuva f={f} de={0} x={1104} larg={1800} chao={1800} n={30} seed="m24" vel={6} espalha={90} />
    <Pessoa f={f} x={980} y={1810} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} gesto="abraco" />
    <Pessoa f={f} x={1230} y={1810} h={ADU * 0.92} {...VO} seed={12} expr="sorriso" look={-0.6} gesto="abraco" flip />
    <Pilha x={1230} y={1810 - ADU * 0.92 * 0.97} n={5} w={220} seed="v24" />
  </Palco>
  <Moral f={f} de={4} size={84} linhas={['TEM ALGUÉM QUE', 'PENSA EM VOCÊ', '*TODO DIA*.', 'HOJE, PENSA', 'NELA DE *VOLTA*.']} />
</>);

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24];
