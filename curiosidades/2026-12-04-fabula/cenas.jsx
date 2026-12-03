// Fábula "O fio entre irmãos" (04/12/2026) — original. Mesmas cenas no vertical e no horizontal.
// Nesta cidade, rir junto cria um fio colorido entre as pessoas. O do Lipe com a irmã Bia vai afinando até quase arrebentar.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Sala, SofaFrente, Quarto, Patio, Rua, Quintal, Brilho, Poeira, Pufe, Celular,
  TextoPalco, GESTOS, LIPE, LIPE_PIJAMA, VO, GENTE, KID, ADU, INK, wt, boca, dur, V, lerp, ramp, smooth, easeOut,
  pop, kick, pulse, camClose, clamp} from '../kit';

const CAPA = 36;
const BIA = {pele: '#f3c9a2', cabelo: '#4a2c18', penteado: 'longo', roupa: '#5aa36f', calca: '#3a3f55'};
const BIA_PIJ = {...BIA, roupa: '#f2a0b8', calca: '#d97a9a'};
const VOVO = {pele: '#e4b48c', cabelo: '#e8e6e0', penteado: 'careca', roupa: '#4d79b3', calca: '#5a4a3a', velho: true, oculos: true, barba: true};
const TEEN = 880, BIAKID = 780;
const ARCO = ['#e0463a', '#f4b63f', '#ffd640', '#5aa36f', '#3f86d8', '#9b6bb5'];

// posição da mão (side -1 = braço esquerdo, 1 = direito) de uma <Pessoa> com o mesmo gesto/braços
const mao = ({x, y, h, f = 0, gesto = null, braco_e = null, braco_d = null, flip = false}, side = 1) => {
  let [ae, ad] = (GESTOS[gesto] || GESTOS.caido)(f);
  if (braco_e !== null) ae = braco_e; if (braco_d !== null) ad = braco_d;
  const a = side < 0 ? ae : ad, s = h / 760;
  const bx = side * 108 + 205 * side * Math.sin(a), by = -392 + 205 * Math.cos(a);
  return [x + (flip ? -1 : 1) * s * bx, y + s * by];
};

/** fio/corda entre a e b. w = grossura; cores = listras (corda trançada); cresce 0..1 = nasce de a até b; brilho = halo */
const Fio = ({f = 0, a, b, w = 20, cores = ['#e0463a'], sag = 120, cresce = 1, brilho = 0, treme = 0}) => {
  if (cresce <= 0.01) return null;
  const bx = lerp(a[0], b[0], cresce), by = lerp(a[1], b[1], cresce);
  const mx = (a[0] + bx) / 2, my = (a[1] + by) / 2 + sag * cresce + 14 * Math.sin(f * 0.12) + treme * 10 * Math.sin(f * 1.7);
  const d = `M${a[0]},${a[1]} Q${mx},${my} ${bx},${by}`;
  const seg = Math.max(6, w * 0.9);
  return (<g>
    {brilho > 0 && <path d={d} fill="none" stroke="#fff2a8" strokeWidth={w + 70} strokeLinecap="round" opacity={0.35 * brilho} />}
    <path d={d} fill="none" stroke={INK} strokeWidth={w + Math.min(14, 4 + w * 0.4)} strokeLinecap="round" />
    <path d={d} fill="none" stroke={cores[0]} strokeWidth={w} strokeLinecap="round" />
    {cores.slice(1).map((c, i) => (
      <path key={i} d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray={`${seg} ${seg * (cores.length - 1)}`}
        strokeDashoffset={-(i + 1) * seg - f * 2} />))}
  </g>);
};

/** fone de ouvido em cima da cabeça de uma <Pessoa> (x, y = pés, h) */
const Fone = ({x, y, h, flip = false, sai = 0}) => {
  const s = h / 760, cy = y - 575 * s - sai * 260, cx = x + (flip ? -1 : 1) * sai * 120;
  return (<g transform={`translate(${cx},${cy}) scale(${s}) rotate(${sai * 25})`}>
    <path d="M-175,10 Q-175,-215 0,-215 Q175,-215 175,10" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
    <path d="M-175,10 Q-175,-215 0,-215 Q175,-215 175,10" fill="none" stroke="#3a3f55" strokeWidth={18} strokeLinecap="round" />
    {[-1, 1].map((k) => <rect key={k} x={k * 175 - 45} y={-40} width={90} height={120} rx={36} fill="#e0463a" stroke={INK} strokeWidth={9} />)}
  </g>);
};
/** fone no Close (mesma conta do Close do kit) */
const FoneClose = ({f, dx = 0, s = 0.95}) => {
  const W = V(1080, 1920), H = V(1920, 1080), k = V(2.75, 2.1) * s;
  const cx = W / 2 + dx, cy = V(H * 0.6, H * 0.62) + 6 * Math.sin(f * 0.11);
  return (<svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>
    <g transform={`translate(${cx},${cy}) scale(${k})`}>
      <path d="M-175,10 Q-175,-215 0,-215 Q175,-215 175,10" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
      <path d="M-175,10 Q-175,-215 0,-215 Q175,-215 175,10" fill="none" stroke="#3a3f55" strokeWidth={18} strokeLinecap="round" />
      {[-1, 1].map((q) => <rect key={q} x={q * 175 - 45} y={-40} width={90} height={120} rx={36} fill="#e0463a" stroke={INK} strokeWidth={9} />)}
    </g>
  </svg>);
};

const Nota = ({x, y, s = 1, cor = '#9b6bb5'}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={0} rx={34} ry={26} fill={cor} stroke={INK} strokeWidth={7} transform="rotate(-20)" />
  <path d="M28,-8 L28,-120 L80,-100" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" /></g>);

const Controle = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-80} y={-40} width={160} height={80} rx={36} fill="#3a3f55" stroke={INK} strokeWidth={7} />
  <circle cx={40} cy={-5} r={12} fill="#e0463a" /><circle cx={-40} cy={0} r={14} fill="#cfd3e0" /></g>);

const Travesseiro = ({x, y, s = 1, rot = 0, cor = '#fff6e2'}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M-120,-60 Q0,-90 120,-60 Q140,0 120,60 Q0,90 -120,60 Q-140,0 -120,-60 Z" fill={cor} stroke={INK} strokeWidth={9} /></g>);

/** cabana de lençol (base no chão y) */
const Cabana = ({x, y, s = 1, luz = 0}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-560,0 L0,-620 L560,0 Z" fill="#f4e2b8" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  {[-360, -180, 180, 360].map((d) => <line key={d} x1={d} y1={0} x2={d * 0.12} y2={-560} stroke="#e8a05a" strokeWidth={22} opacity={0.7} />)}
  <path d="M-220,0 L0,-380 L220,0 Z" fill={luz > 0 ? '#ffd56a' : '#6a4a3a'} stroke={INK} strokeWidth={8} />
  {luz > 0 && <circle cx={0} cy={-150} r={420 * luz} fill="url(#kLuzAmarela)" />}
  <line x1={0} y1={-620} x2={0} y2={-700} stroke={INK} strokeWidth={10} />
  <path d="M0,-700 L90,-670 L0,-640 Z" fill="#e0463a" stroke={INK} strokeWidth={6} />
</g>);

/** corredor: parede, rodapé, chão (y=1560), portas em `portas` (x, abre 0..1, luz 0..1) */
const PortaQ = ({x, abre = 0, luz = 0, cor = '#e8a05a', placa = null}) => (<g>
  <rect x={x - 190} y={740} width={380} height={830} fill="#7e5430" stroke={INK} strokeWidth={10} />
  <rect x={x - 165} y={765} width={330} height={795} fill={luz > 0 ? '#ffd56a' : '#2e2840'} stroke={INK} strokeWidth={6} />
  {luz > 0 && <circle cx={x} cy={1150} r={520 * luz} fill="url(#kLuzAmarela)" />}
  <rect x={x - 165} y={765} width={330 * (1 - 0.8 * abre)} height={795} fill={cor} stroke={INK} strokeWidth={7} />
  {abre < 0.5 && <circle cx={x + 120 - 330 * 0.8 * abre} cy={1180} r={20} fill="#ffd640" stroke={INK} strokeWidth={6} />}
  {abre < 0.3 && luz > 0 && <rect x={x - 165} y={1548} width={330} height={14} fill="#ffe9a0" />}
  {placa && abre < 0.3 && <g><rect x={x - 110} y={880} width={220} height={90} rx={20} fill="#fff6e2" stroke={INK} strokeWidth={7} />
    <text x={x} y={942} textAnchor="middle" fontFamily="Archivo" fontSize={58} fill="#c8322a">{placa}</text></g>}
</g>);
const Corredor = ({luz = 'dia', portas = []}) => {
  const n = luz === 'noite';
  return (<g>
    <rect x={0} y={0} width={2208} height={1560} fill={n ? '#4a4f80' : '#f2d7b8'} />
    {Array.from({length: 12}, (_, i) => <rect key={i} x={i * 190} y={0} width={95} height={1560} fill={n ? '#454a78' : '#ecceac'} />)}
    <rect x={0} y={1500} width={2208} height={60} fill={n ? '#3a3a5a' : '#c9a37a'} stroke={INK} strokeWidth={7} />
    <rect x={0} y={1560} width={2208} height={648} fill={n ? '#6a5a5a' : '#b98a58'} />
    {Array.from({length: 7}, (_, i) => <line key={i} x1={0} y1={1600 + i * 90} x2={2208} y2={1600 + i * 90} stroke={n ? '#5a4c4c' : '#a8794a'} strokeWidth={6} />)}
    <rect x={1000} y={1640} width={700} height={160} rx={30} fill={n ? '#5a7a9a' : '#5aa3a0'} stroke={INK} strokeWidth={7} />
    <rect x={1000 - 60} y={500} width={200} height={160} fill="#8a5a32" stroke={INK} strokeWidth={8} /><rect x={960} y={520} width={160} height={120} fill="#8fd6a0" />
    {portas.map((p, i) => <PortaQ key={i} {...p} />)}
    {n && <><line x1={1104} y1={0} x2={1104} y2={260} stroke={INK} strokeWidth={8} /><circle cx={1104} cy={300} r={46} fill="#ffe9a0" stroke={INK} strokeWidth={7} />
      <circle cx={1104} cy={320} r={420} fill="url(#kLuzAmarela)" opacity={0.6} /></>}
  </g>);
};

/** pufe/almofadão na frente (cobre as pernas de quem senta no chão) */
const Almofadao = ({x, y, w = 520, cor = '#7a5ab0'}) => (<g>
  <path d={`M${x - w / 2},${y} Q${x - w / 2 - 30},${y - 200} ${x - w / 2 + 60},${y - 230} Q${x},${y - 270} ${x + w / 2 - 60},${y - 230} Q${x + w / 2 + 30},${y - 200} ${x + w / 2},${y} Z`} fill={cor} stroke={INK} strokeWidth={9} /></g>);

const camV = (f, d, x0, x1, y0, y1, z0, z1, zh0, zh1) => [lerp(x0, x1, smooth(ramp(f, 0, d))), lerp(y0, y1, smooth(ramp(f, 0, d))), lerp(z0, z1, smooth(ramp(f, 0, d))), lerp(zh0, zh1, ramp(f, 0, d))];
const ri = (f, on, k = 0.7) => (on ? 0.5 + 0.5 * Math.abs(Math.sin(f * k)) : 0);

// ---------------------------------------------------------------- cenas
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1150, 1.0, 1.0 + 0.002 * f]} luz="noite_fab" desfoque={14}><Corredor luz="noite" portas={[{x: 1500, luz: 1}]} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr="preocupado" look={V(0.4, 0.5)} dx={V(0, 420)} s={0.95} lagrima={(f / 40) % 1} />
    <Texto f={f} linhas={['NESTA CIDADE, *RIR* JUNTO', 'CRIA UM *FIO*', 'ENTRE AS PESSOAS']} y={V(170, 120)} size={V(96, 100)} stagger={0} x={V(null, 80)} alinha={V('center', 'left')} maxw={V(null, 1050)} />
  </>);
  const g = f - CAPA, fi = wt(0, 'fio') - 3;
  const pa = {f, x: 850, y: 1790, h: KID * 1.05, ...GENTE[3], seed: 3, look: 0.7, gesto: f >= fi ? 'aponta' : 'segura'};
  const pb = {f, x: 1400, y: 1790, h: KID * 1.05, ...GENTE[1], seed: 5, look: -0.7, gesto: f >= fi ? 'aponta' : 'segura', flip: true};
  return (<Palco cam={[lerp(1000, 1130, smooth(ramp(g, 0, dur(0)))), 1300, lerp(1.25, 1.5, smooth(ramp(g, 0, 120))) * (1 + 0.08 * pulse(f, fi, 14)), lerp(1.0, 1.2, ramp(g, 0, 120))]} luz="vivo">
    <Patio luz="dia" f={f} />
    <Fio f={f} a={mao(pa, 1)} b={mao(pb, 1)} w={22} cores={['#e0463a', '#ffd640']} sag={90} cresce={easeOut(ramp(f, fi, fi + 14))} />
    <Pessoa {...pa} expr="sorriso" boca={ri(f, true, 0.6)} />
    <Pessoa {...pb} expr="sorriso" boca={ri(f, true, 0.7)} />
    {f >= fi && <Poeira f={f} x={1125} y={1300} de={fi} r={240} n={14} seed={1} />}
  </Palco>);
};

const s1 = (f) => {
  const gr = wt(1, 'grossa') - 3, pa = wt(1, 'para') - 3, fp = wt(1, 'fiapinho') - 3;
  const p1 = {f, x: 500, y: 1790, h: ADU, ...GENTE[0], seed: 2, look: 0.6, gesto: 'comemora'};
  const p2 = {f, x: 950, y: 1790, h: ADU, ...GENTE[2], seed: 4, look: -0.6, gesto: 'comemora', flip: true};
  const vira = f >= pa;
  const p3 = {f, x: 1450, y: 1790, h: ADU, ...GENTE[4], seed: 6, look: vira ? -0.5 : 0.6, gesto: vira ? 'cintura' : 'segura'};
  const p4 = {f, x: 1900, y: 1790, h: ADU, ...GENTE[3], seed: 7, look: vira ? 0.5 : -0.6, gesto: vira ? 'ombros' : 'segura', flip: !vira};
  return (<Palco cam={[lerp(730, 1680, smooth(ramp(f, pa - 10, pa + 20))), 1250, 1.45 * (1 + 0.0015 * f) * (1 + 0.08 * pulse(f, gr, 12)), lerp(1.05, 1.2, ramp(f, 0, dur(1)))]} luz="vivo">
    <Patio luz="dia" f={f} />
    <Fio f={f} a={mao(p1, 1)} b={mao(p2, 1)} w={lerp(26, 56, smooth(ramp(f, gr, gr + 12)))} cores={['#3f86d8', '#ffd640', '#e0463a']} sag={60} />
    <Fio f={f} a={mao(p3, 1)} b={mao(p4, vira ? -1 : 1)} w={lerp(20, 4, smooth(ramp(f, pa, fp + 6)))} cores={['#5aa36f']} sag={160} treme={vira ? 1 : 0} />
    <Pessoa {...p1} expr="sorriso" boca={ri(f, true)} />
    <Pessoa {...p2} expr="sorriso" boca={ri(f, true, 0.8)} />
    <Pessoa {...p3} expr={vira ? 'neutro' : 'sorriso'} />
    <Pessoa {...p4} expr={vira ? 'desconfiado' : 'sorriso'} />
    <Selo f={f} t="SÓ UM FIAPINHO" y={V(360, 160)} de={fp} size={60} cor="#4d79b3" />
  </Palco>);
};

const s2 = (f) => {
  const am = wt(2, 'amigos') - 3, ve = wt(2, 'velhinhos') - 3, dou = wt(2, 'dourado') - 3;
  const kids = [[300, GENTE[1]], [620, GENTE[3]], [940, GENTE[4]]].map(([x, c], i) => ({f, x: x + 1.2 * f * 0, y: 1800, h: KID, ...c, seed: 10 + i, look: 0.4, gesto: i === 1 ? 'comemora' : 'segura', walk: f < 40 ? 0.5 : 0}));
  const v1 = {f, x: 1550, y: 1790, h: ADU * 0.95, ...VO, seed: 20, look: 0.5, gesto: 'segura'};
  const v2 = {f, x: 1880, y: 1790, h: ADU * 0.95, ...VOVO, seed: 21, look: -0.5, gesto: 'segura', flip: true};
  return (<>
    <Palco cam={[lerp(620, 1720, smooth(ramp(f, ve - 15, ve + 15))), 1300, lerp(1.45, 1.6, smooth(ramp(f, 0, dur(2)))) * (1 + 0.08 * pulse(f, dou, 14)), lerp(1.0, 1.25, ramp(f, 0, dur(2)))]} luz="vivo">
      <Rua luz="dia" f={f} scroll={f * 1.5} />
      <Fio f={f} a={mao(kids[0], 1)} b={mao(kids[1], -1)} w={26} cores={['#e0463a', '#fff6e2']} sag={70} cresce={f >= am ? 1 : 0.0} />
      <Fio f={f} a={mao(kids[1], 1)} b={mao(kids[2], -1)} w={26} cores={['#3f86d8', '#ffd640']} sag={70} cresce={f >= am ? 1 : 0.0} />
      <Fio f={f} a={mao(kids[0], -1)} b={mao(kids[2], 1)} w={18} cores={['#9b6bb5', '#5aa36f']} sag={260} cresce={f >= am + 6 ? 1 : 0} />
      {kids.map((k, i) => <Pessoa key={i} {...k} expr="sorriso" boca={ri(f, f >= am, 0.6 + i * 0.1)} />)}
      <Fio f={f} a={mao(v1, 1)} b={mao(v2, 1)} w={36} cores={['#ffd640', '#f4b63f']} sag={60} brilho={f >= dou ? 1 : 0.3} />
      <Pessoa {...v1} expr="sorriso" />
      <Pessoa {...v2} expr="sorriso" />
      {f >= dou && <Brilho x={1720} y={1180} r={60 * Math.abs(Math.sin(f * 0.15))} />}
      {f >= dou && <Poeira f={f} x={1715} y={1200} de={dou} r={220} n={12} seed={2} />}
    </Palco>
  </>);
};

const s3 = (f) => {
  const bi = wt(3, 'Bia') - 3, gr = wt(3, 'grossa') - 3;
  const pl = {f, x: 800, y: 1800, h: KID, ...LIPE, seed: 2, look: 0.7, gesto: f >= gr ? 'comemora' : 'aponta'};
  const pb = {f, x: 1400, y: 1800, h: BIAKID, ...BIA, seed: 8, look: -0.7, gesto: f >= bi ? 'acena' : 'segura', flip: true};
  return (<>
    <Palco cam={[1104, lerp(1250, 1300, ramp(f, 0, dur(3))), lerp(1.3, 1.55, smooth(ramp(f, 0, dur(3)))) * (1 + 0.08 * pulse(f, gr, 14)), lerp(1.05, 1.3, ramp(f, 0, dur(3)))]} luz="tarde">
      <Sala luz="tarde" f={f} />
      <Fio f={f} a={mao({...pl, gesto: 'segura'}, 1)} b={mao({...pb, gesto: 'segura'}, 1)} w={lerp(40, 70, smooth(ramp(f, gr, gr + 10)))} cores={ARCO} sag={120} brilho={f >= gr ? 0.6 : 0} />
      <Pessoa {...pl} expr="sorriso" boca={ri(f, f >= gr, 0.6)} />
      <Pessoa {...pb} expr="sorriso" boca={ri(f, f >= gr, 0.7)} />
      {f >= gr && <Poeira f={f} x={1104} y={1300} de={gr} r={300} n={16} seed={3} />}
    </Palco>
    <Selo f={f} t="A CORDA MAIS GROSSA" y={V(360, 160)} de={gr} size={60} cor="#e0583a" />
  </>);
};

const s4 = (f) => {
  const gu = wt(4, 'guerra') - 3, se = wt(4, 'secreta') - 6;
  const bs = wt(4, 'batidinhas') - 2, ra = wt(4, 'rapida') - 2;
  if (f < gu) return (<Palco cam={[lerp(1050, 1150, ramp(f, 0, gu)), 1250, 1.0 * (1 + 0.003 * f), 1.0 + 0.002 * f]} luz="tarde">
    <Quarto luz="tarde" f={f} />
    <Cabana x={1104} y={1580} s={0.9} luz={0.7} />
    <Pessoa f={f} x={1550} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={-0.7} gesto="comemora" boca={ri(f, true, 0.6)} />
    <Pessoa f={f} x={650} y={1800} h={BIAKID} {...BIA} seed={8} expr="sorriso" look={0.7} gesto="acena" />
  </Palco>);
  if (f < se) {
    const t = ((f - gu) % 24) / 24, ida = Math.floor((f - gu) / 24) % 2 === 0;
    const tx = ida ? lerp(750, 1350, t) : lerp(1350, 750, t);
    return (<Palco cam={[1050, 1250 + kick(f, gu + 24, 6), 1.05 * (1 + 0.003 * (f - gu)), 1.0 + 0.002 * f]} luz="tarde">
      <Quarto luz="tarde" f={f} />
      <Pessoa f={f} x={1450} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={-0.7} gesto={ida ? 'up' : 'comemora'} boca={ri(f, true, 0.6)} flip />
      <Pessoa f={f} x={650} y={1800} h={BIAKID} {...BIA} seed={8} expr="sorriso" look={0.7} gesto={ida ? 'comemora' : 'up'} boca={ri(f, true, 0.7)} />
      <Travesseiro x={tx} y={1150 - 260 * Math.sin(Math.PI * t)} rot={f * 9} s={0.9} />
      <Poeira f={f} x={1050} y={1100} de={gu} r={300} n={10} seed={4} cor="#ffffff" />
    </Palco>);
  }
  const ks = [bs, bs + 5, bs + 10];
  const ult = ks.filter((t) => f >= t).length;
  return (<Palco cam={[lerp(1000, 1100, ramp(f, se, se + 40)), 1200 + kick(f, ks[ult - 1] || -99, 6) + kick(f, ra, 10), 1.45 * (1 + 0.003 * (f - se)), 1.15 + 0.002 * f]} luz="tarde">
    <Corredor luz="dia" portas={[{x: 1250, cor: '#5aa3a0'}]} />
    <Pessoa f={f} x={850} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.8} gesto={f >= bs && (f - bs) % 5 < 3 ? 'aponta' : 'segura'} />
    {ks.map((t, i) => <TextoPalco key={i} f={f} t="TOC" x={1080 + i * 90} y={850 + i * 90} de={t} size={100} rot={-8 + i * 6} />)}
    <TextoPalco f={f} t="toc!" x={1250} y={1200} de={ra} size={120} rot={8} cor="#ffd640" />
  </Palco>);
};

const s5 = (f) => {
  const cr = wt(5, 'cresceu') - 3, qu = wt(5, 'quarto') - 3, ce = wt(5, 'celular') - 3, fo = wt(5, 'fone') - 3;
  const h = lerp(BIAKID, TEEN, smooth(ramp(f, cr, cr + 10)));
  const pb = {f, x: 1150, y: 1800, h, ...BIA, seed: 8, look: f >= ce ? 0.4 : -0.3, gesto: f >= ce ? 'segura' : f >= cr ? 'cintura' : 'acena'};
  const [mx, my] = mao(pb, 1);
  return (<Palco cam={[lerp(1100, 1250, smooth(ramp(f, 0, dur(5)))), lerp(1300, 1150, smooth(ramp(f, 0, dur(5)))), lerp(1.3, 1.6, smooth(ramp(f, 0, dur(5)))) * (1 + 0.08 * pulse(f, fo, 14)), lerp(1.05, 1.3, ramp(f, 0, dur(5)))]} luz="vivo">
    <Quarto luz="dia" f={f} />
    {f >= qu && <g opacity={smooth(ramp(f, qu, qu + 8))}><rect x={1640} y={500} width={420} height={110} rx={24} fill="#fff6e2" stroke={INK} strokeWidth={8} />
      <text x={1850} y={578} textAnchor="middle" fontFamily="Archivo" fontSize={70} fill="#9b6bb5">BIA</text></g>}
    <Pessoa {...pb} expr={f >= fo ? 'neutro' : 'sorriso'} />
    {f >= cr && f < cr + 20 && <Pufe f={f} x={1150} y={1300} de={cr} r={200} />}
    {f >= ce && <g transform={`translate(${mx},${my - 40}) scale(${pop(f, ce, 8)})`}><Celular x={0} y={0} h={140} /></g>}
    {f >= fo && <g opacity={pop(f, fo, 8)}><Fone x={1150} y={1800} h={h} /></g>}
    {f >= fo && [0, 1, 2].map((i) => <Nota key={i} x={1450 + i * 120} y={900 - ((f - fo + i * 12) % 40) * 6} s={0.9} cor={['#9b6bb5', '#3f86d8', '#e0463a'][i]} />)}
  </Palco>);
};

const s6 = (f) => (<>
  <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, 0), 1.0 + 0.002 * f]} luz="vivo" desfoque={14}><Quarto luz="dia" f={f} /></Palco>
  <Close f={f} {...BIA} expr="neutro" look={V(-0.6, 0.5)} dx={V(0, 380)} s={0.95} boca={boca(6, f)} />
  <FoneClose f={f} dx={V(0, 380)} s={0.95} />
</>);

const s7 = (f) => {
  const sa = wt(7, 'Sai') - 3, qu = wt(7, 'quarto') - 1;
  const fecha = smooth(ramp(f, qu, qu + 6));
  return (<Palco cam={[lerp(1150, 1250, ramp(f, 0, dur(7))), 1250 + kick(f, qu + 5, 14), 1.45 * (1 + 0.002 * f) * (1 + 0.08 * pulse(f, qu, 12)), 1.15 + 0.002 * f]} luz="vivo">
    <Corredor luz="dia" portas={[{x: 1450, abre: 1 - fecha, cor: '#9b6bb5', placa: 'BIA'}]} />
    {fecha < 0.6 && <Pessoa f={f} x={1450} y={1790} h={TEEN} {...BIA} seed={8} expr="bravo" look={-0.7} gesto={f >= sa ? 'aponta' : 'cintura'} flip boca={boca(7, f)} />}
    {fecha < 0.6 && <Fone x={1450} y={1790} h={TEEN} flip />}
    <Pessoa f={f} x={1000} y={1800} h={KID} {...LIPE} seed={2} expr={f >= qu ? 'choque' : 'preocupado'} look={0.8} gesto={f >= qu ? 'maos_peito' : 'segura'} />
    {f >= qu && <TextoPalco f={f} t="PÁ!" x={1450} y={700} de={qu + 3} size={150} rot={-6} cor="#e0463a" />}
  </Palco>);
};

const s8 = (f) => {
  const vi = wt(8, 'videogame') - 3, ch = wt(8, 'chamar') - 3, po = wt(8, 'porta') - 3;
  const pl = {f, x: 1104, y: 1526, h: KID, ...LIPE, seed: 2, look: 0, gesto: 'segura'};
  const [mx, my] = mao(pl, 1);
  return (<Palco cam={[lerp(1104, 1250, smooth(ramp(f, 0, dur(8)))), 1200, lerp(1.35, 1.6, smooth(ramp(f, 0, dur(8)))) * (1 + 0.06 * pulse(f, po, 12)), lerp(1.05, 1.3, ramp(f, 0, dur(8)))]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <circle cx={1104} cy={1100} r={420} fill="#7fd0ff" opacity={0.15 + 0.08 * Math.sin(f * 0.5)} />
    <Fio f={f} a={[mx - 20, my]} b={[2300, 1150]} w={lerp(30, 16, ramp(f, ch, po + 10))} cores={ARCO} sag={140} />
    <Pessoa {...pl} expr={f >= po ? 'neutro' : f >= ch ? 'desconfiado' : 'curioso'} />
    {f >= vi && <g transform={`translate(${mx - 20},${my}) scale(${pop(f, vi, 8)})`}><Controle x={0} y={0} s={0.9} /></g>}
    <SofaFrente />
    <Selo f={f} t="PAROU DE BATER" y={V(360, 160)} de={po} size={60} cor="#4d79b3" />
  </Palco>);
};

const s9 = (f) => {
  const ba = wt(9, 'barbante') - 3, li = wt(9, 'linha') - 3;
  const w = f < ba ? lerp(90, 60, ramp(f, 0, ba)) : f < li ? lerp(60, 22, smooth(ramp(f, ba, ba + 10))) : lerp(22, 5, smooth(ramp(f, li, li + 10)));
  const cores = f < ba ? ARCO : f < li ? ['#c9a37a', '#e8d2b0'] : ['#9aa0b0'];
  return (<>
    <Palco cam={[lerp(1000, 1200, ramp(f, 0, dur(9))), 1100 + kick(f, ba, 8) + kick(f, li, 8), lerp(1.6, 2.0, smooth(ramp(f, 0, dur(9)))), lerp(1.3, 1.6, ramp(f, 0, dur(9)))]} luz="tarde">
      <Corredor luz="dia" portas={[{x: 1800, cor: '#9b6bb5', placa: 'BIA'}]} />
      <Fio f={f} a={[-100, 1050]} b={[1800, 1180]} w={w} cores={cores} sag={60} />
    </Palco>
    <Selo f={f} t={f < ba ? 'CORDA' : f < li ? 'BARBANTE' : 'LINHA DE COSTURA'} y={V(360, 160)} de={4} size={64} cor={f < li ? '#e0583a' : '#4d79b3'} />
  </>);
};

const s10 = (f) => {
  const pe = wt(10, 'pensou') - 3;
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, 0), 1.0 + 0.002 * f]} luz="tarde" desfoque={14}><Sala luz="tarde" f={f} /></Palco>
    <Close f={f} {...LIPE} expr={f >= pe ? 'preocupado' : 'bravo'} look={V(-0.6, 0.5)} dx={V(0, 380)} s={0.95} boca={boca(10, f, 'Ela', 'mim')} />
  </>);
};

const s11 = (f) => {
  const ac = wt(11, 'acordou') - 3, fi = wt(11, 'fio') - 3, co = wt(11, 'corredor') - 3, fp = wt(11, 'fiapo') - 3, ar = wt(11, 'arrebentando') - 3;
  const on = smooth(ramp(f, fi, fi + 8));
  return (<>
    <Palco cam={[lerp(1300, 1000, smooth(ramp(f, fi, co + 10))), lerp(1250, 1400, smooth(ramp(f, fp, fp + 20))), lerp(1.35, 1.6, smooth(ramp(f, 0, dur(11)))) * (1 + 0.08 * pulse(f, ar, 14)), lerp(1.05, 1.3, ramp(f, 0, dur(11)))]} luz="noite_fab">
      <Quarto luz="noite" f={f} />
      <PortaQ x={700} abre={0.8} luz={0.4} />
      <Fio f={f} a={[1150, 1700]} b={[600, 1600]} w={5} cores={['#fff2a8']} sag={40} brilho={on * (0.6 + 0.4 * Math.sin(f * 0.4))} treme={f >= ar ? 1 : 0} />
      <Pessoa f={f} x={1260} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= fi ? 'curioso' : 'neutro'} look={-0.8} gesto={f >= fp ? 'aponta' : f >= ac ? 'cabeca' : 'segura'} flip />
    </Palco>
    <Selo f={f} t="QUASE ARREBENTANDO" y={V(360, 160)} de={ar} size={58} cor="#9b6bb5" />
  </>);
};

const s12 = (f) => {
  const se = wt(12, 'seguindo') - 3, po = wt(12, 'porta') - 3;
  const xp = lerp(350, 1350, smooth(ramp(f, se, po)));
  const anda = f >= se && f < po ? 0.45 : 0;
  return (<Palco cam={[lerp(700, 1500, smooth(ramp(f, se, po + 10))), 1250, lerp(1.4, 1.6, smooth(ramp(f, 0, dur(12)))), lerp(1.05, 1.25, ramp(f, 0, dur(12)))]} luz="noite_fab">
    <Corredor luz="noite" portas={[{x: 1750, luz: 0.8, cor: '#9b6bb5', placa: 'BIA'}]} />
    <Fio f={f} a={[-100, 1700]} b={[1750, 1556]} w={5} cores={['#fff2a8']} sag={30} brilho={0.6 + 0.4 * Math.sin(f * 0.4)} />
    <Pessoa f={f} x={xp} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr="curioso" look={0.6} gesto={f >= po ? 'maos_peito' : 'segura'} walk={anda} />
  </Palco>);
};

const s13 = (f) => {
  const fr = wt(13, 'fresta') - 3, ir = wt(13, 'irma') - 3, se = wt(13, 'segurando') - 3, ma = wt(13, 'maos') - 3;
  const pb = {f, x: 1450, y: 1720, h: 720, ...BIA_PIJ, seed: 8, look: -0.4, gesto: 'segura', tilt: 6};
  return (<Palco cam={[lerp(600, 1350, smooth(ramp(f, ir - 10, ir + 20))), lerp(1250, 1300, ramp(f, 0, dur(13))), lerp(1.45, 1.75, smooth(ramp(f, 0, dur(13)))) * (1 + 0.06 * pulse(f, ma, 12)), lerp(1.05, 1.35, ramp(f, 0, dur(13)))]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <circle cx={1450} cy={1250} r={380} fill="url(#kLuzAmarela)" />
    <Fio f={f} a={mao(pb, 1)} b={[-50, 1700]} w={5} cores={['#fff2a8']} sag={40} brilho={0.7} treme={1} />
    <Pessoa {...pb} expr="preocupado" />
    <Almofadao x={1450} y={1830} w={560} />
    <rect x={240} y={700} width={120} height={1200} fill="#7e5430" stroke={INK} strokeWidth={9} />
    <Pessoa f={f} x={480} y={1810} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= se ? 'choque' : 'curioso'} look={0.8} gesto={f >= fr ? 'cabeca' : 'segura'} tilt={-8} />
    <rect x={160} y={700} width={110} height={1200} fill="#8a5a32" stroke={INK} strokeWidth={9} />
  </Palco>);
};

const s14 = (f) => (<>
  <Palco cam={[1450, 1250, camClose(f, 1.15, 1.0, 0), 1.0 + 0.002 * f]} luz="noite_fab" desfoque={14}><Quarto luz="noite" f={f} /></Palco>
  <Close f={f} {...BIA_PIJ} expr="preocupado" look={V(0.3, 0.5)} dx={V(0, 380)} s={0.95} boca={boca(14, f) * 0.7} lagrima={(f / 40) % 1} />
</>);

const s15 = (f) => {
  const en = wt(15, 'entendeu') - 3, es = wt(15, 'esperando') - 3;
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, 0), 1.0 + 0.002 * f]} luz="noite_fab" desfoque={14}><Corredor luz="noite" portas={[{x: 1500, luz: 0.8, cor: '#9b6bb5'}]} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr={f >= es ? 'preocupado' : f >= en ? 'choque' : 'curioso'} look={V(0.4, 0.5)} dx={V(0, 380)} s={0.95} lagrima={f >= es ? ((f - es) / 45) % 1 : 0} />
    <Selo f={f} t="ELA ESTAVA ESPERANDO" y={V(360, 160)} x={V(null, 560)} de={es} size={56} cor="#e0583a" />
  </>);
};

const s16 = (f) => {
  const ca = wt(16, 'Cada') - 3;
  const pl = {f, x: 760, y: 1800, h: KID, ...LIPE_PIJAMA, seed: 2, look: 0.8, gesto: 'segura'};
  const pb = {f, x: 1480, y: 1720, h: 720, ...BIA_PIJ, seed: 8, look: -0.8, gesto: 'segura', flip: true, tilt: 6};
  return (<>
    <Palco cam={[1104, lerp(1300, 1200, ramp(f, 0, dur(16))), lerp(1.08, 0.98, smooth(ramp(f, 0, dur(16)))), lerp(1.08, 1.0, ramp(f, 0, dur(16))) + 0.001 * f]} luz="noite_fab">
      <Corredor luz="noite" />
      <rect x={1104} y={0} width={1104} height={1560} fill="#4a5a8a" />
      <circle cx={1480} cy={1250} r={420} fill="url(#kLuzAmarela)" />
      <rect x={1060} y={0} width={110} height={1580} fill="#8a5a32" stroke={INK} strokeWidth={10} />
      <rect x={1080} y={760} width={70} height={800} fill="#9b6bb5" stroke={INK} strokeWidth={7} />
      <Fio f={f} a={mao(pl, 1)} b={mao(pb, 1)} w={5} cores={['#fff2a8']} sag={330} brilho={0.7} />
      <Pessoa {...pl} expr="preocupado" />
      <Pessoa {...pb} expr="preocupado" />
      <Almofadao x={1480} y={1830} w={500} />
    </Palco>
    <Selo f={f} t="CADA UM DO SEU LADO" y={V(360, 160)} de={ca} size={58} cor="#4d79b3" />
  </>);
};

const s17 = (f) => {
  const re = wt(17, 'respirou') - 3, bs = wt(17, 'batidinhas') - 2, ra = wt(17, 'rapida') - 2;
  const ks = [bs, bs + 5, bs + 10];
  const ult = ks.filter((t) => f >= t).length;
  const bate = (f >= bs && f < bs + 14 && (f - bs) % 5 < 3) || (f >= ra && f < ra + 3);
  return (<Palco cam={[lerp(1050, 1250, smooth(ramp(f, 0, bs))), 1250 + kick(f, ks[ult - 1] || -99, 7) + kick(f, ra, 12), lerp(1.4, 1.75, smooth(ramp(f, 0, dur(17)))) * (1 + 0.06 * pulse(f, ra, 10)), lerp(1.05, 1.35, ramp(f, 0, dur(17)))]} luz="noite_fab">
    <Corredor luz="noite" portas={[{x: 1500, luz: 0.8, cor: '#9b6bb5', placa: 'BIA'}]} />
    <Pessoa f={f} x={1080} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= re ? 'neutro' : 'preocupado'} look={0.8} gesto={bate ? 'aponta' : f >= re ? 'maos_peito' : 'segura'} />
    {ks.map((t, i) => <TextoPalco key={i} f={f} t="TOC" x={1300 + i * 90} y={880 + i * 90} de={t} size={95} rot={-8 + i * 6} />)}
    <TextoPalco f={f} t="toc!" x={1450} y={1200} de={ra} size={120} rot={8} cor="#ffd640" />
  </Palco>);
};

const s18 = (f) => {
  const ab = wt(18, 'abriu') - 3, bi = wt(18, 'Bia') - 3, so = wt(18, 'sorriso') - 3;
  if (f < bi) return (<Palco cam={[1350, 1200, 1.6 * (1 + 0.004 * f), 1.3 + 0.003 * f]} luz="noite_fab">
    <Corredor luz="noite" portas={[{x: 1500, abre: smooth(ramp(f, ab, ab + 8)), luz: 1, cor: '#9b6bb5', placa: 'BIA'}]} />
    <Pessoa f={f} x={1080} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr="choque" look={0.8} gesto="maos_peito" />
    {f >= ab && <Pufe f={f} x={1500} y={1200} de={ab} r={200} />}
  </Palco>);
  return (<>
    <Palco cam={[1500, 1150, camClose(f, 1.15, 1.0, bi), 1.0 + 0.002 * f]} luz="noite_fab" desfoque={14}><Corredor luz="noite" portas={[{x: 1500, abre: 1, luz: 1}]} /></Palco>
    <Close f={f} {...BIA_PIJ} expr={f >= so ? 'sorriso' : 'preocupado'} look={V(-0.3, 0.5)} dx={V(0, 380)} s={0.95} lagrima={((f - bi) / 40) % 1} />
  </>);
};

const s19 = (f) => {
  const pl = {f, x: 1000, y: 1800, h: KID, ...LIPE_PIJAMA, seed: 2, look: 0.8, gesto: 'acena'};
  const pb = {f, x: 1420, y: 1790, h: TEEN, ...BIA_PIJ, seed: 8, look: -0.8, gesto: 'maos_peito', flip: true};
  return (<Palco cam={[lerp(1150, 1250, ramp(f, 0, dur(19))), 1200, lerp(1.3, 1.45, smooth(ramp(f, 0, dur(19)))), lerp(1.2, 1.35, ramp(f, 0, dur(19)))]} luz="noite_fab">
    <Corredor luz="noite" portas={[{x: 1420, abre: 1, luz: 1}]} />
    <Fio f={f} a={mao({...pl, gesto: 'segura'}, 1)} b={mao(pb, -1)} w={lerp(5, 14, ramp(f, 0, dur(19)))} cores={['#fff2a8', '#ffd640']} sag={120} brilho={0.6} />
    <Pessoa {...pl} expr="sorriso" boca={boca(19, f)} />
    <Pessoa {...pb} expr="sorriso" lagrima={(f / 45) % 1} />
  </Palco>);
};

const s20 = (f) => {
  const ri2 = wt(20, 'riram') - 3, en = wt(20, 'engrossando') - 3, co = wt(20, 'colorido') - 3, bo = wt(20, 'bonita') - 3;
  const pl = {f, x: 900, y: 1700, h: 600, ...LIPE_PIJAMA, seed: 2, look: 0.7, gesto: f >= ri2 ? 'comemora' : 'segura'};
  const pb = {f, x: 1320, y: 1700, h: 680, ...BIA_PIJ, seed: 8, look: -0.7, gesto: f >= ri2 ? 'cabeca' : 'segura', flip: true};
  const w = lerp(8, 70, smooth(ramp(f, en, bo)));
  return (<>
    <Palco cam={[1104, lerp(1300, 1150, smooth(ramp(f, co, bo + 20))), lerp(1.6, 1.15, smooth(ramp(f, co, bo + 20))) * (1 + 0.06 * pulse(f, bo, 14)), lerp(1.3, 1.0, ramp(f, 0, dur(20))) + 0.001 * f]} luz="noite_fab">
      <Quarto luz="noite" f={f} />
      <Cabana x={1104} y={1780} s={1.35} luz={1} />
      <Fio f={f} a={mao({...pl, gesto: 'segura'}, 1)} b={mao({...pb, gesto: 'segura'}, 1)} w={w} cores={f >= co ? ARCO : ['#fff2a8', '#ffd640']} sag={200} brilho={0.8} />
      <Pessoa {...pl} expr="sorriso" boca={ri(f, f >= ri2, 0.7)} />
      <Pessoa {...pb} expr="sorriso" boca={ri(f, f >= ri2, 0.8)} />
      <rect x={600} y={1740} width={1008} height={140} rx={50} fill="#7fb6c9" stroke={INK} strokeWidth={9} />
      {f >= bo && <Poeira f={f} x={1104} y={1200} de={bo} r={420} n={22} seed={5} />}
      {f >= bo && <Brilho x={1300} y={1250} r={60 * Math.abs(Math.sin(f * 0.15))} />}
    </Palco>
    <Selo f={f} t="A CORDA MAIS BONITA" y={V(360, 160)} de={bo} size={58} cor="#e0583a" />
  </>);
};

const s21 = (f) => {
  const fo = wt(21, 'fone') - 3, bs = wt(21, 'batidinhas') - 2, ra = wt(21, 'rapida') - 2, ti = wt(21, 'tira') - 3;
  const sai = smooth(ramp(f, ti, ti + 12));
  const pl = {f, x: 850, y: 1800, h: KID, ...LIPE, seed: 2, look: 0.8, gesto: f >= bs && f < ra + 4 ? 'aponta' : 'acena'};
  const pb = {f, x: 1380, y: 1790, h: TEEN, ...BIA, seed: 8, look: f >= ti ? -0.8 : 0.3, gesto: f >= ti ? 'comemora' : 'segura', flip: true};
  return (<Palco cam={[lerp(1080, 1150, smooth(ramp(f, 0, dur(21)))), 1250 + kick(f, ra, 8), lerp(1.25, 1.4, smooth(ramp(f, 0, dur(21)))) * (1 + 0.06 * pulse(f, ti, 12)), lerp(1.1, 1.25, ramp(f, 0, dur(21)))]} luz="vivo">
    <Corredor luz="dia" portas={[{x: 1380, abre: 1, luz: 0.5}]} />
    <Fio f={f} a={mao({...pl, gesto: 'segura'}, 1)} b={mao({...pb, gesto: 'segura'}, -1)} w={44} cores={ARCO} sag={100} />
    <Pessoa {...pl} expr="sorriso" />
    <Pessoa {...pb} expr={f >= ti ? 'sorriso' : 'neutro'} />
    {sai < 1 && <g opacity={1 - sai}><Fone x={1380} y={1790} h={TEEN} flip sai={sai} /></g>}
    {f < ti && <Nota x={1600} y={900 - (f % 40) * 6} s={0.8} />}
    {[bs, bs + 5, bs + 10].map((t, i) => <TextoPalco key={i} f={f} t="toc" x={950 + i * 90} y={700 + i * 60} de={t} size={80} rot={-8 + i * 6} />)}
    <TextoPalco f={f} t="toc!" x={1180} y={860} de={ra} size={95} rot={8} cor="#ffd640" />
  </Palco>);
};

const s22 = (f) => {
  const ba = wt(22, 'Bate') - 3;
  const pl = {f, x: 900, y: 1810, h: KID, ...LIPE, seed: 2, look: 0.6, gesto: 'abraco'};
  const pb = {f, x: 1250, y: 1800, h: TEEN, ...BIA, seed: 8, look: -0.6, gesto: 'abraco', flip: true};
  return (<>
    <Palco cam={[1104, 960, 1.0 * (1 + 0.0015 * f), 1.0 + 0.0015 * f]} luz="tarde">
      <Quintal luz="tarde" f={f} />
      <Fio f={f} a={[700, 1500]} b={[1500, 1500]} w={50} cores={ARCO} sag={180} brilho={0.5} />
      <Pessoa {...pb} expr="sorriso" />
      <Pessoa {...pl} expr="sorriso" />
      <Poeira f={(f % 70)} x={1104} y={900} de={0} r={300} n={22} seed={9} />
    </Palco>
    <Moral f={f} de={4} size={84} linhas={f < ba ? ['ÀS VEZES,', 'OS DOIS ESTÃO', '*ESPERANDO*', 'O OUTRO BATER', 'NA PORTA.'] : ['*BATE*', '*PRIMEIRO*.']} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22];
