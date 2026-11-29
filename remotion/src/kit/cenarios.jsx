// Cenários (palco 2208 x 2208), cores chapadas e vivas. Interiores: chão em y=1560 (pés de quem está em pé ≈1640-1820).
// Rua/quintal/pátio: calçada até y≈1820, pés ≈1780. luz: 'dia' | 'tarde' | 'noite'.
import React from 'react';
import {INK, rnd, mul} from './base';

const CEU = {dia: ['#6fbdf0', '#d6f0fb'], tarde: ['#f2875a', '#ffd89a'], noite: ['#1d2758', '#4b5c95']};
export const Ceu = ({luz = 'dia', f = 0, h = 2208, estrelas = true}) => {
  const [a, b] = CEU[luz] || CEU.dia;
  return (<g><defs><linearGradient id={`ceuF${luz}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
    <rect x={-50} y={-50} width={2308} height={h + 50} fill={`url(#ceuF${luz})`} />
    {luz === 'noite' && estrelas && Array.from({length: 40}, (_, i) => <circle key={i} cx={rnd(`n${i}`) * 2208} cy={rnd(`m${i}`) * 900} r={3 + 2.5 * Math.abs(Math.sin(f * 0.08 + i))} fill="#fff7c8" />)}
    {luz === 'noite' ? <circle cx={1750} cy={380} r={90} fill="#f6f1d0" stroke={INK} strokeWidth={8} /> : <circle cx={1750} cy={380} r={110} fill={luz === 'tarde' ? '#ffb35a' : '#ffe36a'} stroke={INK} strokeWidth={8} />}
    {luz === 'dia' && [[420, 330, 1], [1150, 220, 0.7]].map(([x, y, s], i) => <Nuvem key={i} x={x + ((f * 0.6) % 300)} y={y} s={s} />)}
  </g>);
};
export const Nuvem = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  {[[-90, 20, 70], [0, -10, 95], [95, 20, 70]].map(([dx, dy, r], i) => <circle key={i} cx={dx} cy={dy} r={r + 7} fill={INK} />)}
  {[[-90, 20, 70], [0, -10, 95], [95, 20, 70]].map(([dx, dy, r], i) => <circle key={`b${i}`} cx={dx} cy={dy} r={r} fill="#fff" />)}
  <rect x={-160} y={20} width={320} height={75} fill="#fff" /></g>);

const escuro = (luz) => (luz === 'noite' ? <rect x={0} y={0} width={2208} height={2208} fill="#1a1f4a" opacity={0.35} /> : luz === 'tarde' ? <rect x={0} y={0} width={2208} height={2208} fill="#ff8a3c" opacity={0.1} /> : null);
const Piso = ({cor = '#c99a62'}) => (<g><rect x={0} y={1560} width={2208} height={648} fill={cor} />
  {Array.from({length: 13}, (_, i) => <line key={i} x1={0} y1={1600 + i * 50} x2={2208} y2={1600 + i * 50} stroke={mul(cor, 0.88)} strokeWidth={4} />)}
  <line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} /></g>);
const Parede = ({cor, listra}) => (<g><rect x={0} y={0} width={2208} height={1560} fill={cor} />
  {listra && Array.from({length: 23}, (_, i) => <rect key={i} x={i * 100} y={0} width={46} height={1560} fill={listra} opacity={0.5} />)}
  <rect x={0} y={1500} width={2208} height={60} fill={mul(cor, 0.8)} /></g>);
/** janela com o céu da luz */
export const Janela = ({x0, y0, x1, y1, luz = 'dia', f = 0, cortina = '#e06a55', estrelas = true}) => (<g>
  <clipPath id={`jan${x0}${y0}`}><rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} /></clipPath>
  <g clipPath={`url(#jan${x0}${y0})`}><Ceu luz={luz} f={f} estrelas={estrelas} /></g>
  <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="none" stroke="#f4f1ea" strokeWidth={22} />
  <line x1={(x0 + x1) / 2} y1={y0} x2={(x0 + x1) / 2} y2={y1} stroke="#f4f1ea" strokeWidth={14} /><line x1={x0} y1={(y0 + y1) / 2} x2={x1} y2={(y0 + y1) / 2} stroke="#f4f1ea" strokeWidth={14} />
  <rect x={x0 - 12} y={y0 - 12} width={x1 - x0 + 24} height={y1 - y0 + 24} fill="none" stroke={INK} strokeWidth={8} />
  {cortina && <><path d={`M${x0 - 60},${y0 - 40} L${x0 + 40},${y0 - 40} Q${x0 + 10},${(y0 + y1) / 2} ${x0 + 50},${y1 + 40} L${x0 - 60},${y1 + 40} Z`} fill={cortina} stroke={INK} strokeWidth={8} />
    <path d={`M${x1 + 60},${y0 - 40} L${x1 - 40},${y0 - 40} Q${x1 - 10},${(y0 + y1) / 2} ${x1 - 50},${y1 + 40} L${x1 + 60},${y1 + 40} Z`} fill={cortina} stroke={INK} strokeWidth={8} /></>}
</g>);
export const Quadro = ({x, y, w, h, cor = '#8fd6a0'}) => (<g><rect x={x} y={y} width={w} height={h} fill="#8a5a32" stroke={INK} strokeWidth={8} />
  <rect x={x + 20} y={y + 20} width={w - 40} height={h - 40} fill={cor} /><path d={`M${x + 30},${y + h - 30} L${x + w * 0.4},${y + h * 0.4} L${x + w * 0.6},${y + h * 0.65} L${x + w * 0.75},${y + h * 0.5} L${x + w - 30},${y + h - 30} Z`} fill={mul(cor, 0.7)} /></g>);

/** sala: janelão à esquerda, quadros, sofá ao fundo (assento y≈1330), luminária */
export const Sala = ({luz = 'dia', f = 0, parede = '#f6e1b8'}) => (<g>
  <Parede cor={luz === 'noite' ? '#5a5f8f' : parede} listra={luz === 'noite' ? '#4f5482' : mul(parede, 0.96)} />
  <Janela x0={260} y0={420} x1={820} y1={1060} luz={luz} f={f} />
  <Quadro x={1000} y={520} w={300} h={230} /><Quadro x={1380} y={600} w={220} h={170} cor="#f2a65a" />
  <line x1={1880} y1={1560} x2={1880} y2={820} stroke={INK} strokeWidth={14} />
  <path d="M1760,820 L2000,820 L1950,640 L1810,640 Z" fill="#ffd56a" stroke={INK} strokeWidth={8} />
  {luz === 'noite' && <circle cx={1880} cy={760} r={260} fill="url(#kLuzAmarela)" />}
  <Piso /><ellipse cx={1104} cy={1900} rx={820} ry={190} fill="#5aa3a0" stroke={INK} strokeWidth={8} />
  <path d="M740,1060 L1470,1060 L1490,1340 L720,1340 Z" fill="#e0583a" stroke={INK} strokeWidth={9} />
  {escuro(luz)}
</g>);
/** frente do sofá (desenhe DEPOIS de quem senta: pés = 1330 + .28*h) */
export const SofaFrente = () => (<g>
  <rect x={700} y={1320} width={810} height={240} rx={30} fill="#ec6b48" stroke={INK} strokeWidth={9} /><line x1={1104} y1={1335} x2={1104} y2={1500} stroke="#c44f30" strokeWidth={7} />
  {[620, 1450].map((x) => <rect key={x} x={x} y={1180} width={140} height={380} rx={30} fill="#d9563a" stroke={INK} strokeWidth={9} />)}
</g>);

/** cozinha/sala de jantar: mesa ao centro (tampo y≈1300), armários, janela */
export const Cozinha = ({luz = 'dia', f = 0}) => (<g>
  <Parede cor={luz === 'noite' ? '#5d6a78' : '#f3e7c9'} />
  <rect x={1380} y={300} width={720} height={420} fill="#e8eef2" stroke={INK} strokeWidth={9} />
  {[0, 1, 2].map((i) => <rect key={i} x={1400 + i * 233} y={320} width={213} height={380} rx={10} fill="#7fb6c9" stroke={INK} strokeWidth={7} />)}
  <Janela x0={200} y0={360} x1={700} y1={900} luz={luz} f={f} cortina="#5aa36f" />
  <rect x={1380} y={1000} width={720} height={560} fill="#cfd8de" stroke={INK} strokeWidth={9} /><rect x={1380} y={980} width={720} height={40} fill="#f4f1ea" stroke={INK} strokeWidth={8} />
  {luz === 'noite' && <><line x1={1104} y1={0} x2={1104} y2={600} stroke={INK} strokeWidth={8} /><path d="M980,600 L1228,600 L1180,500 L1028,500 Z" fill="#ffd56a" stroke={INK} strokeWidth={8} /><circle cx={1104} cy={700} r={420} fill="url(#kLuzAmarela)" /></>}
  <Piso cor="#d9b38a" />
  <rect x={640} y={1300} width={928} height={260} fill="#a8723f" stroke={INK} strokeWidth={9} />
  {escuro(luz)}
</g>);
/** frente da mesa (tampo) para cobrir pernas de quem senta (pés = 1300 + .28*h) */
export const MesaFrente = () => (<g><rect x={600} y={1300} width={1008} height={70} rx={12} fill="#c08a52" stroke={INK} strokeWidth={9} />
  <rect x={640} y={1370} width={928} height={190} fill="#a8723f" stroke={INK} strokeWidth={9} />
  {[680, 1528].map((x) => <rect key={x} x={x - 22} y={1560} width={44} height={180} fill="#7e5430" stroke={INK} strokeWidth={7} />)}</g>);

/** quarto: cama à direita (colchão y≈1390), janela, estante */
export const Quarto = ({luz = 'noite', f = 0, estrelas = true}) => (<g>
  <Parede cor={luz === 'noite' ? '#4a5a8a' : '#cfe3f2'} listra={luz === 'noite' ? '#45547f' : '#c2d9ec'} />
  <Janela x0={300} y0={380} x1={760} y1={900} luz={luz} f={f} cortina="#f4b63f" estrelas={estrelas} />
  <rect x={900} y={900} width={420} height={660} fill="#8a5a32" stroke={INK} strokeWidth={9} />
  {[1040, 1240].map((y) => <rect key={y} x={920} y={y} width={380} height={20} fill="#6f4a2a" />)}
  {Array.from({length: 6}, (_, i) => <rect key={i} x={940 + i * 55} y={950 + (i % 2) * 20} width={40} height={90 - (i % 2) * 20} fill={['#c0453a', '#4f8fc0', '#e0a43c', '#5aa36f', '#7a5ab0', '#d9634f'][i]} stroke={INK} strokeWidth={4} />)}
  <Piso cor="#b98a58" />
  <rect x={1560} y={1180} width={600} height={210} rx={30} fill="#f4f1ea" stroke={INK} strokeWidth={9} />
  <rect x={1560} y={1380} width={600} height={190} fill="#7e5430" stroke={INK} strokeWidth={9} />
  <rect x={1580} y={1130} width={170} height={90} rx={30} fill="#fff" stroke={INK} strokeWidth={8} />
  {escuro(luz)}
</g>);

/** escritório: mesa de trabalho (tampo y≈1300) com notebook, estante, janela */
export const Escritorio = ({luz = 'dia', f = 0}) => (<g>
  <Parede cor={luz === 'noite' ? '#4d5560' : '#e6dcc8'} />
  <Janela x0={1450} y0={380} x1={1950} y1={900} luz={luz} f={f} cortina={null} />
  <rect x={200} y={400} width={700} height={1100} fill="#8a5a32" stroke={INK} strokeWidth={9} />
  {[650, 900, 1150].map((y) => <rect key={y} x={220} y={y} width={660} height={20} fill="#6f4a2a" />)}
  <Piso cor="#a8835c" />
  <rect x={900} y={1300} width={1000} height={60} fill="#c08a52" stroke={INK} strokeWidth={9} />
  <rect x={960} y={1360} width={40} height={200} fill="#7e5430" /><rect x={1800} y={1360} width={40} height={200} fill="#7e5430" />
  <Notebook x={1400} y={1300} />
  {escuro(luz)}
</g>);
export const Notebook = ({x, y, aberto = 1, tela = true}) => (<g>
  <rect x={x - 170} y={y - 20} width={340} height={22} rx={6} fill="#b9bcc6" stroke={INK} strokeWidth={7} />
  {aberto > 0 && <><rect x={x - 150} y={y - 20 - 220 * aberto} width={300} height={220 * aberto} rx={10} fill="#3a3f52" stroke={INK} strokeWidth={7} />
    {tela && <rect x={x - 132} y={y - 6 - 210 * aberto} width={264} height={180 * aberto} rx={4} fill="#8fd6f0" />}</>}
</g>);

/** casas coloridas (fachadas) para rua; scroll em px */
export const Casas = ({luz = 'dia', f = 0, scroll = 0}) => {
  const cores = ['#f2c6a0', '#a8d0e6', '#f4e1a1', '#c9e2b3', '#e8b4b8', '#d7c4f0'], tetos = ['#c0453a', '#4d79b3', '#e08a3a', '#5aa36f', '#9b6bb5'];
  const off = ((scroll % 2700) + 2700) % 2700;
  return (<g transform={`translate(${-off},0)`}>{Array.from({length: 18}, (_, i) => {
    const x = i * 300 - 150, h = 470 + (i % 3) * 80, y = 1460 - h, c = cores[i % 6];
    return (<g key={i}><rect x={x} y={y} width={290} height={h} fill={luz === 'noite' ? mul(c, 0.6) : c} stroke={INK} strokeWidth={8} />
      <polygon points={`${x - 20},${y} ${x + 145},${y - 130} ${x + 310},${y}`} fill={tetos[i % 5]} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {[0, 1].map((k) => <rect key={k} x={x + 40 + k * 130} y={y + 80} width={80} height={100} fill={luz === 'noite' ? (Math.sin(f * 0.05 + i + k) > -0.7 ? '#ffe08a' : '#6a6050') : '#bfe3f5'} stroke={INK} strokeWidth={6} />)}
      <rect x={x + 110} y={1460 - 150} width={70} height={150} fill="#8a5a32" stroke={INK} strokeWidth={6} /></g>);
  })}</g>);
};
/** rua: céu, casas, calçada (até y 1820), rua com faixa (scroll anda) */
export const Rua = ({luz = 'dia', f = 0, scroll = 0, estrelas = true}) => (<g>
  <Ceu luz={luz} f={f} estrelas={estrelas} />
  <Casas luz={luz} f={f} scroll={scroll * 0.5} />
  <rect x={0} y={1460} width={2208} height={360} fill="#e8e2d4" />
  {Array.from({length: 13}, (_, i) => { const x = ((i * 200 - scroll) % 2600 + 2600) % 2600 - 200; return <line key={i} x1={x} y1={1460} x2={x - 60} y2={1820} stroke="#cfc7b4" strokeWidth={5} />; })}
  <rect x={0} y={1820} width={2208} height={40} fill="#b8b0a0" /><rect x={0} y={1860} width={2208} height={348} fill="#6f7680" />
  {Array.from({length: 8}, (_, i) => { const x = ((i * 400 - scroll) % 3200 + 3200) % 3200 - 400; return <rect key={i} x={x} y={2010} width={200} height={24} fill="#f0f0e6" />; })}
  <line x1={0} y1={1460} x2={2208} y2={1460} stroke={INK} strokeWidth={7} /><line x1={0} y1={1820} x2={2208} y2={1820} stroke={INK} strokeWidth={7} />
  {luz === 'noite' && [300, 1100, 1900].map((x) => <g key={x}><line x1={x} y1={1460} x2={x} y2={900} stroke="#3a3f52" strokeWidth={16} /><circle cx={x} cy={890} r={26} fill="#ffe08a" stroke={INK} strokeWidth={6} /><circle cx={x} cy={950} r={240} fill="url(#kLuzAmarela)" /></g>)}
  {escuro(luz)}
</g>);

/** quintal: grama, cerca, árvore, céu */
export const Quintal = ({luz = 'tarde', f = 0}) => (<g>
  <Ceu luz={luz} f={f} />
  {Array.from({length: 23}, (_, i) => <rect key={i} x={i * 100} y={1180} width={70} height={340} rx={10} fill={luz === 'noite' ? '#6a5a4a' : '#e8d2a8'} stroke={INK} strokeWidth={6} />)}
  <rect x={0} y={1280} width={2208} height={30} fill="#c9b080" stroke={INK} strokeWidth={5} />
  <rect x={0} y={1500} width={2208} height={708} fill={luz === 'noite' ? '#2f6a3a' : '#5fae4f'} />
  <line x1={0} y1={1500} x2={2208} y2={1500} stroke={INK} strokeWidth={8} />
  <rect x={1820} y={900} width={90} height={620} fill="#8a5a32" stroke={INK} strokeWidth={8} />
  {[[-130, -40, 190], [120, -70, 200], [0, -230, 210]].map(([dx, dy, r], i) => <circle key={i} cx={1865 + dx} cy={880 + dy} r={r} fill="#4f9a4a" stroke={INK} strokeWidth={8} />)}
  {escuro(luz)}
</g>);

/** escola (fachada) com rua na frente */
export const Escola = ({luz = 'dia', f = 0, scroll = 0}) => (<g>
  <Ceu luz={luz} f={f} />
  <g transform="translate(154,460)">
    <rect x={60} y={260} width={1780} height={740} fill="#f2c6a0" stroke={INK} strokeWidth={9} />
    <polygon points="20,270 950,40 1880,270" fill="#c0453a" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    {[0, 1].map((r) => [0, 1, 2, 3, 4, 5].filter((k) => k !== 2 && k !== 3).map((k) => <rect key={`${r}${k}`} x={160 + k * 280} y={360 + r * 260} width={170} height={160} fill="#bfe3f5" stroke={INK} strokeWidth={8} />))}
    <rect x={800} y={620} width={300} height={380} fill="#5aa36f" stroke={INK} strokeWidth={9} />
    <rect x={700} y={520} width={500} height={80} fill="#4d79b3" stroke={INK} strokeWidth={8} />
    <text x={950} y={580} textAnchor="middle" fontFamily="Anton" fontSize={64} fill="#fff6e2">ESCOLA</text>
  </g>
  <rect x={0} y={1460} width={2208} height={360} fill="#e8e2d4" /><rect x={0} y={1820} width={2208} height={388} fill="#6f7680" />
  <line x1={0} y1={1460} x2={2208} y2={1460} stroke={INK} strokeWidth={7} />
  {escuro(luz)}
</g>);

/** pátio: muro de tijolo, janelas, chão de cimento com linhas de quadra */
export const Patio = ({luz = 'dia', f = 0}) => (<g>
  <Ceu luz={luz} f={f} />
  <rect x={-20} y={520} width={2248} height={860} fill="#e9b48a" stroke={INK} strokeWidth={8} />
  {Array.from({length: 9}, (_, j) => Array.from({length: 17}, (_, i) => <line key={`${i}-${j}`} x1={i * 140 - (j % 2) * 70} y1={600 + j * 90} x2={i * 140 - (j % 2) * 70 + 120} y2={600 + j * 90} stroke="#d19a70" strokeWidth={4} />))}
  {[300, 1000, 1700].map((x) => <rect key={x} x={x} y={640} width={260} height={220} fill="#bfe3f5" stroke={INK} strokeWidth={8} />)}
  <rect x={0} y={1380} width={2208} height={828} fill="#d8cfc0" /><line x1={0} y1={1380} x2={2208} y2={1380} stroke={INK} strokeWidth={8} />
  <path d="M200,2100 L700,1500 L1500,1500 L2000,2100" fill="none" stroke="#fbf7ee" strokeWidth={9} /><ellipse cx={1104} cy={1760} rx={260} ry={90} fill="none" stroke="#fbf7ee" strokeWidth={9} />
  {escuro(luz)}
</g>);

/** sala de aula: quadro-negro, relógio; carteiras na frente (CarteirasFrente) */
export const SalaAula = ({luz = 'dia', f = 0}) => (<g>
  <Parede cor="#d6e8d0" />
  <rect x={560} y={380} width={1100} height={620} fill="#8a5a32" stroke={INK} strokeWidth={9} /><rect x={590} y={410} width={1040} height={560} fill="#2f6a4a" />
  <text x={680} y={540} fontFamily="Comic" fontSize={96} fill="#f0f0e6">2 + 2 = 4</text><text x={680} y={700} fontFamily="Comic" fontSize={96} fill="#f0f0e6">A B C</text>
  <Janela x0={120} y0={470} x1={420} y1={900} luz={luz} f={f} cortina={null} />
  <Relogio x={1900} y={520} r={90} hora={10} minuto={10} />
  <Piso />{escuro(luz)}
</g>);
export const CARTEIRAS = [420, 900, 1380, 1860];
export const CarteirasFrente = () => (<g>{CARTEIRAS.map((x) => <g key={x}><rect x={x - 200} y={1390} width={400} height={40} fill="#d9a05b" stroke={INK} strokeWidth={7} />
  <rect x={x - 180} y={1428} width={360} height={212} fill="#b07a48" stroke={INK} strokeWidth={7} /></g>)}</g>);

export const Relogio = ({x, y, r = 110, hora = 3, minuto = 0}) => {
  const am = (minuto / 60) * 2 * Math.PI - Math.PI / 2, ah = (((hora % 12) + minuto / 60) / 12) * 2 * Math.PI - Math.PI / 2;
  return (<g><circle cx={x} cy={y} r={r} fill="#fff" stroke={INK} strokeWidth={9} />
    {Array.from({length: 12}, (_, i) => { const a = (i / 12) * 2 * Math.PI; return <line key={i} x1={x + r * 0.8 * Math.cos(a)} y1={y + r * 0.8 * Math.sin(a)} x2={x + r * 0.92 * Math.cos(a)} y2={y + r * 0.92 * Math.sin(a)} stroke={INK} strokeWidth={6} />; })}
    <line x1={x} y1={y} x2={x + r * 0.5 * Math.cos(ah)} y2={y + r * 0.5 * Math.sin(ah)} stroke={INK} strokeWidth={12} strokeLinecap="round" />
    <line x1={x} y1={y} x2={x + r * 0.75 * Math.cos(am)} y2={y + r * 0.75 * Math.sin(am)} stroke="#c0453a" strokeWidth={8} strokeLinecap="round" /></g>);
};

/** cachorro de lado (caramelo), andando opcional */
export const Cachorro = ({f = 0, x, y, h = 300, andando = false, flip = false, cor = '#d9a05b'}) => {
  const k = h / 300, p = andando ? Math.sin(f * 0.5) * 0.4 : 0, rabo = Math.sin(f * 0.6) * 20;
  return (<g transform={`translate(${x},${y}) scale(${flip ? -k : k},${k})`}>
    <ellipse cx={0} cy={4} rx={150} ry={16} fill="rgba(20,10,30,.25)" />
    {[-80, -40, 50, 90].map((lx, i) => <g key={i} transform={`translate(${lx},-90) rotate(${(i % 2 ? 1 : -1) * p * 57})`}><rect x={-14} y={0} width={28} height={90} rx={12} fill={mul(cor, i < 2 ? 0.85 : 1)} stroke={INK} strokeWidth={6} /></g>)}
    <path d={`M-110,-150 Q-170,${-190 - rabo} -180,${-230 - rabo}`} stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" />
    <path d={`M-110,-150 Q-170,${-190 - rabo} -180,${-230 - rabo}`} stroke={cor} strokeWidth={18} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={-140} rx={130} ry={70} fill={cor} stroke={INK} strokeWidth={7} />
    <circle cx={120} cy={-210} r={70} fill={cor} stroke={INK} strokeWidth={7} />
    <ellipse cx={180} cy={-195} rx={40} ry={28} fill={mul(cor, 1.15)} stroke={INK} strokeWidth={6} /><circle cx={214} cy={-205} r={12} fill={INK} />
    <path d="M80,-260 Q60,-200 95,-180 Q115,-230 80,-260 Z" fill={mul(cor, 0.7)} stroke={INK} strokeWidth={6} />
    <circle cx={140} cy={-228} r={16} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={144} cy={-226} r={8} fill={INK} />
  </g>);
};

export const Celular = ({x, y, h = 120}) => (<g><rect x={x - h * 0.28} y={y - h / 2} width={h * 0.56} height={h} rx={h * 0.1} fill="#2a2d3a" stroke={INK} strokeWidth={6} />
  <rect x={x - h * 0.22} y={y - h * 0.42} width={h * 0.44} height={h * 0.8} rx={h * 0.05} fill="#8fd6f0" /></g>);
