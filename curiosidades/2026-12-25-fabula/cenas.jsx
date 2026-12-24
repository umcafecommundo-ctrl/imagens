// Fábula "A piada do vô" (25/12/2026, Natal) — original, com as MUDANÇAS DE 05/12.
// Nesta cidade, quem não ri fica cinza. O vô Tonico conta piada ruim de propósito: "reclamar junto também é rir".
import React from 'react';
import {Palco, Pessoa, Close, Cabeca, Texto, Selo, Moral, Balao, Sala, SofaFrente, Cozinha, Quarto, Rua, Quintal, Cachorro,
  Brilho, Poeira, Pufe, Confete, TextoPalco, LIPE, LIPE_PIJAMA, MAE, PAI, GENTE, KID, ADU, INK, mul,
  wt, boca, dur, lerp, ramp, smooth, easeOut, kick, pulse, camClose} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const Tela = ({children}) => (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>{children}</svg>);
const At = ({x, y, s = 1, rot = 0, children}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>{children}</g>;
/** deixa tudo dentro cinza (k 0..1) */
const Cinza = ({k = 1, children}) => (<div style={{position: 'absolute', inset: 0, filter: `grayscale(${Math.max(0, Math.min(1, k))})`}}>{children}</div>);

// ---------------------------------------------------------------- cores que desbotam
const hx = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mixCinza = (c, k) => {
  if (typeof c !== 'string' || c[0] !== '#' || c.length !== 7 || k <= 0) return c;
  const [r, g, b] = hx(c), l = 0.3 * r + 0.59 * g + 0.11 * b, m = (v) => Math.round(v + (l - v) * Math.min(1, k)).toString(16).padStart(2, '0');
  return `#${m(r)}${m(g)}${m(b)}`;
};
const desbota = (c, k) => ({...c, pele: mixCinza(c.pele || '#f3c9a2', k), cabelo: mixCinza(c.cabelo || '#5b3a1e', k), roupa: mixCinza(c.roupa || '#f4b63f', k), calca: mixCinza(c.calca || '#3e6fb8', k)});

const AVO = {pele: '#efc6a0', cabelo: '#e4e1da', penteado: 'careca', roupa: '#e0463a', calca: '#3e6fb8', velho: true, oculos: true, barba: true};
const DAVI = {pele: '#b57a52', cabelo: '#241a14', penteado: 'curto', roupa: '#3aa0b0', calca: '#5a3a30'};
const TIA = GENTE[1];

const Lipe = ({k = 0, ...p}) => <Pessoa h={KID} seed={2} {...desbota(LIPE, k)} {...p} />;
const Vo = ({k = 0, ...p}) => <Pessoa h={ADU} seed={17} {...desbota(AVO, k)} {...p} />;
const Davi = ({k = 0, ...p}) => <Pessoa h={KID} seed={5} {...desbota(DAVI, k)} {...p} />;
const Mae = ({k = 0, ...p}) => <Pessoa h={ADU} seed={8} {...desbota(MAE, k)} {...p} />;
const Pai = ({k = 0, ...p}) => <Pessoa h={ADU} seed={9} {...desbota(PAI, k)} {...p} />;
const Tia = ({k = 0, ...p}) => <Pessoa h={ADU} seed={12} {...desbota(TIA, k)} {...p} />;
const CloseLipe = ({k = 0, ...p}) => <Close {...desbota(LIPE, k)} s={0.86} {...p} />;
const CloseVo = ({k = 0, ...p}) => <Close {...desbota(AVO, k)} seed={17} s={0.86} {...p} />;
const Desf = ({f, de = 0, luz = 'vivo', children, z0 = 1.2}) => (<Palco cam={[1104, 1150, camClose(f, z0, 1.0, de), 1.0]} luz={luz} desfoque={14}>{children}</Palco>);

// ---------------------------------------------------------------- objetos
const Colher = ({x, y, s = 1, rot = -30}) => (<At x={x} y={y} s={s} rot={rot}><rect x={-12} y={-20} width={24} height={200} rx={12} fill="#c9ced8" stroke={INK} strokeWidth={6} />
  <ellipse cx={0} cy={-70} rx={46} ry={66} fill="#dde2ea" stroke={INK} strokeWidth={7} /><ellipse cx={-12} cy={-86} rx={12} ry={22} fill="#fff" /></At>);
/** travessa de pavê (camadas) */
const Pave = ({x, y, s = 1}) => (<At x={x} y={y} s={s}>
  <path d="M-170,-150 L170,-150 L150,0 L-150,0 Z" fill="#e9f4fb" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  {[['#f3d36b', -140, -110], ['#7a4a24', -110, -80], ['#fff1c9', -80, -50], ['#7a4a24', -50, -28], ['#f3d36b', -28, -6]].map(([c, a, b], i) => <rect key={i} x={-158 + (i * 2)} y={a} width={316 - i * 4} height={b - a} fill={c} />)}
  <path d="M-170,-150 L170,-150 L150,0 L-150,0 Z" fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  {[-100, -30, 40, 110].map((dx) => <circle key={dx} cx={dx} cy={-160} r={20} fill="#e0322a" stroke={INK} strokeWidth={5} />)}</At>);
const Peru = ({x, y, s = 1}) => (<At x={x} y={y} s={s}><ellipse cx={0} cy={-10} rx={210} ry={40} fill="#fff" stroke={INK} strokeWidth={7} />
  <path d="M-150,-20 Q-160,-170 0,-180 Q160,-170 150,-20 Z" fill="#c9782f" stroke={INK} strokeWidth={8} />
  <path d="M120,-60 L210,-120 M-120,-60 L-210,-120" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M120,-60 L210,-120 M-120,-60 L-210,-120" stroke="#e8b06a" strokeWidth={14} strokeLinecap="round" />
  <circle cx={215} cy={-125} r={20} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={-215} cy={-125} r={20} fill="#fff" stroke={INK} strokeWidth={5} />
  <path d="M-70,-130 Q-40,-150 -10,-140" stroke="#f0b070" strokeWidth={12} fill="none" strokeLinecap="round" /></At>);
/** mesa comprida da ceia (desenhe DEPOIS de quem senta atrás: adultos pés 1640, crianças pés 1560) */
const MesaCeia = ({f = 0, pave = true}) => (<g>
  <rect x={200} y={1300} width={1808} height={60} rx={14} fill="#fff6e2" stroke={INK} strokeWidth={9} />
  <path d="M220,1360 L1988,1360 L1988,1850 L220,1850 Z" fill="#c0453a" stroke={INK} strokeWidth={9} />
  {Array.from({length: 9}, (_, i) => <path key={i} d={`M${300 + i * 190},1360 l0,490`} stroke="#a8352c" strokeWidth={14} />)}
  
  <Peru x={760} y={1310} s={0.8} />{pave && <Pave x={1450} y={1310} s={0.8} />}
  {[520, 1720].map((x) => <g key={x}><rect x={x - 14} y={1180} width={28} height={110} fill="#fff6e2" stroke={INK} strokeWidth={6} /><path d={`M${x},${1180} q-18,-30 0,-60 q18,30 0,60`} fill={Math.sin(f * 0.4 + x) > 0 ? '#ffd640' : '#ffb03a'} stroke={INK} strokeWidth={4} /></g>)}
</g>);
const CORES_P = ['#e0463a', '#4d79b3', '#5aa36f', '#9b6bb5', '#f4b63f', '#e06a95'];
const Arvore = ({x, y, s = 1, f = 0}) => (<At x={x} y={y} s={s}>
  <rect x={-40} y={-120} width={80} height={120} fill="#7e5430" stroke={INK} strokeWidth={8} />
  {[300, 240, 180].map((w, i) => <polygon key={i} points={`${-w},${-120 - i * 150} ${w},${-120 - i * 150} 0,${-120 - i * 150 - 330}`} fill={['#2f8a4a', '#36a058', '#3fb563'][i]} stroke={INK} strokeWidth={9} strokeLinejoin="round" />)}
  {Array.from({length: 14}, (_, i) => { const t = i / 14, yy = -160 - t * 560, xx = (i % 2 ? 1 : -1) * (230 - t * 200) * ((i * 37 % 10) / 10 + 0.2);
    return <circle key={i} cx={xx} cy={yy} r={18} fill={Math.sin(f * 0.25 + i) > 0 ? CORES_P[i % 6] : mul(CORES_P[i % 6], 0.6)} stroke={INK} strokeWidth={5} />; })}
  <polygon points="0,-800 22,-750 75,-748 33,-718 48,-668 0,-698 -48,-668 -33,-718 -75,-748 -22,-750" fill="#ffd640" stroke={INK} strokeWidth={7} /></At>);
const Poste = ({x, y, s = 1}) => (<At x={x} y={y} s={s}><rect x={-22} y={-1100} width={44} height={1100} fill="#8a8f99" stroke={INK} strokeWidth={8} />
  <path d="M0,-1100 Q0,-1180 120,-1180 L150,-1180" fill="none" stroke={INK} strokeWidth={22} /><path d="M0,-1100 Q0,-1180 120,-1180 L150,-1180" fill="none" stroke="#8a8f99" strokeWidth={10} />
  <path d="M110,-1180 L190,-1180 L210,-1130 L90,-1130 Z" fill="#c9ced8" stroke={INK} strokeWidth={7} /></At>);
const Cadeira = ({x, y, s = 1}) => (<At x={x} y={y} s={s}><rect x={-120} y={-560} width={30} height={560} fill="#8a5a32" stroke={INK} strokeWidth={7} />
  <rect x={90} y={-280} width={30} height={280} fill="#8a5a32" stroke={INK} strokeWidth={7} /><rect x={-120} y={-300} width={240} height={40} rx={8} fill="#a8723f" stroke={INK} strokeWidth={8} />
  <rect x={-120} y={-560} width={60} height={30} fill="#a8723f" stroke={INK} strokeWidth={6} /></At>);
/** risadas coloridas saindo (círculos de cor) */
const Cores = ({f, x, y, de = 0, r = 300, n = 16}) => (f < de ? null : <g>{Array.from({length: n}, (_, i) => {
  const t = easeOut(ramp(f, de, de + 22)), a = i * 2.4, rr = r * t * (0.6 + 0.4 * ((i * 7) % 5) / 4);
  return <circle key={i} cx={x + Math.cos(a) * rr} cy={y + Math.sin(a) * rr} r={(26 + (i % 3) * 10) * (1 - 0.5 * t)} fill={CORES_P[i % 6]} stroke={INK} strokeWidth={5} opacity={1 - 0.7 * ramp(f, de + 20, de + 40)} />; })}</g>);
const HAHA = ({f, x, y, de, t = 'HA HA!', size = 80, rot = -6}) => <TextoPalco f={f} t={t} x={x} y={y} de={de} size={size} rot={rot} cor="#ffd640" />;

// ---------------------------------------------------------------- caderninho (na TELA, 1080x1920)
const LinhaCad = ({y, t, nota = null, f, de = 0, cor = '#2b3a66', size = 46, x = 150, notaCor = '#e0322a'}) => (f < de ? null : <g opacity={ramp(f, de, de + 5)}>
  <text x={x} y={y} fontFamily="Comic" fontWeight="bold" fontSize={size} fill={cor}>{t}</text>
  {nota !== null && <g transform={`translate(880,${y - 14}) scale(${easeOut(ramp(f, de, de + 6))})`}><circle r={52} fill="none" stroke={notaCor} strokeWidth={7} />
    <text y={18} textAnchor="middle" fontFamily="Anton" fontSize={56} fill={notaCor}>{nota}</text></g>}</g>);
const Caderno = ({f, y0 = 300, h = 1060, rot = -2, children, titulo = 'PIADAS DO VÔ'}) => (<g transform={`rotate(${rot} 540 ${y0 + h / 2})`}>
  <rect x={70} y={y0 + 16} width={940} height={h} rx={24} fill={INK} />
  <rect x={60} y={y0} width={940} height={h} rx={24} fill="#fffaf0" stroke={INK} strokeWidth={9} />
  {Array.from({length: Math.floor((h - 160) / 90)}, (_, i) => <line key={i} x1={90} y1={y0 + 200 + i * 90} x2={970} y2={y0 + 200 + i * 90} stroke="#9fc8ec" strokeWidth={4} />)}
  <line x1={140} y1={y0 + 10} x2={140} y2={y0 + h - 10} stroke="#f08a8a" strokeWidth={5} />
  {Array.from({length: 9}, (_, i) => <circle key={i} cx={60} cy={y0 + 70 + i * (h - 140) / 8} r={16} fill="#d9d4c8" stroke={INK} strokeWidth={5} />)}
  {titulo && <text x={540} y={y0 + 130} textAnchor="middle" fontFamily="Anton" fontSize={70} fill="#e0322a">{titulo}</text>}
  {children}</g>);
const CadernoPalco = ({x, y, s = 1, rot = 0, aberto = true}) => (<At x={x} y={y} s={s} rot={rot}>
  {aberto ? <><rect x={-200} y={-140} width={400} height={280} rx={14} fill="#fffaf0" stroke={INK} strokeWidth={8} /><line x1={0} y1={-140} x2={0} y2={140} stroke={INK} strokeWidth={6} />
    {[-80, -30, 20, 70].map((yy) => <g key={yy}><line x1={-170} y1={yy} x2={-30} y2={yy} stroke="#4a4a78" strokeWidth={6} /><line x1={30} y1={yy} x2={150} y2={yy} stroke="#4a4a78" strokeWidth={6} /></g>)}</>
    : <><rect x={-130} y={-170} width={260} height={340} rx={14} fill="#e0463a" stroke={INK} strokeWidth={8} /><rect x={-80} y={-110} width={160} height={70} fill="#fff6e2" stroke={INK} strokeWidth={5} />
      <text x={0} y={-62} textAnchor="middle" fontFamily="Anton" fontSize={40} fill={INK}>PIADAS</text></>}</At>);
const Coracao = ({x, y, s = 1, cor = '#e0322a'}) => <path transform={`translate(${x},${y}) scale(${s})`} d="M0,30 C-60,-10 -50,-60 -15,-55 C0,-52 0,-40 0,-35 C0,-40 0,-52 15,-55 C50,-60 60,-10 0,30 Z" fill={cor} stroke={INK} strokeWidth={5} />;
const Estrelinha = ({x, y, s = 1}) => <polygon transform={`translate(${x},${y}) scale(${s})`} points="0,-40 11,-13 40,-12 17,6 25,35 0,18 -25,35 -17,6 -40,-12 -11,-13" fill="#ffd640" stroke={INK} strokeWidth={5} />;

// ---------------------------------------------------------------- família na mesa
/** família atrás da mesa da ceia. kc = cinza de cada um {lipe, mae, pai, tia, davi, vo}; ex = expressões; voDePe */
const Familia = ({f, kc = {}, ex = {}, ge = {}, voY = 1640, voDePe = false, lipeDePe = false, lipeY = null, bocaVo = 0, bocaLipe = 0, lipeX = 1380, lk = {}}) => (<g>
  <Tia f={f} x={560} y={1640} k={kc.tia || 0} expr={ex.tia || 'neutro'} gesto={ge.tia || 'segura'} look={lk.tia ?? 0.5} sombra={false} />
  <Mae f={f} x={820} y={1640} k={kc.mae || 0} expr={ex.mae || 'neutro'} gesto={ge.mae || 'segura'} look={lk.mae ?? 0.4} sombra={false} />
  <Vo f={f} x={1104} y={voDePe ? 1480 : voY} k={kc.vo || 0} expr={ex.vo || 'sorriso'} gesto={ge.vo || 'segura'} look={lk.vo ?? 0} boca={bocaVo} sombra={false} />
  <Lipe f={f} x={lipeX} y={lipeY ?? (lipeDePe ? 1480 : 1560)} k={kc.lipe || 0} expr={ex.lipe || 'neutro'} gesto={ge.lipe || 'segura'} look={lk.lipe ?? -0.4} boca={bocaLipe} sombra={false} />
  <Davi f={f} x={1580} y={1560} k={kc.davi || 0} expr={ex.davi || 'neutro'} gesto={ge.davi || 'segura'} look={lk.davi ?? -0.5} sombra={false} flip />
  <Pai f={f} x={1830} y={1640} k={kc.pai || 0} expr={ex.pai || 'neutro'} gesto={ge.pai || 'segura'} look={lk.pai ?? -0.5} sombra={false} flip />
</g>);
const todos = (k) => ({lipe: k, mae: k, pai: k, tia: k, davi: k, vo: k});

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, quem não ri fica cinza.
const s0 = (f) => {
  if (f < CAPA) return (<><Palco cam={[1104, 1150, 1.05 + 0.002 * f, 1.0, -2]} luz="vivo" desfoque={14}><Rua f={f} /></Palco>
    <CloseLipe f={f} k={0.85} expr="choque" look={0.3} s={0.8 + 0.0014 * f} shake={0.4} />
    <Texto f={f} linhas={['NESTA CIDADE,', 'QUEM NÃO *RI*', 'FICA *CINZA*']} y={110} size={110} stagger={0} de={-8} /></>);
  const k = easeOut(ramp(f, wt(0, 'cinza') - 10, wt(0, 'cinza') + 6));
  return (<Palco cam={[lerp(1000, 1150, smooth(ramp(f, CAPA, D(0)))), 1320, zoom(f - CAPA, 1.3), 1.15]} luz="vivo"><Rua f={f} />
    <Pessoa f={f} x={480} y={1800} h={ADU} {...GENTE[2]} seed={21} expr="sorriso" gesto="comemora" look={0.4} boca={0.6 * Math.abs(Math.sin(f * 0.4))} />
    <Pessoa f={f} x={1700} y={1800} h={ADU} {...GENTE[4]} seed={23} expr="sorriso" gesto="cintura" look={-0.4} flip boca={0.6 * Math.abs(Math.sin(f * 0.37))} />
    <HAHA f={f} x={560} y={700} de={CAPA + 4} />
    <Lipe f={f} x={1104} y={1810} k={k} expr={k < 0.5 ? 'curioso' : 'preocupado'} gesto="maos_peito" look={-0.3} /></Palco>);
};
// 1: E o Lipe tinha um problema: Todo Natal eu fico cinza de vergonha do meu vô! Ano passado, o cachorro achou que eu era um poste!
const s1 = (f) => {
  const to = wt(1, 'Todo') - 3, an = wt(1, 'Ano') - 3, B = boca(1, f, 'Todo', 'poste');
  if (f < to) return (<Palco cam={[1104, 1250, zoom(f, 1.6), 1.3]} luz="vivo"><Sala f={f} /><Arvore x={1700} y={1560} s={0.8} f={f} />
    <Lipe f={f} x={950} y={1810} k={0.9} expr="preocupado" gesto="ombros" look={0.4} /></Palco>);
  if (f < an) return (<><Desf f={f} de={to}><Sala f={f} /></Desf><CloseLipe f={f} k={lerp(0.4, 1, ramp(f, wt(1, 'cinza') - 4, wt(1, 'cinza') + 6))} expr={f < wt(1, 'vergonha') ? 'bravo' : 'preocupado'} look={0.2} boca={B} /></>);
  const ca = wt(1, 'cachorro') - 3;
  return (<Palco cam={[1150, 1350, zoom(f - an, 1.6), 1.35, kick(f, wt(1, 'poste'), 1.5)]} luz="vivo"><Rua f={f} /><Poste x={1450} y={1810} />
    <Lipe f={f} x={1180} y={1810} k={1} expr={f < wt(1, 'poste') - 2 ? 'desconfiado' : 'choque'} gesto="cintura" look={-0.7} boca={B} />
    <Cachorro f={f} x={f < ca ? 400 : lerp(400, 880, easeOut(ramp(f, ca, ca + 20)))} y={1815} h={280} andando={f < ca + 20} />
    <TextoPalco f={f} t="POSTE?" x={700} y={1300} de={wt(1, 'poste') - 2} size={90} rot={-8} /></Palco>);
};
// 2: Aqui, a risada pinta a gente. Quem ri fica colorido. Quem vive sério vai desbotando.
const s2 = (f) => {
  const q1 = wt(2, 'Quem') - 3, q2 = wt(2, 'Quem', 1) - 3;
  if (f < q1) { const k = 1 - easeOut(ramp(f, wt(2, 'risada') - 4, wt(2, 'pinta') + 8));
    return (<Palco cam={[1104, 1250, zoom(f, 1.5), 1.25]} luz="vivo"><Rua f={f} />
      <Pessoa f={f} x={850} y={1800} h={ADU} {...desbota(GENTE[0], k)} seed={31} expr="sorriso" gesto="cabeca" look={0.5} boca={0.6 * Math.abs(Math.sin(f * 0.5))} />
      <Pessoa f={f} x={1360} y={1800} h={ADU} {...desbota(GENTE[3], k)} seed={32} expr="sorriso" gesto="comemora" look={-0.5} flip boca={0.6 * Math.abs(Math.sin(f * 0.45))} />
      <Cores f={f} x={1104} y={1000} de={wt(2, 'pinta') - 3} r={420} /><HAHA f={f} x={1104} y={720} de={wt(2, 'risada')} /></Palco>); }
  if (f < q2) return (<Palco cam={[1104, 1300, zoom(f - q1, 1.7), 1.4]} luz="vivo"><Quintal f={f} />
    <Pessoa f={f} x={1104} y={1810 - Math.abs(Math.sin(f * 0.3)) * 60} h={KID} {...GENTE[4]} seed={34} expr="sorriso" gesto="comemora" look={0} boca={0.5} />
    <Cores f={f} x={1104} y={1300} de={q1 + 4} r={380} /><Brilho x={900} y={1050} r={40} /><Brilho x={1320} y={980} r={34} /></Palco>);
  const k = easeOut(ramp(f, q2, D(2)));
  return (<Palco cam={[lerp(900, 1250, smooth(ramp(f, q2, D(2)))), 1300, zoom(f - q2, 1.5), 1.3]} luz="vivo"><Rua f={f} scroll={f * 3} />
    <Pessoa f={f} x={lerp(800, 1300, ramp(f, q2, D(2)))} y={1800} h={ADU} {...desbota({...GENTE[2], roupa: '#4d79b3'}, k)} seed={35} expr="neutro" gesto="segura" look={0.6} walk={0.5} />
    <rect x={lerp(800, 1300, ramp(f, q2, D(2))) + 60} y={1350} width={150} height={110} rx={10} fill={mixCinza('#7e5430', k)} stroke={INK} strokeWidth={7} /></Palco>);
};
// 3: E o vô Tonico era a pessoa mais colorida da cidade. Por causa das piadas.
const s3 = (f) => {
  const po = wt(3, 'Por') - 3;
  if (f < po) return (<Palco cam={[1104, 1200, zoom(f, 1.35), 1.2]} luz="vivo"><Sala f={f} /><Arvore x={1800} y={1560} s={0.8} f={f} />
    <Vo f={f} x={1104} y={1800} expr="sorriso" gesto="acena" look={0.2} /><Cores f={f} x={1104} y={1150} de={wt(3, 'colorida') - 4} r={520} n={20} />
    <Brilho x={820} y={900} r={40 + 8 * Math.sin(f * 0.3)} /><Brilho x={1390} y={860} r={36} /><Selo f={f} t="VÔ TONICO" y={330} de={wt(3, 'Tonico') - 2} size={84} cor="#e0463a" /></Palco>);
  return (<><Desf f={f} de={po}><Sala f={f} /></Desf><CloseVo f={f} expr="sorriso" look={-0.3} /><Tela><Brilho x={250} y={560} r={36} /><Brilho x={840} y={520} r={30} /></Tela></>);
};
// 4: Piadas horríveis. Ele contava até pro cachorro. E o cachorro ia embora.
const s4 = (f) => {
  const ee = wt(4, 'E') - 3;
  if (f < ee) return (<Palco cam={[1250, 1350, zoom(f, 1.6), 1.35]} luz="vivo"><Quintal f={f} />
    <Vo f={f} x={1000} y={1800} expr="sorriso" gesto="aponta" look={0.7} boca={boca(4, f, 'Ele', 'cachorro')} /><Cachorro f={f} x={1550} y={1810} h={300} flip />
    <TextoPalco f={f} t="HORRÍVEIS!" x={1250} y={760} de={wt(4, 'horriveis') - 6} size={90} cor="#e0463a" /></Palco>);
  return (<Palco cam={[1250, 1350, zoom(f - ee, 1.5), 1.3]} luz="vivo"><Quintal f={f} />
    <Vo f={f} x={1000} y={1800} expr="choque" gesto="ombros" look={0.8} /><Cachorro f={f} x={lerp(1550, 2300, easeOut(ramp(f, wt(4, 'embora') - 8, wt(4, 'embora') + 20)))} y={1810} h={300} andando />
    <Pufe f={f} x={1600} y={1700} de={wt(4, 'embora') - 4} r={140} /></Palco>);
};
// 5: A favorita era a do Natal. Ele levantava com a colher: É pavê ou pa comê? E a família inteira: Ah, não, vô!
const s5 = (f) => {
  const el = wt(5, 'Ele') - 3, ea = wt(5, 'E', 1) - 3;
  if (f < el) return (<Palco cam={[1104, 1150, zoom(f, 1.15), 1.05]} luz="noite_fab"><Sala luz="noite" f={f} /><Arvore x={1950} y={1560} s={0.7} f={f} />
    <Familia f={f} ex={{tia: 'sorriso', mae: 'sorriso', pai: 'sorriso', lipe: 'sorriso', davi: 'neutro'}} /><MesaCeia f={f} />
    <Selo f={f} t="A FAVORITA" y={330} de={3} size={84} cor="#2f8a4a" /></Palco>);
  if (f < ea) return (<><Palco cam={[1104, 1050, zoom(f - el, 1.8), 1.5]} luz="noite_fab"><Sala luz="noite" f={f} />
    <Familia f={f} voDePe ex={{vo: 'sorriso', mae: 'desconfiado', tia: 'desconfiado'}} ge={{vo: 'up'}} bocaVo={boca(5, f, 'E', 'come')} /><MesaCeia f={f} />
    <Colher x={1290} y={860} s={1.3} rot={-20 + 10 * Math.sin(f * 0.3)} /></Palco>
    <Balao f={f} t="É PAVÊ OU PA COMÊ?" x={540} y={330} de={wt(5, 'pave') - 6} size={66} /></>);
  return (<Palco cam={[1104, 1150, zoom(f - ea, 1.2), 1.1, kick(f, wt(5, 'nao') - 2, 1.5)]} luz="noite_fab"><Sala luz="noite" f={f} />
    <Familia f={f} voDePe ex={{tia: 'desconfiado', mae: 'desconfiado', pai: 'desconfiado', lipe: 'desconfiado', davi: 'sorriso', vo: 'sorriso'}}
      ge={{tia: 'cabeca', mae: 'cabeca', pai: 'cabeca', lipe: 'cabeca', davi: 'comemora', vo: 'comemora'}} /><MesaCeia f={f} />
    <Cores f={f} x={1104} y={1050} de={wt(5, 'nao') - 2} r={700} n={24} /><TextoPalco f={f} t="AH, NÃO, VÔ!" x={1104} y={480} de={wt(5, 'Ah') - 2} size={110} cor="#ffd640" /></Palco>);
};
// 6: Esse ano, o Davi, melhor amigo do Lipe, vinha pra ceia. E o Lipe morria de medo da piada.
const s6 = (f) => {
  const ee = wt(6, 'E') - 3;
  if (f < ee) return (<Palco cam={[1104, 1300, zoom(f, 1.45), 1.25]} luz="vivo"><Rua f={f} />
    <Davi f={f} x={lerp(1700, 1350, easeOut(ramp(f, 0, 30)))} y={1810} expr="sorriso" gesto="acena" look={-0.7} flip walk={f < 30 ? 0.6 : 0} />
    <Lipe f={f} x={900} y={1810} expr="sorriso" gesto="acena" look={0.7} /><Selo f={f} t="DAVI, O MELHOR AMIGO" y={330} de={wt(6, 'Davi') - 2} size={70} cor="#3aa0b0" /></Palco>);
  return (<><Desf f={f} de={ee}><Rua f={f} /></Desf><CloseLipe f={f} k={0.3 + 0.4 * ramp(f, wt(6, 'medo') - 4, wt(6, 'medo') + 8)} expr="medo" look={0.4} shake={0.3} /></>);
};
// 7: Vô, promete que hoje não tem piada? O vô fez cara de ofendido: Eu? Piada? Nunca!
const s7 = (f) => {
  const of = wt(7, 'O') - 3, nu = wt(7, 'Nunca') - 2;
  if (f < of) return (<Palco cam={[1104, 1250, zoom(f, 1.6), 1.35]} luz="vivo"><Sala f={f} /><Arvore x={1900} y={1560} s={0.75} f={f} />
    <Lipe f={f} x={850} y={1810} expr="preocupado" gesto="maos_peito" look={0.7} boca={boca(7, f, 'Vo', 'piada')} /><Vo f={f} x={1350} y={1800} expr="curioso" gesto="segura" look={-0.6} flip /></Palco>);
  if (f < nu) return (<><Desf f={f} de={of}><Sala f={f} /></Desf><CloseVo f={f} expr="desconfiado" look={0.3 * Math.sin(f * 0.15)} boca={boca(7, f, 'Eu', 'Nunca')} /></>);
  return (<Palco cam={[1250, 1200, zoom(f - nu, 1.45), 1.25]} luz="vivo"><Sala f={f} />
    <g transform="translate(1250,0) scale(-1,1) translate(-1250,0)"><Vo f={f} x={1250} y={1800} expr="sorriso" gesto="maos_peito" look={0} /></g>
    <Colher x={1110} y={1420} s={1.1} rot={-18} /><Brilho x={1080} y={1300} r={36 + 8 * Math.sin(f * 0.4)} />
    <Lipe f={f} x={700} y={1810} expr="desconfiado" gesto="cintura" look={0.7} /><TextoPalco f={f} t="NUNCA!" x={1500} y={700} de={nu} size={100} /></Palco>);
};
// 8: Mas, no quarto do vô, o Lipe achou um caderninho de piadas. Com uma nota do lado de cada uma.
const s8 = (f) => {
  const co = wt(8, 'Com') - 3;
  if (f < co) return (<Palco cam={[1250, 1300, zoom(f, 1.5), 1.3]} luz="vivo"><Quarto luz="dia" f={f} estrelas={false} />
    <rect x={1400} y={1300} width={600} height={260} fill="#8a5a32" stroke={INK} strokeWidth={9} /><rect x={1420} y={1320} width={560} height={100} fill="#a8723f" stroke={INK} strokeWidth={6} />
    <Lipe f={f} x={1250} y={1810} expr={f < wt(8, 'caderninho') - 3 ? 'curioso' : 'choque'} gesto="segura" look={0.5} />
    <CadernoPalco x={1250} y={1250 - 60 * easeOut(ramp(f, wt(8, 'caderninho') - 6, wt(8, 'caderninho') + 6))} s={0.6} aberto={false} rot={-8} />
    <Brilho x={1340} y={1080} r={36} /></Palco>);
  return (<><Palco cam={[1104, 1200, zoom(f - co, 1.2), 1.1]} luz="vivo" desfoque={14}><Quarto luz="dia" f={f} estrelas={false} /></Palco>
    <Tela><Caderno f={f}>
      <LinhaCad f={f} y={560} t="O pato e o sapato" nota="2" de={co + 2} />
      <LinhaCad f={f} y={740} t="O ovo que fugiu" nota="9" de={co + 10} />
      <LinhaCad f={f} y={920} t="A vaca e o vácuo" nota="10" de={co + 18} />
    </Caderno></Tela></>);
};
// 9: As boas tinham nota dois. As piores tinham nota dez. E a do pavê tinha três estrelas e um coração.
const s9 = (f) => {
  const ea = wt(9, 'E') - 3;
  if (f < ea) return (<><Palco cam={[1104, 1200, zoom(f, 1.2), 1.1]} luz="vivo" desfoque={14}><Quarto luz="dia" f={f} estrelas={false} /></Palco>
    <Tela><Caderno f={f} rot={1}>
      <LinhaCad f={f} y={560} t="Piada boa" nota="2" de={wt(9, 'dois') - 4} notaCor="#4d79b3" />
      <LinhaCad f={f} y={740} t="Piada boa" nota="2" de={wt(9, 'dois') + 2} notaCor="#4d79b3" />
      <LinhaCad f={f} y={920} t="Piada péssima" nota="10" de={wt(9, 'dez') - 4} />
      <LinhaCad f={f} y={1100} t="Piada horrível" nota="10" de={wt(9, 'dez') + 2} />
    </Caderno></Tela></>);
  return (<><Palco cam={[1104, 1200, zoom(f, 1.3), 1.2]} luz="vivo" desfoque={14}><Quarto luz="dia" f={f} estrelas={false} /></Palco>
    <Tela><g transform={`translate(540,800) scale(${1 + 0.25 * easeOut(ramp(f, ea, ea + 15))}) translate(-540,-800)`}><Caderno f={f} rot={-1} titulo={null} y0={420} h={760}>
      <text x={540} y={700} textAnchor="middle" fontFamily="Comic" fontWeight="bold" fontSize={64} fill="#2b3a66">É pavê ou pa comê?</text>
      {[0, 1, 2].map((i) => <g key={i} opacity={ramp(f, wt(9, 'estrelas') - 6 + i * 4, wt(9, 'estrelas') + i * 4)}><Estrelinha x={380 + i * 110} y={850} s={1.4} /></g>)}
      {f >= wt(9, 'coracao') - 3 && <Coracao x={760} y={850} s={1.6 + 0.15 * Math.sin(f * 0.4)} />}
    </Caderno></g></Tela></>);
};
// 10: O Lipe pensou: Meu vô sabe que é ruim. E conta de propósito!
const s10 = (f) => (<><Desf f={f}><Quarto luz="dia" f={f} estrelas={false} /></Desf>
  <CloseLipe f={f} expr={f < wt(10, 'proposito') - 4 ? 'desconfiado' : 'choque'} look={0.5} boca={boca(10, f, 'Meu', 'proposito')} />
  <Tela><g transform={`translate(840,420) rotate(${8 + 4 * Math.sin(f * 0.2)})`}><rect x={-120} y={-150} width={240} height={300} rx={14} fill="#e0463a" stroke={INK} strokeWidth={8} />
    <rect x={-80} y={-100} width={160} height={60} fill="#fff6e2" stroke={INK} strokeWidth={5} /><text x={0} y={-58} textAnchor="middle" fontFamily="Anton" fontSize={38} fill={INK}>PIADAS</text></g></Tela></>);
// 11: Na ceia, a família chegou cinza. A mãe, do trabalho. O pai, do trânsito. A tia, da fila do mercado.
const Porta = ({x = 1500, aberta = true}) => (<g><rect x={x} y={700} width={420} height={860} fill={aberta ? '#3a2a40' : '#8a5a32'} stroke={INK} strokeWidth={10} />
  {!aberta && <circle cx={x + 360} cy={1150} r={20} fill="#e8b93c" stroke={INK} strokeWidth={6} />}</g>);
const s11 = (f) => {
  const am = wt(11, 'A', 1) - 3, op = wt(11, 'O') - 3, at = wt(11, 'A', 2) - 3;
  if (f < am) return (<Palco cam={[1250, 1200, zoom(f, 1.2), 1.1]} luz="noite_fab"><Sala luz="noite" f={f} /><Porta x={1500} /><Arvore x={420} y={1560} s={0.85} f={f} />
    <Vo f={f} x={950} y={1800} expr="sorriso" gesto="acena" look={0.7} />
    {[0, 1, 2].map((i) => <Pessoa key={i} f={f} x={1600 + i * 170} y={1800} h={ADU} {...desbota([MAE, PAI, TIA][i], 1)} seed={40 + i} expr="neutro" look={-0.6} flip walk={0.4} />)}</Palco>);
  if (f < op) return (<Palco cam={[1104, 1250, zoom(f - am, 1.6), 1.35]} luz="noite_fab"><Sala luz="noite" f={f} />
    <Mae f={f} x={1104} y={1800} k={1} expr="preocupado" gesto="segura" look={0.2} /><rect x={1180} y={1250} width={130} height={170} rx={14} fill="#888" stroke={INK} strokeWidth={7} />
    <Selo f={f} t="DO TRABALHO" y={330} de={am + 4} size={80} cor="#555" /></Palco>);
  if (f < at) return (<Palco cam={[1104, 1250, zoom(f - op, 1.6), 1.35, 1.5 * Math.sin(f * 0.6)]} luz="noite_fab"><Sala luz="noite" f={f} />
    <Pai f={f} x={1104} y={1800} k={1} expr="bravo" gesto="cabeca" look={-0.2} /><TextoPalco f={f} t="BI-BIII!" x={1104} y={700} de={op + 6} size={80} cor="#bbb" />
    <Selo f={f} t="DO TRÂNSITO" y={330} de={op + 4} size={80} cor="#555" /></Palco>);
  return (<Palco cam={[1104, 1250, zoom(f - at, 1.6), 1.35]} luz="noite_fab"><Sala luz="noite" f={f} />
    <Tia f={f} x={1104} y={1800} k={1} expr="preocupado" gesto="segura" look={0.3} />
    {[-130, 130].map((dx) => <g key={dx}><rect x={1104 + dx - 70} y={1380} width={140} height={160} rx={10} fill="#ccc" stroke={INK} strokeWidth={7} /><path d={`M${1104 + dx - 40},1380 q40,-70 80,0`} fill="none" stroke={INK} strokeWidth={8} /></g>)}
    <Selo f={f} t="DA FILA DO MERCADO" y={330} de={at + 4} size={74} cor="#555" /></Palco>);
};
// 12: Aí o vô levantou. Pegou a colher. E o Lipe ficou cinza antes mesmo da piada.
const s12 = (f) => {
  const pe = wt(12, 'Pegou') - 3, el = wt(12, 'E') - 3;
  const kc = {...todos(1), vo: 0, lipe: 0.5, davi: 0.3};
  if (f < pe) return (<Palco cam={[1104, 1150, zoom(f, 1.15), 1.05]} luz="noite_fab"><Sala luz="noite" f={f} /><Arvore x={1950} y={1560} s={0.7} f={f} />
    <Familia f={f} kc={kc} voY={lerp(1640, 1480, easeOut(ramp(f, wt(12, 'levantou') - 6, wt(12, 'levantou') + 8)))} ex={{vo: 'sorriso', lipe: 'curioso'}} ge={{vo: 'acena'}} /><MesaCeia f={f} /></Palco>);
  if (f < el) return (<Palco cam={[1104, 1000, zoom(f - pe, 2.0), 1.6]} luz="noite_fab"><Sala luz="noite" f={f} />
    <Familia f={f} kc={kc} voDePe ex={{vo: 'sorriso', lipe: 'preocupado'}} ge={{vo: 'up'}} /><MesaCeia f={f} />
    <Colher x={1290} y={860 - 60 * easeOut(ramp(f, pe, pe + 10))} s={1.3} rot={-20} /><Brilho x={1300} y={900} r={44 + 8 * Math.sin(f * 0.5)} /></Palco>);
  return (<><Desf f={f} de={el} luz="noite_fab"><Sala luz="noite" f={f} /></Desf>
    <CloseLipe f={f} k={lerp(0.5, 1, easeOut(ramp(f, wt(12, 'cinza') - 6, wt(12, 'cinza') + 6)))} expr="medo" look={-0.3} shake={0.3} /></>);
};
// 13: É pavê ou pa... Para, vô! Ninguém aguenta mais! Suas piadas são uma vergonha!
const s13 = (f) => {
  const pa = wt(13, 'Para') - 3, ni = wt(13, 'Ninguem') - 3, su = wt(13, 'Suas') - 3, B = boca(13, f, 'Para', 'vergonha');
  const kc = {...todos(1), vo: 0, lipe: 1, davi: 0.3};
  if (f < pa) return (<><Palco cam={[1104, 1050, zoom(f, 1.8), 1.5]} luz="noite_fab"><Sala luz="noite" f={f} />
    <Familia f={f} kc={kc} voDePe ex={{vo: 'sorriso'}} ge={{vo: 'up'}} bocaVo={boca(13, f, 'E', 'pa')} /><MesaCeia f={f} /><Colher x={1290} y={820} s={1.3} rot={-20 + 8 * Math.sin(f * 0.4)} /></Palco>
    <Balao f={f} t="É PAVÊ OU PA..." x={540} y={330} de={2} size={66} /></>);
  if (f < ni) return (<Palco cam={[1250, 1000, zoom(f - pa, 1.3), 1.15, kick(f, pa + 3, 2)]} luz="noite_fab"><Sala luz="noite" f={f} />
    <Familia f={f} kc={kc} voDePe lipeDePe ex={{vo: 'choque', lipe: 'bravo', mae: 'choque', pai: 'choque', tia: 'choque', davi: 'choque'}} ge={{vo: 'segura', lipe: 'punho'}} bocaLipe={B} lk={{lipe: -0.8}} /><MesaCeia f={f} />
    <TextoPalco f={f} t="PARA, VÔ!" x={1250} y={300} de={pa + 2} size={110} cor="#ffffff" /></Palco>);
  if (f < su) return (<Palco cam={[1350, 1050, zoom(f - ni, 2.0), 1.6]} luz="noite_fab"><Sala luz="noite" f={f} />
    <Familia f={f} kc={kc} voDePe lipeDePe ex={{vo: 'preocupado', lipe: 'bravo', davi: 'choque'}} ge={{vo: 'segura', lipe: 'aponta'}} bocaLipe={B} lk={{lipe: -0.9, vo: 0.6}} /><MesaCeia f={f} /></Palco>);
  return (<><Desf f={f} de={su} luz="noite_fab"><Sala luz="noite" f={f} /></Desf><CloseLipe f={f} k={1} expr="bravo" look={-0.3} boca={B} shake={0.6} /></>);
};
// 14: A mesa ficou em silêncio. O vô sentou devagar. E, pela primeira vez na vida, ficou cinza.
const s14 = (f) => {
  const os = wt(14, 'O') - 3, ep = wt(14, 'E') - 3;
  const kc = {...todos(1), vo: 0, lipe: 1, davi: 0.6};
  if (f < os) return (<Palco cam={[1104, 1150, zoom(f, 1.15), 1.05]} luz="noite_fab"><Sala luz="noite" f={f} />
    <Familia f={f} kc={kc} voDePe lipeDePe ex={{vo: 'preocupado', lipe: 'preocupado', mae: 'preocupado', pai: 'preocupado', tia: 'preocupado', davi: 'preocupado'}} ge={{vo: 'segura', lipe: 'segura'}} /><MesaCeia f={f} />
    <Selo f={f} t="SILÊNCIO" y={330} de={wt(14, 'silencio') - 3} size={84} cor="#555" /></Palco>);
  if (f < ep) return (<Palco cam={[1104, 1050, zoom(f - os, 1.9), 1.6]} luz="noite_fab"><Sala luz="noite" f={f} />
    <Familia f={f} kc={kc} lipeDePe voY={lerp(1480, 1640, easeOut(ramp(f, os, os + 50)))} ex={{vo: 'preocupado', lipe: 'preocupado'}} ge={{vo: 'segura'}} lk={{vo: 0.5}} /><MesaCeia f={f} /></Palco>);
  return (<><Desf f={f} de={ep} luz="noite_fab"><Sala luz="noite" f={f} /></Desf>
    <CloseVo f={f} k={easeOut(ramp(f, wt(14, 'cinza') - 10, wt(14, 'cinza') + 8))} expr="preocupado" look={0.3} lagrima={0.25 * ramp(f, wt(14, 'cinza'), wt(14, 'cinza') + 12)} /></>);
};
// 15: A ceia inteira foi desbotando. Até o pavê ficou cinza.
const s15 = (f) => {
  const at = wt(15, 'Ate') - 3;
  if (f < at) return (<Cinza k={easeOut(ramp(f, 0, at))}><Palco cam={[1104, 1150, zoom(f, 1.1), 1.0]} luz="noite_fab"><Sala luz="noite" f={f} /><Arvore x={1950} y={1560} s={0.7} f={f} />
    <Familia f={f} kc={todos(1)} ex={{vo: 'preocupado', lipe: 'preocupado', mae: 'neutro', pai: 'neutro', tia: 'neutro', davi: 'preocupado'}} ge={{vo: 'segura'}} /><MesaCeia f={f} /></Palco></Cinza>);
  const k = easeOut(ramp(f, wt(15, 'cinza') - 10, wt(15, 'cinza') + 4));
  return (<><Cinza k={1}><Palco cam={[1450, 1250, zoom(f - at, 3.0), 2.4]} luz="noite_fab"><Sala luz="noite" f={f} /><Familia f={f} kc={todos(1)} /><MesaCeia f={f} pave={false} /></Palco></Cinza>
    <Cinza k={k}><Palco cam={[1450, 1250, zoom(f - at, 3.0), 2.4]} luz="noite_fab"><Pave x={1450} y={1310} s={0.8} /></Palco></Cinza></>);
};
// 16: Mais tarde, o Lipe abriu o caderninho. Na primeira página, estava escrito:
const s16 = (f) => {
  const na = wt(16, 'Na') - 3;
  if (f < na) return (<Palco cam={[1150, 1250, zoom(f, 1.5), 1.3]} luz="noite_fab"><Quarto luz="noite" f={f} />
    <Pessoa f={f} x={1150} y={1810} h={KID} seed={2} {...desbota(LIPE_PIJAMA, 1)} expr="preocupado" gesto="segura" look={0.2} />
    <CadernoPalco x={1150} y={1340} s={0.55} aberto={f > wt(16, 'abriu')} /><Brilho x={1150} y={1250} r={30} /></Palco>);
  return (<><Palco cam={[1104, 1200, zoom(f - na, 1.2), 1.1]} luz="noite_fab" desfoque={14}><Quarto luz="noite" f={f} /></Palco>
    <Tela><Caderno f={f} titulo="1ª PÁGINA" rot={-1 + 0.5 * Math.sin(f * 0.1)} /></Tela></>);
};
// 17: Piada boa, só um ri. Piada ruim, a família inteira reclama junto. E reclamar junto também é rir.
const s17 = (f) => {
  const pr = wt(17, 'Piada', 1) - 3, er = wt(17, 'E') - 3;
  if (f < er) return (<><Palco cam={[1104, 1200, zoom(f, 1.25), 1.1]} luz="noite_fab" desfoque={14}><Quarto luz="noite" f={f} /></Palco>
    <Tela><Caderno f={f} titulo="1ª PÁGINA" rot={-1}>
      <LinhaCad f={f} y={520} t="Piada boa:" de={0} size={58} />
      <LinhaCad f={f} y={610} t="só um ri." de={wt(17, 'so') - 3} size={58} />
      <g opacity={ramp(f, wt(17, 'ri') - 3, wt(17, 'ri') + 4)}><g transform="translate(830,560) scale(0.16)"><Cabeca f={f} {...AVO} expr="sorriso" tras={false} /></g></g>
      <LinhaCad f={f} y={800} t="Piada ruim:" de={pr} size={58} />
      <LinhaCad f={f} y={890} t="a família inteira" de={wt(17, 'familia') - 3} size={58} />
      <LinhaCad f={f} y={980} t="reclama junto." de={wt(17, 'reclama') - 3} size={58} />
      {f > wt(17, 'junto') - 3 && [0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${520 + i * 120},${1130}) scale(0.12)`}><Cabeca f={f + i * 9} {...[MAE, PAI, TIA, LIPE][i]} expr="desconfiado" tras={false} /></g>)}
    </Caderno></Tela></>);
  return (<><Desf f={f} de={er} luz="noite_fab"><Quarto luz="noite" f={f} /></Desf>
    <CloseLipe f={f} k={lerp(1, 0.6, ramp(f, er, D(17)))} expr="choque" look={0.2} lagrima={0.35 * ramp(f, wt(17, 'rir') - 4, wt(17, 'rir') + 10)} />
    <Texto f={f} linhas={['E RECLAMAR JUNTO', 'TAMBÉM É *RIR*.']} y={200} size={96} de={er + 2} /></>);
};
// 18: O vô nunca foi bobo. Piada ruim era o único jeito de pintar todo mundo de uma vez.
const s18 = (f) => {
  const pr = wt(18, 'Piada') - 3;
  if (f < pr) return (<Palco cam={[1104, 1150, zoom(f, 1.6), 1.35]} luz="tarde"><Sala luz="tarde" f={f} />
    <Vo f={f} x={1104} y={1800} expr="sorriso" gesto="maos_peito" look={0.3} /><CadernoPalco x={1250} y={1300} s={0.5} aberto={false} rot={12} /><Brilho x={900} y={900} r={36} />
    <Selo f={f} t="NUNCA FOI BOBO" y={330} de={wt(18, 'bobo') - 4} size={80} cor="#e0463a" /></Palco>);
  return (<Palco cam={[1104, 1150, zoom(f - pr, 1.15), 1.05]} luz="tarde"><Sala luz="tarde" f={f} />
    <Familia f={f} voDePe kc={{...todos(lerp(0.8, 0, easeOut(ramp(f, wt(18, 'pintar') - 6, wt(18, 'pintar') + 10)))), vo: 0}}
      ex={{vo: 'sorriso', lipe: 'sorriso', mae: 'sorriso', pai: 'sorriso', tia: 'sorriso', davi: 'sorriso'}} ge={{vo: 'comemora', lipe: 'cabeca', mae: 'cabeca', pai: 'cabeca', tia: 'cabeca', davi: 'comemora'}} /><MesaCeia f={f} />
    <Cores f={f} x={1104} y={1050} de={wt(18, 'pintar') - 4} r={760} n={26} /></Palco>);
};
// 19: E embaixo, com a letra tremida: No dia em que eu ficar cinza, alguém conta por mim.
const s19 = (f) => {
  const al = wt(19, 'alguem') - 3, tr = (i) => 3 * Math.sin(f * 0.9 + i);
  if (f < al + 18) return (<><Palco cam={[1104, 1200, zoom(f, 1.25), 1.1]} luz="noite_fab" desfoque={14}><Quarto luz="noite" f={f} /></Palco>
    <Tela><Caderno f={f} titulo={null} rot={1}>
      <LinhaCad f={f} y={1000 + tr(1)} x={170 + tr(2)} t="No dia em que eu" de={wt(19, 'No') - 3} size={60} cor="#5a3a20" />
      <LinhaCad f={f} y={1090 + tr(3)} x={170 + tr(4)} t="ficar cinza," de={wt(19, 'ficar') - 3} size={60} cor="#5a3a20" />
      <LinhaCad f={f} y={1180 + tr(5)} x={170 + tr(6)} t="alguém conta por mim." de={al} size={60} cor="#5a3a20" />
      <text x={760} y={1290} fontFamily="Comic" fontWeight="bold" fontSize={50} fill="#5a3a20">— Vô</text>
    </Caderno></Tela></>);
  return (<><Desf f={f} de={al + 18} luz="noite_fab"><Quarto luz="noite" f={f} /></Desf><CloseLipe f={f} k={0.6} expr="preocupado" look={0} lagrima={0.5} /></>);
};
// 20: O Lipe subiu na cadeira. Pegou a colher. Tremendo. E gritou: É pavê ou pa comê?
const s20 = (f) => {
  const pe = wt(20, 'Pegou') - 3, eg = wt(20, 'E') - 3, sobe = easeOut(ramp(f, wt(20, 'subiu') - 4, wt(20, 'cadeira') + 6));
  const kc = {...todos(1), lipe: 0.6};
  if (f < pe) return (<Palco cam={[1250, 1150, zoom(f, 1.3), 1.15]} luz="noite_fab"><Sala luz="noite" f={f} />
    <Familia f={f} kc={kc} lipeX={1380} lipeY={lerp(1560, 1230, sobe)} ex={{lipe: 'preocupado', vo: 'preocupado', mae: 'curioso', pai: 'curioso', davi: 'curioso'}} ge={{lipe: 'up'}} lk={{vo: 0.6, mae: 0.6, tia: 0.6}} />
    <MesaCeia f={f} /></Palco>);
  if (f < eg) { const tr = 8 * Math.sin(f * 2.2);
    return (<Palco cam={[1380, 950, zoom(f - pe, 2.0), 1.7, 0.6 * Math.sin(f * 1.7)]} luz="noite_fab"><Sala luz="noite" f={f} />
      <Familia f={f} kc={kc} lipeX={1380 + tr} lipeY={1230} ex={{lipe: 'medo', vo: 'curioso'}} ge={{lipe: 'up'}} lk={{vo: 0.6}} /><MesaCeia f={f} />
      <Colher x={1540 + tr} y={760 - 40 * easeOut(ramp(f, pe, pe + 8))} s={1.0} rot={-15 + tr} /></Palco>); }
  return (<><Desf f={f} de={eg} luz="noite_fab"><Sala luz="noite" f={f} /></Desf><CloseLipe f={f} k={0.5} expr="choque" look={0} boca={boca(20, f, 'E', 'come')} shake={0.5} />
    <Tela><Colher x={880} y={700} s={2.2} rot={-20 + 6 * Math.sin(f * 1.5)} /></Tela><Balao f={f} t="É PAVÊ OU PA COMÊ?" x={540} y={300} de={wt(20, 'pave') - 6} size={70} /></>);
};
// 21: Silêncio. Aí a família inteira: Ah, não, Lipe! E todo mundo ficou colorido de uma vez.
const s21 = (f) => {
  const ai = wt(21, 'Ai') - 3, et = wt(21, 'E') - 3;
  if (f < ai) return (<Palco cam={[1104, 1150, zoom(f, 1.15), 1.05]} luz="noite_fab"><Sala luz="noite" f={f} />
    <Familia f={f} kc={{...todos(1), lipe: 0.5}} lipeY={1230} ex={{vo: 'choque', mae: 'choque', pai: 'choque', tia: 'choque', davi: 'choque', lipe: 'preocupado'}} ge={{lipe: 'up'}} lk={{vo: 0.6, mae: 0.6, tia: 0.6, pai: -0.6, davi: -0.6}} /><MesaCeia f={f} />
    <Selo f={f} t="SILÊNCIO..." y={330} de={2} size={84} cor="#555" /></Palco>);
  const k = f < et ? lerp(1, 0.5, ramp(f, ai, et)) : 1 - easeOut(ramp(f, wt(21, 'colorido') - 8, wt(21, 'colorido') + 4));
  return (<Palco cam={[1104, 1150, zoom(f - ai, 1.25), 1.1, kick(f, wt(21, 'nao') - 2, 1.5)]} luz="noite_fab"><Sala luz="noite" f={f} /><Arvore x={1950} y={1560} s={0.7} f={f} />
    <Familia f={f} kc={{...todos(k), lipe: Math.min(0.5, k)}} lipeY={1230} ex={{vo: f < et ? 'choque' : 'sorriso', mae: 'desconfiado', pai: 'desconfiado', tia: 'desconfiado', davi: 'sorriso', lipe: 'sorriso'}}
      ge={{vo: f < et ? 'maos_peito' : 'comemora', mae: 'cabeca', pai: 'cabeca', tia: 'cabeca', davi: 'comemora', lipe: 'comemora'}} lk={{vo: 0.6, mae: 0.6, tia: 0.6, pai: -0.6, davi: -0.6}} /><MesaCeia f={f} />
    <TextoPalco f={f} t="AH, NÃO, LIPE!" x={1104} y={500} de={ai + 2} size={110} cor="#ffd640" />
    <Cores f={f} x={1104} y={1050} de={wt(21, 'colorido') - 6} r={800} n={28} /><Confete f={f} x={1104} y={0} de={wt(21, 'colorido') - 4} n={80} larg={1600} /></Palco>);
};
// 22: O vô voltou a ficar colorido. E, chorando de rir: Esse é o meu neto!
const s22 = (f) => {
  const ec = wt(22, 'E') - 3;
  if (f < ec) return (<Palco cam={[1104, 1000, zoom(f, 2.0), 1.6]} luz="noite_fab"><Sala luz="noite" f={f} />
    <Familia f={f} lipeY={1230} ex={{vo: 'sorriso', lipe: 'sorriso', mae: 'sorriso', pai: 'sorriso', tia: 'sorriso', davi: 'sorriso'}} ge={{vo: 'comemora', lipe: 'up'}} /><MesaCeia f={f} />
    <Cores f={f} x={1104} y={900} de={wt(22, 'colorido') - 6} r={420} /><Brilho x={950} y={800} r={40} /><Brilho x={1260} y={760} r={34} /></Palco>);
  return (<><Desf f={f} de={ec} luz="noite_fab"><Sala luz="noite" f={f} /></Desf>
    <CloseVo f={f} expr="sorriso" look={0.3} lagrima={0.45} boca={boca(22, f, 'Esse', 'neto')} shake={0.2} /><Balao f={f} t="ESSE É O MEU NETO!" x={540} y={330} de={wt(22, 'Esse') - 3} size={66} /></>);
};
// 23: No Natal seguinte, o Lipe chegou com um caderninho só dele. A primeira piada? Nota dez.
const s23 = (f) => {
  const ap = wt(23, 'A') - 3;
  if (f < ap) return (<><Palco cam={[1104, 1250, zoom(f, 1.5), 1.3]} luz="noite_fab"><Sala luz="noite" f={f} /><Arvore x={1800} y={1560} s={0.8} f={f} />
    <Lipe f={f} x={950} y={1810} expr="sorriso" gesto="acena" look={0.5} /><CadernoPalco x={1060} y={1360} s={0.45} aberto={false} rot={-10} />
    <Vo f={f} x={1450} y={1800} expr="sorriso" gesto="maos_peito" look={-0.6} flip lagrima={0.2} /><Brilho x={1060} y={1250} r={30} /></Palco>
    <Selo f={f} t="NATAL SEGUINTE" y={330} de={3} size={84} cor="#2f8a4a" /></>);
  return (<><Palco cam={[1104, 1200, zoom(f, 1.3), 1.2]} luz="noite_fab" desfoque={14}><Sala luz="noite" f={f} /></Palco>
    <Tela><Caderno f={f} titulo="PIADAS DO LIPE" rot={2}>
      <LinhaCad f={f} y={600} t="Qual o doce mais" de={ap + 2} size={60} />
      <LinhaCad f={f} y={690} t="curioso? O pavê." de={ap + 6} size={60} />
      <LinhaCad f={f} y={820} t="Ele quer pa-vê tudo!" de={ap + 14} size={60} nota={f >= wt(23, 'dez') - 3 ? '10' : null} />
      {f >= wt(23, 'dez') && <Coracao x={880} y={960} s={1.4} />}
    </Caderno></Tela></>);
};
// 24: Tem gente que passa vergonha só pra família rir junto.
const s24 = (f) => (<><Palco cam={[lerp(1104, 1125, smooth(ramp(f, 0, 150))), lerp(880, 850, smooth(ramp(f, 0, 150))), 1.35 * (1 + 0.0014 * f), 1.2]} luz="tarde"><Sala luz="tarde" f={f} /><Arvore x={1880} y={1560} s={0.8} f={f} />
  <Vo f={f} x={1230} y={1330 + 0.28 * ADU} expr="sorriso" look={-0.6} gesto="abraco" sombra={false} /><Lipe f={f} x={920} y={1330 + 0.28 * KID} expr="sorriso" look={0.6} gesto="abraco" sombra={false} /><SofaFrente /></Palco>
  <Moral f={f} de={2} size={88} linhas={['TEM GENTE QUE', 'PASSA *VERGONHA*', 'SÓ PRA FAMÍLIA', '*RIR* JUNTO.']} /></>);

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24];
