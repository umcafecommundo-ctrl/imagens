// Fábula "Os apitos do Caio" (02/01/2027) — original, com as MUDANÇAS DE 05/12.
// Nesta cidade, quem tem vontade de chorar apita igual chaleira. O Caio, o "menino de ferro", guardava os apitos numa garrafa térmica.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, SofaFrente, Quarto, Rua, Escola, Patio, Quintal, Ceu, Nuvem,
  Brilho, Poeira, Pufe, Estrela, TextoPalco, Cachorro, Foco, Celular,
  LIPE, LIPE_PIJAMA, PAI, MAE, VO, GENTE, KID, ADU, INK, mul,
  wt, boca, lerp, ramp, smooth, easeOut, kick, pulse, clamp, rnd, camClose} from '../kit';

const CAPA = 36;
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const fala = (f, v = 0.5) => 0.25 + v * Math.abs(Math.sin(f * 0.5));
const CAIO = {pele: '#a86b45', cabelo: '#1b1410', penteado: 'curto', roupa: '#2fa35c', calca: '#4a4036'};
const Lipe = (p) => <Pessoa h={KID} seed={2} {...LIPE} {...p} />;
const LipeP = (p) => <Pessoa h={KID} seed={2} {...LIPE_PIJAMA} {...p} />;
const Caio = (p) => <Pessoa h={KID} seed={21} {...CAIO} {...p} />;
const Mae = (p) => <Pessoa h={ADU} seed={7} {...MAE} {...p} />;
const CL = (p) => <Close s={0.86} {...LIPE} {...p} />;
const CC = (p) => <Close s={0.86} {...CAIO} {...p} />;
const Desf = ({f, de = 0, luz = 'vivo', children, z0 = 1.2, cy = 1150}) => (<Palco cam={[1104, cy, camClose(f, z0, 1.0, de), 1.0]} luz={luz} desfoque={14}>{children}</Palco>);
const Verm = ({f, de}) => <div style={{position: 'absolute', inset: 0, background: '#ff2a2a', opacity: 0.2 * ramp(f, de, de + 10), mixBlendMode: 'multiply'}} />;
const Sepia = ({op = 0.25}) => <rect x={-300} y={-300} width={2800} height={2800} fill="#c8a070" opacity={op} />;

// ---------------------------------------------------------------- vapor (o apito)
/** nuvens de vapor saindo das duas orelhas (ex, ey = meio da cabeça; lx = meia largura até a orelha; k = escala) */
const Nuvens = ({f, ex, ey, lx, k = 1, de = 0, forte = 1, n = 5}) => {
  if (f < de || forte <= 0) return null;
  const per = 40;
  return (<g>{[-1, 1].map((sd) => Array.from({length: n}, (_, i) => {
    const t = (((f - de) * 1.6 + i * per / n) % per) / per;
    const px = ex + sd * (lx + t * 170 * k * forte) + 14 * k * Math.sin(f * 0.3 + i);
    const py = ey - t * 260 * k * forte;
    const r = (18 + t * 60 * forte) * k;
    const a = Math.min(1, t * 8) * (1 - t) * clamp((f - de) / 4);
    return <circle key={`${sd}${i}`} cx={px} cy={py} r={r} fill="#ffffff" stroke="#6f86a0" strokeWidth={8 * k} opacity={Math.min(1, a * 1.3)} />;
  }))}</g>);
};
/** vapor numa Pessoa (pés em x,y, altura h) + nariz vermelho */
const Vapor = ({f, x, y, h = KID, de = 0, forte = 1, nariz = true}) => {
  const s = h / 760;
  if (f < de) return null;
  return (<g><Nuvens f={f} ex={x} ey={y - 570 * s} lx={190 * s} k={s * 1.1} de={de} forte={forte} />
    {nariz && <circle cx={x} cy={y - 515 * s} r={22 * s} fill="#ff3a3a" opacity={0.75 * clamp((f - de) / 6)} />}</g>);
};
/** vapor no Close (coordenadas da saída) */
const VaporOut = ({f, de = 0, forte = 1, s = 0.86}) => {
  const k = 2.75 * s;
  return (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
    <Nuvens f={f} ex={540} ey={1152 - 40 * k} lx={175 * k} k={k * 0.75} de={de} forte={forte} n={6} />
    {f >= de && <circle cx={540} cy={1152 + 60 * k} r={22 * k} fill="#ff3a3a" opacity={0.7 * clamp((f - de) / 6)} />}
  </svg>);
};

// ---------------------------------------------------------------- objetos
const Garrafa = ({x, y, s = 1, rot = 0, treme = 0, f = 0, aberta = 0, etiqueta = false}) => (<g transform={`translate(${x + treme * 8 * Math.sin(f * 2.1)},${y}) rotate(${rot + treme * 4 * Math.sin(f * 1.7)}) scale(${s})`}>
  <rect x={-70} y={-170} width={140} height={330} rx={40} fill="#3aa0b0" stroke={INK} strokeWidth={9} />
  <rect x={-70} y={-120} width={140} height={22} fill="#c8d4dc" stroke={INK} strokeWidth={5} />
  <rect x={-70} y={110} width={140} height={22} fill="#c8d4dc" stroke={INK} strokeWidth={5} />
  <rect x={-40} y={-150} width={22} height={230} rx={10} fill="#ffffff" opacity={0.35} />
  {etiqueta && <g><rect x={-58} y={-70} width={116} height={150} rx={8} fill="#fff6e2" stroke={INK} strokeWidth={5} />
    {[-40, -10, 20, 50].map((yy) => <line key={yy} x1={-44} y1={yy} x2={44} y2={yy} stroke="#5a6a8a" strokeWidth={6} strokeLinecap="round" />)}</g>}
  <g transform={`translate(${aberta * 120},${-aberta * 160}) rotate(${aberta * 40})`}>
    <rect x={-58} y={-225} width={116} height={62} rx={16} fill="#2a2d3a" stroke={INK} strokeWidth={9} /></g>
</g>);
const Caminhao = ({x, y, s = 1, f = 0, anda = 0}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-520} y={-560} width={700} height={460} rx={14} fill="#fff1d6" stroke={INK} strokeWidth={10} />
  <rect x={-520} y={-380} width={700} height={70} fill="#3e6fb8" />
  <text x={-170} y={-325} textAnchor="middle" fontFamily="Anton" fontSize={62} fill="#ffffff">MUDANÇA</text>
  {[-440, -260].map((xx) => <rect key={xx} x={xx} y={-520} width={120} height={110} rx={8} fill="#e8c890" stroke={INK} strokeWidth={6} />)}
  <path d="M190,-100 L190,-420 L360,-420 L450,-260 L450,-100 Z" fill="#e0583a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <path d="M220,-390 L345,-390 L410,-270 L220,-270 Z" fill="#bfe8ff" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <rect x={-540} y={-120} width={1010} height={40} rx={10} fill="#5a5f6b" stroke={INK} strokeWidth={8} />
  {[-380, 0, 320].map((xx) => <g key={xx} transform={`translate(${xx},-70) rotate(${anda * f * 12})`}>
    <circle r={78} fill="#2a2330" stroke={INK} strokeWidth={9} /><circle r={30} fill="#c8d4dc" stroke={INK} strokeWidth={6} />
    <line x1={-30} y1={0} x2={30} y2={0} stroke={INK} strokeWidth={6} /></g>)}
</g>);
const Cabana = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-420,0 L0,-560 L420,0 Z" fill="#e06a55" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  {[-260, -90, 90, 260].map((xx, i) => <path key={xx} d={`M${xx},0 L${xx * 0.4},-330`} stroke="#ffd640" strokeWidth={22} opacity={0.8} />)}
  <path d="M-130,0 L0,-260 L130,0 Z" fill="#3a2230" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
</g>);
const Pipa = ({x, y, s = 1, f = 0, mx, my}) => (<g>
  <path d={`M${mx},${my} Q${(mx + x) / 2 + 80},${(my + y) / 2 + 120} ${x},${y + 110 * s}`} fill="none" stroke="#f4ecd8" strokeWidth={5} />
  <g transform={`translate(${x},${y}) rotate(${8 * Math.sin(f * 0.15)}) scale(${s})`}>
    <path d="M0,-130 L95,0 L0,110 L-95,0 Z" fill="#ffd640" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M0,-130 L0,110 M-95,0 L95,0" stroke={INK} strokeWidth={5} />
    <path d={`M0,110 q30,60 0,120 q-30,60 0,120`} fill="none" stroke={INK} strokeWidth={5} />
    {[150, 230, 310].map((yy, i) => <path key={yy} d={`M0,${yy} l-24,-16 l0,32 Z M0,${yy} l24,-16 l0,32 Z`} fill={['#e0583a', '#3e6fb8', '#2fa35c'][i]} stroke={INK} strokeWidth={4} />)}
  </g></g>);
const Bexiga = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}><ellipse rx={46} ry={56} fill="#5fb8ff" stroke={INK} strokeWidth={7} />
  <path d="M-8,54 L8,54 L0,68 Z" fill="#5fb8ff" stroke={INK} strokeWidth={5} /><ellipse cx={-16} cy={-20} rx={10} ry={16} fill="#ffffff" opacity={0.6} /></g>);
const Splash = ({f, x, y, de, r = 160}) => {
  if (f < de || f > de + 18) return null;
  const t = ramp(f, de, de + 18);
  return (<g opacity={1 - t}>{Array.from({length: 10}, (_, i) => { const a = i / 10 * Math.PI * 2;
    return <circle key={i} cx={x + Math.cos(a) * r * t * 1.2} cy={y + Math.sin(a) * r * t * 0.9 - 30 * t} r={22 * (1 - t * 0.5)} fill="#5fb8ff" stroke={INK} strokeWidth={5} />; })}</g>);
};
const Bilhete = ({x, y, s = 1, rot = 0, linhas = [], cor = '#fff6e2', size = 58}) => {
  const w = 760, h = 150 + linhas.length * size * 1.25;
  return (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill={cor} stroke={INK} strokeWidth={9} />
    <rect x={-60} y={-h / 2 - 26} width={120} height={46} fill="#f4d67a" opacity={0.85} stroke={INK} strokeWidth={4} />
    {linhas.map((l, i) => <text key={i} x={0} y={-h / 2 + 100 + i * size * 1.25} textAnchor="middle" fontFamily="Archivo" fontStyle="italic" fontWeight={700} fontSize={size} fill="#2a3a6a">{l}</text>)}
  </g>);
};
/** papeizinhos voando */
const Papeis = ({f, x, y, n = 14, larg = 1400, sobe = 900, de = 0, s = 1, seed = 'p'}) => (f < de ? null : <g>{Array.from({length: n}, (_, i) => {
  const t = (((f - de) * 0.9 + i * 70 / n) % 70) / 70;
  const px = x + (rnd(seed + i) - 0.5) * larg + Math.sin(f * 0.1 + i) * 60;
  const py = y - t * sobe;
  const a = Math.min(1, t * 6) * Math.min(1, (1 - t) * 3) * clamp((f - de) / 6);
  return <g key={i} opacity={a} transform={`translate(${px},${py}) rotate(${Math.sin(f * 0.15 + i) * 30}) scale(${s * (0.7 + 0.5 * rnd(seed + 'k' + i))})`}>
    <rect x={-50} y={-34} width={100} height={68} rx={6} fill="#fff6e2" stroke={INK} strokeWidth={6} />
    <line x1={-32} y1={-10} x2={32} y2={-10} stroke="#5a6a8a" strokeWidth={5} /><line x1={-32} y1={10} x2={20} y2={10} stroke="#5a6a8a" strokeWidth={5} />
    <circle cx={70} cy={-40} r={24} fill="#ffffff" stroke="#b8c8d8" strokeWidth={4} /></g>;
})}</g>);
const Passaros = ({f, x, y, de = 0, n = 7}) => (f < de ? null : <g>{Array.from({length: n}, (_, i) => {
  const t = (f - de) / 30;
  const px = x + (i - n / 2) * 90 + t * (200 + i * 40) * (i % 2 ? 1 : -1);
  const py = y - t * (300 + i * 50) - (i % 3) * 60;
  const w = 14 * Math.sin(f * 0.8 + i);
  return <path key={i} d={`M${px - 50},${py + w} Q${px - 25},${py - 30} ${px},${py} Q${px + 25},${py - 30} ${px + 50},${py + w}`} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />;
})}</g>);
const Semaforo = ({x, y, cor = 'verm'}) => (<g><rect x={x - 14} y={y} width={28} height={560} fill="#4a4f5a" stroke={INK} strokeWidth={6} />
  <rect x={x - 70} y={y - 330} width={140} height={340} rx={20} fill="#2a2d3a" stroke={INK} strokeWidth={8} />
  {[['verm', '#ff3a3a'], ['amar', '#ffd640'], ['verde', '#2fd06c']].map(([c, hex], i) => <circle key={c} cx={x} cy={y - 270 + i * 105} r={40} fill={cor === c ? hex : '#3a3d48'} stroke={INK} strokeWidth={5} />)}
  {cor === 'verm' && <circle cx={x} cy={y - 270} r={70} fill="#ff3a3a" opacity={0.25} />}</g>);
const TV = ({x, y, f, tela = '#5fb8ff'}) => (<g><rect x={x - 230} y={y - 330} width={460} height={290} rx={16} fill="#2a2d3a" stroke={INK} strokeWidth={9} />
  <rect x={x - 205} y={y - 305} width={410} height={240} fill={tela} /><rect x={x - 205} y={y - 305} width={410} height={240} fill="#ffffff" opacity={0.15 * Math.abs(Math.sin(f * 0.4))} />
  <rect x={x - 160} y={y - 40} width={320} height={80} fill="#8a5a32" stroke={INK} strokeWidth={8} /></g>);
const Lanche = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-90,0 Q0,-70 90,0 Z" fill="#e8b060" stroke={INK} strokeWidth={6} /><rect x={-92} y={0} width={184} height={18} fill="#5aa36f" stroke={INK} strokeWidth={4} />
  <rect x={-92} y={18} width={184} height={18} fill="#e0583a" stroke={INK} strokeWidth={4} /><path d="M-90,36 L90,36 Q0,70 -90,36 Z" fill="#e8b060" stroke={INK} strokeWidth={6} /></g>);
const Coracao = ({x, y, s = 1, cor = '#ff6a9a'}) => (<g transform={`translate(${x},${y}) scale(${s})`}><path d="M0,30 C-70,-20 -50,-80 0,-50 C50,-80 70,-20 0,30 Z" fill={cor} stroke={INK} strokeWidth={7} strokeLinejoin="round" /></g>);

// ---------------------------------------------------------------- cenários
/** cinema: tela com um cachorrinho, poltronas vermelhas na frente (pés atrás das poltronas) */
const Cinema = ({f, alarme = 0}) => (<g>
  <rect x={0} y={0} width={2208} height={2208} fill="#2a1e36" />
  <rect x={260} y={200} width={1688} height={820} fill="#cfe8ff" stroke={INK} strokeWidth={10} />
  <rect x={260} y={760} width={1688} height={260} fill="#9ad08a" />
  <g transform="translate(1104,1000)"><Cachorro f={f} x={0} y={0} h={520} cor="#d9a05b" /></g>
  {[0, 1].map((r) => Array.from({length: 7}, (_, i) => { const x = 160 + i * 320 + r * 160, y = 1330 + r * 240, c = ['#5b3a1e', '#2e2420', '#c8742a', '#1b1410', '#7a3a1f'][(i + r) % 5];
    return (i === 3 && r === 0) ? null : <circle key={`${r}${i}`} cx={x} cy={y + 3 * Math.sin(f * 0.1 + i)} r={90} fill={c} stroke={INK} strokeWidth={8} />; }))}
  {alarme > 0 && <rect x={0} y={0} width={2208} height={2208} fill="#ff2a2a" opacity={0.25 * (Math.sin(f * 0.9) > 0 ? 1 : 0.2)} />}
</g>);
const PoltronasFrente = () => (<g>{Array.from({length: 7}, (_, i) => <rect key={i} x={i * 330 - 20} y={1480} width={300} height={400} rx={40} fill="#b8283a" stroke={INK} strokeWidth={9} />)}
  <rect x={0} y={1820} width={2208} height={400} fill="#1a1222" /></g>);
const Esquina = ({f, luz = 'dia'}) => <Rua f={f} luz={luz} />;

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, quem tem vontade de chorar apita igual chaleira.
const s0 = (f) => {
  if (f < CAPA) return (<><Palco cam={[1104, 1000, 1.05 + 0.002 * f, 1.0, -2]} luz="vivo" desfoque={14}><Rua f={f} /></Palco>
    <CL f={f} expr="choque" look={-0.2} s={0.8 + 0.0014 * f} shake={0.4} lagrima={0.6} /><VaporOut f={f + 30} s={0.8} forte={1.2} />
    <Texto f={f} linhas={['NESTA CIDADE,', 'QUEM QUER CHORAR', '*APITA*']} y={110} size={88} stagger={0} de={-8} /></>);
  const ap = wt(0, 'apita') - 4;
  return (<Palco cam={[lerp(1000, 1150, smooth(ramp(f, CAPA, ap))), 1300, zoom(f - CAPA, 1.35) + 0.1 * pulse(f, wt(0, 'chaleira') - 2, 10), 1.15, kick(f, ap, 0.6)]} luz="vivo"><Rua f={f} />
    <Pessoa f={f} x={1150} y={1800} h={ADU} {...GENTE[2]} seed={31} gesto={f < ap ? 'segura' : 'cabeca'} expr={f < ap ? 'preocupado' : 'choque'} look={0.2} />
    <circle cx={1230} cy={f < ap ? 1390 : lerp(1390, 1790, ramp(f, ap - 8, ap))} r={55} fill="#ffb0d0" stroke={INK} strokeWidth={7} />
    <Vapor f={f} x={1150} y={1800} h={ADU} de={ap} forte={1.1} />
    <TextoPalco f={f} t="PIIIII!" x={1150} y={820} de={ap + 2} size={130} rot={-8} cor="#ffffff" />
    <Selo f={f} t="IGUAL CHALEIRA" y={360} de={wt(0, 'chaleira') - 3} size={84} cor="#3e6fb8" /></Palco>);
};
// 1: E o Lipe tinha um problema: Eu apito por tudo! No cinema, acharam que era o alarme de incêndio!
const s1 = (f) => {
  const eu = wt(1, 'Eu') - 4, no = wt(1, 'No') - 4, al = wt(1, 'alarme') - 4, B = boca(1, f, 'Eu', 'tudo');
  if (f < eu) return (<><Desf f={f}><Sala f={f} /></Desf><CL f={f} expr="preocupado" look={0.3} /><Selo f={f} t="O PROBLEMA" y={360} de={wt(1, 'problema') - 4} size={84} cor="#e0583a" /></>);
  if (f < no) return (<Palco cam={[1104, 1250, zoom(f - eu, 1.55) + 0.1 * pulse(f, wt(1, 'apito') - 2, 10), 1.3, kick(f, wt(1, 'apito'), 0.8)]} luz="vivo"><Sala f={f} />
    <Lipe f={f} x={1104} y={1720} gesto="ombros" expr="sorriso" look={0} boca={B} />
    <Vapor f={f} x={1104} y={1720} de={wt(1, 'apito') - 3} />
    <Balao f={f} t="Eu apito por tudo!" x={540} y={470} de={eu + 2} size={64} /></Palco>);
  return (<Palco cam={[1104, lerp(1150, 1250, smooth(ramp(f, no, no + 40))), zoom(f - no, 1.2) + 0.08 * pulse(f, al, 12), 1.05, kick(f, al, 0.8)]} luz="noite_fab"><Cinema f={f} alarme={f > al ? 1 : 0} />
    <Lipe f={f} x={1120} y={1720} gesto="maos_peito" expr={f < wt(1, 'cinema') + 6 ? 'preocupado' : 'choque'} look={0} lagrima={0.5} />
    <Vapor f={f} x={1120} y={1720} de={no + 4} forte={1.3} />
    <PoltronasFrente />
    <TextoPalco f={f} t="ALARME?!" x={1104} y={560} de={al + 2} size={140} rot={-5} cor="#ff3a3a" /></Palco>);
};
// 2: Sai vapor pela orelha e faz: piiiii! A vó apita na novela. O pai, quando o time perde.
const s2 = (f) => {
  const a = wt(2, 'A') - 4, o = wt(2, 'O') - 4, pi = wt(2, 'piiiii') - 3;
  if (f < a) return (<Palco cam={[1104, 1380, zoom(f, 1.9) + 0.12 * pulse(f, pi, 12), 1.5, kick(f, pi, 0.8)]} luz="vivo"><Escola f={f} />
    <Lipe f={f} x={1104} y={1800} gesto="cabeca" expr={f < pi ? 'preocupado' : 'choque'} look={0} boca={f > pi ? 0.9 : 0} />
    <Vapor f={f} x={1104} y={1800} de={wt(2, 'vapor') - 4} forte={f > pi ? 1.4 : 0.8} />
    <TextoPalco f={f} t="PIIIIII!" x={1104} y={750} de={pi} size={120} rot={-4} cor="#ffffff" /></Palco>);
  if (f < o) return (<Palco cam={[1000, 1250, zoom(f - a, 1.45), 1.2]} luz="vivo"><Sala f={f} parede="#efd6ee" /><TV x={1700} y={1400} f={f} tela="#e8a0c8" />
    <Pessoa f={f} x={900} y={1330 + 0.28 * 930} h={930} seed={13} {...VO} gesto="maos_peito" expr="preocupado" look={0.6} lagrima={0.5} /><SofaFrente />
    <Vapor f={f} x={900} y={1330 + 0.28 * 930} h={930} de={a + 6} />
    <Selo f={f} t="A VÓ NA NOVELA" y={360} de={a + 2} size={84} cor="#9b6bb5" /></Palco>);
  return (<Palco cam={[1150, 1250, zoom(f - o, 1.45), 1.2, kick(f, wt(2, 'perde'), 0.8)]} luz="vivo"><Sala f={f} /><TV x={1800} y={1400} f={f} tela="#5aa36f" />
    <Pessoa f={f} x={1050} y={1700} h={ADU} seed={9} {...PAI} gesto={f < wt(2, 'perde') - 4 ? 'punho' : 'cabeca'} expr={f < wt(2, 'perde') - 4 ? 'curioso' : 'choque'} look={0.6} />
    <Vapor f={f} x={1050} y={1700} h={ADU} de={wt(2, 'perde') - 4} forte={1.2} />
    <Selo f={f} t="O PAI NO FUTEBOL" y={360} de={o + 2} size={80} cor="#3e6fb8" /></Palco>);
};
// 3: Mas o Caio, o melhor amigo do Lipe, nunca apitava. Nunquinha.
const s3 = (f) => {
  const nu = wt(3, 'nunca') - 4;
  if (f < nu) return (<Palco cam={[1104, 1300, zoom(f, 1.35), 1.15]} luz="vivo"><Patio f={f} />
    <Caio f={f} x={lerp(1700, 1250, ramp(f, 0, 30))} y={1790} walk={f < 30 ? 0.7 : 0} gesto={f < 30 ? null : 'acena'} expr="sorriso" look={-0.5} flip />
    <Lipe f={f} x={850} y={1790} gesto="acena" expr="sorriso" look={0.6} />
    <Selo f={f} t="CAIO, O MELHOR AMIGO" y={360} de={wt(3, 'Caio') - 3} size={76} cor="#2f8a4a" /></Palco>);
  return (<><Desf f={f} de={nu}><Patio f={f} /></Desf><CC f={f} expr="sorriso" look={0} />
    <Selo f={f} t="NUNCA APITAVA" y={330} de={nu + 2} size={84} cor="#2f8a4a" /></>);
};
// 4: Ralou o joelho? Nada. Perdeu o jogo? Nada. Era o menino de ferro.
const s4 = (f) => {
  const pe = wt(4, 'Perdeu') - 4, er = wt(4, 'Era') - 4, ca = wt(4, 'joelho') - 2;
  if (f < pe) return (<Palco cam={[1104, 1350, zoom(f, 1.5), 1.25, kick(f, ca, 0.8)]} luz="vivo"><Patio f={f} />
    <Caio f={f} x={1104} y={1790} squash={f < ca ? 1 : lerp(0.75, 1, ramp(f, wt(4, 'Nada') - 4, wt(4, 'Nada') + 4))} gesto={f < wt(4, 'Nada') - 4 ? 'up' : 'ombros'} expr={f < wt(4, 'Nada') - 4 ? 'choque' : 'sorriso'} look={0} tilt={f < ca ? 10 : null} />
    <Pufe f={f} x={1104} y={1790} de={ca} r={110} /><TextoPalco f={f} t="NADA." x={1350} y={950} de={wt(4, 'Nada') - 3} size={110} rot={6} cor="#ffffff" /></Palco>);
  if (f < er) return (<Palco cam={[1150, 1300, zoom(f - pe, 1.45), 1.2]} luz="vivo"><Quintal f={f} luz="dia" />
    <Caio f={f} x={1000} y={1790} gesto="ombros" expr="sorriso" look={0.5} />
    <Pessoa f={f} x={1500} y={1790} h={KID} {...GENTE[4]} seed={62} gesto="comemora" expr="sorriso" look={-0.6} flip />
    <circle cx={1300} cy={1740} r={50} fill="#ffffff" stroke={INK} strokeWidth={7} /><TextoPalco f={f} t="NADA." x={900} y={950} de={wt(4, 'Nada', 1) - 3} size={110} rot={-6} cor="#ffffff" /></Palco>);
  return (<Palco cam={[1104, 1250, zoom(f - er, 1.7) + 0.08 * pulse(f, wt(4, 'ferro') - 2, 12), 1.4, kick(f, wt(4, 'ferro'), 0.8)]} luz="vivo"><Patio f={f} />
    <Caio f={f} x={1104} y={1790} gesto="punho" expr="sorriso" look={0} />
    <Brilho x={1250} y={1060} r={60 + 10 * Math.sin(f * 0.5)} /><Estrela x={950} y={1000} r={40} />
    <Selo f={f} t="MENINO DE FERRO" y={360} de={wt(4, 'menino') - 3} size={84} cor="#5a6a7a" /></Palco>);
};
// 5: Só que o Caio tinha uma mania estranha. Andava pra todo lado com uma garrafa térmica, bem fechada.
const s5 = (f) => {
  const an = wt(5, 'Andava') - 4, ga = wt(5, 'garrafa') - 4;
  if (f < an) return (<><Desf f={f}><Rua f={f} /></Desf><CL f={f} expr="desconfiado" look={0.5} /><Selo f={f} t="MANIA ESTRANHA..." y={360} de={wt(5, 'estranha') - 3} size={80} cor="#7a5ab0" /></>);
  if (f < ga) return (<Palco cam={[1104, 1300, zoom(f - an, 1.35), 1.15]} luz="vivo"><Rua f={f} scroll={(f - an) * 9} />
    <Caio f={f} x={1104} y={1800} walk={0.7} gesto="segura" expr="sorriso" look={0.3} /><Garrafa x={1104 + 40} y={1800 - 330} s={0.55} /></Palco>);
  return (<Palco cam={[1130, 1400, zoom(f - ga, 2.6), 2.0]} luz="vivo"><Rua f={f} />
    <Caio f={f} x={1104} y={1800} gesto="segura" expr="neutro" look={0.5} /><Garrafa x={1144} y={1470} s={0.55} />
    <Selo f={f} t="GARRAFA TÉRMICA" y={360} de={ga + 2} size={84} cor="#3aa0b0" /></Palco>);
};
// 6: E, às vezes, lá de dentro, saía um barulhinho abafado: fiiiu.
const s6 = (f) => {
  const ab = wt(6, 'abafado') - 4, ba = wt(6, 'barulhinho') - 3;
  if (f < ab) return (<Palco cam={[1104, 1104, zoom(f, 1.5), 1.2]} luz="vivo"><Patio f={f} />
    <rect x={-200} y={-200} width={2600} height={2600} fill="#ffffff" opacity={0.3} />
    <Garrafa x={1104} y={1150} s={2.4} treme={f > ba ? 1 : 0} f={f} />
    {f > ba && <Nuvens f={f} ex={1104} ey={600} lx={60} k={1.2} de={ba} forte={0.6} n={3} />}
    <TextoPalco f={f} t="fiiiu..." x={1300} y={650} de={ba + 2} size={100} rot={-6} cor="#bfe8ff" /></Palco>);
  return (<><Desf f={f} de={ab}><Patio f={f} /></Desf><CL f={f} expr="curioso" look={0.6} /><Selo f={f} t="ABAFADO..." y={330} de={ab + 2} size={84} cor="#7a5ab0" /></>);
};
// 7: E toda vez que o Lipe apitava, o Caio aparecia do nada, fazendo careta, até o apito parar.
const s7 = (f) => {
  const ca = wt(7, 'Caio') - 4, ct = wt(7, 'careta') - 3, pa = wt(7, 'parar') - 3;
  if (f < ca) return (<Palco cam={[1104, 1300, zoom(f, 1.6), 1.35]} luz="vivo"><Patio f={f} />
    <Lipe f={f} x={1000} y={1790} gesto="maos_peito" expr="preocupado" look={0.3} lagrima={0.6} /><Vapor f={f} x={1000} y={1790} de={wt(7, 'apitava') - 4} /></Palco>);
  return (<Palco cam={[1250, 1300, zoom(f - ca, 1.45), 1.2, kick(f, ca + 4, 0.6)]} luz="vivo"><Patio f={f} />
    <Lipe f={f} x={950} y={1790} gesto={f < pa ? 'maos_peito' : 'comemora'} expr={f < ct + 6 ? 'preocupado' : 'sorriso'} look={0.6} boca={f > ct + 6 ? fala(f, 0.5) : 0} tilt={f > pa ? 6 * Math.sin(f * 0.5) : null} />
    <Vapor f={f} x={950} y={1790} forte={1 - ramp(f, ct, pa)} />
    <Caio f={f} x={1500} y={1790 - (f < ca + 8 ? 0 : Math.abs(Math.sin(f * 0.4)) * 30)} gesto={f < ct ? 'acena' : 'up'} expr={f < ct ? 'sorriso' : 'choque'} look={-0.6} flip squash={f > ct ? 1 + 0.08 * Math.sin(f * 0.9) : 1} tilt={f > ct ? 12 * Math.sin(f * 0.5) : null} />
    <Pufe f={f} x={1500} y={1790} de={ca + 2} r={130} />
    <TextoPalco f={f} t="BLÉÉÉ!" x={1330} y={900} de={ct + 2} size={100} rot={8} cor="#7dff9a" /></Palco>);
};
// 8: Naquelas férias, os dois fizeram de tudo: cabana, pipa, guerra de balão de água.
const s8 = (f) => {
  const pi = wt(8, 'pipa') - 4, gu = wt(8, 'guerra') - 4;
  if (f < pi) return (<Palco cam={[1104, 1300, zoom(f, 1.35), 1.15]} luz="vivo"><Quintal f={f} luz="dia" />
    <Cabana x={1104} y={1790} s={1.3} />
    <Lipe f={f} x={850} y={1790} gesto="comemora" expr="sorriso" look={0.5} /><Caio f={f} x={1380} y={1790} gesto="acena" expr="sorriso" look={-0.5} flip />
    <Selo f={f} t="FÉRIAS!" y={360} de={wt(8, 'ferias') - 3} size={96} cor="#e0583a" /></Palco>);
  if (f < gu) return (<Palco cam={[1104, lerp(1100, 1250, smooth(ramp(f, pi, gu))), zoom(f - pi, 1.2), 1.05]} luz="vivo"><Quintal f={f} luz="dia" />
    <Lipe f={f} x={900} y={1790} gesto="up" expr="sorriso" look={0.5} /><Caio f={f} x={1250} y={1790 - Math.abs(Math.sin(f * 0.4)) * 30} gesto="comemora" expr="sorriso" look={-0.3} flip />
    <Pipa x={1400 + 60 * Math.sin(f * 0.05)} y={600 + 30 * Math.sin(f * 0.08)} s={1.2} f={f} mx={960} my={1180} /></Palco>);
  const b1 = wt(8, 'balao') - 2, b2 = wt(8, 'agua') - 2;
  const bx = lerp(900, 1380, ramp(f, b1 - 10, b1)), by = 1250 - 220 * Math.sin(Math.PI * ramp(f, b1 - 10, b1));
  return (<Palco cam={[1150, 1300, zoom(f - gu, 1.4), 1.2, kick(f, b1, 0.6)]} luz="vivo"><Quintal f={f} luz="dia" />
    <Lipe f={f} x={850} y={1790} gesto={f < b1 - 8 ? 'up' : 'comemora'} expr="sorriso" look={0.6} boca={fala(f, 0.4)} />
    <Caio f={f} x={1400} y={1790} gesto={f < b1 ? 'segura' : 'cabeca'} expr={f < b1 ? 'sorriso' : 'choque'} look={-0.6} flip />
    {f < b1 && <Bexiga x={bx} y={by} />}<Splash f={f} x={1400} y={1150} de={b1} />
    {f > b2 - 10 && f < b2 && <Bexiga x={lerp(1400, 880, ramp(f, b2 - 10, b2))} y={1250 - 200 * Math.sin(Math.PI * ramp(f, b2 - 10, b2))} />}<Splash f={f} x={860} y={1150} de={b2} />
    <TextoPalco f={f} t="SPLASH!" x={1104} y={800} de={b1} size={120} rot={-6} cor="#5fb8ff" /></Palco>);
};
// 9: O Caio ria mais alto que nunca. Parecia que queria guardar cada dia.
const s9 = (f) => {
  const pa = wt(9, 'Parecia') - 4;
  if (f < pa) return (<Palco cam={[1200, 1300, zoom(f, 1.6), 1.35]} luz="tarde"><Quintal f={f} luz="tarde" />
    <Caio f={f} x={1300} y={1790 - Math.abs(Math.sin(f * 0.5)) * 20} gesto="comemora" expr="sorriso" look={0} boca={fala(f, 0.7)} tilt={10 * Math.sin(f * 0.5)} />
    <Lipe f={f} x={850} y={1790} gesto="maos_peito" expr="sorriso" look={0.6} boca={fala(f + 7, 0.5)} />
    <TextoPalco f={f} t="HAHAHA!" x={1200} y={850} de={wt(9, 'ria') - 3} size={120} rot={6} cor="#ffd640" /></Palco>);
  return (<><Desf f={f} de={pa} luz="tarde"><Quintal f={f} luz="tarde" /></Desf><CC f={f} expr="sorriso" look={0.3} lagrima={0.25} />
    <Selo f={f} t="GUARDAR CADA DIA" y={330} de={wt(9, 'guardar') - 3} size={80} cor="#e0583a" /></>);
};
// 10: Até que, no último dia, parou um caminhão de mudança na casa do Caio.
const s10 = (f) => {
  const ch = wt(10, 'caminhao') - 4;
  const tx = lerp(2900, 1250, easeOut(ramp(f, ch - 20, ch + 14)));
  return (<Palco cam={[lerp(1300, 1150, smooth(ramp(f, 0, 90))), 1300, zoom(f, 1.15), 1.05, kick(f, ch + 14, 0.5)]} luz="tarde"><Rua f={f} luz="tarde" />
    <Caminhao x={tx} y={1830} s={1.1} f={f} anda={f < ch + 14 ? 1 : 0} />
    <Caio f={f} x={500} y={1800} gesto="segura" expr="neutro" look={0.6} /><Garrafa x={540} y={1470} s={0.55} />
    <Lipe f={f} x={260} y={1800} gesto={f < ch + 10 ? 'acena' : 'cabeca'} expr={f < ch + 10 ? 'sorriso' : 'choque'} look={0.6} />
    <Selo f={f} t="MUDANÇA" y={360} de={wt(10, 'mudanca') - 3} size={96} cor="#3e6fb8" /></Palco>);
};
// 11: Ele ia morar em outra cidade. Longe. E o Caio só deu de ombros: É. Vou mudar.
const s11 = (f) => {
  const e = wt(11, 'E') - 4, B = boca(11, f, 'ombros', 'mudar');
  if (f < e) return (<Palco cam={[1000, 1250, zoom(f, 1.45), 1.2]} luz="tarde"><Rua f={f} luz="tarde" />
    <Caminhao x={1700} y={1830} s={1.1} />
    <Lipe f={f} x={650} y={1800} gesto="maos_peito" expr="preocupado" look={0.6} /><Caio f={f} x={1050} y={1800} gesto="segura" expr="neutro" look={-0.5} flip /><Garrafa x={1010} y={1470} s={0.55} />
    <Selo f={f} t="OUTRA CIDADE. LONGE." y={360} de={wt(11, 'cidade') - 3} size={76} cor="#3e6fb8" /></Palco>);
  return (<Palco cam={[1150, 1250, zoom(f - e, 2.0), 1.6]} luz="tarde"><Rua f={f} luz="tarde" />
    <Caminhao x={1900} y={1830} s={1.1} />
    <Caio f={f} x={1150} y={1800} gesto="ombros" expr="neutro" look={0} boca={B} />
    <Balao f={f} t="É. Vou mudar." x={540} y={470} de={wt(11, 'Vou') - 4} size={64} /></Palco>);
};
// 12: O Lipe apitou tão alto que as janelas tremeram. Mas o Caio? Nem um fiozinho de vapor.
const s12 = (f) => {
  const ma = wt(12, 'Mas') - 4, ap = wt(12, 'apitou') - 4, tr = wt(12, 'tremeram') - 3;
  if (f < ma) return (<Palco cam={[1104 + 12 * Math.sin(f * 2) * ramp(f, tr, tr + 3), 1200, zoom(f, 1.35) + 0.1 * pulse(f, ap, 14), 1.15, kick(f, ap, 1.2) + kick(f, tr, 1.2)]} luz="tarde"><Rua f={f} luz="tarde" />
    <Lipe f={f} x={1104} y={1800} gesto="cabeca" expr="choque" look={0} boca={0.9} lagrima={0.7} />
    <Vapor f={f} x={1104} y={1800} de={ap} forte={2} />
    <TextoPalco f={f} t="PIIIIIII!" x={1104} y={700} de={ap + 2} size={130} rot={-4} cor="#ffffff" /></Palco>);
  return (<><Desf f={f} de={ma} luz="tarde"><Rua f={f} luz="tarde" /></Desf><CC f={f} expr="neutro" look={0} />
    <Selo f={f} t="NEM UM FIOZINHO" y={330} de={wt(12, 'fiozinho') - 3} size={84} cor="#5a6a7a" /></>);
};
// 13: E o Lipe gritou: Você não sente nada! Você nem vai sentir a minha falta!
const s13 = (f) => {
  const v2 = wt(13, 'Voce', 1) - 4, B = boca(13, f, 'Voce', 'falta');
  if (f < v2) return (<Palco cam={[1104, 1250, zoom(f, 1.5), 1.25, kick(f, wt(13, 'gritou'), 0.8)]} luz="tarde"><Rua f={f} luz="tarde" />
    <Lipe f={f} x={850} y={1800} gesto="aponta" expr="bravo" look={0.6} boca={B} /><Vapor f={f} x={850} y={1800} forte={1.2} />
    <Caio f={f} x={1350} y={1800} gesto="segura" expr="preocupado" look={-0.6} flip /><Garrafa x={1310} y={1470} s={0.55} />
    <Balao f={f} t="Você não sente nada!" x={540} y={470} de={wt(13, 'Voce') - 2} size={62} /></Palco>);
  return (<><Desf f={f} de={v2} luz="tarde"><Rua f={f} luz="tarde" /></Desf><CL f={f} expr="bravo" look={0.3} boca={B} lagrima={0.7} /><VaporOut f={f} forte={1.3} /><Verm f={f} de={v2} />
    <Selo f={f} t="NEM VAI SENTIR MINHA FALTA" y={300} de={v2 + 2} size={62} cor="#c8322a" /></>);
};
// 14: O Caio apertou a garrafa térmica. E subiu no caminhão, sem dizer nada.
const s14 = (f) => {
  const e = wt(14, 'E') - 4, ap = wt(14, 'apertou') - 3;
  if (f < e) return (<Palco cam={[1130, 1420, zoom(f, 2.6), 2.0]} luz="tarde"><Rua f={f} luz="tarde" />
    <Caio f={f} x={1104} y={1800} gesto="segura" expr="preocupado" look={0} /><Garrafa x={1144} y={1470} s={0.55} treme={f > ap ? 1 : 0} f={f} />
    <TextoPalco f={f} t="fiiiu..." x={1400} y={1150} de={ap + 6} size={60} rot={-6} cor="#bfe8ff" /></Palco>);
  const su = wt(14, 'subiu') - 4;
  return (<Palco cam={[1500, 1350, zoom(f - e, 1.3), 1.1]} luz="tarde"><Rua f={f} luz="tarde" />
    <Caminhao x={1600} y={1830} s={1.1} />
    <Caio f={f} x={lerp(1250, 1830, ramp(f, e, su + 6))} y={1800 - 160 * ramp(f, su, su + 10)} walk={f < su + 6 ? 0.6 : 0} gesto="segura" expr="preocupado" look={0.5} />
    <Lipe f={f} x={700} y={1800} gesto="cintura" expr="bravo" look={0.6} flip /><Selo f={f} t="SEM DIZER NADA" y={360} de={wt(14, 'dizer') - 3} size={80} cor="#5a6a7a" /></Palco>);
};
// 15: Quando o caminhão virou a esquina, o Lipe viu no chão a garrafa. Tinha caído.
const s15 = (f) => {
  const vi = wt(15, 'viu') - 4;
  if (f < vi) return (<Palco cam={[1104, 1250, zoom(f, 1.25), 1.05]} luz="tarde"><Rua f={f} luz="tarde" />
    <Caminhao x={lerp(1500, 3200, smooth(ramp(f, 0, vi)))} y={1830} s={1.1} f={f} anda={1} />
    <Lipe f={f} x={850} y={1800} gesto="maos_peito" expr="preocupado" look={0.6} lagrima={0.4} /></Palco>);
  return (<Palco cam={[1250, lerp(1500, 1650, smooth(ramp(f, vi, vi + 40))), zoom(f - vi, 2.2), 1.8]} luz="tarde"><Rua f={f} luz="tarde" />
    <Garrafa x={1250} y={1740} s={0.55} rot={80} /><Brilho x={1250} y={1690} r={50 + 8 * Math.sin(f * 0.5)} />
    <Selo f={f} t="A GARRAFA!" y={360} de={wt(15, 'garrafa') - 3} size={90} cor="#3aa0b0" /></Palco>);
};
// 16: Tinha uma etiqueta: Apitos guardados. Desde o dia em que eu soube da mudança.
const s16 = (f) => {
  const de = wt(16, 'Desde') - 4;
  return (<><Palco cam={[1104, 1104, zoom(f, 1.15), 1.0]} luz="tarde"><Rua f={f} luz="tarde" />
    <rect x={-200} y={-200} width={2600} height={2600} fill="#2a1e36" opacity={0.35} />
    <Garrafa x={1104} y={1200} s={3.2} rot={-4} etiqueta />
    <Bilhete x={1104} y={lerp(1130, 1150, ramp(f, 0, 30))} s={0.85} rot={-3} size={62} linhas={f < de ? ['APITOS', 'GUARDADOS'] : ['APITOS GUARDADOS.', 'DESDE O DIA EM QUE', 'EU SOUBE DA MUDANÇA.']} />
  </Palco><Selo f={f} t="A LETRA DO CAIO" y={330} de={4} size={76} cor="#2f8a4a" /></>);
};
// 17: O Lipe abriu a tampa. E saiu um apito atrás do outro. Centenas. Cada um com um bilhetinho.
const s17 = (f) => {
  const e = wt(17, 'E') - 4, ab = wt(17, 'abriu') - 3, ce = wt(17, 'Centenas') - 4;
  if (f < ce) return (<Palco cam={[1104, lerp(1250, 1050, smooth(ramp(f, e, ce))), zoom(f, 1.5), 1.25, kick(f, e + 4, 0.8)]} luz="tarde"><Rua f={f} luz="tarde" />
    <Lipe f={f} x={1104} y={1800} gesto="segura" expr={f < e ? 'curioso' : 'choque'} look={0} /><Garrafa x={1144} y={1470} s={0.55} aberta={ramp(f, ab, ab + 8)} />
    <Nuvens f={f} ex={1144} ey={1330} lx={10} k={1.4} de={e} forte={1.8} n={6} />
    <TextoPalco f={f} t="FIIIU! PIII!" x={1104} y={700} de={e + 4} size={96} rot={-5} cor="#ffffff" /></Palco>);
  return (<Palco cam={[1104, 900, zoom(f - ce, 1.1), 1.0]} luz="tarde"><Rua f={f} luz="tarde" />
    <Papeis f={f} x={1104} y={1700} n={22} larg={1900} sobe={1500} de={ce - 30} s={1.3} />
    <Lipe f={f} x={1104} y={1800} gesto="up" expr="choque" look={0} />
    <Selo f={f} t="CENTENAS" y={360} de={ce + 2} size={96} cor="#e0583a" /></Palco>);
};
// 18: Dia da cabana. Dia da pipa. Dia em que o Lipe riu tanto que caiu da cama.
const s18 = (f) => {
  const d2 = wt(18, 'Dia', 1) - 4, d3 = wt(18, 'Dia', 2) - 4;
  if (f < d2) return (<Palco cam={[1104, 1250, zoom(f, 1.35), 1.15]} luz="tarde"><Quintal f={f} luz="tarde" /><Sepia />
    <Cabana x={1104} y={1790} s={1.3} /><Lipe f={f} x={820} y={1790} gesto="comemora" expr="sorriso" look={0.5} boca={fala(f)} />
    <Caio f={f} x={1400} y={1790} gesto="segura" expr="sorriso" look={-0.5} flip /><Garrafa x={1360} y={1460} s={0.55} />
    <Bilhete x={1104} y={560} s={0.9} rot={-4} size={80} linhas={['DIA DA CABANA']} /></Palco>);
  if (f < d3) return (<Palco cam={[1104, 1150, zoom(f - d2, 1.25), 1.05]} luz="tarde"><Quintal f={f} luz="tarde" /><Sepia />
    <Pipa x={1450} y={800} s={1.1} f={f} mx={960} my={1180} /><Lipe f={f} x={900} y={1790} gesto="up" expr="sorriso" look={0.5} />
    <Caio f={f} x={1350} y={1790} gesto="segura" expr="sorriso" look={-0.4} flip /><Garrafa x={1310} y={1460} s={0.55} />
    <Bilhete x={1104} y={480} s={0.9} rot={3} size={80} linhas={['DIA DA PIPA']} /></Palco>);
  const cai = wt(18, 'caiu') - 3;
  return (<Palco cam={[1600, 1250, zoom(f - d3, 1.45), 1.2, kick(f, cai + 8, 0.8)]} luz="noite_fab"><Quarto f={f} luz="noite" /><Sepia op={0.18} />
    <LipeP f={f} x={lerp(1860, 1560, ramp(f, cai, cai + 8))} y={lerp(1390 + 0.28 * KID, 1760, ramp(f, cai, cai + 8))} gesto="comemora" expr="sorriso" look={-0.3} boca={fala(f, 0.7)} tilt={lerp(0, 60, ramp(f, cai, cai + 8))} />
    <Caio f={f} x={1150} y={1720} gesto="segura" expr="sorriso" look={0.6} /><Garrafa x={1190} y={1390} s={0.55} />
    <TextoPalco f={f} t="HAHAHA!" x={1700} y={850} de={wt(18, 'riu') - 3} size={110} rot={6} cor="#ffd640" /><Pufe f={f} x={1560} y={1760} de={cai + 8} /></Palco>);
};
// 19: O Caio sabia da mudança fazia três meses. E engoliu cada apito, pra não estragar as últimas férias.
const s19 = (f) => {
  const e = wt(19, 'E') - 4, tr = wt(19, 'tres') - 3;
  if (f < e) return (<Palco cam={[1300, 1250, zoom(f, 1.5), 1.25]} luz="noite_fab"><Quarto f={f} luz="noite" /><Sepia op={0.15} />
    <Caio f={f} x={1300} y={1720} gesto="segura" expr="preocupado" look={0} lagrima={0.5} /><Garrafa x={1340} y={1390} s={0.55} aberta={0.6} />
    <Nuvens f={f} ex={1300} ey={1720 - 600 * KID / 760} lx={160} k={0.9} forte={0.7} n={4} />
    <Selo f={f} t="TRÊS MESES" y={360} de={tr} size={96} cor="#7a5ab0" /></Palco>);
  return (<><Desf f={f} de={e} luz="noite_fab"><Quarto f={f} luz="noite" /></Desf><CC f={f} expr="preocupado" look={0} lagrima={0.8} tilt={3} />
    <Selo f={f} t="ENGOLIU CADA APITO" y={330} de={wt(19, 'engoliu') - 3} size={80} cor="#7a5ab0" /></>);
};
// 20: Ele nunca foi um menino de ferro. Era só um menino que não queria ver o amigo apitar.
const s20 = (f) => {
  const er = wt(20, 'Era') - 4;
  if (f < er) return (<><Desf f={f} luz="tarde"><Rua f={f} luz="tarde" /></Desf><CL f={f} expr="choque" look={0} shake={0.5} lagrima={0.4} />
    <Selo f={f} t="NUNCA FOI DE FERRO" y={330} de={wt(20, 'nunca') - 3} size={84} cor="#c8322a" /></>);
  return (<Palco cam={[1250, 1300, zoom(f - er, 1.45), 1.2]} luz="tarde"><Patio f={f} /><Sepia op={0.2} />
    <Lipe f={f} x={950} y={1790} gesto="maos_peito" expr="preocupado" look={0.6} lagrima={0.5} /><Vapor f={f} x={950} y={1790} forte={0.8} />
    <Caio f={f} x={1480} y={1790} gesto="up" expr="choque" look={-0.6} flip squash={1 + 0.08 * Math.sin(f * 0.9)} tilt={12 * Math.sin(f * 0.5)} />
    <Selo f={f} t="NÃO QUERIA VER O AMIGO APITAR" y={360} de={wt(20, 'queria') - 3} size={58} cor="#2f8a4a" /></Palco>);
};
// 21: O bilhete mais antigo dizia: Dia em que o Lipe dividiu o lanche comigo. Esse eu guardei de alegria.
const s21 = (f) => {
  const es = wt(21, 'Esse') - 4, di = wt(21, 'Dia') - 4;
  if (f < es) return (<Palco cam={[1104, 1104, zoom(f, 1.15), 1.0]} luz="tarde"><Rua f={f} luz="tarde" />
    <rect x={-200} y={-200} width={2600} height={2600} fill="#2a1e36" opacity={0.35} />
    <Bilhete x={1104} y={1100} s={1.15} rot={-2} size={66} cor="#f4e6c6" linhas={f < di ? ['O MAIS ANTIGO...'] : ['DIA EM QUE O LIPE', 'DIVIDIU O LANCHE', 'COMIGO.']} />
    <Poeira f={f} x={1104} y={1100} de={2} r={520} /></Palco>);
  return (<Palco cam={[1104, 1300, zoom(f - es, 1.5), 1.25]} luz="tarde"><Escola f={f} /><Sepia op={0.3} />
    <Pessoa f={f} x={900} y={1800} h={560} seed={2} {...LIPE} gesto="segura" expr="sorriso" look={0.6} />
    <Pessoa f={f} x={1300} y={1800} h={560} seed={21} {...CAIO} gesto="segura" expr={f < es + 12 ? 'preocupado' : 'sorriso'} look={-0.6} flip lagrima={f < es + 12 ? 0.5 : 0} />
    <Lanche x={lerp(960, 1100, ramp(f, es, es + 14))} y={1420} s={0.8} /><Lanche x={1250} y={1420} s={0.8} />
    <Coracao x={1104} y={lerp(1100, 950, ramp(f, es + 10, es + 40))} s={1.2 * ramp(f, es + 10, es + 16)} />
    <Selo f={f} t="GUARDEI DE ALEGRIA" y={360} de={wt(21, 'alegria') - 4} size={80} cor="#e0587a" /></Palco>);
};
// 22: O Lipe saiu correndo atrás do caminhão. E o caminhão parou no sinal.
const s22 = (f) => {
  const e = wt(22, 'E') - 4;
  if (f < e) return (<Palco cam={[1104, 1350, zoom(f, 1.35), 1.15]} luz="tarde"><Rua f={f} luz="tarde" scroll={f * 22} />
    <Lipe f={f} x={1104} y={1800} run={1} gesto="segura" expr="bravo" look={0.6} /><Garrafa x={1144} y={1470 - Math.abs(Math.sin(f * 0.55)) * 16} s={0.55} />
    <TextoPalco f={f} t="ESPERA!" x={1250} y={850} de={wt(22, 'correndo') - 3} size={110} rot={-6} cor="#ffffff" /></Palco>);
  return (<Palco cam={[1250, 1250, zoom(f - e, 1.25), 1.05, kick(f, wt(22, 'sinal'), 0.6)]} luz="tarde"><Rua f={f} luz="tarde" />
    <Caminhao x={lerp(1350, 1150, easeOut(ramp(f, e - 20, wt(22, 'parou'))))} y={1830} s={1.1} f={f} anda={f < wt(22, 'parou') ? 1 : 0} />
    <Semaforo x={1850} y={1250} cor={f < wt(22, 'sinal') - 8 ? 'verde' : 'verm'} />
    <Selo f={f} t="PAROU NO SINAL!" y={360} de={wt(22, 'sinal') - 3} size={84} cor="#c8322a" /></Palco>);
};
// 23: O Caio desceu. E, pela primeira vez, apitou tão alto que os passarinhos voaram.
const s23 = (f) => {
  const e = wt(23, 'E') - 4, ap = wt(23, 'apitou') - 4;
  if (f < e) return (<Palco cam={[1250, 1300, zoom(f, 1.35), 1.15]} luz="tarde"><Rua f={f} luz="tarde" />
    <Caminhao x={1500} y={1830} s={1.1} />
    <Caio f={f} x={lerp(1830, 1300, ramp(f, 0, e))} y={lerp(1640, 1800, ramp(f, 0, 10))} walk={0.7} expr="preocupado" look={-0.6} flip />
    <Lipe f={f} x={800} y={1800} gesto="segura" expr="curioso" look={0.6} /><Garrafa x={840} y={1470} s={0.55} /></Palco>);
  return (<Palco cam={[1150, 1150, zoom(f - e, 1.5) + 0.1 * pulse(f, ap, 14), 1.25, kick(f, ap, 1.2)]} luz="tarde"><Rua f={f} luz="tarde" />
    <Caio f={f} x={1150} y={1800} gesto="cabeca" expr={f < ap ? 'preocupado' : 'choque'} look={0} boca={f > ap ? 0.9 : 0} lagrima={0.8} />
    <Vapor f={f} x={1150} y={1800} de={ap} forte={2} />
    <Passaros f={f} x={1150} y={700} de={wt(23, 'passarinhos') - 4} />
    <TextoPalco f={f} t="PIIIIII!" x={1150} y={720} de={ap + 2} size={120} rot={-4} cor="#ffffff" /></Palco>);
};
// 24: E o Lipe apitou junto. Os dois, abraçados, apitando igual um trem.
const s24 = (f) => {
  const os = wt(24, 'Os') - 4;
  if (f < os) return (<Palco cam={[1104, 1250, zoom(f, 1.45), 1.2]} luz="tarde"><Rua f={f} luz="tarde" />
    <Lipe f={f} x={850} y={1800} gesto="cabeca" expr="choque" look={0.6} boca={0.9} lagrima={0.7} /><Vapor f={f} x={850} y={1800} de={wt(24, 'apitou') - 3} forte={1.6} />
    <Caio f={f} x={1350} y={1800} gesto="cabeca" expr="choque" look={-0.6} flip boca={0.9} lagrima={0.7} /><Vapor f={f} x={1350} y={1800} forte={1.6} />
    <Selo f={f} t="JUNTO!" y={360} de={wt(24, 'junto') - 3} size={96} cor="#e0583a" /></Palco>);
  return (<Palco cam={[1104, 1150, zoom(f - os, 1.3) + 0.08 * pulse(f, wt(24, 'trem') - 2, 12), 1.1]} luz="vivo"><Rua f={f} luz="tarde" />
    <Lipe f={f} x={1000} y={1800} gesto="abraco" expr="sorriso" look={0.6} boca={fala(f, 0.6)} tilt={6} />
    <Caio f={f} x={1210} y={1800} gesto="abraco" expr="sorriso" look={-0.6} flip boca={fala(f + 5, 0.6)} tilt={-6} />
    <Nuvens f={f} ex={1104} ey={1250} lx={300} k={1.3} forte={2} n={7} />
    <TextoPalco f={f} t="PIUÍÍÍ!" x={1104} y={700} de={wt(24, 'trem') - 4} size={130} rot={-4} cor="#ffd640" /></Palco>);
};
// 25: Agora eles se falam por vídeo. E apitam tanto, que a mãe do Lipe já chamou o bombeiro duas vezes.
const Tablet = ({f, x, y, fala: fl}) => (<g><rect x={x - 300} y={y - 210} width={600} height={420} rx={30} fill="#2a2d3a" stroke={INK} strokeWidth={9} />
  <clipPath id="tabclip"><rect x={x - 270} y={y - 180} width={540} height={360} /></clipPath>
  <g clipPath="url(#tabclip)"><rect x={x - 270} y={y - 180} width={540} height={360} fill="#bfe8ff" />
    <Pessoa f={f} x={x} y={y + 520} h={KID} seed={21} {...CAIO} gesto="acena" expr="sorriso" look={0} boca={fl} sombra={false} />
    <Nuvens f={f} ex={x} ey={y + 520 - 600 * KID / 760} lx={160} k={0.8} forte={0.8} n={4} /></g></g>);
const s25 = (f) => {
  const e = wt(25, 'E') - 4, bo = wt(25, 'bombeiro') - 4;
  if (f < e) return (<Palco cam={[1250, 1250, zoom(f, 1.5), 1.25]} luz="vivo"><Sala f={f} />
    <Lipe f={f} x={900} y={1720} gesto="segura" expr="sorriso" look={0.6} boca={fala(f, 0.5)} /><Tablet f={f} x={1420} y={1250} fl={fala(f + 9, 0.5)} /></Palco>);
  return (<><Palco cam={[1150, 1250, zoom(f - e, 1.35), 1.15, kick(f, bo, 0.6)]} luz="vivo"><Sala f={f} />
    <Lipe f={f} x={850} y={1720} gesto="comemora" expr="sorriso" look={0.6} boca={0.9} /><Vapor f={f} x={850} y={1720} forte={1.8} />
    <Tablet f={f} x={1250} y={1250} fl={0.9} />
    <Mae f={f} x={1800} y={1720} gesto="segura" expr="choque" look={-0.6} flip boca={boca(25, f, 'a', 'vezes')} /><Celular x={1700} y={1090} h={130} /></Palco>
    <Balao f={f} t="Alô, bombeiro? De novo!" x={540} y={470} de={bo} size={60} /></>);
};
// 26: Tem amigo que engole o próprio choro só pra você rir mais um dia.
const s26 = (f) => (<><Palco cam={[lerp(1104, 1150, smooth(ramp(f, 0, 150))), lerp(1250, 1200, smooth(ramp(f, 0, 150))), 1.35 * (1 + 0.0014 * f), 1.15]} luz="tarde"><Quintal f={f} luz="tarde" />
  <Lipe f={f} x={950} y={1790} gesto="abraco" expr="sorriso" look={0.5} /><Caio f={f} x={1250} y={1790} gesto="abraco" expr="sorriso" look={-0.5} flip />
  <Garrafa x={1104} y={1700} s={0.45} /><Nuvens f={f} ex={1104} ey={1250} lx={200} k={0.9} forte={0.6} n={4} /></Palco>
  <Moral f={f} de={2} size={74} linhas={['TEM AMIGO QUE', 'ENGOLE O PRÓPRIO', '*CHORO* PRA VOCÊ', 'RIR MAIS UM DIA.']} /></>);

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24, s25, s26];
