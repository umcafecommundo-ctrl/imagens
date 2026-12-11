// RAIO-X EP. 16 (só registro interno) — véspera de Palmeiras x Sundowns (11/12/2026 13h).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Calendario, Vestiario,
  Prancheta, Pino, Seta, Confete, wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const PAL = time('PALMEIRAS');
const SUN = time('SUNDOWNS');
const PSG = time('PSG');
const TOL = time('TOLUCA');
const TORC_PAL = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#1b6b3a', calca: '#2e3a52'};
const TORCIDA = ['#1b6b3a', '#ffffff', '#1b6b3a', '#ffffff'];
const TORC_SUN = ['#f5c400', '#1b6b3a', '#f5c400', '#1b6b3a'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor preocupado) -> estádio: Palmeiras x Sundowns frente a frente, AMANHÃ
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="tarde" torcida={TORCIDA} /></Palco>
    <Close f={f} {...TORC_PAL} expr={f < 10 ? 'curioso' : 'preocupado'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['O *PALMEIRAS*', 'PASSA PELO', 'SUNDOWNS?']} y={380} size={112} stagger={0} />
  </>);
  const g = f - CAPA, hit = CAPA;
  const z = lerp(1.25, 1.05, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA} />
    <Atleta f={f} time={SUN} x={1520} y={2020} h={820} seed={51} num="" flip look={-1} gesto="cintura" expr="desconfiado" pele="#5a3a28" cabelo="#151010" />
    <Atleta f={f} time={PAL} x={860} y={2060} h={870} seed={21} num="" look={1} gesto="aponta" expr="curioso" pele="#8a5a3c" cabelo="#151010" />
    <TextoPalco f={f} t="AMANHÃ" x={1104} y={800} de={CAPA} size={160} rot={-3} cor="#ffd640" />
  </Palco>);
};

// 1 — vestiário: atleta do Palmeiras com a mão na coxa; placa PIQUEREZ -> FORA
const s1 = (f) => {
  const pq = wt(1, 'Piquerez') - 3, fo = wt(1, 'fora') - 3, hit = hitDe(f, [pq, fo]);
  const z = lerp(1.22, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1040, 1160, smooth(ramp(f, 0, 120))), 1300 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Vestiario cores={['#1b6b3a', '#ffffff']} />
    <Atleta f={f} time={PAL} x={1104} y={1820} h={900} seed={61} num="" look={f >= fo ? -0.5 : 0}
      gesto={f >= fo ? 'cabeca' : 'cintura'} expr={f >= fo ? 'preocupado' : f >= pq ? 'curioso' : 'neutro'} pele="#e9c19a" cabelo="#3a2414" />
    {f >= pq - 2 && (f < fo - 2 ? <Placa nome="PIQUEREZ" cores={PAL.cores} x={1104} y={820} f={f} de={pq} size={110} rot={-2} />
      : <TextoPalco f={f} t="FORA?" x={1104} y={820} de={fo} size={180} rot={3} cor="#ff5a4a" />)}
  </Palco>);
};

// 2 — prancheta: o time de Abel; pino AR na lateral esquerda -> MESMO TIME
const ZAGA = [[760, 1660], [1104, 1700], [1448, 1660]], MEIO = [[1500, 1320], [1060, 1380], [1330, 1360]], ATQ = [[700, 800], [1104, 720], [1508, 800]];
const s2 = (f) => {
  const ar = wt(2, 'Arthur') - 3, to = wt(2, 'Toluca') - 3, hit = hitDe(f, [ar, to]);
  const z = 1.12 * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const cy = lerp(1350, 1150, smooth(ramp(f, to - 10, to + 10)));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.04), cy + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    <Pino f={f} x={1104} y={1900} cores={PAL.cores} de={0} rotulo="1" s={70} />
    {ZAGA.map(([x, y], i) => <Pino key={'z' + i} f={f} x={x} y={y} cores={PAL.cores} de={0} s={70} />)}
    {MEIO.map(([x, y], i) => <Pino key={'m' + i} f={f} x={x} y={y} cores={PAL.cores} de={0} s={70} />)}
    {ATQ.map(([x, y], i) => <Pino key={'a' + i} f={f} x={x} y={y} cores={PAL.cores} de={0} s={70} />)}
    {f >= ar && <Pino f={f} x={790} y={1250} cores={['#ffd640', '#1b6b3a']} de={ar} rotulo="AR" s={95} />}
    <Seta f={f} a={[790, 1150]} b={[790, 960]} de={ar + 4} duracao={10} />
    {f < to - 2 ? (f >= ar - 2 && <Placa nome="ARTHUR" cores={PAL.cores} x={1104} y={1060} f={f} de={ar} size={100} rot={-2} />)
      : <Placa nome="MESMO TIME" cores={PAL.cores} x={1104} y={1020} f={f} de={to} size={100} rot={2} />}
  </Palco>);
};

// 3 — conta: três atletas do Sundowns lesionados -> 3 FORA
const s3 = (f) => {
  const su = wt(3, 'Sundowns') - 3, tr = wt(3, 'tres') - 3, hit = hitDe(f, [su, tr]);
  const z = lerp(1.15, 1.0, smooth(ramp(f, 0, 40))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1000, 1200, smooth(ramp(f, 0, 90))), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <ContaBg />
    {[[620, 51], [1104, 52], [1588, 53]].map(([x, sd], i) => (
      <Atleta key={i} f={f} time={SUN} x={x} y={2000 - (i === 1 ? 40 : 0)} h={i === 1 ? 860 : 780} seed={sd} num="" look={i === 0 ? 1 : i === 2 ? -1 : 0}
        flip={i === 2} gesto={f >= tr ? (i === 1 ? 'cabeca' : 'cintura') : 'ombros'} expr={f >= tr ? 'preocupado' : 'neutro'}
        pele={['#5a3a28', '#3e2a1e', '#6b4530'][i]} cabelo="#151010" />))}
    {f >= su - 2 && (f < tr - 2 ? <Placa nome="SUNDOWNS" cores={SUN.cores} x={1104} y={800} f={f} de={su} size={115} rot={-2} />
      : <TextoPalco f={f} t="3 FORA" x={1104} y={800} de={tr} size={180} rot={-3} cor="#ffd640" />)}
  </Palco>);
};

// 4 — telão à noite: CAMPEÃO DA ÁFRICA -> 2 x 1
const s4 = (f) => {
  const af = wt(4, 'Africa') - 3, dn = wt(4, 'dois') - 3, hit = hitDe(f, [af, dn]);
  const z = lerp(1.1, 1.0, easeOut(ramp(f, 0, 14))) * (1 + 0.0014 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="noite">
    <Telao f={f} luz="noite" torcida={TORC_SUN} />
    <Atleta f={f} time={SUN} x={1104} y={2070} h={870} seed={52} num="" look={0} gesto={f >= dn ? 'comemora' : f >= af ? 'punho' : 'aponta'}
      expr={f >= dn ? 'sorriso' : 'curioso'} pele="#3e2a1e" cabelo="#151010" />
    {f >= dn && <Confete f={f} de={dn} n={60} />}
    {f < dn - 2 ? (f >= af - 2 && <Placa nome="CAMPEÃO DA ÁFRICA" cores={SUN.cores} x={1104} y={820} f={f} de={af} size={74} rot={2} />)
      : <TelaoTexto f={f} de={dn} linhas={[['2 x 1', 200]]} y={790} cor="#ffd640" />}
  </Palco>);
};

// 5 — calendário 12 DEZ: 14H -> FINAL: PSG
const s5 = (f) => {
  const am = wt(5, 'Amanha') - 3, du = wt(5, 'duas') - 3, ps = wt(5, 'PSG') - 3, hit = hitDe(f, [am, du, ps]);
  const z = lerp(1.1, 0.98, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1350 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="tarde">
    <ContaBg />
    <Calendario x={1104} y={1180} dia="12" mes="DEZ" s={1.0 * (1 + 0.08 * pulse(f, am, 8))} />
    <Pessoa f={f} x={760} y={2080} h={860} {...TORC_PAL} seed={4} look={f >= ps ? 1 : 0.5}
      gesto={f >= ps ? 'punho' : 'aponta'} expr={f >= ps ? 'sorriso' : 'curioso'} />
    <Atleta f={f} time={SUN} x={1480} y={2060} h={840} seed={51} num="" flip look={-1} gesto={f >= ps ? 'punho' : 'cintura'}
      expr={f >= ps ? 'desconfiado' : 'neutro'} pele="#5a3a28" cabelo="#151010" />
    {f >= du - 2 && (f < ps - 2 ? <TextoPalco f={f} t="14H" x={1104} y={780} de={du} size={150} rot={-3} cor="#ffd640" />
      : <Placa nome="FINAL: PSG" cores={PSG.cores} x={1104} y={780} f={f} de={ps} size={110} rot={2} />)}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
