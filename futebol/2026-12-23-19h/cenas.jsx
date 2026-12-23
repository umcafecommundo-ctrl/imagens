// HISTÓRIA EP. 10 (só registro interno) — Neymar: 57 milhões, 17 pro Santos e o caso DIS (23/12/2026 19h).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Vestiario, Prancheta, Pino,
  Coletiva, Mesa, Escritorio, Sala, Rua, Confete, Calendario, wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const INK = '#241726';
const SAN = time('SANTOS'), BAR = time('BARCELONA');
const NEY = {pele: '#b07a55', cabelo: '#2a1c12'};
const TORC = {pele: '#e4b48c', cabelo: '#3a2414', penteado: 'curto', roupa: '#ffffff', calca: '#111111'};
const TORC2 = {pele: '#8a5a3c', cabelo: '#1b1410', penteado: 'longo', roupa: '#ffffff', calca: '#2e3a52'};
const CARTOLA = {pele: '#f0c9a2', cabelo: '#4a3423', penteado: 'curto', roupa: '#a3133a', calca: '#1d1b26'};
const PAI = {pele: '#b07a55', cabelo: '#1b1410', penteado: 'careca', roupa: '#2b3240', calca: '#1d1b26', barba: true};
const FUNDO = {pele: '#f3d2b0', cabelo: '#8b8f98', penteado: 'curto', roupa: '#2c4a7a', calca: '#2b3240', oculos: true};
const PROMO = {pele: '#e8c39e', cabelo: '#2a1c12', penteado: 'coque', roupa: '#1d1b26', calca: '#1d1b26'};
const JUIZ = {pele: '#d9a77f', cabelo: '#c9c9c9', penteado: 'curto', roupa: '#111111', calca: '#111111', velho: true};
const T_SAN = ['#ffffff', '#111111', '#ffffff'], T_BAR = ['#a3133a', '#1d3f8a', '#a3133a'];
const AMA = '#ffd640', VERM = '#ff5a4a', VERDE = '#8ff0a8';
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));
const zoomIn = (f, hit, a = 1.22, b = 1.04) => lerp(a, b, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));

const Linhas = ({x0, x1}) => (<g>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={x0} y={-120 + i * 58} width={x1 - x0} height={18} rx={9} fill="#b9b2a0" />)}</g>);
const Contrato = ({x, y, s = 1, rot = 0, titulo = 'CONTRATO'}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-210} y={-280} width={420} height={560} rx={14} fill="#fdf8e8" stroke={INK} strokeWidth={11} />
  <text x={0} y={-180} textAnchor="middle" fontFamily="Archivo" fontSize={66} fill={INK}>{titulo}</text><Linhas x0={-160} x1={160} />
  <path d="M-120,220 q40,-60 70,0 t70,-10 t80,0" fill="none" stroke="#1d4fa8" strokeWidth={11} strokeLinecap="round" /></g>);
const Maleta = ({x, y, s = 1, aberta = 0}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  {aberta > 0 && [0, 1, 2, 3, 4].map((i) => <rect key={i} x={-200 + i * 70} y={-120 - 60 * aberta - (i % 2) * 30} width={150} height={80} rx={8} fill="#6fbf6a" stroke={INK} strokeWidth={7} transform={`rotate(${(i - 2) * 9})`} />)}
  <rect x={-250} y={-110} width={500} height={300} rx={22} fill="#6a4426" stroke={INK} strokeWidth={12} />
  <rect x={-80} y={-160} width={160} height={60} rx={20} fill="none" stroke={INK} strokeWidth={14} />
  <rect x={-40} y={-10} width={80} height={50} rx={8} fill="#e8c04a" stroke={INK} strokeWidth={8} /></g>);
const Carimbo = ({x, y, f, de, t = 'NÃO', w = 660, fs = 170}) => f < de ? null : (<g transform={`translate(${x},${y}) rotate(-12) scale(${lerp(1.8, 1, easeOut(ramp(f, de, de + 6)))})`} opacity={easeOut(ramp(f, de, de + 4))}>
  <rect x={-w / 2} y={-120} width={w} height={240} rx={30} fill="none" stroke="#d8302a" strokeWidth={26} />
  <text x={0} y={fs * 0.32} textAnchor="middle" fontFamily="Archivo" fontSize={fs} fill="#d8302a">{t}</text></g>);
const Barra = ({x, base, h, w = 300, cor}) => (<rect x={x - w / 2} y={base - h} width={w} height={h} rx={16} fill={cor} stroke={INK} strokeWidth={12} />);
// tribunal: parede de madeira, janelas altas, bancada do juiz
const Tribunal = ({f}) => (<g>
  <rect x={0} y={0} width={2208} height={1560} fill="#7a5233" />
  {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={40 + i * 272} y={120} width={232} height={1300} rx={10} fill="#8a6040" stroke="#5e3d24" strokeWidth={10} />)}
  {[0, 1, 2].map((i) => <g key={i}><rect x={330 + i * 640} y={220} width={260} height={520} rx={120} fill="#bfe0f2" stroke={INK} strokeWidth={12} />
    <rect x={455 + i * 640} y={220} width={10} height={520} fill={INK} /></g>)}
  <rect x={0} y={1560} width={2208} height={648} fill="#5a3a22" />
  {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={i * 340 - 40} y={1560} width={14} height={648} fill="#4a2e1a" />)}
  <rect x={0} y={1555} width={2208} height={14} fill={INK} />
</g>);
const Bancada = ({x = 1104, y = 1560, w = 900}) => (<g>
  <rect x={x - w / 2} y={y - 520} width={w} height={520} rx={14} fill="#6a4426" stroke={INK} strokeWidth={12} />
  <rect x={x - w / 2 - 30} y={y - 560} width={w + 60} height={60} rx={12} fill="#8a5a32" stroke={INK} strokeWidth={12} />
  <rect x={x - 150} y={y - 400} width={300} height={200} rx={10} fill="#5a3a22" stroke={INK} strokeWidth={8} />
</g>);
const Martelo = ({x, y, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot})`}>
  <rect x={-10} y={-10} width={200} height={26} rx={12} fill="#8a5a32" stroke={INK} strokeWidth={8} />
  <rect x={-70} y={-60} width={90} height={130} rx={18} fill="#6a4426" stroke={INK} strokeWidth={10} /></g>);
const Pizza = ({x, y, r, a}) => {
  const ang = -Math.PI / 2 + 2 * Math.PI * 0.4 * a, x1 = x + r * Math.cos(ang), y1 = y + r * Math.sin(ang);
  return (<g><circle cx={x} cy={y} r={r} fill="#ffffff" stroke={INK} strokeWidth={12} />
    {a > 0 && <path d={`M${x},${y} L${x},${y - r} A${r},${r} 0 0 1 ${x1},${y1} Z`} fill="#2c4a7a" stroke={INK} strokeWidth={10} />}</g>);
};

// 0 — capa -> Barça pagou 57 milhões... só 17 pro Santos
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_SAN} /></Palco>
    <Close f={f} {...TORC} expr={f < 14 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['€57 MILHÕES', 'SÓ *17* PRO SANTOS']} y={400} size={104} stagger={0} />
  </>);
  const ci = wt(0, 'cinquenta') - 3, ne = wt(0, 'Neymar') - 3, dz = wt(0, 'dezessete') - 3, hit = hitDe(f, [CAPA, ci, ne, dz]);
  return (<Palco cam={[lerp(1060, 1130, smooth(ramp(f, CAPA, CAPA + 80))), 1320 + kick(f, hit) * 12, lerp(1.14, 1.0, easeOut(ramp(f, CAPA, CAPA + 14))) * (1 + 0.0016 * f) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="noite">
    <Telao f={f} luz="noite" torcida={T_BAR} />
    {f < dz - 1 ? <TelaoTexto f={f} de={CAPA} linhas={[['€ 57 MI', 210]]} y={820} cor={AMA} />
      : <TelaoTexto f={f} de={dz} linhas={[['SÓ 17', 130], ['PRO SANTOS', 90]]} y={760} cor={VERM} />}
    <Atleta f={f} time={BAR} num="11" x={760} y={2080} h={840} {...NEY} seed={11} look={0.4} gesto={f >= dz ? 'ombros' : f >= ne ? 'comemora' : 'acena'} expr={f >= dz ? 'desconfiado' : 'sorriso'} />
    <Pessoa f={f} x={1480} y={2080} h={800} {...TORC2} seed={8} flip look={-0.4} gesto={f >= dz ? 'cabeca' : 'aponta'} expr={f >= dz ? 'choque' : f >= ne ? 'curioso' : 'neutro'} />
  </Palco>);
};

// 1 — 2013, valor oficial
const s1 = (f) => {
  const tr = wt(1, 'treze') - 3, of = wt(1, 'oficial') - 3, hit = hitDe(f, [tr, of]);
  return (<Palco cam={[lerp(1070, 1130, smooth(ramp(f, 0, 70))), 1290 + kick(f, hit) * 12, zoomIn(f, hit, 1.14, 1.0), null, kick(f, hit)]} luz="vivo">
    <Escritorio luz="dia" f={f} />
    <Pessoa f={f} x={720} y={1990} h={900} {...CARTOLA} seed={3} look={0.6} gesto={f >= of ? 'aponta' : 'acena'} expr={f >= of ? 'sorriso' : 'curioso'} />
    <Contrato x={1440} y={1300} s={(0.62 + 0.16 * easeOut(ramp(f, tr, tr + 10))) * (1 + 0.08 * pulse(f, of, 8))} rot={4 + 2 * Math.sin(f * 0.12)} titulo="€ 57,1 MI" />
    {f < of - 1 ? <TextoPalco f={f} t="2013" x={1104} y={790} de={Math.max(2, tr)} size={220} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="VALOR OFICIAL" x={1104} y={790} de={of} size={110} rot={-2} cor="#ffffff" />}
  </Palco>);
};

// 2 — os outros 40 milhões: empresa da família
const s2 = (f) => {
  const qu = wt(2, 'quarenta') - 3, fa = wt(2, 'familia') - 3, hit = hitDe(f, [qu, fa]);
  return (<Palco cam={[lerp(1150, 1070, smooth(ramp(f, 0, 80))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.16, 1.02), null, kick(f, hit)]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <Pessoa f={f} x={760} y={1800} h={900} {...PAI} seed={4} look={0.5} gesto={f >= fa ? 'comemora' : 'segura'} expr={f >= fa ? 'sorriso' : 'curioso'} />
    <Maleta x={1420} y={1560} s={0.9 * (1 + 0.1 * pulse(f, qu, 8))} aberta={easeOut(ramp(f, qu, qu + 10))} />
    {f < fa - 1 ? <TextoPalco f={f} t="€ 40 MI" x={1104} y={800} de={Math.max(2, qu)} size={200} rot={-2} cor={VERDE} />
      : <Placa nome="N&N · FAMÍLIA" cores={['#1d1b26', '#ffd640', '#1d1b26']} x={1104} y={800} f={f} de={fa} size={96} rot={-2} />}
  </Palco>);
};

// 3 — dos 17, quase 7 pro fundo DIS
const s3 = (f) => {
  const se = wt(3, 'sete') - 3, di = wt(3, 'DIS') - 3, hit = hitDe(f, [se, di]);
  const a = easeOut(ramp(f, 0, 16)), b = easeOut(ramp(f, se - 10, se + 4));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.1, 0.96), null, kick(f, hit)]} luz="vivo">
    <ContaBg />
    <Barra x={880} base={1900} h={820 * a} cor="#f4f4f4" />
    <Barra x={1260} base={1900} h={330 * b} cor="#2c4a7a" />
    <Pessoa f={f} x={1560} y={2080} h={700} {...FUNDO} seed={6} flip look={-0.6} gesto={f >= di ? 'comemora' : 'segura'} expr={f >= di ? 'sorriso' : 'curioso'} />
    {f < di - 1 ? <TextoPalco f={f} t="€ 6,8 MI" x={1104} y={780} de={Math.max(2, se)} size={170} rot={-2} cor={AMA} />
      : <Placa nome="FUNDO DIS" cores={['#2c4a7a', '#ffffff', '#2c4a7a']} x={1104} y={780} f={f} de={di} size={110} rot={2} />}
  </Palco>);
};

// 4 — DIS tinha 40%... fora dos 40 milhões
const s4 = (f) => {
  const q1 = wt(4, 'quarenta') - 3, fo = wt(4, 'fora') - 3, hit = hitDe(f, [q1, fo]);
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 90))), 1240 + kick(f, hit) * 10, lerp(0.98, 0.9, easeOut(ramp(f, 0, 12))) * (1 + 0.0016 * f) * (1 + 0.08 * pulse(f, hit, 8)), null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    <Pizza x={1104} y={1330} r={300} a={easeOut(ramp(f, q1, q1 + 14))} />
    <Pino f={f} x={640} y={1420} cores={['#2c4a7a', '#ffffff']} de={0} rotulo="DIS" s={100} />
    <Pino f={f} x={1570} y={1420} cores={['#1d1b26', '#ffd640']} de={fo - 4} rotulo="40" s={100} />
    {f < fo - 1 ? <TextoPalco f={f} t="40% DOS DIREITOS" x={1104} y={760} de={Math.max(2, q1)} size={90} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="FORA DOS 40 MI" x={1104} y={760} de={fo} size={104} rot={-3} cor={VERM} />}
  </Palco>);
};

// 5 — Barça admitiu: bem mais que 57
const s5 = (f) => {
  const ad = wt(5, 'admitiu') - 3, ma = wt(5, 'mais') - 3, hit = hitDe(f, [ad, ma]);
  return (<Palco cam={[lerp(1140, 1080, smooth(ramp(f, 0, 70))), 1290 + kick(f, hit) * 14, zoomIn(f, hit, 1.16, 1.02), null, kick(f, hit)]} luz="vivo">
    <Coletiva cores={['#a3133a', '#1d3f8a']} />
    <Pessoa f={f} x={1104} y={2040} h={980} {...CARTOLA} seed={3} look={0} gesto={f >= ma ? 'ombros' : 'maos_peito'} expr={f >= ma ? 'preocupado' : 'neutro'} />
    <Mesa y={1740} />
    {f < ma - 1 ? <Placa nome="BARCELONA" cores={BAR.cores} x={1104} y={800} f={f} de={Math.max(2, ad)} size={110} rot={-2} />
      : <TextoPalco f={f} t="BEM MAIS QUE 57" x={1104} y={800} de={ma} size={88} rot={-3} cor={AMA} />}
  </Palco>);
};

// 6 — 2015, DIS vai à Justiça
const s6 = (f) => {
  const qu = wt(6, 'quinze') - 3, ju = wt(6, 'Justica') - 3, hit = hitDe(f, [qu, ju]);
  return (<Palco cam={[lerp(1180, 1060, smooth(ramp(f, 0, 90))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.14, 1.0), null, kick(f, hit)]} luz="tarde">
    <Rua luz="tarde" f={f} />
    <Pessoa f={f} x={lerp(700, 1050, smooth(ramp(f, 0, 40)))} y={1960} h={900} {...FUNDO} seed={6} walk={f < 40 ? 0.6 : 0} look={0.5} gesto={f >= ju ? 'punho' : 'segura'} expr={f >= ju ? 'bravo' : 'desconfiado'} />
    <Contrato x={1500} y={1450} s={0.55 * (1 + 0.08 * pulse(f, ju, 8))} rot={-6 + 3 * Math.sin(f * 0.1)} titulo="PROCESSO" />
    {f < ju - 1 ? <TextoPalco f={f} t="2015" x={1104} y={800} de={Math.max(2, qu)} size={220} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="NA JUSTIÇA" x={1104} y={800} de={ju} size={140} rot={-2} cor="#ffffff" />}
  </Palco>);
};

// 7 — outubro de 2022, julgamento em Barcelona
const s7 = (f) => {
  const ou = wt(7, 'outubro') - 3, jg = wt(7, 'julgamento') - 3, hit = hitDe(f, [ou, jg]);
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 90))), 1260 + kick(f, hit) * 12, zoomIn(f, hit, 1.04, 0.92), null, kick(f, hit)]} luz="vivo">
    <Tribunal f={f} />
    <Bancada />
    <Pessoa f={f} x={1104} y={1300} h={800} {...JUIZ} seed={9} look={0} gesto={f >= jg ? 'segura' : null} expr={f >= jg ? 'desconfiado' : 'neutro'} />
    <Martelo x={1300} y={1000 - 40 * pulse(f, jg, 6)} rot={-20 + 25 * pulse(f, jg, 6)} />
    {f < jg - 1 ? <TextoPalco f={f} t="OUTUBRO 2022" x={1104} y={760} de={Math.max(2, ou)} size={120} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="JULGAMENTO" x={1104} y={760} de={jg} size={130} rot={-2} cor="#ffffff" />}
  </Palco>);
};

// 8 — promotoria pede 2 anos de prisão
const s8 = (f) => {
  const dd = wt(8, 'dois') - 3, pr = wt(8, 'prisao') - 3, hit = hitDe(f, [dd, pr]);
  return (<Palco cam={[lerp(1200, 1080, smooth(ramp(f, 0, 60))), 1330 + kick(f, hit) * 16, zoomIn(f, hit, 1.3, 1.14), null, kick(f, hit) * 1.2]} luz="sombrio">
    <Tribunal f={f} />
    <Pessoa f={f} x={820} y={2060} h={900} {...PROMO} seed={7} look={0.6} gesto={f >= dd ? 'aponta' : 'cintura'} expr={f >= pr ? 'bravo' : 'desconfiado'} />
    <Atleta f={f} time={SAN} num="11" x={1400} y={2060} h={880} {...NEY} seed={11} flip look={-0.5} gesto={f >= pr ? 'maos_peito' : 'cintura'} expr={f >= pr ? 'choque' : 'curioso'} />
    {f < pr - 1 ? <TextoPalco f={f} t="2 ANOS" x={1104} y={800} de={Math.max(2, dd)} size={210} rot={-2} cor={VERM} />
      : <TextoPalco f={f} t="DE PRISÃO" x={1104} y={800} de={pr} size={160} rot={-3} cor="#ffffff" />}
  </Palco>);
};

// 9 — no fim, retira a acusação
const s9 = (f) => {
  const re = wt(9, 'retira') - 3, hit = hitDe(f, [Math.max(0, re)]);
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.1), 1300 + kick(f, hit) * 18, zoomIn(f, hit, 1.2, 1.06), null, kick(f, hit) * 1.3]} luz="vivo">
    <ContaBg />
    <Contrato x={1104} y={1300} s={0.9} rot={-3 + 2 * Math.sin(f * 0.1)} titulo="ACUSAÇÃO" />
    <Pessoa f={f} x={1540} y={2100} h={800} {...PROMO} seed={7} flip look={-0.5} gesto={f >= re ? 'ombros' : 'segura'} expr={f >= re ? 'neutro' : 'curioso'} />
    <Carimbo x={1104} y={1300} f={f} de={Math.max(0, re)} t="RETIRADA" w={860} fs={150} />
  </Palco>);
};

// 10 — dezembro: absolvidos
const s10 = (f) => {
  const rs = wt(10, 'resposta') - 3, ab = wt(10, 'absolvidos') - 3, hit = hitDe(f, [rs, ab]);
  return (<Palco cam={[lerp(1150, 1070, smooth(ramp(f, 0, 90))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.2, 1.04), null, kick(f, hit)]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={T_SAN} pulo={f >= ab ? 1.2 : 0.5} />
    <Atleta f={f} time={SAN} num="11" x={820} y={2030 - (f >= ab ? Math.abs(Math.sin((f - ab) * 0.3)) * 55 : 0)} h={900} {...NEY} seed={11} gesto={f >= ab ? 'comemora' : 'acena'} expr={f >= ab ? 'sorriso' : 'curioso'} look={0.5} />
    <Pessoa f={f} x={1420} y={2040} h={860} {...PAI} seed={4} flip look={-0.4} gesto={f >= ab ? 'up' : 'maos_peito'} expr={f >= ab ? 'sorriso' : 'preocupado'} />
    {f >= ab && <Confete f={f} de={ab} />}
    {f < ab - 1 ? <TextoPalco f={f} t="DEZEMBRO 2022" x={1104} y={800} de={Math.max(2, rs - 10)} size={110} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="ABSOLVIDOS" x={1104} y={800} de={ab} size={100} rot={-3} cor={VERDE} />}
  </Palco>);
};

// 11 — abril de 2026, Supremo confirma
const s11 = (f) => {
  const ab = wt(11, 'abril') - 3, su = wt(11, 'Supremo') - 3, hit = hitDe(f, [ab, su]);
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 80))), 1330 + kick(f, hit) * 12, zoomIn(f, hit, 1.18, 1.02), null, kick(f, hit)]} luz="noite">
    <Telao f={f} luz="noite" torcida={T_SAN} />
    {f < su - 1 ? <TelaoTexto f={f} de={Math.max(2, ab)} linhas={[['ABRIL', 150], ['2026', 150]]} y={740} cor={AMA} />
      : <TelaoTexto f={f} de={su} linhas={[['SUPREMO', 130], ['CONFIRMA', 110]]} y={740} cor={VERDE} />}
    <Pessoa f={f} x={1104} y={2080} h={860} {...TORC} seed={5} look={0} gesto={f >= su ? 'aponta' : 'cintura'} expr={f >= su ? 'curioso' : 'neutro'} />
  </Palco>);
};

// 12 — sem corrupção, sem fraude
const s12 = (f) => {
  const fr = wt(12, 'fraude') - 3;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.003 * f)]} luz="vivo" desfoque={14}><Tribunal f={f} /><Bancada /></Palco>
    <Close f={f} {...TORC2} expr={f >= fr ? 'desconfiado' : 'curioso'} look={f >= fr ? 0 : 0.6} s={0.92 * (1 + 0.003 * f) * (1 + 0.08 * pulse(f, fr, 8))} />
    {f < fr - 1 ? <Texto f={f} linhas={['SEM', '*CORRUPÇÃO*']} y={400} size={130} de={0} stagger={0} />
      : <Texto f={f} linhas={['SEM', '*FRAUDE*']} y={400} size={150} de={fr} stagger={0} />}
  </>);
};

// 13 — 13 anos depois, ninguém condenado
const s13 = (f) => {
  const tz = wt(13, 'Treze') - 3, ni = wt(13, 'ninguem') - 3, hit = hitDe(f, [Math.max(0, tz), ni]);
  return (<Palco cam={[lerp(1080, 1120, smooth(ramp(f, 0, 90))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.14, 0.98), null, kick(f, hit)]} luz="tarde">
    <Escritorio luz="tarde" f={f} />
    <Calendario x={1450} y={1300} dia={f >= ni ? '2026' : '2013'} mes={f >= ni ? 'HOJE' : 'INÍCIO'} s={0.95 + 0.12 * pop(f, f >= ni ? ni : Math.max(0, tz))} />
    <Atleta f={f} time={SAN} num="10" x={760} y={1990} h={900} {...NEY} seed={11} gesto={f >= ni ? 'ombros' : 'cintura'} expr={f >= ni ? 'sorriso' : 'neutro'} look={0.6} />
    {f < ni - 1 ? <TextoPalco f={f} t="13 ANOS" x={1104} y={790} de={Math.max(2, tz)} size={200} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="NINGUÉM CONDENADO" x={1104} y={790} de={ni} size={84} rot={-3} cor="#ffffff" />}
  </Palco>);
};

// 14 — pergunta final
const s14 = (f) => {
  const st = wt(14, 'Santos') - 3;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Vestiario cores={T_SAN} /></Palco>
    <Close f={f} {...TORC} expr={f >= st ? 'desconfiado' : 'curioso'} look={f >= st ? 0 : -0.6} s={0.9 * (1 + 0.002 * f) * (1 + 0.08 * pulse(f, st, 8))} />
    <Texto f={f} linhas={['O SANTOS FOI', 'PASSADO *PRA TRÁS*?']} y={400} size={108} de={2} stagger={3} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14];
