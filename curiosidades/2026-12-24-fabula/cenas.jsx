// Fábula "A neve da mãe" (24/12/2026, véspera de Natal) — original, com as MUDANÇAS DE 05/12.
// Nesta cidade, no Natal, neva em quem se sente sozinho. A mãe trabalhava no Natal e nevava de saudade.
import React from 'react';
import {Palco, Pessoa, Close, Cabeca, Texto, Selo, Moral, Balao, Sala, SofaFrente, Cozinha, MesaFrente, Quarto, Rua, SalaAula, CarteirasFrente,
  Brilho, Poeira, Pufe, Confete, TextoPalco, LinhasVel, Relogio, Calendario, LIPE, LIPE_PIJAMA, MAE, GENTE, KID, ADU, INK, mul,
  wt, boca, dur, lerp, ramp, smooth, easeOut, kick, pulse, camClose} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const Tela = ({children}) => (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>{children}</svg>);
const At = ({x, y, s = 1, rot = 0, children}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>{children}</g>;
const MAEC = {...MAE, roupa: '#8a5a3a'};            // a mãe de casaco marrom
const PROF = GENTE[1], VIZ = GENTE[3], GER = {pele: '#c98d62', cabelo: '#2a1e18', penteado: 'careca', roupa: '#3a4a6a', calca: '#2a2d3a', barba: true, oculos: true};

const Lipe = (p) => <Pessoa h={KID} seed={2} {...LIPE} {...p} />;
const LipeP = (p) => <Pessoa h={KID} seed={2} {...LIPE_PIJAMA} {...p} />;
const Mae = (p) => <Pessoa h={ADU} seed={8} {...MAE} {...p} />;
const MaeC = (p) => <Pessoa h={ADU} seed={8} {...MAEC} {...p} />;
const Ger = (p) => <Pessoa h={ADU} seed={44} {...GER} {...p} />;
const CloseLipe = (p) => <Close {...LIPE} s={0.86} {...p} />;
const CloseMae = (p) => <Close {...MAEC} seed={8} s={0.86} {...p} />;
const Desf = ({f, de = 0, luz = 'vivo', children, z0 = 1.2}) => (<Palco cam={[1104, 1150, camClose(f, z0, 1.0, de), 1.0]} luz={luz} desfoque={14}>{children}</Palco>);

// ---------------------------------------------------------------- neve
/** flocos caindo de y0 até y1, numa faixa de largura w centrada em x */
const Neve = ({f, x, y0, y1, w = 300, n = 14, vel = 6, seed = 0, r = 11}) => {
  const H = Math.max(40, y1 - y0);
  return (<g>{Array.from({length: n}, (_, i) => { const px = x - w / 2 + ((i * 137 + seed * 53) % w) + 14 * Math.sin(f * 0.08 + i);
    const py = y0 + ((f * vel + i * (H / n) * 1.7 + seed * 31) % H); const rr = r * (0.7 + 0.5 * ((i * 7) % 5) / 4);
    return <g key={i} opacity={Math.min(1, (y1 - py) / 60)}><circle cx={px} cy={py} r={rr + 3} fill={INK} /><circle cx={px} cy={py} r={rr} fill="#ffffff" /></g>; })}</g>);
};
/** nuvenzinha de neve particular. forca 0..2 (0 = some; 1 = nevando; 2 = nevasca). ate = y do chão */
const NuvemNeve = ({f, x, y, s = 1, forca = 1, ate = 1800, seed = 0}) => {
  if (forca <= 0.02) return null;
  const k = s * (0.75 + 0.45 * Math.min(forca, 2)), tr = forca > 1.3 ? 6 * Math.sin(f * 1.7) : 0;
  return (<g>
    <Neve f={f} x={x} y0={y + 40 * k} y1={ate} w={240 * k} n={Math.round(6 + 16 * forca)} vel={5 + 5 * forca} seed={seed} r={10 * Math.max(0.8, s)} />
    <g transform={`translate(${x + tr},${y}) scale(${k})`} opacity={Math.min(1, forca * 3)}>
      {[[-90, 20, 70], [0, -15, 95], [95, 20, 70]].map(([dx, dy, r], i) => <circle key={i} cx={dx} cy={dy} r={r + 8} fill={INK} />)}
      {[[-90, 20, 70], [0, -15, 95], [95, 20, 70]].map(([dx, dy, r], i) => <circle key={`b${i}`} cx={dx} cy={dy} r={r} fill={forca > 1.3 ? '#aeb8c8' : '#dfe6ef'} />)}
      <rect x={-160} y={20} width={320} height={70} rx={30} fill={forca > 1.3 ? '#aeb8c8' : '#dfe6ef'} />
      <path d="M-160,70 Q0,110 160,70" stroke={INK} strokeWidth={8} fill="none" />
    </g></g>);
};
/** monte de neve no chão */
const Monte = ({x, y, w = 300, k = 1}) => (k <= 0.02 ? null : <path d={`M${x - w * k},${y} Q${x - w * 0.6 * k},${y - 70 * k} ${x},${y - 110 * k} Q${x + w * 0.6 * k},${y - 70 * k} ${x + w * k},${y} Z`} fill="#ffffff" stroke={INK} strokeWidth={7} />);
/** floquinhos parados (no casaco) */
const Floquinhos = ({pts, r = 9}) => <g>{pts.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={r + 3} fill={INK} /><circle cx={x} cy={y} r={r} fill="#fff" /></g>)}</g>;

// ---------------------------------------------------------------- objetos
const Presente = ({x, y, w = 160, h = 130, cor = '#e0463a', fita = '#ffd640'}) => (<g>
  <rect x={x - w / 2} y={y - h} width={w} height={h} fill={cor} stroke={INK} strokeWidth={7} />
  <rect x={x - 12} y={y - h} width={24} height={h} fill={fita} stroke={INK} strokeWidth={4} />
  <path d={`M${x},${y - h} q-40,-46 -60,-10 q20,24 60,10 q40,-46 60,-10 q-20,24 -60,10`} fill={fita} stroke={INK} strokeWidth={5} /></g>);
const CORES_P = ['#e0463a', '#4d79b3', '#5aa36f', '#9b6bb5', '#f4b63f', '#e06a95'];
const Arvore = ({x, y, s = 1, f = 0}) => (<At x={x} y={y} s={s}>
  <rect x={-40} y={-120} width={80} height={120} fill="#7e5430" stroke={INK} strokeWidth={8} />
  {[[0, 520, 300], [0, 380, 240], [0, 250, 180]].map(([dx, yy, w], i) => <polygon key={i} points={`${-w},${-120 - (520 - yy) * 0 - (i * 150)} ${w},${-120 - i * 150} 0,${-120 - i * 150 - 330}`} fill={['#2f8a4a', '#36a058', '#3fb563'][i]} stroke={INK} strokeWidth={9} strokeLinejoin="round" />)}
  {Array.from({length: 14}, (_, i) => { const t = i / 14, yy = -160 - t * 560, xx = (i % 2 ? 1 : -1) * (230 - t * 200) * ((i * 37 % 10) / 10 + 0.2);
    return <circle key={i} cx={xx} cy={yy} r={18} fill={Math.sin(f * 0.25 + i) > 0 ? CORES_P[i % 6] : mul(CORES_P[i % 6], 0.6)} stroke={INK} strokeWidth={5} />; })}
  <polygon points="0,-800 22,-750 75,-748 33,-718 48,-668 0,-698 -48,-668 -33,-718 -75,-748 -22,-750" fill="#ffd640" stroke={INK} strokeWidth={7} />
  <Presente x={-150} y={0} w={140} h={110} cor="#e0463a" /><Presente x={170} y={0} w={120} h={90} cor="#4d79b3" /></At>);
const Bicicleta = ({x, y, s = 1, laco = true}) => (<At x={x} y={y} s={s}>
  {[-230, 230].map((dx) => <g key={dx}><circle cx={dx} cy={-130} r={130} fill="none" stroke={INK} strokeWidth={22} /><circle cx={dx} cy={-130} r={130} fill="none" stroke="#3a3f52" strokeWidth={12} /><circle cx={dx} cy={-130} r={16} fill={INK} /></g>)}
  <path d="M-230,-130 L-60,-330 L170,-330 L230,-130 M-60,-330 L20,-130 L170,-330 M20,-130 L-230,-130" fill="none" stroke={INK} strokeWidth={30} strokeLinejoin="round" strokeLinecap="round" />
  <path d="M-230,-130 L-60,-330 L170,-330 L230,-130 M-60,-330 L20,-130 L170,-330 M20,-130 L-230,-130" fill="none" stroke="#e0322a" strokeWidth={18} strokeLinejoin="round" strokeLinecap="round" />
  <path d="M170,-330 L140,-440 M90,-450 L190,-440" stroke={INK} strokeWidth={20} strokeLinecap="round" /><path d="M-90,-370 L-10,-370" stroke={INK} strokeWidth={26} strokeLinecap="round" />
  {laco && <path d="M60,-330 q-90,-110 -120,-20 q50,50 120,20 q90,-110 120,-20 q-50,50 -120,20" fill="#ffd640" stroke={INK} strokeWidth={8} />}</At>);
const Panetone = ({x, y, s = 1}) => (<At x={x} y={y} s={s}><rect x={-110} y={-120} width={220} height={120} fill="#e8b04a" stroke={INK} strokeWidth={8} />
  <path d="M-110,-120 Q-110,-230 0,-235 Q110,-230 110,-120 Z" fill="#7a4a24" stroke={INK} strokeWidth={8} />
  {[[-50, -70], [20, -40], [60, -85], [-20, -95]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={11} fill={['#e0463a', '#5aa36f', '#ffd640', '#e0463a'][i]} stroke={INK} strokeWidth={3} />)}</At>);
const Termometro = ({x, y, s = 1, k = 1}) => (<At x={x} y={y} s={s}><rect x={-60} y={-640} width={120} height={600} rx={60} fill="#fff" stroke={INK} strokeWidth={10} />
  <rect x={-28} y={-40 - 560 * k} width={56} height={560 * k} rx={28} fill="#e0322a" /><circle cx={0} cy={0} r={95} fill="#e0322a" stroke={INK} strokeWidth={10} />
  <text x={0} y={-700} textAnchor="middle" fontFamily="Anton" fontSize={170} fill="#e0322a" stroke={INK} strokeWidth={6} paintOrder="stroke">40°</text></At>);
const Sorvetes = ({x, y, s = 1}) => (<At x={x} y={y} s={s}><rect x={-230} y={-380} width={460} height={300} rx={20} fill="#9fd8ff" stroke={INK} strokeWidth={9} />
  <rect x={-250} y={-450} width={500} height={80} rx={14} fill="#e06a95" stroke={INK} strokeWidth={9} /><text x={0} y={-390} textAnchor="middle" fontFamily="Anton" fontSize={64} fill="#fff">SORVETE</text>
  {[-160, 160].map((dx) => <circle key={dx} cx={dx} cy={-60} r={60} fill="#3a3f52" stroke={INK} strokeWidth={9} />)}
  {[-120, 0, 120].map((dx, i) => <g key={dx}><path d={`M${dx - 30},-280 L${dx + 30},-280 L${dx},-180 Z`} fill="#e8b04a" stroke={INK} strokeWidth={6} /><circle cx={dx} cy={-295} r={38} fill={['#ffd0e0', '#fff6c0', '#c9f0d0'][i]} stroke={INK} strokeWidth={6} /></g>)}</At>);
/** foto do Lipe num porta-retrato (rosto sorrindo) */
const Foto = ({x, y, s = 1, f = 0, rot = 6}) => (<At x={x} y={y} s={s} rot={rot}><rect x={-110} y={-140} width={220} height={260} rx={10} fill="#fff6e2" stroke={INK} strokeWidth={8} />
  <rect x={-90} y={-120} width={180} height={180} fill="#9fd8ff" stroke={INK} strokeWidth={5} />
  <clipPath id="clFoto"><rect x={-90} y={-120} width={180} height={180} /></clipPath>
  <g clipPath="url(#clFoto)"><g transform={`translate(0,${-20 + 575 * 0.5}) scale(0.5)`}><Cabeca f={f} {...LIPE} expr="sorriso" look={0} tras={false} /></g></g>
  <text x={0} y={105} textAnchor="middle" fontFamily="Archivo" fontSize={34} fill={INK}>LIPE</text></At>);
const Etiqueta = ({x, y, s = 1, t = 'PRO LIPE', rot = -8}) => (<At x={x} y={y} s={s} rot={rot}><path d="M-120,-50 L100,-50 L150,0 L100,50 L-120,50 Z" fill="#fff6e2" stroke={INK} strokeWidth={7} />
  <circle cx={105} cy={0} r={10} fill={INK} /><text x={-10} y={16} textAnchor="middle" fontFamily="Anton" fontSize={50} fill="#e0322a">{t}</text></At>);
/** boneco de neve com o Lipe dentro (só a cara de fora) */
const BonecoLipe = ({f, x, y, s = 1, k = 1}) => (<At x={x} y={y} s={s}>
  <circle cx={0} cy={-260} r={270} fill="#fff" stroke={INK} strokeWidth={10} /><circle cx={0} cy={-640} r={200} fill="#fff" stroke={INK} strokeWidth={10} />
  {[-330, -230].map((yy) => <circle key={yy} cx={0} cy={yy} r={20} fill={INK} />)}
  <g transform={`translate(0,${-660 + 575 * 0.42}) scale(0.42)`}><Cabeca f={f} {...LIPE} expr="choque" look={0.4} tras={false} /></g>
  <path d="M-200,-560 Q0,-500 200,-560 L190,-500 Q0,-440 -190,-500 Z" fill="#e0322a" stroke={INK} strokeWidth={8} />
  <rect x={-120} y={-890} width={240} height={30} fill={INK} /><rect x={-80} y={-1010} width={160} height={130} fill={INK} />
  <path d="M-260,-300 L-430,-420 M260,-300 L430,-430" stroke="#7e5430" strokeWidth={18} strokeLinecap="round" /></At>);
const Sol = ({x, y, r = 160, f = 0, k = 1}) => (k <= 0.02 ? null : <g transform={`translate(${x},${y}) scale(${k}) rotate(${f * 1.5})`}>
  {Array.from({length: 12}, (_, i) => <path key={i} d={`M0,${-r - 30} L22,${-r - 110} L-22,${-r - 110} Z`} transform={`rotate(${i * 30})`} fill="#ffd640" stroke={INK} strokeWidth={6} />)}
  <circle r={r} fill="#ffe36a" stroke={INK} strokeWidth={10} /><circle cx={-50} cy={-20} r={14} fill={INK} /><circle cx={50} cy={-20} r={14} fill={INK} />
  <path d="M-60,40 Q0,90 60,40" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" /></g>);

// ---------------------------------------------------------------- cenários novos
/** loja de presentes: prateleiras, guirlanda, letreiro. Balcão: <BalcaoFrente/> depois de quem fica atrás (pés 1800) */
const Loja = ({f, noite = false}) => (<g><rect width={2208} height={2208} fill={noite ? '#c9a5a0' : '#f6d7c3'} />
  {Array.from({length: 23}, (_, i) => <rect key={i} x={i * 100} y={0} width={46} height={1560} fill={noite ? '#bd9893' : '#f0ccb6'} />)}
  <rect x={560} y={150} width={1088} height={150} rx={20} fill="#2f8a4a" stroke={INK} strokeWidth={9} /><text x={1104} y={262} textAnchor="middle" fontFamily="Anton" fontSize={110} fill="#fff6e2">PRESENTES</text>
  <path d="M0,360 Q276,460 552,360 Q828,460 1104,360 Q1380,460 1656,360 Q1932,460 2208,360" stroke="#2f8a4a" strokeWidth={26} fill="none" />
  {Array.from({length: 12}, (_, i) => <circle key={i} cx={90 + i * 185} cy={405 + 25 * Math.sin(i * 1.3)} r={18} fill={Math.sin(f * 0.3 + i) > 0 ? CORES_P[i % 6] : mul(CORES_P[i % 6], 0.55)} stroke={INK} strokeWidth={5} />)}
  {[700, 1000].map((yy) => <g key={yy}><rect x={120} y={yy} width={1968} height={30} fill="#8a5a32" stroke={INK} strokeWidth={7} />
    {Array.from({length: 11}, (_, i) => <Presente key={i} x={220 + i * 178} y={yy} w={120 + (i % 3) * 20} h={100 + ((i + yy / 100) % 3) * 40} cor={CORES_P[(i + yy / 100) % 6]} />)}</g>)}
  <rect x={0} y={1560} width={2208} height={648} fill="#b98a58" /><line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} /></g>);
const BalcaoFrente = ({f = 0}) => (<g><rect x={300} y={1250} width={1608} height={50} rx={10} fill="#a8352c" stroke={INK} strokeWidth={9} />
  <rect x={340} y={1300} width={1528} height={420} fill="#c0453a" stroke={INK} strokeWidth={9} /><rect x={340} y={1460} width={1528} height={40} fill="#ffd640" stroke={INK} strokeWidth={6} />
  <g transform="translate(1600,1250)"><rect x={-150} y={-210} width={300} height={210} rx={16} fill="#5a5f6b" stroke={INK} strokeWidth={8} /><rect x={-110} y={-180} width={220} height={70} fill="#9fe0a0" stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((i) => <rect key={i} x={-100 + i * 75} y={-90} width={55} height={40} rx={6} fill="#e8e2d4" stroke={INK} strokeWidth={4} />)}</g>
  <Foto x={1820} y={1130} s={0.7} f={f} /></g>);
/** fachada da loja vista da rua (vitrine acesa) */
const Fachada = ({f, neve = 1}) => (<g><rect x={500} y={620} width={1208} height={840} fill="#c0453a" stroke={INK} strokeWidth={10} />
  <rect x={560} y={660} width={1088} height={130} rx={16} fill="#2f8a4a" stroke={INK} strokeWidth={8} /><text x={1104} y={760} textAnchor="middle" fontFamily="Anton" fontSize={96} fill="#fff6e2">PRESENTES</text>
  <rect x={580} y={840} width={1048} height={560} fill="#ffe9a8" stroke={INK} strokeWidth={9} /><circle cx={1104} cy={1120} r={600} fill="url(#kLuzAmarela)" />
  {[700, 860, 1360, 1520].map((x, i) => <Presente key={x} x={x} y={1390} w={130} h={110 + (i % 2) * 50} cor={CORES_P[i]} />)}
  <rect x={980} y={1180} width={250} height={60} fill="#a8352c" stroke={INK} strokeWidth={6} /><Pessoa f={f} x={1104} y={1300} h={300} {...MAEC} seed={8} expr="preocupado" gesto="segura" sombra={false} />
  <NuvemNeve f={f} x={1104} y={940} s={0.5} forca={neve} ate={1390} seed={7} /></g>);

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, no Natal, neva em quem se sente sozinho.
const s0 = (f) => {
  if (f < CAPA) return (<><Palco cam={[1104, 1150, 1.05 + 0.002 * f, 1.0, -2]} luz="vivo" desfoque={14}><Rua f={f} /></Palco>
    <CloseLipe f={f} expr="choque" look={0.3} s={0.8 + 0.0014 * f} shake={0.4} />
    <Tela><NuvemNeve f={f + 40} x={540} y={620} s={1.25} forca={1.2} ate={1500} /></Tela>
    <Texto f={f} linhas={['NESTA CIDADE,', 'NO *NATAL*, NEVA EM', 'QUEM TÁ *SOZINHO*']} y={110} size={96} stagger={0} de={-8} /></>);
  const k = smooth(ramp(f, CAPA, D(0)));
  return (<Palco cam={[lerp(1000, 1150, k), 1320, zoom(f - CAPA, 1.3), 1.15]} luz="vivo"><Rua f={f} />
    <Pessoa f={f} x={480} y={1800} h={ADU} {...GENTE[2]} seed={21} expr="sorriso" gesto="acena" look={0.4} /><Pessoa f={f} x={1700} y={1800} h={ADU} {...GENTE[4]} seed={23} expr="sorriso" gesto="cintura" look={-0.4} flip />
    <Lipe f={f} x={1104} y={1810} expr={f < wt(0, 'sozinho') ? 'curioso' : 'preocupado'} gesto="maos_peito" look={-0.3} />
    <NuvemNeve f={f} x={1104} y={1010} forca={easeOut(ramp(f, wt(0, 'neva') - 4, wt(0, 'neva') + 10))} ate={1810} /><Monte x={1104} y={1812} w={180} k={ramp(f, 40, 110)} /></Palco>);
};
// 1: E o Lipe tinha um problema: Faz quarenta graus, eu tô de bermuda, e tá nevando na minha cabeça! O sorveteiro me ofereceu emprego!
const s1 = (f) => {
  const fz = wt(1, 'Faz') - 3, so = wt(1, 'sorveteiro') - 4, B = boca(1, f, 'Faz', 'emprego');
  if (f < fz) return (<Palco cam={[1104, 1250, zoom(f, 1.6), 1.3]} luz="vivo"><Rua f={f} /><Termometro x={1550} y={1700} s={0.9} k={easeOut(ramp(f, 0, fz))} />
    <Lipe f={f} x={950} y={1810} expr="preocupado" gesto="ombros" look={0.6} /><NuvemNeve f={f} x={950} y={1010} ate={1810} /></Palco>);
  if (f < so) return (<><Desf f={f} de={fz}><Rua f={f} /></Desf><CloseLipe f={f} expr={f < wt(1, 'nevando') ? 'bravo' : 'choque'} look={0.2} boca={B} />
    <Tela><NuvemNeve f={f} x={540} y={600} s={1.25} ate={1500} /></Tela></>);
  return (<Palco cam={[1250, 1300, zoom(f - so, 1.55), 1.3, kick(f, wt(1, 'emprego'), 1.5)]} luz="vivo"><Rua f={f} /><Sorvetes x={1550} y={1820} s={1.1} />
    <Pessoa f={f} x={1900} y={1800} h={ADU} {...GENTE[1]} seed={31} expr="sorriso" gesto="aponta" look={-0.8} flip boca={0} />
    <Lipe f={f} x={950} y={1810} expr="desconfiado" gesto="cintura" look={0.7} boca={B} /><NuvemNeve f={f} x={950} y={1010} forca={1.2} ate={1810} /><Monte x={950} y={1812} w={200} k={1} />
    <TextoPalco f={f} t="CONTRATADO!" x={1600} y={880} de={wt(1, 'emprego') - 2} size={90} cor="#ffd640" /></Palco>);
};
// 2: Na rua, todo mundo de chinelo, no sol. Só quem tá longe de alguém ganha uma nuvenzinha particular.
const s2 = (f) => {
  const so = wt(2, 'So') - 3;
  if (f < so) return (<Palco cam={[lerp(950, 1250, smooth(ramp(f, 0, so))), 1350, zoom(f, 1.25), 1.1]} luz="vivo"><Rua f={f} scroll={f * 4} />
    {[[500, 0], [900, 2], [1350, 4], [1750, 1]].map(([x, g], i) => <Pessoa key={i} f={f} x={x} y={1800} h={i % 2 ? KID : ADU} {...GENTE[g]} seed={50 + i} expr="sorriso" gesto={i % 2 ? 'comemora' : 'acena'} look={0.3} walk={0.3} flip={i % 2 === 1} />)}</Palco>);
  return (<Palco cam={[1300, 1400, zoom(f - so, 1.8), 1.4]} luz="vivo"><Rua f={f} />
    <rect x={1080} y={1560} width={460} height={40} fill="#8a5a32" stroke={INK} strokeWidth={7} /><rect x={1110} y={1600} width={24} height={200} fill="#6f4a2a" /><rect x={1490} y={1600} width={24} height={200} fill="#6f4a2a" />
    <Pessoa f={f} x={1300} y={1560 + 0.28 * ADU} h={ADU} {...GENTE[0]} velho seed={61} expr="preocupado" gesto="segura" look={-0.3} sombra={false} />
    <NuvemNeve f={f} x={1300} y={720} s={0.8} forca={easeOut(ramp(f, wt(2, 'nuvenzinha') - 6, wt(2, 'nuvenzinha') + 6))} ate={1560} /></Palco>);
};
// 3: A do Lipe apareceu no começo de dezembro. Junto com o emprego novo da mãe.
const s3 = (f) => {
  const ju = wt(3, 'Junto') - 3;
  if (f < ju) return (<Palco cam={[1104, 1250, zoom(f, 1.45), 1.25]} luz="vivo"><Sala f={f} /><Calendario x={1450} y={700} dia="1" mes="DEZ" s={1.2} />
    <Lipe f={f} x={900} y={1810} expr={f < wt(3, 'dezembro') ? 'curioso' : 'choque'} gesto="cabeca" look={0} />
    <NuvemNeve f={f} x={900} y={1010} forca={easeOut(ramp(f, wt(3, 'apareceu') - 3, wt(3, 'apareceu') + 10))} ate={1810} /><Pufe f={f} x={900} y={1000} de={wt(3, 'apareceu') - 3} r={200} /></Palco>);
  return (<Palco cam={[1200, 1250, zoom(f - ju, 1.35), 1.2]} luz="vivo"><Sala f={f} /><rect x={1500} y={700} width={420} height={860} fill="#8a5a32" stroke={INK} strokeWidth={10} /><circle cx={1860} cy={1150} r={20} fill="#e8b93c" stroke={INK} strokeWidth={6} />
    <Mae f={f} x={1650} y={1800} expr="sorriso" gesto="acena" look={-0.6} flip /><rect x={1590} y={1400} width={110} height={70} rx={8} fill="#fff" stroke={INK} strokeWidth={5} />
    <Lipe f={f} x={900} y={1810} expr="preocupado" gesto="acena" look={0.6} /><NuvemNeve f={f} x={900} y={1010} ate={1810} /></Palco>);
};
// 4: A mãe embrulhava presentes numa loja do centro. Saía cedo. E voltava de madrugada.
const s4 = (f) => {
  const sa = wt(4, 'Saia') - 3, ev = wt(4, 'voltava') - 6;
  const bate = 1.4 + 0.8 * Math.abs(Math.sin(f * 0.45));
  if (f < sa) return (<Palco cam={[1104, 1150, zoom(f, 1.35), 1.2]} luz="vivo"><Loja f={f} /><Mae f={f} x={1104} y={1800} expr="sorriso" look={0.3} braco_d={bate} braco_e={1.6} /><BalcaoFrente f={f} />
    <Presente x={780} y={1250} w={200} h={130} cor="#4d79b3" /><Presente x={560} y={1250} w={150} h={110} cor="#5aa36f" /></Palco>);
  if (f < ev) return (<Palco cam={[1104, 1350, zoom(f - sa, 1.5), 1.3]} luz="tarde"><Rua luz="tarde" f={f} scroll={f * 5} /><Mae f={f} x={1104} y={1810} expr="neutro" look={0.6} walk={0.6} /><Selo f={f} t="6 DA MANHÃ" y={330} de={sa + 3} size={80} cor="#e08a3a" /></Palco>);
  return (<><Palco cam={[1104, 1450, zoom(f - ev, 1.7), 1.4]} luz="noite_fab"><Rua luz="noite" f={f} scroll={f * 3} /><Mae f={f} x={1104} y={1810} expr="preocupado" look={0.5} walk={0.35} gesto="segura" /></Palco>
    <Selo f={f} t="MADRUGADA" y={330} de={ev + 3} size={80} cor="#4d5ab0" /></>);
};
// 5: Na escola, a professora perguntou: O que vocês vão fazer na noite de Natal? E todo mundo falou ao mesmo tempo.
const s5 = (f) => {
  const et = wt(5, 'todo') - 6;
  if (f < et) return (<Palco cam={[1500, 1250, zoom(f, 1.5), 1.25]} luz="vivo"><SalaAula f={f} />
    <Pessoa f={f} x={1650} y={1800} h={ADU} {...PROF} seed={12} expr="sorriso" gesto="aponta" look={-0.7} flip boca={boca(5, f, 'O', 'Natal')} /><CarteirasFrente /><Arvore x={2000} y={1560} s={0.6} f={f} /></Palco>);
  return (<><Palco cam={[1104, 1350, zoom(f - et, 1.15), 1.05]} luz="vivo"><SalaAula f={f} />
    {[420, 900, 1380, 1860].map((x, i) => <Pessoa key={x} f={f} x={x} y={1392} h={KID * 0.75} {...GENTE[i]} seed={70 + i} expr="sorriso" gesto={i % 2 ? 'comemora' : 'up'} look={0} boca={0.3 + 0.7 * Math.abs(Math.sin(f * 0.4 + i))} sombra={false} />)}<CarteirasFrente />
    <TextoPalco f={f} t="PRAIA!" x={420} y={760} de={et + 4} size={80} rot={-8} /><TextoPalco f={f} t="CEIA!" x={1104} y={640} de={et + 8} size={80} cor="#ffd640" /><TextoPalco f={f} t="VÓ!" x={1780} y={760} de={et + 12} size={80} rot={6} /></Palco></>);
};
// 6: O Lipe falou baixinho: Eu vou ficar na vizinha. E a nuvem dele espirrou neve na professora.
const s6 = (f) => {
  const en = wt(6, 'nuvem') - 6, es = wt(6, 'espirrou') - 3;
  if (f < en) return (<><Desf f={f}><SalaAula f={f} /></Desf><CloseLipe f={f} expr="preocupado" look={-0.3} boca={boca(6, f, 'Eu', 'vizinha')} /><Tela><NuvemNeve f={f} x={540} y={600} s={1.1} ate={1500} /></Tela></>);
  const k = easeOut(ramp(f, es, es + 10));
  return (<Palco cam={[1300, 1250, zoom(f - en, 1.6), 1.3, kick(f, es + 2, 2)]} luz="vivo"><SalaAula f={f} />
    <Lipe f={f} x={900} y={1810} expr="choque" gesto="maos_peito" look={0.6} /><NuvemNeve f={f} x={900 + 300 * k} y={1010 - 60 * k} forca={1} ate={1810} />
    <Pessoa f={f} x={1550} y={1800} h={ADU} {...PROF} cabelo={f < es + 4 ? PROF.cabelo : '#ffffff'} seed={12} expr={f < es + 4 ? 'curioso' : 'choque'} gesto={f < es + 4 ? 'segura' : 'up'} look={-0.7} flip />
    {f >= es && <Neve f={f} x={1550} y0={700} y1={1500} w={420} n={30} vel={14} seed={4} />}<Monte x={1550} y={1802} w={260} k={ramp(f, es + 4, es + 30)} />
    <TextoPalco f={f} t="ATCHIM!" x={1200} y={820} de={es} size={110} cor="#9fd8ff" /></Palco>);
};
// 7: Mas uma coisa era estranha. A mãe chegava todo dia de casaco. Em dezembro. Com quarenta graus.
const s7 = (f) => {
  const am = wt(7, 'A') - 3, ed = wt(7, 'Em') - 3;
  if (f < am) return (<><Desf f={f} luz="noite_fab"><Sala luz="noite" f={f} /></Desf><CloseLipe f={f} expr="desconfiado" look={0.6 * Math.sin(f * 0.1)} /><Tela><NuvemNeve f={f} x={540} y={600} s={1.1} ate={1500} /></Tela></>);
  if (f < ed) return (<Palco cam={[1250, 1250, zoom(f - am, 1.4), 1.2]} luz="noite_fab"><Sala luz="noite" f={f} /><rect x={1500} y={700} width={420} height={860} fill="#3a2a20" stroke={INK} strokeWidth={10} />
    <MaeC f={f} x={1650} y={1800} expr="sorriso" gesto="acena" look={-0.6} flip walk={f < am + 25 ? 0.5 : 0} /><Lipe f={f} x={900} y={1810} expr="curioso" gesto="segura" look={0.7} /><NuvemNeve f={f} x={900} y={1010} ate={1810} /></Palco>);
  return (<Palco cam={[1250, 1150, zoom(f - ed, 1.5), 1.3, kick(f, wt(7, 'quarenta') - 2, 1.5)]} luz="noite_fab"><Sala luz="noite" f={f} />
    <MaeC f={f} x={950} y={1800} expr="sorriso" gesto="segura" look={0.4} /><Suor f={f} x={950} y={760} /><Termometro x={1480} y={1600} s={1.0} k={easeOut(ramp(f, ed, wt(7, 'quarenta') + 4))} /></Palco>);
};
const Suor = ({f, x, y, s = 1}) => (<g>{[0, 1].map((i) => { const t = ((f * 0.04 + i * 0.5) % 1); return <path key={i} transform={`translate(${x + (i ? 1 : -1) * 120 * s},${y + t * 80 * s}) scale(${s * 1.4})`} opacity={1 - t} d="M0,-26 Q18,0 0,14 Q-18,0 0,-26 Z" fill="#9fd8ff" stroke={INK} strokeWidth={5} />; })}</g>);
// 8: E o casaco vinha molhado, com floquinho branco no ombro. É o ar-condicionado da loja, filho.
const FLOCOS_CLOSE = [[300, 1500], [345, 1470], [390, 1520], [700, 1480], [760, 1510], [735, 1460], [250, 1560], [820, 1550]];
const s8 = (f) => {
  const fl = wt(8, 'floquinho') - 3, ea = wt(8, 'E', 1) - 3;
  if (f < fl) return (<Palco cam={[1104, 1050, zoom(f, 2.0), 1.6]} luz="noite_fab"><Sala luz="noite" f={f} /><MaeC f={f} x={1104} y={1800} expr="neutro" gesto="segura" look={0.2} />
    {Array.from({length: 5}, (_, i) => <path key={i} d="M0,-20 Q14,0 0,12 Q-14,0 0,-20 Z" transform={`translate(${1000 + i * 50},${1200 + ((f * 4 + i * 60) % 400)}) scale(1.4)`} fill="#9fd8ff" stroke={INK} strokeWidth={4} />)}</Palco>);
  if (f < ea) return (<><Desf f={f} de={fl} luz="noite_fab"><Sala luz="noite" f={f} /></Desf><CloseMae f={f} expr="neutro" look={-0.4} blink={f % 60 < 5} /><Tela><Floquinhos pts={FLOCOS_CLOSE} r={14} /></Tela>
    <Tela><circle cx={330} cy={1500} r={130 + 20 * Math.sin(f * 0.3)} fill="none" stroke="#ffd640" strokeWidth={10} opacity={ramp(f, fl + 4, fl + 10)} /></Tela></>);
  return (<><Desf f={f} de={ea} luz="noite_fab"><Sala luz="noite" f={f} /></Desf><CloseMae f={f} expr="sorriso" look={0.3} boca={boca(8, f, 'E', 'filho')} /><Tela><Floquinhos pts={FLOCOS_CLOSE.slice(0, 5)} r={14} /></Tela>
    <Balao f={f} t="É O AR-CONDICIONADO DA LOJA!" x={540} y={330} de={ea} size={62} /></>);
};
// 9: E toda madrugada, quando ela sentava na beira da cama, a neve do Lipe parava. Só um pouquinho.
const Cama = ({f, forca, maeX = 1500, mae = true, cor = LIPE_PIJAMA, nuvemMae = 0}) => (<g>
  <g transform="translate(1870,1290) rotate(-84)"><Pessoa f={f} x={0} y={330} h={KID} seed={2} {...cor} expr="sorriso" gesto="segura" sombra={false} blink /></g>
  <path d="M1790,1500 L1775,1200 Q1950,1130 2190,1190 L2190,1560 L1770,1560 Z" fill="#6a8fd8" stroke={INK} strokeWidth={9} />
  <NuvemNeve f={f} x={1690} y={940} s={0.7} forca={forca} ate={1230} seed={2} />
  {mae && <MaeC f={f} x={maeX} y={1300 + 0.28 * ADU} expr="sorriso" look={-0.8} gesto="segura" sombra={false} flip />}
  {mae && <NuvemNeve f={f} x={maeX} y={520} s={0.9} forca={nuvemMae} ate={1300} seed={9} />}</g>);
const s9 = (f) => {
  const an = wt(9, 'a', 0) - 3, pa = wt(9, 'parava') - 3, k = 1 - 0.85 * easeOut(ramp(f, pa, pa + 12));
  if (f < an) return (<Palco cam={[1700, 1250, zoom(f, 1.5), 1.3]} luz="noite_fab"><Quarto luz="noite" f={f} /><Relogio x={600} y={1150} r={90} hora={3} minuto={0} />
    <Cama f={f} forca={1} maeX={lerp(2350, 2060, easeOut(ramp(f, 0, 40)))} /></Palco>);
  return (<Palco cam={[1820, 1150, zoom(f - an, 1.75), 1.5]} luz="noite_fab"><Quarto luz="noite" f={f} /><Cama f={f} forca={k} maeX={2060} />
    {f > pa && <Brilho x={1690} y={950} r={40 + 10 * Math.sin(f * 0.3)} />}</Palco>);
};
// 10: Na véspera de Natal, a mãe avisou: Filho, hoje eu vou ter que trabalhar até tarde.
const s10 = (f) => (<><Palco cam={[lerp(1000, 1200, smooth(ramp(f, 0, D(10)))), 1250, zoom(f, 1.35), 1.2]} luz="vivo"><Sala f={f} /><Arvore x={420} y={1560} s={0.9} f={f} />
  <MaeC f={f} x={1450} y={1800} expr="preocupado" gesto="maos_peito" look={-0.6} flip boca={boca(10, f, 'Filho', 'tarde')} />
  <Lipe f={f} x={950} y={1810} expr={f < wt(10, 'trabalhar') ? 'curioso' : 'choque'} gesto="segura" look={0.7} /><NuvemNeve f={f} x={950} y={1010} forca={1 + 0.4 * ramp(f, wt(10, 'trabalhar'), wt(10, 'trabalhar') + 10)} ate={1810} /></Palco>
  <Selo f={f} t="VÉSPERA DE NATAL" y={330} de={3} size={84} cor="#2f8a4a" /></>);
// 11: O Lipe explodiu: Você gosta mais da loja do que de mim! Pode ficar lá! Eu passo o Natal sozinho!
const s11 = (f) => {
  const po = wt(11, 'Pode') - 3, B = boca(11, f, 'Voce', 'sozinho');
  if (f < po) return (<Palco cam={[1150, 1300, zoom(f, 1.7), 1.4, kick(f, wt(11, 'explodiu'), 1.5)]} luz="vivo"><Sala f={f} /><Arvore x={420} y={1560} s={0.9} f={f} />
    <Lipe f={f} x={950} y={1810} expr="bravo" gesto="punho" look={0.7} boca={B} /><MaeC f={f} x={1450} y={1800} expr="choque" gesto="maos_peito" look={-0.6} flip />
    <NuvemNeve f={f} x={950} y={980} forca={1.6} ate={1810} /><TextoPalco f={f} t="CABRUM!" x={950} y={720} de={wt(11, 'explodiu') - 2} size={90} cor="#ffd640" /></Palco>);
  return (<><Desf f={f} de={po}><Sala f={f} /></Desf><CloseLipe f={f} expr="bravo" look={0.4} boca={B} lagrima={ramp(f, wt(11, 'sozinho') - 4, wt(11, 'sozinho') + 10) * 0.5} shake={0.3} />
    <Tela><NuvemNeve f={f} x={540} y={580} s={1.3} forca={1.7} ate={1500} /></Tela></>);
};
// 12: A mãe não respondeu. Fechou o casaco. E saiu.
const s12 = (f) => {
  const fe = wt(12, 'Fechou') - 3, es = wt(12, 'saiu') - 4;
  if (f < fe) return (<><Desf f={f}><Sala f={f} /></Desf><CloseMae f={f} expr="preocupado" look={-0.5} lagrima={0.25 + ((f / 50) % 0.5)} /></>);
  return (<Palco cam={[1500, 1250, zoom(f - fe, 1.4), 1.25]} luz="vivo"><Sala f={f} /><rect x={1500} y={700} width={420} height={860} fill="#ffe9a8" stroke={INK} strokeWidth={10} />
    <rect x={f < es ? 1500 : lerp(1500, 1820, ramp(f, es + 20, es + 40))} y={700} width={f < es ? 420 : lerp(420, 100, ramp(f, es + 20, es + 40))} height={860} fill="#8a5a32" stroke={INK} strokeWidth={10} opacity={f < es + 20 ? 0 : 1} />
    <MaeC f={f} x={f < es ? 1450 : lerp(1450, 1720, ramp(f, es, es + 20))} y={1800} expr="preocupado" gesto={f < es ? 'maos_peito' : 'segura'} look={0.5} walk={f >= es ? 0.5 : 0} />
    <NuvemNeve f={f} x={f < es ? 1450 : lerp(1450, 1720, ramp(f, es, es + 20))} y={620} s={0.8} forca={0.25} ate={1800} seed={9} /></Palco>);
};
// 13: Naquela tarde, a nuvem do Lipe virou uma nevasca. Dava até pra fazer boneco de neve. E a vizinha fez. Com o Lipe dentro.
const s13 = (f) => {
  const da = wt(13, 'Dava') - 3, ev = wt(13, 'vizinha') - 6, k = easeOut(ramp(f, 0, da));
  if (f < da) return (<Palco cam={[1104, 1300, zoom(f, 1.35), 1.2]} luz="tarde"><Sala luz="tarde" f={f} /><Arvore x={420} y={1560} s={0.9} f={f} />
    <Lipe f={f} x={1104} y={1810} expr="preocupado" gesto="maos_peito" look={0} /><NuvemNeve f={f} x={1104} y={980} forca={1 + k} ate={1810} /><Monte x={1104} y={1815} w={420} k={k} />
    <TextoPalco f={f} t="NEVASCA!" x={1104} y={700} de={wt(13, 'nevasca') - 2} size={100} cor="#9fd8ff" /></Palco>);
  if (f < ev) return (<Palco cam={[1104, 1350, zoom(f - da, 1.6), 1.35]} luz="tarde"><Sala luz="tarde" f={f} />
    <Lipe f={f} x={1104} y={1810} expr="choque" gesto="up" look={0.3} /><NuvemNeve f={f} x={1104} y={980} forca={2} ate={1810} /><Monte x={1104} y={1815} w={600} k={1} />
    {[700, 1500].map((x) => <Monte key={x} x={x} y={1815} w={220} k={ramp(f, da, da + 40)} />)}</Palco>);
  return (<Palco cam={[1250, 1250, zoom(f - ev, 1.4), 1.2, kick(f, wt(13, 'dentro') - 2, 2)]} luz="tarde"><Rua luz="tarde" f={f} />
    <BonecoLipe f={f} x={1104} y={1830} s={0.95} /><NuvemNeve f={f} x={1104} y={600} forca={1.8} ate={1830} />
    <Pessoa f={f} x={1650} y={1810} h={ADU} {...VIZ} seed={33} expr="sorriso" gesto="comemora" look={-0.7} flip />
    <TextoPalco f={f} t="HMMPF!" x={850} y={760} de={wt(13, 'dentro') - 2} size={80} rot={-6} /></Palco>);
};
// 14: De noite, ele foi até a loja do centro. Só pra espiar.
const s14 = (f) => {
  const so = wt(14, 'So') - 3;
  if (f < so) return (<Palco cam={[1104, 1300, zoom(f, 1.15), 1.05]} luz="noite_fab"><Rua luz="noite" f={f} /><Fachada f={f} neve={1.8} />
    <Lipe f={f} x={lerp(300, 700, ramp(f, 0, so))} y={1810} expr="preocupado" look={0.7} walk={0.6} /><NuvemNeve f={f} x={lerp(300, 700, ramp(f, 0, so))} y={1010} forca={1.2} ate={1810} /></Palco>);
  return (<Palco cam={[900, 1250, zoom(f - so, 1.9), 1.5]} luz="noite_fab"><Rua luz="noite" f={f} /><Fachada f={f} neve={1.8} />
    <Lipe f={f} x={720} y={1810} expr="curioso" gesto="segura" look={0.8} tilt={8} /><NuvemNeve f={f} x={720} y={1010} forca={1.2} ate={1810} /></Palco>);
};
// 15: Lá dentro, atrás do balcão, nevava tanto que mal dava pra ver a mãe.
const s15 = (f) => (<Palco cam={[1104, lerp(1100, 1200, smooth(ramp(f, 0, D(15)))), zoom(f, 1.25), 1.1]} luz="vivo"><Loja f={f} noite />
  <MaeC f={f} x={1104} y={1800} expr="preocupado" look={0.3} braco_d={1.5 + 0.6 * Math.abs(Math.sin(f * 0.45))} braco_e={1.5} /><BalcaoFrente f={f} />
  <NuvemNeve f={f} x={1104} y={420} s={1.4} forca={2} ate={1250} seed={5} /><Neve f={f} x={1104} y0={500} y1={1250} w={1000} n={50} vel={11} seed={8} r={14} />
  <Monte x={900} y={1252} w={200} k={1} /><Monte x={1350} y={1252} w={160} k={1} /></Palco>);
// 16: Uma nevasca inteira em cima dela. Embrulhando presente dos outros, tremendo, com a foto do Lipe colada no caixa.
const s16 = (f) => {
  const em = wt(16, 'Embrulhando') - 3, co = wt(16, 'com') - 3, tr = 6 * Math.sin(f * 2.1);
  if (f < em) return (<><Desf f={f} luz="noite_fab"><Loja f={f} noite /></Desf><CloseMae f={f} expr="preocupado" look={0.2} shake={1} lagrima={0.3} />
    <Tela><NuvemNeve f={f} x={540} y={560} s={1.4} forca={2} ate={1700} seed={3} /><Floquinhos pts={FLOCOS_CLOSE} r={14} /></Tela></>);
  if (f < co) return (<Palco cam={[1050 + tr, 1150, zoom(f - em, 2.0), 1.6]} luz="noite_fab"><Loja f={f} noite />
    <MaeC f={f} x={1050 + tr} y={1800} expr="preocupado" look={0.4} braco_d={1.5 + 0.6 * Math.abs(Math.sin(f * 0.5))} braco_e={1.6} /><BalcaoFrente f={f} />
    <Presente x={1180} y={1250} w={240} h={170} cor="#9b6bb5" /><Etiqueta x={1180} y={1150} s={0.6} t="SR. JOÃO" /><Neve f={f} x={1050} y0={500} y1={1250} w={700} n={40} vel={12} seed={2} r={13} /></Palco>);
  return (<Palco cam={[1760, 1130, zoom(f - co, 3.0), 2.2]} luz="noite_fab"><Loja f={f} noite /><MaeC f={f} x={1104} y={1800} expr="preocupado" look={0.4} gesto="segura" /><BalcaoFrente f={f} />
    <Neve f={f} x={1500} y0={500} y1={1250} w={900} n={30} vel={12} seed={6} r={12} /><Brilho x={1860} y={1080} r={50 + 10 * Math.sin(f * 0.3)} /></Palco>);
};
// 17: O casaco nunca foi por causa do ar-condicionado. A mãe nevava o dia inteiro. De saudade dele.
const s17 = (f) => {
  const am = wt(17, 'A') - 3, de = wt(17, 'De') - 3;
  if (f < am) return (<><Desf f={f} luz="noite_fab"><Rua luz="noite" f={f} /></Desf><CloseLipe f={f} expr="choque" look={0.3} lagrima={0.3} /><Tela><NuvemNeve f={f} x={540} y={600} s={1.1} ate={1500} /></Tela></>);
  if (f < de) return (<Palco cam={[1104, 1150, zoom(f - am, 1.3), 1.15]} luz="sepia"><Loja f={f} /><MaeC f={f} x={1104} y={1800} expr="preocupado" look={0.3} braco_d={1.5 + 0.6 * Math.abs(Math.sin(f * 0.45))} braco_e={1.5} /><BalcaoFrente f={f} />
    <NuvemNeve f={f} x={1104} y={420} s={1.2} forca={1.5} ate={1250} seed={5} /></Palco>);
  return (<><Desf f={f} de={de} luz="tarde"><Loja f={f} /></Desf><CloseMae f={f} expr="preocupado" look={0.6} lagrima={0.35 + ((f / 50) % 0.5)} />
    <Tela><NuvemNeve f={f} x={540} y={560} s={1.3} forca={1.5} ate={1700} seed={3} />
      <g opacity={ramp(f, de + 4, de + 12)}><circle cx={850} cy={330} r={110} fill="#fff" stroke={INK} strokeWidth={7} /><circle cx={760} cy={470} r={22} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={720} cy={530} r={12} fill="#fff" stroke={INK} strokeWidth={4} />
        <g transform={`translate(850,${330 - 20 + 575 * 0.28}) scale(0.28)`}><Cabeca f={f} {...LIPE} expr="sorriso" look={0} tras={false} /></g></g></Tela></>);
};
// 18: E a neve do Lipe só parava de madrugada porque era a única hora em que ela estava perto.
const s18 = (f) => {
  const k = 1 - 0.95 * easeOut(ramp(f, wt(18, 'perto') - 10, wt(18, 'perto') + 6));
  return (<Palco cam={[lerp(1760, 1840, smooth(ramp(f, 0, D(18)))), 1100, zoom(f, 1.6), 1.35]} luz="tarde"><Quarto luz="noite" f={f} />
    <Cama f={f} forca={k} maeX={2060} nuvemMae={1.4 * k} />{k < 0.5 && <><Brilho x={1690} y={950} r={44} /><Brilho x={2060} y={560} r={44} /></>}</Palco>);
};
// 19: Em cima do balcão, o último pacote tinha uma etiqueta: Pro Lipe. Era a bicicleta vermelha que ele pediu em outubro.
const s19 = (f) => {
  const er = wt(19, 'Era') - 3;
  if (f < er) return (<Palco cam={[1104, 1080, zoom(f, 2.4), 1.8]} luz="vivo"><Loja f={f} noite /><BalcaoFrente f={f} />
    <g transform="translate(1104,1250)"><rect x={-330} y={-420} width={660} height={420} rx={20} fill="#e0322a" stroke={INK} strokeWidth={9} /><rect x={-20} y={-420} width={40} height={420} fill="#ffd640" stroke={INK} strokeWidth={5} />
      <path d="M0,-420 q-70,-80 -110,-20 q40,40 110,20 q70,-80 110,-20 q-40,40 -110,20" fill="#ffd640" stroke={INK} strokeWidth={7} /></g>
    <Etiqueta x={1104 + 150} y={1250 - 300} s={1.1} t="PRO LIPE" rot={-8 + 3 * Math.sin(f * 0.2)} /><Neve f={f} x={1104} y0={600} y1={1250} w={900} n={20} vel={8} seed={3} /></Palco>);
  return (<Palco cam={[1104, 1050, zoom(f - er, 1.7), 1.4]} luz="vivo"><Loja f={f} noite /><BalcaoFrente f={f} />
    <Bicicleta x={1104} y={1250} s={1.0 * easeOut(ramp(f, er, er + 10))} /><Brilho x={900} y={850} r={40} /><Brilho x={1350} y={800} r={34} />
    <Etiqueta x={1400} y={1000} s={0.9} t="PRO LIPE" /><Selo f={f} t="PEDIU EM OUTUBRO" y={330} de={wt(19, 'outubro') - 4} size={80} cor="#e0322a" /></Palco>);
};
// 20: O Lipe entrou correndo, sacudiu a neve da mãe e abraçou: Mãe, eu não quero bicicleta. Eu quero você.
const s20 = (f) => {
  const sa = wt(20, 'sacudiu') - 3, ma = wt(20, 'Mae', 1) - 3;
  if (f < sa) return (<Palco cam={[1104, 1300, zoom(f, 1.4), 1.2]} luz="noite_fab"><Loja f={f} noite /><MaeC f={f} x={1500} y={1800} expr="choque" look={-0.7} gesto="maos_peito" flip />
    <Lipe f={f} x={lerp(300, 1050, ramp(f, 0, sa))} y={1810} expr="preocupado" look={0.8} run /><LinhasVel f={f} x={lerp(150, 900, ramp(f, 0, sa))} y={1600} h={500} />
    <NuvemNeve f={f} x={1500} y={620} s={1.0} forca={1.8} ate={1800} seed={5} /></Palco>);
  if (f < ma) return (<Palco cam={[1300, 1250, zoom(f - sa, 1.8), 1.5]} luz="noite_fab"><Loja f={f} noite />
    <MaeC f={f} x={1450} y={1800} expr="sorriso" look={-0.7} gesto="abraco" flip lagrima={0.3} /><Lipe f={f} x={1180} y={1810} expr="sorriso" look={0.8} gesto={f < sa + 20 ? 'up' : 'abraco'} />
    <Pufe f={f} x={1450} y={900} de={sa + 2} r={260} /><Neve f={f} x={1450} y0={700} y1={1800} w={500} n={Math.round(lerp(30, 6, ramp(f, sa, ma)))} vel={10} seed={5} /></Palco>);
  return (<><Desf f={f} de={ma} luz="noite_fab"><Loja f={f} noite /></Desf><CloseLipe f={f} expr="sorriso" look={0.2} lagrima={0.45} boca={boca(20, f, 'Mae', 'voce')} /></>);
};
// 21: A nevasca parou na hora. A dela e a dele. E saiu um sol. Dentro da loja.
const s21 = (f) => {
  const es = wt(21, 'saiu') - 6, k = 1 - easeOut(ramp(f, 0, 14));
  if (f < es) return (<Palco cam={[1250, 1250, zoom(f, 1.5), 1.25, kick(f, 2, 1.5)]} luz="vivo"><Loja f={f} />
    <MaeC f={f} x={1400} y={1800} expr="choque" look={-0.6} gesto="abraco" flip /><Lipe f={f} x={1130} y={1810} expr="sorriso" look={0.8} gesto="abraco" />
    <NuvemNeve f={f} x={1400} y={620} forca={2 * k} ate={1800} seed={5} /><NuvemNeve f={f} x={1130} y={1000} forca={1.2 * k} ate={1810} />
    <Pufe f={f} x={1400} y={620} de={4} r={260} /><Pufe f={f} x={1130} y={1000} de={8} r={200} /></Palco>);
  const sk = easeOut(ramp(f, es, wt(21, 'sol') + 6));
  return (<Palco cam={[1250, 1050, zoom(f - es, 1.2), 1.1]} luz="vivo"><Loja f={f} /><Sol x={1250} y={620} r={150} f={f} k={sk} /><circle cx={1250} cy={700} r={900 * sk} fill="url(#kLuzAmarela)" />
    <MaeC f={f} x={1400} y={1800} expr="sorriso" look={-0.4} gesto="comemora" flip /><Lipe f={f} x={1050} y={1810} expr="sorriso" look={0.4} gesto="comemora" />
    <Pessoa f={f} x={400} y={1800} h={ADU} {...GENTE[2]} seed={81} expr="choque" gesto="cabeca" look={0.6} /><Poeira f={f} x={1250} y={700} de={wt(21, 'sol')} r={500} n={24} /></Palco>);
};
// 22: Os dois embrulharam os últimos presentes juntos. E à meia-noite, comeram panetone em cima do balcão.
const s22 = (f) => {
  const em = wt(22, 'meia-noite') - 6;
  const bate = (o) => 1.4 + 0.8 * Math.abs(Math.sin(f * 0.45 + o));
  if (f < em) return (<Palco cam={[1104, 1150, zoom(f, 1.45), 1.25]} luz="vivo"><Loja f={f} />
    <MaeC f={f} x={1300} y={1800} expr="sorriso" look={-0.5} braco_d={bate(0)} braco_e={1.5} flip /><Lipe f={f} x={850} y={1500} h={KID} expr="sorriso" look={0.6} braco_d={bate(1.3)} braco_e={1.5} sombra={false} /><BalcaoFrente f={f} />
    {[0, 1, 2].map((i) => <g key={i} opacity={ramp(f, 10 + i * 25, 16 + i * 25)}><Presente x={700 + i * 220} y={1250} w={170} h={130} cor={CORES_P[i + 1]} /></g>)}</Palco>);
  return (<Palco cam={[1150, 1050, zoom(f - em, 1.8), 1.5]} luz="noite_fab"><Loja f={f} noite /><Relogio x={1700} y={600} r={110} hora={12} minuto={0} />
    <MaeC f={f} x={1350} y={1800} expr="sorriso" look={-0.5} gesto="segura" flip boca={0.3 * Math.abs(Math.sin(f * 0.2))} /><Lipe f={f} x={900} y={1500} expr="sorriso" look={0.5} gesto="segura" boca={0.3 * Math.abs(Math.sin(f * 0.25))} sombra={false} /><BalcaoFrente f={f} />
    <Panetone x={1120} y={1250} s={1.0} /><Brilho x={1120} y={980} r={30} /><Selo f={f} t="MEIA-NOITE" y={330} de={em + 4} size={84} cor="#4d5ab0" /></Palco>);
};
// 23: Aí o Lipe viu o gerente, sozinho no canto, com uma nuvenzinha começando. E foi abraçar ele também.
const s23 = (f) => {
  const ef = wt(23, 'foi') - 6, ab = wt(23, 'abracar') - 3;
  if (f < ef) return (<Palco cam={[600, 1250, zoom(f, 1.7), 1.4]} luz="noite_fab"><Loja f={f} noite />
    <Ger f={f} x={560} y={1800} expr="preocupado" gesto="segura" look={0.2} /><path d="M560,1195 L530,1300 L560,1360 L590,1300 Z" fill="#e0322a" stroke={INK} strokeWidth={5} />
    <NuvemNeve f={f} x={560} y={620} s={0.7} forca={0.2 + 0.8 * easeOut(ramp(f, wt(23, 'nuvenzinha') - 4, ef))} ate={1800} seed={11} /></Palco>);
  return (<Palco cam={[750, 1250, zoom(f - ef, 1.5), 1.3]} luz="noite_fab"><Loja f={f} noite />
    <Ger f={f} x={560} y={1800} expr={f < ab + 6 ? 'choque' : 'sorriso'} gesto={f < ab + 6 ? 'segura' : 'abraco'} look={0.6} lagrima={f > ab + 6 ? 0.3 : 0} /><path d="M560,1195 L530,1300 L560,1360 L590,1300 Z" fill="#e0322a" stroke={INK} strokeWidth={5} />
    <Lipe f={f} x={lerp(1200, 800, easeOut(ramp(f, 0 + ef, ab)))} y={1810} expr="sorriso" gesto="abraco" look={-0.8} flip walk={f < ab ? 0.6 : 0} />
    <NuvemNeve f={f} x={560} y={620} s={0.7} forca={1 - easeOut(ramp(f, ab + 4, ab + 16))} ate={1800} seed={11} /><Pufe f={f} x={560} y={620} de={ab + 4} r={180} /></Palco>);
};
// 24: Tem mãe que trabalha no Natal pra você ter um Natal.
const s24 = (f) => (<><Palco cam={[lerp(1104, 1125, smooth(ramp(f, 0, 150))), lerp(880, 850, smooth(ramp(f, 0, 150))), 1.35 * (1 + 0.0014 * f), 1.2]} luz="tarde"><Sala luz="tarde" f={f} /><Arvore x={1880} y={1560} s={0.8} f={f} />
  <Mae f={f} x={1230} y={1330 + 0.28 * ADU} expr="sorriso" look={-0.6} gesto="abraco" sombra={false} /><Lipe f={f} x={920} y={1330 + 0.28 * KID} expr="sorriso" look={0.6} gesto="abraco" sombra={false} /><SofaFrente />
  <Bicicleta x={500} y={1820} s={0.6} laco={false} /></Palco>
  <Moral f={f} de={2} size={88} linhas={['TEM MÃE QUE', 'TRABALHA NO *NATAL*', 'PRA VOCÊ TER UM *NATAL.*']} /></>);

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24];
