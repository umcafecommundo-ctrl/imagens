// Fábula "O pai do tamanho de um pão" (23/12/2026) — original, com as MUDANÇAS DE 05/12.
// Nesta cidade, quem fica cansado encolhe. O pai do Lipe encolhia de tanto se gastar por ele.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, SofaFrente, Cozinha, MesaFrente, Quarto, Quintal, Rua, SalaAula, CarteirasFrente, Patio, Escola,
  Brilho, Poeira, Pufe, Confete, TextoPalco, LinhasVel, Explosao, LIPE, LIPE_PIJAMA, PAI, GENTE, KID, ADU, INK, mul,
  wt, boca, dur, lerp, ramp, smooth, easeOut, back, kick, pulse, camClose} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const Tela = ({children}) => (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>{children}</svg>);
const BIEL = {pele: '#e4b48c', cabelo: '#3a2a20', penteado: 'curto', roupa: '#7a5ab0', calca: '#4a4036'};
const PAIB = {pele: '#e4b48c', cabelo: '#3a2a20', penteado: 'curto', roupa: '#2f8a8a', calca: '#3a3a48'};
const PROF = GENTE[1], CART = GENTE[2];
const AMA = '#f4b63f';

const Lipe = (p) => <Pessoa h={KID} seed={2} {...LIPE} {...p} />;
const LipeP = (p) => <Pessoa h={KID} seed={2} {...LIPE_PIJAMA} {...p} />;
const Pai = (p) => <Pessoa h={ADU} seed={6} {...PAI} {...p} />;
const Biel = (p) => <Pessoa h={KID} seed={31} {...BIEL} {...p} />;
const PaiB = (p) => <Pessoa h={1300} seed={41} {...PAIB} {...p} />;
const CloseLipe = (p) => <Close {...LIPE} s={0.86} {...p} />;
const CloseLipeP = (p) => <Close {...LIPE_PIJAMA} s={0.86} {...p} />;
const ClosePai = (p) => <Close {...PAI} seed={6} s={0.86} {...p} />;
const CloseBiel = (p) => <Close {...BIEL} seed={31} s={0.86} {...p} />;
const ClosePaiB = (p) => <Close {...PAIB} seed={41} s={0.86} {...p} />;
const Desf = ({f, de = 0, luz = 'vivo', children, z0 = 1.2}) => (<Palco cam={[1104, 1150, camClose(f, z0, 1.0, de), 1.0]} luz={luz} desfoque={14}>{children}</Palco>);
const Rubor = ({k = 1}) => <Tela>{[352, 728].map((x) => <ellipse key={x} cx={x} cy={1338} rx={60} ry={38} fill="#ff4a3a" opacity={0.5 * Math.min(1, k)} />)}</Tela>;
const At = ({x, y, s = 1, rot = 0, children}) => <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>{children}</g>;
const Zoom = ({k, o = '50% 50%', rot = 0, children}) => <div style={{position: 'absolute', inset: 0, transform: `scale(${k}) rotate(${rot}deg)`, transformOrigin: o}}>{children}</div>;
/** serragem no cabelo do close (tela) */
const SerragemClose = ({n = 16}) => <Tela>{Array.from({length: n}, (_, i) => <ellipse key={i} cx={330 + ((i * 97) % 420)} cy={760 + ((i * 53) % 150)} rx={13} ry={7} fill="#f2d49a" stroke={INK} strokeWidth={3} transform={`rotate(${i * 37},${330 + ((i * 97) % 420)},${760 + ((i * 53) % 150)})`} />)}</Tela>;
/** gotinhas de cansaço */
const Suor = ({f, x, y, s = 1}) => (<g>{[0, 1].map((i) => { const t = ((f * 0.04 + i * 0.5) % 1); return <path key={i} transform={`translate(${x + (i ? 1 : -1) * 60 * s},${y + t * 80 * s}) scale(${s})`} opacity={1 - t} d="M0,-26 Q18,0 0,14 Q-18,0 0,-26 Z" fill="#9fd8ff" stroke={INK} strokeWidth={5} />; })}</g>);
const Zzz = ({f, x, y, s = 1}) => (<g>{[0, 1, 2].map((i) => { const t = ((f * 0.025 + i * 0.33) % 1); return <text key={i} x={x + t * 120 * s} y={y - t * 220 * s} fontFamily="Archivo" fontWeight={900} fontSize={(50 + 30 * i) * s} fill="#fff" stroke={INK} strokeWidth={6 * s} paintOrder="stroke" opacity={1 - t}>Z</text>; })}</g>);

// ---------------------------------------------------------------- objetos
const Grampeador = ({x, y, s = 1, abre = 0, rot = 0}) => (<At x={x} y={y} s={s} rot={rot}>
  <rect x={-150} y={-30} width={300} height={40} rx={14} fill="#3a3f52" stroke={INK} strokeWidth={8} />
  <g transform={`rotate(${-25 * abre},130,-30)`}><path d="M-160,-40 L140,-40 Q160,-40 160,-62 L160,-80 Q100,-110 -140,-90 Q-170,-80 -160,-40 Z" fill="#d9443a" stroke={INK} strokeWidth={9} strokeLinejoin="round" /></g>
  <circle cx={130} cy={-35} r={14} fill="#c8ccd6" stroke={INK} strokeWidth={6} /></At>);
const Martelo = ({x, y, s = 1, rot = 0}) => (<At x={x} y={y} s={s} rot={rot}><rect x={-14} y={-10} width={28} height={230} rx={10} fill="#c08a52" stroke={INK} strokeWidth={7} />
  <path d="M-80,-50 L70,-50 L90,-30 L90,10 L-80,10 Z" fill="#8a909c" stroke={INK} strokeWidth={8} strokeLinejoin="round" /></At>);
const Xicara = ({x, y, s = 1}) => (<At x={x} y={y} s={s}><path d="M-80,-130 L80,-130 L66,0 Q60,18 40,18 L-40,18 Q-60,18 -66,0 Z" fill="#fff6e2" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  <path d="M78,-100 Q140,-100 130,-50 Q120,-14 70,-20" fill="none" stroke={INK} strokeWidth={14} /><path d="M-30,-160 q15,-25 0,-50 M20,-165 q15,-25 0,-50" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />
  <ellipse cx={0} cy={24} rx={120} ry={18} fill="#e8d2a8" stroke={INK} strokeWidth={7} /></At>);
const Pao = ({x, y, s = 1, rot = 0}) => (<At x={x} y={y} s={s} rot={rot}><path d="M-170,0 Q-170,-80 0,-85 Q170,-80 170,0 Q170,40 0,40 Q-170,40 -170,0 Z" fill="#d99a4a" stroke={INK} strokeWidth={8} />
  {[-80, 0, 80].map((dx) => <path key={dx} d={`M${dx - 30},-55 Q${dx},-75 ${dx + 30},-45`} stroke="#f5d79a" strokeWidth={10} fill="none" strokeLinecap="round" />)}</At>);
const Sapato = ({x, y, s = 1}) => (<At x={x} y={y} s={s}><path d="M-160,0 L-160,-110 Q-120,-130 -60,-110 L20,-70 Q140,-60 170,-20 L170,0 Z" fill="#7e5430" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <rect x={-170} y={-6} width={350} height={24} rx={8} fill="#3a2a20" stroke={INK} strokeWidth={7} /><path d="M-40,-100 L0,-80 M-20,-110 L20,-88" stroke="#fff6e2" strokeWidth={7} /></At>);
const Carta = ({x, y, s = 1, rot = 0}) => (<At x={x} y={y} s={s} rot={rot}><rect x={-120} y={-80} width={240} height={160} rx={8} fill="#fff6e2" stroke={INK} strokeWidth={8} /><path d="M-120,-80 L0,10 L120,-80" fill="none" stroke={INK} strokeWidth={8} /><rect x={60} y={-66} width={44} height={52} fill="#e0463a" stroke={INK} strokeWidth={5} /></At>);
const Maleta = ({x, y, s = 1}) => (<At x={x} y={y} s={s}><rect x={-80} y={-60} width={160} height={110} rx={12} fill="#7e5430" stroke={INK} strokeWidth={8} /><path d="M-30,-60 L-30,-82 L30,-82 L30,-60" fill="none" stroke={INK} strokeWidth={9} /></At>);
/** carrinho de rolimã. s = escala (comprimento ~700*s). nome = pintado do lado. quebrado 0..1 desmonta */
const Carrinho = ({x, y, s = 1, rot = 0, f = 0, nome = 'LIPE', cor = AMA, quebrado = 0, gira = 0, volante = true}) => { const q = quebrado;
  return (<At x={x} y={y} s={s} rot={rot}>
    {[-250, 250].map((dx, i) => <g key={dx} transform={`translate(${dx + (i ? 1 : -1) * 260 * q},${q * 120 * (i ? 1 : 0.6)}) rotate(${gira + q * 120 * (i ? 1 : -1)})`}><circle r={62} fill="#4a4e5c" stroke={INK} strokeWidth={10} /><circle r={24} fill="#c8ccd6" stroke={INK} strokeWidth={6} /><line x1={-50} y1={0} x2={50} y2={0} stroke="#2a2d3a" strokeWidth={6} /></g>)}
    <g transform={`translate(0,${q * 60}) rotate(${q * -8})`}><rect x={-340} y={-110} width={680} height={70} rx={12} fill={cor} stroke={INK} strokeWidth={10} />
      {[-200, 0, 200].map((dx) => <line key={dx} x1={dx} y1={-108} x2={dx} y2={-42} stroke={mul(cor, 0.82)} strokeWidth={6} />)}
      {nome && <text x={-20} y={-58} textAnchor="middle" fontFamily="Anton" fontSize={58} fill="#e0463a" stroke={INK} strokeWidth={3}>{nome}</text>}
      <rect x={-330} y={-190} width={140} height={84} rx={14} fill={mul(cor, 0.9)} stroke={INK} strokeWidth={9} /></g>
    {volante && <g transform={`translate(${260 + 300 * q},${-q * 200}) rotate(${q * 70})`}><line x1={0} y1={-110} x2={0} y2={-250} stroke={INK} strokeWidth={18} /><ellipse cx={0} cy={-262} rx={78} ry={26} fill="none" stroke={INK} strokeWidth={16} /><ellipse cx={0} cy={-262} rx={78} ry={26} fill="none" stroke="#e0463a" strokeWidth={8} /></g>}
  </At>); };
/** tábuas e rodas espalhadas (carrinho por montar) */
const Tabuas = ({x, y, s = 1}) => (<At x={x} y={y} s={s}>{[[-200, 0, 12], [60, -30, -6], [-60, -70, 3]].map(([dx, dy, r], i) => <rect key={i} x={dx - 180} y={dy - 30} width={360} height={60} rx={8} fill="#d9a05b" stroke={INK} strokeWidth={8} transform={`rotate(${r},${dx},${dy})`} />)}
  {[[260, -20], [360, 10]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r={50} fill="#4a4e5c" stroke={INK} strokeWidth={9} />)}</At>);

// ---------------------------------------------------------------- cenários novos
const Garagem = ({f, luz = 1, carrinho = false}) => (<g><rect width={2208} height={2208} fill="#7a6a5c" />
  {Array.from({length: 12}, (_, i) => <line key={i} x1={i * 200} y1={0} x2={i * 200} y2={1560} stroke="#6c5d50" strokeWidth={10} />)}
  <rect x={260} y={420} width={760} height={520} fill="#b88a52" stroke={INK} strokeWidth={9} />{Array.from({length: 40}, (_, i) => <circle key={i} cx={300 + (i % 10) * 76} cy={460 + Math.floor(i / 10) * 120} r={7} fill="#7e5430" />)}
  <Martelo x={420} y={520} s={0.9} rot={-20} /><path d="M640,500 L640,760 M600,500 L680,500" stroke={INK} strokeWidth={16} /><path d="M820,480 Q900,560 820,640 Q740,720 820,800" stroke="#c0453a" strokeWidth={22} fill="none" />
  <rect x={1300} y={980} width={760} height={60} fill="#a8723f" stroke={INK} strokeWidth={9} /><rect x={1340} y={1040} width={40} height={520} fill="#7e5430" /><rect x={1980} y={1040} width={40} height={520} fill="#7e5430" />
  <rect x={1380} y={880} width={150} height={100} fill="#4d79b3" stroke={INK} strokeWidth={7} /><rect x={1600} y={900} width={240} height={80} fill="#d9a05b" stroke={INK} strokeWidth={7} />
  <rect x={0} y={1560} width={2208} height={648} fill="#9a9490" /><line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} />
  {Array.from({length: 26}, (_, i) => <ellipse key={i} cx={200 + ((i * 331) % 1800)} cy={1620 + ((i * 97) % 520)} rx={22} ry={9} fill="#f2d49a" opacity={0.9} />)}
  <line x1={1104} y1={0} x2={1104} y2={420} stroke={INK} strokeWidth={8} /><path d="M1010,420 L1198,420 L1160,340 L1048,340 Z" fill="#ffd56a" stroke={INK} strokeWidth={8} />
  {luz > 0 && <><circle cx={1104} cy={500} r={700} fill="url(#kLuzAmarela)" opacity={luz} /><polygon points="1030,430 1180,430 1600,1750 610,1750" fill="#fff6c0" opacity={0.14 * luz} /></>}</g>);
/** porta grande com maçaneta alta e cadeira */
const Porta = ({f}) => (<g><rect width={2208} height={2208} fill="#c9b08a" /><rect x={760} y={260} width={720} height={1300} fill="#8a5a32" stroke={INK} strokeWidth={12} />
  {[[820, 330], [1140, 330], [820, 900], [1140, 900]].map(([x, y], i) => <rect key={i} x={x} y={y} width={280} height={520} rx={10} fill="#9a6a3c" stroke={INK} strokeWidth={8} />)}
  <circle cx={1400} cy={1000} r={34} fill="#e8b93c" stroke={INK} strokeWidth={8} /><rect x={0} y={1560} width={2208} height={648} fill="#7e6a52" /><line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} />
  <rect x={1100} y={1720} width={1000} height={160} rx={20} fill="#5aa3a0" stroke={INK} strokeWidth={8} /><text x={1600} y={1830} textAnchor="middle" fontFamily="Anton" fontSize={90} fill="#fff6e2">LAR</text></g>);
const Cadeira = ({x, y, s = 1}) => (<At x={x} y={y} s={s}><rect x={-110} y={-260} width={220} height={36} rx={8} fill="#c0453a" stroke={INK} strokeWidth={8} /><rect x={-100} y={-560} width={30} height={300} fill="#a8352c" stroke={INK} strokeWidth={7} /><rect x={70} y={-560} width={30} height={300} fill="#a8352c" stroke={INK} strokeWidth={7} /><rect x={-100} y={-560} width={200} height={50} fill="#c0453a" stroke={INK} strokeWidth={7} />
  {[-90, 70].map((dx) => <rect key={dx} x={dx} y={-224} width={24} height={224} fill="#a8352c" stroke={INK} strokeWidth={6} />)}</At>);
const Faixa = ({x = 1104, y = 330, t = 'CORRIDA DE ROLIMÃ', w = 1500}) => (<g><line x1={x - w / 2} y1={y - 30} x2={x - w / 2} y2={1460} stroke={INK} strokeWidth={16} /><line x1={x + w / 2} y1={y - 30} x2={x + w / 2} y2={1460} stroke={INK} strokeWidth={16} />
  <rect x={x - w / 2} y={y - 60} width={w} height={150} fill="#e0463a" stroke={INK} strokeWidth={10} /><text x={x} y={y + 45} textAnchor="middle" fontFamily="Anton" fontSize={104} fill="#fff6e2">{t}</text></g>);
/** ladeira: rua inclinada descendo da esquerda para a direita */
const ANG = 14, TG = Math.tan(ANG * Math.PI / 180);
const yLad = (x) => 1150 + (x - 0) * TG;
const Ladeira = ({f, chegada = false}) => (<g><rect width={2208} height={2208} fill="#8fd0f0" />
  {[[300, 300], [1500, 220], [1900, 420]].map(([x, y], i) => <g key={i} transform={`translate(${x + 10 * Math.sin(f * 0.02 + i)},${y})`}><ellipse rx={150} ry={60} fill="#fff" /><ellipse cx={-80} cy={20} rx={90} ry={45} fill="#fff" /><ellipse cx={90} cy={15} rx={100} ry={50} fill="#fff" /></g>)}
  {Array.from({length: 8}, (_, i) => { const x = 60 + i * 290, yb = yLad(x) - 40; return <g key={i}><rect x={x} y={yb - 380} width={220} height={380} fill={['#f2c6a0', '#bfe3f5', '#f6e1b8', '#d6e8d0'][i % 4]} stroke={INK} strokeWidth={8} /><polygon points={`${x - 20},${yb - 380} ${x + 110},${yb - 500} ${x + 240},${yb - 380}`} fill="#c0453a" stroke={INK} strokeWidth={8} /><rect x={x + 70} y={yb - 300} width={80} height={80} fill="#fff6c0" stroke={INK} strokeWidth={6} /></g>; })}
  <polygon points={`0,${yLad(0) - 40} 2208,${yLad(2208) - 40} 2208,${yLad(2208)} 0,${yLad(0)}`} fill="#e8e2d4" stroke={INK} strokeWidth={7} />
  <polygon points={`0,${yLad(0)} 2208,${yLad(2208)} 2208,2208 0,2208`} fill="#6f7680" stroke={INK} strokeWidth={7} />
  {Array.from({length: 7}, (_, i) => { const x = i * 360; return <line key={i} x1={x} y1={yLad(x) + 200} x2={x + 180} y2={yLad(x + 180) + 200} stroke="#f0f0e6" strokeWidth={22} />; })}
  {chegada && <g><Faixa x={1700} y={600} t="CHEGADA" w={900} /></g>}
  {Array.from({length: 5}, (_, i) => { const x = 250 + i * 420; return <g key={i}><rect x={x - 40} y={yLad(x) - 40 - 70} width={80} height={70} fill={['#e0463a', '#ffd640', '#4d79b3', '#5aa36f', '#d65a8a'][i]} stroke={INK} strokeWidth={6} /></g>; })}</g>);
/** Lipe no carrinho, com o pai pequeno no ombro. x = centro do carrinho no palco */
const NaCorrida = ({f, x, y, rot = ANG, grita = 0, ex = 'sorriso'}) => (<g transform={`translate(${x},${y}) rotate(${rot})`}>
  <Lipe f={f} x={-40} y={-20} h={560} expr={ex} look={0.5} braco_d={1.2} braco_e={0.5} walk={0} sombra={false} />
  <Pai f={f} x={-185} y={-20 - 560 * 0.56} h={190} expr="sorriso" gesto="comemora" boca={grita} sombra={false} />
  <Carrinho f={f} x={0} y={60} s={0.72} gira={f * 30} /></g>);

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, quem fica cansado encolhe.
const s0 = (f) => {
  if (f < CAPA) return (<><Palco cam={[1104, 1150, 1.05 + 0.002 * f, 1.0, -2]} luz="vivo" desfoque={14}><Rua f={f} /></Palco>
    <CloseLipe f={f} expr="choque" look={0.5} s={0.8 + 0.0014 * f} shake={0.4} />
    <Tela><g transform="translate(900,1720)"><Pessoa f={f} x={0} y={0} h={240} {...PAI} seed={6} expr="sorriso" gesto="acena" /></g></Tela>
    <Texto f={f} linhas={['NESTA CIDADE,', 'QUEM *CANSA*', '*ENCOLHE*']} y={150} size={110} stagger={0} de={-8} /></>);
  const k = smooth(ramp(f, CAPA, wt(0, 'encolhe') + 10));
  return (<Palco cam={[1104, lerp(1250, 1380, k), zoom(f - CAPA, 1.25), 1.1]} luz="vivo"><Rua f={f} />
    <Pessoa f={f} x={1280} y={1800} h={lerp(1000, 380, k)} {...CART} seed={21} expr={k > 0.5 ? 'choque' : 'preocupado'} gesto="cabeca" look={-0.6} flip />
    <Suor f={f} x={1280} y={1800 - lerp(1000, 380, k) - 40} s={lerp(1.4, 0.6, k)} /><Poeira f={f} x={1280} y={1500} de={wt(0, 'encolhe')} r={300} n={18} />
    <Lipe f={f} x={850} y={1810} expr="choque" gesto="maos_peito" look={0.7} /></Palco>);
};
// 1: E o Lipe tinha um problema: Meu pai foi na reunião da escola do tamanho de um grampeador! A professora quase grampeou ele!
const s1 = (f) => {
  const me = wt(1, 'Meu') - 3, gr = wt(1, 'grampeador') - 6, pr = wt(1, 'professora') - 3, gp = wt(1, 'grampeou') - 4, B = boca(1, f, 'Meu', 'ele');
  if (f < me) return (<><Desf f={f}><SalaAula f={f} /></Desf><CloseLipe f={f} expr="preocupado" look={0.6 * Math.sin(f * 0.18)} /><Rubor k={ramp(f, 4, 30)} /></>);
  if (f < gr) return (<><Desf f={f} de={me}><SalaAula f={f} /></Desf><CloseLipe f={f} expr="preocupado" look={-0.4} boca={B} /><Rubor k={1} /></>);
  if (f < pr) return (<Palco cam={[1250, 1330, zoom(f - gr, 1.7), 1.3]} luz="vivo"><SalaAula f={f} /><CarteirasFrente />
    <Pai f={f} x={1180} y={1392} h={190} expr="sorriso" gesto="acena" look={0.5} sombra={false} /><Grampeador x={1420} y={1388} s={0.6} />
    <Pessoa f={f} x={1720} y={1800} h={ADU} {...PROF} seed={12} expr="curioso" look={-0.8} tilt={-6} gesto="segura" flip /><Lipe f={f} x={760} y={1810} expr="medo" gesto="cabeca" look={0.4} /></Palco>);
  return (<Palco cam={[1330, 1300, zoom(f - pr, 1.95), 1.45, kick(f, gp + 4, 2)]} luz="vivo"><SalaAula f={f} /><CarteirasFrente />
    <Pai f={f} x={f < gp ? 1180 : 1080} y={1392 - (f >= gp ? 60 * Math.abs(Math.sin((f - gp) * 0.35)) : 0)} h={190} expr={f < gp ? 'curioso' : 'choque'} gesto={f < gp ? 'acena' : 'up'} look={0.6} sombra={false} />
    <Pessoa f={f} x={1640} y={1800} h={ADU} {...PROF} seed={12} expr="desconfiado" look={-0.8} braco_d={1.4} braco_e={0.3} flip />
    <Grampeador x={lerp(1420, 1300, ramp(f, pr, gp))} y={lerp(1388, 1250, ramp(f, pr, gp))} s={0.6} abre={f < gp ? 0.6 : 0} />
    <TextoPalco f={f} t="CLAC!" x={1180} y={1030} de={gp + 3} size={110} cor="#ff5a48" contorno="#ffffff" /></Palco>);
};
// 2: O carteiro termina o dia do tamanho de uma carta. E quem dorme bem acorda grande de novo.
const s2 = (f) => {
  const e = wt(2, 'E') - 3, ac = wt(2, 'acorda') - 3;
  if (f < e) return (<Palco cam={[lerp(1050, 1160, smooth(ramp(f, 0, e))), 1500, zoom(f, 1.9), 1.4]} luz="tarde"><Rua luz="tarde" f={f} scroll={f * 3} />
    <Pessoa f={f} x={1100} y={1800} h={lerp(560, 250, smooth(ramp(f, 0, wt(2, 'carta'))))} {...CART} seed={21} expr="preocupado" look={0.6} gesto="segura" walk={0.4} />
    <Carta x={1270} y={1700} s={0.8} rot={-8} /><Suor f={f} x={1100} y={1500} s={0.8} /></Palco>);
  if (f < ac) return (<Palco cam={[1700, 1250, zoom(f - e, 1.55), 1.25]} luz="noite"><Quarto luz="noite" f={f} />
    <g transform="translate(1870,1290) rotate(-84)"><Pessoa f={f} x={0} y={300} h={340} {...CART} seed={21} expr="sorriso" gesto="segura" sombra={false} blink /></g>
    <path d="M1790,1500 L1775,1220 Q1950,1150 2190,1210 L2190,1560 L1770,1560 Z" fill="#6a8fd8" stroke={INK} strokeWidth={9} /><Zzz f={f} x={1700} y={1050} /></Palco>);
  const k = easeOut(ramp(f, ac, wt(2, 'grande') + 6));
  return (<Palco cam={[1104, 1300, zoom(f - ac, 1.3) * (1 - 0.1 * k), 1.15]} luz="vivo"><Quarto luz="dia" f={f} /><Pessoa f={f} x={1104} y={1800} h={lerp(340, 1000, k)} {...CART} seed={21} expr="sorriso" gesto="comemora" look={0} />
    <Pufe f={f} x={1104} y={1700} de={wt(2, 'grande') - 2} r={260} /><Poeira f={f} x={1104} y={1200} de={wt(2, 'grande')} r={420} n={22} /></Palco>);
};
// 3: O pai do Lipe saía enorme. E voltava pequenininho, subindo na cadeira pra abrir a porta.
const s3 = (f) => {
  const e = wt(3, 'E') - 3, su = wt(3, 'subindo') - 3;
  if (f < e) return (<Palco cam={[1104, lerp(1050, 1250, smooth(ramp(f, 0, e))), zoom(f, 1.05), 1.0]} luz="vivo"><Rua f={f} scroll={f * 5} />
    <Pai f={f} x={1104} y={1820} h={1250} expr="sorriso" gesto="acena" look={0.3} walk={0.5} /><Maleta x={1250} y={1300} s={1.1} /><Lipe f={f} x={700} y={1820} expr="sorriso" gesto="acena" look={0.7} /></Palco>);
  if (f < su) return (<Palco cam={[1104, 1650, zoom(f - e, 2.1), 1.5]} luz="noite"><Rua luz="noite" f={f} scroll={f * 2} />
    <Pai f={f} x={1104} y={1810} h={230} expr="preocupado" look={0.4} walk={0.35} gesto="segura" /><Maleta x={1180} y={1770} s={0.45} /><Suor f={f} x={1104} y={1560} s={0.5} /></Palco>);
  const sb = easeOut(ramp(f, su, su + 30));
  return (<Palco cam={[1250, lerp(1400, 1250, sb), zoom(f - su, 1.6), 1.3]} luz="noite_fab"><Porta f={f} /><Cadeira x={1330} y={1700} s={1.0} />
    <Pai f={f} x={lerp(1150, 1330, sb)} y={lerp(1700, 1440, sb)} h={230} expr="preocupado" look={0.6} braco_d={lerp(0.3, 2.6, ramp(f, su + 24, su + 40))} braco_e={0.5} /></Palco>);
};
// 4: E o Lipe tinha vergonha. O pai do Biel era o maior da rua. E nunca encolhia.
const s4 = (f) => {
  const o = wt(4, 'O') - 3, e2 = wt(4, 'nunca') - 6;
  if (f < o) return (<><Desf f={f}><Rua f={f} /></Desf><CloseLipe f={f} expr="preocupado" look={-0.7} /><Rubor k={ramp(f, 2, 20)} /></>);
  return (<><Palco cam={[1104, lerp(1000, 1150, smooth(ramp(f, o, D(4)))), zoom(f - o, 1.0), 1.0]} luz="vivo"><Rua f={f} />
    <PaiB f={f} x={1450} y={1830} expr="sorriso" look={-0.4} gesto="cintura" /><Biel f={f} x={1800} y={1830} expr="sorriso" look={-0.6} gesto="acena" flip />
    <Pai f={f} x={760} y={1820} h={260} expr="sorriso" look={0.6} gesto="acena" /><Lipe f={f} x={560} y={1830} expr="preocupado" look={0.7} gesto="cabeca" />
    {f >= e2 && <TextoPalco f={f} t="NUNCA!" x={1450} y={360} de={e2} size={110} cor="#ffd640" />}</Palco>
    <Selo f={f} t="O PAI DO BIEL" y={330} de={o + 6} size={90} cor="#2f8a8a" /></>);
};
// 5: Aí chegou a corrida de carrinho de rolimã da escola. Cada criança ia construir o seu com o pai.
const s5 = (f) => {
  const ca = wt(5, 'Cada') - 3;
  if (f < ca) return (<Palco cam={[1104, lerp(900, 1250, smooth(ramp(f, 0, ca))), zoom(f, 1.15), 1.05]} luz="vivo"><Escola f={f} /><Faixa />
    <Carrinho f={f} x={lerp(-300, 1104, easeOut(ramp(f, 0, 40)))} y={1760} s={0.8} gira={f * 20} nome="" cor="#5aa36f" /><Lipe f={f} x={1500} y={1830} expr="sorriso" gesto="comemora" look={-0.5} /></Palco>);
  const bate = (o) => 1.4 + 0.9 * Math.abs(Math.sin(f * 0.35 + o));
  return (<Palco cam={[1104, 1330, zoom(f - ca, 1.35), 1.15]} luz="vivo"><Patio f={f} />
    <Pessoa f={f} x={560} y={1800} h={ADU} {...GENTE[3]} seed={22} expr="sorriso" look={0.6} braco_d={bate(0)} braco_e={0.4} /><Pessoa f={f} x={800} y={1810} h={KID} {...GENTE[4]} seed={23} expr="sorriso" look={-0.6} gesto="comemora" flip />
    <Tabuas x={680} y={1880} s={0.7} />
    <Pessoa f={f} x={1500} y={1800} h={ADU} {...GENTE[0]} seed={24} expr="curioso" look={0.6} braco_d={bate(1.5)} braco_e={0.4} /><Pessoa f={f} x={1760} y={1810} h={KID} {...GENTE[1]} seed={25} expr="sorriso" look={-0.6} gesto="segura" flip />
    <Carrinho f={f} x={1620} y={1930} s={0.55} nome="" cor="#4d79b3" /><TextoPalco f={f} t="TOC TOC!" x={1104} y={900} de={ca + 6} size={90} /></Palco>);
};
// 6: E o Lipe nem pensou: Vou fazer com o pai do Biel. O meu não alcança nem o martelo.
const s6 = (f) => {
  const vo = wt(6, 'Vou') - 3, om = wt(6, 'meu') - 6, B = boca(6, f, 'Vou', 'martelo');
  if (f < vo) return (<><Desf f={f}><Rua f={f} /></Desf><CloseLipe f={f} expr="desconfiado" look={0.6} /></>);
  if (f < om) return (<><Palco cam={[1300, 1250, zoom(f - vo, 1.4), 1.2]} luz="vivo"><Rua f={f} /><Lipe f={f} x={950} y={1830} expr="sorriso" look={0.8} gesto="aponta" boca={B} /><PaiB f={f} x={1550} y={1830} expr="sorriso" look={-0.4} gesto="cintura" flip /></Palco>
    <Balao f={f} t="VOU FAZER COM O PAI DO BIEL!" x={540} y={360} de={vo} size={66} /></>);
  const pulo = Math.abs(Math.sin((f - om) * 0.28));
  return (<Palco cam={[1150, 1320, zoom(f - om, 1.7), 1.3]} luz="vivo"><Sala f={f} /><rect x={980} y={1020} width={520} height={30} fill="#8a5a32" stroke={INK} strokeWidth={8} /><Martelo x={1250} y={980} s={0.7} rot={90} />
    <Pai f={f} x={1180} y={1720 - 240 * pulo} h={230} expr="preocupado" look={0.3} gesto="up" /><Lipe f={f} x={800} y={1820} expr="desconfiado" look={0.7} gesto="cintura" boca={B} /></Palco>);
};
// 7: Mas toda noite, vinha um barulho da garagem: Toc. Toc. Toc.
const s7 = (f) => {
  const t1 = wt(7, 'Toc') - 3, t2 = wt(7, 'Toc', 1) - 3, t3 = wt(7, 'Toc', 2) - 3;
  if (f < t1) return (<Palco cam={[1750, 1250, zoom(f, 1.6), 1.3]} luz="noite_fab"><Quarto luz="noite" f={f} />
    <g transform="translate(1870,1290) rotate(-84)"><LipeP f={f} x={0} y={330} expr="sorriso" gesto="segura" sombra={false} blink /></g>
    <path d="M1790,1500 L1775,1200 Q1950,1130 2190,1190 L2190,1560 L1770,1560 Z" fill="#6a8fd8" stroke={INK} strokeWidth={9} /><Zzz f={f} x={1650} y={1040} /></Palco>);
  return (<Palco cam={[1104, 1300, zoom(f - t1, 1.2) * (1 + 0.06 * (pulse(f, t2, 5) + pulse(f, t3, 5))), 1.1, kick(f, t1, 1) + kick(f, t2, 1) + kick(f, t3, 1.5)]} luz="noite_fab"><Rua luz="noite" f={f} />
    <g><rect x={700} y={900} width={820} height={560} fill="#c9a06a" stroke={INK} strokeWidth={10} /><polygon points="660,910 1110,640 1560,910" fill="#8a5a32" stroke={INK} strokeWidth={10} />
      <rect x={800} y={1080} width={620} height={380} fill="#ffd56a" stroke={INK} strokeWidth={9} />{Array.from({length: 6}, (_, i) => <line key={i} x1={800} y1={1080 + i * 63} x2={1420} y2={1080 + i * 63} stroke="#c9a040" strokeWidth={6} />)}
      <circle cx={1110} cy={1270} r={520} fill="url(#kLuzAmarela)" /></g>
    <TextoPalco f={f} t="TOC!" x={900} y={820} de={t1} size={120} rot={-8} /><TextoPalco f={f} t="TOC!" x={1320} y={700} de={t2} size={120} rot={6} /><TextoPalco f={f} t="TOC!" x={1110} y={560} de={t3} size={140} cor="#ffd640" /></Palco>);
};
// 8: E de manhã, o pai estava menor ainda. Com serragem no cabelo. Pai, você tá do tamanho de uma xícara! Dormi mal, filho.
const s8 = (f) => {
  const co = wt(8, 'Com') - 3, pa = wt(8, 'Pai') - 3, dm = wt(8, 'Dormi') - 3;
  if (f < co) return (<Palco cam={[1104, 1240, zoom(f, 1.5) * (1 + 0.12 * smooth(ramp(f, 10, co))), 1.25]} luz="vivo"><Cozinha f={f} /><MesaFrente />
    <Pai f={f} x={1000} y={1300} h={190} expr="preocupado" look={0.6} gesto="segura" sombra={false} /><Xicara x={1250} y={1300} s={0.85} /></Palco>);
  if (f < pa) return (<><Desf f={f} de={co}><Cozinha f={f} /></Desf><ClosePai f={f} expr="preocupado" look={0.2} blink={f % 70 < 6} /><SerragemClose /></>);
  if (f < dm) return (<Palco cam={[1104, 1220, zoom(f - pa, 1.45), 1.2]} luz="vivo"><Cozinha f={f} /><Lipe f={f} x={720} y={1820} expr="choque" look={0.8} gesto="aponta" boca={boca(8, f, 'Pai', 'xicara')} /><MesaFrente />
    <Pai f={f} x={1160} y={1300} h={190} expr="sorriso" look={-0.6} gesto="ombros" sombra={false} /><Xicara x={1380} y={1300} s={0.85} /></Palco>);
  return (<><Desf f={f} de={dm}><Cozinha f={f} /></Desf><ClosePai f={f} expr="sorriso" look={-0.4} boca={boca(8, f, 'Dormi', 'filho')} /><SerragemClose /></>);
};
// 9: No sábado, na casa do Biel, o pai gigante sentou no sofá, pegou o celular e falou: Montem vocês.
const s9 = (f) => {
  const se = wt(9, 'sentou') - 3, mo = wt(9, 'Montem') - 3;
  if (f < se) return (<><Palco cam={[1104, 1150, zoom(f, 1.08), 1.02]} luz="vivo"><Sala f={f} parede="#cfe3f0" /><PaiB f={f} x={1104} y={1800} expr="sorriso" gesto="acena" look={0} />
    <Lipe f={f} x={640} y={1830} expr="sorriso" gesto="comemora" look={0.6} /><Biel f={f} x={1560} y={1830} expr="sorriso" gesto="segura" look={-0.6} flip /><Tabuas x={1104} y={1960} s={0.7} /></Palco>
    <Selo f={f} t="SÁBADO" y={330} de={3} size={100} cor="#7a5ab0" /></>);
  if (f < mo) return (<Palco cam={[1104, 1150, zoom(f - se, 1.35), 1.15]} luz="vivo"><Sala f={f} parede="#cfe3f0" /><PaiB f={f} x={1104} y={1330 + 0.28 * 1300} expr="neutro" look={0.2} braco_d={1.6} braco_e={0.4} sombra={false} /><SofaFrente />
    <g transform={`translate(1240,${1330 + 0.28 * 1300 - 1300 * 0.5})`}><rect x={-40} y={-70} width={80} height={140} rx={14} fill="#2a2d3a" stroke={INK} strokeWidth={8} /><rect x={-28} y={-56} width={56} height={104} fill="#7fd0ff" /></g></Palco>);
  return (<><Desf f={f} de={mo}><Sala f={f} parede="#cfe3f0" /></Desf><ClosePaiB f={f} expr="neutro" look={0.6} boca={boca(9, f, 'Montem', 'voces')} /><Balao f={f} t="MONTEM VOCÊS." x={540} y={360} de={mo} size={92} /></>);
};
// 10: Os dois montaram sozinhos. A roda caiu. O volante caiu. O carrinho inteiro desmontou.
const s10 = (f) => {
  const ro = wt(10, 'roda') - 4, vo = wt(10, 'volante') - 4, de = wt(10, 'desmontou') - 4;
  const bate = (o) => 1.4 + 0.9 * Math.abs(Math.sin(f * 0.35 + o));
  if (f < ro) return (<Palco cam={[1104, 1300, zoom(f, 1.35), 1.15]} luz="vivo"><Quintal luz="dia" f={f} /><Lipe f={f} x={800} y={1820} expr="curioso" look={0.6} braco_d={bate(0)} braco_e={0.4} />
    <Biel f={f} x={1420} y={1820} expr="curioso" look={-0.6} braco_d={bate(1.2)} braco_e={0.4} flip /><Carrinho f={f} x={1104} y={1900} s={0.7} nome="" cor="#d9a05b" /><TextoPalco f={f} t="TOC TOC!" x={1104} y={1000} de={4} size={90} /></Palco>);
  const q = f < de ? 0 : easeOut(ramp(f, de, de + 14));
  return (<Palco cam={[1104 + (f >= vo ? 60 : 0), 1500, zoom(f - ro, f < de ? 1.8 : 1.45), 1.35, kick(f, ro + 4, 1.5) + kick(f, vo + 4, 1.5) + kick(f, de + 4, 3)]} luz="vivo"><Quintal luz="dia" f={f} />
    <Lipe f={f} x={760} y={1820} expr={f < de ? 'choque' : 'medo'} look={0.6} gesto={f < de ? 'maos_peito' : 'cabeca'} /><Biel f={f} x={1460} y={1820} expr="choque" look={-0.6} gesto="cabeca" flip />
    <Carrinho f={f} x={1104} y={1900} s={0.7} nome="" cor="#d9a05b" quebrado={q} volante={f < vo + 6} />
    {f >= ro && f < de && <circle cx={lerp(1290, 2100, ramp(f, ro, ro + 40))} cy={1880} r={44} fill="#4a4e5c" stroke={INK} strokeWidth={9} />}
    {f >= vo && <g transform={`translate(${1330 + 3 * (f - vo)},${Math.min(1880, 1620 + 0.5 * (f - vo) * (f - vo))}) rotate(${(f - vo) * 12})`}><ellipse rx={58} ry={20} fill="none" stroke={INK} strokeWidth={12} /></g>}
    <Pufe f={f} x={1104} y={1850} de={de} r={330} /><TextoPalco f={f} t={f < vo ? 'PLÓFT!' : f < de ? 'PLÉC!' : 'CATAPLOFT!'} x={1104} y={1100} de={f < vo ? ro : f < de ? vo : de} size={f < de ? 100 : 120} cor="#ff8a5a" /></Palco>);
};
// 11: O Lipe chegou em casa bravo. E o pai, do tamanho de um sapato, perguntou: E o carrinho, filho?
const s11 = (f) => {
  const e = wt(11, 'E') - 3, pe = wt(11, 'perguntou') - 3;
  if (f < e) return (<Palco cam={[lerp(980, 1180, smooth(ramp(f, 0, e))), 1350, zoom(f, 1.5), 1.25]} luz="tarde"><Rua luz="tarde" f={f} scroll={f * 6} /><Lipe f={f} x={1104} y={1820} expr="bravo" look={0.5} gesto="punho" walk={0.6} /></Palco>);
  if (f < pe) return (<Palco cam={[1104, 1620, zoom(f - e, 2.2), 1.6]} luz="noite_fab"><Sala luz="noite" f={f} /><Pai f={f} x={1000} y={1800} h={150} expr="sorriso" look={0.5} gesto="acena" /><Sapato x={1230} y={1800} s={0.6} /></Palco>);
  return (<><Desf f={f} de={pe} luz="noite_fab"><Sala luz="noite" f={f} /></Desf><ClosePai f={f} expr="curioso" look={0.4} boca={boca(11, f, 'E', 'filho')} /></>);
};
// 12: Por que você não é grande igual ao pai do Biel? O pai não respondeu. Olhou pro chão. E foi pra garagem.
const s12 = (f) => {
  const op = wt(12, 'O') - 3, ol = wt(12, 'Olhou') - 3, ef = wt(12, 'foi') - 6;
  if (f < op) return (<><Palco cam={[1060, 1450, zoom(f, 1.7), 1.3]} luz="noite_fab"><Sala luz="noite" f={f} /><Lipe f={f} x={900} y={1820} expr="bravo" look={0.8} braco_d={1.1} braco_e={1.1} boca={boca(12, f, 'Por', 'Biel')} /><Pai f={f} x={1260} y={1800} h={150} expr="choque" look={-0.6} gesto="maos_peito" /></Palco>
    <Balao f={f} t="POR QUE VOCÊ NÃO É GRANDE?" x={540} y={360} de={2} size={70} /></>);
  if (f < ef) return (<><Desf f={f} de={op} luz="noite_fab"><Sala luz="noite" f={f} /></Desf><ClosePai f={f} expr="preocupado" look={f < ol ? -0.3 : 0} lagrima={0.25 + ((f / 50) % 0.6)} /></>);
  return (<Palco cam={[1250, 1600, zoom(f - ef, 1.9), 1.45]} luz="noite_fab"><Sala luz="noite" f={f} /><rect x={1500} y={900} width={380} height={660} fill="#3a2a20" stroke={INK} strokeWidth={10} /><polygon points="1500,900 1880,900 1880,1560 1500,1560" fill="#ffd56a" opacity={0.5} />
    <Pai f={f} x={lerp(1100, 1600, ramp(f, ef, ef + 70))} y={1800} h={150} expr="preocupado" look={0.6} walk={0.4} /></Palco>);
};
// 13: No dia da corrida, o Biel sentou no meio-fio e falou baixinho:
const Meiofio = () => <rect x={-20} y={1830} width={2248} height={400} fill="#6f7680" stroke={INK} strokeWidth={8} />;
const s13 = (f) => (<><Palco cam={[lerp(900, 1200, smooth(ramp(f, 0, D(13)))), lerp(1150, 1450, smooth(ramp(f, 0, D(13)))), zoom(f, 1.15) * (1 + 0.3 * smooth(ramp(f, 30, D(13)))), 1.1]} luz="tarde"><Escola luz="tarde" f={f} /><Faixa />
  <Carrinho f={f} x={480} y={1760} s={0.6} nome="" cor="#5aa36f" /><Lipe f={f} x={900} y={1820} expr="preocupado" look={0.6} gesto="segura" /><Biel f={f} x={1250} y={1830 + 0.28 * KID} expr="preocupado" look={-0.4} gesto="maos_peito" sombra={false} /><Meiofio /></Palco>
  <Selo f={f} t="DIA DA CORRIDA" y={330} de={3} size={90} cor="#e0463a" /></>);
// 14: Meu pai nunca encolhe porque ele nunca cansa. E ele nunca cansa porque nunca faz nada comigo.
const s14 = (f) => {
  const e = wt(14, 'E') - 3, na = wt(14, 'faz') - 3, B = boca(14, f, 'Meu', 'comigo');
  if (f < e) return (<><Desf f={f} luz="tarde"><Escola luz="tarde" f={f} /></Desf><CloseBiel f={f} expr="preocupado" look={-0.5} boca={B} /></>);
  if (f < na) return (<Palco cam={[1150, 1250, zoom(f - e, 1.3), 1.15]} luz="sepia"><Sala f={f} parede="#cfe3f0" /><PaiB f={f} x={1250} y={1330 + 0.28 * 1300} expr="neutro" look={0.3} braco_d={1.6} braco_e={0.4} sombra={false} /><SofaFrente />
    <Biel f={f} x={700} y={1820} expr="sorriso" look={0.7} gesto="acena" /></Palco>);
  return (<><Desf f={f} de={na} luz="tarde"><Escola luz="tarde" f={f} /></Desf><CloseBiel f={f} expr="preocupado" look={0} boca={B} lagrima={0.3 + ((f / 50) % 0.5)} /></>);
};
// 15: O Lipe lembrou do toc, toc, toc. Da serragem. Do pai cada dia menor.
const s15 = (f) => {
  const da = wt(15, 'Da') - 3, dp = wt(15, 'Do') - 3;
  if (f < da) return (<><Desf f={f} luz="tarde"><Escola luz="tarde" f={f} /></Desf><CloseLipe f={f} expr="choque" look={0} s={0.86 * (1 + 0.08 * easeOut(ramp(f, 2, 20)))} />
    <Tela>{[0, 1, 2].map((i) => <TextoPalco key={i} f={f} t="toc" x={[220, 860, 540][i]} y={[480, 420, 300][i]} de={wt(15, 'toc', i) - 2} size={80} cor="#fff6c0" />)}</Tela></>);
  if (f < dp) return (<><Desf f={f} de={da} luz="sepia"><Cozinha f={f} /></Desf><ClosePai f={f} expr="preocupado" look={0.3} /><SerragemClose n={22} /></>);
  return (<Palco cam={[1104, 1450, zoom(f - dp, 1.55), 1.25]} luz="sepia"><Rua f={f} />
    {[1000, 700, 450, 260, 150].map((h, i) => <g key={i} opacity={ramp(f, dp + i * 6, dp + i * 6 + 6)}><Pai f={f} x={560 + i * 300} y={1810} h={h * 0.75} expr="preocupado" look={0.5} gesto={i % 2 ? 'segura' : 'cabeca'} /></g>)}</Palco>);
};
// 16: Ele correu pra casa e abriu a garagem.
const s16 = (f) => {
  const ab = wt(16, 'abriu') - 3;
  if (f < ab) return (<Palco cam={[1104, 1350, zoom(f, 1.4), 1.2]} luz="tarde"><Rua luz="tarde" f={f} scroll={f * 30} /><Lipe f={f} x={1104} y={1820} expr="choque" look={0.8} run /><LinhasVel f={f} x={960} y={1700} h={700} /></Palco>);
  const k = easeOut(ramp(f, ab, ab + 22));
  return (<Palco cam={[1110, 1250, zoom(f - ab, 1.25), 1.1]} luz="tarde" flash={0.5 * pulse(f, ab + 16, 4)}><Rua luz="tarde" f={f} />
    <rect x={700} y={900} width={820} height={560} fill="#c9a06a" stroke={INK} strokeWidth={10} /><polygon points="660,910 1110,640 1560,910" fill="#8a5a32" stroke={INK} strokeWidth={10} />
    <rect x={800} y={1080} width={620} height={380} fill="#fff1b0" stroke={INK} strokeWidth={9} /><rect x={800} y={1080} width={620} height={380 * (1 - k)} fill="#e8d2a8" stroke={INK} strokeWidth={9} />
    <circle cx={1110} cy={1300} r={600 * k} fill="url(#kBrilho)" /><Lipe f={f} x={1110} y={1820} expr="choque" look={0} gesto="maos_peito" /></Palco>);
};
// 17: Lá dentro tinha um carrinho amarelo, com o nome Lipe pintado do lado. E em cima do volante, dormindo, um pai do tamanho de um pão.
const s17 = (f) => {
  const li = wt(17, 'nome') - 3, e = wt(17, 'E') - 3, um = wt(17, 'dormindo') - 3, pa = wt(17, 'tamanho') - 3;
  const Cena = ({ff}) => (<g><Garagem f={ff} /><Carrinho f={ff} x={1104} y={1700} s={1.15} /><Poeira f={ff} x={1104} y={1450} de={4} r={520} n={20} />
    <g transform="translate(1404,1404) rotate(-78)"><Pai f={ff} x={0} y={60} h={150} expr="sorriso" gesto="segura" sombra={false} blink /></g><Martelo x={760} y={1660} s={0.8} rot={70} /><Zzz f={ff} x={1430} y={1300} s={0.7} /></g>);
  if (f < li) return (<Palco cam={[1104, lerp(1350, 1450, smooth(ramp(f, 0, li))), zoom(f, 1.25), 1.1]} luz="vivo"><Cena ff={f} /></Palco>);
  if (f < e) return (<Palco cam={[1050, 1600, zoom(f - li, 2.2), 1.6]} luz="vivo"><Cena ff={f} /><Brilho x={1330} y={1560} r={50 + 10 * Math.sin(f * 0.3)} /></Palco>);
  if (f < pa) return (<Palco cam={[1400, 1380, zoom(f - e, 2.1), 1.6]} luz="tarde"><Cena ff={f} /></Palco>);
  return (<Palco cam={[1420, 1400, zoom(f - pa, 2.8), 2.0]} luz="tarde"><Cena ff={f} /><Pao x={1700} y={1360} s={0.45} rot={-6} /><TextoPalco f={f} t="PÃO" x={1700} y={1250} de={wt(17, 'pao') - 3} size={60} /></Palco>);
};
// 18: O pai não encolhia porque era fraco. Ele encolhia de tanto se gastar pelo Lipe.
const s18 = (f) => {
  const el = wt(18, 'Ele') - 3, ga = wt(18, 'gastar') - 3;
  if (f < el) return (<><Desf f={f} luz="tarde"><Garagem f={f} /></Desf><CloseLipe f={f} expr="preocupado" look={0.3} lagrima={0.3 + ((f / 50) % 0.6)} /></>);
  const bate = 1.4 + 1.0 * Math.abs(Math.sin(f * 0.4)), k = smooth(ramp(f, el, D(18)));
  return (<Palco cam={[1104, 1450, zoom(f - el, 1.6), 1.3]} luz="noite_fab"><Garagem f={f} /><Carrinho f={f} x={1104} y={1880} s={0.9} nome="" />
    <Pai f={f} x={880} y={1800} h={lerp(700, 260, k)} expr="sorriso" look={0.6} braco_d={bate} braco_e={0.4} /><Suor f={f} x={880} y={1800 - lerp(700, 260, k) - 30} s={0.9} />
    <Poeira f={f} x={1000} y={1700} de={ga} r={300} n={20} cor="#f2d49a" /><TextoPalco f={f} t="TOC!" x={1104} y={1000} de={el + 6} size={90} /></Palco>);
};
// 19: O Lipe pegou o pai nas mãos: Desculpa, pai. Você é o maior da rua. E o pai abriu um olho: Dá tempo da corrida?
const Maos = ({f, aberto = false, B = 0}) => (<Tela><defs><radialGradient id="fMaos"><stop offset="0" stopColor="#ffe9a0" /><stop offset="1" stopColor="#8a6a4a" /></radialGradient></defs><rect width={1080} height={1920} fill="url(#fMaos)" />
  {[-1, 1].map((d) => <g key={d} transform={`translate(540,0) scale(${d},1)`}><path d="M300,1960 L560,1960 L470,1420 L250,1440 Z" fill={LIPE.roupa} stroke={INK} strokeWidth={14} strokeLinejoin="round" /></g>)}
  <path d="M90,1250 Q110,1500 540,1520 Q970,1500 990,1250 Q900,1330 540,1340 Q180,1330 90,1250 Z" fill={LIPE.pele} stroke={INK} strokeWidth={14} />
  <g transform="translate(540,1300) rotate(-80)"><Pessoa f={f} x={0} y={120} h={560} {...PAI} seed={6} expr={aberto ? 'sorriso' : 'sorriso'} gesto={aberto ? 'acena' : 'segura'} boca={B} sombra={false} blink={!aberto} /></g>
  <path d="M110,1290 Q130,1480 540,1500 Q950,1480 970,1290 Q880,1410 540,1420 Q200,1410 110,1290 Z" fill={mul(LIPE.pele, 0.94)} stroke={INK} strokeWidth={12} />
  {[-1, 1].map((d) => <g key={d} transform={`translate(540,0) scale(${d},1)`}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${120 + i * 70},${1300 + i * 30} Q${150 + i * 70},${1250 + i * 30} ${190 + i * 70},${1330 + i * 32}`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />)}</g>)}
  {!aberto && <Zzz f={f} x={700} y={1050} s={1.2} />}</Tela>);
const NaMao = ({f, aberto = false, B = 0, z = 2.0, cy = 1500, ex = 'curioso', lb = 0}) => (<Palco cam={[1104, cy, zoom(f, z), 1.5]} luz="tarde"><Garagem f={f} />
  <Lipe f={f} x={1104} y={1800} expr={ex} look={0} gesto="segura" boca={lb} lagrima={0.3} />
  <g transform="translate(1104,1525) rotate(-84)"><Pai f={f} x={0} y={70} h={150} expr="sorriso" gesto={aberto ? 'acena' : 'segura'} boca={B} sombra={false} blink={!aberto} /></g>
  {!aberto && <Zzz f={f} x={1150} y={1420} s={0.5} />}</Palco>);
const s19 = (f) => {
  const de = wt(19, 'Desculpa') - 3, e = wt(19, 'E') - 3;
  if (f < de) return <NaMao f={f} z={1.6} cy={1350} ex="preocupado" />;
  if (f < e) return (<><Desf f={f} de={de} luz="tarde"><Garagem f={f} /></Desf><CloseLipe f={f} expr="sorriso" look={0.2} lagrima={0.45} boca={boca(19, f, 'Desculpa', 'rua')} /></>);
  return <NaMao f={f - e} z={2.6} cy={1480} ex="sorriso" aberto={f > wt(19, 'olho') - 4} B={boca(19, f, 'Da', 'corrida')} />;
};
// 20: Deu. O Lipe desceu a ladeira com o pai no ombro: Vai, filho! Vai!
const s20 = (f) => {
  const va = wt(20, 'Vai') - 3, t = ramp(f, 0, D(20)), x = lerp(300, 1900, t * t * 0.6 + t * 0.4), y = yLad(x) + 60;
  if (f < va) return (<Palco cam={[x + 150, y - 300, zoom(f, 1.2), 1.1]} luz="vivo"><Ladeira f={f} /><NaCorrida f={f} x={x} y={y} /><LinhasVel f={f} x={x - 400} y={y - 200} h={400} /></Palco>);
  return (<Palco cam={[x + 60, y - 430, zoom(f - va, 2.3), 1.7, 3 * Math.sin(f * 0.5)]} luz="vivo"><Ladeira f={f} /><NaCorrida f={f} x={x} y={y} grita={boca(20, f, 'Vai', 'Vai')} ex="sorriso" /><LinhasVel f={f} x={x - 350} y={y - 250} h={500} />
    <TextoPalco f={f} t="VAI, FILHO!" x={x + 80} y={y - 860} de={va} size={80} cor="#ffd640" rot={-8} /></Palco>);
};
// 21: Chegaram em último. Mas foram os únicos que chegaram rindo.
const s21 = (f) => {
  const ma = wt(21, 'Mas') - 3, x = lerp(1400, 1800, easeOut(ramp(f, 0, ma))), y = yLad(x) + 60;
  if (f < ma) return (<><Palco cam={[1600, 1300, zoom(f, 1.1), 1.05]} luz="vivo"><Ladeira f={f} chegada />
    {[1950, 2100].map((xx, i) => <Carrinho key={xx} f={f} x={xx} y={yLad(xx) + 60} rot={ANG} s={0.55} nome="" cor={i ? '#4d79b3' : '#5aa36f'} />)}<NaCorrida f={f} x={x} y={y} ex="sorriso" /></Palco>
    <Selo f={f} t="ÚLTIMO LUGAR" y={330} de={4} size={90} cor="#4d79b3" /></>);
  return (<Palco cam={[1800, yLad(1800) - 330, zoom(f - ma, 2.1), 1.6]} luz="vivo"><Ladeira f={f} chegada /><NaCorrida f={f} x={1800} y={yLad(1800) + 60} ex="sorriso" grita={0.3 + 0.7 * Math.abs(Math.sin(f * 0.3))} />
    <Confete f={f} x={1800} de={ma} n={80} larg={900} y={700} /><TextoPalco f={f} t="HA HA HA!" x={1800} y={yLad(1800) - 760} de={ma + 6} size={80} cor="#ffd640" /></Palco>);
};
// 22: Naquela noite, o Lipe lavou a louça, varreu a garagem e cobriu o pai. E acordou do tamanho de um grampeador.
const s22 = (f) => {
  const va = wt(22, 'varreu') - 3, co = wt(22, 'cobriu') - 3, ea = wt(22, 'acordou') - 6;
  const esf = 1.4 + 0.5 * Math.abs(Math.sin(f * 0.4));
  if (f < va) return (<Palco cam={[1500, 1250, zoom(f, 1.6), 1.3]} luz="noite_fab"><Cozinha luz="noite" f={f} /><LipeP f={f} x={1560} y={1800} expr="sorriso" look={0} braco_d={esf} braco_e={1.0} /><Brilho x={1450} y={990} r={30} /><Brilho x={1650} y={960} r={24} /></Palco>);
  if (f < co) return (<Palco cam={[1104, 1350, zoom(f - va, 1.45), 1.25]} luz="noite_fab"><Garagem f={f} luz={0.6} /><LipeP f={f} x={1000 + 60 * Math.sin(f * 0.2)} y={1800} expr="sorriso" look={0.5} braco_d={1.0} braco_e={0.7} />
    <line x1={1060 + 60 * Math.sin(f * 0.2)} y1={1200} x2={1200 + 90 * Math.sin(f * 0.2)} y2={1800} stroke={INK} strokeWidth={18} /><Pufe f={f} x={1200} y={1790} de={va + 6} r={120} /></Palco>);
  if (f < ea) return (<Palco cam={[1250, 1450, zoom(f - co, 2.0), 1.5]} luz="noite_fab"><Quarto luz="noite" f={f} />
    <rect x={1150} y={1340} width={300} height={140} rx={30} fill="#f4f1ea" stroke={INK} strokeWidth={8} /><g transform="translate(1340,1330) rotate(-84)"><Pai f={f} x={0} y={60} h={150} expr="sorriso" gesto="segura" sombra={false} blink /></g>
    <path d={`M1220,1350 L${lerp(1220, 1440, easeOut(ramp(f, co, co + 18)))},1350 L${lerp(1220, 1440, easeOut(ramp(f, co, co + 18)))},1420 L1220,1420 Z`} fill="#e0463a" stroke={INK} strokeWidth={7} />
    <LipeP f={f} x={900} y={1800} expr="sorriso" look={0.7} gesto="segura" /></Palco>);
  return (<Palco cam={[1700, 1300, zoom(f - ea, 2.3), 1.7, kick(f, wt(22, 'grampeador'), 2)]} luz="vivo"><Quarto luz="dia" f={f} />
    <LipeP f={f} x={1700} y={1392} h={170} expr="choque" look={0.6} gesto="cabeca" sombra={false} /><Grampeador x={1900} y={1388} s={0.6} /></Palco>);
};
// 23: E o pai? Pela primeira vez em meses, acordou enorme: Bem-vindo ao clube, filho.
const s23 = (f) => {
  const pe = wt(23, 'Pela') - 3, be = wt(23, 'clube') - 12, k = easeOut(ramp(f, pe, wt(23, 'enorme') + 6));
  if (f < pe) return (<Palco cam={[1104, 1350, zoom(f, 1.4), 1.2]} luz="vivo"><Sala f={f} /><Pai f={f} x={1104} y={1800} h={260} expr="neutro" look={0} gesto="segura" blink={f < 20} /></Palco>);
  if (f < be) return (<Palco cam={[1104, lerp(1350, 1000, k), zoom(f - pe, lerp(1.4, 1.0, k)), 1.0]} luz="vivo"><Sala f={f} /><Pai f={f} x={1104} y={1800} h={lerp(260, 1250, k)} expr="sorriso" look={0} gesto="comemora" />
    <Pufe f={f} x={1104} y={1700} de={pe + 6} r={300} /><Poeira f={f} x={1104} y={1000} de={wt(23, 'enorme')} r={600} n={26} /></Palco>);
  return (<Palco cam={[1150, 1050, zoom(f - be, 1.55), 1.3]} luz="vivo"><Sala f={f} /><Pai f={f} x={1104} y={1800} h={1150} expr="sorriso" look={0.4} gesto="segura" boca={boca(23, f, 'Bem', 'filho')} />
    <LipeP f={f} x={1104 + 0.24 * 1150} y={1800 - 1150 * 0.56} h={170} expr="sorriso" look={-0.4} gesto="comemora" sombra={false} /></Palco>);
};
// 24: Tem pai que encolhe todo dia pra você crescer.
const s24 = (f) => (<><Palco cam={[lerp(1104, 1125, smooth(ramp(f, 0, 150))), lerp(860, 830, smooth(ramp(f, 0, 150))), 1.35 * (1 + 0.0014 * f), 1.2]} luz="tarde"><Sala luz="tarde" f={f} />
  <Pai f={f} x={1230} y={1330 + 0.28 * ADU} expr="sorriso" look={-0.6} gesto="abraco" sombra={false} /><Lipe f={f} x={920} y={1330 + 0.28 * KID} expr="sorriso" look={0.6} gesto="abraco" sombra={false} /><SofaFrente />
  <Carrinho f={f} x={1104} y={1900} s={0.5} /></Palco>
  <Moral f={f} de={2} size={88} linhas={['TEM PAI QUE', '*ENCOLHE* TODO DIA', 'PRA VOCÊ *CRESCER.*']} /></>);

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24];
