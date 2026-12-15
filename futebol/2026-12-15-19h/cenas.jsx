// HISTÓRIA EP. 2 (só registro interno) — De quem é o Brasileiro de 1987? Sport x Flamengo (15/12/2026 19h).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Prancheta, Seta,
  Gol, golBoca, Goleiro, Coletiva, Mesa, Vestiario, Sala, Escritorio, Trofeu, Confete, Explosao, Bola, BolaVoo, raioBola,
  Calendario, wt, boca, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const INK = '#241726';
const FLA = time('FLAMENGO');
const INT = time('INTERNACIONAL');
const SPO = time('SPORT');
const GUA = time('GUARANI');
const SPO_C = ['#d4282c', '#111111', '#f2c230'];
const RUBRO = {pele: '#a86b45', cabelo: '#1b1410', penteado: 'curto', roupa: '#c8102e', calca: '#111111'};
const LEAO = {pele: '#e4b48c', cabelo: '#5a3a1e', penteado: 'curto', roupa: '#f2c230', calca: '#1b1b1b', barba: true};
const COLORADO = {pele: '#f0c9a2', cabelo: '#6b4423', penteado: 'curto', roupa: '#c8102e', calca: '#ffffff'};
const JUIZA = {pele: '#8a5a3c', cabelo: '#1b1410', penteado: 'coque', roupa: '#1d1b26', calca: '#1d1b26', oculos: true};
const JUIZ = {pele: '#f0c9a2', cabelo: '#c9ccd6', penteado: 'curto', roupa: '#1d1b26', calca: '#1d1b26', velho: true};
const CARTOLA = {pele: '#e4b48c', cabelo: '#8f8f98', penteado: 'curto', roupa: '#2e3a52', calca: '#2e3a52', oculos: true};
const PROC = {pele: '#f0c9a2', cabelo: '#3a2414', penteado: 'curto', roupa: '#3a3f6b', calca: '#2b2d3a', oculos: true};
const T_FLA = ['#c8102e', '#111111', '#c8102e', '#ffffff'];
const T_SPO = ['#d4282c', '#111111', '#f2c230', '#d4282c'];
const AMA = '#ffd640';
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));
const zoomIn = (f, hit, a = 1.22, b = 1.04) => lerp(a, b, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));

// ---- objetos próprios
const Martelo = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={40} y={-20} width={430} height={40} rx={20} fill="#a8693a" stroke={INK} strokeWidth={9} />
  <rect x={-90} y={-130} width={180} height={260} rx={24} fill="#8a4f28" stroke={INK} strokeWidth={10} />
  <rect x={-98} y={-96} width={196} height={30} fill="#e2b04a" stroke={INK} strokeWidth={7} />
  <rect x={-98} y={66} width={196} height={30} fill="#e2b04a" stroke={INK} strokeWidth={7} />
</g>);
const Balanca = ({x, y, s = 1, f = 0}) => {
  const a = 7 * Math.sin(f * 0.07), dy = 170 * Math.sin((a * Math.PI) / 180);
  const prato = (px, py) => (<g><path d={`M${px},${py} l-70,130 M${px},${py} l70,130`} stroke={INK} strokeWidth={7} fill="none" /><path d={`M${px - 90},${py + 130} h180 q-20,70 -90,70 q-70,0 -90,-70 z`} fill="#e2b04a" stroke={INK} strokeWidth={9} /></g>);
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-13} y={-20} width={26} height={380} fill="#e2b04a" stroke={INK} strokeWidth={8} />
    <rect x={-100} y={350} width={200} height={36} rx={12} fill="#c9922e" stroke={INK} strokeWidth={8} />
    <line x1={-170} y1={-dy} x2={170} y2={dy} stroke={INK} strokeWidth={34} strokeLinecap="round" /><line x1={-170} y1={-dy} x2={170} y2={dy} stroke="#e2b04a" strokeWidth={18} strokeLinecap="round" />
    {prato(-170, -dy)}{prato(170, dy)}<circle cx={0} cy={0} r={26} fill="#f4d27a" stroke={INK} strokeWidth={8} />
  </g>);
};
const Tribunal = ({f = 0, balanca = true}) => (<g>
  <rect x={0} y={0} width={2208} height={1560} fill="#7d4a2c" />
  {Array.from({length: 9}, (_, i) => <g key={i}><rect x={i * 250 - 10} y={120} width={220} height={1200} rx={10} fill={i % 2 ? '#93592f' : '#8a5230'} stroke="#5b331d" strokeWidth={9} /><rect x={i * 250 + 24} y={170} width={152} height={1100} rx={8} fill="none" stroke="#6b3d22" strokeWidth={7} /></g>)}
  <rect x={0} y={60} width={2208} height={70} fill="#c9922e" stroke={INK} strokeWidth={8} />
  {balanca && <Balanca x={1104} y={420} s={1.05} f={f} />}
  <rect x={0} y={1560} width={2208} height={648} fill="#5d3a4a" />
  <rect x={0} y={1545} width={2208} height={26} fill="#3f2230" />
</g>);
const Bancada = ({y = 1500}) => (<g>
  <rect x={330} y={y} width={1548} height={720} fill="#6a3b20" stroke={INK} strokeWidth={10} />
  {[0, 1, 2].map((i) => <rect key={i} x={400 + i * 490} y={y + 110} width={430} height={560} rx={12} fill="#7d4a2c" stroke="#4a2814" strokeWidth={9} />)}
  <rect x={280} y={y - 40} width={1648} height={80} rx={16} fill="#9c6236" stroke={INK} strokeWidth={10} />
</g>);
const Palacio = ({f = 0}) => (<g>
  <rect x={0} y={0} width={2208} height={1700} fill="#8fd0f0" />
  {[[300, 260, 1], [1500, 180, 1.2], [2000, 420, .8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + f * 0.8},${y}) scale(${s})`}><ellipse cx={0} cy={0} rx={170} ry={58} fill="#fff" /><ellipse cx={-60} cy={-40} rx={85} ry={58} fill="#fff" /><ellipse cx={60} cy={-30} rx={75} ry={48} fill="#fff" /></g>)}
  <polygon points="260,760 1104,470 1948,760" fill="#efe6d2" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
  <rect x={230} y={760} width={1748} height={90} fill="#e2d6bb" stroke={INK} strokeWidth={10} />
  <rect x={330} y={850} width={1548} height={720} fill="#8c7a66" />
  <rect x={980} y={1020} width={248} height={550} fill="#5b331d" stroke={INK} strokeWidth={9} />
  {[380, 640, 1330 + 120, 1710].map((x) => <g key={x}><rect x={x} y={850} width={120} height={720} fill="#f7efdd" stroke={INK} strokeWidth={10} /><line x1={x + 40} y1={870} x2={x + 40} y2={1550} stroke="#d6c8aa" strokeWidth={9} /><line x1={x + 80} y1={870} x2={x + 80} y2={1550} stroke="#d6c8aa" strokeWidth={9} /></g>)}
  {[0, 1, 2, 3].map((i) => <rect key={i} x={200 - i * 70} y={1570 + i * 60} width={1808 + i * 140} height={64} fill={i % 2 ? '#d9ccae' : '#e8dcc2'} stroke={INK} strokeWidth={8} />)}
  <rect x={0} y={1810} width={2208} height={398} fill="#b9a98a" />
</g>);
const Folha = ({x, y, s = 1, rot = 0, children}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-190} y={-250} width={380} height={500} rx={14} fill="#fffaf0" stroke={INK} strokeWidth={10} />
  {[-170, -120, 110, 155, 200].map((v) => <line key={v} x1={-140} y1={v} x2={140} y2={v} stroke="#b9b4a6" strokeWidth={12} strokeLinecap="round" />)}{children}</g>);

// 0 — capa (close do rubro-negro chocado) -> tribunal, martelo
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_FLA} /></Palco>
    <Close f={f} {...RUBRO} expr={f < 14 ? 'preocupado' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['O TÍTULO DE 87', 'É DO *SPORT*']} y={400} size={104} stagger={0} />
  </>);
  const sp = wt(0, 'Sport') - 3, fl = wt(0, 'Flamengo') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, sp, fl]);
  const bate = Math.max(pulse(f, sp, 8), pulse(f, fl, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(g * 0.05), 1290 + kick(f, hit) * 12, lerp(1.4, 1.22, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g), null, kick(f, hit)]} luz="vivo">
    <Tribunal f={f} balanca={false} />
    <Pessoa f={f} x={1104} y={1960} h={900} {...JUIZA} seed={3} look={0} gesto="aponta" expr={f >= fl ? 'bravo' : 'neutro'} boca={boca(0, f)} />
    <Bancada y={1560} />
    <Martelo x={1420} y={1440 - 60 * (1 - bate)} rot={-28 * (1 - bate)} s={0.85} />
    {f < fl - 2 ? (f >= sp - 2 && <Placa nome="É DO SPORT" cores={SPO_C} x={1104} y={860} f={f} de={sp} size={88} rot={-2} />)
      : <TextoPalco f={f} t="NÃO DO FLA" x={1104} y={860} de={fl} size={104} rot={2} cor={AMA} />}
  </Palco>);
};

// 1 — Maracanã em festa rubro-negra
const s1 = (f) => {
  const ma = wt(1, 'Maracana') - 3, fl = wt(1, 'Flamengo') - 3, hit = hitDe(f, [ma, fl]);
  return (<Palco cam={[lerp(960, 1200, smooth(ramp(f, 0, 90))), 1300 + kick(f, hit) * 10, zoomIn(f, hit, 1.15, 0.98), null, kick(f, hit) * 0.8]} luz="tarde">
    <Estadio f={f} luz="tarde" torcida={T_FLA} pulo={2} />
    <Atleta f={f} time={FLA} num="10" x={700} y={1960} h={760} seed={2} gesto="comemora" expr="sorriso" look={1} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={FLA} num="7" x={1500} y={1960 - Math.abs(Math.sin(f * 0.25)) * 50} h={780} seed={5} flip gesto="up" expr="sorriso" look={-1} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={FLA} num="9" x={1104} y={2040 - Math.abs(Math.sin(f * 0.3)) * 60} h={840} seed={8} gesto="comemora" expr="sorriso" look={0} pele="#a86b45" cabelo="#151010" />
    <Confete f={f} x={1104} y={300} de={4} n={90} larg={1600} seed="s1" cores={['#c8102e', '#111111', '#ffffff', AMA]} />
    {f < fl - 2 ? (f >= ma - 2 && <Placa nome="MARACANÃ · 1987" cores={['#16603a', '#ffffff', '#ffffff']} x={1104} y={860} f={f} de={ma} size={76} rot={-2} />)
      : <Placa nome="FESTA DO FLAMENGO" cores={FLA.cores} x={1104} y={860} f={f} de={fl} size={70} rot={2} />}
  </Palco>);
};

// gol genérico: atacante (time tm) chuta no gol defendido por gk
const lance = (f, {ch, re, tm, gk, nome, cor, luz, torc, pele, num, fim}) => {
  const H = 860, rb = raioBola(H), d = Math.max(8, re - ch), [gx, gy] = golBoca(1560, 1660), AX = 1080;
  const z = lerp(1.05, 1.2, smooth(ramp(f, 0, Math.max(8, ch)))) * (1 + 0.12 * pulse(f, re, 10));
  const cx = f >= ch ? lerp(1100, gx - 150, smooth(ramp(f, ch, re))) : 1100;
  return (<Palco cam={[cx, lerp(1500, 1380, smooth(ramp(f, ch, re))) + kick(f, re, 1.1) * 12, z, null, kick(f, re, 1.1) * 2]} luz={luz}>
    <Estadio f={f} luz={luz === 'vivo' ? 'dia' : 'tarde'} torcida={torc} pulo={f >= re ? 2 : 1} />
    <Gol x={1560} base={1660} estufa={ramp(f, re, re + 6)} />
    <Goleiro f={f} time={gk} x={1540} base={1660} gesto={f >= ch + 3 ? 'up' : 'cintura'} expr={f >= re ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={tm} x={AX} y={2010} h={H} seed={9} num={num} flip chute={pulse(f, ch - 3, 5)} gesto={f >= re + 6 ? 'comemora' : null}
      expr={f >= re + 4 ? 'sorriso' : 'bravo'} look={-1} pele={pele} cabelo="#151010" />
    {f < ch ? <Bola x={AX - H * 0.13 - 30} y={2010 - rb} r={rb} f={f} /> : f < re + 30 ? <BolaVoo f={f} de={ch} duracao={d} x0={AX - H * 0.13 - 30} y0={2010 - rb} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={80} /> : null}
    {f < re ? (nome && <Placa nome={nome} cores={cor} x={cx} y={860} f={f} de={0} size={72} rot={-2} />)
      : <><Explosao f={f} x={cx} y={1000} de={re} r={200} /><TextoPalco f={f} t={fim} x={cx} y={1000} de={re} size={fim.length > 6 ? 120 : 170} rot={-4} /></>}
  </Palco>);
};

// 2 — Fla 1x0 Inter -> vestiário com a taça da Copa União
const s2 = (f) => {
  const co = wt(2, 'Copa') - 6;
  if (f < co) return lance(f, {ch: 6, re: wt(2, 'Inter') - 2, tm: FLA, gk: INT, nome: null, luz: 'tarde', torc: T_FLA, pele: '#a86b45', num: '9', fim: '1 x 0'});
  const un = wt(2, 'Uniao') - 3, g = f - co;
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.06), 1300 + kick(f, un) * 10, lerp(1.2, 1.05, easeOut(ramp(g, 0, 12))) * (1 + 0.002 * g) * (1 + 0.08 * pulse(f, un, 8)), null, kick(f, un) * 0.8]} luz="vivo">
    <Vestiario cores={FLA.cores} />
    <Trofeu x={1104} y={1180} h={380} rot={4 * Math.sin(g * 0.12)} />
    <Atleta f={f} time={FLA} num="9" x={800} y={1880} h={790} seed={2} gesto="comemora" expr="sorriso" look={1} pele="#a86b45" cabelo="#151010" />
    <Atleta f={f} time={FLA} num="5" x={1410} y={1880} h={790} seed={5} flip gesto="up" expr="sorriso" look={-1} pele="#f0c9a2" cabelo="#6b4423" />
    <Placa nome="COPA UNIÃO" cores={FLA.cores} x={1104} y={740} f={f} de={co + 2} size={92} rot={-2} />
  </Palco>);
};

// 3 — o campeonato partido em dois módulos (painel)
const s3 = (f) => {
  const pa = wt(3, 'parte') - 3, ve = wt(3, 'Verde') - 3, hit = hitDe(f, [pa, ve]), ab = 70 * easeOut(ramp(f, pa, pa + 8));
  return (<Palco cam={[lerp(1104, 900, smooth(ramp(f, pa, ve + 6))), 1230 + kick(f, hit) * 10, zoomIn(f, hit, 1.12, 1.0) * (1 + 0.08 * smooth(ramp(f, pa, ve + 6))), null, kick(f, hit) * 0.8]} luz="vivo">
    <ContaBg />
    <g transform={`translate(${-ab},0)`}><rect x={520} y={900} width={584} height={620} rx={f >= pa ? 40 : 0} fill="#1f8a4c" stroke={INK} strokeWidth={14} /><rect x={560} y={940} width={504} height={540} rx={24} fill="none" stroke="#7fe0a2" strokeWidth={10} />
      <Trofeu x={812} y={1400} h={330} rot={3 * Math.sin(f * 0.1)} /></g>
    <g transform={`translate(${ab},0)`}><rect x={1104} y={900} width={584} height={620} rx={f >= pa ? 40 : 0} fill={f >= pa ? '#e5b021' : '#1f8a4c'} stroke={INK} strokeWidth={14} /><rect x={1144} y={940} width={504} height={540} rx={24} fill="none" stroke={f >= pa ? '#fff0b0' : '#7fe0a2'} strokeWidth={10} />
      {f >= pa && <text x={1396} y={1300} textAnchor="middle" fontFamily="Archivo" fontSize={300} fill="#fff" stroke={INK} strokeWidth={24} paintOrder="stroke">?</text>}</g>
    <Pessoa f={f} x={lerp(1104, 930, smooth(ramp(f, pa, ve + 6)))} y={2120} h={700} {...RUBRO} seed={4} look={f >= pa ? 0.8 : -0.4} gesto={f >= ve ? 'ombros' : f >= pa ? 'cabeca' : 'aponta'} expr={f >= ve ? 'preocupado' : f >= pa ? 'choque' : 'sorriso'} />
    {f < ve - 2 ? (f >= pa - 2 && <TextoPalco f={f} t="SÓ UMA PARTE" x={lerp(1080, 920, smooth(ramp(f, pa, ve + 6)))} y={790} de={pa} size={100} rot={-2} cor={AMA} />)
      : <Placa nome="MÓDULO VERDE" cores={['#1f8a4c', '#ffffff', '#ffffff']} x={900} y={790} f={f} de={ve} size={84} rot={-2} />}
  </Palco>);
};

// 4 — Módulo Amarelo: Sport e Guarani
const s4 = (f) => {
  const am = wt(4, 'Amarelo') - 3, sp = wt(4, 'Sport') - 3, gu = wt(4, 'Guarani') - 3, hit = hitDe(f, [am, sp, gu]);
  return (<Palco cam={[lerp(960, 1230, smooth(ramp(f, sp - 6, gu + 6))), 1380 + kick(f, hit) * 10, zoomIn(f, hit, 1.2, 1.06), null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={['#f2c230', '#ffffff', '#d4282c', '#1a7a45']} pulo={1.5} />
    <Atleta f={f} time={SPO} num="4" x={800} y={1990} h={880} seed={3} look={0.6} gesto={f >= sp ? 'punho' : 'cintura'} expr={f >= sp ? 'sorriso' : 'neutro'} pele="#a86b45" cabelo="#151010" />
    <Atleta f={f} time={GUA} num="10" x={1410} y={1990} h={860} seed={7} flip look={-0.6} gesto={f >= gu ? 'comemora' : 'cintura'} expr={f >= gu ? 'sorriso' : 'desconfiado'} pele="#f0c9a2" cabelo="#6b4423" />
    {f < sp - 2 ? (f >= am - 2 && <Placa nome="MÓDULO AMARELO" cores={['#e5b021', '#ffffff', '#ffffff']} x={1030} y={860} f={f} de={am} size={74} rot={-2} />)
      : f < gu - 2 ? <Placa nome="SPORT" cores={SPO_C} x={960} y={860} f={f} de={sp} size={110} rot={-2} />
        : <Placa nome="GUARANI" cores={GUA.cores} x={1230} y={860} f={f} de={gu} size={110} rot={2} />}
  </Palco>);
};

// 5 — prancheta: o cruzamento do regulamento
const s5 = (f) => {
  const cb = wt(5, 'CBF') - 3, do_ = wt(5, 'dois') - 3, en = wt(5, 'enfrentarem') - 3, hit = hitDe(f, [cb, do_, en]);
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.04), 1300 + kick(f, hit) * 10, (1.06 - 0.12 * easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, en, 8)), null, kick(f, hit) * 0.8]} luz="vivo">
    <Prancheta />
    <Seta f={f} a={[760, 1150]} b={[1420, 1480]} de={en - 8} w={22} /><Seta f={f} a={[760, 1530]} b={[1420, 1200]} de={en - 4} w={22} />
    <Placa nome="FLAMENGO" cores={FLA.cores} x={790} y={1090} f={f} de={2} size={66} rot={-2} />
    <Placa nome="INTER" cores={INT.cores} x={790} y={1590} f={f} de={8} size={76} rot={2} />
    <Placa nome="SPORT" cores={SPO_C} x={1430} y={1090} f={f} de={do_} size={76} rot={2} />
    <Placa nome="GUARANI" cores={GUA.cores} x={1430} y={1590} f={f} de={do_ + 6} size={66} rot={-2} />
    {f >= cb - 2 && f < do_ + 14 && <TextoPalco f={f} t="REGULAMENTO" x={1104} y={800} de={cb} size={100} rot={-2} cor={AMA} />}
    {f >= en - 2 && <TextoPalco f={f} t="TODOS JOGAM" x={1104} y={800} de={en} size={104} rot={2} cor={AMA} />}
  </Palco>);
};

// 6 — Flamengo e Inter se recusam (vestiário)
const s6 = (f) => {
  const na = wt(6, 'nao') - 3, re = wt(6, 'recusaram') - 3, hit = hitDe(f, [na, re]), sx = f > na ? 14 * Math.sin(f * 0.7) : 0;
  return (<Palco cam={[lerp(1180, 1040, smooth(ramp(f, 0, 80))), 1320 + kick(f, hit) * 12, zoomIn(f, hit, 1.22, 1.06), null, kick(f, hit)]} luz="vivo">
    <Vestiario cores={['#c8102e', '#ffffff', '#111111']} />
    <Atleta f={f} time={FLA} num="10" x={790 + sx} y={1960} h={880} seed={2} look={f >= na ? -0.8 : 0.5} gesto={f >= re ? 'ombros' : f >= na ? 'maos_peito' : 'cintura'} expr={f >= na ? 'bravo' : 'desconfiado'} pele="#a86b45" cabelo="#151010" />
    <Atleta f={f} time={INT} num="9" x={1420 - sx} y={1960} h={880} seed={6} flip look={f >= na ? 0.8 : -0.5} gesto={f >= na ? 'maos_peito' : 'cintura'} expr={f >= na ? 'bravo' : 'neutro'} pele="#f0c9a2" cabelo="#6b4423" />
    {f < re - 2 ? (f >= na - 2 && <TextoPalco f={f} t="NÃO!" x={1104} y={830} de={na} size={220} rot={-4} cor={AMA} />)
      : <TextoPalco f={f} t="NÃO JOGARAM" x={1060} y={830} de={re} size={90} rot={2} />}
  </Palco>);
};

// 7 — close: pra eles já estava decidido
const s7 = (f) => {
  const de = wt(7, 'decidido') - 3;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.003 * f)]} luz="tarde" desfoque={14}><Sala luz="tarde" f={f} /></Palco>
    <Close f={f} {...COLORADO} expr={f >= de ? 'sorriso' : 'desconfiado'} look={f >= de ? 0 : 0.7} s={0.9 * (1 + 0.002 * f) * (1 + 0.08 * pulse(f, de, 8))} />
    {f >= de - 2 && <Texto f={f} linhas={['"JÁ ESTÁ', '*DECIDIDO*"']} y={410} size={110} de={de} stagger={0} />}
  </>);
};

// 8 — Recife, fevereiro de 88: Sport x Guarani no telão + calendário
const s8 = (f) => {
  const de = wt(8, 'decisao') - 3, fe = wt(8, 'fevereiro') - 3, oi = wt(8, 'oito') - 3, hit = hitDe(f, [de, fe, oi]);
  if (f < fe) return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1380 + kick(f, hit) * 10, zoomIn(f, hit), null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="tarde" torcida={T_SPO} />
    <Pessoa f={f} x={1104} y={2060} h={880} {...LEAO} seed={4} look={0} gesto={f >= de ? 'punho' : 'maos_peito'} expr={f >= de ? 'sorriso' : 'curioso'} />
    <TelaoTexto f={f} de={2} linhas={[['SPORT', 130], ['x GUARANI', 120]]} y={740} cor={AMA} />
  </Palco>);
  const g = f - fe;
  return (<Palco cam={[lerp(1000, 1200, smooth(ramp(g, 0, 60))), 1300 + kick(f, hit) * 10, lerp(1.15, 1.0, easeOut(ramp(g, 0, 12))) * (1 + 0.002 * g) * (1 + 0.08 * pulse(f, oi, 8)), null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={T_SPO} pulo={2} />
    <Calendario x={1104} y={1010} dia="7" mes="FEV 1988" s={1.35 * pop(f, fe)} />
    <Pessoa f={f} x={720} y={1990} h={760} {...LEAO} seed={6} look={1} gesto="comemora" expr="sorriso" />
    <Pessoa f={f} x={1490} y={1990} h={780} pele="#8a5a3c" cabelo="#151010" penteado="longo" roupa="#d4282c" calca="#111111" seed={9} flip look={-1} gesto="up" expr="sorriso" />
  </Palco>);
};

// 9 — gol de Marco Antônio; Sport campeão
const s9 = (f) => {
  const ti = wt(9, 'Sport') - 4;
  if (f < ti) return lance(f, {ch: wt(9, 'Marco') - 1, re: wt(9, 'um') - 2, tm: SPO, gk: GUA, nome: 'MARCO ANTÔNIO', cor: SPO_C, luz: 'vivo', torc: T_SPO, pele: '#a86b45', num: '4', fim: '1 x 0'});
  const g = f - ti;
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.06), 1330 + kick(f, ti) * 10, lerp(1.25, 1.06, easeOut(ramp(g, 0, 12))) * (1 + 0.002 * g), null, kick(f, ti)]} luz="tarde">
    <Estadio f={f} luz="tarde" torcida={T_SPO} pulo={2} />
    <Atleta f={f} time={SPO} num="4" x={1104} y={1990} h={880} seed={3} gesto="up" expr="sorriso" look={0} pele="#a86b45" cabelo="#151010" />
    <Trofeu x={1104} y={1150} h={300} rot={5 * Math.sin(g * 0.15)} />
    <Confete f={f} x={1104} y={300} de={ti} n={90} larg={1500} seed="s9" cores={['#d4282c', '#111111', '#f2c230', '#ffffff']} />
    <Placa nome="SPORT CAMPEÃO" cores={SPO_C} x={1104} y={740} f={f} de={ti + 2} size={78} rot={-2} />
  </Palco>);
};

// 10 — tribunal: razão ao Sport
const s10 = (f) => {
  const ju = wt(10, 'Justica') - 3, ra = wt(10, 'razao') - 3, hit = hitDe(f, [ju, ra]);
  return (<Palco cam={[lerp(1220, 1010, smooth(ramp(f, 20, ra))), 1300 + kick(f, hit) * 10, zoomIn(f, hit, 1.18, 1.04), null, kick(f, hit) * 0.8]} luz="vivo">
    <Tribunal f={f} />
    <Pessoa f={f} x={780} y={1940} h={840} {...LEAO} seed={4} look={f >= ra ? 0 : 1} gesto={f >= ra ? 'comemora' : 'aponta'} expr={f >= ra ? 'sorriso' : 'bravo'} />
    <Pessoa f={f} x={1370} y={1940} h={840} {...RUBRO} seed={8} flip look={f >= ra ? 0.4 : -1} gesto={f >= ra ? 'cabeca' : 'aponta'} expr={f >= ra ? 'choque' : 'bravo'} />
    {f >= ra - 2 && <Placa nome="RAZÃO AO SPORT" cores={SPO_C} x={1060} y={1000} f={f} de={ra} size={76} rot={-2} />}
  </Palco>);
};

// 11 — 2011: CBF declara os dois campeões (coletiva, duas taças)
const s11 = (f) => {
  const on = wt(11, 'onze') - 3, dd = wt(11, 'dois', 1) - 3, hit = hitDe(f, [on, dd]);
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1330 + kick(f, hit) * 10, zoomIn(f, hit, 1.2, 1.04), null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={['#1f7a5a', '#ffffff']} />
    <Pessoa f={f} x={1104} y={1960} h={900} {...CARTOLA} seed={7} look={f >= dd ? 0.5 : 0} boca={boca(11, f)} gesto={f >= dd ? 'ombros' : 'maos_peito'} expr={f >= dd ? 'sorriso' : 'neutro'} />
    <Mesa y={1720} />
    {f >= dd - 2 && <><Trofeu x={760} y={1700} h={360} s={pop(f, dd - 2)} /><Trofeu x={1450} y={1700} h={360} s={pop(f, dd + 3)} /></>}
    {f < dd - 2 ? (f >= on - 2 && <TextoPalco f={f} t="2011" x={1104} y={800} de={on} size={200} rot={-3} cor={AMA} />)
      : <TextoPalco f={f} t="2 CAMPEÕES" x={1104} y={790} de={dd} size={120} rot={2} cor={AMA} />}
  </Palco>);
};

// 12 — o martelo derruba a divisão (detalhe na mesa)
const s12 = (f) => {
  const d = wt(12, 'derrubou') - 1, cai = ramp(f, d - 5, d), ab = 90 * easeOut(ramp(f, d, d + 10));
  return (<Palco cam={[1104, 1300 + kick(f, d) * 26, lerp(1.05, 1.2, ramp(f, 0, d)) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, d, 8)), null, kick(f, d) * 2]} luz="vivo">
    <Tribunal f={f} balanca={false} />
    <Pessoa f={f} x={1104} y={1900} h={900} {...JUIZ} seed={5} look={0} gesto="cintura" expr={f >= d ? 'bravo' : 'desconfiado'} />
    <Bancada y={1560} />
    <clipPath id="fl12a"><rect x={-300} y={-400} width={300} height={900} /></clipPath><clipPath id="fl12b"><rect x={0} y={-400} width={300} height={900} /></clipPath>
    {[['a', -1], ['b', 1]].map(([k, sg]) => <g key={k} transform={`translate(${1104 + sg * ab},1640) rotate(${sg * ab * 0.16})`}><g clipPath={`url(#fl12${k})`}><Folha x={0} y={0} s={1.05}><Trofeu x={-80} y={80} h={170} /><Trofeu x={80} y={80} h={170} /></Folha></g></g>)}
    {f >= d && <Explosao f={f} x={1104} y={1560} de={d} r={240} />}
    <Martelo x={1150} y={lerp(1050, 1500, cai * cai)} rot={lerp(-45, 0, cai)} s={1.05} />
    {f >= d && <TextoPalco f={f} t="ANULADO!" x={1104} y={800} de={d} size={108} rot={-4} cor={AMA} />}
  </Palco>);
};

// 13 — Supremo (palácio genérico) -> 3 x 1
const s13 = (f) => {
  const su = wt(13, 'Supremo') - 3, dz = wt(13, 'dezessete') - 3, tr = wt(13, 'tres') - 3, hit = hitDe(f, [su, dz, tr]);
  if (f < dz - 4) return (<Palco cam={[lerp(960, 1140, smooth(ramp(f, 0, 70))), 1270 + kick(f, hit) * 10, zoomIn(f, hit, 1.1, 0.98), null, kick(f, hit) * 0.7]} luz="vivo">
    <Palacio f={f} />
    <Pessoa f={f} x={lerp(760, 1104, smooth(ramp(f, 0, 30)))} y={1960} h={780} {...RUBRO} seed={8} walk={f < 30 ? 0.6 : 0} look={0.3} gesto={f >= su ? 'punho' : null} expr={f >= su ? 'bravo' : 'curioso'} />
    {f >= su - 2 && <Placa nome="SUPREMO" cores={['#2e3a52', '#e2b04a', '#e2b04a']} x={1080} y={960} f={f} de={su} size={100} rot={-2} />}
  </Palco>);
  const g = f - dz + 4;
  return (<Palco cam={[1104 + 20 * Math.sin(g * 0.05), 1330 + kick(f, hit) * 12, lerp(1.2, 1.04, easeOut(ramp(g, 0, 12))) * (1 + 0.002 * g) * (1 + 0.1 * pulse(f, tr, 8)), null, kick(f, hit)]} luz="vivo">
    <Tribunal f={f} balanca={false} />
    {[[640, JUIZ], [950, JUIZA], [1260, {...JUIZ, pele: '#a86b45', cabelo: '#1b1410', velho: false, barba: true}], [1570, {...JUIZA, pele: '#f0c9a2', cabelo: '#8a4b2a', penteado: 'curto', oculos: false}]].map(([x, p], i) => {
      const m = f >= tr + i * 2, sim = i < 3;
      return (<g key={i}><Pessoa f={f} x={x} y={1900} h={650} {...p} seed={i + 2} look={i < 2 ? 0.4 : -0.4} gesto={m ? (sim ? 'aponta' : 'ombros') : 'cintura'} expr={m && !sim ? 'desconfiado' : 'neutro'} /></g>);
    })}
    <rect x={180} y={1600} width={1848} height={640} fill="#6a3b20" stroke={INK} strokeWidth={10} /><rect x={140} y={1560} width={1928} height={80} rx={16} fill="#9c6236" stroke={INK} strokeWidth={10} />
    {f < tr - 2 ? <TextoPalco f={f} t="2017" x={1104} y={860} de={dz} size={190} rot={-3} cor={AMA} />
      : <TextoPalco f={f} t="3 a 1" x={1104} y={860} de={tr} size={230} rot={3} cor={AMA} />}
  </Palco>);
};

// 14 — 2026: a Procuradoria-Geral defende o título pros dois (escritório + parecer)
const s14 = (f) => {
  const pr = wt(14, 'Procuradoria-Geral') - 3, ti = wt(14, 'titulo') - 3, hit = hitDe(f, [pr, ti]);
  return (<Palco cam={[lerp(1030, 1180, smooth(ramp(f, 0, 110))), 1300 + kick(f, hit) * 10, zoomIn(f, hit, 1.15, 1.02), null, kick(f, hit) * 0.7]} luz="vivo">
    <Escritorio luz="dia" f={f} />
    <Pessoa f={f} x={900} y={1860} h={920} {...PROC} seed={7} look={f >= ti ? 0.6 : 0} boca={boca(14, f)} gesto={f >= ti ? 'aponta' : 'maos_peito'} expr={f >= ti ? 'sorriso' : 'curioso'} />
    <Folha x={1410} y={lerp(1500, 1330, easeOut(ramp(f, pr, pr + 12)))} s={0.95 * (1 + 0.1 * pulse(f, ti, 8))} rot={5 + 2 * Math.sin(f * 0.08)}>{f >= ti && <><Trofeu x={-80} y={80} h={170} s={pop(f, ti)} /><Trofeu x={80} y={80} h={170} s={pop(f, ti + 4)} /></>}</Folha>
    {f < pr - 2 ? <TextoPalco f={f} t="2026" x={1104} y={800} de={4} size={190} rot={-3} cor={AMA} />
      : f < ti - 2 ? <Placa nome="PROCURADORIA" cores={['#3a3f6b', '#e2b04a', '#e2b04a']} x={1104} y={790} f={f} de={pr} size={80} rot={2} />
        : <TextoPalco f={f} t="PROS DOIS?" x={1150} y={790} de={ti} size={96} rot={-2} cor={AMA} />}
  </Palco>);
};

// 15 — resposta: hoje, só o Sport
const s15 = (f) => {
  const va = wt(15, 'vale') - 3, se = wt(15, 'sete') - 3, sp = wt(15, 'Sport') - 3, hit = hitDe(f, [va, se, sp]);
  return (<Palco cam={[lerp(1230, 1010, smooth(ramp(f, 0, 110))), 1370 + kick(f, hit) * 10, zoomIn(f, hit, 1.18, 1.03), null, kick(f, hit) * 0.9]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={T_SPO} pulo={f >= sp ? 2 : 0.5} />
    <Pessoa f={f} x={800} y={1980} h={860} {...LEAO} seed={4} look={f >= sp ? 0 : 1} gesto={f >= sp ? 'up' : 'cintura'} expr={f >= sp ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1430} y={1980} h={840} {...RUBRO} seed={8} flip look={-1} gesto={f >= sp ? 'cabeca' : f >= va ? 'ombros' : 'cintura'} expr={f >= sp ? 'bravo' : 'preocupado'} />
    <Trofeu x={1110} y={1330 - 70 * pulse(f, sp, 10)} h={290} rot={5 * Math.sin(f * 0.12)} />
    {f >= sp - 3 && <Confete f={f} x={1000} y={300} de={sp} n={70} larg={1400} seed="s15" cores={['#d4282c', '#111111', '#f2c230', '#ffffff']} />}
    {f < sp - 2 ? (f >= va - 2 && <TextoPalco f={f} t="HOJE, VALE:" x={1104} y={790} de={va} size={110} rot={-2} cor={AMA} />)
      : <Placa nome="SÓ O SPORT" cores={SPO_C} x={1040} y={880} f={f} de={sp} size={96} rot={2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15];
