// Fábula "Branco de Lipe" (27/12/2026) — original, com as MUDANÇAS DE 05/12.
// Nesta cidade, toda preocupação vira um cabelo branco. O cabelo da vó Lurdes não era branco de idade: era branco de Lipe.
import React from 'react';
import {Palco, Pessoa, Close, Cabeca, Texto, Selo, Moral, Balao, Sala, SofaFrente, Cozinha, MesaFrente, Quarto, Rua, Patio, Escola, Quintal,
  Brilho, Poeira, Pufe, Confete, TextoPalco, Nuvem, LIPE, LIPE_PIJAMA, MAE, PAI, VO, GENTE, KID, ADU, INK, mul,
  wt, boca, dur, lerp, ramp, smooth, easeOut, back, kick, pulse, camClose} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const Tela = ({children}) => (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>{children}</svg>);
const At = ({x, y, s = 1, rot = 0, children}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>{children}</g>;
const fala = (f, v = 0.5) => 0.25 + v * Math.abs(Math.sin(f * 0.5));

const Lipe = (p) => <Pessoa h={KID} seed={2} {...LIPE} {...p} />;
const LipeP = (p) => <Pessoa h={KID} seed={2} {...LIPE_PIJAMA} {...p} />;
const CloseLipe = (p) => <Close {...LIPE} s={0.86} {...p} />;
const CloseLipeP = (p) => <Close {...LIPE_PIJAMA} s={0.86} {...p} />;
const Desf = ({f, de = 0, luz = 'vivo', children, z0 = 1.2}) => (<Palco cam={[1104, 1150, camClose(f, z0, 1.0, de), 1.0]} luz={luz} desfoque={14}>{children}</Palco>);
const BRANCO = '#f7f5f0';

// ---------------------------------------------------------------- cabelo branco
/** coque-nuvem da vó (centro x, y; raio r) */
const CoqueN = ({x, y, r = 120, acesa = 0, f = 0}) => (<g>
  {acesa > 0 && <circle cx={x} cy={y + r * 0.6} r={r * 4.2 * (1 + 0.05 * Math.sin(f * 0.2))} fill="url(#kBrilho)" opacity={0.75 * acesa} />}
  {[[-0.95, 0.2, 0.62], [0.95, 0.2, 0.62], [-0.55, -0.3, 0.7], [0.55, -0.3, 0.7], [0, -0.55, 0.72], [0, 0.12, 0.75]].map(([dx, dy, rr], i) =>
    <circle key={i} cx={x + dx * r} cy={y + dy * r} r={rr * r} fill={BRANCO} stroke={INK} strokeWidth={Math.max(5, r * 0.07)} />)}
  {[[-0.95, 0.2, 0.62], [0.95, 0.2, 0.62], [-0.55, -0.3, 0.7], [0.55, -0.3, 0.7], [0, -0.55, 0.72]].map(([dx, dy, rr], i) =>
    <circle key={'i' + i} cx={x + dx * r} cy={y + dy * r} r={rr * r - Math.max(5, r * 0.07) / 2} fill={BRANCO} />)}
  <path d={`M${x - r * 0.5},${y - r * 0.1} q${r * 0.25},${-r * 0.25} ${r * 0.5},0 M${x + r * 0.1},${y + r * 0.25} q${r * 0.25},${-r * 0.22} ${r * 0.45},0`} stroke="#d9d4e2" strokeWidth={Math.max(4, r * 0.06)} fill="none" strokeLinecap="round" />
</g>);
/** vó Lurdes de corpo inteiro com o coque-nuvem */
const Vo = ({f, x, y, h = 920, seed = 7, acesa = 0, solto = false, tilt = 0, ...p}) => {
  const s = h / 760, b = 3 * Math.sin(f * 0.11 + seed) + (p.walk ? Math.abs(Math.sin(f * 0.32)) * 16 : 0);
  return (<g>{solto && acesa > 0 && <circle cx={x} cy={y - 600 * s} r={480 * s} fill="url(#kBrilho)" opacity={0.7 * acesa} />}
    <Pessoa f={f} x={x} y={y} h={h} seed={seed} {...VO} {...(solto ? {penteado: 'longo', cabelo: BRANCO} : {})} tilt={tilt} {...p} />
    {!solto && <CoqueN x={x} y={y - b - 800 * s} r={118 * s} acesa={acesa} f={f} />}</g>);
};
/** close da vó: Close + coque-nuvem (coordenadas da tela) */
const CloseVo = ({f, s = 0.72, acesa = 0, ...p}) => {
  const k = 2.75 * s, cy = 1152 + 6 * Math.sin(f * 0.11);
  return (<><Close f={f} {...VO} s={s} {...p} />
    <Tela><CoqueN x={540 + (p.shake ? p.shake * 8 * Math.sin(f * 2.3) : 0)} y={cy - 225 * k} r={118 * k} acesa={acesa} f={f} /></Tela></>);
};
/** fio branco que nasce com PLIM (palco) */
const Fio = ({f, de, x, y, s = 1, plim = true, rot = 0}) => {
  if (f < de) return null; const k = back(ramp(f, de, de + 8));
  const d = 'M0,0 C-30,-40 30,-70 0,-110 C-30,-150 30,-180 5,-220';
  return (<g><g transform={`translate(${x},${y}) rotate(${rot}) scale(${s * k})`}>
    <path d={d} stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" /><path d={d} stroke="#ffffff" strokeWidth={11} fill="none" strokeLinecap="round" /></g>
    <Brilho x={x + 10 * s} y={y - 220 * s * k} r={(36 + 10 * Math.sin(f * 0.6)) * s} />
    {plim && <TextoPalco f={f} t="PLIM!" x={x + 40 * s} y={y - 330 * s} de={de} size={80 * Math.min(1.3, s)} rot={-6} cor="#ffffff" />}</g>);
};
/** onde fica o topo da cabeça de uma Pessoa (palco) */
const topo = (x, y, h) => [x, y - 735 * h / 760];
/** mão segurando um fio perto da orelha, no close (tela) */
const FioOrelha = ({f, de = 0, pele = '#f3c9a2', s = 0.86, ondas = false, cor = '#ffffff'}) => {
  if (f < de) return null; const k = 2.75 * s, cy = 1152 + 6 * Math.sin(f * 0.11), ex = 540 + 150 * k, ey = cy + 30 * k, t = easeOut(ramp(f, de, de + 8));
  const hx = lerp(ex + 120, ex + 40, t), hy = lerp(ey + 260, ey + 70, t);
  return (<g><path d={`M${hx - 10},${hy - 30} C${hx - 50},${hy - 90} ${hx + 20},${hy - 140} ${hx - 20},${hy - 210}`} stroke={INK} strokeWidth={16} fill="none" strokeLinecap="round" />
    <path d={`M${hx - 10},${hy - 30} C${hx - 50},${hy - 90} ${hx + 20},${hy - 140} ${hx - 20},${hy - 210}`} stroke={cor} strokeWidth={8} fill="none" strokeLinecap="round" />
    <circle cx={hx} cy={hy} r={62} fill={pele} stroke={INK} strokeWidth={9} />
    {ondas && [0, 1, 2].map((i) => { const r = 60 + ((f * 3 + i * 40) % 120); return <path key={i} d={`M${hx + 60 + r * 0.3},${hy - 120 - r * 0.6} q${r * 0.5},${r * 0.6} 0,${r * 1.2}`} stroke="#ffd640" strokeWidth={9} fill="none" opacity={1 - r / 180} strokeLinecap="round" />; })}
    <Brilho x={hx - 20} y={hy - 210} r={34 + 8 * Math.sin(f * 0.5)} /></g>);
};
/** fio branco no topo da cabeça do close do Lipe (tela) */
const FioLipe = ({f, de = 0, s = 0.86}) => {
  if (f < de) return null; const k = 2.75 * s, cy = 1152 + 6 * Math.sin(f * 0.11), x = 540 + 30 * k, y = cy - 140 * k, q = back(ramp(f, de, de + 8));
  const d = 'M0,0 C-25,-30 25,-55 0,-85 C-25,-115 20,-135 5,-160';
  return (<g><g transform={`translate(${x},${y}) scale(${q})`}><path d={d} stroke={INK} strokeWidth={18} fill="none" strokeLinecap="round" /><path d={d} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
    <Brilho x={x + 5} y={y - 160 * q} r={40 + 10 * Math.sin(f * 0.5)} /></g>);
};

// ---------------------------------------------------------------- objetos e cenários
const TV = ({f, x = 1500, y = 820, tela = 'jogo'}) => (<g><rect x={x - 300} y={y} width={600} height={360} rx={24} fill="#2a2d3a" stroke={INK} strokeWidth={10} />
  {tela === 'jogo' ? <><rect x={x - 270} y={y + 28} width={540} height={300} fill="#4fae5a" /><rect x={x + 140} y={y + 120} width={110} height={140} fill="none" stroke="#e8f8e0" strokeWidth={7} />
    <circle cx={lerp(x - 120, x + 190, (f % 40) / 40)} cy={y + 220 - 40 * Math.sin(Math.PI * (f % 40) / 40)} r={16} fill="#fff" stroke={INK} strokeWidth={4} /></>
    : <><rect x={x - 270} y={y + 28} width={540} height={300} fill="#f2a6b8" />{[0, 1, 2].map((i) => <path key={i} transform={`translate(${x - 140 + i * 140},${y + 150 + 20 * Math.sin(f * 0.15 + i)}) scale(${0.8 + 0.2 * Math.sin(f * 0.2 + i)})`} d="M0,30 C-60,-20 -30,-60 0,-25 C30,-60 60,-20 0,30 Z" fill="#e0322a" stroke={INK} strokeWidth={5} />)}</>}
  <rect x={x - 60} y={y + 360} width={120} height={60} fill="#5a5f6b" stroke={INK} strokeWidth={7} /><rect x={x - 200} y={y + 420} width={400} height={140} fill="#8a5a32" stroke={INK} strokeWidth={8} /></g>);
const Conta = ({x, y, s = 1, f = 0}) => (<At x={x} y={y} s={s} rot={-8 + 3 * Math.sin(f * 0.2)}><rect x={-110} y={-170} width={220} height={340} fill="#fffbea" stroke={INK} strokeWidth={8} />
  {[-110, -60, -10, 40].map((yy) => <line key={yy} x1={-80} y1={yy} x2={80} y2={yy} stroke="#9aa" strokeWidth={8} />)}
  <text x={0} y={130} textAnchor="middle" fontFamily="Anton" fontSize={70} fill="#e0322a">R$ ?!</text></At>);
const Panela = ({x, y, f}) => (<g><rect x={x - 230} y={y} width={460} height={40} fill="#3a3f52" stroke={INK} strokeWidth={8} />
  <path d={`M${x - 150},${y} L${x - 140},${y - 150} L${x + 140},${y - 150} L${x + 150},${y} Z`} fill="#8a8f99" stroke={INK} strokeWidth={9} />
  <rect x={x + 140} y={y - 120} width={120} height={26} rx={10} fill="#3a3f52" stroke={INK} strokeWidth={7} />
  {[0, 1, 2].map((i) => <path key={i} d={`M${x - 60 + i * 60},${y - 170 - ((f * 2 + i * 30) % 90)} q20,-25 0,-50`} stroke="#fff" strokeWidth={10} fill="none" opacity={0.8 - ((f * 2 + i * 30) % 90) / 120} strokeLinecap="round" />)}</g>);
const Bolo = ({x, y, s = 1, pano = 0}) => (<At x={x} y={y} s={s}><ellipse cx={0} cy={20} rx={240} ry={50} fill="#fff" stroke={INK} strokeWidth={8} />
  <path d="M-180,10 L-170,-130 Q0,-170 170,-130 L180,10 Q0,50 -180,10 Z" fill="#f0c44a" stroke={INK} strokeWidth={9} />
  <ellipse cx={0} cy={-130} rx={170} ry={40} fill="#f7d76e" stroke={INK} strokeWidth={8} /><ellipse cx={0} cy={-130} rx={45} ry={14} fill="#c9963a" stroke={INK} strokeWidth={6} />
  {[-110, -40, 60, 120].map((dx) => <circle key={dx} cx={dx} cy={-60} r={8} fill="#c9963a" />)}
  {pano > 0 && <path d={`M-220,${lerp(-400, -180, pano)} Q0,${lerp(-460, -230, pano)} 220,${lerp(-400, -180, pano)} L200,30 Q0,60 -200,30 Z`} fill="#e06a55" stroke={INK} strokeWidth={8} opacity={pano > 0.05 ? 1 : 0} />}</At>);
const Bici = ({x, y, f}) => { const r = 150, a = f * 0.4;
  const roda = (cx) => <g><circle cx={cx} cy={y - r} r={r} fill="none" stroke={INK} strokeWidth={16} /><circle cx={cx} cy={y - r} r={r} fill="none" stroke="#5a5f6b" strokeWidth={6} />
    {[0, 1, 2].map((i) => <line key={i} x1={cx + r * Math.cos(a + i * 1.05)} y1={y - r + r * Math.sin(a + i * 1.05)} x2={cx - r * Math.cos(a + i * 1.05)} y2={y - r - r * Math.sin(a + i * 1.05)} stroke="#8a8f99" strokeWidth={5} />)}</g>;
  return (<g>{roda(x - 260)}{roda(x + 260)}
    <path d={`M${x - 260},${y - r} L${x - 40},${y - r} L${x + 140},${y - 360} L${x - 120},${y - 360} Z M${x + 140},${y - 360} L${x + 260},${y - r} M${x - 40},${y - r} L${x - 150},${y - 430}`} stroke="#e0322a" strokeWidth={22} fill="none" strokeLinejoin="round" />
    <rect x={x - 220} y={y - 455} width={150} height={36} rx={16} fill="#2a2d3a" stroke={INK} strokeWidth={6} /><path d={`M${x + 140},${y - 360} L${x + 120},${y - 470} L${x + 210},${y - 480}`} stroke="#2a2d3a" strokeWidth={16} fill="none" strokeLinecap="round" /></g>);
};
const Faixa = ({f, x = 1104, y = 380, t = 'FESTA DA FAMÍLIA'}) => (<g>
  <path d={`M${x - 900},${y - 60} Q${x},${y + 40} ${x + 900},${y - 60}`} stroke={INK} strokeWidth={6} fill="none" />
  {Array.from({length: 16}, (_, i) => { const t2 = i / 15, px = x - 900 + 1800 * t2, py = y - 60 + 100 * 4 * t2 * (1 - t2) * 0.5 + 20; return <polygon key={i} points={`${px - 40},${py} ${px + 40},${py} ${px},${py + 80 + 6 * Math.sin(f * 0.2 + i)}`} fill={['#e0322a', '#ffd640', '#4d79b3', '#5aa36f', '#9b6bb5'][i % 5]} stroke={INK} strokeWidth={5} />; })}
  <rect x={x - 560} y={y + 120} width={1120} height={170} rx={20} fill="#fff6e2" stroke={INK} strokeWidth={10} />
  <text x={x} y={y + 245} textAnchor="middle" fontFamily="Anton" fontSize={112} fill="#c0303a">{t}</text></g>);
const Poste = ({x, y = 1820}) => (<g><rect x={x - 16} y={y - 900} width={32} height={900} fill="#5a5f6b" stroke={INK} strokeWidth={7} />
  <rect x={x - 220} y={y - 760} width={240} height={70} rx={10} fill="#2f8a4a" stroke={INK} strokeWidth={7} /><text x={x - 100} y={y - 708} textAnchor="middle" fontFamily="Anton" fontSize={48} fill="#fff">ESQUINA</text></g>);
/** vó deitada na cama do Quarto (cabeça no travesseiro) */
const VoDeitada = ({f, olhos = false, lagrima = 0, brilho = 0}) => (<g>
  <path d="M1700,1200 Q1900,1120 2160,1180 L2160,1390 L1640,1390 Z" fill="#9b6bb5" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <g transform="translate(1690,1170) rotate(-80) scale(0.42) translate(0,575)"><Cabeca f={f} seed={7} {...VO} blink={!olhos} lagrima={lagrima} expr={olhos ? 'sorriso' : 'neutro'} /></g>
  <CoqueN x={1600} y={1150} r={62} acesa={brilho} f={f} />
  <path d="M1640,1390 L2160,1390" stroke={INK} strokeWidth={9} /></g>);
const Bebe = ({x, y, s = 1, f = 0}) => (<At x={x} y={y} s={s}><ellipse cx={0} cy={0} rx={130} ry={90} fill="#bfe3f5" stroke={INK} strokeWidth={8} />
  <circle cx={-40} cy={-20} r={70} fill="#f3c9a2" stroke={INK} strokeWidth={8} /><path d="M-70,-20 q10,-10 20,0 M-30,-20 q10,-10 20,0" stroke={INK} strokeWidth={6} fill="none" />
  <path d={`M-55,10 q15,${10 + 4 * Math.sin(f * 0.3)} 30,0`} stroke={INK} strokeWidth={6} fill="none" /><path d="M-60,-85 q15,-25 30,0" stroke="#5b3a1e" strokeWidth={10} fill="none" /></At>);
const Travesseiro = ({f}) => (<g><rect x={140} y={760} width={800} height={420} rx={120} fill="#fff" stroke={INK} strokeWidth={10} />
  {Array.from({length: 26}, (_, i) => { const x = 220 + (i * 137) % 640, y = 840 + ((i * 89) % 280), r = (i * 47) % 180;
    return <g key={i} transform={`translate(${x},${y}) rotate(${r + 10 * Math.sin(f * 0.1 + i)}) scale(0.55)`}><path d="M0,0 C-30,-40 30,-70 0,-110 C-30,-150 30,-180 5,-220" stroke="#d9d4e2" strokeWidth={10} fill="none" strokeLinecap="round" /></g>; })}
  {Array.from({length: 7}, (_, i) => <Brilho key={i} x={240 + i * 100} y={860 + (i % 3) * 100} r={20 + 10 * Math.sin(f * 0.4 + i)} />)}</g>);

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, toda preocupação vira um cabelo branco.
const s0 = (f) => {
  if (f < CAPA) return (<><Palco cam={[1104, 1150, 1.05 + 0.002 * f, 1.0, -2]} luz="vivo" desfoque={14}><Sala f={f} /><Vo f={f} x={1500} y={1800} gesto="maos_peito" /></Palco>
    <CloseLipe f={f} expr="choque" look={0.4} s={0.8 + 0.0014 * f} shake={0.4} />
    <Texto f={f} linhas={['NESTA CIDADE,', 'TODA *PREOCUPAÇÃO*', 'VIRA CABELO *BRANCO*']} y={110} size={88} stagger={0} de={-8} /></>);
  const br = wt(0, 'branco') - 3, [tx, ty] = topo(1104, 1800, ADU);
  return (<Palco cam={[1104, lerp(1350, 1150, smooth(ramp(f, CAPA, D(0)))), zoom(f - CAPA, 1.5), 1.25]} luz="vivo"><Rua f={f} />
    <Pessoa f={f} x={1104} y={1800} h={ADU} {...GENTE[1]} seed={21} expr={f < br ? 'preocupado' : 'choque'} gesto={f < br ? 'cabeca' : 'up'} look={0} />
    <Fio f={f} de={br} x={tx + 20} y={ty + 30} s={1.1} /></Palco>);
};
// 1: E o Lipe tinha um problema: A minha vó tem tanto cabelo branco que, no escuro, ela acende! Ontem o vizinho achou que era a lua!
const s1 = (f) => {
  const mi = wt(1, 'minha') - 4, on = wt(1, 'Ontem') - 3, B = boca(1, f, 'minha', 'lua');
  if (f < mi) return (<Palco cam={[1104, 1250, zoom(f, 1.5), 1.3]} luz="vivo"><Sala f={f} />
    <Lipe f={f} x={1000} y={1810} expr="preocupado" gesto="cabeca" look={0.5} /><Vo f={f} x={1500} y={1800} gesto="acena" expr="sorriso" look={-0.6} flip /></Palco>);
  if (f < on) { const ac = wt(1, 'acende') - 3;
    return (<Palco cam={[1104, 1150, zoom(f - mi, 1.4), 1.2, kick(f, ac + 2, 1.2)]} luz="noite_fab"><Quarto luz="noite" f={f} />
      <LipeP f={f} x={800} y={1810} expr={f < ac ? 'desconfiado' : 'choque'} gesto={f < ac ? 'aponta' : 'up'} look={0.7} boca={B} />
      <Vo f={f} x={1350} y={1800} acesa={ramp(f, ac - 4, ac + 4)} gesto="maos_peito" expr="sorriso" look={-0.4} flip />
      <TextoPalco f={f} t="ACENDE!" x={1150} y={600} de={ac} size={100} rot={-5} cor="#ffd640" /></Palco>); }
  const lu = wt(1, 'lua') - 3;
  return (<Palco cam={[1080, 1250, zoom(f - on, 1.2), 1.1]} luz="noite_fab"><Rua luz="noite" f={f} />
    <Pessoa f={f} x={720} y={1800} h={ADU} {...GENTE[2]} seed={23} expr={f < lu ? 'curioso' : 'sorriso'} gesto="aponta" look={0.7} boca={f > lu - 20 ? fala(f) : 0} />
    <Vo f={f} x={1420} y={1800} acesa={1} walk={0.5} expr="neutro" look={0} flip />
    <TextoPalco f={f} t="OLHA A LUA!" x={1000} y={900} de={lu - 6} size={80} rot={-6} cor="#ffd640" /></Palco>);
};
// 2: Aqui, quando alguém se preocupa, faz plim. E nasce um fio branquinho.
const s2 = (f) => {
  const pl = wt(2, 'plim') - 2, ee = wt(2, 'nasce') - 6;
  if (f < ee) return (<Palco cam={[1104, 1300, zoom(f, 1.4), 1.2]} luz="vivo"><Escola f={f} />
    <Pessoa f={f} x={1104} y={1800} h={ADU} {...GENTE[3]} seed={31} expr={f < pl ? 'preocupado' : 'choque'} gesto={f < pl ? 'maos_peito' : 'up'} look={0.5} />
    <Pessoa f={f} x={1600} y={1810} h={KID} {...GENTE[0]} seed={32} expr="curioso" gesto="segura" look={-0.6} flip />
    <Fio f={f} de={pl} x={topo(1104, 1800, ADU)[0]} y={topo(1104, 1800, ADU)[1] + 30} s={1.1} /></Palco>);
  return (<Palco cam={[1104, 1000, zoom(f - ee, 2.6), 2.2]} luz="vivo"><Escola f={f} />
    <Pessoa f={f} x={1104} y={1800} h={ADU} {...GENTE[3]} seed={31} expr="choque" gesto="up" look={-0.3} />
    <Fio f={f} de={pl} x={topo(1104, 1800, ADU)[0]} y={topo(1104, 1800, ADU)[1] + 30} s={1.1} plim={false} />
    <Fio f={f} de={wt(2, 'branquinho') - 4} x={topo(1104, 1800, ADU)[0] - 70} y={topo(1104, 1800, ADU)[1] + 40} s={0.9} rot={-15} plim={false} /></Palco>);
};
// 3: A mãe ganha um com a conta de luz. O pai ganha três a cada pênalti.
const s3 = (f) => {
  const op = wt(3, 'pai') - 6;
  if (f < op) { const lz = wt(3, 'luz') - 2, [tx, ty] = topo(1000, 1800, ADU);
    return (<Palco cam={[1104, 1250, zoom(f, 1.45), 1.25, kick(f, lz + 2, 1)]} luz="vivo"><Cozinha f={f} />
      <Pessoa f={f} x={1000} y={1800} h={ADU} {...MAE} seed={8} expr={f < lz ? 'curioso' : 'choque'} gesto="segura" look={0.4} />
      <Conta x={1000} y={1200} s={0.8} f={f} /><Fio f={f} de={lz} x={tx + 30} y={ty + 30} s={1} /></Palco>); }
  const tr = wt(3, 'tres') - 2, sy = 1330 + 0.28 * ADU, [tx, ty] = topo(850, sy, ADU);
  return (<Palco cam={[1130, 1150, zoom(f - op, 1.2), 1.05, kick(f, wt(3, 'penalti'), 1.2)]} luz="vivo"><Sala f={f} /><TV f={f} x={1500} y={780} />
    <Pessoa f={f} x={850} y={sy} h={ADU} {...PAI} seed={9} expr={f < tr ? 'preocupado' : 'choque'} gesto={f < tr ? 'maos_peito' : 'cabeca'} look={0.8} sombra={false} />
    <SofaFrente /><Fio f={f} de={tr} x={tx - 60} y={ty + 30} s={0.8} rot={-20} plim={false} /><Fio f={f} de={tr + 4} x={tx} y={ty + 10} s={0.9} />
    <Fio f={f} de={tr + 8} x={tx + 60} y={ty + 30} s={0.8} rot={20} plim={false} /><Selo f={f} t="+3" y={360} de={tr + 6} size={110} cor="#4d79b3" /></Palco>);
};
// 4: Mas ninguém tinha mais que a vó Lurdes. Um coque tão grande e tão branco que parecia uma nuvem.
const s4 = (f) => {
  const um = wt(4, 'Um') - 3;
  if (f < um) return (<Palco cam={[lerp(900, 1150, smooth(ramp(f, 0, um))), 1250, zoom(f, 1.35), 1.2]} luz="vivo"><Quintal luz="dia" f={f} />
    <Vo f={f} x={lerp(700, 1104, easeOut(ramp(f, 0, um - 10)))} y={1800} walk={f < um - 10 ? 0.6 : 0} gesto={f < um - 10 ? null : 'acena'} expr="sorriso" look={0.2} />
    <Selo f={f} t="VÓ LURDES" y={360} de={wt(4, 'Lurdes') - 4} size={90} cor="#9b6bb5" /></Palco>);
  const nv = wt(4, 'nuvem') - 4;
  return (<><Desf f={f} de={um} luz="vivo"><Quintal luz="dia" f={f} /></Desf>
    <CloseVo f={f} expr={f < nv ? 'sorriso' : 'curioso'} look={f < nv ? 0 : -0.6} />
    <Tela><g transform={`translate(${lerp(1250, 900, easeOut(ramp(f, nv - 6, nv + 10)))},440)`}><Nuvem x={0} y={0} s={1.2} /></g>
      {f >= nv && <TextoPalco f={f} t="?" x={880} y={320} de={nv + 4} size={110} />}</Tela></>);
};
// 5: E o Lipe achava que a vó se preocupava à toa. Com a novela. Com o feijão.
const s5 = (f) => {
  const c1 = wt(5, 'Com') - 3, c2 = wt(5, 'Com', 1) - 3, sy = 1330 + 0.28 * 920;
  if (f < c2) { const [tx, ty] = topo(1200, sy, 920);
    return (<Palco cam={[1150, 1150, zoom(f, 1.3), 1.15]} luz="vivo"><Sala f={f} /><TV f={f} x={1500} y={760} tela="novela" />
      <Lipe f={f} x={850} y={1330 + 0.28 * KID} expr="desconfiado" gesto="ombros" look={0.6} sombra={false} />
      <Vo f={f} x={1200} y={sy} gesto={f < c1 ? 'segura' : 'maos_peito'} expr={f < c1 ? 'sorriso' : 'preocupado'} look={0.5} sombra={false} />
      <SofaFrente /><Fio f={f} de={c1 + 6} x={tx + 50} y={ty - 60} s={0.8} rot={15} />
      <TextoPalco f={f} t="À TOA..." x={1000} y={780} de={wt(5, 'toa') - 3} size={70} rot={-6} /></Palco>); }
  return (<Palco cam={[1300, 1200, zoom(f - c2, 1.6), 1.35]} luz="vivo"><Cozinha f={f} /><Panela x={1700} y={980} f={f} />
    <Vo f={f} x={1350} y={1800} gesto="cabeca" expr="preocupado" look={0.7} />
    <Fio f={f} de={wt(5, 'feijao') - 2} x={1390} y={1800 - 920 / 760 * 800 - 90} s={0.9} rot={10} /></Palco>);
};
// 6: Só que tinha uma coisa estranha. Quando o Lipe subia na mangueira, plim. Um fio novo na vó.
const s6 = (f) => {
  const qu = wt(6, 'Quando') - 3;
  if (f < qu) return (<><Desf f={f} de={0} luz="vivo"><Quintal luz="dia" f={f} /></Desf><CloseLipe f={f} expr={f < wt(6, 'estranha') - 3 ? 'curioso' : 'desconfiado'} look={0.6} />
    <Selo f={f} t="ESTRANHO..." y={360} de={wt(6, 'estranha') - 3} size={84} cor="#7a5ab0" /></>);
  const pl = wt(6, 'plim') - 2, [tx, ty] = topo(1150, 1800, 920);
  return (<Palco cam={[lerp(1560, 1420, smooth(ramp(f, qu, pl))), lerp(1000, 1104, smooth(ramp(f, qu, pl))), zoom(f - qu, 1.02), 1.0]} luz="vivo"><Quintal luz="dia" f={f} />
    <Vo f={f} x={1150} y={1800} gesto={f < pl ? 'segura' : 'maos_peito'} expr={f < pl ? 'neutro' : 'choque'} look={0.8} />
    <circle cx={1865} cy={650} r={210} fill="#4f9a4a" stroke={INK} strokeWidth={8} />
    <Lipe f={f} x={1640} y={lerp(1300, 1060, easeOut(ramp(f, qu, qu + 25)))} h={560} expr="sorriso" gesto="comemora" look={-0.5} sombra={false} /><circle cx={1800} cy={700} r={22} fill="#f0b43a" stroke={INK} strokeWidth={5} /><circle cx={1950} cy={620} r={22} fill="#f0b43a" stroke={INK} strokeWidth={5} />
    <Fio f={f} de={pl} x={tx + 40} y={ty - 60} s={1} /></Palco>);
};
// 7: Na bicicleta sem as mãos, plim. Quando chegava atrasado, plim.
const s7 = (f) => {
  const qu = wt(7, 'Quando') - 3;
  if (f < qu) { const pl = wt(7, 'plim') - 2, [tx, ty] = topo(1700, 1460, 920);
    return (<Palco cam={[1300, 1250, zoom(f, 1.05), 1.0]} luz="vivo"><Rua f={f} scroll={f * 14} />
      <Bici x={900} y={1800} f={f} /><Lipe f={f} x={900} y={1560} expr="sorriso" gesto="up" look={0.5} sombra={false} tilt={-4} />
      <Vo f={f} x={1700} y={1460} h={920} gesto={f < pl ? 'aponta' : 'cabeca'} expr={f < pl ? 'preocupado' : 'choque'} look={-0.7} flip sombra={false} />
      <Fio f={f} de={pl} x={tx - 40} y={ty - 60} s={0.9} /><TextoPalco f={f} t="SEM AS MÃOS!" x={1180} y={820} de={wt(7, 'maos') - 3} size={70} rot={-6} cor="#ffd640" /></Palco>); }
  const p2 = wt(7, 'plim', 1) - 2, [tx, ty] = topo(1300, 1800, 920);
  return (<Palco cam={[1150, 1250, zoom(f - qu, 1.4), 1.2]} luz="tarde"><Rua luz="tarde" f={f} />
    <Vo f={f} x={1300} y={1800} gesto="cintura" expr={f < p2 ? 'preocupado' : 'choque'} look={-0.7} flip />
    <Lipe f={f} x={lerp(300, 800, easeOut(ramp(f, qu, qu + 30)))} y={1810} expr="sorriso" gesto={f < qu + 30 ? null : 'acena'} look={0.7} walk={f < qu + 30 ? 0.6 : 0} />
    <g transform={`translate(1104,560)`}><circle r={110} fill="#fff" stroke={INK} strokeWidth={10} /><line x1={0} y1={0} x2={0} y2={-70} stroke={INK} strokeWidth={10} /><line x1={0} y1={0} x2={60 * Math.cos(f * 0.2)} y2={60 * Math.sin(f * 0.2)} stroke="#e0322a" strokeWidth={8} /></g>
    <Fio f={f} de={p2} x={tx + 40} y={ty - 60} s={0.9} /></Palco>);
};
// 8: E a vó sempre dizia a mesma coisa: Não é nada, filho. É a idade.
const s8 = (f) => {
  const na = wt(8, 'Nao') - 3;
  if (f < na) return (<Palco cam={[1104, 1250, zoom(f, 1.6), 1.35]} luz="vivo"><Cozinha f={f} />
    <Lipe f={f} x={850} y={1810} expr="curioso" gesto="aponta" look={0.6} /><Vo f={f} x={1350} y={1800} gesto="cintura" expr="sorriso" look={-0.6} flip /></Palco>);
  return (<><Desf f={f} de={na}><Cozinha f={f} /></Desf><CloseVo f={f} expr="sorriso" look={0.2} boca={boca(8, f, 'Nao', 'idade')} />
    <Balao f={f} t="NÃO É NADA, FILHO. É A IDADE." x={540} y={260} de={na + 2} size={58} cor="#7a3fa0" /></>);
};
// 9: Mas, na escola, os meninos começaram a rir: A vó do Lipe parece um algodão doce!
const s9 = (f) => {
  const av = wt(9, 'vo') - 8, ri = wt(9, 'rir') - 3;
  if (f < av) return (<Palco cam={[1080, 1300, zoom(f, 1.15), 1.05, kick(f, ri + 2, 1)]} luz="vivo"><Escola f={f} />
    <Vo f={f} x={1500} y={1800} gesto="acena" expr="sorriso" look={-0.5} flip /><Lipe f={f} x={1170} y={1810} expr="sorriso" gesto="segura" look={0.5} />
    {[620, 860].map((x, i) => <Pessoa key={x} f={f} x={x} y={1810} h={KID} {...GENTE[i ? 4 : 0]} seed={40 + i} expr={f < ri ? 'curioso' : 'sorriso'} gesto={f < ri ? 'segura' : 'aponta'} look={0.7} boca={f >= ri ? fala(f + i * 5) : 0} />)}
    {f >= ri && <TextoPalco f={f} t="HA HA HA!" x={860} y={1000} de={ri} size={80} rot={-6} cor="#ffd640" />}</Palco>);
  return (<><Desf f={f} de={av}><Escola f={f} /></Desf><CloseLipe f={f} expr="preocupado" look={-0.5} lagrima={0.25 * ramp(f, av + 20, av + 60)} />
    <Balao f={f} t="A VÓ DO LIPE PARECE UM ALGODÃO-DOCE!" x={540} y={300} de={av + 4} size={56} cor="#c8322a" /></>);
};
// 10: E o Lipe foi ficando com vergonha. Pedia pra vó esperar lá na esquina.
const s10 = (f) => {
  const pe = wt(10, 'Pedia') - 3;
  if (f < pe) return (<Palco cam={[1220, 1300, zoom(f, 1.35), 1.2]} luz="vivo"><Escola f={f} />
    <Lipe f={f} x={1000} y={1810} expr="preocupado" gesto="cabeca" look={-0.4} tilt={-6} /><Vo f={f} x={1450} y={1800} gesto="segura" expr="curioso" look={-0.6} flip />
    <Selo f={f} t="VERGONHA" y={360} de={wt(10, 'vergonha') - 3} size={90} cor="#e0583a" /></Palco>);
  return (<Palco cam={[lerp(1000, 1300, smooth(ramp(f, pe, D(10)))), 1250, zoom(f - pe, 1.2), 1.05]} luz="vivo"><Rua f={f} /><Poste x={1880} />
    <Lipe f={f} x={700} y={1810} expr="desconfiado" gesto="aponta" look={0.8} />
    <Vo f={f} x={lerp(1200, 1750, easeOut(ramp(f, pe + 8, pe + 50)))} y={1800} h={820} walk={f < pe + 50 ? 0.5 : 0} gesto={f < pe + 50 ? null : 'maos_peito'} expr="preocupado" look={-0.6} />
    <TextoPalco f={f} t="LÁ NA ESQUINA!" x={1080} y={920} de={wt(10, 'esquina') - 4} size={70} rot={-5} /></Palco>);
};
// 11: Até que chegou a festa da família. A vó fez até bolo de fubá.
const s11 = (f) => {
  const av = wt(11, 'vo') - 6;
  if (f < av) return (<Palco cam={[1104, lerp(800, 1150, smooth(ramp(f, 0, av))), zoom(f, 1.2), 1.05]} luz="vivo"><Escola f={f} /><Faixa f={f} />
    <Confete f={f} de={wt(11, 'festa') - 4} n={60} y={100} /></Palco>);
  return (<Palco cam={[1104, 1250, zoom(f - av, 1.5), 1.3]} luz="vivo"><Cozinha f={f} />
    <Vo f={f} x={1104} y={1300 + 0.28 * 920} gesto="comemora" expr="sorriso" look={0} sombra={false} /><MesaFrente />
    <Bolo x={1104} y={1300} s={0.9} /><Brilho x={1250} y={1150} r={36 + 10 * Math.sin(f * 0.4)} /><Poeira f={f} x={1104} y={1120} de={wt(11, 'fuba') - 4} r={220} /></Palco>);
};
// 12: Na véspera, o Lipe disse: Vó, amanhã não vai, tá? Seu cabelo me dá vergonha.
const s12 = (f) => {
  const vo = wt(12, 'Vo') - 3, se = wt(12, 'Seu') - 3, B = boca(12, f, 'Vo', 'vergonha');
  if (f < vo) return (<Palco cam={[1130, 1250, zoom(f, 1.15), 1.05]} luz="tarde"><Sala luz="tarde" f={f} />
    <Vo f={f} x={1400} y={1800} gesto="segura" expr="sorriso" look={-0.6} flip /><Bolo x={1270} y={1440} s={0.45} />
    <Lipe f={f} x={850} y={1810} expr="desconfiado" gesto="cintura" look={0.7} /></Palco>);
  if (f < se) return (<><Palco cam={[1080, 1200, zoom(f - vo, 1.5), 1.3, kick(f, vo + 3, 1.2)]} luz="tarde"><Sala luz="tarde" f={f} />
    <Vo f={f} x={1400} y={1800} gesto="segura" expr="curioso" look={-0.6} flip /><Bolo x={1270} y={1440} s={0.45} />
    <Lipe f={f} x={850} y={1810} expr="bravo" gesto="aponta" look={0.7} boca={B} /></Palco>
    <Balao f={f} t="VÓ, AMANHÃ NÃO VAI, TÁ?" x={540} y={330} de={vo + 2} size={62} /></>);
  return (<><Desf f={f} de={se} luz="tarde"><Sala luz="tarde" f={f} /></Desf><CloseLipe f={f} expr="bravo" look={0.5} boca={B} shake={0.5} />
    <Balao f={f} t="SEU CABELO ME DÁ VERGONHA." x={540} y={330} de={se + 2} size={62} /></>);
};
// 13: A vó não disse nada. Guardou o bolo. E foi pro quarto.
const s13 = (f) => {
  const gu = wt(13, 'Guardou') - 3;
  if (f < gu) return (<><Desf f={f} de={0} luz="tarde" z0={1.3}><Sala luz="tarde" f={f} /></Desf><CloseVo f={f} expr="preocupado" look={0.3} lagrima={0} />
    <Selo f={f} t="..." y={360} de={wt(13, 'nada') - 3} size={100} cor="#555" /></>);
  const ee = wt(13, 'foi') - 6;
  return (<Palco cam={[lerp(1104, 1500, smooth(ramp(f, ee, D(13)))), 1250, zoom(f - gu, 1.35), 1.2]} luz="tarde"><Cozinha luz="tarde" f={f} />
    <Vo f={f} x={f < ee ? 1000 : lerp(1000, 2300, easeOut(ramp(f, ee, D(13) + 10)))} y={1800} gesto={f < ee ? 'segura' : null} expr="preocupado" look={0.6} walk={f >= ee ? 0.5 : 0} />
    <Bolo x={1300} y={1300} s={0.7} pano={easeOut(ramp(f, gu + 4, gu + 16))} /></Palco>);
};
// 14: Plim. Nasceu mais um fio branco. Mas, dessa vez, a vó chorou.
const s14 = (f) => {
  const ma = wt(14, 'Mas') - 3, sy = 1390 + 0.28 * 920 - 60;
  if (f < ma) return (<Palco cam={[1500, 1150, zoom(f, 1.5), 1.3]} luz="noite_fab"><Quarto luz="noite" f={f} />
    <Vo f={f} x={1500} y={1800} gesto="maos_peito" expr="preocupado" look={-0.3} />
    <Fio f={f} de={2} x={topo(1500, 1800, 920)[0] + 40} y={topo(1500, 1800, 920)[1] - 60} s={1.1} /></Palco>);
  return (<><Desf f={f} de={ma} luz="noite_fab"><Quarto luz="noite" f={f} /></Desf>
    <CloseVo f={f} expr="preocupado" look={0} lagrima={ramp(f, wt(14, 'chorou') - 6, wt(14, 'chorou') + 4) > 0 ? ((f - wt(14, 'chorou')) / 30 + 1) % 1 : 0} /></>);
};
// 15: De noite, o Lipe achou um fio branco no sofá. Encostou no ouvido. E o fio... falava.
const s15 = (f) => {
  const en = wt(15, 'Encostou') - 3;
  if (f < en) { const so = wt(15, 'sofa') - 3;
    return (<Palco cam={[1104, 1250, zoom(f, 1.6), 1.35]} luz="noite_fab"><Sala luz="noite" f={f} />
      <LipeP f={f} x={1104} y={1810} expr={f < so ? 'curioso' : 'desconfiado'} gesto={f < so ? 'segura' : 'aponta'} look={0.3} />
      <Fio f={f} de={4} x={1250} y={1320} s={0.9} rot={70} plim={false} /></Palco>); }
  const fa = wt(15, 'falava') - 3;
  return (<><Desf f={f} de={en} luz="noite_fab"><Sala luz="noite" f={f} /></Desf>
    <CloseLipeP f={f} expr={f < fa ? 'curioso' : 'choque'} look={0.8} />
    <Tela><FioOrelha f={f} de={en + 2} ondas={f >= fa} /></Tela></>);
};
// 16: Era a voz da vó: Será que o Lipe chegou bem?
const s16 = (f) => {
  const se = wt(16, 'Sera') - 3;
  return (<><Desf f={f} de={0} luz="noite_fab" z0={1.35}><Sala luz="noite" f={f} /></Desf>
    <CloseLipeP f={f} expr="choque" look={0.4} shake={0.2} />
    <Tela><FioOrelha f={f} de={-10} ondas /></Tela>
    <Selo f={f} t="A VOZ DA VÓ" y={330} de={wt(16, 'voz') - 4} size={70} cor="#9b6bb5" />
    {f >= se && <Balao f={f} t="SERÁ QUE O LIPE CHEGOU BEM?" x={540} y={330} de={se} size={60} cor="#7a3fa0" />}</>);
};
// 17: Ele pegou outro: Será que o Lipe comeu? E outro: Será que riram dele na escola?
const s17 = (f) => {
  const o2 = wt(17, 'outro', 1) - 3;
  if (f < o2) return (<><Palco cam={[1104, 1250, zoom(f, 1.7), 1.45]} luz="noite_fab"><Sala luz="noite" f={f} />
    <LipeP f={f} x={1104} y={1810} expr="curioso" gesto="segura" look={0.3} />
    <Fio f={f} de={6} x={1050} y={1590} s={0.7} plim={false} /></Palco>
    <Balao f={f} t="SERÁ QUE O LIPE COMEU?" x={540} y={330} de={wt(17, 'Sera') - 3} size={62} cor="#7a3fa0" /></>);
  return (<><Palco cam={[1104, 1200, zoom(f - o2, 1.35), 1.2, 1.5 * Math.sin(f * 0.1)]} luz="noite_fab"><Sala luz="noite" f={f} />
    <LipeP f={f} x={1104} y={1810} expr="choque" gesto="up" look={0} />
    {Array.from({length: 8}, (_, i) => <Fio key={i} f={f} de={o2 + i * 4} x={700 + i * 110} y={1150 - 120 * Math.sin(f * 0.05 + i) - (i % 2) * 120} s={0.6} rot={i * 25 - 80} plim={false} />)}</Palco>
    <Balao f={f} t="SERÁ QUE RIRAM DELE NA ESCOLA?" x={540} y={330} de={wt(17, 'Sera', 1) - 3} size={58} cor="#7a3fa0" /></>);
};
// 18: Ele correu pro travesseiro da vó. Centenas de fios. Todos falavam o nome dele.
const s18 = (f) => {
  const ce = wt(18, 'Centenas') - 3;
  if (f < ce) return (<Palco cam={[1600, 1200, zoom(f, 1.35), 1.2]} luz="noite_fab"><Quarto luz="noite" f={f} />
    <VoDeitada f={f} brilho={0.4} /><LipeP f={f} x={lerp(700, 1300, easeOut(ramp(f, 0, ce - 4)))} y={1810} expr="curioso" look={0.8} run={f < ce - 4 ? 1 : null} gesto={f < ce - 4 ? null : 'segura'} /></Palco>);
  const to = wt(18, 'Todos') - 3;
  return (<><Palco cam={[1700, 1180, zoom(f - ce, 1.6), 1.4]} luz="noite_fab" desfoque={14}><Quarto luz="noite" f={f} /><VoDeitada f={f} /></Palco>
    <Tela><Travesseiro f={f} />
      {f >= to && ['LIPE', 'LIPE', 'LIPE', 'LIPE', 'LIPE'].map((t, i) => <TextoPalco key={i} f={f} t={t} x={260 + i * 150} y={720 - ((f - to + i * 9) * 4) % 300} de={to + i * 3} size={50} rot={(i % 2 ? 6 : -6)} cor="#ffd640" />)}</Tela>
    <Selo f={f} t="CENTENAS DE FIOS" y={330} de={ce + 2} size={76} cor="#9b6bb5" /></>);
};
// 19: Não era branco de idade. Era branco de Lipe. E o fio de hoje: Será que o meu neto tem vergonha de mim?
const s19 = (f) => {
  const fh = wt(19, 'hoje') - 12;
  if (f < fh) return (<><Desf f={f} de={0} luz="noite_fab"><Quarto luz="noite" f={f} /></Desf>
    <CloseLipeP f={f} expr={f < wt(19, 'Era') - 3 ? 'preocupado' : 'choque'} look={0} lagrima={0.5 * ramp(f, 10, 40) > 0 ? ((f / 30) % 1) : 0} />
    <Texto f={f} linhas={['BRANCO DE *LIPE*']} y={260} size={110} de={wt(19, 'Lipe') - 4} /></>);
  const se = wt(19, 'Sera') - 3;
  return (<><Palco cam={[1650, 1200, zoom(f - fh, 1.9), 1.6]} luz="noite_fab"><Quarto luz="noite" f={f} /><VoDeitada f={f} lagrima={((f / 30) % 1)} brilho={0.3} />
    <Fio f={f} de={fh + 4} x={1560} y={1060} s={0.8} rot={-30} plim={false} /></Palco>
    {f >= se && <Balao f={f} t="SERÁ QUE O MEU NETO TEM VERGONHA DE MIM?" x={540} y={330} de={se} size={56} cor="#7a3fa0" />}</>);
};
// 20: O mais antigo, lá no fundo do coque, dizia: Será que esse bebê vai gostar de mim?
const s20 = (f) => {
  const se = wt(20, 'Sera') - 3;
  if (f < se) return (<><Desf f={f} de={0} luz="noite_fab"><Quarto luz="noite" f={f} /></Desf>
    <Tela><CoqueN x={540} y={900} r={300} acesa={0.6} f={f} />
      <g transform={`translate(${540 + 30 * Math.sin(f * 0.2)},${lerp(900, 640, easeOut(ramp(f, 8, 40)))}) scale(1.4)`}><path d="M0,0 C-30,-40 30,-70 0,-110 C-30,-150 30,-180 5,-220" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" /><path d="M0,0 C-30,-40 30,-70 0,-110 C-30,-150 30,-180 5,-220" stroke="#ffe08a" strokeWidth={11} fill="none" strokeLinecap="round" /></g>
      <Brilho x={545} y={330} r={50 + 12 * Math.sin(f * 0.4)} /></Tela>
    <Selo f={f} t="O MAIS ANTIGO" y={1300} de={wt(20, 'antigo') - 4} size={80} cor="#e0a020" /></>);
  return (<><Palco cam={[1250, 1200, zoom(f - se, 1.6), 1.35]} luz="tarde"><Quarto luz="dia" f={f} estrelas={false} />
    <Vo f={f} x={1250} y={1800} gesto="segura" expr="sorriso" look={0} lagrima={((f / 30) % 1) * 0.8} />
    <Bebe x={1250} y={1800 - 225 * 920 / 760 - 40} s={0.9} f={f} /><Brilho x={1400} y={1300} r={36} /></Palco>
    <Balao f={f} t="SERÁ QUE ESSE BEBÊ VAI GOSTAR DE MIM?" x={540} y={330} de={se + 2} size={58} cor="#7a3fa0" /></>);
};
// 21: O Lipe acordou a vó: Desculpa, vó. Seu cabelo é a coisa mais bonita da cidade.
const s21 = (f) => {
  const se = wt(21, 'Seu') - 3, B = boca(21, f, 'Desculpa', 'cidade'), sy = 1390 + 0.28 * 920 - 40;
  if (f < se) return (<><Palco cam={[1600, 1200, zoom(f, 1.5), 1.3]} luz="noite_fab"><Quarto luz="noite" f={f} />
    <Vo f={f} x={1850} y={sy} gesto={f < wt(21, 'Desculpa') - 3 ? 'maos_peito' : 'abraco'} expr={f < wt(21, 'Desculpa') ? 'curioso' : 'sorriso'} look={-0.6} flip sombra={false} acesa={0.4} />
    <path d="M1560,1300 L2160,1300 L2160,1570 L1560,1570 Z" fill="#9b6bb5" stroke={INK} strokeWidth={9} />
    <LipeP f={f} x={1450} y={1810} expr="preocupado" gesto="abraco" look={0.7} boca={B} lagrima={0.4} /></Palco>
    <Balao f={f} t="DESCULPA, VÓ." x={540} y={330} de={wt(21, 'Desculpa') - 3} size={70} /></>);
  return (<><Desf f={f} de={se} luz="noite_fab"><Quarto luz="noite" f={f} /></Desf><CloseLipeP f={f} expr="sorriso" look={0.3} lagrima={((f / 30) % 1) * 0.7} boca={B} />
    <Balao f={f} t="SEU CABELO É A COISA MAIS BONITA DA CIDADE." x={540} y={320} de={se + 2} size={56} /></>);
};
// 22: No sábado, a vó foi de coque solto, de mão dada com o Lipe. Um menino riu, e o Lipe disse: Esse branco é meu.
const s22 = (f) => {
  const um = wt(22, 'Um') - 3, es = wt(22, 'Esse') - 3;
  if (f < um) { const so = wt(22, 'solto') - 4;
    return (<Palco cam={[lerp(1000, 1200, smooth(ramp(f, 0, um))), 1150, zoom(f, 1.15), 1.0]} luz="vivo"><Escola f={f} /><Faixa f={f} />
      <Vo f={f} x={lerp(500, 1200, easeOut(ramp(f, 0, um - 10)))} y={1800} solto={f >= so} acesa={1} walk={f < um - 10 ? 0.5 : 0} gesto={f < um - 10 ? null : 'acena'} expr="sorriso" look={0.4} />
      <Lipe f={f} x={lerp(220, 920, easeOut(ramp(f, 0, um - 10)))} y={1810} walk={f < um - 10 ? 0.5 : 0} gesto={f < um - 10 ? null : 'comemora'} expr="sorriso" look={0.6} />
      <Pufe f={f} x={lerp(500, 1200, easeOut(ramp(f, 0, um - 10)))} y={700} de={so} r={260} /><Confete f={f} de={so} n={70} y={100} /></Palco>); }
  if (f < es) { const ri = wt(22, 'riu') - 3;
    return (<Palco cam={[800, 1250, zoom(f - um, 1.6), 1.35]} luz="vivo"><Escola f={f} />
      <Pessoa f={f} x={650} y={1810} h={KID} {...GENTE[0]} seed={40} expr={f < ri ? 'curioso' : 'sorriso'} gesto="aponta" look={0.7} boca={f >= ri ? fala(f) : 0} />
      <Vo f={f} x={1350} y={1800} solto acesa={1} gesto="segura" expr="curioso" look={-0.6} flip /><Lipe f={f} x={1050} y={1810} expr="desconfiado" gesto="cintura" look={-0.7} flip />
      {f >= ri && <TextoPalco f={f} t="HA HA!" x={760} y={1000} de={ri} size={80} rot={-6} cor="#ffd640" />}</Palco>); }
  return (<><Desf f={f} de={es}><Escola f={f} /></Desf><CloseLipe f={f} expr="sorriso" look={-0.3} boca={boca(22, f, 'Esse', 'meu')} />
    <Balao f={f} t="ESSE BRANCO É MEU." x={540} y={330} de={es + 2} size={72} /></>);
};
// 23: E, de noite, plim. O primeiro fio branco do Lipe. Encostou no ouvido: Será que a vó tá bem?
const s23 = (f) => {
  const pr = wt(23, 'primeiro') - 8, en = wt(23, 'Encostou') - 3;
  if (f < pr) { const pl = wt(23, 'plim') - 2, [tx, ty] = topo(1104, 1810, KID);
    return (<Palco cam={[1104, 1200, zoom(f, 1.9), 1.6]} luz="noite_fab"><Quarto luz="noite" f={f} />
      <LipeP f={f} x={1104} y={1810} expr={f < pl ? 'neutro' : 'choque'} gesto={f < pl ? 'segura' : 'up'} look={0} />
      <Fio f={f} de={pl} x={tx + 30} y={ty + 20} s={0.8} /></Palco>); }
  if (f < en) return (<><Desf f={f} de={pr} luz="noite_fab"><Quarto luz="noite" f={f} /></Desf><CloseLipeP f={f} expr="curioso" look={0} />
    <Tela><FioLipe f={f} de={-10} /></Tela><Selo f={f} t="O PRIMEIRO" y={330} de={pr + 4} size={84} cor="#e0a020" /></>);
  const se = wt(23, 'Sera') - 3;
  return (<><Desf f={f} de={en} luz="noite_fab" z0={1.3}><Quarto luz="noite" f={f} /></Desf><CloseLipeP f={f} expr={f < se ? 'curioso' : 'sorriso'} look={0.7} />
    <Tela><FioLipe f={f} de={-10} /><FioOrelha f={f} de={en + 2} ondas={f >= se} /></Tela>
    {f >= se && <Balao f={f} t="SERÁ QUE A VÓ TÁ BEM?" x={540} y={330} de={se} size={64} cor="#3e6fb8" />}</>);
};
// 24: E o vizinho? Agora jura que a rua tem duas luas.
const s24 = (f) => {
  const lu = wt(24, 'luas') - 4;
  return (<Palco cam={[lerp(1080, 1140, smooth(ramp(f, 0, D(24)))), 1150, 1.02 * (1 + 0.0008 * f), 1.0]} luz="noite_fab"><Rua luz="noite" f={f} />
    <Pessoa f={f} x={760} y={1800} h={ADU} {...GENTE[2]} seed={23} expr={f < lu ? 'curioso' : 'choque'} gesto={f < lu ? 'cabeca' : 'aponta'} look={0.7} boca={f > lu - 25 ? fala(f) : 0} />
    <circle cx={1450} cy={1060} r={330} fill="url(#kBrilho)" /><circle cx={1180} cy={1260} r={260} fill="url(#kBrilho)" /><circle cx={1180} cy={1260} r={200} fill="url(#kBrilho)" />
    <Vo f={f} x={1450} y={1800} solto acesa={1} walk={0.4} expr="sorriso" look={-0.3} flip gesto="abraco" />
    <Lipe f={f} x={1180} y={1810} walk={0.4} expr="sorriso" look={-0.4} flip gesto="abraco" />
    <TextoPalco f={f} t="DUAS LUAS?!" x={1020} y={900} de={lu} size={90} rot={-6} cor="#ffd640" /></Palco>);
};
// 25: Cada cabelo branco da vó tem o seu nome.
const s25 = (f) => (<><Palco cam={[lerp(1104, 1125, smooth(ramp(f, 0, 150))), lerp(1300, 1260, smooth(ramp(f, 0, 150))), 1.45 * (1 + 0.0014 * f), 1.25]} luz="tarde"><Quintal luz="tarde" f={f} />
  <Vo f={f} x={1250} y={1800} solto acesa={0.8} expr="sorriso" look={-0.6} gesto="abraco" flip />
  <Lipe f={f} x={950} y={1810} expr="sorriso" look={0.6} gesto="abraco" />
  <Fio f={f} de={-20} x={topo(950, 1810, KID)[0] + 25} y={topo(950, 1810, KID)[1] + 20} s={0.5} plim={false} /></Palco>
  <Moral f={f} de={2} size={88} linhas={['CADA CABELO *BRANCO*', 'DA VÓ TEM', 'O SEU *NOME*.']} /></>);

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24, s25];
