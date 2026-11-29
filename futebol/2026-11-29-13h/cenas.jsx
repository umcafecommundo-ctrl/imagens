// RAIO-X EP. 9 — Corinthians x Grêmio (29/11/2026 13h). f = quadro local da cena (30 fps).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, Selo, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta,
  Coletiva, Mesa, Vestiario, ContaBg, Foco, Confete, Explosao, LinhasVel,
  wt, boca, time, lerp, ramp, smooth, easeOut, pop, pulse, kick, INK} from '../kit';

const COR = time('CORINTHIANS'), GRE = time('GRÊMIO'), MIR = time('MIRASSOL'), INT = time('INTERNACIONAL');
const TORC_COR = {pele: '#e0b08a', cabelo: '#2a1a10', penteado: 'curto', roupa: '#111111', calca: '#3a3a44'};
const TORCIDA_MIX = ['#ffffff', '#1e6fbf', '#111111'];
const TEC1 = {pele: '#8a5a3c', cabelo: '#151010', penteado: 'careca', roupa: '#1e2530', calca: '#1e2530'};
const CAPA = 36;

// ---------------------------------------------------------------- cenas
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA_MIX} /></Palco>
    <Close f={f} {...TORC_COR} expr="preocupado" look={0} s={0.92} />
    <Selo f={f} t="RAIO-X · EP. 9" y={300} size={64} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['QUEM VENCE O', 'DUELO DA *QUEDA*?']} y={430} size={112} stagger={0} />
  </>);
  const gr = wt(0, 'Gremio') - 3, qu = wt(0, 'queda') - 3, g = f - CAPA;
  return (<Palco cam={[1104 + 30 * Math.sin(g * 0.05), 1440 + kick(f, qu) * 10, 1.12 * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, qu, 8)), null, kick(f, qu)]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA_MIX} />
    <Atleta f={f} time={COR} x={820} y={2020} h={860} seed={3} num="9" look={1} gesto={f >= qu ? 'punho' : 'cintura'} expr={f >= qu ? 'bravo' : 'desconfiado'} pele="#e0b08a" cabelo="#2a1a10" />
    <Atleta f={f} time={GRE} x={1390} y={2020} h={860} seed={6} num="10" flip look={-1} gesto={f >= gr ? 'aponta' : 'cintura'} expr={f >= qu ? 'bravo' : 'desconfiado'} pele="#8a5a3c" cabelo="#151010" />
    {f < gr - 2 ? <Placa nome="CORINTHIANS" cores={COR.cores} x={1104} y={860} f={f} de={CAPA} size={84} rot={-2} />
      : f < qu - 2 ? <Placa nome="x GRÊMIO" cores={GRE.cores} x={1104} y={860} f={f} de={gr} size={90} rot={2} />
        : <TextoPalco f={f} t="QUEDA?" x={1104} y={860} de={qu} size={170} rot={-3} />}
  </Palco>);
};

const s1 = (f) => {
  const qu = wt(1, 'quarenta') - 3, mi = wt(1, 'Mirassol') - 3, hit = Math.max(0, ...[qu, mi].filter((x) => f >= x));
  const z = lerp(1.2, 1.06, easeOut(ramp(f, 0, 20))) * (1 + 0.0012 * f) * (1 + 0.09 * pulse(f, hit, 6));
  return (<Palco cam={[1104 - 20 * Math.sin(f * 0.04), 1360 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA_MIX} />
    <Atleta f={f} time={COR} x={700} y={2080} h={800} seed={3} num="9" gesto={f >= qu ? 'cabeca' : 'cintura'} expr={f >= qu ? 'preocupado' : 'curioso'} look={1} pele="#e0b08a" cabelo="#2a1a10" />
    <Atleta f={f} time={GRE} x={1500} y={2080} h={800} seed={6} num="10" flip gesto={f >= qu ? 'maos_peito' : 'cintura'} expr={f >= qu ? 'preocupado' : 'curioso'} look={-1} pele="#8a5a3c" cabelo="#151010" />
    {f >= mi && <g transform={`translate(0,${(1 - easeOut(ramp(f, mi, mi + 10))) * 400})`}>
      <Atleta f={f} time={MIR} x={1104} y={2120} h={760} seed={8} num="7" gesto="ombros" expr="choque" look={0} pele="#c98d62" cabelo="#3a2414" /></g>}
    {f < qu - 2 ? <TelaoTexto f={f} de={0} linhas={[['ZONA DE QUEDA', 130]]} y={780} />
      : f < mi - 2 ? <TelaoTexto f={f} de={qu} linhas={[['COR  41', 170], ['GRE  41', 170]]} y={680} />
        : <TelaoTexto f={f} de={mi} linhas={[['COR  41', 130], ['GRE  41', 130], ['MIR  41', 130]]} y={640} />}
  </Palco>);
};

const s2 = (f) => {
  const ho = wt(2, 'Hoje') - 3, it = wt(2, 'Itaquera') - 3, ve = wt(2, 'vencer') - 3, qq = wt(2, 'quatro') - 3;
  const hit = Math.max(0, ...[ho, it, ve, qq].filter((x) => f >= x));
  const z = lerp(1.15, 1.0, smooth(ramp(f, 0, 60))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 7));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <ContaBg />
    <Foco x={1104} y={1000} r={600} k={0.4} />
    <Pessoa f={f} x={820} y={1980} h={900} seed={4} {...TORC_COR} roupa="#ffffff" expr={f >= qq ? 'choque' : f >= ve ? 'curioso' : 'neutro'} look={0.6} gesto={f >= qq ? 'up' : 'aponta'} />
    <Pessoa f={f} x={1390} y={1980} h={900} seed={5} pele="#c98d62" cabelo="#151010" penteado="curto" roupa="#1e6fbf" calca="#111111"
      expr={f >= qq ? 'sorriso' : f >= it ? 'desconfiado' : 'curioso'} look={-0.6} gesto={f >= qq ? 'punho' : 'cintura'} />
    {f < it - 2 ? <TextoPalco f={f} t="18h30" x={1104} y={820} de={ho} size={210} />
      : f < qq - 2 ? <TextoPalco f={f} t="ITAQUERA" x={1104} y={820} de={it} size={125} rot={-2} />
        : <TextoPalco f={f} t="44 PONTOS" x={1104} y={820} de={qq} size={118} rot={2} />}
    <Confete f={f} x={1104} y={500} de={qq} n={60} larg={1200} seed="s2" />
  </Palco>);
};

const PINOS = [[1104, 1840, '1'], [600, 1500, '2'], [930, 1560, '3'], [1280, 1560, '4'], [1610, 1500, '6'],
  [800, 1150, '5'], [1104, 1200, '8'], [1410, 1150, '7'], [650, 760, '11'], [1104, 700, '9'], [1560, 760, '10']];
const s3 = (f) => {
  const re = wt(3, 'Renato') - 3, no = wt(3, 'Noriega') - 3, su = wt(3, 'suspenso') - 3;
  const hit = Math.max(0, ...[re, no, su].filter((x) => f >= x));
  const t = smooth(ramp(f, 0, no));
  const z = lerp(1.0, 1.25, t) * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, hit, 6));
  const nx = 1104, ny = 1200;
  return (<Palco cam={[lerp(1104, nx, t), lerp(1300, ny + 40, t) + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    {PINOS.map(([x, y, r], i) => <Pino key={i} f={f} x={x} y={y} cores={GRE.cores} rotulo={r} de={i * 1.5} s={78} />)}
    <Seta f={f} a={[600, 1440]} b={[650, 850]} de={10} duracao={14} />
    <Seta f={f} a={[1610, 1440]} b={[1560, 850]} de={18} duracao={14} />
    {f >= no && <g transform={`translate(${nx},${ny}) scale(${pop(f, no)})`}>
      <circle r={120} fill="none" stroke="#ff3b3b" strokeWidth={18} />
      <line x1={-90} y1={-90} x2={90} y2={90} stroke="#ff3b3b" strokeWidth={22} strokeLinecap="round" />
      <line x1={90} y1={-90} x2={-90} y2={90} stroke="#ff3b3b" strokeWidth={22} strokeLinecap="round" /></g>}
    {f < no - 2 ? <Placa nome="RENATO GAÚCHO" cores={GRE.cores} x={1104} y={940} f={f} de={re} size={78} rot={-2} />
      : f < su - 2 ? <Placa nome="SEM NORIEGA" cores={GRE.cores} x={1104} y={940} f={f} de={no} size={84} rot={2} />
        : <TextoPalco f={f} t="SUSPENSO" x={1104} y={940} de={su} size={130} rot={-3} />}
  </Palco>);
};

const s4 = (f) => {
  const se = wt(4, 'Seedorf') - 3, ga = wt(4, 'Gabriel') - 3, inv = wt(4, 'invicto') - 3, qq = wt(4, 'quatro') - 3;
  const hit = Math.max(0, ...[se, ga, inv, qq].filter((x) => f >= x));
  const z = lerp(1.45, 1.3, easeOut(ramp(f, 0, 30))) * (1 + 0.0012 * f) * (1 + 0.09 * pulse(f, hit, 6));
  const ex = f >= inv ? 'sorriso' : f >= ga ? 'preocupado' : 'neutro';
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1260 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={['#2a2a2a', '#ffffff']} />
    <Pessoa f={f} x={1104} y={1800} h={900} seed={11} {...TEC1} expr={ex} look={f < ga ? 0 : f < inv ? -0.6 : 0.5}
      gesto={f >= qq ? 'punho' : f >= inv ? 'acena' : f >= ga ? 'cabeca' : 'ombros'} boca={boca(4, f)} sombra={false} />
    <Mesa y={1700} />
    {f < ga - 2 ? <Placa nome="SEEDORF" cores={COR.cores} x={1104} y={820} f={f} de={se} size={96} rot={-2} />
      : f < inv - 2 ? <Placa nome="SEM GABRIEL PAULISTA" cores={COR.cores} x={1104} y={820} f={f} de={ga} size={52} rot={2} />
        : <TextoPalco f={f} t="4 JOGOS INVICTO" x={1104} y={820} de={inv} size={68} rot={-2} />}
  </Palco>);
};

const s5 = (f) => {
  const it = wt(5, 'Inter') - 3, oi = wt(5, 'oito') - 3, un = wt(5, 'unico') - 3, ca = wt(5, 'cair') - 3;
  const hit = Math.max(0, ...[oi, un, ca].filter((x) => f >= x));
  const z = lerp(1.08, 1.22, smooth(ramp(f, 0, ca + 10))) * (1 + 0.12 * pulse(f, hit, 8));
  return (<Palco cam={[1104, 1300 + kick(f, hit, 1.1) * 10, z, null, kick(f, hit, 1.1) * 1.2]} luz={f >= ca ? 'sombrio' : 'vivo'}>
    <Vestiario cores={INT.cores} />
    <Atleta f={f} time={INT} x={820} y={1800} h={860} seed={7} num="8" look={0.5} gesto={f >= ca ? 'cabeca' : f >= un ? 'maos_peito' : 'cintura'}
      expr={f >= ca ? 'medo' : f >= oi ? 'preocupado' : 'curioso'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={INT} x={1400} y={1800} h={860} seed={9} num="5" flip look={-0.5} gesto={f >= un ? 'cabeca' : 'ombros'}
      expr={f >= ca ? 'choque' : 'preocupado'} pele="#8a5a3c" cabelo="#151010" />
    {f < oi - 2 ? <Placa nome="INTER" cores={INT.cores} x={1104} y={860} f={f} de={it} size={100} rot={-2} />
      : f < ca - 2 ? <TextoPalco f={f} t="38" x={1104} y={860} de={oi} size={240} />
        : <TextoPalco f={f} t="PODE CAIR HOJE" x={1104} y={860} de={ca} size={92} rot={2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
