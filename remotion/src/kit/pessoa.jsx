// Personagens do kit Remotion: traço grosso ameixa, cores chapadas, olhos grandes de íris azul (rosto ACORDADO, sem olheiras).
// <Pessoa f x y h cores... expr gesto boca look walk/> — x,y = pés no palco; h = altura (adulto 1000, criança 700).
import React from 'react';
import {useVideoConfig} from 'remotion';
import {INK, clamp, lerp, mul, rnd} from './base';

const SW = 9; // espessura do traço (em unidades do boneco de 760)

// expressões: sobrancelha (altura, inclinação), olho (abertura), boca (forma)
const EXPR = {
  neutro: {sb: 0, inc: 0, olho: 1, boca: 'sorrisinho'},
  sorriso: {sb: 6, inc: 0, olho: 1, boca: 'aberta'},
  curioso: {sb: 10, inc: -6, olho: 1.05, boca: 'o'},
  preocupado: {sb: 4, inc: 14, olho: 1, boca: 'triste'},
  choque: {sb: 22, inc: 4, olho: 1.18, boca: 'O'},
  medo: {sb: 18, inc: 16, olho: 1.15, boca: 'dentes'},
  desconfiado: {sb: -6, inc: -10, olho: 0.6, boca: 'reta'},
  bravo: {sb: -8, inc: -16, olho: 0.9, boca: 'reta'},
};
const ALIAS = {neutral: 'neutro', grin: 'sorriso', shock: 'choque', stern: 'bravo', nervous: 'preocupado', smug: 'desconfiado', pained: 'preocupado', proud: 'sorriso', calm: 'neutro'};
const getExpr = (e) => EXPR[ALIAS[e] || e] || EXPR.neutro;

// gestos -> ângulo dos braços em radianos (0 = caído; positivo = abre para fora/levanta)
export const GESTOS = {
  caido: () => [0.2, 0.2],
  hang: () => [0.2, 0.2],
  acena: (f) => [0.15, 2.6 + 0.35 * Math.sin(f * 0.5)],
  aponta: (f) => [0.15, 1.55 + 0.04 * Math.sin(f * 0.2)],
  point: (f) => [0.15, 1.55 + 0.04 * Math.sin(f * 0.2)],
  abraco: () => [-1.1, -1.1],
  segura: () => [-0.55, -0.55],
  comemora: (f) => [2.5 + 0.18 * Math.sin(f * 0.4), 2.5 + 0.18 * Math.sin(f * 0.4 + 0.6)],
  up: (f) => [2.6 + 0.12 * Math.sin(f * 0.4), 2.6 + 0.12 * Math.sin(f * 0.4 + 0.6)],
  maos_peito: () => [-0.95, -0.95],
  ombros: () => [0.6, 0.6],
  shrug: () => [0.6, 0.6],
  cintura: () => [0.55, 0.55],
  punho: (f) => [0.3, 2.9 + 0.1 * Math.sin(f * 0.6)],
  cheek: () => [-2.5, -2.5],
  cabeca: () => [-2.5, -2.5],
  run: (f) => [0.5 + 0.5 * Math.sin(f * 0.6), 0.5 - 0.5 * Math.sin(f * 0.6)],
};

// CABELO DE TRÁS (05/12/2026, pedido do Luis): a parte comprida do cabelo 'longo' fica ATRÁS do corpo/roupa,
// nunca na frente do tronco. Pessoa e Close desenham isto ANTES do corpo; a Cabeca só desenha a franja.
export const CabeloTras = ({cabelo = '#5b3a1e', penteado = 'curto'}) => (penteado === 'longo'
  ? <path d="M-160,-600 C-190,-380 -150,-300 -120,-300 L120,-300 C150,-300 190,-380 160,-600 Z" fill={cabelo} stroke={INK} strokeWidth={SW} />
  : null);

const piscando = (f, seed) => { const p = (f + seed * 37) % 97; return p >= 0 && p < 3; };

/** cabeça (centro em 0,-575 no boneco de 760). Também usada pelo Close. */
export const Cabeca = ({f = 0, seed = 1, pele = '#f3c9a2', cabelo = '#5b3a1e', penteado = 'curto', expr = 'neutro', look = 0, boca = 0,
  oculos = false, barba = false, velho = false, lagrima = 0, blink = null, bone = null, tras = true}) => {
  const E = getExpr(expr);
  const pis = blink === null ? piscando(f, seed) && E.olho > 0.7 : blink;
  const lk = clamp(look, -1, 1) * 13;
  const olho = (ex, lado) => (
    <g transform={`translate(${ex},-575)`}>
      <g transform={`scale(1,${pis ? 0.1 : E.olho})`}>
        <ellipse rx={46} ry={54} fill="#fff" stroke={INK} strokeWidth={SW} />
        <circle cx={lk} cy={4} r={30} fill="#3f86d8" />
        <circle cx={lk} cy={4} r={30} fill="none" stroke="#2b5fa6" strokeWidth={5} />
        <circle cx={lk} cy={6} r={15} fill="#141018" />
        <circle cx={lk + 10} cy={-8} r={8} fill="#fff" />
        <circle cx={lk - 9} cy={16} r={4} fill="#fff" />
      </g>
      {/* sobrancelha */}
      <path d={`M${-34},${-74 - E.sb + lado * E.inc * 0.5} Q0,${-92 - E.sb} ${34},${-74 - E.sb - lado * E.inc * 0.5}`}
        stroke={velho ? '#d8d4dc' : mul(cabelo, 0.8)} strokeWidth={13} fill="none" strokeLinecap="round" />
    </g>
  );
  const ab = clamp(boca);
  let bocaEl;
  const forma = ab > 0.05 ? 'fala' : E.boca;
  if (forma === 'fala') {
    const mh = 14 + 48 * ab;
    bocaEl = (<><path d={`M-44,-497 Q0,${-497 + mh * 1.2} 44,-497 Q0,${-505} -44,-497 Z`} fill="#6a1f2c" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M-30,-498 Q0,${-490} 30,-498`} stroke="#fff" strokeWidth={8} fill="none" /></>);
  } else if (forma === 'aberta') {
    bocaEl = (<><path d="M-56,-500 Q0,-430 56,-500 Z" fill="#6a1f2c" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-44,-499 Q0,-485 44,-499 Z" fill="#fff" /><path d="M-24,-462 Q0,-450 24,-462" stroke="#e86a7a" strokeWidth={12} fill="none" strokeLinecap="round" /></>);
  } else if (forma === 'O') {
    bocaEl = <ellipse cx={0} cy={-480} rx={30} ry={40} fill="#6a1f2c" stroke={INK} strokeWidth={8} />;
  } else if (forma === 'o') {
    bocaEl = <ellipse cx={8} cy={-488} rx={16} ry={18} fill="#6a1f2c" stroke={INK} strokeWidth={7} />;
  } else if (forma === 'dentes') {
    bocaEl = (<><rect x={-50} y={-515} width={100} height={48} rx={20} fill="#fff" stroke={INK} strokeWidth={8} /><line x1={-50} y1={-491} x2={50} y2={-491} stroke={INK} strokeWidth={5} /></>);
  } else if (forma === 'triste') {
    bocaEl = <path d="M-36,-478 Q0,-512 36,-478" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />;
  } else if (forma === 'reta') {
    bocaEl = <path d="M-30,-492 L34,-498" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />;
  } else {
    bocaEl = <path d="M-38,-500 Q0,-470 38,-500" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />;
  }
  const cab = cabelo;
  return (
    <g>
      {tras && <CabeloTras cabelo={cab} penteado={penteado} />}
      <circle cx={-142} cy={-560} r={34} fill={pele} stroke={INK} strokeWidth={SW} />
      <circle cx={142} cy={-560} r={34} fill={pele} stroke={INK} strokeWidth={SW} />
      <circle cx={0} cy={-575} r={148} fill={pele} stroke={INK} strokeWidth={SW} />
      <path d="M-120,-520 C-90,-440 90,-440 120,-520" fill="none" stroke={mul(pele, 0.88)} strokeWidth={18} opacity={0.5} />
      {penteado === 'careca' ? (<>
        <ellipse cx={-128} cy={-612} rx={34} ry={50} fill={velho ? '#eceaf2' : cab} stroke={INK} strokeWidth={7} />
        <ellipse cx={128} cy={-612} rx={34} ry={50} fill={velho ? '#eceaf2' : cab} stroke={INK} strokeWidth={7} />
        <path d="M-70,-690 Q0,-712 70,-690" stroke="#fff" strokeWidth={10} opacity={0.35} fill="none" strokeLinecap="round" />
      </>) : penteado === 'longo' ? (
        <path d="M-152,-585 C-160,-770 160,-770 152,-585 C120,-660 60,-690 0,-665 C-60,-690 -120,-660 -152,-585 Z" fill={cab} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      ) : (
        <path d="M-150,-590 C-150,-770 150,-770 150,-590 L122,-640 L82,-602 L42,-652 L0,-608 L-42,-652 L-82,-602 L-122,-640 Z" fill={cab} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      )}
      {penteado === 'coque' && <circle cx={0} cy={-735} r={52} fill={cab} stroke={INK} strokeWidth={SW} />}
      {bone && <g><path d="M-150,-610 C-150,-770 150,-770 150,-610 Z" fill={bone} stroke={INK} strokeWidth={SW} /><path d="M40,-620 L230,-610 L210,-585 L60,-596 Z" fill={mul(bone, 0.8)} stroke={INK} strokeWidth={SW} /></g>}
      {/* barba (29/11/2026): só na mandíbula, com a borda de dentro ABAIXO da boca, e bigode acima da boca — a boca fica livre */}
      {barba && <path d="M-148,-585 C-150,-470 -100,-420 0,-418 C100,-420 150,-470 148,-585 L124,-560 C118,-490 70,-452 0,-450 C-70,-452 -118,-490 -124,-560 Z" fill={cab} stroke={INK} strokeWidth={7} strokeLinejoin="round" />}
      {barba && <path d="M-52,-512 C-30,-534 -8,-528 0,-520 C8,-528 30,-534 52,-512 C30,-506 10,-512 0,-508 C-10,-512 -30,-506 -52,-512 Z" fill={cab} stroke={INK} strokeWidth={5} strokeLinejoin="round" />}
      {velho && <g stroke={mul(pele, 0.7)} strokeWidth={6} fill="none" strokeLinecap="round"><path d="M-60,-668 Q0,-680 60,-668" /><path d="M-120,-540 Q-112,-520 -118,-500" /><path d="M120,-540 Q112,-520 118,-500" /></g>}
      {olho(-54, -1)}
      {olho(54, 1)}
      {oculos && (<g fill="none" stroke={INK} strokeWidth={9}><circle cx={-54} cy={-575} r={64} /><circle cx={54} cy={-575} r={64} /><path d="M-118,-585 L-146,-596 M118,-585 L146,-596 M-12,-580 Q0,-592 12,-580" /></g>)}
      <circle cx={-94} cy={-505} r={22} fill="#f29ab0" opacity={0.5} />
      <circle cx={94} cy={-505} r={22} fill="#f29ab0" opacity={0.5} />
      {bocaEl}
      {lagrima > 0 && [-1, 1].map((sd, i) => {
        const t = (lagrima + i * 0.37) % 1, tx = sd * 70, ty = -540 + t * 170;
        return <path key={i} d={`M${tx},${ty - 34} Q${tx + 22},${ty} ${tx},${ty + 20} Q${tx - 22},${ty} ${tx},${ty - 34} Z`} fill="#9fd6fb" stroke={INK} strokeWidth={6} opacity={clamp((1 - t) * 4)} />;
      })}
    </g>
  );
};

/**
 * Pessoa de corpo inteiro. cores = {pele, cabelo, penteado, roupa, calca, barba, oculos, velho}.
 * gesto (ver GESTOS) ou braco_e/braco_d (radianos); walk=0..1 (anda no lugar); pula=px; tilt (graus); flip; boca 0..1; sombra.
 */
export const Pessoa = ({f = 0, x, y, h = 1000, seed = 2, flip = false, expr = 'neutro', look = 0, gesto = null, braco_e = null, braco_d = null,
  boca = 0, walk = 0, tilt = null, squash = 1, sombra = true, lagrima = 0, pele = '#f3c9a2', cabelo = '#5b3a1e', penteado = 'curto',
  roupa = '#f4b63f', calca = '#3e6fb8', barba = false, oculos = false, velho = false, bone = null, saia = false, camisa = null, faixa = null,
  num = null, meia = null, chute = 0, run = null, blink = null}) => {
  const s = h / 760;
  let [ae, ad] = (GESTOS[gesto] || GESTOS.caido)(f);
  if (braco_e !== null) ae = braco_e;
  if (braco_d !== null) ad = braco_d;
  const anda = walk || (run !== null && run !== false ? 1 : 0);
  const fase = run !== null && run !== false ? f * 0.55 : f * 0.32;
  const amp = run !== null && run !== false ? 0.75 : 0.42;
  const pe = anda ? amp * Math.sin(fase) : 0;
  if (anda && gesto === null && braco_e === null) { ae = 0.25 - pe * 0.8; ad = 0.25 + pe * 0.8; }
  const bob = anda ? Math.abs(Math.sin(fase)) * 16 : 3 * Math.sin(f * 0.11 + seed);
  const tl = tilt === null ? 1.2 * Math.sin(f * 0.045 + seed) : tilt;
  const c1 = camisa ? camisa[0] : roupa;
  const c2 = camisa ? camisa[1] : null;
  const shortC = camisa ? camisa[2] : null;
  const arm = (side, ang) => (
    <g transform={`translate(${side * 140},-400) rotate(${side * -ang * 57.3})`}>
      <rect x={-27} y={-10} width={54} height={205} rx={27} fill={c1} stroke={INK} strokeWidth={SW} />
      <circle cx={0} cy={205} r={36} fill={pele} stroke={INK} strokeWidth={SW} />
    </g>
  );
  const perna = (side, ang) => (
    <g transform={`translate(${side * 47},-180) rotate(${ang * 57.3})`}>
      <rect x={-31} y={0} width={62} height={180} rx={22} fill={camisa ? pele : calca} stroke={INK} strokeWidth={SW} />
      {camisa && <rect x={-31} y={95} width={62} height={80} rx={14} fill={meia || '#ffffff'} stroke={INK} strokeWidth={SW} />}
      <ellipse cx={side * 10} cy={176} rx={52} ry={24} fill="#2a2330" stroke={INK} strokeWidth={SW} />
    </g>
  );
  const pernaD = chute > 0 ? lerp(-0.6, 1.3, chute) : pe;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1)`}>
      {sombra && <ellipse cx={0} cy={6} rx={h * 0.22} ry={h * 0.03} fill="rgba(20,10,30,.25)" />}
      <g transform={`translate(0,${-bob}) rotate(${tl}) scale(${s * (2 - squash)},${s * squash})`}>
        <CabeloTras cabelo={cabelo} penteado={penteado} />
        {perna(-1, -pe)}
        {perna(1, -pernaD)}
        {/* short do atleta ou barra da calça */}
        {camisa && <path d="M-115,-250 L115,-250 L120,-150 L-120,-150 Z" fill={shortC} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />}
        {saia && <path d="M-120,-250 L120,-250 L150,-130 L-150,-130 Z" fill={calca} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />}
        <g>
          <rect x={-122} y={-440} width={244} height={camisa ? 210 : 290} rx={80} fill={c1} stroke={INK} strokeWidth={SW} />
          {camisa && faixa === 'v' && <g clipPath={undefined}>{[-60, 0, 60].map((dx) => <rect key={dx} x={dx - 16} y={-436} width={32} height={202} fill={c2} />)}</g>}
          {camisa && faixa === 'h' && [-400, -330, -260].map((yy) => <rect key={yy} x={-118} y={yy} width={236} height={34} fill={c2} />)}
          {camisa && <rect x={-122} y={-440} width={244} height={210} rx={80} fill="none" stroke={INK} strokeWidth={SW} />}
          {!camisa && <path d="M-50,-440 L0,-395 L50,-440" fill="none" stroke={mul(c1, 0.75)} strokeWidth={12} strokeLinecap="round" />}
          {camisa && <path d="M-46,-440 L0,-400 L46,-440" fill="none" stroke={c2 || '#fff'} strokeWidth={12} strokeLinecap="round" />}
          {num && <text x={0} y={-290} textAnchor="middle" fontFamily="Archivo" fontSize={92} fill="#fff" stroke={INK} strokeWidth={7} paintOrder="stroke" transform={flip ? 'scale(-1,1)' : undefined}>{num}</text>}
        </g>
        {/* braços DEPOIS do tronco (05/12/2026): ficam ao lado do corpo, nunca escondidos atrás dele */}
        {arm(-1, ae)}
        {arm(1, ad)}
        <rect x={-34} y={-470} width={68} height={50} fill={pele} stroke={INK} strokeWidth={SW} />
        <Cabeca f={f} seed={seed} pele={pele} cabelo={cabelo} penteado={penteado} expr={expr} look={flip ? -look : look} boca={boca} oculos={oculos}
          barba={barba} velho={velho} lagrima={lagrima} bone={bone} blink={blink} tras={false} />
      </g>
    </g>
  );
};

/** atleta (jogador genérico, sem rosto de jogador real): time = {cores: [camisa, faixa, short], faixa: 'v'|'h'|null} */
export const Atleta = ({time, num = null, pele = '#c98d62', cabelo = '#1b1410', expr = 'bravo', ...p}) => (
  <Pessoa camisa={time.cores} faixa={time.faixa} num={num} pele={pele} cabelo={cabelo} expr={expr} {...p} />
);

/**
 * CLOSE no rosto, em coordenadas da SAÍDA (desenhe depois do <Palco desfoque=...>). dx desloca para o lado (no horizontal, use dx=±380).
 */
export const Close = ({f = 0, dx = 0, s = 1, shake = 0, cores = {}, roupa = null, ...p}) => {
  const {width, height} = useVideoConfig();
  const hor = width > height;
  const k = (hor ? 2.1 : 2.75) * s;
  const cx = width / 2 + dx + shake * 8 * Math.sin(f * 2.3);
  const cy = (hor ? height * 0.62 : height * 0.6) + 6 * Math.sin(f * 0.11);
  const c = {...cores, ...p};
  const r = roupa || c.roupa || '#f4b63f';
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} style={{position: 'absolute', inset: 0}}>
      <g transform={`translate(${cx},${cy + 575 * k}) scale(${k})`}>
        <CabeloTras cabelo={c.cabelo} penteado={c.penteado} />
        <path d="M-260,-330 C-240,-420 240,-420 260,-330 L300,400 L-300,400 Z" fill={r} stroke={INK} strokeWidth={9} />
        <path d="M-60,-420 L0,-360 L60,-420" fill="none" stroke={mul(r, 0.7)} strokeWidth={14} strokeLinecap="round" />
        <rect x={-34} y={-470} width={68} height={60} fill={c.pele || '#f3c9a2'} stroke={INK} strokeWidth={9} />
        <Cabeca f={f} {...c} tras={false} />
      </g>
    </svg>
  );
};

// ---------------------------------------------------------------- personagens fixos
export const LIPE = {pele: '#f3c9a2', cabelo: '#5b3a1e', penteado: 'curto', roupa: '#f4b63f', calca: '#3e6fb8'};
export const LIPE_PIJAMA = {...LIPE, roupa: '#8ec3e8', calca: '#6fa8d6'};
export const PAI = {pele: '#d9a47a', cabelo: '#2e2420', penteado: 'curto', roupa: '#4d79b3', calca: '#5a5f6b', barba: true};
export const MAE = {pele: '#e8bd96', cabelo: '#7a3a1f', penteado: 'longo', roupa: '#e06a55', calca: '#4a4560'};
export const VO = {pele: '#e9c3a0', cabelo: '#e8e6e0', penteado: 'coque', roupa: '#9b6bb5', calca: '#5a4a6a', velho: true, oculos: true};
export const GENTE = [
  {pele: '#c98d62', cabelo: '#1e1a18', penteado: 'coque', roupa: '#5aa36f', calca: '#3a3a48'},
  {pele: '#f0d0b0', cabelo: '#c8902e', penteado: 'longo', roupa: '#d65a8a', calca: '#3b4f7a'},
  {pele: '#8a5a3c', cabelo: '#141010', penteado: 'careca', roupa: '#e08a3a', calca: '#2f3540', barba: true},
  {pele: '#e4b48c', cabelo: '#3a2a20', penteado: 'curto', roupa: '#7a5ab0', calca: '#4a4036'},
  {pele: '#b57a52', cabelo: '#241a14', penteado: 'longo', roupa: '#3aa0b0', calca: '#5a3a30'},
];
export const PELES = ['#f3c9a2', '#e4b48c', '#c98d62', '#a86b45', '#8a5a3c', '#5e3b26'];
export const KID = 700, ADU = 1000;
