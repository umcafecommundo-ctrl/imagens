// Fábula "A borboleta azul" (15/12/2026) — original, com as MUDANÇAS DE 05/12 e de 13/12 (teste 13/12).
// Nesta cidade, tudo que falam de você vira borboleta. O Lipe tem uma azul que ninguém sabe o que é.
// Reviravolta: azul não era tristeza, era saudade. O Téo ia mudar de cidade.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, Quarto, Rua, Patio, Escola, SalaAula, CarteirasFrente, Janela, Relogio,
  Brilho, Poeira, Pufe, TextoPalco, LinhasVel, Bola, Ceu, Casas, LIPE, LIPE_PIJAMA, GENTE, KID, ADU, INK, mul,
  wt, boca, dur, lerp, ramp, smooth, easeOut, pop, kick, pulse, camClose, clamp, rnd} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const TEO = {pele: '#a86b45', cabelo: '#1e1a18', penteado: 'curto', roupa: '#3aa0b0', calca: '#4a4036', oculos: true};
const MAE_T = GENTE[1];
const DUDA = GENTE[4];
const fala = (f, a = 0.5) => a * (0.4 + 0.6 * Math.abs(Math.sin(f * 0.45)));
const Tela = ({children}) => (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>{children}</svg>);

// ---------------------------------------------------------------- borboleta
const AZ = '#3f86d8', AM = '#ffd23f', CZ = '#9aa0a8';
const CLARO = {[AZ]: '#bfe1ff', [AM]: '#fff3a8', [CZ]: '#d6d9dd'};
const Borb = ({x, y, f = 0, cor = AZ, s = 1, rot = 0, seed = 0, bate = 0.55, brilho = false}) => {
  const w = 0.28 + 0.72 * Math.abs(Math.sin(f * bate + seed * 1.7));
  const cl = CLARO[cor] || '#ffffff';
  return (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
    {brilho && <circle r={110} fill="url(#kBrilho)" opacity={0.7} />}
    <g transform={`scale(${w},1)`}>
      {[-1, 1].map((k) => <g key={k}>
        <ellipse cx={k * 58} cy={-28} rx={62} ry={50} transform={`rotate(${k * 22},${k * 58},-28)`} fill={cor} stroke={INK} strokeWidth={7} />
        <ellipse cx={k * 42} cy={36} rx={40} ry={34} fill={mul(cor, 0.85)} stroke={INK} strokeWidth={7} />
        <circle cx={k * 66} cy={-34} r={17} fill={cl} stroke={INK} strokeWidth={4} />
        <circle cx={k * 44} cy={40} r={10} fill={cl} />
      </g>)}
    </g>
    <ellipse cx={0} cy={4} rx={12} ry={52} fill={INK} />
    <path d="M-4,-44 Q-22,-88 -38,-96 M4,-44 Q22,-88 38,-96" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
    <circle cx={-38} cy={-96} r={8} fill={INK} /><circle cx={38} cy={-96} r={8} fill={INK} />
  </g>);
};
/** voo em volta de um ponto */
const voo = (f, seed, cx, cy, rx = 130, ry = 70) => [cx + rx * Math.sin(f * 0.07 + seed), cy + ry * Math.sin(f * 0.11 + seed * 2.3)];
/** voo de A até B com balanço */
const traj = (f, f0, f1, a, b, seed = 0, arco = 140) => {
  const t = smooth(ramp(f, f0, f1));
  return [lerp(a[0], b[0], t) + 30 * Math.sin(f * 0.3 + seed), lerp(a[1], b[1], t) - arco * Math.sin(t * Math.PI) + 25 * Math.sin(f * 0.4 + seed)];
};
const Bv = ({f, p, cor = AZ, s = 0.8, seed = 0, brilho = false}) => <Borb x={p[0]} y={p[1]} f={f} cor={cor} s={s} seed={seed} rot={12 * Math.sin(f * 0.15 + seed)} brilho={brilho} />;
/** borboletas pousadas no cabelo (n delas), x,y = pés de um KID */
const NoCabelo = ({f, x, y, n = 11, s = 0.32, voa = 0}) => (<g>{Array.from({length: n}, (_, i) => {
  const a = -Math.PI * (0.08 + 0.84 * i / Math.max(1, n - 1)), r = 175 + 20 * (i % 2);
  const bx = x + r * Math.cos(a) * 1.05, by = y - 545 + r * Math.sin(a) * 0.8;
  const dy = -voa * (300 + 120 * rnd(`v${i}`)), dx = voa * (rnd(`h${i}`) - 0.5) * 500;
  return <Borb key={i} x={bx + dx} y={by + dy} f={f} cor={AZ} s={s} seed={i} bate={voa > 0 ? 0.6 : 0.12} rot={(a + Math.PI / 2) * 40} />;
})}</g>);

// ---------------------------------------------------------------- cenários e objetos novos
const Caixa = ({x, y, w = 300, h = 240, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot})`}>
  <rect x={-w / 2} y={-h} width={w} height={h} fill="#c8955c" stroke={INK} strokeWidth={9} />
  <rect x={-w / 2} y={-h} width={w} height={h * 0.18} fill="#b5824b" stroke={INK} strokeWidth={7} />
  <rect x={-18} y={-h} width={36} height={h} fill="#e8d3a6" opacity={0.85} />
</g>);
const Banheiro = () => (<g>
  <rect x={0} y={0} width={2208} height={1560} fill="#bfe6ee" />
  {Array.from({length: 12}, (_, j) => <line key={`a${j}`} x1={0} y1={j * 130} x2={2208} y2={j * 130} stroke="#a5d4de" strokeWidth={5} />)}
  {Array.from({length: 18}, (_, i) => <line key={`b${i}`} x1={i * 130} y1={0} x2={i * 130} y2={1560} stroke="#a5d4de" strokeWidth={5} />)}
  <rect x={0} y={1560} width={2208} height={648} fill="#e8eef2" />
  {Array.from({length: 18}, (_, i) => <line key={`c${i}`} x1={i * 130} y1={1560} x2={i * 130 - 80} y2={2208} stroke="#cdd8de" strokeWidth={5} />)}
  <line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} />
  <rect x={430} y={560} width={420} height={520} rx={30} fill="#d8f0f8" stroke={INK} strokeWidth={10} />
  <path d="M470,620 L560,620 L470,760 Z" fill="#fff" opacity={0.6} />
  <rect x={400} y={1230} width={480} height={330} fill="#f4f1ea" stroke={INK} strokeWidth={9} />
  <path d="M380,1200 L900,1200 L870,1260 L410,1260 Z" fill="#ffffff" stroke={INK} strokeWidth={9} />
  <rect x={620} y={1130} width={36} height={80} fill="#9aa4ae" stroke={INK} strokeWidth={6} />
  <rect x={1480} y={640} width={460} height={920} fill="#3a3f52" stroke={INK} strokeWidth={10} />
  <polygon points="1940,640 2150,600 2150,1600 1940,1560" fill="#e8b46a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <circle cx={2110} cy={1100} r={18} fill="#ffd640" stroke={INK} strokeWidth={6} />
  <rect x={1100} y={700} width={40} height={360} fill="#e06a55" stroke={INK} strokeWidth={6} />
</g>);
const CaixaSom = ({x, y, s = 1, f = 0}) => { const b = 1 + 0.06 * Math.abs(Math.sin(f * 0.5));
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-140} y={-460} width={280} height={460} rx={20} fill="#2a2d3a" stroke={INK} strokeWidth={9} />
    <circle cx={0} cy={-320} r={80 * b} fill="#4a4f62" stroke={INK} strokeWidth={8} /><circle cx={0} cy={-320} r={30} fill="#2a2d3a" />
    <circle cx={0} cy={-120} r={55 * b} fill="#4a4f62" stroke={INK} strokeWidth={8} />
  </g>); };
const Nota = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <ellipse cx={0} cy={0} rx={34} ry={24} fill={INK} transform="rotate(-20)" /><rect x={26} y={-130} width={12} height={130} fill={INK} /><path d="M38,-130 Q90,-110 70,-60" stroke={INK} strokeWidth={12} fill="none" /></g>);
const Banco = ({x = 1350, y = 1500}) => (<g>
  <rect x={x - 330} y={y - 20} width={660} height={50} rx={12} fill="#c0453a" stroke={INK} strokeWidth={9} />
  {[-280, 280].map((d) => <rect key={d} x={x + d - 20} y={y + 30} width={40} height={250} fill="#6f4a2a" stroke={INK} strokeWidth={7} />)}
</g>);
const Garagem = ({f}) => (<g>
  <rect x={0} y={0} width={2208} height={1560} fill="#c9c4b8" />
  <rect x={0} y={1500} width={2208} height={60} fill="#b0aa9c" />
  {Array.from({length: 8}, (_, i) => <rect key={i} x={120} y={200 + i * 70} width={600} height={50} fill="#9aa0a8" stroke={INK} strokeWidth={5} />)}
  <rect x={100} y={180} width={640} height={600} fill="none" stroke={INK} strokeWidth={10} />
  <rect x={0} y={1560} width={2208} height={648} fill="#9a9a96" /><line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} />
  <rect x={850} y={900} width={340} height={30} fill="#8a5a32" stroke={INK} strokeWidth={7} />
  <circle cx={950} cy={860} r={40} fill="#e06a55" stroke={INK} strokeWidth={6} /><rect x={1060} y={820} width={70} height={80} fill="#5aa36f" stroke={INK} strokeWidth={6} />
  <line x1={1104} y1={0} x2={1104} y2={280} stroke={INK} strokeWidth={6} /><circle cx={1104} cy={300} r={36} fill="#ffe9a8" stroke={INK} strokeWidth={6} />
</g>);
const Pilha = () => (<g>
  <Caixa x={1420} y={1800} w={340} h={260} /><Caixa x={1780} y={1800} w={320} h={240} /><Caixa x={1600} y={1540} w={300} h={230} rot={-3} />
  <Caixa x={1950} y={1560} w={260} h={220} rot={4} /><Caixa x={1520} y={1310} w={260} h={200} rot={3} /><Caixa x={1800} y={1340} w={240} h={200} rot={-4} />
</g>);
const CasaTeo = ({f}) => (<g>
  <Ceu luz="noite" f={f} />
  <Casas luz="noite" f={f} scroll={600} />
  <rect x={1050} y={560} width={1000} height={900} fill="#6f8fb0" stroke={INK} strokeWidth={10} />
  <polygon points="1000,580 1550,240 2100,580" fill="#7a3a2f" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <rect x={1250} y={720} width={300} height={260} fill="#ffe08a" stroke={INK} strokeWidth={9} />
  <line x1={1400} y1={720} x2={1400} y2={980} stroke="#f4f1ea" strokeWidth={10} /><circle cx={1400} cy={850} r={260} fill="url(#kLuzAmarela)" />
  <rect x={1700} y={1100} width={200} height={360} fill="#8a5a32" stroke={INK} strokeWidth={9} />
  <rect x={0} y={1460} width={2208} height={748} fill="#3f6a48" /><line x1={0} y1={1460} x2={2208} y2={1460} stroke={INK} strokeWidth={8} />
  {[[620, 1520, 190], [820, 1560, 160], [420, 1580, 150]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#2f6a3a" stroke={INK} strokeWidth={8} />)}
  <rect x={0} y={0} width={2208} height={2208} fill="#1a1f4a" opacity={0.25} />
</g>);
const Arbusto = () => (<g>{[[620, 1760, 220], [880, 1800, 190], [400, 1810, 180]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#2f6a3a" stroke={INK} strokeWidth={9} />)}</g>);
/** quarto vazio do Téo: parede, janela (300..760 x 500..1000), lâmpada pelada, caixas */
const JAN = [300, 500, 760, 1000];
const QuartoVazio = ({f, luz = 'noite', fora = null, caixas = true}) => (<g>
  <rect x={0} y={0} width={2208} height={1560} fill={luz === 'noite' ? '#7a86a8' : '#e8d8b8'} />
  <rect x={0} y={1500} width={2208} height={60} fill={luz === 'noite' ? '#687494' : '#d4c4a2'} />
  <rect x={1200} y={420} width={260} height={200} fill={luz === 'noite' ? '#8a96b8' : '#f2e6cc'} stroke={mul('#7a86a8', 0.85)} strokeWidth={6} strokeDasharray="20 14" />
  <clipPath id="janQV"><rect x={JAN[0]} y={JAN[1]} width={JAN[2] - JAN[0]} height={JAN[3] - JAN[1]} /></clipPath>
  <g clipPath="url(#janQV)"><Ceu luz={luz} f={f} />{fora}</g>
  <rect x={JAN[0]} y={JAN[1]} width={JAN[2] - JAN[0]} height={JAN[3] - JAN[1]} fill="none" stroke="#f4f1ea" strokeWidth={22} />
  <line x1={530} y1={JAN[1]} x2={530} y2={JAN[3]} stroke="#f4f1ea" strokeWidth={12} />
  <rect x={JAN[0] - 12} y={JAN[1] - 12} width={JAN[2] - JAN[0] + 24} height={JAN[3] - JAN[1] + 24} fill="none" stroke={INK} strokeWidth={8} />
  <rect x={0} y={1560} width={2208} height={648} fill="#b98a58" />
  {Array.from({length: 13}, (_, i) => <line key={i} x1={0} y1={1600 + i * 50} x2={2208} y2={1600 + i * 50} stroke="#a67a4c" strokeWidth={4} />)}
  <line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} />
  <line x1={1104} y1={0} x2={1104} y2={330} stroke={INK} strokeWidth={6} /><circle cx={1104} cy={350} r={36} fill="#ffe9a8" stroke={INK} strokeWidth={6} />
  <circle cx={1104} cy={500} r={700} fill="url(#kLuzAmarela)" />
  {caixas && <><Caixa x={1700} y={1700} w={360} h={280} /><Caixa x={2030} y={1720} w={300} h={260} rot={3} /><Caixa x={1860} y={1420} w={300} h={220} rot={-4} />
    <Caixa x={250} y={1760} w={300} h={240} rot={-3} /><Caixa x={1500} y={1440} w={240} h={180} rot={5} /></>}
</g>);
/** Téo sentado no chão com o álbum (x = centro; caixa na frente cobre as pernas) */
const TeoChao = ({f, x = 1150, expr = 'preocupado', look = -0.2, lag = 0, bc = 0, album = true, flip = false}) => {
  const y = 1846;
  return (<g>
    <Pessoa f={f} x={x} y={y} h={KID} {...TEO} seed={5} expr={expr} look={look} gesto={album ? 'abraco' : 'maos_peito'} lagrima={lag} boca={bc} flip={flip} sombra={false} />
    {album && <g transform={`translate(${x},${y - 345}) rotate(-8)`}><rect x={-110} y={-80} width={220} height={160} rx={10} fill="#c0453a" stroke={INK} strokeWidth={8} />
      <rect x={-70} y={-50} width={140} height={90} fill="#fff6e2" stroke={INK} strokeWidth={5} /><circle cx={-30} cy={-5} r={22} fill="#f3c9a2" /><circle cx={30} cy={-5} r={22} fill="#a86b45" /></g>}
    <Caixa x={x} y={2010} w={520} h={260} />
  </g>);
};
const Caminhao = ({x, f = 0, teo = true}) => (<g>
  <rect x={x - 620} y={1050} width={1000} height={820} rx={20} fill="#f4f1ea" stroke={INK} strokeWidth={12} />
  <rect x={x - 620} y={1700} width={1000} height={60} fill="#e0583a" />
  <path d={`M${x + 400},1870 L${x + 400},1260 L${x + 650},1260 L${x + 800},1480 L${x + 800},1870 Z`} fill="#3f86d8" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
  <clipPath id="cabT"><path d={`M${x + 450},1300 L${x + 630},1300 L${x + 740},1470 L${x + 450},1470 Z`} /></clipPath>
  <path d={`M${x + 450},1300 L${x + 630},1300 L${x + 740},1470 L${x + 450},1470 Z`} fill="#bfe3f5" stroke={INK} strokeWidth={8} />
  {teo && <g clipPath="url(#cabT)"><Pessoa f={f} x={x + 570} y={1950} h={KID} {...TEO} seed={5} expr="preocupado" look={-1} gesto="acena" flip lagrima={0.5} /></g>}
  {[x - 450, x - 150, x + 620].map((wx) => <g key={wx}><circle cx={wx} cy={1880} r={110} fill="#2a2330" stroke={INK} strokeWidth={10} /><circle cx={wx} cy={1880} r={42} fill="#9aa4ae" stroke={INK} strokeWidth={7} /></g>)}
</g>);
const Papel = ({x, y, s = 1, rot = 0, linhas = 3}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-120} y={-80} width={240} height={160} fill="#fffdf4" stroke={INK} strokeWidth={7} />
  {Array.from({length: linhas}, (_, i) => <line key={i} x1={-90} y1={-40 + i * 38} x2={60 - (i % 2) * 40} y2={-40 + i * 38} stroke="#3f86d8" strokeWidth={8} strokeLinecap="round" />)}
  <path d="M60,40 Q80,20 95,45 Q110,20 128,40 L95,75 Z" fill="#e0463a" transform="scale(0.6) translate(80,10)" />
</g>);

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, tudo que falam de você vira borboleta.
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1100, 1.0 + 0.002 * f, 1.0]} luz="vivo" desfoque={14}><Rua luz="dia" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="choque" look={-0.3} s={0.8} lagrima={0.45} />
    <Tela><Borb x={770} y={880} f={f} cor={AZ} s={1.25} rot={18} seed={1} /></Tela>
    <Texto f={f} linhas={['NESTA CIDADE, O QUE', 'FALAM DE VOCÊ', 'VIRA *BORBOLETA*']} y={120} size={88} stagger={0} de={-8} />
  </>);
  const fa = wt(0, 'falam') - 3, bo = wt(0, 'borboleta') - 4;
  const p = traj(f, bo, bo + 26, [820, 900], [1520, 1180], 2, 160);
  return (<Palco cam={[lerp(1000, 1180, smooth(ramp(f, CAPA, D(0)))), 1250, zoom(f - CAPA, 1.25) * (1 + 0.08 * pulse(f, bo, 12)), 1.1]} luz="vivo">
    <Rua luz="dia" f={f} />
    <Pessoa f={f} x={650} y={1800} h={ADU} {...GENTE[0]} seed={11} expr="sorriso" look={0.6} gesto="aponta" boca={f >= fa ? fala(f) : 0} />
    <Pessoa f={f} x={980} y={1800} h={ADU} {...GENTE[2]} seed={12} expr="curioso" look={-0.6} gesto="cintura" flip />
    <Pessoa f={f} x={1560} y={1800} h={KID} {...LIPE} seed={2} expr={f >= bo + 20 ? 'sorriso' : 'curioso'} look={-0.7} gesto={f >= bo + 20 ? 'comemora' : 'segura'} flip />
    {f >= bo && <><Pufe f={f} x={820} y={900} de={bo} r={110} /><Bv f={f} p={p} cor={AM} s={0.75} brilho /></>}
  </Palco>);
};

// 1: E o Lipe reclamava: Eu tenho uma borboleta azul que me segue até no banheiro. E ela não bate na porta!
const s1 = (f) => {
  const re = wt(1, 'reclamava') - 3, eu = wt(1, 'Eu') - 3, az = wt(1, 'azul') - 4, ba = wt(1, 'banheiro') - 3, e2 = wt(1, 'E', 1) - 3, po = wt(1, 'porta') - 4;
  if (f < ba) {
    const b = voo(f, 1, 1104 + 60, 1100, 220, 90);
    return (<Palco cam={[1104, 1250, zoom(f, 1.6) * (1 + 0.08 * pulse(f, az, 12)), 1.35]} luz="vivo">
      <Sala luz="dia" f={f} />
      <Pessoa f={f} x={1104} y={1790} h={KID} {...LIPE} seed={2} expr={f >= eu ? 'desconfiado' : 'preocupado'} look={f >= az ? (b[0] - 1104) / 300 : 0} gesto={f >= az ? 'aponta' : f >= re ? 'ombros' : 'cintura'} boca={boca(1, f, 'Eu', 'porta')} />
      <Bv f={f} p={b} cor={AZ} s={0.7} seed={1} />
      {f >= az && <TextoPalco f={f} t="DE NOVO?!" x={1104} y={820} de={az} size={80} rot={-6} cor="#ffd640" />}
    </Palco>);
  }
  const ent = Math.max(e2, ba + 4);
  const p = f < ent ? [1720, 980] : traj(f, ent, ent + 22, [1720, 980], [860, 1060], 3, 90);
  const susto = f >= ent + 10;
  return (<Palco cam={[960 + kick(f, po, 10), 1250, zoom(f - ba, 1.38) * (1 + 0.1 * pulse(f, po, 12)), 1.2]} luz="vivo">
    <Banheiro />
    <Pessoa f={f} x={740} y={1800} h={KID} {...LIPE} seed={2} expr={susto ? 'choque' : 'neutro'} look={susto ? 0.8 : -0.4} braco_d={susto ? 0.6 : -2.3 + 0.2 * Math.sin(f * 1.4)} braco_e={0.3} boca={boca(1, f, 'Eu', 'porta')} />
    {!susto && <rect x={660} y={1160} width={70} height={16} rx={6} fill="#e0463a" stroke={INK} strokeWidth={4} transform={`rotate(${10 * Math.sin(f * 1.4)},695,1168)`} />}
    <Bv f={f} p={p} cor={AZ} s={0.75} seed={3} />
    {f >= po && <TextoPalco f={f} t="NEM BATEU!" x={1050} y={700} de={po} size={90} rot={6} cor="#ffffff" />}
  </Palco>);
};

// 2: Funciona assim: quem fala bem de você faz nascer uma borboleta amarela, que voa até você.
const s2 = (f) => {
  const qu = wt(2, 'quem') - 3, na = wt(2, 'nascer') - 3, am = wt(2, 'amarela') - 3, vo = wt(2, 'voa') - 3;
  if (f < am) return (<>
    <Palco cam={[1104, 1050, zoom(f, 1.45) * (1 + 0.08 * pulse(f, na, 12)), 1.25]} luz="vivo">
      <SalaAula luz="dia" f={f} />
      <Pessoa f={f} x={1104} y={1700} h={ADU} {...GENTE[0]} seed={21} expr="sorriso" look={0} gesto={f >= qu ? 'acena' : 'segura'} boca={f >= qu && f < na ? fala(f, 0.7) : 0} />
      {f >= na && <><Pufe f={f} x={1140} y={900} de={na} r={100} /><Bv f={f} p={[1140 + 60 * easeOut(ramp(f, na, na + 10)), 900 - 160 * easeOut(ramp(f, na, na + 14))]} cor={AM} s={0.8} seed={4} brilho /></>}
    </Palco>
    {f >= qu && <Balao f={f} t="O LIPE É UM AMOR!" x={540} y={340} de={qu} size={62} />}
  </>);
  const p = traj(f, am, Math.min(am + 30, D(2) - 4), [1700, 700], [1104, 1150], 4, 120);
  const pousou = f >= am + 30;
  return (<Palco cam={[1104, 1200, zoom(f - am, 1.7) * (1 + 0.1 * pulse(f, am + 30, 12)), 1.45]} luz="vivo">
    <Patio luz="dia" f={f} />
    <Pessoa f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr={pousou ? 'sorriso' : 'curioso'} look={pousou ? 0 : 0.6} gesto={pousou ? 'comemora' : 'segura'} />
    <Bv f={f} p={p} cor={AM} s={0.6} seed={4} brilho={pousou} />
  </Palco>);
};

// 3: Fofoca vira borboleta cinza. O vizinho do som alto vivia dentro de uma nuvem delas.
const s3 = (f) => {
  const ci = wt(3, 'cinza') - 4, o = wt(3, 'O') - 3, so = wt(3, 'som') - 3, nu = wt(3, 'nuvem') - 4;
  if (f < o) return (<Palco cam={[1080, 1200, zoom(f, 1.4) * (1 + 0.08 * pulse(f, ci, 12)), 1.2]} luz="vivo">
    <Rua luz="dia" f={f} />
    <Pessoa f={f} x={850} y={1800} h={ADU} {...GENTE[1]} seed={31} expr="desconfiado" look={0.8} braco_d={-2.3} braco_e={0.3} boca={fala(f, 0.4)} tilt={8} />
    <Pessoa f={f} x={1300} y={1800} h={ADU} {...GENTE[3]} seed={32} expr="choque" look={-0.8} gesto="maos_peito" flip />
    {[0, 1, 2].map((i) => { const k = 6 + i * 14; return f >= k ? <Bv key={i} f={f} p={traj(f, k, k + 40, [960, 900], [1700 + i * 120, 400 + i * 120], i, 60)} cor={CZ} s={0.55} seed={i} /> : null; })}
    {f >= 4 && <TextoPalco f={f} t="PSSST..." x={760} y={760} de={4} size={70} rot={-8} cor="#ffffff" />}
  </Palco>);
  return (<Palco cam={[1150 + kick(f, so + 2, 6), 1200, zoom(f - o, 1.3) * (1 + 0.1 * pulse(f, nu, 12)), 1.15]} luz="vivo">
    <Rua luz="dia" f={f} scroll={300} />
    <CaixaSom x={1550} y={1800} f={f} />
    <Pessoa f={f} x={1050} y={1800} h={ADU} {...GENTE[2]} seed={33} expr={f >= nu ? 'desconfiado' : 'sorriso'} look={0.4} gesto={f >= nu ? 'ombros' : 'comemora'} />
    {[0, 1, 2].map((i) => <Nota key={i} x={1550 + 120 * Math.sin(f * 0.1 + i * 2)} y={1200 - ((f * 6 + i * 120) % 360)} s={0.8} rot={10 * Math.sin(f * 0.2 + i)} />)}
    {Array.from({length: 26}, (_, i) => { const n = Math.min(1, (f - o) / 12); return <Bv key={i} f={f} p={voo(f, i * 1.3, 1050 + (rnd(`x${i}`) - 0.5) * 520 * n, 1150 + (rnd(`y${i}`) - 0.5) * 760 * n, 70, 50)} cor={CZ} s={0.4} seed={i} />; })}
    {f >= nu && <TextoPalco f={f} t="FOFOCA!" x={1104} y={620} de={nu} size={90} rot={-5} cor="#ffffff" />}
  </Palco>);
};

// 4: O Lipe tinha um monte de amarelas. Mas ninguém sabia o que era a azul.
const s4 = (f) => {
  const mo = wt(4, 'monte') - 4, ma = wt(4, 'Mas') - 3, az = wt(4, 'azul') - 4;
  if (f < ma) return (<Palco cam={[1104, 1250, zoom(f, 1.45) * (1 + 0.08 * pulse(f, mo, 12)), 1.25]} luz="vivo">
    <Rua luz="dia" f={f} scroll={f * 10} />
    <Pessoa f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.3} walk={0.5} gesto="comemora" />
    {Array.from({length: 8}, (_, i) => <Bv key={i} f={f} p={voo(f, i * 0.8, 1104, 1180, 360, 200)} cor={AM} s={0.5} seed={i} />)}
  </Palco>);
  const b = voo(f, 7, 1104, 1060, 90, 40);
  return (<>
    <Palco cam={[1104, 1180, zoom(f - ma, 2.4) * (1 + 0.1 * pulse(f, az, 12)), 2.0]} luz="vivo">
      <Rua luz="dia" f={f} />
      <Pessoa f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr="curioso" look={(b[0] - 1104) / 120} gesto="cabeca" />
      <Bv f={f} p={b} cor={AZ} s={0.55} seed={7} brilho={f >= az} />
    </Palco>
    {f >= az && <Selo f={f} t="E A AZUL?" y={360} de={az} size={84} cor="#3f86d8" />}
  </>);
};

// 5: A Duda, da sala dele, tinha certeza: Azul é alguém triste com você.
const s5 = (f) => {
  const du = wt(5, 'Duda') - 4, ce = wt(5, 'certeza') - 4, az = wt(5, 'Azul') - 3;
  if (f < az) return (<>
    <Palco cam={[1104, 1220, zoom(f, 1.45) * (1 + 0.08 * pulse(f, ce, 12)), 1.25]} luz="vivo">
      <SalaAula luz="dia" f={f} />
      <Pessoa f={f} x={820} y={1800} h={KID} {...LIPE} seed={2} expr="curioso" look={0.8} gesto="segura" />
      <Pessoa f={f} x={1400} y={1800} h={KID} {...DUDA} seed={51} expr="desconfiado" look={-0.6} gesto={f >= ce ? 'aponta' : 'cintura'} flip />
      <Bv f={f} p={voo(f, 5, 820, 1050, 110, 40)} cor={AZ} s={0.5} seed={5} />
      <CarteirasFrente />
    </Palco>
    {f >= du && <Selo f={f} t="A DUDA" y={360} de={du} size={80} cor="#3aa0b0" />}
  </>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, az), 1.0]} luz="vivo" desfoque={14}><SalaAula luz="dia" f={f} /></Palco>
    <Close f={f} {...DUDA} expr="desconfiado" look={0.3} s={0.85} boca={boca(5, f, 'Azul', 'voce')} />
    <Balao f={f} t="AZUL É ALGUÉM TRISTE COM VOCÊ!" x={540} y={330} de={az} size={62} />
  </>);
};

// 6: E o Lipe desconfiava do Téo, o melhor amigo dele, que andava esquisito.
const s6 = (f) => {
  const de = wt(6, 'desconfiava') - 4, te = wt(6, 'Teo') - 4, me = wt(6, 'melhor') - 3, es = wt(6, 'esquisito') - 4;
  if (f < me) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="vivo" desfoque={14}><Patio luz="dia" f={f} /></Palco>
    <Close f={f} {...LIPE} expr={f >= de ? 'desconfiado' : 'curioso'} look={f >= de ? 0.9 : 0} s={0.85} />
    <Tela><Bv f={f} p={voo(f, 3, 780, 830, 60, 30)} cor={AZ} s={0.9} seed={6} /></Tela>
    {f >= te && <Selo f={f} t="O TÉO?" y={340} de={te} size={84} cor="#3aa0b0" />}
  </>);
  return (<>
    <Palco cam={[lerp(1150, 1300, smooth(ramp(f, me, D(6)))), 1250, zoom(f - me, 1.5) * (1 + 0.08 * pulse(f, es, 12)), 1.3]} luz="vivo">
      <Patio luz="dia" f={f} />
      <Banco x={1400} y={1500} />
      <Pessoa f={f} x={1400} y={1696} h={KID} {...TEO} seed={5} expr="preocupado" look={-0.2} gesto="maos_peito" tilt={6} />
      <Pessoa f={f} x={760} y={1800} h={KID} {...LIPE} seed={2} expr="desconfiado" look={1} gesto="cintura" tilt={-6} />
      {f >= es && <TextoPalco f={f} t="HMM..." x={760} y={950} de={es} size={80} rot={-6} cor="#ffffff" />}
    </Palco>
    <Selo f={f} t="TÉO, O MELHOR AMIGO" y={360} de={me} size={66} cor="#3aa0b0" />
  </>);
};

// 7: Não jogava mais bola no recreio. E parava de cochichar com a mãe quando o Lipe chegava.
const s7 = (f) => {
  const bo = wt(7, 'bola') - 4, e = wt(7, 'E') - 3, co = wt(7, 'cochichar') - 4, ch = wt(7, 'chegava') - 4;
  if (f < e) {
    const bx = lerp(500, 1300, easeOut(ramp(f, bo, bo + 24)));
    return (<Palco cam={[1000, 1300, zoom(f, 1.25), 1.15]} luz="vivo">
      <Patio luz="dia" f={f} />
      <Banco x={1450} y={1500} />
      <Pessoa f={f} x={1450} y={1696} h={KID} {...TEO} seed={5} expr="preocupado" look={-0.6} gesto="maos_peito" />
      {[[420, GENTE[3], 71], [700, GENTE[0], 72]].map(([x, c, sd], i) => <Pessoa key={i} f={f} x={x} y={1820 - Math.abs(Math.sin(f * 0.3 + i)) * 40} h={KID} {...c} seed={sd}
        expr="sorriso" look={0.8} gesto={f >= bo ? 'acena' : 'comemora'} />)}
      <Bola x={bx} y={1760 - Math.abs(Math.sin(f * 0.35)) * 120 * (1 - ramp(f, bo, bo + 24))} r={55} f={f} />
      {f >= bo + 20 && <TextoPalco f={f} t="..." x={1450} y={960} de={bo + 20} size={110} cor="#ffffff" />}
    </Palco>);
  }
  const lx = lerp(420, 640, smooth(ramp(f, e, ch + 4))), para = f >= ch;
  return (<Palco cam={[1000, 1250, zoom(f - e, 1.3) * (1 + 0.1 * pulse(f, ch, 12)), 1.2]} luz="vivo">
    <Escola luz="dia" f={f} />
    <Pessoa f={f} x={1400} y={1800} h={ADU} {...MAE_T} seed={73} expr={para ? 'choque' : 'preocupado'} look={para ? -1 : -0.6} gesto={para ? 'maos_peito' : 'segura'} tilt={para ? 0 : -10} boca={!para && f >= co - 6 ? fala(f, 0.35) : 0} flip />
    <Pessoa f={f} x={1080} y={1800} h={KID} {...TEO} seed={5} expr={para ? 'choque' : 'preocupado'} look={para ? -1 : 0.6} gesto={para ? 'acena' : 'segura'} boca={!para ? fala(f + 7, 0.3) : 0} />
    <Pessoa f={f} x={lx} y={1800} h={KID} {...LIPE} seed={2} expr={para ? 'desconfiado' : 'sorriso'} look={1} walk={para ? 0 : 0.5} gesto={para ? 'cintura' : null} />
    {f >= co && !para && <TextoPalco f={f} t="PSST..." x={1250} y={900} de={co} size={70} rot={6} cor="#ffffff" />}
    {para && <TextoPalco f={f} t="SILÊNCIO." x={1250} y={900} de={ch} size={70} rot={-4} cor="#ffd640" />}
  </Palco>);
};

// 8: Toda noite, às nove em ponto, chegava mais uma azul. Sempre do lado da rua do Téo.
const s8 = (f) => {
  const no = wt(8, 'nove') - 4, ch = wt(8, 'chegava') - 4, se = wt(8, 'Sempre') - 3, te = wt(8, 'Teo') - 4;
  if (f < se) {
    const p = traj(f, ch, ch + 24, [400, 620], [1010, 1080], 8, 80);
    return (<>
      <Palco cam={[lerp(820, 900, smooth(ramp(f, 0, se))), 1150, zoom(f, 1.35) * (1 + 0.1 * pulse(f, no, 12)), 1.2]} luz="noite_fab">
        <Quarto luz="noite" f={f} />
        <Relogio x={1110} y={700} r={95} hora={9} minuto={0} />
        <Pessoa f={f} x={1010} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= ch + 20 ? 'preocupado' : 'curioso'} look={-0.8} gesto={f >= ch + 20 ? 'cabeca' : 'segura'} />
        {f >= ch && <Bv f={f} p={p} cor={AZ} s={0.55} seed={8} brilho />}
        <NoCabelo f={f} x={1010} y={1800} n={4} />
      </Palco>
      {f >= no && <Selo f={f} t="NOVE EM PONTO" y={360} de={no} size={80} cor="#3f86d8" />}
    </>);
  }
  const p = traj(f, se, D(8) - 2, [2100, 700], [300, 1000], 9, 180);
  return (<>
    <Palco cam={[lerp(1400, 1000, smooth(ramp(f, se, D(8)))), 1100, zoom(f - se, 1.1), 1.0]} luz="noite_fab">
      <Rua luz="noite" f={f} />
      {Array.from({length: 10}, (_, i) => { const t = i / 10, pp = traj(f - i * 3, se, D(8) - 2, [2100, 700], [300, 1000], 9, 180);
        return f - i * 3 > se ? <circle key={i} cx={pp[0]} cy={pp[1]} r={18 - i} fill="#bfe1ff" opacity={0.7 - t * 0.6} /> : null; })}
      <Bv f={f} p={p} cor={AZ} s={0.7} seed={9} brilho />
    </Palco>
    <Selo f={f} t="DO LADO DA RUA DO TÉO" y={360} de={se} size={64} cor="#3aa0b0" />
  </>);
};

// 9: Na garagem do Téo, apareceu uma pilha de caixas. Ele disse que era só bagunça.
const s9 = (f) => {
  const ga = wt(9, 'garagem') - 4, ca = wt(9, 'caixas') - 4, el = wt(9, 'Ele') - 3, ba = wt(9, 'bagunca') - 4;
  if (f < el) return (<Palco cam={[lerp(900, 1500, smooth(ramp(f, ga, ca))), 1300, zoom(f, 1.35) * (1 + 0.1 * pulse(f, ca, 12)), 1.2]} luz="vivo">
    <Garagem f={f} />
    <Pilha />
    <Pessoa f={f} x={800} y={1800} h={KID} {...LIPE} seed={2} expr={f >= ca ? 'curioso' : 'neutro'} look={1} gesto={f >= ca ? 'aponta' : 'segura'} />
    <NoCabelo f={f} x={800} y={1800} n={6} />
    {f >= ca && <TextoPalco f={f} t="?" x={1600} y={1000} de={ca} size={160} rot={8} cor="#ffd640" />}
  </Palco>);
  return (<>
    <Palco cam={[1150, 1250, zoom(f - el, 1.55) * (1 + 0.1 * pulse(f, ba, 12)), 1.35]} luz="vivo">
      <Garagem f={f} />
      <Pilha />
      <Pessoa f={f} x={1330} y={1800} h={KID} {...TEO} seed={5} expr={f >= ba ? 'sorriso' : 'preocupado'} look={-0.7} gesto="ombros" boca={boca(9, f, 'era', 'bagunca')} flip />
      <Pessoa f={f} x={820} y={1800} h={KID} {...LIPE} seed={2} expr="desconfiado" look={0.8} gesto="cintura" />
    </Palco>
    <Balao f={f} t="É SÓ BAGUNÇA!" x={600} y={340} de={el + 6} size={66} />
  </>);
};

// 10: Na sexta, o Lipe tinha onze borboletas azuis no cabelo. E a turma riu dele o dia inteiro.
const s10 = (f) => {
  const sx = wt(10, 'sexta') - 4, on = wt(10, 'onze') - 4, ca = wt(10, 'cabelo') - 4, e = wt(10, 'E') - 3, ri = wt(10, 'riu') - 4;
  if (f < e) return (<>
    <Palco cam={[1104, lerp(1250, 1150, smooth(ramp(f, 0, on))), zoom(f, 1.9) * (1 + 0.12 * pulse(f, on, 12)), 1.6]} luz="vivo">
      <SalaAula luz="dia" f={f} />
      <Pessoa f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr={f >= on ? 'preocupado' : 'neutro'} look={0} gesto={f >= ca ? 'cabeca' : 'segura'} />
      <NoCabelo f={f} x={1104} y={1800} n={11} s={0.34} />
      {f >= on && <TextoPalco f={f} t="ONZE!" x={1104} y={900} de={on} size={110} rot={-6} cor="#ffd640" />}
    </Palco>
    {f >= sx && f < on && <Selo f={f} t="SEXTA-FEIRA" y={360} de={sx} size={76} cor="#e0583a" />}
  </>);
  return (<Palco cam={[1104 + kick(f, ri, 6), 1250, zoom(f - e, 1.3) * (1 + 0.1 * pulse(f, ri, 12)), 1.2]} luz="vivo">
    <Patio luz="dia" f={f} />
    {[[420, GENTE[3], 41], [720, GENTE[0], 42], [1490, DUDA, 43], [1790, GENTE[2], 44]].map(([x, c, sd], i) => <Pessoa key={i} f={f} x={x} y={1820 - (f >= ri ? Math.abs(Math.sin(f * 0.35 + i)) * 30 : 0)} h={KID} {...c} seed={sd}
      expr="sorriso" look={x < 1104 ? 0.8 : -0.8} gesto={i % 2 ? 'aponta' : 'maos_peito'} flip={x > 1104} boca={f >= ri ? 0.4 + 0.5 * Math.abs(Math.sin(f * 0.5 + i)) : 0} />)}
    <Pessoa f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr="preocupado" look={0} gesto="cabeca" tilt={8} lagrima={ramp(f, ri + 10, ri + 40) * 0.6} />
    <NoCabelo f={f} x={1104} y={1800} n={11} s={0.34} />
    {f >= ri && <TextoPalco f={f} t="HAHAHA!" x={1104} y={800} de={ri} size={100} rot={-6} cor="#ffffff" />}
  </Palco>);
};

// 11: Aí ele explodiu: Para de falar de mim pelas costas! Se tá bravo comigo, fala na minha cara!
const s11 = (f) => {
  const ex = wt(11, 'explodiu') - 4, pa = wt(11, 'Para') - 3, se = wt(11, 'Se') - 3;
  if (f < se) return (<>
    <Palco cam={[1104 + kick(f, ex, 16), 1250, zoom(f, 1.5) * (1 + 0.12 * pulse(f, ex, 12)), 1.3, kick(f, ex, 4)]} luz="vivo">
      <Patio luz="dia" f={f} />
      <Pessoa f={f} x={820} y={1800} h={KID} {...LIPE} seed={2} expr={f >= ex ? 'bravo' : 'preocupado'} look={1} gesto={f >= ex ? 'punho' : 'cabeca'} boca={boca(11, f, 'Para', 'cara')} />
      <NoCabelo f={f} x={820} y={1800} n={11} s={0.34} voa={easeOut(ramp(f, ex, ex + 20))} />
      <Pessoa f={f} x={1390} y={1800} h={KID} {...TEO} seed={5} expr={f >= ex ? 'choque' : 'preocupado'} look={-1} gesto="maos_peito" flip />
    </Palco>
    {f >= pa && <Balao f={f} t="PARA DE FALAR DE MIM PELAS COSTAS!" x={540} y={330} de={pa} size={60} />}
  </>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.25, 1.0, se), 1.0]} luz="vivo" desfoque={14}><Patio luz="dia" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="bravo" look={0.5} shake={0.6} s={0.85} boca={boca(11, f, 'Se', 'cara')} />
    <Balao f={f} t="SE TÁ BRAVO COMIGO, FALA NA MINHA CARA!" x={540} y={330} de={se} size={60} />
  </>);
};

// 12: O Téo abriu a boca. Fechou de novo. E foi embora sem dizer nada.
const s12 = (f) => {
  const ab = wt(12, 'abriu') - 3, fe = wt(12, 'Fechou') - 3, e = wt(12, 'E') - 3, na = wt(12, 'nada') - 4;
  if (f < e) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="vivo" desfoque={14}><Patio luz="dia" f={f} /></Palco>
    <Close f={f} {...TEO} expr="preocupado" look={0} s={0.85} boca={f >= ab && f < fe ? 0.6 : 0} lagrima={ramp(f, fe, fe + 20) * 0.7} />
  </>);
  return (<Palco cam={[lerp(1080, 1150, smooth(ramp(f, e, D(12)))), 1250, zoom(f - e, 1.3), 1.2]} luz="vivo">
    <Patio luz="dia" f={f} />
    <Pessoa f={f} x={lerp(1300, 1650, ramp(f, e, D(12)))} y={1800} h={KID} {...TEO} seed={5} expr="preocupado" look={1} walk={0.5} lagrima={0.6} />
    <Pessoa f={f} x={820} y={1800} h={KID} {...LIPE} seed={2} expr={f >= na ? 'preocupado' : 'bravo'} look={1} gesto={f >= na ? 'caido' : 'cintura'} />
    {f >= na && <TextoPalco f={f} t="..." x={1500} y={1000} de={na} size={110} cor="#ffffff" />}
  </Palco>);
};

// 13: Naquela noite, às nove, a borboleta azul pousou na janela. E o Lipe seguiu ela.
const s13 = (f) => {
  const no = wt(13, 'nove') - 4, po = wt(13, 'pousou') - 4, e = wt(13, 'E') - 3, se = wt(13, 'seguiu') - 4;
  if (f < e) {
    const p = f < po ? traj(f, 0, po, [-100, 500], [530, 870], 13, 120) : [530, 870];
    return (<>
      <Palco cam={[600, 900, zoom(f, 2.0) * (1 + 0.1 * pulse(f, po, 12)), 1.7]} luz="noite_fab">
        <Quarto luz="noite" f={f} />
        <Bv f={f} p={p} cor={AZ} s={0.6} seed={13} brilho={f >= po} />
        {f >= po && <Brilho x={530} y={800} r={40 + 10 * Math.sin(f * 0.4)} />}
        <Pessoa f={f} x={1000} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= po ? 'curioso' : 'preocupado'} look={-1} gesto="segura" />
      </Palco>
      {f >= no && <Selo f={f} t="NOVE DA NOITE" y={360} de={no} size={78} cor="#3f86d8" />}
    </>);
  }
  return (<Palco cam={[1150, 1250, zoom(f - e, 1.4) * (1 + 0.08 * pulse(f, se, 12)), 1.25]} luz="noite_fab">
    <Rua luz="noite" f={f} scroll={f * 12} />
    <Pessoa f={f} x={950} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr="curioso" look={1} walk={0.6} />
    <Bv f={f} p={voo(f, 2, 1450, 1050, 60, 50)} cor={AZ} s={0.6} seed={14} brilho />
  </Palco>);
};

// 14: Ela voou pela rua e entrou pela janela do quarto do Téo.
const s14 = (f) => {
  const vo = wt(14, 'voou') - 4, en = wt(14, 'entrou') - 3, qu = wt(14, 'quarto') - 4;
  if (f < en) return (<Palco cam={[1104, 1250, zoom(f, 1.45), 1.25, 2 * Math.sin(f * 0.1)]} luz="noite_fab">
    <Rua luz="noite" f={f} scroll={f * 30} />
    <LinhasVel f={f} x={900} y={1500} h={KID} dir={-1} />
    <Pessoa f={f} x={900} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr="curioso" look={1} run={1} gesto="run" />
    <Bv f={f} p={voo(f, 3, 1450, 1000, 50, 60)} cor={AZ} s={0.6} seed={15} brilho />
  </Palco>);
  const p = traj(f, en, qu + 6, [700, 600], [1400, 850], 16, 160);
  return (<Palco cam={[1100, 1150, zoom(f - en, 1.3) * (1 + 0.1 * pulse(f, qu, 12)), 1.15]} luz="noite_fab">
    <CasaTeo f={f} />
    {f < qu + 6 && <Bv f={f} p={p} cor={AZ} s={0.6} seed={16} brilho />}
    {f >= qu + 6 && <Brilho x={1400} y={850} r={50 * (1 - ramp(f, qu + 6, qu + 20))} />}
    <Pessoa f={f} x={880} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr="curioso" look={1} gesto="segura" />
    <Arbusto />
  </Palco>);
};

// 15: O quarto estava vazio. Só caixas. E o Téo, no chão, abraçado no álbum de fotos dos dois.
const s15 = (f) => {
  const va = wt(15, 'vazio') - 4, so = wt(15, 'So') - 3, e = wt(15, 'E') - 3, al = wt(15, 'album') - 4;
  if (f < e) return (<Palco cam={[lerp(700, 1700, smooth(ramp(f, 0, e))), 1250, zoom(f, 1.3) * (1 + 0.08 * pulse(f, so, 12)), 1.15]} luz="noite_fab">
    <QuartoVazio f={f} />
    {f >= so && <TextoPalco f={f} t="SÓ CAIXAS" x={1700} y={900} de={so} size={80} rot={-5} cor="#ffffff" />}
  </Palco>);
  return (<Palco cam={[1150, 1350, zoom(f - e, 1.55) * (1 + 0.1 * pulse(f, al, 12)), 1.35]} luz="noite_fab">
    <QuartoVazio f={f} />
    <TeoChao f={f} x={1150} lag={(f / 45) % 1} />
    {f >= al && <Brilho x={1150} y={1500} r={36 + 8 * Math.sin(f * 0.4)} />}
  </Palco>);
};

// 16: E falou baixinho: Mãe, como eu conto pro Lipe que a gente vai mudar de cidade?
const s16 = (f) => {
  const ba = wt(16, 'baixinho') - 4, co = wt(16, 'como') - 3;
  if (f < co) return (<Palco cam={[1350, 1250, zoom(f, 1.3), 1.15]} luz="noite_fab">
    <QuartoVazio f={f} />
    <Pessoa f={f} x={1800} y={1800} h={ADU} {...MAE_T} seed={73} expr="preocupado" look={-0.8} gesto="maos_peito" flip />
    <TeoChao f={f} x={1050} look={0.8} lag={0.6} bc={boca(16, f, 'Mae', 'cidade')} />
  </Palco>);
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, co), 1.0]} luz="noite_fab" desfoque={14}><QuartoVazio f={f} /></Palco>
    <Close f={f} {...TEO} expr="preocupado" look={0.4} s={0.85} lagrima={0.4 + 0.6 * ramp(f, co, co + 30)} boca={boca(16, f, 'como', 'cidade') * 0.6} />
    <Balao f={f} t="MÃE, COMO EU CONTO PRO LIPE QUE A GENTE VAI MUDAR DE CIDADE?" x={540} y={330} de={co} size={52} />
  </>);
};

// 17: Vou sentir tanta falta dele. E da boca dele saiu mais uma borboleta azul.
const s17 = (f) => {
  const e = wt(17, 'E') - 3, sa = wt(17, 'saiu') - 4, az = wt(17, 'azul') - 4;
  if (f < e) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, 0), 1.0]} luz="noite_fab" desfoque={14}><QuartoVazio f={f} /></Palco>
    <Close f={f} {...TEO} expr="preocupado" look={0} s={0.9} lagrima={1} boca={boca(17, f, 'Vou', 'dele') * 0.7} />
    <Balao f={f} t="VOU SENTIR TANTA FALTA DELE." x={540} y={330} de={2} size={62} />
  </>);
  const p = traj(f, sa, sa + 30, [1180, 1250], [560, 780], 17, 140);
  const fora = <g><rect x={JAN[0]} y={JAN[1]} width={460} height={500} fill="#1d2758" opacity={0.3} />
    <Pessoa f={f} x={560} y={1420} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= sa + 10 ? 'choque' : 'curioso'} look={0.6} gesto="segura" /></g>;
  return (<Palco cam={[lerp(1100, 850, smooth(ramp(f, sa, sa + 30))), 1150, zoom(f - e, 1.5) * (1 + 0.1 * pulse(f, az, 12)), 1.3]} luz="noite_fab">
    <QuartoVazio f={f} fora={fora} />
    <TeoChao f={f} x={1150} look={-0.6} lag={1} bc={f >= sa - 4 && f < sa + 6 ? 0.6 : 0} />
    {f >= sa && <><Pufe f={f} x={1180} y={1250} de={sa} r={90} /><Bv f={f} p={p} cor={AZ} s={0.6} seed={17} brilho /></>}
  </Palco>);
};

// 18: Azul não era tristeza. Era saudade. O Téo já sentia falta do Lipe antes de ir embora.
const s18 = (f) => {
  const tr = wt(18, 'tristeza') - 4, er = wt(18, 'Era') - 3, sd = wt(18, 'saudade') - 4, o = wt(18, 'O') - 3, an = wt(18, 'antes') - 4;
  if (f < o) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.25, 1.0, 0), 1.0]} luz="noite_fab" desfoque={14}><CasaTeo f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr={f >= er ? 'preocupado' : 'choque'} look={0} s={0.85} lagrima={ramp(f, er, er + 20)} />
    <Tela><Bv f={f} p={voo(f, 4, 800, 820, 50, 30)} cor={AZ} s={0.9} seed={18} brilho={f >= sd} /></Tela>
    {f < er ? <Selo f={f} t="NÃO ERA TRISTEZA" y={340} de={tr - 6} size={70} cor="#4d79b3" /> : <Selo key="s" f={f} t="ERA SAUDADE" y={340} de={sd} size={90} cor="#e0463a" rot={4} />}
  </>);
  return (<Palco cam={[lerp(1180, 1080, smooth(ramp(f, o, D(18)))), 1250, zoom(f - o, 1.4) * (1 + 0.08 * pulse(f, an, 12)), 1.25]} luz="tarde">
    <Patio luz="tarde" f={f} />
    <Banco x={1450} y={1500} />
    <Pessoa f={f} x={1450} y={1696} h={KID} {...TEO} seed={5} expr="preocupado" look={-0.8} gesto="maos_peito" lagrima={0.5} boca={fala(f, 0.25)} />
    <Pessoa f={f} x={820} y={1820 - Math.abs(Math.sin(f * 0.3)) * 40} h={KID} {...LIPE} seed={2} expr="sorriso" look={-0.4} gesto="comemora" />
    <Bola x={1050 + 120 * Math.sin(f * 0.12)} y={1760 - Math.abs(Math.sin(f * 0.3)) * 150} r={55} f={f} />
    {[0, 1, 2].map((i) => { const k = o + 4 + i * 16; return f >= k ? <Bv key={i} f={f} p={traj(f, k, k + 40, [1450, 1150], [700, 1000], i + 20, 160)} cor={AZ} s={0.45} seed={i + 20} brilho /> : null; })}
  </Palco>);
};

// 19: O Lipe bateu no vidro, entrou e não falou nada. Só abraçou o amigo.
const s19 = (f) => {
  const vi = wt(19, 'vidro') - 4, en = wt(19, 'entrou') - 3, so = wt(19, 'So') - 3, ab = wt(19, 'abracou') - 4;
  if (f < so) {
    const fora = f < en + 4 ? <Pessoa f={f} x={560} y={1420} h={KID} {...LIPE_PIJAMA} seed={2} expr="preocupado" look={0.6} gesto="punho" /> : null;
    return (<Palco cam={[lerp(850, 1000, smooth(ramp(f, 0, so))) + kick(f, vi, 10), 1150, zoom(f, 1.45) * (1 + 0.08 * pulse(f, vi, 12)), 1.25]} luz="noite_fab">
      <QuartoVazio f={f} fora={fora} />
      {f >= en + 4 && <Pessoa f={f} x={lerp(600, 820, ramp(f, en + 4, so))} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr="preocupado" look={1} walk={0.4} />}
      <TeoChao f={f} x={1250} look={-1} lag={0.8} expr={f >= vi ? 'choque' : 'preocupado'} />
      {f >= vi && f < en + 4 && <TextoPalco f={f} t="TOC TOC" x={530} y={420} de={vi} size={80} rot={-6} cor="#ffffff" />}
    </Palco>);
  }
  return (<Palco cam={[1104, 1250, zoom(f - so, 1.65) * (1 + 0.1 * pulse(f, ab, 14)), 1.4]} luz="noite_fab">
    <QuartoVazio f={f} />
    <Pessoa f={f} x={1000} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr="preocupado" look={0.5} gesto="abraco" lagrima={0.6} tilt={6} />
    <Pessoa f={f} x={1210} y={1800} h={KID} {...TEO} seed={5} expr="sorriso" look={-0.5} gesto="abraco" flip lagrima={1} tilt={-6} />
    {f >= ab && <Poeira f={f} x={1104} y={1150} de={ab} r={340} n={20} />}
    {Array.from({length: 5}, (_, i) => <Bv key={i} f={f} p={voo(f, i * 1.4, 1104, 1050, 380, 160)} cor={i % 2 ? AM : AZ} s={0.45} seed={i} />)}
  </Palco>);
};

// 20: E os dois fizeram um plano: carta toda semana, jogo no sábado e férias juntos.
const s20 = (f) => {
  const pl = wt(20, 'plano') - 4, ca = wt(20, 'carta') - 3, jo = wt(20, 'jogo') - 3, fe = wt(20, 'ferias') - 3;
  if (f < jo) return (<>
    <Palco cam={[1104, 1350, zoom(f, 1.5) * (1 + 0.08 * pulse(f, pl, 12)), 1.3]} luz="noite_fab">
      <QuartoVazio f={f} caixas={false} />
      <Caixa x={1700} y={1700} w={360} h={280} /><Caixa x={260} y={1760} w={300} h={240} rot={-3} />
      <Pessoa f={f} x={850} y={1846} h={KID} {...LIPE_PIJAMA} seed={2} expr="sorriso" look={0.6} braco_d={-0.9 + 0.15 * Math.sin(f * 0.8)} braco_e={0.3} sombra={false} />
      <Pessoa f={f} x={1380} y={1846} h={KID} {...TEO} seed={5} expr="sorriso" look={-0.6} gesto={f >= ca ? 'aponta' : 'segura'} flip sombra={false} />
      <Caixa x={1104} y={2000} w={560} h={340} />
      <Papel x={1104} y={1600} s={1.1} rot={-4} linhas={f >= ca ? 3 : 1} />
    </Palco>
    {f >= ca && <Selo f={f} t="CARTA TODA SEMANA" y={360} de={ca} size={70} cor="#e0583a" />}
  </>);
  return (<>
    <Palco cam={[1104, 1250, zoom(f - jo, 1.45) * (1 + 0.1 * pulse(f, fe, 12)), 1.25]} luz="noite_fab">
      <QuartoVazio f={f} />
      <Pessoa f={f} x={900} y={1800 - Math.abs(Math.sin(f * 0.3)) * 60} h={KID} {...LIPE_PIJAMA} seed={2} expr="sorriso" look={0.6} gesto="comemora" />
      <Pessoa f={f} x={1310} y={1800 - Math.abs(Math.sin(f * 0.3 + 1)) * 60} h={KID} {...TEO} seed={5} expr="sorriso" look={-0.6} gesto="comemora" flip />
      {f >= fe && <Poeira f={f} x={1104} y={1100} de={fe} r={300} n={18} />}
    </Palco>
    {f < fe ? <Selo f={f} t="JOGO NO SÁBADO" y={360} de={jo} size={72} cor="#5aa36f" /> : <Selo key="fe" f={f} t="FÉRIAS JUNTOS" y={360} de={fe} size={80} cor="#3f86d8" rot={4} />}
  </>);
};

// 21: No dia da mudança, o Lipe ficou na calçada até o caminhão sumir.
const s21 = (f) => {
  const mu = wt(21, 'mudanca') - 4, at = wt(21, 'ate') - 3, su = wt(21, 'sumir') - 4;
  if (f < at) return (<>
    <Palco cam={[1180, 1350, zoom(f, 1.0), 1.0]} luz="tarde">
      <Rua luz="tarde" f={f} />
      <Caminhao x={1700} f={f} />
      <Pessoa f={f} x={760} y={1800} h={KID} {...LIPE} seed={2} expr="preocupado" look={1} gesto="acena" lagrima={0.4} />
    </Palco>
    {f >= mu && <Selo f={f} t="O DIA DA MUDANÇA" y={360} de={mu} size={72} cor="#e0583a" />}
  </>);
  const cx = 1700 + 1600 * Math.pow(ramp(f, at, D(21) + 10), 1.6);
  return (<Palco cam={[lerp(1150, 1000, smooth(ramp(f, at, D(21)))), 1300, zoom(f - at, 1.15), 1.1]} luz="tarde">
    <Rua luz="tarde" f={f} />
    <Caminhao x={cx} f={f} />
    <Pufe f={f} x={cx - 700} y={1900} de={at + 2} r={160} />
    <Pessoa f={f} x={800} y={1800} h={KID} {...LIPE} seed={2} expr="preocupado" look={1} gesto={f >= su ? 'maos_peito' : 'acena'} lagrima={1} />
  </Palco>);
};

// 22: Às nove em ponto, chegou uma azul. O Lipe sorriu: também tô com saudade, Téo. E mandou outra de volta.
const s22 = (f) => {
  const no = wt(22, 'nove') - 4, ch = wt(22, 'chegou') - 4, o = wt(22, 'O') - 3, e = wt(22, 'E') - 3, vo = wt(22, 'volta') - 4;
  if (f < o) {
    const p = traj(f, ch, o - 2, [400, 620], [1110, 1180], 22, 80);
    return (<>
      <Palco cam={[lerp(850, 1000, smooth(ramp(f, 0, o))), 1150, zoom(f, 1.4) * (1 + 0.1 * pulse(f, no, 12)), 1.2]} luz="noite_fab">
        <Quarto luz="noite" f={f} />
        <Relogio x={1110} y={700} r={95} hora={9} minuto={0} />
        <Pessoa f={f} x={1010} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= ch + 16 ? 'sorriso' : 'preocupado'} look={-0.8} gesto={f >= ch + 10 ? 'segura' : 'caido'} lagrima={0.4} />
        {f >= ch && <Bv f={f} p={p} cor={AZ} s={0.55} seed={22} brilho />}
      </Palco>
      {f >= no && <Selo f={f} t="NOVE EM PONTO" y={360} de={no} size={80} cor="#3f86d8" />}
    </>);
  }
  if (f < e) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, o), 1.0]} luz="noite_fab" desfoque={14}><Quarto luz="noite" f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr="sorriso" look={0.2} s={0.85} lagrima={0.6} boca={boca(22, f, 'tambem', 'Teo')} />
    <Tela><Bv f={f} p={voo(f, 2, 820, 1250, 40, 20)} cor={AZ} s={0.8} seed={23} /></Tela>
    <Balao f={f} t="TAMBÉM TÔ COM SAUDADE, TÉO." x={540} y={330} de={o + 6} size={62} />
  </>);
  const p = traj(f, e, D(22) + 8, [700, 1300], [1900, 300], 24, 60);
  return (<Palco cam={[lerp(900, 1300, smooth(ramp(f, e, D(22)))), lerp(1200, 900, smooth(ramp(f, e, D(22)))), zoom(f - e, 1.2), 1.05]} luz="noite_fab">
    <Ceu luz="noite" f={f} />
    <Casas luz="noite" f={f} scroll={200} />
    <rect x={0} y={1460} width={2208} height={748} fill="#3f6a48" />
    {Array.from({length: 12}, (_, i) => { const pp = traj(f - i * 3, e, D(22) + 8, [700, 1300], [1900, 300], 24, 60);
      return f - i * 3 > e ? <circle key={i} cx={pp[0]} cy={pp[1]} r={16 - i} fill="#bfe1ff" opacity={0.8 - i * 0.06} /> : null; })}
    <Bv f={f} p={p} cor={AZ} s={0.65} seed={24} brilho />
    {f >= vo && <Brilho x={p[0]} y={p[1]} r={50} />}
  </Palco>);
};

// 23: Amigo de verdade muda de endereço. Não muda de coração.
const s23 = (f) => {
  const a = traj(f, 0, 70, [200, 700], [1000, 560], 30, 80), b = traj(f, 0, 70, [2000, 500], [1200, 560], 31, 80);
  const junto = f > 70;
  const pa = junto ? voo(f, 1, 1040, 560, 120, 50) : a, pb = junto ? voo(f, 1 + Math.PI, 1170, 560, 120, 50) : b;
  return (<>
    <Palco cam={[1104, lerp(900, 800, smooth(ramp(f, 0, 90))), 1.15 * (1 + 0.0015 * f), 1.0]} luz="noite_fab">
      <Ceu luz="noite" f={f} />
      <Casas luz="noite" f={f} scroll={f * 2} />
      <rect x={0} y={1460} width={2208} height={748} fill="#3f6a48" />
      <Bv f={f} p={pa} cor={AZ} s={0.6} seed={30} brilho /><Bv f={f} p={pb} cor={AZ} s={0.6} seed={31} brilho />
    </Palco>
    <Moral f={f} de={4} size={76} linhas={['AMIGO DE VERDADE', 'MUDA DE *ENDEREÇO*.', 'NÃO MUDA DE', '*CORAÇÃO*.']} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23];
