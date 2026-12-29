// Fábula "O irmão copião" (30/12/2026) — original, com as MUDANÇAS DE 05/12.
// Nesta cidade, quem admira alguém anda igualzinho a ele. O pulinho do Lipe nunca foi dele: era do Nino.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, SofaFrente, Quarto, Rua, Patio, Escola, Quintal,
  Brilho, Poeira, Pufe, TextoPalco, Cachorro,
  LIPE, LIPE_PIJAMA, PAI, MAE, VO, GENTE, KID, ADU, INK, mul,
  wt, boca, dur, lerp, ramp, smooth, easeOut, back, kick, camClose} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const Tela = ({children}) => (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>{children}</svg>);
const fala = (f, v = 0.5) => 0.25 + v * Math.abs(Math.sin(f * 0.5));
const NINO = {...LIPE, cabelo: '#8a5a2e', roupa: '#5aa36f', calca: '#3e6fb8'};
const NINO_PIJAMA = {...NINO, roupa: '#f2a6b8', calca: '#d98aa0'};
const RAFA = {...GENTE[3], bone: '#e0322a', roupa: '#2f2f3a', calca: '#3e6fb8'};
const NH = 500;
const CARTEIRO = {...GENTE[2], bone: '#4d79b3', roupa: '#4d79b3'};
const VIZ = GENTE[0];

// ---------------------------------------------------------------- o pulinho
/** altura do pulinho: anda 3 passos (~30 quadros) e dá 1 pulinho (12 quadros) */
const PER = 42;
const hop = (f, h = KID, off = 0) => { const ph = (((f + off) % PER) + PER) % PER; return ph < PER - 12 ? 0 : Math.sin(Math.PI * (ph - (PER - 12)) / 12) * h * 0.24; };
const noAr = (f, off = 0) => { const ph = (((f + off) % PER) + PER) % PER; return ph >= PER - 12; };
/** pessoa que anda com pulinho */
const Pula = ({f, y, h = KID, off = 0, pula = true, ...p}) => (<Pessoa f={f} h={h} {...p} y={y - (pula ? hop(f, h, off) : 0)} walk={pula && noAr(f, off) ? 0 : p.walk}
  gesto={pula && noAr(f, off) ? 'up' : p.gesto} />);
const Lipe = (p) => <Pula h={KID} seed={2} {...LIPE} {...p} />;
const LipeP = (p) => <Pula h={KID} seed={2} {...LIPE_PIJAMA} {...p} />;
const Nino = (p) => <Pula h={NH} seed={4} {...NINO} {...p} />;
const NinoP = (p) => <Pula h={NH} seed={4} {...NINO_PIJAMA} {...p} />;
const Pai = (p) => <Pessoa h={ADU} seed={9} {...PAI} {...p} />;
const Mae = (p) => <Pessoa h={ADU} seed={7} {...MAE} {...p} />;
const Rafa = ({reb = 1, ...p}) => <Pessoa h={KID} seed={11} {...RAFA} tilt={reb * 9 * Math.sin((p.f || 0) * 0.28)} {...p} />;
const Desf = ({f, de = 0, luz = 'vivo', children, z0 = 1.2}) => (<Palco cam={[1104, 1150, camClose(f, z0, 1.0, de), 1.0]} luz={luz} desfoque={14}>{children}</Palco>);
const CL = (p) => <Close s={0.86} {...LIPE} {...p} />;
const CLP = (p) => <Close s={0.86} {...LIPE_PIJAMA} {...p} />;
const CN = (p) => <Close s={0.8} {...NINO} {...p} />;
const CNP = (p) => <Close s={0.8} {...NINO_PIJAMA} {...p} />;
const CP = (p) => <Close s={0.76} {...PAI} {...p} />;
const Verm = ({f, de}) => <div style={{position: 'absolute', inset: 0, background: '#ff2a2a', opacity: 0.22 * ramp(f, de, de + 10), mixBlendMode: 'multiply'}} />;

// ---------------------------------------------------------------- objetos e cenários
const Buraco = ({x, y}) => (<g><ellipse cx={x} cy={y} rx={120} ry={30} fill="#2a2330" stroke={INK} strokeWidth={8} /><ellipse cx={x} cy={y - 6} rx={90} ry={16} fill="#120c16" /></g>);
const Envelope = ({x, y, s = 1, rot = 0, t = 'CONTA DE LUZ'}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-150} y={-95} width={300} height={190} fill="#fffbea" stroke={INK} strokeWidth={8} /><path d="M-150,-95 L0,10 L150,-95" fill="none" stroke={INK} strokeWidth={7} />
  <text x={0} y={70} textAnchor="middle" fontFamily="Anton" fontSize={38} fill="#e0322a">{t}</text></g>);
/** cachorro em pé nas patas de trás, de boné de carteiro e bolsa */
const CachorroCarteiro = ({f, x, y, s = 1.1, env = false}) => { const c = '#d9a05b', p = Math.sin(f * 0.45) * 0.35, b = Math.abs(Math.sin(f * 0.45)) * 14, r = Math.sin(f * 0.6) * 18;
  return (<g transform={`translate(${x},${y - b}) scale(${s})`}>
  <ellipse cx={0} cy={b + 6} rx={120} ry={16} fill="rgba(20,10,30,.25)" />
  <path d={`M-60,-180 Q-150,${-230 - r} -160,${-300 - r}`} stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" /><path d={`M-60,-180 Q-150,${-230 - r} -160,${-300 - r}`} stroke={c} strokeWidth={18} fill="none" strokeLinecap="round" />
  {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 40},-150) rotate(${sd * p * 57})`}><rect x={-22} y={0} width={44} height={150} rx={18} fill={mul(c, 0.88)} stroke={INK} strokeWidth={7} /><ellipse cx={8} cy={150} rx={34} ry={16} fill={mul(c, 0.7)} stroke={INK} strokeWidth={6} /></g>)}
  <ellipse cx={0} cy={-280} rx={95} ry={150} fill={c} stroke={INK} strokeWidth={8} /><ellipse cx={0} cy={-250} rx={55} ry={95} fill={mul(c, 1.18)} />
  {[-1, 1].map((sd) => <rect key={sd} x={sd * 70 - 18} y={-380} width={36} height={140} rx={16} transform={`rotate(${sd * -25 - (sd > 0 ? 40 * Math.sin(f * 0.3) : 0)},${sd * 70},-380)`} fill={c} stroke={INK} strokeWidth={7} />)}
  <circle cx={0} cy={-480} r={90} fill={c} stroke={INK} strokeWidth={8} />
  <path d="M-80,-530 Q-140,-460 -95,-420 Q-60,-480 -80,-530 Z M80,-530 Q140,-460 95,-420 Q60,-480 80,-530 Z" fill={mul(c, 0.7)} stroke={INK} strokeWidth={6} />
  <ellipse cx={0} cy={-445} rx={48} ry={32} fill={mul(c, 1.15)} stroke={INK} strokeWidth={6} /><ellipse cx={0} cy={-462} rx={18} ry={12} fill={INK} />
  <circle cx={-34} cy={-500} r={15} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={34} cy={-500} r={15} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={-32} cy={-498} r={7} fill={INK} /><circle cx={36} cy={-498} r={7} fill={INK} />
  <path d="M-80,-540 Q0,-640 80,-540 Z" fill="#4d79b3" stroke={INK} strokeWidth={7} /><rect x={-10} y={-552} width={120} height={22} rx={8} fill="#3a5f96" stroke={INK} strokeWidth={6} />
  <line x1={-70} y1={-390} x2={60} y2={-200} stroke="#5a3a22" strokeWidth={10} /><rect x={20} y={-240} width={130} height={100} rx={14} fill="#8a5a32" stroke={INK} strokeWidth={7} />
  {env && <Envelope x={180} y={-430} s={0.55} rot={-8 + 4 * Math.sin(f * 0.2)} />}
</g>); };
const Coracoes = ({f, x, y}) => <g>{[0, 1, 2].map((i) => { const t = ((f + i * 14) % 42) / 42; return <path key={i} transform={`translate(${x + (i - 1) * 60 + 20 * Math.sin(f * 0.1 + i)},${y - t * 220}) scale(${0.9 - t * 0.3})`} opacity={1 - t} d="M0,30 C-60,-20 -30,-60 0,-25 C30,-60 60,-20 0,30 Z" fill="#e0322a" stroke={INK} strokeWidth={6} />; })}</g>;
const Padaria = () => (<g>
  <rect x={0} y={0} width={2208} height={1600} fill="#f6e1b8" />
  <rect x={0} y={1600} width={2208} height={608} fill="#c9b8a0" /><line x1={0} y1={1600} x2={2208} y2={1600} stroke={INK} strokeWidth={10} />
  <rect x={300} y={360} width={1608} height={220} rx={24} fill="#c8643a" stroke={INK} strokeWidth={10} />
  <text x={1104} y={515} textAnchor="middle" fontFamily="Anton" fontSize={150} fill="#fff6e2">PADARIA</text>
  {Array.from({length: 9}, (_, i) => <path key={i} d={`M${300 + i * 179},580 l179,0 l0,70 q-45,40 -90,0 q-45,40 -89,0 Z`} fill={i % 2 ? '#fff6e2' : '#e0583a'} stroke={INK} strokeWidth={6} />)}
  <rect x={300} y={700} width={1608} height={620} fill="#9fd0e8" stroke={INK} strokeWidth={10} />
  {[0, 1, 2].map((r) => <rect key={r} x={340} y={1000 + r * 100} width={1528} height={20} fill="#8a5a32" />)}
  {Array.from({length: 14}, (_, i) => <ellipse key={i} cx={420 + i * 105} cy={985 + (i % 3) * 100} rx={46} ry={26} fill="#e0a04a" stroke={INK} strokeWidth={6} />)}
  <rect x={0} y={1320} width={2208} height={280} fill="#e8d3b0" stroke={INK} strokeWidth={8} />
</g>);
/** espelho de pé (palco 2208); reflexo = children, desenhados espelhados dentro da moldura */
const Espelho = ({x = 1350, y0 = 640, w = 420, h = 1080, children}) => (<g>
  <defs><clipPath id="clipEsp"><rect x={x - w / 2} y={y0} width={w} height={h} rx={40} /></clipPath></defs>
  <rect x={x - w / 2} y={y0} width={w} height={h} rx={40} fill="#cfe8f4" />
  <g clipPath="url(#clipEsp)" opacity={0.85}>{children}</g>
  <path d={`M${x - w / 2 + 60},${y0 + 120} l90,-80 M${x - w / 2 + 60},${y0 + 240} l180,-160`} stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.7} />
  <rect x={x - w / 2} y={y0} width={w} height={h} rx={40} fill="none" stroke="#8a5a32" strokeWidth={30} /><rect x={x - w / 2} y={y0} width={w} height={h} rx={40} fill="none" stroke={INK} strokeWidth={8} />
  <path d={`M${x - 120},${y0 + h} L${x - 180},${y0 + h + 150} M${x + 120},${y0 + h} L${x + 180},${y0 + h + 150}`} stroke={INK} strokeWidth={14} strokeLinecap="round" />
</g>);
/** TV da sala com o vídeo antigo (palco 2208) */
const TV = ({f, x = 1104, y = 520, w = 900, h = 560, children}) => (<g>
  <rect x={x - w / 2 - 30} y={y - 30} width={w + 60} height={h + 60} rx={30} fill="#2a2d3a" stroke={INK} strokeWidth={10} />
  <svg x={x - w / 2} y={y} width={w} height={h} viewBox="0 0 2208 1370" preserveAspectRatio="xMidYMid slice">{children}</svg>
  <rect x={x - 80} y={y + h + 30} width={160} height={70} fill="#5a5f6b" stroke={INK} strokeWidth={7} />
</g>);
/** o vídeo antigo: sala em sépia, o Nino bebê dando os primeiros passos (e o Lipe pequeno atrás) */
const VideoAntigo = ({f, passo = 0, lipe = 0, txt = null}) => {
  const bx = lerp(900, 1600, ramp(f, 0, 260)) + passo * 0, lx = lerp(300, 1000, ramp(f, 0, 260));
  return (<g>
    <rect x={0} y={0} width={2208} height={1370} fill="#f2dcae" />{Array.from({length: 8}, (_, i) => <rect key={i} x={i * 290} y={0} width={140} height={1000} fill="#ead09c" />)}
    <rect x={0} y={1000} width={2208} height={370} fill="#c8a070" /><line x1={0} y1={1000} x2={2208} y2={1000} stroke={INK} strokeWidth={8} />
    <rect x={1700} y={560} width={360} height={440} rx={30} fill="#d98a5a" stroke={INK} strokeWidth={8} />
    <Pula f={f} x={bx} y={1300} h={620} seed={4} {...NINO} walk={0.5} gesto="up" expr="sorriso" look={0.6} off={0} />
    {lipe > 0 && <g opacity={lipe}><Pula f={f} x={lx} y={1320} h={880} seed={2} {...LIPE} walk={0.5} gesto="acena" expr="sorriso" look={0.7} off={4} /></g>}
    <rect x={0} y={0} width={2208} height={1370} fill="#a0784a" opacity={0.18} />
    {Array.from({length: 6}, (_, i) => <line key={i} x1={(i * 397 + f * 37) % 2208} y1={0} x2={(i * 397 + f * 37) % 2208 + 10} y2={1370} stroke="#fff" strokeWidth={3} opacity={0.35} />)}
    <circle cx={110} cy={110} r={30} fill="#e0322a" opacity={f % 30 < 15 ? 1 : 0.2} /><text x={160} y={132} fontFamily="Anton" fontSize={70} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">REC</text>
    {txt && <text x={1104} y={260} textAnchor="middle" fontFamily="Anton" fontSize={150} fill="#ffd640" stroke={INK} strokeWidth={14} paintOrder="stroke">{txt}</text>}
  </g>);
};
/** um passo contado (1, 2, 3...) que pula em cima do bebê */
const Conta = ({f, ws, rot = -5}) => { const i = ws.filter((w) => f >= w).length - 1; if (i < 0) return null; const t = ['UM', 'DOIS', 'TRÊS', 'PULINHO!'][i];
  return <TextoPalco f={f} t={t} x={540} y={430} de={ws[i]} size={i === 3 ? 130 : 120} rot={rot} cor={i === 3 ? '#ffd640' : '#ffffff'} />; };
const Turma = ({f, ri = 0, reb = 1, xs = [450, 1750, 2000], y = 1810}) => xs.map((x, i) => <Pessoa key={x} f={f} x={x} y={y} h={KID} {...GENTE[[0, 4, 1, 2][i % 4]]} seed={60 + i}
  expr="sorriso" gesto={ri ? (i % 2 ? 'aponta' : 'comemora') : 'cintura'} look={x < 1104 ? 0.7 : -0.7} flip={x > 1104} tilt={reb * 9 * Math.sin(f * 0.28)} boca={ri ? fala(f + i * 4) : 0} />);

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, quem admira alguém anda igualzinho a ele.
const s0 = (f) => {
  if (f < CAPA) return (<><Palco cam={[1104, 1150, 1.05 + 0.002 * f, 1.0, -2]} luz="vivo" desfoque={14}><Rua f={f} /></Palco>
    <CL f={f} expr="choque" look={-0.5} s={0.8 + 0.0014 * f} shake={0.3} />
    <Texto f={f} linhas={['NESTA CIDADE, QUEM *ADMIRA*', 'ALGUÉM ANDA', '*IGUALZINHO* A ELE']} y={110} size={84} stagger={0} de={-8} /></>);
  const ig = wt(0, 'igualzinho') - 4;
  if (f < ig) return (<Palco cam={[lerp(900, 1200, smooth(ramp(f, CAPA, ig))), 1250, zoom(f, 1.2), 1.05]} luz="vivo"><Rua f={f} />
    <Pessoa f={f} x={lerp(600, 1000, ramp(f, CAPA, ig + 40))} y={1800} h={ADU} {...GENTE[1]} seed={21} walk={0.6} expr="sorriso" look={0.5} />
    <Pessoa f={f} x={lerp(1250, 1650, ramp(f, CAPA, ig + 40))} y={1800} h={ADU} {...GENTE[2]} seed={22} walk={0.6} expr="curioso" look={-0.5} />
    <Coracoes f={f} x={1450} y={700} /><Selo f={f} t="QUEM ADMIRA..." y={360} de={wt(0, 'admira') - 3} size={84} cor="#e0583a" /></Palco>);
  return (<Palco cam={[1250, 1300, zoom(f - ig, 1.45), 1.25]} luz="vivo"><Rua f={f} />
    {[0, 1].map((k) => <Pessoa key={k} f={f} x={lerp(950, 1150, ramp(f, ig, ig + 60)) + k * 420} y={1800} h={ADU} {...GENTE[k ? 2 : 1]} seed={21 + k} walk={0.8} gesto="acena" tilt={6 * Math.sin(f * 0.32)} expr="sorriso" look={0.6} />)}
    <Selo f={f} t="...ANDA IGUALZINHO!" y={360} de={ig} size={80} cor="#3e6fb8" /></Palco>);
};
// 1: E o Lipe tinha um problema: Meu irmão anda igualzinho a mim. Ele tropeça até no mesmo buraco!
const s1 = (f) => {
  const me = wt(1, 'Meu') - 4, el = wt(1, 'Ele') - 4, tr = wt(1, 'tropeca') - 3, bu = wt(1, 'buraco') - 3, B = boca(1, f, 'Meu', 'buraco');
  if (f < me) return (<><Desf f={f} de={0}><Rua f={f} /></Desf><CL f={f} expr="preocupado" look={0.3} /><Selo f={f} t="O PROBLEMA" y={360} de={wt(1, 'problema') - 4} size={84} cor="#e0583a" /></>);
  if (f < el) return (<Palco cam={[lerp(1000, 1250, smooth(ramp(f, me, el))), 1300, zoom(f - me, 1.45), 1.25]} luz="vivo"><Rua f={f} />
    <Lipe f={f} x={lerp(1050, 1350, ramp(f, me, el + 20))} y={1810} walk={0.6} gesto="aponta" expr="desconfiado" look={-0.6} boca={B} pula={false} />
    <Nino f={f} x={lerp(650, 950, ramp(f, me, el + 20))} y={1810} walk={0.6} gesto="aponta" expr="desconfiado" look={0.6} pula={false} /></Palco>);
  const caiL = ramp(f, tr, tr + 6), caiN = ramp(f, bu, bu + 6);
  return (<Palco cam={[1250, 1350, zoom(f - el, 1.3), 1.15, kick(f, tr + 3, 1) + kick(f, bu + 3, 1)]} luz="vivo"><Rua f={f} /><Buraco x={1450} y={1800} /><Buraco x={1000} y={1800} />
    <Lipe f={f} x={1450} y={1810 + 30 * caiL} tilt={-28 * caiL} gesto={f < tr ? 'aponta' : 'up'} expr={f < tr ? 'sorriso' : 'choque'} look={0.4} boca={B} pula={false} />
    <Nino f={f} x={1000} y={1810 + 30 * caiN} tilt={-28 * caiN} gesto={f < bu ? 'acena' : 'up'} expr={f < bu ? 'sorriso' : 'choque'} look={0.6} pula={false} />
    <TextoPalco f={f} t="TOC!" x={1500} y={1150} de={tr} size={110} rot={-8} cor="#ffd640" /><TextoPalco f={f} t="TOC!" x={1000} y={1150} de={bu} size={110} rot={6} cor="#ffd640" /></Palco>);
};
// 2: Funciona assim: o cachorro da vizinha admira o carteiro. Agora anda em duas patas e entrega até conta de luz.
const s2 = (f) => {
  const ag = wt(2, 'Agora') - 4, co = wt(2, 'conta') - 4;
  if (f < ag) return (<Palco cam={[1250, 1350, zoom(f, 1.35), 1.2]} luz="vivo"><Rua f={f} />
    <Pessoa f={f} x={lerp(1900, 1550, ramp(f, 0, ag))} y={1800} h={ADU} {...CARTEIRO} seed={31} walk={0.6} gesto="acena" expr="sorriso" look={-0.6} flip />
    <Cachorro f={f} x={850} y={1800} h={320} /><Coracoes f={f} x={1000} y={1350} />
    <Selo f={f} t="O CACHORRO ADMIRA..." y={360} de={wt(2, 'cachorro') - 3} size={72} cor="#c8643a" /></Palco>);
  if (f < co) return (<Palco cam={[1150, 1300, zoom(f - ag, 1.5), 1.3]} luz="vivo"><Rua f={f} />
    <CachorroCarteiro f={f} x={lerp(850, 1200, ramp(f, ag, co + 10))} y={1800} />
    <TextoPalco f={f} t="EM DUAS PATAS!" x={1150} y={700} de={wt(2, 'patas') - 3} size={90} rot={-5} cor="#ffd640" /></Palco>);
  return (<Palco cam={[1300, 1300, zoom(f - co, 1.4), 1.25, kick(f, co + 12, 0.8)]} luz="vivo"><Rua f={f} />
    <CachorroCarteiro f={f} x={1050} y={1800} env />
    <Pessoa f={f} x={1650} y={1800} h={ADU} {...VIZ} seed={33} gesto="cabeca" expr="choque" look={-0.6} flip /></Palco>);
};
// 3: O pai anda de mão pra trás, igual ao vô. E a escola inteira rebola igual ao Rafa, o mais legal da sala.
const s3 = (f) => {
  const es = wt(3, 'escola') - 5, ra = wt(3, 'Rafa') - 4;
  if (f < es) return (<Palco cam={[lerp(1000, 1250, smooth(ramp(f, 0, es))), 1250, zoom(f, 1.2), 1.05]} luz="vivo"><Rua f={f} />
    <Pai f={f} x={lerp(700, 1050, ramp(f, 0, es))} y={1800} walk={0.6} braco_e={-0.35} braco_d={-0.35} expr="sorriso" look={0.6} />
    <Pessoa f={f} x={lerp(1300, 1650, ramp(f, 0, es))} y={1800} h={ADU * 0.94} seed={41} {...VO} roupa="#6b8f5a" penteado="careca" barba walk={0.6} braco_e={-0.35} braco_d={-0.35} expr="sorriso" look={0.6} />
    <Selo f={f} t="IGUAL AO VÔ" y={360} de={wt(3, 'vo') - 3} size={84} cor="#5a8a4a" /></Palco>);
  return (<Palco cam={[1104, 1300, zoom(f - es, 1.15), 1.0]} luz="vivo"><Patio f={f} />
    <Turma f={f} xs={[350, 650, 1600, 1900]} />
    <Rafa f={f} x={1104} y={1810} gesto="cintura" expr="sorriso" look={0} />
    <Selo f={f} t="O RAFA" y={360} de={ra} size={90} cor="#e0322a" /><TextoPalco f={f} t="O MAIS LEGAL" x={1104} y={900} de={wt(3, 'legal') - 3} size={80} rot={-4} cor="#ffd640" /></Palco>);
};
// 4: Mas atrás do Lipe só andava um: o Nino, o irmão de cinco anos.
const s4 = (f) => {
  const ni = wt(4, 'Nino') - 4;
  if (f < ni) return (<Palco cam={[lerp(900, 1150, smooth(ramp(f, 0, ni))), 1300, zoom(f, 1.35), 1.2]} luz="vivo"><Rua f={f} />
    <Lipe f={f} x={lerp(900, 1300, ramp(f, 0, ni + 20))} y={1810} walk={0.6} gesto="segura" expr="neutro" look={0.6} pula={false} />
    <Selo f={f} t="SÓ UM..." y={360} de={wt(4, 'um') - 3} size={84} cor="#3e6fb8" /></Palco>);
  return (<Palco cam={[1050, 1400, zoom(f - ni, 1.7), 1.45]} luz="vivo"><Rua f={f} />
    <Lipe f={f} x={1350} y={1810} gesto="cintura" expr="desconfiado" look={-0.7} pula={false} />
    <Nino f={f} x={900} y={1810 - Math.abs(Math.sin(f * 0.3)) * 40} gesto="acena" expr="sorriso" look={0.7} pula={false} /><Pufe f={f} x={900} y={1700} de={ni} />
    <Selo f={f} t="NINO, 5 ANOS" y={360} de={ni} size={88} cor="#5aa36f" /></Palco>);
};
// 5: E o Lipe tinha um jeito só dele: três passos e um pulinho.
const s5 = (f) => {
  const tr = wt(5, 'tres') - 4, pu = wt(5, 'pulinho') - 3;
  if (f < tr) return (<Palco cam={[1104, 1300, zoom(f, 1.4), 1.25]} luz="vivo"><Rua f={f} />
    <Lipe f={f} x={1104} y={1810} gesto="maos_peito" expr="sorriso" look={0} pula={false} /><Brilho x={900} y={1000} r={40 + 10 * Math.sin(f * 0.4)} />
    <Selo f={f} t="SÓ DELE" y={360} de={wt(5, 'dele') - 3} size={88} cor="#e0a020" /></Palco>);
  return (<Palco cam={[lerp(900, 1400, ramp(f, tr, D(5))), 1350, zoom(f - tr, 1.5), 1.3]} luz="vivo"><Rua f={f} />
    <Lipe f={f} x={lerp(800, 1500, ramp(f, tr, D(5)))} y={1810} walk={0.7} expr="sorriso" look={0.6} off={PER - 30 - (pu - tr) % PER + 0} />
    <Conta f={f} ws={[wt(5, 'tres') - 2, wt(5, 'passos') - 2, wt(5, 'e') - 2, pu]} /></Palco>);
};
// 6: Lá vinha o Nino atrás: três passos e um pulinho. Na fila do pão, na escola, até no banheiro.
const s6 = (f) => {
  const fi = wt(6, 'Na') - 4, ba = wt(6, 'ate') - 4;
  if (f < fi) return (<Palco cam={[lerp(900, 1300, ramp(f, 0, fi)), 1350, zoom(f, 1.35), 1.2]} luz="vivo"><Rua f={f} />
    <Lipe f={f} x={lerp(1100, 1700, ramp(f, 0, fi))} y={1810} walk={0.7} expr="sorriso" look={0.6} />
    <Nino f={f} x={lerp(600, 1200, ramp(f, 0, fi))} y={1810} walk={0.7} expr="sorriso" look={0.6} off={0} />
    <TextoPalco f={f} t="PULINHO!" x={lerp(600, 1200, ramp(f, 0, fi))} y={1050} de={wt(6, 'pulinho') - 3} size={80} rot={-6} cor="#ffd640" /></Palco>);
  if (f < ba) return (<Palco cam={[1104, 1300, zoom(f - fi, 1.2), 1.05]} luz="vivo"><Padaria />
    <Pessoa f={f} x={1650} y={1800} h={ADU} {...GENTE[4]} seed={51} gesto="segura" expr="desconfiado" look={-0.6} flip />
    <Lipe f={f} x={1150} y={1810} walk={0.5} expr="sorriso" look={0.6} off={6} /><Nino f={f} x={750} y={1810} walk={0.5} expr="sorriso" look={0.6} off={6} />
    <Selo f={f} t="FILA DO PÃO" y={360} de={fi} size={84} cor="#c8643a" /></Palco>);
  return (<Palco cam={[1104, 1300, zoom(f - ba, 1.3), 1.15]} luz="vivo"><Escola f={f} />
    <rect x={1250} y={1000} width={420} height={800} fill="#6fa8d6" stroke={INK} strokeWidth={10} /><rect x={1310} y={1080} width={300} height={110} rx={14} fill="#fff6e2" stroke={INK} strokeWidth={7} />
    <text x={1460} y={1162} textAnchor="middle" fontFamily="Anton" fontSize={64} fill="#2f4f9a">BANHEIRO</text>
    <Lipe f={f} x={lerp(800, 1250, ramp(f, ba, D(6)))} y={1810} walk={0.6} gesto="segura" expr="preocupado" look={0.6} off={10} />
    <Nino f={f} x={lerp(500, 950, ramp(f, ba, D(6)))} y={1810} walk={0.6} expr="sorriso" look={0.6} off={10} /></Palco>);
};
// 7: O Lipe bufava: Para de me copiar! E o Nino ria e pulava de novo.
const s7 = (f) => {
  const ee = wt(7, 'E') - 3, B = boca(7, f, 'Para', 'copiar');
  if (f < ee) return (<><Desf f={f} de={0}><Rua f={f} /></Desf><CL f={f} expr="bravo" look={0.4} boca={B} shake={0.3} />
    <Balao f={f} t="PARA DE ME COPIAR!" x={540} y={300} de={wt(7, 'Para') - 2} size={72} /></>);
  return (<Palco cam={[1104, 1400, zoom(f - ee, 1.6), 1.4]} luz="vivo"><Rua f={f} />
    <Lipe f={f} x={1400} y={1810} gesto="cintura" expr="bravo" look={-0.7} pula={false} />
    <Nino f={f} x={950} y={1810 - Math.abs(Math.sin(f * 0.25)) * 90} gesto="comemora" expr="sorriso" look={0.6} pula={false} boca={fala(f, 0.4)} />
    <TextoPalco f={f} t="HI HI HI!" x={950} y={1050} de={wt(7, 'ria') - 3} size={80} rot={-6} cor="#ffd640" /></Palco>);
};
// 8: O Lipe queria mesmo era andar igual ao Rafa. Treinava o rebolado no espelho todo dia.
const s8 = (f) => {
  const tr = wt(8, 'Treinava') - 4;
  if (f < tr) return (<Palco cam={[1104, 1300, zoom(f, 1.35), 1.2]} luz="vivo"><Patio f={f} />
    <Rafa f={f} x={lerp(1250, 1450, ramp(f, 0, tr))} y={1810} walk={0.5} gesto="cintura" expr="sorriso" look={0.6} />
    <Lipe f={f} x={700} y={1810} gesto="maos_peito" expr="curioso" look={0.8} pula={false} /><Coracoes f={f} x={700} y={1100} /></Palco>);
  return (<Palco cam={[1100, 1250, zoom(f - tr, 1.3), 1.15]} luz="vivo"><Quarto luz="dia" f={f} estrelas={false} />
    <Espelho x={1450}><Pessoa f={f} x={1450} y={1650} h={KID * 0.85} seed={2} {...LIPE} gesto="cintura" expr="sorriso" look={0} flip tilt={-9 * Math.sin(f * 0.28)} /></Espelho>
    <Pessoa f={f} x={750} y={1810} h={KID} seed={2} {...LIPE} gesto="cintura" expr="sorriso" look={0.8} tilt={9 * Math.sin(f * 0.28)} />
    <Selo f={f} t="O REBOLADO" y={360} de={wt(8, 'rebolado') - 3} size={88} cor="#7a5ab0" /></Palco>);
};
// 9: Mas, no meio do rebolado, sempre escapava um pulinho. Não tinha jeito.
const s9 = (f) => {
  const pu = wt(9, 'pulinho') - 6, na = wt(9, 'Nao') - 3, up = f >= pu ? Math.sin(Math.PI * ramp(f, pu, pu + 12)) * 170 : 0;
  if (f < na) return (<Palco cam={[1250, 1250, zoom(f, 1.6), 1.4, kick(f, pu + 12, 0.8)]} luz="vivo"><Quarto luz="dia" f={f} estrelas={false} />
    <Espelho x={1450}><Pessoa f={f} x={1450} y={1650 - up * 0.85} h={KID * 0.85} seed={2} {...LIPE} gesto={up > 10 ? 'up' : 'cintura'} expr={up > 10 ? 'choque' : 'sorriso'} look={0} flip tilt={-9 * Math.sin(f * 0.28)} /></Espelho>
    <Pessoa f={f} x={900} y={1810 - up} h={KID} seed={2} {...LIPE} gesto={up > 10 ? 'up' : 'cintura'} expr={up > 10 ? 'choque' : 'sorriso'} look={0.8} tilt={9 * Math.sin(f * 0.28)} />
    <TextoPalco f={f} t="OPS!" x={1100} y={850} de={pu + 6} size={120} rot={-8} cor="#ffd640" /></Palco>);
  return (<><Desf f={f} de={na}><Quarto luz="dia" f={f} estrelas={false} /></Desf><CL f={f} expr="preocupado" look={-0.3} />
    <Selo f={f} t="NÃO TINHA JEITO" y={360} de={na} size={84} cor="#7a5ab0" /></>);
};
// 10: O pai ria do sofá: Esse pulinho tem dono, filho.
const s10 = (f) => {
  const es = wt(10, 'Esse') - 3, B = boca(10, f, 'Esse', 'filho');
  if (f < es) return (<Palco cam={[1104, 1250, zoom(f, 1.35), 1.2]} luz="vivo"><Sala f={f} />
    <Pai f={f} x={1104} y={1330 + 0.28 * ADU} gesto="segura" expr="sorriso" look={-0.4} sombra={false} boca={fala(f, 0.4)} tilt={4 * Math.sin(f * 0.4)} /><SofaFrente />
    <Lipe f={f} x={500} y={1810} gesto="cintura" expr="desconfiado" look={0.7} pula={false} /></Palco>);
  return (<><Desf f={f} de={es}><Sala f={f} /></Desf><CP f={f} expr="sorriso" look={-0.3} boca={B} />
    <Balao f={f} t="ESSE PULINHO TEM DONO, FILHO." x={540} y={300} de={es + 2} size={62} cor="#3a5ab0" /></>);
};
// 11: Um dia, o Rafa chamou o Lipe pra andar com a turma dele. Era a grande chance.
const s11 = (f) => {
  const er = wt(11, 'Era') - 4;
  if (f < er) return (<Palco cam={[1250, 1300, zoom(f, 1.3), 1.15]} luz="vivo"><Patio f={f} />
    <Turma f={f} xs={[1650, 1950]} /><Rafa f={f} x={1400} y={1810} gesto="acena" expr="sorriso" look={-0.7} flip boca={fala(f, 0.3)} />
    <Lipe f={f} x={800} y={1810} gesto="maos_peito" expr="choque" look={0.7} pula={false} /><Balao f={f} t="VEM, LIPE!" x={700} y={320} de={wt(11, 'chamou') - 2} size={70} cor="#e0322a" /></Palco>);
  return (<><Desf f={f} de={er}><Patio f={f} /></Desf><CL f={f} expr="sorriso" look={0.3} /><Tela><Brilho x={250} y={800} r={40 + 10 * Math.sin(f * 0.4)} /><Brilho x={850} y={760} r={36 + 10 * Math.sin(f * 0.5)} /></Tela>
    <Selo f={f} t="A GRANDE CHANCE" y={360} de={wt(11, 'chance') - 3} size={84} cor="#e0a020" /></>);
};
// 12: Mas lá vinha o Nino atrás, pulando. E a turma caiu na risada: Olha o canguru e o filhote!
const s12 = (f) => {
  const ee = wt(12, 'E') - 3, ol = wt(12, 'Olha') - 3, B = boca(12, f, 'Olha', 'filhote');
  if (f < ee) return (<Palco cam={[lerp(1300, 1000, smooth(ramp(f, 0, ee))), 1300, zoom(f, 1.25), 1.1]} luz="vivo"><Patio f={f} />
    <Rafa f={f} x={lerp(1500, 1800, ramp(f, 0, ee))} y={1810} walk={0.5} gesto="cintura" expr="sorriso" look={0.6} />
    <Lipe f={f} x={lerp(1150, 1450, ramp(f, 0, ee))} y={1810} walk={0.5} gesto="cintura" expr="sorriso" look={0.6} pula={false} tilt={7 * Math.sin(f * 0.28)} />
    <Nino f={f} x={lerp(600, 1000, ramp(f, 0, ee))} y={1810} walk={0.7} expr="sorriso" look={0.6} /></Palco>);
  if (f < ol) return (<Palco cam={[1104, 1300, zoom(f - ee, 1.15), 1.0, kick(f, ee + 6, 0.6)]} luz="vivo"><Patio f={f} />
    <Turma f={f} ri xs={[400, 1650, 1950]} /><Rafa f={f} x={1350} y={1810} gesto="aponta" expr="sorriso" look={-0.6} flip reb={0} boca={fala(f)} />
    <Lipe f={f} x={1000} y={1810} gesto="segura" expr="choque" look={0.6} pula={false} /><Nino f={f} x={700} y={1810} expr="sorriso" look={0.6} pula={false} gesto="acena" />
    <TextoPalco f={f} t="HA HA HA!" x={1104} y={700} de={ee + 4} size={110} rot={-6} cor="#ffd640" /></Palco>);
  return (<><Palco cam={[1250, 1350, zoom(f - ol, 1.6), 1.4]} luz="vivo"><Patio f={f} />
    <Rafa f={f} x={1500} y={1810} gesto="aponta" expr="sorriso" look={-0.6} flip reb={0} boca={B} />
    <Lipe f={f} x={1100} y={1810} gesto="cabeca" expr="choque" look={0.6} pula={false} /><Nino f={f} x={800} y={1810} expr="curioso" look={0.6} gesto="segura" pula={false} /></Palco>
    <Balao f={f} t="OLHA O CANGURU E O FILHOTE!" x={540} y={320} de={ol + 2} size={62} /></>);
};
// 13: O Lipe ficou vermelho e virou pro irmão: Para de me copiar, Nino! Arruma um jeito seu de andar!
const s13 = (f) => {
  const pa = wt(13, 'Para') - 4, ar = wt(13, 'Arruma') - 4, B = boca(13, f, 'Para', 'andar');
  if (f < pa) return (<><Desf f={f} de={0} luz="tarde"><Patio f={f} /></Desf><CL f={f} expr="preocupado" look={0.4} /><Verm f={f} de={wt(13, 'vermelho') - 4} />
    <Selo f={f} t="VERMELHO" y={360} de={wt(13, 'vermelho') - 3} size={90} cor="#e0322a" /></>);
  if (f < ar) return (<><Desf f={f} de={pa} luz="tarde" z0={1.3}><Patio f={f} /></Desf><CL f={f} expr="bravo" look={0.5} boca={B} shake={0.5} />
    <Balao f={f} t="PARA DE ME COPIAR, NINO!" x={540} y={300} de={pa + 2} size={66} /></>);
  return (<><Palco cam={[1100, 1400, zoom(f - ar, 1.6), 1.4]} luz="tarde"><Patio f={f} />
    <Lipe f={f} x={1350} y={1810} gesto="aponta" expr="bravo" look={-0.7} flip boca={B} pula={false} />
    <Nino f={f} x={850} y={1810} gesto="maos_peito" expr="choque" look={0.7} pula={false} /></Palco>
    <Balao f={f} t="ARRUMA UM JEITO SEU DE ANDAR!" x={540} y={320} de={ar + 2} size={60} /></>);
};
// 14: O Nino parou. Olhou pro chão. E foi pra casa sozinho, sem pulinho nenhum, arrastando o pé.
const s14 = (f) => {
  const ee = wt(14, 'E') - 3;
  if (f < ee) return (<><Desf f={f} de={0} luz="tarde"><Patio f={f} /></Desf><CN f={f} expr="preocupado" look={0.2} lagrima={ramp(f, wt(14, 'Olhou') - 4, wt(14, 'chao'))} /></>);
  return (<Palco cam={[lerp(900, 1300, smooth(ramp(f, ee, D(14) + 10))), 1400, zoom(f - ee, 1.5), 1.3]} luz="tarde"><Rua luz="tarde" f={f} />
    <Nino f={f} x={lerp(700, 1500, ramp(f, ee, D(14) + 10))} y={1810} walk={0.3} gesto="segura" expr="preocupado" look={0.4} tilt={10} pula={false} />
    <Selo f={f} t="SEM PULINHO" y={360} de={wt(14, 'pulinho') - 3} size={86} cor="#5a6a8a" /></Palco>);
};
// 15: Naquela noite, era dia de ver os vídeos antigos da família. Todo mundo no sofá, menos o Nino.
const s15 = (f) => {
  const to = wt(15, 'Todo') - 4, me = wt(15, 'menos') - 3, sy = 1330 + 0.28 * ADU;
  if (f < to) return (<Palco cam={[1104, 1050, zoom(f, 1.3), 1.15]} luz="noite_fab"><Sala luz="noite" f={f} /><TV f={f} x={1104} y={420} w={760} h={460}><VideoAntigo f={f} /></TV>
    <Selo f={f} t="VÍDEOS ANTIGOS" y={360} de={wt(15, 'videos') - 3} size={84} cor="#3a5ab0" /></Palco>);
  return (<Palco cam={[lerp(1050, 1250, smooth(ramp(f, to, D(15)))), 1150, zoom(f - to, 1.2), 1.05]} luz="noite_fab"><Sala luz="noite" f={f} />
    <Pai f={f} x={900} y={sy} gesto="segura" expr="sorriso" look={0} sombra={false} /><Mae f={f} x={1150} y={sy} gesto="maos_peito" expr="sorriso" look={0} sombra={false} />
    <Pessoa f={f} x={1360} y={1330 + 0.28 * KID} h={KID} seed={2} {...LIPE_PIJAMA} gesto="segura" expr="neutro" look={-0.3} sombra={false} /><SofaFrente />
    <rect x={1530} y={1240} width={170} height={130} rx={30} fill="#f2a6b8" stroke={INK} strokeWidth={8} opacity={ramp(f, me, me + 6)} />
    <Selo f={f} t="MENOS O NINO" y={360} de={me} size={84} cor="#d65a8a" /></Palco>);
};
// 16: Na tela, apareceu um vídeo: o Nino, com um ano, dando os primeiros passos.
const s16 = (f) => {
  const ni = wt(16, 'Nino') - 4;
  if (f < ni) return (<Palco cam={[1104, 700, zoom(f, 1.6), 1.4]} luz="noite_fab"><Sala luz="noite" f={f} /><TV f={f} x={1104} y={420} w={760} h={460}><VideoAntigo f={f} /></TV>
    <Brilho x={1104} y={420} r={40 + 10 * Math.sin(f * 0.4)} /></Palco>);
  return (<><Palco cam={[1104, 1104, 1.0 + 0.001 * f, 1.0]} luz="noite_fab" desfoque={10}><Sala luz="noite" f={f} /></Palco>
    <Tela><TV f={f} x={540} y={620} w={980} h={608}><VideoAntigo f={f - ni} /></TV></Tela>
    <Selo f={f} t="1 ANO" y={420} de={wt(16, 'ano') - 3} size={84} cor="#e0a020" /><Selo f={f} t="PRIMEIROS PASSOS" y={1330} de={wt(16, 'primeiros') - 3} size={76} cor="#5aa36f" /></>);
};
// 17: Um, dois, três passos e um pulinho. Ele ainda não sabia andar. Pulava pra não cair.
const s17 = (f) => {
  const el = wt(17, 'Ele') - 4, pu = wt(17, 'pulinho') - 3;
  if (f < el) return (<><Palco cam={[1104, 1104, 1.0 + 0.001 * f, 1.0]} luz="noite_fab" desfoque={10}><Sala luz="noite" f={f} /></Palco>
    <Tela><TV f={f} x={540} y={720} w={980} h={608}><VideoAntigo f={f + (PER - 12) - (pu % PER) + 60} /></TV>
      <Conta f={f} ws={[wt(17, 'Um') - 2, wt(17, 'dois') - 2, wt(17, 'tres') - 2, pu]} /></Tela></>);
  return (<><Palco cam={[1104, 1104, 1.05 + 0.0015 * (f - el), 1.0]} luz="noite_fab" desfoque={10}><Sala luz="noite" f={f} /></Palco>
    <Tela><TV f={f} x={540} y={640} w={1020} h={720}><VideoAntigo f={f + 80} /></TV></Tela>
    <Selo f={f} t="PULAVA PRA NÃO CAIR" y={1330} de={wt(17, 'Pulava') - 3} size={70} cor="#3e6fb8" /></>);
};
// 18: E, logo atrás, um menino de quatro anos batia palma e pulava igualzinho. Era o Lipe.
const s18 = (f) => {
  const er = wt(18, 'Era') - 4;
  if (f < er) return (<><Palco cam={[1104, 1104, 1.0 + 0.001 * f, 1.0]} luz="noite_fab" desfoque={10}><Sala luz="noite" f={f} /></Palco>
    <Tela><TV f={f} x={540} y={640} w={1020} h={720}><VideoAntigo f={f + 120} lipe={ramp(f, wt(18, 'menino') - 6, wt(18, 'menino'))} /></TV></Tela>
    <Selo f={f} t="4 ANOS" y={1330} de={wt(18, 'quatro') - 3} size={84} cor="#e0a020" /></>);
  return (<><Palco cam={[1104, 1104, 1.0 + 0.001 * f, 1.0]} luz="noite_fab" desfoque={10}><Sala luz="noite" f={f} /></Palco>
    <Tela><TV f={f} x={540 + 160 * ramp(f, er, er + 10)} y={500} w={1020 * (1 + 0.6 * easeOut(ramp(f, er, er + 10)))} h={720 * (1 + 0.6 * easeOut(ramp(f, er, er + 10)))}><VideoAntigo f={f + 120} lipe={1} /></TV></Tela>
    <Selo f={f} t="ERA O LIPE!" y={360} de={er + 3} size={96} cor="#e0322a" /></>);
};
// 19: O Lipe gelou. O pulinho nunca foi dele. Era do Nino.
const s19 = (f) => {
  const op = wt(19, 'O', 1) - 3, er = wt(19, 'Era') - 4;
  if (f < op) return (<><Desf f={f} de={0} luz="noite_fab"><Sala luz="noite" f={f} /></Desf><CLP f={f} expr="choque" look={0} shake={0.8} /></>);
  if (f < er) return (<><Desf f={f} de={op} luz="noite_fab" z0={1.3}><Sala luz="noite" f={f} /></Desf><CLP f={f} expr="medo" look={-0.3} />
    <Selo f={f} t="NUNCA FOI DELE" y={360} de={wt(19, 'nunca') - 3} size={84} cor="#3a5ab0" /></>);
  return (<><Palco cam={[1104, 1104, 1.0 + 0.001 * f, 1.0]} luz="noite_fab" desfoque={10}><Sala luz="noite" f={f} /></Palco>
    <Tela><TV f={f} x={540} y={640} w={1020} h={720}><VideoAntigo f={f + 40} /></TV></Tela>
    <Texto f={f} linhas={['ERA DO *NINO*']} y={340} size={120} de={er + 2} /></>);
};
// 20: Nesta cidade, quem admira alguém anda igual. E o Lipe admirava o irmão desde o primeiro passo.
const s20 = (f) => {
  const ee = wt(20, 'E') - 3;
  if (f < ee) return (<Palco cam={[lerp(900, 1300, smooth(ramp(f, 0, ee))), 1300, zoom(f, 1.35), 1.2]} luz="tarde"><Quintal luz="tarde" f={f} />
    <Pula f={f} x={lerp(1000, 1500, ramp(f, 0, ee + 20))} y={1800} h={340} seed={4} {...NINO} walk={0.5} gesto="up" expr="sorriso" look={0.6} />
    <Pula f={f} x={lerp(600, 1100, ramp(f, 0, ee + 20))} y={1810} h={470} seed={2} {...LIPE} walk={0.5} gesto="acena" expr="sorriso" look={0.6} />
    <Coracoes f={f} x={850} y={1200} /></Palco>);
  return (<><Desf f={f} de={ee} luz="tarde"><Quintal luz="tarde" f={f} /></Desf><CLP f={f} expr="preocupado" look={0.2} lagrima={((f / 30) % 1) * 0.8} />
    <Selo f={f} t="DESDE O PRIMEIRO PASSO" y={360} de={wt(20, 'primeiro') - 3} size={70} cor="#e0a020" /></>);
};
// 21: O pai apertou o ombro dele: Eu te falei. Esse pulinho tem dono.
const s21 = (f) => {
  const eu = wt(21, 'Eu') - 3, es = wt(21, 'Esse') - 3, B = boca(21, f, 'Eu', 'dono');
  if (f < es) return (<><Palco cam={[1150, 1200, zoom(f, 1.6), 1.35]} luz="noite_fab"><Sala luz="noite" f={f} />
    <Pai f={f} x={1300} y={1800} gesto="aponta" expr="sorriso" look={-0.6} flip boca={B} />
    <LipeP f={f} x={950} y={1810} gesto="maos_peito" expr="preocupado" look={0.6} pula={false} /></Palco>
    <Balao f={f} t="EU TE FALEI." x={540} y={320} de={eu + 2} size={72} cor="#3a5ab0" /></>);
  return (<><Desf f={f} de={es} luz="noite_fab"><Sala luz="noite" f={f} /></Desf><CP f={f} expr="sorriso" look={0.3} boca={B} />
    <Balao f={f} t="ESSE PULINHO TEM DONO." x={540} y={300} de={es + 2} size={66} cor="#3a5ab0" /></>);
};
// 22: O Lipe correu pro quarto. O Nino estava encolhido na cama.
const s22 = (f) => {
  const ni = wt(22, 'O', 1) - 4;
  if (f < ni) return (<Palco cam={[lerp(900, 1400, ramp(f, 0, ni)), 1300, zoom(f, 1.35), 1.2]} luz="noite_fab"><Sala luz="noite" f={f} />
    <LipeP f={f} x={lerp(600, 1900, ramp(f, 0, ni + 6))} y={1810} run={1} expr="preocupado" look={0.6} pula={false} /></Palco>);
  return (<Palco cam={[1750, 1200, zoom(f - ni, 1.7), 1.45]} luz="noite_fab"><Quarto luz="noite" f={f} />
    <NinoP f={f} x={1860} y={1200 + 0.28 * NH} gesto="abraco" expr="preocupado" look={-0.3} tilt={8} sombra={false} pula={false} lagrima={0.6} />
    <Selo f={f} t="ENCOLHIDO" y={360} de={wt(22, 'encolhido') - 3} size={86} cor="#5a6a8a" /></Palco>);
};
// 23: Nino, me ensina a andar? O Nino fungou: Mas eu que copio você. E o Lipe: Não. Eu que copiei você primeiro.
const s23 = (f) => {
  const fu = wt(23, 'O') - 3, ee = wt(23, 'E') - 3, B1 = boca(23, f, 'Nino', 'andar'), B2 = boca(23, f, 'Mas', 'voce'), B3 = boca(23, f, 'Nao', 'primeiro');
  if (f < fu) return (<><Desf f={f} de={0} luz="noite_fab"><Quarto luz="noite" f={f} /></Desf><CLP f={f} expr="preocupado" look={0.3} boca={B1} lagrima={0.4} />
    <Balao f={f} t="NINO, ME ENSINA A ANDAR?" x={540} y={300} de={2} size={64} cor="#2f4f9a" /></>);
  if (f < ee) return (<><Desf f={f} de={fu} luz="noite_fab" z0={1.3}><Quarto luz="noite" f={f} /></Desf><CNP f={f} expr="curioso" look={-0.3} boca={B2} lagrima={0.7} />
    <Balao f={f} t="MAS EU QUE COPIO VOCÊ." x={540} y={300} de={wt(23, 'Mas') - 2} size={64} cor="#5aa36f" /></>);
  return (<><Palco cam={[1750, 1250, zoom(f - ee, 1.6), 1.4]} luz="noite_fab"><Quarto luz="noite" f={f} />
    <NinoP f={f} x={1980} y={1200 + 0.28 * NH} gesto="maos_peito" expr="choque" look={-0.6} flip sombra={false} pula={false} />
    <LipeP f={f} x={1520} y={1810} gesto="abraco" expr="sorriso" look={0.6} boca={B3} pula={false} /><Poeira f={f} x={1750} y={1100} de={wt(23, 'primeiro') - 4} r={380} /></Palco>
    <Balao f={f} t="EU QUE COPIEI VOCÊ PRIMEIRO." x={540} y={320} de={wt(23, 'Nao') - 2} size={60} cor="#2f4f9a" /></>);
};
// 24: No dia seguinte, os dois foram pra escola lado a lado. Três passos e um pulinho.
const s24 = (f) => {
  const tr = wt(24, 'Tres') - 4, pu = wt(24, 'pulinho') - 3;
  if (f < tr) return (<Palco cam={[lerp(900, 1300, ramp(f, 0, tr)), 1300, zoom(f, 1.3), 1.15]} luz="vivo"><Rua f={f} />
    <Lipe f={f} x={lerp(900, 1400, ramp(f, 0, tr + 20))} y={1810} walk={0.6} gesto="acena" expr="sorriso" look={0.6} off={3} />
    <Nino f={f} x={lerp(650, 1150, ramp(f, 0, tr + 20))} y={1810} walk={0.6} gesto="acena" expr="sorriso" look={0.6} off={3} />
    <Selo f={f} t="LADO A LADO" y={360} de={wt(24, 'lado') - 3} size={88} cor="#5aa36f" /></Palco>);
  const off = (PER - 12) - ((pu - tr) % PER) - 2;
  return (<Palco cam={[lerp(1000, 1350, ramp(f, tr, D(24))), 1400, zoom(f - tr, 1.55), 1.35]} luz="vivo"><Rua f={f} />
    <Lipe f={f} x={lerp(1100, 1550, ramp(f, tr, D(24)))} y={1810} walk={0.6} expr="sorriso" look={0.6} off={off} />
    <Nino f={f} x={lerp(850, 1300, ramp(f, tr, D(24)))} y={1810} walk={0.6} expr="sorriso" look={0.6} off={off} />
    <TextoPalco f={f} t="PULINHO!" x={1200} y={900} de={pu} size={110} rot={-6} cor="#ffd640" /><Pufe f={f} x={1200} y={1780} de={pu + 10} /></Palco>);
};
// 25: A turma riu de novo. Mas, na semana seguinte, quem chegou dando pulinho foi o Rafa.
const s25 = (f) => {
  const ma = wt(25, 'Mas') - 4, ra = wt(25, 'Rafa') - 3;
  if (f < ma) return (<Palco cam={[1104, 1300, zoom(f, 1.2), 1.05]} luz="vivo"><Escola f={f} />
    <Turma f={f} ri xs={[400, 700, 1550, 1850]} /><Lipe f={f} x={1000} y={1810} gesto="ombros" expr="sorriso" look={0.3} pula={false} />
    <Nino f={f} x={1250} y={1810} gesto="ombros" expr="sorriso" look={-0.3} pula={false} /></Palco>);
  return (<Palco cam={[lerp(1300, 1104, smooth(ramp(f, ma, D(25)))), 1300, zoom(f - ma, 1.3), 1.15, kick(f, ra + 2, 0.8)]} luz="vivo"><Escola f={f} />
    <Turma f={f} reb={0} xs={[400, 1850]} />
    <Pula f={f} x={lerp(1900, 1300, ramp(f, ma, D(25)))} y={1810} h={KID} seed={11} {...RAFA} walk={0.6} gesto="cintura" expr="sorriso" look={-0.6} flip off={6} />
    <Lipe f={f} x={800} y={1810} gesto="cabeca" expr={f < ra ? 'curioso' : 'choque'} look={0.7} pula={false} />
    <Nino f={f} x={550} y={1810} gesto="up" expr={f < ra ? 'curioso' : 'choque'} look={0.7} pula={false} />
    <TextoPalco f={f} t="O RAFA?!" x={1300} y={800} de={ra} size={120} rot={-6} cor="#ffd640" /></Palco>);
};
// 26: Às vezes, quem te copia foi quem te ensinou.
const s26 = (f) => (<><Palco cam={[lerp(1104, 1125, smooth(ramp(f, 0, 150))), lerp(1300, 1260, smooth(ramp(f, 0, 150))), 1.45 * (1 + 0.0014 * f), 1.25]} luz="tarde"><Quintal luz="tarde" f={f} />
  <Lipe f={f} x={lerp(800, 1000, ramp(f, 0, 200))} y={1810} walk={0.5} gesto="acena" expr="sorriso" look={0.6} off={0} />
  <Nino f={f} x={lerp(1150, 1350, ramp(f, 0, 200))} y={1810} walk={0.5} gesto="acena" expr="sorriso" look={-0.6} flip off={0} /></Palco>
  <Moral f={f} de={2} size={78} linhas={['ÀS VEZES, QUEM', 'TE COPIA FOI QUEM', 'TE *ENSINOU*.']} /></>);

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24, s25, s26];
