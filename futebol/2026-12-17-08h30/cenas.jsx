// BASTIDORES EP. 35 (só registro interno) — Jorginho suspenso 4 meses por doping (17/12/2026 08h30). Tom sério.
import React from 'react';
import {INK, Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Vestiario, Escritorio, Coletiva, Telao, TelaoTexto, Calendario,
  wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const FLA = time('FLAMENGO'), PAL = time('PALMEIRAS');
const TORC = {pele: '#8a5a3c', cabelo: '#1b1410', penteado: 'curto', roupa: '#c8102e', calca: '#2a2d3a'};
const JOG = {pele: '#e8bd96', cabelo: '#3a2a1e', barba: true};
const ADV = {pele: '#c98d62', cabelo: '#2e2420', penteado: 'curto', roupa: '#33425e', calca: '#222a3c', oculos: true};
const JUIZ = {pele: '#e4b48c', cabelo: '#d8d4cc', penteado: 'curto', roupa: '#3a3346', calca: '#222222', velho: true};
const CIENT = {pele: '#a86b45', cabelo: '#1b1410', penteado: 'coque', roupa: '#f7f9fb', calca: '#6f8fae', oculos: true};
const T_FLA = ['#c8102e', '#111111', '#c8102e', '#ffffff'], T_MIX = ['#c8102e', '#111111', '#1b6b3a', '#ffffff'];
const CAPA = 34;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor do Flamengo) -> vestiário: JORGINHO / 4 MESES / DOPING
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_FLA} pulo={0} /></Palco>
    <Close f={f} {...TORC} expr={f < 14 ? 'preocupado' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f + 8} linhas={['JORGINHO FORA', 'POR *4* *MESES*']} y={380} size={108} stagger={0} />
  </>);
  const g = f - CAPA, qu = wt(0, 'quatro') - 3, dp = wt(0, 'doping') - 3, hit = hitDe(f, [CAPA, qu, dp]);
  const z = lerp(1.2, 1.06, easeOut(ramp(g, 0, 12))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(g * 0.05), 1330 + kick(f, hit) * 9, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={FLA.cores} />
    <Atleta f={f} time={FLA} num="" x={1104} y={1960} h={1000} seed={31} {...JOG} look={f >= dp ? 0 : f >= qu ? 0.5 : -0.5}
      gesto={f >= dp ? 'cabeca' : 'ombros'} expr={f >= dp ? 'choque' : 'preocupado'} />
    {f < qu - 2 ? <Placa nome="JORGINHO" cores={FLA.cores} x={1104} y={790} f={f} de={CAPA} size={115} rot={-2} />
      : f < dp - 2 ? <TextoPalco f={f} t="4 MESES" x={1104} y={800} de={qu} size={170} rot={2} cor="#ffd640" />
      : <TextoPalco f={f} t="DOPING" x={1104} y={800} de={dp} size={165} rot={-3} cor="#ff5a4a" />}
  </Palco>);
};

// 1 — laboratório: o exame de outubro acusou diurético
const Frasco = ({x, y, s = 1, cor, nivel = 0.6}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-50} y={-200} width={100} height={200} rx={16} fill="#eef6fb" stroke={INK} strokeWidth={9} />
  <rect x={-42} y={-8 - 180 * nivel} width={84} height={180 * nivel} rx={10} fill={cor} />
  <rect x={-58} y={-235} width={116} height={48} rx={10} fill="#4d79b3" stroke={INK} strokeWidth={9} />
</g>);
const Lab = ({f}) => (<g>
  <rect x={0} y={0} width={2208} height={1600} fill="#cfe4ea" />
  {Array.from({length: 12}, (_, i) => <line key={i} x1={i * 200} y1={0} x2={i * 200} y2={1560} stroke="#b9d3db" strokeWidth={6} />)}
  {Array.from({length: 8}, (_, i) => <line key={i} x1={0} y1={i * 200} x2={2208} y2={i * 200} stroke="#b9d3db" strokeWidth={6} />)}
  <rect x={0} y={1560} width={2208} height={648} fill="#8fa9b5" />
  {[1010, 1290].map((y, j) => (<g key={y}><rect x={380} y={y} width={1450} height={30} fill="#7f97a3" stroke={INK} strokeWidth={8} />
    {Array.from({length: 9}, (_, i) => <Frasco key={i} x={470 + i * 158} y={y} s={0.72} cor={['#f0c64a', '#e58f4a', '#7cc3e0'][(i + j) % 3]} nivel={0.3 + ((i * 7 + j * 3) % 5) * 0.12} />)}</g>))}
</g>);
const s1 = (f) => {
  const ou = wt(1, 'outubro') - 3, se = wt(1, 'semifinal') - 3, di = wt(1, 'diuretico') - 3, hit = hitDe(f, [ou, se, di]);
  const z = lerp(1.2, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1070, 1110, smooth(ramp(f, 0, 110))), 1310 + kick(f, hit) * 9, z * 0.95, null, kick(f, hit) * 0.7]} luz="vivo">
    <Lab f={f} />
    <Pessoa f={f} x={900} y={2030} h={940} seed={7} {...CIENT} look={f >= di ? 0.3 : 1} gesto={f >= ou ? 'aponta' : 'cintura'}
      expr={f >= di ? 'preocupado' : f >= se ? 'desconfiado' : 'curioso'} />
    <rect x={560} y={1760} width={1180} height={60} rx={10} fill="#f4f7fa" stroke={INK} strokeWidth={10} />
    <rect x={590} y={1820} width={1120} height={400} fill="#dbe5ec" stroke={INK} strokeWidth={10} />
    <Frasco x={1400} y={1760} s={1.75 * (1 + 0.08 * pulse(f, hit, 8))} cor={f >= di ? '#ff6a4a' : '#f0c64a'} nivel={0.6} />
    {f < ou - 2 ? null : f < se - 2 ? <TextoPalco f={f} t="OUTUBRO" x={1104} y={800} de={ou} size={150} rot={-2} />
      : f < di - 2 ? <TextoPalco f={f} t="LIBERTADORES" x={1104} y={800} de={se} size={112} rot={2} />
      : <TextoPalco f={f} t="DIURÉTICO" x={1104} y={800} de={di} size={112} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 2 — escritório do advogado: a versão da defesa
const Pote = ({x, y, s}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-90} y={-230} width={180} height={230} rx={26} fill="#e98a3c" stroke={INK} strokeWidth={10} />
  <rect x={-100} y={-290} width={200} height={72} rx={14} fill="#ffffff" stroke={INK} strokeWidth={10} />
  <rect x={-84} y={-170} width={168} height={110} fill="#ffffff" /><path d="M-12,-155 h24 v28 h28 v24 h-28 v28 h-24 v-28 h-28 v-24 h28 Z" fill="#4d79b3" />
</g>);
const s2 = (f) => {
  const co = wt(2, 'contaminacao') - 3, re = wt(2, 'remedio') - 3, ct = wt(2, 'contaminado') - 3, hit = hitDe(f, [co, re, ct]);
  const z = lerp(1.18, 1.04, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1130, 1100, smooth(ramp(f, 0, 100))), 1330 + kick(f, hit) * 9, z * 0.94, null, kick(f, hit) * 0.7]} luz="vivo">
    <Escritorio luz="dia" f={f} />
    <Pessoa f={f} x={780} y={2000} h={900} seed={5} {...ADV} look={f >= ct ? 0 : 0.8} gesto={f >= re ? 'aponta' : 'up'}
      expr={f >= ct ? 'preocupado' : f >= re ? 'curioso' : 'preocupado'} />
    <Atleta f={f} time={FLA} num="" x={1420} y={2000} h={870} seed={31} {...JOG} look={-0.8} gesto={f >= re ? 'ombros' : 'maos_peito'} expr={f >= re ? 'curioso' : 'preocupado'} />
    <rect x={850} y={1790} width={620} height={54} rx={10} fill="#c08a52" stroke={INK} strokeWidth={10} />
    <rect x={890} y={1844} width={540} height={380} fill="#8a5a32" stroke={INK} strokeWidth={10} />
    {f >= re - 2 && <Pote x={1150} y={1792} s={0.95 * pop(f, re) * (1 + 0.1 * pulse(f, ct, 8))} />}
    {f >= co - 2 && (f < re - 2 ? <TextoPalco f={f} t="CONTAMINAÇÃO?" x={1104} y={800} de={co} size={92} rot={-2} cor="#ffd640" />
      : <TextoPalco f={f} t="VERSÃO DA DEFESA" x={1104} y={800} de={re} size={80} rot={2} />)}
  </Palco>);
};

// 3 — tribunal: martelo; 4 MESES -> ATÉ 4 ANOS
const Martelo = ({x, y, a}) => (<g transform={`translate(${x},${y}) rotate(${a})`}>
  <rect x={-14} y={-20} width={300} height={34} rx={14} fill="#a8723f" stroke={INK} strokeWidth={9} transform="translate(20,0)" />
  <rect x={-60} y={-100} width={110} height={200} rx={18} fill="#7e5430" stroke={INK} strokeWidth={10} />
</g>);
const s3 = (f) => {
  const q1 = wt(3, 'quatro') - 3, us = wt(3, 'uso') - 3, q2 = wt(3, 'quatro', 1) - 3, hit = hitDe(f, [q1, us, q2]);
  const z = lerp(1.2, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.001 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const bate = (k) => (f < k - 8 || f > k + 14 ? 0 : f < k ? smooth(ramp(f, k - 8, k - 2)) * (1 - ramp(f, k - 2, k)) : 0);
  const ang = 50 * Math.max(bate(q1), bate(q2));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.045), 1330 + kick(f, hit) * 12, z, null, kick(f, hit) * 0.9]} luz="vivo">
    <Coletiva cores={['#8a5f3c', '#ffffff']} />
    <Pessoa f={f} x={1040} y={2060} h={1010} seed={8} {...JUIZ} look={f >= q2 ? 0 : f >= us ? -0.6 : 0.5}
      gesto={f >= q2 ? 'punho' : f >= us ? 'aponta' : 'segura'} expr={f >= q2 ? 'bravo' : f >= us ? 'desconfiado' : 'preocupado'} />
    <rect x={380} y={1720} width={1450} height={80} rx={12} fill="#a8723f" stroke={INK} strokeWidth={10} />
    <rect x={420} y={1800} width={1370} height={420} fill="#6f4a2a" stroke={INK} strokeWidth={10} />
    <rect x={1370} y={1690} width={170} height={34} rx={10} fill="#5a3a20" stroke={INK} strokeWidth={8} />
    <g transform={`rotate(${ang} 1700 1600)`}><Martelo x={1450} y={1588} a={0} /></g>
    {f < us - 2 ? (f >= q1 - 2 && <TextoPalco f={f} t="4 MESES" x={1104} y={800} de={q1} size={170} rot={-2} cor="#ffd640" />)
      : f < q2 - 2 ? <TextoPalco f={f} t="SE INTENCIONAL" x={1104} y={800} de={us} size={86} rot={2} />
      : <TextoPalco f={f} t="ATÉ 4 ANOS" x={1104} y={800} de={q2} size={125} rot={-2} cor="#ff5a4a" />}
  </Palco>);
};

// 4 — estádio: a Supercopa sem ele; calendário 15 ABR
const s4 = (f) => {
  const su = wt(4, 'Supercopa') - 3, pa = wt(4, 'Palmeiras') - 3, vo = wt(4, 'volta') - 3, qz = wt(4, 'quinze') - 3, hit = hitDe(f, [su, pa, qz]);
  const z = lerp(1.18, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const corre = f < vo;
  return (<Palco cam={[lerp(1060, 1120, smooth(ramp(f, 0, 110))), 1390 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_MIX} pulo={f < vo ? 1 : 0} />
    <Atleta f={f} time={FLA} num="" x={lerp(700, 760, ramp(f, 0, vo))} y={1800} h={560} seed={14} look={1} {...(corre ? {run: 1} : {gesto: 'cintura'})} expr="bravo" pele="#6b4530" cabelo="#151010" />
    <Atleta f={f} time={PAL} num="" x={lerp(1540, 1480, ramp(f, 0, vo))} y={1810} h={560} seed={21} flip look={-1} {...(corre ? {run: 1} : {gesto: 'cintura'})} expr="bravo" pele="#c98d62" cabelo="#1b1410" />
    <Pessoa f={f} x={f < vo ? 1104 : lerp(1104, 900, smooth(ramp(f, vo, vo + 10)))} y={2110} h={860} seed={31} {...JOG} roupa="#8d96a8" calca="#3a4256"
      look={f >= vo ? 0.9 : f >= pa ? 0.5 : -0.5} gesto={f >= qz ? 'cabeca' : f >= vo ? 'aponta' : f >= su ? 'ombros' : 'cintura'} expr={f >= qz ? 'choque' : f >= vo ? 'curioso' : 'preocupado'} />
    {f >= vo - 2 ? <Calendario x={1360} y={1060} dia={f >= qz ? '15' : '...'} mes="ABR" s={1.25 * pop(f, vo) * (1 + 0.08 * pulse(f, qz, 8))} />
      : f >= pa - 2 ? <Placa nome="PALMEIRAS" cores={PAL.cores} x={1104} y={850} f={f} de={pa} size={110} rot={2} />
      : f >= su - 2 && <TextoPalco f={f} t="SUPERCOPA" x={1104} y={850} de={su} size={122} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 5 — telão de dia: CABE RECURSO
const s5 = (f) => {
  const re = wt(5, 'recurso') - 3, ag = wt(5, 'agencia') - 3, hit = hitDe(f, [re, ag]);
  const z = lerp(1.16, 1.02, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1330 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dia">
    <Telao f={f} luz="dia" torcida={T_FLA} />
    <Pessoa f={f} x={800} y={2010} h={840} seed={3} {...TORC} look={f >= ag ? 1 : 0} gesto={f >= ag ? 'ombros' : f >= re ? 'punho' : 'maos_peito'} expr={f >= ag ? 'curioso' : f >= re ? 'desconfiado' : 'preocupado'} />
    <Pessoa f={f} x={1400} y={2020} h={820} seed={9} pele="#e4b48c" cabelo="#7a3a1f" penteado="longo" roupa="#c8102e" calca="#222222" look={f >= ag ? -1 : 0}
      gesto={f >= ag ? 'cintura' : f >= re ? 'aponta' : 'maos_peito'} expr={f >= ag ? 'desconfiado' : 'curioso'} />
    {f >= re - 2 && (f < ag - 2 ? <TelaoTexto f={f} de={re} linhas={[['CABE', 170], ['RECURSO', 170]]} y={740} cor="#ffd640" />
      : <TelaoTexto f={f} de={ag} linhas={[['AINDA PODE', 130], ['MUDAR', 170]]} y={750} />)}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
