// Fábula "A estrelinha das nove" (10/12/2026) — original, com as MUDANÇAS DE 05/12 (Lipe no começo, piada nos 15 s, reviravolta no fim, planos de até 5 s).
// Nesta cidade, quando alguém te elogia pelas costas, nasce uma estrela no seu cabelo. O Lipe só tem uma; era a Bia, a irmã que implica, que elogiava ele todo dia às nove.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, SofaFrente, Cozinha, Quarto, Rua, Escola, Patio, SalaAula, CarteirasFrente, Ceu,
  Celular, Relogio, Cachorro, Brilho, Poeira, Pufe, TextoPalco, Confete, Estrela, LIPE, LIPE_PIJAMA, GENTE, KID, ADU, INK,
  wt, boca, dur, lerp, ramp, smooth, easeOut, pop, kick, pulse, camClose, clamp, rnd} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * f);
const BIA = {pele: '#f3c9a2', cabelo: '#4a2c18', penteado: 'longo', roupa: '#5aa36f', calca: '#3a3f55'};
const BIA_PIJ = {...BIA, roupa: '#f2a0b8', calca: '#d97a9a'};
const TEEN = 880;
const THEO = {pele: '#c98d62', cabelo: '#1e1a18', penteado: 'curto', roupa: '#e0463a', calca: '#2f3540'};
const DUDA = GENTE[1];
const PROF = {...GENTE[0], oculos: true};
const BONE = '#e0463a';

// ---------------------------------------------------------------- estrelas no cabelo
const UMA = [[60, -770]];
const MUITAS = [[60, -770], [-80, -775], [150, -700], [-150, -695], [0, -815], [-170, -600], [175, -600]];
const LADOS = [[-178, -560], [178, -560], [-185, -470], [185, -470], [-172, -650], [172, -650], [-160, -390], [160, -390]];
const ARVORE = (() => { const a = [[0, -1210]]; for (let r = 0; r < 5; r++) for (let k = 0; k <= r + 1; k++) a.push([(k - (r + 1) / 2) * 95, -1110 + r * 95]); return a; })();
const CORES_ARV = ['#ffd640', '#ff6f8a', '#6fd0ff', '#8be07a', '#ffd640', '#ffb02e'];
/** estrelas no cabelo de uma <Pessoa> (x, y = pés; h = altura). k = força (0..1), de = quadro em que nascem (uma a uma) */
const EstrelasCab = ({f, x, y, h = KID, pts = UMA, r = 52, k = 1, de = null, flip = false, cores = null, passo = 2}) => (<g>
  {pts.map(([lx, ly], i) => {
    const s = h / 760, sc = de === null ? 1 : pop(f, de + i * passo, 8);
    const tw = 1 + 0.15 * Math.sin(f * 0.3 + i * 1.7);
    return <Estrela key={i} x={x + (flip ? -lx : lx) * s} y={y + ly * s} r={r * s} s={sc * tw * k} brilho={0.85 * k} cor={cores ? cores[i % cores.length] : '#ffd640'} />;
  })}
</g>);
/** estrelas por cima de um <Close> (coordenadas da saída). luz = auréola amarela grande (0..1) */
const EstrelasClose = ({f, s = 0.95, pts = UMA, r = 52, k = 1, de = null, luz = 0, dx = 0}) => {
  const kk = 2.75 * s, cx = 540 + dx, cy = 1920 * 0.6 + 6 * Math.sin(f * 0.11);
  return (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
    {luz > 0.01 && [1, 0.7, 0.45].map((m, i) => <circle key={i} cx={cx + pts[0][0] * kk} cy={cy + (575 + pts[0][1]) * kk} r={900 * m * luz} fill="#fff3a0" opacity={0.22 + 0.1 * i} />)}
    <g transform={`translate(${cx},${cy + 575 * kk}) scale(${kk})`}>
      {pts.map(([lx, ly], i) => { const sc = de === null ? 1 : pop(f, de + i * 2, 8); const tw = 1 + 0.15 * Math.sin(f * 0.3 + i * 1.7);
        return <Estrela key={i} x={lx} y={ly} r={r} s={sc * tw * k} brilho={0.85 * k} />; })}
    </g>
  </svg>);
};
/** auréola amarela no palco */
const Luz = ({f, x, y, r = 500, k = 1}) => (k <= 0.01 ? null : (<g>
  {[1, 0.7, 0.45].map((m, i) => <circle key={i} cx={x} cy={y} r={r * m * (1 + 0.04 * Math.sin(f * 0.2 + i))} fill="#fff3a0" opacity={(0.16 + 0.08 * i) * k} />)}
</g>));

// ---------------------------------------------------------------- objetos e cenários
const Chuva = ({f, k = 1, n = 80}) => (k <= 0.01 ? null : (<g opacity={k}>
  {Array.from({length: n}, (_, i) => { const x = ((rnd(`cx${i}`) * 2400 + f * 6) % 2400) - 100; const y = ((rnd(`cy${i}`) * 2400 + f * 60) % 2400) - 150;
    return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 80} stroke="#d6eefa" strokeWidth={9} strokeLinecap="round" />; })}
</g>));
const Nublado = () => <rect x={0} y={0} width={2208} height={2208} fill="#46506a" opacity={0.35} />;
/** estrela de papel colada (cor, rotação) */
const EstrelaPapel = ({x, y, r = 40, cor = '#ff8fb0', rot = 0}) => {
  const pts = Array.from({length: 10}, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 === 0 ? r : r * 0.45; return `${rr * Math.cos(a)},${rr * Math.sin(a)}`; }).join(' ');
  return <g transform={`translate(${x},${y}) rotate(${rot})`}><polygon points={pts} fill={cor} stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g>;
};
const PAPEL = [[-90, -770, '#ff8fb0', -10], [40, -800, '#6fd0ff', 12], [150, -720, '#8be07a', 20], [-160, -680, '#ffb02e', -25], [110, -790, '#c79bff', 0]];
/** estrelas de papel na cabeça de quem tem altura h; escorre = 0..1 (descem pela testa e borram) */
const Papeis = ({x, y, h = KID, escorre = 0, f = 0}) => {
  const s = h / 760;
  return (<g>{PAPEL.map(([lx, ly, cor, rot], i) => { const dy = escorre * (180 + 60 * (i % 3)) * s; const xx = x + lx * s * (1 - 0.3 * escorre), yy = y + ly * s + dy;
    return <g key={i}>{escorre > 0.05 && <line x1={xx} y1={y + ly * s} x2={xx} y2={yy} stroke={cor} strokeWidth={16 * s} strokeLinecap="round" opacity={0.7} />}
      <EstrelaPapel x={xx} y={yy} r={40 * s * (1 - 0.25 * escorre)} cor={cor} rot={rot + escorre * 40 * (i % 2 ? 1 : -1)} /></g>; })}</g>);
};
const Controle = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M-110,-40 Q-120,-70 -80,-70 L80,-70 Q120,-70 110,-40 L130,40 Q140,80 100,80 Q70,80 50,40 L-50,40 Q-70,80 -100,80 Q-140,80 -130,40 Z" fill="#3a3f52" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <rect x={-85} y={-25} width={50} height={16} fill="#d8d8d8" /><rect x={-68} y={-42} width={16} height={50} fill="#d8d8d8" />
  {[[60, -30, '#ff6f5a'], [85, -5, '#6fd0ff'], [35, -5, '#8be07a'], [60, 18, '#ffd640']].map(([cx, cy, c], i) => <circle key={i} cx={cx} cy={cy} r={11} fill={c} />)}
</g>);
const Biscoito = ({x, y, r = 40, mordido = 0}) => (<g>
  <circle cx={x} cy={y} r={r} fill="#d9a05b" stroke={INK} strokeWidth={6} />
  {[[-12, -10], [14, 6], [-4, 16], [16, -16]].map(([dx, dy], i) => <circle key={i} cx={x + dx * r / 40} cy={y + dy * r / 40} r={5 * r / 40} fill="#5a3a22" />)}
  {mordido > 0 && <circle cx={x + r * 0.9} cy={y - r * 0.6} r={r * 0.55 * mordido} fill="#efe6d6" />}
</g>);
const Pote = ({x, y, f}) => (<g>
  <rect x={x - 110} y={y - 260} width={220} height={260} rx={30} fill="#d8f0fa" stroke={INK} strokeWidth={8} opacity={0.9} />
  <rect x={x - 120} y={y - 290} width={240} height={50} rx={16} fill="#e0463a" stroke={INK} strokeWidth={8} />
  <text x={x} y={y - 120} textAnchor="middle" fontFamily="Archivo" fontSize={44} fill={INK}>VAZIO</text>
</g>);
const Padaria = ({f}) => (<g>
  <rect x={360} y={620} width={1500} height={850} fill="#f6e1b8" stroke={INK} strokeWidth={10} />
  {Array.from({length: 10}, (_, i) => <path key={i} d={`M${360 + i * 150},620 L${510 + i * 150},620 L${510 + i * 150},760 Q${435 + i * 150},800 ${360 + i * 150},760 Z`} fill={i % 2 ? '#fff6e2' : '#e0463a'} stroke={INK} strokeWidth={7} />)}
  <rect x={760} y={480} width={700} height={130} rx={20} fill="#8a5a32" stroke={INK} strokeWidth={9} />
  <text x={1110} y={575} textAnchor="middle" fontFamily="Anton" fontSize={92} fill="#fff6e2">PADARIA</text>
  <rect x={460} y={880} width={640} height={420} fill="#bfe3f5" stroke={INK} strokeWidth={9} />
  {[0, 1, 2].map((i) => <ellipse key={i} cx={560 + i * 210} cy={1220} rx={90} ry={45} fill="#d9a05b" stroke={INK} strokeWidth={7} />)}
  <rect x={1250} y={880} width={420} height={590} fill="#8a5a32" stroke={INK} strokeWidth={9} />
</g>);
/** corredor de casa à noite com a porta do quarto da Bia (placa BIA). aberta 0..1; fresta = luz embaixo da porta */
const Corredor = ({f, luz = 'noite', aberta = 0, fresta = 1, x = 1250}) => {
  const noite = luz === 'noite';
  return (<g>
    <rect x={0} y={0} width={2208} height={1560} fill={noite ? '#4a4f7a' : '#e8d8c0'} />
    {Array.from({length: 23}, (_, i) => <rect key={i} x={i * 100} y={0} width={46} height={1560} fill={noite ? '#45497a' : '#e0cfb4'} opacity={0.6} />)}
    <rect x={0} y={1500} width={2208} height={60} fill={noite ? '#3a3f66' : '#c9b394'} />
    <rect x={0} y={1560} width={2208} height={648} fill={noite ? '#5a4a42' : '#a8835c'} /><line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} />
    <rect x={250} y={620} width={260} height={200} fill="#8a5a32" stroke={INK} strokeWidth={8} /><rect x={270} y={640} width={220} height={160} fill="#8fd6a0" />
    <rect x={x - 330} y={560} width={660} height={1000} fill="#7e5430" stroke={INK} strokeWidth={10} />
    <rect x={x - 300} y={590} width={600} height={970} fill={aberta > 0.02 ? '#ffe9a8' : '#2a2040'} />
    {aberta > 0.02 && <Quarto luz="noite" f={f} />}
    <g transform={`translate(${x - 300},590) scale(${1 - 0.82 * aberta},1)`}>
      <rect x={0} y={0} width={600} height={970} fill="#c9925a" stroke={INK} strokeWidth={9} />
      <rect x={60} y={60} width={480} height={360} rx={14} fill="none" stroke="#a8723c" strokeWidth={10} /><rect x={60} y={500} width={480} height={400} rx={14} fill="none" stroke="#a8723c" strokeWidth={10} />
      <circle cx={530} cy={520} r={26} fill="#ffd640" stroke={INK} strokeWidth={7} />
      <rect x={180} y={150} width={240} height={110} rx={20} fill="#f2a0b8" stroke={INK} strokeWidth={8} />
      <text x={300} y={232} textAnchor="middle" fontFamily="Anton" fontSize={78} fill="#fff6e2" stroke={INK} strokeWidth={4} paintOrder="stroke">BIA</text>
    </g>
    {fresta > 0.01 && aberta < 0.02 && <><rect x={x - 300} y={1546} width={600} height={14} fill="#ffe08a" opacity={fresta} />
      <path d={`M${x - 300},1560 L${x + 300},1560 L${x + 420},1700 L${x - 420},1700 Z`} fill="#ffe08a" opacity={0.25 * fresta} /></>}
    {noite && <rect x={0} y={0} width={2208} height={2208} fill="#1a1f4a" opacity={0.2} />}
  </g>);
};
/** quarto da Bia (noite), com pôster e cama; a Bia senta na cama (assento y≈1330) */
const QuartoBia = ({f, luz = 'noite'}) => (<g>
  <Quarto luz={luz} f={f} />
  <rect x={1150} y={420} width={300} height={400} fill="#f2a0b8" stroke={INK} strokeWidth={8} />
  <circle cx={1300} cy={580} r={90} fill="#ffd640" stroke={INK} strokeWidth={7} /><path d="M1200,760 Q1300,680 1400,760" stroke={INK} strokeWidth={10} fill="none" />
  <rect x={700} y={1240} width={900} height={110} rx={30} fill="#c79bff" stroke={INK} strokeWidth={9} />
  <rect x={700} y={1340} width={900} height={220} fill="#7e5430" stroke={INK} strokeWidth={9} />
  <rect x={620} y={1080} width={120} height={480} rx={20} fill="#7e5430" stroke={INK} strokeWidth={9} />
</g>);
const CamaFrente = () => (<g><rect x={700} y={1340} width={900} height={220} fill="#7e5430" stroke={INK} strokeWidth={9} />
  <path d="M690,1300 L1610,1300 L1610,1380 L690,1380 Z" fill="#c79bff" stroke={INK} strokeWidth={8} /></g>);
const Escada = () => (<g>
  <rect x={0} y={0} width={2208} height={1560} fill="#e8d8c0" />
  {Array.from({length: 23}, (_, i) => <rect key={i} x={i * 100} y={0} width={46} height={1560} fill="#e0cfb4" opacity={0.6} />)}
  <rect x={0} y={1560} width={2208} height={648} fill="#a8835c" /><line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} />
  {Array.from({length: 8}, (_, i) => <rect key={i} x={900 + i * 130} y={1560 - (i + 1) * 115} width={1400 - i * 130} height={115} fill={i % 2 ? '#b07a48' : '#c08a52'} stroke={INK} strokeWidth={7} />)}
  <line x1={880} y1={1250} x2={1950} y2={330} stroke={INK} strokeWidth={22} strokeLinecap="round" />
  <line x1={880} y1={1250} x2={1950} y2={330} stroke="#8a5a32" strokeWidth={12} strokeLinecap="round" />
</g>);
const PortaTopo = ({bate = 0}) => (<g>
  <rect x={1880} y={200} width={300} height={440} fill="#2a2040" stroke={INK} strokeWidth={9} />
  <rect x={1880} y={200} width={300 * (0.15 + 0.85 * bate)} height={440} fill="#c9925a" stroke={INK} strokeWidth={9} />
</g>);
const Banheiro = ({f}) => (<g>
  <rect x={0} y={0} width={2208} height={1560} fill="#bfe0ea" />
  {Array.from({length: 12}, (_, j) => Array.from({length: 12}, (_, i) => <rect key={`${i}-${j}`} x={i * 190} y={j * 130} width={186} height={126} fill="#cde8f0" stroke="#a8cfdc" strokeWidth={4} />))}
  <rect x={0} y={1560} width={2208} height={648} fill="#8aa6b8" /><line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} />
  <rect x={0} y={0} width={2208} height={2208} fill="#1a1f4a" opacity={0.35} />
</g>);
const Desenho = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-170} y={-130} width={340} height={260} fill="#fffdf4" stroke={INK} strokeWidth={8} />
  <circle cx={-80} cy={-50} r={40} fill="#ffd640" stroke={INK} strokeWidth={5} />
  <path d="M-150,100 L-60,0 L20,70 L80,10 L150,100 Z" fill="#8be07a" stroke={INK} strokeWidth={5} />
  <path d="M40,-80 l15,30 l32,4 l-24,22 l6,32 l-29,-16 l-29,16 l6,-32 l-24,-22 l32,-4 Z" fill="#ff8fb0" stroke={INK} strokeWidth={4} />
</g>);
const Psiu = ({f, x, y, de = 0}) => (f < de ? null : (<g>
  {['psst...', 'psst...'].map((t, i) => <TextoPalco key={i} f={f} t={t} x={x + i * 160} y={y - i * 110 - 10 * Math.sin(f * 0.2 + i)} de={de + i * 10} size={70} rot={-6 + 10 * i} cor="#fff6c0" />)}
</g>));

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, quando alguém te elogia pelas costas, nasce uma estrela no seu cabelo.
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1100, 1.0 + 0.002 * f, 1.0]} luz="vivo" desfoque={14}><Escola luz="dia" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="preocupado" look={0.3} s={0.95} lagrima={0.3} />
    <EstrelasClose f={f} s={0.95} />
    <Texto f={f} linhas={['QUEM TE *ELOGIA*', 'ESCONDIDO TE DÁ', 'UMA *ESTRELA*']} y={150} size={92} stagger={0} de={-8} />
  </>);
  const el = wt(0, 'elogia') - 4, na = wt(0, 'nasce') - 3;
  return (<Palco cam={[lerp(1000, 1350, smooth(ramp(f, CAPA, D(0)))), 1200, zoom(f, 1.2) * (1 + 0.1 * pulse(f, na, 12)), 1.1]} luz="vivo">
    <Rua luz="dia" f={f} scroll={f * 1.5} />
    <Pessoa f={f} x={600} y={1790} h={ADU} {...GENTE[0]} seed={5} expr="sorriso" look={0.6} gesto={f >= el ? 'aponta' : 'maos_peito'} boca={boca(0, f, 'quando', 'costas')} />
    <Pessoa f={f} x={880} y={1790} h={ADU} {...GENTE[4]} seed={6} expr="curioso" look={-0.6} gesto="segura" flip />
    {f >= el && <TextoPalco f={f} t="ELE É DEMAIS!" x={900} y={620} de={el} size={70} rot={-6} cor="#fff6c0" />}
    <Pessoa f={f} x={lerp(1350, 1650, ramp(f, CAPA, D(0)))} y={1790} h={ADU} {...GENTE[2]} seed={7} expr={f >= na + 6 ? 'choque' : 'neutro'} look={0.4} walk={0.6} gesto={f >= na + 6 ? 'cabeca' : null} />
    <EstrelasCab f={f} x={lerp(1350, 1650, ramp(f, CAPA, D(0)))} y={1790} h={ADU} pts={UMA} de={na} />
    <Pufe f={f} x={lerp(1350, 1650, ramp(f, CAPA, D(0))) + 50} y={1790 - ADU * 1.0} de={na} r={110} />
  </Palco>);
};

// 1: E o Lipe? Tinha uma só. Uma estrelinha, piscando sozinha.
const s1 = (f) => {
  const ti = wt(1, 'Tinha') - 3, um = wt(1, 'Uma') - 4, pi = wt(1, 'piscando') - 3;
  if (f < um) return (<Palco cam={[1104, 1250, zoom(f, 1.4) * (1 + 0.08 * pulse(f, ti, 12)), 1.25]} luz="vivo">
    <Escola luz="dia" f={f} />
    <Pessoa f={f} x={1104} y={1790} h={KID} {...LIPE} seed={2} expr={f >= ti ? 'preocupado' : 'neutro'} look={Math.sin(f * 0.12) * 0.6} gesto={f >= ti ? 'ombros' : 'acena'} />
    <EstrelasCab f={f} x={1104} y={1790} h={KID} />
    <Pessoa f={f} x={500} y={1800} h={KID} {...GENTE[3]} seed={21} expr="sorriso" look={0.5} gesto="segura" />
    <EstrelasCab f={f} x={500} y={1800} h={KID} pts={MUITAS.slice(0, 5)} />
    <Pessoa f={f} x={1700} y={1800} h={KID} {...GENTE[4]} seed={22} expr="sorriso" look={-0.5} gesto="maos_peito" flip />
    <EstrelasCab f={f} x={1700} y={1800} h={KID} pts={MUITAS} flip />
  </Palco>);
  return (<>
    <Palco cam={[1150, 1790 - KID * 1.05, zoom(f - um, 3.0) * (1 + 0.08 * pulse(f, pi, 12)), 2.4]} luz="vivo">
      <Escola luz="dia" f={f} />
      <Pessoa f={f} x={1104} y={1790} h={KID} {...LIPE} seed={2} expr="curioso" look={-0.3} gesto="cabeca" />
      <EstrelasCab f={f} x={1104} y={1790} h={KID} r={60} k={0.75 + 0.25 * Math.abs(Math.sin(f * 0.25))} />
    </Palco>
    <Selo f={f} t="SÓ 1 ESTRELA" y={360} de={um + 4} size={66} cor="#e0583a" />
  </>);
};

// 2: Na escola, a Duda tinha tantas que parecia uma árvore de Natal.
const s2 = (f) => {
  const du = wt(2, 'Duda') - 4, pa = wt(2, 'parecia') - 4, na = wt(2, 'Natal') - 4;
  if (f < pa) return (<Palco cam={[1250, 1200, zoom(f, 1.35) * (1 + 0.08 * pulse(f, du, 12)), 1.2]} luz="vivo">
    <Patio luz="dia" f={f} />
    <Pessoa f={f} x={1350} y={1800} h={KID} {...DUDA} seed={12} expr="sorriso" look={-0.4} gesto="acena" />
    <EstrelasCab f={f} x={1350} y={1800} h={KID} pts={MUITAS} r={46} de={du} passo={1} />
    <Pessoa f={f} x={850} y={1800} h={KID} {...LIPE} seed={2} expr="curioso" look={0.6} gesto="segura" />
    <EstrelasCab f={f} x={850} y={1800} h={KID} />
  </Palco>);
  return (<Palco cam={[1350, lerp(1200, 1000, smooth(ramp(f, pa, na + 6))), zoom(f - pa, 1.5) * (1 + 0.1 * pulse(f, na, 12)), 1.3]} luz="vivo">
    <Patio luz="dia" f={f} />
    <Luz f={f} x={1350} y={1800 - KID * 1.25} r={480} k={ramp(f, na, na + 8)} />
    <Pessoa f={f} x={1350} y={1800} h={KID} {...DUDA} seed={12} expr="sorriso" look={0} gesto="comemora" />
    <EstrelasCab f={f} x={1350} y={1800} h={KID} pts={[...MUITAS, ...ARVORE]} r={44} cores={CORES_ARV} de={pa - 20} passo={1} />
    <Pessoa f={f} x={850} y={1800} h={KID} {...LIPE} seed={2} expr="choque" look={0.6} gesto="cabeca" />
    <EstrelasCab f={f} x={850} y={1800} h={KID} />
    {f >= na && <TextoPalco f={f} t="UAU!" x={700} y={900} de={na} size={100} rot={-8} cor="#ffd640" />}
  </Palco>);
};

// 3: Até o cachorro da padaria tinha mais estrela que o Lipe.
const s3 = (f) => {
  const ca = wt(3, 'cachorro') - 4, li = wt(3, 'Lipe') - 4;
  const dogPts = [[110, -310], [170, -330], [50, -300], [230, -290], [140, -380], [80, -370], [200, -400]];
  return (<Palco cam={[lerp(1000, 1200, smooth(ramp(f, 0, D(3)))), 1350, zoom(f, 1.35) * (1 + 0.1 * pulse(f, ca, 12)), 1.15]} luz="vivo">
    <Rua luz="dia" f={f} /><Padaria f={f} />
    <Cachorro f={f} x={950} y={1800} h={340} cor="#d9a05b" />
    {dogPts.map(([lx, ly], i) => <Estrela key={i} x={950 + lx * 340 / 300} y={1800 + ly * 340 / 300} r={34} s={pop(f, ca + i, 8) * (1 + 0.15 * Math.sin(f * 0.3 + i))} brilho={0.8} />)}
    <Pessoa f={f} x={600} y={1790} h={ADU} {...GENTE[3]} seed={9} expr="sorriso" look={0.6} gesto="aponta" boca={0.3 + 0.3 * Math.abs(Math.sin(f * 0.4))} />
    {f >= ca + 6 && <TextoPalco f={f} t="QUE LINDO!" x={640} y={650} de={ca + 6} size={70} rot={-6} cor="#fff6c0" />}
    <Pessoa f={f} x={1440} y={1790} h={KID} {...LIPE} seed={2} expr={f >= li ? 'bravo' : 'desconfiado'} look={-0.7} gesto={f >= li ? 'cintura' : 'segura'} flip />
    <EstrelasCab f={f} x={1440} y={1790} h={KID} flip />
  </Palco>);
};

// 4: Um dia, ele colou estrelas de papel no cabelo. Aí começou a chover.
const s4 = (f) => {
  const co = wt(4, 'colou') - 4, pa = wt(4, 'papel') - 3, ai = wt(4, 'Ai') - 3, ch = wt(4, 'chover') - 4;
  if (f < ai) return (<Palco cam={[1104, 1790 - KID * 0.95, zoom(f, 2.2) * (1 + 0.08 * pulse(f, pa, 12)), 1.8]} luz="vivo">
    <Quarto luz="dia" f={f} />
    <Pessoa f={f} x={1104} y={1790} h={KID} {...LIPE} seed={2} expr={f >= pa ? 'sorriso' : 'curioso'} look={0} gesto={f >= pa ? 'comemora' : 'cabeca'} />
    {f >= co && <g opacity={ramp(f, co, co + 6)}><Papeis x={1104} y={1790} h={KID} /></g>}
    <EstrelasCab f={f} x={1104} y={1790} h={KID} />
    {f >= pa && <TextoPalco f={f} t="AGORA SIM!" x={1104} y={980} de={pa + 4} size={56} rot={-4} cor="#ffd640" />}
  </Palco>);
  return (<Palco cam={[1104, 1250, zoom(f - ai, 1.3) * (1 + 0.08 * pulse(f, ch, 12)), 1.15]} luz="vivo">
    <Patio luz="dia" f={f} /><Nublado />
    <Chuva f={f} k={ramp(f, ch - 4, ch + 8)} />
    <Pessoa f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr={f >= ch ? 'choque' : 'sorriso'} look={0} gesto={f >= ch ? 'up' : 'comemora'} />
    <Papeis x={1104} y={1800} h={KID} />
    <EstrelasCab f={f} x={1104} y={1800} h={KID} />
    {f >= ch && <TextoPalco f={f} t="NÃO!" x={1400} y={1000} de={ch + 4} size={100} rot={8} cor="#ffffff" />}
  </Palco>);
};

// 5: E as estrelas escorreram pela testa, na frente da turma inteira.
const s5 = (f) => {
  const es = wt(5, 'escorreram') - 4, na = wt(5, 'na') - 3;
  const esc = smooth(ramp(f, es, es + 30));
  if (f < na) return (<Palco cam={[1104, 1790 - KID * 0.85, zoom(f, 2.4), 2.0]} luz="vivo">
    <Patio luz="dia" f={f} /><Nublado /><Chuva f={f} />
    <Pessoa f={f} x={1104} y={1790} h={KID} {...LIPE} seed={2} expr="medo" look={0} gesto="cabeca" />
    <Papeis x={1104} y={1790} h={KID} escorre={esc} />
    <EstrelasCab f={f} x={1104} y={1790} h={KID} />
  </Palco>);
  return (<Palco cam={[1104, 1300, zoom(f - na, 1.05), 1.0]} luz="vivo">
    <Patio luz="dia" f={f} /><Nublado /><Chuva f={f} />
    {[400, 680, 1530, 1810].map((x, k) => <Pessoa key={k} f={f} x={x} y={1880 - Math.abs(Math.sin(f * 0.3 + k)) * 20} h={KID * 0.95} {...GENTE[(k + 1) % 5]} seed={20 + k}
      expr="sorriso" look={x < 1104 ? 0.6 : -0.6} gesto={k % 2 ? 'aponta' : 'maos_peito'} flip={x > 1104} boca={0.5 + 0.5 * Math.abs(Math.sin(f * 0.5 + k))} />)}
    <Pessoa f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr="preocupado" look={Math.sin(f * 0.2)} gesto="segura" />
    <Papeis x={1104} y={1800} h={KID} escorre={1} />
    <EstrelasCab f={f} x={1104} y={1800} h={KID} />
    <TextoPalco f={f} t="HAHAHA!" x={1104} y={850} de={na + 4} size={100} rot={-5} cor="#ffd640" />
  </Palco>);
};

// 6: Mas aquela estrelinha de verdade nunca apagava. Alguém falava bem dele todo santo dia.
const s6 = (f) => {
  const nu = wt(6, 'nunca') - 4, al = wt(6, 'Alguem') - 4, to = wt(6, 'todo') - 3;
  if (f < al) return (<Palco cam={[1250, 1790 - KID * 0.9, zoom(f, 2.0) * (1 + 0.1 * pulse(f, nu, 12)), 1.7]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <Luz f={f} x={1250 + 60 * KID / 760} y={1790 - 770 * KID / 760} r={260} k={0.8} />
    <Pessoa f={f} x={1250} y={1790} h={KID} {...LIPE_PIJAMA} seed={2} expr="curioso" look={-0.4} gesto="cabeca" />
    <EstrelasCab f={f} x={1250} y={1790} h={KID} r={60} />
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, al), 1.0]} luz="noite_fab" desfoque={14}><Quarto luz="noite" f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr="curioso" look={Math.sin(f * 0.15) * 0.8} s={0.95 * (1 + 0.04 * pulse(f, to, 10))} />
    <EstrelasClose f={f} s={0.95 * (1 + 0.04 * pulse(f, to, 10))} luz={0.25} />
    <Selo f={f} t="TODO SANTO DIA" y={360} de={to} size={66} cor="#4d79b3" />
  </>);
};

// 7: Mas quem? A professora? Ela chamava o Lipe de Lucas.
const s7 = (f) => {
  const pr = wt(7, 'professora') - 4, el = wt(7, 'Ela') - 3, lu = wt(7, 'Lucas') - 4;
  if (f < pr) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="vivo" desfoque={14}><Patio luz="dia" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="desconfiado" look={0.6} s={0.95} />
    <EstrelasClose f={f} s={0.95} />
    <Texto f={f} linhas={['*QUEM?*']} y={330} size={150} stagger={0} de={2} />
  </>);
  return (<>
    <Palco cam={[lerp(1000, 1150, smooth(ramp(f, pr, D(7)))), 1150, zoom(f - pr, 1.4) * (1 + 0.1 * pulse(f, lu, 12)), 1.2]} luz="vivo">
      <SalaAula luz="dia" f={f} />
      <Pessoa f={f} x={800} y={1720} h={ADU} {...PROF} seed={13} expr="sorriso" look={0.6} gesto={f >= el ? 'aponta' : 'acena'} boca={f >= lu - 4 && f < lu + 14 ? 0.6 : 0} />
      <Pessoa f={f} x={1480} y={1760} h={KID} {...LIPE} seed={2} expr={f >= lu ? 'choque' : 'curioso'} look={-0.6} gesto={f >= lu ? 'ombros' : 'segura'} flip />
      <EstrelasCab f={f} x={1480} y={1760} h={KID} flip />
      <CarteirasFrente />
    </Palco>
    {f >= lu - 2 && <Balao f={f} t="BOM DIA, LUCAS!" x={540} y={380} de={lu - 2} size={66} />}
  </>);
};

// 8: O Theo, o melhor amigo? O Theo só falava de videogame.
const s8 = (f) => {
  const th2 = wt(8, 'Theo', 1) - 4, vi = wt(8, 'videogame') - 4;
  if (f < th2) return (<Palco cam={[1104, 1250, zoom(f, 1.4), 1.2]} luz="vivo">
    <Patio luz="dia" f={f} />
    <Pessoa f={f} x={1350} y={1800} h={KID} {...THEO} seed={14} expr="sorriso" look={-0.6} gesto="acena" flip />
    <Pessoa f={f} x={850} y={1800} h={KID} {...LIPE} seed={2} expr="desconfiado" look={0.6} gesto="cintura" />
    <EstrelasCab f={f} x={850} y={1800} h={KID} />
    <Selo f={f} t="O MELHOR AMIGO" y={360} de={4} size={62} cor="#e0463a" />
  </Palco>);
  return (<>
    <Palco cam={[1250, 1150, zoom(f - th2, 1.8) * (1 + 0.08 * pulse(f, vi, 12)), 1.5, 3 * Math.sin(f * 0.2)]} luz="vivo">
      <Patio luz="dia" f={f} />
      <Pessoa f={f} x={1400} y={1800} h={KID} {...THEO} seed={14} expr="sorriso" look={-0.4} gesto="comemora" flip boca={boca(8, f, 'Theo', 'videogame') + 0.4 * Math.abs(Math.sin(f * 0.5))} />
      <Controle x={1400} y={1800 - KID * 1.25 - 20 * Math.abs(Math.sin(f * 0.3))} s={1.2 * pop(f, th2 + 4)} rot={10 * Math.sin(f * 0.2)} />
      <Pessoa f={f} x={950} y={1800} h={KID} {...LIPE} seed={2} expr="neutro" look={0.5} gesto="ombros" />
      <EstrelasCab f={f} x={950} y={1800} h={KID} />
    </Palco>
    {f >= vi && <Balao f={f} t="…E AÍ EU PASSEI DE FASE!" x={540} y={380} de={vi} size={58} />}
  </>);
};

// 9: E a Bia, a irmã mais velha? Essa, nem pensar.
const s9 = (f) => {
  const bi = wt(9, 'Bia') - 4, es = wt(9, 'Essa') - 4;
  if (f < es) return (<>
    <Palco cam={[1150, 1100, zoom(f, 1.5) * (1 + 0.08 * pulse(f, bi, 12)), 1.3]} luz="vivo">
      <Sala luz="dia" f={f} />
      <Pessoa f={f} x={1150} y={1690} h={TEEN} {...BIA} seed={8} expr="neutro" look={-0.2} gesto="segura" />
      <Celular x={1150 - 30} y={1690 - TEEN * 0.55} h={110} />
      <path d={`M${1150 - 150 * TEEN / 760},${1690 - 640 * TEEN / 760} Q1150,${1690 - 900 * TEEN / 760} ${1150 + 150 * TEEN / 760},${1690 - 640 * TEEN / 760}`} stroke="#3a3f52" strokeWidth={22} fill="none" />
      {[-1, 1].map((k) => <rect key={k} x={1150 + k * 165 * TEEN / 760 - 30} y={1690 - 630 * TEEN / 760} width={60} height={110} rx={22} fill="#e0463a" stroke={INK} strokeWidth={7} />)}
    </Palco>
    <Selo f={f} t="BIA, A IRMÃ" y={360} de={bi} size={66} cor="#2f8a4a" />
  </>);
  return (<Palco cam={[1104, 1790 - KID * 0.85, zoom(f - es, 2.3), 1.9]} luz="vivo">
    <Sala luz="dia" f={f} />
    <Pessoa f={f} x={1104} y={1790} h={KID} {...LIPE} seed={2} expr="desconfiado" look={0} gesto="cabeca" tilt={8 * Math.sin(f * 0.35)} />
    <EstrelasCab f={f} x={1104} y={1790} h={KID} />
    <TextoPalco f={f} t="NEM PENSAR!" x={1104} y={1790 - KID * 1.35} de={es + 4} size={70} rot={-4} cor="#ffffff" />
  </Palco>);
};

// 10: A Bia só falava com ele pra dizer: Sai do meu quarto, pirralho!
const s10 = (f) => {
  const sa = wt(10, 'Sai') - 4, pi = wt(10, 'pirralho') - 3;
  if (f < sa) return (<Palco cam={[1250, 1250, zoom(f, 1.3), 1.15]} luz="vivo">
    <Corredor f={f} luz="dia" aberta={1} />
    <Pessoa f={f} x={1250} y={1790} h={TEEN} {...BIA} seed={8} expr="desconfiado" look={-0.5} gesto="cintura" />
    <Pessoa f={f} x={850} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} gesto="acena" />
    <EstrelasCab f={f} x={850} y={1800} h={KID} />
  </Palco>);
  return (<>
    <Palco cam={[1250 + kick(f, pi, 12), 1790 - TEEN * 0.85, zoom(f - sa, 2.0) * (1 + 0.1 * pulse(f, pi, 10)), 1.7]} luz="vivo">
      <Corredor f={f} luz="dia" aberta={1} />
      <Pessoa f={f} x={1250} y={1790} h={TEEN} {...BIA} seed={8} expr="bravo" look={-0.6} gesto="aponta" flip boca={boca(10, f, 'Sai', 'pirralho')} />
    </Palco>
    <Balao f={f} t={f < pi ? 'SAI DO MEU QUARTO…' : 'SAI DO MEU QUARTO, PIRRALHO!'} x={540} y={380} de={sa} size={62} />
  </>);
};

// 11: Escondia o controle e comia o último biscoito.
const s11 = (f) => {
  const co = wt(11, 'comia') - 4, bi = wt(11, 'biscoito') - 3;
  if (f < co) return (<Palco cam={[1150, 1200, zoom(f, 1.45), 1.25]} luz="vivo">
    <Sala luz="dia" f={f} />
    <Pessoa f={f} x={1350} y={1690} h={TEEN} {...BIA} seed={8} expr="desconfiado" look={-0.5} braco_e={-0.6} braco_d={0.2} flip />
    <Controle x={1350 + 190} y={1690 - TEEN * 0.42} s={0.9} rot={-20} />
    <Pessoa f={f} x={930} y={1800} h={KID} {...LIPE} seed={2} expr="curioso" look={Math.sin(f * 0.2)} gesto="ombros" />
    <EstrelasCab f={f} x={930} y={1800} h={KID} />
    <TextoPalco f={f} t="CADÊ?" x={930} y={950} de={6} size={80} rot={-6} cor="#ffffff" />
  </Palco>);
  return (<Palco cam={[1150, 1150, zoom(f - co, 1.7) * (1 + 0.1 * pulse(f, bi, 10)), 1.45]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <Pote x={1580} y={1300} f={f} />
    <Pessoa f={f} x={1250} y={1720} h={TEEN} {...BIA} seed={8} expr="sorriso" look={0.3} gesto="segura" boca={f >= bi ? 0.3 + 0.4 * Math.abs(Math.sin(f * 0.6)) : 0} />
    <Biscoito x={1250 - 120} y={1720 - TEEN * 0.62} r={45} mordido={ramp(f, bi, bi + 6)} />
    <Pessoa f={f} x={850} y={1800} h={KID} {...LIPE} seed={2} expr={f >= bi ? 'choque' : 'curioso'} look={0.7} gesto={f >= bi ? 'cabeca' : 'aponta'} />
    <EstrelasCab f={f} x={850} y={1800} h={KID} />
    {f >= bi && <TextoPalco f={f} t="CRUNCH!" x={1400} y={800} de={bi} size={90} rot={8} cor="#ffd640" />}
  </Palco>);
};

// 12: E toda noite, às nove, ela fechava a porta e ficava cochichando no celular.
const s12 = (f) => {
  const no = wt(12, 'nove') - 4, fe = wt(12, 'fechava') - 3, fi = wt(12, 'ficava') - 3;
  if (f < fi) return (<>
    <Palco cam={[1250, 1150, zoom(f, 1.25), 1.1]} luz="noite_fab">
      <Corredor f={f} aberta={1 - ramp(f, fe, fe + 10)} />
      {f < fe + 6 && <Pessoa f={f} x={1250} y={1790} h={TEEN} {...BIA_PIJ} seed={8} expr="neutro" look={-0.3} gesto="segura" />}
      <Relogio x={420} y={420} r={110} hora={9} minuto={0} />
    </Palco>
    <Selo f={f} t="ÀS 9 DA NOITE" y={360} de={no} size={66} cor="#4d79b3" />
  </>);
  return (<Palco cam={[1250, 1350, zoom(f - fi, 1.7), 1.4]} luz="noite_fab">
    <Corredor f={f} fresta={0.8 + 0.2 * Math.sin(f * 0.3)} />
    <Psiu f={f} x={1150} y={1000} de={fi + 2} />
  </Palco>);
};

// 13: Engraçado. Toda noite, às nove, a estrelinha do Lipe piscava mais forte.
const s13 = (f) => {
  const to = wt(13, 'Toda') - 4, fo = wt(13, 'forte') - 4;
  if (f < to) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="noite_fab" desfoque={14}><Quarto luz="noite" f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr="desconfiado" look={-0.5} s={0.95} />
    <EstrelasClose f={f} s={0.95} />
  </>);
  const forte = 1 + 0.6 * ramp(f, fo, fo + 6) * (0.6 + 0.4 * Math.abs(Math.sin(f * 0.4)));
  return (<Palco cam={[1150, 1250, zoom(f - to, 1.5) * (1 + 0.1 * pulse(f, fo, 12)), 1.3]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <Relogio x={1700} y={700} r={110} hora={9} minuto={0} />
    <Luz f={f} x={1104 + 60 * KID / 760} y={1790 - 770 * KID / 760} r={380} k={ramp(f, fo, fo + 6)} />
    <Pessoa f={f} x={1104} y={1790} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= fo ? 'choque' : 'curioso'} look={-0.3} gesto={f >= fo ? 'up' : 'segura'} />
    <EstrelasCab f={f} x={1104} y={1790} h={KID} r={52 * forte} />
  </Palco>);
};

// 14: Um dia, a Bia riu dele na frente das amigas. E o Lipe gritou: Você é a pior irmã do mundo!
const s14 = (f) => {
  const ri = wt(14, 'riu') - 4, e = wt(14, 'E') - 3, vo = wt(14, 'Voce') - 3, pi = wt(14, 'pior') - 3;
  if (f < e) return (<Palco cam={[1150, 1150, zoom(f, 1.25) * (1 + 0.08 * pulse(f, ri, 12)), 1.1]} luz="vivo">
    <Sala luz="dia" f={f} />
    {[[850, BIA, 8], [1150, GENTE[1], 31], [1400, GENTE[4], 32]].map(([x, c, sd], k) => <Pessoa key={k} f={f} x={x} y={1330 + 0.28 * TEEN} h={TEEN} {...c} seed={sd} expr="sorriso" look={-0.7}
      gesto={k === 0 ? 'aponta' : 'maos_peito'} flip boca={f >= ri ? 0.5 + 0.5 * Math.abs(Math.sin(f * 0.5 + k)) : 0} />)}
    <SofaFrente />
    <Pessoa f={f} x={400} y={1800} h={KID} {...LIPE} seed={2} expr={f >= ri ? 'preocupado' : 'sorriso'} look={0.7} gesto={f >= ri ? 'cabeca' : 'acena'} />
    <EstrelasCab f={f} x={400} y={1800} h={KID} />
    {f >= ri && <TextoPalco f={f} t="HAHAHA!" x={1150} y={780} de={ri} size={100} rot={-5} cor="#ffd640" />}
  </Palco>);
  if (f < vo) return (<Palco cam={[500 + kick(f, e + 6, 12), 1790 - KID * 0.85, zoom(f - e, 2.2) * (1 + 0.1 * pulse(f, e + 6, 10)), 1.8]} luz="vivo">
    <Sala luz="dia" f={f} />
    <Pessoa f={f} x={500} y={1800} h={KID} {...LIPE} seed={2} expr="bravo" look={0.5} gesto="punho" />
    <EstrelasCab f={f} x={500} y={1800} h={KID} />
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, vo), 1.0]} luz="vivo" desfoque={14}><Sala luz="dia" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="bravo" look={0.3} s={0.95 * (1 + 0.05 * pulse(f, pi, 10))} shake={0.5} boca={boca(14, f, 'Voce', 'mundo')} />
    <Balao f={f} t="VOCÊ É A PIOR IRMÃ DO MUNDO!" x={540} y={380} de={vo} size={62} />
  </>);
};

// 15: Ela não respondeu. Só subiu a escada e bateu a porta.
const s15 = (f) => {
  const so = wt(15, 'So') - 4, po = wt(15, 'porta') - 4;
  if (f < so) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="tarde" desfoque={14}><Sala luz="tarde" f={f} /></Palco>
    <Close f={f} {...BIA} expr="preocupado" look={-0.3} s={0.95} />
  </>);
  const t = smooth(ramp(f, so, po - 4));
  const passo = t * 7;
  return (<Palco cam={[lerp(1250, 1650, t) + kick(f, po, 14), lerp(1250, 800, t), zoom(f - so, 1.15), 1.0]} luz="tarde">
    <Escada />
    <PortaTopo bate={ramp(f, po - 2, po + 2)} />
    {f < po && <Pessoa f={f} x={960 + passo * 130} y={1560 - passo * 115 + 20} h={TEEN} {...BIA} seed={8} expr="preocupado" look={0.5} walk={0.6} />}
    {f >= po && <TextoPalco f={f} t="BAM!" x={1800} y={250} de={po} size={130} rot={-8} cor="#ffffff" />}
  </Palco>);
};

// 16: Naquela noite, às nove, não teve cochicho. E a estrelinha do Lipe quase apagou.
const s16 = (f) => {
  const nt = wt(16, 'teve') - 4, e = wt(16, 'E') - 3, ap = wt(16, 'apagou') - 4;
  if (f < e) return (<>
    <Palco cam={[1250, 1300, zoom(f, 1.5), 1.3]} luz="noite_fab">
      <Corredor f={f} fresta={0} />
      <Relogio x={420} y={420} r={110} hora={9} minuto={0} />
    </Palco>
    <Selo f={f} t="SILÊNCIO" y={360} de={nt} size={66} cor="#6a6a7a" />
  </>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, e), 1.0]} luz="noite_fab" desfoque={14}><Quarto luz="noite" f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr="preocupado" look={0.2} s={0.95} />
    <EstrelasClose f={f} s={0.95} k={lerp(1, 0.3, ramp(f, ap - 4, ap + 10)) * (f >= ap ? 0.85 + 0.15 * Math.sin(f * 0.9) : 1)} />
  </>);
};

// 17: Na noite seguinte, também não. No espelho, só um pontinho fraco.
const s17 = (f) => {
  const no = wt(17, 'No') - 4, fr = wt(17, 'fraco') - 4;
  if (f < no) return (<>
    <Palco cam={[1150, 1250, zoom(f, 1.6), 1.35]} luz="noite_fab">
      <Quarto luz="noite" f={f} />
      <Pessoa f={f} x={1700} y={1330 + 0.28 * KID} h={KID} {...LIPE_PIJAMA} seed={2} expr="preocupado" look={-0.6} gesto="maos_peito" flip />
      <EstrelasCab f={f} x={1700} y={1330 + 0.28 * KID} h={KID} k={0.35} flip />
    </Palco>
    <Selo f={f} t="2ª NOITE" y={360} de={2} size={66} cor="#4d79b3" />
  </>);
  return (<Palco cam={[1104, 1000, zoom(f - no, 1.25) * (1 + 0.1 * pulse(f, fr, 12)), 1.1]} luz="noite_fab">
    <Banheiro f={f} />
    <defs><clipPath id="espelho"><ellipse cx={1104} cy={900} rx={430} ry={540} /></clipPath></defs>
    <ellipse cx={1104} cy={900} rx={455} ry={565} fill="#c08a52" stroke={INK} strokeWidth={12} />
    <ellipse cx={1104} cy={900} rx={430} ry={540} fill="#9cc6d8" />
    <g clipPath="url(#espelho)">
      <Pessoa f={f} x={1104} y={2250} h={1600} {...LIPE_PIJAMA} seed={2} expr="preocupado" look={0} sombra={false} />
      <EstrelasCab f={f} x={1104} y={2250} h={1600} k={0.3 + 0.08 * Math.sin(f * 0.7)} r={40} />
    </g>
    <path d="M800,600 L900,500 M840,700 L980,560" stroke="#fff" strokeWidth={14} opacity={0.5} strokeLinecap="round" />
    <rect x={700} y={1500} width={800} height={110} rx={30} fill="#f4f1ea" stroke={INK} strokeWidth={9} />
  </Palco>);
};

// 18: Na terceira noite, ele parou na porta da Bia. Ela cochichava no celular.
const s18 = (f) => {
  const pa = wt(18, 'parou') - 4, el = wt(18, 'Ela') - 3;
  if (f < el) return (<>
    <Palco cam={[lerp(900, 1150, smooth(ramp(f, 0, el))), 1250, zoom(f, 1.3), 1.15]} luz="noite_fab">
      <Corredor f={f} fresta={1} />
      <Pessoa f={f} x={lerp(500, 880, ramp(f, 0, pa))} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr="curioso" look={0.6} walk={f < pa ? 0.5 : 0} gesto={f >= pa ? 'maos_peito' : null} />
      <EstrelasCab f={f} x={lerp(500, 880, ramp(f, 0, pa))} y={1800} h={KID} k={0.3} />
    </Palco>
    <Selo f={f} t="3ª NOITE" y={360} de={2} size={66} cor="#4d79b3" />
  </>);
  return (<Palco cam={[960, 1790 - KID * 0.9, zoom(f - el, 2.3), 1.9]} luz="noite_fab">
    <Corredor f={f} fresta={1} />
    <Pessoa f={f} x={900} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr="curioso" look={1} gesto="cabeca" tilt={10} />
    <EstrelasCab f={f} x={900} y={1800} h={KID} k={0.3} />
    <Psiu f={f} x={1050} y={1250} de={el + 4} />
  </Palco>);
};

// 19: Meu irmão? Ele é chato. É pirralho. Mas é o menino mais corajoso que eu conheço.
const s19 = (f) => {
  const ma = wt(19, 'Mas') - 3, co = wt(19, 'corajoso') - 4;
  if (f < ma) return (<Palco cam={[1150, 1250, zoom(f, 1.6), 1.35]} luz="noite_fab">
    <QuartoBia f={f} />
    <Pessoa f={f} x={1150} y={1330 + 0.28 * TEEN} h={TEEN} {...BIA_PIJ} seed={8} expr="desconfiado" look={-0.3} gesto="segura" boca={boca(19, f, 'Meu', 'pirralho') * 0.6} />
    <Celular x={1150 - 150} y={1330 + 0.28 * TEEN - TEEN * 0.72} h={120} />
    <CamaFrente />
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, ma), 1.0]} luz="noite_fab" desfoque={14}><QuartoBia f={f} /></Palco>
    <Close f={f} {...BIA_PIJ} expr="sorriso" look={0.4} s={0.95} boca={boca(19, f, 'Mas', 'conheco') * 0.6} />
    {f >= co && <Balao f={f} t="É O MENINO MAIS CORAJOSO QUE EU CONHEÇO." x={540} y={360} de={co} size={54} />}
  </>);
};

// 20: Eu queria ser igual a ele. Só nunca tive coragem de falar.
const s20 = (f) => {
  const so = wt(20, 'So') - 3;
  if (f < so) return (<>
    <Palco cam={[1104, 1150, 1.0 + 0.002 * f, 1.0]} luz="noite_fab" desfoque={14}><QuartoBia f={f} /></Palco>
    <Close f={f} {...BIA_PIJ} expr="preocupado" look={-0.6} s={0.9} boca={boca(20, f, 'Eu', 'ele') * 0.6} lagrima={0.2} />
  </>);
  return (<Palco cam={[900, 1790 - KID * 0.85, zoom(f - so, 2.5) * (1 + 0.06 * pulse(f, wt(20, 'coragem') - 4, 12)), 2.0]} luz="noite_fab">
    <Corredor f={f} fresta={1} />
    <Pessoa f={f} x={900} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr="choque" look={1} gesto="maos_peito" tilt={6} />
    <EstrelasCab f={f} x={900} y={1800} h={KID} k={0.3 + 0.3 * ramp(f, so, D(20))} />
  </Palco>);
};

// 21: Na mesma hora, a estrelinha do Lipe acendeu tão forte que iluminou o corredor inteiro.
const s21 = (f) => {
  const ac = wt(21, 'acendeu') - 4, il = wt(21, 'iluminou') - 4;
  if (f < il) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="noite_fab" desfoque={14} flash={pulse(f, ac, 6) * 0.6}><Corredor f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr={f >= ac ? 'choque' : 'curioso'} look={0} s={0.95} />
    <EstrelasClose f={f} s={0.95} r={52 * (1 + 0.7 * easeOut(ramp(f, ac, ac + 10)))} k={lerp(0.35, 1, ramp(f, ac, ac + 6))} luz={ramp(f, ac, ac + 12)} />
  </>);
  return (<Palco cam={[1050, 1250, zoom(f - il, 1.5) / (1 + 0.3 * smooth(ramp(f, il, il + 25))), 1.1]} luz="vivo">
    <Corredor f={f} fresta={1} />
    <rect x={0} y={0} width={2208} height={2208} fill="#fff3a0" opacity={0.25 * ramp(f, il, il + 10)} />
    <Luz f={f} x={900} y={1800 - KID} r={1400} k={ramp(f, il, il + 10)} />
    <Pessoa f={f} x={900} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr="choque" look={0.6} gesto="up" />
    <EstrelasCab f={f} x={900} y={1800} h={KID} r={85} />
    <Poeira f={f} x={900} y={1800 - KID * 1.05} de={il} r={500} n={30} />
  </Palco>);
};

// 22: Era ela. Todo dia, às nove. Era a Bia.
const s22 = (f) => {
  const to = wt(22, 'Todo') - 3, era2 = wt(22, 'Era', 1) - 3;
  if (f < to) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="tarde" desfoque={14}><Corredor f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr="choque" look={0.5} s={0.95} lagrima={((f) / 40) % 1} />
    <EstrelasClose f={f} s={0.95} r={70} luz={0.4} />
  </>);
  if (f < era2) {
    const n = Math.min(2, Math.floor((f - to) / 18));
    return (<>
      <Palco cam={[1150, 1150, zoom(f - to, 1.4 + 0.08 * n), 1.25]} luz="tarde">
        <QuartoBia f={f} luz={n === 1 ? 'tarde' : 'noite'} />
        <Pessoa f={f} x={1150 + (n - 1) * 120} y={1330 + 0.28 * TEEN} h={TEEN} {...BIA_PIJ} seed={8} expr="sorriso" look={-0.3 + 0.3 * n} gesto="segura" boca={0.3 * Math.abs(Math.sin(f * 0.5))} />
        <Celular x={1150 + (n - 1) * 120 - 150} y={1330 + 0.28 * TEEN - TEEN * 0.72} h={120} />
        <CamaFrente />
        <Relogio x={1750} y={500} r={100} hora={9} minuto={0} />
      </Palco>
      <Selo f={f} t={['SEGUNDA', 'TERÇA', 'QUARTA'][n] + ', 21:00'} y={290} de={to + n * 18} size={62} cor="#e0583a" rot={-4 + 3 * n} />
    </>);
  }
  return (<Palco cam={[1250, 1150, zoom(f - era2, 1.6), 1.35]} luz="vivo">
    <Corredor f={f} aberta={1} />
    <Luz f={f} x={900} y={1800 - KID} r={900} k={0.8} />
    <Pessoa f={f} x={1300} y={1790} h={TEEN} {...BIA_PIJ} seed={8} expr="choque" look={-0.6} gesto="maos_peito" />
    <Celular x={1300 + 90} y={1790 - TEEN * 0.5} h={110} />
    <Pessoa f={f} x={850} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr="sorriso" look={0.7} gesto="segura" />
    <EstrelasCab f={f} x={850} y={1800} h={KID} r={75} />
  </Palco>);
};

// 23: Aí o Lipe olhou pro cabelo da irmã. E não tinha nenhuma estrela. Nenhuma.
const s23 = (f) => {
  const ca = wt(23, 'cabelo') - 4, ne = wt(23, 'nenhuma') - 4, ne2 = wt(23, 'Nenhuma', 1) - 4;
  if (f < ne) return (<Palco cam={[1100, lerp(1400, 1050, smooth(ramp(f, 0, ca + 10))), zoom(f, 1.5), 1.3]} luz="vivo">
    <Corredor f={f} aberta={1} />
    <Luz f={f} x={850} y={1800 - KID} r={700} k={0.6} />
    <Pessoa f={f} x={1300} y={1790} h={TEEN} {...BIA_PIJ} seed={8} expr="curioso" look={-0.6} gesto="segura" />
    <Pessoa f={f} x={850} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr="curioso" look={0.8} gesto={f >= ca ? 'aponta' : 'segura'} />
    <EstrelasCab f={f} x={850} y={1800} h={KID} r={70} />
  </Palco>);
  return (<>
    <Palco cam={[1300, 1790 - TEEN * 0.95, zoom(f - ne, 2.6) * (1 + 0.1 * pulse(f, ne2, 12)), 2.1]} luz="tarde">
      <Corredor f={f} aberta={1} />
      <Pessoa f={f} x={1300} y={1790} h={TEEN} {...BIA_PIJ} seed={8} expr="preocupado" look={-0.4} gesto="maos_peito" />
      {[[-150, -760], [0, -820], [150, -760]].map(([lx, ly], i) => <circle key={i} cx={1300 + lx * TEEN / 760} cy={1790 + ly * TEEN / 760} r={30} fill="none" stroke="#ffffff" strokeWidth={6} strokeDasharray="10 10" opacity={pop(f, ne + i * 3)} />)}
    </Palco>
    <Selo f={f} t="NENHUMA ESTRELA" y={360} de={ne + 2} size={66} cor="#6a6a7a" />
  </>);
};

// 24: Ela falava bem dele todo dia. E ele? Nunca tinha falado bem dela.
const s24 = (f) => {
  const e = wt(24, 'E') - 3, nu = wt(24, 'Nunca') - 4;
  if (f < e) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="tarde" desfoque={14}><Corredor f={f} aberta={1} /></Palco>
    <Close f={f} {...BIA_PIJ} expr="sorriso" look={0.3} s={0.9} />
  </>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, e), 1.0]} luz="tarde" desfoque={14}><Corredor f={f} aberta={1} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr="preocupado" look={-0.3} s={0.95 * (1 + 0.04 * pulse(f, nu, 10))} lagrima={((f - e) / 40) % 1} />
    <EstrelasClose f={f} s={0.95 * (1 + 0.04 * pulse(f, nu, 10))} r={60} />
    <Selo f={f} t="NUNCA" y={360} de={nu} size={72} cor="#6a6a7a" />
  </>);
};

// 25: No dia seguinte, o Lipe contou pra escola inteira: Minha irmã desenha melhor que todo mundo!
const s25 = (f) => {
  const co = wt(25, 'contou') - 4, mi = wt(25, 'Minha') - 4, de = wt(25, 'desenha') - 3;
  if (f < mi) return (<Palco cam={[1104, 1250, zoom(f, 1.15), 1.0]} luz="vivo">
    <Patio luz="dia" f={f} />
    {[350, 620, 1590, 1860].map((x, k) => <Pessoa key={k} f={f} x={x} y={1880} h={KID * 0.95} {...GENTE[(k + 2) % 5]} seed={40 + k} expr="curioso" look={x < 1104 ? 0.6 : -0.6} gesto="segura" flip={x > 1104} />)}
    <rect x={850} y={1640} width={508} height={160} rx={20} fill="#c08a52" stroke={INK} strokeWidth={9} />
    <Pessoa f={f} x={1104} y={1650 - (f >= co ? 10 * Math.abs(Math.sin(f * 0.3)) : 0)} h={KID} {...LIPE} seed={2} expr="sorriso" look={0} gesto={f >= co ? 'comemora' : 'acena'} />
    <EstrelasCab f={f} x={1104} y={1650} h={KID} r={60} />
    <Selo f={f} t="NO DIA SEGUINTE" y={360} de={2} size={62} cor="#4d79b3" />
  </Palco>);
  return (<>
    <Palco cam={[1150, 1150, zoom(f - mi, 1.7) * (1 + 0.08 * pulse(f, de, 12)), 1.45]} luz="vivo">
      <Patio luz="dia" f={f} />
      <Pessoa f={f} x={950} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.3} gesto="up" boca={boca(25, f, 'Minha', 'mundo')} />
      <EstrelasCab f={f} x={950} y={1800} h={KID} r={60} />
      {f >= de && <Desenho x={1450} y={1250} s={1.3 * pop(f, de)} rot={6} />}
      {f >= de + 15 && <TextoPalco f={f} t="UAU!" x={1500} y={850} de={de + 15} size={90} rot={8} cor="#ffd640" />}
    </Palco>
    <Balao f={f} t="MINHA IRMÃ DESENHA MELHOR QUE TODO MUNDO!" x={540} y={360} de={mi} size={54} />
  </>);
};

// 26: De noite, a Bia apareceu de boné, sem graça. Por baixo, o cabelo dela brilhava inteirinho.
const s26 = (f) => {
  const bo = wt(26, 'bone') - 4, po = wt(26, 'Por') - 4, br = wt(26, 'brilhava') - 4;
  if (f < po) return (<Palco cam={[1150, 1200, zoom(f, 1.4) * (1 + 0.08 * pulse(f, bo, 12)), 1.2]} luz="noite_fab">
    <Sala luz="noite" f={f} />
    <Pessoa f={f} x={lerp(1900, 1350, easeOut(ramp(f, 0, bo + 10)))} y={1720} h={TEEN} {...BIA} bone={BONE} seed={8} expr="desconfiado" look={-0.6} walk={f < bo + 10 ? 0.6 : 0} gesto={f >= bo + 10 ? 'ombros' : null} />
    <Pessoa f={f} x={800} y={1330 + 0.28 * KID} h={KID} {...LIPE_PIJAMA} seed={2} expr="curioso" look={0.7} gesto="segura" />
    <EstrelasCab f={f} x={800} y={1330 + 0.28 * KID} h={KID} r={60} />
    <SofaFrente />
  </Palco>);
  return (<Palco cam={[1350, 1720 - TEEN * 0.8, zoom(f - po, 2.0) * (1 + 0.08 * pulse(f, br, 12)), 2.1]} luz="noite_fab">
    <Sala luz="noite" f={f} />
    <Luz f={f} x={1350} y={1720 - TEEN * 0.75} r={500} k={ramp(f, br, br + 8)} />
    <Pessoa f={f} x={1350} y={1720} h={TEEN} {...BIA} bone={BONE} seed={8} expr="desconfiado" look={-0.3} gesto="cabeca" />
    <EstrelasCab f={f} x={1350} y={1720} h={TEEN} pts={LADOS} r={44} de={br - 4} />
  </Palco>);
};

// 27: Foi você, né, pirralho? E, pela primeira vez, ela sorriu pra ele.
const s27 = (f) => {
  const e = wt(27, 'E') - 3, so = wt(27, 'sorriu') - 4;
  if (f < e) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="noite_fab" desfoque={14}><Sala luz="noite" f={f} /></Palco>
    <Close f={f} {...BIA} bone={BONE} expr="desconfiado" look={-0.4} s={0.95} boca={boca(27, f, 'Foi', 'pirralho')} />
    <EstrelasClose f={f} s={0.95} pts={LADOS} r={44} luz={0.2} />
  </>);
  return (<Palco cam={[1100, 1250, zoom(f - e, 1.5) * (1 + 0.08 * pulse(f, so, 12)), 1.3]} luz="noite_fab">
    <Sala luz="noite" f={f} />
    <Luz f={f} x={1100} y={1100} r={800} k={0.7} />
    <Pessoa f={f} x={1300} y={1720} h={TEEN} {...BIA} bone={BONE} seed={8} expr={f >= so ? 'sorriso' : 'desconfiado'} look={-0.6} gesto={f >= so ? 'acena' : 'cintura'} flip />
    <EstrelasCab f={f} x={1300} y={1720} h={TEEN} pts={LADOS} r={44} flip />
    <Pessoa f={f} x={850} y={1800 - (f >= so ? Math.abs(Math.sin(f * 0.3)) * 40 : 0)} h={KID} {...LIPE_PIJAMA} seed={2} expr="sorriso" look={0.7} gesto={f >= so ? 'comemora' : 'segura'} />
    <EstrelasCab f={f} x={850} y={1800 - (f >= so ? Math.abs(Math.sin(f * 0.3)) * 40 : 0)} h={KID} r={60} />
    {f >= so && <Confete f={f} x={1104} y={200} de={so} n={90} larg={1600} seed="fim" />}
  </Palco>);
};

// 28: Tem gente que te elogia todo dia, só onde você não ouve. Elogia de volta. Em voz alta.
const s28 = (f) => (<>
  <Palco cam={[1104, 1150, 1.3 * (1 + 0.0015 * f), 1.0 + 0.0015 * f]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <Pessoa f={f} x={1250} y={1330 + 0.28 * TEEN} h={TEEN} {...BIA} bone={BONE} seed={8} expr="sorriso" look={-0.6} gesto="abraco" flip />
    <EstrelasCab f={f} x={1250} y={1330 + 0.28 * TEEN} h={TEEN} pts={LADOS} r={44} flip />
    <Pessoa f={f} x={950} y={1330 + 0.28 * KID} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} gesto="abraco" />
    <EstrelasCab f={f} x={950} y={1330 + 0.28 * KID} h={KID} r={60} />
    <SofaFrente />
  </Palco>
  <Moral f={f} de={4} size={66} linhas={['TEM GENTE QUE', 'TE ELOGIA TODO DIA,', 'SÓ ONDE VOCÊ NÃO OUVE.', '*ELOGIA* DE VOLTA.', 'EM VOZ *ALTA*.']} />
</>);

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24, s25, s26, s27, s28];
