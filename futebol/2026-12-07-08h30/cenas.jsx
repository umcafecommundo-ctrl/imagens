// BASTIDORES EP. 20 (só registro interno) — Premiação do Palmeiras penta da Copa do Brasil (07/12/2026 08h30).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Trofeu, Brilho, Confete,
  FogosLoop, Bola, INK, wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop, rnd} from '../kit';

const PAL = time('PALMEIRAS');
const TOL = ['#d0021b', '#ffffff', '#ffffff'];
const TORC_PAL = {pele: '#c98d62', cabelo: '#151010', penteado: 'curto', roupa: '#1b6b3a', calca: '#2e3a52'};
const TORC2 = {pele: '#f0c39a', cabelo: '#5a3a1e', penteado: 'longo', roupa: '#1b6b3a', calca: '#2e3a52'};
const TORCIDA = ['#1b6b3a', '#ffffff', '#1b6b3a', '#2fa35c'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// cédulas/moedas caindo (desenho simples, sem marca)
const Dinheiro = ({f, de = 0, n = 18}) => (<g>
  {Array.from({length: n}, (_, i) => {
    const x = 200 + rnd('dx' + i) * 1800, v = 14 + rnd('dv' + i) * 10, t = f - de - rnd('dt' + i) * 20;
    if (t < 0) return null;
    const y = -100 + t * v, r = Math.sin(t * 0.15 + i) * 30;
    if (y > 1800) return null;
    return i % 3 === 0
      ? <circle key={i} cx={x} cy={y} r={38} fill="#ffd640" stroke={INK} strokeWidth={7} />
      : <g key={i} transform={`translate(${x},${y}) rotate(${r})`}>
        <rect x={-80} y={-40} width={160} height={80} rx={8} fill="#7fd08a" stroke={INK} strokeWidth={7} />
        <circle cx={0} cy={0} r={22} fill="none" stroke="#2c7a3a" strokeWidth={6} /></g>;
  })}
</g>);

// 0 — capa (close do torcedor palmeirense) -> torcedor na frente do telão
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA} /></Palco>
    <Close f={f} {...TORC_PAL} expr={f < 12 ? 'curioso' : 'sorriso'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['O PALMEIRAS FICOU', '*RICO* COM O PENTA?']} y={400} size={118} stagger={0} />
  </>);
  const co = wt(0, 'conta') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, co]);
  const z = lerp(1.25, 1.06, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, co, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="tarde" torcida={TORCIDA} />
    <Pessoa f={f} x={1104} y={2060} h={880} {...TORC_PAL} seed={4} look={f >= co ? 0 : -0.6}
      gesto={f >= co ? 'aponta' : 'cabeca'} expr={f >= co ? 'desconfiado' : 'curioso'} />
    {f >= co - 2 && <TelaoTexto f={f} de={co} linhas={[['OLHA A CONTA', 120]]} y={800} cor="#ffd640" />}
  </Palco>);
};

// 1 — telão com o prêmio do título
const s1 = (f) => {
  const cb = wt(1, 'CBF') - 3, oi = wt(1, 'setenta') - 3, hit = hitDe(f, [cb, oi]);
  const z = lerp(1.2, 1.03, easeOut(ramp(f, 0, 16))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, oi, 8));
  return (<Palco cam={[lerp(1000, 1180, smooth(ramp(f, 0, 60))), 1350 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={TORCIDA} pulo={f >= oi ? 1.6 : 1} />
    <Trofeu x={1104} y={1550 - 15 * Math.sin(f * 0.1)} h={380} />
    <Atleta f={f} time={PAL} num="9" x={640} y={2040 - (f >= oi ? Math.abs(Math.sin(f * 0.3)) * 40 : 0)} h={860} seed={12} look={1}
      gesto={f >= oi ? 'comemora' : 'cintura'} expr={f >= oi ? 'sorriso' : 'curioso'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={PAL} num="7" x={1570} y={2040 - (f >= oi ? Math.abs(Math.sin(f * 0.3 + 1)) * 40 : 0)} h={860} seed={7} flip look={-1}
      gesto={f >= oi ? 'comemora' : 'aponta'} expr={f >= oi ? 'choque' : 'neutro'} pele="#8a5a3c" cabelo="#151010" />
    {f >= oi && <Dinheiro f={f} de={oi} />}
    {f < oi - 2 ? (f >= cb - 2 && <Placa nome="PRÊMIO DA CBF" cores={PAL.cores} x={1104} y={780} f={f} de={cb} size={100} rot={-2} />)
      : <TextoPalco f={f} t="R$ 78 MILHÕES" x={1104} y={800} de={oi} size={108} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 2 — a conta da campanha: fundo de conta + torcedora em choque
const s2 = (f) => {
  const ca = wt(2, 'campanha') - 3, se = wt(2, 'noventa') - 3, hit = hitDe(f, [ca, se]);
  const z = lerp(1.15, 1.0, smooth(ramp(f, 0, 40))) * (1 + 0.0012 * f) * (1 + 0.11 * pulse(f, se, 8));
  const parcelas = [['QUINTA FASE', 'R$ 2 MI'], ['OITAVAS', 'R$ 3 MI'], ['QUARTAS', 'R$ 4 MI'], ['SEMI', 'R$ 9 MI'], ['TÍTULO', 'R$ 78 MI']];
  const idx = Math.min(4, Math.floor(Math.max(0, f - ca) / 6));
  return (<Palco cam={[1104 + 15 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <ContaBg />
    <Pessoa f={f} x={1104} y={2080} h={860} {...TORC2} seed={6} look={f >= se ? 0 : 0.5}
      gesto={f >= se ? 'cabeca' : 'segura'} expr={f >= se ? 'choque' : f >= ca ? 'curioso' : 'neutro'} />
    {f >= se && <Dinheiro f={f} de={se} n={22} />}
    {f >= se && f < se + 30 && <Brilho x={1104} y={820} r={90 * Math.sin((Math.PI * (f - se)) / 30)} />}
    {f < se - 2 ? (f >= ca - 2 && <TextoPalco f={f} t={`${parcelas[idx][0]}: ${parcelas[idx][1]}`} x={1104} y={820} de={ca + idx * 6} size={96} rot={idx % 2 ? 2 : -2} />)
      : <TextoPalco f={f} t="R$ 96 MILHÕES" x={1104} y={820} de={se} size={112} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 3 — sala de troféus: 3 taças genéricas do ano
const SalaTrofeus = () => (<g>
  <rect x={0} y={0} width={2208} height={1560} fill="#1f5c3a" />
  {Array.from({length: 23}, (_, i) => <rect key={i} x={i * 100} y={0} width={46} height={1560} fill="#1a5233" />)}
  <rect x={360} y={1100} width={1490} height={44} fill="#a8723f" stroke={INK} strokeWidth={8} />
  {[420, 1790].map((x) => <rect key={x} x={x - 14} y={1144} width={28} height={70} fill="#7e5430" />)}
  {[650, 1104, 1560].map((x) => <polygon key={x} points={`${x - 40},150 ${x + 40},150 ${x + 260},1150 ${x - 260},1150`} fill="#fff0b4" opacity={0.12} />)}
  <rect x={0} y={1560} width={2208} height={648} fill="#b98a58" /><line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} />
</g>);
const s3 = (f) => {
  const te = wt(3, 'terceiro') - 3, pa = wt(3, 'Paulistao') - 3, li = wt(3, 'Libertadores') - 3, cp = wt(3, 'Copa') - 3;
  const hit = hitDe(f, [te, pa, li, cp]);
  const z = lerp(1.08, 0.98, easeOut(ramp(f, 0, 16))) * (1 + 0.0010 * f) * (1 + 0.06 * pulse(f, hit, 8));
  const tacas = [[810, pa, 'PAULISTÃO'], [1104, li, 'LIBERTADORES'], [1398, cp, 'COPA DO BRASIL']];
  const atual = [...tacas].reverse().find(([, t]) => f >= t - 2);
  return (<Palco cam={[1104 + 40 * Math.sin(f * 0.04), 1300 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="golden">
    <SalaTrofeus />
    {tacas.map(([x, t]) => f >= t && <Trofeu key={x} x={x} y={1010} h={260} s={pop(f, t)} />)}
    {tacas.map(([x, t]) => f >= t && f < t + 30 && <Brilho key={'b' + x} x={x + 60} y={850} r={44 * Math.sin((Math.PI * (f - t)) / 30)} />)}
    <Pessoa f={f} x={1104} y={2000} h={720} {...TORC_PAL} seed={4} look={atual ? (atual[0] < 1000 ? -1 : atual[0] > 1200 ? 1 : 0) : 0}
      gesto={f >= cp ? 'comemora' : f >= pa ? 'aponta' : 'maos_peito'} expr={f >= cp ? 'sorriso' : f >= te ? 'curioso' : 'neutro'} />
    {atual ? <Placa nome={atual[2]} cores={PAL.cores} x={1104} y={720} f={f} de={atual[1]} size={atual[2].length > 12 ? 80 : 96} rot={tacas.indexOf(atual) % 2 ? 2 : -2} />
      : (f >= te - 2 && <TextoPalco f={f} t="3º TÍTULO DO ANO" x={1104} y={720} de={te} size={96} rot={-2} cor="#ffd640" />)}
  </Palco>);
};

// 4 — estádio à noite no Catar: atleta do Palmeiras corre, placa do Toluca
const s4 = (f) => {
  const ct = wt(4, 'Catar') - 3, to = wt(4, 'Toluca') - 3, hit = hitDe(f, [ct, to]);
  const z = lerp(1.22, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0014 * f) * (1 + 0.1 * pulse(f, to, 8));
  return (<Palco cam={[lerp(1250, 1000, smooth(ramp(f, 0, 60))), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="noite">
    <Estadio f={f} luz="noite" torcida={['#1b6b3a', '#d0021b', '#ffffff', '#1b6b3a']} />
    <FogosLoop f={f} lista={[[500, 400, '#ffd640'], [1700, 350, '#2fa35c']]} />
    <Atleta f={f} time={PAL} num="10" x={760} y={2040} h={860} seed={12} look={1} run={f < to ? 0.8 : 0}
      gesto={f >= to ? 'punho' : 'run'} expr={f >= to ? 'bravo' : 'sorriso'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={{cores: TOL}} num="8" x={1480} y={2040} h={860} seed={9} flip look={-1}
      gesto={f >= to ? 'cintura' : 'ombros'} expr={f >= to ? 'desconfiado' : 'neutro'} pele="#c98d62" cabelo="#151010" />
    <Bola x={1110} y={2030} r={44} f={f} />
    {f < to - 2 ? (f >= ct - 2 && <TextoPalco f={f} t="RUMO AO CATAR" x={1104} y={800} de={ct} size={108} rot={-2} cor="#ffffff" />)
      : <Placa nome="TOLUCA" cores={TOL} x={1104} y={800} f={f} de={to} size={120} rot={2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
