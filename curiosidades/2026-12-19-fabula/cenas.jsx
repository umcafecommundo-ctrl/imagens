// Fábula "O tênis apertado" (19/12/2026) — original, com as MUDANÇAS DE 05/12 e de 13/12 (teste 13/12, 5º dos 7).
// Nesta cidade, quando alguém sente sua falta, seu sapato aperta. O Lipe acha que é a turma nova; era o Davi, às quatro, na casa da árvore.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, Rua, Escola, Patio, Quintal, Ceu, Casas, Relogio, GESTOS,
  Brilho, Poeira, Pufe, TextoPalco, LinhasVel, Explosao, LIPE, MAE, VO, GENTE, KID, ADU, INK, mul,
  wt, boca, dur, lerp, ramp, smooth, easeOut, back, kick, pulse, camClose, rnd} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const zoom = (f, z) => z * (1 + 0.0015 * Math.max(0, f));
const Tela = ({children}) => (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>{children}</svg>);
const DAVI = {pele: '#a86b45', cabelo: '#1e1a18', penteado: 'curto', roupa: '#e0583a', calca: '#4a4036', oculos: true};
const T1 = GENTE[1], T2 = GENTE[3], T3 = {pele: '#e4b48c', cabelo: '#c8902e', penteado: 'curto', roupa: '#3aa0b0', calca: '#3a3a48'};
const TEN_L = '#e0463a', TEN_D = '#3aa05a';

// ---------------------------------------------------------------- tênis
const Tenis = ({cor = TEN_L, aperto = 0, largo = 1, f = 0, s = 1}) => {
  const a = aperto, w = (1 - 0.3 * a) * largo, hh = 1 + 0.24 * a, sh = a > 0.15 ? 4 * a * Math.sin(f * 2.1) : 0;
  return (<g transform={`translate(${sh},0) scale(${s * w},${s * hh})`}>
    {a > 0.15 && <circle cx={0} cy={-20} r={110} fill="#ff3a2a" opacity={0.22 * a * (0.7 + 0.3 * Math.sin(f * 0.9))} />}
    <path d="M-64,6 Q-72,-46 -30,-62 Q0,-72 30,-62 Q72,-46 64,6 Z" fill={cor} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-20,-50 L20,-50 M-24,-35 L24,-35 M-27,-20 L27,-20" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
    <rect x={-72} y={-2} width={144} height={30} rx={15} fill="#fff6e2" stroke={INK} strokeWidth={9} />
  </g>);
};
/** risquinhos de aperto em volta de um ponto */
const Aperta = ({f, x, y, r = 120, a = 1}) => (a <= 0.05 ? null : <g>{Array.from({length: 6}, (_, i) => { const ang = -Math.PI + (i / 5) * Math.PI, k = 1 + 0.12 * Math.sin(f * 0.8 + i);
  return <line key={i} x1={x + r * k * Math.cos(ang)} y1={y + r * 0.6 * k * Math.sin(ang)} x2={x + r * 1.35 * k * Math.cos(ang)} y2={y + r * 0.8 * k * Math.sin(ang)} stroke="#ff3a2a" strokeWidth={r * 0.09} strokeLinecap="round" opacity={a} />; })}</g>);
const Chinelo = ({s = 1}) => (<g transform={`scale(${s})`}><ellipse cx={0} cy={14} rx={96} ry={22} fill="#3aa0d0" stroke={INK} strokeWidth={8} /><path d="M-30,6 L0,-18 L30,6" stroke="#ffd640" strokeWidth={12} fill="none" strokeLinecap="round" /></g>);

// ---------------------------------------------------------------- boneco com coisas presas (mesmo transform da Pessoa)
const NaCabeca = ({f = 0, x, y, h = 1000, seed = 2, flip = false, tilt = null, walk = 0, run = null, squash = 1, children}) => {
  const corre = run !== null && run !== false, anda = walk || (corre ? 1 : 0), fase = corre ? f * 0.55 : f * 0.32, s = h / 760;
  const bob = anda ? Math.abs(Math.sin(fase)) * 16 : 3 * Math.sin(f * 0.11 + seed), tl = tilt === null ? 1.2 * Math.sin(f * 0.045 + seed) : tilt;
  return (<g transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1) translate(0,${-bob}) rotate(${tl}) scale(${s * (2 - squash)},${s * squash})`}>{children}</g>); };
const angs = ({f = 0, gesto = null, braco_e = null, braco_d = null}) => { const a = (GESTOS[gesto] || GESTOS.caido)(f); return [braco_e === null ? a[0] : braco_e, braco_d === null ? a[1] : braco_d]; };
const NoBraco = ({lado = 1, ang, children}) => <g transform={`translate(${lado * 140},-400) rotate(${lado * -ang * 57.3})`}>{children}</g>;
const Pes = ({f, walk = 0, run = null, cor, aperto = 0, largo = 1, chinelo = false}) => {
  const corre = run !== null && run !== false, anda = walk || (corre ? 1 : 0), fase = corre ? f * 0.55 : f * 0.32, amp = corre ? 0.75 : 0.42, pe = anda ? amp * Math.sin(fase) : 0;
  return [-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 47},-180) rotate(${-pe * 57.3})`}><g transform={`translate(${sd * 10 + sd * (largo - 1) * 46},176)`}>
    {chinelo ? <Chinelo s={1.25} /> : <Tenis cor={cor} aperto={aperto} largo={largo} f={f} />}</g></g>); };
const Boneco = ({extra = null, maoD = null, maoE = null, h = KID, seed = 5, ten = TEN_L, aperto = 0, largo = 1, chinelo = false, ...p}) => { const [ae, ad] = angs(p), q = {h, seed, ...p};
  return (<g><Pessoa {...q} /><NaCabeca {...q}><Pes f={p.f} walk={p.walk} run={p.run} cor={ten} aperto={aperto} largo={largo} chinelo={chinelo} />
    {aperto > 0.2 && <Aperta f={p.f} x={0} y={-30} r={150} a={aperto} />}
    <NoBraco lado={-1} ang={ae}>{maoE}</NoBraco><NoBraco lado={1} ang={ad}>{maoD}</NoBraco>{extra}</NaCabeca></g>); };
const Lipe = (p) => <Boneco h={KID} seed={2} ten={TEN_L} {...LIPE} {...p} />;
const Davi = (p) => <Boneco h={KID} seed={7} ten={TEN_D} {...DAVI} {...p} />;
const Kid = ({c, ...p}) => <Boneco h={KID} ten="#4d79b3" {...c} {...p} />;
const Desf = ({f, de = 0, luz = 'vivo', children, z0 = 1.2}) => (<Palco cam={[1104, 1150, camClose(f, z0, 1.0, de), 1.0]} luz={luz} desfoque={14}>{children}</Palco>);
const CloseLipe = (p) => <Close {...LIPE} s={0.86} {...p} />;
const CloseDavi = (p) => <Close {...DAVI} s={0.86} {...p} />;
const Vermelho = () => <Tela><ellipse cx={400} cy={1080} rx={70} ry={40} fill="#ff5a5a" opacity={0.45} /><ellipse cx={680} cy={1080} rx={70} ry={40} fill="#ff5a5a" opacity={0.45} /></Tela>;
const Suor = ({f}) => <Tela><path d={`M760,${720 + 50 * ((f * 0.05) % 1)} q30,46 0,70 q-30,-24 0,-70`} fill="#9fd6fb" stroke={INK} strokeWidth={6} /></Tela>;

// ---------------------------------------------------------------- objetos e cenários
const Picole = ({x = 0, y = 0, rot = 0, s = 1, cor = '#ff8fb0', derrete = 0, f = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-12} y={-20} width={24} height={110} rx={10} fill="#e8c890" stroke={INK} strokeWidth={6} />
  <path d={`M-48,-20 L-48,-170 Q-48,-210 0,-210 Q48,-210 48,-170 L48,-20 ${derrete > 0 ? `Q30,${-10 + 40 * derrete} 18,-20 Q0,${-8 + 60 * derrete} -16,-20 Q-30,${-10 + 30 * derrete} -48,-20` : 'Z'} Z`} fill={cor} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  {derrete > 0 && [0, 1].map((i) => { const t = (f * 0.05 + i * 0.5) % 1; return <ellipse key={i} cx={-6 + i * 20} cy={30 + 160 * t} rx={10} ry={14} fill={cor} opacity={1 - t} />; })}</g>);
const Copo = ({x = 0, y = 0, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}><path d="M-46,-120 L46,-120 L36,0 L-36,0 Z" fill="#fff6e2" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M-40,-86 L40,-86 L34,-6 L-34,-6 Z" fill="#ffa030" /><path d="M14,-120 L34,-190" stroke="#e0463a" strokeWidth={10} strokeLinecap="round" /></g>);
const Caixa = ({x, y, s = 1, f = 0}) => (<g transform={`translate(${x},${y}) scale(${s})`}><rect x={-160} y={-120} width={320} height={130} rx={10} fill="#f4b63f" stroke={INK} strokeWidth={9} /><path d="M-180,-120 L-160,-170 L160,-170 L180,-120 Z" fill="#ffd27a" stroke={INK} strokeWidth={9} strokeLinejoin="round" /><g transform="translate(0,-130)"><Tenis cor={TEN_L} s={1.1} f={f} /></g></g>);
/** casa na árvore: chão da casinha em y=860; escada de corda em x=1700 */
const FRENTE = 860;
const Arvore = ({f, luz = 'dia', dentro = null, escada = true, relogio = null, bandeiras = true}) => (<g>
  <Ceu luz={luz} f={f} />
  {[[700, 1180, 260], [1900, 1150, 300], [300, 1260, 200]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={luz === 'tarde' ? '#6f9a4a' : '#5f9e4f'} stroke={INK} strokeWidth={8} />)}
  <rect x={0} y={1600} width={2208} height={608} fill={luz === 'noite' ? '#2f6a3a' : '#5fae4f'} /><line x1={0} y1={1600} x2={2208} y2={1600} stroke={INK} strokeWidth={8} />
  <path d="M1220,1880 Q1250,1300 1240,860 L1400,860 Q1390,1300 1440,1880 Z" fill="#8a5a32" stroke={INK} strokeWidth={11} strokeLinejoin="round" />
  {[[880, 260, 300], [1300, 120, 360], [1760, 260, 300], [1100, 30, 260], [1560, 40, 260]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? '#4f9a4a' : '#5aa856'} stroke={INK} strokeWidth={9} />)}
  <polygon points="760,250 1300,30 1840,250" fill="#c0453a" stroke={INK} strokeWidth={11} strokeLinejoin="round" />
  <rect x={800} y={240} width={1000} height={620} fill="#c08a52" stroke={INK} strokeWidth={11} />
  {Array.from({length: 9}, (_, i) => <line key={i} x1={800} y1={300 + i * 64} x2={1800} y2={300 + i * 64} stroke="#a8723f" strokeWidth={6} />)}
  <rect x={880} y={300} width={840} height={360} fill="#6a4a2e" stroke={INK} strokeWidth={8} />
  {relogio && <Relogio x={1580} y={400} r={80} hora={relogio[0]} minuto={relogio[1]} />}
  {bandeiras && <g><path d="M900,310 Q1100,360 1300,310" stroke={INK} strokeWidth={5} fill="none" />{[0, 1, 2, 3].map((i) => <polygon key={i} points={`${940 + i * 90},${322 + (i % 3) * 6} ${1000 + i * 90},${326 + (i % 3) * 6} ${970 + i * 90},${390}`} fill={['#ffd640', '#e0463a', '#4d79b3', '#3aa05a'][i]} stroke={INK} strokeWidth={4} />)}</g>}
  <clipPath id="casaDentro"><rect x={0} y={-600} width={2208} height={1460} /></clipPath><g clipPath="url(#casaDentro)">{dentro}</g>
  <rect x={800} y={640} width={1000} height={220} fill="#b07a44" stroke={INK} strokeWidth={11} />
  <text x={1000} y={780} textAnchor="middle" fontFamily="Comic" fontWeight="bold" fontSize={96} fill="#fff6e2" transform="rotate(-6,1000,760)">L + D</text>
  <rect x={760} y={850} width={1080} height={40} fill="#8a5a32" stroke={INK} strokeWidth={9} />
  {escada && <g><path d="M1660,880 L1660,1880 M1780,880 L1780,1880" stroke="#c9a878" strokeWidth={14} />{Array.from({length: 8}, (_, i) => <line key={i} x1={1650} y1={980 + i * 120} x2={1790} y2={980 + i * 120} stroke="#a8723f" strokeWidth={18} strokeLinecap="round" />)}</g>}
</g>);
/** criança sentada dentro da casinha (só da cintura pra cima aparece) */
const DENTRO_Y = 910;
const Sorveteria = ({f, dentro = null}) => (<g><Rua luz="dia" f={f} />
  <rect x={360} y={360} width={1480} height={1110} fill="#ffc0d0" stroke={INK} strokeWidth={11} />
  <rect x={300} y={300} width={1600} height={130} fill="#e0463a" stroke={INK} strokeWidth={10} />
  {Array.from({length: 8}, (_, i) => <path key={i} d={`M${300 + i * 200},430 L${500 + i * 200},430 L${500 + i * 200},520 Q${400 + i * 200},580 ${300 + i * 200},520 Z`} fill={i % 2 ? '#fff6e2' : '#e0463a'} stroke={INK} strokeWidth={7} />)}
  <text x={1100} y={400} textAnchor="middle" fontFamily="Archivo" fontSize={96} fill="#fff6e2">SORVETES</text>
  <rect x={480} y={640} width={1240} height={700} fill="#d6f0fb" stroke={INK} strokeWidth={10} />
  {dentro}
  <rect x={480} y={1180} width={1240} height={160} fill="#ff9ab4" stroke={INK} strokeWidth={10} />
  <path d="M560,700 l120,-60 M600,800 l240,-140" stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={0.7} />
</g>);
const Casamento = ({f}) => (<g><rect x={0} y={0} width={2208} height={1560} fill="#fde6ef" />{Array.from({length: 12}, (_, i) => <rect key={i} x={i * 190} y={0} width={95} height={1560} fill="#fbd8e6" />)}
  <rect x={0} y={1560} width={2208} height={648} fill="#c9a0b4" /><line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} />
  {[0, 1].map((r) => <g key={r}><path d={`M0,${220 + r * 220} Q1104,${420 + r * 220} 2208,${220 + r * 220}`} stroke={INK} strokeWidth={6} fill="none" />{Array.from({length: 11}, (_, i) => { const x = 100 + i * 200, y = 220 + r * 220 + 200 * Math.sin((x / 2208) * Math.PI) * 0.95; return <polygon key={i} points={`${x - 40},${y} ${x + 40},${y} ${x},${y + 80}`} fill={['#ffd640', '#e06a8a', '#8fc0e8'][i % 3]} stroke={INK} strokeWidth={5} />; })}</g>)}
  <rect x={1600} y={1000} width={260} height={300} fill="#fff6e2" stroke={INK} strokeWidth={9} /><rect x={1640} y={820} width={180} height={180} fill="#fff6e2" stroke={INK} strokeWidth={9} /><rect x={1680} y={700} width={100} height={120} fill="#fff6e2" stroke={INK} strokeWidth={9} /><circle cx={1730} cy={680} r={26} fill="#e06a8a" stroke={INK} strokeWidth={6} />
  <rect x={1540} y={1300} width={380} height={60} fill="#d9a05b" stroke={INK} strokeWidth={9} /></g>);
const Notas = ({f, x, y}) => [0, 1, 2].map((i) => { const t = ((f * 0.03 + i / 3) % 1); return <TextoPalco key={i} f={99} t="♪" x={x + (i - 1) * 180 + 40 * Math.sin(t * 6)} y={y - 300 * t} size={110 * (1 - 0.4 * t)} cor={['#ffd640', '#8fe0ff', '#ff9ab4'][i]} rot={0} />; });
/** pés em close (pernas de cima, dois tênis no chão) */
const PeClose = ({f, de = 0, calca = LIPE.calca, cor = TEN_L, aperto = 0, largo = 1, chao = 'rua', luz = 'vivo', z = 1.15, folga = 0, texto = null, txtDe = 0}) => {
  const chaoC = {rua: '#e8e2d4', grama: '#5fae4f', madeira: '#b07a44', sala: '#d9a46a'}[chao], fundo = {rua: '#cfe8f5', grama: '#bfe3f5', madeira: '#8a5a32', sala: '#f6e1b8'}[chao];
  return (<Palco cam={[1104, 1300 + (aperto > 0.6 ? 4 * Math.sin(f * 1.9) : 0), zoom(f - de, z) * (1 + 0.06 * pulse(f, txtDe, 12)), 1.05, aperto > 0.6 ? 1.5 * Math.sin(f * 1.3) : 0]} luz={luz}>
    <rect x={0} y={0} width={2208} height={1500} fill={fundo} />{chao === 'madeira' && Array.from({length: 10}, (_, i) => <line key={i} x1={0} y1={150 * i} x2={2208} y2={150 * i} stroke="#6a4a2e" strokeWidth={8} />)}
    <rect x={0} y={1500} width={2208} height={708} fill={chaoC} /><line x1={0} y1={1500} x2={2208} y2={1500} stroke={INK} strokeWidth={9} />
    <ellipse cx={1104} cy={1830} rx={720} ry={60} fill="rgba(20,10,30,.2)" />
    {[880, 1330].map((x, i) => <g key={x}><rect x={x - 120 + (folga ? 30 * Math.sin(f * 0.4 + i) : 0)} y={-40} width={240} height={1640} rx={60} fill={calca} stroke={INK} strokeWidth={12} />
      <g transform={`translate(${x + (largo - 1) * (i ? 70 : -70)},1700) rotate(${folga ? 6 * Math.sin(f * 0.35 + i * 2) : 0})`}><Tenis cor={cor} aperto={aperto} largo={largo} f={f + i * 5} s={3.3} /></g>
      <Aperta f={f + i * 3} x={x} y={1640} r={300} a={aperto > 0.3 ? aperto : 0} /></g>)}
    {texto}</Palco>); };
const Grito = ({f, de, x, y, size = 190, r = 250, t = 'AI!'}) => (<g><Explosao f={f} x={x} y={y} de={de} r={r} cor="#ffd640" /><TextoPalco f={f} t={t} x={x} y={y} de={de} size={size} rot={-6} cor="#ff5a48" contorno="#ffffff" /></g>);
const Haha = ({f, lista, size = 110}) => lista.map(([x, y, r], i) => <TextoPalco key={i} f={f} t="HAHA" x={x + 8 * Math.sin(f * 0.7 + i)} y={y - 14 * Math.abs(Math.sin(f * 0.4 + i))} de={i * 5} size={size} rot={r} cor={['#ffd640', '#ffffff', '#8fe0ff'][i % 3]} />);
const Turma = ({f, x0 = 1104, y = 1800, rindo = false, aponta = false, sorvete = false, gesto = null}) => [[-330, T1, 0.6], [0, T3, 0.2], [330, T2, -0.6]].map(([dx, c, l], i) => (
  <Kid key={i} f={f + i * 9} x={x0 + dx} y={y - (rindo ? 14 * Math.abs(Math.sin(f * 0.5 + i)) : 0)} c={c} seed={30 + i} expr="sorriso" look={l} flip={l < 0 && aponta}
    gesto={gesto || (aponta && i !== 1 ? 'aponta' : (rindo ? 'maos_peito' : ['cintura', 'comemora', 'acena'][i]))} boca={rindo ? 0.4 + 0.6 * Math.abs(Math.sin(f * 0.6 + i)) : 0}
    maoD={sorvete ? <Picole y={240} rot={180} s={0.6} cor={['#ffd640', '#8fe0ff', '#ff8fb0'][i]} /> : null} />));
const RelogioGrande = ({f, de = 0, h = 3, m0 = 50, m1 = 60, luz = 'vivo', parede = '#f6e1b8'}) => { const m = lerp(m0, m1, easeOut(ramp(f, de, de + 18)));
  return (<Palco cam={[1104, 1000 + kick(f, de + 18, 14), zoom(f - de, 1.35) * (1 + 0.08 * pulse(f, de + 18, 12)), 1.2]} luz={luz}><rect x={0} y={0} width={2208} height={2208} fill={parede} />{Array.from({length: 12}, (_, i) => <rect key={i} x={i * 200} y={0} width={92} height={2208} fill={mul(parede, 0.95)} />)}
    <g transform={`rotate(${f >= de + 18 && f < de + 30 ? 4 * Math.sin(f * 2) : 0},1104,1000)`}><Relogio x={1104} y={1000} r={440} hora={m >= 60 ? h + 1 : h} minuto={m % 60} /></g>{f >= de + 18 && <TextoPalco f={f} t="TRIM!" x={1104} y={420} de={de + 18} size={140} cor="#ffd640" />}</Palco>); };

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, quando alguém sente sua falta, seu sapato aperta.
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1100, 1.06 + 0.002 * f, 1.0, -4]} luz="vivo" desfoque={14}><Rua luz="dia" f={f} /></Palco>
    <div style={{position: 'absolute', inset: 0, transform: `rotate(${-4 + 2 * Math.sin(f * 0.4)}deg) scale(1.12)`, transformOrigin: '50% 62%'}}><CloseLipe f={f} expr="choque" look={0} boca={0.9} s={0.8 + 0.0014 * f} shake={0.8} lagrima={0.5} /></div>
    <Tela><g transform={`translate(820,1720) rotate(-12) scale(2.3)`}><Tenis cor={TEN_L} aperto={0.9} f={f} /></g><Aperta f={f} x={820} y={1680} r={150} /></Tela>
    <Texto f={f} linhas={['NESTA CIDADE,', 'QUEM SENTE SUA *FALTA*', 'APERTA SEU *SAPATO*']} y={150} size={92} stagger={0} de={-8} />
  </>);
  const sa = wt(0, 'seu') - 4, ap = wt(0, 'aperta') - 2;
  if (f < sa) return (<Palco cam={[lerp(1000, 1150, ramp(f, CAPA, sa)), 1280, zoom(f - CAPA, 1.3), 1.15]} luz="vivo"><Rua luz="dia" f={f} scroll={f * 6} /><Pessoa f={f + 20} x={1500} y={1790} h={ADU} {...GENTE[2]} seed={8} expr="sorriso" look={-0.6} walk={0.6} flip />
    <Lipe f={f} x={900} y={1800} expr="sorriso" look={0.5} walk={0.6} /></Palco>);
  const a = easeOut(ramp(f, ap, ap + 6));
  return (<PeClose f={f} de={sa} aperto={a} txtDe={ap} texto={f >= ap + 2 && <TextoPalco f={f} t="CRÉC!" x={1104} y={900} de={ap + 2} size={190} cor="#ffd640" />} />);
};

// 1: E o Lipe reclamava: Meu tênis apertou tanto que eu andei igual pinguim a semana toda! A diretora achou que era dança nova!
const s1 = (f) => {
  const an = wt(1, 'andei') - 3, di = wt(1, 'A', 1) - 3, B = boca(1, f, 'Meu', 'nova');
  if (f < an) return (<><Desf f={f} de={0}><Patio f={f} /></Desf><CloseLipe f={f} expr="preocupado" look={0.4 * Math.sin(f * 0.2)} boca={B} shake={0.3} /><Suor f={f} /></>);
  if (f < di) { const w = Math.sin((f - an) * 0.35); return (<Palco cam={[lerp(900, 1200, ramp(f, an, di)), 1260, zoom(f - an, 1.35), 1.2]} luz="vivo"><Patio f={f} />
    <Lipe f={f} x={lerp(860, 1280, ramp(f, an, di))} y={1800 - 20 * Math.abs(w)} expr="preocupado" look={0.6} braco_e={0.75 + 0.15 * w} braco_d={0.75 - 0.15 * w} tilt={12 * w} aperto={0.8} boca={B} />
    <TextoPalco f={f} t="PLOC" x={760} y={1500} de={an + 6} size={90} rot={-10} cor="#ffffff" /><TextoPalco f={f} t="PLOC" x={1380} y={1420} de={an + 18} size={90} rot={10} cor="#ffffff" /></Palco>); }
  const w = Math.sin((f - di) * 0.35);
  return (<><Palco cam={[1104, 1220, zoom(f - di, 1.18), 1.1]} luz="vivo"><Patio f={f} />
    <Boneco f={f} x={1360} y={1800 - 20 * Math.abs(w)} h={ADU} {...GENTE[0]} oculos seed={12} ten="#5a4a6a" expr="sorriso" look={-0.7} braco_e={0.75 + 0.2 * w} braco_d={0.75 - 0.2 * w} tilt={10 * w} />
    <Lipe f={f} x={820} y={1800} expr="choque" look={0.8} gesto="cabeca" aperto={0.6} /><Notas f={f} x={1360} y={700} /></Palco><Balao f={f} t="QUE DANÇA NOVA É ESSA?" x={600} y={360} de={di + 8} size={64} /></>);
};

// 2: Quanto mais saudade, mais aperta. A vó que tem neto longe anda de chinelo até em casamento.
const Foto = ({s = 1}) => (<g transform={`scale(${s})`}><rect x={-70} y={-90} width={140} height={110} fill="#fff" stroke={INK} strokeWidth={7} /><rect x={-56} y={-78} width={112} height={78} fill="#bfe3f5" /><circle cx={0} cy={-46} r={20} fill="#e4b48c" stroke={INK} strokeWidth={4} /></g>);
const s2 = (f) => {
  const ma = wt(2, 'mais', 1) - 3, vo = wt(2, 'A') - 3, ca = wt(2, 'casamento') - 3;
  if (f < vo) { const a = f < ma ? 0.3 + 0.2 * ramp(f, 0, ma) : 0.5 + 0.5 * easeOut(ramp(f, ma, ma + 8));
    return (<Palco cam={[1104, f < ma ? 1180 : 1330, f < ma ? zoom(f, 1.2) : zoom(f - ma, 1.45), 1.15]} luz="tarde"><Rua luz="tarde" f={f} />
      <Boneco f={f} x={1104} y={1800 - (f > ma ? 60 * Math.abs(Math.sin(f * 0.4)) : 0)} h={ADU} {...GENTE[3]} seed={14} ten="#5a6274" expr={f < ma ? 'preocupado' : 'choque'} look={0} braco_e={0.3} braco_d={1.2} maoD={<g transform="rotate(180) translate(0,-220)"><Foto s={1.1} /></g>} aperto={a} lagrima={0.3} /></Palco>); }
  const w = Math.sin((f - vo) * 0.3);
  return (<><Palco cam={[lerp(1000, 1160, ramp(f, vo, D(2))), 1230, zoom(f - vo, f < ca ? 1.25 : 1.4), 1.15]} luz="vivo"><Casamento f={f} />
    <Pessoa f={f + 13} x={560} y={1790} h={ADU} {...GENTE[2]} seed={4} expr="sorriso" look={0.7} gesto="comemora" />
    <Boneco f={f} x={1104} y={1800 - 30 * Math.abs(w)} h={ADU} {...VO} seed={9} chinelo expr="sorriso" look={0.2} gesto="comemora" tilt={8 * w} />
    <Notas f={f} x={1104} y={640} />{f >= ca && <TextoPalco f={f} t="CHINELO!" x={1104} y={1990} de={ca} size={120} cor="#8fe0ff" />}</Palco><Selo f={f} t="CASAMENTO" y={330} de={vo + 4} size={80} cor="#e06a8a" /></>);
};

// 3: E o Lipe tinha certeza: É a turma nova. Eles não vivem sem mim.
const s3 = (f) => {
  const e = wt(3, 'E', 1) - 3, el = wt(3, 'Eles') - 3, B = boca(3, f, 'E', 'mim');
  if (f < e) return (<Palco cam={[1104, 1270, zoom(f, 1.5), 1.25]} luz="vivo"><Patio f={f} /><Lipe f={f} x={1104} y={1800} expr="desconfiado" look={0.3} gesto="cabeca" aperto={0.5} /></Palco>);
  if (f < el) return (<><Desf f={f} de={e}><Patio f={f} /></Desf><CloseLipe f={f} expr="sorriso" look={0.6} boca={B} /><Balao f={f} t="É A TURMA NOVA!" x={540} y={330} de={e} size={74} /></>);
  return (<Palco cam={[1104, 1240, zoom(f - el, 1.15) * (1 + 0.07 * pulse(f, wt(3, 'mim') - 3, 12)), 1.1]} luz="vivo"><Patio f={f} /><Turma f={f} x0={1104} y={1760} gesto="acena" />
    <Lipe f={f} x={1104} y={1840} expr="sorriso" look={0} gesto="cintura" boca={B} aperto={0.4} />{[0, 1, 2].map((i) => <Brilho key={i} x={[780, 1430, 1104][i]} y={[1000, 950, 820][i]} r={40 + 12 * Math.sin(f * 0.4 + i)} />)}</Palco>);
};

// 4: Porque, naquele ano, o Lipe tinha entrado pra turma mais legal do recreio.
const s4 = (f) => {
  const tu = wt(4, 'turma') - 3;
  if (f < tu) return (<Palco cam={[lerp(900, 1104, ramp(f, 0, tu)), 1200, zoom(f, 1.25), 1.1]} luz="vivo"><Escola luz="dia" f={f} /><Lipe f={f} x={lerp(700, 1000, ramp(f, 0, tu))} y={1800} expr="sorriso" look={0.6} walk={0.6} /><Turma f={f} x0={1500} y={1780} gesto="acena" /></Palco>);
  return (<><Palco cam={[1104, 1220, zoom(f - tu, 1.3), 1.15]} luz="vivo"><Patio f={f} /><Turma f={f} x0={1104} y={1770} gesto="comemora" />
    <Lipe f={f} x={1104} y={1830 - 50 * Math.abs(Math.sin(f * 0.3))} expr="sorriso" look={0} gesto="comemora" />{[0, 1].map((i) => <Brilho key={i} x={[700, 1500][i]} y={[900, 860][i]} r={50} />)}</Palco>
    <Selo f={f} t="A TURMA MAIS LEGAL" y={330} de={tu + 6} size={74} cor="#4d79b3" /></>);
};

// 5: E tinha deixado o Davi pra trás. O amigo de sempre. O da casa na árvore.
const s5 = (f) => {
  const am = wt(5, 'O', 1) - 3, ca = wt(5, 'O', 2) - 3;
  if (f < am) { const t = ramp(f, 0, am); return (<Palco cam={[lerp(1104, 900, t), 1240, zoom(f, 1.15), 1.1]} luz="tarde"><Patio luz="dia" f={f} />
    <Lipe f={f} x={lerp(1150, 1600, t)} y={1800} expr="sorriso" look={0.8} walk={0.6} /><Kid f={f} x={lerp(1450, 1900, t)} y={1790} c={T1} seed={30} expr="sorriso" look={-0.7} walk={0.6} />
    <Davi f={f} x={620} y={1800} expr="preocupado" look={0.9} gesto="acena" braco_d={lerp(2.6, 0.4, ramp(f, am - 20, am))} /></Palco>); }
  if (f < ca) return (<><Desf f={f} de={am} luz="tarde"><Patio f={f} /></Desf><CloseDavi f={f} expr="sorriso" look={0.3 * Math.sin(f * 0.15)} /><Selo f={f} t="DAVI" y={330} de={am + 2} size={96} cor="#e0583a" /></>);
  return (<Palco cam={[1250, lerp(900, 1080, smooth(ramp(f, ca, D(5)))), lerp(1.4, 1.05, smooth(ramp(f, ca, ca + 30))), 1.0]} luz="tarde"><Arvore f={f} luz="tarde" /><Poeira f={f} x={1300} y={600} de={ca} r={500} n={20} /></Palco>);
};

// 6: O Davi ainda chamava: Bora na casa da árvore hoje? E o Lipe: Hoje não dá, Davi.
const s6 = (f) => {
  const bo = wt(6, 'Bora') - 3, e = wt(6, 'E') - 3, ho = wt(6, 'Hoje', 1) - 3;
  if (f < e) return (<><Palco cam={[lerp(900, 1000, ramp(f, 0, e)), 1250, zoom(f, 1.3), 1.15]} luz="vivo"><Escola luz="dia" f={f} />
    <Davi f={f} x={760} y={1800} expr="sorriso" look={0.8} gesto={f > bo ? 'acena' : 'aponta'} boca={boca(6, f, 'Bora', 'hoje')} /><Lipe f={f} x={1330} y={1800} expr="neutro" look={-0.4} gesto="segura" /><Turma f={f} x0={1900} y={1790} /></Palco>
    {f >= bo && <Balao f={f} t="BORA NA CASA DA ÁRVORE HOJE?" x={480} y={360} de={bo} size={60} />}</>);
  if (f < ho) return (<Palco cam={[1330, 1250, zoom(f - e, 1.6), 1.3]} luz="vivo"><Escola luz="dia" f={f} /><Lipe f={f} x={1330} y={1800} expr="desconfiado" look={0.9} gesto="ombros" /><Davi f={f} x={760} y={1800} expr="sorriso" look={0.8} gesto="acena" /></Palco>);
  return (<><Desf f={f} de={ho}><Escola luz="dia" f={f} /></Desf><CloseLipe f={f} expr="neutro" look={f % 40 < 20 ? 0.9 : 0.6} boca={boca(6, f, 'Hoje', 'Davi')} /><Balao f={f} t="HOJE NÃO DÁ, DAVI." x={540} y={330} de={ho} size={72} /></>);
};

// 7: E todo dia, às quatro da tarde em ponto, o tênis do Lipe apertava tanto que ele gritava: Ai!
const s7 = (f) => {
  const qu = wt(7, 'quatro') - 14, te = wt(7, 'o') - 3, el = wt(7, 'que') - 4, ai = wt(7, 'Ai') - 2;
  if (f < te) return (<>{RelogioGrande({f, de: Math.max(0, qu), h: 3, m0: 54, m1: 60})}<Selo f={f} t="4 DA TARDE" y={330} de={qu + 18} size={90} /></>);
  if (f < el) return <PeClose f={f} de={te} chao="sala" aperto={easeOut(ramp(f, te + 4, te + 14))} txtDe={te + 8} />;
  const j = Math.abs(Math.sin((f - el) * 0.4));
  return (<Palco cam={[1104, 1180 + kick(f, ai, 20), zoom(f - el, 1.25) * (1 + 0.08 * pulse(f, ai, 12)), 1.15, kick(f, ai, 3)]} luz="vivo"><Sala luz="dia" f={f} />
    <Lipe f={f} x={1104} y={1810 - 140 * j} expr={f >= ai ? 'choque' : 'preocupado'} look={0} braco_e={2.5} braco_d={-0.3} boca={f >= ai ? 1 : 0} aperto={1} tilt={-8} />
    <Grito f={f} de={ai} x={1104} y={700} /></Palco>);
};

// 8: A mãe comprou um número maior. Depois outro. O Lipe já tava de sapato de palhaço. E apertava.
const s8 = (f) => {
  const de = wt(8, 'Depois') - 3, ol = wt(8, 'O') - 3, ea = wt(8, 'E') - 3;
  if (f < de) return (<Palco cam={[1104, 1180, zoom(f, 1.3), 1.15]} luz="vivo"><Sala luz="dia" f={f} /><Pessoa f={f} x={1330} y={1800} h={ADU} {...MAE} seed={3} expr="sorriso" look={-0.6} braco_e={0.3} braco_d={1.3} />
    <Caixa x={1150} y={1420} s={1.1 * back(ramp(f, 6, 14))} f={f} /><Lipe f={f} x={780} y={1810} expr="curioso" look={0.8} gesto="segura" /></Palco>);
  if (f < ol) return (<Palco cam={[1104, 1120, zoom(f - de, 1.15), 1.1]} luz="vivo"><Sala luz="dia" f={f} /><Pessoa f={f} x={1360} y={1800} h={ADU} {...MAE} seed={3} expr="preocupado" look={-0.6} gesto="ombros" />
    {[0, 1, 2].map((i) => <Caixa key={i} x={1000 - i * 30} y={1800 - i * 140} s={(1 + 0.25 * i) * back(ramp(f, de + i * 6, de + i * 6 + 7))} f={f} />)}</Palco>);
  const w = Math.sin((f - ol) * 0.3), a = f >= ea ? easeOut(ramp(f, ea, ea + 6)) : 0;
  return (<Palco cam={[1104, 1300, zoom(f - ol, f < ea ? 1.3 : 1.55), 1.2]} luz="vivo"><Sala luz="dia" f={f} />
    <Lipe f={f} x={lerp(900, 1250, ramp(f, ol, ea))} y={1800} expr={a > 0.3 ? 'choque' : 'desconfiado'} look={0.4} largo={2.4} aperto={a} walk={f < ea ? 0.5 : 0} braco_e={0.8} braco_d={0.8} boca={a > 0.3 ? 0.8 : 0} />
    {f < ea && <TextoPalco f={f} t="FLAP FLAP" x={1104} y={1980} de={ol + 6} size={100} cor="#ffffff" />}{f >= ea && <TextoPalco f={f} t="APERTA!" x={1150} y={980} de={ea + 3} size={140} cor="#ff5a48" contorno="#fff" />}</Palco>);
};

// 9: Um dia, o Davi apareceu no recreio com dois picolés. Um pra cada.
const s9 = (f) => {
  const um = wt(9, 'Um', 1) - 3;
  if (f < um) return (<Palco cam={[lerp(900, 1104, ramp(f, 0, um)), 1240, zoom(f, 1.25), 1.15]} luz="vivo"><Patio f={f} /><Turma f={f} x0={1500} y={1780} gesto="cintura" /><Lipe f={f} x={1180} y={1810} expr="neutro" look={-0.6} gesto="cintura" />
    <Davi f={f} x={lerp(380, 720, ramp(f, 0, um - 10))} y={1800} walk={f < um - 10 ? 0.6 : 0} expr="sorriso" look={0.8} braco_e={0.9} braco_d={0.9} maoE={<Picole y={240} rot={180} s={0.7} cor="#ff8fb0" />} maoD={<Picole y={240} rot={180} s={0.7} cor="#ffd640" />} /></Palco>);
  return (<><Desf f={f} de={um}><Patio f={f} /></Desf><CloseDavi f={f} expr="sorriso" look={0.5} boca={0} /><Tela>{[0, 1].map((i) => <g key={i} transform={`translate(${[250, 830][i]},${1250 + 10 * Math.sin(f * 0.3 + i)}) rotate(${[-12, 12][i]})`}><Picole s={2} cor={['#ff8fb0', '#ffd640'][i]} /></g>)}</Tela>
    <Selo f={f} t="UM PRA CADA" y={330} de={um + 3} size={84} cor="#3aa05a" /></>);
};

// 10: A turma riu: Olha o grudento! E o Lipe, com vergonha, falou alto: Para de grudar em mim, Davi! Você é muito chato!
const s10 = (f) => {
  const ol = wt(10, 'Olha') - 3, e = wt(10, 'E') - 3, pa = wt(10, 'Para') - 3, vo = wt(10, 'Voce') - 3;
  if (f < e) return (<><Palco cam={[1104, 1230, zoom(f, 1.2), 1.15]} luz="vivo"><Patio f={f} /><Turma f={f} x0={1300} y={1780} rindo aponta /><Davi f={f} x={560} y={1800} expr="curioso" look={0.6} braco_e={0.9} braco_d={0.9} maoE={<Picole y={240} rot={180} s={0.7} />} maoD={<Picole y={240} rot={180} s={0.7} cor="#ffd640" />} />
    <Haha f={f} lista={[[1000, 900, -10], [1600, 860, 10]]} /></Palco>{f >= ol && <Balao f={f} t="OLHA O GRUDENTO!" x={680} y={360} de={ol} size={70} />}</>);
  if (f < pa) return (<><Desf f={f} de={e}><Patio f={f} /></Desf><CloseLipe f={f} expr="preocupado" look={f % 30 < 15 ? -0.8 : 0.8} shake={0.3} /><Vermelho /></>);
  if (f < vo) return (<><Palco cam={[1000, 1250, zoom(f - pa, 1.4), 1.2]} luz="vivo"><Patio f={f} /><Davi f={f} x={700} y={1800} expr="choque" look={0.8} braco_e={0.9} braco_d={0.9} maoE={<Picole y={240} rot={180} s={0.7} />} maoD={<Picole y={240} rot={180} s={0.7} cor="#ffd640" />} />
    <Lipe f={f} x={1250} y={1800} expr="bravo" look={-0.8} gesto="aponta" flip boca={boca(10, f, 'Para', 'Davi')} /></Palco><Balao f={f} t="PARA DE GRUDAR EM MIM!" x={540} y={330} de={pa} size={68} /></>);
  return (<><Desf f={f} de={vo}><Patio f={f} /></Desf><CloseLipe f={f} expr="bravo" look={-0.6} boca={boca(10, f, 'Voce', 'chato')} shake={0.6} s={0.92} /><Balao f={f} t="VOCÊ É MUITO CHATO!" x={540} y={330} de={vo} size={76} /></>);
};

// 11: O Davi abaixou a cabeça. E foi embora com os dois picolés derretendo.
const s11 = (f) => {
  const e = wt(11, 'E') - 3, dr = wt(11, 'derretendo') - 4;
  if (f < e) return (<><Desf f={f} de={0} luz="tarde"><Patio f={f} /></Desf><CloseDavi f={f} expr="preocupado" look={0} s={0.86 * (1 - 0.04 * smooth(ramp(f, 4, 20)))} lagrima={0.2 + ((f / 40) % 0.8)} /></>);
  const t = ramp(f, e, D(11));
  return (<Palco cam={[lerp(1100, 1250, t), f < dr ? 1260 : 1050, f < dr ? zoom(f - e, 1.2) : zoom(f - dr, 1.9), f < dr ? 1.1 : 1.6]} luz="tarde"><Patio luz="tarde" f={f} />
    <Davi f={f} x={lerp(1000, 1500, t)} y={1800} expr="preocupado" look={0.8} walk={0.5} tilt={6} braco_e={0.35} braco_d={0.35} maoE={<Picole y={240} rot={180} s={0.7} derrete={0.8} f={f} />} maoD={<Picole y={240} rot={180} s={0.7} cor="#ffd640" derrete={0.8} f={f + 9} />} /></Palco>);
};

// 12: Naquela tarde, às quatro em ponto, o tênis apertou como nunca. O Lipe caiu sentado no meio da rua.
const s12 = (f) => {
  const te = wt(12, 'o') - 3, ol = wt(12, 'o', 1) - 3, ca = wt(12, 'sentado') - 3;
  if (f < te) return RelogioGrande({f, de: 0, h: 3, m0: 55, m1: 60, luz: 'tarde'});
  if (f < ol) return <PeClose f={f} de={te} aperto={1} luz="tarde" txtDe={wt(12, 'nunca') - 3} texto={<Explosao f={f} x={1104} y={900} de={wt(12, 'nunca') - 3} r={260} />} />;
  const c = easeOut(ramp(f, ca - 4, ca + 3));
  return (<Palco cam={[1104, 1300 + kick(f, ca + 3, 26), zoom(f - ol, 1.3), 1.15, kick(f, ca + 3, 3)]} luz="tarde"><Rua luz="tarde" f={f} />
    <Lipe f={f} x={1104} y={1800 + 230 * c} expr={c > 0.5 ? 'choque' : 'preocupado'} look={0} gesto={c > 0.5 ? 'up' : 'cabeca'} aperto={1} tilt={c > 0.5 ? -4 : 6 * Math.sin(f * 0.5)} sombra={false} />
    <Pufe f={f} x={1104} y={1880} de={ca + 3} r={260} /><TextoPalco f={f} t="PLOFT!" x={1104} y={1100} de={ca + 3} size={150} cor="#ffd640" /></Palco>);
};

// 13: Viu? Eles tão morrendo de saudade de mim! E foi mancando atrás da turma.
const s13 = (f) => {
  const e = wt(13, 'E') - 3;
  if (f < e) return (<><Desf f={f} de={0} luz="tarde"><Rua luz="tarde" f={f} /></Desf><CloseLipe f={f} expr="sorriso" look={0.3} boca={boca(13, f, 'Viu', 'mim')} lagrima={0.25} /><Balao f={f} t="VIU? ELES TÃO MORRENDO DE SAUDADE!" x={540} y={330} de={2} size={58} /></>);
  const m = Math.sin((f - e) * 0.35);
  return (<Palco cam={[1104, 1270, zoom(f - e, 1.3), 1.15]} luz="tarde"><Rua luz="tarde" f={f} scroll={(f - e) * 7} /><Lipe f={f} x={1104} y={1800 - 26 * Math.max(0, m)} expr="sorriso" look={0.7} walk={0.6} tilt={5 + 9 * m} aperto={0.8} braco_d={0.3} braco_e={-0.3} /></Palco>);
};

// 14: Mas a turma tava na sorveteria. Rindo. Ninguém nem lembrou dele.
const s14 = (f) => {
  const ni = wt(14, 'Ninguem') - 3;
  if (f < ni) return (<Palco cam={[1104, lerp(980, 1080, ramp(f, 0, ni)), zoom(f, 1.15), 1.05]} luz="vivo"><Sorveteria f={f} dentro={<Turma f={f} x0={1104} y={1560} rindo sorvete />} />
    <Haha f={f} lista={[[800, 760, -10], [1420, 730, 10]]} size={90} /></Palco>);
  return (<><Desf f={f} de={ni}><Sorveteria f={f} dentro={<Turma f={f} x0={1104} y={1560} rindo sorvete />} /></Desf><CloseLipe f={f} expr="preocupado" look={-0.6} lagrima={0.2 + ((f / 46) % 0.8)} s={0.88} /></>);
};

// 15: Então quem era? O Lipe foi andando sem rumo. E parou embaixo da casa na árvore.
const s15 = (f) => {
  const ol = wt(15, 'O') - 3, ep = wt(15, 'E') - 3;
  if (f < ol) return (<><Desf f={f} de={0} luz="tarde"><Rua luz="tarde" f={f} /></Desf><CloseLipe f={f} expr="curioso" look={0.7 * Math.sin(f * 0.2)} /><Tela><TextoPalco f={f} t="?" x={850} y={560} de={6} size={240} cor="#ffd640" /></Tela></>);
  if (f < ep) return (<Palco cam={[1104, 1270, zoom(f - ol, 1.3), 1.15]} luz="tarde"><Rua luz="tarde" f={f} scroll={(f - ol) * 9} /><Lipe f={f} x={1104} y={1800} expr="preocupado" look={0.5} walk={0.6} aperto={0.5} /></Palco>);
  return (<Palco cam={[1250, lerp(1300, 1050, smooth(ramp(f, ep, ep + 40))), lerp(1.3, 1.0, smooth(ramp(f, ep, ep + 40))), 1.0]} luz="tarde"><Arvore f={f} luz="tarde" bandeiras={false} />
    <Lipe f={f} x={lerp(800, 1000, ramp(f, ep, ep + 20))} y={1820} expr="curioso" look={0.6} walk={f < ep + 20 ? 0.6 : 0} gesto={f > ep + 20 ? 'segura' : null} aperto={0.9} /></Palco>);
};

// 16: Lá em cima, o Davi tava sozinho. Com dois copos de suco. Olhando o relógio. Quatro horas.
const DaviDentro = ({f, ...p}) => <Davi f={f} x={1180} y={DENTRO_Y} sombra={false} {...p} />;
const COPOS = <g><Copo x={1460} y={630} s={1.1} /><Copo x={1600} y={630} s={1.1} /></g>;
const s16 = (f) => {
  const co = wt(16, 'Com') - 3, ol = wt(16, 'Olhando') - 3, qu = wt(16, 'Quatro') - 3;
  if (f < co) return (<Palco cam={[1250, lerp(1300, 700, smooth(ramp(f, 0, co))), lerp(1.0, 1.45, smooth(ramp(f, 0, co))), 1.0]} luz="tarde"><Arvore f={f} luz="tarde" relogio={[3, 58]} dentro={<DaviDentro f={f} expr="preocupado" look={0.6} gesto="segura" />} /><Lipe f={f} x={1000} y={1820} expr="curioso" look={0.6} gesto="segura" /></Palco>);
  if (f < ol) return (<Palco cam={[1400, 560, zoom(f - co, 1.95), 1.5]} luz="tarde"><Arvore f={f} luz="tarde" relogio={[3, 59]} dentro={<><DaviDentro f={f} expr="preocupado" look={0.9} gesto="segura" />{COPOS}</>} /></Palco>);
  if (f < qu) return (<Palco cam={[1350, 520, zoom(f - ol, 1.7), 1.4]} luz="tarde"><Arvore f={f} luz="tarde" relogio={[3, 59.5]} dentro={<><DaviDentro f={f} expr="curioso" look={1} gesto="segura" />{COPOS}</>} /></Palco>);
  return (<Palco cam={[1580, 420 + kick(f, qu + 2, 10), zoom(f - qu, 3.6), 2.4]} luz="tarde"><Arvore f={f} luz="tarde" relogio={[4, 0]} dentro={COPOS} /><TextoPalco f={f} t="4:00" x={1580} y={240} de={qu + 2} size={80} cor="#ffd640" /></Palco>);
};

// 17: A hora em que eles brincavam juntos. Todo dia. Desde os cinco anos.
const s17 = (f) => {
  const to = wt(17, 'Todo') - 3, de = wt(17, 'Desde') - 3;
  if (f < to) return (<Palco cam={[1300, 640, zoom(f, 1.45), 1.2]} luz="sepia"><Arvore f={f} luz="tarde" dentro={<><Pessoa f={f} x={1060} y={DENTRO_Y - 40} h={560} {...LIPE} seed={2} expr="sorriso" look={0.8} gesto="comemora" sombra={false} />
    <Pessoa f={f + 9} x={1420} y={DENTRO_Y - 40} h={560} {...DAVI} seed={7} expr="sorriso" look={-0.8} gesto="comemora" sombra={false} /></>} /></Palco>);
  if (f < de) return (<Palco cam={[1104, 1240, zoom(f - to, 1.2), 1.1]} luz="sepia"><Quintal luz="dia" f={f} /><Pessoa f={f} x={lerp(700, 1300, ramp(f, to, de))} y={1800} h={500} {...LIPE} seed={2} expr="sorriso" look={0.8} run={1} gesto="run" />
    <Pessoa f={f + 5} x={lerp(450, 1050, ramp(f, to, de))} y={1800} h={500} {...DAVI} seed={7} expr="sorriso" look={0.8} run={1} gesto="run" /></Palco>);
  return (<><Palco cam={[1104, 1300, zoom(f - de, 1.5), 1.2]} luz="sepia"><Quintal luz="dia" f={f} /><Pessoa f={f} x={980} y={1800} h={480} {...LIPE} seed={2} expr="sorriso" look={0.8} braco_e={0.2} braco_d={1.4} />
    <Pessoa f={f} x={1230} y={1800} h={480} {...DAVI} seed={7} expr="sorriso" look={-0.8} braco_e={1.4} braco_d={0.2} /><Brilho x={1104} y={1520} r={50 + 10 * Math.sin(f * 0.4)} /></Palco><Selo f={f} t="5 ANOS" y={330} de={de + 3} size={96} cor="#c08a52" /></>);
};

// 18: O tênis nunca apertou por causa da turma. Era o Davi. Todo dia, às quatro, esperando.
const s18 = (f) => {
  const er = wt(18, 'Era') - 3, to = wt(18, 'Todo') - 3;
  if (f < er) return (<><Desf f={f} de={0} luz="tarde"><Arvore f={f} luz="tarde" /></Desf><CloseLipe f={f} expr={f > 10 ? 'choque' : 'curioso'} look={0} shake={f > 10 ? 0.5 : 0} s={0.86 * (1 + 0.1 * easeOut(ramp(f, 10, 18)))} /></>);
  if (f < to) return (<Palco cam={[1250, 600, zoom(f - er, 1.8) * (1 + 0.08 * pulse(f, er + 3, 12)), 1.4]} luz="tarde"><Arvore f={f} luz="tarde" relogio={[4, 0]} dentro={<><DaviDentro f={f} expr="preocupado" look={0.9} gesto="segura" />{COPOS}</>} /></Palco>);
  const dias = ['SEGUNDA', 'TERÇA', 'QUARTA', 'QUINTA', 'SEXTA'], k = Math.min(4, Math.floor((f - to) / 9)), lz = ['tarde', 'noite_fab', 'tarde', 'vivo', 'tarde'][k];
  return (<><Palco cam={[1250, 560, zoom(f - to, 1.6), 1.3]} luz={lz}><Arvore f={f} luz={k === 1 ? 'noite' : (k === 3 ? 'dia' : 'tarde')} relogio={[4, 0]} dentro={<><DaviDentro f={f} expr="preocupado" look={[0.9, 0.5, 1, 0.7, 0.9][k]} gesto={['segura', 'cabeca', 'segura', 'maos_peito', 'segura'][k]} />{COPOS}</>} /></Palco>
    <Selo f={f} t={dias[k]} y={330} de={to + k * 9} size={90} cor="#4d79b3" /></>);
};

// 19: E o pé do Davi? Num tênis largo, sobrando. Fazia tempo que ninguém sentia falta dele.
const s19 = (f) => {
  const nu = wt(19, 'Num') - 3, fa = wt(19, 'Fazia') - 3;
  if (f < fa) return (<PeClose f={f} de={0} calca={DAVI.calca} cor={TEN_D} largo={f < nu ? 1.25 : 1.6} folga chao="madeira" luz="tarde" txtDe={nu}
    texto={f >= nu && <TextoPalco f={f} t="LARGO" x={1104} y={900} de={nu + 4} size={150} cor="#8fe0ff" />} />);
  return (<><Desf f={f} de={fa} luz="tarde"><Arvore f={f} luz="tarde" /></Desf><CloseDavi f={f} expr="preocupado" look={0.6} lagrima={0.2 + ((f / 40) % 0.8)} s={0.86 * (1 + 0.001 * (f - fa))} /></>);
};

// 20: O Lipe subiu correndo: Davi, desculpa. Eu fui muito chato. Ainda tem suco pra mim?
const s20 = (f) => {
  const da = wt(20, 'Davi') - 3, ai = wt(20, 'Ainda') - 3;
  if (f < da) { const t = easeOut(ramp(f, 0, da)); return (<Palco cam={[1600, lerp(1500, 1100, t), zoom(f, 1.35), 1.15]} luz="tarde"><Arvore f={f} luz="tarde" />
    <Lipe f={f} x={1720} y={lerp(1880, 1160, t)} expr="preocupado" look={0} braco_e={2.8 + 0.2 * Math.sin(f * 0.6)} braco_d={2.8 - 0.2 * Math.sin(f * 0.6)} sombra={false} tilt={0} /><LinhasVel f={f} x={1720} y={1700} h={500} dir={1} n={3} /></Palco>); }
  if (f < ai) return (<><Desf f={f} de={da} luz="tarde"><Arvore f={f} luz="tarde" /></Desf><CloseLipe f={f} expr="preocupado" look={0.3} boca={boca(20, f, 'Davi', 'chato')} lagrima={0.2 + ((f / 36) % 0.8)} /><Balao f={f} t="DAVI, DESCULPA. EU FUI MUITO CHATO." x={540} y={330} de={da} size={60} /></>);
  return (<><Palco cam={[1250, 600, zoom(f - ai, 1.75), 1.4]} luz="tarde"><Arvore f={f} luz="tarde" escada={false} dentro={<><DaviDentro f={f} x={1050} expr="choque" look={0.9} gesto="segura" />
    <Lipe f={f} x={1450} y={DENTRO_Y} expr="sorriso" look={-0.8} gesto="maos_peito" boca={boca(20, f, 'Ainda', 'mim')} sombra={false} lagrima={0.3} /><Copo x={1680} y={630} s={1.1} /></>} /></Palco>
    <Balao f={f} t="AINDA TEM SUCO PRA MIM?" x={540} y={330} de={ai} size={66} /></>);
};

// 21: O Davi sorriu e empurrou o copo. E o tênis do Lipe, pela primeira vez em meses, ficou folgadinho.
const s21 = (f) => {
  const em = wt(21, 'empurrou') - 3, e = wt(21, 'E', 1) - 3, fo = wt(21, 'folgadinho') - 3;
  if (f < e) { const t = easeOut(ramp(f, em, em + 14)); return (<Palco cam={[1250, 600, zoom(f, 1.8), 1.4]} luz="tarde"><Arvore f={f} luz="tarde" escada={false} dentro={<><DaviDentro f={f} x={1050} expr="sorriso" look={0.8} braco_e={0.3} braco_d={lerp(0.4, 1.4, t)} />
    <Lipe f={f} x={1450} y={DENTRO_Y} expr={t > 0.5 ? 'sorriso' : 'curioso'} look={-0.8} gesto="segura" sombra={false} /><Copo x={lerp(1150, 1330, t)} y={630} s={1.1} /></>} /><Poeira f={f} x={1250} y={500} de={em + 10} r={300} n={16} /></Palco>); }
  const a = 1 - easeOut(ramp(f, fo - 6, fo + 6));
  return (<PeClose f={f} de={e} chao="madeira" luz="tarde" aperto={a} txtDe={fo} texto={f >= fo && <g><TextoPalco f={f} t="AAAH!" x={1104} y={900} de={fo} size={170} cor="#8fe0a0" />{[0, 1, 2].map((i) => <Brilho key={i} x={[760, 1450, 1104][i]} y={[1500, 1450, 1250][i]} r={50 + 14 * Math.sin(f * 0.4 + i)} />)}</g>} />);
};

// 22: Na hora de ir embora, o Lipe desceu a escada. E lá de cima, o Davi gritou: Ai! Meu tênis!
const s22 = (f) => {
  const e = wt(22, 'E') - 3, ai = wt(22, 'Ai') - 2, me = wt(22, 'Meu') - 3;
  if (f < e) { const t = smooth(ramp(f, 0, e)); return (<Palco cam={[1500, lerp(1000, 1350, t), zoom(f, 1.15), 1.05]} luz="tarde"><Arvore f={f} luz="tarde" dentro={<DaviDentro f={f} expr="sorriso" look={0.9} gesto="acena" />} />
    <Lipe f={f} x={1720} y={lerp(1180, 1820, t)} expr="sorriso" look={-0.5} braco_e={2.7} braco_d={f > e - 25 ? 2.6 + 0.35 * Math.sin(f * 0.5) : 2.7} sombra={false} tilt={0} /></Palco>); }
  if (f < me) { const j = Math.abs(Math.sin((f - ai) * 0.4)); return (<Palco cam={[1250, 640 + kick(f, ai, 18), zoom(f - e, 1.7) * (1 + 0.08 * pulse(f, ai, 12)), 1.4, kick(f, ai, 3)]} luz="tarde"><Arvore f={f} luz="tarde" dentro={<DaviDentro f={f} y={DENTRO_Y - (f >= ai ? 90 * j : 0)} expr={f >= ai ? 'choque' : 'sorriso'} look={0} gesto={f >= ai ? 'up' : 'acena'} boca={f >= ai ? 1 : 0} />} />
    <Grito f={f} de={ai} x={1250} y={160} size={160} r={200} /></Palco>); }
  return (<PeClose f={f} de={me} calca={DAVI.calca} cor={TEN_D} chao="madeira" luz="tarde" aperto={0.75 * easeOut(ramp(f, me, me + 8))} txtDe={me + 2}
    texto={f >= me + 4 && <TextoPalco f={f} t="APERTOU!" x={1104} y={900} de={me + 4} size={150} cor="#ff5a48" contorno="#fff" />} />);
};

// 23: O Lipe riu: Amanhã, às quatro? Às quatro.
const s23 = (f) => {
  const as = wt(23, 'As', 1) - 3;
  if (f < as) return (<><Palco cam={[1500, 1300, zoom(f, 1.45), 1.2]} luz="tarde"><Arvore f={f} luz="tarde" /><Lipe f={f} x={1450} y={1820} expr="sorriso" look={0.5} gesto="acena" boca={boca(23, f, 'Amanha', 'quatro')} /></Palco>
    <Balao f={f} t="AMANHÃ, ÀS QUATRO?" x={540} y={330} de={wt(23, 'Amanha') - 3} size={74} /></>);
  return (<><Desf f={f} de={as} luz="tarde"><Arvore f={f} luz="tarde" /></Desf><CloseDavi f={f} expr="sorriso" look={-0.3} boca={boca(23, f, 'As', 'quatro')} /><Balao f={f} t="ÀS QUATRO." x={540} y={330} de={as} size={90} /></>);
};

// 24: Tem saudade com hora marcada. Não deixa ninguém esperando.
const s24 = (f) => { const nd = wt(24, 'Nao') - 3;
  return (<><Palco cam={[lerp(1260, 1300, smooth(ramp(f, 0, 150))), lerp(700, 640, smooth(ramp(f, 0, 150))), 1.55 * (1 + 0.0009 * f), 1.3]} luz="tarde"><Arvore f={f} luz="tarde" escada={false} relogio={[4, 0]} dentro={<>
    <DaviDentro f={f} x={1080} expr="sorriso" look={0.8} braco_e={0.3} braco_d={-0.5} maoD={<g transform="rotate(30)"><Copo y={260} s={0.9} /></g>} />
    <Lipe f={f} x={1450} y={DENTRO_Y} expr="sorriso" look={-0.8} braco_e={-0.5} braco_d={0.3} maoE={<g transform="rotate(-30)"><Copo y={260} s={0.9} /></g>} sombra={false} /></>} />
    {[0, 1, 2].map((i) => { const t = (f * 0.011 + i * 0.33) % 1; return <path key={i} transform={`translate(${1270 + 16 * Math.sin(f * 0.1 + i)},${520 - 200 * t}) scale(${0.5 * Math.sin(t * Math.PI)})`} d="M0,40 C-80,-10 -50,-60 0,-25 C50,-60 80,-10 0,40 Z" fill="#e0463a" stroke={INK} strokeWidth={6} />; })}</Palco>
    <Moral f={f} de={3} size={88} linhas={['TEM *SAUDADE*', 'COM HORA *MARCADA.*', ...(f >= nd ? ['NÃO DEIXA NINGUÉM', 'ESPERANDO.'] : [' ', ' '])]} /></>); };

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23, s24];
