// QUEM CAI? EP. 11 — resultado da 38ª: Inter e Botafogo caem, Grêmio escapa (02/12/2026 23h50). f = quadro local (30 fps).
import React from 'react';
import {Palco, Atleta, Pessoa, Close, Texto, Selo, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Vestiario, ContaBg, Pino,
  wt, time, lerp, ramp, smooth, easeOut, pop, pulse, kick, INK} from '../kit';

const INT = time('INTERNACIONAL'), CRU = time('CRUZEIRO'), BOT = time('BOTAFOGO'), SAN = time('SANTOS'), GRE = time('GRÊMIO'), MIR = time('MIRASSOL');
const TORC_INT = {pele: '#e6bc98', cabelo: '#3a2414', penteado: 'curto', roupa: '#c8102e', calca: '#111111'};
const TORCIDA_INT = ['#c8102e', '#ffffff', '#c8102e', '#c8102e'];
const TORCIDA_CRU = ['#1d4fa8', '#ffffff', '#1d4fa8', '#1d4fa8'];
const TORCIDA_SAN = ['#ffffff', '#111111', '#ffffff', '#ffffff'];
const TORCIDA_GRE = ['#1e6fbf', '#111111', '#1e6fbf', '#ffffff'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor colorado em choque) + jogador do Inter lamentando no estádio à noite
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA_INT} /></Palco>
    <Close f={f} {...TORC_INT} expr="choque" look={0} s={0.92} />
    <Selo f={f} t="QUEM CAI? · EP. 11" y={300} size={64} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['O INTER', '*CAIU*!']} y={430} size={130} stagger={0} />
  </>);
  const bo = wt(0, 'Botafogo') - 3, g = f - CAPA;
  const z = lerp(1.3, 1.1, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, bo, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(g * 0.05), 1420 + kick(f, bo) * 10, z, null, kick(f, bo) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA_INT} />
    <Atleta f={f} time={INT} x={f >= bo ? 820 : 1104} y={2050} h={880} seed={6} num="9" look={f >= bo ? 1 : 0} gesto="cabeca"
      expr={f >= bo ? 'medo' : 'preocupado'} pele="#8a5a3c" cabelo="#151010" />
    {f >= bo && <Atleta f={f} time={BOT} x={1420} y={2050} h={880} seed={3} num="7" flip look={-1} gesto="maos_peito" expr="choque" />}
    {f < bo - 2 ? <TextoPalco f={f} t="SÉRIE B" x={1104} y={860} de={CAPA} size={150} rot={-3} />
      : <Placa nome="BOTAFOGO" cores={BOT.cores} x={1104} y={860} f={f} de={bo} size={100} rot={2} />}
  </Palco>);
};

// 1 — telão do Mineirão: Inter saiu na frente, perdeu de 3 a 2
const s1 = (f) => {
  const mi = wt(1, 'Mineirao') - 3, fr = wt(1, 'frente') - 3, pe = wt(1, 'perdeu') - 3, d = wt(1, 'dois') - 3, hit = hitDe(f, [mi, fr, d]);
  const z = lerp(1.12, 0.98, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, d, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.04), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA_CRU} />
    <Atleta f={f} time={CRU} x={760} y={2080} h={820} seed={4} num="10" look={1} gesto={f >= pe ? 'comemora' : 'cintura'}
      expr={f >= pe ? 'sorriso' : 'preocupado'} />
    <Atleta f={f} time={INT} x={1450} y={2080} h={820} seed={7} num="9" flip look={-1} gesto={f >= pe ? 'cabeca' : 'punho'}
      expr={f >= d ? 'choque' : f >= pe ? 'preocupado' : 'sorriso'} pele="#8a5a3c" cabelo="#151010" />
    {f < fr - 2 ? (f >= mi - 2 && <TelaoTexto f={f} de={mi} linhas={[['MINEIRÃO', 140]]} y={790} />)
      : f < d - 2 ? <TelaoTexto f={f} de={fr} linhas={[['INTER 1 x 0', 140]]} y={790} />
        : <TelaoTexto f={f} de={d} linhas={[['CRUZEIRO 3 x 2', 96]]} y={790} cor="#ffd640" />}
  </Palco>);
};

// 2 — vestiário do Inter: 2ª queda, Série B
const s2 = (f) => {
  const se = wt(2, 'segunda') - 3, sb = wt(2, 'Serie') - 3, hit = hitDe(f, [se, sb]);
  const z = lerp(1.08, 1.22, smooth(ramp(f, 0, sb + 10))) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104, 1300 + kick(f, hit, 1.1) * 10, z, null, kick(f, hit, 1.1) * 1.0]} luz={f >= sb ? 'sombrio' : 'vivo'}>
    <Vestiario cores={INT.cores} />
    <Atleta f={f} time={INT} x={800} y={1800} h={860} seed={6} num="9" look={0.5} gesto={f >= sb ? 'cabeca' : 'maos_peito'}
      expr={f >= sb ? 'medo' : 'preocupado'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={INT} x={1410} y={1800} h={860} seed={9} num="5" flip look={-0.5} gesto={f >= se ? 'cabeca' : 'ombros'}
      expr={f >= se ? 'preocupado' : 'desconfiado'} pele="#e4b48c" cabelo="#3a2414" />
    {f < sb - 2 ? (f >= se - 2 && <TextoPalco f={f} t="2ª QUEDA" x={1104} y={860} de={se} size={170} />)
      : <TextoPalco f={f} t="SÉRIE B" x={1104} y={860} de={sb} size={170} rot={-3} />}
  </Palco>);
};

// 3 — Vila (estádio de dia, torcida do Santos): Botafogo perde e cai
const s3 = (f) => {
  const sa = wt(3, 'Santos') - 3, vi = wt(3, 'Vila') - 3, ca = wt(3, 'cai') - 3, hit = hitDe(f, [sa, vi, ca]);
  const z = lerp(1.15, 1.02, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, ca, 8));
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 80))), 1440 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={TORCIDA_SAN} />
    <Atleta f={f} time={SAN} x={1450} y={1990} h={780} seed={5} num="11" flip look={-1} gesto={f >= sa ? 'comemora' : 'cintura'}
      expr={f >= sa ? 'sorriso' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={BOT} x={760} y={1990} h={820} seed={3} num="7" look={1} gesto={f >= ca ? 'cabeca' : 'ombros'}
      expr={f >= ca ? 'choque' : 'preocupado'} />
    {f < vi - 2 ? (f >= sa - 2 && <Placa nome="x SANTOS" cores={SAN.cores} x={1104} y={860} f={f} de={sa} size={100} rot={-2} />)
      : f < ca - 2 ? <Placa nome="VILA" cores={SAN.cores} x={1104} y={860} f={f} de={vi} size={110} rot={2} />
        : <TextoPalco f={f} t="CAIU" x={1104} y={860} de={ca} size={190} rot={-3} />}
  </Palco>);
};

// 4 — conta: o Z4 fechado (Remo, Chapecoense, Botafogo, Inter) em pinos coloridos, sem escudos
const Z4 = [['REMO', ['#1a2a6c', '#ffffff']], ['CHAPECOENSE', ['#1a7a3c', '#ffffff']], ['BOTAFOGO', ['#111111', '#ffffff']], ['INTERNACIONAL', ['#c8102e', '#ffffff']]];
const s4 = (f) => {
  const re = wt(4, 'Remo') - 3, ch = wt(4, 'Chapecoense') - 3, qu = wt(4, 'quatro') - 3, hit = hitDe(f, [re, ch, qu]);
  const z = lerp(1.05, 0.96, smooth(ramp(f, 0, 60))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, qu, 8));
  const des = [re, ch, qu - 8, qu - 4];
  return (<Palco cam={[1104 - 25 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <ContaBg />
    {Z4.map(([n, c], i) => (f >= des[i] && <g key={i} transform={`translate(${[820, 1388][i % 2]},${[1090, 1460][Math.floor(i / 2)]}) scale(${0.95 * pop(f, des[i])})`}>
      <rect x={-140} y={-170} width={280} height={340} rx={30} fill={c[0]} stroke={INK} strokeWidth={12} />
      <rect x={-140} y={-30} width={280} height={60} fill={c[1]} />
      <path d="M -70 120 L 70 120 L 0 220 Z" fill="#ff3b3b" stroke={INK} strokeWidth={8} /></g>))}
    {f < ch - 2 ? (f >= re - 2 && <Placa nome="REMO" cores={['#1a2a6c', '#ffffff']} x={1104} y={720} f={f} de={re} size={100} rot={-2} />)
      : f < qu - 2 ? <Placa nome="CHAPECOENSE" cores={['#1a7a3c', '#ffffff']} x={1104} y={720} f={f} de={ch} size={84} rot={2} />
        : <TextoPalco f={f} t="Z4" x={1104} y={740} de={qu} size={240} />}
  </Palco>);
};

// 5 — Arena do Grêmio (golden): 1 a 0 no Mirassol e escapou
const s5 = (f) => {
  const gr = wt(5, 'Gremio') - 3, ze = wt(5, 'zero') - 3, es = wt(5, 'escapou') - 3, hit = hitDe(f, [ze, es]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, es, 8));
  const pulo = f >= es ? Math.abs(Math.sin(f * 0.3)) * 50 : 0;
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.05), 1440 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={TORCIDA_GRE} />
    <Atleta f={f} time={GRE} x={800} y={2030 - pulo} h={860} seed={6} num="4" look={1} gesto={f >= es ? 'comemora' : f >= ze ? 'punho' : 'cintura'}
      expr={f >= ze ? 'sorriso' : 'preocupado'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={MIR} x={1450} y={2030} h={800} seed={4} num="8" flip look={-1} gesto={f >= ze ? 'maos_peito' : 'cintura'}
      expr={f >= ze ? 'preocupado' : 'neutro'} />
    {f < ze - 2 ? (f >= gr - 2 && <Placa nome="GRÊMIO" cores={GRE.cores} x={1104} y={860} f={f} de={gr} size={110} rot={-2} />)
      : f < es - 2 ? <TextoPalco f={f} t="1 x 0" x={1104} y={860} de={ze} size={220} />
        : <TextoPalco f={f} t="ESCAPOU!" x={1104} y={860} de={es} size={150} rot={-3} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
