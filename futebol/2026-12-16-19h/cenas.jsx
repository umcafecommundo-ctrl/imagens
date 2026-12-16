// HISTÓRIA EP. 3 (só registro interno) — Caso Héverton, Portuguesa 2013 (16/12/2026 19h).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Coletiva, Mesa, Vestiario,
  Sala, Escritorio, Confete, Explosao, Calendario, Rua, Celular, wt, boca, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const INK = '#241726';
const LUS = time('PORTUGUESA'), GRE = time('GRÊMIO'), FLA = time('FLAMENGO'), FLU = time('FLUMINENSE');
const LUSO = {pele: '#e4b48c', cabelo: '#3a2414', penteado: 'curto', roupa: '#c8102e', calca: '#1a7a45', barba: true};
const LUSA2 = {pele: '#f0c9a2', cabelo: '#7a3a1f', penteado: 'longo', roupa: '#1a7a45', calca: '#c8102e'};
const TRI = {pele: '#f0c9a2', cabelo: '#6b4423', penteado: 'curto', roupa: '#7a1f3d', calca: '#1f7a4a'};
const RUBRO = {pele: '#a86b45', cabelo: '#1b1410', penteado: 'curto', roupa: '#c8102e', calca: '#111111'};
const JUIZA = {pele: '#8a5a3c', cabelo: '#1b1410', penteado: 'coque', roupa: '#1d1b26', calca: '#1d1b26', oculos: true};
const CARTOLA = {pele: '#e4b48c', cabelo: '#8f8f98', penteado: 'curto', roupa: '#2e3a52', calca: '#2e3a52', oculos: true};
const PROMOTORA = {pele: '#f0c9a2', cabelo: '#3a2414', penteado: 'curto', roupa: '#3a3f6b', calca: '#2b2d3a', oculos: true};
const HEV = {pele: '#8a5a3c', cabelo: '#151010'};
const T_LUS = ['#c8102e', '#1a7a45', '#ffffff', '#c8102e'];
const T_FLU = ['#7a1f3d', '#1f7a4a', '#ffffff'];
const AMA = '#ffd640', VERM = '#ff5a4a';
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

// linha de tabela: nome + pontos, com fundo nas cores do time
const Linha = ({x = 1104, y, nome, pts, cores, f = 0, de = 0, dim = false, brilho = false}) => {
  const k = pop(f, de); if (k <= 0) return null;
  return (<g transform={`translate(${x},${y}) scale(${k})`} opacity={dim ? 0.55 : 1}>
    <rect x={-510} y={-82} width={1020} height={164} rx={26} fill={brilho ? '#ffe89a' : '#f6f2e6'} stroke={INK} strokeWidth={11} />
    <rect x={-510} y={-82} width={150} height={164} rx={26} fill={cores[0]} stroke={INK} strokeWidth={11} /><rect x={-440} y={-76} width={66} height={152} fill={cores[1]} />
    <text x={-335} y={30} fontFamily="Archivo" fontSize={84} fill={INK} textLength={nome.length > 9 ? 590 : undefined} lengthAdjust="spacingAndGlyphs">{nome}</text>
    <text x={475} y={36} textAnchor="end" fontFamily="Archivo" fontSize={108} fill={brilho ? '#c8102e' : INK}>{pts}</text>
  </g>);
};
const Corte = ({y, f, de = 0, x = 1104}) => (<g><line x1={x - 580} y1={y} x2={x - 580 + 1160 * easeOut(ramp(f, de, de + 10))} y2={y} stroke="#ff3b30" strokeWidth={16} strokeDasharray="46 24" /></g>);

// 0 — capa (close do torcedor da Lusa) -> Héverton entra correndo
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_LUS} /></Palco>
    <Close f={f} {...LUSO} expr={f < 14 ? 'preocupado' : 'choque'} look={f < 18 ? 0 : -0.6} s={0.92} />
    <Texto f={f} linhas={['ELE ENTROU...', 'E O TIME *CAIU*']} y={400} size={104} stagger={0} />
  </>);
  const re = wt(0, 'rebaixada') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, re]), ca = f >= re;
  return (<Palco cam={[lerp(980, 1130, smooth(ramp(g, 0, 30))), 1330 + kick(f, hit) * 14, lerp(1.28, 1.12, easeOut(ramp(g, 0, 14))) * (1 + 0.002 * g) * (1 + 0.1 * pulse(f, re, 8)), null, kick(f, hit)]} luz="vivo">
    <Estadio f={f} luz="tarde" torcida={T_LUS} pulo={ca ? 0.2 : 1.5} />
    <Atleta f={f} time={LUS} x={lerp(700, 1130, smooth(ramp(g, 0, 26)))} y={1990 - (ca ? 0 : Math.abs(Math.sin(f * 0.5)) * 30)} h={880} seed={3} run={!ca} gesto={ca ? 'cabeca' : null} expr={ca ? 'choque' : 'bravo'} look={ca ? 0 : 0.6} {...HEV} />
    {!ca ? <TextoPalco f={f} t="32 DO 2º TEMPO" x={1104} y={860} de={CAPA} size={92} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="REBAIXADA!" x={1130} y={860} de={re} size={106} rot={-4} cor={VERM} />}
  </Palco>);
};

// 1 — última rodada: Portuguesa x Grêmio
const s1 = (f) => {
  const tz = wt(1, 'treze') - 3, po = wt(1, 'Portuguesa') - 3, gr = wt(1, 'Gremio') - 3, hit = hitDe(f, [tz, po, gr]);
  if (f < po - 4) return (<Palco cam={[lerp(1000, 1180, smooth(ramp(f, 0, 60))), 1300 + kick(f, hit) * 10, zoomIn(f, hit, 1.2, 1.02), null, kick(f, hit) * 0.7]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={T_LUS} pulo={2} />
    <Calendario x={1104} y={1030} dia="8" mes="DEZ 2013" s={1.35 * pop(f, 2)} />
    <Pessoa f={f} x={740} y={1990} h={780} {...LUSO} seed={4} look={1} gesto="punho" expr="preocupado" />
    <Pessoa f={f} x={1480} y={1990} h={760} {...LUSA2} seed={9} flip look={-1} gesto="comemora" expr="sorriso" />
  </Palco>);
  const g = f - po + 4;
  return (<Palco cam={[lerp(1010, 1200, smooth(ramp(g, 0, 40))), 1360 + kick(f, hit) * 10, lerp(1.24, 1.08, easeOut(ramp(g, 0, 12))) * (1 + 0.002 * g), null, kick(f, hit)]} luz="vivo">
    <Estadio f={f} luz="tarde" torcida={['#c8102e', '#1a7a45', '#1e6fbf', '#111111', '#ffffff']} pulo={2} />
    <Atleta f={f} time={LUS} num="10" x={810} y={1990} h={860} seed={3} look={0.7} gesto="cintura" expr="bravo" pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={GRE} num="9" x={1410} y={1990} h={870} seed={7} flip look={-0.7} gesto={f >= gr ? 'punho' : 'cintura'} expr="desconfiado" pele="#a86b45" cabelo="#151010" />
    {f < gr - 2 ? <Placa nome="PORTUGUESA" cores={LUS.cores} x={1030} y={860} f={f} de={po} size={84} rot={-2} />
      : <Placa nome="GRÊMIO" cores={GRE.cores} x={1170} y={860} f={f} de={gr} size={110} rot={2} />}
  </Palco>);
};

// 2 — 0x0 no telão -> 48 pontos, festa
const s2 = (f) => {
  const lu = wt(2, 'Lusa') - 4, oi = wt(2, 'quarenta') - 3, sa = wt(2, 'salva') - 3, hit = hitDe(f, [lu, oi, sa]);
  if (f < lu) return (<Palco cam={[1104 + 20 * Math.sin(f * 0.08), 1230 + kick(f, 2) * 10, 1.0 * (1 + 0.004 * f), null, kick(f, 2) * 0.6]} luz="vivo">
    <Telao f={f} luz="tarde" torcida={T_LUS} />
    <TelaoTexto f={f} de={-12} linhas={[['0 x 0', 260]]} y={850} cor={AMA} />
    <Pessoa f={f} x={1104} y={2060} h={760} {...LUSO} seed={4} look={0} gesto="cabeca" expr="preocupado" />
  </Palco>);
  const g = f - lu;
  return (<Palco cam={[1104 + 40 * Math.sin(g * 0.05), 1340 + kick(f, hit) * 10, lerp(1.22, 1.05, easeOut(ramp(g, 0, 12))) * (1 + 0.0018 * g) * (1 + 0.09 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="vivo">
    <Estadio f={f} luz="tarde" torcida={T_LUS} pulo={2} />
    <Atleta f={f} time={LUS} num="5" x={760} y={1980 - Math.abs(Math.sin(f * 0.28)) * 50} h={800} seed={2} gesto="comemora" expr="sorriso" look={1} pele="#f0c9a2" cabelo="#6b4423" />
    <Atleta f={f} time={LUS} x={1450} y={1980 - Math.abs(Math.sin(f * 0.25 + 1)) * 50} h={800} seed={5} flip gesto="up" expr="sorriso" look={-1} {...HEV} />
    <Atleta f={f} time={LUS} num="10" x={1104} y={2040} h={850} seed={8} gesto={f >= sa ? 'up' : 'punho'} expr="sorriso" look={0} pele="#e4b48c" cabelo="#3a2414" />
    {f >= sa && <Confete f={f} x={1104} y={300} de={sa} n={80} larg={1500} seed="s2" cores={['#c8102e', '#1a7a45', '#ffffff']} />}
    {f < sa - 2 ? (f >= oi - 2 && <TextoPalco f={f} t="48 PONTOS" x={1104} y={840} de={oi} size={130} rot={-3} cor={AMA} />)
      : <TextoPalco f={f} t="SALVA!" x={1104} y={840} de={sa} size={190} rot={3} cor="#8ff0a8" />}
  </Palco>);
};

// 3 — Héverton não podia jogar (beira do campo / banco)
const s3 = (f) => {
  const he = wt(3, 'Heverton') - 3, na = wt(3, 'nao') - 2, jo = wt(3, 'jogar') - 3, hit = hitDe(f, [he, na]);
  return (<Palco cam={[lerp(1040, 1140, smooth(ramp(f, 0, 70))), 1400 + kick(f, hit) * 12, zoomIn(f, hit, 1.2, 1.12), null, kick(f, hit)]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={T_LUS} pulo={0.5} />
    <rect x={380} y={1330} width={1448} height={330} rx={50} fill="#9fc6dd" opacity={0.55} stroke={INK} strokeWidth={10} /><rect x={430} y={1560} width={1348} height={60} rx={12} fill="#e8eef2" stroke={INK} strokeWidth={9} />
    <Atleta f={f} time={LUS} x={1104} y={2010} h={930} seed={3} gesto={f >= na ? 'ombros' : 'punho'} expr={f >= jo ? 'choque' : f >= na ? 'preocupado' : 'neutro'} look={f >= na ? 0 : -0.8} {...HEV} />
    {f >= na && <g transform={`translate(1390,1290) rotate(12) scale(${pop(f, na)})`}><rect x={-75} y={-105} width={150} height={210} rx={14} fill="#e2231a" stroke={INK} strokeWidth={10} /></g>}
    {f < na - 2 ? (f >= he - 2 && <Placa nome="HÉVERTON" cores={LUS.cores} x={1090} y={880} f={f} de={he} size={108} rot={-2} />)
      : <TextoPalco f={f} t="NÃO PODIA!" x={1120} y={880} de={na} size={116} rot={-4} cor={VERM} />}
  </Palco>);
};

// 4 — a suspensão: 2 jogos, só 1 cumprido (tribunal, folha)
const s4 = (f) => {
  const ds = wt(4, 'dois', 1) - 3, cu = wt(4, 'cumprido') - 3, hit = hitDe(f, [ds, cu]);
  const cart = (x, ok) => (<g transform={`translate(${x},1330) scale(${pop(f, ds + (x > 1104 ? 5 : 0))})`}>
    <rect x={-190} y={-230} width={380} height={460} rx={26} fill="#fffaf0" stroke={INK} strokeWidth={12} /><rect x={-190} y={-230} width={380} height={110} rx={26} fill="#1d1b26" stroke={INK} strokeWidth={12} />
    <text x={0} y={-150} textAnchor="middle" fontFamily="Archivo" fontSize={74} fill="#fff">JOGO</text><text x={0} y={120} textAnchor="middle" fontFamily="Archivo" fontSize={260} fill={INK}>{x < 1104 ? '1' : '2'}</text>
    {f >= cu && (ok ? <path d="M-130,40 L-40,140 L150,-80" fill="none" stroke="#1fa050" strokeWidth={44} strokeLinecap="round" strokeLinejoin="round" /> : <path d="M-130,-60 L130,170 M130,-60 L-130,170" stroke="#e2231a" strokeWidth={44} strokeLinecap="round" />)}</g>);
  if (f < ds - 2) return (<Palco cam={[lerp(960, 1120, smooth(ramp(f, 0, 50))), 1290, lerp(1.2, 1.06, easeOut(ramp(f, 0, 14))) * (1 + 0.002 * f)]} luz="vivo">
    <Tribunal f={f} balanca={false} />
    <Pessoa f={f} x={1104} y={1960} h={900} {...JUIZA} seed={3} look={-0.3} gesto="aponta" expr="desconfiado" boca={boca(4, f)} />
    <Bancada y={1560} />
    <Calendario x={1104} y={870} dia="6" mes="DEZ 2013" s={0.95 * pop(f, 2)} />
  </Palco>);
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1260 + kick(f, hit) * 12, 1.02 * (1 + 0.0012 * (f - ds)) * (1 + 0.09 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="vivo">
    <ContaBg />
    {cart(880, true)}{cart(1328, false)}
    <Pessoa f={f} x={1104} y={2240} h={720} {...LUSO} seed={4} look={f >= cu ? 0.6 : 0} gesto={f >= cu ? 'cabeca' : 'cintura'} expr={f >= cu ? 'choque' : 'preocupado'} />
    {f < cu - 2 ? <TextoPalco f={f} t="2 DE GANCHO" x={1104} y={830} de={ds} size={108} rot={-2} cor={AMA} /> : <TextoPalco f={f} t="FALTAVA 1" x={1104} y={830} de={cu} size={132} rot={3} cor={VERM} />}
  </Palco>);
};

// 5 — a Portuguesa: "não fomos avisados a tempo"
const s5 = (f) => {
  const av = wt(5, 'avisada') - 3;
  return (<Palco cam={[lerp(1180, 1080, smooth(ramp(f, 0, 60))), 1340 + kick(f, av) * 10, zoomIn(f, av, 1.2, 1.06), null, kick(f, av) * 0.8]} luz="vivo">
    <Coletiva cores={['#1a7a45', '#ffffff']} />
    <Pessoa f={f} x={1104} y={1960} h={920} {...CARTOLA} seed={7} look={f >= av ? 0.5 : -0.3} boca={boca(5, f)} gesto={f >= av ? 'ombros' : 'maos_peito'} expr={f >= av ? 'preocupado' : 'neutro'} />
    <Mesa y={1720} />
    {f < av - 2 ? <Placa nome="PORTUGUESA" cores={LUS.cores} x={1120} y={830} f={f} de={2} size={86} rot={-2} /> : <TextoPalco f={f} t='"NÃO AVISARAM"' x={1104} y={830} de={av} size={80} rot={2} cor={AMA} />}
  </Palco>);
};

// 6 — 16/12/2013, martelo: -4 pontos
const s6 = (f) => {
  const tr = wt(6, 'treze') - 3, qu = wt(6, 'quatro') - 3, hit = hitDe(f, [tr, qu]), cai = ramp(f, qu - 5, qu);
  const t0 = wt(6, 'tribunal') - 5;
  if (f < t0) return (<Palco cam={[lerp(1180, 1050, smooth(ramp(f, 0, 70))), 1290 + kick(f, hit) * 10, zoomIn(f, hit, 1.16, 1.0), null, kick(f, hit) * 0.7]} luz="vivo">
    <Rua luz="dia" f={f} />
    <Calendario x={1104} y={1000} dia="16" mes="DEZ 2013" s={1.4 * pop(f, 2)} />
    <Pessoa f={f} x={760} y={1830} h={760} {...LUSA2} seed={9} look={0.8} gesto="maos_peito" expr="medo" />
    <Pessoa f={f} x={1450} y={1840} h={800} {...LUSO} seed={4} flip look={-0.8} gesto={f >= tr ? 'cabeca' : 'cintura'} expr={f >= tr ? 'preocupado' : 'desconfiado'} />
  </Palco>);
  return (<Palco cam={[1104, 1290 + kick(f, qu) * 26, lerp(1.06, 1.2, ramp(f, t0, qu)) * (1 + 0.0015 * (f - t0)) * (1 + 0.1 * pulse(f, qu, 8)), null, kick(f, qu) * 2]} luz="vivo">
    <Tribunal f={f} balanca={false} />
    <Pessoa f={f} x={1104} y={1930} h={900} {...JUIZA} seed={3} look={0} gesto="cintura" expr={f >= qu ? 'bravo' : 'desconfiado'} boca={boca(6, f)} />
    <Bancada y={1580} />
    {f >= qu && <Explosao f={f} x={1380} y={1530} de={qu} r={200} />}
    <Martelo x={1400} y={lerp(1180, 1490, cai * cai)} rot={lerp(-45, 0, cai)} s={0.9} />
    {f >= qu - 1 && <TextoPalco f={f} t="-4 PONTOS" x={1104} y={830} de={qu} size={126} rot={-4} cor={VERM} />}
  </Palco>);
};

// 7 — 48 vira 44; Série B (telão)
const s7 = (f) => {
  const qq = wt(7, 'quatro') - 4, se = wt(7, 'Serie') - 3, hit = hitDe(f, [qq, se]);
  return (<Palco cam={[1104 + 18 * Math.sin(f * 0.06), 1260 + kick(f, hit) * 16, lerp(1.12, 0.98, easeOut(ramp(f, 0, 12))) * (1 + 0.0015 * f) * (1 + 0.09 * pulse(f, hit, 8)), null, kick(f, hit) * 1.2]} luz="dusk">
    <Telao f={f} luz="noite" torcida={['#3a3f52', '#c8102e', '#1a7a45', '#4a5068']} />
    {f < qq ? <TelaoTexto f={f} de={-10} linhas={[['48', 420]]} y={860} cor="#8ff0a8" /> : f < se ? <TelaoTexto f={f} de={qq} linhas={[['44', 420]]} y={860} cor={VERM} /> : <TelaoTexto f={f} de={se} linhas={[['SÉRIE B', 180]]} y={860} cor={VERM} />}
    <Pessoa f={f} x={840} y={2050} h={770} {...LUSO} seed={4} look={0.5} gesto={f >= se ? 'cabeca' : 'maos_peito'} expr={f >= se ? 'choque' : 'medo'} lagrima={f >= se ? 1 : 0} />
    <Pessoa f={f} x={1370} y={2050} h={750} {...LUSA2} seed={9} flip look={-0.5} gesto={f >= se ? 'ombros' : 'maos_peito'} expr={f >= se ? 'medo' : 'preocupado'} />
  </Palco>);
};

// 8 — Fluminense: caído em campo -> fica
const s8 = (f) => {
  const ca = wt(8, 'caido') - 3, fi = wt(8, 'ficou') - 3, hit = hitDe(f, [ca, fi]), ok = f >= fi;
  return (<Palco cam={[lerp(1180, 1050, smooth(ramp(f, 0, 90))), 1330 + kick(f, hit) * 12, zoomIn(f, hit, 1.2, 1.04), null, kick(f, hit)]} luz="vivo">
    <Vestiario cores={['#7a1f3d', '#1f7a4a']} />
    <Atleta f={f} time={FLU} num="9" x={800} y={1930 - (ok ? Math.abs(Math.sin(f * 0.3)) * 60 : 0)} h={850} seed={2} gesto={ok ? 'up' : 'cabeca'} expr={ok ? 'sorriso' : 'medo'} look={ok ? 0.4 : -0.4} pele="#a86b45" cabelo="#151010" />
    <Atleta f={f} time={FLU} num="3" x={1400} y={1930 - (ok ? Math.abs(Math.sin(f * 0.3 + 1)) * 60 : 0)} h={850} seed={6} flip gesto={ok ? 'comemora' : 'ombros'} expr={ok ? 'sorriso' : 'preocupado'} look={ok ? -0.4 : 0.4} pele="#f0c9a2" cabelo="#6b4423" />
    {ok && <Confete f={f} x={1104} y={300} de={fi} n={70} larg={1400} seed="s8" cores={['#7a1f3d', '#1f7a4a', '#ffffff']} />}
    {f < ca - 2 ? <Placa nome="FLUMINENSE" cores={FLU.cores} x={1130} y={840} f={f} de={3} size={88} rot={-2} />
      : !ok ? <TextoPalco f={f} t="TINHA CAÍDO" x={1110} y={840} de={ca} size={106} rot={-3} cor={VERM} />
        : <TextoPalco f={f} t="FICOU!" x={1080} y={840} de={fi} size={190} rot={3} cor="#8ff0a8" />}
  </Palco>);
};

// 9 — close: a conta
const s9 = (f) => {
  const co = wt(9, 'conta') - 3;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.003 * f)]} luz="vivo" desfoque={14}><Escritorio luz="dia" f={f} /></Palco>
    <Close f={f} {...TRI} cabelo="#c8742a" roupa="#2f6fb5" expr={f >= co + 8 ? 'curioso' : 'desconfiado'} look={f >= co ? 0 : 0.8} s={0.9 * (1 + 0.002 * f) * (1 + 0.1 * pulse(f, co, 8))} />
    {f >= co - 2 && <Texto f={f} linhas={['FAZ ESSA', '*CONTA*']} y={400} size={120} de={co} stagger={0} />}
  </>);
};

// 10 — Flamengo também perdeu 4 (André Santos)
const s10 = (f) => {
  const qu = wt(10, 'quatro') - 3, an = wt(10, 'Andre') - 3, hit = hitDe(f, [qu, an]);
  if (f < an - 6) return (<Palco cam={[lerp(1000, 1150, smooth(ramp(f, 0, 60))), 1330 + kick(f, hit) * 14, zoomIn(f, hit, 1.2, 1.04), null, kick(f, hit) * 1.2]} luz="vivo">
    <Tribunal f={f} />
    <Pessoa f={f} x={800} y={1940} h={850} {...RUBRO} seed={8} look={0.5} gesto={f >= qu ? 'cabeca' : 'cintura'} expr={f >= qu ? 'choque' : 'desconfiado'} />
    <Pessoa f={f} x={1420} y={1940} h={850} {...JUIZA} seed={3} flip look={-0.8} gesto="aponta" expr="bravo" />
    {f < qu - 2 ? <Placa nome="FLAMENGO" cores={FLA.cores} x={1070} y={960} f={f} de={3} size={100} rot={-2} /> : <TextoPalco f={f} t="-4 TAMBÉM" x={1110} y={960} de={qu} size={120} rot={-3} cor={VERM} />}
  </Palco>);
  const g = f - an + 6;
  return (<Palco cam={[lerp(1180, 1080, smooth(ramp(g, 0, 50))), 1390 + kick(f, hit) * 10, lerp(1.3, 1.12, easeOut(ramp(g, 0, 12))) * (1 + 0.002 * g), null, kick(f, hit)]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={['#c8102e', '#111111', '#ffffff']} pulo={1} />
    <Atleta f={f} time={FLA} x={1110} y={2000} h={920} seed={6} run={g < 26} gesto={g < 26 ? null : 'ombros'} expr={g < 26 ? 'bravo' : 'preocupado'} look={g < 26 ? -0.6 : 0.3} pele="#8a5a3c" cabelo="#151010" />
    <Placa nome="ANDRÉ SANTOS" cores={FLA.cores} x={1110} y={880} f={f} de={an} size={80} rot={2} />
  </Palco>);
};

// 11 — tabela: Flamengo 45, Portuguesa 44, corte
const s11 = (f) => {
  const ci = wt(11, 'cinco') - 4, um = wt(11, 'um') - 3, hit = hitDe(f, [ci, um]);
  return (<Palco cam={[1104 + 22 * Math.sin(f * 0.05), 1270 + kick(f, hit) * 12, lerp(1.1, 1.0, easeOut(ramp(f, 0, 12))) * (1 + 0.0015 * f) * (1 + 0.07 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="vivo">
    <ContaBg />
    <Linha y={920} nome="FLUMINENSE" pts="46" cores={FLU.cores} f={f} de={-10} dim={f >= ci} />
    <Linha y={1120} nome="FLAMENGO" pts="45" cores={FLA.cores} f={f} de={-6} brilho={f >= ci} />
    <Corte y={1222} f={f} de={2} />
    <Linha y={1324} nome="PORTUGUESA" pts="44" cores={LUS.cores} f={f} de={-2} brilho={f >= um} />
    <Pessoa f={f} x={810} y={2180} h={700} {...RUBRO} seed={8} look={0.4} gesto={f >= um ? 'cheek' : 'maos_peito'} expr={f >= um ? 'medo' : 'preocupado'} />
    <Pessoa f={f} x={1400} y={2180} h={700} {...LUSO} seed={4} flip look={-0.6} gesto={f >= um ? 'aponta' : 'ombros'} expr={f >= um ? 'bravo' : 'desconfiado'} />
  </Palco>);
};

// 12 — virada: só o Fla punido -> Lusa 48 sobe, Fla cai
const s12 = (f) => {
  const so = wt(12, 'so') - 3, ca = wt(12, 'caia') - 3, hit = hitDe(f, [so, ca]), t = smooth(ramp(f, so + 4, so + 20)), q = f >= ca;
  if (q) { const g = f - ca; return (<>
    <Palco cam={[1104, 1250, 1.12 * (1 + 0.003 * g)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={['#c8102e', '#111111', '#ffffff']} /></Palco>
    <Close f={f} {...RUBRO} expr={g < 5 ? 'medo' : 'choque'} look={0} s={0.9 * lerp(1.15, 1, easeOut(ramp(g, 0, 8))) * (1 + 0.002 * g)} />
    <Texto f={f} linhas={['CAÍA O', '*FLAMENGO*']} y={400} size={122} de={ca} stagger={0} />
  </>); }
  return (<Palco cam={[1104 + 18 * Math.sin(f * 0.06), 1270 + kick(f, hit) * 12, lerp(1.0, 1.1, smooth(ramp(f, 0, ca))) * (1 + 0.07 * pulse(f, so, 8)), null, kick(f, hit)]} luz="vivo">
    <ContaBg />
    <Corte y={1222} f={f} de={-10} />
    <Linha y={lerp(920, 1120, t)} nome="FLUMINENSE" pts="46" cores={FLU.cores} f={f} de={-10} />
    <Linha y={lerp(1120, 1324, t)} nome="FLAMENGO" pts="45" cores={FLA.cores} f={f} de={-10} brilho={t > 0.9} />
    <Linha y={lerp(1324, 920, t)} nome="PORTUGUESA" pts={f >= so + 4 ? '48' : '44'} cores={LUS.cores} f={f} de={-10} />
    <Pessoa f={f} x={1104} y={2210} h={720} {...RUBRO} seed={8} look={0} gesto={t > 0.9 ? 'cabeca' : 'maos_peito'} expr={t > 0.9 ? 'medo' : 'curioso'} />
  </Palco>);
};

// 13 — hoje: Série D
const s13 = (f) => {
  const se = wt(13, 'Serie') - 3;
  return (<Palco cam={[lerp(1000, 1140, smooth(ramp(f, 0, 60))), 1330 + kick(f, se) * 12, zoomIn(f, se, 1.18, 1.05), null, kick(f, se)]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={['#8a93a8', '#8a93a8', '#c8102e', '#1a7a45', '#9aa3b6']} pulo={0.3} />
    <Pessoa f={f} x={840} y={1980} h={840} {...LUSO} cabelo="#8f8f98" seed={4} look={f >= se ? 0 : 0.7} gesto={f >= se ? 'ombros' : 'cintura'} expr={f >= se ? 'preocupado' : 'neutro'} />
    <Pessoa f={f} x={1370} y={1980} h={800} {...LUSA2} seed={9} flip look={-0.5} gesto={f >= se ? 'punho' : 'maos_peito'} expr={f >= se ? 'bravo' : 'curioso'} />
    {f < se - 2 ? <Placa nome="HOJE, 2026" cores={LUS.cores} x={1070} y={850} f={f} de={2} size={90} rot={-2} /> : <TextoPalco f={f} t="SÉRIE D" x={1110} y={850} de={se} size={180} rot={-3} cor={AMA} />}
  </Palco>);
};

// 14 — foi de propósito? MP investigou e arquivou
const s14 = (f) => {
  const mi = wt(14, 'Ministerio') - 5, iv = wt(14, 'investigou') - 3, ar = wt(14, 'arquivou') - 3, pr = wt(14, 'provas') - 3, hit = hitDe(f, [mi, iv, ar, pr]);
  if (f < mi) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.004 * f)]} luz="vivo" desfoque={14}><Sala luz="noite" f={f} /></Palco>
    <Close f={f} {...LUSO} expr="desconfiado" look={f < 16 ? -0.8 : 0.8} s={0.92 * (1 + 0.003 * f)} />
    <Texto f={f} linhas={['FOI DE', '*PROPÓSITO?*']} y={400} size={120} de={2} stagger={0} />
  </>);
  const g = f - mi, fecha = easeOut(ramp(f, ar, ar + 8));
  return (<Palco cam={[lerp(1180, 1070, smooth(ramp(g, 0, 90))), 1300 + kick(f, hit) * 12, lerp(1.2, 1.04, easeOut(ramp(g, 0, 12))) * (1 + 0.0014 * g) * (1 + 0.08 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="vivo">
    <Escritorio luz="dia" f={f} />
    <Pessoa f={f} x={860} y={1880} h={930} {...PROMOTORA} seed={7} look={f >= ar ? 0 : 0.8} boca={boca(14, f)} gesto={f >= ar ? 'ombros' : f >= iv ? 'aponta' : 'maos_peito'} expr={f >= ar ? 'neutro' : 'desconfiado'} />
    {f < ar ? <><Folha x={1400 + 10 * Math.sin(f * 0.1)} y={1330} s={0.95} rot={5} />
      <g transform={`translate(${1400 + 110 * Math.sin(g * 0.16)},${1290 + 90 * Math.cos(g * 0.16)})`}><line x1={80} y1={80} x2={210} y2={220} stroke={INK} strokeWidth={50} strokeLinecap="round" /><line x1={80} y1={80} x2={210} y2={220} stroke="#a8693a" strokeWidth={30} strokeLinecap="round" /><circle r={115} fill="#bfe6ff" fillOpacity={0.55} stroke={INK} strokeWidth={30} /><circle r={115} fill="none" stroke="#e2b04a" strokeWidth={14} /></g></>
      : <g transform={`translate(1350,1370)`}><Folha x={0} y={lerp(-160, 40, fecha)} s={0.8} /><path d="M-250,-60 h170 l40,-60 h290 v420 h-500 z" fill="#e2b04a" stroke={INK} strokeWidth={12} strokeLinejoin="round" /><rect x={-190} y={60} width={380} height={130} rx={10} fill="#fffaf0" stroke={INK} strokeWidth={8} /><text x={0} y={148} textAnchor="middle" fontFamily="Archivo" fontSize={60} fill="#c8102e">2013</text></g>}
    {f < iv - 2 ? <Placa nome="MINISTÉRIO PÚBLICO" cores={['#3a3f6b', '#e2b04a', '#e2b04a']} x={1140} y={830} f={f} de={mi + 3} size={66} rot={-1} />
      : f < ar - 2 ? <TextoPalco f={f} t="INVESTIGOU" x={1130} y={830} de={iv} size={110} rot={2} cor={AMA} />
        : f < pr - 2 ? <TextoPalco f={f} t="ARQUIVOU" x={1100} y={830} de={ar} size={128} rot={-3} cor={AMA} />
          : <TextoPalco f={f} t="SEM PROVAS" x={1080} y={830} de={pr} size={112} rot={2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14];
