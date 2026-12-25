// Fábula "O troféu oco" (26/12/2026) — original, com as MUDANÇAS DE 05/12.
// Nesta cidade, quem ganha uma discussão ganha um troféu. O Téo perdia de propósito nos dias tristes do Lipe.
import React from 'react';
import {Palco, Pessoa, Close, Cabeca, Texto, Selo, Moral, Balao, Sala, SofaFrente, Cozinha, Quarto, Rua, Patio, Escola, Trofeu,
  Brilho, Poeira, Pufe, Confete, TextoPalco, LIPE, LIPE_PIJAMA, MAE, PAI, GENTE, KID, ADU, INK, mul,
  wt, boca, dur, lerp, ramp, smooth, easeOut, kick, pulse, camClose} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const Tela = ({children}) => (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>{children}</svg>);
const At = ({x, y, s = 1, rot = 0, children}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>{children}</g>;

const TEO = {pele: '#a86b45', cabelo: '#1e1a18', penteado: 'curto', roupa: '#3aa0b0', calca: '#4a4036', oculos: true};
const Lipe = (p) => <Pessoa h={KID} seed={2} {...LIPE} {...p} />;
const LipeP = (p) => <Pessoa h={KID} seed={2} {...LIPE_PIJAMA} {...p} />;
const Teo = (p) => <Pessoa h={KID} seed={5} {...TEO} {...p} />;
const CloseLipe = (p) => <Close {...LIPE} s={0.86} {...p} />;
const CloseLipeP = (p) => <Close {...LIPE_PIJAMA} s={0.86} {...p} />;
const CloseTeo = (p) => <Close {...TEO} seed={5} s={0.86} {...p} />;
const Desf = ({f, de = 0, luz = 'vivo', children, z0 = 1.2}) => (<Palco cam={[1104, 1150, camClose(f, z0, 1.0, de), 1.0]} luz={luz} desfoque={14}>{children}</Palco>);
const MAOS = (x, y, h = KID) => [x, y - 225 * h / 760]; // onde ficam as mãos no gesto 'segura'

// ---------------------------------------------------------------- troféus
/** troféu que cai do céu até (x, y) entre de e de+10 (y = centro da taça) */
const Cai = ({f, de, x, y, h = 160, plim = true}) => {
  if (f < de - 10) return null;
  const t = easeOut(ramp(f, de - 10, de));
  return (<g><Trofeu x={x} y={lerp(y - 900, y, t)} h={h} rot={(1 - t) * 25} />
    {f >= de && <Brilho x={x + 40} y={y - h * 0.4} r={30 + 14 * Math.sin(f * 0.5)} />}
    {plim && <TextoPalco f={f} t="PLIM!" x={x} y={y - h - 90} de={de} size={70} rot={-6} cor="#ffd640" />}</g>);
};
/** estante cheia de troféus (n troféus) */
const Estante = ({x0 = 260, y0 = 420, w = 1690, linhas = 5, n = 47, f = 0}) => {
  const hl = 200, por = Math.ceil(n / linhas);
  return (<g><rect x={x0} y={y0} width={w} height={hl * linhas + 40} fill="#8a5a32" stroke={INK} strokeWidth={10} />
    {Array.from({length: linhas}, (_, r) => <g key={r}><rect x={x0 + 20} y={y0 + 20 + r * hl} width={w - 40} height={hl - 20} fill="#6f4a2a" />
      <rect x={x0} y={y0 + (r + 1) * hl} width={w} height={22} fill="#a8723f" stroke={INK} strokeWidth={6} />
      {Array.from({length: por}, (_, i) => r * por + i < n && <Trofeu key={i} x={x0 + 80 + i * (w - 160) / (por - 1)} y={y0 + (r + 1) * hl - 70} h={120} />)}</g>)}
    <Brilho x={x0 + 300} y={y0 + 140} r={26 + 8 * Math.sin(f * 0.4)} /><Brilho x={x0 + w - 400} y={y0 + 560} r={26 + 8 * Math.sin(f * 0.4 + 2)} /></g>);
};
/** pilha de troféus no chão (base em y) */
const Pilha = ({x, y, n = 9, h = 110}) => (<g>{Array.from({length: n}, (_, i) => { const row = i < 4 ? 0 : i < 7 ? 1 : 2, k = i < 4 ? i : i < 7 ? i - 4 : 0, nr = [4, 3, 1][row];
  return <Trofeu key={i} x={x + (k - (nr - 1) / 2) * h * 1.05} y={y - h * 0.48 - row * h * 0.95} h={h} rot={(i % 3 - 1) * 6} />; })}</g>);

// ---------------------------------------------------------------- cenários novos
const Banheiro = ({luz = 'dia'}) => (<g>
  <rect x={0} y={0} width={2208} height={1560} fill={luz === 'noite' ? '#5d7f9a' : '#bfe6ea'} />
  {Array.from({length: 16}, (_, i) => <line key={'v' + i} x1={i * 150} y1={0} x2={i * 150} y2={1560} stroke={luz === 'noite' ? '#52738d' : '#a6d4da'} strokeWidth={6} />)}
  {Array.from({length: 11}, (_, i) => <line key={'h' + i} x1={0} y1={i * 150} x2={2208} y2={i * 150} stroke={luz === 'noite' ? '#52738d' : '#a6d4da'} strokeWidth={6} />)}
  <rect x={0} y={1560} width={2208} height={648} fill={luz === 'noite' ? '#7a6f8f' : '#e9dcc8'} /><line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={8} />
  <rect x={1620} y={420} width={330} height={420} rx={30} fill="#dff4f8" stroke={INK} strokeWidth={9} /><rect x={1650} y={450} width={270} height={360} rx={20} fill={luz === 'noite' ? '#8fb0c8' : '#f4fdff'} />
  <path d="M1000,500 l0,130 m-60,0 l120,0" stroke={INK} strokeWidth={14} /><circle cx={1000} cy={660} r={44} fill="#c9ced8" stroke={INK} strokeWidth={8} />
  {luz === 'noite' && <rect x={0} y={0} width={2208} height={2208} fill="rgba(30,30,80,.22)" />}
</g>);
/** frente da banheira (desenhe DEPOIS de quem está dentro: pés em 1560) */
const BanheiraFrente = ({f = 0}) => (<g>
  {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={720 + i * 130} cy={1235 - 18 * Math.abs(Math.sin(f * 0.1 + i))} r={46} fill="#ffffff" stroke={INK} strokeWidth={5} />)}
  <path d="M560,1240 L1640,1240 L1600,1580 Q1590,1640 1520,1640 L680,1640 Q610,1640 600,1580 Z" fill="#f7f7fb" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <rect x={540} y={1220} width={1120} height={48} rx={24} fill="#ffffff" stroke={INK} strokeWidth={9} />
  {[700, 1500].map((x) => <path key={x} d={`M${x - 40},1640 l-20,90 l60,0 l0,-90`} fill="#e8b93c" stroke={INK} strokeWidth={7} />)}
</g>);
const Papagaio = ({f, x, y, s = 1, flip = false, bico = 0, asas = 0}) => (<g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
  <path d="M-30,60 L-120,260 L-40,240 L-10,90 Z" fill="#e0322a" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <ellipse cx={0} cy={0} rx={95} ry={140} fill="#3fb563" stroke={INK} strokeWidth={9} />
  <g transform={`rotate(${-asas * 70} -40 -40)`}><path d="M-60,-50 Q-150,40 -80,130 Q-20,60 -30,-40 Z" fill="#2f8a4a" stroke={INK} strokeWidth={8} /></g>
  <circle cx={30} cy={-150} r={80} fill="#3fb563" stroke={INK} strokeWidth={9} />
  <path d="M70,-170 Q150,-170 140,-110 Q120,-125 90,-125 Z" fill="#ffd640" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <path d={`M90,-118 Q120,${-110 + 30 * bico} 135,${-100 + 24 * bico} Q105,${-95 + 16 * bico} 85,-105 Z`} fill="#e8b93c" stroke={INK} strokeWidth={6} />
  <circle cx={40} cy={-175} r={24} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={48} cy={-175} r={11} fill={INK} />
  <path d="M-20,130 l-10,40 M20,130 l10,40" stroke="#e8b93c" strokeWidth={12} strokeLinecap="round" />
</g>);
const Poleiro = ({x, y}) => (<g><rect x={x - 12} y={y} width={24} height={1560 - y} fill="#8a5a32" stroke={INK} strokeWidth={7} />
  <rect x={x - 180} y={y - 14} width={360} height={28} rx={14} fill="#a8723f" stroke={INK} strokeWidth={7} /><ellipse cx={x} cy={1560} rx={120} ry={26} fill="#6f4a2a" stroke={INK} strokeWidth={6} /></g>);
const TV = ({f, x = 1500, y = 860}) => (<g><rect x={x - 300} y={y} width={600} height={360} rx={24} fill="#2a2d3a" stroke={INK} strokeWidth={10} />
  <rect x={x - 270} y={y + 28} width={540} height={300} fill="#4fae5a" /><line x1={x} y1={y + 28} x2={x} y2={y + 328} stroke="#e8f8e0" strokeWidth={6} />
  <circle cx={x} cy={y + 178} r={60} fill="none" stroke="#e8f8e0" strokeWidth={6} />
  <g transform={`translate(${x + 80 + 20 * Math.sin(f * 0.2)},${y + 300}) scale(0.18)`}><Pessoa f={f} x={0} y={0} h={ADU} {...GENTE[1]} roupa="#222" seed={44} gesto="aponta" expr="bravo" sombra={false} /></g>
  <rect x={x - 60} y={y + 360} width={120} height={60} fill="#5a5f6b" stroke={INK} strokeWidth={7} /><rect x={x - 200} y={y + 420} width={400} height={140} fill="#8a5a32" stroke={INK} strokeWidth={8} /></g>);
/** auditório da escola: cortina, faixa FINAL, palco (piso do palco em y=1560) */
const Auditorio = ({f = 0, trofeu = true, faixa = true, brilho = true}) => (<g>
  <rect x={0} y={0} width={2208} height={1560} fill="#5b2a4a" />
  {Array.from({length: 12}, (_, i) => <path key={i} d={`M${i * 190},0 Q${i * 190 + 95},${780 + 20 * Math.sin(i)} ${i * 190},1560`} fill="none" stroke="#7a3a62" strokeWidth={40} />)}
  <path d="M0,0 L520,0 Q420,600 300,1560 L0,1560 Z" fill="#c0303a" stroke={INK} strokeWidth={10} /><path d="M2208,0 L1688,0 Q1788,600 1908,1560 L2208,1560 Z" fill="#c0303a" stroke={INK} strokeWidth={10} />
  {faixa && <g><rect x={640} y={250} width={928} height={180} rx={20} fill="#ffd640" stroke={INK} strokeWidth={10} /><text x={1104} y={380} textAnchor="middle" fontFamily="Anton" fontSize={130} fill="#c0303a">FINAL</text></g>}
  <circle cx={1104} cy={900} r={560} fill="url(#kLuzAmarela)" />
  {trofeu && <g><rect x={1004} y={1260} width={200} height={300} fill="#4d79b3" stroke={INK} strokeWidth={9} /><Trofeu x={1104} y={1060} h={400} />{brilho && <><Brilho x={1000} y={930} r={36 + 10 * Math.sin(f * 0.4)} /><Brilho x={1220} y={1000} r={28} /></>}</g>}
  <rect x={0} y={1560} width={2208} height={160} fill="#c08a52" stroke={INK} strokeWidth={9} />
  <rect x={0} y={1720} width={2208} height={488} fill="#3a2440" />
</g>);
const CORES_P = ['#e0463a', '#4d79b3', '#5aa36f', '#9b6bb5', '#f4b63f', '#e06a95', '#3aa0b0'];
/** plateia na frente (cabeças) — rindo pula */
const Plateia = ({f, ri = 0, y = 2150}) => (<g>{Array.from({length: 9}, (_, i) => { const x = 120 + i * 245, pulo = ri * Math.abs(Math.sin(f * 0.5 + i)) * 40;
  return (<g key={i} transform={`translate(${x},${y - pulo}) scale(0.62)`}><rect x={-150} y={-440} width={300} height={500} rx={90} fill={CORES_P[i % 7]} stroke={INK} strokeWidth={10} />
    <Cabeca f={f + i * 7} seed={30 + i} {...GENTE[i % 5]} expr={ri > 0.5 ? 'sorriso' : 'curioso'} boca={ri > 0.5 ? 0.6 + 0.3 * Math.sin(f * 0.6 + i) : 0} tras={false} /></g>); })}</g>);
const Balanca = ({x, y, ang = 0}) => (<g><rect x={x - 20} y={y} width={40} height={360} fill="#c9ced8" stroke={INK} strokeWidth={8} /><rect x={x - 140} y={y + 340} width={280} height={40} rx={10} fill="#8a8f99" stroke={INK} strokeWidth={8} />
  <g transform={`rotate(${ang} ${x} ${y})`}><rect x={x - 420} y={y - 14} width={840} height={28} rx={14} fill="#e8b93c" stroke={INK} strokeWidth={8} /></g>
  {[-1, 1].map((sd) => { const px = x + sd * 400 * Math.cos(ang * Math.PI / 180), py = y + sd * 400 * Math.sin(ang * Math.PI / 180);
    return <g key={sd}><line x1={px} y1={py} x2={px - 110} y2={py + 160} stroke={INK} strokeWidth={6} /><line x1={px} y1={py} x2={px + 110} y2={py + 160} stroke={INK} strokeWidth={6} />
      <path d={`M${px - 150},${py + 160} L${px + 150},${py + 160} Q${px},${py + 240} ${px - 150},${py + 160} Z`} fill="#c9ced8" stroke={INK} strokeWidth={7} /></g>; })}
  <circle cx={x} cy={y} r={26} fill="#e8b93c" stroke={INK} strokeWidth={7} /></g>);
const pratoY = (x, y, ang, sd) => [x + sd * 400 * Math.cos(ang * Math.PI / 180), y + sd * 400 * Math.sin(ang * Math.PI / 180) + 160];
const Pipoca = ({x, y, s = 1}) => (<At x={x} y={y} s={s}>{Array.from({length: 12}, (_, i) => <circle key={i} cx={-110 + (i % 6) * 44} cy={-30 - Math.floor(i / 6) * 40 - (i % 2) * 10} r={30} fill="#fff6d8" stroke={INK} strokeWidth={5} />)}
  <path d="M-150,-20 L150,-20 L120,120 L-120,120 Z" fill="#e0322a" stroke={INK} strokeWidth={8} />{[-80, 0, 80].map((dx) => <rect key={dx} x={dx - 18} y={-20} width={36} height={140} fill="#fff" opacity={0.8} />)}</At>);
const Banco = ({x = 1104, y = 1700, w = 900}) => (<g><rect x={x - w / 2} y={y - 120} width={w} height={40} rx={10} fill="#c9783f" stroke={INK} strokeWidth={8} />
  <rect x={x - w / 2} y={y - 230} width={w} height={36} rx={10} fill="#c9783f" stroke={INK} strokeWidth={8} />
  {[-1, 1].map((sd) => <rect key={sd} x={x + sd * (w / 2 - 60) - 15} y={y - 120} width={30} height={130} fill="#6f4a2a" stroke={INK} strokeWidth={6} />)}</g>);
const BancoFrente = ({x = 1104, y = 1700, w = 900}) => <rect x={x - w / 2} y={y - 120} width={w} height={40} rx={10} fill="#c9783f" stroke={INK} strokeWidth={8} />;
const Sacola = ({x, y, s = 1}) => (<At x={x} y={y} s={s}><Trofeu x={-60} y={-250} h={110} rot={-14} /><Trofeu x={50} y={-270} h={120} rot={10} /><Trofeu x={0} y={-230} h={100} />
  <path d="M-150,-200 Q-200,80 -110,120 L110,120 Q200,80 150,-200 Q0,-150 -150,-200 Z" fill="#c9a26b" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <path d="M-120,-180 Q0,-140 120,-180" fill="none" stroke="#8a6a3a" strokeWidth={10} /></At>);
/** fachada da casa do Téo, à noite, com porta (aberta 0..1) */
const CasaTeo = ({f, aberta = 1}) => (<g><Rua luz="noite" f={f} estrelas />
  <rect x={560} y={560} width={1600} height={900} fill="#6f86b0" stroke={INK} strokeWidth={10} /><polygon points="500,580 1360,240 2220,580" fill="#7a3a3a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <rect x={700} y={760} width={320} height={300} fill="#ffe08a" stroke={INK} strokeWidth={9} /><line x1={860} y1={760} x2={860} y2={1060} stroke={INK} strokeWidth={8} /><line x1={700} y1={910} x2={1020} y2={910} stroke={INK} strokeWidth={8} />
  <rect x={1180} y={820} width={400} height={640} fill="#ffcf6a" stroke={INK} strokeWidth={10} /><circle cx={1380} cy={1100} r={300 * aberta} fill="url(#kLuzAmarela)" />
  <path d={`M1180,820 L${1180 + 400 * (1 - 0.8 * aberta)},${820 + 40 * aberta} L${1180 + 400 * (1 - 0.8 * aberta)},${1460 - 40 * aberta} L1180,1460 Z`} fill="#8a5a32" stroke={INK} strokeWidth={9} />
  <rect x={1160} y={1440} width={440} height={30} fill="#9a9aa8" stroke={INK} strokeWidth={6} /></g>);

// ---------------------------------------------------------------- bilhete (na TELA 1080x1920)
const Bilhete = ({f, de = 0, linhas, ass = '— Téo', y0 = 470, rot = -3, size = 62, h = null}) => {
  const k = easeOut(ramp(f, de, de + 10)), hh = h || (linhas.length * 95 + 260);
  return (<g transform={`translate(540,${y0 + hh / 2}) rotate(${rot}) scale(${0.3 + 0.7 * k},${0.05 + 0.95 * k}) translate(-540,${-(y0 + hh / 2)})`} opacity={ramp(f, de, de + 4)}>
    <rect x={128} y={y0 + 16} width={840} height={hh} rx={10} fill={INK} />
    <rect x={120} y={y0} width={840} height={hh} rx={10} fill="#fffbea" stroke={INK} strokeWidth={8} />
    <line x1={120} y1={y0 + hh / 2} x2={960} y2={y0 + hh / 2} stroke="#e3d9b8" strokeWidth={4} />
    {linhas.map(([t, d], i) => f >= d && <text key={i} x={180} y={y0 + 130 + i * 95} fontFamily="Comic" fontWeight="bold" fontSize={size} fill="#2b3a66" opacity={ramp(f, d, d + 4)}>{t}</text>)}
    {ass && f >= (linhas[linhas.length - 1]?.[1] ?? 0) + 6 && <text x={900} y={y0 + hh - 50} textAnchor="end" fontFamily="Comic" fontWeight="bold" fontSize={size * 0.85} fill="#c0303a">{ass}</text>}
  </g>);
};

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, quem ganha uma discussão ganha um troféu.
const s0 = (f) => {
  if (f < CAPA) return (<><Palco cam={[1104, 1150, 1.05 + 0.002 * f, 1.0, -2]} luz="vivo" desfoque={14}><Quarto luz="dia" f={f} estrelas={false} /><Pilha x={600} y={1700} n={8} h={150} /><Pilha x={1700} y={1700} n={8} h={150} /></Palco>
    <CloseLipe f={f} expr="choque" look={0.3} s={0.8 + 0.0014 * f} shake={0.4} />
    <Tela><Trofeu x={880} y={1080} h={230} rot={14} /><Brilho x={920} y={980} r={34} /></Tela>
    <Texto f={f} linhas={['NESTA CIDADE,', 'QUEM GANHA UMA', '*DISCUSSÃO* GANHA', 'UM *TROFÉU*']} y={100} size={84} stagger={0} de={-8} /></>);
  const tr = wt(0, 'trofeu') - 3;
  return (<Palco cam={[lerp(1000, 1150, smooth(ramp(f, CAPA, D(0)))), 1320, zoom(f - CAPA, 1.35), 1.15]} luz="vivo"><Rua f={f} />
    <Pessoa f={f} x={800} y={1800} h={ADU} {...GENTE[2]} seed={21} expr={f < tr ? 'bravo' : 'sorriso'} gesto={f < tr ? 'aponta' : 'segura'} look={0.6} boca={f < tr ? 0.6 * Math.abs(Math.sin(f * 0.5)) : 0} />
    <Pessoa f={f} x={1400} y={1800} h={ADU} {...GENTE[4]} seed={23} expr={f < tr ? 'bravo' : 'choque'} gesto={f < tr ? 'punho' : 'ombros'} look={-0.6} flip boca={f < tr ? 0.6 * Math.abs(Math.sin(f * 0.43)) : 0} />
    <Cai f={f} de={tr} x={MAOS(800, 1800, ADU)[0]} y={MAOS(800, 1800, ADU)[1] - 40} h={180} /></Palco>);
};
// 1: E o Lipe tinha um problema: Eu ganhei tanto troféu que agora durmo na banheira! Ontem ganhei mais um discutindo com o papagaio!
const s1 = (f) => {
  const eu = wt(1, 'Eu') - 3, on = wt(1, 'Ontem') - 3, B = boca(1, f, 'Eu', 'papagaio');
  if (f < eu) return (<Palco cam={[1104, 1250, zoom(f, 1.5), 1.3]} luz="vivo"><Quarto luz="dia" f={f} estrelas={false} />
    <Pilha x={1860} y={1180} n={8} h={120} /><Pilha x={500} y={1800} n={8} h={150} /><Pilha x={1650} y={1800} n={8} h={150} />
    <Lipe f={f} x={1104} y={1810} expr="preocupado" gesto="ombros" look={0.5} /></Palco>);
  if (f < on) return (<Palco cam={[1104, 1120, zoom(f - eu, 1.35), 1.2, kick(f, wt(1, 'banheira') - 2, 1.2)]} luz="vivo"><Banheiro />
    <Pilha x={350} y={1760} n={8} h={140} /><Pilha x={1860} y={1760} n={8} h={140} />
    <LipeP f={f} x={1104} y={1560} expr={f < wt(1, 'banheira') - 3 ? 'bravo' : 'desconfiado'} gesto={f < wt(1, 'durmo') ? 'cintura' : 'ombros'} look={0} boca={B} sombra={false} />
    <BanheiraFrente f={f} /><Pilha x={800} y={1222} n={8} h={95} /><Pilha x={1410} y={1222} n={8} h={95} />
    <TextoPalco f={f} t="NA BANHEIRA!" x={1104} y={820} de={wt(1, 'banheira') - 2} size={86} rot={-5} /></Palco>);
  const pa = wt(1, 'papagaio') - 2;
  return (<Palco cam={[1150, 1250, zoom(f - on, 1.5), 1.35]} luz="vivo"><Sala f={f} /><Poleiro x={1400} y={1180} />
    <Papagaio f={f} x={1400} y={1030} s={0.9} flip bico={f < pa ? Math.abs(Math.sin(f * 0.6)) : 0} asas={f >= pa ? 0.6 * Math.abs(Math.sin(f * 0.5)) : 0} />
    <Lipe f={f} x={900} y={1810} expr={f < pa ? 'bravo' : 'sorriso'} gesto={f < pa ? 'aponta' : 'segura'} look={0.7} boca={B} />
    <TextoPalco f={f} t="CRÁ!" x={1400} y={720} de={on + 8} size={70} rot={8} /><Cai f={f} de={pa + 2} x={MAOS(900, 1810)[0]} y={MAOS(900, 1810)[1] - 30} h={150} /></Palco>);
};
// 2: Aqui, toda briga termina com um plim. E um troféu cai na mão de quem venceu.
const s2 = (f) => {
  const ee = wt(2, 'E') - 3, pl = wt(2, 'plim') - 2;
  if (f < ee) return (<Palco cam={[1104, 1320, zoom(f, 1.3), 1.15]} luz="vivo"><Patio f={f} />
    <Pessoa f={f} x={850} y={1800} h={KID} {...GENTE[0]} seed={31} expr="bravo" gesto="aponta" look={0.6} boca={f < pl ? 0.6 * Math.abs(Math.sin(f * 0.5)) : 0} />
    <Pessoa f={f} x={1360} y={1800} h={KID} {...GENTE[3]} seed={32} expr="bravo" gesto="cintura" look={-0.6} flip boca={f < pl ? 0.6 * Math.abs(Math.sin(f * 0.45)) : 0} />
    <TextoPalco f={f} t="É MEU!" x={850} y={1000} de={4} size={60} rot={-8} /><TextoPalco f={f} t="NÃO, É MEU!" x={1330} y={880} de={16} size={56} rot={6} />
    <TextoPalco f={f} t="PLIM!" x={1104} y={760} de={pl} size={120} cor="#ffd640" /><Poeira f={f} x={1104} y={650} de={pl} r={300} /></Palco>);
  const ve = wt(2, 'venceu') - 2, [mx, my] = MAOS(1000, 1800);
  return (<Palco cam={[1104, 1350, zoom(f - ee, 1.9), 1.6]} luz="vivo"><Patio f={f} />
    <Pessoa f={f} x={1000} y={1800} h={KID} {...GENTE[0]} seed={31} expr={f < ve ? 'curioso' : 'sorriso'} gesto={f < ve ? 'segura' : 'segura'} look={0} />
    <Pessoa f={f} x={1450} y={1800} h={KID} {...GENTE[3]} seed={32} expr={f < ve ? 'curioso' : 'preocupado'} gesto={f < ve ? 'cintura' : 'ombros'} look={-0.6} flip />
    <Cai f={f} de={wt(2, 'cai')} x={mx} y={my - 30} h={150} plim={false} /></Palco>);
};
// 3: O pai ganha do juiz pela televisão. E a mãe ganha do pai. Sempre.
const s3 = (f) => {
  const ee = wt(3, 'E') - 3;
  if (f < ee) { const tv = wt(3, 'televisao') - 2;
    return (<Palco cam={[1200, 1250, zoom(f, 1.15), 1.05]} luz="vivo"><Sala f={f} /><TV f={f} x={1440} y={860} />
      <Pessoa f={f} x={850} y={1330 + 0.28 * ADU} h={ADU} {...PAI} seed={9} expr={f < tv ? 'bravo' : 'sorriso'} gesto={f < tv ? 'punho' : 'segura'} look={0.8} sombra={false} boca={f < tv ? 0.6 * Math.abs(Math.sin(f * 0.5)) : 0} />
      <SofaFrente /><Cai f={f} de={tv} x={MAOS(850, 1610, ADU)[0]} y={MAOS(850, 1610, ADU)[1] - 40} h={150} /></Palco>); }
  const se = wt(3, 'Sempre') - 3, [mx, my] = MAOS(850, 1800, ADU);
  return (<Palco cam={[1104, 1250, zoom(f - ee, 1.4), 1.2, kick(f, se + 3, 1)]} luz="vivo"><Cozinha f={f} />
    <Pessoa f={f} x={850} y={1800} h={ADU} {...MAE} seed={8} expr={f < se - 20 ? 'bravo' : 'sorriso'} gesto={f < se - 20 ? 'aponta' : 'segura'} look={0.6} boca={f < se - 20 ? 0.6 * Math.abs(Math.sin(f * 0.5)) : 0} />
    <Pessoa f={f} x={1380} y={1800} h={ADU} {...PAI} seed={9} expr={f < se - 20 ? 'curioso' : 'preocupado'} gesto={f < se - 20 ? 'maos_peito' : 'ombros'} look={-0.6} flip />
    <Cai f={f} de={se - 20} x={mx} y={my - 40} h={150} /><Selo f={f} t="SEMPRE." y={330} de={se} size={90} cor="#e06a55" /></Palco>);
};
// 4: E o Lipe era o campeão da rua. Quarenta e sete troféus. Quase todos ganhos do Téo, o melhor amigo dele.
const s4 = (f) => {
  const qu = wt(4, 'Quarenta') - 3, qa = wt(4, 'Quase') - 3;
  if (f < qu) return (<Palco cam={[1104, 1250, zoom(f, 1.4), 1.2]} luz="vivo"><Rua f={f} />
    <Pessoa f={f} x={600} y={1810} h={KID} {...GENTE[0]} seed={41} expr="sorriso" gesto="comemora" look={0.6} />
    <Pessoa f={f} x={1620} y={1810} h={KID} {...GENTE[3]} seed={42} expr="sorriso" gesto="acena" look={-0.6} flip />
    <rect x={930} y={1600} width={350} height={210} fill="#c9a26b" stroke={INK} strokeWidth={8} />
    <Lipe f={f} x={1104} y={1600} expr="sorriso" gesto="up" look={0} /><Trofeu x={1104} y={780 - 10 * Math.sin(f * 0.3)} h={170} /><Brilho x={1160} y={700} r={34} />
    <Selo f={f} t="CAMPEÃO DA RUA" y={330} de={wt(4, 'campeao') - 3} size={80} cor="#e0a020" /></Palco>);
  if (f < qa) return (<Palco cam={[lerp(800, 1400, smooth(ramp(f, qu, qa))), 1000, zoom(f - qu, 1.6), 1.3]} luz="vivo"><Quarto luz="dia" f={f} estrelas={false} />
    <Estante f={f} /><Selo f={f} t="47 TROFÉUS" y={330} de={qu + 3} size={96} cor="#e0a020" /></Palco>);
  return (<Palco cam={[1104, 1300, zoom(f - qa, 1.55), 1.3]} luz="vivo"><Patio f={f} />
    <Teo f={f} x={lerp(1700, 1320, easeOut(ramp(f, qa, qa + 25)))} y={1800} expr="sorriso" gesto="acena" look={-0.7} flip walk={f < qa + 25 ? 0.6 : 0} />
    <Lipe f={f} x={880} y={1800} expr="sorriso" gesto="acena" look={0.7} />
    <Selo f={f} t="TÉO, O MELHOR AMIGO" y={330} de={wt(4, 'Teo') - 2} size={70} cor="#3aa0b0" /></Palco>);
};
// 5: Dinossauro ou tubarão? Pipoca doce ou salgada? O Lipe ganhava todas.
const s5 = (f) => {
  const pi = wt(5, 'Pipoca') - 3, ol = wt(5, 'Lipe') - 6;
  if (f < pi) { const fim = pi - 14;
    return (<Palco cam={[1104, 1300, zoom(f, 1.3), 1.15, kick(f, 10, 1)]} luz="vivo"><Patio f={f} />
      <Lipe f={f} x={850} y={1800} expr={f < fim ? 'bravo' : 'sorriso'} gesto={f < fim ? 'aponta' : 'segura'} look={0.7} />
      <Teo f={f} x={1360} y={1800} expr={f < fim ? 'curioso' : 'sorriso'} gesto={f < fim ? 'cintura' : 'ombros'} look={-0.7} flip />
      <TextoPalco f={f} t="DINOSSAURO!" x={850} y={950} de={2} size={56} rot={-6} cor="#5aa36f" /><TextoPalco f={f} t="TUBARÃO!" x={1360} y={850} de={wt(5, 'tubarao') - 2} size={70} rot={6} cor="#4d79b3" />
      <Cai f={f} de={fim} x={MAOS(850, 1800)[0]} y={MAOS(850, 1800)[1] - 30} h={140} /></Palco>); }
  if (f < ol) { const fim = ol - 12;
    return (<Palco cam={[1104, 1180, zoom(f - pi, 1.35), 1.2]} luz="vivo"><Cozinha f={f} />
      <Lipe f={f} x={880} y={1800} expr={f < fim ? 'desconfiado' : 'sorriso'} gesto={f < fim ? 'punho' : 'segura'} look={0.7} />
      <Teo f={f} x={1330} y={1800} expr="sorriso" gesto={f < fim ? 'segura' : 'ombros'} look={-0.7} flip /><Pipoca x={1104} y={1350} s={0.9} />
      <TextoPalco f={f} t="DOCE!" x={880} y={850} de={wt(5, 'doce') - 2} size={80} rot={-6} cor="#e06a95" /><TextoPalco f={f} t="SALGADA!" x={1330} y={800} de={wt(5, 'salgada') - 2} size={60} rot={6} />
      <Cai f={f} de={fim} x={MAOS(880, 1800)[0]} y={MAOS(880, 1800)[1] - 30} h={140} /></Palco>); }
  return (<Palco cam={[1104, 1300, zoom(f - ol, 1.4), 1.2]} luz="vivo"><Patio f={f} />
    <Lipe f={f} x={1000} y={1800} expr="sorriso" gesto="maos_peito" look={0.2} />
    <g transform={`rotate(${4 * Math.sin(f * 0.3)} 1000 1600)`}><Pilha x={1000} y={1650} n={8} h={95} /></g>
    <Teo f={f} x={1460} y={1800} expr="sorriso" gesto="maos_peito" look={-0.6} flip />
    <Selo f={f} t="GANHAVA TODAS" y={330} de={wt(5, 'todas') - 3} size={80} cor="#e0a020" /></Palco>);
};
// 6: Porque o Téo sempre dizia a mesma coisa: Tá bom, Lipe. Você venceu.
const s6 = (f) => {
  const ta = wt(6, 'Ta') - 3;
  if (f < ta) return (<Palco cam={[1104, 1250, zoom(f, 1.8), 1.5]} luz="vivo"><Patio f={f} />
    <Lipe f={f} x={900} y={1800} expr="bravo" gesto="aponta" look={0.7} boca={0.5 * Math.abs(Math.sin(f * 0.5))} />
    <Teo f={f} x={1320} y={1800} expr="sorriso" gesto="maos_peito" look={-0.7} flip /></Palco>);
  return (<><Desf f={f} de={ta}><Patio f={f} /></Desf><CloseTeo f={f} expr="sorriso" look={-0.3} boca={boca(6, f, 'Ta', 'venceu')} />
    <Balao f={f} t="TÁ BOM, LIPE. VOCÊ VENCEU." x={540} y={330} de={ta + 2} size={62} /></>);
};
// 7: Só que os troféus do Téo eram estranhos. Mais leves. E, quando o Lipe sacudia, faziam um barulhinho.
const s7 = (f) => {
  const ma = wt(7, 'Mais') - 3, ee = wt(7, 'E') - 3;
  if (f < ma) return (<Palco cam={[1104, 1300, zoom(f, 1.8), 1.5]} luz="vivo"><Quarto luz="dia" f={f} estrelas={false} />
    <Lipe f={f} x={1104} y={1810} expr={f < wt(7, 'estranhos') - 3 ? 'curioso' : 'desconfiado'} gesto="segura" look={0.2} />
    <Trofeu x={MAOS(1104, 1810)[0]} y={MAOS(1104, 1810)[1] - 30} h={140} rot={6 * Math.sin(f * 0.2)} /><TextoPalco f={f} t="?" x={1300} y={980} de={wt(7, 'estranhos') - 2} size={120} /></Palco>);
  if (f < ee) { const a = lerp(0, -14, easeOut(ramp(f, ma + 4, ma + 20))), x = 1104, y = 1000, [lx, ly] = pratoY(x, y, a, -1), [rx, ry] = pratoY(x, y, a, 1);
    return (<Palco cam={[1104, 1150, zoom(f - ma, 1.1), 1.0]} luz="vivo"><Quarto luz="dia" f={f} estrelas={false} />
      <Balanca x={x} y={y} ang={a} /><Trofeu x={lx} y={ly - 70} h={130} /><Trofeu x={rx} y={ry - 70} h={130} />
      <TextoPalco f={f} t="DO TÉO" x={rx} y={ry + 160} de={ma + 2} size={56} rot={0} cor="#3aa0b0" />
      <TextoPalco f={f} t="LEVE!" x={rx} y={ry - 280} de={wt(7, 'leves') - 2} size={80} cor="#ffd640" /></Palco>); }
  const ba = wt(7, 'barulhinho') - 3, sx = 30 * Math.sin(f * 1.4) * ramp(f, ee + 10, ee + 14);
  return (<><Desf f={f} de={ee}><Quarto luz="dia" f={f} estrelas={false} /></Desf>
    <CloseLipe f={f} expr={f < ba ? 'curioso' : 'desconfiado'} look={0.6} />
    <Tela><Trofeu x={830 + sx} y={900} h={200} rot={sx / 2} />{f >= ba && <TextoPalco f={f} t="TLIC TLIC" x={760} y={600} de={ba} size={70} rot={-8} cor="#ffd640" />}</Tela></>);
};
// 8: E o Téo perdia sempre rápido. Nunca olhava pra discussão. Olhava pra cara do Lipe.
const s8 = (f) => {
  const nu = wt(8, 'Nunca') - 3, ol = wt(8, 'Olhava', 1) - 3;
  if (f < nu) { const fim = wt(8, 'rapido');
    return (<Palco cam={[1104, 1300, zoom(f, 1.5), 1.3]} luz="vivo"><Escola f={f} />
      <Lipe f={f} x={880} y={1800} expr="preocupado" gesto="cintura" look={0.7} />
      <Teo f={f} x={1330} y={1800} expr="sorriso" gesto="ombros" look={-0.7} flip boca={f < fim ? 0.5 * Math.abs(Math.sin(f * 0.5)) : 0} />
      <Cai f={f} de={fim} x={MAOS(880, 1800)[0]} y={MAOS(880, 1800)[1] - 30} h={140} plim={false} /><Selo f={f} t="RAPIDINHO" y={330} de={fim} size={80} cor="#3aa0b0" /></Palco>); }
  if (f < ol) return (<><Desf f={f} de={nu}><Escola f={f} /></Desf><CloseTeo f={f} expr="curioso" look={-0.9} /></>);
  return (<><Desf f={f} de={ol} z0={1.3}><Escola f={f} /></Desf><CloseLipe f={f} expr="preocupado" look={0.4} /></>);
};
// 9: O Lipe foi ficando convencido. Contava pra escola inteira: Eu ganho do Téo até dormindo!
const s9 = (f) => {
  const co = wt(9, 'Contava') - 3;
  if (f < co) return (<Palco cam={[lerp(900, 1250, smooth(ramp(f, 0, co))), 1300, zoom(f, 1.6), 1.35]} luz="vivo"><Patio f={f} />
    <Lipe f={f} x={lerp(800, 1250, ramp(f, 0, co))} y={1800} expr="desconfiado" gesto="cintura" look={0.6} walk={0.5} tilt={-6} />
    <g transform={`translate(${lerp(800, 1250, ramp(f, 0, co)) - 230},0)`}><Trofeu x={0} y={1500} h={120} rot={-10} /></g>
    <Selo f={f} t="CONVENCIDO" y={330} de={wt(9, 'convencido') - 3} size={84} cor="#e0583a" /></Palco>);
  return (<><Palco cam={[1104, 1280, zoom(f - co, 1.15), 1.05]} luz="vivo"><Patio f={f} /><Banco x={1104} y={1820} w={700} />
    <Pessoa f={f} x={680} y={1810} h={KID} {...GENTE[2]} seed={51} expr="choque" gesto="maos_peito" look={0.5} />
    <Teo f={f} x={1540} y={1810} expr="preocupado" gesto="maos_peito" look={-0.6} flip />
    <Lipe f={f} x={1104} y={1700} expr="sorriso" gesto="comemora" look={0} boca={boca(9, f, 'Eu', 'dormindo')} /></Palco>
    <Balao f={f} t="EU GANHO DO TÉO ATÉ DORMINDO!" x={540} y={330} de={wt(9, 'Eu') - 2} size={58} /></>);
};
// 10: Até que chegou a final do campeonato de discussão da escola: o Lipe contra o Téo.
const s10 = (f) => {
  const ol = wt(10, 'Lipe') - 5;
  if (f < ol) return (<Palco cam={[1104, lerp(800, 1150, smooth(ramp(f, 0, ol))), zoom(f, 1.15), 1.0]} luz="vivo"><Auditorio f={f} /><Plateia f={f} /></Palco>);
  return (<Palco cam={[1104, 1250, zoom(f - ol, 1.25), 1.1, kick(f, wt(10, 'Teo') - 2, 1.2)]} luz="vivo"><Auditorio f={f} />
    <Lipe f={f} x={700} y={1600} expr="desconfiado" gesto="cintura" look={0.7} /><Teo f={f} x={1500} y={1600} expr="sorriso" gesto="acena" look={-0.7} flip />
    <Plateia f={f} /><TextoPalco f={f} t="LIPE x TÉO" x={1104} y={620} de={ol + 3} size={110} cor="#ffd640" /></Palco>);
};
// 11: A pergunta: Qual é o melhor sabor de sorvete? O Téo abriu a boca pra dizer: Tá bom, Lipe...
const s11 = (f) => {
  const ot = wt(11, 'Teo') - 6;
  if (f < ot) return (<><Palco cam={[1104, 1300, zoom(f, 1.3), 1.15]} luz="vivo"><Auditorio f={f} />
    <Lipe f={f} x={800} y={1600} expr="curioso" gesto="cintura" look={0.7} /><Teo f={f} x={1400} y={1600} expr="curioso" gesto="maos_peito" look={-0.7} flip />
    <g transform={`translate(1104,${1180 + 10 * Math.sin(f * 0.25)})`}><path d="M-60,0 L60,0 L0,160 Z" fill="#e8b06a" stroke={INK} strokeWidth={8} /><circle cx={-25} cy={-30} r={55} fill="#f3a6c0" stroke={INK} strokeWidth={8} /><circle cx={30} cy={-40} r={55} fill="#7a4a24" stroke={INK} strokeWidth={8} /></g>
    <Plateia f={f} /></Palco><Balao f={f} t="QUAL É O MELHOR SABOR DE SORVETE?" x={540} y={330} de={wt(11, 'Qual') - 3} size={56} cor="#4d79b3" /></>);
  return (<><Desf f={f} de={ot}><Auditorio f={f} /></Desf><CloseTeo f={f} expr="sorriso" look={-0.4} boca={boca(11, f, 'Ta', 'Lipe')} />
    <Balao f={f} t="TÁ BOM, LIPE..." x={540} y={330} de={wt(11, 'Ta') - 3} size={64} /></>);
};
// 12: Mas o Lipe cortou, na frente de todo mundo: Nem precisa, Téo! Você sempre perde! Você é o maior perdedor da cidade!
const s12 = (f) => {
  const ne = wt(12, 'Nem') - 3, vc = wt(12, 'Voce', 1) - 3, B = boca(12, f, 'Nem', 'cidade');
  if (f < ne) return (<Palco cam={[1104, 1250, zoom(f, 1.3), 1.15]} luz="vivo"><Auditorio f={f} />
    <Lipe f={f} x={800} y={1600} expr="bravo" gesto={f < wt(12, 'cortou') - 3 ? 'cintura' : 'punho'} look={0.7} /><Teo f={f} x={1400} y={1600} expr={f < wt(12, 'cortou') ? 'sorriso' : 'choque'} gesto="maos_peito" look={-0.7} flip />
    <Plateia f={f} /></Palco>);
  if (f < vc) return (<Palco cam={[1000, 1150, zoom(f - ne, 1.9), 1.6, kick(f, ne + 3, 2)]} luz="vivo"><Auditorio f={f} />
    <Lipe f={f} x={800} y={1600} expr="bravo" gesto="aponta" look={0.8} boca={B} /><Teo f={f} x={1400} y={1600} expr="choque" gesto="maos_peito" look={-0.7} flip />
    <TextoPalco f={f} t="NEM PRECISA!" x={1000} y={560} de={ne + 2} size={100} rot={-5} cor="#ffffff" /></Palco>);
  return (<><Desf f={f} de={vc}><Auditorio f={f} /></Desf><CloseLipe f={f} expr="bravo" look={0.4} boca={B} shake={0.6} />
    <Balao f={f} t="O MAIOR PERDEDOR DA CIDADE!" x={540} y={330} de={wt(12, 'maior') - 3} size={62} /></>);
};
// 13: A escola inteira riu. O Téo não disse nada. Desceu do palco. E foi embora.
const s13 = (f) => {
  const ot = wt(13, 'Teo') - 6, de = wt(13, 'Desceu') - 3;
  if (f < ot) return (<Palco cam={[1104, 1750, zoom(f, 1.45), 1.25, kick(f, wt(13, 'riu') - 2, 1)]} luz="vivo"><Auditorio f={f} />
    <Lipe f={f} x={800} y={1600} expr="sorriso" gesto="cintura" look={0.6} /><Teo f={f} x={1400} y={1600} expr="preocupado" gesto="maos_peito" look={-0.5} flip />
    <Plateia f={f} ri={1} /><TextoPalco f={f} t="HA HA HA!" x={1104} y={1150} de={wt(13, 'riu') - 3} size={110} cor="#ffd640" /></Palco>);
  if (f < de) return (<><Desf f={f} de={ot}><Auditorio f={f} /></Desf><CloseTeo f={f} expr="preocupado" look={0.2} lagrima={0.5 * ramp(f, ot + 10, ot + 40)} /></>);
  const sai = easeOut(ramp(f, de, D(13) - 10));
  return (<Palco cam={[1104, 1300, zoom(f - de, 1.2), 1.05]} luz="vivo"><Auditorio f={f} />
    <Lipe f={f} x={800} y={1600} expr={f < wt(13, 'embora') ? 'curioso' : 'preocupado'} gesto="segura" look={0.8} />
    <Teo f={f} x={lerp(1400, 2250, sai)} y={lerp(1600, 1760, ramp(f, de, de + 20))} expr="preocupado" gesto={null} look={0.6} walk={0.6} />
    <Plateia f={f} /></Palco>);
};
// 14: Pela primeira vez, ninguém venceu. E nenhum troféu caiu.
const s14 = (f) => {
  const ee = wt(14, 'E') - 3;
  if (f < ee) return (<Palco cam={[900, 1300, zoom(f, 1.6), 1.35]} luz="vivo"><Auditorio f={f} brilho={false} />
    <Lipe f={f} x={750} y={1600} expr="preocupado" gesto="ombros" look={0.4} />
    <Selo f={f} t="NINGUÉM VENCEU" y={330} de={wt(14, 'ninguem') - 3} size={84} cor="#555" /></Palco>);
  return (<Palco cam={[900, lerp(700, 1100, smooth(ramp(f, ee, D(14)))), zoom(f - ee, 1.5), 1.3]} luz="vivo"><Auditorio f={f} brilho={false} faixa={false} />
    <Lipe f={f} x={750} y={1600} expr="preocupado" gesto="segura" look={0} /><TextoPalco f={f} t="..." x={750} y={420} de={ee + 6} size={140} /></Palco>);
};
// 15: De noite, o Lipe sacudiu um troféu do Téo. O barulhinho. Ele desenroscou o fundo.
const s15 = (f) => {
  const ob = wt(15, 'barulhinho') - 6, el = wt(15, 'Ele') - 3, sx = 30 * Math.sin(f * 1.4);
  if (f < ob) return (<Palco cam={[1104, 1150, zoom(f, 1.6), 1.35]} luz="noite_fab"><Banheiro luz="noite" />
    <LipeP f={f} x={1104} y={1560} expr="preocupado" gesto="segura" look={0.2} sombra={false} />
    <Trofeu x={MAOS(1104, 1560)[0] + (f > wt(15, 'sacudiu') ? sx : 0)} y={MAOS(1104, 1560)[1] - 40} h={140} rot={f > wt(15, 'sacudiu') ? sx / 2 : 0} />
    <BanheiraFrente f={f} /><Pilha x={330} y={1760} n={8} h={130} /></Palco>);
  if (f < el) return (<><Desf f={f} de={ob} luz="noite_fab"><Banheiro luz="noite" /></Desf><CloseLipeP f={f} expr="curioso" look={0.6} />
    <Tela><Trofeu x={830 + sx} y={900} h={200} rot={sx / 2} /><TextoPalco f={f} t="TLIC TLIC" x={760} y={600} de={ob + 6} size={70} rot={-8} cor="#ffd640" /></Tela></>);
  const fu = wt(15, 'fundo') - 3, gira = ramp(f, el, fu);
  return (<><Palco cam={[1104, 1150, zoom(f - el, 1.3), 1.1]} luz="noite_fab" desfoque={14}><Banheiro luz="noite" /></Palco>
    <Tela><g transform="translate(540,820)"><g transform="rotate(180)"><Trofeu x={0} y={0} h={420} /></g>
      <g transform={`translate(0,${-200 - 80 * ramp(f, fu, fu + 8)}) rotate(${gira * 540})`}><rect x={-120} y={-30} width={240} height={60} rx={10} fill="#5b3a22" stroke={INK} strokeWidth={8} /><line x1={-100} y1={0} x2={100} y2={0} stroke="#8a6a4a" strokeWidth={6} /></g>
      {f >= fu + 4 && <g transform={`translate(0,${-260 - 120 * easeOut(ramp(f, fu + 4, fu + 14))}) rotate(-8)`}><rect x={-70} y={-40} width={140} height={80} rx={6} fill="#fffbea" stroke={INK} strokeWidth={6} /><line x1={-50} y1={-10} x2={50} y2={-10} stroke="#2b3a66" strokeWidth={5} /><line x1={-50} y1={12} x2={30} y2={12} stroke="#2b3a66" strokeWidth={5} /></g>}
      {f >= fu + 4 && <Brilho x={60} y={-380} r={40} />}</g></Tela></>);
};
// 16: Lá dentro tinha um papel: Dia em que seu cachorro fugiu. Deixei você ganhar.
const s16 = (f) => {
  const di = wt(16, 'Dia') - 3;
  return (<><Palco cam={[1104, 1150, zoom(f, 1.25), 1.1]} luz="noite_fab" desfoque={14}><Banheiro luz="noite" /></Palco>
    <Tela><Bilhete f={f} de={wt(16, 'papel') - 6} linhas={[['Dia em que seu', di], ['cachorro fugiu.', wt(16, 'cachorro') - 3], ['Deixei você ganhar.', wt(16, 'Deixei') - 3]]} />
      {f >= di && f < wt(16, 'Deixei') && <g opacity={ramp(f, di, di + 6)} transform="translate(540,1180) scale(0.7)"><rect x={-300} y={-20} width={600} height={260} rx={20} fill="#fff6e2" stroke={INK} strokeWidth={8} />
        <g transform="translate(0,30)"><Cachorroz f={f} /></g></g>}</Tela></>);
};
/** cachorrinho fugindo (desenho pequeno de lembrança) */
const Cachorroz = ({f}) => { const x = lerp(-180, 200, ramp(f % 60, 0, 60));
  return (<g><ellipse cx={x} cy={120} rx={90} ry={50} fill="#d9a05b" stroke={INK} strokeWidth={6} /><circle cx={x + 90} cy={80} r={42} fill="#d9a05b" stroke={INK} strokeWidth={6} />
    <ellipse cx={x + 76} cy={56} rx={14} ry={28} fill="#a8723f" stroke={INK} strokeWidth={5} /><circle cx={x + 100} cy={76} r={6} fill={INK} />
    {[-50, -10, 30, 60].map((dx, i) => <line key={dx} x1={x + dx} y1={150} x2={x + dx + 12 * Math.sin(f * 0.8 + i)} y2={200} stroke={INK} strokeWidth={10} strokeLinecap="round" />)}
    <path d={`M${x - 85},110 q-40,-${30 + 10 * Math.sin(f)} -60,-60`} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" /></g>); };
// 17: Ele abriu outro: Dia em que seus pais brigaram. Deixei você ganhar. E outro. E outro.
const s17 = (f) => {
  const ee = wt(17, 'E') - 3, de = wt(17, 'Deixei') - 3;
  if (f < de) return (<Palco cam={[1104, 1300, zoom(f, 1.55), 1.3]} luz="tarde"><Patio luz="tarde" f={f} /><Banco x={1104} y={1820} w={760} />
    <Lipe f={f} x={950} y={1700} expr="preocupado" gesto="maos_peito" look={0.2} lagrima={0.3} sombra={false} />
    <Teo f={f} x={lerp(1650, 1320, easeOut(ramp(f, 10, 40)))} y={1810} expr="curioso" gesto={f < 40 ? null : 'segura'} look={-0.7} flip walk={f < 40 ? 0.6 : 0} />
    <Selo f={f} t="DIA EM QUE SEUS PAIS BRIGARAM" y={330} de={wt(17, 'Dia') - 3} size={52} cor="#7a5ab0" /></Palco>);
  if (f < ee) return (<><Palco cam={[1104, 1150, zoom(f, 1.25), 1.1]} luz="noite_fab" desfoque={14}><Banheiro luz="noite" /></Palco>
    <Tela><Bilhete f={f} de={de - 4} rot={3} linhas={[['Dia em que seus', de - 4], ['pais brigaram.', de - 4], ['Deixei você ganhar.', de + 2]]} /></Tela></>);
  return (<Palco cam={[1104, 1150, zoom(f - ee, 1.5), 1.3]} luz="noite_fab"><Banheiro luz="noite" />
    <LipeP f={f} x={1104} y={1560} expr="choque" gesto="up" look={0} sombra={false} /><BanheiraFrente f={f} />
    {Array.from({length: 14}, (_, i) => { const t0 = ee + i * 4, k = easeOut(ramp(f, t0, t0 + 25)); return f < t0 ? null :
      <g key={i} transform={`translate(${1104 + (i % 2 ? 1 : -1) * (150 + i * 40) * k},${1000 - 500 * k + 200 * k * k}) rotate(${i * 40 * k})`}><rect x={-60} y={-36} width={120} height={72} rx={6} fill="#fffbea" stroke={INK} strokeWidth={6} /></g>; })}
    <Pilha x={330} y={1760} n={8} h={130} /><Pilha x={1880} y={1760} n={8} h={130} /></Palco>);
};
// 18: Quarenta e sete troféus. Quarenta e sete dias tristes. O Lipe nunca foi o campeão.
const s18 = (f) => {
  const q2 = wt(18, 'Quarenta', 1) - 3, ol = wt(18, 'Lipe') - 6;
  if (f < q2) return (<Palco cam={[1104, 1300, zoom(f, 1.15), 1.0]} luz="noite_fab"><Banheiro luz="noite" />
    {Array.from({length: 47}, (_, i) => <g key={i} transform={`translate(${200 + (i * 173) % 1800},${1640 + ((i * 97) % 380)}) rotate(${(i * 53) % 60 - 30})`}><rect x={-60} y={-36} width={120} height={72} rx={6} fill="#fffbea" stroke={INK} strokeWidth={6} /></g>)}
    <LipeP f={f} x={1104} y={1560} expr="preocupado" gesto="segura" look={0} sombra={false} /><BanheiraFrente f={f} />
    <Selo f={f} t="47 TROFÉUS" y={330} de={2} size={90} cor="#e0a020" /></Palco>);
  if (f < ol) return (<><Palco cam={[1104, 1300, zoom(f, 1.3), 1.1]} luz="noite_fab" desfoque={14}><Banheiro luz="noite" /></Palco>
    <Tela>{Array.from({length: 47}, (_, i) => { const d = q2 + i * 1.2; return f < d ? null : <g key={i} transform={`translate(${120 + (i % 7) * 140},${520 + Math.floor(i / 7) * 120}) rotate(${(i * 37) % 16 - 8})`}><rect x={-55} y={-38} width={110} height={76} rx={6} fill="#fffbea" stroke={INK} strokeWidth={5} /><line x1={-35} y1={-8} x2={35} y2={-8} stroke="#2b3a66" strokeWidth={4} /><line x1={-35} y1={12} x2={20} y2={12} stroke="#2b3a66" strokeWidth={4} /></g>; })}</Tela>
    <Texto f={f} linhas={['47 DIAS *TRISTES*']} y={1340} size={100} de={wt(18, 'tristes') - 4} /></>);
  return (<><Desf f={f} de={ol} luz="noite_fab"><Banheiro luz="noite" /></Desf><CloseLipeP f={f} expr={f < wt(18, 'campeao') - 3 ? 'preocupado' : 'choque'} look={0} lagrima={0.6 * ramp(f, ol + 5, ol + 30)} /></>);
};
// 19: O primeiro era o mais leve de todos: Seu primeiro dia na escola, sozinho. Deixei você ganhar pra você voltar amanhã.
const s19 = (f) => {
  const se = wt(19, 'Seu') - 3, de = wt(19, 'Deixei') - 3;
  if (f < se) return (<Palco cam={[1104, 1100, zoom(f, 1.7), 1.4]} luz="noite_fab"><Banheiro luz="noite" />
    <LipeP f={f} x={1104} y={1560} expr="curioso" gesto="segura" look={0.2} sombra={false} lagrima={0.4} /><BanheiraFrente f={f} />
    <Trofeu x={MAOS(1104, 1560)[0]} y={MAOS(1104, 1560)[1] - 40 - 20 * Math.sin(f * 0.15)} h={70} /><Brilho x={1130} y={1250} r={30 + 8 * Math.sin(f * 0.4)} />
    <Selo f={f} t="O PRIMEIRO" y={330} de={wt(19, 'primeiro') - 3} size={84} cor="#e0a020" /></Palco>);
  if (f < de) return (<Palco cam={[1104, 1300, zoom(f - se, 1.5), 1.3]} luz="tarde"><Patio luz="tarde" f={f} /><Banco x={900} y={1820} w={600} />
    <Lipe f={f} x={900} y={1700} h={600} expr="preocupado" gesto="maos_peito" look={0.3} sombra={false} />
    <Teo f={f} h={600} x={lerp(1800, 1350, easeOut(ramp(f, se + 30, se + 60)))} y={1810} expr="sorriso" gesto={f < se + 60 ? null : 'acena'} look={-0.7} flip walk={f < se + 60 ? 0.6 : 0} />
    <Selo f={f} t="1º DIA DE ESCOLA" y={330} de={se + 2} size={84} cor="#e0583a" /></Palco>);
  return (<><Palco cam={[1104, 1300, zoom(f, 1.3), 1.1]} luz="tarde" desfoque={14}><Patio luz="tarde" f={f} /></Palco>
    <Tela><Bilhete f={f} de={de - 2} rot={-2} size={58} linhas={[['Deixei você ganhar', de - 2], ['pra você voltar', wt(19, 'voltar') - 3], ['amanhã.', wt(19, 'amanha') - 3]]} /></Tela></>);
};
// 20: O Lipe correu até a casa do Téo, com a sacola de troféus nas costas.
const s20 = (f) => {
  const co = wt(20, 'com') - 3;
  if (f < co) return (<Palco cam={[1104, 1350, zoom(f, 1.4), 1.2]} luz="noite_fab"><Rua luz="noite" f={f} scroll={f * 22} />
    <LipeP f={f} x={1104} y={1810} expr="preocupado" look={0.8} run={1} /></Palco>);
  return (<Palco cam={[1150, 1250, zoom(f - co, 1.9), 1.6, 1.2 * Math.sin(f * 0.6)]} luz="noite_fab"><Rua luz="noite" f={f} scroll={f * 22} />
    <Sacola x={1000} y={1460 - Math.abs(Math.sin(f * 0.55)) * 16} s={1.1} />
    <LipeP f={f} x={1150} y={1810} expr="curioso" look={0.8} run={1} /></Palco>);
};
// 21: Téo, desculpa. Quem é o melhor amigo do mundo? O Téo fungou: Sou eu. E o Lipe: Tá bom, Téo. Você venceu.
const s21 = (f) => {
  const qu = wt(21, 'Quem') - 3, ot = wt(21, 'fungou') - 12, el = wt(21, 'Lipe') - 8, BL = boca(21, f, 'Teo', 'mundo');
  if (f < qu) return (<><Palco cam={[1300, 1300, zoom(f, 1.5), 1.3]} luz="noite_fab"><CasaTeo f={f} aberta={easeOut(ramp(f, 0, 20))} />
    <Teo f={f} x={1420} y={1460} expr="preocupado" gesto="segura" look={-0.7} flip sombra={false} />
    <Sacola x={880} y={1500} s={0.9} /><LipeP f={f} x={1060} y={1800} expr="preocupado" gesto="maos_peito" look={0.7} boca={BL} /></Palco>
    <Balao f={f} t="TÉO, DESCULPA." x={540} y={330} de={wt(21, 'desculpa') - 4} size={64} /></>);
  if (f < ot) return (<><Palco cam={[1250, 1250, zoom(f - qu, 1.8), 1.5]} luz="noite_fab"><CasaTeo f={f} />
    <Teo f={f} x={1420} y={1460} expr="curioso" gesto="maos_peito" look={-0.7} flip sombra={false} />
    <LipeP f={f} x={1060} y={1800} expr="sorriso" gesto="aponta" look={0.7} boca={BL} /></Palco>
    <Balao f={f} t="QUEM É O MELHOR AMIGO DO MUNDO?" x={540} y={330} de={qu + 2} size={56} /></>);
  if (f < el) return (<><Desf f={f} de={ot} luz="noite_fab"><CasaTeo f={f} /></Desf><CloseTeo f={f} expr="sorriso" look={-0.3} lagrima={0.6} boca={boca(21, f, 'Sou', 'eu')} />
    <Balao f={f} t="SOU EU." x={540} y={330} de={wt(21, 'Sou') - 3} size={70} /></>);
  return (<><Desf f={f} de={el} luz="noite_fab" z0={1.3}><CasaTeo f={f} /></Desf><CloseLipeP f={f} expr="sorriso" look={0.3} lagrima={0.5} boca={boca(21, f, 'Ta', 'venceu')} />
    <Balao f={f} t="TÁ BOM, TÉO. VOCÊ VENCEU." x={540} y={330} de={wt(21, 'Ta') - 3} size={62} /></>);
};
// 22: Plim! Caiu um troféu na mão do Téo. Leve. Com um barulhinho dentro: Dia em que eu entendi tudo.
const s22 = (f) => {
  const le = wt(22, 'Leve') - 3, di = wt(22, 'Dia') - 3, [mx, my] = MAOS(1300, 1460);
  if (f < le) return (<Palco cam={[1200, 1250, zoom(f, 1.6), 1.35]} luz="noite_fab"><CasaTeo f={f} />
    <Teo f={f} x={1300} y={1460} expr={f < wt(22, 'Caiu') ? 'curioso' : 'choque'} gesto="segura" look={-0.4} flip sombra={false} />
    <LipeP f={f} x={950} y={1800} expr="sorriso" gesto="maos_peito" look={0.7} /><Sacola x={720} y={1500} s={0.9} />
    <Cai f={f} de={wt(22, 'Plim') + 4} x={mx} y={my - 30} h={140} /></Palco>);
  if (f < di) { const sx = 26 * Math.sin(f * 1.4) * ramp(f, wt(22, 'barulhinho') - 6, wt(22, 'barulhinho'));
    return (<><Desf f={f} de={le} luz="noite_fab"><CasaTeo f={f} /></Desf><CloseTeo f={f} expr={f < wt(22, 'barulhinho') ? 'curioso' : 'choque'} look={0.5} lagrima={0.4} />
      <Tela><Trofeu x={830 + sx} y={920} h={190} rot={sx / 2} />{f >= wt(22, 'barulhinho') - 2 && <TextoPalco f={f} t="TLIC TLIC" x={760} y={620} de={wt(22, 'barulhinho') - 2} size={70} rot={-8} cor="#ffd640" />}</Tela></>); }
  return (<><Palco cam={[1250, 1250, zoom(f, 1.3), 1.1]} luz="noite_fab" desfoque={14}><CasaTeo f={f} /></Palco>
    <Tela><Bilhete f={f} de={di} ass="— Lipe" rot={2} linhas={[['Dia em que eu', di], ['entendi tudo.', wt(22, 'entendi') - 3]]} /></Tela></>);
};
// 23: E o papagaio? Continua discutindo com o Lipe. Mas agora, o Lipe deixa ele ganhar.
const s23 = (f) => {
  const ma = wt(23, 'Mas') - 3, ga = wt(23, 'ganhar') - 2;
  if (f < ma) return (<Palco cam={[1150, 1250, zoom(f, 1.5), 1.3]} luz="vivo"><Sala f={f} /><Poleiro x={1400} y={1180} />
    <Papagaio f={f} x={1400} y={1030} s={0.9} flip bico={Math.abs(Math.sin(f * 0.6))} asas={0.3 * Math.abs(Math.sin(f * 0.4))} />
    <Lipe f={f} x={900} y={1810} expr="bravo" gesto="aponta" look={0.7} boca={0.5 * Math.abs(Math.sin(f * 0.5))} />
    <TextoPalco f={f} t="CRÁ! CRÁ!" x={1250} y={720} de={wt(23, 'papagaio') + 2} size={70} rot={8} /></Palco>);
  return (<Palco cam={[1200, 1200, zoom(f - ma, 1.6), 1.4]} luz="vivo"><Sala f={f} /><Poleiro x={1400} y={1180} />
    <Papagaio f={f} x={1400} y={1030} s={0.9} flip bico={f < ga ? 0.4 : 0.8} asas={f >= ga ? Math.abs(Math.sin(f * 0.5)) : 0} />
    <Lipe f={f} x={950} y={1810} expr="sorriso" gesto="ombros" look={0.7} />
    <Cai f={f} de={ga} x={1260} y={1100} h={90} /><Poeira f={f} x={1400} y={950} de={ga + 2} r={200} /></Palco>);
};
// 24: Tem amigo que perde de propósito só pra você ganhar o dia.
const s24 = (f) => (<><Palco cam={[lerp(1104, 1125, smooth(ramp(f, 0, 150))), lerp(1250, 1220, smooth(ramp(f, 0, 150))), 1.4 * (1 + 0.0014 * f), 1.2]} luz="tarde"><Patio luz="tarde" f={f} />
  <Banco x={1104} y={1820} w={800} />
  <Teo f={f} x={1260} y={1700} expr="sorriso" look={-0.6} gesto="abraco" sombra={false} /><Lipe f={f} x={950} y={1700} expr="sorriso" look={0.6} gesto="abraco" sombra={false} />
  <Trofeu x={1500} y={1560} h={120} rot={8} /><Trofeu x={700} y={1560} h={120} rot={-8} /></Palco>
  <Moral f={f} de={2} size={88} linhas={['TEM AMIGO QUE', 'PERDE DE *PROPÓSITO*', 'SÓ PRA VOCÊ', 'GANHAR O *DIA*.']} /></>);

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24];
