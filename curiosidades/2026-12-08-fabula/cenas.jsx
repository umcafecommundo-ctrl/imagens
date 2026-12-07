// Fábula "Os balões sem resposta" (08/12/2026) — original, com as MUDANÇAS DE 05/12 (Lipe no começo, piada nos 15 s, reviravolta no fim, planos de até 5 s).
// Nesta cidade, toda pergunta que ninguém responde vira um balão. Os balões murchos do teto do vô eram as perguntas que ele fez pro Lipe.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, SofaFrente, Cozinha, MesaFrente, Quarto, Escritorio, Rua, Quintal, Patio,
  Relogio, Celular, Brilho, Poeira, Pufe, TextoPalco, LinhasVel, Confete, Explosao, Estrela, LIPE, LIPE_PIJAMA, PAI, MAE, GENTE, KID, ADU, INK,
  wt, boca, dur, lerp, ramp, smooth, easeOut, pop, kick, pulse, camClose, clamp, rnd} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * f);
const AVO = {pele: '#efc6a0', cabelo: '#e4e1da', penteado: 'careca', roupa: '#5f9e6e', calca: '#6a5a48', velho: true, oculos: true, barba: true};
const CORES = ['#e0463a', '#ffd640', '#4d79b3', '#2fa35c', '#f28ab0', '#9b6bb5', '#ff9a3a', '#3ab0c0'];
const MURCHAS = ['#c98a84', '#d8c78a', '#8ea0b8', '#94b894', '#d4a6b8', '#a894b4', '#d6a982'];
const PAREDE_VO = '#dfe9c8';

// ---------------------------------------------------------------- balões
/** um balão (x, y = centro); murcho 0..1 deixa enrugado e mais baixo */
const Bexiga = ({x, y, r = 70, cor = '#e0463a', rot = 0, murcho = 0, q = false}) => {
  const rx = r * (1 - 0.12 * murcho), ry = r * 1.18 * (1 - 0.28 * murcho);
  return (<g transform={`translate(${x},${y}) rotate(${rot})`}>
    <ellipse cx={0} cy={0} rx={rx} ry={ry} fill={cor} stroke={INK} strokeWidth={7} />
    {murcho > 0.3 && <path d={`M${-rx * 0.5},${-ry * 0.2} Q0,${ry * 0.15} ${rx * 0.5},${-ry * 0.25}`} fill="none" stroke={INK} strokeWidth={4} opacity={0.45} />}
    {murcho < 0.5 && <ellipse cx={-rx * 0.35} cy={-ry * 0.4} rx={rx * 0.18} ry={ry * 0.25} fill="#fff" opacity={0.6} />}
    <path d={`M-12,${ry - 4} L12,${ry - 4} L0,${ry + 16} Z`} fill={cor} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {q && <text x={0} y={ry * 0.32} textAnchor="middle" fontFamily="Anton" fontSize={r * 1.1} fill="#fff6e2" stroke={INK} strokeWidth={4} paintOrder="stroke">?</text>}
  </g>);
};
/** estouro: estrela + pedacinhos (dura ~10 quadros) */
const Estouro = ({f, x, y, de, r = 90}) => (f < de || f > de + 12 ? null : (<g opacity={1 - clamp((f - de - 6) / 6)}>
  <Explosao f={f} x={x} y={y} de={de} r={r} cor="#fff6e2" />
  {Array.from({length: 8}, (_, i) => { const a = i / 8 * 2 * Math.PI, d = r * 0.6 + (f - de) * 14;
    return <rect key={i} x={x + Math.cos(a) * d} y={y + Math.sin(a) * d} width={20} height={11} fill={CORES[i % CORES.length]} transform={`rotate(${i * 40 + (f - de) * 20},${x + Math.cos(a) * d},${y + Math.sin(a) * d})`} />; })}
</g>));
/** cacho de balões preso num ponto (x, y); popDe/popGap estouram um por um */
const Cacho = ({f, x, y, n = 9, alt = 420, larg = 460, r = 70, seed = 'c', murcho = 0, q = true, popDe = null, popGap = 4, cores = CORES, vento = 1}) => {
  const bs = Array.from({length: n}, (_, i) => {
    const bx = x + (rnd(`${seed}x${i}`) - 0.5) * larg + 26 * vento * Math.sin(f * 0.07 + i);
    const by = y - alt - rnd(`${seed}y${i}`) * alt * 0.55 + 10 * Math.sin(f * 0.09 + i * 2);
    const pd = popDe === null ? null : popDe + i * popGap;
    return {i, bx, by, pd, vivo: pd === null || f < pd};
  });
  return (<g>
    {bs.filter((b) => b.vivo).map((b) => <path key={`s${b.i}`} d={`M${x},${y} Q${(x + b.bx) / 2 + 30 * Math.sin(b.i)},${(y + b.by) / 2} ${b.bx},${b.by + r * 1.3}`} fill="none" stroke={INK} strokeWidth={4} />)}
    {bs.map((b) => (b.vivo ? <Bexiga key={b.i} x={b.bx} y={b.by} r={r * (0.85 + 0.3 * rnd(`${seed}r${b.i}`))} cor={cores[(b.i + (seed.length % 3)) % cores.length]} rot={8 * Math.sin(f * 0.05 + b.i)} murcho={murcho} q={q} />
      : <Estouro key={b.i} f={f} x={b.bx} y={b.by} de={b.pd} r={r} />))}
  </g>);
};
/** teto da sala do vô coberto de balões murchos com papelzinho (n até 24; sobra = índice que fica; popDe estoura um por um) */
const TETO = Array.from({length: 24}, (_, i) => ({x: 150 + (i % 8) * 270 + ((Math.floor(i / 8)) % 2) * 120 + (rnd(`tx${i}`) - 0.5) * 60, y: 120 + Math.floor(i / 8) * 125 + rnd(`ty${i}`) * 50}));
const TetoBaloes = ({f, n = 24, murcho = 1, tags = true, sobra = null, popDe = null, popGap = 2, novo = false}) => (<g>
  {TETO.slice(0, n).map((p, i) => {
    if (sobra !== null && i !== sobra) return null;
    const pd = popDe === null ? null : popDe + i * popGap;
    if (pd !== null && f >= pd) return <Estouro key={i} f={f} x={p.x} y={p.y} de={pd} r={80} />;
    const sw = 6 * Math.sin(f * 0.06 + i);
    const cor = novo ? CORES[i % CORES.length] : MURCHAS[i % MURCHAS.length];
    return (<g key={i}>
      <path d={`M${p.x},${p.y + 70} Q${p.x + sw},${p.y + 160} ${p.x + sw * 2},${p.y + 250}`} fill="none" stroke={INK} strokeWidth={4} />
      {tags && <rect x={p.x + sw * 2 - 26} y={p.y + 250} width={52} height={38} rx={5} fill="#fff6e2" stroke={INK} strokeWidth={4} transform={`rotate(${sw},${p.x + sw * 2},${p.y + 250})`} />}
      <Bexiga x={p.x} y={p.y} r={64} cor={cor} rot={sw} murcho={novo ? 0 : murcho} />
    </g>);
  })}
</g>);
/** confete caindo do teto */
const ChuvaConfete = ({f, de, n = 120}) => <Confete f={f} x={1104} y={100} de={de} n={n} larg={2200} cores={CORES} seed="tc" />;

// ---------------------------------------------------------------- objetos
const Escova = ({x, y, rot = 0, s = 1}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={0} y={-9} width={180} height={18} rx={8} fill="#3ab0c0" stroke={INK} strokeWidth={5} />
  <rect x={-6} y={-24} width={40} height={20} rx={4} fill="#fff" stroke={INK} strokeWidth={4} />
  {[0, 1, 2].map((i) => <circle key={i} cx={-20 - i * 10} cy={10 + (i % 2) * 14} r={12 - i * 2} fill="#fff" stroke="#9cc9e0" strokeWidth={3} />)}
</g>);
const Poltrona = ({x, y}) => (<g>
  <path d={`M${x - 230},${y + 40} L${x - 210},${y - 420} Q${x},${y - 520} ${x + 210},${y - 420} L${x + 230},${y + 40} Z`} fill="#8a5a9e" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
</g>);
const PoltronaFrente = ({x, y}) => (<g>
  <rect x={x - 210} y={y - 10} width={420} height={200} rx={30} fill="#9b6bb5" stroke={INK} strokeWidth={10} />
  {[-1, 1].map((k) => <rect key={k} x={x + k * 230 - 60} y={y - 160} width={120} height={360} rx={40} fill="#7a4a8e" stroke={INK} strokeWidth={10} />)}
  <rect x={x - 200} y={y + 190} width={30} height={60} fill="#5a3a2a" /><rect x={x + 170} y={y + 190} width={30} height={60} fill="#5a3a2a" />
</g>);
const Aquario = ({x, y, f = 0}) => (<g>
  <path d={`M${x - 200},${y - 330} Q${x - 260},${y - 160} ${x - 160},${y} L${x + 160},${y} Q${x + 260},${y - 160} ${x + 200},${y - 330} Z`} fill="#bfe3f5" stroke={INK} strokeWidth={9} opacity={0.95} />
  <g transform={`translate(${x + 60 * Math.sin(f * 0.05)},${y - 150})`}>
    <ellipse cx={0} cy={0} rx={60} ry={36} fill="#ff9a3a" stroke={INK} strokeWidth={6} /><path d="M50,0 L100,-30 L100,30 Z" fill="#ff9a3a" stroke={INK} strokeWidth={6} />
    <line x1={-34} y1={-8} x2={-14} y2={-8} stroke={INK} strokeWidth={6} strokeLinecap="round" />
  </g>
  <text x={x + 120} y={y - 260} fontFamily="Anton" fontSize={60} fill="#fff">z</text>
</g>);
/** papelzinho com letra tremida (Comic) */
const Papel = ({f, x, y, s = 1, rot = -3, linhas, k = 1}) => (k <= 0.01 ? null : <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s * k})`}>
  <rect x={-360} y={-200} width={720} height={400} rx={16} fill="#fff6e2" stroke={INK} strokeWidth={9} />
  {[0, 1, 2, 3].map((i) => <line key={i} x1={-320} y1={-110 + i * 90} x2={320} y2={-110 + i * 90} stroke="#cfe0f0" strokeWidth={4} />)}
  <circle cx={0} cy={-170} r={14} fill="none" stroke={INK} strokeWidth={5} />
  {linhas.map((t, i) => <text key={i} x={0} y={-60 + i * 90 - (linhas.length - 1) * 30} textAnchor="middle" fontFamily="Comic" fontSize={64} fill="#2a3f8a"
    transform={`rotate(${1.2 * Math.sin(f * 0.9 + i)},0,${-60 + i * 90})`}>{t}</text>)}
</g>);
const Fio = ({x1, y1, x2, y2}) => <path d={`M${x1},${y1} Q${(x1 + x2) / 2 + 20},${(y1 + y2) / 2} ${x2},${y2}`} fill="none" stroke={INK} strokeWidth={5} />;
/** portão/grade */
const Portao = ({x = 1104, y = 1820}) => (<g>
  {Array.from({length: 11}, (_, i) => <rect key={i} x={x - 600 + i * 115} y={y - 560} width={26} height={560} fill="#3a3f52" stroke={INK} strokeWidth={5} />)}
  <rect x={x - 620} y={y - 500} width={1240} height={30} fill="#3a3f52" stroke={INK} strokeWidth={6} /><rect x={x - 620} y={y - 120} width={1240} height={30} fill="#3a3f52" stroke={INK} strokeWidth={6} />
  {[-1, 1].map((k) => <rect key={k} x={x + k * 640 - 50} y={y - 640} width={100} height={640} fill="#c97a55" stroke={INK} strokeWidth={8} />)}
</g>);
/** casa do vô (fachada) */
const CasaVo = ({x = 1104}) => (<g>
  <rect x={x - 520} y={860} width={1040} height={940} fill="#9fd08a" stroke={INK} strokeWidth={10} />
  <path d={`M${x - 620},880 L${x},460 L${x + 620},880 Z`} fill="#c0453a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <rect x={x - 400} y={1040} width={300} height={280} fill="#bfe3f5" stroke={INK} strokeWidth={9} />
  <rect x={x + 100} y={1140} width={290} height={660} fill="#8a5a32" stroke={INK} strokeWidth={10} /><circle cx={x + 340} cy={1480} r={18} fill={INK} />
  {[0, 1, 2].map((i) => <circle key={i} cx={x - 420 + i * 110} cy={1760} r={60} fill={['#f28ab0', '#ffd640', '#e0463a'][i]} stroke={INK} strokeWidth={6} />)}
</g>);
const CasaLipe = ({x = 1104}) => (<g>
  <rect x={x - 560} y={820} width={1120} height={980} fill="#8ec3e8" stroke={INK} strokeWidth={10} />
  <path d={`M${x - 660},840 L${x},400 L${x + 660},840 Z`} fill="#c0453a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <rect x={x - 430} y={960} width={360} height={340} fill="#fff6e2" stroke={INK} strokeWidth={9} />
  <rect x={x - 410} y={980} width={320} height={300} fill="#5a4a7a" />
  <rect x={x + 110} y={1150} width={300} height={650} fill="#f4b63f" stroke={INK} strokeWidth={10} /><circle cx={x + 360} cy={1480} r={18} fill={INK} />
</g>);
/** câmera fotográfica / moldura da foto (no palco) */
const Moldura = ({x0, y0, x1, y1, k = 1}) => (k <= 0 ? null : <g opacity={k}>
  <path fillRule="evenodd" d={`M-500,-500 H2708 V2708 H-500 Z M${x0},${y0} H${x1} V${y1} H${x0} Z`} fill="#fbf7ee" stroke={INK} strokeWidth={10} />
</g>);
const Dino = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`} fill="none" stroke="#2a3f8a" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
  <path d="M-80,30 Q-60,-40 0,-40 L20,-80 Q60,-90 70,-60 Q60,-40 30,-40 Q40,0 20,30 M-80,30 L-130,10 M-40,30 L-40,60 M0,30 L0,60" />
</g>);

/** Lipe voando com o cacho (x, y = pés) */
const LipeVoa = ({f, x, y, h = KID, cores = LIPE_PIJAMA, expr = 'choque', look = 0, n = 14, flip = false, boca: bc = 0}) => (<g>
  <Cacho f={f} x={x} y={y - h * 1.05} n={n} alt={360} larg={620} r={72} seed="lv" />
  <Pessoa f={f} x={x} y={y} h={h} {...cores} seed={2} expr={expr} look={look} gesto="up" sombra={false} tilt={6 * Math.sin(f * 0.15)} flip={flip} boca={bc} />
</g>);

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, toda pergunta que ninguém responde vira um balão.
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1000, 1.0 + 0.002 * f, 1.0]} luz="vivo" desfoque={14}><Rua luz="dia" f={f} /><Cacho f={f} x={1104} y={1500} n={16} alt={700} larg={1700} r={110} seed="cp" /></Palco>
    <Close f={f} {...LIPE} expr="choque" look={0.2} s={0.95} shake={0.3} />
    <Texto f={f} linhas={['NESTA CIDADE, TODA', '*PERGUNTA* SEM', 'RESPOSTA VIRA', 'UM *BALÃO*']} y={150} size={96} stagger={0} de={-8} />
  </>);
  const vi = wt(0, 'vira') - 4, ba = wt(0, 'balao') - 3;
  return (<Palco cam={[lerp(1000, 1150, smooth(ramp(f, CAPA, D(0)))), lerp(1250, 1150, ramp(f, vi, ba + 10)), zoom(f, 1.12) * (1 + 0.1 * pulse(f, ba, 12)), 1.1]} luz="vivo">
    <Rua luz="dia" f={f} scroll={f * 1.2} />
    <Pessoa f={f} x={750} y={1790} h={ADU} {...GENTE[0]} seed={5} expr="curioso" look={0.6} gesto="aponta" boca={f < vi ? 0.5 + 0.5 * Math.abs(Math.sin(f * 0.5)) : 0} />
    <TextoPalco f={f} t="POR QUÊ?" x={1000} y={760} de={CAPA + 2} size={92} rot={-6} />
    <Pessoa f={f} x={1500} y={1790} h={ADU} {...GENTE[3]} seed={6} expr={f >= ba ? 'choque' : 'neutro'} look={-0.6} gesto={f >= ba ? 'cabeca' : 'cintura'} flip />
    {f >= ba && <Bexiga x={900} y={lerp(700, 420, ramp(f, ba, ba + 40)) - 400 * pop(f, ba) + 400} r={110 * pop(f, ba)} cor="#e0463a" q rot={8 * Math.sin(f * 0.1)} />}
    <Pufe f={f} x={900} y={700} de={ba} r={160} />
  </Palco>);
};

// 1: E o Lipe tinha tantos balões que, numa manhã, saiu voando pela janela.
const s1 = (f) => {
  const ta = wt(1, 'tantos') - 3, sa = wt(1, 'saiu') - 4;
  if (f < sa) return (<Palco cam={[1600, lerp(1200, 900, smooth(ramp(f, 0, sa))), zoom(f, 1.5) * (1 + 0.08 * pulse(f, ta, 12)), 1.25]} luz="vivo">
    <Quarto luz="dia" f={f} estrelas={false} />
    <Cacho f={f} x={1700} y={1250} n={18} alt={520} larg={900} r={80} seed="qt" />
    <Pessoa f={f} x={1700} y={1790 - 120 * ramp(f, ta, sa)} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= ta ? 'choque' : 'preocupado'} look={-0.3} gesto="up" sombra={false} />
  </Palco>);
  const t = ramp(f, sa, D(1));
  return (<Palco cam={[lerp(1000, 1200, t) + kick(f, sa + 2, 8), lerp(1150, 900, t), zoom(f - sa, 1.1), 1.0]} luz="vivo">
    <Rua luz="dia" f={f} />
    <CasaLipe x={1104} />
    <LipeVoa f={f} x={lerp(860, 1200, t)} y={lerp(1300, 1080, easeOut(t))} expr="choque" look={0.3} />
    <TextoPalco f={f} t="SOCORRO!" x={1450} y={1500} de={sa + 6} size={100} rot={6} cor="#ffd640" />
  </Palco>);
};

// 2: A mãe pegou ele pelo pé, ainda com a escova de dente na boca.
const s2 = (f) => {
  const pe = wt(2, 'pe') - 4, es = wt(2, 'escova') - 4;
  const ly = 1000 + 20 * Math.sin(f * 0.2);
  const mx = 1180;
  return (<Palco cam={[lerp(1150, 1250, ramp(f, 0, D(2))) + kick(f, pe, 10), lerp(1000, 1150, smooth(ramp(f, es - 6, es + 8))), zoom(f, 1.25) * (1 + 0.25 * smooth(ramp(f, es - 6, es + 8))), 1.15]} luz="vivo">
    <Rua luz="dia" f={f} />
    <CasaLipe x={900} />
    <LipeVoa f={f} x={1250} y={ly} expr={f >= pe ? 'medo' : 'choque'} look={-0.4} n={12} />
    <Pessoa f={f} x={mx} y={1800} h={ADU} {...MAE} roupa="#f2a0b8" seed={7} expr={f >= pe ? 'choque' : 'preocupado'} look={0.2} gesto="up" />
    <Escova x={mx + 60} y={1800 - ADU * 0.655} rot={-10 + 6 * Math.sin(f * 0.6)} s={1.1} />
    {f >= pe && <TextoPalco f={f} t="PEGUEI!" x={1420} y={1250} de={pe} size={80} rot={-8} />}
  </Palco>);
};

// 3: Na foto da turma, só apareceram os tênis dele.
const s3 = (f) => {
  const fo = wt(3, 'foto') - 4, so = wt(3, 'so') - 4;
  const ly = lerp(1600, 915, easeOut(ramp(f, 0, so)));
  return (<>
    <Palco cam={[1104, lerp(1250, 1180, ramp(f, 0, D(3))), zoom(f, 1.22) * (1 + 0.08 * pulse(f, so, 12)), 1.05]} luz="vivo" flash={pulse(f, so, 3)}>
      <Patio luz="dia" f={f} />
      {[0, 1, 2, 3].map((k) => <Pessoa key={k} f={f} x={[600, 900, 1300, 1600][k]} y={1800} h={KID} {...GENTE[k + 1]} seed={20 + k} expr="sorriso" look={0} gesto={k % 2 ? 'acena' : 'cintura'} blink={f >= so && f < so + 4} />)}
      <Pessoa f={f} x={1900} y={1800} h={ADU} {...GENTE[0]} seed={9} expr="sorriso" look={-0.3} gesto="segura" />
      <LipeVoa f={f} x={1104} y={ly} cores={LIPE} expr="choque" look={0} n={12} />
      <Moldura x0={420} y0={840} x1={1790} y1={1900} k={f >= so ? 1 : 0} />
    </Palco>
    <Selo f={f} t="FOTO DA TURMA" y={360} de={fo} size={70} cor="#4d79b3" />
  </>);
};

// 4: É que o Lipe perguntava tudo. Por que o céu é azul? Pra onde vai o vento? Peixe dorme?
const s4 = (f) => {
  const po = wt(4, 'Por') - 3, pr = wt(4, 'Pra') - 3, pe = wt(4, 'Peixe') - 3;
  if (f < pr) return (<>
    <Palco cam={[lerp(1000, 1200, ramp(f, 0, pr)), lerp(1300, 1100, ramp(f, po, pr)), zoom(f, 1.35), 1.15]} luz="vivo">
      <Quintal luz="dia" f={f} />
      <Pessoa f={f} x={1000} y={1800} h={KID} {...LIPE} seed={2} expr="curioso" look={0.5} gesto={f >= po ? 'aponta' : 'cintura'} boca={boca(4, f, 'Por', 'azul') * 0.6} />
      {f >= po && <Bexiga x={1300} y={lerp(1000, 700, ramp(f, po, pr))} r={90 * pop(f, po)} cor="#4d79b3" q />}
    </Palco>
    <Balao f={f} t="POR QUE O CÉU É AZUL?" x={540} y={380} de={po} size={60} />
  </>);
  if (f < pe) return (<>
    <Palco cam={[1104, 1200, zoom(f - pr, 1.5), 1.25]} luz="vivo">
      <Rua luz="dia" f={f} scroll={(f - pr) * 6} />
      <LinhasVel f={f} x={1600} y={900} h={600} />
      <Pessoa f={f} x={1104} y={1790} h={KID} {...LIPE} seed={2} expr="curioso" look={-0.6} gesto="segura" tilt={-8} boca={boca(4, f, 'Pra', 'vento') * 0.6} />
      <Cacho f={f} x={1104} y={1790 - KID * 0.55} n={4} alt={260} larg={300} r={66} seed="vt" vento={3} />
    </Palco>
    <Balao f={f} t="PRA ONDE VAI O VENTO?" x={540} y={380} de={pr} size={60} />
  </>);
  return (<>
    <Palco cam={[1250, 1250, zoom(f - pe, 1.7) * (1 + 0.08 * pulse(f, pe + 4, 12)), 1.4]} luz="vivo">
      <Sala luz="dia" f={f} />
      <Aquario x={1450} y={1330} f={f} />
      <Pessoa f={f} x={1000} y={1790} h={KID} {...LIPE} seed={2} expr="desconfiado" look={0.8} gesto="cintura" boca={boca(4, f, 'Peixe', 'dorme') * 0.6} />
      <Cacho f={f} x={1000} y={1790 - KID * 0.55} n={6} alt={300} larg={360} r={66} seed="aq" />
    </Palco>
    <Balao f={f} t="PEIXE DORME?" x={540} y={380} de={pe} size={66} />
  </>);
};

// 5: E todo mundo respondia igual: Depois, filho.
const s5 = (f) => {
  const de = wt(5, 'Depois') - 3;
  return (<>
    <Palco cam={[1104, 1150, zoom(f, 1.15) * (1 + 0.08 * pulse(f, de, 12)), 1.0]} luz="vivo">
      <Sala luz="dia" f={f} />
      <Pessoa f={f} x={600} y={1800} h={ADU} {...PAI} seed={3} expr="neutro" look={-0.2} gesto="segura" boca={boca(5, f, 'Depois', 'filho')} flip />
      <Pessoa f={f} x={1600} y={1800} h={ADU} {...MAE} seed={7} expr="neutro" look={0.2} gesto="cabeca" boca={boca(5, f, 'Depois', 'filho')} />
      <Pessoa f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr={f >= de ? 'preocupado' : 'curioso'} look={Math.sin(f * 0.15)} gesto={f >= de ? 'ombros' : 'aponta'} />
      {f >= de && [0, 1, 2].map((i) => <Bexiga key={i} x={950 + i * 150} y={lerp(1000, 650 - i * 40, easeOut(ramp(f, de + i * 5, de + i * 5 + 30)))} r={70 * pop(f, de + i * 5)} cor={CORES[i]} q />)}
    </Palco>
    <Balao f={f} t="DEPOIS, FILHO." x={540} y={380} de={de} size={72} />
  </>);
};

// 6: O pai, no notebook. A mãe, no telefone. E cada depois virava mais um balão.
const s6 = (f) => {
  const ma = wt(6, 'mae') - 4, ca = wt(6, 'cada') - 4, ba = wt(6, 'balao') - 4;
  if (f < ma) return (<Palco cam={[1350, 1150, zoom(f, 1.5), 1.25]} luz="vivo">
    <Escritorio luz="dia" f={f} />
    <Pessoa f={f} x={1200} y={1800} h={ADU} {...PAI} seed={3} expr="desconfiado" look={0.5} gesto="segura" />
    <Pessoa f={f} x={1750} y={1800} h={KID} {...LIPE} seed={2} expr="curioso" look={-0.7} gesto="aponta" flip />
    <Bexiga x={1750} y={lerp(1050, 780, ramp(f, 6, 40))} r={66 * pop(f, 6)} cor="#ffd640" q />
  </Palco>);
  if (f < ca) return (<Palco cam={[1250, 1150, zoom(f - ma, 1.55), 1.25]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <Pessoa f={f} x={1500} y={1800} h={ADU} {...MAE} seed={7} expr="neutro" look={0.6} gesto="cabeca" boca={0.3 + 0.3 * Math.abs(Math.sin(f * 0.4))} />
    <Celular x={1625} y={1800 - ADU * 0.76} h={110} />
    <Pessoa f={f} x={950} y={1800} h={KID} {...LIPE} seed={2} expr="preocupado" look={0.7} gesto="maos_peito" />
    <Bexiga x={950} y={lerp(1050, 760, ramp(f, ma + 6, ma + 40))} r={66 * pop(f, ma + 6)} cor="#2fa35c" q />
  </Palco>);
  const n = Math.round(lerp(6, 20, ramp(f, ca, ba + 6)));
  return (<Palco cam={[1104, lerp(1300, 1000, smooth(ramp(f, ca, D(6)))), zoom(f - ca, 1.3) * (1 + 0.1 * pulse(f, ba, 12)), 1.1]} luz="vivo">
    <Sala luz="dia" f={f} />
    <Cacho f={f} x={1104} y={1790 - KID * 1.05 - 60 * ramp(f, ba, D(6))} n={n} alt={420} larg={900} r={76} seed="sl" />
    <Pessoa f={f} x={1104} y={1790 - 60 * ramp(f, ba, D(6))} h={KID} {...LIPE} seed={2} expr={f >= ba ? 'choque' : 'preocupado'} look={0} gesto="up" sombra={f < ba} />
  </Palco>);
};

// 7: Até que o Lipe cansou. Amarrou tudo no portão e prometeu: Nunca mais pergunto nada.
const s7 = (f) => {
  const am = wt(7, 'Amarrou') - 4, nu = wt(7, 'Nunca') - 3;
  if (f < am) return (<Palco cam={[1104, 1050, zoom(f, 1.6) * (1 + 0.08 * pulse(f, wt(7, 'cansou') - 3, 12)), 1.3]} luz="vivo">
    <Rua luz="dia" f={f} />
    <Cacho f={f} x={1104} y={1790 - KID * 1.05} n={20} alt={420} larg={900} r={76} seed="sl" />
    <Pessoa f={f} x={1104} y={1790} h={KID} {...LIPE} seed={2} expr="bravo" look={0.3} gesto="up" />
  </Palco>);
  if (f < nu) return (<Palco cam={[1104, 1200, zoom(f - am, 1.15), 1.0]} luz="vivo">
    <Rua luz="dia" f={f} />
    <Portao x={1104} y={1820} />
    <Cacho f={f} x={1250} y={1500} n={20} alt={600} larg={1300} r={80} seed="pt" />
    <Pessoa f={f} x={800} y={1800} h={KID} {...LIPE} seed={2} expr="bravo" look={0.6} gesto="punho" />
    <TextoPalco f={f} t="NÓ!" x={1250} y={1350} de={am + 10} size={90} rot={-8} cor="#ffd640" />
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, nu), 1.0]} luz="vivo" desfoque={14}><Rua luz="dia" f={f} /><Portao x={1104} y={1820} /></Palco>
    <Close f={f} {...LIPE} expr="bravo" look={0.3} s={0.95 * (1 + 0.05 * pulse(f, nu + 4, 10))} shake={0.4} boca={boca(7, f, 'Nunca', 'nada')} />
    <Balao f={f} t="NUNCA MAIS PERGUNTO NADA!" x={540} y={380} de={nu} size={62} />
  </>);
};

// 8: No domingo, foi almoçar na casa do vô Tonico.
const s8 = (f) => {
  const ca = wt(8, 'casa') - 4, to = wt(8, 'Tonico') - 3;
  return (<>
    <Palco cam={[lerp(900, 1250, smooth(ramp(f, 0, D(8)))), 1250, zoom(f, 1.25) * (1 + 0.08 * pulse(f, to, 12)), 1.1]} luz="vivo">
      <Rua luz="dia" f={f} scroll={f * 2} />
      <CasaVo x={1350} />
      <Pessoa f={f} x={1450} y={1800} h={ADU} {...AVO} seed={11} expr="sorriso" look={-0.6} gesto="acena" flip />
      <Pessoa f={f} x={lerp(500, 900, ramp(f, 0, ca + 10))} y={1800} h={KID} {...LIPE} seed={2} expr="neutro" look={0.5} walk={f < ca + 10 ? 0.6 : 0} gesto={f >= ca + 10 ? 'acena' : null} />
    </Palco>
    <Selo f={f} t="VÔ TONICO" y={360} de={to} size={70} cor="#2f8a4a" />
  </>);
};

// 9: E o vô, como sempre, perguntou um monte de coisa. Como foi o seu dia? E a escola? O que você sonhou?
const VX = 820, VY = 1300 + 0.28 * ADU, LXm = 1400, LYm = 1300 + 0.28 * KID;
const MesaVo = ({f, vexpr = 'sorriso', vgesto = 'acena', vboca = 0, lexpr = 'neutro', lgesto = 'segura', lboca = 0, cel = false, llook = 0.2, bolo = true}) => (<g>
  <Pessoa f={f} x={VX} y={VY} h={ADU} {...AVO} seed={11} expr={vexpr} look={0.6} gesto={vgesto} boca={vboca} />
  <Pessoa f={f} x={LXm} y={LYm} h={KID} {...LIPE} seed={2} expr={lexpr} look={llook} gesto={lgesto} boca={lboca} flip />
  <MesaFrente />
  {bolo && <g transform="translate(1104,1300)"><ellipse cx={0} cy={0} rx={150} ry={34} fill="#fff" stroke={INK} strokeWidth={7} />
    <path d="M-110,-6 L-110,-90 Q0,-120 110,-90 L110,-6 Z" fill="#a8622c" stroke={INK} strokeWidth={7} /><ellipse cx={0} cy={-92} rx={110} ry={26} fill="#fff6e2" stroke={INK} strokeWidth={6} /></g>}
  {cel && <Celular x={LXm - 120} y={LYm - KID * 0.55} h={100} />}
</g>);
const s9 = (f) => {
  const c1 = wt(9, 'Como', 1) - 3, es = wt(9, 'escola') - 4, so = wt(9, 'sonhou') - 4;
  const pergunta = f < es ? 'COMO FOI O SEU DIA?' : (f < so ? 'E A ESCOLA?' : 'O QUE VOCÊ SONHOU?');
  if (f < c1) return (<Palco cam={[1104, 1150, zoom(f, 1.2), 1.0]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <MesaVo f={f} vboca={boca(9, f, 'E', 'coisa') * 0.5} vgesto="acena" lexpr="neutro" />
  </Palco>);
  return (<>
    <Palco cam={[lerp(900, 950, ramp(f, c1, D(9))), 1000, zoom(f - c1, 1.7) * (1 + 0.06 * pulse(f, es, 10) + 0.06 * pulse(f, so, 10)), 1.4]} luz="vivo">
      <Cozinha luz="dia" f={f} />
      <MesaVo f={f} vboca={boca(9, f, 'Como', 'sonhou')} vgesto={f < es ? 'acena' : (f < so ? 'aponta' : 'maos_peito')} vexpr={f < so ? 'sorriso' : 'curioso'} lexpr="neutro" />
    </Palco>
    <Balao f={f} t={pergunta} x={540} y={380} de={c1} size={66} />
  </>);
};

// 10: Nada, vô. Normal. Esqueci. O Lipe respondia sem tirar o olho do celular.
const s10 = (f) => {
  const li = wt(10, 'Lipe') - 6, ce = wt(10, 'celular') - 4;
  const fala = f < wt(10, 'Normal') - 2 ? 'NADA, VÔ.' : (f < wt(10, 'Esqueci') - 2 ? 'NORMAL.' : 'ESQUECI.');
  if (f < li) return (<>
    <Palco cam={[1350, 1050, zoom(f, 1.9), 1.5]} luz="vivo">
      <Cozinha luz="dia" f={f} />
      <MesaVo f={f} vexpr="sorriso" vgesto="segura" lexpr="neutro" lgesto="segura" lboca={boca(10, f, 'Nada', 'Esqueci') * 0.5} cel llook={0.9} />
    </Palco>
    <Balao f={f} t={fala} x={540} y={380} de={2} size={70} />
  </>);
  return (<Palco cam={[lerp(1250, 850, smooth(ramp(f, li, ce + 6))), 1000, zoom(f - li, 1.8) * (1 + 0.08 * pulse(f, ce, 12)), 1.4]} luz="tarde">
    <Cozinha luz="dia" f={f} />
    <MesaVo f={f} vexpr="preocupado" vgesto="maos_peito" lexpr="neutro" lgesto="segura" cel llook={0.9} />
  </Palco>);
};

// 11: Só uma coisa era estranha naquela casa. O teto da sala vivia coberto de balões velhos e murchos.
const SalaVo = ({f, luz = 'dia', teto = 24, murcho = 1, sobra = null, popDe = null, popGap = 2, tags = true, novo = false}) => (<g>
  <Sala luz={luz} f={f} parede={PAREDE_VO} />
  <rect x={0} y={0} width={2208} height={90} fill="#c9d6b0" stroke={INK} strokeWidth={8} />
  <TetoBaloes f={f} n={teto} murcho={murcho} sobra={sobra} popDe={popDe} popGap={popGap} tags={tags} novo={novo} />
</g>);
const s11 = (f) => {
  const te = wt(11, 'teto') - 4, mu = wt(11, 'murchos') - 4;
  if (f < te) return (<Palco cam={[lerp(900, 1300, smooth(ramp(f, 0, te))), 1350, zoom(f, 1.45), 1.2]} luz="vivo">
    <SalaVo f={f} />
    <Pessoa f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr="desconfiado" look={Math.sin(f * 0.12)} gesto="cintura" />
    <Poltrona x={1750} y={1450} /><PoltronaFrente x={1750} y={1450} />
  </Palco>);
  return (<Palco cam={[lerp(800, 1400, smooth(ramp(f, te, D(11)))), lerp(800, 500, smooth(ramp(f, te, mu))), zoom(f - te, 1.8) * (1 + 0.08 * pulse(f, mu, 12)), 1.5]} luz="vivo">
    <SalaVo f={f} />
    <Pessoa f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr={f >= mu ? 'choque' : 'curioso'} look={0} gesto="aponta" />
  </Palco>);
};

// 12: Vô, de quem são esses balões? O vô desconversou: Coisa de velho. Quer mais bolo?
const s12 = (f) => {
  const ov = wt(12, 'O') - 4, co = wt(12, 'Coisa') - 3, qu = wt(12, 'Quer') - 3;
  if (f < ov) return (<>
    <Palco cam={[1250, 1050, zoom(f, 1.45), 1.2]} luz="vivo">
      <SalaVo f={f} />
      <Pessoa f={f} x={1000} y={1800} h={KID} {...LIPE} seed={2} expr="curioso" look={0.6} gesto="aponta" boca={boca(12, f, 'Vo', 'baloes')} />
      <Pessoa f={f} x={1550} y={1800} h={ADU} {...AVO} seed={11} expr="neutro" look={-0.6} gesto="segura" flip />
    </Palco>
    <Balao f={f} t="VÔ, DE QUEM SÃO ESSES BALÕES?" x={540} y={380} de={2} size={58} />
  </>);
  return (<>
    <Palco cam={[lerp(1450, 1350, ramp(f, ov, D(12))), 1000, zoom(f - ov, 1.75) * (1 + 0.08 * pulse(f, qu, 12)), 1.4]} luz="vivo">
      <SalaVo f={f} />
      <Pessoa f={f} x={1000} y={1800} h={KID} {...LIPE} seed={2} expr="desconfiado" look={0.6} gesto="cintura" />
      <Pessoa f={f} x={1550} y={1800} h={ADU} {...AVO} seed={11} expr={f >= qu ? 'sorriso' : 'preocupado'} look={f >= qu ? -0.6 : 0.8} gesto={f >= qu ? 'segura' : 'ombros'} flip boca={boca(12, f, 'Coisa', 'bolo')} />
      {f >= qu && <g transform={`translate(1380,${1800 - ADU * 0.5}) scale(${0.8 * pop(f, qu)})`}><ellipse cx={0} cy={0} rx={130} ry={30} fill="#fff" stroke={INK} strokeWidth={7} />
        <path d="M-90,-4 L-90,-70 L90,-70 L90,-4 Z" fill="#a8622c" stroke={INK} strokeWidth={7} /><rect x={-90} y={-84} width={180} height={22} fill="#fff6e2" stroke={INK} strokeWidth={5} /></g>}
      {f >= co && <Bexiga x={1000} y={lerp(1050, 800, ramp(f, co + 4, co + 40))} r={60 * pop(f, co + 4)} cor="#9b6bb5" q />}
    </Palco>
    <Balao f={f} t={f < qu ? 'COISA DE VELHO.' : 'QUER MAIS BOLO?'} x={540} y={380} de={co} size={68} />
  </>);
};

// 13: Depois do almoço, o vô cochilou na poltrona. E um balão murcho desceu devagar até a mão do Lipe.
const PX = 1650, PY = 1450;
const s13 = (f) => {
  const co = wt(13, 'cochilou') - 4, e = wt(13, 'E') - 4, ma = wt(13, 'mao') - 4;
  if (f < e) return (<Palco cam={[lerp(1500, 1600, ramp(f, 0, e)), 1150, zoom(f, 1.55), 1.3]} luz="tarde">
    <SalaVo f={f} luz="tarde" />
    <Poltrona x={PX} y={PY} />
    <Pessoa f={f} x={PX} y={PY + 0.28 * ADU} h={ADU} {...AVO} seed={11} expr="sorriso" look={0} gesto="maos_peito" blink={f >= co} tilt={f >= co ? 8 : 0} />
    <PoltronaFrente x={PX} y={PY} />
    {f >= co && ['z', 'z', 'Z'].map((t, i) => <TextoPalco key={i} f={f} t={t} x={PX + 200 + i * 70} y={PY - 700 - i * 90 - ((f - co) % 30) * 2} de={co + i * 8} size={70 + i * 20} rot={-10} cor="#fff6e2" />)}
  </Palco>);
  const t = ramp(f, e, ma);
  return (<Palco cam={[lerp(1000, 900, t), lerp(700, 1150, smooth(t)), zoom(f - e, 1.6), 1.3]} luz="tarde">
    <SalaVo f={f} luz="tarde" sobra={null} />
    <Pessoa f={f} x={900} y={1800} h={KID} {...LIPE} seed={2} expr={f >= ma ? 'curioso' : 'neutro'} look={0} gesto="segura" />
    <Fio x1={lerp(1000, 960, t)} y1={lerp(480, 1050, smooth(t)) + 70} x2={960} y2={1800 - KID * 0.5} />
    <Bexiga x={lerp(1000, 960, t) + 20 * Math.sin(f * 0.15)} y={lerp(480, 1050, smooth(t))} r={70} cor="#c98a84" murcho={1} rot={10 * Math.sin(f * 0.1)} />
    <Poeira f={f} x={960} y={1050} de={ma} r={200} n={14} />
  </Palco>);
};

// 14: Pendurado no fio, tinha um papelzinho, com a letra tremida do vô.
const s14 = (f) => {
  const pa = wt(14, 'papelzinho') - 4, le = wt(14, 'letra') - 4;
  return (<Palco cam={[lerp(1050, 1104, ramp(f, 0, D(14))), lerp(1150, 1050, ramp(f, pa, le)), zoom(f, 1.8) * (1 + 0.6 * smooth(ramp(f, le - 4, le + 10))), 1.5]} luz="tarde">
    <SalaVo f={f} luz="tarde" tags={false} />
    <Pessoa f={f} x={900} y={1800} h={KID} {...LIPE} seed={2} expr="curioso" look={0.6} gesto="segura" />
    <Fio x1={1104} y1={700} x2={960} y2={1800 - KID * 0.5} />
    <Bexiga x={1104 + 15 * Math.sin(f * 0.1)} y={620} r={70} cor="#c98a84" murcho={1} />
    <Papel f={f} x={1104} y={1000} s={0.42} rot={-6 + 3 * Math.sin(f * 0.1)} linhas={['O Lipe ainda', 'gosta de', 'dinossauro?']} k={pop(f, pa)} />
  </Palco>);
};

// 15: O Lipe ainda gosta de dinossauro?
const s15 = (f) => (<Palco cam={[1104, 1104, 1.9 * (1 + 0.003 * f), 1.6 * (1 + 0.003 * f)]} luz="tarde">
  <SalaVo f={f} luz="tarde" tags={false} />
  <rect x={0} y={0} width={2208} height={2208} fill="#2a2030" opacity={0.35} />
  <Papel f={f} x={1104} y={1104} s={1.25} rot={-3} linhas={['O Lipe ainda', 'gosta de', 'dinossauro?']} />
  <Dino x={1104 + 340} y={1104 + 160} s={1.1} />
</Palco>);

// 16: Ele puxou outro. Ele tá feliz na escola nova? E outro. Será que ele ainda gosta de mim?
const s16 = (f) => {
  const e2 = wt(16, 'Ele', 1) - 3, eo = wt(16, 'E') - 3, se = wt(16, 'Sera') - 4;
  if (f < e2) return (<Palco cam={[1000, lerp(900, 1100, ramp(f, 0, e2)), zoom(f, 1.6), 1.3]} luz="tarde">
    <SalaVo f={f} luz="tarde" />
    <Pessoa f={f} x={1000} y={1800 - 40 * Math.abs(Math.sin(f * 0.2))} h={KID} {...LIPE} seed={2} expr="curioso" look={0.3} gesto="up" />
    <Fio x1={1000} y1={1800 - KID * 1.05} x2={1060} y2={lerp(400, 700, ramp(f, 0, e2))} />
    <Bexiga x={1060} y={lerp(330, 630, ramp(f, 0, e2))} r={64} cor="#8ea0b8" murcho={1} />
  </Palco>);
  if (f < se) return (<Palco cam={[1104, 1104, 1.7 * (1 + 0.003 * (f - e2)) * (1 + 0.06 * pulse(f, eo, 10)), 1.45]} luz="tarde">
    <SalaVo f={f} luz="tarde" tags={false} />
    <rect x={0} y={0} width={2208} height={2208} fill="#2a2030" opacity={0.35} />
    <Papel f={f} x={f < eo ? 1104 : 900} y={1104} s={1.05} rot={f < eo ? 3 : -5} linhas={['Ele tá feliz', 'na escola nova?']} />
    {f >= eo && <Papel f={f} x={1300} y={1050} s={1.05 * pop(f, eo)} rot={4} linhas={['...']} />}
  </Palco>);
  return (<Palco cam={[1104, 1104, 1.9 * (1 + 0.004 * (f - se)), 1.6]} luz="noite_fab">
    <SalaVo f={f} luz="tarde" tags={false} />
    <rect x={0} y={0} width={2208} height={2208} fill="#2a2030" opacity={0.5} />
    <Papel f={f} x={1104} y={1104} s={1.25 * (0.9 + 0.1 * pop(f, se))} rot={-2} linhas={['Será que ele', 'ainda gosta', 'de mim?']} />
  </Palco>);
};

// 17: O Lipe gelou. Aqueles balões não eram do vô. Eram as perguntas que o vô fez pra ele. E que ele nunca respondeu.
const s17 = (f) => {
  const aq = wt(17, 'Aqueles') - 4, er = wt(17, 'eram', 1) - 4, e = wt(17, 'E') - 3;
  if (f < aq) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="noite_fab" desfoque={14}><SalaVo f={f} luz="tarde" /></Palco>
    <Close f={f} {...LIPE} expr="choque" look={0} s={0.95} shake={0.5} />
  </>);
  if (f < er) return (<Palco cam={[lerp(600, 1600, smooth(ramp(f, aq, er))), 600, zoom(f - aq, 1.7), 1.4]} luz="tarde">
    <SalaVo f={f} luz="tarde" />
  </Palco>);
  if (f < e) return (<>
    <Palco cam={[1104, lerp(800, 1100, smooth(ramp(f, er, e))), zoom(f - er, 1.15) * (1 + 0.08 * pulse(f, wt(17, 'perguntas') - 3, 12)), 1.0]} luz="tarde">
      <SalaVo f={f} luz="tarde" />
      <Poltrona x={PX} y={PY} />
      <Pessoa f={f} x={PX} y={PY + 0.28 * ADU} h={ADU} {...AVO} seed={11} expr="sorriso" look={0} gesto="maos_peito" blink tilt={8} />
      <PoltronaFrente x={PX} y={PY} />
      <Pessoa f={f} x={800} y={1800} h={KID} {...LIPE} seed={2} expr="choque" look={-0.3} gesto="cabeca" />
    </Palco>
    <Selo f={f} t="PERGUNTAS DO VÔ" y={360} de={er + 4} size={70} cor="#e0463a" />
  </>);
  return (<Palco cam={[PX - 100, 1050, zoom(f - e, 2.0), 1.6]} luz="noite_fab">
    <SalaVo f={f} luz="tarde" />
    <Poltrona x={PX} y={PY} />
    <Pessoa f={f} x={PX} y={PY + 0.28 * ADU} h={ADU} {...AVO} seed={11} expr="preocupado" look={0} gesto="maos_peito" blink tilt={8} />
    <PoltronaFrente x={PX} y={PY} />
  </Palco>);
};

// 18: Ele fazia com o vô a mesma coisa que todo mundo fazia com ele.
const s18 = (f) => {
  const to = wt(18, 'todo') - 4;
  if (f < to) return (<Palco cam={[1104, 1050, zoom(f, 1.35), 1.2]} luz="sepia">
    <Cozinha luz="dia" f={f} />
    <MesaVo f={f} vexpr="preocupado" vgesto="acena" lexpr="neutro" cel llook={0.9} />
    <Bexiga x={820} y={lerp(900, 500, ramp(f, 4, 50))} r={66 * pop(f, 4)} cor="#94b894" q />
  </Palco>);
  return (<Palco cam={[1350, 1100, zoom(f - to, 1.6), 1.35]} luz="sepia">
    <Escritorio luz="dia" f={f} />
    <Pessoa f={f} x={1200} y={1800} h={ADU} {...PAI} seed={3} expr="neutro" look={0.5} gesto="segura" />
    <Pessoa f={f} x={1750} y={1800} h={KID} {...LIPE} seed={2} expr="preocupado" look={-0.7} gesto="aponta" flip />
    <Bexiga x={1750} y={lerp(1050, 760, ramp(f, to + 4, to + 40))} r={66 * pop(f, to + 4)} cor="#d8c78a" q />
  </Palco>);
};

// 19: O Lipe guardou o celular, acordou o vô e respondeu tudo. Um por um.
const s19 = (f) => {
  const gu = wt(19, 'guardou') - 3, ac = wt(19, 'acordou') - 4, um = wt(19, 'Um') - 4;
  if (f < ac) return (<Palco cam={[1000, 1150, zoom(f, 1.7) * (1 + 0.06 * pulse(f, gu, 10)), 1.4]} luz="tarde">
    <SalaVo f={f} luz="tarde" />
    <Pessoa f={f} x={1000} y={1800} h={KID} {...LIPE} seed={2} expr="preocupado" look={0.5} gesto={f >= gu ? 'maos_peito' : 'segura'} />
    {f < gu + 8 && <Celular x={1000 + 80} y={1800 - KID * 0.55 + 20 * ramp(f, gu, gu + 8)} h={100} />}
  </Palco>);
  if (f < um) return (<Palco cam={[PX - 150 + kick(f, ac + 2, 8), 1150, zoom(f - ac, 1.5), 1.25]} luz="tarde">
    <SalaVo f={f} luz="tarde" />
    <Poltrona x={PX} y={PY} />
    <Pessoa f={f} x={PX} y={PY + 0.28 * ADU} h={ADU} {...AVO} seed={11} expr={f >= ac + 10 ? 'choque' : 'neutro'} look={-0.6} gesto={f >= ac + 10 ? 'ombros' : 'maos_peito'} blink={f < ac + 8} />
    <PoltronaFrente x={PX} y={PY} />
    <Pessoa f={f} x={1150} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} gesto="acena" />
  </Palco>);
  return (<Palco cam={[1300, 1000, zoom(f - um, 1.4), 1.2]} luz="tarde">
    <SalaVo f={f} luz="tarde" popDe={um + 6} popGap={6} />
    <Poltrona x={PX} y={PY} />
    <Pessoa f={f} x={PX} y={PY + 0.28 * ADU} h={ADU} {...AVO} seed={11} expr="sorriso" look={-0.6} gesto="maos_peito" />
    <PoltronaFrente x={PX} y={PY} />
    <Pessoa f={f} x={1050} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} gesto="up" boca={0.4 + 0.4 * Math.abs(Math.sin(f * 0.5))} />
  </Palco>);
};

// 20: Gosto, sim! O tiranossauro é o meu preferido! Tô feliz! E eu gosto muito de você, vô!
const s20 = (f) => {
  const ti = wt(20, 'tiranossauro') - 4, to = wt(20, 'To') - 3, eu = wt(20, 'eu') - 5;
  if (f < to) return (<>
    <Palco cam={[1250, 1050, zoom(f, 1.5) * (1 + 0.08 * pulse(f, ti, 12)), 1.3]} luz="vivo">
      <SalaVo f={f} luz="tarde" popDe={-24} popGap={6} />
      <Poltrona x={PX} y={PY} />
      <Pessoa f={f} x={PX} y={PY + 0.28 * ADU} h={ADU} {...AVO} seed={11} expr="sorriso" look={-0.6} gesto="maos_peito" />
      <PoltronaFrente x={PX} y={PY} />
      <Pessoa f={f} x={1050} y={1800 - 50 * Math.abs(Math.sin(f * 0.3))} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} gesto={f >= ti ? 'punho' : 'comemora'} boca={boca(20, f, 'Gosto', 'preferido')} />
      {f >= ti && <TextoPalco f={f} t="RAAAWR!" x={1250} y={800} de={ti} size={110} rot={-8} cor="#2fa35c" />}
    </Palco>
    <Balao f={f} t={f < ti ? 'GOSTO, SIM!' : 'O TIRANOSSAURO É O MEU PREFERIDO!'} x={540} y={380} de={2} size={58} />
  </>);
  if (f < eu) return (<Palco cam={[1104, 700, zoom(f - to, 1.3) * (1 + 0.1 * pulse(f, to + 4, 12)), 1.1]} luz="vivo">
    <SalaVo f={f} luz="tarde" popDe={to - 20} popGap={1} />
    <ChuvaConfete f={f} de={to} />
    <TextoPalco f={f} t="TÔ FELIZ!" x={1104} y={800} de={to + 2} size={140} rot={-4} cor="#ffd640" />
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, eu), 1.0]} luz="tarde" desfoque={14}><SalaVo f={f} luz="tarde" teto={0} /><ChuvaConfete f={f} de={eu - 30} /></Palco>
    <Close f={f} {...LIPE} expr="sorriso" look={0.4} s={0.95} boca={boca(20, f, 'eu', 'vo')} lagrima={((f - eu) / 35) % 1} />
  </>);
};

// 21: E cada resposta estourava um balão em confete.
const s21 = (f) => (<Palco cam={[lerp(800, 1400, ramp(f, 0, D(21))), 900, zoom(f, 1.2) * (1 + 0.08 * pulse(f, wt(21, 'confete') - 3, 12)), 1.05]} luz="vivo">
  <SalaVo f={f} luz="tarde" teto={24} popDe={0} popGap={3} />
  <ChuvaConfete f={f} de={-40} n={160} />
  <Poltrona x={PX} y={PY} />
  <Pessoa f={f} x={PX} y={PY + 0.28 * ADU} h={ADU} {...AVO} seed={11} expr="sorriso" look={-0.6} gesto="comemora" blink={f % 40 < 4} />
  <PoltronaFrente x={PX} y={PY} />
  <Pessoa f={f} x={1000} y={1800 - 60 * Math.abs(Math.sin(f * 0.3))} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} gesto="comemora" />
</Palco>);

// 22: Aí o vô sorriu: Agora é minha vez. Sabe por que o céu é azul?
const s22 = (f) => {
  const ag = wt(22, 'Agora') - 3, sa = wt(22, 'Sabe') - 3;
  if (f < ag) return (<Palco cam={[PX - 100, 1050, zoom(f, 1.8), 1.5]} luz="tarde">
    <SalaVo f={f} luz="tarde" teto={0} />
    <Poltrona x={PX} y={PY} />
    <Pessoa f={f} x={PX} y={PY + 0.28 * ADU} h={ADU} {...AVO} seed={11} expr="sorriso" look={-0.4} gesto="acena" />
    <PoltronaFrente x={PX} y={PY} />
  </Palco>);
  return (<>
    <Palco cam={[1500, 1100, camClose(f, 1.15, 1.0, ag), 1.0]} luz="tarde" desfoque={14}><SalaVo f={f} luz="tarde" teto={0} /></Palco>
    <Close f={f} {...AVO} expr="sorriso" look={-0.3} s={0.95 * (1 + 0.04 * pulse(f, sa, 10))} boca={boca(22, f, 'Agora', 'azul')} lagrima={((f - ag) / 45) % 1} />
    <Balao f={f} t={f < sa ? 'AGORA É MINHA VEZ.' : 'SABE POR QUE O CÉU É AZUL?'} x={540} y={380} de={ag} size={62} />
  </>);
};

// 23: E, um por um, os balões do Lipe estouraram também.
const s23 = (f) => (<Palco cam={[1250, lerp(1300, 1000, ramp(f, 0, D(23))), zoom(f, 1.15), 1.0]} luz="tarde">
  <Rua luz="tarde" f={f} />
  <Portao x={1104} y={1820} />
  <Cacho f={f} x={1250} y={1500} n={20} alt={600} larg={1300} r={80} seed="pt" popDe={6} popGap={3} />
  <Confete f={f} x={1250} y={500} de={10} n={120} larg={1400} cores={CORES} seed="pc" />
</Palco>);

// 24: No fim da tarde, só sobrou um balão no teto. O Lipe deixou de propósito: Vô, como você conheceu a vó?
const SOBRA = 11;
const s24 = (f) => {
  const li = wt(24, 'Lipe') - 4, co = wt(24, 'Vo') - 3;
  if (f < li) return (<Palco cam={[TETO[SOBRA].x, lerp(700, 450, smooth(ramp(f, 0, li))), zoom(f, 1.6) * (1 + 0.08 * pulse(f, wt(24, 'sobrou') - 3, 12)), 1.4]} luz="tarde">
    <SalaVo f={f} luz="tarde" sobra={SOBRA} novo />
    <Brilho x={TETO[SOBRA].x + 50} y={TETO[SOBRA].y - 40} r={40 + 10 * Math.sin(f * 0.3)} />
  </Palco>);
  return (<>
    <Palco cam={[1104, 1100, zoom(f - li, 1.3) * (1 + 0.06 * pulse(f, co, 10)), 1.1]} luz="tarde">
      <SalaVo f={f} luz="tarde" sobra={SOBRA} novo />
      <Pessoa f={f} x={1250} y={1330 + 0.28 * ADU} h={ADU} {...AVO} seed={11} expr={f >= co ? 'curioso' : 'sorriso'} look={-0.6} gesto="maos_peito" flip />
      <Pessoa f={f} x={950} y={1330 + 0.28 * KID} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.7} gesto={f >= co ? 'aponta' : 'segura'} boca={boca(24, f, 'Vo', 'vo') * 0.9} />
      <SofaFrente />
    </Palco>
    {f >= co && <Balao f={f} t="VÔ, COMO VOCÊ CONHECEU A VÓ?" x={540} y={380} de={co} size={58} />}
  </>);
};

// 25: Era o motivo pra voltar no domingo.
const s25 = (f) => (<>
  <Palco cam={[1104, 1100, camClose(f, 1.15, 1.0, 0), 1.0]} luz="tarde" desfoque={14}><SalaVo f={f} luz="tarde" sobra={SOBRA} novo /></Palco>
  <Close f={f} {...LIPE} expr="sorriso" look={0.5 * Math.sin(f * 0.1)} s={0.95} blink={f > 30 && f < 36} />
  <Selo f={f} t="ATÉ DOMINGO, VÔ" y={360} de={wt(25, 'domingo') - 6} size={64} cor="#2f8a4a" />
</>);

// 26: Quem te pergunta tudo só quer ficar perto de você. Responde.
const s26 = (f) => (<>
  <Palco cam={[1104, 1100, 1.15 * (1 + 0.0015 * f), 1.0 + 0.0015 * f]} luz="tarde">
    <SalaVo f={f} luz="tarde" sobra={SOBRA} novo />
    <Pessoa f={f} x={1230} y={1800} h={ADU} {...AVO} seed={11} expr="sorriso" look={-0.6} gesto="abraco" flip />
    <Pessoa f={f} x={980} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} gesto="abraco" />
  </Palco>
  <Moral f={f} de={4} size={86} linhas={['QUEM TE PERGUNTA', 'TUDO SÓ QUER FICAR', '*PERTO* DE VOCÊ.', '*RESPONDE*.']} />
</>);

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24, s25, s26];
