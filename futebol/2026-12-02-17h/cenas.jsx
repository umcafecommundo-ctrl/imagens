// RAIO-X EP. 10 — Grêmio x Mirassol hoje 21h30 na Arena (02/12/2026 17h). f = quadro local da cena (30 fps).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, Selo, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta,
  Vestiario, ContaBg, Calendario,
  wt, time, lerp, ramp, smooth, easeOut, pop, pulse, kick, INK} from '../kit';

const GRE = time('GRÊMIO'), MIR = time('MIRASSOL'), COR = time('CORINTHIANS');
const TORC_GRE = {pele: '#e6bc98', cabelo: '#3a2414', penteado: 'curto', roupa: '#1e6fbf', calca: '#111111'};
const TORCIDA_GRE = ['#1e6fbf', '#111111', '#1e6fbf', '#ffffff'];
const TORCIDA_MIR = ['#f4d03f', '#1a7a3c', '#f4d03f', '#f4d03f'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor gremista com medo) + jogador do Grêmio no estádio à noite
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA_GRE} /></Palco>
    <Close f={f} {...TORC_GRE} expr="medo" look={0} s={0.92} />
    <Selo f={f} t="RAIO-X · EP. 10" y={300} size={64} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['O GRÊMIO', 'CAI *HOJE*?']} y={430} size={124} stagger={0} />
  </>);
  const pr = wt(0, 'prancheta') - 3, g = f - CAPA;
  const z = lerp(1.3, 1.1, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, pr, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(g * 0.05), 1420 + kick(f, pr) * 10, z, null, kick(f, pr) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA_GRE} />
    <Atleta f={f} time={GRE} x={1104} y={2050} h={880} seed={6} num="10" look={f >= pr ? 1 : -1} gesto={f >= pr ? 'aponta' : 'cabeca'}
      expr={f >= pr ? 'desconfiado' : 'preocupado'} pele="#8a5a3c" cabelo="#151010" />
    <TextoPalco f={f} t="CAI HOJE?" x={1104} y={860} de={CAPA} size={140} rot={-3} />
  </Palco>);
};

// 1 — calendário: hoje, Arena, x Mirassol, 21h30
const s1 = (f) => {
  const ar = wt(1, 'Arena') - 3, mi = wt(1, 'Mirassol') - 3, me = wt(1, 'meia') - 3, hit = hitDe(f, [ar, mi, me]);
  const z = lerp(1.12, 0.98, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, me, 8));
  return (<Palco cam={[1104 - 25 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <ContaBg />
    <Calendario x={1360} y={1080} dia={2} mes="DEZ" s={1.1 * (1 + 0.08 * pulse(f, ar, 8))} />
    <Pessoa f={f} x={790} y={1820} h={860} {...TORC_GRE} seed={3} look={1} gesto={f >= me ? 'punho' : f >= ar ? 'aponta' : 'cintura'}
      expr={f >= me ? 'preocupado' : 'curioso'} />
    {f < mi - 2 ? (f >= ar - 2 && <Placa nome="ARENA" cores={GRE.cores} x={1104} y={760} f={f} de={ar} size={110} rot={-2} />)
      : f < me - 2 ? <Placa nome="x MIRASSOL" cores={MIR.cores} x={1104} y={760} f={f} de={mi} size={96} rot={2} />
        : <TextoPalco f={f} t="21H30" x={1104} y={760} de={me} size={180} rot={-2} />}
  </Palco>);
};

// 2 — vestiário do Grêmio: 41 pontos, só a vitória serve
const s2 = (f) => {
  const qu = wt(2, 'quarenta') - 3, vi = wt(2, 'vitoria') - 3, hit = hitDe(f, [qu, vi]);
  const z = lerp(1.08, 1.2, smooth(ramp(f, 0, vi + 10))) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104, 1300 + kick(f, hit, 1.1) * 10, z, null, kick(f, hit, 1.1) * 1.0]} luz={f >= vi ? 'sombrio' : 'vivo'}>
    <Vestiario cores={GRE.cores} />
    <Atleta f={f} time={GRE} x={800} y={1800} h={860} seed={6} num="10" look={0.5} gesto={f >= vi ? 'punho' : f >= qu ? 'cabeca' : 'cintura'}
      expr={f >= vi ? 'bravo' : f >= qu ? 'preocupado' : 'neutro'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={GRE} x={1410} y={1800} h={860} seed={9} num="5" flip look={-0.5} gesto={f >= vi ? 'punho' : 'maos_peito'}
      expr={f >= vi ? 'bravo' : 'preocupado'} pele="#e4b48c" cabelo="#3a2414" />
    {f < vi - 2 ? (f >= qu - 2 && <TextoPalco f={f} t="41" x={1104} y={860} de={qu} size={260} />)
      : <TextoPalco f={f} t="SÓ VITÓRIA" x={1104} y={860} de={vi} size={112} rot={-3} />}
  </Palco>);
};

// 3 — telão: Mirassol 44, empate basta
const s3 = (f) => {
  const qu = wt(3, 'quatro') - 3, em = wt(3, 'empate') - 3, hit = hitDe(f, [qu, em]);
  const z = lerp(0.96, 1.05, smooth(ramp(f, 0, em + 8))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, em, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.04), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="golden">
    <Telao f={f} luz="tarde" torcida={TORCIDA_MIR} />
    <Atleta f={f} time={MIR} x={760} y={2080} h={820} seed={4} num="8" look={1} gesto={f >= em ? 'comemora' : 'cintura'}
      expr={f >= em ? 'sorriso' : 'curioso'} />
    <Atleta f={f} time={MIR} x={1450} y={2080} h={820} seed={7} num="11" flip look={-1} gesto={f >= em ? 'up' : 'ombros'}
      expr={f >= em ? 'sorriso' : 'neutro'} pele="#8a5a3c" cabelo="#151010" />
    {f < em - 2 ? (f >= qu - 2 && <TelaoTexto f={f} de={qu} linhas={[['MIRASSOL 44', 140]]} y={790} />)
      : <TelaoTexto f={f} de={em} linhas={[['EMPATE BASTA', 140]]} y={790} cor="#ffd640" />}
  </Palco>);
};

// 4 — prancheta do Grêmio: sem Wallace (zagueiro), expulso
const PINOS = [[1104, 1840, '1'], [600, 1500, '2'], [930, 1560, '3'], [1280, 1560, '4'], [1610, 1500, '6'],
  [800, 1150, '5'], [1104, 1200, '8'], [1410, 1150, '7'], [650, 760, '11'], [1104, 700, '9'], [1560, 760, '10']];
const s4 = (f) => {
  const wa = wt(4, 'Wallace') - 3, ex = wt(4, 'expulso') - 3, co = wt(4, 'Corinthians') - 3, hit = hitDe(f, [wa, ex, co]);
  const t = smooth(ramp(f, 0, wa + 6));
  const nx = 1280, ny = 1560;
  const z = lerp(1.0, 1.25, t) * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, hit, 6));
  return (<Palco cam={[lerp(1104, nx - 100, t), lerp(1300, ny - 260, t) + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    {PINOS.map(([x, y, r], i) => <Pino key={i} f={f} x={x} y={y} cores={GRE.cores} rotulo={r} de={i * 1.5} s={78} />)}
    <Seta f={f} a={[600, 1440]} b={[650, 850]} de={8} duracao={14} />
    {f >= wa && <g transform={`translate(${nx},${ny}) scale(${pop(f, wa)})`}>
      <circle r={120} fill="none" stroke="#ff3b3b" strokeWidth={18} />
      <line x1={-90} y1={-90} x2={90} y2={90} stroke="#ff3b3b" strokeWidth={22} strokeLinecap="round" />
      <line x1={90} y1={-90} x2={-90} y2={90} stroke="#ff3b3b" strokeWidth={22} strokeLinecap="round" /></g>}
    {f >= ex && <g transform={`translate(${nx + 170},${ny - 230}) rotate(${12 + 4 * Math.sin(f * 0.3)}) scale(${pop(f, ex)})`}>
      <rect x={-70} y={-100} width={140} height={200} rx={14} fill="#e8202a" stroke={INK} strokeWidth={10} /></g>}
    {f < ex - 2 ? (f >= wa - 2 && <Placa nome="SEM WALLACE" cores={GRE.cores} x={lerp(1104, nx - 100, t)} y={1000} f={f} de={wa} size={90} rot={-2} />)
      : f < co - 2 ? <TextoPalco f={f} t="EXPULSO" x={lerp(1104, nx - 100, t)} y={1000} de={ex} size={140} rot={2} />
        : <Placa nome="x CORINTHIANS" cores={COR.cores} x={lerp(1104, nx - 100, t)} y={1000} f={f} de={co} size={72} rot={-2} />}
  </Palco>);
};

// 5 — estádio de dia: Mirassol perde 2 suspensos pelo 3º amarelo
const s5 = (f) => {
  const d2 = wt(5, 'dois') - 3, su = wt(5, 'suspensos') - 3, am = wt(5, 'amarelo') - 3, hit = hitDe(f, [d2, su, am]);
  const z = lerp(1.15, 1.02, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, am, 8));
  const cartao = (dx, de, rot) => (f >= de && <g transform={`translate(${1104 + dx},${1090}) rotate(${rot + 3 * Math.sin(f * 0.25)}) scale(${pop(f, de)})`}>
    <rect x={-80} y={-115} width={160} height={230} rx={16} fill="#ffd21f" stroke={INK} strokeWidth={10} /></g>);
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 80))), 1440 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={TORCIDA_MIR} />
    <Atleta f={f} time={MIR} x={760} y={1990} h={780} seed={4} num="2" look={1} gesto={f >= su ? 'cabeca' : 'cintura'}
      expr={f >= am ? 'choque' : f >= su ? 'preocupado' : 'curioso'} />
    <Atleta f={f} time={MIR} x={1450} y={1990} h={780} seed={8} num="4" flip look={-1} gesto={f >= su ? 'maos_peito' : 'ombros'}
      expr={f >= am ? 'medo' : 'preocupado'} pele="#8a5a3c" cabelo="#151010" />
    {cartao(-170, am, -10)}{cartao(170, am + 4, 10)}
    {f < su - 2 ? (f >= d2 - 2 && <TextoPalco f={f} t="- 2" x={1104} y={860} de={d2} size={240} />)
      : <TextoPalco f={f} t="SUSPENSOS" x={1104} y={830} de={su} size={115} rot={-2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
