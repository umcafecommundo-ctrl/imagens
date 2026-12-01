// Fábula "A sombra do pai" (02/12/2026) — original. Mesmas cenas no vertical e no horizontal.
// Nesta cidade a sombra de cada pessoa mostra o que ela sente. A do pai vira, de madrugada, a de um menino sozinho.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Sala, SofaFrente, Cozinha, MesaFrente, Quarto, Patio, Rua, Quintal, Cachorro, Calendario,
  Estrela, Brilho, Poeira, Pufe, Bola, GESTOS, LIPE, LIPE_PIJAMA, PAI, GENTE, KID, ADU, INK, wt, boca, dur, V, lerp, ramp, smooth, easeOut,
  pop, kick, pulse, camClose, rnd, clamp} from '../kit';

const CAPA = 36;
const SIL = '#2c2446';
const SILC = {pele: SIL, cabelo: SIL, roupa: SIL, calca: SIL, barba: false, oculos: false, bone: null};
const PAI_N = {...PAI, roupa: '#7a8aa8'};   // pai de camiseta à noite

// posição da mão (side -1 = braço esquerdo, 1 = direito) de uma <Pessoa> com o mesmo gesto/braços
const mao = ({x, y, h, f = 0, gesto = null, braco_e = null, braco_d = null, flip = false}, side = 1) => {
  let [ae, ad] = (GESTOS[gesto] || GESTOS.caido)(f);
  if (braco_e !== null) ae = braco_e; if (braco_d !== null) ad = braco_d;
  const a = side < 0 ? ae : ad, s = h / 760;
  const bx = side * 108 + 205 * side * Math.sin(a), by = -392 + 205 * Math.cos(a);
  return [x + (flip ? -1 : 1) * s * bx, y + s * by];
};

/** sombra viva: a mesma pessoa em silhueta escura (com olhos), projetada na parede ou no chão */
const Sombra = ({op = 0.82, rot = 0, ...p}) => (
  <g opacity={op} transform={rot ? `rotate(${rot},${p.x},${p.y})` : undefined}><Pessoa {...p} {...SILC} sombra={false} /></g>
);

/** sombra de menino sentado abraçando os joelhos; lev 0..1 levanta a cabeça; sorri 0..1 */
const SombraMenino = ({f, x, y, s = 1, lev = 0, sorri = 0, op = 0.85}) => {
  const cab = lerp(28, -6, lev);
  return (<g opacity={op} transform={`translate(${x},${y + 3 * Math.sin(f * 0.08)}) scale(${s})`}>
    <ellipse cx={0} cy={-150} rx={150} ry={170} fill={SIL} stroke={INK} strokeWidth={8} />
    <ellipse cx={120} cy={-170} rx={95} ry={120} fill={SIL} stroke={INK} strokeWidth={8} />
    <path d="M-60,-250 C40,-210 120,-180 170,-170" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <ellipse cx={170} cy={-20} rx={110} ry={30} fill={SIL} />
    <g transform={`rotate(${cab},20,-300)`}>
      <circle cx={40} cy={-390} r={125} fill={SIL} stroke={INK} strokeWidth={8} />
      <path d="M-60,-470 Q0,-540 90,-500 Q140,-480 150,-430" fill={SIL} stroke={INK} strokeWidth={8} />
      <ellipse cx={20} cy={-395} rx={16} ry={lerp(8, 20, lev)} fill="#fff6e2" /><ellipse cx={95} cy={-395} rx={16} ry={lerp(8, 20, lev)} fill="#fff6e2" />
      <path d={`M15,${-335} Q57,${-335 + lerp(-14, 26, sorri)} 100,-335`} fill="none" stroke="#fff6e2" strokeWidth={9} strokeLinecap="round" />
    </g>
  </g>);
};

/** passarinho de sombra (feito com as mãos); bate asa */
const Passaro = ({f, x, y, s = 1, op = 0.88, flip = false}) => {
  const a = 30 * Math.sin(f * 0.6);
  return (<g opacity={op} transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
    <path d={`M-20,-10 L-150,${-120 - a} L-60,-20 Z`} fill={SIL} stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={0} rx={95} ry={50} fill={SIL} stroke={INK} strokeWidth={6} />
    <path d="M-80,0 L-170,-30 L-160,40 Z" fill={SIL} stroke={INK} strokeWidth={6} />
    <circle cx={85} cy={-35} r={42} fill={SIL} stroke={INK} strokeWidth={6} />
    <path d="M120,-40 L165,-28 L120,-18 Z" fill={SIL} stroke={INK} strokeWidth={5} />
    <circle cx={95} cy={-45} r={8} fill="#fff6e2" />
    <path d={`M20,${-10} L${-90},${-110 + a} L30,-30 Z`} fill={SIL} stroke={INK} strokeWidth={6} />
  </g>);
};
const Coelho = ({x, y, s = 1, f = 0, op = 0.88}) => (<g opacity={op} transform={`translate(${x},${y + 10 * Math.abs(Math.sin(f * 0.25))}) scale(${s})`}>
  <ellipse cx={-40} cy={-260} rx={30} ry={110} fill={SIL} stroke={INK} strokeWidth={6} transform="rotate(-12,-40,-260)" />
  <ellipse cx={30} cy={-260} rx={30} ry={110} fill={SIL} stroke={INK} strokeWidth={6} transform="rotate(14,30,-260)" />
  <circle cx={0} cy={-120} r={80} fill={SIL} stroke={INK} strokeWidth={6} />
  <circle cx={30} cy={-130} r={9} fill="#fff6e2" />
  <ellipse cx={-30} cy={0} rx={110} ry={80} fill={SIL} stroke={INK} strokeWidth={6} />
</g>);
const Dino = ({x, y, s = 1, f = 0, op = 0.88}) => (<g opacity={op} transform={`translate(${x},${y}) scale(${s})`}>
  <path d={`M-320,0 Q-200,-40 -120,-120 Q-40,-200 60,-170 L90,-330 Q100,-400 170,-400 Q240,-395 230,-350 L160,-330 L150,-150 Q190,-60 120,0 Z`} fill={SIL} stroke={INK} strokeWidth={7} transform={`rotate(${4 * Math.sin(f * 0.2)},0,0)`} />
  <circle cx={185} cy={-370} r={10} fill="#fff6e2" />
  {[-80, 0, 80].map((d) => <path key={d} d={`M${d - 40},${-150 - d * 0.3} l30,-50 l30,50 Z`} fill={SIL} stroke={INK} strokeWidth={5} />)}
</g>);

/** lanterna na mão (hx,hy) com cone de luz até o alvo (tx,ty) */
const Lanterna = ({hx, hy, tx, ty, on = 1, r = 260}) => (<g>
  {on > 0 && <polygon points={`${hx},${hy - 18} ${hx},${hy + 18} ${tx},${ty + r} ${tx},${ty - r}`} fill="#fff2a8" opacity={0.22 * on} />}
  {on > 0 && <circle cx={tx} cy={ty} r={r} fill="url(#kLuzAmarela)" opacity={on} />}
  <rect x={hx - 55} y={hy - 22} width={80} height={44} rx={10} fill="#e0463a" stroke={INK} strokeWidth={6} />
  <rect x={hx + 20} y={hy - 30} width={26} height={60} rx={6} fill="#ffd640" stroke={INK} strokeWidth={6} />
</g>);

const QuebraCabeca = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-60,-60 L-10,-60 A22,22 0 1 1 10,-60 L60,-60 L60,-10 A22,22 0 1 0 60,10 L60,60 L-60,60 Z" fill="#5aa36f" stroke={INK} strokeWidth={7} /></g>);
const Controle = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-30} y={-80} width={60} height={160} rx={18} fill="#3a3f55" stroke={INK} strokeWidth={6} />
  <circle cx={0} cy={-45} r={12} fill="#e0463a" />{[-10, 20, 50].map((d) => <circle key={d} cx={0} cy={d} r={8} fill="#cfd3e0" />)}</g>);
const Pasta = ({x, y}) => (<g><rect x={x - 70} y={y - 50} width={140} height={100} rx={12} fill="#7a4a2a" stroke={INK} strokeWidth={7} />
  <path d={`M${x - 30},${y - 50} L${x - 30},${y - 75} L${x + 30},${y - 75} L${x + 30},${y - 50}`} fill="none" stroke={INK} strokeWidth={7} /></g>);
const Porta = ({x, luz = 0}) => (<g>
  <rect x={x - 150} y={760} width={300} height={800} fill="#8a5a32" stroke={INK} strokeWidth={9} />
  <rect x={x - 130} y={780} width={260} height={780} fill={luz > 0 ? '#ffd56a' : '#3a3050'} stroke={INK} strokeWidth={6} />
  <rect x={x - 130} y={780} width={260 * (1 - 0.45 * luz)} height={780} fill="#9a6a3e" stroke={INK} strokeWidth={6} />
  {luz > 0 && <circle cx={x + 60} cy={1200} r={420 * luz} fill="url(#kLuzAmarela)" />}
</g>);

// ---------------------------------------------------------------- cenas
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1150, 1.0, 1.0 + 0.002 * f]} luz="noite_fab" desfoque={14}><Sala luz="noite" f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr="preocupado" look={V(0.4, 0.5)} dx={V(0, 420)} s={0.95} lagrima={(f / 40) % 1} />
    <Texto f={f} linhas={['NESTA CIDADE, A *SOMBRA*', 'MOSTRA O QUE', 'VOCÊ *SENTE*']} y={V(170, 120)} size={V(96, 100)} stagger={0} x={V(null, 80)} alinha={V('center', 'left')} maxw={V(null, 1050)} />
  </>);
  const g = f - CAPA, ve = wt(0, 'verdade') - 3;
  return (<Palco cam={[lerp(900, 1250, smooth(ramp(g, 0, dur(0)))), 1250, lerp(1.2, 1.35, smooth(ramp(g, 0, 90))) * (1 + 0.001 * g), lerp(1.0, 1.2, ramp(g, 0, 120))]} luz="vivo">
    <Rua luz="dia" f={f} scroll={f * 1.5} />
    {[[560, GENTE[0], 'sorriso', 'acena'], [1104, GENTE[2], 'curioso', 'segura'], [1650, GENTE[1], 'sorriso', 'maos_peito']].map(([x, c, e, g2], i) => (
      <g key={i}>
        <Sombra f={f} x={x + 170} y={1700} h={ADU * 1.05} seed={i + 10} expr={e} gesto={i === 1 ? 'cabeca' : 'comemora'} op={0.55 + 0.3 * smooth(ramp(f, ve - 10, ve))} rot={-6} />
        <Pessoa f={f} x={x} y={1790} h={ADU} {...c} seed={i + 2} expr={e} look={0.3} gesto={g2} />
      </g>))}
    {f >= ve && <Brilho x={1300} y={900} r={60 * Math.abs(Math.sin(f * 0.15))} />}
  </Palco>);
};

const s1 = (f) => {
  const pu = wt(1, 'pula') - 3, da = wt(1, 'danca') - 3, pa = wt(1, 'parada') - 3;
  const pulo = f >= pu ? Math.abs(Math.sin((f - pu) * 0.22)) * 160 : 0;
  return (<Palco cam={[lerp(1000, 1200, smooth(ramp(f, 0, dur(1)))), 1250 + kick(f, pu, 8), 1.35 * (1 + 0.0015 * f) * (1 + 0.08 * pulse(f, da, 14)), 1.1 + 0.0015 * f]} luz="vivo">
    <Patio luz="dia" f={f} />
    <Sombra f={f} x={1350} y={1700 - pulo} h={ADU * 1.05} seed={11} expr="sorriso" gesto={f >= da ? 'comemora' : 'acena'} rot={f >= da ? 10 * Math.sin(f * 0.25) : -4} />
    <Pessoa f={f} x={950} y={1790} h={ADU} {...GENTE[1]} seed={3} expr={f >= pa ? 'sorriso' : 'neutro'} look={f >= pa ? 0.7 : 0} gesto="segura" />
    {f >= da && <Poeira f={f} x={1350} y={1300} de={da} r={260} n={12} seed={1} />}
  </Palco>);
};

const s2 = (f) => {
  const me = wt(2, 'medo') - 3, es = wt(2, 'esconde') - 3;
  const enc = smooth(ramp(f, es, es + 15));
  return (<Palco cam={[lerp(1150, 1050, ramp(f, 0, dur(2))), lerp(1250, 1400, smooth(ramp(f, es, es + 20))), lerp(1.3, 1.6, smooth(ramp(f, 0, dur(2)))), lerp(1.05, 1.3, ramp(f, 0, dur(2)))]} luz="tarde">
    <Rua luz="tarde" f={f} />
    <Sombra f={f} x={lerp(1350, 1150, enc)} y={1760} h={lerp(ADU, ADU * 0.5, enc)} seed={12} expr="medo" gesto="cabeca" rot={-4} />
    <Pessoa f={f} x={1050} y={1790} h={ADU} {...GENTE[3]} seed={4} expr={f >= me ? 'medo' : 'curioso'} look={0.6} gesto={f >= es ? 'maos_peito' : 'segura'} />
    <Cachorro f={f} x={1800} y={1800} h={260} flip />
  </Palco>);
};

const s3 = (f) => {
  const bo = wt(3, 'boca') - 3, na = wt(3, 'nao') - 3;
  return (<>
    <Palco cam={[lerp(1000, 1250, smooth(ramp(f, 0, na))), 1150, lerp(1.25, 1.5, smooth(ramp(f, 0, dur(3)))) + kick(f, na, 0.03), lerp(1.05, 1.25, ramp(f, 0, dur(3)))]} luz="vivo">
      <Sala luz="dia" f={f} />
      <Sombra f={f} x={1330} y={1560} h={ADU * 1.1} seed={13} expr={f >= na ? 'preocupado' : 'neutro'} gesto={f >= na ? 'cabeca' : 'segura'} tilt={f >= na ? 10 : null} />
      <Pessoa f={f} x={1000} y={1790} h={ADU} {...GENTE[0]} seed={5} expr="sorriso" look={0.2} gesto={f >= bo ? 'ombros' : 'acena'} boca={f >= bo && f < na ? 0.5 + 0.5 * Math.sin(f * 0.9) : 0} />
    </Palco>
    <Selo f={f} t="A SOMBRA, NÃO." y={V(360, 160)} de={na} size={66} cor="#4d79b3" />
  </>);
};

const s4 = (f) => {
  const ca = wt(4, 'cambalhota') - 4, ch = wt(4, 'chutava') - 3, ac = wt(4, 'acenava') - 3;
  const giro = f >= ca && f < ch ? 360 * easeOut(ramp(f, ca, ca + 22)) : 0;
  const bx = f >= ch ? lerp(1500, 2100, ramp(f, ch + 4, ch + 20)) : 1500;
  return (<Palco cam={[lerp(1150, 1300, smooth(ramp(f, 0, dur(4)))), 1300 + kick(f, ch, 8), 1.35 * (1 + 0.0015 * f) * (1 + 0.08 * pulse(f, ca, 14)), 1.1 + 0.0015 * f]} luz="vivo">
    <Quintal luz="vivo" f={f} />
    <g transform={`rotate(${giro},1350,1450)`}>
      <Sombra f={f} x={1350} y={1760 - (giro ? 120 * Math.sin(giro * Math.PI / 360) : 0)} h={KID * 1.1} seed={14} expr="sorriso" gesto={f >= ac ? 'acena' : f >= ch ? 'comemora' : 'up'} chute={f >= ch ? pulse(f, ch, 5) : 0} />
    </g>
    {f >= ch && <Bola x={bx} y={1720 - 200 * Math.sin(Math.PI * ramp(f, ch + 4, ch + 20))} r={40} f={f} />}
    <Pessoa f={f} x={900} y={1800} h={KID} {...LIPE} seed={2} expr={f >= ca ? 'sorriso' : 'curioso'} look={0.8} gesto={f >= ac ? 'acena' : 'segura'} />
    <Pessoa f={f} x={300} y={1790} h={ADU * 0.9} {...GENTE[4]} seed={6} expr={f >= ac ? 'sorriso' : 'curioso'} look={0.8} gesto={f >= ac ? 'acena' : 'segura'} />
  </Palco>);
};

const s5 = (f) => {
  const di = wt(5, 'diferente') - 3, cu = wt(5, 'curvada') - 3;
  const xp = lerp(500, 1150, ramp(f, 0, Math.min(dur(5), 45)));
  const anda = f < 45 ? 0.5 : 0;
  return (<Palco cam={[lerp(900, 1250, smooth(ramp(f, 0, dur(5)))), 1250, lerp(1.25, 1.45, smooth(ramp(f, cu, cu + 30))) * (1 + 0.001 * f), lerp(1.0, 1.2, ramp(f, 0, dur(5)))]} luz="tarde">
    <Rua luz="tarde" f={f} scroll={f} />
    <Sombra f={f} x={xp + 260} y={1700} h={ADU * 1.05} seed={15} expr="preocupado" gesto="caido" walk={anda} tilt={f >= cu ? 14 : 6} rot={-4} />
    <Pessoa f={f} x={xp} y={1790} h={ADU} {...PAI} seed={4} expr="neutro" look={-0.4} gesto={f >= 45 ? 'segura' : null} walk={anda} />
    <Pasta x={xp + 120} y={1490} />
    <Pessoa f={f} x={1800} y={1800} h={KID} {...LIPE} seed={2} expr={f >= di ? 'preocupado' : 'curioso'} look={-0.8} gesto={f >= cu ? 'maos_peito' : 'acena'} flip />
  </Palco>);
};

const s6 = (f) => (<>
  <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, 0), 1.0 + 0.002 * f]} luz="tarde" desfoque={14}><Sala luz="tarde" f={f} /></Palco>
  <Close f={f} {...LIPE} expr="preocupado" look={V(0.5, 0.5)} dx={V(0, 380)} s={0.95} boca={boca(6, f)} />
</>);

const s7 = (f) => {
  const ca = wt(7, 'cansado') - 3;
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, 0), 1.0 + 0.002 * f]} luz="tarde" desfoque={14}><Sala luz="tarde" f={f} /></Palco>
    <Close f={f} {...PAI} expr={f >= ca ? 'neutro' : 'sorriso'} look={V(f >= ca ? -0.6 : -0.2, 0.5)} dx={V(0, 380)} s={0.95} boca={boca(7, f)} />
  </>);
};

const s8 = (f) => {
  const pa = wt(8, 'parede') - 3, ab = wt(8, 'abaixava') - 3;
  return (<Palco cam={[lerp(1000, 1400, smooth(ramp(f, 0, pa + 10))), lerp(1350, 1100, smooth(ramp(f, 0, pa + 10))), lerp(1.3, 1.7, smooth(ramp(f, 0, dur(8)))) * (1 + 0.08 * pulse(f, ab, 14)), lerp(1.05, 1.4, ramp(f, 0, dur(8)))]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <Sombra f={f} x={1420} y={1560} h={ADU * 1.15} seed={16} expr="preocupado" gesto={f >= ab ? 'cabeca' : 'caido'} tilt={lerp(0, 16, smooth(ramp(f, ab, ab + 12)))} />
    <Pessoa f={f} x={1080} y={1790} h={ADU} {...PAI} seed={4} expr="sorriso" look={-0.5} gesto="ombros" flip />
    <Pessoa f={f} x={520} y={1800} h={KID} {...LIPE} seed={2} expr={f >= ab ? 'choque' : 'curioso'} look={0.8} gesto={f >= ab ? 'maos_peito' : 'segura'} />
  </Palco>);
};

const s9 = (f) => {
  const ja = wt(9, 'jantava') - 3, se = wt(9, 'sentava') - 4, en = wt(9, 'encolhida') - 3;
  if (f < se) return (<Palco cam={[lerp(1000, 1150, ramp(f, 0, se)), 1250, 1.35 * (1 + 0.002 * f), 1.1 + 0.0015 * f]} luz="tarde">
    <Cozinha luz="tarde" f={f} />
    <Sombra f={f} x={1500} y={1500} h={ADU} seed={17} expr="preocupado" gesto="segura" tilt={12} op={0.6} />
    <Pessoa f={f} x={1150} y={1580} h={ADU} {...PAI} seed={4} expr="neutro" look={0.1} gesto={f >= ja ? 'segura' : 'caido'} />
    <Pessoa f={f} x={720} y={1580} h={KID} {...LIPE} seed={2} expr="curioso" look={0.7} gesto="segura" />
    <MesaFrente />
  </Palco>);
  const g = f - se;
  return (<Palco cam={[lerp(1300, 1700, smooth(ramp(f, en - 10, en + 20))), 1200, lerp(1.3, 1.6, smooth(ramp(f, en - 10, en + 20))) * (1 + 0.0015 * g), lerp(1.05, 1.3, ramp(g, 0, 90))]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <SombraMenino f={f} x={1980} y={1560} s={lerp(0.9, 0.75, smooth(ramp(f, en, en + 15)))} op={0.6} />
    <Pessoa f={f} x={1104} y={1610} h={ADU} {...PAI} seed={4} expr="neutro" look={0.4} gesto="segura" tilt={4} />
    <SofaFrente />
  </Palco>);
};

const s10 = (f) => {
  const ks = [wt(10, 'jogar'), wt(10, 'montar'), wt(10, 'ver')].map((t) => t - 4);
  const k = ks.filter((t) => f >= t).length - 1;
  const t0 = k < 0 ? 0 : ks[k];
  const p = {f, x: 640, y: 1800, h: KID, ...LIPE, seed: 2, look: 0.8, gesto: 'aponta'};
  const [mx, my] = mao(p, 1);
  const s = pop(f, t0, 8);
  return (<Palco cam={[lerp(900, 1000, ramp(f, 0, dur(10))), 1300 + kick(f, t0, 6), 1.4 * (1 + 0.003 * (f - t0)), 1.1 + 0.002 * f]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <Pessoa f={f} x={1250} y={1610} h={ADU} {...PAI} seed={4} expr="neutro" look={-0.5} gesto={k >= 1 ? 'cabeca' : 'segura'} tilt={4} flip />
    <SofaFrente />
    <Pessoa {...p} expr="sorriso" />
    {k <= 0 && <g transform={`translate(${mx + 20},${my - 20}) scale(${k < 0 ? 1 : s})`}><Bola x={0} y={0} r={48} f={f} /></g>}
    {k === 1 && <QuebraCabeca x={mx + 20} y={my - 20} s={s * 0.9} />}
    {k === 2 && <Controle x={mx + 20} y={my - 30} s={s * 0.9} />}
  </Palco>);
};

const s11 = (f) => {
  const am = wt(11, 'Amanha') - 3;
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, 0), 1.0 + 0.002 * f]} luz="tarde" desfoque={14}><Sala luz="tarde" f={f} /></Palco>
    <Close f={f} {...PAI} expr={f >= am ? 'sorriso' : 'neutro'} look={V(f >= am ? 0.2 : -0.7, 0.5)} dx={V(0, 380)} s={0.95} boca={boca(11, f)} />
  </>);
};

const s12 = (f) => {
  const nu = wt(12, 'nunca') - 3;
  const dia = 3 + Math.floor(clamp(f / 5, 0, 24));
  return (<>
    <Palco cam={[lerp(900, 1000, ramp(f, 0, dur(12))), lerp(1250, 1150, ramp(f, 0, dur(12))), lerp(1.45, 1.25, smooth(ramp(f, 0, dur(12)))) + kick(f, nu, 0.02), lerp(1.2, 1.05, ramp(f, 0, dur(12)))]} luz="dusk">
      <Sala luz="tarde" f={f} />
      <Calendario x={1250} y={640} dia={String(dia)} mes="DEZ" s={1.5 + 0.2 * pulse(f, nu, 10)} />
      <Pessoa f={f} x={700} y={1800} h={KID} {...LIPE} seed={2} expr={f >= nu ? 'preocupado' : 'neutro'} look={0.6} gesto="segura" tilt={f >= nu ? -4 : null} />
      <Bola x={790} y={1570} r={44} f={0} />
    </Palco>
    <Selo f={f} t="NUNCA CHEGAVA" y={V(360, 160)} de={nu} size={62} cor="#4d79b3" />
  </>);
};

const s13 = (f) => {
  const ac = wt(13, 'acordou') - 3, ag = wt(13, 'agua') - 3, ce = wt(13, 'acesa') - 3;
  const xl = lerp(1700, 1650, 0) + (f >= ag ? lerp(0, 150, ramp(f, ag, ag + 40)) : 0);
  return (<Palco cam={[lerp(1500, 1750, smooth(ramp(f, ag, ce + 10))), 1250, lerp(1.35, 1.6, smooth(ramp(f, 0, dur(13)))) * (1 + 0.08 * pulse(f, ce, 14)), lerp(1.05, 1.3, ramp(f, 0, dur(13)))]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <Porta x={2030} luz={smooth(ramp(f, ce - 6, ce + 8))} />
    <Pessoa f={f} x={f < ag ? 1750 : xl} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= ce ? 'curioso' : f >= ac ? 'neutro' : 'neutro'} look={0.8} gesto={f >= ce ? 'aponta' : f >= ac ? 'cabeca' : 'segura'} walk={f >= ag && f < ag + 40 ? 0.5 : 0} />
  </Palco>);
};

const s14 = (f) => {
  const co = wt(14, 'cochilado') - 3, na = wt(14, 'nao') - 3, ho = wt(14, 'homem') - 3;
  const encolhe = smooth(ramp(f, na, ho + 6));
  return (<Palco cam={[lerp(1104, 1500, smooth(ramp(f, co + 10, na))), lerp(1300, 1100, smooth(ramp(f, co + 10, na))), lerp(1.3, 1.7, smooth(ramp(f, 0, dur(14)))) + kick(f, ho, 0.02), lerp(1.05, 1.4, ramp(f, 0, dur(14)))]} luz="noite_fab">
    <Sala luz="noite" f={f} />
    {encolhe < 0.5 && <Sombra f={f} x={1550} y={1560} h={ADU * 1.15} seed={16} expr="preocupado" gesto="segura" tilt={10} op={0.8 * (1 - 2 * encolhe)} />}
    {encolhe >= 0.5 && <SombraMenino f={f} x={1600} y={1560} s={0.9} op={0.85 * (encolhe - 0.5) * 2} />}
    {f >= na && f < ho + 20 && <Pufe f={f} x={1600} y={1250} de={ho - 4} r={180} />}
    <Pessoa f={f} x={1104} y={1610} h={ADU} {...PAI_N} seed={4} expr="neutro" look={0} gesto="segura" tilt={10} />
    <SofaFrente />
  </Palco>);
};

const s15 = (f) => {
  const me = wt(15, 'menino') - 3, so = wt(15, 'sozinho') - 3;
  return (<>
    <Palco cam={[lerp(1600, 1500, ramp(f, 0, dur(15))), lerp(1250, 1200, ramp(f, 0, dur(15))), lerp(1.9, 2.2, smooth(ramp(f, 0, dur(15)))), lerp(1.5, 1.75, ramp(f, 0, dur(15)))]} luz="noite_fab">
      <Sala luz="noite" f={f} />
      <SombraMenino f={f} x={1600} y={1560} s={0.9} />
      <Pessoa f={f} x={1180} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= so ? 'preocupado' : 'choque'} look={0.8} gesto={f >= so ? 'maos_peito' : 'cabeca'} />
    </Palco>
    <Selo f={f} t="UM MENINO SOZINHO" y={V(360, 160)} de={me} size={60} cor="#9b6bb5" />
  </>);
};

const s16 = (f) => {
  const en = wt(16, 'entendeu') - 3, cr = wt(16, 'crianca') - 3;
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, 0), 1.0 + 0.002 * f]} luz="noite_fab" desfoque={14}><Sala luz="noite" f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr={f >= cr ? 'preocupado' : f >= en ? 'curioso' : 'choque'} look={V(0.4, 0.5)} dx={V(0, 380)} s={0.95} lagrima={f >= cr ? ((f - cr) / 45) % 1 : 0} />
    <Selo f={f} t="ELE TAMBÉM JÁ FOI CRIANÇA" y={V(360, 160)} x={V(null, 560)} de={cr} size={54} cor="#e0583a" />
  </>);
};

const s17 = (f) => {
  const la = wt(17, 'lanterna') - 3, ap = wt(17, 'apontou') - 3, pa = wt(17, 'passarinho') - 3;
  const p = {f, x: 900, y: 1800, h: KID, ...LIPE_PIJAMA, seed: 2, look: 0.8, gesto: f >= la ? 'aponta' : 'segura'};
  const [mx, my] = mao(p, 1);
  const on = smooth(ramp(f, ap, ap + 8));
  return (<Palco cam={[lerp(1100, 1350, smooth(ramp(f, ap, pa))), 1200, lerp(1.4, 1.6, smooth(ramp(f, 0, dur(17)))) * (1 + 0.08 * pulse(f, pa, 14)), lerp(1.05, 1.3, ramp(f, 0, dur(17)))]} luz="noite_fab">
    <Sala luz="noite" f={f} />
    <SombraMenino f={f} x={1800} y={1560} s={0.8} />
    {f >= la && <Lanterna hx={mx} hy={my} tx={1350} ty={1050} on={on} />}
    {f >= pa && <Passaro f={f} x={1350} y={1050} s={pop(f, pa, 10)} />}
    <Pessoa {...p} expr={f >= pa ? 'sorriso' : 'curioso'} />
  </Palco>);
};

const s18 = (f) => {
  const vo = wt(18, 'voou') - 3, po = wt(18, 'pousou') - 3;
  const t = smooth(ramp(f, vo, po));
  const px = lerp(1350, 1640, t), py = lerp(1050, 1300, t) - 120 * Math.sin(Math.PI * t);
  return (<Palco cam={[lerp(1350, 1650, smooth(ramp(f, vo, po + 10))), 1250, lerp(1.9, 2.2, smooth(ramp(f, 0, dur(18)))), lerp(1.5, 1.75, ramp(f, 0, dur(18)))]} luz="noite_fab">
    <Sala luz="noite" f={f} />
    <circle cx={lerp(1350, 1700, t)} cy={lerp(1050, 1250, t)} r={340} fill="url(#kLuzAmarela)" />
    <SombraMenino f={f} x={1800} y={1560} s={0.8} lev={0.15 * smooth(ramp(f, po, po + 15))} />
    <Passaro f={f} x={px} y={py} s={0.8} />
    {f >= po && <Poeira f={f} x={1640} y={1300} de={po} r={150} n={10} seed={18} />}
  </Palco>);
};

const s19 = (f) => {
  const le = wt(19, 'levantou') - 3, so = wt(19, 'sorriu') - 3;
  return (<Palco cam={[1750, lerp(1250, 1150, ramp(f, 0, dur(19))), lerp(2.2, 2.6, smooth(ramp(f, 0, dur(19)))) * (1 + 0.08 * pulse(f, so, 14)), lerp(1.7, 2.0, ramp(f, 0, dur(19)))]} luz="noite_fab">
    <Sala luz="noite" f={f} />
    <circle cx={1700} cy={1250} r={360} fill="url(#kLuzAmarela)" />
    <SombraMenino f={f} x={1800} y={1560} s={0.8} lev={smooth(ramp(f, le, le + 15))} sorri={smooth(ramp(f, so, so + 10))} />
    <Passaro f={f} x={1640} y={1300} s={0.8} />
    {f >= so && <Brilho x={1900} y={1050} r={50 * Math.abs(Math.sin(f * 0.15))} />}
    {f >= so && <Poeira f={f} x={1800} y={1200} de={so} r={260} n={16} seed={19} />}
  </Palco>);
};

const s20 = (f) => {
  const ac = wt(20, 'acordou') - 3, si = wt(20, 'silencio') - 3, se = wt(20, 'sentou') - 3;
  const desce = smooth(ramp(f, se, se + 20));
  const xp = lerp(1104, 1150, desce);
  return (<Palco cam={[lerp(1104, 1000, smooth(ramp(f, se, se + 20))), 1250, lerp(1.35, 1.55, smooth(ramp(f, 0, dur(20)))), lerp(1.05, 1.3, ramp(f, 0, dur(20)))]} luz="noite_fab">
    <Sala luz="noite" f={f} />
    <SombraMenino f={f} x={1850} y={1560} s={0.75} lev={1} sorri={1} />
    <Passaro f={f} x={1700} y={1330} s={0.7} />
    {desce < 0.5 && <Pessoa f={f} x={xp} y={1610} h={ADU} {...PAI_N} seed={4} expr={f >= si ? 'preocupado' : f >= ac ? 'curioso' : 'neutro'} look={-0.6} gesto={f >= si ? 'maos_peito' : 'segura'} tilt={f >= ac ? null : 10} />}
    <SofaFrente />
    {desce >= 0.5 && <Pessoa f={f} x={1000} y={1830} h={ADU * 0.82} {...PAI_N} seed={4} expr="sorriso" look={-0.6} gesto="segura" squash={0.92} />}
    <Pessoa f={f} x={640} y={1830} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= se ? 'sorriso' : 'curioso'} look={0.8} gesto="segura" />
  </Palco>);
};

const s21 = (f) => (<>
  <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, 0), 1.0 + 0.002 * f]} luz="noite_fab" desfoque={14}><Sala luz="noite" f={f} /></Palco>
  <Close f={f} {...PAI_N} expr="sorriso" look={V(0.4, 0.5)} dx={V(0, 380)} s={0.95} boca={boca(21, f)} lagrima={ramp(f, 4, 20) * ((f / 45) % 1)} />
</>);

const s22 = (f) => {
  const ks = ['cachorro', 'coelho', 'dinossauro'].map((w) => wt(22, w) - 4);
  const ri = wt(22, 'rindo') - 3;
  const k = ks.filter((t) => f >= t).length - 1;
  const t0 = k < 0 ? 0 : ks[k];
  const pl = {f, x: 700, y: 1830, h: KID, ...LIPE_PIJAMA, seed: 2, look: 0.8, gesto: 'aponta'};
  const pp = {f, x: 1000, y: 1830, h: ADU * 0.82, ...PAI_N, seed: 4, look: 0.8, gesto: 'aponta'};
  const [lx, ly] = mao(pl, 1), [px, py] = mao(pp, 1);
  return (<Palco cam={[lerp(1200, 1300, ramp(f, 0, dur(22))), 1200 + kick(f, t0, 6), lerp(1.3, 1.15, smooth(ramp(f, 0, dur(22)))) * (1 + 0.06 * pulse(f, t0, 12)), lerp(1.1, 1.0, ramp(f, 0, dur(22))) + 0.001 * f]} luz="noite_fab">
    <Sala luz="noite" f={f} />
    <Lanterna hx={lx} hy={ly} tx={1250} ty={1050} r={300} />
    <Lanterna hx={px} hy={py} tx={1650} ty={1000} r={300} />
    {k === 0 && <g transform={`translate(1450,1250) scale(${pop(f, t0, 8)})`}><g opacity={0.88}><Cachorro f={f} x={0} y={0} h={420} cor={SIL} /></g></g>}
    {k === 1 && <Coelho f={f} x={1450} y={1250} s={pop(f, t0, 8) * 1.1} />}
    {k === 2 && <Dino f={f} x={1450} y={1250} s={pop(f, t0, 8) * 1.2} />}
    {k === 2 && <Sombra f={f} x={1850} y={1500} h={KID * 0.9} seed={21} expr="sorriso" gesto="comemora" op={0.6} />}
    <Pessoa {...pp} expr="sorriso" boca={f >= ri ? 0.5 + 0.5 * Math.abs(Math.sin(f * 0.6)) : 0} />
    <Pessoa {...pl} expr="sorriso" boca={f >= ri ? 0.5 + 0.5 * Math.abs(Math.sin(f * 0.7)) : 0} />
    {f >= ri && <Poeira f={f} x={1400} y={1000} de={ri} r={400} n={18} seed={22} />}
  </Palco>);
};

const s23 = (f) => {
  const se = wt(23, 'seguinte') - 3, pu = wt(23, 'pulando') - 3;
  const xp = lerp(800, 1500, ramp(f, 0, dur(23)));
  const pulo = f >= pu ? Math.abs(Math.sin((f - pu) * 0.25)) * 170 : Math.abs(Math.sin(f * 0.2)) * 50;
  return (<Palco cam={[lerp(1000, 1350, smooth(ramp(f, 0, dur(23)))), 1250, 1.3 * (1 + 0.0015 * f) * (1 + 0.08 * pulse(f, pu, 14)), 1.05 + 0.0015 * f]} luz="vivo">
    <Rua luz="dia" f={f} scroll={f * 2} />
    <Sombra f={f} x={xp + 260} y={1700 - pulo} h={ADU * 1.05} seed={23} expr="sorriso" gesto={f >= pu ? 'comemora' : 'acena'} rot={8 * Math.sin(f * 0.2)} />
    <Pessoa f={f} x={xp} y={1790} h={ADU} {...PAI} seed={4} expr="sorriso" look={-0.5} gesto="acena" walk={0.5} />
    <Pasta x={xp - 120} y={1490} />
    <Pessoa f={f} x={400} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.8} gesto={f >= se ? 'acena' : 'comemora'} />
  </Palco>);
};

const s24 = (f) => {
  const ve = wt(24, 'vezes') - 3;
  const bx = 1104 + 300 * Math.sin(f * 0.08);
  return (<>
    <Palco cam={[1104, 1100, 1.0 * (1 + 0.0015 * f), 1.0 + 0.0015 * f]} luz="tarde">
      <Quintal luz="tarde" f={f} />
      <Sombra f={f} x={1600} y={1700 - Math.abs(Math.sin(f * 0.2)) * 80} h={ADU * 0.95} seed={24} expr="sorriso" gesto="comemora" rot={-6} op={0.6} />
      <Sombra f={f} x={1000} y={1700 - Math.abs(Math.sin(f * 0.2 + 1)) * 80} h={KID * 0.95} seed={25} expr="sorriso" gesto="comemora" rot={-6} op={0.6} />
      <Pessoa f={f} x={1450} y={1800} h={ADU * 0.85} {...PAI} seed={4} expr="sorriso" look={-0.5} gesto="comemora" flip />
      <Pessoa f={f} x={760} y={1810} h={KID * 0.9} {...LIPE} seed={2} expr="sorriso" look={0.5} gesto="comemora" />
      <Bola x={bx} y={1760 - 120 * Math.abs(Math.sin(f * 0.16))} r={42} f={f} />
      <Poeira f={(f % 70)} x={1104} y={900} de={0} r={300} n={22} seed={9} />
    </Palco>
    <Moral f={f} de={4} linhas={f < ve ? ['TODO PAI JÁ FOI', 'UM *MENINO*.'] : ['ÀS VEZES, ELE', 'SÓ PRECISA QUE', 'ALGUÉM CHAME', 'PRA *BRINCAR*.']} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24];
