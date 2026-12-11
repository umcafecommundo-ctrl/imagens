// Fábula "A bateria do pai" (12/12/2026) — original, com as MUDANÇAS DE 05/12 (Lipe no começo, piada nos 15 s, reviravolta no fim, planos de até 5 s).
// Nesta cidade, todo mundo tem uma bateria no peito. A do Lipe vive em 100%, a do pai chega sempre no vermelho.
// Reviravolta: de madrugada, o pai liga um fio do peito dele no do Lipe e esvazia a própria bateria pro filho acordar cheio.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, SofaFrente, Cozinha, Quarto, Rua, Patio, SalaAula, CarteirasFrente, Quintal,
  Brilho, Poeira, Pufe, TextoPalco, Confete, LIPE, LIPE_PIJAMA, PAI, MAE, GENTE, KID, ADU, INK, mul,
  wt, boca, dur, lerp, ramp, smooth, easeOut, pop, kick, pulse, camClose, clamp, rnd} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * f);
const PAI_PIJAMA = {...PAI, roupa: '#7a8fb8', calca: '#5a6a8a'};
const MAE_PIJAMA = {...MAE, roupa: '#e89a8a', calca: '#b06a6a'};
const THEO = GENTE[3];
const PROF = {...GENTE[0], oculos: true};
const SOFA_Y = (h) => 1330 + 0.28 * h;

// ---------------------------------------------------------------- bateria
const corBat = (n) => (n > 50 ? '#4cd36a' : n > 20 ? '#ffc83a' : '#ff4a3a');
/** bateria centrada em x,y (largura ~150*s); n = 0..100 */
const Bateria = ({f = 0, x, y, s = 1, n = 100, pisca = false, txt = true, brilho = null}) => {
  const nn = clamp(n, 0, 100), vis = pisca && nn <= 20 ? (Math.floor(f / 6) % 2 ? 0.25 : 1) : 1;
  const glow = brilho === null ? (nn >= 90 ? 1 : 0) : brilho;
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    {glow > 0 && <circle cx={0} cy={0} r={170} fill="url(#kLuzAmarela)" opacity={glow * (0.8 + 0.2 * Math.sin(f * 0.3))} />}
    <rect x={-72} y={-40} width={136} height={80} rx={14} fill="#2a2330" stroke={INK} strokeWidth={9} />
    <rect x={64} y={-17} width={16} height={34} rx={5} fill="#2a2330" stroke={INK} strokeWidth={6} />
    <rect x={-62} y={-30} width={Math.max(4, 116 * nn / 100)} height={60} rx={8} fill={corBat(nn)} opacity={vis} />
    {nn >= 90 && <path d="M-8,-24 L-22,4 L-4,4 L-12,26 L14,-6 L-4,-6 L6,-24 Z" fill="#fff8c0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />}
    {txt && <text x={0} y={-56} textAnchor="middle" fontFamily="Anton" fontSize={50} fill="#ffffff" stroke={INK} strokeWidth={9} paintOrder="stroke" opacity={vis}>{Math.round(nn)}%</text>}
  </g>);
};
/** bateria no peito de uma <Pessoa> (x,y = pés; h = altura) */
const NoPeito = ({f, x, y, h = KID, n, pisca = true, txt = true, brilho = null}) => {
  const s = h / 760;
  return <Bateria f={f} x={x} y={y - 330 * s} s={s * 0.78} n={n} pisca={pisca} txt={txt} brilho={brilho} />;
};
/** desenha por cima de um <Close> (mesma escala da cabeça) */
const SobreClose = ({f, s = 0.95, dx = 0, children}) => {
  const k = 2.75 * s, cx = 540 + dx, cy = 1920 * 0.6 + 6 * Math.sin(f * 0.11);
  return (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
    <g transform={`translate(${cx},${cy + 575 * k}) scale(${k})`}>{children}</g>
  </svg>);
};
const BatClose = ({f, s = 0.85, dx = -70, n, pisca = true}) => (<SobreClose f={f} s={s} dx={dx}>
  <Bateria f={f} x={0} y={-300} s={1.1} n={n} pisca={pisca} txt={false} />
</SobreClose>);
/** ponto de uma curva quadrática */
const qpt = (a, c, b, t) => [(1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1]];
/** fio de carregar de a até b; luzinhas correm de a para b (dir 1) ou de b para a (dir -1) */
const Fio = ({f, a, b, sag = 220, dir = 1, k = 1, cor = '#ffe66a', n = 6}) => {
  if (k <= 0.01) return null;
  const c = [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + sag];
  const bb = [lerp(a[0], b[0], k), lerp(a[1], b[1], k)], cc = [lerp(a[0], c[0], k), lerp(a[1], c[1], k)];
  return (<g>
    <path d={`M${a[0]},${a[1]} Q${cc[0]},${cc[1]} ${bb[0]},${bb[1]}`} stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d={`M${a[0]},${a[1]} Q${cc[0]},${cc[1]} ${bb[0]},${bb[1]}`} stroke="#4a4560" strokeWidth={10} fill="none" strokeLinecap="round" />
    {k >= 1 && dir !== 0 && Array.from({length: n}, (_, i) => { let t = (f * 0.025 + i / n) % 1; if (dir < 0) t = 1 - t; const [px, py] = qpt(a, c, b, t);
      return <circle key={i} cx={px} cy={py} r={13} fill={cor} stroke={INK} strokeWidth={4} />; })}
    {[a, bb].map((p, i) => <rect key={i} x={p[0] - 16} y={p[1] - 16} width={32} height={32} rx={6} fill="#2a2330" stroke={INK} strokeWidth={5} />)}
  </g>);
};
/** bicicleta (rodas em y-110*s) */
const Bicicleta = ({f = 0, x, y, s = 1, cor = '#e0463a', gira = 0, flip = false, rot = 0}) => {
  const r = 110, a = gira * f * 8;
  const roda = (cx) => (<g transform={`translate(${cx},${-r}) rotate(${a})`}>
    <circle r={r} fill="none" stroke={INK} strokeWidth={16} /><circle r={r - 14} fill="none" stroke="#5a5a68" strokeWidth={6} />
    {[0, 60, 120].map((d) => <line key={d} x1={-r + 14} y1={0} x2={r - 14} y2={0} stroke="#9a9aa8" strokeWidth={4} transform={`rotate(${d})`} />)}
    <circle r={14} fill={INK} /></g>);
  return (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${(flip ? -1 : 1) * s},${s})`}>
    {roda(-170)}{roda(170)}
    <path d={`M-170,${-r} L-40,${-r} L60,${-r - 150} L-60,${-r - 150} Z M-40,${-r} L-80,${-r - 190} M60,${-r - 150} L170,${-r} M60,${-r - 150} L80,${-r - 230}`}
      stroke={INK} strokeWidth={26} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <path d={`M-170,${-r} L-40,${-r} L60,${-r - 150} L-60,${-r - 150} Z M-40,${-r} L-80,${-r - 190} M60,${-r - 150} L170,${-r} M60,${-r - 150} L80,${-r - 230}`}
      stroke={cor} strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" />
    <rect x={-130} y={-r - 210} width={100} height={26} rx={12} fill="#2a2330" stroke={INK} strokeWidth={6} />
    <path d={`M40,${-r - 236} L120,${-r - 244}`} stroke={INK} strokeWidth={16} strokeLinecap="round" />
    <circle cx={-40} cy={-r} r={26} fill="#5a5a68" stroke={INK} strokeWidth={6} />
  </g>);
};
const Livro = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M0,-10 L-110,-40 L-110,70 L0,100 Z" fill="#fffdf4" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <path d="M0,-10 L110,-40 L110,70 L0,100 Z" fill="#fffdf4" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  {[0, 1, 2].map((i) => <g key={i}><line x1={-90} y1={-8 + i * 26} x2={-20} y2={10 + i * 26} stroke="#b8b2a0" strokeWidth={5} /><line x1={20} y1={10 + i * 26} x2={90} y2={-8 + i * 26} stroke="#b8b2a0" strokeWidth={5} /></g>)}
</g>);
const Zzz = ({f, x, y, k = 1}) => (k <= 0.01 ? null : <g opacity={k}>{[0, 1, 2].map((i) => { const t = (f * 0.02 + i / 3) % 1;
  return <text key={i} x={x + t * 120 + 20 * Math.sin(f * 0.1 + i)} y={y - t * 260} fontFamily="Anton" fontSize={60 + 50 * t} fill="#ffffff" stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={1 - t * 0.6}>Z</text>; })}</g>);
/** pedaço de cama na frente (Quarto: colchão x1560..2160) — desenhe DEPOIS de quem senta nela (pés = 1376) */
const CamaFrente = () => (<g>
  <rect x={1540} y={1250} width={640} height={150} rx={36} fill="#6fa8d6" stroke={INK} strokeWidth={9} />
  <path d="M1600,1300 Q1700,1280 1800,1310 T2120,1300" stroke="#4f86b8" strokeWidth={8} fill="none" />
  <rect x={1560} y={1390} width={600} height={180} fill="#7e5430" stroke={INK} strokeWidth={9} />
</g>);
/** baú de brinquedos (esconde as pernas do pai sentado no chão) */
const Bau = ({x = 1300}) => (<g>
  <rect x={x - 240} y={1560} width={480} height={300} rx={20} fill="#e0a43c" stroke={INK} strokeWidth={9} />
  <rect x={x - 250} y={1540} width={500} height={60} rx={16} fill="#c98a2a" stroke={INK} strokeWidth={9} />
  <circle cx={x - 80} cy={1700} r={34} fill="#e0463a" stroke={INK} strokeWidth={6} /><rect x={x + 40} y={1660} width={80} height={80} rx={10} fill="#4f8fc0" stroke={INK} strokeWidth={6} />
</g>);
const Porta = ({x = 1900, aberta = 0}) => (<g>
  <rect x={x - 170} y={760} width={340} height={800} fill="#3a2a20" stroke={INK} strokeWidth={9} />
  <rect x={x - 170} y={760} width={340 * (1 - 0.8 * aberta)} height={800} fill="#a8723f" stroke={INK} strokeWidth={9} />
  <circle cx={x - 170 + 340 * (1 - 0.8 * aberta) - 40} cy={1180} r={16} fill="#ffd640" stroke={INK} strokeWidth={5} />
</g>);
const Prova = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-170} y={-220} width={340} height={440} fill="#fffdf4" stroke={INK} strokeWidth={8} />
  {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-130} y1={-60 + i * 50} x2={130} y2={-60 + i * 50} stroke="#b8b2a0" strokeWidth={6} />)}
  <text x={-120} y={-120} fontFamily="Anton" fontSize={54} fill={INK}>PROVA</text>
  <circle cx={95} cy={-140} r={60} fill="none" stroke="#e0302a" strokeWidth={10} />
  <text x={95} y={-110} textAnchor="middle" fontFamily="Anton" fontSize={90} fill="#e0302a">0</text>
</g>);
/** número grande que pula (no palco) */
const Pct = ({f, t, x, y, de, size = 120, cor = '#ffffff'}) => (f < de ? null : <TextoPalco f={f} t={t} x={x} y={y} de={de} size={size} rot={-6} cor={cor} />);

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, todo mundo tem uma bateria no peito.
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1100, 1.0 + 0.002 * f, 1.0]} luz="noite_fab" desfoque={14}><Sala luz="noite" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="preocupado" look={0.5} s={0.85} dx={-70} lagrima={0.35} />
    <BatClose f={f} n={100} pisca={false} />
    <Texto f={f} linhas={['NESTA CIDADE, TODO', 'MUNDO TEM UMA', '*BATERIA* NO PEITO']} y={150} size={92} stagger={0} de={-8} />
  </>);
  const ba = wt(0, 'bateria') - 4;
  const gente = [[480, GENTE[0], 80, 31], [1000, GENTE[4], 35, 32], [1560, GENTE[2], 12, 33]];
  return (<Palco cam={[lerp(950, 1200, smooth(ramp(f, CAPA, D(0)))), 1250, zoom(f, 1.15) * (1 + 0.1 * pulse(f, ba, 12)), 1.05]} luz="vivo">
    <Rua luz="dia" f={f} scroll={f * 2} />
    {gente.map(([x, c, n, sd], i) => <g key={i}>
      <Pessoa f={f} x={x + (f - CAPA) * 0.8} y={1790} h={ADU} {...c} seed={sd} expr={n > 50 ? 'sorriso' : n > 20 ? 'neutro' : 'preocupado'} look={0.5} walk={0.5} />
      {f >= ba + i * 3 && <g transform={`translate(${x + (f - CAPA) * 0.8},${1790 - 434}) scale(${pop(f, ba + i * 3)}) translate(${-(x + (f - CAPA) * 0.8)},${-(1790 - 434)})`}>
        <NoPeito f={f} x={x + (f - CAPA) * 0.8} y={1790} h={ADU} n={n} /></g>}
    </g>)}
  </Palco>);
};

// 1: A do Lipe vivia em cem por cento. A do pai dele chegava em casa sempre no vermelho.
const s1 = (f) => {
  const ce = wt(1, 'cem') - 4, a2 = wt(1, 'A', 1) - 3, ve = wt(1, 'vermelho') - 4;
  if (f < a2) return (<Palco cam={[1104, 1300, zoom(f, 1.6) * (1 + 0.1 * pulse(f, ce, 12)), 1.35]} luz="vivo">
    <Patio luz="dia" f={f} />
    <Pessoa f={f} x={1104} y={1800 - Math.abs(Math.sin(f * 0.28)) * 120} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.2} gesto="comemora" />
    <NoPeito f={f} x={1104} y={1800 - Math.abs(Math.sin(f * 0.28)) * 120} h={KID} n={100} />
    {f >= ce && <Pct f={f} t="100%" x={1104} y={780} de={ce} size={130} cor="#4cd36a" />}
  </Palco>);
  const px = lerp(1800, 1350, ramp(f, a2, a2 + 70));
  return (<Palco cam={[lerp(1500, 1350, smooth(ramp(f, a2, ve))), 1250, zoom(f - a2, 1.55) * (1 + 0.1 * pulse(f, ve, 12)), 1.3]} luz="tarde">
    <Rua luz="tarde" f={f} />
    <Porta x={800} />
    <Pessoa f={f} x={px} y={1790} h={ADU} {...PAI} seed={4} expr="preocupado" look={-0.5} walk={0.35} flip tilt={6} />
    <NoPeito f={f} x={px} y={1790} h={ADU} n={8} />
    {f >= ve && <Pct f={f} t="8%" x={px} y={620} de={ve} size={110} cor="#ff4a3a" />}
  </Palco>);
};

// 2: Pai, bora andar de bicicleta? Hoje não, filho. Tô sem bateria.
const s2 = (f) => {
  const ho = wt(2, 'Hoje') - 3;
  if (f < ho) return (<>
    <Palco cam={[1000, 1200, zoom(f, 1.4), 1.2]} luz="tarde">
      <Sala luz="tarde" f={f} />
      <Pessoa f={f} x={1250} y={SOFA_Y(ADU)} h={ADU} {...PAI} seed={4} expr="neutro" look={-0.6} gesto="cabeca" flip />
      <SofaFrente />
      <NoPeito f={f} x={1250} y={SOFA_Y(ADU)} h={ADU} n={6} txt={false} />
      <Bicicleta f={f} x={500} y={1800} s={0.75} cor="#e0463a" />
      <Pessoa f={f} x={720} y={1800 - Math.abs(Math.sin(f * 0.3)) * 30} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.8} gesto="acena" boca={boca(2, f, 'Pai', 'bicicleta')} />
      <NoPeito f={f} x={720} y={1800} h={KID} n={100} txt={false} />
    </Palco>
    <Balao f={f} t="PAI, BORA ANDAR DE BICICLETA?" x={540} y={380} de={2} size={60} />
  </>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, ho), 1.0]} luz="tarde" desfoque={14}><Sala luz="tarde" f={f} /></Palco>
    <Close f={f} {...PAI} expr="preocupado" look={-0.4} s={0.85} dx={70} boca={boca(2, f, 'Hoje', 'bateria')} />
    <BatClose f={f} dx={70} n={6} />
    <Balao f={f} t="HOJE NÃO, FILHO. TÔ SEM BATERIA." x={540} y={380} de={ho} size={58} />
  </>);
};

// 3: O Lipe tinha tanta energia que brilhava no escuro. A mãe usava ele de abajur pra ler.
const s3 = (f) => {
  const br = wt(3, 'brilhava') - 4, a = wt(3, 'A') - 3, ab = wt(3, 'abajur') - 4;
  const luz = ramp(f, br, br + 8);
  if (f < a) return (<Palco cam={[1104, 1250, zoom(f, 1.55) * (1 + 0.1 * pulse(f, br, 12)), 1.3]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <rect x={0} y={0} width={2208} height={2208} fill="#0a0818" opacity={0.55 * (1 - luz * 0.5)} />
    <circle cx={1104} cy={1350} r={900 * luz} fill="url(#kLuzAmarela)" />
    <Pessoa f={f} x={1104} y={1790} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= br ? 'sorriso' : 'curioso'} look={0} gesto={f >= br ? 'comemora' : 'segura'} />
    <NoPeito f={f} x={1104} y={1790} h={KID} n={100} brilho={1 + luz} />
  </Palco>);
  return (<Palco cam={[1300, 1150, zoom(f - a, 1.6) * (1 + 0.08 * pulse(f, ab, 12)), 1.35]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <rect x={0} y={0} width={2208} height={2208} fill="#0a0818" opacity={0.3} />
    <circle cx={1000} cy={1350} r={800} fill="url(#kLuzAmarela)" />
    <Pessoa f={f} x={1000} y={1790} h={KID} {...LIPE_PIJAMA} seed={2} expr="desconfiado" look={0.7} braco_e={0.2} braco_d={2.9} />
    <NoPeito f={f} x={1000} y={1790} h={KID} n={100} brilho={2} />
    <Pessoa f={f} x={1550} y={1730} h={ADU} {...MAE_PIJAMA} seed={5} expr="sorriso" look={-0.3} gesto="segura" flip />
    <Livro x={1550 - 20} y={1730 - 560} s={1.0} rot={-6} />
    {f >= ab && <TextoPalco f={f} t="CLICK!" x={1250} y={760} de={ab} size={90} rot={-8} cor="#ffd640" />}
  </Palco>);
};

// 4: E o pai? O pai dormia no sofá antes do jantar. De boca aberta. Roncando.
const s4 = (f) => {
  const so = wt(4, 'sofa') - 4, de = wt(4, 'De') - 3, ro = wt(4, 'Roncando') - 4;
  const dorme = f >= so;
  if (f < de) return (<Palco cam={[lerp(700, 1200, easeOut(ramp(f, 0, 16))), 1200, zoom(f, 1.3), 1.15]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <Pessoa f={f} x={1150} y={SOFA_Y(ADU)} h={ADU} {...PAI} seed={4} expr={dorme ? 'neutro' : 'preocupado'} look={0} blink={dorme} tilt={dorme ? 14 : 4} gesto="ombros" />
    <SofaFrente />
    <NoPeito f={f} x={1150} y={SOFA_Y(ADU)} h={ADU} n={4} />
    <Zzz f={f} x={1260} y={760} k={ramp(f, so, so + 8)} />
    {f < 16 && <TextoPalco f={f} t="E O PAI?" x={900} y={700} de={0} size={90} rot={-6} cor="#ffffff" />}
  </Palco>);
  return (<Palco cam={[1250 + kick(f, ro, 16), 950, zoom(f - de, 2.0) * (1 + 0.1 * pulse(f, ro, 12)), 1.8, kick(f, ro, 3)]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <Pessoa f={f} x={1150} y={SOFA_Y(ADU)} h={ADU} {...PAI} seed={4} expr="choque" look={0} blink tilt={14} gesto="ombros" boca={0.6 + 0.4 * Math.abs(Math.sin(f * 0.2))} />
    <SofaFrente />
    <Zzz f={f} x={1260} y={720} />
    {f >= ro && <TextoPalco f={f} t="RONC!" x={1250} y={600} de={ro} size={110} rot={-8} cor="#ffd640" />}
  </Palco>);
};

// 5: Aqui, quando alguém tem um dia ruim, a bateria desce. Um tombo, dez por cento. Uma bronca, vinte.
const s5 = (f) => {
  const ru = wt(5, 'ruim') - 4, de = wt(5, 'desce') - 4, to = wt(5, 'tombo') - 4, uma = wt(5, 'Uma') - 3, br = wt(5, 'bronca') - 4;
  if (f < uma) {
    const cai = f >= to ? easeOut(ramp(f, to, to + 8)) : 0;
    const n = f < to ? 70 : 60;
    return (<Palco cam={[1104 + kick(f, to + 6, 12), 1300, zoom(f, 1.45) * (1 + 0.08 * pulse(f, de, 12)), 1.25]} luz="vivo">
      <Patio luz="dia" f={f} />
      <g transform={`rotate(${-80 * cai} 1104 1800)`}>
        <Pessoa f={f} x={1104} y={1800} h={KID} {...THEO} seed={7} expr={f >= to ? 'choque' : 'sorriso'} look={0.3} run={f < to ? true : null} gesto={f >= to ? 'up' : null} />
      </g>
      {f < to && <NoPeito f={f} x={1104} y={1800} h={KID} n={n} />}
      {f >= to && <Bateria f={f} x={1104} y={1180} s={0.9} n={n} />}
      {f >= to + 4 && <Pct f={f} t="-10%" x={1250} y={1000} de={to + 4} size={110} cor="#ff4a3a" />}
      {f >= to && <Pufe f={f} x={1000} y={1780} de={to + 6} r={120} />}
    </Palco>);
  }
  return (<Palco cam={[1150, 1180, zoom(f - uma, 1.5) * (1 + 0.1 * pulse(f, br, 12)), 1.3]} luz="vivo">
    <SalaAula luz="dia" f={f} />
    <Pessoa f={f} x={1500} y={1720} h={ADU} {...PROF} seed={13} expr="bravo" look={-0.6} gesto="aponta" flip boca={0.3 + 0.3 * Math.abs(Math.sin(f * 0.5))} />
    <Pessoa f={f} x={850} y={1790} h={KID} {...GENTE[1]} seed={14} expr={f >= br ? 'preocupado' : 'curioso'} look={0.7} gesto="maos_peito" />
    <NoPeito f={f} x={850} y={1790} h={KID} n={f >= br ? 40 : 60} />
    {f >= br + 4 && <Pct f={f} t="-20%" x={850} y={900} de={br + 4} size={110} cor="#ff4a3a" />}
  </Palco>);
};

// 6: Um dia, o Lipe tirou zero na prova, caiu da bicicleta e brigou com o melhor amigo. Tudo no mesmo dia.
const s6 = (f) => {
  const ze = wt(6, 'zero') - 4, ca = wt(6, 'caiu') - 3, bri = wt(6, 'brigou') - 3, tu = wt(6, 'Tudo') - 3;
  if (f < ca) return (<>
    <Palco cam={[1104, 1150, zoom(f, 1.5) * (1 + 0.1 * pulse(f, ze, 12)), 1.3, 3 * Math.sin(f * 0.1)]} luz="vivo">
      <SalaAula luz="dia" f={f} />
      <Pessoa f={f} x={800} y={1790} h={KID} {...LIPE} seed={2} expr={f >= ze ? 'choque' : 'curioso'} look={0.8} gesto="segura" />
      <NoPeito f={f} x={800} y={1790} h={KID} n={f >= ze ? 70 : 100} />
      <Prova x={1350} y={1050} s={1.1 * pop(f, 2)} rot={-6} />
    </Palco>
    <Selo f={f} t="ZERO" y={360} de={ze} size={80} cor="#e0302a" />
  </>);
  if (f < bri) {
    const t = easeOut(ramp(f, ca, ca + 10));
    return (<Palco cam={[1150 + kick(f, ca + 10, 16), 1350, zoom(f - ca, 1.3), 1.15, kick(f, ca + 10, 3)]} luz="vivo">
      <Rua luz="dia" f={f} scroll={(f - ca) * 4} />
      <Bicicleta f={f} x={lerp(900, 1300, t)} y={1800} s={0.75} rot={70 * t} gira={1 - t} />
      <g transform={`rotate(${-75 * t} ${lerp(1000, 1150, t)} 1800)`}>
        <Pessoa f={f} x={lerp(1000, 1150, t)} y={1800 - 60 * (1 - t)} h={KID} {...LIPE} seed={2} expr={t > 0.2 ? 'choque' : 'sorriso'} look={0.5} gesto={t > 0.2 ? 'up' : 'segura'} />
      </g>
      <Bateria f={f} x={1104} y={1050} s={0.9} n={t > 0.5 ? 40 : 70} />
      {t > 0.6 && <TextoPalco f={f} t="CATAPLOFT!" x={1150} y={820} de={ca + 8} size={90} rot={-6} cor="#ffd640" />}
    </Palco>);
  }
  return (<Palco cam={[1104, 1300, zoom(f - bri, 1.7) * (1 + 0.1 * pulse(f, tu, 12)), 1.4]} luz="vivo">
    <Patio luz="dia" f={f} />
    <Pessoa f={f} x={850} y={1800} h={KID} {...LIPE} seed={2} expr="bravo" look={0.8} gesto="punho" boca={0.4 * Math.abs(Math.sin(f * 0.5))} />
    <NoPeito f={f} x={850} y={1800} h={KID} n={f >= tu ? 10 : 25} />
    <Pessoa f={f} x={1380} y={1800} h={KID} {...THEO} seed={7} expr="bravo" look={-0.8} gesto="cintura" flip boca={0.4 * Math.abs(Math.sin(f * 0.5 + 1))} />
    {f >= tu && <Pct f={f} t="TUDO NO MESMO DIA" x={1104} y={820} de={tu} size={80} cor="#ffffff" />}
  </Palco>);
};

// 7: Foi dormir com a bateria piscando em dois por cento.
const s7 = (f) => {
  const pi = wt(7, 'piscando') - 4;
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="noite_fab" desfoque={14}><Quarto luz="noite" f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr="preocupado" look={0} s={0.85} dx={-70} lagrima={(f / 40) % 1} />
    <BatClose f={f} n={2} pisca={f >= pi} />
    {f >= pi && <Selo f={f} t="2%" y={360} de={pi} size={96} cor="#e0302a" />}
  </>);
};

// 8: Mas no outro dia, acordou em cem. Como sempre.
const s8 = (f) => {
  const ac = wt(8, 'acordou') - 4, ce = wt(8, 'cem') - 4, co = wt(8, 'Como') - 3;
  const t = ramp(f, ce - 4, ce + 4);
  return (<>
    <Palco cam={[1700 + kick(f, ce, 10), 1150, zoom(f, 1.8) * (1 + 0.1 * pulse(f, ce, 12)), 1.5]} luz="vivo">
      <Quarto luz="dia" f={f} />
      <Pessoa f={f} x={1860} y={1376 - (f >= ce ? Math.abs(Math.sin(f * 0.35)) * 60 : 0)} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= ce ? 'choque' : 'neutro'} look={-0.3} blink={f < ac} gesto={f >= ce ? 'up' : 'segura'} />
      <CamaFrente />
      <NoPeito f={f} x={1860} y={1376} h={KID} n={lerp(2, 100, t)} />
      {f >= ce && <Pct f={f} t="100%?!" x={1700} y={720} de={ce} size={120} cor="#4cd36a" />}
    </Palco>
    {f >= co && <Selo f={f} t="COMO SEMPRE" y={360} de={co} size={66} cor="#4d79b3" />}
  </>);
};

// 9: E o pai acordou em três. Como sempre.
const s9 = (f) => {
  const tr = wt(9, 'tres') - 4, co = wt(9, 'Como') - 3;
  return (<>
    <Palco cam={[1250, 1150, zoom(f, 1.7) * (1 + 0.1 * pulse(f, tr, 12)), 1.45]} luz="vivo">
      <Cozinha luz="dia" f={f} />
      <Pessoa f={f} x={lerp(1500, 1300, ramp(f, 0, 40))} y={1730} h={ADU} {...PAI_PIJAMA} seed={4} expr="preocupado" look={-0.4} walk={f < 40 ? 0.25 : 0} gesto={f >= 40 ? 'cabeca' : null} tilt={8} flip />
      <NoPeito f={f} x={lerp(1500, 1300, ramp(f, 0, 40))} y={1730} h={ADU} n={3} />
      {f >= tr && <Pct f={f} t="3%" x={1250} y={640} de={tr} size={130} cor="#ff4a3a" />}
    </Palco>
    {f >= co && <Selo f={f} t="COMO SEMPRE" y={360} de={co} size={66} cor="#4d79b3" rot={4} />}
  </>);
};

// 10: O Lipe achava que o pai era só preguiçoso. Que cansava de tudo. Até dele.
const s10 = (f) => {
  const pr = wt(10, 'preguicoso') - 4, at = wt(10, 'Ate') - 3;
  if (f < at) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="vivo" desfoque={14}><Cozinha luz="dia" f={f} /></Palco>
    <Close f={f} {...LIPE} expr={f >= pr ? 'desconfiado' : 'curioso'} look={0.6} s={0.85} dx={-70} />
    <BatClose f={f} n={100} pisca={false} />
    {f >= pr && <Selo f={f} t="PREGUIÇOSO?" y={360} de={pr} size={70} cor="#8a5a32" />}
  </>);
  return (<Palco cam={[1100, 1250, zoom(f - at, 1.5), 1.3]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <Pessoa f={f} x={1250} y={SOFA_Y(ADU)} h={ADU} {...PAI} seed={4} expr="neutro" blink tilt={12} gesto="ombros" />
    <SofaFrente />
    <Zzz f={f} x={1350} y={760} />
    <Pessoa f={f} x={700} y={1800} h={KID} {...LIPE} seed={2} expr="preocupado" look={0.7} gesto="maos_peito" lagrima={0.2} />
  </Palco>);
};

// 11: No sábado, o pai tinha prometido a bicicleta. Mas dormiu no sofá de novo.
const s11 = (f) => {
  const sa = wt(11, 'sabado') - 4, bi = wt(11, 'bicicleta') - 4, ma = wt(11, 'Mas') - 3, no = wt(11, 'novo') - 4;
  if (f < ma) return (<>
    <Palco cam={[lerp(900, 750, smooth(ramp(f, 0, ma))), 1300, zoom(f, 1.5) * (1 + 0.08 * pulse(f, bi, 12)), 1.3]} luz="vivo">
      <Rua luz="dia" f={f} />
      <Bicicleta f={f} x={700} y={1800} s={0.75} cor="#e0463a" />
      <Bicicleta f={f} x={1450} y={1800} s={1.0} cor="#4d79b3" />
      <Pessoa f={f} x={1000} y={1800 - Math.abs(Math.sin(f * 0.3)) * 40} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.4} gesto="comemora" bone="#e0463a" />
      <NoPeito f={f} x={1000} y={1800} h={KID} n={100} />
    </Palco>
    <Selo f={f} t="SÁBADO" y={360} de={sa} size={72} cor="#e0583a" />
  </>);
  return (<Palco cam={[1250, 1150, zoom(f - ma, 1.7) * (1 + 0.1 * pulse(f, no, 12)), 1.45]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <Pessoa f={f} x={1250} y={SOFA_Y(ADU)} h={ADU} {...PAI} seed={4} expr="neutro" blink tilt={14} gesto="ombros" boca={0.5} />
    <SofaFrente />
    <NoPeito f={f} x={1250} y={SOFA_Y(ADU)} h={ADU} n={2} />
    <Zzz f={f} x={1350} y={760} />
    <Pessoa f={f} x={720} y={1800} h={KID} {...LIPE} seed={2} expr={f >= no ? 'bravo' : 'choque'} look={0.7} gesto="cintura" bone="#e0463a" />
  </Palco>);
};

// 12: O Lipe sacudiu o pai e gritou: Você nunca tem bateria pra mim!
const s12 = (f) => {
  const sa = wt(12, 'sacudiu') - 4, vo = wt(12, 'Voce') - 3;
  if (f < vo) return (<Palco cam={[1150 + kick(f, sa + 6, 10), 1150, zoom(f, 1.9), 1.6]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <Pessoa f={f} x={1250 + (f >= sa ? 14 * Math.sin(f * 1.6) : 0)} y={SOFA_Y(ADU)} h={ADU} {...PAI} seed={4} expr="neutro" blink={f < sa + 10} tilt={f < sa + 10 ? 14 : 2} gesto="ombros" />
    <SofaFrente />
    <Pessoa f={f} x={850} y={1800} h={KID} {...LIPE} seed={2} expr="bravo" look={0.8} braco_e={1.5 + 0.3 * Math.sin(f * 1.6)} braco_d={1.5 + 0.3 * Math.sin(f * 1.6 + 1)} />
    {f >= sa && <TextoPalco f={f} t="PAI! PAI!" x={850} y={900} de={sa + 2} size={80} rot={-6} cor="#ffffff" />}
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, vo), 1.0]} luz="tarde" desfoque={14}><Sala luz="tarde" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="bravo" look={0.3} s={0.85} dx={-70} shake={0.6} boca={boca(12, f, 'Voce', 'mim')} lagrima={0.4} />
    <Balao f={f} t="VOCÊ NUNCA TEM BATERIA PRA MIM!" x={540} y={380} de={vo} size={60} />
  </>);
};

// 13: O pai abriu os olhos. Não disse nada. Só abaixou a cabeça.
const s13 = (f) => {
  const na = wt(13, 'Nao') - 3, so = wt(13, 'So') - 3, ab = wt(13, 'abaixou') - 4;
  if (f < so) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="tarde" desfoque={14}><Sala luz="tarde" f={f} /></Palco>
    <Close f={f} {...PAI} expr={f >= na ? 'preocupado' : 'choque'} look={-0.5} s={0.85} dx={70} />
    <BatClose f={f} dx={70} n={2} />
  </>);
  const t = smooth(ramp(f, ab, ab + 14));
  return (<Palco cam={[1250, 1150, zoom(f - so, lerp(1.9, 1.5, t)), 1.4]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <Pessoa f={f} x={1250} y={SOFA_Y(ADU)} h={ADU} {...PAI} seed={4} expr="preocupado" look={-0.2} tilt={lerp(0, 16, t)} gesto="maos_peito" />
    <SofaFrente />
    <NoPeito f={f} x={1250} y={SOFA_Y(ADU)} h={ADU} n={2} />
    <Pessoa f={f} x={lerp(800, 450, ramp(f, so, so + 40))} y={1800} h={KID} {...LIPE} seed={2} expr="bravo" look={-0.5} walk={0.5} flip />
  </Palco>);
};

// 14: Naquela noite, o Lipe acordou com uma luzinha piscando no quarto.
const s14 = (f) => {
  const ac = wt(14, 'acordou') - 4, lu = wt(14, 'luzinha') - 4;
  const pisca = (Math.floor(f / 7) % 2 ? 0.3 : 1) * ramp(f, lu - 6, lu);
  if (f < lu) return (<Palco cam={[1800, 1100, zoom(f, 2.0), 1.6]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <Pessoa f={f} x={1860} y={1376} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= ac ? 'curioso' : 'neutro'} look={-0.8} blink={f < ac} gesto={f >= ac ? 'segura' : 'cabeca'} tilt={f < ac ? 12 : 0} />
    <CamaFrente />
  </Palco>);
  return (<Palco cam={[lerp(1700, 1400, smooth(ramp(f, lu, lu + 30))), 1250, zoom(f - lu, 1.5), 1.3]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <circle cx={1300} cy={1500} r={420} fill="url(#kLuzAmarela)" opacity={pisca} />
    <Pessoa f={f} x={1860} y={1376} h={KID} {...LIPE_PIJAMA} seed={2} expr="choque" look={-1} gesto="segura" />
    <CamaFrente />
    {f >= lu && <TextoPalco f={f} t="BIP... BIP..." x={1250} y={1000} de={lu + 2} size={70} rot={-6} cor="#fff6c0" />}
  </Palco>);
};

// 15: Era o pai. Sentado no chão, do lado da cama, com um fio ligando o peito dele no peito do Lipe.
const PAI_CHAO = 1980, PX = 1300;
const peitoPai = [PX, PAI_CHAO - 330 * ADU / 760], peitoLipe = [1860, 1376 - 330 * KID / 760];
const CenaFio = ({f, np, nl, dir = 1, paiExpr = 'sorriso', lipeExpr = 'desconfiado', boc = 0}) => (<g>
  <Quarto luz="noite" f={f} />
  <circle cx={1550} cy={1200} r={700} fill="url(#kLuzAmarela)" opacity={0.6 + 0.15 * Math.sin(f * 0.3)} />
  <Pessoa f={f} x={1860} y={1376} h={KID} {...LIPE_PIJAMA} seed={2} expr={lipeExpr} look={-0.8} gesto="segura" tilt={8} />
  <CamaFrente />
  <Pessoa f={f} x={PX} y={PAI_CHAO} h={ADU} {...PAI_PIJAMA} seed={4} expr={paiExpr} look={0.7} braco_e={0.3} braco_d={1.2} boca={boc} />
  <Bau x={PX} />
  <Fio f={f} a={peitoPai} b={peitoLipe} sag={260} dir={dir} />
  <Bateria f={f} x={peitoPai[0]} y={peitoPai[1]} s={ADU / 760 * 0.78} n={np} txt={false} />
  <Bateria f={f} x={peitoLipe[0]} y={peitoLipe[1]} s={KID / 760 * 0.78} n={nl} txt={false} />
</g>);
const s15 = (f) => {
  const er = wt(15, 'Era') - 3, se = wt(15, 'Sentado') - 3, fi = wt(15, 'fio') - 4;
  if (f < se) return (<>
    <Palco cam={[PX, 1300, zoom(f, 2.4), 2.0]} luz="noite_fab" flash={pulse(f, er, 5) * 0.5}>
      <CenaFio f={f} np={30} nl={40} dir={0} paiExpr="neutro" />
    </Palco>
    <Selo f={f} t="ERA O PAI" y={360} de={er + 2} size={76} cor="#e0583a" />
  </>);
  const k = easeOut(ramp(f, fi, fi + 18));
  return (<Palco cam={[lerp(1300, 1580, smooth(ramp(f, se, fi + 10))), lerp(1300, 1350, k), zoom(f - se, lerp(2.0, 1.45, smooth(ramp(f, se, fi + 10)))), 1.3]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <circle cx={1550} cy={1200} r={700} fill="url(#kLuzAmarela)" opacity={0.6 + 0.15 * Math.sin(f * 0.3)} />
    <Pessoa f={f} x={1860} y={1376} h={KID} {...LIPE_PIJAMA} seed={2} expr="desconfiado" look={-0.8} gesto="segura" tilt={8} />
    <CamaFrente />
    <Pessoa f={f} x={PX} y={PAI_CHAO} h={ADU} {...PAI_PIJAMA} seed={4} expr="sorriso" look={0.7} braco_e={0.3} braco_d={1.2} />
    <Bau x={PX} />
    <Fio f={f} a={peitoPai} b={peitoLipe} sag={260} dir={1} k={k} />
    <Bateria f={f} x={peitoPai[0]} y={peitoPai[1]} s={ADU / 760 * 0.78} n={30} txt={false} />
    <Bateria f={f} x={peitoLipe[0]} y={peitoLipe[1]} s={KID / 760 * 0.78} n={40} txt={false} />
  </Palco>);
};

// 16: A bateria do pai descia. Vinte. Dez. Cinco.
const s16 = (f) => {
  const vi = wt(16, 'Vinte') - 3, dz = wt(16, 'Dez') - 3, ci = wt(16, 'Cinco') - 3;
  const n = f < vi ? lerp(30, 20, ramp(f, 0, vi)) : f < dz ? lerp(20, 10, ramp(f, vi, dz)) : lerp(10, 5, ramp(f, dz, ci));
  const t = f >= ci ? 'CINCO' : f >= dz ? 'DEZ' : f >= vi ? 'VINTE' : null;
  const de = f >= ci ? ci : f >= dz ? dz : vi;
  return (<Palco cam={[peitoPai[0] + 100, peitoPai[1] - 200 + kick(f, de, 6), zoom(f, 2.0) * (1 + 0.1 * pulse(f, de, 10)), 1.7]} luz="noite_fab">
    <CenaFio f={f} np={n} nl={lerp(40, 60, ramp(f, 0, D(16)))} dir={1} paiExpr="neutro" />
    {t && <TextoPalco key={t} f={f} t={`${t}...`} x={peitoPai[0] + 100} y={peitoPai[1] - 520} de={de} size={80} rot={-6} cor="#ff4a3a" />}
  </Palco>);
};

// 17: E a do Lipe subia. O pai sussurrava: Amanhã ele tem prova. Precisa acordar cheio.
const s17 = (f) => {
  const su = wt(17, 'subia') - 4, am = wt(17, 'Amanha') - 3;
  if (f < am) return (<Palco cam={[peitoLipe[0] - 80, peitoLipe[1] - 120, zoom(f, 3.0) * (1 + 0.1 * pulse(f, su, 12)), 2.4]} luz="noite_fab">
    <CenaFio f={f} np={5} nl={lerp(60, 85, ramp(f, su, am))} dir={1} paiExpr="sorriso" />
    {f >= su && <TextoPalco f={f} t="SUBINDO..." x={peitoLipe[0] - 100} y={peitoLipe[1] - 330} de={su} size={80} rot={-6} cor="#4cd36a" />}
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, am), 1.0]} luz="noite_fab" desfoque={14}><Quarto luz="noite" f={f} /></Palco>
    <Close f={f} {...PAI_PIJAMA} expr="sorriso" look={0.5} s={0.9} boca={boca(17, f, 'Amanha', 'cheio') * 0.5} />
    <SobreClose f={f} s={0.9}><Bateria f={f} x={0} y={-250} s={0.9} n={4} pisca txt={false} /></SobreClose>
    <Balao f={f} t="AMANHÃ ELE TEM PROVA. PRECISA ACORDAR CHEIO." x={540} y={380} de={am} size={54} />
  </>);
};

// 18: O Lipe nunca acordava em cem por sorte. Acordava cheio porque o pai esvaziava a dele. Toda noite.
const s18 = (f) => {
  const so = wt(18, 'sorte') - 4, ac = wt(18, 'Acordava') - 3, es = wt(18, 'esvaziava') - 4, to = wt(18, 'Toda') - 3;
  if (f < ac) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="noite_fab" desfoque={14}><Quarto luz="noite" f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr="choque" look={-0.5} s={0.9} lagrima={(f / 40) % 1} />
    <SobreClose f={f} s={0.9}><Bateria f={f} x={0} y={-250} s={0.9} n={90} txt={false} brilho={0.5} /></SobreClose>
  </>);
  if (f < to) return (<Palco cam={[1550, 1300, zoom(f - ac, 1.7) * (1 + 0.08 * pulse(f, es, 12)), 1.45]} luz="noite_fab">
    <CenaFio f={f} np={lerp(5, 1, ramp(f, ac, to))} nl={95} dir={1} paiExpr="sorriso" />
  </Palco>);
  const n = Math.min(2, Math.floor((f - to) / 9));
  return (<>
    <Palco cam={[1550, 1300, zoom(f - to, 1.5 + 0.15 * n), 1.3 + 0.1 * n, (n - 1) * 3]} luz={['noite_fab', 'tarde', 'noite_fab'][n]}>
      <CenaFio f={f + n * 50} np={10 - n * 3} nl={90} dir={1} paiExpr="sorriso" />
    </Palco>
    <Selo f={f} t="TODA NOITE" y={360} de={to} size={76} cor="#4d79b3" rot={-4 + 3 * n} />
  </>);
};

// 19: O pai não chegava cansado de tudo. Chegava sem nada, porque deixava tudo com o filho.
const s19 = (f) => {
  const ca = wt(19, 'Chegava') - 3, de = wt(19, 'deixava') - 4, fi = wt(19, 'filho') - 4;
  if (f < ca) return (<Palco cam={[lerp(1600, 1400, ramp(f, 0, ca)), 1250, zoom(f, 1.4), 1.25]} luz="tarde">
    <Rua luz="tarde" f={f} />
    <Pessoa f={f} x={lerp(1750, 1350, ramp(f, 0, ca + 20))} y={1790} h={ADU} {...PAI} seed={4} expr="sorriso" look={-0.5} walk={0.35} flip tilt={5} />
    <NoPeito f={f} x={lerp(1750, 1350, ramp(f, 0, ca + 20))} y={1790} h={ADU} n={4} />
  </Palco>);
  return (<>
    <Palco cam={[1104, 1300, zoom(f - ca, 1.25) * (1 + 0.08 * pulse(f, fi, 12)), 1.1]} luz="tarde">
      <Quintal luz="tarde" f={f} />
      <Pessoa f={f} x={900} y={1780} h={ADU} {...PAI} seed={4} expr="sorriso" look={0.6} gesto="abraco" />
      <NoPeito f={f} x={900} y={1780} h={ADU} n={3} />
      <Pessoa f={f} x={1350} y={1790 - Math.abs(Math.sin(f * 0.3)) * 50} h={KID} {...LIPE} seed={2} expr="sorriso" look={-0.4} gesto="comemora" />
      <NoPeito f={f} x={1350} y={1790 - Math.abs(Math.sin(f * 0.3)) * 50} h={KID} n={100} />
      <Poeira f={f} x={1100} y={1350} de={de} r={300} n={18} />
    </Palco>
    <Selo f={f} t="TUDO PRO FILHO" y={360} de={de} size={66} cor="#e0583a" />
  </>);
};

// 20: No dia seguinte, o pai chegou em um por cento. E o Lipe estava esperando no sofá, com o fio na mão.
const s20 = (f) => {
  const um = wt(20, 'um') - 4, e = wt(20, 'E') - 3, fi = wt(20, 'fio') - 4;
  if (f < e) return (<Palco cam={[lerp(1750, 1500, ramp(f, 0, e)), 1150, zoom(f, 1.6) * (1 + 0.1 * pulse(f, um, 12)), 1.35]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <Porta x={1900} aberta={smooth(ramp(f, 0, 12))} />
    <Pessoa f={f} x={lerp(1900, 1600, ramp(f, 6, e + 10))} y={1730} h={ADU} {...PAI} seed={4} expr="preocupado" look={-0.6} walk={0.3} flip tilt={8} />
    <NoPeito f={f} x={lerp(1900, 1600, ramp(f, 6, e + 10))} y={1730} h={ADU} n={1} />
    {f >= um && <Pct f={f} t="1%" x={1400} y={650} de={um} size={140} cor="#ff4a3a" />}
  </Palco>);
  return (<Palco cam={[1000, 1150, zoom(f - e, 1.75) * (1 + 0.1 * pulse(f, fi, 12)), 1.5]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <Pessoa f={f} x={1000} y={SOFA_Y(KID)} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} braco_e={0.3} braco_d={1.4} />
    <SofaFrente />
    <NoPeito f={f} x={1000} y={SOFA_Y(KID)} h={KID} n={100} txt={false} />
    <g transform={`translate(${1000 + 170},${SOFA_Y(KID) - 600}) scale(${pop(f, fi)})`}>
      <path d="M0,0 Q120,80 60,240 Q20,320 120,400" stroke={INK} strokeWidth={20} fill="none" strokeLinecap="round" />
      <path d="M0,0 Q120,80 60,240 Q20,320 120,400" stroke="#4a4560" strokeWidth={9} fill="none" strokeLinecap="round" />
      <rect x={-20} y={-24} width={40} height={40} rx={6} fill="#2a2330" stroke={INK} strokeWidth={5} />
      <Brilho x={0} y={-50} r={30} />
    </g>
  </Palco>);
};

// 21: Pai, deixa eu te emprestar um pouco.
const s21 = (f) => (<>
  <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="tarde" desfoque={14}><Sala luz="tarde" f={f} /></Palco>
  <Close f={f} {...LIPE} expr="sorriso" look={0.5} s={0.85} dx={-70} lagrima={0.3} boca={boca(21, f, 'Pai', 'pouco')} />
  <BatClose f={f} n={100} pisca={false} />
  <Balao f={f} t="PAI, DEIXA EU TE EMPRESTAR UM POUCO." x={540} y={380} de={2} size={58} />
</>);

// 22: O pai riu. O Lipe riu também. E aconteceu uma coisa que ninguém sabia.
const s22 = (f) => {
  const r1 = wt(22, 'riu') - 4, r2 = wt(22, 'riu', 1) - 4, e = wt(22, 'E') - 3, sa = wt(22, 'sabia') - 4;
  const lx = 900, px = 1350, ly = SOFA_Y(KID), py = SOFA_Y(ADU);
  const cena = (z, cx, cy) => (<Palco cam={[cx, cy, z, z * 0.85]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <Pessoa f={f} x={px} y={py} h={ADU} {...PAI} seed={4} expr={f >= r1 ? 'sorriso' : 'choque'} look={-0.6} gesto={f >= r1 ? 'maos_peito' : 'segura'} flip
      boca={f >= r1 ? 0.5 + 0.5 * Math.abs(Math.sin(f * 0.5)) : 0} tilt={f >= r1 ? 5 * Math.sin(f * 0.5) : 0} />
    <Pessoa f={f} x={lx} y={ly} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} gesto={f >= r2 ? 'comemora' : 'segura'}
      boca={f >= r2 ? 0.5 + 0.5 * Math.abs(Math.sin(f * 0.5 + 1)) : 0} />
    <SofaFrente />
    <Fio f={f} a={[lx, ly - 330 * KID / 760]} b={[px, py - 330 * ADU / 760]} sag={120} dir={1} />
    <NoPeito f={f} x={px} y={py} h={ADU} n={lerp(1, 10, ramp(f, 0, D(22)))} txt={false} />
    <NoPeito f={f} x={lx} y={ly} h={KID} n={lerp(100, 92, ramp(f, 0, D(22)))} txt={false} />
    {f >= r1 && f < e && <TextoPalco f={f} t="HAHAHA!" x={1150} y={760} de={r1} size={100} rot={-6} cor="#ffd640" />}
    {f >= e && <Poeira f={f} x={1120} y={1050} de={e} r={420} n={26} />}
  </Palco>);
  if (f < e) return cena(zoom(f, 1.45), 1125, 1100);
  return cena(zoom(f - e, 1.9) * (1 + 0.08 * pulse(f, sa, 12)), 1120, 1050);
};

// 23: Quando os dois riam juntos, as duas baterias subiam ao mesmo tempo.
const s23 = (f) => {
  const ju = wt(23, 'juntos') - 4, su = wt(23, 'subiam') - 4;
  const t = easeOut(ramp(f, su - 6, su + 24));
  const lx = 900, px = 1350, ly = SOFA_Y(KID), py = SOFA_Y(ADU);
  return (<Palco cam={[1125, 1050, zoom(f, 1.4) * (1 + 0.1 * pulse(f, su, 12)), 1.25]} luz="tarde" flash={pulse(f, su, 5) * 0.3}>
    <Sala luz="tarde" f={f} />
    <Pessoa f={f} x={px} y={py} h={ADU} {...PAI} seed={4} expr="sorriso" look={-0.6} gesto={f >= su ? 'comemora' : 'maos_peito'} flip boca={0.5 + 0.5 * Math.abs(Math.sin(f * 0.5))} />
    <Pessoa f={f} x={lx} y={ly} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} gesto="comemora" boca={0.5 + 0.5 * Math.abs(Math.sin(f * 0.5 + 1))} />
    <SofaFrente />
    <Bateria f={f} x={px} y={py - 330 * ADU / 760} s={ADU / 760 * 0.95} n={lerp(10, 100, t)} />
    <Bateria f={f} x={lx} y={ly - 330 * KID / 760} s={KID / 760 * 0.95} n={lerp(92, 100, t)} />
    {f >= ju && <Poeira f={f} x={1120} y={1050} de={ju} r={520} n={30} />}
    {f >= su + 20 && <Confete f={f} x={1120} y={200} de={su + 20} n={70} larg={1300} seed="bat" />}
    {f >= su && <TextoPalco f={f} t="AS DUAS!" x={1120} y={600} de={su} size={110} rot={-6} cor="#4cd36a" />}
  </Palco>);
};

// 24: Naquela noite, eles andaram de bicicleta até a lua aparecer. E o pai pedalava na frente.
const Lua = ({f, k = 1}) => (<g opacity={k}><circle cx={1700} cy={420} r={170} fill="#fff6c8" stroke={INK} strokeWidth={8} />
  <circle cx={1650} cy={380} r={30} fill="#efe2a8" /><circle cx={1760} cy={470} r={22} fill="#efe2a8" /><circle cx={1700} cy={420} r={420} fill="url(#kLuzAmarela)" /></g>);
const Ciclista = ({f, x, y, h, cores, cor, n, s, look = 0.6}) => (<g>
  <Pessoa f={f} x={x} y={y - 70 * s} h={h} {...cores} seed={h === KID ? 2 : 4} expr="sorriso" look={look} gesto="segura" />
  <Bicicleta f={f} x={x} y={y} s={s} cor={cor} gira={1} />
  <NoPeito f={f} x={x} y={y - 70 * s} h={h} n={n} txt={false} />
</g>);
const s24 = (f) => {
  const lu = wt(24, 'lua') - 4, e = wt(24, 'E') - 3, fr = wt(24, 'frente') - 4;
  if (f < e) return (<Palco cam={[lerp(1050, 1150, smooth(ramp(f, 0, e))), lerp(1300, 1100, smooth(ramp(f, lu - 10, e))), zoom(f, 1.25), 1.1]} luz="noite_fab">
    <Rua luz="noite" f={f} scroll={f * 14} estrelas />
    <Lua f={f} k={ramp(f, lu, lu + 12)} />
    <Ciclista f={f} x={1350} y={1800} h={ADU} cores={PAI} cor="#4d79b3" n={100} s={1.0} />
    <Ciclista f={f} x={800} y={1810} h={KID} cores={LIPE} cor="#e0463a" n={100} s={0.75} />
  </Palco>);
  return (<Palco cam={[1350, 1250, zoom(f - e, 1.8) * (1 + 0.08 * pulse(f, fr, 12)), 1.5]} luz="noite_fab">
    <Rua luz="noite" f={f} scroll={f * 14} estrelas />
    <Lua f={f} />
    <Ciclista f={f} x={1450} y={1800} h={ADU} cores={PAI} cor="#4d79b3" n={100} s={1.0} />
    <Ciclista f={f} x={950} y={1810} h={KID} cores={LIPE} cor="#e0463a" n={100} s={0.75} />
    {f >= fr && <TextoPalco f={f} t="IUHUU!" x={1450} y={720} de={fr} size={100} rot={-6} cor="#ffd640" />}
  </Palco>);
};

// 25: Tem pai que chega sem bateria porque deixou a dele com você. Hoje, carrega ele.
const s25 = (f) => (<>
  <Palco cam={[1104, 1200, 1.3 * (1 + 0.0015 * f), 1.0 + 0.0015 * f]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <Pessoa f={f} x={1250} y={SOFA_Y(ADU)} h={ADU} {...PAI} seed={4} expr="sorriso" look={-0.6} gesto="abraco" flip />
    <Pessoa f={f} x={900} y={SOFA_Y(KID)} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} gesto="abraco" />
    <SofaFrente />
    <NoPeito f={f} x={1250} y={SOFA_Y(ADU)} h={ADU} n={100} txt={false} />
    <NoPeito f={f} x={900} y={SOFA_Y(KID)} h={KID} n={100} txt={false} />
  </Palco>
  <Moral f={f} de={4} size={70} linhas={['TEM PAI QUE CHEGA', 'SEM *BATERIA* PORQUE', 'DEIXOU A DELE COM VOCÊ.', 'HOJE, *CARREGA* ELE.']} />
</>);

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24, s25];
