// HISTÓRIA EP. 8 (só registro interno) — Pelé "tesouro nacional" (21/12/2026 12h).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Vestiario, Prancheta, Pino, Seta,
  Coletiva, Mesa, Escritorio, Sala, Rua, Trofeu, Confete, Calendario, Bandeira, Bola, wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const INK = '#241726';
const BRA = {cores: ['#f7d21e', '#1b7a42', '#1d4fa8'], faixa: null};
const SAN = time('SANTOS');
const INTER = ['#1d3f8f', '#111111'], JUVE = ['#ffffff', '#111111'], REAL = ['#ffffff', '#c9a227'];
const REI = {pele: '#6b4226', cabelo: '#15100d'};
const TORC = {pele: '#8a5a3c', cabelo: '#1b1410', penteado: 'curto', roupa: '#ffffff', calca: '#111111'};
const TORC2 = {pele: '#e4b48c', cabelo: '#3a2414', penteado: 'longo', roupa: '#ffffff', calca: '#2e3a52'};
const CARTOLA = {pele: '#f0c9a2', cabelo: '#8b8f98', penteado: 'curto', roupa: '#1d3f8f', calca: '#1d1b26'};
const CARTOLA_J = {pele: '#f3d2b0', cabelo: '#4a3423', penteado: 'curto', roupa: '#1d1b26', calca: '#1d1b26'};
const PRES = {pele: '#e8bd94', cabelo: '#2a1c14', penteado: 'curto', roupa: '#4a5568', calca: '#2b3240'};
const T_SAN = ['#ffffff', '#111111', '#d8d8d8'], T_BRA = ['#f7d21e', '#1b7a42', '#ffffff'];
const AMA = '#ffd640', VERM = '#ff5a4a', VERDE = '#8ff0a8';
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));
const zoomIn = (f, hit, a = 1.22, b = 1.04) => lerp(a, b, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));

// folha de contrato; corte 0..1 separa as duas metades
const Linhas = ({x0, x1}) => (<g>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={x0} y={-120 + i * 58} width={x1 - x0} height={18} rx={9} fill="#b9b2a0" />)}</g>);
const Contrato = ({x, y, s = 1, rot = 0, corte = 0, titulo = 'CONTRATO'}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  {corte <= 0 ? (<g><rect x={-210} y={-280} width={420} height={560} rx={14} fill="#fdf8e8" stroke={INK} strokeWidth={11} />
    <text x={0} y={-180} textAnchor="middle" fontFamily="Archivo" fontSize={66} fill={INK}>{titulo}</text><Linhas x0={-160} x1={160} />
    <path d="M-120,220 q40,-60 70,0 t70,-10 t80,0" fill="none" stroke="#1d4fa8" strokeWidth={11} strokeLinecap="round" /></g>)
    : (<g>
      <g transform={`translate(${-130 * corte},${50 * corte}) rotate(${-16 * corte})`}><path d="M-210,-280 L20,-280 L-15,-190 L25,-90 L-20,10 L20,110 L-15,200 L10,280 L-210,280 Z" fill="#fdf8e8" stroke={INK} strokeWidth={11} strokeLinejoin="round" />
        <text x={-105} y={-180} textAnchor="middle" fontFamily="Archivo" fontSize={62} fill={INK}>CONT</text><Linhas x0={-170} x1={-40} /></g>
      <g transform={`translate(${130 * corte},${50 * corte}) rotate(${16 * corte})`}><path d="M210,-280 L20,-280 L-15,-190 L25,-90 L-20,10 L20,110 L-15,200 L10,280 L210,280 Z" fill="#fdf8e8" stroke={INK} strokeWidth={11} strokeLinejoin="round" />
        <text x={112} y={-180} textAnchor="middle" fontFamily="Archivo" fontSize={62} fill={INK}>RATO</text><Linhas x0={50} x1={170} /></g>
    </g>)}
</g>);
const Carro = ({x, y, s = 1, f = 0}) => (<g transform={`translate(${x},${y + 4 * Math.sin(f * 0.8)}) scale(${s})`}>
  <path d="M-300,40 L-290,-50 Q-270,-80 -190,-86 L-120,-190 Q-105,-210 -70,-210 L90,-210 Q120,-210 140,-185 L200,-86 Q290,-76 300,-30 L300,40 Z" fill="#d8402f" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
  <path d="M-140,-92 L-85,-172 L-10,-172 L-10,-92 Z M20,-92 L20,-172 L85,-172 L140,-92 Z" fill="#bfe3f5" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <circle cx={270} cy={-34} r={20} fill="#ffe88a" stroke={INK} strokeWidth={7} />
  {[-175, 175].map((c) => <g key={c}><circle cx={c} cy={45} r={64} fill="#22222c" stroke={INK} strokeWidth={10} /><circle cx={c} cy={45} r={28} fill="#c9ccd6" /></g>)}
</g>);
const Acao = ({x, y, rot = 0, s = 1}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><rect x={-130} y={-80} width={260} height={160} rx={12} fill="#e4f3d8" stroke={INK} strokeWidth={9} />
  <rect x={-108} y={-58} width={216} height={116} rx={8} fill="none" stroke="#5a9a4a" strokeWidth={6} /><text x={0} y={22} textAnchor="middle" fontFamily="Archivo" fontSize={60} fill="#2f6a2a">AÇÃO</text></g>);
const Predios = ({f = 0}) => (<g><rect width={2208} height={2208} fill="#f7a35c" /><circle cx={1500} cy={760} r={230} fill="#ffe08a" />
  {[[80, 900, 230], [330, 640, 220], [570, 1000, 200], [790, 480, 240], [1050, 820, 210], [1280, 600, 230], [1530, 950, 220], [1770, 700, 240], [2030, 900, 200]].map(([x, y, w], i) => (<g key={i}>
    {i === 3 && <path d={`M${x + w / 2},260 L${x + w / 2 + 40},${y} L${x + w / 2 - 40},${y} Z`} fill="#3a3560" stroke={INK} strokeWidth={8} />}
    <rect x={x} y={y} width={w} height={1700 - y} fill={i % 2 ? '#4a4478' : '#3a3560'} stroke={INK} strokeWidth={9} />
    {Array.from({length: 6}, (_, r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={x + 28 + c * (w - 50) / 3} y={y + 50 + r * 110} width={36} height={56} fill={(r + c + i + Math.floor(f / 12)) % 3 ? '#ffd98a' : '#6a64a0'} />))}
  </g>))}
  <rect y={1560} width={2208} height={648} fill="#3f8f4a" /><rect y={1560} width={2208} height={16} fill={INK} />
  {[0, 1, 2, 3].map((i) => <rect key={i} x={i * 600} y={1576} width={300} height={632} fill="#4aa056" />)}
</g>);
const Vitrine = ({x, y, k = 1}) => (<g transform={`translate(${x},${y})`} opacity={k}>
  <rect x={-330} y={-880} width={660} height={920} rx={24} fill="#cfeaff" opacity={0.28} /><rect x={-330} y={-880} width={660} height={920} rx={24} fill="none" stroke="#e8c04a" strokeWidth={22} />
  <path d="M-260,-560 L-60,-840 M-250,-380 L-170,-490" stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.6} />
  <rect x={-400} y={30} width={800} height={130} rx={14} fill="#8a5a32" stroke={INK} strokeWidth={12} /></g>);

// 0 — capa -> clubes europeus de olho -> presidente barra
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_BRA} /></Palco>
    <Close f={f} {...TORC} roupa="#f7d21e" expr={f < 14 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['*PELÉ* PROIBIDO', 'NA EUROPA?']} y={400} size={112} stagger={0} />
  </>);
  const pe = wt(0, 'Pele') - 3, pr = wt(0, 'presidente') - 3, de = wt(0, 'deixou') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, pe, pr, de]);
  if (f < pr - 2) return (<Palco cam={[lerp(1060, 1120, smooth(ramp(g, 0, 60))), 1330 + kick(f, hit) * 12, lerp(1.1, 0.94, easeOut(ramp(g, 0, 14))) * (1 + 0.0016 * g), null, kick(f, hit)]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={T_SAN} />
    <Atleta f={f} time={SAN} num="10" x={1104} y={1980 - Math.abs(Math.sin(g * 0.3)) * 45} h={860} {...REI} seed={5} gesto="comemora" expr="sorriso" look={0.3} />
    <Pessoa f={f} x={690} y={2060} h={800} {...CARTOLA} seed={3} look={0.7} gesto="aponta" expr="sorriso" />
    <Pessoa f={f} x={1520} y={2060} h={800} {...CARTOLA_J} seed={9} flip look={-0.7} gesto="aponta" expr="sorriso" />
    {f >= pe - 1 && <Placa nome="PELÉ" cores={SAN.cores} x={1104} y={860} f={f} de={pe} size={130} rot={-2} />}
  </Palco>);
  return (<Palco cam={[lerp(1180, 1080, smooth(ramp(f, pr, pr + 50))), 1300 + kick(f, hit) * 14, 1.12 * (1 + 0.0016 * (f - pr)) * (1 + 0.1 * pulse(f, de, 8)), null, kick(f, hit)]} luz="vivo">
    <Coletiva cores={['#1b7a42', '#f7d21e']} />
    <Bandeira f={f} x={1560} y={900} cores={['#1b7a42', '#f7d21e', '#1b7a42']} s={1.1} />
    <Pessoa f={f} x={1050} y={2040} h={1040} {...PRES} seed={7} look={f >= de ? 0 : 0.5} gesto={f >= de ? 'up' : 'cintura'} expr={f >= de ? 'bravo' : 'desconfiado'} />
    <Mesa y={1720} />
    {f >= de - 1 && <TextoPalco f={f} t="NÃO!" x={1104} y={790} de={de} size={210} rot={-4} cor={VERM} />}
  </Palco>);
};

// 1 — 1958, campeão do mundo com 17
const s1 = (f) => {
  const oi = wt(1, 'oito') - 3, ca = wt(1, 'campeao') - 3, de = wt(1, 'dezessete') - 3, hit = hitDe(f, [oi, ca, de]);
  return (<Palco cam={[lerp(1180, 1080, smooth(ramp(f, 0, 100))), 1330 + kick(f, hit) * 12, zoomIn(f, hit, 1.2, 1.04), null, kick(f, hit)]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={T_BRA} pulo={f >= ca ? 1.2 : 0.5} />
    <Atleta f={f} time={BRA} num="10" x={960} y={2030 - (f >= ca ? Math.abs(Math.sin((f - ca) * 0.28)) * 55 : 0)} h={880} {...REI} seed={5} gesto={f >= ca ? 'comemora' : 'cintura'} expr={f >= ca ? 'sorriso' : 'curioso'} look={0.5} />
    <Trofeu x={1480} y={1640 - 60 * easeOut(ramp(f, ca, ca + 10))} h={480} rot={3 * Math.sin(f * 0.15)} />
    {f >= ca && <Confete f={f} de={ca} />}
    {f < ca - 1 ? <TextoPalco f={f} t="1958" x={1104} y={860} de={Math.min(oi, 24)} size={220} rot={-2} cor={AMA} />
      : f < de - 1 ? <TextoPalco f={f} t="CAMPEÃO DO MUNDO" x={1104} y={860} de={ca} size={80} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="17 ANOS" x={1104} y={860} de={de} size={160} rot={-3} cor={AMA} />}
  </Palco>);
};

// 2 — Inter fecha contrato
const s2 = (f) => {
  const it = wt(2, 'Inter') - 3, co = wt(2, 'contrato') - 3, hit = hitDe(f, [it, co]);
  return (<Palco cam={[lerp(1070, 1115, smooth(ramp(f, 0, 60))), 1290 + kick(f, hit) * 12, zoomIn(f, hit, 1.12, 0.98), null, kick(f, hit)]} luz="vivo">
    <Escritorio luz="dia" f={f} />
    <Pessoa f={f} x={810} y={1960} h={900} {...CARTOLA} seed={3} look={0.6} gesto={f >= co ? 'comemora' : 'segura'} expr={f >= co ? 'sorriso' : 'curioso'} />
    <Contrato x={1390} y={1310} s={(0.6 + 0.3 * easeOut(ramp(f, 4, 14))) * (1 + 0.08 * pulse(f, co, 8))} rot={4 + 2 * Math.sin(f * 0.12)} />
    <Placa nome="INTER DE MILÃO" cores={INTER} x={1104} y={750} f={f} de={it} size={84} rot={-2} />
  </Palco>);
};

// 3 — torcida do Santos se revolta
const s3 = (f) => {
  const re = wt(3, 'revolta') - 3, hit = hitDe(f, [2, re]), j = (k) => Math.abs(Math.sin(f * 0.35 + k)) * 45;
  return (<Palco cam={[lerp(1200, 1060, smooth(ramp(f, 0, 50))), 1330 + kick(f, hit) * 14, zoomIn(f, hit, 1.12, 1.0), null, kick(f, hit)]} luz="tarde">
    <Rua luz="tarde" f={f} />
    {[[520, 1850, 1], [900, 1800, 2], [1330, 1800, 3], [1700, 1850, 4]].map(([x, y, k]) => <Pessoa key={k} f={f} x={x} y={y - j(k)} h={760} {...(k % 2 ? TORC : TORC2)} seed={k} look={0.3} gesto={k % 2 ? 'punho' : 'up'} expr="bravo" />)}
    <Pessoa f={f} x={1104} y={2060 - j(0)} h={900} {...TORC} penteado="careca" barba seed={8} look={0} gesto={f >= re ? 'comemora' : 'cabeca'} expr={f >= re ? 'bravo' : 'choque'} />
    {f >= re - 1 && <TextoPalco f={f} t="REVOLTA!" x={1104} y={800} de={re} size={150} rot={-4} cor={VERM} />}
  </Palco>);
};

// 4 — o dono da Inter rasga o contrato
const s4 = (f) => {
  const ra = wt(4, 'rasga') - 3, hit = hitDe(f, [2, ra]), k = easeOut(ramp(f, ra, ra + 9));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.07), 1270 + kick(f, hit) * 18, zoomIn(f, hit, 1.3, 1.14), null, kick(f, hit) * 1.4]} luz="dusk">
    <Coletiva cores={INTER} />
    <Pessoa f={f} x={1104} y={2150} h={1080} {...CARTOLA} seed={3} look={0} gesto={f >= ra ? 'up' : 'segura'} expr={f >= ra ? 'bravo' : 'preocupado'} />
    <Contrato x={1104} y={1590} s={0.95} rot={2 * Math.sin(f * 0.2)} corte={f >= ra ? 0.25 + k : 0} />
    {f >= ra - 1 && <TextoPalco f={f} t="RASGOU!" x={1104} y={780} de={ra} size={160} rot={-4} cor={AMA} />}
  </Palco>);
};

// 5 — Real Madrid e Juventus
const s5 = (f) => {
  const re = Math.max(0, wt(5, 'Real') - 3), ju = wt(5, 'Juventus') - 3, hit = hitDe(f, [re, ju]);
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1200 + kick(f, hit) * 10, lerp(0.98, 0.9, easeOut(ramp(f, 0, 12))) * (1 + 0.0016 * f) * (1 + 0.07 * pulse(f, ju, 8)), null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    <Pino f={f} x={1104} y={1560} cores={['#ffffff', '#111111']} de={0} rotulo="10" s={130} />
    <Pino f={f} x={760} y={1080} cores={REAL} de={re} s={105} />
    <Pino f={f} x={1450} y={1080} cores={JUVE} de={ju} s={105} />
    <Seta f={f} a={[1010, 1440]} b={[820, 1190]} de={re + 4} duracao={10} />
    <Seta f={f} a={[1200, 1440]} b={[1390, 1190]} de={ju + 4} duracao={10} />
    {f < ju - 1 ? <Placa nome="REAL MADRID" cores={REAL} x={1104} y={760} f={f} de={re} size={96} rot={-2} />
      : <Placa nome="JUVENTUS" cores={JUVE} x={1104} y={760} f={f} de={ju} size={110} rot={2} />}
  </Palco>);
};

// 6 — ações da Fiat
const s6 = (f) => {
  const pp = wt(6, 'Pele') - 3, dn = wt(6, 'dono') - 3, ac = wt(6, 'acoes') - 3, hit = hitDe(f, [pp, dn, ac]);
  if (f < dn - 2) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Vestiario cores={['#ffffff', '#111111', '#ffffff']} /></Palco>
    <Close f={f} {...REI} penteado="curto" roupa="#ffffff" expr={f < 16 ? 'neutro' : 'sorriso'} look={f < 14 ? -0.6 : 0.4} s={0.88 * (1 + 0.002 * f)} />
    <Texto f={f} linhas={['*PELÉ* CONTOU']} y={400} size={110} de={2} stagger={0} />
  </>);
  return (<Palco cam={[lerp(1180, 1080, smooth(ramp(f, dn, dn + 70))), 1300 + kick(f, hit) * 12, 1.04 * (1 + 0.0016 * (f - dn)) * (1 + 0.1 * pulse(f, ac, 8)), null, kick(f, hit)]} luz="tarde">
    <Rua luz="tarde" f={f} />
    <Carro x={1420} y={1800} s={1.15} f={f} />
    <Pessoa f={f} x={740} y={1940} h={900} {...CARTOLA_J} seed={9} look={0.6} gesto={f >= ac ? 'abraco' : 'aponta'} expr={f >= ac ? 'sorriso' : 'curioso'} />
    {f >= ac && [[1100, 1340, -14], [1330, 1210, 5], [1510, 1390, 16]].map(([x, y, r], i) => <Acao key={i} x={x} y={y - 24 * Math.sin((f - ac) * 0.15 + i)} rot={r} s={easeOut(ramp(f, ac + i * 3, ac + i * 3 + 7))} />)}
    {f < ac - 1 ? <Placa nome="JUVENTUS" cores={JUVE} x={1104} y={800} f={f} de={dn} size={110} rot={-2} />
      : <TextoPalco f={f} t="AÇÕES DA FIAT" x={1104} y={800} de={ac} size={104} rot={-3} cor={VERDE} />}
  </Palco>);
};

// 7 — 1961, Jânio entra em campo
const s7 = (f) => {
  const um = wt(7, 'um') - 3, ja = wt(7, 'Janio') - 3, ca = wt(7, 'campo') - 3, hit = hitDe(f, [um, ja, ca]);
  const an = f >= ja && f < ja + 40;
  return (<Palco cam={[lerp(980, 1130, smooth(ramp(f, 0, 90))), 1340 + kick(f, hit) * 12, zoomIn(f, hit, 1.2, 1.05), null, kick(f, hit)]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={T_BRA} pulo={0.7} />
    <Bola x={1560} y={1990} r={52} f={f} />
    <Pessoa f={f} x={lerp(720, 1080, smooth(ramp(f, ja, ja + 40)))} y={2050} h={920} {...PRES} seed={7} look={0.5} walk={an ? 0.6 : 0} gesto={f >= ca ? 'aponta' : an ? undefined : 'cintura'} expr={f >= ca ? 'bravo' : 'desconfiado'} />
    {f < ja - 1 ? <TextoPalco f={f} t="1961" x={1104} y={850} de={Math.min(um, 24)} size={220} rot={-2} cor={AMA} />
      : <Placa nome="JÂNIO QUADROS" cores={['#1b7a42', '#f7d21e', '#ffffff']} x={1104} y={850} f={f} de={ja} size={76} rot={-2} />}
  </Palco>);
};

// 8 — o bilhete
const s8 = (f) => {
  const bi = wt(8, 'bilhete') - 3, im = wt(8, 'importar') - 3, pe = wt(8, 'Pele') - 3, hit = hitDe(f, [bi, im, pe]);
  return (<Palco cam={[lerp(1130, 1095, smooth(ramp(f, 0, 100))), 1290 + kick(f, hit) * 12, zoomIn(f, hit, 1.08, 0.93), null, kick(f, hit) * 0.8]} luz="tarde">
    <Escritorio luz="tarde" f={f} />
    <Pessoa f={f} x={740} y={1980} h={900} {...PRES} seed={7} look={0.6} gesto={f >= pe ? 'punho' : f >= im ? 'aponta' : 'segura'} expr={f >= pe ? 'bravo' : f >= im ? 'desconfiado' : 'curioso'} />
    <g transform={`translate(1360,1250) rotate(${3 + 1.5 * Math.sin(f * 0.1)}) scale(${0.55 + 0.25 * easeOut(ramp(f, bi, bi + 9))})`}>
      <rect x={-330} y={-300} width={660} height={600} rx={14} fill="#fff3c4" stroke={INK} strokeWidth={12} />
      <rect x={-330} y={-300} width={660} height={70} rx={14} fill="#1b7a42" stroke={INK} strokeWidth={12} />
      {[-160, -100].map((y) => <rect key={y} x={-270} y={y} width={y === -160 ? 540 : 400} height={20} rx={10} fill="#cbbd86" />)}
      {f >= im && <text x={0} y={40} textAnchor="middle" fontFamily="Archivo" fontSize={96} fill={INK}>IMPORTAR</text>}
      {f >= pe && <text x={0} y={190} textAnchor="middle" fontFamily="Archivo" fontSize={150} fill="#c8102e">PELÉ!</text>}
    </g>
    {f < im - 1 && <TextoPalco f={f} t="O BILHETE" x={1104} y={760} de={bi} size={120} rot={-2} cor={AMA} />}
  </Palco>);
};

// 9 — tesouro nacional
const s9 = (f) => {
  const te = wt(9, 'tesouro') - 3, ve = wt(9, 'vendido') - 3, hit = hitDe(f, [te, ve]), k = easeOut(ramp(f, te, te + 8));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 14, zoomIn(f, hit, 1.2, 1.03), null, kick(f, hit)]} luz="vivo">
    <Vestiario cores={['#1b7a42', '#f7d21e', '#ffffff']} />
    <Bandeira f={f} x={360} y={1000} cores={['#1b7a42', '#f7d21e', '#1b7a42']} s={1.1} />
    <Atleta f={f} time={SAN} num="10" x={1104} y={1800} h={800} {...REI} seed={5} gesto={f >= ve ? 'ombros' : f >= te ? 'cintura' : 'acena'} expr={f >= ve ? 'desconfiado' : f >= te ? 'choque' : 'sorriso'} look={f >= ve ? 0.7 : 0} />
    <g transform={`translate(0,${-700 * (1 - k)})`}><Vitrine x={1104} y={1790} k={f >= te - 2 ? 1 : 0} /></g>
    {f >= ve - 1 && <g transform={`translate(1104,1590) rotate(-4) scale(${pop(f, ve)})`}><rect x={-310} y={-65} width={620} height={130} rx={18} fill="#c8102e" stroke={INK} strokeWidth={12} /><text x={0} y={30} textAnchor="middle" fontFamily="Archivo" fontSize={82} fill="#fff">NÃO À VENDA</text></g>}
    {f >= te - 1 && f < ve - 1 && <TextoPalco f={f} t="TESOURO NACIONAL" x={1104} y={780} de={te} size={84} rot={-2} cor={AMA} />}
  </Palco>);
};

// 10 — Jânio renuncia após 7 meses
const s10 = (f) => {
  const se = wt(10, 'sete') - 3, re = wt(10, 'renunciou') - 3, hit = hitDe(f, [se, re]), sai = smooth(ramp(f, re, re + 30));
  return (<Palco cam={[lerp(1070, 1110, smooth(ramp(f, 0, 90))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.14, 0.98), null, kick(f, hit)]} luz="dusk">
    <Coletiva cores={['#1d4fa8', '#ffffff']} />
    <Calendario x={1380} y={1290} dia="7" mes="MESES" s={0.9 + 0.1 * pop(f, se)} />
    <Pessoa f={f} x={lerp(840, 720, sai)} y={2010} h={960} {...PRES} seed={7} flip={f >= re} look={f >= re ? -0.8 : 0.5} walk={f >= re && f < re + 32 ? 0.6 : 0} gesto={f >= re ? 'acena' : 'ombros'} expr={f >= re ? 'preocupado' : f >= se ? 'curioso' : 'neutro'} />
    {f >= re - 1 && <TextoPalco f={f} t="RENUNCIOU" x={1104} y={780} de={re} size={112} rot={-3} cor={VERM} />}
  </Palco>);
};

// 11 — mais 13 anos no Santos
const s11 = (f) => {
  const sa = wt(11, 'Santos') - 3, tr = wt(11, 'treze') - 3, hit = hitDe(f, [sa, tr]), p = Math.min(1, Math.max(0, pulse(f, sa, 6)));
  return (<Palco cam={[lerp(1160, 1060, smooth(ramp(f, 0, 90))), 1330 + kick(f, hit) * 12, zoomIn(f, hit, 1.18, 1.02), null, kick(f, hit)]} luz="noite">
    <Telao f={f} luz="noite" torcida={T_SAN} />
    {f < tr - 1 ? <TelaoTexto f={f} de={0} linhas={[['SANTOS', 160]]} y={820} cor="#ffffff" />
      : <TelaoTexto f={f} de={tr} linhas={[['+13 ANOS', 180]]} y={820} cor={AMA} />}
    <Atleta f={f} time={SAN} num="10" x={960} y={2040 - (f >= tr ? Math.abs(Math.sin((f - tr) * 0.3)) * 55 : 0)} h={840} {...REI} seed={5} chute={f < tr ? p : 0} gesto={f >= tr ? 'comemora' : null} expr={f >= tr ? 'sorriso' : 'bravo'} look={0.5} />
    <Bola x={f >= sa ? 1160 + (f - sa) * 32 : 1160} y={f >= sa ? 1990 - (f - sa) * 14 : 1990} r={48} f={f} />
  </Palco>);
};

// 12 — ele mesmo contou: estava muito bem no Santos
const s12 = (f) => {
  const el = wt(12, 'Ele') - 3, sa = wt(12, 'sair') - 3, mb = wt(12, 'bem') - 3, hit = hitDe(f, [el, sa, mb]);
  if (f < el - 2) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.003 * f)]} luz="vivo" desfoque={14}><Sala luz="tarde" f={f} /></Palco>
    <Close f={f} {...TORC2} expr="curioso" look={0.5} s={0.92 * (1 + 0.003 * f)} />
    <Texto f={f} linhas={['*POR QUÊ?*']} y={400} size={150} de={0} stagger={0} />
  </>);
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.05), 1290 + kick(f, hit) * 10, lerp(1.24, 1.12, easeOut(ramp(f, el, el + 14))) * (1 + 0.0016 * (f - el)) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit) * 0.7]} luz="golden">
    <Vestiario cores={['#ffffff', '#111111', '#ffffff']} />
    <Atleta f={f} time={SAN} num="10" x={1104} y={2050} h={1040} {...REI} seed={5} gesto={f >= mb ? 'maos_peito' : f >= sa ? 'ombros' : 'acena'} expr={f >= mb ? 'sorriso' : f >= sa ? 'neutro' : 'curioso'} look={f >= mb ? 0 : -0.5} />
    {f >= sa - 1 && f < mb - 1 && <TextoPalco f={f} t="NÃO QUERIA SAIR" x={1104} y={800} de={sa} size={88} rot={-2} cor="#ffffff" />}
    {f >= mb - 1 && <TextoPalco f={f} t="FELIZ NO SANTOS" x={1104} y={800} de={mb} size={76} rot={-2} cor={VERDE} />}
  </Palco>);
};

// 13 — 1975, Nova York
const s13 = (f) => {
  const ci = wt(13, 'cinco') - 3, no = wt(13, 'Nova') - 3, hit = hitDe(f, [ci, no]);
  return (<Palco cam={[lerp(1180, 1060, smooth(ramp(f, 0, 90))), 1240 + kick(f, hit) * 12, zoomIn(f, hit, 1.16, 1.0), null, kick(f, hit)]} luz="vivo">
    <Predios f={f} />
    <Atleta f={f} time={{cores: ['#ffffff', '#1b7a42', '#ffffff'], faixa: null}} num="10" x={1104} y={2000 - (f >= no ? Math.abs(Math.sin((f - no) * 0.3)) * 50 : 0)} h={880} {...REI} seed={5} gesto={f >= no ? 'comemora' : 'acena'} expr={f >= no ? 'sorriso' : 'curioso'} look={0.4} />
    {f < no - 1 ? <TextoPalco f={f} t="1975" x={1104} y={790} de={Math.min(ci, 36)} size={220} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="NOVA YORK" x={1104} y={790} de={no} size={118} rot={-3} cor="#ffffff" />}
  </Palco>);
};

// 14 — clube europeu? nenhum
const s14 = (f) => {
  const eu = wt(14, 'europeu') - 3, ne = wt(14, 'nenhum') - 3, hit = hitDe(f, [eu, ne]), n = f >= ne;
  return (<Palco cam={[lerp(1080, 1120, smooth(ramp(f, 0, 90))), 1310 + kick(f, hit) * 14, zoomIn(f, hit, 1.08, 0.93), null, kick(f, hit)]} luz="vivo">
    <ContaBg />
    <Pessoa f={f} x={710} y={2060} h={860} {...CARTOLA} seed={3} look={0.6} gesto={n ? 'cabeca' : 'aponta'} expr={n ? 'choque' : 'curioso'} />
    <Pessoa f={f} x={1500} y={2060} h={860} {...CARTOLA_J} seed={9} flip look={-0.6} gesto={n ? 'ombros' : 'aponta'} expr={n ? 'preocupado' : 'curioso'} />
    <Contrato x={1104} y={1200} s={0.75 * (1 + 0.1 * pulse(f, ne, 8))} rot={3 * Math.sin(f * 0.12)} corte={n ? 0.25 + easeOut(ramp(f, ne, ne + 8)) : 0} />
    {f < ne - 1 ? (f >= eu - 1 && <TextoPalco f={f} t="CLUBE EUROPEU?" x={1104} y={780} de={eu} size={92} rot={-2} cor="#ffffff" />)
      : <TextoPalco f={f} t="NENHUM!" x={1104} y={780} de={ne} size={150} rot={-4} cor={AMA} />}
  </Palco>);
};

// 15 — pergunta final
const s15 = (f) => {
  const br = wt(15, 'brilharia') - 3;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="noite" torcida={T_SAN} /></Palco>
    <Close f={f} {...TORC} expr={f >= br ? 'sorriso' : 'curioso'} look={f >= br ? 0 : -0.6} s={0.9 * (1 + 0.002 * f) * (1 + 0.08 * pulse(f, br, 8))} />
    <Texto f={f} linhas={['PELÉ BRILHARIA', 'NA *EUROPA*?']} y={400} size={112} de={2} stagger={3} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15];
