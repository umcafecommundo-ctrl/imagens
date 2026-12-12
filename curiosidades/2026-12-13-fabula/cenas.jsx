// Fábula "O gosto de chuva" (13/12/2026) — original, com as MUDANÇAS DE 05/12 (Lipe no começo, piada nos 15 s, reviravolta no fim, planos de até 5 s).
// Nesta cidade, a comida tem o gosto do que sentia quem cozinhou. A comida da vó Cida tem gosto de chuva.
// Reviravolta: pela janela, a vó cozinha sozinha falando com a cadeira vazia: o gosto de chuva era saudade DELE.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, SofaFrente, Cozinha, MesaFrente, Rua, Patio, Quintal,
  Brilho, Poeira, Pufe, TextoPalco, Confete, LinhasVel, Celular, LIPE, PAI, MAE, VO, GENTE, KID, ADU, INK, mul,
  wt, boca, dur, lerp, ramp, smooth, easeOut, pop, kick, pulse, camClose, clamp, rnd} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const THEO = GENTE[3];
const MERENDEIRA = {...GENTE[0], roupa: '#f4f1ea', bone: '#ffffff'};
const MESA_Y = (h) => 1300 + 0.28 * h;   // pés de quem senta à mesa da Cozinha
const LX = 850, VX = 1380;               // lugares à mesa: Lipe e vó

// ---------------------------------------------------------------- objetos
/** nuvenzinha que chove (gosto de chuva); k = tamanho 0..1 */
const NuvemChuva = ({f, x, y, s = 1, k = 1, cor = '#a9bccf'}) => (k <= 0.01 ? null : <g transform={`translate(${x},${y}) scale(${s * k})`}>
  {Array.from({length: 6}, (_, i) => { const t = (f * 0.06 + i / 6 + (i % 2) * 0.3) % 1;
    return <line key={i} x1={-75 + i * 30} y1={40 + t * 170} x2={-82 + i * 30} y2={72 + t * 170} stroke="#4f9be0" strokeWidth={10} strokeLinecap="round" opacity={1 - t * 0.7} />; })}
  <g>
    <circle cx={-65} cy={0} r={55} fill={cor} stroke={INK} strokeWidth={8} /><circle cx={65} cy={4} r={52} fill={cor} stroke={INK} strokeWidth={8} />
    <circle cx={0} cy={-30} r={72} fill={cor} stroke={INK} strokeWidth={8} />
    <rect x={-100} y={0} width={200} height={52} rx={26} fill={cor} />
    <path d="M-110,30 Q-115,55 -80,56 L80,56 Q115,55 110,30" fill="none" stroke={INK} strokeWidth={8} />
    <circle cx={-25} cy={-10} r={7} fill={INK} /><circle cx={25} cy={-10} r={7} fill={INK} />
    <path d="M-20,22 Q0,10 20,22" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
</g>);
/** chuva forte cobrindo o palco */
const Chuva = ({f, k = 1, n = 70}) => (k <= 0.01 ? null : <g opacity={k}>{Array.from({length: n}, (_, i) => {
  const x0 = rnd(`cx${i}`) * 2600 - 200, sp = 0.7 + 0.5 * rnd(`cs${i}`), y = ((f * 70 * sp + rnd(`cy${i}`) * 2400) % 2400) - 100;
  return <line key={i} x1={x0 - y * 0.25} y1={y} x2={x0 - y * 0.25 - 25} y2={y + 110} stroke="#cfe4ff" strokeWidth={7} strokeLinecap="round" opacity={0.75} />; })}</g>);
const Coracao = ({x, y, s = 1, cor = '#ff6b8a', op = 1}) => (<path transform={`translate(${x},${y}) scale(${s})`} opacity={op}
  d="M0,14 C-10,-12 -50,-8 -40,20 C-34,38 -10,50 0,62 C10,50 34,38 40,20 C50,-8 10,-12 0,14 Z" fill={cor} stroke={INK} strokeWidth={6} strokeLinejoin="round" />);
/** vapor que sobe (corações, ou fumacinha brava vermelha) */
const Vapor = ({f, x, y, tipo = 'coracao', s = 1}) => (<g>{[0, 1, 2].map((i) => { const t = (f * 0.025 + i / 3) % 1;
  const px = x + (i - 1) * 50 * s + 25 * s * Math.sin(f * 0.12 + i * 2), py = y - t * 260 * s, op = 1 - t;
  if (tipo === 'coracao') return <Coracao key={i} x={px} y={py} s={0.7 * s * (0.6 + t)} op={op} />;
  if (tipo === 'bravo') return <path key={i} d={`M${px},${py} q20,-25 0,-50 q-20,-25 0,-50`} stroke="#e0302a" strokeWidth={14 * s} fill="none" strokeLinecap="round" opacity={op} />;
  return <path key={i} d={`M${px},${py} q20,-25 0,-50 q-20,-25 0,-50`} stroke="#ffffff" strokeWidth={12 * s} fill="none" strokeLinecap="round" opacity={op * 0.8} />;
})}</g>);
/** prato com feijão e arroz (centro em x,y; tampo da mesa) */
const Prato = ({x, y, s = 1, cheio = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={0} rx={150} ry={44} fill="#ffffff" stroke={INK} strokeWidth={8} /><ellipse cx={0} cy={-4} rx={105} ry={28} fill="#eef2f6" />
  {cheio > 0 && <><ellipse cx={-38} cy={-14} rx={58} ry={22} fill="#6b3a1e" stroke={INK} strokeWidth={6} />
    {[[-55, -18], [-30, -10], [-20, -22]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={6} fill="#4a2410" />)}
    <ellipse cx={42} cy={-16} rx={52} ry={24} fill="#fbf8f0" stroke={INK} strokeWidth={6} />
    {[[30, -24], [52, -14], [44, -28]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={6} fill="#e6e0d0" />)}</>}
</g>);
const Panela = ({x, y, s = 1, cor = '#d0463a', conteudo = '#6b3a1e'}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-150} y={-120} width={300} height={130} rx={24} fill={cor} stroke={INK} strokeWidth={9} />
  <rect x={-205} y={-95} width={60} height={26} rx={12} fill={INK} /><rect x={145} y={-95} width={60} height={26} rx={12} fill={INK} />
  <ellipse cx={0} cy={-120} rx={150} ry={30} fill={conteudo} stroke={INK} strokeWidth={9} />
  <ellipse cx={-40} cy={-118} rx={30} ry={8} fill={mul(conteudo, 1.3)} opacity={0.6} />
</g>);
/** fogão em primeiro plano (tampo em y) */
const Fogao = ({x0 = 1720, x1 = 2160, y = 1480, aceso = true, f = 0}) => (<g>
  <rect x={x0} y={y} width={x1 - x0} height={2208 - y} fill="#f4f1ea" stroke={INK} strokeWidth={9} />
  <rect x={x0 + 40} y={y + 120} width={x1 - x0 - 80} height={260} rx={14} fill="#3a3f52" stroke={INK} strokeWidth={8} />
  <rect x={x0 - 10} y={y - 20} width={x1 - x0 + 20} height={36} rx={8} fill="#cfd5dc" stroke={INK} strokeWidth={8} />
  {[0, 1, 2].map((i) => <circle key={i} cx={x0 + 80 + i * 70} cy={y + 70} r={22} fill="#2a2330" stroke={INK} strokeWidth={5} />)}
  {aceso && [0, 1, 2, 3].map((i) => <path key={i} d={`M${x0 + 150 + i * 40},${y - 18} q${8 + 4 * Math.sin(f * 0.6 + i)},-24 0,-40 q-10,14 -8,40 Z`} fill="#4f9be0" stroke="#2f6fb0" strokeWidth={3} />)}
</g>);
/** colher de pau da mão (hx,hy) até dentro da panela (px,py) */
const Colher = ({hx, hy, px, py}) => (<g>
  <line x1={hx} y1={hy} x2={px} y2={py} stroke={INK} strokeWidth={22} strokeLinecap="round" />
  <line x1={hx} y1={hy} x2={px} y2={py} stroke="#c08a52" strokeWidth={11} strokeLinecap="round" />
</g>);
const Bolo = ({x, y, s = 1, f = 0}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={0} rx={190} ry={40} fill="#ffffff" stroke={INK} strokeWidth={8} />
  <rect x={-150} y={-180} width={300} height={180} rx={20} fill="#f4a3b8" stroke={INK} strokeWidth={9} />
  <path d="M-150,-130 Q-110,-90 -75,-130 Q-37,-90 0,-130 Q37,-90 75,-130 Q110,-90 150,-130 L150,-160 L-150,-160 Z" fill="#fff6e2" stroke={INK} strokeWidth={6} />
  {[-80, 0, 80].map((dx) => <g key={dx}><rect x={dx - 10} y={-260} width={20} height={80} fill="#7fb6e0" stroke={INK} strokeWidth={5} />
    <path d={`M${dx},-300 q${12 + 5 * Math.sin(f * 0.5 + dx)},22 0,36 q-12,-14 0,-36 Z`} fill="#ffc83a" stroke={INK} strokeWidth={4} /></g>)}
</g>);
const Tigela = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-130,-40 Q-120,70 0,80 Q120,70 130,-40 Z" fill="#5aa3a0" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <ellipse cx={0} cy={-40} rx={130} ry={30} fill="#f2b45a" stroke={INK} strokeWidth={8} />
  <circle cx={-40} cy={-44} r={10} fill="#e0583a" /><circle cx={30} cy={-38} r={9} fill="#5aa36f" />
</g>);
const Frigideira = ({x, y, s = 1, ovo = true, bolinhos = 0, f = 0}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={120} y={-18} width={190} height={30} rx={14} fill={INK} />
  <ellipse cx={0} cy={0} rx={150} ry={42} fill="#3a3f52" stroke={INK} strokeWidth={9} />
  {ovo && <><path d="M-80,-6 Q-90,-40 -20,-36 Q40,-50 70,-16 Q90,10 30,14 Q-60,24 -80,-6 Z" fill="#ffffff" stroke={INK} strokeWidth={5} /><circle cx={-5} cy={-14} r={22} fill="#ffc83a" stroke={INK} strokeWidth={5} /></>}
  {Array.from({length: bolinhos}, (_, i) => <circle key={i} cx={-80 + i * 45} cy={-14 - Math.abs(Math.sin(f * 0.35 + i * 1.7)) * 50} r={26} fill="#c9893a" stroke={INK} strokeWidth={5} />)}
</g>);
const Copo = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-55,-170 L55,-170 L45,0 L-45,0 Z" fill="#dff1fb" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <path d="M-50,-110 L50,-110 L45,-4 L-45,-4 Z" fill="#f4a03a" />
  <rect x={-20} y={-90} width={30} height={30} rx={6} fill="#ffffff" opacity={0.8} transform="rotate(15)" />
</g>);
const Bolinhos = ({x, y, s = 1, f = 0}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={0} rx={150} ry={42} fill="#ffffff" stroke={INK} strokeWidth={8} />
  {[[-70, -24], [0, -30], [70, -24], [-35, -62], [35, -62]].map(([a, b], i) => <g key={i}><circle cx={a} cy={b} r={36} fill="#c9893a" stroke={INK} strokeWidth={6} />
    <circle cx={a - 10} cy={b - 12} r={6} fill="#fff6e2" /><circle cx={a + 12} cy={b - 4} r={5} fill="#fff6e2" /></g>)}
  <Brilho x={60} y={-110} r={24 + 8 * Math.sin(f * 0.3)} />
</g>);
const Marmita = ({x, y, s = 1, aberta = 0}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-130} y={-90} width={260} height={90} rx={18} fill="#e6eef4" stroke={INK} strokeWidth={8} />
  {aberta > 0.5 ? <><ellipse cx={0} cy={-90} rx={120} ry={22} fill="#6b3a1e" stroke={INK} strokeWidth={6} /><rect x={130} y={-180} width={260} height={30} rx={12} fill="#4f8fc0" stroke={INK} strokeWidth={7} transform="rotate(20 130 -180)" /></>
    : <rect x={-140} y={-112} width={280} height={34} rx={14} fill="#4f8fc0" stroke={INK} strokeWidth={8} />}
  <rect x={-60} y={-66} width={120} height={46} rx={6} fill="#fff6a8" stroke={INK} strokeWidth={5} />
  <text x={0} y={-33} textAnchor="middle" fontFamily="Comic" fontSize={30} fill={INK}>VÓ</text>
</g>);
const Pudim = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={0} rx={160} ry={40} fill="#ffffff" stroke={INK} strokeWidth={8} />
  <path d="M-110,-10 L-80,-150 L80,-150 L110,-10 Z" fill="#f6cf6a" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <path d="M-80,-150 L80,-150 L86,-120 Q50,-95 30,-125 Q0,-90 -30,-125 Q-55,-95 -86,-120 Z" fill="#8a4a1a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
</g>);
const Cadeira = ({x, y0 = 1040}) => (<g>
  <rect x={x - 100} y={y0} width={200} height={1300 - y0 + 10} rx={20} fill="#8a5a32" stroke={INK} strokeWidth={9} />
  <rect x={x - 70} y={y0 + 40} width={140} height={60} rx={12} fill="#a8723f" stroke={INK} strokeWidth={6} />
</g>);
const Geladeira = ({x = 1700, aberta = 0}) => (<g>
  <rect x={x - 230} y={620} width={460} height={1160} rx={30} fill="#f4f8fb" stroke={INK} strokeWidth={10} />
  {aberta > 0.02 ? <><rect x={x - 200} y={660} width={400} height={1080} rx={16} fill="#fffbe0" stroke={INK} strokeWidth={7} />
    {[900, 1150, 1400].map((yy) => <rect key={yy} x={x - 200} y={yy} width={400} height={16} fill="#cfd8de" stroke={INK} strokeWidth={4} />)}
    <rect x={x - 180} y={1290} width={70} height={110} rx={10} fill="#e0583a" stroke={INK} strokeWidth={5} /><circle cx={x + 130} cy={1110} r={36} fill="#5aa36f" stroke={INK} strokeWidth={5} />
    <rect x={x + 230 - 40 * aberta} y={620} width={160 * aberta} height={1160} rx={20} fill="#e2eaf0" stroke={INK} strokeWidth={9} /></>
    : <><line x1={x - 230} y1={980} x2={x + 230} y2={980} stroke={INK} strokeWidth={8} /><rect x={x + 160} y={720} width={22} height={180} rx={10} fill="#9aa4ae" /><rect x={x + 160} y={1040} width={22} height={240} rx={10} fill="#9aa4ae" /></>}
</g>);
const Papelzinho = ({x, y, s = 1, rot = -6}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-110} y={-60} width={220} height={120} fill="#fff27a" stroke={INK} strokeWidth={6} />
  <text x={0} y={18} textAnchor="middle" fontFamily="Comic" fontSize={54} fill="#c8322a">do Lipe</text>
</g>);
/** avental sobre uma <Pessoa> em pé/sentada (x,y = pés) */
const AventalP = ({x, y, h = KID}) => (<g transform={`translate(${x},${y}) scale(${h / 760})`}>
  <path d="M-60,-430 Q0,-490 60,-430" stroke="#ffffff" strokeWidth={14} fill="none" />
  <path d="M-70,-430 L70,-430 L72,-330 L112,-318 L122,-150 L-122,-150 L-112,-318 L-72,-330 Z" fill="#ffffff" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <rect x={-50} y={-280} width={100} height={70} rx={10} fill="#ffd0dc" stroke={INK} strokeWidth={6} />
</g>);
/** fachada amarela com janela acesa (vista de fora). Mostra a vó cozinhando lá dentro. */
const Fachada = ({f, luz = 'tarde', dentro = true}) => (<g>
  <rect x={0} y={0} width={2208} height={2208} fill={luz === 'tarde' ? '#f2b07a' : '#9fd3f0'} />
  <rect x={-20} y={300} width={2248} height={1500} fill="#f4d27a" stroke={INK} strokeWidth={10} />
  {Array.from({length: 7}, (_, j) => <line key={j} x1={0} y1={420 + j * 190} x2={2208} y2={420 + j * 190} stroke="#e6bf62" strokeWidth={6} />)}
  <polygon points="-40,320 1104,40 2248,320" fill="#c0453a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <clipPath id="janVo"><rect x={1000} y={640} width={700} height={560} /></clipPath>
  <rect x={1000} y={640} width={700} height={560} fill="#ffe9a8" />
  {dentro && <g clipPath="url(#janVo)"><rect x={1000} y={1080} width={700} height={130} fill="#e6c48a" />
    <Pessoa f={f} x={1300} y={1360} h={620} {...VO} seed={6} expr="preocupado" look={0.8} braco_d={0.75 + 0.1 * Math.sin(f * 0.3)} />
    <Panela x={1560} y={1170} s={0.5} /></g>}
  <circle cx={1350} cy={920} r={420} fill="url(#kLuzAmarela)" />
  <rect x={1000} y={640} width={700} height={560} fill="none" stroke="#2f6fb0" strokeWidth={26} />
  <line x1={1350} y1={640} x2={1350} y2={1200} stroke="#2f6fb0" strokeWidth={18} /><rect x={970} y={1190} width={760} height={40} rx={10} fill="#2f6fb0" stroke={INK} strokeWidth={8} />
  <rect x={0} y={1800} width={2208} height={408} fill="#5fae4f" /><line x1={0} y1={1800} x2={2208} y2={1800} stroke={INK} strokeWidth={8} />
  {[200, 500, 1850, 2100].map((x) => <circle key={x} cx={x} cy={1790} r={110} fill="#4f9a4a" stroke={INK} strokeWidth={8} />)}
</g>);
/** cozinha da vó: fogão em primeiro plano, panela, cadeira vazia com prato; a vó mexe a panela */
const PAN = [1940, 1462];
const CozinhaVo = ({f, luz = 'vivo', voExpr = 'preocupado', voBoca = 0, voLag = 0, voLook = 0.7, nuvem = 0, cadeira = true, mexe = true}) => {
  const a = 0.72 + (mexe ? 0.07 * Math.sin(f * 0.3) : 0), sv = ADU / 760;
  const hx = 1520 + (140 + 205 * Math.sin(a)) * sv, hy = 1790 + (-400 + 205 * Math.cos(a)) * sv;
  return (<g>
    <Cozinha luz={luz === 'noite_fab' ? 'noite' : luz === 'tarde' ? 'tarde' : 'dia'} f={f} />
    {cadeira && <Cadeira x={LX} />}
    <MesaFrente />
    {cadeira && <Prato x={LX} y={1312} s={0.8} />}
    <Fogao f={f} />
    <Panela x={PAN[0]} y={PAN[1]} s={0.85} />
    <Vapor f={f} x={PAN[0]} y={PAN[1] - 130} tipo="fumaca" s={0.8} />
    <NuvemChuva f={f} x={PAN[0]} y={PAN[1] - 380} s={0.85} k={nuvem} />
    <Pessoa f={f} x={1520} y={1790} h={ADU} {...VO} seed={6} expr={voExpr} look={voLook} braco_d={a} braco_e={0.35} boca={voBoca} lagrima={voLag} />
    <Colher hx={hx} hy={hy} px={PAN[0] - 20 + (mexe ? 30 * Math.sin(f * 0.3) : 0)} py={PAN[1] - 120} />
  </g>);
};
/** mesa da vó: Lipe e vó sentados, prato na frente de cada um */
const MesaVo = ({f, luz = 'vivo', lipe = {}, vo = {}, nuvem = 0, pratoX = LX, extra = null}) => (<g>
  <Cozinha luz={luz === 'tarde' ? 'tarde' : 'dia'} f={f} />
  <Pessoa f={f} x={LX} y={MESA_Y(KID)} h={KID} {...LIPE} seed={2} look={0.6} {...lipe} />
  <Pessoa f={f} x={VX} y={MESA_Y(ADU)} h={ADU} {...VO} seed={6} look={-0.6} flip {...vo} />
  <MesaFrente />
  <Prato x={VX} y={1312} s={0.8} />
  <Prato x={pratoX} y={1312} s={0.8} />
  <NuvemChuva f={f} x={pratoX} y={1195} s={0.5} k={nuvem} />
  {extra}
</g>);
/** cobre o close com algo em coordenadas da saída */
const Tela = ({children}) => (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>{children}</svg>);

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, a comida tem o gosto do que sentia quem cozinhou.
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1100, 1.0 + 0.002 * f, 1.0]} luz="vivo" desfoque={14}><Cozinha luz="dia" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="choque" look={0} s={0.85} lagrima={0.5} />
    <Tela><NuvemChuva f={f + 20} x={540} y={600} s={1.25} /></Tela>
    <Texto f={f} linhas={['NESTA CIDADE, A', 'COMIDA TEM O *GOSTO*', 'DE QUEM COZINHOU']} y={110} size={84} stagger={0} de={-8} />
  </>);
  const go = wt(0, 'gosto') - 4;
  return (<Palco cam={[lerp(1250, 1050, smooth(ramp(f, CAPA, D(0)))), 1200, zoom(f - CAPA, 1.45) * (1 + 0.1 * pulse(f, go, 12)), 1.25]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <Pessoa f={f} x={1050} y={1730} h={ADU} {...GENTE[2]} seed={31} expr={f >= go ? 'sorriso' : 'curioso'} look={0.3} gesto="segura" />
    <Panela x={1050} y={1730 - 200} s={0.8} cor="#e0a43c" />
    <Vapor f={f} x={1050} y={1730 - 320} tipo="coracao" s={1.1} />
    {f >= go && <TextoPalco f={f} t="HUMM!" x={1250} y={820} de={go} size={100} rot={-6} cor="#ffd640" />}
  </Palco>);
};

// 1: E o Lipe tinha um problema: todo domingo, a comida da vó Cida tinha gosto de chuva.
const s1 = (f) => {
  const pr = wt(1, 'problema') - 4, to = wt(1, 'todo') - 3, dm = wt(1, 'domingo') - 3, ch = wt(1, 'chuva') - 6;
  if (f < to) return (<Palco cam={[1104, 1150, zoom(f, 1.5) * (1 + 0.08 * pulse(f, pr, 12)), 1.3]} luz="vivo">
    <MesaVo f={f} lipe={{expr: f >= pr ? 'preocupado' : 'curioso', gesto: 'segura'}} vo={{expr: 'sorriso', gesto: 'acena'}} />
    {f >= pr && <TextoPalco f={f} t="?" x={LX + 120} y={760} de={pr} size={130} rot={8} cor="#ffd640" />}
  </Palco>);
  return (<>
    <Palco cam={[LX + 60, 1050, zoom(f - to, 2.4) * (1 + 0.1 * pulse(f, ch, 12)), 2.0, kick(f, ch, 2)]} luz="vivo">
      <MesaVo f={f} lipe={{expr: f >= ch ? 'choque' : 'neutro', braco_d: 1.2, braco_e: 0.3}} vo={{expr: 'sorriso', gesto: 'maos_peito'}} nuvem={easeOut(ramp(f, ch, ch + 10))} />
    </Palco>
    <Selo f={f} t="TODO DOMINGO" y={360} de={dm} size={70} cor="#4d79b3" />
  </>);
};

// 2: Bolo feito com alegria tem gosto de festa. Sopa feita com carinho tem gosto de colo.
const s2 = (f) => {
  const fe = wt(2, 'festa') - 4, so = wt(2, 'Sopa') - 3, co = wt(2, 'colo') - 4;
  if (f < so) return (<Palco cam={[1104, 1250, zoom(f, 1.45) * (1 + 0.1 * pulse(f, fe, 12)), 1.25]} luz="vivo">
    <Sala luz="dia" f={f} parede="#fde3ec" />
    <Pessoa f={f} x={1450} y={1790} h={ADU} {...GENTE[4]} seed={32} expr="sorriso" look={-0.5} gesto="segura" flip />
    <Bolo x={1450} y={1790 - 230} s={0.75} f={f} />
    <Pessoa f={f} x={760} y={1800 - Math.abs(Math.sin(f * 0.3)) * 60} h={KID} {...GENTE[1]} seed={33} expr="sorriso" look={0.6} gesto="comemora" />
    {f >= fe && <Confete f={f} x={1104} y={200} de={fe} n={70} larg={1400} seed="fe" />}
    {f >= fe && <TextoPalco f={f} t="FESTA!" x={1104} y={700} de={fe} size={120} rot={-6} cor="#ff6b8a" />}
  </Palco>);
  return (<Palco cam={[1150, 1250, zoom(f - so, 1.7) * (1 + 0.1 * pulse(f, co, 12)), 1.4]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <Pessoa f={f} x={1150} y={MESA_Y(ADU) + 30} h={ADU} {...THEO} roupa="#7a5ab0" seed={34} expr="sorriso" look={0.1} gesto="maos_peito" blink={f >= co} tilt={f >= co ? 8 : 0} />
    <SofaFrente />
    <Tigela x={1150} y={1250} s={0.9} />
    <Vapor f={f} x={1150} y={1150} tipo="coracao" s={1.2} />
    {f >= co && <TextoPalco f={f} t="COLO" x={1150} y={640} de={co} size={120} rot={-6} cor="#ff6b8a" />}
  </Palco>);
};

// 3: Mas quando a merendeira está brava, o macarrão vem com gosto de bronca. E a escola inteira grita: Ai!
const Balcao = () => (<g><rect x={500} y={1380} width={1200} height={420} fill="#9fb3c8" stroke={INK} strokeWidth={9} /><rect x={470} y={1350} width={1260} height={50} rx={10} fill="#d8e2ea" stroke={INK} strokeWidth={8} /></g>);
const s3 = (f) => {
  const br = wt(3, 'brava') - 4, bo = wt(3, 'bronca') - 4, e = wt(3, 'E') - 3, ai = wt(3, 'Ai') - 3;
  if (f < e) return (<Palco cam={[1104 + kick(f, br, 8), 1100, zoom(f, 1.6) * (1 + 0.1 * pulse(f, bo, 12)), 1.35]} luz="vivo">
    <Patio luz="dia" f={f} />
    <Pessoa f={f} x={1104} y={1720} h={ADU} {...MERENDEIRA} seed={35} expr={f >= br ? 'bravo' : 'neutro'} look={0} gesto={f >= br ? 'cintura' : 'segura'} boca={f >= br ? 0.3 * Math.abs(Math.sin(f * 0.6)) : 0} />
    <Balcao />
    <Panela x={1104} y={1350} s={0.9} cor="#9aa4ae" conteudo="#f2c45a" />
    {f >= br && <Vapor f={f} x={1104} y={760} tipo="bravo" s={1.0} />}
    {f >= bo && <TextoPalco f={f} t="GRRR!" x={1300} y={820} de={bo} size={85} rot={8} cor="#e0302a" />}
  </Palco>);
  const pula = f >= ai ? Math.abs(Math.sin((f - ai) * 0.35)) * 110 : 0;
  const kids = [[600, THEO, 7], [1104, LIPE, 2], [1600, GENTE[1], 14]];
  return (<Palco cam={[1104 + kick(f, ai, 18), 1250, zoom(f - e, 1.35) * (1 + 0.12 * pulse(f, ai, 14)), 1.2, kick(f, ai, 4)]} luz="vivo">
    <Patio luz="dia" f={f} />
    {kids.map(([x, c, sd], i) => <Pessoa key={i} f={f} x={x} y={1800 - pula * (1 - i * 0.15)} h={KID} {...c} seed={sd} expr={f >= ai ? 'choque' : 'neutro'} look={0} gesto={f >= ai ? 'up' : 'segura'} boca={f >= ai ? 0.9 : 0} />)}
    {kids.map(([x], i) => <Prato key={i} x={x} y={1800 - 330} s={0.6 * (f >= ai ? 0 : 1)} cheio={1} />)}
    {f >= ai && <TextoPalco f={f} t="AI!" x={1104} y={700} de={ai} size={220} rot={-6} cor="#ff4a3a" />}
  </Palco>);
};

// 4: E o ovo frito do pai, feito com pressa, tem gosto de segunda-feira.
const s4 = (f) => {
  const pr = wt(4, 'pressa') - 4, te = wt(4, 'tem') - 3, se = wt(4, 'segunda-feira') - 4;
  if (f < te) return (<Palco cam={[lerp(1300, 1100, ramp(f, 0, te)), 1150, zoom(f, 1.5), 1.3]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <Pessoa f={f} x={lerp(1500, 900, ramp(f, 0, te + 10))} y={1730} h={ADU} {...PAI} seed={4} expr="choque" look={-0.6} run gesto="segura" flip />
    <Frigideira x={lerp(1500, 900, ramp(f, 0, te + 10)) - 30} y={1730 - 290} s={0.8} />
    <LinhasVel f={f} x={lerp(1500, 900, ramp(f, 0, te + 10))} y={1730} h={ADU} dir={1} />
    {f >= pr && <TextoPalco f={f} t="CORRE!" x={1104} y={760} de={pr} size={100} rot={-6} cor="#ffffff" />}
  </Palco>);
  return (<Palco cam={[1104, 1050, zoom(f - te, 1.55) * (1 + 0.1 * pulse(f, se, 12)), 1.35]} luz="vivo">
    <MesaVo f={f} lipe={{expr: f >= se ? 'desconfiado' : 'curioso', braco_d: 1.1, braco_e: 0.3}} vo={{...PAI, expr: 'sorriso', gesto: 'ombros', velho: false, oculos: false}} extra={<Frigideira x={LX} y={1290} s={0.6} />} />
    {f >= se && <TextoPalco f={f} t="SEGUNDA-FEIRA" x={1104} y={720} de={se} size={70} rot={-5} cor="#b8c0cc" />}
  </Palco>);
};

// 5: Só que a comida da vó era diferente. O feijão era salgado. O arroz, molhado. Até o suco tinha gosto de chuva fria.
const s5 = (f) => {
  const di = wt(5, 'diferente') - 4, o = wt(5, 'O') - 3, sa = wt(5, 'salgado') - 4, mo = wt(5, 'molhado') - 4, at = wt(5, 'Ate') - 3, fr = wt(5, 'fria') - 4;
  if (f < o) return (<Palco cam={[lerp(1400, 1150, smooth(ramp(f, 0, o))), 1150, zoom(f, 1.45) * (1 + 0.08 * pulse(f, di, 12)), 1.25]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <Pessoa f={f} x={LX} y={MESA_Y(KID)} h={KID} {...LIPE} seed={2} expr="curioso" look={0.6} gesto="segura" />
    <MesaFrente />
    <Pessoa f={f} x={lerp(1650, 1250, easeOut(ramp(f, 0, 30)))} y={1730} h={ADU} {...VO} seed={6} expr="sorriso" look={-0.7} walk={f < 30 ? 0.4 : 0} gesto="segura" flip />
    <Prato x={lerp(1650, 1250, easeOut(ramp(f, 0, 30))) - 20} y={1730 - 290} s={0.7} />
    <NuvemChuva f={f} x={lerp(1650, 1250, easeOut(ramp(f, 0, 30))) - 20} y={1730 - 480} s={0.55} k={easeOut(ramp(f, di, di + 10))} />
  </Palco>);
  if (f < at) return (<Palco cam={[LX + 50, 1180, zoom(f - o, 2.6) * (1 + 0.1 * pulse(f, f >= mo ? mo : sa, 10)), 2.2, kick(f, sa, 2)]} luz="vivo">
    <MesaVo f={f} lipe={{expr: f >= sa ? 'choque' : 'curioso', braco_d: 1.2, braco_e: 0.3}} vo={{expr: 'sorriso', gesto: 'maos_peito'}} nuvem={1} />
    {f >= sa && f < mo && <TextoPalco f={f} t="SALGADO!" x={LX + 50} y={830} de={sa} size={62} rot={-6} cor="#ffffff" />}
    {f >= mo && <TextoPalco f={f} t="MOLHADO!" x={LX + 50} y={830} de={mo} size={62} rot={6} cor="#8fd0ff" />}
  </Palco>);
  const tr = f >= fr ? 10 * Math.sin(f * 2.2) : 0;
  return (<Palco cam={[1000 + tr * 0.5, 1150, zoom(f - at, 1.9) * (1 + 0.1 * pulse(f, fr, 12)), 1.6]} luz="vivo">
    <MesaVo f={f} lipe={{expr: 'choque', gesto: f >= fr ? 'maos_peito' : 'segura', tilt: tr * 0.4}} vo={{expr: 'sorriso', gesto: 'acena'}}
      extra={<><Copo x={1060} y={1300} s={0.9} /><NuvemChuva f={f} x={1060} y={1010} s={0.6} /></>} />
    {f >= fr && <TextoPalco f={f} t="BRRR!" x={700} y={780} de={fr} size={110} rot={-8} cor="#8fd0ff" />}
  </Palco>);
};

// 6: O Lipe comia rapidinho, olhando o celular, e já pedia pra ir embora.
const s6 = (f) => {
  const ra = wt(6, 'rapidinho') - 4, ce = wt(6, 'celular') - 4, em = wt(6, 'embora') - 4;
  const garfo = 1.0 + 0.5 * Math.abs(Math.sin(f * 0.9));
  return (<Palco cam={[lerp(900, 1150, smooth(ramp(f, 0, D(6)))), 1100, zoom(f, 1.7) * (1 + 0.08 * pulse(f, em, 12)), 1.45]} luz="vivo">
    <MesaVo f={f} lipe={{expr: f >= em ? 'neutro' : 'desconfiado', look: 0.2, braco_d: garfo, braco_e: 0.9}} vo={{expr: 'preocupado', gesto: 'maos_peito', look: -0.8}} nuvem={0.8} />
    <g transform={`translate(${LX - 130},${MESA_Y(KID) - 420}) scale(${pop(f, ce - 6)})`}><Celular x={0} y={0} h={170} /></g>
    {f >= ra && f < em && <TextoPalco f={f} t="NHAC NHAC" x={1020} y={720} de={ra} size={66} rot={-6} cor="#ffffff" />}
    {f >= em && <TextoPalco f={f} t="JÁ ACABEI!" x={1080} y={720} de={em} size={66} rot={6} cor="#ffd640" />}
  </Palco>);
};

// 7: Vó, já vou. Tenho jogo. Já, meu amor? Fica pra sobremesa.
const s7 = (f) => {
  const j2 = wt(7, 'Ja', 1) - 3;
  if (f < j2) return (<>
    <Palco cam={[1250, 1150, zoom(f, 1.55), 1.35]} luz="vivo">
      <Cozinha luz="dia" f={f} />
      <rect x={1700} y={760} width={340} height={800} fill="#a8723f" stroke={INK} strokeWidth={9} /><circle cx={1740} cy={1180} r={16} fill="#ffd640" stroke={INK} strokeWidth={5} />
      <Pessoa f={f} x={1580} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={-0.8} gesto="acena" boca={boca(7, f, 'Vo', 'jogo')} flip walk={0.4} />
      <Pessoa f={f} x={1000} y={1730} h={ADU} {...VO} seed={6} expr="curioso" look={0.8} gesto="segura" />
    </Palco>
    <Balao f={f} t="VÓ, JÁ VOU. TENHO JOGO." x={540} y={380} de={2} size={62} />
  </>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, j2), 1.0]} luz="vivo" desfoque={14}><Cozinha luz="dia" f={f} /></Palco>
    <Close f={f} {...VO} expr="preocupado" look={0.3} s={0.85} boca={boca(7, f, 'Ja', 'sobremesa')} />
    <Balao f={f} t="JÁ, MEU AMOR? FICA PRA SOBREMESA." x={540} y={380} de={j2} size={60} />
  </>);
};

// 8: Ele nunca ficava.
const s8 = (f) => {
  const nu = wt(8, 'nunca') - 4;
  return (<>
    <Palco cam={[lerp(1000, 850, ramp(f, 0, D(8))), 1250, zoom(f, 1.25), 1.15]} luz="tarde">
      <Rua luz="tarde" f={f} scroll={f * 3} />
      <Pessoa f={f} x={1330} y={1790} h={ADU} {...VO} seed={6} expr="preocupado" look={-0.8} gesto="acena" flip />
      <Pudim x={1330 - 30} y={1790 - 290} s={0.5} />
      <Pessoa f={f} x={lerp(1000, 450, ramp(f, 0, D(8)))} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={-0.6} run flip />
      <LinhasVel f={f} x={lerp(1000, 450, ramp(f, 0, D(8)))} y={1800} h={KID} dir={1} />
    </Palco>
    <Selo f={f} t="NUNCA" y={360} de={nu} size={84} cor="#e0302a" />
  </>);
};

// 9: Mas teve um domingo estranho. Choveu tão forte que ele não conseguiu ir embora.
const s9 = (f) => {
  const es = wt(9, 'estranho') - 4, ch = wt(9, 'Choveu') - 3, fo = wt(9, 'forte') - 4, co = wt(9, 'conseguiu') - 4;
  if (f < ch) return (<Palco cam={[1104, 1200, zoom(f, 1.5) * (1 + 0.08 * pulse(f, es, 12)), 1.3]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <Pessoa f={f} x={760} y={1800} h={KID} {...LIPE} seed={2} expr={f >= es ? 'curioso' : 'neutro'} look={-0.8} gesto="segura" flip />
    <Pessoa f={f} x={1400} y={1730} h={ADU} {...VO} seed={6} expr="curioso" look={-0.6} gesto="maos_peito" flip />
    <Chuva f={f} k={ramp(f, es, es + 10) * 0.6} n={30} />
  </Palco>);
  const vento = f >= co ? easeOut(ramp(f, co, co + 10)) : 0;
  return (<Palco cam={[1104 + kick(f, fo, 14), 1250, zoom(f - ch, 1.4) * (1 + 0.1 * pulse(f, fo, 10)), 1.25, kick(f, fo, 3)]} luz="noite_fab" flash={pulse(f, fo, 4) * 0.7}>
    <Rua luz="noite" f={f} estrelas={false} />
    <rect x={0} y={0} width={2208} height={2208} fill="#1a2240" opacity={0.35} />
    <Pessoa f={f} x={1104 - 120 * vento} y={1800} h={KID} {...LIPE} seed={2} expr="choque" look={0.6} gesto="up" tilt={-10 * vento} />
    <g transform={`translate(${1104 - 120 * vento},${1800 - 820}) rotate(${-30 + 200 * vento})`}>
      <path d="M-220,0 Q0,-200 220,0 Z" fill="#e0463a" stroke={INK} strokeWidth={9} strokeLinejoin="round" /><line x1={0} y1={-130} x2={0} y2={240} stroke={INK} strokeWidth={14} />
    </g>
    <Chuva f={f} k={1} n={90} />
    {f >= fo && <TextoPalco f={f} t="CABRUM!" x={1104} y={620} de={fo} size={120} rot={-6} cor="#fff6a8" />}
  </Palco>);
};

// 10: A vó fritou bolinho de chuva com ele do lado. E o bolinho era o mais doce que ele já tinha comido na vida.
const s10 = (f) => {
  const bo = wt(10, 'bolinho') - 4, la = wt(10, 'lado') - 4, e = wt(10, 'E') - 3, dc = wt(10, 'doce') - 4;
  if (f < e) return (<Palco cam={[1250, 1200, zoom(f, 1.55) * (1 + 0.08 * pulse(f, bo, 12)), 1.35]} luz="tarde">
    <Cozinha luz="tarde" f={f} />
    <Chuva f={f} k={0.4} n={14} />
    <Fogao f={f} x0={1000} x1={1440} y={1480} />
    <Frigideira x={1220} y={1460} s={0.8} ovo={false} bolinhos={4} f={f} />
    <Pessoa f={f} x={800} y={1790} h={ADU} {...VO} seed={6} expr="sorriso" look={0.6} gesto="aponta" boca={0.3 * Math.abs(Math.sin(f * 0.4))} />
    <Pessoa f={f} x={1650} y={1800 - Math.abs(Math.sin(f * 0.3)) * 40} h={KID} {...LIPE} seed={2} expr="sorriso" look={-0.6} gesto={f >= la ? 'comemora' : 'segura'} flip boca={0.5 * Math.abs(Math.sin(f * 0.5))} />
    <Poeira f={f} x={1220} y={1300} de={la} r={300} n={18} />
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, e), 1.0]} luz="tarde" desfoque={14}><Cozinha luz="tarde" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="sorriso" look={0} s={0.85} boca={f >= e + 4 ? 0.4 * Math.abs(Math.sin(f * 0.5)) : 0} />
    <Tela><g transform={`translate(540,1500) scale(${pop(f, e)})`}><circle cx={0} cy={0} r={70} fill="#c9893a" stroke={INK} strokeWidth={8} /><circle cx={-20} cy={-20} r={10} fill="#fff6e2" /><circle cx={22} cy={-6} r={8} fill="#fff6e2" /></g>
      {f >= dc && [[300, 700], [800, 760], [250, 1150], [850, 1200]].map(([x, y], i) => <Brilho key={i} x={x} y={y} r={40 + 12 * Math.sin(f * 0.3 + i)} />)}</Tela>
    <Selo f={f} t="O MAIS DOCE DA VIDA" y={360} de={dc} size={66} cor="#e0583a" />
  </>);
};

// 11: O Lipe achou que foi sorte. Que a vó estava desaprendendo a cozinhar, e só acertava de vez em quando.
const s11 = (f) => {
  const so = wt(11, 'sorte') - 4, que = wt(11, 'Que') - 3, de = wt(11, 'desaprendendo') - 4, ac = wt(11, 'acertava') - 4;
  if (f < que) return (<Palco cam={[1104, 1250, zoom(f, 1.6) * (1 + 0.1 * pulse(f, so, 12)), 1.4]} luz="vivo">
    <Quintal luz="dia" f={f} />
    <Pessoa f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr="desconfiado" look={0.4} gesto="ombros" />
    {f >= so && <TextoPalco f={f} t="SORTE?" x={1104} y={900} de={so} size={120} rot={-6} cor="#ffd640" />}
  </Palco>);
  return (<>
    <Palco cam={[1600, 1250, zoom(f - que, 1.6) * (1 + 0.08 * pulse(f, ac, 12)), 1.4]} luz="vivo">
      <CozinhaVo f={f} voExpr={f >= ac ? 'choque' : 'curioso'} voLook={0.9} cadeira={false} />
      {f >= ac && <Pufe f={f} x={PAN[0]} y={PAN[1] - 150} de={ac} r={200} />}
      {f >= ac && <TextoPalco f={f} t="PUF!" x={PAN[0] - 100} y={PAN[1] - 400} de={ac} size={100} rot={8} cor="#ffffff" />}
    </Palco>
    <Selo f={f} t="DESAPRENDENDO?" y={360} de={de} size={68} cor="#8a5a32" />
  </>);
};

// 12: No domingo seguinte, ele empurrou o prato e falou: Vó, sua comida tá ruim. Eu não quero mais vir.
const s12 = (f) => {
  const em = wt(12, 'empurrou') - 4, vo = wt(12, 'Vo') - 3;
  const t = easeOut(ramp(f, em, em + 10));
  if (f < vo) return (<Palco cam={[1104 + kick(f, em + 8, 10), 1150, zoom(f, 1.3), 1.15]} luz="vivo">
    <MesaVo f={f} lipe={{expr: 'bravo', braco_d: f >= em ? 1.6 : 0.5, braco_e: 0.3}} vo={{expr: f >= em + 8 ? 'choque' : 'sorriso', gesto: 'maos_peito'}} pratoX={lerp(LX, 1140, t)} />
    {f >= em && <TextoPalco f={f} t="VUPT!" x={1104} y={820} de={em + 4} size={80} rot={-6} cor="#ffffff" />}
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, vo), 1.0]} luz="vivo" desfoque={14}><Cozinha luz="dia" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="bravo" look={0.4} s={0.85} shake={0.4} boca={boca(12, f, 'Vo', 'vir')} />
    <Balao f={f} t="VÓ, SUA COMIDA TÁ RUIM. EU NÃO QUERO MAIS VIR." x={540} y={380} de={vo} size={58} />
  </>);
};

// 13: A vó não respondeu. Só guardou o prato na geladeira, com um papelzinho escrito: do Lipe.
const s13 = (f) => {
  const so = wt(13, 'So') - 3, ge = wt(13, 'geladeira') - 4, li = wt(13, 'Lipe') - 4;
  if (f < so) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="vivo" desfoque={14}><Cozinha luz="dia" f={f} /></Palco>
    <Close f={f} {...VO} expr="preocupado" look={-0.3} s={0.85} lagrima={0.4} />
  </>);
  const pz = ramp(f, so + 10, ge + 10);
  return (<Palco cam={[lerp(1400, 1600, smooth(ramp(f, so, li))), 1200, zoom(f - so, 1.55) * (1 + 0.1 * pulse(f, li, 12)), 1.35]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <Geladeira x={1750} aberta={easeOut(ramp(f, so, so + 10))} />
    <Prato x={lerp(1240, 1700, pz)} y={lerp(1450, 1140, pz)} s={0.6} />
    {f >= li && <Papelzinho x={1700} y={1060} s={0.9 * pop(f, li)} />}
    <Pessoa f={f} x={1240} y={1790} h={ADU} {...VO} seed={6} expr="preocupado" look={0.8} gesto={pz < 1 ? 'segura' : 'maos_peito'} blink={f >= li} />
  </Palco>);
};

// 14: No outro domingo, ele não foi. A mãe trouxe uma marmita da vó.
const s14 = (f) => {
  const fo = wt(14, 'foi') - 4, a = wt(14, 'A') - 3, ma = wt(14, 'marmita') - 4;
  if (f < a) return (<>
    <Palco cam={[1104, 1150, zoom(f, 1.6), 1.35]} luz="vivo">
      <Sala luz="dia" f={f} parede="#d6ecd8" />
      <Pessoa f={f} x={1050} y={1330 + 0.28 * KID} h={KID} {...LIPE} seed={2} expr="neutro" look={-0.3} braco_d={1.0} braco_e={0.9} />
      <SofaFrente />
      <Celular x={1000} y={1100} h={150} />
    </Palco>
    <Selo f={f} t="NÃO FOI" y={360} de={fo} size={80} cor="#e0302a" />
  </>);
  return (<Palco cam={[lerp(1300, 1250, ramp(f, a, D(14))), 1150, zoom(f - a, 1.55) * (1 + 0.1 * pulse(f, ma, 12)), 1.35]} luz="vivo">
    <Sala luz="dia" f={f} parede="#d6ecd8" />
    <Pessoa f={f} x={1000} y={1330 + 0.28 * KID} h={KID} {...LIPE} seed={2} expr="curioso" look={0.8} gesto="segura" />
    <SofaFrente />
    <Pessoa f={f} x={lerp(1800, 1450, easeOut(ramp(f, a, a + 30)))} y={1790} h={ADU} {...MAE} seed={5} expr="sorriso" look={-0.7} walk={f < a + 30 ? 0.4 : 0} gesto="segura" flip />
    <Marmita x={lerp(1800, 1450, easeOut(ramp(f, a, a + 30))) - 20} y={1790 - 280} s={0.6} />
  </Palco>);
};

// 15: O Lipe deu uma garfada. E sentiu um gosto tão forte de chuva que os olhos dele encheram d'água.
const s15 = (f) => {
  const ga = wt(15, 'garfada') - 4, e = wt(15, 'E') - 3, ch = wt(15, 'chuva') - 4, ol = wt(15, 'olhos') - 4;
  if (f < e) return (<Palco cam={[1000, 1100, zoom(f, 1.9) * (1 + 0.08 * pulse(f, ga, 12)), 1.6]} luz="tarde">
    <Cozinha luz="tarde" f={f} />
    <Pessoa f={f} x={1000} y={MESA_Y(KID)} h={KID} {...LIPE} seed={2} expr="neutro" look={0.2} braco_d={f >= ga ? 1.4 : 0.6} braco_e={0.3} boca={f >= ga ? 0.4 : 0} />
    <MesaFrente />
    <Marmita x={1000} y={1320} s={0.75} aberta={1} />
    <NuvemChuva f={f} x={1000} y={1080} s={0.6} k={easeOut(ramp(f, ga, ga + 10))} />
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, e), 1.0]} luz="tarde" desfoque={14}><Cozinha luz="tarde" f={f} /></Palco>
    <Close f={f} {...LIPE} expr={f >= ol ? 'preocupado' : 'choque'} look={0} s={0.85} lagrima={ramp(f, ol, ol + 20)} />
    <Tela><NuvemChuva f={f} x={540} y={560} s={1.2} k={easeOut(ramp(f, ch, ch + 10))} /></Tela>
  </>);
};

// 16: Ele correu até a casa da vó. E pela janela da cozinha, viu tudo.
const s16 = (f) => {
  const e = wt(16, 'E') - 3, ja = wt(16, 'janela') - 4, tu = wt(16, 'tudo') - 4;
  if (f < e) return (<Palco cam={[1104, 1300, zoom(f, 1.3), 1.15]} luz="tarde">
    <Rua luz="tarde" f={f} scroll={f * 30} />
    <Pessoa f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr="preocupado" look={0.6} run />
    <LinhasVel f={f} x={1104} y={1800} h={KID} dir={-1} n={8} />
  </Palco>);
  return (<Palco cam={[lerp(1000, 1250, smooth(ramp(f, e, tu))), 1150, zoom(f - e, 1.4) * (1 + 0.1 * pulse(f, tu, 12)), 1.25]} luz="tarde">
    <Fachada f={f} luz="tarde" />
    <Pessoa f={f} x={800} y={1800 - 40 * ramp(f, e, ja)} h={KID} {...LIPE} seed={2} expr={f >= tu ? 'choque' : 'curioso'} look={1} gesto="segura" />
  </Palco>);
};

// 17: A vó cozinhava sozinha, conversando com a cadeira vazia: Será que hoje ele fica pra sobremesa?
const Moldura = () => (<g>
  <path fillRule="evenodd" d="M-400,-400 H2608 V2608 H-400 Z M260,330 H1950 V1720 H260 Z" fill="#f4d27a" stroke={INK} strokeWidth={10} />
  <rect x={260} y={330} width={1690} height={1390} fill="none" stroke="#2f6fb0" strokeWidth={40} />
  <rect x={210} y={1700} width={1790} height={70} rx={14} fill="#2f6fb0" stroke={INK} strokeWidth={9} />
</g>);
const s17 = (f) => {
  const so = wt(17, 'sozinha') - 4, va = wt(17, 'vazia') - 4, se = wt(17, 'Sera') - 3;
  if (f < se) return (<Palco cam={[lerp(1300, 1104, smooth(ramp(f, 0, va))), 1100, zoom(f, 1.25), 1.05]} luz="tarde">
    <CozinhaVo f={f} luz="tarde" voExpr="preocupado" voLook={f >= va ? -0.9 : 0.7} />
    <circle cx={LX} cy={1150} r={260} fill="url(#kLuzAmarela)" opacity={ramp(f, va, va + 8)} />
    <Moldura />
    {f >= va && <TextoPalco f={f} t="VAZIA" x={LX} y={880} de={va} size={80} rot={-6} cor="#ffffff" />}
  </Palco>);
  return (<>
    <Palco cam={[1250, 1050, zoom(f - se, 1.75), 1.5]} luz="tarde">
      <CozinhaVo f={f} luz="tarde" voExpr="preocupado" voLook={-0.9} voBoca={boca(17, f, 'Sera', 'sobremesa') * 0.6} mexe={false} />
      <Moldura />
    </Palco>
    <Balao f={f} t="SERÁ QUE HOJE ELE FICA PRA SOBREMESA?" x={540} y={380} de={se} size={54} />
  </>);
};

// 18: E a cada mexida na panela, uma lágrima pequenininha caía no feijão.
const s18 = (f) => {
  const me = wt(18, 'mexida') - 4, la = wt(18, 'lagrima') - 4, fe = wt(18, 'feijao') - 4;
  const sv = ADU / 760, olho = [1520 + 30 * sv * 1.2, 1790 - 620 * sv];
  const tg = ramp(f, la, fe);
  const gx = lerp(olho[0], PAN[0] - 40, tg), gy = lerp(olho[1], PAN[1] - 125, tg * tg);
  return (<Palco cam={[lerp(1600, 1760, smooth(ramp(f, 0, D(18)))), lerp(1050, 1150, smooth(ramp(f, la, fe))), zoom(f, 2.1) * (1 + 0.08 * pulse(f, fe, 12)), 1.8]} luz="tarde">
    <CozinhaVo f={f} luz="tarde" voExpr="preocupado" voLook={0.9} voLag={0.8} nuvem={easeOut(ramp(f, fe, fe + 14)) * 0.8} cadeira={false} />
    {f >= la && f < fe + 2 && <path transform={`translate(${gx},${gy}) scale(1.3)`} d="M0,-22 Q16,0 0,14 Q-16,0 0,-22 Z" fill="#8fd0ff" stroke={INK} strokeWidth={4} />}
    {f >= fe && <TextoPalco f={f} t="PLIC" x={PAN[0] - 200} y={PAN[1] - 260} de={fe} size={70} rot={-8} cor="#8fd0ff" />}
  </Palco>);
};

// 19: A comida nunca tinha sido ruim. Tinha gosto de saudade. Saudade dele.
const s19 = (f) => {
  const ru = wt(19, 'ruim') - 4, ti = wt(19, 'Tinha') - 3, sa = wt(19, 'saudade') - 4, s2 = wt(19, 'Saudade', 1) - 3;
  if (f < ti) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="tarde" desfoque={14}><Fachada f={f} luz="tarde" /></Palco>
    <Close f={f} {...LIPE} expr="choque" look={0.5} s={0.85} lagrima={0.5} />
  </>);
  return (<>
    <Palco cam={[1104, 1150, zoom(f - ti, 1.6) * (1 + 0.1 * pulse(f, s2, 12)), 1.4]} luz="tarde">
      <Fachada f={f} luz="tarde" />
      <Pessoa f={f} x={800} y={1760} h={KID} {...LIPE} seed={2} expr="preocupado" look={1} gesto="maos_peito" lagrima={(f / 40) % 1} />
      <Poeira f={f} x={1350} y={900} de={sa} r={300} n={16} cor="#8fd0ff" />
    </Palco>
    {f < s2 ? <Selo f={f} t="SAUDADE" y={360} de={sa} size={84} cor="#4d79b3" /> : <Selo key="dele" f={f} t="SAUDADE DELE" y={360} de={s2} size={84} cor="#e0583a" rot={4} />}
  </>);
};

// 20: A vó sentia falta do Lipe no minuto em que ele ia embora. E cozinhava a semana inteira assim.
const s20 = (f) => {
  const fa = wt(20, 'falta') - 4, mi = wt(20, 'minuto') - 4, e = wt(20, 'E') - 3, se = wt(20, 'semana') - 4;
  if (f < e) return (<Palco cam={[lerp(1300, 1500, smooth(ramp(f, 0, e))), 1150, zoom(f, 1.45) * (1 + 0.08 * pulse(f, mi, 12)), 1.3]} luz="tarde">
    <Rua luz="tarde" f={f} />
    <Pessoa f={f} x={1550} y={1790} h={ADU} {...VO} seed={6} expr={f >= mi ? 'preocupado' : 'sorriso'} look={-0.8} gesto="acena" flip />
    <NuvemChuva f={f} x={1550} y={560} s={0.9} k={easeOut(ramp(f, mi, mi + 12))} />
    <Pessoa f={f} x={lerp(1150, 400, ramp(f, 0, e))} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={-0.6} run flip />
  </Palco>);
  const n = Math.min(3, Math.floor((f - se) / 9));
  const luz = n <= 0 ? 'noite_fab' : ['noite_fab', 'vivo', 'tarde', 'noite_fab'][n];
  return (<>
    <Palco cam={[1700, 1150, zoom(f - e, 1.6 + 0.08 * Math.max(0, n)), 1.4, (Math.max(0, n) % 2 ? 2 : -2)]} luz={luz}>
      <CozinhaVo f={f + 40 * Math.max(0, n)} luz={luz} voExpr="preocupado" voLook={0.9} nuvem={1} cadeira={false} />
    </Palco>
    <Selo f={f} t="A SEMANA INTEIRA" y={360} de={se} size={70} cor="#4d79b3" />
  </>);
};

// 21: E o bolinho doce? Não foi sorte. Foi o único dia em que ele ficou.
const s21 = (f) => {
  const dc = wt(21, 'doce') - 4, so = wt(21, 'sorte') - 4, fo = wt(21, 'Foi') - 3, fi = wt(21, 'ficou') - 4;
  if (f < fo) return (<Palco cam={[1250, 1200, zoom(f, 1.7) * (1 + 0.08 * pulse(f, so, 12)), 1.45]} luz="tarde">
    <Cozinha luz="tarde" f={f} />
    <Chuva f={f} k={0.35} n={14} />
    <MesaFrente />
    <Bolinhos x={1104} y={1300} s={1.0} f={f} />
    <Pessoa f={f} x={1600} y={1790} h={ADU} {...VO} seed={6} expr="sorriso" look={-0.6} gesto="maos_peito" flip />
    {f >= dc && <TextoPalco f={f} t="?" x={1104} y={900} de={dc} size={150} rot={8} cor="#ffd640" />}
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, fo), 1.0]} luz="tarde" desfoque={14}><Cozinha luz="tarde" f={f} /></Palco>
    <Close f={f} {...VO} expr="sorriso" look={0} s={0.85} lagrima={0.4} />
    <Tela>{[[250, 800], [830, 760], [200, 1250], [880, 1300]].map(([x, y], i) => <Brilho key={i} x={x} y={y} r={36 + 10 * Math.sin(f * 0.3 + i)} />)}</Tela>
    <Selo f={f} t="O ÚNICO DIA QUE ELE FICOU" y={360} de={fi} size={56} cor="#e0583a" />
  </>);
};

// 22: O Lipe entrou, pegou um avental e falou: Vó, hoje eu cozinho com você. E fico pra sobremesa.
const s22 = (f) => {
  const en = wt(22, 'entrou') - 4, av = wt(22, 'avental') - 4, vo = wt(22, 'Vo') - 3;
  if (f < vo) {
    const lx = lerp(2050, 1250, easeOut(ramp(f, 0, av)));
    return (<Palco cam={[lerp(1650, 1450, ramp(f, 0, vo)), 1150, zoom(f, 1.45), 1.3]} luz="tarde">
      <CozinhaVo f={f} luz="tarde" voExpr={f >= en + 6 ? 'choque' : 'preocupado'} voLook={f >= en + 6 ? -0.9 : 0.8} nuvem={1 - 0.4 * ramp(f, av, vo)} cadeira={false} mexe={f < en + 6} />
      <Pessoa f={f} x={lx} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={-0.6} walk={f < av ? 0.5 : 0} gesto={f >= av ? 'comemora' : null} flip />
      {f >= av && <g transform={`translate(${lx},${1800 - 300}) scale(${pop(f, av)}) translate(${-lx},${-1500})`}><AventalP x={lx} y={1800} h={KID} /></g>}
      {f >= av && <Brilho x={lx + 120} y={1300} r={40} />}
    </Palco>);
  }
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, vo), 1.0]} luz="tarde" desfoque={14}><Cozinha luz="tarde" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="sorriso" look={0.3} s={0.85} lagrima={0.3} boca={boca(22, f, 'Vo', 'sobremesa')} />
    <Tela><g transform={`translate(540,${1152 + 575 * 2.34}) scale(2.34)`}>
      <path d="M-150,-330 L150,-330 L190,400 L-190,400 Z" fill="#ffffff" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <rect x={-70} y={-200} width={140} height={90} rx={14} fill="#ffd0dc" stroke={INK} strokeWidth={7} /></g></Tela>
    <Balao f={f} t="VÓ, HOJE EU COZINHO COM VOCÊ. E FICO PRA SOBREMESA." x={540} y={380} de={vo} size={54} />
  </>);
};

// 23: Os dois mexeram a panela juntos, rindo. E naquele domingo, a família inteira provou e disse: Tem gosto de domingo.
const Familia = ({f, comendo = 0, festa = false}) => {
  const lugares = [[760, MAE, 5, 900], [1000, LIPE, 2, KID], [1240, VO, 6, 900], [1480, PAI, 4, 900]];
  return (<g>
    <Cozinha luz="tarde" f={f} />
    {lugares.map(([x, c, sd, h], i) => <Pessoa key={i} f={f} x={x} y={MESA_Y(h)} h={h} {...c} seed={sd} expr={festa ? 'sorriso' : comendo > 0.5 ? 'curioso' : 'sorriso'} look={i < 2 ? 0.4 : -0.4}
      gesto={festa ? 'comemora' : null} braco_d={festa ? null : 0.3 + comendo * 1.1} braco_e={festa ? null : 0.3} boca={festa ? 0.5 + 0.5 * Math.abs(Math.sin(f * 0.5 + i)) : 0} />)}
    {c_avental(f)}
    <MesaFrente />
    <Panela x={1104} y={1330} s={0.8} conteudo="#6b3a1e" />
    <Vapor f={f} x={1104} y={1200} tipo="coracao" s={1.0} />
    {lugares.map(([x], i) => <Prato key={i} x={x} y={1318} s={0.55} />)}
  </g>);
};
const c_avental = (f) => <AventalP x={1000} y={MESA_Y(KID)} h={KID} />;
const s23 = (f) => {
  const ju = wt(23, 'juntos') - 4, ri = wt(23, 'rindo') - 4, e = wt(23, 'E') - 3, pr = wt(23, 'provou') - 4, te = wt(23, 'Tem') - 3, d2 = wt(23, 'domingo', 1) - 4;
  if (f < e) {
    const a = 1.1 + 0.15 * Math.sin(f * 0.35);
    return (<Palco cam={[1560, 1200, zoom(f, 1.4) * (1 + 0.08 * pulse(f, ri, 12)), 1.25]} luz="tarde">
      <CozinhaVo f={f} luz="tarde" voExpr="sorriso" voLook={0.5} voBoca={f >= ri ? 0.5 + 0.5 * Math.abs(Math.sin(f * 0.5)) : 0} nuvem={1 - easeOut(ramp(f, ju, ju + 10))} cadeira={false} />
      <Pessoa f={f} x={1230} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} braco_d={a} braco_e={0.4} boca={f >= ri ? 0.5 + 0.5 * Math.abs(Math.sin(f * 0.5 + 1)) : 0} />
      <AventalP x={1230} y={1800} h={KID} />
      <Pufe f={f} x={PAN[0]} y={PAN[1] - 380} de={ju} r={160} />
      <Vapor f={f} x={PAN[0]} y={PAN[1] - 140} tipo="coracao" s={1.0} />
      {f >= ri && <TextoPalco f={f} t="HAHAHA!" x={1560} y={760} de={ri} size={100} rot={-6} cor="#ffd640" />}
    </Palco>);
  }
  if (f < te) return (<Palco cam={[1104, 1100, zoom(f - e, 1.45) * (1 + 0.08 * pulse(f, pr, 12)), 1.25]} luz="tarde">
    <Familia f={f} comendo={ramp(f, pr - 6, pr + 6)} />
  </Palco>);
  return (<Palco cam={[1104, 1050, zoom(f - te, 1.3) * (1 + 0.1 * pulse(f, d2, 12)), 1.15]} luz="tarde" flash={pulse(f, te, 4) * 0.25}>
    <Familia f={f} festa />
    <Confete f={f} x={1104} y={150} de={te} n={80} larg={1500} seed="dom" />
    <TextoPalco f={f} t="TEM GOSTO DE DOMINGO!" x={1104} y={700} de={te + 2} size={90} rot={-5} cor="#ffd640" />
  </Palco>);
};

// 24: Vó não cozinha só comida. Cozinha esperando você. Fica pra sobremesa.
const s24 = (f) => {
  const c2 = wt(24, 'Cozinha', 1) - 3;
  const z = f < c2 ? 1.35 * (1 + 0.0015 * f) : 1.6 * (1 + 0.0015 * (f - c2));
  return (<>
    <Palco cam={[f < c2 ? 1104 : 1180, f < c2 ? 1150 : 1080, z, z * 0.8]} luz="tarde">
      <Familia f={f} festa={false} comendo={0} />
      <Pudim x={1104} y={1300} s={0.0 + 0.7 * pop(f, 4)} />
      <Brilho x={1180} y={1080} r={30 + 8 * Math.sin(f * 0.3)} />
    </Palco>
    <Moral f={f} de={4} size={70} linhas={['VÓ NÃO COZINHA SÓ', 'COMIDA. COZINHA', '*ESPERANDO* VOCÊ.', 'FICA PRA *SOBREMESA*.']} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24];
