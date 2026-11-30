// Fábula "Os mil abraços" (01/12/2026) — roteiro do doc nº 5. Mesmas cenas no vertical e no horizontal.
// Sem hospital, sem doença, sem morte: o vô Tonico fica velhinho e cansado em casa, na poltrona; o Lipe devolve o abraço e o contador acende de novo.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Cabeca, Quarto, Sala, Escola, Patio, Rua, Quintal, Cachorro, Estrela, Brilho, Poeira, Pufe,
  GESTOS, LIPE, LIPE_PIJAMA, PAI, MAE, GENTE, KID, ADU, INK, wt, boca, dur, V, lerp, ramp, smooth, easeOut, pop, kick, pulse, camClose, rnd, clamp} from '../kit';

const CAPA = 36;
const AVO = {pele: '#efc6a0', cabelo: '#e4e1da', penteado: 'careca', roupa: '#5f9e6e', calca: '#6a5a48', velho: true, oculos: true, barba: true};
const PADEIRO = {...GENTE[2], roupa: '#f4f1ea', bone: '#f4f1ea'};
const CARTEIRO = {...GENTE[3], roupa: '#e8c33a', bone: '#2a3f6a'};
const VIZINHA = GENTE[1];
const AMIGO = {pele: '#8a5a3c', cabelo: '#141010', penteado: 'curto', roupa: '#3aa0b0', calca: '#5a3a30'};
const PROF = GENTE[0];
const CIANO = '#7ff3ff';

// posição da mão (side -1 = braço esquerdo, 1 = direito) de uma <Pessoa> com o mesmo gesto/braços
const mao = ({x, y, h, f = 0, gesto = null, braco_e = null, braco_d = null, flip = false}, side = 1) => {
  let [ae, ad] = (GESTOS[gesto] || GESTOS.caido)(f);
  if (braco_e !== null) ae = braco_e; if (braco_d !== null) ad = braco_d;
  const a = side < 0 ? ae : ad, s = h / 760;
  const bx = side * 108 + 205 * side * Math.sin(a), by = -392 + 205 * Math.cos(a);
  return [x + (flip ? -1 : 1) * s * bx, y + s * by];
};

/** contador luminoso de pulso no palco: (x,y) = centro; n = número; apagado = cinza */
const Cont = ({x, y, n, s = 1, apagado = false, pis = 0}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {!apagado && <circle r={95 + 12 * pis} fill="url(#kBrilho)" opacity={0.55 + 0.4 * pis} />}
    <rect x={-70} y={-34} width={140} height={68} rx={22} fill="#1f2340" stroke={INK} strokeWidth={8} />
    <text x={0} y={17} textAnchor="middle" fontFamily="Archivo" fontSize={String(n).length > 3 ? 38 : 48} fill={apagado ? '#6b6f80' : CIANO}>{n}</text>
  </g>
);
/** pessoa + contador no pulso (mão direita) */
const PessoaC = ({n, cs = 1, apagado = false, pis = 0, side = 1, ...p}) => {
  const [mx, my] = mao(p, side);
  return (<g><Pessoa {...p} />{n !== null && n !== undefined && <Cont x={mx} y={my - 10 * (p.h / 760)} n={n} s={cs * p.h / 760} apagado={apagado} pis={pis} />}</g>);
};

/** braço gigante com o contador (cena de detalhe); x,y = centro do relógio */
const PulsoGrande = ({f, n, x = 1104, y = 1150, pele = '#f3c9a2', manga = '#f4b63f', apagado = false, pis = 0, rot = -18}) => (
  <g transform={`translate(${x},${y + 8 * Math.sin(f * 0.09)}) rotate(${rot})`}>
    <rect x={-170} y={-40} width={1400} height={340} rx={150} fill={manga} stroke={INK} strokeWidth={14} transform="rotate(0)" />
    <rect x={-560} y={-10} width={620} height={280} rx={130} fill={pele} stroke={INK} strokeWidth={14} />
    <ellipse cx={-600} cy={130} rx={190} ry={170} fill={pele} stroke={INK} strokeWidth={14} />
    {[-60, 0, 60].map((d) => <path key={d} d={`M-740,${130 + d} L-820,${130 + d * 1.3}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />)}
    <g transform="translate(-250,130)">
      {!apagado && <circle r={360 + 40 * pis} fill="url(#kBrilho)" opacity={0.6 + 0.4 * pis} />}
      <rect x={-200} y={-150} width={400} height={300} rx={60} fill="#1f2340" stroke={INK} strokeWidth={14} />
      <rect x={-170} y={-120} width={340} height={240} rx={40} fill={apagado ? '#2a2d40' : '#162a48'} />
      <text x={0} y={52} textAnchor="middle" fontFamily="Archivo" fontSize={String(n).length > 3 ? 112 : 150} fill={apagado ? '#6b6f80' : CIANO}>{n}</text>
    </g>
  </g>
);

const Coracao = ({x, y, r = 50, cor = '#e0463a', s = 1}) => (s <= 0.02 ? null :
  <path transform={`translate(${x},${y}) scale(${(r / 40) * s})`} d="M0,40 C-80,-10 -50,-60 0,-25 C50,-60 80,-10 0,40 Z" fill={cor} stroke={INK} strokeWidth={6} />);
/** corações subindo a partir de (x,y) em loop */
const Coracoes = ({f, x, y, n = 6, seed = 'h', de = 0}) => (<g>{f >= de && Array.from({length: n}, (_, i) => {
  const t = (((f - de) / 60 + i / n) % 1); return <Coracao key={i} x={x + (rnd(`${seed}${i}`) - 0.5) * 360 + 30 * Math.sin(f * 0.1 + i)} y={y - t * 520} r={26 + 18 * rnd(`${seed}r${i}`)} s={Math.min(1, t * 6) * (1 - t)} />;
})}</g>);

/** berço com bebê */
const Berco = ({f, x, y, n}) => (<g transform={`translate(${x},${y})`}>
  <rect x={-330} y={-260} width={660} height={260} rx={20} fill="#fff6e2" stroke={INK} strokeWidth={9} />
  <g transform={`translate(0,${-140 + 575 * 0.45}) scale(0.45)`}><Cabeca f={f} pele="#f6cfae" cabelo="#c8902e" penteado="careca" expr="sorriso" seed={9} /></g>
  <rect x={-300} y={-150} width={600} height={150} rx={30} fill="#9fd0f0" stroke={INK} strokeWidth={8} />
  {Array.from({length: 9}, (_, i) => <line key={i} x1={-280 + i * 70} y1={-250} x2={-280 + i * 70} y2={0} stroke="#e0c9a0" strokeWidth={14} />)}
  <rect x={-340} y={-280} width={680} height={36} rx={14} fill="#f2a65a" stroke={INK} strokeWidth={8} />
  <rect x={-350} y={-10} width={700} height={50} rx={14} fill="#f2a65a" stroke={INK} strokeWidth={8} />
  {n !== null && <Cont x={160} y={-200} n={n} s={1.9} pis={0.5 + 0.5 * Math.sin(f * 0.2)} />}
</g>);

/** poltrona: fundo (desenhe antes de quem senta) e frente (depois). Assento y≈1330, x = centro */
const PoltronaFundo = ({x}) => (<g><rect x={x - 300} y={880} width={600} height={560} rx={110} fill="#b5523e" stroke={INK} strokeWidth={10} />
  <rect x={x - 250} y={940} width={500} height={400} rx={80} fill="#c96650" /></g>);
const PoltronaFrente = ({x, manta = true}) => (<g>
  <rect x={x - 290} y={1330} width={580} height={200} rx={40} fill="#c45e48" stroke={INK} strokeWidth={10} />
  {manta && <path d={`M${x - 230},1300 L${x + 230},1300 L${x + 250},1560 L${x - 250},1560 Z`} fill="#e9b949" stroke={INK} strokeWidth={8} />}
  {manta && [0, 1, 2, 3].map((k) => <line key={k} x1={x - 200 + k * 130} y1={1310} x2={x - 210 + k * 135} y2={1550} stroke="#d39c2c" strokeWidth={14} />)}
  {[-1, 1].map((sd) => <rect key={sd} x={x + sd * 310 - 70} y={1130} width={140} height={420} rx={50} fill="#b5523e" stroke={INK} strokeWidth={10} />)}
  <rect x={x - 320} y={1540} width={640} height={40} rx={14} fill="#7a3a28" stroke={INK} strokeWidth={8} />
</g>);
/** calendário de parede com páginas virando */
const Calendario = ({x, y, n}) => (<g transform={`translate(${x},${y})`}>
  <rect x={-110} y={-120} width={220} height={240} rx={12} fill="#fff" stroke={INK} strokeWidth={8} />
  <rect x={-110} y={-120} width={220} height={60} rx={12} fill="#e0463a" stroke={INK} strokeWidth={8} />
  <text x={0} y={70} textAnchor="middle" fontFamily="Archivo" fontSize={90} fill={INK}>{n}</text>
</g>);

// ---------------------------------------------------------------- cenas
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1150, 1.0, 1.0 + 0.002 * f]} luz="tarde" desfoque={14}><Rua luz="tarde" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="preocupado" look={V(-0.4, 0.5)} dx={V(0, 420)} s={0.95} lagrima={(f / 40) % 1} />
    <Texto f={f} linhas={['NESTA CIDADE, CADA UM', 'NASCE COM SÓ', '*MIL* *ABRAÇOS*']} y={V(170, 120)} size={V(96, 100)} stagger={0} x={V(null, 80)} alinha={V('center', 'left')} maxw={V(null, 1050)} />
  </>);
  const mi = wt(0, 'mil') - 3, g = f - CAPA;
  return (<Palco cam={[lerp(1104, 1060, smooth(ramp(g, 0, 70))), lerp(1250, 1300, smooth(ramp(g, 0, 70))), lerp(1.15, 1.4, smooth(ramp(g, 0, 90))) * (1 + 0.001 * g), lerp(1.0, 1.25, ramp(g, 0, 120))]} luz="vivo">
    <Quarto luz="dia" f={f} />
    <Pessoa f={f} x={560} y={1790} h={ADU} {...MAE} seed={3} expr="sorriso" look={0.6} gesto="maos_peito" />
    <Pessoa f={f} x={1560} y={1790} h={ADU} {...PAI} seed={4} expr={f >= mi ? 'sorriso' : 'curioso'} look={-0.6} gesto={f >= mi ? 'comemora' : 'segura'} flip />
    <Berco f={f} x={1060} y={1760} n={f >= mi ? 1000 : null} />
    {f >= mi && <Brilho x={1220} y={1540} r={60 * Math.abs(Math.sin(f * 0.15))} />}
    {f >= mi && <Poeira f={f} x={1220} y={1560} de={mi} r={220} n={14} seed={1} />}
  </Palco>);
};

const s1 = (f) => {
  const pu = wt(1, 'pulso') - 3, ab = wt(1, 'abraco') - 6, di = wt(1, 'diminui') - 3;
  const junto = smooth(ramp(f, ab - 20, ab));
  const xa = lerp(780, 960, junto), xb = lerp(1430, 1250, junto);
  const ga = f >= ab ? 'abraco' : 'aponta';
  const cam = f < pu ? [1104, 1350, 1.25 * (1 + 0.001 * f), 1.0 + 0.001 * f] : [lerp(1104, 1104, 0), lerp(1350, 1250, smooth(ramp(f, pu, pu + 25))), lerp(1.25, 1.6, smooth(ramp(f, pu, pu + 25))) * (1 + 0.0012 * (f - pu)) * (1 + 0.08 * pulse(f, di, 14)), lerp(1.0, 1.3, ramp(f, pu, pu + 40))];
  return (<Palco cam={cam} luz="vivo">
    <Rua luz="dia" f={f} scroll={f * 1.5} />
    <PessoaC f={f} x={xa} y={1790} h={ADU} {...GENTE[0]} seed={5} expr={f >= ab ? 'sorriso' : 'curioso'} look={0.7} gesto={ga} walk={f < ab && f > ab - 20 ? 0.6 : 0} n={f >= di ? 511 : 512} pis={pulse(f, di, 10)} />
    <PessoaC f={f} x={xb} y={1790} h={ADU} {...GENTE[4]} seed={6} expr={f >= ab ? 'sorriso' : 'neutro'} look={0.7} gesto={ga} flip walk={f < ab && f > ab - 20 ? 0.6 : 0} n={f >= di ? 229 : 230} pis={pulse(f, di, 10)} side={-1} />
    {f >= di && <Pufe f={f} x={1104} y={1300} de={di} r={140} />}
  </Palco>);
};

const s2 = (f) => {
  const ze = wt(2, 'zero') - 3, nu = wt(2, 'nunca') - 3;
  const braco = lerp(-0.2, 1.3, smooth(ramp(f, 0, ze))) * (1 - 0.8 * smooth(ramp(f, nu, nu + 18)));
  return (<>
    <Palco cam={[1104, lerp(1300, 1200, ramp(f, 0, 60)), lerp(1.2, 1.4, smooth(ramp(f, 0, nu + 20))) + kick(f, ze, 0.02), lerp(1.0, 1.25, ramp(f, 0, nu + 20))]} luz="frio">
      <Rua luz="tarde" f={f} />
      <PessoaC f={f} x={1104} y={1790} h={ADU} {...GENTE[3]} seed={7} expr={f >= nu ? 'preocupado' : 'curioso'} look={0} braco_e={braco} braco_d={braco} n={0} apagado />
    </Palco>
    <Selo f={f} t="NUNCA MAIS" y={V(360, 160)} de={nu} size={66} cor="#4d79b3" />
  </>);
};

const s3 = (f) => {
  const ap = wt(3, 'aperto') - 3, es = wt(3, 'especial') - 3, gu = wt(3, 'guardam') - 3;
  return (<>
    <Palco cam={[lerp(900, 1300, smooth(ramp(f, 0, dur(3)))), 1250, 1.2 * (1 + 0.0008 * f), 1.0 + 0.0008 * f]} luz="vivo">
      <Rua luz="dia" f={f} scroll={f * 2} />
      <Pessoa f={f} x={380} y={1790} h={ADU} {...GENTE[1]} seed={2} expr="sorriso" look={0.6} gesto={f >= ap ? 'aponta' : 'acena'} />
      <Pessoa f={f} x={1150} y={1790} h={ADU} {...GENTE[2]} seed={3} expr="sorriso" look={0.6} gesto={f >= ap ? 'aponta' : 'acena'} flip />
      <Pessoa f={f} x={1500} y={1800} h={ADU} {...GENTE[0]} seed={4} expr={f >= gu ? 'desconfiado' : 'neutro'} look={0.6} gesto={f >= gu ? 'maos_peito' : 'acena'} />
      <Pessoa f={f} x={2050} y={1800} h={ADU} {...GENTE[4]} seed={5} expr="sorriso" look={-0.6} gesto={f >= gu ? 'maos_peito' : 'acena'} flip />
      <Cachorro f={f} x={800} y={1810} h={240} andando />
    </Palco>
    <Selo f={f} t="SÓ NUM DIA ESPECIAL" y={V(360, 160)} de={es} size={60} cor="#e0583a" />
  </>);
};

const s4 = (f) => {
  const ol = wt(4, 'pulso') - 3, ve = wt(4, 'novecentos') - 3, ma = wt(4, 'manga') - 4;
  const p = {f, x: 1104, y: 1800, h: KID, ...LIPE, seed: 2, look: 0.4};
  const gesto = f >= ma ? 'maos_peito' : f >= ol ? null : 'acena';
  const bd = f >= ol && f < ma ? 1.0 : null;
  const [mx, my] = mao({...p, gesto, braco_d: bd}, 1);
  return (<Palco cam={[lerp(1104, mx, ramp(f, ol, ol + 20)), lerp(1300, my + 40, smooth(ramp(f, ol, ol + 20))), lerp(1.2, 1.9, smooth(ramp(f, ol, ve))) * (1 - 0.35 * smooth(ramp(f, ma, ma + 16))) * (1 + 0.001 * f), lerp(1.0, 1.6, smooth(ramp(f, ol, ve))) * (1 - 0.3 * smooth(ramp(f, ma, ma + 16)))]} luz="vivo">
    <Escola luz="dia" f={f} />
    <Pessoa f={f} x={420} y={1790} h={KID} {...AMIGO} seed={7} expr="sorriso" look={0.6} gesto="acena" />
    <Pessoa f={f} x={1800} y={1790} h={KID} {...VIZINHA} seed={8} expr="sorriso" look={-0.6} gesto="segura" flip />
    <Pessoa {...p} expr={f >= ma ? 'desconfiado' : f >= ve ? 'curioso' : 'sorriso'} gesto={gesto} braco_d={bd} />
    {f < ma && <Cont x={mx} y={my - 10} n={997} s={0.92 * (1 + 0.5 * smooth(ramp(f, ve, ve + 10)))} pis={0.4} />}
    {f >= ma && <Pufe f={f} x={mx} y={my} de={ma} r={110} />}
  </Palco>);
};

const s5 = (f) => {
  const me = wt(5, 'medalha') - 3, ap = wt(5, 'Aperto') - 3, am = wt(5, 'melhor') - 3, tc = wt(5, 'Tchauzinho') - 3;
  if (f < am) return (<Palco cam={[1104, 1250 + kick(f, ap, 8), 1.45 * (1 + 0.0015 * f), 1.15 + 0.001 * f]} luz="vivo">
    <Patio luz="dia" f={f} />
    <Pessoa f={f} x={1360} y={1790} h={ADU} {...PROF} seed={3} expr="sorriso" look={-0.7} gesto={f >= ap ? 'aponta' : 'segura'} flip />
    <Pessoa f={f} x={860} y={1800} h={KID} {...LIPE} seed={2} expr={f >= ap ? 'neutro' : 'sorriso'} look={0.7} gesto={f >= ap ? 'aponta' : 'comemora'} />
    {f >= me && <g transform={`translate(860,${1800 - 0.92 * 330}) scale(${pop(f, me, 8)})`}><path d="M-40,-90 L0,0 L40,-90" fill="none" stroke="#4d79b3" strokeWidth={22} /><circle r={48} fill="#ffd640" stroke={INK} strokeWidth={8} /><Estrela x={0} y={0} r={26} /></g>}
  </Palco>);
  const g = f - am;
  return (<Palco cam={[lerp(1300, 1000, smooth(ramp(g, 0, 50))), 1300, 1.3 * (1 + 0.0012 * g), 1.05 + 0.001 * g]} luz="vivo">
    <Rua luz="dia" f={f} scroll={0} />
    <g transform={`translate(${lerp(1300, 300, ramp(f, tc, tc + 70))},0)`}>
      <Pessoa f={f} x={0} y={1790} h={KID} {...AMIGO} seed={7} expr="preocupado" look={0.7} gesto="acena" walk={f >= tc ? 0.6 : 0} flip />
      <rect x={-260} y={1620} width={150} height={170} rx={16} fill="#c0453a" stroke={INK} strokeWidth={8} />
    </g>
    <Pessoa f={f} x={1650} y={1800} h={KID} {...LIPE} seed={2} expr={f >= tc ? 'preocupado' : 'neutro'} look={-0.7} gesto={f >= tc ? 'acena' : 'segura'} flip />
  </Palco>);
};

const s6 = (f) => {
  const di = wt(6, 'diferente') - 3, ab = wt(6, 'abracava') - 4;
  const xv = lerp(500, 980, smooth(ramp(f, 0, ab)));
  return (<>
    <Palco cam={[lerp(900, 1150, smooth(ramp(f, 0, ab))), 1250 + kick(f, ab, 6), 1.3 * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, ab, 14)), 1.05 + 0.001 * f]} luz="vivo">
      <Rua luz="dia" f={f} scroll={f * 2} />
      <PessoaC f={f} x={xv} y={1790} h={ADU} {...AVO} seed={4} expr="sorriso" look={0.6} gesto={f >= ab ? 'abraco' : 'acena'} walk={f < ab ? 0.6 : 0} n={null} />
      <Pessoa f={f} x={1260} y={1790} h={ADU} {...VIZINHA} seed={6} expr={f >= ab ? 'sorriso' : 'curioso'} look={-0.6} gesto={f >= ab ? 'abraco' : 'segura'} flip />
      <Pessoa f={f} x={1800} y={1800} h={KID} {...LIPE} seed={2} expr={f >= di ? 'curioso' : 'neutro'} look={-0.8} gesto="cabeca" flip />
      <Coracoes f={f} x={1120} y={1100} de={ab} seed="a6" />
    </Palco>
    <Selo f={f} t="VÔ TONICO" y={V(360, 160)} de={wt(6, 'Tonico') - 3} size={62} cor="#2f8a4a" />
  </>);
};

const s7 = (f) => {
  const ks = ['padeiro', 'carteiro', 'vizinha', 'cachorro'].map((w) => wt(7, w) - 4);
  const k = ks.filter((t) => f >= t).length - 1;
  const t0 = k < 0 ? 0 : ks[k];
  const quem = [PADEIRO, CARTEIRO, VIZINHA][Math.max(0, k)];
  return (<Palco cam={[1104, 1250 + kick(f, t0, 8), 1.45 * (1 + 0.003 * (f - t0)), 1.15 + 0.002 * (f - t0)]} luz="vivo">
    <Rua luz="dia" f={f} scroll={Math.max(0, k) * 700 + f} />
    {k < 3 && <Pessoa f={f} x={1260} y={1790} h={ADU} {...quem} seed={k + 3} expr="sorriso" look={-0.6} gesto={f >= t0 + 6 ? 'abraco' : 'choque' === 'x' ? null : 'segura'} flip />}
    {k === 3 && <Cachorro f={f} x={1350} y={1800} h={420} flip />}
    <Pessoa f={f} x={k === 3 ? 900 : 950} y={1790} h={ADU} {...AVO} seed={4} expr="sorriso" look={0.6} gesto={f >= t0 + 4 ? (k === 3 ? 'segura' : 'abraco') : 'acena'} />
    <Coracoes f={f} x={1110} y={1100} de={t0 + 4} seed={`a7${k}`} n={5} />
  </Palco>);
};

const s8 = (f) => {
  const su = wt(8, 'susto') - 3, so = wt(8, 'So') - 3;
  if (f < so) {
    const pv = {f, x: 1150, y: 1790, h: ADU, ...AVO, seed: 4, look: -0.5, gesto: 'aponta', flip: true};
    const [mx, my] = mao(pv, 1);
    return (<Palco cam={[lerp(950, mx + 50, smooth(ramp(f, 0, su))), lerp(1250, my, smooth(ramp(f, 0, su))), lerp(1.3, 1.6, smooth(ramp(f, 0, su))) + kick(f, su, 0.03), lerp(1.05, 1.35, smooth(ramp(f, 0, su)))]} luz="vivo">
      <Sala luz="dia" f={f} />
      <Pessoa {...pv} expr="sorriso" />
      <Cont x={mx} y={my - 10} n={3} s={1.32} pis={0.5} />
      <Pessoa f={f} x={480} y={1800} h={KID} {...LIPE} seed={2} expr={f >= su ? 'choque' : 'curioso'} look={0.8} gesto={f >= su ? 'cabeca' : 'segura'} />
    </Palco>);
  }
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, so) * (1 + 0.06 * pulse(f, wt(8, 'tres') - 3, 14)), 1.0 + 0.002 * (f - so)]} luz="vivo">
      <Sala luz="dia" f={f} />
      <PulsoGrande f={f} n={3} pele={AVO.pele} manga={AVO.roupa} x={1300} y={1100} pis={pulse(f, wt(8, 'tres') - 3, 10)} />
    </Palco>
    <Selo f={f} t="SÓ 3 ABRAÇOS" y={V(360, 160)} de={wt(8, 'tres') - 3} size={64} cor="#e0583a" />
  </>);
};

const s9 = (f) => {
  const tu = wt(9, 'tudo') - 3;
  return (<Palco cam={[lerp(1000, 1060, ramp(f, 0, 40)), 1250, lerp(1.5, 1.35, smooth(ramp(f, 0, 20))) * (1 + 0.002 * f) + kick(f, tu, 0.02), 1.2 + 0.002 * f]} luz="vivo">
    <Sala luz="dia" f={f} />
    <PessoaC f={f} x={1300} y={1790} h={ADU} {...AVO} seed={4} expr="sorriso" look={-0.5} gesto="ombros" flip n={3} />
    <Pessoa f={f} x={780} y={1800} h={KID} {...LIPE} seed={2} expr={f >= tu ? 'choque' : 'preocupado'} look={0.8} gesto={f >= tu ? 'up' : 'aponta'} boca={boca(9, f)} />
  </Palco>);
};

const s10 = (f) => {
  const inv = wt(10, 'Investi') - 3;
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, 0), 1.0 + 0.002 * f]} luz="vivo" desfoque={14}><Sala luz="dia" f={f} /></Palco>
    <Close f={f} {...AVO} expr={f >= inv ? 'sorriso' : 'desconfiado'} look={V(-0.3, 0.5)} dx={V(0, 380)} s={0.95} boca={boca(10, f)} />
    <Selo f={f} t="INVESTI." y={V(360, 160)} x={V(null, 520)} de={inv} size={70} cor="#2f8a4a" />
  </>);
};

const s11 = (f) => {
  const en = wt(11, 'entendeu') - 3, gu = wt(11, 'guardando') - 3;
  const p = {f, x: 1000, y: 1800, h: KID, ...LIPE_PIJAMA, seed: 2, look: 0.5};
  const gesto = f >= gu ? 'maos_peito' : f >= en ? 'ombros' : null;
  const bd = f < en ? 1.0 : null;
  const [mx, my] = mao({...p, gesto, braco_d: bd}, 1);
  return (<Palco cam={[lerp(1150, 1050, ramp(f, 0, 60)), 1250, 1.45 * (1 + 0.0018 * f), 1.15 + 0.0015 * f]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <Pessoa {...p} expr={f >= gu ? 'desconfiado' : f >= en ? 'curioso' : 'neutro'} gesto={gesto} braco_d={bd} />
    {f < gu && <Cont x={mx} y={my - 10} n={997} s={0.92} pis={0.4} />}
    {f >= gu && <Pufe f={f} x={mx} y={my} de={gu} r={90} />}
  </Palco>);
};

const s12 = (f) => {
  const an = wt(12, 'anos') - 3, ve = wt(12, 'velhinho') - 3, po = wt(12, 'poltrona') - 3;
  return (<><Palco cam={[lerp(1200, 1300, smooth(ramp(f, 0, dur(12)))), lerp(1100, 1250, smooth(ramp(f, ve, po))), lerp(1.3, 1.6, smooth(ramp(f, 0, dur(12)))), lerp(1.0, 1.25, ramp(f, 0, dur(12)))]} luz="tarde">
    <Sala luz="tarde" f={f} />
    {f >= an && <Poeira f={f} x={1300} y={900} de={an} r={500} n={20} seed={12} cor="#f2a65a" />}
    <PoltronaFundo x={1300} />
    <Pessoa f={f} x={1300} y={1610} h={ADU} {...AVO} seed={4} expr={f >= ve ? 'neutro' : 'sorriso'} look={-0.3} gesto="segura" tilt={f >= ve ? 3 : null} />
    <PoltronaFrente x={1300} />
  </Palco><Selo f={f} t="ANOS DEPOIS..." y={V(360, 160)} de={an} size={62} cor="#9b6bb5" /></>);
};

const s13 = (f) => {
  const vi = wt(13, 'visitar') - 3, so = wt(13, 'so') - 3;
  const pv = {f, x: 1300, y: 1610, h: ADU, ...AVO, seed: 4, look: -0.5, gesto: 'segura'};
  const [mx, my] = mao(pv, -1);
  const xl = lerp(250, 760, smooth(ramp(f, 0, vi + 30)));
  return (<>
    <Palco cam={f < so ? [lerp(800, 1050, ramp(f, 0, so)), 1250, 1.3 * (1 + 0.001 * f), 1.05 + 0.001 * f] : [mx, my + 60, camClose(f, 2.0, 2.4, so, 20), camClose(f, 1.6, 1.9, so, 20)]} luz="tarde">
      <Sala luz="tarde" f={f} />
      <PoltronaFundo x={1300} />
      <Pessoa {...pv} expr={f >= vi + 10 ? 'sorriso' : 'neutro'} />
      <PoltronaFrente x={1300} />
      <Cont x={mx} y={my - 30} n={1} s={1.32} pis={0.5 + 0.5 * pulse(f, so, 12)} />
      <Pessoa f={f} x={xl} y={1800} h={KID} {...LIPE} seed={2} expr={f >= so ? 'preocupado' : 'sorriso'} look={0.8} gesto={f < vi + 30 ? 'acena' : 'segura'} walk={f < vi + 30 ? 0.6 : 0} />
    </Palco>
    <Selo f={f} t="SÓ RESTAVA UM" y={V(360, 160)} de={so} size={64} cor="#e0583a" />
  </>);
};

const s14 = (f) => {
  const ab = wt(14, 'abriu') - 3, de = wt(14, 'devagar');
  const br = lerp(-0.55, 1.5, smooth(ramp(f, ab, de + 25)));
  return (<Palco cam={[lerp(1100, 1150, ramp(f, 0, dur(14))), 1220, lerp(1.35, 1.6, smooth(ramp(f, 0, dur(14)))), lerp(1.05, 1.3, ramp(f, 0, dur(14)))]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <PoltronaFundo x={1300} />
    <Pessoa f={f} x={1300} y={1610} h={ADU} {...AVO} seed={4} expr="sorriso" look={-0.5} braco_e={br} braco_d={br} />
    <PoltronaFrente x={1300} />
    <Pessoa f={f} x={760} y={1800} h={KID} {...LIPE} seed={2} expr={f >= de ? 'sorriso' : 'preocupado'} look={0.8} gesto={f >= de ? 'maos_peito' : 'segura'} />
    {f >= ab && <Poeira f={f} x={1300} y={1100} de={ab} r={260} n={16} seed={4} />}
  </Palco>);
};

const s15 = (f) => (<>
  <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, 0), 1.0 + 0.002 * f]} luz="tarde" desfoque={14}><Sala luz="tarde" f={f} /></Palco>
  <Close f={f} {...AVO} expr="sorriso" look={V(-0.3, 0.5)} dx={V(0, 380)} s={0.95} boca={boca(15, f)} lagrima={ramp(f, 10, 30) * ((f / 45) % 1)} />
</>);

const s16 = (f) => {
  const ab = wt(16, 'abracaram') - 4, ze = wt(16, 'zero') - 3;
  const pv = {f, x: 1250, y: 1610, h: ADU, ...AVO, seed: 4, look: -0.5, gesto: f >= ab ? 'abraco' : 'ombros'};
  const [mx, my] = mao(pv, 1);
  return (<Palco cam={[lerp(1100, 1180, ramp(f, 0, dur(16))), lerp(1200, 1150, ramp(f, 0, dur(16))), lerp(1.4, 1.85, smooth(ramp(f, 0, dur(16)))), lerp(1.1, 1.45, ramp(f, 0, dur(16)))]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <PoltronaFundo x={1300} />
    <Pessoa {...pv} expr="sorriso" blink />
    <PoltronaFrente x={1300} />
    <Pessoa f={f} x={lerp(760, 1000, smooth(ramp(f, 0, ab)))} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.8} gesto={f >= ab ? 'abraco' : 'segura'} walk={f < ab ? 0.5 : 0} />
    <Cont x={mx} y={my - 20} n={f >= ze ? 0 : 1} s={1.32} apagado={f >= ze} />
    {f >= ze && <Poeira f={f} x={1100} y={1200} de={ze} r={280} n={22} seed={16} />}
  </Palco>);
};

const s17 = (f) => {
  const ol = wt(17, 'pulso') - 3, su = wt(17, 'subido') - 3, oi = wt(17, 'oito') - 3;
  const n = f >= su ? 998 : 997;
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.25, 1.0, ol) * (1 + 0.1 * pulse(f, su, 16)) + kick(f, su, 0.02), 1.0 + 0.002 * f]} luz="vivo">
      <Sala luz="tarde" f={f} />
      <PulsoGrande f={f} n={n} x={1300} y={1100} pis={pulse(f, su, 14)} />
      {f >= su && <Poeira f={f} x={850} y={1200} de={su} r={320} n={26} seed={17} />}
      {f >= su && [0, 1, 2].map((k) => <Brilho key={k} x={700 + k * 200} y={900 + (k % 2) * 300} r={40 * Math.abs(Math.sin(f * 0.15 + k))} />)}
    </Palco>
    <Selo f={f} t="998!" y={V(360, 160)} de={oi} size={80} cor="#2f8a4a" />
  </>);
};

const s18 = (f) => {
  const se = wt(18, 'segredo') - 3, pa = wt(18, 'passa') - 3;
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, 0), 1.0 + 0.002 * f]} luz="tarde" desfoque={14}><Sala luz="tarde" f={f} /></Palco>
    <Close f={f} {...LIPE} expr={f >= pa ? 'sorriso' : f >= se ? 'curioso' : 'choque'} look={V(-0.3, 0.5)} dx={V(0, 380)} s={0.95} />
    <Selo f={f} t="PASSA PRA QUEM RECEBE" y={V(360, 160)} x={V(null, 560)} de={pa} size={58} cor="#e0583a" />
  </>);
};

const s19 = (f) => {
  const gu = wt(19, 'guarda') - 3, pe = wt(19, 'perdem') - 3;
  const apaga = smooth(ramp(f, pe - 10, pe + 20));
  return (<Palco cam={[1104, lerp(1300, 1350, ramp(f, 0, dur(19))), lerp(1.5, 1.85, smooth(ramp(f, 0, dur(19)))), lerp(1.15, 1.4, ramp(f, 0, dur(19)))]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <g transform="translate(1104,1640)">
      <rect x={-330} y={-190} width={660} height={260} rx={20} fill="#c08a52" stroke={INK} strokeWidth={10} />
      <rect x={-330} y={-250} width={660} height={70} rx={16} fill="#a87442" stroke={INK} strokeWidth={10} transform={`rotate(${-25 * smooth(ramp(f, 0, 20))},-330,-180)`} />
      {Array.from({length: 7}, (_, i) => <Coracao key={i} x={-240 + i * 80} y={-200 - 30 * Math.sin(f * 0.1 + i) * (1 - apaga) + apaga * -80 * rnd(`c${i}`)} r={34} cor={apaga > 0.5 ? '#8a8a9a' : '#e0463a'} s={1 - apaga * 0.9} />)}
    </g>
    <Pessoa f={f} x={1700} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= pe ? 'preocupado' : 'curioso'} look={-0.8} gesto={f >= gu ? 'cabeca' : 'segura'} flip />
    {f >= pe && <Pufe f={f} x={1104} y={1450} de={pe} r={200} />}
  </Palco>);
};

const s20 = (f) => {
  const ab = wt(20, 'abriu') - 3, de = wt(20, 'devolveu') - 3, ac = wt(20, 'acendeu') - 3;
  const pv = {f, x: 1250, y: 1610, h: ADU, ...AVO, seed: 4, look: -0.5, gesto: f >= de ? 'abraco' : 'segura'};
  const [mx, my] = mao(pv, 1);
  return (<Palco cam={[lerp(1000, 1180, smooth(ramp(f, 0, ac))), 1180, lerp(1.35, 1.8, smooth(ramp(f, 0, ac + 20))) * (1 + 0.08 * pulse(f, ac, 16)), lerp(1.05, 1.4, ramp(f, 0, ac + 20))]} luz={f >= ac ? 'vivo' : 'tarde'}>
    <Sala luz="tarde" f={f} />
    <PoltronaFundo x={1300} />
    <Pessoa {...pv} expr={f >= ac ? 'sorriso' : 'curioso'} />
    <PoltronaFrente x={1300} />
    <Pessoa f={f} x={lerp(700, 1000, smooth(ramp(f, ab, de)))} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.8} gesto={f >= de ? 'abraco' : f >= ab ? 'comemora' : 'segura'} walk={f >= ab && f < de ? 0.6 : 0} />
    <Cont x={mx} y={my - 20} n={f >= ac ? 1 : 0} s={1.32 * (1 + 0.3 * pulse(f, ac, 12))} apagado={f < ac} pis={pulse(f, ac, 12)} />
    {f >= ac && <Estrela x={mx + 160} y={my - 60} r={60} s={pop(f, ac, 8)} />}
    {f >= ac && <Poeira f={f} x={mx} y={my} de={ac} r={300} n={24} seed={20} />}
    <Coracoes f={f} x={1500} y={900} de={de + 4} seed="a20" />
  </Palco>);
};

const s21 = (f) => {
  const ws = ['mae', 'pai', 'amigo', 'padeiro', 'cachorro'];
  const ks = ws.map((w) => wt(21, w) - 4);
  const k = ks.filter((t) => f >= t).length - 1;
  const t0 = k < 0 ? 0 : ks[k];
  const quem = [MAE, PAI, AMIGO, PADEIRO][Math.max(0, Math.min(3, k))];
  const kid = k === 2;
  const cenario = k < 2 ? <Quintal luz="vivo" f={f} /> : <Rua luz="dia" f={f} scroll={k * 800 + f} />;
  return (<Palco cam={[1104, 1250 + kick(f, t0, 8), 1.4 * (1 + 0.003 * (f - t0)), 1.1 + 0.002 * (f - t0)]} luz="vivo">
    {cenario}
    {k < 0 && <Pessoa f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" gesto="comemora" />}
    {k >= 0 && k < 4 && <PessoaC f={f} x={1280} y={1790} h={kid ? KID : ADU} {...quem} seed={k + 3} expr="sorriso" look={-0.6} gesto={f >= t0 + 4 ? 'abraco' : 'acena'} flip n={[421, 388, 905, 157][k] + (f >= t0 + 8 ? 1 : 0)} pis={pulse(f, t0 + 8, 10)} side={-1} />}
    {k === 4 && <Cachorro f={f} x={1300} y={1800} h={420} flip />}
    {k >= 0 && <Pessoa f={f} x={980} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.7} gesto={f >= t0 + 4 ? (k === 4 ? 'segura' : 'abraco') : 'acena'} />}
    {k >= 0 && <Coracoes f={f} x={1130} y={1150} de={t0 + 4} seed={`a21${k}`} n={5} />}
  </Palco>);
};

const s22 = (f) => {
  const qu = wt(22, 'quentinha') - 3;
  const pares = [[560, GENTE[0], GENTE[1]], [1000, MAE, PAI]];
  return (<Palco cam={[1104, lerp(1300, 1200, smooth(ramp(f, 0, dur(22)))), lerp(1.4, 1.0, smooth(ramp(f, 0, dur(22)))), lerp(1.2, 1.0, smooth(ramp(f, 0, dur(22)))) + 0.001 * f]} luz="tarde">
    <Rua luz="tarde" f={f} scroll={f} />
    {pares.map(([x, a, b], i) => <g key={i}><Pessoa f={f} x={x} y={1790} h={ADU * 0.85} {...a} seed={i} expr="sorriso" look={0.6} gesto="abraco" />
      <Pessoa f={f} x={x + 230} y={1790} h={ADU * 0.85} {...b} seed={i + 5} expr="sorriso" look={-0.6} gesto="abraco" flip />
      <Coracoes f={f} x={x + 115} y={1050} seed={`a22${i}`} n={4} /></g>)}
    <Pessoa f={f} x={1690} y={1810} h={ADU * 0.85} {...AVO} seed={4} expr="sorriso" look={-0.6} gesto="abraco" flip />
    <Pessoa f={f} x={1470} y={1820} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} gesto="abraco" />
    {f >= qu && <Poeira f={f} x={1104} y={900} de={qu} r={600} n={30} seed={22} />}
    <circle cx={1104} cy={500} r={lerp(0, 600, smooth(ramp(f, qu, qu + 30)))} fill="url(#kLuzAmarela)" />
  </Palco>);
};

const s23 = (f) => {
  const da = wt(23, 'dado') - 3;
  return (<>
    <Palco cam={[1104, 1000, 1.15 * (1 + 0.0015 * f), 1.0 + 0.0015 * f]} luz="tarde">
      <Quintal luz="tarde" f={f} />
      <Pessoa f={f} x={950} y={1800} h={ADU * 0.85} {...AVO} seed={4} expr="sorriso" look={0.5} gesto="abraco" />
      <Pessoa f={f} x={1200} y={1810} h={KID * 0.9} {...LIPE} seed={2} expr="sorriso" look={-0.5} gesto="abraco" flip />
      <Coracoes f={f} x={1100} y={1000} seed="a23" n={6} />
      <Poeira f={(f % 70)} x={1104} y={900} de={0} r={300} n={22} seed={9} />
    </Palco>
    <Moral f={f} de={4} linhas={f < da ? ['AMOR *GUARDADO*', 'NÃO RENDE.'] : ['AMOR *GUARDADO*', 'NÃO RENDE.', 'AMOR *DADO*', 'SE *MULTIPLICA*.']} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23];
