// Fábula "A mãe que ninguém via" (03/12/2026) — original. Mesmas cenas no vertical e no horizontal.
// Nesta cidade quem passa muito tempo sem ser notado fica transparente. A mãe do Lipe vai sumindo até sobrar só o avental.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Sala, SofaFrente, Cozinha, MesaFrente, Quarto, Rua, Calendario, Celular,
  Estrela, Brilho, Poeira, Pufe, GESTOS, LIPE, LIPE_PIJAMA, PAI, MAE, GENTE, KID, ADU, INK, wt, boca, dur, V, lerp, ramp, smooth, easeOut,
  pop, kick, pulse, camClose, rnd, clamp} from '../kit';

const CAPA = 36;
const CARTEIRO = {...GENTE[3], roupa: '#e0a43c', bone: '#3a5fa8'};
const PADEIRA = {...GENTE[1], roupa: '#f4f1ea'};

// posição da mão de uma <Pessoa> com o mesmo gesto/braços (side -1 = esquerdo, 1 = direito)
const mao = ({x, y, h, f = 0, gesto = null, braco_e = null, braco_d = null, flip = false}, side = 1) => {
  let [ae, ad] = (GESTOS[gesto] || GESTOS.caido)(f);
  if (braco_e !== null) ae = braco_e; if (braco_d !== null) ad = braco_d;
  const a = side < 0 ? ae : ad, s = h / 760;
  const bx = side * 108 + 205 * side * Math.sin(a), by = -392 + 205 * Math.cos(a);
  return [x + (flip ? -1 : 1) * s * bx, y + s * by];
};

/** pessoa ficando de vidro: op 0..1 (1 = cor toda), com brilhinhos de vidro quando está apagada */
const Vidro = ({op = 1, f = 0, brilhos = true, ...p}) => {
  const s = p.h / 760;
  return (<g>
    <g opacity={op}><Pessoa f={f} {...p} sombra={op > 0.5} /></g>
    {op < 0.9 && <g opacity={0.55 * (1 - op)}><Pessoa f={f} {...p} pele="#d8eefa" cabelo="#c8e4f6" roupa="#e4f3fc" calca="#d0e8f6" sombra={false} /></g>}
    {brilhos && op < 0.8 && [0, 1, 2].map((i) => {
      const t = ((f + i * 23) % 60) / 60;
      return <Brilho key={i} x={p.x + (rnd(`v${i}${p.x}`) - 0.5) * 300 * s} y={p.y - (200 + rnd(`w${i}${p.x}`) * 500) * s} r={30 * Math.sin(Math.PI * t)} />;
    })}
  </g>);
};

/** avental da mãe, alinhado ao tronco de uma <Pessoa> (mesmo balanço) */
const Avental = ({f = 0, x, y, h = ADU, seed = 7, mexe = 0}) => {
  const s = h / 760, bob = 3 * Math.sin(f * 0.11 + seed), tl = 1.2 * Math.sin(f * 0.045 + seed);
  return (<g transform={`translate(${x},${y}) translate(0,${-bob + mexe}) rotate(${tl}) scale(${s})`}>
    <path d="M-60,-560 Q0,-610 60,-560" fill="none" stroke="#f4f1ea" strokeWidth={14} />
    <path d="M-80,-430 L80,-430 L80,-330 L120,-300 L130,-90 L-130,-90 L-120,-300 L-80,-330 Z" fill="#fff6e2" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M-120,-300 L-180,-280 M120,-300 L180,-280" stroke="#fff6e2" strokeWidth={12} strokeLinecap="round" />
    <rect x={-60} y={-250} width={120} height={80} rx={12} fill="#f29ab0" stroke={INK} strokeWidth={6} />
    {[[-70, -380], [60, -360], [-40, -130], [80, -160]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={14} fill="#e06a55" />)}
  </g>);
};

const Geladeira = ({x = 1880, y = 1560}) => (<g>
  <rect x={x - 190} y={y - 960} width={380} height={960} rx={30} fill="#e9f1f5" stroke={INK} strokeWidth={9} />
  <line x1={x - 190} y1={y - 640} x2={x + 190} y2={y - 640} stroke={INK} strokeWidth={8} />
  <rect x={x + 120} y={y - 870} width={22} height={150} rx={10} fill="#9aa8b2" stroke={INK} strokeWidth={5} />
  <rect x={x + 120} y={y - 560} width={22} height={220} rx={10} fill="#9aa8b2" stroke={INK} strokeWidth={5} />
  <rect x={x - 130} y={y - 900} width={90} height={110} fill="#ffd640" stroke={INK} strokeWidth={5} transform={`rotate(-6,${x - 85},${y - 845})`} />
  <circle cx={x - 40} cy={y - 760} r={22} fill="#e0463a" stroke={INK} strokeWidth={5} />
</g>);
const Fogao = ({x = 1700, y = 1560, f = 0, fogo = 1}) => (<g>
  <rect x={x - 230} y={y - 560} width={460} height={560} fill="#f4f1ea" stroke={INK} strokeWidth={9} />
  <rect x={x - 180} y={y - 420} width={360} height={260} rx={14} fill="#3a3f52" stroke={INK} strokeWidth={7} />
  {[-120, -40, 40, 120].map((d) => <circle key={d} cx={x + d} cy={y - 500} r={18} fill="#9aa8b2" stroke={INK} strokeWidth={5} />)}
  {fogo > 0 && [-60, 0, 60].map((d, i) => <path key={d} d={`M${x + d - 25},${y - 570} Q${x + d},${y - 640 - 20 * Math.sin(f * 0.5 + i)} ${x + d + 25},${y - 570} Z`} fill="#ff8a3c" opacity={0.8 * fogo} />)}
</g>);
const Panela = ({x, y, f = 0, vapor = 1}) => (<g>
  {vapor > 0 && [0, 1, 2].map((i) => { const t = ((f + i * 15) % 45) / 45; return <path key={i} d={`M${x - 60 + i * 60},${y - 150 - t * 200} q30,-40 0,-80`} stroke="#ffffff" strokeWidth={12} fill="none" opacity={(1 - t) * 0.7 * vapor} strokeLinecap="round" />; })}
  <rect x={x - 150} y={y - 140} width={300} height={140} rx={20} fill="#c0453a" stroke={INK} strokeWidth={8} />
  <rect x={x - 170} y={y - 160} width={340} height={30} rx={12} fill="#a8352c" stroke={INK} strokeWidth={7} />
  <rect x={x - 230} y={y - 120} width={80} height={24} rx={10} fill="#3a3f52" stroke={INK} strokeWidth={6} />
</g>);
const Colher = ({x, y, rot = 0}) => (<g transform={`rotate(${rot},${x},${y})`}>
  <rect x={x - 12} y={y - 300} width={24} height={300} rx={10} fill="#c08a52" stroke={INK} strokeWidth={6} />
  <ellipse cx={x} cy={y} rx={34} ry={46} fill="#c08a52" stroke={INK} strokeWidth={6} />
</g>);
const Saleiro = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M-38,0 L38,0 L30,-110 L-30,-110 Z" fill="#f4f1ea" stroke={INK} strokeWidth={7} />
  <rect x={-34} y={-150} width={68} height={44} rx={14} fill="#9aa8b2" stroke={INK} strokeWidth={6} />
  {[-14, 0, 14].map((d) => <circle key={d} cx={d} cy={-132} r={4} fill={INK} />)}
</g>);
const Xicara = ({x, y, s = 1, f = 0}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  {[0, 1].map((i) => { const t = ((f + i * 20) % 40) / 40; return <path key={i} d={`M${-20 + i * 40},${-110 - t * 90} q20,-30 0,-60`} stroke="#fff" strokeWidth={9} fill="none" opacity={1 - t} strokeLinecap="round" />; })}
  <path d="M-70,-100 L70,-100 L55,0 L-55,0 Z" fill="#e0583a" stroke={INK} strokeWidth={7} />
  <path d="M68,-80 Q115,-70 100,-35 Q90,-15 60,-25" fill="none" stroke={INK} strokeWidth={9} />
  <ellipse cx={0} cy={4} rx={90} ry={16} fill="#f4f1ea" stroke={INK} strokeWidth={6} />
</g>);
const Roupa = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  {[['#4d79b3', 0], ['#f4b63f', -50], ['#5aa36f', -100]].map(([c, d]) => <rect key={d} x={-110} y={d - 50} width={220} height={50} rx={12} fill={c} stroke={INK} strokeWidth={6} />)}
</g>);
const Mochila = ({x, y, s = 1, cor = '#e0463a'}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-60,-260 Q0,-320 60,-260" fill="none" stroke={INK} strokeWidth={14} />
  <rect x={-120} y={-260} width={240} height={260} rx={50} fill={cor} stroke={INK} strokeWidth={8} />
  <rect x={-80} y={-130} width={160} height={100} rx={20} fill="#ffd640" stroke={INK} strokeWidth={6} />
</g>);
const Prato = ({x, y, s = 1, comida = '#f2a65a'}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={0} rx={110} ry={30} fill="#f4f1ea" stroke={INK} strokeWidth={6} />
  <ellipse cx={0} cy={-14} rx={60} ry={22} fill={comida} stroke={INK} strokeWidth={5} />
</g>);
const Controle = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-70} y={-35} width={140} height={70} rx={30} fill="#3a3f55" stroke={INK} strokeWidth={6} />
  <circle cx={35} cy={-5} r={10} fill="#e0463a" /><circle cx={-35} cy={0} r={12} fill="#cfd3e0" /></g>);
const TV = ({x = 1104, y = 700, f = 0}) => (<g>
  <rect x={x - 300} y={y - 190} width={600} height={380} rx={20} fill="#2a2d3a" stroke={INK} strokeWidth={9} />
  <rect x={x - 270} y={y - 160} width={540} height={320} rx={8} fill={['#6fbdf0', '#f4b63f', '#5aa36f', '#e06a55'][Math.floor(f / 18) % 4]} />
  <circle cx={x - 100 + 40 * Math.sin(f * 0.2)} cy={y} r={60} fill="#fff6e2" opacity={0.7} />
</g>);
const Bolsa = ({x, y}) => (<g><rect x={x - 70} y={y - 60} width={140} height={110} rx={14} fill="#8a5a32" stroke={INK} strokeWidth={7} />
  <rect x={x - 50} y={y - 80} width={60} height={30} fill="#f4f1ea" stroke={INK} strokeWidth={4} transform={`rotate(-8,${x},${y})`} /></g>);
const Cesta = ({x, y}) => (<g><path d={`M${x - 110},${y - 70} L${x + 110},${y - 70} L${x + 85},${y + 30} L${x - 85},${y + 30} Z`} fill="#c08a52" stroke={INK} strokeWidth={7} />
  {[-60, 0, 60].map((d) => <ellipse key={d} cx={x + d} cy={y - 85} rx={45} ry={28} fill="#e8a24a" stroke={INK} strokeWidth={5} />)}</g>);
const Porta = ({x = 300, aberta = 0}) => (<g>
  <rect x={x - 170} y={700} width={340} height={860} fill="#8a5a32" stroke={INK} strokeWidth={9} />
  <rect x={x - 150} y={720} width={300} height={840} fill="#fff2c0" />
  <rect x={x - 150} y={720} width={300 * (1 - 0.6 * aberta)} height={840} fill="#b27a48" stroke={INK} strokeWidth={6} />
</g>);
/** mão grande (vista de perto); dedos e palma somem com 'pontas' e 'palma' (0..1) */
const MaoGrande = ({x, y, s = 1, pontas = 0, palma = 0, f = 0}) => {
  const P = '#e8bd96';
  const dedos = [[-150, -300, -14], [-60, -360, -4], [30, -370, 4], [120, -330, 12]];
  return (<g transform={`translate(${x},${y + 6 * Math.sin(f * 0.1)}) scale(${s})`} opacity={1 - 0.85 * palma}>
    {dedos.map(([dx, dy, r], i) => (<g key={i} transform={`rotate(${r},${dx},${dy + 150})`}>
      <rect x={dx - 38} y={dy + 40} width={76} height={150} rx={36} fill={P} stroke={INK} strokeWidth={8} />
      <g opacity={1 - 0.9 * pontas}><rect x={dx - 38} y={dy} width={76} height={110} rx={36} fill={P} stroke={INK} strokeWidth={8} /></g>
      {pontas > 0 && <rect x={dx - 38} y={dy} width={76} height={110} rx={36} fill="none" stroke="#9fd6fb" strokeWidth={6} strokeDasharray="14 12" opacity={pontas} />}
    </g>))}
    <path d="M-200,-120 Q-280,-200 -250,-260 Q-220,-280 -170,-200 L-150,-140 Z" fill={P} stroke={INK} strokeWidth={8} />
    <rect x={-200} y={-170} width={370} height={330} rx={110} fill={P} stroke={INK} strokeWidth={8} />
    <rect x={-120} y={150} width={220} height={200} fill="#e06a55" stroke={INK} strokeWidth={8} />
  </g>);
};
/** close com transparência (op 0..1) */
const CloseV = ({op = 1, ...p}) => (<div style={{position: 'absolute', inset: 0, opacity: op}}><Close {...p} /></div>);

// ---------------------------------------------------------------- cenas
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1150, 1.0, 1.0 + 0.002 * f]} luz="tarde" desfoque={14}><Cozinha luz="tarde" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="preocupado" look={V(0.4, 0.5)} dx={V(0, 420)} s={0.95} lagrima={(f / 40) % 1} />
    <Texto f={f} linhas={['NESTA CIDADE, QUEM', 'NINGUÉM *VÊ* FICA', '*TRANSPARENTE*']} y={V(170, 120)} size={V(96, 100)} stagger={0} x={V(null, 80)} alinha={V('center', 'left')} maxw={V(null, 1050)} />
  </>);
  const g = f - CAPA, tr = wt(0, 'transparente') - 3;
  const op = lerp(1, 0.25, smooth(ramp(f, tr - 6, tr + 18)));
  return (<Palco cam={[lerp(900, 1250, smooth(ramp(g, 0, dur(0)))), 1250, lerp(1.2, 1.4, smooth(ramp(g, 0, 90))) * (1 + 0.001 * g), lerp(1.0, 1.2, ramp(g, 0, 120))]} luz="vivo">
    <Rua luz="dia" f={f} scroll={f * 1.5} />
    <Pessoa f={f} x={560} y={1790} h={ADU} {...GENTE[0]} seed={3} expr="sorriso" look={0.5} gesto="acena" />
    <Pessoa f={f} x={850} y={1800} h={ADU * 0.95} {...GENTE[2]} seed={5} expr="sorriso" look={-0.5} gesto="segura" flip />
    <Vidro f={f} op={op} x={1500} y={1790} h={ADU} {...GENTE[4]} seed={6} expr={f >= tr ? 'preocupado' : 'neutro'} look={-0.6} gesto={f >= tr ? 'maos_peito' : 'acena'} />
    {f >= tr && <Pufe f={f} x={1500} y={1400} de={tr} r={200} />}
  </Palco>);
};

const s1 = (f) => {
  const de = wt(1, 'dedos') - 3, ma = wt(1, 'maos') - 3, dv = wt(1, 'Devagarinho') - 3, vi = wt(1, 'vidro') - 3;
  if (f < dv) return (<Palco cam={[1104, 1150, (1.5 + 0.1 * smooth(ramp(f, 0, dv))) * (1 + 0.08 * pulse(f, ma, 12)), 1.2 + 0.002 * f]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <MaoGrande f={f} x={1104} y={1250} s={1.3} pontas={smooth(ramp(f, de - 4, de + 14))} palma={smooth(ramp(f, ma, ma + 16)) * 0.7} />
    {f >= de && <Poeira f={f} x={1104} y={800} de={de} r={240} n={10} cor="#bfe6fb" seed={2} />}
  </Palco>);
  const g = f - dv, op = lerp(0.8, 0.12, smooth(ramp(f, dv, vi + 10)));
  return (<Palco cam={[lerp(1000, 1150, smooth(ramp(g, 0, dur(1) - dv))), 1200, lerp(1.3, 1.5, smooth(ramp(g, 0, 70))) * (1 + 0.08 * pulse(f, vi, 14)), lerp(1.05, 1.25, ramp(g, 0, 80))]} luz="vivo">
    <Rua luz="dia" f={f} scroll={f} />
    <Vidro f={f} op={op} x={1104} y={1790} h={ADU} {...GENTE[0]} seed={4} expr={f >= vi ? 'choque' : 'curioso'} look={-0.3} gesto={f >= vi ? 'cabeca' : 'segura'} />
    {f >= vi && <Brilho x={1250} y={1100} r={60 * Math.abs(Math.sin(f * 0.2))} />}
  </Palco>);
};

const s2 = (f) => {
  const ca = wt(2, 'carteiro') - 3, ap = wt(2, 'apagado') - 3, pa = wt(2, 'padaria') - 3;
  if (f < pa) return (<Palco cam={[lerp(900, 1150, smooth(ramp(f, 0, pa))), 1250, 1.4 * (1 + 0.0015 * f) * (1 + 0.08 * pulse(f, ap, 12)), 1.1 + 0.0015 * f]} luz="vivo">
    <Rua luz="dia" f={f} scroll={f * 0.8} />
    <Pessoa f={f} x={lerp(400, 700, ramp(f, 0, 45))} y={1800} h={ADU} {...GENTE[2]} seed={5} expr="neutro" look={0.6} gesto="segura" walk={f < 45 ? 0.5 : 0} />
    <Vidro f={f} op={0.45} x={1250} y={1790} h={ADU} {...CARTEIRO} seed={8} expr={f >= ap ? 'preocupado' : 'sorriso'} look={-0.7} gesto={f >= ca ? 'acena' : 'segura'} />
    <g opacity={0.45}><Bolsa x={1380} y={1450} /></g>
  </Palco>);
  return (<Palco cam={[lerp(1250, 1050, smooth(ramp(f, pa, dur(2)))), 1200, lerp(1.4, 1.6, smooth(ramp(f, pa, dur(2)))), lerp(1.1, 1.3, ramp(f, pa, dur(2)))]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <rect x={500} y={1200} width={1200} height={360} fill="#e8a24a" stroke={INK} strokeWidth={9} />
    <Vidro f={f} op={0.12} x={1104} y={1300} h={ADU} {...PADEIRA} seed={9} expr="sorriso" look={0.3} gesto="segura" />
    <rect x={480} y={1180} width={1240} height={60} rx={14} fill="#c08a52" stroke={INK} strokeWidth={9} />
    <Cesta x={1104 + 30 * Math.sin(f * 0.1)} y={1170} />
    <Pessoa f={f} x={1700} y={1800} h={KID} {...LIPE} seed={2} expr="curioso" look={-0.8} gesto="aponta" flip />
  </Palco>);
};

const s3 = (f) => {
  const ol = wt(3, 'olhar') - 3, ob = wt(3, 'obrigado') - 3, co = wt(3, 'cor') - 3;
  const op = lerp(0.45, 1, smooth(ramp(f, co - 4, co + 14)));
  return (<>
    <Palco cam={[lerp(1100, 1250, smooth(ramp(f, 0, dur(3)))), 1250, lerp(1.35, 1.55, smooth(ramp(f, 0, dur(3)))) * (1 + 0.08 * pulse(f, co, 14)), lerp(1.05, 1.3, ramp(f, 0, dur(3)))]} luz="vivo">
      <Rua luz="dia" f={f} scroll={40} />
      <Vidro f={f} op={op} x={1450} y={1790} h={ADU} {...CARTEIRO} seed={8} expr={f >= co ? 'sorriso' : 'curioso'} look={-0.7} gesto={f >= co ? 'comemora' : 'segura'} flip />
      <g opacity={op}><Bolsa x={1330} y={1450} /></g>
      <Pessoa f={f} x={900} y={1800} h={ADU * 0.95} {...GENTE[1]} seed={3} expr="sorriso" look={0.7} gesto={f >= ob ? 'maos_peito' : f >= ol ? 'acena' : 'segura'} boca={f >= ob && f < co - 6 ? 0.5 + 0.5 * Math.sin(f * 0.9) : 0} />
      {f >= co && <Poeira f={f} x={1450} y={1300} de={co} r={280} n={16} seed={3} />}
    </Palco>
    <Selo f={f} t="OBRIGADO DE VERDADE" y={V(360, 160)} de={ob} size={60} cor="#e0583a" />
  </>);
};

const s4 = (f) => {
  const ce = wt(4, 'celular') - 3, vg = wt(4, 'videogame') - 3, tv = wt(4, 'TV') - 3;
  const cx = f < ce ? 1104 : f < vg ? 1250 : f < tv ? 850 : 1104;
  return (<Palco cam={[lerp(1104, cx, smooth(ramp(f, Math.min(f, tv), Math.min(f, tv) + 10))) + 0 * f, 1200 + kick(f, tv, 6), (f < ce ? 1.15 : 1.4) * (1 + 0.002 * f), (f < ce ? 1.0 : 1.15) + 0.0015 * f]} luz="vivo">
    <Sala luz="dia" f={f} />
    <TV x={420} y={1150} f={f} />
    <Pessoa f={f} x={1250} y={1610} h={ADU} {...PAI} seed={4} expr="neutro" look={-0.3} gesto="segura" tilt={6} />
    <SofaFrente />
    <Celular x={1205} y={1250} h={140} />
    <Pessoa f={f} x={850} y={1830} h={KID} {...LIPE} seed={2} expr="sorriso" look={-0.9} gesto="segura" flip />
    <Controle x={800} y={1510} s={1.1} />
    <Vidro f={f} op={0.85} x={lerp(2300, 1800, ramp(f, 0, 50))} y={1780} h={ADU} {...MAE} seed={7} expr="neutro" look={-0.5} gesto="segura" walk={f < 50 ? 0.5 : 0} flip brilhos={false} />
    <g transform={`translate(${lerp(2300, 1800, ramp(f, 0, 50)) - 140},1440)`}><Roupa x={0} y={0} s={0.9} /></g>
  </Palco>);
};

const s5 = (f) => {
  const tu = wt(5, 'tudo') - 3, ca = wt(5, 'cafe') - 3, ro = wt(5, 'roupa') - 3, mo = wt(5, 'mochila') - 3;
  const p = {f, x: 1300, y: 1780, h: ADU, ...MAE, seed: 7, look: -0.5, gesto: f >= mo ? 'aponta' : f >= ro ? 'segura' : f >= ca ? 'aponta' : 'acena'};
  return (<Palco cam={[lerp(1000, 1100, smooth(ramp(f, 0, dur(5)))), 1250 + kick(f, mo, 6), 1.3 * (1 + 0.0015 * f) * (1 + 0.06 * pulse(f, tu, 12)), 1.05 + 0.0015 * f]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <Vidro {...p} op={0.8} expr="sorriso" brilhos={false} />
    {f >= ca && <Xicara x={720} y={1300} s={pop(f, ca, 8) * 1.1} f={f} />}
    {f >= ro && <Roupa x={980} y={1300} s={pop(f, ro, 8) * 0.9} />}
    {f >= mo && <Mochila x={850} y={1800} s={pop(f, mo, 8) * 0.9} />}
    {[ca, ro, mo].map((t, i) => f >= t && f < t + 12 && <Pufe key={i} f={f} x={[720, 980, 850][i]} y={[1220, 1220, 1700][i]} de={t} r={120} />)}
  </Palco>);
};

const s6 = (f) => (<>
  <Palco cam={[lerp(1350, 1150, smooth(ramp(f, 0, dur(6)))), 1080, lerp(1.4, 1.25, smooth(ramp(f, 0, dur(6)))), lerp(1.2, 1.05, ramp(f, 0, dur(6)))]} luz="vivo">
    <Sala luz="dia" f={f} />
    <TV x={420} y={1150} f={f} />
    <Pessoa f={f} x={1250} y={1610} h={ADU} {...PAI} seed={4} expr="sorriso" look={-0.3} gesto="segura" tilt={6} />
    <SofaFrente />
    <Celular x={1205} y={1250} h={140} />
    <Pessoa f={f} x={850} y={1830} h={KID} {...LIPE} seed={2} expr="sorriso" look={-0.9} gesto="segura" flip />
    <Controle x={800} y={1510} s={1.1} />
    <Vidro f={f} op={0.65} x={1620} y={1780} h={ADU} {...MAE} seed={7} expr="preocupado" look={-0.6} gesto="maos_peito" />
  </Palco>
  <Selo f={f} t="NINGUÉM PERGUNTAVA" y={V(360, 160)} de={4} size={60} cor="#4d79b3" />
</>);

const s7 = (f) => {
  const sa = wt(7, 'sal') - 3, sl = wt(7, 'saleiro') - 3, so = wt(7, 'sozinho') - 3;
  const t = smooth(ramp(f, sl, so + 25));
  const sx = lerp(1420, 820, t), sy = lerp(1290, 1180, t) - 160 * Math.sin(Math.PI * t);
  return (<Palco cam={[lerp(1080, 900, smooth(ramp(f, sl, so + 20))), 1200, lerp(1.3, 1.5, smooth(ramp(f, 0, dur(7)))) * (1 + 0.08 * pulse(f, so, 14)), lerp(1.1, 1.3, ramp(f, 0, dur(7)))]} luz="tarde">
    <Cozinha luz="tarde" f={f} />
    <Vidro f={f} op={0.4} x={1450} y={1580} h={ADU} {...MAE} seed={7} expr="sorriso" look={-0.6} gesto="segura" />
    <Pessoa f={f} x={1104} y={1580} h={ADU} {...PAI} seed={4} expr="neutro" look={0.6} gesto="segura" />
    <Pessoa f={f} x={720} y={1580} h={KID} {...LIPE} seed={2} expr={f >= so ? 'choque' : f >= sl ? 'curioso' : 'sorriso'} look={0.8} gesto={f >= so ? 'maos_peito' : f >= sa ? 'aponta' : 'segura'} boca={boca(7, f, 'pediu', 'sal')} />
    <MesaFrente />
    <Celular x={1104} y={1260} h={110} />
    <Prato x={720} y={1300} s={0.8} /><Prato x={1450} y={1300} s={0.8} comida="#5aa36f" />
    <Saleiro x={sx} y={sy} rot={10 * Math.sin(f * 0.2) * t} />
    {f >= so && <Brilho x={sx + 60} y={sy - 120} r={40 * Math.abs(Math.sin(f * 0.2))} />}
  </Palco>);
};

const s8 = (f) => (<>
  <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, 0), 1.0 + 0.002 * f]} luz="tarde" desfoque={14}><Cozinha luz="tarde" f={f} /></Palco>
  <Close f={f} {...LIPE} expr="choque" look={V(0.5, 0.5)} dx={V(0, 380)} s={0.95} boca={boca(8, f)} />
</>);

const s9 = (f) => (<>
  <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, 0), 1.0 + 0.002 * f]} luz="tarde" desfoque={14}><Cozinha luz="tarde" f={f} /></Palco>
  <CloseV op={0.5} f={f} {...MAE} expr="sorriso" look={V(-0.4, 0.5)} dx={V(0, 380)} s={0.95} boca={boca(9, f)} />
</>);

const s10 = (f) => {
  const lu = wt(10, 'luz') - 3, ge = wt(10, 'geladeira') - 3, br = wt(10, 'braco') - 3;
  return (<Palco cam={[lerp(1450, 1650, smooth(ramp(f, ge - 10, br))), lerp(1250, 1150, smooth(ramp(f, ge - 10, br))), lerp(1.3, 1.6, smooth(ramp(f, ge - 10, br + 10))) + kick(f, ge, 0.02), lerp(1.05, 1.4, ramp(f, 0, dur(10)))]} luz="tarde">
    <Cozinha luz="tarde" f={f} />
    <Geladeira x={1800} />
    <Vidro f={f} op={0.3} x={1750} y={1780} h={ADU} {...MAE} seed={7} expr="sorriso" look={-0.6} gesto="aponta" flip={false} />
    <Pessoa f={f} x={1330} y={1800} h={KID} {...LIPE} seed={2} expr={f >= ge ? 'choque' : f >= lu ? 'curioso' : 'preocupado'} look={0.8} gesto={f >= br ? 'aponta' : f >= ge ? 'maos_peito' : 'segura'} />
  </Palco>);
};

const s11 = (f) => {
  const su = wt(11, 'sumindo') - 3, re = wt(11, 'reparou') - 3, ja = wt(11, 'jantar') - 3, me = wt(11, 'mesa') - 3;
  const dia = 3 + Math.floor(clamp(f / 12, 0, 6));
  if (f < ja) return (<>
    <Palco cam={[lerp(1400, 1500, ramp(f, 0, ja)), 1150, lerp(1.25, 1.4, smooth(ramp(f, 0, ja))) + kick(f, re, 0.02), lerp(1.05, 1.2, ramp(f, 0, ja))]} luz="tarde">
      <Sala luz="tarde" f={f} />
      <Calendario x={1500} y={640} dia={String(dia)} mes="DEZ" s={1.3} />
      <TV x={420} y={1150} f={f} />
      <Pessoa f={f} x={1250} y={1610} h={ADU} {...PAI} seed={4} expr="neutro" look={-0.3} gesto="segura" tilt={6} />
      <SofaFrente />
      <Celular x={1205} y={1250} h={140} />
      <Vidro f={f} op={lerp(0.5, 0.12, smooth(ramp(f, su, re + 10)))} x={1720} y={1780} h={ADU} {...MAE} seed={7} expr="preocupado" look={-0.6} gesto="segura" />
    </Palco>
    <Selo f={f} t="E NINGUÉM REPAROU" y={V(360, 160)} de={re} size={60} cor="#4d79b3" />
  </>);
  return (<Palco cam={[1104, 1200, 1.4 * (1 + 0.003 * (f - ja)), 1.15 + 0.002 * f]} luz="tarde">
    <Cozinha luz="tarde" f={f} />
    <Pessoa f={f} x={1104} y={1580} h={ADU} {...PAI} seed={4} expr="neutro" look={0.1} gesto="segura" />
    <Pessoa f={f} x={720} y={1580} h={KID} {...LIPE} seed={2} expr="neutro" look={0.4} gesto="segura" />
    <MesaFrente />
    <Celular x={1104} y={1260} h={110} />
    {[[720, ja], [1104, ja + 6], [1450, me]].map(([x, t], i) => f >= t && <g key={i}><Prato x={x} y={1300} s={pop(f, t, 8) * 0.8} comida={['#f2a65a', '#e0583a', '#5aa36f'][i]} /></g>)}
    {f >= me && <Pufe f={f} x={1450} y={1250} de={me} r={110} />}
  </Palco>);
};

const s12 = (f) => {
  const ac = wt(12, 'acordou') - 3, si = wt(12, 'silencio') - 3;
  const sent = smooth(ramp(f, ac, ac + 12));
  return (<Palco cam={[lerp(1700, 1500, smooth(ramp(f, 0, dur(12)))), 1200, lerp(1.5, 1.7, smooth(ramp(f, 0, dur(12)))) * (1 + 0.08 * pulse(f, si, 14)), lerp(1.1, 1.35, ramp(f, 0, dur(12)))]} luz="vivo">
    <Quarto luz="dia" f={f} />
    {sent < 0.5 ? <g transform="rotate(80,1600,1250)"><Pessoa f={f} x={1600} y={1250} h={KID * 0.8} {...LIPE_PIJAMA} seed={2} expr="neutro" gesto="segura" sombra={false} /></g>
      : <Pessoa f={f} x={1800} y={1580} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= si ? 'curioso' : 'neutro'} look={-0.8} gesto={f >= si ? 'cabeca' : 'acena'} />}
    {sent < 0.5 && <rect x={1550} y={1190} width={430} height={140} rx={30} fill="#f29ab0" stroke={INK} strokeWidth={8} />}
    {f >= si && <Selo f={f} t="SILÊNCIO" y={V(360, 160)} de={si} size={60} cor="#9b6bb5" />}
  </Palco>);
};

const s13 = (f) => {
  const av = wt(13, 'avental') - 3, pa = wt(13, 'panela') - 3, so = wt(13, 'sozinho') - 3;
  const p = {x: 1420, y: 1780, h: ADU, seed: 7};
  const rot = 18 * Math.sin(f * 0.25);
  return (<Palco cam={[lerp(1150, 1550, smooth(ramp(f, 0, av + 10))), lerp(1300, 1150, smooth(ramp(f, 0, av + 10))), lerp(1.3, 1.65, smooth(ramp(f, 0, dur(13)))) * (1 + 0.08 * pulse(f, so, 14)), lerp(1.05, 1.35, ramp(f, 0, dur(13)))]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <Fogao x={1880} f={f} />
    <Panela x={1880} y={1000} f={f} />
    <Vidro f={f} op={0.05} {...p} {...MAE} expr="sorriso" look={0.4} gesto="segura" brilhos />
    <Avental f={f} {...p} mexe={4 * Math.sin(f * 0.25)} />
    <Colher x={1840 + 40 * Math.sin(f * 0.25)} y={930} rot={-35 + rot} />
    <Pessoa f={f} x={900} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= so ? 'choque' : f >= av ? 'curioso' : 'neutro'} look={0.8} gesto={f >= so ? 'maos_peito' : 'segura'} />
  </Palco>);
};

const s14 = (f) => (<>
  <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, 0), 1.0 + 0.002 * f]} luz="vivo" desfoque={14}><Cozinha luz="dia" f={f} /></Palco>
  <Close f={f} {...LIPE_PIJAMA} expr="preocupado" look={V(0.6, 0.5)} dx={V(0, 380)} s={0.95} boca={boca(14, f)} />
</>);

const s15 = (f) => {
  const se = wt(15, 'sempre') - 3;
  return (<>
    <Palco cam={[1600, 1100, camClose(f, 1.6, 1.45, 0), 1.3 + 0.002 * f]} luz="vivo" desfoque={14}><Cozinha luz="dia" f={f} /><Fogao x={1700} f={f} /><Avental f={f} x={1600} y={1780} /></Palco>
    <CloseV op={lerp(0.12, 0.25, smooth(ramp(f, se, se + 15)))} f={f} {...MAE} expr="sorriso" look={V(0.3, 0.5)} dx={V(0, 380)} s={0.95} boca={boca(15, f)} />
    <div style={{position: 'absolute', inset: 0}}><svg viewBox="0 0 2208 2208" width="100%" height="100%" preserveAspectRatio="xMidYMid slice"><Poeira f={f} x={1104} y={1000} de={0} r={500} n={18} cor="#bfe6fb" seed={15} /></svg></div>
  </>);
};

const s16 = (f) => {
  const en = wt(16, 'entendeu') - 3, ol = wt(16, 'olhava') - 3;
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, 0), 1.0 + 0.002 * f]} luz="tarde" desfoque={14}><Cozinha luz="tarde" f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr={f >= ol ? 'preocupado' : f >= en ? 'curioso' : 'choque'} look={V(0.4, 0.5)} dx={V(0, 380)} s={0.95} lagrima={f >= ol ? ((f - ol) / 45) % 1 : 0} />
    <Selo f={f} t="ELA SUMIA QUANDO NINGUÉM OLHAVA" y={V(360, 160)} x={V(null, 560)} de={ol - 20} size={V(46, 50)} cor="#e0583a" />
  </>);
};

const s17 = (f) => {
  const co = wt(17, 'correu') - 3, ab = wt(17, 'abracou') - 3, ol = wt(17, 'olhou') - 3;
  const xl = lerp(500, 1380, smooth(ramp(f, co, ab)));
  return (<Palco cam={[lerp(1000, 1450, smooth(ramp(f, co, ab + 10))), 1200, lerp(1.3, 1.7, smooth(ramp(f, 0, dur(17)))) * (1 + 0.06 * pulse(f, ab, 12)), lerp(1.05, 1.4, ramp(f, 0, dur(17)))]} luz="tarde">
    <Cozinha luz="tarde" f={f} />
    <Fogao x={1800} f={f} fogo={0} />
    <Vidro f={f} op={0.06} x={1600} y={1780} h={ADU} {...MAE} seed={7} expr="sorriso" look={-0.6} gesto={f >= ab ? 'abraco' : 'segura'} flip />
    <Avental f={f} x={1600} y={1780} />
    <Pessoa f={f} x={xl} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= ol ? 'preocupado' : 'neutro'} look={f >= ol ? 0.9 : 0.8} gesto={f >= ab ? 'abraco' : 'run'} run={f >= co && f < ab ? true : null} tilt={f >= ol ? -8 : null} />
    {f >= ab && <Brilho x={1550} y={1200} r={40 * Math.abs(Math.sin(f * 0.15))} />}
  </Palco>);
};

const s18 = (f) => (<>
  <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, 0), 1.0 + 0.002 * f]} luz="tarde" desfoque={14}><Cozinha luz="tarde" f={f} /></Palco>
  <Close f={f} {...LIPE_PIJAMA} expr="sorriso" look={V(0.5, 0.5)} dx={V(0, 380)} s={0.95} boca={boca(18, f)} lagrima={(f / 45) % 1} />
</>);

const s19 = (f) => {
  const so = wt(19, 'sorriso') - 3, ol = wt(19, 'olhos') - 3, ca = wt(19, 'cabelo') - 3, ma = wt(19, 'maos') - 3, bl = wt(19, 'blusa') - 3;
  if (f >= ol && f < ca) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, ol), 1.0 + 0.002 * f]} luz="tarde" desfoque={14}><Cozinha luz="tarde" f={f} /></Palco>
    <CloseV op={lerp(0.5, 0.75, ramp(f, ol, ca))} f={f} {...MAE} expr="sorriso" look={V(-0.3, 0.5)} dx={V(0, 380)} s={0.95} lagrima={((f - ol) / 40) % 1} />
  </>);
  const op = f < ol ? lerp(0.06, 0.4, smooth(ramp(f, so - 4, so + 15))) : lerp(0.7, 1, smooth(ramp(f, ca, bl + 15)));
  return (<Palco cam={[1500, lerp(1150, 1250, ramp(f, 0, dur(19))), lerp(1.7, 1.45, smooth(ramp(f, ca, bl + 10))) * (1 + 0.06 * pulse(f, bl, 12)), lerp(1.35, 1.15, ramp(f, 0, dur(19)))]} luz="tarde">
    <Cozinha luz="tarde" f={f} />
    <Fogao x={1800} f={f} fogo={0} />
    <circle cx={1600} cy={1300} r={lerp(200, 600, op)} fill="url(#kLuzAmarela)" opacity={op} />
    <Vidro f={f} op={op} x={1600} y={1780} h={ADU} {...MAE} seed={7} expr="sorriso" look={-0.6} gesto={f >= ma ? 'abraco' : 'segura'} flip brilhos={false} lagrima={f >= ca ? ((f / 45) % 1) : 0} />
    {op < 0.95 && <Avental f={f} x={1600} y={1780} />}
    <Pessoa f={f} x={1380} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr="sorriso" look={0.9} gesto="abraco" tilt={-8} />
    {[so, ca, ma, bl].map((t, i) => f >= t && <Poeira key={i} f={f} x={1600} y={[1100, 1050, 1350, 1400][i]} de={t} r={240} n={12} seed={30 + i} />)}
  </Palco>);
};

const s20 = (f) => {
  const ap = wt(20, 'apareceu') - 3, la = wt(20, 'largou') - 3, ba = wt(20, 'baixinho') - 3;
  const xp = lerp(250, 720, smooth(ramp(f, ap, ap + 25)));
  const caiu = smooth(ramp(f, la, la + 12));
  return (<Palco cam={[lerp(850, 1050, smooth(ramp(f, la, ba))), 1200, lerp(1.35, 1.25, smooth(ramp(f, la, ba))) * (1 + 0.002 * f), lerp(1.15, 1.05, ramp(f, 0, dur(20))) + 0.001 * f]} luz="tarde">
    <Cozinha luz="tarde" f={f} />
    <Porta x={420} aberta={smooth(ramp(f, ap - 10, ap + 5))} />
    <Pessoa f={f} x={1420} y={1780} h={ADU} {...MAE} seed={7} expr={f >= ba ? 'sorriso' : 'curioso'} look={-0.8} gesto="abraco" flip />
    <Pessoa f={f} x={1200} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr="sorriso" look={-0.8} gesto="abraco" tilt={-8} />
    <Pessoa f={f} x={xp} y={1790} h={ADU} {...PAI} seed={4} expr={f >= ba ? 'sorriso' : f >= la ? 'choque' : 'neutro'} look={0.8} gesto={f >= ba ? 'maos_peito' : f >= la ? 'ombros' : 'segura'} walk={f >= ap && f < ap + 25 ? 0.5 : 0} boca={boca(20, f, 'obrigado', 'amor')} />
    {f < la ? <Celular x={xp + 75} y={1440} h={120} /> : <Celular x={xp + 75 + 60 * caiu} y={lerp(1440, 1770, caiu)} h={120} />}
  </Palco>);
};

const s21 = (f) => {
  const br = wt(21, 'brilhava') - 3;
  return (<Palco cam={[1450, 1200, lerp(1.4, 1.65, smooth(ramp(f, 0, dur(21)))) * (1 + 0.08 * pulse(f, br, 14)), lerp(1.1, 1.3, ramp(f, 0, dur(21)))]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <circle cx={1450} cy={1250} r={700 + 60 * Math.sin(f * 0.2)} fill="url(#kLuzAmarela)" />
    <Pessoa f={f} x={1450} y={1780} h={ADU} {...MAE} seed={7} expr="sorriso" look={0} gesto="comemora" />
    {[0, 1, 2, 3, 4].map((i) => <Estrela key={i} x={1450 + 380 * Math.cos(f * 0.05 + i * 1.26)} y={1250 + 380 * Math.sin(f * 0.05 + i * 1.26)} r={50} s={pop(f, i * 4, 8)} />)}
    {f >= br && <Poeira f={f} x={1450} y={1100} de={br} r={400} n={22} seed={21} />}
  </Palco>);
};

const s22 = (f) => {
  const co = wt(22, 'come') - 3, ol = wt(22, 'olhar') - 3, ob = wt(22, 'obrigado') - 3;
  return (<Palco cam={[lerp(1000, 1250, smooth(ramp(f, 0, dur(22)))), 1200 + kick(f, ob, 6), 1.3 * (1 + 0.0015 * f) * (1 + 0.06 * pulse(f, ob, 12)), 1.05 + 0.0015 * f]} luz="tarde">
    <Cozinha luz="tarde" f={f} />
    <Pessoa f={f} x={1450} y={1580} h={ADU} {...MAE} seed={7} expr="sorriso" look={-0.6} gesto={f >= ob ? 'maos_peito' : 'segura'} />
    <Pessoa f={f} x={1104} y={1580} h={ADU} {...PAI} seed={4} expr="sorriso" look={0.8} gesto={f >= ol ? 'acena' : 'segura'} boca={f >= ob ? 0.5 + 0.5 * Math.sin(f * 0.9) : 0} />
    <Pessoa f={f} x={720} y={1580} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.9} gesto={f >= ol ? 'acena' : 'segura'} boca={f >= ob ? 0.5 + 0.5 * Math.sin(f * 0.8) : 0} />
    <MesaFrente />
    <Prato x={720} y={1300} s={0.8} /><Prato x={1104} y={1300} s={0.8} comida="#e0583a" /><Prato x={1450} y={1300} s={0.8} comida="#5aa36f" />
    {f >= co && <Xicara x={900} y={1300} s={0.6} f={f} />}
    {f >= ob && <Poeira f={f} x={1450} y={1000} de={ob} r={260} n={14} seed={22} />}
  </Palco>);
};

const s23 = (f) => {
  const ol = wt(23, 'Olha') - 3, re = wt(23, 'repara') - 3;
  return (<>
    <Palco cam={[1104, 1150, 1.05 * (1 + 0.0015 * f), 1.0 + 0.0015 * f]} luz="tarde">
      <Sala luz="tarde" f={f} />
      <circle cx={1104} cy={1250} r={650} fill="url(#kLuzAmarela)" />
      <Pessoa f={f} x={1250} y={1780} h={ADU} {...MAE} seed={7} expr="sorriso" look={-0.4} gesto="abraco" />
      <Pessoa f={f} x={1600} y={1790} h={ADU} {...PAI} seed={4} expr="sorriso" look={-0.6} gesto="abraco" flip />
      <Pessoa f={f} x={950} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} gesto="abraco" />
      <Poeira f={(f % 70)} x={1104} y={900} de={0} r={320} n={22} seed={9} />
    </Palco>
    <Moral f={f} de={4} linhas={f < re - 30 ? ['MÃE NÃO SOME', 'DE UMA *VEZ*.'] : f < ol ? ['ELA VAI SUMINDO', 'QUANDO NINGUÉM', '*REPARA*.'] : ['OLHA PRA', 'ELA *HOJE*.']} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23];
