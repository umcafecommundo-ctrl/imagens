// Fábula "A frase que ia voltar" (07/12/2026) — original, com as MUDANÇAS DE 05/12 (Lipe no começo, piada nos 15 s, reviravolta no fim, planos de até 5 s).
// Nesta cidade, tudo que você fala volta em eco uma semana depois. O sussurro das nove no quarto do Lipe era a mãe dando boa noite.
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Balao, Sala, SofaFrente, Cozinha, MesaFrente, Quarto, SalaAula, CarteirasFrente, CARTEIRAS, Rua,
  Relogio, Brilho, Poeira, Pufe, TextoPalco, BalaoPalco, LinhasVel, Estrela, LIPE, LIPE_PIJAMA, MAE, GENTE, KID, ADU, INK, wt, boca, dur, lerp, ramp,
  smooth, easeOut, pop, kick, pulse, camClose, clamp, rnd} from '../kit';

const CAPA = 36;
const D = (si) => dur(si);
const ri = (f, on, k = 0.7) => (on ? 0.5 + 0.5 * Math.abs(Math.sin(f * k)) : 0);
const zoom = (f, z) => z * (1 + 0.0015 * f);
const PROF = GENTE[1];
const s760 = (h) => h / 760;

// ---------------------------------------------------------------- eco (texto que volta)
/** frase em eco: texto grande com 2 cópias fantasmas atrás (coordenadas da saída) */
const Eco = ({f, de, linhas, y = 300, size = 92, cor = '#ffffff'}) => (f < de ? null : (<>
  {[2, 1, 0].map((k) => (<div key={k} style={{position: 'absolute', inset: 0, opacity: k ? 0.32 / k : 1,
    transform: `translateY(${-k * 22 - (k ? 6 * Math.sin(f * 0.3 + k) : 0)}px) scale(${1 + k * 0.07})`}}>
    <Texto f={f - k * 3} de={de} linhas={linhas} y={y} size={size} stagger={3} cor={cor} />
  </div>))}
</>));

/** ondas de som saindo de um ponto (no palco) */
const Ondas = ({f, x, y, de = 0, n = 3, r = 500, cor = '#ffffff', w = 14, per = 30}) => (f < de ? null : (<g>
  {Array.from({length: n}, (_, i) => { const t = (((f - de) + i * per / n) % per) / per; return (
    <circle key={i} cx={x} cy={y} r={40 + r * t} fill="none" stroke={cor} strokeWidth={w * (1 - t)} opacity={0.85 * (1 - t)} />); })}
</g>));

/** onda sussurrada dourada (linhas onduladas) */
const Sussurro = ({f, x, y, de = 0, larg = 600, cor = '#ffe08a', n = 3}) => (f < de ? null : (<g opacity={clamp((f - de) / 8)}>
  {Array.from({length: n}, (_, i) => { const yy = y + i * 70; const d = Array.from({length: 13}, (_, k) => {
    const xx = x - larg / 2 + (k / 12) * larg; return `${k ? 'L' : 'M'}${xx},${yy + 22 * Math.sin(k * 0.9 + f * 0.25 + i)}`; }).join(' ');
    return <path key={i} d={d} fill="none" stroke={cor} strokeWidth={12} strokeLinecap="round" opacity={0.9 - i * 0.2} />; })}
</g>));

const Nota = ({x, y, s = 1, rot = 0, cor = '#ffd640'}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <ellipse cx={0} cy={0} rx={34} ry={26} fill={cor} stroke={INK} strokeWidth={7} transform="rotate(-20)" />
  <line x1={30} y1={-6} x2={30} y2={-120} stroke={INK} strokeWidth={9} />
  <path d="M30,-120 Q70,-100 66,-60" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
</g>);
const Notas = ({f, x, y, n = 5, torto = 0, seed = 'n'}) => (<g>{Array.from({length: n}, (_, i) => {
  const t = ((f * 1.2 + i * 18) % 90) / 90;
  return <Nota key={i} x={x + (rnd(`${seed}${i}`) - 0.5) * 300 + 60 * Math.sin(f * 0.15 + i)} y={y - t * 600} s={0.9 + 0.3 * rnd(`${seed}s${i}`)}
    rot={(torto ? 40 * Math.sin(f * 0.6 + i) : 12 * Math.sin(f * 0.2 + i))} cor={['#ffd640', '#8ec3e8', '#f2a0b8'][i % 3]} />;
})}</g>);

const Coracao = ({x, y, s = 1, cor = '#e0463a'}) => (<path transform={`translate(${x},${y}) scale(${s})`} d="M0,50 C-90,-10 -60,-80 0,-40 C60,-80 90,-10 0,50 Z" fill={cor} stroke={INK} strokeWidth={7} />);
const Coracoes = ({f, de = 0, x, y, n = 6, seed = 'h', larg = 600}) => (f < de ? null : (<g>{Array.from({length: n}, (_, i) => {
  const t = (((f - de) * 1.1 + i * 23) % 100) / 100;
  return <Coracao key={i} x={x + (rnd(`${seed}${i}`) - 0.5) * larg + 40 * Math.sin(f * 0.12 + i)} y={y - t * 700} s={(0.7 + 0.5 * rnd(`${seed}k${i}`)) * (t < 0.1 ? t * 10 : 1)} />;
})}</g>));

// ---------------------------------------------------------------- objetos
const Travesseiro = ({x, y, s = 1, rot = 0, cor = '#fff6e2'}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M-170,-90 Q0,-130 170,-90 Q205,0 170,90 Q0,130 -170,90 Q-205,0 -170,-90 Z" fill={cor} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <path d="M-110,-40 Q0,-60 110,-40" fill="none" stroke={INK} strokeWidth={5} opacity={0.35} />
</g>);
const CORT = ['#fff6e2', '#cfe6f7', '#f7c6d6', '#ffe9a0', '#d6f0c8'];
/** parede da cozinha coberta de travesseiros (n de 0 a 12) */
const ParedeTravesseiros = ({n = 12, f = 0, de = 0}) => (<g>{Array.from({length: Math.round(n)}, (_, i) => {
  const c = i % 4, l = Math.floor(i / 4), x = 900 + c * 330 + (l % 2) * 120, y = 420 + l * 250;
  const k = pop(f, de + i * 3, 6); if (k <= 0.01) return null;
  return <Travesseiro key={i} x={x} y={y} s={0.9 * k} rot={-8 + rnd(`t${i}`) * 16} cor={CORT[i % CORT.length]} />;
})}</g>);

const Liquidificador = ({x, y, s = 1, f = 0, liga = 0}) => (<g transform={`translate(${x + (liga ? 6 * Math.sin(f * 3) : 0)},${y}) scale(${s})`}>
  <rect x={-110} y={-90} width={220} height={90} rx={18} fill="#e0463a" stroke={INK} strokeWidth={8} />
  <circle cx={0} cy={-45} r={22} fill={liga ? '#ffd640' : '#fff'} stroke={INK} strokeWidth={6} />
  <path d="M-90,-90 L-120,-420 L120,-420 L90,-90 Z" fill="#cfe6f7" stroke={INK} strokeWidth={8} opacity={0.9} />
  <rect x={-130} y={-450} width={260} height={40} rx={12} fill="#4a4560" stroke={INK} strokeWidth={8} />
  {liga ? <path d={`M-60,-150 Q0,${-250 + 40 * Math.sin(f * 2)} 60,-150`} fill="none" stroke="#fff" strokeWidth={10} /> : null}
</g>);

const Tigela = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-170,-90 Q-160,40 0,40 Q160,40 170,-90 Z" fill="#8ec3e8" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <ellipse cx={0} cy={-90} rx={170} ry={36} fill="#f7d470" stroke={INK} strokeWidth={8} />
</g>);
const Colher = ({x, y, rot = 0, s = 1, pinga = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <line x1={0} y1={0} x2={0} y2={-230} stroke="#a8723f" strokeWidth={22} strokeLinecap="round" />
  <ellipse cx={0} cy={30} rx={40} ry={55} fill="#f7d470" stroke={INK} strokeWidth={8} />
  {pinga > 0 && <ellipse cx={0} cy={100 + 120 * pinga} rx={14} ry={22} fill="#f7d470" stroke={INK} strokeWidth={5} />}
</g>);

const Bolo = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={0} rx={240} ry={55} fill="#fff" stroke={INK} strokeWidth={8} />
  <path d="M-190,-10 L-190,-150 Q0,-200 190,-150 L190,-10 Q0,35 -190,-10 Z" fill="#a8622c" stroke={INK} strokeWidth={9} />
  <ellipse cx={0} cy={-155} rx={190} ry={45} fill="#c07a3a" stroke={INK} strokeWidth={8} />
  <path d="M-150,-160 Q-100,-110 -60,-160 Q-10,-110 40,-160 Q90,-110 150,-160" fill="none" stroke="#fff6e2" strokeWidth={14} strokeLinecap="round" />
</g>);

const Pao = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <ellipse cx={0} cy={0} rx={110} ry={56} fill="#e0a24a" stroke={INK} strokeWidth={8} />
  {[-50, 0, 50].map((d) => <path key={d} d={`M${d - 20},-30 Q${d},-10 ${d + 20},-34`} fill="none" stroke="#fff6e2" strokeWidth={9} strokeLinecap="round" />)}
</g>);
const Bandeja = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-230} y={0} width={460} height={34} rx={10} fill="#9aa0ad" stroke={INK} strokeWidth={8} />
  <Pao x={-120} y={-30} s={0.8} /><Pao x={0} y={-40} s={0.85} rot={-6} /><Pao x={120} y={-30} s={0.8} rot={5} />
</g>);
const SacoPao = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-90,0 L-110,-220 L110,-220 L90,0 Z" fill="#e8c89a" stroke={INK} strokeWidth={8} />
  <Pao x={-30} y={-230} s={0.55} rot={-60} /><Pao x={30} y={-240} s={0.55} rot={-110} />
</g>);
/** touca de padeira (desenhe por cima da cabeça da Pessoa: x, y = pés, h) */
const Touca = ({x, y, h}) => { const s = s760(h); return (<g transform={`translate(${x},${y - 690 * s}) scale(${s})`}>
  <ellipse cx={0} cy={0} rx={150} ry={60} fill="#ffffff" stroke={INK} strokeWidth={9} />
  <rect x={-150} y={0} width={300} height={36} rx={10} fill="#f4f1ea" stroke={INK} strokeWidth={8} />
</g>); };

/** padaria vista de fora (de noite com luz amarela) */
const Padaria = ({x = 1104, luz = 'noite'}) => (<g>
  <rect x={x - 700} y={700} width={1400} height={1100} fill="#c97a55" stroke={INK} strokeWidth={10} />
  {Array.from({length: 10}, (_, j) => <line key={j} x1={x - 700} y1={760 + j * 100} x2={x + 700} y2={760 + j * 100} stroke="#b0664a" strokeWidth={6} />)}
  <path d={`M${x - 760},760 L${x + 760},760 L${x + 700},560 L${x - 700},560 Z`} fill="#4d79b3" stroke={INK} strokeWidth={10} />
  {Array.from({length: 7}, (_, i) => <path key={i} d={`M${x - 700 + i * 200},760 q100,90 200,0`} fill={i % 2 ? '#fff6e2' : '#e0463a'} stroke={INK} strokeWidth={8} />)}
  <rect x={x - 380} y={430} width={760} height={140} rx={20} fill="#fff6e2" stroke={INK} strokeWidth={9} />
  <text x={x} y={530} textAnchor="middle" fontFamily="Anton" fontSize={104} fill="#a8622c">PADARIA</text>
  <rect x={x - 600} y={980} width={600} height={480} fill={luz === 'noite' ? '#ffd56a' : '#bfe3f5'} stroke={INK} strokeWidth={9} />
  {[0, 1, 2].map((k) => <Pao key={k} x={x - 480 + k * 180} y={1360} s={0.7} />)}
  <rect x={x + 150} y={1080} width={360} height={720} fill="#7a4a2a" stroke={INK} strokeWidth={10} />
  <rect x={x + 180} y={1110} width={300} height={300} fill={luz === 'noite' ? '#ffd56a' : '#bfe3f5'} stroke={INK} strokeWidth={7} />
  {luz === 'noite' && <circle cx={x - 300} cy={1200} r={520} fill="url(#kLuzAmarela)" />}
</g>);

/** fachada da casa do Lipe (noite), janela do quarto acesa ou não */
const CasaLipe = ({x = 1104, acesa = 0, f = 0}) => (<g>
  <rect x={x - 560} y={820} width={1120} height={980} fill="#8ec3e8" stroke={INK} strokeWidth={10} />
  <path d={`M${x - 660},840 L${x},400 L${x + 660},840 Z`} fill="#c0453a" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <rect x={x - 430} y={1000} width={330} height={300} fill={acesa ? '#ffd56a' : '#2a3060'} stroke={INK} strokeWidth={9} />
  <line x1={x - 265} y1={1000} x2={x - 265} y2={1300} stroke={INK} strokeWidth={7} /><line x1={x - 430} y1={1150} x2={x - 100} y2={1150} stroke={INK} strokeWidth={7} />
  {acesa > 0 && <circle cx={x - 265} cy={1150} r={300} fill="url(#kLuzAmarela)" opacity={acesa} />}
  <rect x={x + 110} y={1150} width={300} height={650} fill="#f4b63f" stroke={INK} strokeWidth={10} />
  <circle cx={x + 360} cy={1480} r={18} fill={INK} />
  <rect x={x + 120} y={1000} width={280} height={110} fill="#2a3060" stroke={INK} strokeWidth={8} />
</g>);

/** lua */
const Lua = ({x, y, r = 120}) => (<g><circle cx={x} cy={y} r={r} fill="#fff6c0" stroke={INK} strokeWidth={8} /><circle cx={x + r * 0.45} cy={y - r * 0.2} r={r * 0.85} fill="#2a3266" /></g>);
const Sol = ({x, y, r = 150, f = 0}) => (<g>{Array.from({length: 10}, (_, i) => { const a = i / 10 * 2 * Math.PI + f * 0.01; return (
  <line key={i} x1={x + Math.cos(a) * r * 1.2} y1={y + Math.sin(a) * r * 1.2} x2={x + Math.cos(a) * r * 1.55} y2={y + Math.sin(a) * r * 1.55} stroke="#ffb03a" strokeWidth={16} strokeLinecap="round" />); })}
  <circle cx={x} cy={y} r={r} fill="#ffd640" stroke={INK} strokeWidth={9} /></g>);

/** cama do quarto com cobertor na frente (para o Lipe "sentado" na cama: x≈1850, pés y=1376, h=KID) */
const CobertorFrente = ({cor = '#4d79b3'}) => (<g>
  <path d="M1500,1200 Q1700,1150 1900,1190 Q2050,1170 2200,1200 L2200,1400 L1500,1400 Z" fill={cor} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  {[1600, 1760, 1920, 2080].map((x) => <circle key={x} cx={x} cy={1300} r={22} fill="#ffd640" stroke={INK} strokeWidth={5} />)}
</g>);
const LX = 1850, LY = 1376;
/** Lipe sentado na cama (quarto) */
const LipeCama = ({f, expr = 'neutro', look = 0, gesto = null, blink = null, trav = 0, tlx = 0, lagrima = 0, boca: bc = 0}) => (<g>
  <Pessoa f={f} x={LX} y={LY} h={KID} {...LIPE_PIJAMA} seed={2} expr={expr} look={look} gesto={gesto} blink={blink} lagrima={lagrima} boca={bc} />
  <CobertorFrente />
  {trav > 0 && <Travesseiro x={LX + tlx} y={LY - KID * 0.97 - (1 - trav) * 500} s={0.85} rot={-6 + 4 * Math.sin(f * 0.1)} />}
</g>);

const Fantasma = ({x, y, s = 1, f = 0}) => (<g transform={`translate(${x},${y + 14 * Math.sin(f * 0.2)}) scale(${s})`}>
  <path d="M-120,60 Q-130,-150 0,-160 Q130,-150 120,60 L90,30 L60,70 L30,30 L0,70 L-30,30 L-60,70 L-90,30 Z" fill="#fff" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <ellipse cx={-40} cy={-60} rx={16} ry={24} fill={INK} /><ellipse cx={40} cy={-60} rx={16} ry={24} fill={INK} />
  <ellipse cx={0} cy={-10} rx={22} ry={16} fill={INK} />
</g>);

/** papel de calendário na parede */
const Folhinha = ({x, y, s = 1, t1 = 'SEGUNDA', t2 = 'FOLGA'}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-170} y={-200} width={340} height={400} rx={18} fill="#fff" stroke={INK} strokeWidth={9} />
  <rect x={-170} y={-200} width={340} height={100} rx={18} fill="#e0463a" stroke={INK} strokeWidth={9} />
  <text x={0} y={-128} textAnchor="middle" fontFamily="Anton" fontSize={60} fill="#fff">{t1}</text>
  <text x={0} y={20} textAnchor="middle" fontFamily="Anton" fontSize={80} fill="#4d79b3">{t2}</text>
  <Coracao x={0} y={110} s={0.9} />
</g>);

/** palco da escola com cortina e plateia */
const PalcoEscola = ({f = 0}) => (<g>
  <rect x={0} y={0} width={2208} height={2208} fill="#3a2a4a" />
  <rect x={200} y={300} width={1808} height={1000} fill="#5a4a7a" />
  <path d="M0,0 L700,0 Q600,600 420,1300 L0,1300 Z" fill="#c0453a" stroke={INK} strokeWidth={10} />
  <path d="M2208,0 L1508,0 Q1608,600 1788,1300 L2208,1300 Z" fill="#c0453a" stroke={INK} strokeWidth={10} />
  <rect x={0} y={0} width={2208} height={170} fill="#a8322a" stroke={INK} strokeWidth={10} />
  <rect x={0} y={1300} width={2208} height={140} fill="#a8723f" stroke={INK} strokeWidth={10} />
  <circle cx={1104} cy={900} r={560} fill="url(#kLuzAmarela)" />
  {Array.from({length: 4}, (_, i) => <Estrela key={i} x={400 + i * 470} y={260} r={50} brilho={0.5 + 0.3 * Math.sin(f * 0.2 + i)} />)}
</g>);
/** fileira de cadeiras da plateia (y = assento); vazia = índice da cadeira vazia */
const Cadeira = ({x, y, cor = '#4d79b3', placa = null}) => (<g>
  <rect x={x - 130} y={y - 330} width={260} height={300} rx={30} fill={cor} stroke={INK} strokeWidth={9} />
  <rect x={x - 150} y={y - 40} width={300} height={70} rx={20} fill={cor} stroke={INK} strokeWidth={9} />
  {placa && <g><rect x={x - 110} y={y - 260} width={220} height={110} rx={14} fill="#fff6e2" stroke={INK} strokeWidth={7} />
    <text x={x} y={y - 180} textAnchor="middle" fontFamily="Anton" fontSize={70} fill="#e0463a">{placa}</text></g>}
</g>);

/** silhueta dourada da mãe (lembrança/sussurro) */
const MaeFantasma = ({f, x, y, h = ADU, k = 1, gesto = 'segura', look = 0.6, flip = false}) => (k <= 0 ? null : <g opacity={0.7 * k}>
  <circle cx={x} cy={y - h * 0.5} r={h * 0.6} fill="url(#kLuzAmarela)" />
  <Pessoa f={f} x={x} y={y} h={h} {...MAE} roupa="#ffd56a" calca="#f2c24a" seed={7} expr="sorriso" look={look} gesto={gesto} flip={flip} sombra={false} />
</g>);

// ---------------------------------------------------------------- cenas
// 0: Nesta cidade, tudo que você fala volta em eco, uma semana depois.
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1150, 1.0 + 0.002 * f, 1.0]} luz="vivo" desfoque={14}><Cozinha luz="noite" f={f} /><Ondas f={f + 20} x={1104} y={900} r={900} n={4} /></Palco>
    <Close f={f} {...LIPE} expr="medo" look={0.3} s={0.95} shake={0.4} />
    <Texto f={f} linhas={['NESTA CIDADE, TUDO', 'QUE VOCÊ FALA', '*VOLTA* UMA SEMANA', 'DEPOIS']} y={150} size={92} stagger={0} de={-8} />
  </>);
  const ec = wt(0, 'eco') - 4, se = wt(0, 'semana') - 3;
  return (<Palco cam={[lerp(1000, 1150, smooth(ramp(f, CAPA, ec))), 1280, zoom(f, 1.2) * (1 + 0.08 * pulse(f, ec, 12)), 1.1]} luz="vivo">
    <Rua luz="dia" f={f} scroll={f * 1.2} />
    <Pessoa f={f} x={700} y={1790} h={ADU} {...GENTE[0]} seed={5} expr="sorriso" look={0.5} gesto="acena" boca={f < ec ? ri(f, f > CAPA, 0.6) : 0} />
    <TextoPalco f={f} t="BOM DIA!" x={1010} y={760} de={CAPA + 2} size={92} rot={-6} />
    <Ondas f={f} x={880} y={760} de={ec} r={700} n={3} cor="#ffd640" />
    <Pessoa f={f} x={1550} y={1790} h={ADU} {...GENTE[3]} seed={6} expr={f >= se ? 'choque' : 'curioso'} look={-0.6} gesto={f >= se ? 'cabeca' : 'cintura'} flip />
    {f >= se && <g><Folhinha x={1550} y={560} s={0.8 * pop(f, se)} t1="+7 DIAS" t2="ECO" /></g>}
  </Palco>);
};

// 1: E o Lipe tinha sete dias antes que voltasse a pior frase da vida dele.
const s1 = (f) => {
  const se = wt(1, 'sete') - 4, pi = wt(1, 'pior') - 4;
  if (f < pi) return (<>
    <Palco cam={[1104, lerp(1350, 1250, ramp(f, 0, pi)), zoom(f, 1.5), 1.2]} luz="vivo">
      <Rua luz="dia" f={f} scroll={200 + f * 3} />
      <Pessoa f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr={f >= se ? 'preocupado' : 'neutro'} look={-0.3} walk={0.6} gesto={f >= se ? 'cabeca' : null} />
    </Palco>
    <Selo f={f} t="7 DIAS" y={360} de={se} size={80} cor="#e0463a" />
  </>);
  return (<Palco cam={[1104 + kick(f, pi + 4, 10), 1200, zoom(f - pi, 2.1) * (1 + 0.1 * pulse(f, pi + 4, 12)), 1.6]} luz="noite_fab">
    <Rua luz="noite" f={f} scroll={200} estrelas={false} />
    <Pessoa f={f} x={1104} y={1800} h={KID} {...LIPE} seed={2} expr="medo" look={0.4 * Math.sin(f * 0.3)} gesto="cabeca" />
    <TextoPalco f={f} t="?!" x={1350} y={850} de={pi + 6} size={150} rot={10} cor="#ffd640" />
  </Palco>);
};

// 2: Na semana passada, ele cantou no chuveiro.
const Banheiro = ({f}) => (<g>
  <rect x={0} y={0} width={2208} height={2208} fill="#bfe3f5" />
  {Array.from({length: 12}, (_, j) => Array.from({length: 12}, (_, i) => <rect key={`${i}-${j}`} x={i * 190} y={j * 190} width={180} height={180} fill={(i + j) % 2 ? '#d6eefa' : '#bfe3f5'} stroke="#9cc9e0" strokeWidth={4} />))}
  <rect x={0} y={1700} width={2208} height={508} fill="#e8eef2" stroke={INK} strokeWidth={8} />
  <line x1={1104} y1={300} x2={1104} y2={560} stroke="#9aa0ad" strokeWidth={30} />
  <path d="M980,560 L1228,560 L1180,640 L1028,640 Z" fill="#9aa0ad" stroke={INK} strokeWidth={8} />
  {Array.from({length: 18}, (_, i) => { const t = ((f * 2 + i * 13) % 60) / 60; return <line key={i} x1={1010 + (i % 9) * 24} y1={660 + t * 1050} x2={1010 + (i % 9) * 24} y2={700 + t * 1050} stroke="#4f8fc0" strokeWidth={8} strokeLinecap="round" opacity={0.8} />; })}
  <path d="M300,200 Q340,900 280,1700 L560,1700 Q520,900 560,200 Z" fill="#f2a0b8" stroke={INK} strokeWidth={9} />
  <line x1={200} y1={200} x2={2008} y2={200} stroke="#9aa0ad" strokeWidth={20} />
</g>);
const s2 = (f) => {
  const ca = wt(2, 'cantou') - 4;
  return (<Palco cam={[lerp(1000, 1150, ramp(f, 0, D(2))), 1250, zoom(f, 1.55) * (1 + 0.08 * pulse(f, ca, 12)), 1.2]} luz="vivo">
    <Banheiro f={f} />
    <Pessoa f={f} x={1104} y={1790 - Math.abs(Math.sin(f * 0.3)) * 30} h={KID} {...LIPE} roupa="#8ec3e8" seed={2} expr="sorriso" look={0.6} gesto={f >= ca ? 'comemora' : 'punho'}
      boca={f >= ca ? 0.5 + 0.5 * Math.abs(Math.sin(f * 0.5)) : 0} blink={f >= ca} tilt={8 * Math.sin(f * 0.25)} />
    {f >= ca && <Notas f={f} x={1250} y={1000} n={5} seed="ch" />}
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={900 + i * 120 + 20 * Math.sin(f * 0.1 + i)} cy={900 - ((f * 3 + i * 40) % 400)} r={30 + i * 6} fill="#fff" stroke="#9cc9e0" strokeWidth={5} opacity={0.8} />)}
  </Palco>);
};

// 3: Nesta segunda, no meio da prova, a sala ouviu: Eu sou o rei do chuveiro! Bem desafinado.
const Prova = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-170} y={-30} width={340} height={40} fill="#fff" stroke={INK} strokeWidth={7} transform="skewX(-30)" />
  <text x={-110} y={0} fontFamily="Anton" fontSize={34} fill="#e0463a" transform="skewX(-30)">PROVA</text>
</g>);
const s3 = (f) => {
  const eu = wt(3, 'Eu') - 4, be = wt(3, 'Bem') - 4;
  const xL = CARTEIRAS[1];
  if (f < eu) return (<Palco cam={[lerp(1104, xL, smooth(ramp(f, 0, eu))), 1300, zoom(f, 1.35), 1.1]} luz="vivo">
    <SalaAula luz="dia" f={f} />
    {[0, 2, 3].map((k) => <Pessoa key={k} f={f} x={CARTEIRAS[k]} y={1600} h={KID} {...GENTE[k + 1]} seed={20 + k} expr="neutro" look={0} gesto="segura" flip={k > 1} tilt={6} />)}
    <Pessoa f={f} x={xL} y={1600} h={KID} {...LIPE} seed={2} expr="desconfiado" look={0.3 * Math.sin(f * 0.1)} gesto="segura" tilt={6} />
    <CarteirasFrente />
    {CARTEIRAS.map((x) => <Prova key={x} x={x} y={1380} />)}
  </Palco>);
  return (<>
    <Palco cam={[xL + kick(f, be, 10), 1200, zoom(f - eu, 1.9) * (1 + 0.1 * pulse(f, be, 12)), 1.5]} luz="vivo">
      <SalaAula luz="dia" f={f} />
      <Ondas f={f} x={1104} y={200} de={eu} r={1200} n={4} cor="#ffd640" />
      <Pessoa f={f} x={xL} y={1600} h={KID} {...LIPE} seed={2} expr={f >= be ? 'medo' : 'choque'} look={0} gesto={f >= be ? 'cabeca' : 'segura'} />
      <CarteirasFrente />
      <Prova x={xL} y={1380} />
      <Notas f={f} x={xL} y={900} n={4} torto seed="pr" />
    </Palco>
    <Eco f={f} de={eu} linhas={['♪ EU SOU O *REI*', 'DO CHUVEIRO! ♪']} y={300} size={90} />
  </>);
};

// 4: A turma caiu na risada. Até a professora.
const s4 = (f) => {
  const pr = wt(4, 'professora') - 6;
  return (<Palco cam={[lerp(1000, 1500, smooth(ramp(f, pr - 10, pr + 12))), lerp(1300, 1150, smooth(ramp(f, pr - 10, pr + 12))), zoom(f, 1.25) * (1 + 0.08 * pulse(f, 6, 10)), 1.05]} luz="vivo">
    <SalaAula luz="dia" f={f} />
    <Pessoa f={f} x={1800} y={1640 - Math.abs(Math.sin(f * 0.35)) * 20} h={ADU} {...PROF} seed={9} expr="sorriso" look={-0.6} gesto={f >= pr ? 'cabeca' : 'segura'} boca={ri(f, f >= pr, 0.7)} flip blink={f >= pr} />
    {[0, 2, 3].map((k) => <Pessoa key={k} f={f} x={CARTEIRAS[k]} y={1600 - Math.abs(Math.sin(f * 0.35 + k)) * 40} h={KID} {...GENTE[k + 1]} seed={20 + k} expr="sorriso" look={k < 1 ? 0.6 : -0.6}
      gesto={k === 2 ? 'aponta' : 'cabeca'} boca={ri(f, true, 0.6 + k * 0.1)} flip={k > 1} blink />)}
    <Pessoa f={f} x={CARTEIRAS[1]} y={1600} h={KID} {...LIPE} seed={2} expr="preocupado" look={0.4 * Math.sin(f * 0.2)} gesto="ombros" />
    <CarteirasFrente />
    {['HA', 'HA', 'HA!'].map((t, i) => <TextoPalco key={i} f={f} t={t} x={[500, 1300, 1750][i]} y={[880, 760, 700][i]} de={4 + i * 8} size={120} rot={-8 + i * 8} cor="#ffd640" />)}
  </Palco>);
};

// 5: Mas a frase que tirava o sono dele era outra.
const s5 = (f) => {
  const ou = wt(5, 'outra') - 4;
  return (<Palco cam={[lerp(1600, 1800, ramp(f, 0, D(5))), 1150, zoom(f, 1.8) * (1 + 0.08 * pulse(f, ou, 12)), 1.4]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <Relogio x={1300} y={640} r={110} hora={2} minuto={(f * 2) % 60} />
    <LipeCama f={f} expr={f >= ou ? 'preocupado' : 'neutro'} look={f >= ou ? -0.6 : 0.5 * Math.sin(f * 0.1)} gesto="maos_peito" />
  </Palco>);
};

// 6: A mãe do Lipe faz pão de madrugada, na padaria da esquina. Sai às oito da noite e só volta quando o sol nasce.
const s6 = (f) => {
  const sa = wt(6, 'Sai') - 4, so = wt(6, 'so') - 4;
  const hm = ADU;
  if (f < sa) return (<Palco cam={[lerp(900, 1050, ramp(f, 0, sa)), 1250, zoom(f, 1.25), 1.1]} luz="noite_fab">
    <Rua luz="noite" f={f} estrelas />
    <Lua x={1850} y={300} />
    <Padaria x={1104} luz="noite" />
    <Pessoa f={f} x={850} y={1800} h={hm} {...MAE} seed={7} expr="sorriso" look={0.4} gesto="segura" />
    <Touca x={850} y={1800} h={hm} />
    <Bandeja x={850} y={1800 - hm * 0.4} s={0.75} />
    <Poeira f={f} x={850} y={1300} r={200} n={12} />
  </Palco>);
  if (f < so) return (<Palco cam={[1104, 1250, zoom(f - sa, 1.45), 1.2]} luz="noite_fab">
    <Rua luz="noite" f={f} />
    <CasaLipe x={1104} acesa={1} />
    <Relogio x={1700} y={600} r={120} hora={8} minuto={0} />
    <Pessoa f={f} x={lerp(1250, 1600, ramp(f, sa, so))} y={1800} h={hm} {...MAE} seed={7} expr="neutro" look={-0.6} gesto="acena" flip walk={0.5} />
  </Palco>);
  return (<Palco cam={[1104, 1200, zoom(f - so, 1.3), 1.1]} luz="tarde">
    <Rua luz="tarde" f={f} scroll={-(f - so) * 3} />
    <Sol x={1700} y={lerp(1300, 700, ramp(f, so, so + 50))} />
    <Pessoa f={f} x={lerp(1500, 1000, ramp(f, so, D(6)))} y={1800} h={hm} {...MAE} seed={7} expr="preocupado" look={-0.5} walk={0.4} flip tilt={6} />
    <SacoPao x={lerp(1500, 1000, ramp(f, so, D(6))) - 160} y={1800 - hm * 0.28} s={0.7} />
  </Palco>);
};

// 7: Na segunda passada, ela perdeu a apresentação da escola dele. De novo.
const s7 = (f) => {
  const de = wt(7, 'De') - 4;
  if (f < de) return (<Palco cam={[1104, lerp(1100, 1000, ramp(f, 0, de)), zoom(f, 1.3), 1.1]} luz="vivo">
    <PalcoEscola f={f} />
    <Pessoa f={f} x={1104} y={1300} h={KID} {...LIPE} seed={2} expr="curioso" look={0.6 * Math.sin(f * 0.1)} gesto="acena" />
    <Estrela x={1104} y={1300 - KID * 1.1} r={80} brilho={0.7} />
    {[300, 700, 1500, 1900].map((x, i) => <Pessoa key={x} f={f} x={x} y={2150} h={ADU} {...GENTE[i]} seed={30 + i} expr="sorriso" look={0} gesto={i % 2 ? 'acena' : 'segura'} />)}
    <Cadeira x={1104} y={2050} cor="#4d79b3" placa="MÃE" />
  </Palco>);
  return (<Palco cam={[1104 + kick(f, de + 4, 6), lerp(1700, 1650, ramp(f, de, D(7))), zoom(f - de, 2.0) * (1 + 0.08 * pulse(f, de + 4, 12)), 1.6]} luz="tarde">
    <PalcoEscola f={f} />
    <Pessoa f={f} x={1104} y={1300} h={KID} {...LIPE} seed={2} expr="preocupado" look={0} gesto="maos_peito" />
    <Pessoa f={f} x={700} y={2150} h={ADU} {...GENTE[1]} seed={31} expr="sorriso" look={0.5} gesto="segura" />
    <Pessoa f={f} x={1500} y={2150} h={ADU} {...GENTE[2]} seed={32} expr="sorriso" look={-0.5} gesto="acena" flip />
    <Cadeira x={1104} y={2050} cor="#4d79b3" placa="MÃE" />
    <circle cx={1104} cy={1850} r={360} fill="url(#kLuzAmarela)" opacity={0.6} />
  </Palco>);
};

// 8: E o Lipe gritou na cozinha: Você nunca tá aqui! Eu nem preciso de você!
const s8 = (f) => {
  const vc = wt(8, 'Voce') - 3;
  if (f < vc) return (<Palco cam={[1104, 1250, zoom(f, 1.3), 1.1]} luz="noite_fab">
    <Cozinha luz="noite" f={f} />
    <Pessoa f={f} x={1500} y={1790} h={ADU} {...MAE} seed={7} expr="preocupado" look={-0.6} gesto="segura" flip />
    <SacoPao x={1380} y={1790 - ADU * 0.3} s={0.6} />
    <Pessoa f={f} x={800} y={1790} h={KID} {...LIPE} seed={2} expr="bravo" look={0.7} gesto="punho" />
  </Palco>);
  const e2 = wt(8, 'Eu') - 3;
  return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.15, 1.0, vc), 1.0]} luz="noite_fab" desfoque={14}><Cozinha luz="noite" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="bravo" look={0.4} s={0.95 * (1 + 0.05 * pulse(f, e2, 10))} shake={f >= vc ? 0.8 : 0} boca={boca(8, f, 'Voce', 'voce') * 0.7} />
    <Balao f={f} t={f < e2 ? 'VOCÊ NUNCA TÁ AQUI!' : 'EU NEM PRECISO DE VOCÊ!'} x={540} y={380} de={vc} size={66} />
  </>);
};

// 9: Agora, essa frase ia voltar na cozinha, às sete da noite. Bem no dia de folga da mãe.
const s9 = (f) => {
  const se = wt(9, 'sete') - 4, be = wt(9, 'Bem') - 4, fo = wt(9, 'folga') - 4;
  if (f < be) return (<>
    <Palco cam={[lerp(1000, 1300, smooth(ramp(f, 0, be))), 1100, zoom(f, 1.45) * (1 + 0.1 * pulse(f, se, 12)), 1.2]} luz="noite_fab">
      <Cozinha luz="noite" f={f} />
      <Relogio x={1700} y={820} r={150} hora={7} minuto={0} />
      <Ondas f={f} x={1104} y={900} de={4} r={800} n={3} cor="#cfe6f7" w={10} />
    </Palco>
    <Eco f={f} de={6} linhas={['VOCÊ NUNCA', 'TÁ AQUI!']} y={330} size={96} cor="#cfe6f7" />
  </>);
  return (<Palco cam={[1150, 1250, zoom(f - be, 1.5) * (1 + 0.08 * pulse(f, fo, 12)), 1.2]} luz="vivo">
    <Sala luz="dia" f={f} />
    <Folhinha x={1400} y={830} s={0.75 * pop(f, fo)} />
    <Pessoa f={f} x={1104} y={1330 + ADU * 0.28} h={ADU} {...MAE} seed={7} expr="sorriso" look={-0.5} gesto="maos_peito" blink={f > fo + 10} />
    <SofaFrente />
  </Palco>);
};

// 10: Ele tentou de tudo. Encheu a parede de travesseiros. Ensaiou ligar o liquidificador na hora certa.
const s10 = (f) => {
  const en = wt(10, 'Encheu') - 3, es = wt(10, 'Ensaiou') - 3, ce = wt(10, 'certa') - 4;
  if (f < en) return (<Palco cam={[900, 1250, zoom(f, 1.6) * (1 + 0.08 * pulse(f, 8, 10)), 1.3]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <Pessoa f={f} x={900} y={1790} h={KID} {...LIPE} seed={2} expr="bravo" look={0.5} gesto="punho" />
    <Travesseiro x={1250} y={1700} s={0.9} /><Travesseiro x={1250} y={1560} s={0.9} rot={6} cor="#cfe6f7" />
  </Palco>);
  if (f < es) return (<Palco cam={[1250, 1150, zoom(f - en, 1.15), 1.0]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <ParedeTravesseiros n={12} f={f} de={en} />
    <Pessoa f={f} x={1000} y={1790 - Math.abs(Math.sin(f * 0.4)) * 60} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} gesto="up" />
    <Travesseiro x={1000} y={1790 - KID - 120 - Math.abs(Math.sin(f * 0.4)) * 60} s={0.8} rot={10 * Math.sin(f * 0.4)} cor="#f7c6d6" />
  </Palco>);
  return (<Palco cam={[1700 + kick(f, ce, 10), 1250, zoom(f - es, 1.7) * (1 + 0.1 * pulse(f, ce, 12)), 1.6]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <Liquidificador x={1900} y={985} s={0.9} f={f} liga={f >= ce} />
    <Pessoa f={f} x={1550} y={1790} h={KID} {...LIPE} seed={2} expr={f >= ce ? 'choque' : 'desconfiado'} look={0.8} gesto="aponta" tilt={f >= ce ? 4 * Math.sin(f * 2) : null} />
    {f >= ce && <TextoPalco f={f} t="VRUUUM!" x={1700} y={500} de={ce} size={120} rot={-8} cor="#ffd640" />}
    {f >= ce && <LinhasVel f={f} x={1900} y={700} h={400} />}
  </Palco>);
};

// 11: Só tinha uma coisa estranha naquela casa. Toda noite, às nove, quando a mãe já tinha saído, o quarto dele sussurrava.
const s11 = (f) => {
  const to = wt(11, 'Toda') - 3, qu = wt(11, 'quando') - 3, qa = wt(11, 'quarto') - 3, su = wt(11, 'sussurrava') - 4;
  if (f < to) return (<Palco cam={[lerp(1104, 840, smooth(ramp(f, 0, to))), lerp(1250, 1150, ramp(f, 0, to)), lerp(1.1, 1.8, smooth(ramp(f, 0, to))), 1.0]} luz="noite_fab">
    <Rua luz="noite" f={f} />
    <Lua x={1850} y={300} />
    <CasaLipe x={1104} acesa={0.6 + 0.4 * Math.sin(f * 0.3)} />
  </Palco>);
  if (f < qu) return (<Palco cam={[1104, 1000, zoom(f - to, 2.4) * (1 + 0.1 * pulse(f, to + 10, 12)), 1.8]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <Relogio x={1104} y={1000} r={260} hora={9} minuto={0} />
  </Palco>);
  if (f < qa) return (<Palco cam={[1104, 1250, zoom(f - qu, 1.4), 1.2]} luz="noite_fab">
    <Rua luz="noite" f={f} />
    <CasaLipe x={1104} acesa={0} />
    <Pessoa f={f} x={lerp(1350, 1800, ramp(f, qu, qa))} y={1800} h={ADU} {...MAE} seed={7} expr="neutro" look={0.6} walk={0.5} />
  </Palco>);
  return (<Palco cam={[1700, 1100, zoom(f - qa, 1.6) * (1 + 0.08 * pulse(f, su, 12)), 1.3]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <Sussurro f={f} x={1250} y={700} de={su - 4} larg={500} />
    <Ondas f={f} x={1150} y={760} de={su} r={500} n={3} cor="#ffe08a" w={10} />
    <LipeCama f={f} expr={f >= su ? 'medo' : 'curioso'} look={-0.8} gesto={f >= su ? 'maos_peito' : null} />
  </Palco>);
};

// 12: O Lipe achava que era fantasma. E dormia com o travesseiro na cabeça.
const s12 = (f) => {
  const fa = wt(12, 'fantasma') - 6, dr = wt(12, 'dormia') - 3;
  if (f < dr) return (<Palco cam={[1700, 1100, zoom(f, 1.5), 1.2]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <LipeCama f={f} expr="medo" look={-0.5} gesto="cabeca" />
    <BalaoPalco x={1560} y={520} w={420} h={290} s={pop(f, fa - 6)}><Fantasma x={0} y={30} s={0.75} f={f} /></BalaoPalco>
  </Palco>);
  return (<Palco cam={[lerp(1750, 1850, ramp(f, dr, D(12))), 1100, zoom(f - dr, 2.0), 1.5]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <LipeCama f={f} expr="preocupado" look={0} gesto="cabeca" blink trav={easeOut(ramp(f, dr, dr + 10))} />
    <TextoPalco f={f} t="Z z z" x={1500} y={600} de={dr + 14} size={90} rot={-10} cor="#cfe6f7" />
  </Palco>);
};

// 13: Chegou a segunda. Sete da noite. A mãe estava fazendo bolo.
const MaeMesa = ({f, expr = 'neutro', look = 0, gesto = 'segura', colherRot = 0, mexe = true, pinga = 0, bc = 0, lag = 0}) => (<g>
  <Pessoa f={f} x={1180} y={1640} h={ADU} {...MAE} seed={7} expr={expr} look={look} gesto={gesto} boca={bc} lagrima={lag} />
  <MesaFrente />
  <Tigela x={1180} y={1290} s={1} />
  <Colher x={1180 + (mexe ? 40 * Math.sin(f * 0.4) : 0)} y={1150} rot={colherRot + (mexe ? 10 * Math.sin(f * 0.4) : 0)} pinga={pinga} />
</g>);
const s13 = (f) => {
  const se = wt(13, 'Sete') - 4, am = wt(13, 'mae') - 6;
  if (f < am) return (<Palco cam={[1104 + kick(f, se, 10), 1000, zoom(f, 2.2) * (1 + 0.1 * pulse(f, se, 12)), 1.7]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <Relogio x={1104} y={1000} r={280} hora={lerp(6.5, 7, ramp(f, 0, se))} minuto={lerp(30, 60, ramp(f, 0, se)) % 60} />
    <Folhinha x={1600} y={1000} s={0.7} />
  </Palco>);
  return (<Palco cam={[lerp(1300, 1150, ramp(f, am, D(13))), 1250, zoom(f - am, 1.25), 1.1]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <ParedeTravesseiros n={12} f={0} de={-100} />
    <MaeMesa f={f} expr="sorriso" look={0.5} />
    <Pessoa f={f} x={1900} y={1790} h={KID} {...LIPE} seed={2} expr="preocupado" look={-0.7} gesto="maos_peito" flip />
  </Palco>);
};

// 14: E a cozinha inteira gritou: Você nunca tá aqui! Eu nem preciso de você!
const s14 = (f) => {
  const gr = wt(14, 'gritou') - 3, eu = wt(14, 'Eu') - 3;
  if (f < eu) return (<>
    <Palco cam={[1104 + kick(f, gr, 14) + 6 * Math.sin(f * 1.5) * ramp(f, gr, gr + 2), 960, zoom(f, 1.15), 1.0, 2 * Math.sin(f * 0.8) * ramp(f, gr, gr + 2)]} luz="vivo">
      <Cozinha luz="dia" f={f} />
      <ParedeTravesseiros n={12} f={0} de={-100} />
      <Ondas f={f} x={1104} y={700} de={gr} r={1100} n={4} cor="#ffffff" w={18} />
      <MaeMesa f={f} expr={f >= gr ? 'choque' : 'sorriso'} look={0.4} mexe={f < gr} />
      <Pessoa f={f} x={1900} y={1790} h={KID} {...LIPE} seed={2} expr="medo" look={-0.6} gesto="cabeca" flip />
    </Palco>
    <Eco f={f} de={gr + 6} linhas={['VOCÊ *NUNCA*', 'TÁ AQUI!']} y={170} size={110} />
  </>);
  return (<>
    <Palco cam={[1600 + kick(f, eu, 12), 1250, zoom(f - eu, 1.8), 1.4, 3 * Math.sin(f * 0.9)]} luz="vivo">
      <Cozinha luz="dia" f={f} />
      <ParedeTravesseiros n={12} f={0} de={-100} />
      {[0, 1, 2].map((i) => <Travesseiro key={i} x={1000 + i * 300} y={lerp(500, 1650, easeOut(ramp(f, eu + i * 4, eu + i * 4 + 12)))} s={0.9} rot={30 * i - 20 + f} cor={CORT[i]} />)}
      <Ondas f={f} x={1500} y={700} de={eu} r={900} n={4} cor="#ffffff" w={18} />
      <Pessoa f={f} x={1800} y={1790} h={KID} {...LIPE} seed={2} expr="medo" look={-0.4} gesto="cabeca" tilt={4 * Math.sin(f * 1.5)} />
    </Palco>
    <Eco f={f} de={eu} linhas={['EU NEM *PRECISO*', 'DE VOCÊ!']} y={170} size={110} />
  </>);
};

// 15: O Lipe gelou. A mãe parou a colher no ar.
const s15 = (f) => {
  const am = wt(15, 'A') - 3;
  if (f < am) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, 0), 1.0]} luz="frio" desfoque={14}><Cozinha luz="dia" f={f} /></Palco>
    <Close f={f} {...LIPE} expr="choque" look={-0.2} s={0.95} shake={0.6} blink={false} />
  </>);
  return (<Palco cam={[1180, lerp(1150, 1100, ramp(f, am, D(15))), zoom(f - am, 2.0) * (1 + 0.06 * pulse(f, am + 4, 10)), 1.6]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <ParedeTravesseiros n={12} f={0} de={-100} />
    <MaeMesa f={f} expr="choque" look={0.6} gesto="segura" mexe={false} colherRot={-10} pinga={ramp(f, am + 4, am + 30)} />
  </Palco>);
};

// 16: Mas ela não brigou. Só disse, baixinho: Eu sei, filho. Eu ouvi na hora.
const s16 = (f) => {
  const eu = wt(16, 'Eu') - 3;
  if (f < eu) return (<Palco cam={[lerp(1300, 1450, ramp(f, 0, eu)), 1250, zoom(f, 1.45), 1.2]} luz="tarde">
    <Cozinha luz="tarde" f={f} />
    <ParedeTravesseiros n={12} f={0} de={-100} />
    <Pessoa f={f} x={1250} y={1790} h={ADU} {...MAE} seed={7} expr="preocupado" look={0.6} gesto="segura" />
    <Pessoa f={f} x={1800} y={1790} h={KID} {...LIPE} seed={2} expr="preocupado" look={-0.7} gesto="maos_peito" flip />
  </Palco>);
  return (<>
    <Palco cam={[1250, 1150, camClose(f, 1.15, 1.0, eu), 1.0]} luz="tarde" desfoque={14}><Cozinha luz="tarde" f={f} /><ParedeTravesseiros n={12} f={0} de={-100} /></Palco>
    <Close f={f} {...MAE} expr={f >= wt(16, 'ouvi') - 3 ? 'preocupado' : 'sorriso'} look={0.3} s={0.95} boca={boca(16, f, 'Eu', 'hora') * 0.7} lagrima={((f - eu) / 40) % 1} />
  </>);
};

// 17: Naquela noite, às nove, o Lipe tirou o travesseiro da cabeça pela primeira vez. E escutou.
const s17 = (f) => {
  const ti = wt(17, 'tirou') - 3, es = wt(17, 'escutou') - 4;
  if (f < ti) return (<Palco cam={[lerp(1450, 1650, ramp(f, 0, ti)), 950, zoom(f, 1.6), 1.3]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <Relogio x={1300} y={640} r={120} hora={9} minuto={lerp(57, 60, ramp(f, 0, ti)) % 60} />
    <LipeCama f={f} expr="preocupado" look={0} blink trav={1} gesto="cabeca" />
  </Palco>);
  return (<Palco cam={[LX + kick(f, es, 6), 1050, zoom(f - ti, 2.1) * (1 + 0.08 * pulse(f, es, 12)), 1.6]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <LipeCama f={f} expr={f >= es ? 'curioso' : 'neutro'} look={-0.7} gesto={f >= es ? 'cheek' : 'segura'} trav={1 - easeOut(ramp(f, ti, ti + 10))} tlx={-400 * easeOut(ramp(f, ti, ti + 10))} />
    <Sussurro f={f} x={1400} y={760} de={es} larg={420} />
  </Palco>);
};

// 18: Boa noite, meu amor. Desculpa não estar aí. Eu tô pensando em você.
const s18 = (f) => {
  const ds = wt(18, 'Desculpa') - 3;
  if (f < ds) return (<>
    <Palco cam={[1700, 1100, camClose(f, 1.15, 1.0, 0), 1.0]} luz="noite_fab" desfoque={14}><Quarto luz="noite" f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr="curioso" look={-0.6} s={0.95} lagrima={ramp(f, 10, ds) * ((f / 40) % 1)} />
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}><Sussurro f={f} x={540} y={420} larg={700} /></svg>
  </>);
  return (<Palco cam={[1600, 1050, zoom(f - ds, 1.5), 1.2]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <Sussurro f={f} x={1300} y={640} de={0} larg={520} />
    <Poeira f={f} x={1500} y={900} de={ds} r={400} n={30} />
    <LipeCama f={f} expr="curioso" look={-0.8} gesto="maos_peito" lagrima={(f / 40) % 1} />
  </Palco>);
};

// 19: Era a voz da mãe. Toda noite, antes de sair pra padaria, ela sussurrava no quarto dele, pra ele nunca dormir sem boa noite.
const s19 = (f) => {
  const ma = wt(19, 'mae') - 4, to = wt(19, 'Toda') - 3, pr = wt(19, 'pra', 1) - 3;
  if (f < to) return (<>
    <Palco cam={[1450, 1050, zoom(f, 1.4) * (1 + 0.1 * pulse(f, ma, 12)), 1.15]} luz="noite_fab">
      <Quarto luz="noite" f={f} />
      <MaeFantasma f={f} x={1350} y={1790} k={easeOut(ramp(f, ma - 4, ma + 10))} look={0.7} gesto="maos_peito" />
      <LipeCama f={f} expr="choque" look={-0.8} gesto="cheek" lagrima={(f / 40) % 1} />
    </Palco>
    <Selo f={f} t="ERA A MÃE" y={360} de={ma} size={76} cor="#e0463a" />
  </>);
  if (f < pr) return (<Palco cam={[lerp(1450, 1600, ramp(f, to, pr)), 1100, zoom(f - to, 1.45), 1.2]} luz="sepia">
    <Quarto luz="noite" f={f} estrelas={false} />
    <Relogio x={1250} y={600} r={110} hora={7} minuto={55} />
    <Pessoa f={f} x={1450} y={1790} h={ADU} {...MAE} seed={7} expr="sorriso" look={0.7} gesto="segura" boca={ri(f, true, 0.4) * 0.4} />
    <Touca x={1450} y={1790} h={ADU} />
    <LipeCama f={f} expr="neutro" look={0} blink trav={1} gesto="cabeca" />
    <Sussurro f={f} x={1650} y={700} de={to + 6} larg={320} n={2} />
  </Palco>);
  return (<>
    <Palco cam={[1500, 1100, camClose(f, 1.15, 1.0, pr), 1.0]} luz="sepia" desfoque={14}><Quarto luz="noite" f={f} estrelas={false} /></Palco>
    <Close f={f} {...MAE} expr="sorriso" look={0.5} s={0.95} boca={ri(f, true, 0.4) * 0.35} lagrima={((f - pr) / 45) % 1} />
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}><Coracoes f={f} de={pr} x={540} y={760} n={5} larg={700} /></svg>
  </>);
};

// 20: Fazia anos. Ela sempre esteve ali. Ele é que nunca tinha escutado.
const s20 = (f) => {
  const el = wt(20, 'Ela') - 3, ee = wt(20, 'Ele') - 3;
  if (f < el) return (<Palco cam={[1650, 1150, zoom(f, 1.6), 1.3]} luz="sepia">
    <Quarto luz="noite" f={f} estrelas={false} />
    <Pessoa f={f} x={1450} y={1790} h={ADU} {...MAE} seed={7} expr="sorriso" look={0.7} gesto="maos_peito" />
    <Pessoa f={f} x={LX} y={LY} h={KID * 0.62} {...LIPE_PIJAMA} seed={2} expr="sorriso" look={0} blink />
    <CobertorFrente cor="#f2a0b8" />
    <TextoPalco f={f} t="ANOS ATRÁS" x={1650} y={560} de={2} size={90} rot={-4} cor="#fff6e2" />
  </Palco>);
  if (f < ee) return (<Palco cam={[1600, 1100, zoom(f - el, 1.4) * (1 + 0.06 * pulse(f, wt(20, 'ali') - 3, 10)), 1.15]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <MaeFantasma f={f} x={1450} y={1790} k={1} look={0.7} gesto="abraco" />
    <Poeira f={f} x={1650} y={1000} de={el} r={450} n={30} />
    <LipeCama f={f} expr="sorriso" look={-0.7} gesto="maos_peito" lagrima={(f / 40) % 1} />
  </Palco>);
  return (<>
    <Palco cam={[1700, 1100, camClose(f, 1.15, 1.0, ee), 1.0]} luz="noite_fab" desfoque={14}><Quarto luz="noite" f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr="preocupado" look={0} s={0.95} lagrima={((f - ee) / 30) % 1} />
  </>);
};

// 21: O Lipe correu pra cozinha e gritou o mais alto que conseguiu: Mãe, eu preciso de você, sim! Eu te amo!
const s21 = (f) => {
  const ma = wt(21, 'Mae') - 3, am = wt(21, 'Eu', 1) - 3;
  if (f < ma) return (<Palco cam={[lerp(700, 1500, ramp(f, 0, ma)), 1300, zoom(f, 1.5), 1.2]} luz="noite_fab">
    <Sala luz="noite" f={f} />
    <Pessoa f={f} x={lerp(500, 1700, ramp(f, 0, ma))} y={1790} h={KID} {...LIPE_PIJAMA} seed={2} expr="sorriso" look={0.8} run />
    <LinhasVel f={f} x={lerp(500, 1700, ramp(f, 0, ma)) - 300} y={1500} h={500} />
  </Palco>);
  if (f < am) return (<>
    <Palco cam={[1104, 1150, camClose(f, 1.2, 1.0, ma), 1.0]} luz="vivo" desfoque={14}><Cozinha luz="noite" f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr="sorriso" look={0.4} s={0.95 * (1 + 0.05 * pulse(f, wt(21, 'sim') - 3, 10))} boca={boca(21, f, 'Mae', 'sim')} lagrima={((f - ma) / 35) % 1} />
    <Balao f={f} t="MÃE, EU PRECISO DE VOCÊ, SIM!" x={540} y={380} de={ma} size={62} />
  </>);
  return (<Palco cam={[1104, 1250, zoom(f - am, 1.6) * (1 + 0.1 * pulse(f, am + 3, 12)), 1.3]} luz="vivo">
    <Cozinha luz="noite" f={f} />
    <Pessoa f={f} x={1230} y={1790} h={ADU} {...MAE} seed={7} expr="sorriso" look={-0.6} gesto="abraco" flip lagrima={((f - am) / 35) % 1} />
    <Pessoa f={f} x={980} y={1790} h={KID} {...LIPE_PIJAMA} seed={2} expr="sorriso" look={0.6} gesto="abraco" boca={boca(21, f, 'Eu', 'amo')} />
    <Coracoes f={f} de={am} x={1104} y={1000} n={7} larg={800} />
  </Palco>);
};

// 22: Na segunda seguinte, às sete, a cozinha repetiu tudo. E a mãe estava lá, sentadinha, esperando pra ouvir de novo.
const s22 = (f) => {
  const se = wt(22, 'sete') - 4, ac = wt(22, 'a') - 3, em = wt(22, 'E') - 3;
  if (f < ac) return (<>
    <Palco cam={[1104, 1000, zoom(f, 2.0) * (1 + 0.1 * pulse(f, se, 12)), 1.6]} luz="vivo">
      <Cozinha luz="dia" f={f} />
      <Relogio x={1104} y={1000} r={260} hora={7} minuto={lerp(58, 60, ramp(f, 0, se)) % 60} />
    </Palco>
    <Selo f={f} t="SEGUNDA SEGUINTE" y={360} de={2} size={66} cor="#4d79b3" />
  </>);
  if (f < em) return (<>
    <Palco cam={[1104, 1150, zoom(f - ac, 1.15) * (1 + 0.08 * pulse(f, ac + 4, 12)), 1.0]} luz="vivo">
      <Cozinha luz="dia" f={f} />
      <Ondas f={f} x={1104} y={700} de={ac} r={1000} n={4} cor="#f7c6d6" w={18} />
      <Coracoes f={f} de={ac} x={1104} y={1300} n={10} larg={1600} />
      <Pessoa f={f} x={1150} y={1300 + ADU * 0.28} h={ADU} {...MAE} seed={7} expr="sorriso" look={0.4} gesto="maos_peito" />
      <MesaFrente />
      <Bolo x={1300} y={1300} s={0.7} />
      <Pessoa f={f} x={1800} y={1790 - Math.abs(Math.sin(f * 0.3)) * 40} h={KID} {...LIPE} seed={2} expr="sorriso" look={-0.7} gesto="comemora" flip />
    </Palco>
    <Eco f={f} de={ac + 4} linhas={['MÃE, EU *TE* *AMO*!']} y={300} size={100} />
  </>);
  return (<>
    <Palco cam={[1150, 1150, camClose(f, 1.15, 1.0, em), 1.0]} luz="tarde" desfoque={14}><Cozinha luz="dia" f={f} /></Palco>
    <Close f={f} {...MAE} expr="sorriso" look={-0.2} s={0.95} lagrima={((f - em) / 40) % 1} blink={f > wt(22, 'esperando') && f < wt(22, 'esperando') + 12} />
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}><Coracoes f={f} de={em} x={540} y={900} n={6} larg={900} seed="hm" /></svg>
  </>);
};

// 23: As palavras sempre voltam. Escolhe as que você quer ouvir de novo.
const s23 = (f) => (<>
  <Palco cam={[1104, 1100, 1.15 * (1 + 0.0015 * f), 1.0 + 0.0015 * f]} luz="tarde">
    <Cozinha luz="tarde" f={f} />
    <Pessoa f={f} x={1230} y={1790} h={ADU} {...MAE} seed={7} expr="sorriso" look={-0.6} gesto="abraco" flip />
    <Pessoa f={f} x={980} y={1790} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.6} gesto="abraco" />
    <Coracoes f={f} de={0} x={1104} y={1100} n={6} larg={900} seed="m" />
  </Palco>
  <Moral f={f} de={4} size={86} linhas={['AS PALAVRAS', 'SEMPRE *VOLTAM*.', 'ESCOLHE AS QUE', 'VOCÊ QUER OUVIR', 'DE *NOVO*.']} />
</>);

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22, s23];
