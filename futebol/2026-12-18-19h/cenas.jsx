// HISTÓRIA EP. 5 (só registro interno) — o "Jogo das Barricas" de 1938 (18/12/2026 19h). Os 2 lados, cada um atribuído.
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Vestiario, Prancheta, Pino,
  Escritorio, Explosao, Trofeu, Confete, Bandeira, wt, boca, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const INK = '#241726';
const COR = time('CORINTHIANS'), PAL = time('PALMEIRAS'), SPF = time('SÃO PAULO'), POR = time('PORTUGUESA');
const TRI = {pele: '#e4b48c', cabelo: '#3a2414', penteado: 'curto', roupa: '#ffffff', calca: '#111111', barba: true};
const TRI2 = {pele: '#8a5a3c', cabelo: '#1b1410', penteado: 'longo', roupa: '#c8102e', calca: '#111111'};
const VERDAO = {pele: '#f0c9a2', cabelo: '#6b4423', penteado: 'curto', roupa: '#1b6b3a', calca: '#ffffff'};
const FIEL = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#f4f4f4', calca: '#111111'};
const NEUTRA = {pele: '#a86b45', cabelo: '#151010', penteado: 'coque', roupa: '#e2a02e', calca: '#2b2d3a', oculos: true};
const CARTOLA = {pele: '#e4b48c', cabelo: '#8f8f98', penteado: 'curto', roupa: '#1d1b26', calca: '#1d1b26', oculos: true};
const T_MIX = ['#ffffff', '#1b6b3a', '#c8102e', '#111111'];
const T_SPF = ['#ffffff', '#c8102e', '#111111'];
const AMA = '#ffd640', VERM = '#ff5a4a', VERDE = '#8ff0a8';
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));
const zoomIn = (f, hit, a = 1.22, b = 1.04) => lerp(a, b, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));

// ---- objetos próprios
const Barrica = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M-170,-260 Q-215,0 -170,260 H170 Q215,0 170,-260 z" fill="#a8693a" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
  {[-90, 0, 90].map((v) => <path key={v} d={`M${v},-260 Q${v * 1.15},0 ${v},260`} stroke="#7d4a2c" strokeWidth={8} fill="none" />)}
  {[-170, 170].map((v) => <path key={v} d={`M-${v === -170 ? 196 : 196},${v} H196`} stroke="#5b5f6e" strokeWidth={30} />)}
  <ellipse cx={0} cy={-260} rx={170} ry={44} fill="#4a2814" stroke={INK} strokeWidth={10} />
</g>);
const Saco = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M-60,-150 Q-210,-20 -190,120 Q-170,200 0,200 Q170,200 190,120 Q210,-20 60,-150 z" fill="#c99a55" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
  <path d="M-60,-150 L-100,-230 Q-40,-200 0,-235 Q40,-200 100,-230 L60,-150 z" fill="#b5853f" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
  <rect x={-76} y={-166} width={152} height={34} rx={15} fill="#8a4f28" stroke={INK} strokeWidth={9} />
  <text x={0} y={85} textAnchor="middle" fontFamily="Archivo" fontSize={150} fill={INK}>$</text></g>);
const Notas = ({f, de, x, y, n = 12, cai = false}) => (<g>{Array.from({length: n}, (_, i) => {
  const t = f - de - i * 2; if (t < 0) return null; const a = i * 2.4;
  const px = cai ? x + Math.sin(i * 1.7) * 260 + Math.sin(t * 0.2 + i) * 30 : x + Math.cos(a) * 14 * t;
  const py = cai ? y - 700 + ((t * 18 + i * 90) % 700) : y + Math.sin(a) * 8 * t + t * t * 0.5;
  return <g key={i} transform={`translate(${px},${py}) rotate(${t * 9 + i * 40})`}><rect x={-62} y={-34} width={124} height={68} rx={8} fill="#6fc48a" stroke={INK} strokeWidth={8} /><circle r={18} fill="#c9f0d4" stroke={INK} strokeWidth={5} /></g>; })}</g>);
const Folha = ({x, y, s = 1, rot = 0, children}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-190} y={-250} width={380} height={500} rx={14} fill="#fffaf0" stroke={INK} strokeWidth={10} />
  {[-170, -120, 110, 155, 200].map((v) => <line key={v} x1={-140} y1={v} x2={140} y2={v} stroke="#b9b4a6" strokeWidth={12} strokeLinecap="round" />)}{children}</g>);
const Tela = ({x, y, s = 1, children}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-380} y={-250} width={760} height={500} rx={30} fill="#2b2d3a" stroke={INK} strokeWidth={12} />
  <rect x={-345} y={-215} width={690} height={430} rx={12} fill="#f6f2e6" />
  <rect x={-345} y={-215} width={690} height={70} fill="#1b6b3a" />{children}
  <rect x={-90} y={250} width={180} height={70} fill="#3c4058" stroke={INK} strokeWidth={8} /><rect x={-200} y={310} width={400} height={30} rx={12} fill="#3c4058" stroke={INK} strokeWidth={8} /></g>);
const Tribunal = ({f = 0}) => (<g>
  <rect x={0} y={0} width={2208} height={1560} fill="#7d4a2c" />
  {Array.from({length: 9}, (_, i) => <g key={i}><rect x={i * 250 - 10} y={120} width={220} height={1200} rx={10} fill={i % 2 ? '#93592f' : '#8a5230'} stroke="#5b331d" strokeWidth={9} /></g>)}
  <rect x={0} y={60} width={2208} height={70} fill="#c9922e" stroke={INK} strokeWidth={8} />
  <rect x={0} y={1560} width={2208} height={648} fill="#5d3a4a" /><rect x={0} y={1545} width={2208} height={26} fill="#3f2230" />
</g>);
const Balanca = ({x, y, s = 1, f = 0, a0 = 7}) => {
  const a = a0 * Math.sin(f * 0.07), dy = 170 * Math.sin((a * Math.PI) / 180);
  const prato = (px, py) => (<g><path d={`M${px},${py} l-70,130 M${px},${py} l70,130`} stroke={INK} strokeWidth={7} fill="none" /><path d={`M${px - 90},${py + 130} h180 q-20,70 -90,70 q-70,0 -90,-70 z`} fill="#e2b04a" stroke={INK} strokeWidth={9} /></g>);
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-13} y={-20} width={26} height={380} fill="#e2b04a" stroke={INK} strokeWidth={8} />
    <rect x={-100} y={350} width={200} height={36} rx={12} fill="#c9922e" stroke={INK} strokeWidth={8} />
    <line x1={-170} y1={-dy} x2={170} y2={dy} stroke={INK} strokeWidth={34} strokeLinecap="round" /><line x1={-170} y1={-dy} x2={170} y2={dy} stroke="#e2b04a" strokeWidth={18} strokeLinecap="round" />
    {prato(-170, -dy)}{prato(170, dy)}<circle cx={0} cy={0} r={26} fill="#f4d27a" stroke={INK} strokeWidth={8} />
  </g>);
};
const Interroga = ({x, y, f, de = 0, size = 230}) => { const k = pop(f, de); return k > 0 && <text x={x} y={y} textAnchor="middle" fontFamily="Archivo" fontSize={size * k} fill={AMA} stroke={INK} strokeWidth={10} paintOrder="stroke">?</text>; };

// 0 — capa -> clássico em campo, dinheiro pro São Paulo
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_MIX} /></Palco>
    <Close f={f} {...TRI} expr={f < 14 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['O DINHEIRO FOI', 'PRO *SÃO PAULO*']} y={400} size={104} stagger={0} />
  </>);
  const di = wt(0, 'dinheiro') - 3, sp = wt(0, 'Sao') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, di, sp]), r = f >= di;
  return (<Palco cam={[lerp(1000, 1150, smooth(ramp(g, 0, 60))), 1360 + kick(f, hit) * 14, lerp(1.26, 1.08, easeOut(ramp(g, 0, 14))) * (1 + 0.0018 * g) * (1 + 0.1 * pulse(f, sp, 8)), null, kick(f, hit)]} luz="sepia">
    <Estadio f={f} luz="dia" torcida={T_MIX} pulo={0.6} />
    <Atleta f={f} time={COR} num="9" x={r ? 720 : 800} y={1990} h={820} seed={3} gesto={r ? 'aponta' : 'cintura'} expr={r ? 'choque' : 'neutro'} look={0.6} pele="#c98d62" cabelo="#1b1410" />
    <Atleta f={f} time={PAL} num="10" x={r ? 1490 : 1400} y={1990} h={820} seed={6} flip gesto={r ? 'ombros' : 'cintura'} expr={r ? 'choque' : 'desconfiado'} look={-0.6} pele="#f0c9a2" cabelo="#6b4423" />
    {r && <Saco x={1104} y={1700 - 320 * (1 - easeOut(ramp(f, di, di + 9)))} s={0.95 + 0.04 * Math.sin(f * 0.25)} rot={4 * Math.sin(f * 0.14)} />}
    {r && <Notas f={f} de={di + 6} x={1104} y={1500} />}
    {f < sp - 1 ? <TextoPalco f={f} t="O CLÁSSICO" x={1104} y={860} de={CAPA + 3} size={120} rot={-2} cor={AMA} />
      : <Placa nome="SÃO PAULO" cores={SPF.cores} x={1104} y={860} f={f} de={sp} size={112} rot={-3} />}
  </Palco>);
};

// 1 — 1938, torneio de 4 clubes
const s1 = (f) => {
  const an = wt(1, 'mil') - 3, qu = wt(1, 'quatro') - 3, hit = hitDe(f, [an, qu]);
  return (<Palco cam={[lerp(1170, 1060, smooth(ramp(f, 0, 70))), 1300 + kick(f, hit) * 10, zoomIn(f, hit, 1.18, 1.0), null, kick(f, hit) * 0.7]} luz="sepia">
    <Telao f={f} luz="tarde" torcida={T_MIX} />
    {f < qu ? <TelaoTexto f={f} de={an} linhas={[['1938', 330]]} y={830} cor={AMA} /> : <TelaoTexto f={f} de={qu} linhas={[['4 CLUBES', 200]]} y={830} cor={VERDE} />}
    <Pessoa f={f} x={800} y={2040} h={780} {...CARTOLA} seed={7} look={0.6} gesto={f >= qu ? 'aponta' : 'cintura'} expr={f >= qu ? 'curioso' : 'neutro'} bone="#5b4632" />
    <Pessoa f={f} x={1400} y={2040} h={760} {...NEUTRA} seed={9} flip look={-0.5} gesto={f >= qu ? 'up' : 'maos_peito'} expr={f >= qu ? 'sorriso' : 'curioso'} />
  </Palco>);
};

// 2 — os 4 clubes na prancheta
const s2 = (f) => {
  const c = wt(2, 'Corinthians') - 3, p = wt(2, 'Palestra') - 3, h = wt(2, 'hoje') - 3, po = wt(2, 'Portuguesa') - 3, sp = wt(2, 'Sao') - 3, hit = hitDe(f, [c, p, po, sp]);
  const placa = f >= sp ? ['SÃO PAULO', SPF.cores, sp] : f >= po ? ['PORTUGUESA', POR.cores, po] : f >= h ? ['HOJE PALMEIRAS', PAL.cores, h] : f >= p ? ['PALESTRA ITÁLIA', PAL.cores, p] : ['CORINTHIANS', ['#111111', '#ffffff', '#111111'], c];
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 10, lerp(1.08, 0.98, easeOut(ramp(f, 0, 12))) * (1 + 0.0014 * f) * (1 + 0.07 * pulse(f, hit, 8)), null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    <Pino f={f} x={755} y={1500} cores={['#ffffff', '#111111']} de={c} rotulo="COR" s={100} />
    <Pino f={f} x={985} y={1500} cores={['#1b6b3a', '#ffffff']} de={p} rotulo="PAL" s={100} />
    <Pino f={f} x={1215} y={1500} cores={['#c8102e', '#1a7a45']} de={po} rotulo="POR" s={100} />
    <Pino f={f} x={1445} y={1500} cores={['#ffffff', '#c8102e']} de={sp} rotulo="SPF" s={108} />
    {f >= c - 1 && <Placa nome={placa[0]} cores={placa[1]} x={1104} y={900} f={f} de={placa[2]} size={placa[0].length > 12 ? 76 : 96} rot={-2} />}
  </Palco>);
};

// 3 — o site do Palmeiras: "à beira da falência"
const s3 = (f) => {
  const pa = wt(3, 'Palmeiras') - 3, fa = wt(3, 'falencia') - 4, hit = hitDe(f, [pa, fa]);
  if (f < fa - 2) return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 70))), 1260 + kick(f, hit) * 10, zoomIn(f, hit, 1.16, 1.02), null, kick(f, hit) * 0.6]} luz="vivo">
    <Escritorio luz="dia" f={f} />
    <Tela x={1104} y={1020} s={1.25}>
      <text x={0} y={-160} textAnchor="middle" fontFamily="Archivo" fontSize={44} fill="#fff">SITE OFICIAL</text>
      {[-60, 10, 80, 150].map((v, i) => <rect key={v} x={-290} y={v} width={i === 3 ? 360 : 580} height={34} rx={14} fill="#c9c4b4" />)}
    </Tela>
    <Pessoa f={f} x={1560} y={2000} h={820} {...VERDAO} seed={5} flip look={-0.7} gesto={f >= pa ? 'aponta' : 'cintura'} expr={f >= pa ? 'curioso' : 'neutro'} />
    {f >= pa - 1 && <Placa nome="SITE DO PALMEIRAS" cores={PAL.cores} x={1104} y={1500} f={f} de={pa} size={72} rot={-2} />}
  </Palco>);
  const g = f - fa;
  return (<Palco cam={[1104, 1300 + kick(f, fa) * 16, lerp(1.26, 1.08, easeOut(ramp(g, 0, 10))) * (1 + 0.0025 * g), null, kick(f, fa) * 1.3]} luz="sepia">
    <Vestiario cores={T_SPF} />
    <Pessoa f={f} x={1104} y={1990} h={900} {...CARTOLA} seed={7} look={0} gesto="cabeca" expr={g < 5 ? 'preocupado' : 'medo'} />
    <TextoPalco f={f} t="FALÊNCIA?" x={1104} y={860} de={fa} size={130} rot={-3} cor={VERM} />
  </Palco>);
};

// 4 — toda a renda pro tricolor
const s4 = (f) => {
  const to = wt(4, 'toda') - 3, tr = wt(4, 'tricolor') - 3, hit = hitDe(f, [to, tr]);
  return (<Palco cam={[lerp(1150, 1060, smooth(ramp(f, 0, 60))), 1320 + kick(f, hit) * 12, zoomIn(f, hit, 1.2, 1.04), null, kick(f, hit)]} luz="sepia">
    <Telao f={f} luz="dia" torcida={T_SPF} />
    {f < tr ? <TelaoTexto f={f} de={to} linhas={[['TODA A', 170], ['RENDA', 210]]} y={700} cor={AMA} /> : <TelaoTexto f={f} de={tr} linhas={[['TRICOLOR', 220]]} y={830} cor={VERM} />}
    <Saco x={1440} y={1880 - 40 * Math.abs(Math.sin(f * 0.2))} s={1.0} rot={-4} />
    <Pessoa f={f} x={760} y={2050 - (f >= tr ? Math.abs(Math.sin(f * 0.3)) * 40 : 0)} h={800} {...TRI2} seed={4} look={0.6} gesto={f >= tr ? 'comemora' : 'maos_peito'} expr={f >= tr ? 'sorriso' : 'curioso'} />
  </Palco>);
};

// 5 — conta a história: dinheiro nas barricas
const s5 = (f) => {
  const ba = wt(5, 'barris') - 3, bc = wt(5, 'barricas') - 3, hit = hitDe(f, [ba, bc]);
  return (<Palco cam={[lerp(1030, 1160, smooth(ramp(f, 0, 80))), 1380 + kick(f, hit) * 12, zoomIn(f, hit, 1.22, 1.06), null, kick(f, hit)]} luz="sepia">
    <Estadio f={f} luz="tarde" torcida={T_MIX} pulo={1.2} />
    <Barrica x={1104} y={1860 - 200 * (1 - easeOut(ramp(f, ba - 6, ba + 4)))} s={1.05} />
    <Notas f={f} de={4} x={1104} y={1600} n={10} cai />
    <Pessoa f={f} x={640} y={2040} h={760} {...FIEL} seed={4} look={0.7} gesto="acena" expr="sorriso" bone="#5b4632" />
    <Pessoa f={f} x={1580} y={2040} h={760} {...VERDAO} seed={5} flip look={-0.7} gesto="up" expr="sorriso" />
    {f < bc - 1 ? <TextoPalco f={f} t="DIZEM QUE..." x={1104} y={860} de={2} size={110} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="AS BARRICAS" x={1104} y={860} de={bc} size={120} rot={-3} cor={AMA} />}
  </Palco>);
};

// 6 — Jogo das Barricas (close)
const s6 = (f) => {
  const jo = wt(6, 'Jogo') - 3, g = f;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.003 * g)]} luz="sepia" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_MIX} /></Palco>
    <Close f={f} {...NEUTRA} expr={f >= jo ? 'sorriso' : 'curioso'} look={f >= jo ? 0 : -0.7} s={0.9 * (1 + 0.002 * g) * (1 + 0.08 * pulse(f, jo, 8))} />
    {f >= jo - 1 && <Texto f={f} linhas={['JOGO DAS', '*BARRICAS*']} y={400} size={128} de={jo} stagger={0} />}
  </>);
};

// 7 — empate, vaga nos escanteios
const s7 = (f) => {
  const em = wt(7, 'empataram') - 3, es = wt(7, 'escanteios') - 3, hit = hitDe(f, [em, es]), k = f >= es;
  return (<Palco cam={[lerp(k ? 1300 : 1060, k ? 1420 : 1160, smooth(ramp(f, k ? es : 0, (k ? es : 0) + 40))), 1400 + kick(f, hit) * 12, zoomIn(f, hit, 1.2, 1.06), null, kick(f, hit)]} luz="sepia">
    <Estadio f={f} luz="dia" torcida={T_MIX} pulo={k ? 1.6 : 0.6} />
    <Bandeira f={f} x={1900} y={1900} cores={['#ffd640', '#ff5a4a', '#ffd640']} s={1.1} mastro={560} />
    <Atleta f={f} time={COR} num="7" x={k ? 1450 : 800} y={1990} h={820} seed={3} gesto={k ? 'comemora' : 'cintura'} expr={k ? 'sorriso' : 'preocupado'} look={0.6} pele="#c98d62" cabelo="#1b1410" />
    <Atleta f={f} time={PAL} num="5" x={k ? 900 : 1380} y={1990} h={820} seed={6} flip gesto={k ? 'cabeca' : 'ombros'} expr={k ? 'choque' : 'desconfiado'} look={-0.6} pele="#f0c9a2" cabelo="#6b4423" />
    {!k ? (f >= em - 1 && <TextoPalco f={f} t="EMPATE" x={1104} y={860} de={em} size={140} rot={-2} cor={AMA} />)
      : <TextoPalco f={f} t="ESCANTEIOS!" x={1370} y={860} de={es} size={110} rot={-3} cor={VERDE} />}
  </Palco>);
};

// 8 — São Paulo cai pra Portuguesa; final do Corinthians
const s8 = (f) => {
  const po = wt(8, 'Portuguesa') - 3, pe = wt(8, 'perdeu') - 5, co = wt(8, 'Corinthians') - 3, hit = hitDe(f, [po, co]);
  if (f < pe) return (<Palco cam={[lerp(1180, 1080, smooth(ramp(f, 0, 50))), 1340 + kick(f, hit) * 12, zoomIn(f, hit, 1.2, 1.06), null, kick(f, hit)]} luz="sepia">
    <Vestiario cores={T_SPF} />
    <Atleta f={f} time={SPF} num="8" x={1104} y={1960} h={880} seed={2} gesto="cabeca" expr={f >= po ? 'preocupado' : 'neutro'} look={0} pele="#a86b45" cabelo="#151010" />
    {f >= po - 1 && <Placa nome="PORTUGUESA" cores={POR.cores} x={1104} y={860} f={f} de={po} size={104} rot={-3} />}
  </Palco>);
  const g = f - pe, k = f >= co;
  return (<Palco cam={[1104 + 20 * Math.sin(g * 0.06), 1380 + kick(f, hit) * 14, lerp(1.24, 1.08, easeOut(ramp(g, 0, 12))) * (1 + 0.002 * g) * (1 + 0.08 * pulse(f, co, 8)), null, kick(f, hit)]} luz="sepia">
    <Estadio f={f} luz="tarde" torcida={['#ffffff', '#111111', '#f4f4f4']} pulo={k ? 2 : 0.5} />
    {k && <Confete f={f} de={co} />}
    <Atleta f={f} time={POR} num="3" x={760} y={1990} h={800} seed={8} gesto={k ? 'cabeca' : 'cintura'} expr={k ? 'preocupado' : 'neutro'} look={0.5} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={COR} num="9" x={1420} y={1990 - (k ? Math.abs(Math.sin(f * 0.3)) * 50 : 0)} h={840} seed={3} flip gesto={k ? 'comemora' : 'punho'} expr={k ? 'sorriso' : 'curioso'} look={-0.4} pele="#c98d62" cabelo="#1b1410" />
    {k ? <Placa nome="CORINTHIANS" cores={['#111111', '#ffffff', '#111111']} x={1104} y={860} f={f} de={co} size={104} rot={-3} />
      : <TextoPalco f={f} t="A FINAL" x={1104} y={860} de={2} size={140} rot={-2} cor={AMA} />}
  </Palco>);
};

// 9 — "é lenda" (close tricolor)
const s9 = (f) => {
  const le = wt(9, 'lenda') - 3, g = f;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.003 * g)]} luz="vivo" desfoque={14}><Vestiario cores={T_SPF} /></Palco>
    <Close f={f} {...TRI2} expr={f >= le ? 'desconfiado' : 'curioso'} look={f >= le ? 0 : 0.7} boca={boca(9, f, 'diz', 'lenda')} s={0.9 * (1 + 0.002 * g) * (1 + 0.08 * pulse(f, le, 8))} />
    {f >= le - 1 && <Texto f={f} linhas={['"É *LENDA*"']} y={420} size={150} de={le} stagger={0} />}
  </>);
};

// 10 — Arquibancada Tricolor: aperto sim, falência é absurdo
const s10 = (f) => {
  const ap = wt(10, 'aperto') - 3, ab = wt(10, 'absurdo') - 3, mas = wt(10, 'mas') - 4, hit = hitDe(f, [ap, ab]);
  return (<Palco cam={[lerp(1060, 1150, smooth(ramp(f, 0, 70))), 1280 + kick(f, hit) * 12, zoomIn(f, hit, 1.16, 1.02), null, kick(f, hit)]} luz="vivo">
    <Escritorio luz="noite" f={f} />
    <Tela x={1104} y={1000} s={1.25}>
      <rect x={-345} y={-215} width={690} height={70} fill="#c8102e" />
      <text x={0} y={-160} textAnchor="middle" fontFamily="Archivo" fontSize={40} fill="#fff">ARQUIBANCADA TRICOLOR</text>
      {[-60, 10, 80, 150].map((v, i) => <rect key={v} x={-290} y={v} width={i === 2 ? 380 : 580} height={34} rx={14} fill="#c9c4b4" />)}
    </Tela>
    <Pessoa f={f} x={1560} y={2000} h={820} {...TRI} seed={5} flip look={-0.6} gesto={f >= ab ? 'punho' : f >= ap ? 'ombros' : 'aponta'} expr={f >= ab ? 'bravo' : f >= ap ? 'preocupado' : 'neutro'} />
    {f < mas ? (f >= ap - 1 && <TextoPalco f={f} t="APERTO: SIM" x={1104} y={1560} de={ap} size={96} rot={-2} cor={AMA} />)
      : <TextoPalco f={f} t='"ABSURDO"' x={1104} y={1560} de={Math.max(mas, ab - 6)} size={120} rot={2} cor={VERM} />}
  </Palco>);
};

// 11 — renda ficava com quem organizava
const s11 = (f) => {
  const re = wt(11, 'renda') - 3, or = wt(11, 'organizava') - 3, hit = hitDe(f, [re, or]);
  return (<Palco cam={[1104 + 22 * Math.sin(f * 0.05), 1290 + kick(f, hit) * 12, lerp(1.08, 1.0, easeOut(ramp(f, 0, 12))) * (1 + 0.0016 * f) * (1 + 0.07 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="vivo">
    <ContaBg />
    <Saco x={lerp(700, 1500, easeOut(ramp(f, or, or + 14)))} y={1200} s={1.0} rot={6 * Math.sin(f * 0.2)} />
    <Pessoa f={f} x={1560} y={2120} h={780} {...CARTOLA} seed={7} flip look={-0.5} gesto={f >= or ? 'segura' : 'maos_peito'} expr={f >= or ? 'sorriso' : 'curioso'} />
    {f < or ? <TextoPalco f={f} t="A RENDA..." x={1104} y={860} de={re} size={130} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="ORGANIZADOR" x={1104} y={860} de={or} size={110} rot={2} cor={VERDE} />}
  </Palco>);
};

// 12 — quem organizou: o São Paulo
const s12 = (f) => {
  const sp = wt(12, 'Paulo') - 6, r = f >= sp, g = f - sp;
  return (<Palco cam={[1104, 1370 + kick(f, sp) * 18, (r ? lerp(1.3, 1.12, easeOut(ramp(g, 0, 10))) * (1 + 0.003 * g) : lerp(1.05, 1.25, smooth(ramp(f, 0, sp)))), null, kick(f, sp) * 1.6]} luz={r ? 'sepia' : 'dusk'}>
    <Estadio f={f} luz={r ? 'dia' : 'noite'} torcida={r ? T_SPF : ['#5b6378', '#3a3f52']} pulo={r ? 1.4 : 0.2} />
    {r && <Explosao f={f} x={1104} y={1500} de={sp} r={520} />}
    {r ? <Atleta f={f} time={SPF} num="10" x={1104} y={2000} h={900} seed={3} gesto={g < 10 ? 'up' : 'comemora'} expr="sorriso" look={0} pele="#e4b48c" cabelo="#3a2414" />
      : <><g style={{filter: 'brightness(0)'}} opacity={0.94}><Atleta f={f} time={SPF} x={1104} y={2000} h={900} seed={3} gesto="cintura" expr="neutro" look={0} /></g><Interroga x={1104} y={1750} f={f} de={2} /></>}
    {r && <Placa nome="SÃO PAULO" cores={SPF.cores} x={1104} y={870} f={f} de={sp} size={118} rot={-3} />}
  </Palco>);
};

// 13 — os dois lados concordam
const s13 = (f) => {
  const ex = wt(13, 'existiu') - 3, re = wt(13, 'renda') - 3, co = wt(13, 'concordam') - 4, hit = hitDe(f, [ex, re, co]);
  const t = f >= co ? 'CONCORDAM' : f >= re ? 'A RENDA, SIM' : 'EXISTIU';
  return (<Palco cam={[lerp(1130, 1080, smooth(ramp(f, 0, 90))), 1300 + kick(f, hit) * 10, zoomIn(f, hit, 1.14, 1.02), null, kick(f, hit)]} luz="vivo">
    <Tribunal f={f} />
    <Balanca x={1104} y={1060} s={1.25} f={f} a0={f >= co ? 0.5 : 6} />
    <Pessoa f={f} x={720} y={2000} h={740} {...VERDAO} seed={5} look={0.8} gesto={f >= co ? 'acena' : 'cintura'} expr={f >= co ? 'sorriso' : 'neutro'} />
    <Pessoa f={f} x={1488} y={2000} h={740} {...TRI} seed={8} flip look={-0.8} gesto={f >= co ? 'acena' : 'maos_peito'} expr={f >= co ? 'sorriso' : 'curioso'} />
    {f >= ex - 1 && <TextoPalco key={t} f={f} t={t} x={1104} y={830} de={f >= co ? co : f >= re ? re : ex} size={110} rot={-2} cor={f >= co ? VERDE : AMA} />}
  </Palco>);
};

// 14 — barricas e falência: ninguém provou
const s14 = (f) => {
  const ba = wt(14, 'barricas') - 3, fa = wt(14, 'falencia') - 3, pr = wt(14, 'provou') - 4, hit = hitDe(f, [ba, fa, pr]);
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.06), 1330 + kick(f, hit) * 14, lerp(1.2, 1.04, easeOut(ramp(f, 0, 12))) * (1 + 0.002 * f) * (1 + 0.09 * pulse(f, pr, 8)), null, kick(f, hit)]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={['#5b6378', '#3a3f52', '#8a93a8']} pulo={0.2} />
    <Barrica x={870} y={1880} s={0.85} rot={-4} />
    <Interroga x={870} y={1380} f={f} de={ba} size={200} />
    <Folha x={1340} y={1700} s={0.9} rot={6}><text x={0} y={30} textAnchor="middle" fontFamily="Archivo" fontSize={90} fill="#c8102e">FALÊNCIA</text></Folha>
    <Interroga x={1340} y={1340} f={f} de={fa} size={200} />
    {f >= pr - 1 && <TextoPalco f={f} t="SEM PROVA" x={1104} y={860} de={pr} size={115} rot={-3} cor={VERM} />}
  </Palco>);
};

// 15 — a pergunta
const s15 = (f) => {
  const ri = wt(15, 'rival') - 3, le = wt(15, 'lenda') - 4, hit = hitDe(f, [ri, le]);
  return (<Palco cam={[lerp(1180, 1080, smooth(ramp(f, 0, 50))), 1330 + kick(f, hit) * 10, zoomIn(f, hit, 1.16, 1.04), null, kick(f, hit)]} luz="sepia">
    <Estadio f={f} luz="tarde" torcida={T_MIX} pulo={0.8} />
    <Barrica x={1104} y={1900} s={0.75} />
    <Pessoa f={f} x={660} y={2030} h={760} {...VERDAO} seed={5} look={0.8} gesto={f >= ri ? 'aponta' : 'cintura'} expr={f >= ri ? 'sorriso' : 'neutro'} />
    <Pessoa f={f} x={1548} y={2030} h={760} {...TRI} seed={8} flip look={-0.8} gesto={f >= le ? 'punho' : 'maos_peito'} expr={f >= le ? 'desconfiado' : 'curioso'} />
    {f < le - 1 ? (f >= ri - 1 && <TextoPalco f={f} t="AJUDA?" x={1104} y={830} de={ri} size={125} rot={-2} cor={VERDE} />)
      : <TextoPalco f={f} t="OU LENDA?" x={1104} y={830} de={le} size={115} rot={2} cor={AMA} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15];
