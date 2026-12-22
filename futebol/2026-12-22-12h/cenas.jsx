// HISTÓRIA EP. 9 (só registro interno) — Denílson, o mais caro do mundo em 1998 (22/12/2026 12h).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Vestiario, Prancheta, Pino, Seta,
  Coletiva, Mesa, Escritorio, Sala, Rua, Trofeu, Confete, Calendario, Bola, wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const INK = '#241726';
const BET = {cores: ['#0b8a3e', '#ffffff', '#ffffff'], faixa: 'v'};
const SAO = time('SÃO PAULO'), FLA = time('FLAMENGO');
const BRA = {cores: ['#f7d21e', '#1b7a42', '#1d4fa8'], faixa: null};
const BOR = {cores: ['#1b2a5c', '#ffffff', '#ffffff'], faixa: null};
const BOL = {cores: ['#ffffff', '#1b2a5c', '#1b2a5c'], faixa: null};
const DEN = {pele: '#7a4a2e', cabelo: '#15100d'};
const TORC = {pele: '#e4b48c', cabelo: '#3a2414', penteado: 'curto', roupa: '#0b8a3e', calca: '#ffffff'};
const TORC2 = {pele: '#8a5a3c', cabelo: '#1b1410', penteado: 'longo', roupa: '#ffffff', calca: '#2e3a52'};
const CARTOLA = {pele: '#f0c9a2', cabelo: '#4a3423', penteado: 'curto', roupa: '#1d1b26', calca: '#1d1b26'};
const AVAL = {pele: '#f3d2b0', cabelo: '#8b8f98', penteado: 'careca', roupa: '#1b2a5c', calca: '#2b3240'};
const T_BET = ['#0b8a3e', '#ffffff', '#0b8a3e'], T_BRA = ['#f7d21e', '#1b7a42', '#ffffff'], T_SAO = ['#ffffff', '#c8102e', '#111111'];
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
const Carimbo = ({x, y, f, de, t = 'NÃO'}) => f < de ? null : (<g transform={`translate(${x},${y}) rotate(-12) scale(${lerp(1.8, 1, easeOut(ramp(f, de, de + 6)))})`} opacity={easeOut(ramp(f, de, de + 4))}>
  <rect x={-330} y={-120} width={660} height={240} rx={30} fill="none" stroke="#d8302a" strokeWidth={26} />
  <text x={0} y={52} textAnchor="middle" fontFamily="Archivo" fontSize={170} fill="#d8302a">{t}</text></g>);
const Barra = ({x, base, h, w = 300, cor}) => (<rect x={x - w / 2} y={base - h} width={w} height={h} rx={16} fill={cor} stroke={INK} strokeWidth={12} />);
const Aviao = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-320,0 Q-300,-60 -200,-60 L260,-60 Q340,-50 360,0 Q340,40 260,50 L-200,50 Q-300,50 -320,0 Z" fill="#f4f4f6" stroke={INK} strokeWidth={12} />
  <path d="M-40,-50 L-160,-230 L-90,-230 L80,-50 Z M-40,40 L-120,190 L-60,190 L70,40 Z M-280,-50 L-330,-180 L-270,-180 L-200,-55 Z" fill="#c8102e" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={-140 + i * 65} cy={-12} r={16} fill="#8cc8ea" stroke={INK} strokeWidth={5} />)}</g>);

// 0 — capa -> 1998, o mais caro do mundo era brasileiro... e não era o Ronaldo
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_BET} /></Palco>
    <Close f={f} {...TORC} expr={f < 14 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['O *MAIS* *CARO* DO MUNDO', 'NÃO ERA O RONALDO']} y={400} size={100} stagger={0} />
  </>);
  const ca = wt(0, 'caro') - 3, br = wt(0, 'brasileiro') - 3, ro = wt(0, 'Ronaldo') - 3, hit = hitDe(f, [CAPA, ca, br, ro]);
  return (<Palco cam={[lerp(1060, 1130, smooth(ramp(f, CAPA, CAPA + 80))), 1320 + kick(f, hit) * 12, lerp(1.14, 1.0, easeOut(ramp(f, CAPA, CAPA + 14))) * (1 + 0.0016 * f) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="noite">
    <Telao f={f} luz="noite" torcida={T_BRA} />
    {f < ca - 1 ? <TelaoTexto f={f} de={CAPA} linhas={[['1998', 220]]} y={820} cor={AMA} />
      : f < br - 1 ? <TelaoTexto f={f} de={ca} linhas={[['O MAIS CARO', 96]]} y={820} cor="#ffffff" />
      : f < ro - 1 ? <TelaoTexto f={f} de={br} linhas={[['BRASILEIRO', 104]]} y={820} cor={VERDE} />
      : <TelaoTexto f={f} de={ro} linhas={[['NÃO ERA O RONALDO', 60]]} y={820} cor={VERM} />}
    <Pessoa f={f} x={760} y={2080} h={820} {...TORC} seed={3} look={0.4} gesto={f >= ro ? 'cabeca' : f >= br ? 'aponta' : 'cintura'} expr={f >= ro ? 'choque' : f >= br ? 'curioso' : 'neutro'} />
    <Pessoa f={f} x={1480} y={2080} h={800} {...TORC2} seed={8} flip look={-0.4} gesto={f >= ro ? 'maos_peito' : 'aponta'} expr={f >= ro ? 'choque' : 'sorriso'} />
  </Palco>);
};

// 1 — era o Denílson, do São Paulo
const s1 = (f) => {
  const de = wt(1, 'Denilson') - 3, sp = wt(1, 'Sao') - 3, hit = hitDe(f, [de, sp]), x = lerp(780, 1180, smooth(ramp(f, 0, 60)));
  return (<Palco cam={[lerp(1000, 1160, smooth(ramp(f, 0, 60))), 1340 + kick(f, hit) * 12, zoomIn(f, hit, 1.2, 1.04), null, kick(f, hit)]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={T_SAO} />
    <Atleta f={f} time={SAO} num="7" x={x} y={2000} h={860} {...DEN} seed={5} run={f < 60 ? 0.7 : 0} gesto={f >= 60 ? 'comemora' : null} expr={f >= 60 ? 'sorriso' : 'curioso'} look={0.5} />
    <Bola x={x + 230 + 20 * Math.sin(f * 0.5)} y={2000 - Math.abs(Math.sin(f * 0.35)) * 60} r={48} f={f} />
    {f < sp - 1 ? <Placa nome="DENÍLSON" cores={SAO.cores} x={1104} y={820} f={f} de={de} size={110} rot={-2} />
      : <Placa nome="SÃO PAULO" cores={SAO.cores} x={1104} y={820} f={f} de={sp} size={104} rot={2} />}
  </Palco>);
};

// 2 — Copa de 98, todos os jogos até a final
const s2 = (f) => {
  const co = wt(2, 'Copa') - 3, to = wt(2, 'todos') - 3, fi = wt(2, 'final') - 3, hit = hitDe(f, [co, to, fi]);
  return (<Palco cam={[lerp(1160, 1060, smooth(ramp(f, 0, 90))), 1330 + kick(f, hit) * 12, zoomIn(f, hit, 1.16, 1.0), null, kick(f, hit)]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={T_BRA} pulo={f >= fi ? 1.2 : 0.6} />
    <Atleta f={f} time={BRA} num="20" x={1000} y={2020 - (f >= fi ? Math.abs(Math.sin((f - fi) * 0.3)) * 40 : 0)} h={880} {...DEN} seed={5} chute={pulse(f, to, 6)} gesto={f >= fi ? 'punho' : null} expr={f >= fi ? 'bravo' : 'curioso'} look={0.5} />
    <Bola x={f >= to ? Math.min(1700, 1220 + (f - to) * 30) : 1220} y={f >= to ? Math.max(1700, 2000 - (f - to) * 12) : 2000} r={48} f={f} />
    {f < to - 1 ? <TextoPalco f={f} t="COPA 98" x={1104} y={830} de={Math.max(2, co)} size={180} rot={-2} cor={AMA} />
      : f < fi - 1 ? <TextoPalco f={f} t="TODOS OS JOGOS" x={1104} y={830} de={to} size={88} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="ATÉ A FINAL" x={1104} y={830} de={fi} size={100} rot={-3} cor={AMA} />}
  </Palco>);
};

// 3 — Betis paga 21,5 milhões de libras
const s3 = (f) => {
  const be = wt(3, 'Betis') - 3, vi = wt(3, 'vinte') - 3, hit = hitDe(f, [be, vi]);
  return (<Palco cam={[lerp(1070, 1120, smooth(ramp(f, 0, 70))), 1290 + kick(f, hit) * 12, zoomIn(f, hit, 1.12, 0.98), null, kick(f, hit)]} luz="vivo">
    <Escritorio luz="dia" f={f} />
    <Pessoa f={f} x={760} y={1980} h={900} {...CARTOLA} roupa="#0b8a3e" seed={3} look={0.6} gesto={f >= vi ? 'aponta' : 'segura'} expr={f >= vi ? 'sorriso' : 'curioso'} />
    <Maleta x={1400} y={1500} s={(0.9 + 0.1 * pulse(f, vi, 8))} aberta={easeOut(ramp(f, vi, vi + 10))} />
    {f < vi - 1 ? <Placa nome="BETIS" cores={BET.cores} x={1104} y={800} f={f} de={be} size={120} rot={-2} />
      : <TextoPalco f={f} t="£ 21,5 MILHÕES" x={1104} y={800} de={vi} size={120} rot={-3} cor={AMA} />}
  </Palco>);
};

// 4 — recorde mundial, mais que o Ronaldo
const s4 = (f) => {
  const re = wt(4, 'Recorde') - 3, ro = wt(4, 'Ronaldo') - 3, hit = hitDe(f, [Math.max(0, re), ro]);
  const a = easeOut(ramp(f, re, re + 14)), b = easeOut(ramp(f, ro - 12, ro + 4));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.1, 0.96), null, kick(f, hit)]} luz="vivo">
    <ContaBg />
    <Barra x={1350} base={1900} h={820 * a} cor="#0b8a3e" />
    <Barra x={860} base={1900} h={740 * b} cor="#1d3f8f" />
    {f >= ro - 12 && <Pessoa f={f} x={560} y={2060} h={700} {...TORC2} roupa="#1d3f8f" seed={4} look={0.6} gesto="ombros" expr="preocupado" />}
    <Pessoa f={f} x={1700} y={2060} h={720} {...TORC} seed={6} flip look={-0.6} gesto={f >= ro ? 'comemora' : 'aponta'} expr={f >= ro ? 'sorriso' : 'curioso'} />
    {f < ro - 1 ? <TextoPalco f={f} t="RECORDE MUNDIAL" x={1104} y={780} de={Math.max(2, re)} size={104} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="MAIS QUE O RONALDO" x={1104} y={780} de={ro} size={64} rot={-2} cor="#ffffff" />}
  </Palco>);
};

// 5 — contrato de 10 anos
const s5 = (f) => {
  const ct = wt(5, 'contrato') - 3, dz = wt(5, 'dez') - 3, hit = hitDe(f, [ct, dz]);
  return (<Palco cam={[lerp(1140, 1080, smooth(ramp(f, 0, 70))), 1290 + kick(f, hit) * 14, zoomIn(f, hit, 1.16, 1.02), null, kick(f, hit)]} luz="vivo">
    <Coletiva cores={['#0b8a3e', '#ffffff']} />
    <Atleta f={f} time={BET} num="7" x={800} y={2040} h={980} {...DEN} seed={5} gesto={f >= dz ? 'comemora' : 'acena'} expr={f >= dz ? 'sorriso' : 'curioso'} look={0.4} />
    <Mesa y={1740} />
    <Contrato x={1430} y={1290} s={(0.62 + 0.2 * easeOut(ramp(f, ct, ct + 10))) * (1 + 0.08 * pulse(f, dz, 8))} rot={4 + 2 * Math.sin(f * 0.12)} />
    {f >= dz - 1 && <TextoPalco f={f} t="10 ANOS" x={1104} y={790} de={dz} size={190} rot={-3} cor={AMA} />}
  </Palco>);
};

// 6 — 35 jogos e só 2 gols
const s6 = (f) => {
  const tr = wt(6, 'trinta') - 3, dg = wt(6, 'gols') - 10, hit = hitDe(f, [tr, dg]);
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 90))), 1330 + kick(f, hit) * 12, zoomIn(f, hit, 1.18, 1.02), null, kick(f, hit)]} luz="tarde">
    <Telao f={f} luz="tarde" torcida={T_BET} />
    {f < dg - 1 ? <TelaoTexto f={f} de={Math.max(2, tr)} linhas={[['35 JOGOS', 170]]} y={820} cor="#ffffff" />
      : <TelaoTexto f={f} de={dg} linhas={[['2 GOLS', 210]]} y={820} cor={VERM} />}
    <Atleta f={f} time={BET} num="7" x={1104} y={2050} h={900} {...DEN} seed={5} gesto={f >= dg ? 'cabeca' : 'cintura'} expr={f >= dg ? 'preocupado' : 'neutro'} look={f >= dg ? 0 : -0.5} />
  </Palco>);
};

// 7 — Betis rebaixado
const s7 = (f) => {
  const pi = wt(7, 'piora') - 3, rb = wt(7, 'rebaixado') - 3, hit = hitDe(f, [pi, rb]);
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.06), 1280 + kick(f, hit) * 18, zoomIn(f, hit, 1.26, 1.1), null, kick(f, hit) * 1.4]} luz="sombrio">
    <Vestiario cores={['#0b8a3e', '#ffffff', '#0b8a3e']} />
    <Atleta f={f} time={BET} num="7" x={1104} y={2060} h={1020} {...DEN} seed={5} gesto={f >= rb ? 'cabeca' : 'maos_peito'} expr={f >= rb ? 'choque' : 'preocupado'} look={0} />
    {f < rb - 1 ? <Placa nome="BETIS" cores={BET.cores} x={1104} y={800} f={f} de={Math.max(2, pi)} size={120} rot={-2} />
      : <TextoPalco f={f} t="REBAIXADO" x={1104} y={800} de={rb} size={108} rot={-4} cor={VERM} />}
  </Palco>);
};

// 8 — emprestado ao Flamengo
const s8 = (f) => {
  const bz = wt(8, 'Brasil') - 3, fl = wt(8, 'Flamengo') - 3, hit = hitDe(f, [bz, fl]), voo = ramp(f, 0, fl);
  return (<Palco cam={[lerp(1180, 1060, smooth(ramp(f, 0, 90))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.14, 1.0), null, kick(f, hit)]} luz="tarde">
    <Rua luz="tarde" f={f} />
    <Aviao x={lerp(2300, -200, voo)} y={lerp(560, 420, voo)} s={0.9} />
    <Atleta f={f} time={f >= fl ? FLA : BET} num="7" x={1104} y={1960 - (f >= fl ? Math.abs(Math.sin((f - fl) * 0.3)) * 45 : 0)} h={900} {...DEN} seed={5} gesto={f >= fl ? 'comemora' : 'acena'} expr={f >= fl ? 'sorriso' : 'curioso'} look={0.4} />
    {f < fl - 1 ? <TextoPalco f={f} t="EMPRESTADO" x={1104} y={800} de={Math.max(2, bz - 10)} size={130} rot={-2} cor="#ffffff" />
      : <Placa nome="FLAMENGO" cores={FLA.cores} x={1104} y={800} f={f} de={fl} size={110} rot={2} />}
  </Palco>);
};

// 9 — fim da história? ainda não
const s9 = (f) => {
  const ai = wt(9, 'Ainda') - 3;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.003 * f)]} luz="vivo" desfoque={14}><Sala luz="tarde" f={f} /></Palco>
    <Close f={f} {...TORC2} expr={f >= ai ? 'sorriso' : 'curioso'} look={f >= ai ? 0 : 0.6} s={0.92 * (1 + 0.003 * f) * (1 + 0.08 * pulse(f, ai, 8))} />
    {f < ai - 1 ? <Texto f={f} linhas={['FIM DA', '*HISTÓRIA*?']} y={400} size={130} de={0} stagger={0} />
      : <Texto f={f} linhas={['*AINDA NÃO*']} y={400} size={150} de={ai} stagger={0} />}
  </>);
};

// 10 — 2002, campeão do mundo
const s10 = (f) => {
  const dd = wt(10, 'dois') - 3, ca = wt(10, 'campeao') - 3, hit = hitDe(f, [dd, ca]);
  return (<Palco cam={[lerp(1150, 1070, smooth(ramp(f, 0, 90))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.2, 1.04), null, kick(f, hit)]} luz="golden">
    <Vestiario cores={['#f7d21e', '#1b7a42', '#1d4fa8']} />
    <Atleta f={f} time={BRA} num="20" x={900} y={2040 - (f >= ca ? Math.abs(Math.sin((f - ca) * 0.3)) * 55 : 0)} h={940} {...DEN} seed={5} gesto={f >= ca ? 'comemora' : 'acena'} expr={f >= ca ? 'sorriso' : 'curioso'} look={0.5} />
    <Trofeu x={1480} y={1700 - 60 * easeOut(ramp(f, ca, ca + 10))} h={500} rot={3 * Math.sin(f * 0.15)} />
    {f >= ca && <Confete f={f} de={ca} />}
    {f < ca - 1 ? <TextoPalco f={f} t="2002" x={1104} y={820} de={Math.max(2, dd)} size={220} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="CAMPEÃO DO MUNDO" x={1104} y={820} de={ca} size={70} rot={-2} cor="#ffffff" />}
  </Palco>);
};

// 11 — saindo do banco
const s11 = (f) => {
  const bc = wt(11, 'banco') - 3, di = wt(11, 'disputou') - 3, hit = hitDe(f, [bc, di]);
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1220 + kick(f, hit) * 10, lerp(0.98, 0.9, easeOut(ramp(f, 0, 12))) * (1 + 0.0016 * f) * (1 + 0.08 * pulse(f, hit, 8)), null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    <rect x={380} y={1700} width={560} height={130} rx={20} fill="#6a4426" stroke={INK} strokeWidth={10} />
    {[0, 1, 2].map((i) => <Pino key={i} f={f} x={480 + i * 180} y={1690} cores={['#f7d21e', '#1b7a42']} de={0} s={70} />)}
    <Pino f={f} x={lerp(660, 1300, easeOut(ramp(f, bc, bc + 14)))} y={lerp(1560, 1180, easeOut(ramp(f, bc, bc + 14)))} cores={['#f7d21e', '#1b7a42']} de={0} rotulo="20" s={110} />
    <Seta f={f} a={[760, 1500]} b={[1200, 1240]} de={bc} duracao={12} />
    {f < di - 1 ? <TextoPalco f={f} t="SAINDO DO BANCO" x={1104} y={760} de={Math.max(2, bc - 8)} size={100} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="EM TODOS" x={1104} y={760} de={di} size={140} rot={-2} cor="#ffffff" />}
  </Palco>);
};

// 12 — no Betis até 2005: 7 dos 10 anos
const s12 = (f) => {
  const ci = wt(12, 'cinco') - 3, se = wt(12, 'sete') - 3, hit = hitDe(f, [ci, se]);
  return (<Palco cam={[lerp(1070, 1110, smooth(ramp(f, 0, 90))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.14, 0.98), null, kick(f, hit)]} luz="tarde">
    <Escritorio luz="tarde" f={f} />
    <Atleta f={f} time={BET} num="7" x={780} y={1990} h={900} {...DEN} seed={5} gesto={f >= se ? 'ombros' : 'cintura'} expr={f >= se ? 'desconfiado' : 'neutro'} look={0.6} />
    <Calendario x={1400} y={1300} dia={f >= se ? '7/10' : '2005'} mes={f >= se ? 'ANOS' : 'ATÉ'} s={0.95 + 0.12 * pop(f, f >= se ? se : ci)} />
    {f >= se - 1 && <TextoPalco f={f} t="7 DE 10 ANOS" x={1104} y={790} de={se} size={120} rot={-3} cor={AMA} />}
    {f < se - 1 && f >= ci - 1 && <TextoPalco f={f} t="ATÉ 2005" x={1104} y={790} de={ci} size={140} rot={-2} cor="#ffffff" />}
  </Palco>);
};

// 13 — Bordeaux, França
const s13 = (f) => {
  const bo = wt(13, 'Bordeaux') - 3, hit = hitDe(f, [2, bo]);
  return (<Palco cam={[lerp(1180, 1060, smooth(ramp(f, 0, 50))), 1320 + kick(f, hit) * 12, zoomIn(f, hit, 1.16, 1.02), null, kick(f, hit)]} luz="vivo">
    <Rua luz="dia" f={f} />
    <Atleta f={f} time={f >= bo ? BOR : BET} num="7" x={lerp(700, 1104, smooth(ramp(f, 0, 30)))} y={1960} h={900} {...DEN} seed={5} walk={f < 30 ? 0.6 : 0} gesto={f >= bo ? 'acena' : null} expr={f >= bo ? 'sorriso' : 'curioso'} look={0.4} />
    {f >= bo - 1 && <Placa nome="BORDEAUX" cores={BOR.cores} x={1104} y={800} f={f} de={bo} size={110} rot={-2} />}
  </Palco>);
};

// 14 — 2009, teste no Bolton
const s14 = (f) => {
  const no = wt(14, 'nove') - 3, bo = wt(14, 'Bolton') - 3, hit = hitDe(f, [no, bo]), emb = Math.abs(Math.sin(f * 0.3)) * 120;
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 90))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.14, 1.0), null, kick(f, hit)]} luz="vivo">
    <Coletiva cores={['#1b2a5c', '#ffffff']} />
    <Atleta f={f} time={BOL} num="?" x={820} y={2040} h={960} {...DEN} seed={5} chute={Math.min(1, pulse(f, Math.floor(f / 18) * 18, 6))} expr="curioso" look={0.4} />
    <Bola x={1000} y={1640 - emb} r={46} f={f} />
    <Pessoa f={f} x={1560} y={2060} h={940} {...AVAL} seed={2} flip look={-0.6} gesto="segura" expr="desconfiado" />
    {f < bo - 1 ? <TextoPalco f={f} t="2009" x={1104} y={790} de={Math.max(2, no)} size={220} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="TESTE NO BOLTON" x={1104} y={790} de={bo} size={100} rot={-2} cor="#ffffff" />}
  </Palco>);
};

// 15 — não é contratado
const s15 = (f) => {
  const nn = wt(15, 'nao') - 3, hit = hitDe(f, [Math.max(0, nn)]);
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.1), 1300 + kick(f, hit) * 18, zoomIn(f, hit, 1.24, 1.1), null, kick(f, hit) * 1.3]} luz="vivo">
    <ContaBg />
    <Pessoa f={f} x={1104} y={2120} h={1000} {...AVAL} seed={2} look={0} gesto="ombros" expr="desconfiado" />
    <Carimbo x={1104} y={1000} f={f} de={Math.max(0, nn)} t="NÃO" />
  </Palco>);
};

// 16 — o ex-mais caro do mundo, recusado num teste
const s16 = (f) => {
  const rc = wt(16, 'recusado') - 3;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.003 * f)]} luz="vivo" desfoque={14}><Coletiva cores={['#1b2a5c', '#ffffff']} /></Palco>
    <Close f={f} {...TORC} expr={f >= rc ? 'choque' : 'preocupado'} look={f >= rc ? 0 : -0.5} s={0.9 * (1 + 0.003 * f) * (1 + 0.08 * pulse(f, rc, 8))} />
    {f < rc - 1 ? <Texto f={f} linhas={['EX-*MAIS CARO*', 'DO MUNDO']} y={400} size={120} de={0} stagger={0} />
      : <Texto f={f} linhas={['*RECUSADO*', 'NUM TESTE']} y={400} size={130} de={rc} stagger={0} />}
  </>);
};

// 17 — pergunta final
const s17 = (f) => {
  const ng = wt(17, 'negocio') - 3;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="noite" torcida={T_BET} /></Palco>
    <Close f={f} {...TORC} expr={f >= ng ? 'sorriso' : 'curioso'} look={f >= ng ? 0 : -0.6} s={0.9 * (1 + 0.002 * f) * (1 + 0.08 * pulse(f, ng, 8))} />
    <Texto f={f} linhas={['O BETIS FEZ', 'BOM *NEGÓCIO*?']} y={400} size={112} de={2} stagger={3} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17];
