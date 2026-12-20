// Fábula "O irmão sem medo" (21/12/2026) — original, com as MUDANÇAS DE 05/12 e de 13/12 (teste 13/12, 7º dos 7).
// Nesta cidade, quem sente medo fica transparente. O Nino nunca fica... porque vive segurando a camiseta do Lipe.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, SofaFrente, Quarto, Quintal, Rua, SalaAula, Patio, Janela, Cachorro,
  Brilho, Poeira, Pufe, TextoPalco, LinhasVel, Explosao, LIPE, PAI, GENTE, KID, ADU, INK, mul,
  wt, boca, dur, lerp, ramp, smooth, easeOut, back, kick, pulse, camClose, rnd} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const Tela = ({children}) => (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>{children}</svg>);
const NINO = {...LIPE, cabelo: '#8a5a2e', roupa: '#5aa36f', calca: '#3e6fb8'};
const NH = 500;
const CARTEIRO = {...GENTE[2], bone: '#4d79b3', roupa: '#4d79b3'};
const PROF = GENTE[4];

// ---------------------------------------------------------------- transparência
/** a = 0 (normal) .. 1 (quase sumiu) */
const Tr = ({a = 0, children}) => <g opacity={1 - 0.8 * a}>{children}</g>;
const Op = ({a = 0, children}) => <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.78 * a}}>{children}</div>;
const Lipe = ({a = 0, ...p}) => <Tr a={a}><Pessoa h={KID} seed={2} {...LIPE} {...p} /></Tr>;
const Nino = ({a = 0, ...p}) => <Tr a={a}><Pessoa h={NH} seed={4} {...NINO} {...p} /></Tr>;
const Pai = ({a = 0, ...p}) => <Tr a={a}><Pessoa h={ADU} seed={6} {...PAI} {...p} /></Tr>;
const CloseLipe = ({a = 0, ...p}) => <Op a={a}><Close {...LIPE} s={0.86} {...p} /></Op>;
const CloseNino = ({a = 0, ...p}) => <Op a={a}><Close {...NINO} s={0.86} {...p} /></Op>;
const Desf = ({f, de = 0, luz = 'vivo', children, z0 = 1.2}) => (<Palco cam={[1104, 1150, camClose(f, z0, 1.0, de), 1.0]} luz={luz} desfoque={14}>{children}</Palco>);
const Fantasma = ({f, x, y, r = 300}) => <g>{[0, 1, 2].map((i) => <Brilho key={i} x={x + r * Math.cos(f * 0.07 + i * 2.1)} y={y + r * 0.6 * Math.sin(f * 0.07 + i * 2.1)} r={22 + 6 * Math.sin(f * 0.3 + i)} cor="#e6f4ff" />)}</g>;

// ---------------------------------------------------------------- chuva e trovão
const Chuva = ({f, n = 80, op = 0.75, w = 2400, h = 2208, vel = 70, cor = '#d6ecff', larg = 7}) => (<g opacity={op}>{Array.from({length: n}, (_, i) => {
  const x = ((rnd('cx' + i) * w + f * 8) % w) - 100, y = ((rnd('cy' + i) * (h + 300) + f * vel * (0.8 + 0.4 * rnd('cv' + i))) % (h + 300)) - 200;
  return <line key={i} x1={x} y1={y} x2={x - 16} y2={y + 90} stroke={cor} strokeWidth={larg} strokeLinecap="round" />; })}</g>);
const ChuvaTela = ({f, op = 0.6}) => <Tela><Chuva f={f} n={55} op={op} w={1200} h={1920} vel={60} larg={5} /></Tela>;
const Raio = ({x = 1500, y = 200, s = 1}) => (<path transform={`translate(${x},${y}) scale(${s})`} d="M0,0 L-80,220 L-10,220 L-90,460 L120,160 L40,160 L110,0 Z" fill="#fff36a" stroke={INK} strokeWidth={8} strokeLinejoin="round" />);

// ---------------------------------------------------------------- objetos e cenários novos
const Conta = ({x = 0, y = 0, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-110} y={-150} width={220} height={290} fill="#fff" stroke={INK} strokeWidth={8} />
  <path d="M10,-120 L-30,-40 L0,-40 L-20,20 L40,-60 L10,-60 L30,-120 Z" fill="#ffd640" stroke={INK} strokeWidth={5} />
  {[40, 75, 110].map((yy) => <line key={yy} x1={-80} y1={yy} x2={80} y2={yy} stroke="#9fb0c0" strokeWidth={7} />)}
  <text x={0} y={140} textAnchor="middle" fontFamily="Archivo" fontSize={46} fill="#e0303a">$$$</text></g>);
const Carta = ({x = 0, y = 0, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}><rect x={-80} y={-50} width={160} height={100} fill="#fff6e2" stroke={INK} strokeWidth={7} /><path d="M-80,-50 L0,10 L80,-50" stroke={INK} strokeWidth={6} fill="none" /></g>);
const Dentista = () => (<g><rect x={0} y={0} width={2208} height={1560} fill="#d6f0f0" />{Array.from({length: 12}, (_, i) => <rect key={i} x={i * 190} y={0} width={95} height={1560} fill="#c8e8e8" />)}
  <rect x={0} y={1560} width={2208} height={648} fill="#e8eef0" /><line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} />
  <path d="M1300,1700 L1300,1440 Q1300,1380 1360,1380 L1900,1380 Q1960,1380 1960,1440 L1960,1520 L1400,1520 L1400,1700 Z" fill="#4fb8a0" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <path d="M1300,1440 L1200,1000 Q1190,950 1240,940 L1300,940 Q1340,950 1350,990 L1420,1380" fill="#4fb8a0" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <rect x={1600} y={1700} width={80} height={60} fill="#8a9aa0" stroke={INK} strokeWidth={8} />
  <line x1={1900} y1={300} x2={1700} y2={700} stroke={INK} strokeWidth={14} /><ellipse cx={1680} cy={740} rx={130} ry={70} fill="#fff36a" stroke={INK} strokeWidth={9} />
  <path d="M1560,800 L1300,1350 L1950,1350 L1800,800 Z" fill="#fff8a0" opacity={0.35} /></g>);
const Garagem = ({f, porta = 1}) => (<g><rect x={0} y={0} width={2208} height={2208} fill="#2a2a3e" />
  {Array.from({length: 10}, (_, i) => <line key={i} x1={0} y1={150 + i * 140} x2={2208} y2={150 + i * 140} stroke="#33334a" strokeWidth={8} />)}
  <rect x={0} y={1560} width={2208} height={648} fill="#3a3a4a" /><line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} />
  <path d="M1300,1640 L1350,1400 Q1420,1260 1600,1250 L1850,1250 Q1980,1260 2040,1400 L2140,1440 L2140,1640 Z" fill="#4a4a62" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  {[1450, 1980].map((x) => <circle key={x} cx={x} cy={1650} r={90} fill="#1f1f2a" stroke={INK} strokeWidth={10} />)}
  <rect x={200} y={700} width={360} height={860} fill="#ffe8a0" opacity={0.85 * porta} stroke={INK} strokeWidth={10} />
  <path d="M560,1560 L200,1560 L-200,2208 L1100,2208 Z" fill="#ffe8a0" opacity={0.25 * porta} />
  {[[700, 500], [980, 420], [1200, 560]].map(([x, y], i) => <path key={i} d={`M${x},${y} q30,-40 60,0`} stroke="#5a5a7a" strokeWidth={6} fill="none" opacity={0.6 + 0.4 * Math.sin(f * 0.2 + i)} />)}</g>);
const Banco = ({x = 1104, y = 1500}) => (<g><rect x={x - 420} y={y} width={840} height={40} fill="#c08a52" stroke={INK} strokeWidth={8} /></g>);
const BancoFrente = ({x = 1104, y = 1500}) => (<g><rect x={x - 420} y={y + 40} width={840} height={140} fill="#a8703e" stroke={INK} strokeWidth={8} />
  {[x - 380, x + 340].map((xx) => <rect key={xx} x={xx} y={y + 180} width={40} height={110} fill="#8a5a32" stroke={INK} strokeWidth={7} />)}</g>);
const Moita = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>{[[-160, 0, 140], [0, -40, 170], [160, 0, 140], [-80, 40, 130], [90, 40, 130]].map(([dx, dy, r], i) => <circle key={i} cx={dx} cy={dy} r={r} fill={['#2f7a3a', '#357f40', '#2f7a3a', '#2a6e34', '#2a6e34'][i]} stroke={INK} strokeWidth={8} />)}</g>);
const Cobertor = ({x = 1860, y = 1180, f = 0, treme = 1, olhos = true}) => (<g transform={`translate(${x + treme * 6 * Math.sin(f * 2.2)},${y})`}>
  <path d="M-300,0 Q-280,-250 0,-260 Q280,-250 300,0 Z" fill="#6a8fd8" stroke={INK} strokeWidth={10} />
  {[-180, -60, 60, 180].map((dx) => <circle key={dx} cx={dx} cy={-120 + Math.abs(dx) * 0.3} r={18} fill="#fff6c0" />)}
  {olhos && <g><rect x={-90} y={-200} width={180} height={60} rx={28} fill="#1a1f3a" /><circle cx={-40} cy={-170} r={16} fill="#fff" /><circle cx={40} cy={-170} r={16} fill="#fff" /><circle cx={-38} cy={-168} r={7} fill={INK} /><circle cx={42} cy={-168} r={7} fill={INK} /></g>}</g>);
/** close na mão do Nino segurando a barra da camiseta amarela (coordenadas da tela 1080x1920) */
const MaoCamiseta = ({f, solta = 0}) => (<Tela>
  <rect x={0} y={0} width={1080} height={1920} fill="#f6e1b8" />
  <path d="M-40,0 L1120,0 L1120,1100 Q540,1140 -40,1100 Z" fill={LIPE.roupa} stroke={INK} strokeWidth={10} />
  <path d={`M-40,1100 Q${540 - 40 * solta},${1160 + 40 * (1 - solta) * Math.sin(f * 0.2)} 1120,1100 L1120,1920 L-40,1920 Z`} fill={LIPE.calca} stroke={INK} strokeWidth={10} />
  <path d="M100,1060 Q540,1110 980,1060" stroke={mul(LIPE.roupa, 0.85)} strokeWidth={14} fill="none" />
  <g transform={`translate(${620 + 260 * solta},${1110 + 300 * solta}) rotate(${-10 + 30 * solta})`}>
    <rect x={-70} y={40} width={150} height={420} rx={60} fill={NINO.roupa} stroke={INK} strokeWidth={10} />
    <ellipse cx={0} cy={0} rx={110} ry={95} fill={NINO.pele} stroke={INK} strokeWidth={10} />
    {[-60, -20, 20, 60].map((dx) => <ellipse key={dx} cx={dx} cy={-70 + 40 * solta} rx={26} ry={44} fill={NINO.pele} stroke={INK} strokeWidth={8} />)}
    {solta < 0.4 && <path d="M-80,-100 Q0,-140 80,-100" stroke={mul(LIPE.roupa, 0.8)} strokeWidth={14} fill="none" />}
  </g></Tela>);

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, quem sente medo fica transparente.
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.06 + 0.002 * f, 1.0, -3]} luz="noite_fab" desfoque={14} flash={0.5 * pulse(f, 14, 3)}><Quintal luz="noite" f={f} /><Chuva f={f} /></Palco>
    <div style={{position: 'absolute', inset: 0, transform: `rotate(${-3 + 2 * Math.sin(f * 0.4)}deg) scale(1.08)`, transformOrigin: '50% 62%'}}>
      <CloseLipe f={f} a={0.45 + 0.15 * Math.sin(f * 0.3)} expr="choque" look={0} s={0.8 + 0.0014 * f} shake={0.6} lagrima={0.5} /></div>
    <ChuvaTela f={f} op={0.45} />
    <Texto f={f} linhas={['NESTA CIDADE,', 'QUEM SENTE *MEDO*', 'FICA *TRANSPARENTE*']} y={150} size={96} stagger={0} de={-8} />
  </>);
  const tr = wt(0, 'transparente') - 4;
  if (f < tr) return (<Palco cam={[lerp(980, 1150, ramp(f, CAPA, tr)), 1300, zoom(f - CAPA, 1.3), 1.15]} luz="vivo"><Rua luz="dia" f={f} scroll={f * 6} />
    <Lipe f={f} x={1000} y={1800} expr="curioso" look={0.5} walk={0.6} /></Palco>);
  const a = easeOut(ramp(f, tr, tr + 14));
  return (<Palco cam={[1104, 1250, zoom(f - tr, 1.5), 1.25]} luz="vivo"><Rua luz="dia" f={f} />
    <Cachorro f={f} x={1650} y={1810} h={300} flip /><TextoPalco f={f} t="AU!" x={1700} y={1380} de={tr - 2} size={110} cor="#ffffff" />
    <Lipe f={f} a={a} x={1000} y={1800} expr="medo" look={0.8} gesto="maos_peito" /><Fantasma f={f} x={1000} y={1450} r={260 * a} /></Palco>);
};

// 1: E o Lipe reclamava: No dia da prova, eu fiquei tão transparente que a professora me deu falta!
const s1 = (f) => {
  const no = wt(1, 'No') - 3, qu = wt(1, 'que') - 3, B = boca(1, f, 'No', 'falta'), fa = wt(1, 'falta') - 3;
  if (f < no) return (<><Desf f={f} de={0}><Rua f={f} /></Desf><CloseLipe f={f} expr="preocupado" look={0.4 * Math.sin(f * 0.2)} /></>);
  if (f < qu) return (<><Desf f={f} de={no}><SalaAula f={f} /></Desf><CloseLipe f={f} expr="bravo" look={-0.3} boca={B} shake={0.3} />
    <Selo f={f} t="DIA DE PROVA" y={330} de={no + 4} size={84} cor="#4d79b3" /></>);
  return (<Palco cam={[lerp(1150, 1220, ramp(f, qu, D(1))), 1250, zoom(f - qu, 1.1) * (1 + 0.07 * pulse(f, fa, 12)), 1.15]} luz="vivo"><SalaAula luz="dia" f={f} />
    <Pessoa f={f} x={1450} y={1800} h={ADU} {...PROF} seed={15} expr={f > fa ? 'desconfiado' : 'curioso'} look={-0.8} gesto="aponta" flip />
    <Lipe f={f} a={0.85} x={900} y={1800} expr="medo" look={0.7} gesto="up" /><Fantasma f={f} x={900} y={1450} r={240} />
    {f >= fa && <TextoPalco f={f} t="FALTA!" x={1350} y={700} de={fa} size={150} cor="#ff5a48" contorno="#ffffff" />}</Palco>);
};

// 2: Aqui, medo não se esconde. O carteiro some quando vê cachorro. O pai fica transparente quando chega a conta de luz.
const s2 = (f) => {
  const o = wt(2, 'O') - 3, vc = wt(2, 'cachorro') - 3, o2 = wt(2, 'O', 1) - 3, ch = wt(2, 'chega') - 3;
  if (f < o) return (<><Palco cam={[1104, 1250, zoom(f, 1.2), 1.1]} luz="vivo"><Rua luz="dia" f={f} scroll={f * 3} />
    {[[620, 0, 0.7], [1104, 3, 0], [1590, 1, 0.4]].map(([x, g, a], i) => <Tr key={i} a={a}><Pessoa f={f + i * 7} x={x} y={1800} h={ADU} {...GENTE[g]} seed={20 + i} expr={a > 0.2 ? 'medo' : 'sorriso'} look={i - 1} gesto={['maos_peito', 'acena', 'cabeca'][i]} /></Tr>)}</Palco>
    <Selo f={f} t="MEDO NÃO SE ESCONDE" y={330} de={6} size={76} cor="#7a5ab0" /></>);
  if (f < o2) { const a = easeOut(ramp(f, vc, vc + 12));
    return (<Palco cam={[1150, 1300, zoom(f - o, 1.35), 1.2]} luz="vivo"><Rua luz="dia" f={f} />
      <Tr a={a}><Pessoa f={f} x={900} y={1800} h={ADU} {...CARTEIRO} seed={11} expr={a > 0.1 ? 'choque' : 'neutro'} look={0.8} braco_e={0.4} braco_d={1.2} /></Tr>
      <Carta x={1020} y={1380 + 400 * a * a} />
      <Cachorro f={f} x={1550} y={1810 - (f > vc ? 30 * Math.abs(Math.sin(f * 0.5)) : 0)} h={340} flip />{f > vc && <TextoPalco f={f} t="AU AU!" x={1600} y={1350} de={vc} size={100} cor="#ffffff" />}</Palco>); }
  const a = easeOut(ramp(f, ch, ch + 14));
  return (<Palco cam={[1104, 1200, zoom(f - o2, 1.35) * (1 + 0.06 * pulse(f, ch + 6, 10)), 1.2]} luz="vivo"><Sala luz="dia" f={f} />
    <Pai f={f} a={a} x={1104} y={1800} expr={a > 0.1 ? 'choque' : 'curioso'} look={0} braco_e={0.3} braco_d={1.4} />
    <Conta x={1300} y={1250} s={1.1 * back(ramp(f, ch, ch + 8))} rot={8} /><Fantasma f={f} x={1104} y={1300} r={320 * a} /></Palco>);
};

// 3: E o Lipe sumia por tudo. No escuro, no trovão, no dentista.
const s3 = (f) => {
  const es = wt(3, 'escuro') - 4, tv = wt(3, 'trovao') - 4, de = wt(3, 'dentista') - 4;
  if (f < tv) return (<Palco cam={[1150, 1250, zoom(f, 1.35), 1.2]} luz="noite_fab"><Quarto luz="noite" f={f} />
    <Lipe f={f} a={f > es ? 0.8 : 0.3} x={1104} y={1800} expr="medo" look={0.6 * Math.sin(f * 0.3)} gesto="maos_peito" lagrima={0.3} /></Palco>);
  if (f < de) return (<Palco cam={[1104, 1250, zoom(f - tv, 1.4), 1.2, kick(f, tv + 3, 3)]} luz="noite_fab" flash={0.7 * pulse(f, tv + 2, 4)}><Sala luz="noite" f={f} />
    <Raio x={1560} y={260} s={0.9} /><Lipe f={f} a={0.85} x={1000} y={1800} expr="choque" look={0.8} gesto="cabeca" /></Palco>);
  return (<Palco cam={[1350, 1250, zoom(f - de, 1.35), 1.2]} luz="vivo"><Dentista />
    <Lipe f={f} a={0.85} x={1050} y={1800} expr="medo" look={0.8} gesto="up" /><Fantasma f={f} x={1050} y={1450} r={240} />
    <TextoPalco f={f} t="CADÊ O LIPE?" x={1500} y={600} de={de + 12} size={90} cor="#ffffff" /></Palco>);
};

// 4: Mas o irmãozinho dele, o Nino, de cinco anos, nunca ficava transparente. Nem um pouquinho.
const s4 = (f) => {
  const ni = wt(4, 'Nino') - 3, nu = wt(4, 'nunca') - 3, ne = wt(4, 'Nem') - 3;
  if (f < nu) return (<><Palco cam={[lerp(1000, 1150, smooth(ramp(f, 0, nu))), 1350, zoom(f, 1.35), 1.2]} luz="vivo"><Sala luz="dia" f={f} />
    <Lipe f={f} x={850} y={1800} expr="curioso" look={0.6} gesto="aponta" /><Nino f={f} x={1350} y={1800} expr="sorriso" look={-0.6} gesto="acena" flip /></Palco>
    <Selo f={f} t="NINO, 5 ANOS" y={330} de={ni} size={84} cor="#5aa36f" /></>);
  if (f < ne) return (<Palco cam={[1350, 1500, zoom(f - nu, 2.0), 1.6]} luz="vivo"><Sala luz="dia" f={f} />
    <Nino f={f} x={1350} y={1800 - 40 * Math.abs(Math.sin(f * 0.3))} expr="sorriso" look={0} gesto="comemora" flip /><Brilho x={1350} y={1250} r={40 + 10 * Math.sin(f * 0.4)} /></Palco>);
  return (<><Desf f={f} de={ne}><Sala f={f} /></Desf><CloseNino f={f} expr="sorriso" look={0} /><Selo f={f} t="0% TRANSPARENTE" y={330} de={ne + 2} size={80} cor="#5aa36f" /></>);
};

// 5: O Nino entrava na garagem escura. Fazia carinho no cachorro bravo do vizinho. E ria do trovão.
const s5 = (f) => {
  const fz = wt(5, 'Fazia') - 3, e = wt(5, 'E') - 3, ri = wt(5, 'ria') - 3, tv = wt(5, 'trovao') - 3;
  if (f < fz) { const x = lerp(1500, 700, ramp(f, 0, fz - 4));
    return (<Palco cam={[lerp(1300, 900, ramp(f, 0, fz)), 1350, zoom(f, 1.3), 1.15]} luz="vivo"><Garagem f={f} />
      <Lipe f={f} a={0.75} x={x + 230} y={1800} expr="medo" look={-0.6} walk={0.5} flip /><Nino f={f} x={x} y={1800} expr="sorriso" look={-0.6} walk={0.6} braco_d={1.2} flip /></Palco>); }
  if (f < e) return (<Palco cam={[1250, 1350, zoom(f - fz, 1.4), 1.2]} luz="vivo"><Rua luz="dia" f={f} />
    <Cachorro f={f} x={1620} y={1810} h={380} flip /><TextoPalco f={f} t="GRRR" x={1700} y={1300} de={fz} size={100} cor="#ff5a48" contorno="#ffffff" />
    <Nino f={f} x={1300} y={1800} expr="sorriso" look={0.8} gesto="aponta" /><Lipe f={f} a={0.75} x={1060} y={1800} expr="medo" look={0.8} gesto="maos_peito" /></Palco>);
  return (<Palco cam={[1104, 1300, zoom(f - e, 1.3), 1.15, kick(f, tv, 2)]} luz="noite_fab" flash={0.7 * pulse(f, tv, 4)}><Quintal luz="noite" f={f} /><Chuva f={f} op={0.4} />
    <Raio x={600} y={200} s={0.8} /><Nino f={f} x={1000} y={1800 - (f > ri ? 40 * Math.abs(Math.sin(f * 0.35)) : 0)} expr="sorriso" look={0} gesto="comemora" />
    <Lipe f={f} a={0.8} x={1350} y={1800} expr="choque" look={-0.6} gesto="cabeca" flip />{f > ri && <TextoPalco f={f} t="HA HA!" x={1000} y={1100} de={ri} size={100} cor="#ffd640" />}</Palco>);
};

// 6: Só tinha uma mania: vivia segurando a barra da camiseta do Lipe.
const s6 = (f) => {
  const vi = wt(6, 'vivia') - 3;
  if (f < vi) return (<><Palco cam={[1150, 1350, zoom(f, 1.5), 1.25]} luz="vivo"><Sala luz="dia" f={f} />
    <Lipe f={f} x={1000} y={1800} expr="neutro" look={0.6} gesto="cintura" /><Nino f={f} x={1180} y={1800} expr="sorriso" look={-0.8} braco_d={1.3} braco_e={0.3} flip /></Palco>
    <Selo f={f} t="A MANIA" y={330} de={4} size={96} cor="#e0583a" /></>);
  return (<><div style={{position: 'absolute', inset: 0, transform: `scale(${1 + 0.002 * (f - vi)})`}}><MaoCamiseta f={f} /></div>
    <Tela><path d="M820,880 q40,-60 90,-10" stroke="#e0463a" strokeWidth={12} fill="none" strokeLinecap="round" /></Tela></>);
};

// 7: E sempre dizia: Eu vou. Mas só se o Lipe for junto.
const s7 = (f) => {
  const ma = wt(7, 'Mas') - 3;
  if (f < ma) return (<><Desf f={f} de={0}><Garagem f={f} /></Desf><CloseNino f={f} expr="sorriso" look={0.3} boca={boca(7, f, 'Eu', 'vou')} /><Balao f={f} t="EU VOU." x={540} y={330} de={wt(7, 'Eu') - 3} size={96} /></>);
  return (<><Palco cam={[1150, 1300, zoom(f - ma, 1.45), 1.2]} luz="vivo"><Garagem f={f} />
    <Lipe f={f} a={0.7} x={980} y={1800} expr="preocupado" look={0.7} gesto="maos_peito" /><Nino f={f} x={1180} y={1800} expr="curioso" look={-0.8} braco_d={1.3} flip boca={boca(7, f, 'Mas', 'junto')} /></Palco>
    <Balao f={f} t="MAS SÓ SE O LIPE FOR JUNTO." x={540} y={330} de={ma} size={66} /></>);
};

// 8: Na escola, a turma ria: Teu irmão de cinco anos é mais corajoso que você!
const s8 = (f) => {
  const te = wt(8, 'Teu') - 3, ma = wt(8, 'mais') - 3, B = boca(8, f, 'Teu', 'voce');
  if (f < te) return (<><Palco cam={[1104, 1300, zoom(f, 1.25), 1.1]} luz="vivo"><Patio luz="dia" f={f} />
    {[[600, 1], [1600, 3]].map(([x, g], i) => <Pessoa key={i} f={f + i * 9} x={x} y={1800} h={KID} {...GENTE[g]} seed={30 + i} expr="sorriso" look={i ? -0.7 : 0.7} gesto="aponta" flip={!!i} />)}
    <Lipe f={f} x={1104} y={1800} expr="preocupado" look={0.3 * Math.sin(f * 0.2)} gesto="segura" /></Palco><Selo f={f} t="NA ESCOLA" y={330} de={4} size={86} cor="#4d79b3" /></>);
  if (f < ma) return (<Palco cam={[1500, 1350, zoom(f - te, 1.7), 1.4]} luz="vivo"><Patio luz="dia" f={f} />
    <Pessoa f={f} x={1450} y={1800} h={KID} {...GENTE[3]} seed={31} expr="sorriso" look={-0.7} gesto="aponta" flip boca={B} />
    <Pessoa f={f + 5} x={1800} y={1800} h={KID} {...GENTE[1]} seed={32} expr="sorriso" look={-0.7} gesto="cabeca" flip /></Palco>);
  return (<><Palco cam={[1104, 1300, zoom(f - ma, 1.3), 1.15]} luz="vivo"><Patio luz="dia" f={f} />
    {[[600, 1], [1600, 3]].map(([x, g], i) => <Pessoa key={i} f={f + i * 9} x={x} y={1800 - 30 * Math.abs(Math.sin(f * 0.4 + i))} h={KID} {...GENTE[g]} seed={30 + i} expr="sorriso" look={i ? -0.7 : 0.7} gesto="comemora" flip={!!i} />)}
    <Lipe f={f} a={0.4} x={1104} y={1800} expr="preocupado" look={0} gesto="maos_peito" /></Palco>
    <Balao f={f} t="TEU IRMÃO É MAIS CORAJOSO QUE VOCÊ!" x={540} y={330} de={ma} size={60} /></>);
};

// 9: E o Lipe ficou tão transparente de vergonha que um menino sentou em cima dele.
const s9 = (f) => {
  const qu = wt(9, 'que') - 3, se = wt(9, 'sentou') - 3, ci = wt(9, 'cima') - 2;
  const yb = 1500, ys = yb + 0.28 * KID;
  if (f < qu) return (<><Desf f={f} de={0}><Patio f={f} /></Desf><CloseLipe f={f} a={easeOut(ramp(f, 4, 26))} expr="preocupado" look={0} lagrima={0.25} /></>);
  const cai = easeOut(ramp(f, se, ci));
  return (<Palco cam={[1104, 1350 + kick(f, ci, 14), zoom(f - qu, 1.5), 1.25]} luz="vivo"><Patio luz="dia" f={f} /><Banco y={yb} />
    <Lipe f={f} a={0.9} x={1104} y={ys} expr={f > ci ? 'choque' : 'preocupado'} look={0.4} gesto="maos_peito" sombra={false} />
    <Pessoa f={f} x={lerp(1600, 1104, ramp(f, qu, se))} y={lerp(1800, ys, cai)} h={KID} {...GENTE[3]} seed={31} expr="sorriso" look={0.4} gesto={f < se ? 'acena' : 'segura'} walk={f < se ? 0.6 : 0} sombra={false} />
    <BancoFrente y={yb} />{f > ci && <TextoPalco f={f} t="EI!" x={1250} y={900} de={ci} size={150} cor="#ffffff" />}</Palco>);
};

// 10: Em casa, o Nino puxou a camiseta de novo: Vamos ver a chuva, Lipe?
const s10 = (f) => {
  const va = wt(10, 'Vamos') - 3;
  if (f < va) return (<Palco cam={[1150, 1350, zoom(f, 1.45), 1.2]} luz="tarde"><Sala luz="tarde" f={f} />
    <Lipe f={f} x={950} y={1800} expr="bravo" look={0.2} gesto="cintura" tilt={-4} /><Nino f={f} x={1140} y={1800} expr="sorriso" look={-0.8} braco_d={1.3 + 0.2 * Math.sin(f * 0.6)} flip /></Palco>);
  return (<><Desf f={f} de={va} luz="tarde"><Sala luz="tarde" f={f} /><Chuva f={f} op={0.3} /></Desf><CloseNino f={f} expr="sorriso" look={0.4} boca={boca(10, f, 'Vamos', 'Lipe')} />
    <Balao f={f} t="VAMOS VER A CHUVA, LIPE?" x={540} y={330} de={va} size={70} /></>);
};

// 11: E o Lipe explodiu: Para de grudar em mim! Você nem precisa de mim! Vai sozinho!
const s11 = (f) => {
  const vc = wt(11, 'Voce') - 3, va = wt(11, 'Vai') - 3;
  if (f < vc) return (<><Desf f={f} de={0} luz="tarde"><Sala luz="tarde" f={f} /></Desf><CloseLipe f={f} expr="bravo" look={-0.4} boca={boca(11, f, 'Para', 'mim')} shake={0.5} />
    <Balao f={f} t="PARA DE GRUDAR EM MIM!" x={540} y={330} de={wt(11, 'Para') - 3} size={72} /></>);
  return (<><Palco cam={[1104, 1300 + kick(f, va, 16), zoom(f - vc, 1.4), 1.2]} luz="tarde"><Sala luz="tarde" f={f} />
    <Lipe f={f} x={900} y={1800} expr="bravo" look={0.8} gesto={f < va ? 'aponta' : 'punho'} boca={boca(11, f, 'Voce', 'sozinho')} /><Nino f={f} x={1300} y={1800} expr="choque" look={-0.8} gesto="maos_peito" flip /></Palco>
    <Balao f={f} t={f < va ? 'VOCÊ NEM PRECISA DE MIM!' : 'VAI SOZINHO!'} x={540} y={330} de={vc} size={72} /></>);
};

// 12: O Nino soltou a camiseta. Devagarinho.
const s12 = (f) => {
  const dv = wt(12, 'Devagarinho') - 3;
  if (f < dv) return (<><Desf f={f} de={0} luz="tarde"><Sala luz="tarde" f={f} /></Desf><CloseNino f={f} expr="preocupado" look={0} lagrima={0.2 + ((f / 40) % 0.6)} s={0.86 * (1 - 0.04 * smooth(ramp(f, 4, 30)))} /></>);
  return <MaoCamiseta f={f} solta={smooth(ramp(f, dv, dv + 40))} />;
};

// 13: Naquela noite, veio a maior tempestade do ano. E o Lipe sumiu debaixo do cobertor.
const s13 = (f) => {
  const e = wt(13, 'E') - 3, te = wt(13, 'tempestade') - 3;
  if (f < e) return (<Palco cam={[530, 640, zoom(f, 2.2), 1.7, kick(f, te, 3)]} luz="noite_fab" flash={0.8 * pulse(f, te, 4)}><Quarto luz="noite" f={f} />
    <g><rect x={300} y={380} width={460} height={520} fill="none" /><Chuva f={f} n={20} w={460} h={520} op={0.8} /></g><Raio x={560} y={420} s={0.6} />
    {f > te && <TextoPalco f={f} t="CABRUM!" x={530} y={1000} de={te} size={110} cor="#fff36a" />}</Palco>);
  return (<Palco cam={[1700, 1200, zoom(f - e, 1.7), 1.4]} luz="noite_fab" flash={0.5 * pulse(f, e + 30, 4)}><Quarto luz="noite" f={f} />
    <Cobertor f={f} x={1860} y={1200} treme={1} olhos={f < wt(13, 'sumiu') - 2 || f > wt(13, 'cobertor') + 8} /></Palco>);
};

// 14: Mas, entre um trovão e outro, ele ouviu um chorinho no quintal. Fininho.
const s14 = (f) => {
  const ou = wt(14, 'ouviu') - 3, fi = wt(14, 'Fininho') - 3;
  if (f < ou) return (<Palco cam={[1700, 1150, zoom(f, 1.8), 1.4, kick(f, wt(14, 'trovao'), 2)]} luz="noite_fab" flash={0.6 * pulse(f, wt(14, 'trovao'), 4)}><Quarto luz="noite" f={f} /><Cobertor f={f} x={1860} y={1200} treme={1} /></Palco>);
  if (f < fi) return (<><Desf f={f} de={ou} luz="noite_fab"><Quarto luz="noite" f={f} /></Desf><CloseLipe f={f} a={0.5} expr="curioso" look={-0.8} />
    <Tela><TextoPalco f={f} t="SNIF..." x={250} y={520} de={ou + 6} size={90} cor="#cfe6ff" /></Tela></>);
  return (<Palco cam={[1104, 1300, zoom(f - fi, 1.25), 1.1]} luz="noite_fab"><Quintal luz="noite" f={f} /><Chuva f={f} />
    <TextoPalco f={f} t="SNIF... SNIF..." x={1104} y={900} de={fi} size={90} cor="#cfe6ff" /></Palco>);
};

// 15: Ele foi ver. E lá estava o Nino, abraçado nos joelhos. Tão transparente que dava pra ver a chuva através dele.
const s15 = (f) => {
  const e = wt(15, 'E') - 3, ta = wt(15, 'Tao') - 3;
  if (f < e) return (<Palco cam={[lerp(900, 1104, ramp(f, 0, e)), 1300, zoom(f, 1.3), 1.15]} luz="noite_fab"><Quintal luz="noite" f={f} />
    <Lipe f={f} a={0.6} x={lerp(500, 800, ramp(f, 0, e))} y={1800} expr="medo" look={0.8} walk={0.5} gesto="maos_peito" /><Chuva f={f} /></Palco>);
  if (f < ta) return (<Palco cam={[1500, 1400, zoom(f - e, 1.9), 1.5]} luz="noite_fab"><Quintal luz="noite" f={f} />
    <Nino f={f} a={0.85} x={1500} y={1700} h={420} expr="medo" look={0} gesto="abraco" lagrima={0.6} /><Moita x={1500} y={1760} s={0.9} /><Chuva f={f} /></Palco>);
  return (<><Desf f={f} de={ta} luz="noite_fab"><Quintal luz="noite" f={f} /></Desf><CloseNino f={f} a={0.82} expr="medo" look={0} lagrima={0.4 + ((f / 36) % 0.6)} shake={0.3} />
    <ChuvaTela f={f} op={0.85} /></>);
};

// 16: Era isso. O Nino nunca foi corajoso sozinho. Ele só não sumia quando segurava a camiseta do Lipe.
const s16 = (f) => {
  const o = wt(16, 'O') - 3, el = wt(16, 'Ele') - 3;
  if (f < o) return (<><Desf f={f} de={0} luz="noite_fab"><Quintal luz="noite" f={f} /></Desf><CloseLipe f={f} expr="choque" look={0} shake={0.5} s={0.86 * (1 + 0.1 * easeOut(ramp(f, 4, 12)))} /><ChuvaTela f={f} op={0.5} /></>);
  if (f < el) return (<><Palco cam={[1250, 1350, zoom(f - o, 1.4), 1.2]} luz="sepia"><Garagem f={f} />
    <Lipe f={f} a={0.6} x={1000} y={1800} expr="medo" look={0.7} gesto="maos_peito" /><Nino f={f} x={1200} y={1800} expr="sorriso" look={-0.8} braco_d={1.3} flip /></Palco>
    <Selo f={f} t="LEMBRA?" y={330} de={o + 3} size={86} cor="#c08a52" /></>);
  return (<><div style={{position: 'absolute', inset: 0, filter: 'sepia(0.6)'}}><MaoCamiseta f={f} /></div>
    <Tela><circle cx={640} cy={1080} r={260 + 10 * Math.sin(f * 0.3)} fill="none" stroke="#ffd640" strokeWidth={14} /></Tela></>);
};

// 17: A coragem do Nino sempre foi o irmão.
const s17 = (f) => (<><Palco cam={[1104, 1350, zoom(f, 1.5), 1.25]} luz="tarde"><Sala luz="tarde" f={f} />
  <Lipe f={f} x={1000} y={1800} expr="sorriso" look={0.6} gesto="maos_peito" /><Nino f={f} x={1180} y={1800} expr="sorriso" look={-0.8} braco_d={1.3} flip />
  <Poeira f={f} x={1104} y={1400} de={2} r={420} n={18} /><Brilho x={1110} y={1560} r={50 + 10 * Math.sin(f * 0.4)} /></Palco>
  <Selo f={f} t="A CORAGEM DELE" y={330} de={wt(17, 'coragem') - 3} size={84} cor="#e0a03a" /></>);

// 18: E o Lipe? Correu pra chuva. Sem ficar transparente nem um pouquinho.
const s18 = (f) => {
  const co = wt(18, 'Correu') - 3, se = wt(18, 'Sem') - 3;
  if (f < co) return (<><Desf f={f} de={0} luz="noite_fab"><Quarto luz="noite" f={f} /></Desf><CloseLipe f={f} expr="curioso" look={-0.3} s={0.86 * (1 + 0.08 * easeOut(ramp(f, 2, 14)))} /></>);
  if (f < se) return (<Palco cam={[1104, 1300, zoom(f - co, 1.3), 1.15]} luz="noite_fab" flash={0.4 * pulse(f, co + 4, 4)}><Quintal luz="noite" f={f} />
    <Lipe f={f} x={lerp(300, 1300, easeOut(ramp(f, co, se + 4)))} y={1800} expr="bravo" look={0.8} run={1} /><LinhasVel f={f} x={lerp(100, 1000, ramp(f, co, se))} y={1500} h={400} dir={-1} n={4} /><Chuva f={f} /></Palco>);
  return (<><Palco cam={[1300, 1300, zoom(f - se, 1.6), 1.3]} luz="noite_fab"><Quintal luz="noite" f={f} />
    <Lipe f={f} x={1300} y={1800} expr="sorriso" look={0} gesto="punho" /><Brilho x={1300} y={1200} r={40} /><Chuva f={f} /></Palco>
    <Selo f={f} t="NEM UM POUQUINHO" y={330} de={se + 3} size={80} cor="#5aa36f" /></>);
};

// 19: Abraçou o irmão e disse: Pode segurar. Eu tô aqui.
const s19 = (f) => {
  const po = wt(19, 'Pode') - 3, eu = wt(19, 'Eu') - 3;
  if (f < po) return (<Palco cam={[1400, 1400, zoom(f, 1.6), 1.3]} luz="noite_fab"><Quintal luz="noite" f={f} />
    <Nino f={f} a={0.8} x={1550} y={1760} expr="choque" look={-0.6} gesto="abraco" lagrima={0.4} /><Lipe f={f} x={1330} y={1800} expr="sorriso" look={0.6} gesto="abraco" /><Chuva f={f} /></Palco>);
  return (<><Desf f={f} de={po} luz="noite_fab"><Quintal luz="noite" f={f} /></Desf><CloseLipe f={f} expr="sorriso" look={0.3} lagrima={0.3} boca={boca(19, f, 'Pode', 'aqui')} /><ChuvaTela f={f} op={0.4} />
    <Balao f={f} t={f < eu ? 'PODE SEGURAR.' : 'EU TÔ AQUI.'} x={540} y={330} de={po} size={92} /></>);
};

// 20: O Nino agarrou a camiseta. E foi voltando, voltando, até ficar inteirinho de novo.
const s20 = (f) => {
  const e = wt(20, 'E') - 3, in_ = wt(20, 'inteirinho') - 3;
  if (f < e) return (<Palco cam={[1300, 1450, zoom(f, 1.9), 1.5]} luz="noite_fab"><Quintal luz="noite" f={f} />
    <Lipe f={f} x={1200} y={1800} expr="sorriso" look={0.6} gesto="segura" /><Nino f={f} a={0.8} x={1400} y={1800} expr="curioso" look={-0.8} braco_d={1.3} flip /><Chuva f={f} op={0.6} /></Palco>);
  const a = 0.8 * (1 - smooth(ramp(f, e + 4, in_ + 4)));
  if (f < in_) return (<Palco cam={[1300, 1450, zoom(f - e, 1.7), 1.4]} luz="noite_fab"><Quintal luz="noite" f={f} />
    <Lipe f={f} x={1200} y={1800} expr="sorriso" look={0.6} gesto="segura" /><Nino f={f} a={a} x={1400} y={1800} expr="sorriso" look={-0.8} braco_d={1.3} flip />
    <Poeira f={f} x={1400} y={1500} de={e} r={320} n={22} /><Chuva f={f} op={0.6} /></Palco>);
  return (<><Desf f={f} de={in_} luz="noite_fab"><Quintal luz="noite" f={f} /></Desf><CloseNino f={f} expr="sorriso" look={0} lagrima={0.2} />
    <Tela><TextoPalco f={f} t="INTEIRINHO!" x={540} y={520} de={in_ + 2} size={110} cor="#ffd640" /></Tela><ChuvaTela f={f} op={0.4} /></>);
};

// 21: Encharcados no quintal, o Lipe percebeu: ele também não sumiu. Porque alguém precisava dele.
const s21 = (f) => {
  const el = wt(21, 'ele') - 3, po = wt(21, 'Porque') - 3;
  if (f < el) return (<Palco cam={[1250, 1400, zoom(f, 1.45), 1.2]} luz="noite_fab"><Quintal luz="noite" f={f} />
    <Lipe f={f} x={1150} y={1800} expr="sorriso" look={0.6} gesto="abraco" /><Nino f={f} x={1360} y={1800} expr="sorriso" look={-0.7} gesto="abraco" flip />
    {[0, 1, 2].map((i) => <path key={i} d={`M${1100 + i * 120},${1050 + ((f * 6 + i * 40) % 160)} q12,20 0,30 q-12,-10 0,-30`} fill="#9fd6fb" stroke={INK} strokeWidth={4} />)}<Chuva f={f} /></Palco>);
  if (f < po) return (<><Desf f={f} de={el} luz="noite_fab"><Quintal luz="noite" f={f} /></Desf><CloseLipe f={f} expr="choque" look={0.4 * Math.sin(f * 0.25)} /><ChuvaTela f={f} op={0.35} />
    <Selo f={f} t="ELE TAMBÉM NÃO SUMIU" y={330} de={el + 3} size={74} cor="#5aa36f" /></>);
  return (<><Desf f={f} de={po} luz="tarde"><Quintal luz="noite" f={f} /></Desf><CloseLipe f={f} expr="sorriso" look={0} lagrima={0.3 + ((f / 40) % 0.6)} /><ChuvaTela f={f} op={0.3} /></>);
};

// 22: Desde aquela noite, os dois andam grudados. E o pai? Continua sumindo quando chega a conta de luz.
const s22 = (f) => {
  const e = wt(22, 'E') - 3, ch = wt(22, 'chega') - 3;
  if (f < e) return (<Palco cam={[1104, 1350, zoom(f, 1.35), 1.2]} luz="vivo"><Rua luz="dia" f={f} scroll={f * 8} />
    <Lipe f={f} x={1000} y={1800} expr="sorriso" look={0.6} walk={0.6} /><Nino f={f} x={1180} y={1800} expr="sorriso" look={-0.6} walk={0.6} braco_d={1.3} flip /></Palco>);
  const a = easeOut(ramp(f, ch, ch + 12));
  return (<><Palco cam={[1104, 1200, zoom(f - e, 1.35) * (1 + 0.06 * pulse(f, ch + 6, 10)), 1.2]} luz="vivo"><Sala luz="dia" f={f} />
    <Pai f={f} a={a} x={1280} y={1800} expr={a > 0.1 ? 'choque' : 'curioso'} look={-0.3} braco_e={0.3} braco_d={1.4} /><Conta x={1470} y={1250} s={1.1 * back(ramp(f, ch, ch + 8))} rot={8} />
    <Lipe f={f} x={760} y={1800} expr="sorriso" look={0.7} gesto="comemora" /><Nino f={f} x={920} y={1800} expr="sorriso" look={0.7} gesto="comemora" /></Palco>
    <Selo f={f} t="DE NOVO" y={330} de={ch + 4} size={90} cor="#e0583a" /></>);
};

// 23: Tem gente que só é corajosa porque você tá do lado.
const s23 = (f) => {
  const po = wt(23, 'porque') - 3;
  return (<><Palco cam={[lerp(1104, 1130, smooth(ramp(f, 0, 150))), lerp(840, 810, smooth(ramp(f, 0, 150))), 1.35 * (1 + 0.0012 * f), 1.2]} luz="tarde"><Sala luz="tarde" f={f} />
    <Lipe f={f} x={1000} y={1330 + 0.28 * KID} expr="sorriso" look={0.6} gesto="segura" sombra={false} />
    <Nino f={f} x={1200} y={1330 + 0.28 * NH} expr="sorriso" look={-0.6} braco_d={1.2} sombra={false} flip /><SofaFrente /></Palco>
    <Moral f={f} de={3} size={88} linhas={['TEM GENTE QUE SÓ', 'É *CORAJOSA*', ...(f >= po ? ['PORQUE VOCÊ', 'TÁ DO *LADO.*'] : [' ', ' '])]} /></>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23];
