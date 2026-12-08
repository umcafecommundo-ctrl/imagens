// ESQUETE Bira (Palmeiras) x Duda (Grêmio) — Piquerez fora do único treino no Catar (08/12/2026 21h). BASTIDORES ep.22 só no registro interno.
import React from 'react';
import {Palco, Pessoa, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta, Quarto, Bola,
  Trofeu, Foco, Confete, BIRA, DUDA, INK, wt, boca, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const GRE = time('GRÊMIO');
const PAL = time('PALMEIRAS');
const BIRA_P = {...BIRA, camisa: PAL.cores, faixa: PAL.faixa};
const DUDA_P = {...DUDA, camisa: GRE.cores, faixa: GRE.faixa};
const TORCIDA = ['#1b6b3a', '#ffffff', '#1e6fbf', '#111111'];
const VERDE = ['#1b6b3a', '#ffffff', '#ffd640'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// bolsa de gelo genérica
const Gelo = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <ellipse cx={0} cy={0} rx={110} ry={70} fill="#7fc4ea" stroke={INK} strokeWidth={9} />
  <rect x={-30} y={-95} width={60} height={40} rx={10} fill="#e9e5da" stroke={INK} strokeWidth={8} />
  {[[-40, -10], [20, 10], [50, -20]].map(([a, b], i) => <rect key={i} x={a} y={b} width={34} height={30} rx={6} fill="#e8f6ff" stroke={INK} strokeWidth={4} />)}
</g>);
// cone de treino
const Cone = ({x, y}) => (<g><path d={`M${x - 40},${y} L${x},${y - 90} L${x + 40},${y} Z`} fill="#ff8a1f" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  <rect x={x - 26} y={y - 50} width={52} height={14} fill="#fff" /></g>);

// 0 — capa: close do Duda -> campo de treino à tarde, cones e bola; Duda provoca, Bira preocupado
const s0 = (f) => {
  const b = boca(0, f);
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="tarde" desfoque={14}><Estadio f={f} luz="tarde" torcida={TORCIDA} /></Palco>
    <Close f={f} {...DUDA} roupa={GRE.cores[0]} expr={f < 12 ? 'curioso' : 'desconfiado'} look={f < 18 ? 0.5 : -0.3} boca={b} s={0.92} />
    <Texto f={f} linhas={['O PIQUEREZ', 'NEM *TREINOU*?']} y={400} size={116} stagger={0} />
  </>);
  const pq = wt(0, 'Piquerez') - 3, ca = wt(0, 'Catar') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, pq, ca]);
  const z = lerp(1.25, 1.05, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, pq, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1440 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="tarde">
    <Estadio f={f} luz="tarde" torcida={TORCIDA} pulo={0} />
    {[620, 860, 1340, 1580].map((x) => <Cone key={x} x={x} y={1700} />)}
    <Bola x={1104 + 60 * Math.sin(f * 0.15)} y={1760} r={34} f={f} />
    <Pessoa f={f} x={760} y={2060} h={880} {...DUDA_P} look={1} boca={b}
      gesto={f >= ca ? 'aponta' : f >= pq ? 'cintura' : 'acena'} expr={f >= ca ? 'sorriso' : f >= pq ? 'desconfiado' : 'curioso'} />
    <Pessoa f={f} x={1420} y={2060} h={880} {...BIRA_P} flip look={-1}
      gesto={f >= pq ? 'cabeca' : 'ombros'} expr={f >= pq ? 'preocupado' : 'curioso'} />
    {f < pq - 2 ? <Placa nome="DUDA" cores={GRE.cores} x={760} y={860} f={f} de={CAPA} size={100} rot={-3} />
      : <TextoPalco f={f} t="FORA DO TREINO!" x={1104} y={900} de={pq} size={88} rot={3} cor="#ffd640" />}
  </Palco>);
};

// 1 — quarto de hotel à noite: bolsa de gelo na cama; Bira explica (placa BIRA)
const s1 = (f) => {
  const b = boca(1, f), ho = wt(1, 'hotel') - 3, cx = wt(1, 'coxa') - 3, fo = wt(1, 'fora') - 3, hit = hitDe(f, [ho, cx, fo]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, fo, 8));
  return (<Palco cam={[1150 + 22 * Math.sin(f * 0.05), 1280 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="noite">
    <Quarto luz="noite" f={f} />
    {f >= cx - 2 && <Gelo x={1040} y={lerp(1400, 1600, easeOut(ramp(f, cx - 2, cx + 8)))} s={0.85} />}
    <Pessoa f={f} x={760} y={1800} h={900} {...BIRA_P} look={1} boca={b}
      gesto={f >= fo ? 'ombros' : f >= ho ? 'aponta' : 'maos_peito'} expr={f >= fo ? 'preocupado' : f >= ho ? 'curioso' : 'neutro'} />
    <Pessoa f={f} x={1320} y={1800} h={880} {...DUDA_P} flip look={-1}
      gesto={f >= fo ? 'punho' : 'cintura'} expr={f >= fo ? 'sorriso' : 'desconfiado'} />
    {f < ho - 2 ? <Placa nome="BIRA" cores={PAL.cores} x={760} y={760} f={f} de={0} size={100} rot={2} />
      : f < fo - 2 ? <TextoPalco f={f} t="NO HOTEL!" x={1104} y={780} de={ho} size={140} rot={-3} cor="#ffd640" />
      : <TextoPalco f={f} t="FORA DA ESTREIA?" x={1104} y={780} de={fo} size={84} rot={2} cor="#ffffff" />}
  </Palco>);
};

// 2 — prancheta: linha de 4, lateral esquerda com "?" piscando; Toluca do outro lado
const s2 = (f) => {
  const b = boca(2, f), la = wt(2, 'lateral') - 3, to = wt(2, 'Toluca') - 3, hit = hitDe(f, [la, to]);
  const z = lerp(1.18, 1.02, smooth(ramp(f, 0, 50))) * (1 + 0.0012 * f) * (1 + 0.12 * pulse(f, la, 8));
  const pis = f >= la && Math.floor(f / 6) % 2 === 0;
  return (<Palco cam={[1104 + 15 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Prancheta />
    {[[720, 1150, '?'], [960, 1190, ''], [1250, 1190, ''], [1490, 1150, '']].map(([x, y, r], i) => (
      <Pino key={i} f={f} x={x} y={y} cores={i === 0 ? (pis ? ['#ffd640', '#1b6b3a'] : ['#ffffff', '#1b6b3a']) : PAL.cores} de={i * 3} rotulo={r} s={i === 0 ? 100 : 80} />))}
    {f >= la && <Seta f={f} a={[720, 1350]} b={[720, 1230]} de={la} />}
    <Pino f={f} x={1104} y={830} cores={['#c8102e', '#ffffff']} de={to} rotulo="" s={90} />
    <Pessoa f={f} x={760} y={2080} h={880} {...DUDA_P} look={1} boca={b}
      gesto={f >= to ? 'aponta' : f >= la ? 'ombros' : 'cintura'} expr={f >= to ? 'desconfiado' : 'curioso'} />
    <Pessoa f={f} x={1450} y={2080} h={880} {...BIRA_P} flip look={-1}
      gesto={f >= la ? 'cabeca' : 'segura'} expr={f >= la ? 'preocupado' : 'neutro'} />
    {f < to - 2 ? (f >= la - 2 && <TextoPalco f={f} t="QUEM JOGA?" x={1104} y={690} de={la} size={125} rot={-2} cor="#ffd640" />)
      : <Placa nome="TOLUCA" cores={['#c8102e', '#ffffff']} x={1104} y={690} f={f} de={to} size={95} rot={2} />}
  </Palco>);
};

// 3 — telão: ARTHUR -> TIME DO TÍTULO; Bira comemora
const s3 = (f) => {
  const b = boca(3, f), ar = wt(3, 'Arthur') - 3, ti = wt(3, 'título') - 3, hit = hitDe(f, [ar, ti]);
  const z = lerp(1.15, 1.03, smooth(ramp(f, 0, 40))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, ar, 8));
  return (<Palco cam={[1104 + 18 * Math.sin(f * 0.06), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA} />
    {f < ti - 2 && <TelaoTexto f={f} de={ar} linhas={[['ARTHUR', 170]]} y={800} cor="#ffd640" />}
    {f >= ti - 2 && <TelaoTexto f={f} de={ti} linhas={[['TIME DO', 150], ['TÍTULO', 170]]} y={760} />}
    {f >= ti && <Confete f={f} de={ti} x={1104} y={420} n={40} cores={VERDE} />}
    <Pessoa f={f} x={820} y={2060} h={890} {...BIRA_P} look={1} boca={b}
      gesto={f >= ti ? 'comemora' : f >= ar ? 'up' : 'aponta'} expr={f >= ar ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1400} y={2060} h={880} {...DUDA_P} flip look={-1}
      gesto={f >= ti ? 'cabeca' : 'cintura'} expr={f >= ti ? 'choque' : 'desconfiado'} />
  </Palco>);
};

// 4 — estádio à noite, taça genérica no foco: QUA 14H -> PASSA OU CAI?
const s4 = (f) => {
  const b = boca(4, f), du = wt(4, 'duas') - 3, ca = wt(4, 'cai') - 3, hit = hitDe(f, [du, ca]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, ca, 8));
  return (<Palco cam={[1104 + 15 * Math.sin(f * 0.05), 1440 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="noite">
    <Estadio f={f} luz="noite" torcida={TORCIDA} />
    <Foco x={1104} y={1450} r={300} k={0.35} />
    <Trofeu x={1104} y={1720} h={lerp(240, 340, easeOut(ramp(f, 0, 14)))} />
    <Pessoa f={f} x={1410} y={2060} h={880} {...DUDA_P} flip look={-1} boca={b}
      gesto={f >= ca ? 'aponta' : f >= du ? 'ombros' : 'cintura'} expr={f >= ca ? 'desconfiado' : f >= du ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={800} y={2060} h={880} {...BIRA_P} look={1}
      gesto={f >= ca ? 'punho' : 'segura'} expr={f >= ca ? 'sorriso' : f >= du ? 'preocupado' : 'curioso'} />
    {f >= du - 2 && f < ca - 2 && <TextoPalco f={f} t="QUA · 14H" x={1104} y={900} de={du} size={150} rot={-2} cor="#ffffff" />}
    {f >= ca - 2 && <TextoPalco f={f} t="PASSA OU CAI?" x={1104} y={900} de={ca} size={100} rot={-3} cor="#ffd640" />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
