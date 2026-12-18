// BASTIDORES EP. 36 (só registro interno) — Santos x Everton (CHI) na pré-Libertadores 2027 (18/12/2026 08h30).
import React from 'react';
import {INK, Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Vestiario, Coletiva, Telao, TelaoTexto, Calendario,
  Prancheta, Pino, Seta, wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const SAN = time('SANTOS'), EVE = time('EVERTON'), AME = time('AMÉRICA DE CALI'), COQ = time('COQUIMBO');
const TORC = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#ffffff', calca: '#2a2d3a'};
const T_SAN = ['#ffffff', '#111111', '#ffffff', '#111111'], T_MIX = ['#ffffff', '#111111', '#1d3f8f', '#f2c230'];
const CAPA = 34;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor do Santos) -> estádio: SANTOS / GRUPOS?
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="noite" torcida={T_SAN} pulo={0} /></Palco>
    <Close f={f} {...TORC} expr={f < 14 ? 'curioso' : 'preocupado'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f + 8} linhas={['SANTOS AINDA', 'FORA DOS *GRUPOS*']} y={380} size={94} stagger={0} />
  </>);
  const g = f - CAPA, li = wt(0, 'Libertadores') - 3, gr = wt(0, 'grupos') - 3, hit = hitDe(f, [CAPA, li, gr]);
  const z = lerp(1.2, 1.05, easeOut(ramp(g, 0, 12))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 9, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_SAN} pulo={f < gr ? 1 : 0} />
    <Atleta f={f} time={SAN} num="10" x={1104} y={1990} h={900} seed={31} pele="#8a5a3c" cabelo="#151010" look={f >= gr ? 0.4 : -0.4}
      gesto={f >= gr ? 'ombros' : 'comemora'} expr={f >= gr ? 'desconfiado' : 'sorriso'} />
    {f < li - 2 ? <Placa nome="SANTOS" cores={SAN.cores} x={1104} y={820} f={f} de={CAPA} size={120} rot={-2} />
      : f < gr - 2 ? <TextoPalco f={f} t="LIBERTADORES" x={1104} y={820} de={li} size={118} rot={2} cor="#ffd640" />
      : <TextoPalco f={f} t="AINDA NÃO" x={1104} y={820} de={gr} size={140} rot={-2} cor="#ff5a4a" />}
  </Palco>);
};

// 1 — sala do sorteio: pote com bolinhas -> EVERTON (CHILE)
const Pote = ({f, x, y}) => (<g transform={`translate(${x},${y})`}>
  <ellipse cx={0} cy={0} rx={260} ry={300} fill="#dff1fb" fillOpacity={0.7} stroke={INK} strokeWidth={10} />
  {Array.from({length: 11}, (_, i) => <circle key={i} cx={Math.sin(i * 2.1 + f * 0.25) * 150} cy={60 + Math.cos(i * 1.7 + f * 0.2) * 150} r={48} fill={['#ffd640', '#ffffff', '#7cc3e0'][i % 3]} stroke={INK} strokeWidth={7} />)}
  <rect x={-150} y={-330} width={300} height={60} rx={16} fill="#3a3f52" stroke={INK} strokeWidth={9} />
</g>);
const s1 = (f) => {
  const so = wt(1, 'sorteio') - 3, ev = wt(1, 'Everton') - 3, ch = wt(1, 'Chile') - 3, hit = hitDe(f, [so, ev, ch]);
  const z = lerp(1.2, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const bolaY = lerp(1330, 1020, smooth(ramp(f, ev - 14, ev - 2)));
  return (<Palco cam={[lerp(1070, 1120, smooth(ramp(f, 0, 110))), 1330 + kick(f, hit) * 9, z * 0.95, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={['#1d4f8a', '#ffffff']} />
    <Pote f={f} x={1450} y={1420} />
    <Pessoa f={f} x={760} y={2020} h={930} seed={8} pele="#e4b48c" cabelo="#3a2a1e" penteado="curto" roupa="#2e3a52" calca="#1c2233" oculos
      look={f >= ev ? 0.8 : 0.3} gesto={f >= ev ? 'aponta' : 'segura'} expr={f >= ch ? 'sorriso' : f >= ev ? 'curioso' : 'neutro'} />
    <rect x={380} y={1740} width={1450} height={70} rx={12} fill="#3a3f52" stroke={INK} strokeWidth={10} />
    <rect x={420} y={1810} width={1370} height={420} fill="#1c1f2b" stroke={INK} strokeWidth={10} />
    {f >= ev - 16 && f < ev - 2 && <circle cx={1450} cy={bolaY} r={60} fill="#ffd640" stroke={INK} strokeWidth={8} />}
    {f < so - 2 ? null : f < ev - 2 ? <TextoPalco f={f} t="SORTEIO" x={1104} y={800} de={so} size={150} rot={-2} />
      : f < ch - 2 ? <Placa nome="EVERTON" cores={EVE.cores} x={1104} y={800} f={f} de={ev} size={118} rot={2} />
      : <TextoPalco f={f} t="DO CHILE" x={1104} y={800} de={ch} size={150} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 2 — estádio de dia: Santos x Everton; calendário FEV; volta EM CASA
const s2 = (f) => {
  const fe = wt(2, 'fevereiro') - 3, vo = wt(2, 'volta') - 3, ca = wt(2, 'casa') - 3, hit = hitDe(f, [fe, vo, ca]);
  const z = lerp(1.18, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1060, 1130, smooth(ramp(f, 0, 120))), 1390 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Estadio f={f} luz={f >= vo ? 'noite' : 'dia'} torcida={f >= vo ? T_SAN : T_MIX} pulo={f >= ca ? 1 : 0} />
    <Atleta f={f} time={SAN} num="" x={lerp(640, 720, ramp(f, 0, vo))} y={1960} h={820} seed={14} look={1} {...(f < vo ? {run: 1} : {gesto: f >= ca ? 'comemora' : 'cintura'})}
      expr={f >= ca ? 'sorriso' : 'curioso'} pele="#6b4530" cabelo="#151010" />
    <Atleta f={f} time={EVE} num="" x={lerp(1580, 1500, ramp(f, 0, vo))} y={1970} h={820} seed={21} flip look={-1} {...(f < vo ? {run: 1} : {gesto: 'cintura'})}
      expr={f >= ca ? 'preocupado' : 'bravo'} pele="#c98d62" cabelo="#1b1410" />
    {f < fe - 2 ? <TextoPalco f={f} t="IDA: FORA" x={1104} y={830} de={0} size={140} rot={-2} />
      : f < vo - 2 ? <TextoPalco f={f} t="FEVEREIRO" x={1104} y={830} de={fe} size={140} rot={2} cor="#ffd640" />
      : f < ca - 2 ? <TextoPalco f={f} t="VOLTA" x={1104} y={830} de={vo} size={150} rot={2} />
      : <TextoPalco f={f} t="EM CASA" x={1104} y={830} de={ca} size={160} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 3 — prancheta: o caminho, SANTOS -> ? (AMÉRICA DE CALI ou COQUIMBO) -> MARÇO
const s3 = (f) => {
  const ca = wt(3, 'Cali') - 3, co = wt(3, 'Coquimbo') - 3, ma = wt(3, 'marco') - 3, hit = hitDe(f, [ca, co, ma]);
  const z = lerp(1.16, 1.02, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1230 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Prancheta />
    <Pino f={f} x={720} y={1380} cores={SAN.cores} de={0} s={120} />
    <Seta f={f} a={[850, 1380]} b={[1300, 1380]} de={4} duracao={14} />
    <Pino f={f} x={1480} y={1180} cores={AME.cores} de={ca} s={120} />
    <Pino f={f} x={1480} y={1600} cores={COQ.cores} de={co} s={120} />
    {f < ca - 2 ? <TextoPalco f={f} t="SE PASSAR..." x={1104} y={830} de={6} size={120} rot={-2} />
      : f < co - 2 ? <Placa nome="AMÉRICA DE CALI" cores={AME.cores} x={1104} y={830} f={f} de={ca} size={84} rot={2} />
      : f < ma - 2 ? <Placa nome="COQUIMBO" cores={COQ.cores} x={1104} y={830} f={f} de={co} size={110} rot={-2} />
      : <TextoPalco f={f} t="MARÇO" x={1104} y={830} de={ma} size={160} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 4 — vestiário: cair na 3ª fase = SUL-AMERICANA
const s4 = (f) => {
  const te = wt(4, 'terceira') - 3, su = wt(4, 'Sul-Americana') - 3, hit = hitDe(f, [te, su]);
  const z = lerp(1.2, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1140, 1090, smooth(ramp(f, 0, 90))), 1330 + kick(f, hit) * 9, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={SAN.cores} />
    <Atleta f={f} time={SAN} num="" x={880} y={1960} h={960} seed={41} pele="#e8bd96" cabelo="#3a2a1e" look={f >= su ? 0.5 : -0.3}
      gesto={f >= su ? 'cabeca' : 'cintura'} expr={f >= su ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={SAN} num="" x={1420} y={1990} h={920} seed={42} flip pele="#6b4530" cabelo="#151010" look={-0.6}
      gesto={f >= su ? 'ombros' : 'maos_peito'} expr={f >= su ? 'preocupado' : 'curioso'} />
    {f < te - 2 ? null : f < su - 2 ? <TextoPalco f={f} t="CAIU NA 3ª FASE?" x={1104} y={800} de={te} size={96} rot={-2} />
      : <TextoPalco f={f} t="SUL-AMERICANA" x={1104} y={800} de={su} size={96} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 5 — telão: 2 MATA-MATAS -> 4 JOGOS -> 2021
const s5 = (f) => {
  const d = wt(5, 'dois') - 3, q = wt(5, 'quatro') - 3, ul = wt(5, 'ultima') - 3, v = wt(5, 'vinte') - 3, hit = hitDe(f, [d, q, v]);
  const z = lerp(1.16, 1.02, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1330 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dia">
    <Telao f={f} luz="noite" torcida={T_SAN} />
    <Pessoa f={f} x={800} y={2010} h={840} seed={3} {...TORC} look={f >= v ? 1 : 0} gesto={f >= v ? 'cabeca' : f >= q ? 'aponta' : 'maos_peito'}
      expr={f >= v ? 'choque' : f >= ul ? 'curioso' : 'neutro'} />
    <Pessoa f={f} x={1400} y={2020} h={820} seed={9} pele="#e4b48c" cabelo="#7a3a1f" penteado="longo" roupa="#111111" calca="#222222" look={f >= v ? -1 : 0}
      gesto={f >= v ? 'maos_peito' : 'cintura'} expr={f >= v ? 'preocupado' : 'curioso'} />
    {f < d - 2 ? null : f < q - 2 ? <TelaoTexto f={f} de={d} linhas={[['2', 190], ['MATA-MATAS', 120]]} y={740} cor="#ffd640" />
      : f < ul - 2 ? <TelaoTexto f={f} de={q} linhas={[['4', 190], ['JOGOS', 150]]} y={740} />
      : f < v - 2 ? <TelaoTexto f={f} de={ul} linhas={[['ÚLTIMA VEZ', 120], ['NOS GRUPOS', 120]]} y={750} />
      : <TelaoTexto f={f} de={v} linhas={[['2021', 230]]} y={760} cor="#ffd640" />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
