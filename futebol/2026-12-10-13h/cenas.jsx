// BASTIDORES EP. 25 (só registro interno) — Quanto vale o Palmeiras no Catar (10/12/2026 13h).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Calendario, Trofeu, Confete,
  Bola, Foco, wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const PAL = time('PALMEIRAS');
const TOL = time('TOLUCA');
const SUN = time('SUNDOWNS');
const PSG = time('PSG');
const AHLI = ['#0b7a3e', '#ffffff'];
const TORC_PAL = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#1b6b3a', calca: '#2e3a52'};
const TORCIDA = ['#1b6b3a', '#ffffff', '#1b6b3a', '#ffffff'];
const TORC_SUN = ['#f5c400', '#1b6b3a', '#f5c400', '#1b6b3a'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor) -> telão SÁBADO
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="tarde" torcida={TORCIDA} /></Palco>
    <Close f={f} {...TORC_PAL} expr={f < 10 ? 'curioso' : 'choque'} look={f < 18 ? 0 : -0.6} s={0.92} />
    <Texto f={f} linhas={['QUANTO VALE O SÁBADO', 'DO *PALMEIRAS*?']} y={400} size={108} stagger={0} />
  </>);
  const g = f - CAPA, hit = CAPA;
  const z = lerp(1.25, 1.06, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="tarde">
    <Telao f={f} luz="tarde" torcida={TORCIDA} />
    <Pessoa f={f} x={1104} y={2060} h={880} {...TORC_PAL} seed={4} look={0} gesto="aponta" expr="curioso" />
    <TelaoTexto f={f} de={CAPA} linhas={[['SÁBADO', 170]]} y={790} cor="#ffd640" />
  </Palco>);
};

// 1 — estádio: atleta do Palmeiras comemora, do Toluca lamenta; placa TOLUCA -> US$ 2 MILHÕES
const s1 = (f) => {
  const to = wt(1, 'Toluca') - 3, du = wt(1, 'dois') - 3, hit = hitDe(f, [to, du]);
  const z = lerp(1.2, 1.02, easeOut(ramp(f, 0, 16))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="tarde">
    <Estadio f={f} luz="tarde" torcida={TORCIDA} />
    <Atleta f={f} time={TOL} x={1520} y={2000} h={800} seed={33} num="" flip look={-1} gesto={f >= to ? 'cabeca' : 'cintura'}
      expr={f >= to ? 'preocupado' : 'neutro'} pele="#e9c19a" cabelo="#4a2a14" />
    <Atleta f={f} time={PAL} x={880} y={2060} h={870} seed={21} num="" look={1} gesto={f >= du ? 'comemora' : f >= to ? 'punho' : 'aponta'}
      expr={f >= du ? 'sorriso' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
    {f >= du && <Confete f={f} de={du} n={70} />}
    {f >= to - 2 && (f < du - 2 ? <Placa nome="TOLUCA" cores={TOL.cores} x={1104} y={800} f={f} de={to} size={110} rot={-2} />
      : <TextoPalco f={f} t="US$ 2 MI" x={1104} y={820} de={du} size={170} rot={-3} cor="#ffd640" />)}
  </Palco>);
};

// 2 — conta: troféu genérico no campeão -> US$ 5 MI
const s2 = (f) => {
  const ca = wt(2, 'campeao') - 3, ci = wt(2, 'cinco') - 3, hit = hitDe(f, [ca, ci]);
  const z = lerp(1.15, 1.0, smooth(ramp(f, 0, 40))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1000, 1200, smooth(ramp(f, 0, 90))), 1320 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <ContaBg />
    {f >= ca - 3 && <Trofeu x={1480} y={1560} h={480 * (0.7 + 0.3 * easeOut(ramp(f, ca - 3, ca + 6)))} />}
    {f >= ca && <Foco x={1480} y={1350} r={300} k={0.3} />}
    <Pessoa f={f} x={850} y={2080} h={880} {...TORC_PAL} seed={4} look={1}
      gesto={f >= ci ? 'maos_peito' : f >= ca ? 'aponta' : 'cintura'} expr={f >= ci ? 'choque' : f >= ca ? 'curioso' : 'neutro'} />
    {f >= ci - 2 && <TextoPalco f={f} t="US$ 5 MI" x={1104} y={820} de={ci} size={170} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 3 — estádio à noite: atleta do Sundowns corre; placa SUNDOWNS -> CAMPEÃO DA ÁFRICA
const s3 = (f) => {
  const su = wt(3, 'Sundowns') - 3, af = wt(3, 'Africa') - 3, hit = hitDe(f, [su, af]);
  const z = lerp(1.25, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const cx = lerp(1060, 1150, smooth(ramp(f, 0, 80)));
  return (<Palco cam={[cx, 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="noite">
    <Estadio f={f} luz="noite" torcida={TORC_SUN} />
    <Atleta f={f} time={SUN} x={1104} y={2060} h={880} seed={51} num="" look={0} run={f < su + 6} gesto={f >= af ? 'comemora' : f >= su ? 'punho' : 'run'}
      expr={f >= af ? 'sorriso' : f >= su ? 'desconfiado' : 'neutro'} pele="#5a3a28" cabelo="#151010" />
    {f >= su - 2 && (f < af - 2 ? <Placa nome="SUNDOWNS" cores={SUN.cores} x={cx} y={800} f={f} de={su} size={115} rot={-2} />
      : <Placa nome="CAMPEÃO DA ÁFRICA" cores={SUN.cores} x={cx} y={820} f={f} de={af} size={74} rot={2} />)}
  </Palco>);
};

// 4 — telão: AL AHLI -> 2 x 1, atleta do Sundowns comemora
const s4 = (f) => {
  const ah = wt(4, 'Ahli') - 3, dn = wt(4, 'dois') - 3, hit = hitDe(f, [ah, dn]);
  const z = lerp(1.1, 1.0, easeOut(ramp(f, 0, 14))) * (1 + 0.0014 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="noite">
    <Telao f={f} luz="noite" torcida={TORC_SUN} />
    <Atleta f={f} time={SUN} x={1104} y={2070} h={870} seed={52} num="" look={0} gesto={f >= dn ? 'comemora' : 'aponta'}
      expr={f >= dn ? 'sorriso' : 'curioso'} pele="#5a3a28" cabelo="#151010" />
    {f < dn - 2 ? (f >= ah - 2 && <Placa nome="AL AHLI" cores={AHLI} x={1104} y={800} f={f} de={ah} size={115} rot={2} />)
      : <TelaoTexto f={f} de={dn} linhas={[['2 x 1', 200]]} y={790} cor="#ffd640" />}
  </Palco>);
};

// 5 — calendário 12 DEZ e 14H -> FINAL: PSG
const s5 = (f) => {
  const sa = wt(5, 'sabado') - 3, du = wt(5, 'duas') - 3, ps = wt(5, 'PSG') - 3, hit = hitDe(f, [sa, du, ps]);
  const z = lerp(1.1, 0.98, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1350 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="tarde">
    <ContaBg />
    <Calendario x={1104} y={1180} dia="12" mes="DEZ" s={1.0 * (1 + 0.08 * pulse(f, sa, 8))} />
    <Pessoa f={f} x={760} y={2080} h={860} {...TORC_PAL} seed={4} look={f >= ps ? 1 : 0.5}
      gesto={f >= ps ? 'punho' : 'aponta'} expr={f >= ps ? 'desconfiado' : 'curioso'} />
    <Atleta f={f} time={SUN} x={1480} y={2060} h={840} seed={51} num="" flip look={-1} gesto={f >= ps ? 'cintura' : 'aponta'}
      expr={f >= ps ? 'desconfiado' : 'neutro'} pele="#5a3a28" cabelo="#151010" />
    {f >= du - 2 && (f < ps - 2 ? <TextoPalco f={f} t="14H" x={1104} y={780} de={du} size={150} rot={-3} cor="#ffd640" />
      : <Placa nome="FINAL: PSG" cores={PSG.cores} x={1104} y={780} f={f} de={ps} size={110} rot={2} />)}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
