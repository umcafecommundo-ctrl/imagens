// HISTÓRIA EP. 4 (só registro interno) — a dívida do Corinthians com a comissão de Vítor Pereira (17/12/2026 19h).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Coletiva, Mesa, Vestiario,
  Escritorio, Confete, Explosao, Calendario, Rua, Ceu, Nuvem, wt, boca, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const INK = '#241726';
const COR = time('CORINTHIANS'), FLA = time('FLAMENGO'), BOT = time('BOTAFOGO');
const FIEL = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#f4f4f4', calca: '#111111', barba: true};
const FIEL2 = {pele: '#f0c9a2', cabelo: '#7a3a1f', penteado: 'longo', roupa: '#1d1b22', calca: '#f4f4f4'};
const TEC = {pele: '#f0c9a2', cabelo: '#6b4423', penteado: 'curto', roupa: '#33517a', calca: '#2b2d3a'};
const CARTOLA = {pele: '#e4b48c', cabelo: '#3a2414', penteado: 'curto', roupa: '#1d1b26', calca: '#1d1b26', oculos: true};
const JUIZA = {pele: '#8a5a3c', cabelo: '#1b1410', penteado: 'coque', roupa: '#1d1b26', calca: '#1d1b26', oculos: true};
const FOGAO = {pele: '#a86b45', cabelo: '#151010', penteado: 'curto', roupa: '#1d1b22', calca: '#f4f4f4'};
const FOGAO2 = {pele: '#e4b48c', cabelo: '#3a2414', penteado: 'longo', roupa: '#f4f4f4', calca: '#1d1b22'};
const NEUTRA = {pele: '#8a5a3c', cabelo: '#1b1410', penteado: 'longo', roupa: '#e2a02e', calca: '#2b2d3a'};
const T_COR = ['#f4f4f4', '#111111', '#f4f4f4', '#3a3a44'];
const T_BOT = ['#111111', '#f4f4f4', '#4a4a55'];
const AMA = '#ffd640', VERM = '#ff5a4a', VERDE = '#8ff0a8';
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
const Folha = ({x, y, s = 1, rot = 0, children}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-190} y={-250} width={380} height={500} rx={14} fill="#fffaf0" stroke={INK} strokeWidth={10} />
  {[-170, -120, 110, 155, 200].map((v) => <line key={v} x1={-140} y1={v} x2={140} y2={v} stroke="#b9b4a6" strokeWidth={12} strokeLinecap="round" />)}{children}</g>);


const Saco = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M-60,-150 Q-210,-20 -190,120 Q-170,200 0,200 Q170,200 190,120 Q210,-20 60,-150 z" fill="#c99a55" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
  <path d="M-60,-150 L-100,-230 Q-40,-200 0,-235 Q40,-200 100,-230 L60,-150 z" fill="#b5853f" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
  <rect x={-76} y={-166} width={152} height={34} rx={15} fill="#8a4f28" stroke={INK} strokeWidth={9} />
  <text x={0} y={85} textAnchor="middle" fontFamily="Archivo" fontSize={150} fill={INK}>R$</text></g>);
const Notas = ({f, de, x, y, n = 12}) => (<g>{Array.from({length: n}, (_, i) => {
  const t = f - de - i * 2; if (t < 0) return null; const a = i * 2.4; const r = 14 * t;
  return <g key={i} transform={`translate(${x + Math.cos(a) * r},${y + Math.sin(a) * r * 0.6 + t * t * 0.5}) rotate(${t * 9 + i * 40})`}><rect x={-62} y={-34} width={124} height={68} rx={8} fill="#6fc48a" stroke={INK} strokeWidth={8} /><circle r={18} fill="#c9f0d4" stroke={INK} strokeWidth={5} /></g>; })}</g>);
const Aviao = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M-330,-30 L-430,-190 L-330,-190 L-220,-50 z" fill="#2f6fb5" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
  <path d="M-340,0 Q-330,-80 -180,-80 H220 Q370,-70 400,10 Q360,80 220,80 H-200 Q-330,70 -340,0 z" fill="#ffffff" stroke={INK} strokeWidth={12} />
  <path d="M300,-58 Q352,-40 372,-6 H292 z" fill="#8fd0ff" stroke={INK} strokeWidth={8} />
  {[-160, -80, 0, 80, 160].map((v) => <circle key={v} cx={v} cy={-18} r={22} fill="#8fd0ff" stroke={INK} strokeWidth={8} />)}
  <path d="M60,30 L-120,230 H-20 L190,30 z" fill="#cfd8e6" stroke={INK} strokeWidth={12} strokeLinejoin="round" /></g>);
const Mala = ({x, y}) => (<g transform={`translate(${x},${y})`}><path d="M-50,-230 v-110 h100 v110" fill="none" stroke={INK} strokeWidth={18} /><rect x={-120} y={-240} width={240} height={250} rx={26} fill="#c8742a" stroke={INK} strokeWidth={12} /><path d="M-60,-240 v250 M60,-240 v250" stroke={INK} strokeWidth={10} /></g>);
const Conta = ({x, y, s = 1, f, itens}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-330,-330 H330 V330 l-55,-40 -55,40 -55,-40 -55,40 -55,-40 -55,40 -55,-40 -55,40 -55,-40 -55,40 -55,-40 -55,40 z" fill="#fffaf0" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
  {itens.map(([t, de], i) => { const k = pop(f, de); return k > 0 && <g key={t} transform={`translate(0,${-200 + i * 165}) scale(${k})`}><text x={-280} y={36} fontFamily="Archivo" fontSize={108} fill={INK}>{t}</text><path d="M215,-30 l60,60 M275,-30 l-60,60" stroke="#e2231a" strokeWidth={20} strokeLinecap="round" /></g>; })}</g>);
const Carimbo = ({x, y, f, de, t}) => { const k = pop(f, de); return k > 0 && (<g transform={`translate(${x},${y}) rotate(-12) scale(${lerp(1.8, 1, easeOut(ramp(f, de, de + 5)))})`}><rect x={-230} y={-90} width={460} height={180} rx={24} fill="#fffaf0" fillOpacity={0.9} stroke="#1fa050" strokeWidth={20} /><text y={46} textAnchor="middle" fontFamily="Archivo" fontSize={130} fill="#1fa050">{t}</text></g>); };

// linha de tabela: posição + nome + pontos
const Linha = ({x = 1104, y, pos, nome, pts, cores, f = 0, de = 0, brilho = false, s = 1}) => {
  const k = pop(f, de) * s; if (k <= 0) return null;
  return (<g transform={`translate(${x},${y}) scale(${k})`}>
    <rect x={-530} y={-88} width={1060} height={176} rx={26} fill={brilho ? '#ffe89a' : '#f6f2e6'} stroke={INK} strokeWidth={11} />
    <rect x={-530} y={-88} width={190} height={176} rx={26} fill={cores[1]} stroke={INK} strokeWidth={11} />
    <text x={-435} y={28} textAnchor="middle" fontFamily="Archivo" fontSize={80} fill={cores[0]}>{pos}</text>
    <text x={-310} y={30} fontFamily="Archivo" fontSize={84} fill={INK} textLength={nome.length > 9 ? 600 : undefined} lengthAdjust="spacingAndGlyphs">{nome}</text>
    <text x={500} y={38} textAnchor="end" fontFamily="Archivo" fontSize={110} fill={brilho ? '#c8102e' : INK}>{pts}</text>
  </g>);
};
const Corte = ({y, f, de = 0, x = 1104}) => (<line x1={x - 590} y1={y} x2={x - 590 + 1180 * easeOut(ramp(f, de, de + 10))} y2={y} stroke="#ff3b30" strokeWidth={16} strokeDasharray="46 24" />);

// 0 — capa -> o dinheiro
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_COR} /></Palco>
    <Close f={f} {...FIEL} expr={f < 14 ? 'preocupado' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['QUASE 6 MILHÕES', 'PRA *NÃO CAIR*']} y={400} size={102} stagger={0} />
  </>);
  const re = wt(0, 'rebaixado') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, re]), r = f >= re;
  return (<Palco cam={[lerp(1000, 1150, smooth(ramp(g, 0, 60))), 1320 + kick(f, hit) * 14, lerp(1.26, 1.08, easeOut(ramp(g, 0, 14))) * (1 + 0.0018 * g) * (1 + 0.1 * pulse(f, re, 8)), null, kick(f, hit)]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={T_COR} pulo={0.4} />
    <Pessoa f={f} x={860} y={1980} h={860} {...CARTOLA} seed={7} look={0.8} gesto={r ? 'cabeca' : 'aponta'} expr={r ? 'medo' : 'preocupado'} />
    <Saco x={1420} y={1760 - 320 * (1 - easeOut(ramp(g, 0, 9)))} s={1.15 + 0.04 * Math.sin(f * 0.25)} rot={4 * Math.sin(f * 0.14)} />
    <Notas f={f} de={CAPA + 9} x={1420} y={1500} />
    {!r ? <TextoPalco f={f} t="R$ 5,8 MILHÕES" x={1070} y={860} de={CAPA + 4} size={88} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="REBAIXADO?" x={1120} y={860} de={re} size={116} rot={-4} cor={VERM} />}
  </Palco>);
};

// 1 — 2022, o técnico
const s1 = (f) => {
  const vi = wt(1, 'Vitor') - 3, te = wt(1, 'tecnico') - 5, hit = hitDe(f, [3, vi]);
  if (f < te) return (<Palco cam={[lerp(1180, 1060, smooth(ramp(f, 0, 70))), 1300 + kick(f, hit) * 10, zoomIn(f, hit, 1.2, 1.02), null, kick(f, hit) * 0.7]} luz="golden">
    <Telao f={f} luz="tarde" torcida={T_COR} />
    <TelaoTexto f={f} de={2} linhas={[['2022', 330]]} y={850} cor={AMA} />
    <Pessoa f={f} x={810} y={2040} h={780} {...FIEL} seed={4} look={0.6} gesto="punho" expr="sorriso" />
    <Pessoa f={f} x={1400} y={2040} h={760} {...FIEL2} seed={9} flip look={-0.5} gesto="comemora" expr="sorriso" />
  </Palco>);
  const g = f - te;
  return (<Palco cam={[lerp(1010, 1140, smooth(ramp(g, 0, 50))), 1380 + kick(f, hit) * 10, lerp(1.28, 1.12, easeOut(ramp(g, 0, 12))) * (1 + 0.002 * g), null, kick(f, hit)]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_COR} pulo={1.5} />
    <Pessoa f={f} x={1104} y={1990} h={920} {...TEC} seed={3} look={f >= vi ? 0 : -0.8} gesto={f >= vi ? 'cintura' : 'aponta'} expr={f >= vi ? 'neutro' : 'bravo'} />
    <Placa nome="VÍTOR PEREIRA" cores={['#111111', '#ffffff', '#111111']} x={1104} y={870} f={f} de={vi} size={84} rot={-2} />
  </Palco>);
};

// 2 — a saída: mala e avião
const s2 = (f) => {
  const sa = wt(2, 'sai') - 3, so = wt(2, 'saude') - 5, sg = wt(2, 'sogra') - 3, hit = hitDe(f, [sa, sg]);
  if (f < so) return (<Palco cam={[lerp(1010, 1170, smooth(ramp(f, 0, 70))), 1290 + kick(f, hit) * 10, zoomIn(f, hit, 1.18, 1.06), null, kick(f, hit) * 0.7]} luz="vivo">
    <Rua luz="tarde" f={f} />
    <Pessoa f={f} x={1000 + f * 1.6} y={1830} h={900} {...TEC} seed={3} look={0.8} walk={f < 40 ? 0.6 : 0} gesto="segura" expr={f >= sa ? 'preocupado' : 'neutro'} />
    <Mala x={1330 + f * 1.6} y={1830} />
    {f >= sa - 1 && <TextoPalco f={f} t="SAIU" x={1120} y={800} de={sa} size={180} rot={-3} cor={AMA} />}
  </Palco>);
  const g = f - so;
  return (<Palco cam={[1104, 1150 + kick(f, hit) * 8, lerp(1.16, 1.0, easeOut(ramp(g, 0, 14))) * (1 + 0.002 * g), null, kick(f, hit) * 0.6]} luz="vivo">
    <Ceu luz="dia" f={f} />
    <Nuvem x={700 - g * 4} y={1500} s={1.5} /><Nuvem x={1650 - g * 5} y={760} s={1.1} /><Nuvem x={1500 - g * 7} y={1750} s={1.9} /><Nuvem x={1900 - g * 6} y={1300} s={1.2} />
    <Aviao x={lerp(1010, 1190, smooth(ramp(g, 0, 70)))} y={1290 + 18 * Math.sin(f * 0.12)} s={1.1} rot={-7} />
    <TextoPalco f={f} t="SAÚDE DA SOGRA" x={1104} y={820} de={sg} size={88} rot={-2} cor={AMA} />
  </Palco>);
};

// 3 — anunciado pelo Flamengo
const s3 = (f) => {
  const de_ = wt(3, 'dezembro') - 3, an = wt(3, 'ele') - 3, fl = wt(3, 'Flamengo') - 3, hit = hitDe(f, [de_, fl]), k = f >= fl;
  if (f < an) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.003 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="noite" torcida={T_COR} /></Palco>
    <Close f={f} {...FIEL2} expr={f >= de_ ? 'curioso' : 'desconfiado'} look={f >= de_ ? 0.8 : -0.6} s={0.9 * (1 + 0.002 * f) * (1 + 0.08 * pulse(f, de_, 8))} />
    {f >= de_ - 1 && <Texto f={f} linhas={['*DEZEMBRO*', 'DE 2022']} y={400} size={118} de={de_} stagger={0} />}
  </>);
  const g = f - an;
  return (<Palco cam={[lerp(1180, 1090, smooth(ramp(g, 0, 50))), 1340 + kick(f, hit) * 14, lerp(1.24, 1.08, easeOut(ramp(g, 0, 12))) * (1 + 0.002 * g) * (1 + 0.1 * pulse(f, fl, 8)), null, kick(f, hit)]} luz="vivo">
    <Coletiva cores={['#c8102e', '#111111']} />
    <Pessoa f={f} x={1104} y={1960} h={920} {...TEC} roupa={k ? '#c8102e' : TEC.roupa} seed={3} look={k ? 0 : -0.5} gesto={k ? 'up' : 'maos_peito'} expr={k ? 'sorriso' : 'neutro'} />
    <Mesa y={1720} />
    {k && <Placa nome="FLAMENGO" cores={FLA.cores} x={1104} y={840} f={f} de={fl} size={116} rot={-3} />}
  </Palco>);
};

// 4 — "fui enganado" x "não houve mentira"
const s4 = (f) => {
  const en = wt(4, 'enganado') - 6, el = wt(4, 'Ele') - 4, me = wt(4, 'nao') - 3;
  if (f < el) return (<Palco cam={[lerp(1030, 1140, smooth(ramp(f, 0, 70))), 1340 + kick(f, en) * 12, zoomIn(f, en, 1.2, 1.08), null, kick(f, en)]} luz="vivo">
    <Coletiva cores={['#3a3a44', '#ffffff']} />
    <Pessoa f={f} x={1104} y={1960} h={920} {...CARTOLA} seed={7} look={f >= en ? 0 : -0.5} boca={boca(4, f)} gesto={f >= en ? 'punho' : 'cintura'} expr={f >= en ? 'bravo' : 'desconfiado'} />
    <Mesa y={1720} />
    {f < en - 2 ? <Placa nome="PRESIDENTE" cores={['#111111', '#ffffff', '#111111']} x={1104} y={840} f={f} de={2} size={88} rot={-2} /> : <TextoPalco f={f} t='"FUI ENGANADO"' x={1104} y={840} de={en} size={88} rot={2} cor={VERM} />}
  </Palco>);
  const g = f - el;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.003 * g)]} luz="vivo" desfoque={14}><Estadio f={f} luz="dia" torcida={['#c8102e', '#111111', '#ffffff']} /></Palco>
    <Close f={f} {...TEC} expr={f >= me ? 'neutro' : 'preocupado'} look={f >= me ? 0 : -0.7} boca={f >= me ? boca(4, f) : 0} s={0.9 * (1 + 0.002 * g) * (1 + 0.08 * pulse(f, me, 8))} />
    {f >= me - 1 && <Texto f={f} linhas={['"NÃO HOUVE', '*MENTIRA*"']} y={400} size={116} de={me} stagger={0} />}
  </>);
};

// 5 — cinco profissionais e a conta
const s5 = (f) => {
  const ci = wt(5, 'Cinco') - 3, co = wt(5, 'cobraram') - 5, fe = wt(5, 'ferias') - 3, de_ = wt(5, 'decimo') - 3, fg = wt(5, 'FGTS') - 3, hit = hitDe(f, [ci, fe, de_, fg]);
  if (f < ci - 4) return (<Palco cam={[lerp(1180, 1080, smooth(ramp(f, 0, 40))), 1330, zoomIn(f, 3, 1.2, 1.08)]} luz="vivo">
    <Escritorio luz="dia" f={f} />
    <Folha x={1430} y={1330 - 300 * (1 - easeOut(ramp(f, 0, 12)))} s={1.1} rot={6 + 3 * Math.sin(f * 0.2)}><text x={0} y={30} textAnchor="middle" fontFamily="Archivo" fontSize={170} fill="#c8102e">R$</text></Folha>
    <Pessoa f={f} x={860} y={1880} h={930} {...CARTOLA} seed={7} look={0.8} gesto="cabeca" expr="choque" />
  </Palco>);
  if (f < co) { const g = f - ci + 4; const G = [[690, '#f0c9a2', '#6b4423'], [895, '#c98d62', '#1b1410'], [1104, '#e4b48c', '#8f8f98'], [1313, '#a86b45', '#151010'], [1518, '#f0c9a2', '#3a2414']];
    return (<Palco cam={[lerp(1070, 1138, smooth(ramp(g, 0, 60))), 1380 + kick(f, hit) * 12, lerp(1.04, 0.95, easeOut(ramp(g, 0, 12))) * (1 + 0.0012 * g), null, kick(f, hit)]} luz="vivo">
      <Estadio f={f} luz="tarde" torcida={['#8a93a8', '#f4f4f4', '#5b6378']} pulo={0.2} />
      {G.map(([x, pele, cabelo], i) => <g key={i} transform={`translate(0,${(1 - easeOut(ramp(g, i * 3, i * 3 + 8))) * 500})`}><Pessoa f={f} x={x} y={i % 2 ? 1930 : 2010} h={720} pele={pele} cabelo={cabelo} penteado="curto" roupa={i % 2 ? '#33517a' : '#2f7a6a'} calca="#2b2d3a" barba={i === 1} oculos={i === 3} seed={i + 2} look={0} gesto={['cintura', 'maos_peito', 'punho', 'cintura', 'ombros'][i]} expr={['desconfiado', 'bravo', 'bravo', 'desconfiado', 'preocupado'][i]} /></g>)}
      <TextoPalco f={f} t="5 DA COMISSÃO" x={1104} y={890} de={ci} size={96} rot={-2} cor={AMA} />
    </Palco>); }
  const g = f - co;
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1290 + kick(f, hit) * 12, lerp(1.12, 1.0, easeOut(ramp(g, 0, 12))) * (1 + 0.0014 * g) * (1 + 0.07 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="vivo">
    <Escritorio luz="noite" f={f} />
    <Conta x={1104} y={1130} s={1.15} f={f} itens={[['FÉRIAS', fe], ['13º', de_], ['FGTS', fg]]} />
    <Pessoa f={f} x={1104} y={2260} h={740} {...CARTOLA} seed={7} look={0} gesto={f >= fg ? 'cabeca' : 'maos_peito'} expr={f >= fg ? 'choque' : 'preocupado'} />
  </Palco>);
};

// 6 — Fifa: prazo 31/12
const s6 = (f) => {
  const fi = wt(6, 'Fifa') - 3, tr = wt(6, 'trinta') - 4, hit = hitDe(f, [fi, tr]);
  if (f < tr) return (<Palco cam={[lerp(1170, 1070, smooth(ramp(f, 0, 70))), 1290 + kick(f, hit) * 12, zoomIn(f, hit, 1.2, 1.06), null, kick(f, hit)]} luz="vivo">
    <Tribunal f={f} balanca={false} />
    <Pessoa f={f} x={1104} y={1940} h={900} {...JUIZA} seed={3} look={f >= fi ? 0 : -0.5} gesto="aponta" expr={f >= fi ? 'bravo' : 'desconfiado'} />
    <Bancada y={1580} />
    <Martelo x={1440} y={1480 - 160 * Math.abs(Math.sin(f * 0.14))} rot={-25 * Math.abs(Math.sin(f * 0.14))} s={0.75} />
    {f >= fi - 1 && <TextoPalco f={f} t="NA FIFA" x={1104} y={850} de={fi} size={130} rot={-3} cor={AMA} />}
  </Palco>);
  const g = f - tr;
  return (<Palco cam={[1104, 1270 + kick(f, hit) * 14, lerp(1.24, 1.06, easeOut(ramp(g, 0, 10))) * (1 + 0.003 * g), null, kick(f, hit) * 1.3]} luz="vivo">
    <Escritorio luz="noite" f={f} />
    <Calendario x={1104} y={1040} dia="31" mes="DEZ 2026" s={1.6 * pop(f, tr)} />
    <Pessoa f={f} x={1104} y={2160} h={820} {...CARTOLA} seed={7} look={0} gesto="cabeca" expr="medo" />
  </Palco>);
};

// 7 — menos 6, campeonato acabado
const s7 = (f) => {
  const se = wt(7, 'seis') - 6, nu = wt(7, 'num') - 3, ac = wt(7, 'acabado') - 3, hit = hitDe(f, [se, ac]);
  if (f < nu) return (<Palco cam={[1104 + 18 * Math.sin(f * 0.06), 1250 + kick(f, hit) * 18, lerp(1.1, 0.98, easeOut(ramp(f, 0, 12))) * (1 + 0.002 * f) * (1 + 0.09 * pulse(f, se, 8)), null, kick(f, hit) * 1.4]} luz="dusk">
    <Telao f={f} luz="noite" torcida={T_COR} />
    {f >= se ? <TelaoTexto f={f} de={se} linhas={[['-6', 430]]} y={860} cor={VERM} /> : <TelaoTexto f={f} de={-10} linhas={[['SEM PAGAR', 150]]} y={850} cor={AMA} />}
    <Pessoa f={f} x={850} y={2050} h={770} {...FIEL} seed={4} look={0.5} gesto={f >= se ? 'cabeca' : 'cintura'} expr={f >= se ? 'choque' : 'preocupado'} />
    <Pessoa f={f} x={1370} y={2050} h={750} {...FIEL2} seed={9} flip look={-0.5} gesto={f >= se ? 'ombros' : 'maos_peito'} expr={f >= se ? 'medo' : 'curioso'} />
  </Palco>);
  const g = f - nu;
  return (<Palco cam={[lerp(960, 1220, smooth(ramp(g, 0, 70))), 1400 + kick(f, hit) * 10, lerp(1.2, 1.06, easeOut(ramp(g, 0, 12))) * (1 + 0.0016 * g), null, kick(f, hit)]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={['#8a93a8', '#9aa3b6', '#8a93a8']} pulo={0} />
    <Pessoa f={f} x={1330 - g * 1.5} y={1960} h={820} pele="#a86b45" cabelo="#8f8f98" penteado="curto" roupa="#2f7a6a" calca="#2b2d3a" bone="#2f6fb5" seed={5} flip look={-0.5} gesto="segura" expr="curioso" />
    <g transform={`translate(${1090 - g * 1.5},1960) rotate(${-10 + 8 * Math.sin(f * 0.25)})`}><line x1={0} y1={0} x2={70} y2={-560} stroke={INK} strokeWidth={34} strokeLinecap="round" /><line x1={0} y1={0} x2={70} y2={-560} stroke="#c8742a" strokeWidth={18} strokeLinecap="round" /><path d="M-70,-40 h140 l40,110 h-220 z" fill="#f4d27a" stroke={INK} strokeWidth={10} strokeLinejoin="round" /></g>
    {f >= ac - 1 && <TextoPalco f={f} t="JÁ TINHA ACABADO" x={1120} y={870} de={ac} size={86} rot={-2} cor={AMA} />}
  </Palco>);
};

// 8 — 12º com 47
const s8 = (f) => {
  const co = wt(8, 'Corinthians') - 6, ds = wt(8, 'decimo') - 3, qs = wt(8, 'quarenta') - 3, hit = hitDe(f, [co, ds, qs]);
  if (f < co) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.004 * f)]} luz="vivo" desfoque={14}><Escritorio luz="dia" f={f} /></Palco>
    <Close f={f} {...NEUTRA} expr={f > 12 ? 'curioso' : 'neutro'} look={f > 12 ? 0 : 0.8} s={0.9 * (1 + 0.003 * f)} />
    <Texto f={f} linhas={['FAZ A', '*CONTA*']} y={400} size={130} de={4} stagger={0} />
  </>);
  const g = f - co;
  return (<Palco cam={[1104 + 22 * Math.sin(g * 0.05), 1290 + kick(f, hit) * 12, lerp(1.06, 1.0, easeOut(ramp(g, 0, 12))) * (1 + 0.0016 * g) * (1 + 0.07 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="vivo">
    <ContaBg />
    {f < ds - 1 ? <Placa nome="CORINTHIANS" cores={['#111111', '#ffffff', '#111111']} x={1104} y={1040} f={f} de={co} size={92} rot={-2} />
      : <Linha y={1060} pos="12º" nome="CORINTHIANS" pts="47" cores={['#ffffff', '#111111']} f={f} de={ds} brilho={f >= qs} />}
    <Pessoa f={f} x={820} y={2110} h={800} {...FIEL} seed={4} look={0.4} gesto={f >= qs ? 'comemora' : 'cintura'} expr={f >= qs ? 'sorriso' : 'neutro'} />
    <Pessoa f={f} x={1390} y={2110} h={780} {...FIEL2} seed={9} flip look={-0.4} gesto={f >= qs ? 'punho' : 'maos_peito'} expr={f >= qs ? 'sorriso' : 'curioso'} />
  </Palco>);
};

// 9 — 41, 17º, Série B
const s9 = (f) => {
  const qu = wt(9, 'quarenta') - 4, st = wt(9, 'Decimo') - 3, se = wt(9, 'Serie') - 3, hit = hitDe(f, [qu, st, se]), t = smooth(ramp(f, st - 2, st + 12));
  if (f >= se) { const g = f - se; return (<>
    <Palco cam={[1104, 1250, 1.12 * (1 + 0.003 * g)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={T_COR} /></Palco>
    <Close f={f} {...FIEL} expr={g < 5 ? 'medo' : 'choque'} look={0} s={0.9 * lerp(1.15, 1, easeOut(ramp(g, 0, 8))) * (1 + 0.002 * g)} />
    <Texto f={f} linhas={['*SÉRIE* *B*']} y={430} size={170} de={se} stagger={0} />
  </>); }
  return (<Palco cam={[1104 + 18 * Math.sin(f * 0.06), 1270 + kick(f, hit) * 14, lerp(1.0, 1.06, smooth(ramp(f, 0, se))) * (1 + 0.07 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="vivo">
    <ContaBg />
    <Corte y={1130} f={f} de={0} />
    <Linha y={lerp(1250, 1010, t)} pos={t > 0.5 ? '16º' : '17º'} nome="? ? ?" pts="?" cores={['#ffffff', '#6a6f85']} f={f} de={-10} />
    <Linha y={lerp(1010, 1250, t)} pos={t > 0.5 ? '17º' : f >= qu ? '?' : '12º'} nome="CORINTHIANS" pts={f >= qu ? '41' : '47'} cores={['#ffffff', '#111111']} f={f} de={-10} brilho={f >= qu} />
    <Pessoa f={f} x={1104} y={2200} h={740} {...FIEL} seed={4} look={0} gesto={t > 0.5 ? 'cabeca' : 'maos_peito'} expr={t > 0.5 ? 'medo' : f >= qu ? 'preocupado' : 'curioso'} />
  </Palco>);
};

// silhueta do time misterioso
const Vulto = ({f, x = 1104, y = 2000, h = 900}) => (<g style={{filter: 'brightness(0)'}} opacity={0.94}><Atleta f={f} time={BOT} x={x} y={y} h={h} seed={3} gesto="cintura" expr="neutro" look={0} /></g>);

// 10 — o time misterioso
const s10 = (f) => {
  const vo = wt(10, 'voltar') - 3, ad = wt(10, 'Adivinha') - 3, hit = hitDe(f, [vo, ad]);
  if (f < ad) return (<Palco cam={[lerp(1040, 1140, smooth(ramp(f, 0, 70))), 1370 + kick(f, hit) * 10, zoomIn(f, hit, 1.22, 1.1), null, kick(f, hit)]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={['#8a93a8', '#5b6378', '#b9c0d0']} pulo={0.5} />
    <Vulto f={f} y={lerp(2120, 1990, smooth(ramp(f, vo, vo + 10)))} />
    <text x={1104} y={1740} textAnchor="middle" fontFamily="Archivo" fontSize={230} fill={AMA} stroke={INK} strokeWidth={10}>?</text>
    {f >= vo - 1 && <TextoPalco f={f} t="VOLTARIA!" x={1104} y={860} de={vo} size={130} rot={-2} cor={VERDE} />}
  </Palco>);
  const g = f - ad;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.004 * g)]} luz="vivo" desfoque={14}><Vestiario cores={['#5b6378', '#b9c0d0']} /></Palco>
    <Close f={f} {...NEUTRA} expr={g < 8 ? 'desconfiado' : 'curioso'} look={g < 10 ? -0.8 : 0.8} s={0.92 * (1 + 0.003 * g)} />
    <Texto f={f} linhas={['ADIVINHA', '*QUEM?*']} y={400} size={124} de={ad} stagger={0} />
  </>);
};

// 11 — pagou
const s11 = (f) => {
  const pa = wt(11, 'pagou') - 3, di = wt(11, 'disse') - 4, ri = wt(11, 'risco') - 8, hit = hitDe(f, [pa, ri]);
  if (f < di) return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 70))), 1330 + kick(f, hit) * 14, zoomIn(f, hit, 1.12, 1.0), null, kick(f, hit)]} luz="vivo">
    <Escritorio luz="dia" f={f} />
    <Pessoa f={f} x={800} y={1880} h={920} {...CARTOLA} seed={7} look={0.8} gesto={f >= pa ? 'punho' : 'aponta'} expr={f >= pa ? 'sorriso' : 'preocupado'} />
    <Folha x={1380} y={1380} s={1.05} rot={4}><text x={0} y={-20} textAnchor="middle" fontFamily="Archivo" fontSize={150} fill={INK}>R$</text></Folha>
    <Carimbo x={1370} y={1430} f={f} de={pa} t="PAGO" />
    {f >= pa - 1 && <TextoPalco f={f} t="R$ 5,8 MILHÕES" x={1104} y={830} de={pa} size={92} rot={-2} cor={AMA} />}
  </Palco>);
  const g = f - di;
  return (<Palco cam={[1104 + 30 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 10, lerp(1.22, 1.06, easeOut(ramp(g, 0, 12))) * (1 + 0.002 * g), null, kick(f, hit)]} luz="vivo">
    <Estadio f={f} luz="tarde" torcida={T_COR} pulo={2} />
    <Pessoa f={f} x={800} y={1990 - Math.abs(Math.sin(f * 0.28)) * 45} h={830} {...FIEL} seed={4} look={0.5} gesto="comemora" expr="sorriso" />
    <Pessoa f={f} x={1400} y={1990 - Math.abs(Math.sin(f * 0.25 + 1)) * 45} h={810} {...FIEL2} seed={9} flip look={-0.5} gesto="up" expr="sorriso" />
    {f >= ri - 1 && <TextoPalco f={f} t='"SEM RISCO"' x={1104} y={870} de={ri} size={110} rot={-3} cor={VERDE} />}
  </Palco>);
};

// 12 — revelação
const s12 = (f) => {
  const bo = wt(12, 'Botafogo') - 3, r = f >= bo, g = f - bo;
  return (<Palco cam={[1104, 1370 + kick(f, bo) * 18, (r ? lerp(1.3, 1.12, easeOut(ramp(g, 0, 10))) * (1 + 0.003 * g) : lerp(1.05, 1.25, smooth(ramp(f, 0, bo)))), null, kick(f, bo) * 1.6]} luz={r ? 'vivo' : 'dusk'}>
    <Estadio f={f} luz="noite" torcida={r ? T_BOT : ['#5b6378', '#3a3f52']} pulo={r ? 1.2 : 0.2} />
    {r && <Explosao f={f} x={1104} y={1500} de={bo} r={520} />}
    {r ? <Atleta f={f} time={BOT} num="7" x={1104} y={2000} h={900} seed={3} gesto={g < 10 ? 'cintura' : 'ombros'} expr={g < 8 ? 'neutro' : 'choque'} look={0} pele="#a86b45" cabelo="#151010" />
      : <><Vulto f={f} /><text x={1104} y={1750} textAnchor="middle" fontFamily="Archivo" fontSize={230} fill={AMA} stroke={INK} strokeWidth={10}>?</text></>}
    {r && <Placa nome="BOTAFOGO" cores={BOT.cores} x={1104} y={870} f={f} de={bo} size={118} rot={-3} />}
  </Palco>);
};

// 13 — segue na Série B
const s13 = (f) => {
  const qu = wt(13, 'quarenta') - 3, se = wt(13, 'Serie') - 3, hit = hitDe(f, [qu, se]), sg = wt(13, 'segue') - 5;
  if (f < sg) return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1280 + kick(f, hit) * 12, lerp(1.06, 1.0, easeOut(ramp(f, 0, 12))) * (1 + 0.0016 * f) * (1 + 0.07 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_BOT} pulo={0.2} />
    <Corte y={930} f={f} de={0} />
    <Linha y={1070} pos="17º" nome="BOTAFOGO" pts="43" cores={['#ffffff', '#111111']} f={f} de={-4} brilho={f >= qu} />
    <Pessoa f={f} x={820} y={2110} h={800} {...FOGAO} seed={8} look={0.4} gesto={f >= qu ? 'cabeca' : 'cintura'} expr={f >= qu ? 'preocupado' : 'neutro'} />
    <Pessoa f={f} x={1390} y={2110} h={780} {...FOGAO2} seed={6} flip look={-0.4} gesto={f >= qu ? 'ombros' : 'maos_peito'} expr={f >= qu ? 'medo' : 'curioso'} />
  </Palco>);
  const g = f - sg;
  return (<Palco cam={[lerp(1180, 1080, smooth(ramp(g, 0, 60))), 1340 + kick(f, hit) * 14, lerp(1.22, 1.06, easeOut(ramp(g, 0, 12))) * (1 + 0.002 * g) * (1 + 0.08 * pulse(f, se, 8)), null, kick(f, hit)]} luz="vivo">
    <Vestiario cores={['#111111', '#ffffff']} />
    <Atleta f={f} time={BOT} num="9" x={820} y={1930} h={850} seed={2} gesto="cabeca" expr="preocupado" look={0.3} pele="#c98d62" cabelo="#1b1410" />
    <Atleta f={f} time={BOT} num="4" x={1390} y={1930} h={850} seed={6} flip gesto="ombros" expr="medo" look={-0.4} pele="#f0c9a2" cabelo="#6b4423" />
    {f >= se - 1 && <TextoPalco f={f} t="SÉRIE B" x={1104} y={840} de={se} size={170} rot={-3} cor={VERM} />}
  </Palco>);
};

// 14 — a pergunta
const s14 = (f) => {
  const po = wt(14, 'ponto') - 3, ju = wt(14, 'justo') - 5, hit = hitDe(f, [po, ju]);
  return (<Palco cam={[lerp(1180, 1080, smooth(ramp(f, 0, 70))), 1300 + kick(f, hit) * 10, zoomIn(f, hit, 1.16, 1.04), null, kick(f, hit)]} luz="vivo">
    <Tribunal f={f} balanca={false} />
    <Balanca x={1104} y={1060} s={1.25} f={f * 1.6} />
    <Pessoa f={f} x={740} y={2000} h={720} {...FIEL} seed={4} look={0.8} gesto={f >= ju ? 'ombros' : 'cintura'} expr={f >= ju ? 'curioso' : 'neutro'} />
    <Pessoa f={f} x={1468} y={2000} h={720} {...FOGAO} seed={8} flip look={-0.8} gesto={f >= ju ? 'aponta' : 'maos_peito'} expr={f >= ju ? 'bravo' : 'desconfiado'} />
    {f >= po - 1 && f < ju - 1 && <TextoPalco f={f} t="DÍVIDA = -6?" x={1104} y={830} de={po} size={110} rot={-2} cor={AMA} />}
    {f >= ju - 1 && <TextoPalco f={f} t="É JUSTO?" x={1104} y={830} de={ju} size={150} rot={2} cor={AMA} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14];
