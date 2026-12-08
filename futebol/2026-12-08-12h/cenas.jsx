// RAIO-X EP. 14 (só registro interno) — Véspera de Toluca x Palmeiras no Intercontinental (08/12/2026 12h).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta,
  ContaBg, Calendario, Ceu, Bola, Foco, wt, time, lerp, ramp, smooth, easeOut, pulse, kick, INK} from '../kit';

const PAL = time('PALMEIRAS');
const TOL = time('TOLUCA');
const SUN = time('SUNDOWNS');
const PSG = time('PSG');
const TORC_PAL = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#1b6b3a', calca: '#2e3a52'};
const TORCIDA = ['#1b6b3a', '#ffffff', '#1b6b3a', '#d0102b'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// cidade à noite com prédios altos (Doha) e avião
const Cidade = ({f}) => (<g>
  <Ceu luz="noite" f={f} />
  {[[80, 900, 170], [280, 700, 150], [460, 1000, 130], [620, 560, 170], [820, 820, 140], [990, 480, 200], [1220, 760, 160],
    [1410, 620, 180], [1620, 900, 150], [1800, 680, 170], [2000, 950, 180]].map(([x, top, w], i) => (
    <g key={i}>
      <rect x={x} y={top} width={w} height={1700 - top} fill={i % 2 ? '#2b3466' : '#343f78'} stroke={INK} strokeWidth={8} />
      {i === 5 && <polygon points={`${x},${top} ${x + w / 2},${top - 200} ${x + w},${top}`} fill="#3d4a8a" stroke={INK} strokeWidth={8} />}
      {Array.from({length: Math.floor((1600 - top) / 110)}, (_, j) => (
        <rect key={j} x={x + 30} y={top + 40 + j * 110} width={w - 60} height={34} fill={(i + j) % 3 ? '#ffd86b' : '#5a679f'} />))}
    </g>))}
  <rect x={-50} y={1700} width={2308} height={600} fill="#1a2a55" />
  {Array.from({length: 8}, (_, i) => <rect key={i} x={(i * 300 + f * 4) % 2300 - 100} y={1760 + (i % 2) * 120} width={160} height={10} fill="#ffd86b" opacity={0.6} />)}
</g>);

const Aviao = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <polygon points="-60,0 -260,-170 -170,-170 60,0" fill="#e9edf5" stroke={INK} strokeWidth={10} />
  <polygon points="-60,0 -260,170 -170,170 60,0" fill="#d4dae6" stroke={INK} strokeWidth={10} />
  <polygon points="-330,-20 -390,-130 -340,-130 -280,-20" fill="#1b6b3a" stroke={INK} strokeWidth={10} />
  <rect x={-360} y={-38} width={620} height={76} rx={38} fill="#ffffff" stroke={INK} strokeWidth={10} />
  {[-200, -130, -60, 10, 80, 150].map((dx) => <circle key={dx} cx={dx} cy={-6} r={11} fill="#5aa0e0" stroke={INK} strokeWidth={4} />)}
  <rect x={-360} y={8} width={620} height={14} fill="#1b6b3a" />
</g>);

// 0 — capa (close do torcedor palmeirense) -> telão "AMANHÃ" -> "14H"
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA} /></Palco>
    <Close f={f} {...TORC_PAL} expr={f < 10 ? 'curioso' : 'preocupado'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['O *PALMEIRAS* PASSA', 'PELO TOLUCA?']} y={400} size={118} stagger={0} />
  </>);
  const du = wt(0, 'duas') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, du]);
  const z = lerp(1.25, 1.06, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, du, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA} />
    <Pessoa f={f} x={1104} y={2060} h={880} {...TORC_PAL} seed={4} look={0} gesto={f >= du ? 'punho' : 'aponta'}
      expr={f >= du ? 'choque' : 'curioso'} />
    {f < du - 2 ? <TelaoTexto f={f} de={CAPA} linhas={[['AMANHÃ', 150]]} y={780} />
      : <TelaoTexto f={f} de={du} linhas={[['14H', 200]]} y={800} cor="#ffd640" />}
  </Palco>);
};

// 1 — avião chegando sobre a cidade à noite -> DOHA -> 13H DE VOO
const s1 = (f) => {
  const dh = wt(1, 'Doha') - 3, tz = wt(1, 'treze') - 3, hit = hitDe(f, [dh, tz]);
  const z = lerp(1.2, 1.03, easeOut(ramp(f, 0, 16))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const t = ramp(f, 0, 100);
  return (<Palco cam={[lerp(1000, 1200, smooth(ramp(f, 0, 90))), 1250 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="noite">
    <Cidade f={f} />
    <Aviao x={lerp(300, 1500, t)} y={lerp(1150, 1350, t)} s={1.15} rot={8} />
    {f < tz - 2 ? (f >= dh - 2 && <Placa nome="DOHA · CATAR" cores={['#7a1f3d', '#ffffff']} x={lerp(1000, 1200, smooth(ramp(f, 0, 90)))} y={800} f={f} de={dh} size={100} rot={-2} />)
      : <TextoPalco f={f} t="13H DE VOO" x={lerp(1000, 1200, smooth(ramp(f, 0, 90)))} y={820} de={tz} size={120} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 2 — gramado de treino (dia), cones, jogadores; "1 TREINO"
const s2 = (f) => {
  const jg = wt(2, 'jogo') - 3, tr = wt(2, 'treino') - 3, hit = hitDe(f, [jg, tr]);
  const z = lerp(1.08, 0.98, smooth(ramp(f, 0, 30))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, tr, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.06), 1420 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={['#cfd6e4', '#b8c2d6', '#cfd6e4', '#b8c2d6']} />
    {[600, 900, 1200, 1500].map((x, i) => <polygon key={i} points={`${x - 35},1760 ${x},1660 ${x + 35},1760`} fill="#ff8a1f" stroke={INK} strokeWidth={7} />)}
    <Atleta f={f} time={PAL} x={700} y={2000} h={820} seed={21} num="" look={1} run={f < 40} gesto={f >= tr ? 'ombros' : 'run'}
      expr={f >= tr ? 'preocupado' : 'neutro'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={PAL} x={1450} y={2040} h={860} seed={22} num="" flip look={-1} chute={pulse(f, 20, 6)} gesto={f >= tr ? 'cabeca' : 'cintura'}
      expr={f >= tr ? 'choque' : 'curioso'} pele="#e4b48c" cabelo="#3a2414" />
    <Bola x={lerp(1350, 900, ramp(f, 20, 45))} y={1960 - Math.sin(ramp(f, 20, 45) * Math.PI) * 120} r={40} f={f} />
    {f >= tr - 2 && <TextoPalco f={f} t="SÓ 1 TREINO" x={1104} y={860} de={tr} size={120} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 3 — prancheta do Palmeiras: lateral esquerda em foco, PIQUEREZ -> ARTHUR
const s3 = (f) => {
  const pq = wt(3, 'Piquerez') - 3, ar = wt(3, 'Arthur') - 3, hit = hitDe(f, [pq, ar]);
  const z = lerp(1.15, 1.0, smooth(ramp(f, 0, 40))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const pinos = [[1104, 1880], [780, 1600], [1104, 1620], [1430, 1600], [1700, 1300], [940, 1320], [1270, 1320],
    [700, 960], [1508, 960], [1104, 880]];
  const lat = [620, 1300];
  return (<Palco cam={[lerp(1104, lat[0], 0.2 * smooth(ramp(f, pq - 6, pq + 6))) + 15 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Prancheta />
    {pinos.map(([x, y], i) => <Pino key={i} f={f} x={x} y={y} cores={PAL.cores} de={i * 2} s={75} />)}
    {f < ar ? <Pino f={f} x={lat[0]} y={lat[1]} cores={PAL.cores} de={pq - 4} s={100} />
      : <Pino f={f} x={lat[0]} y={lat[1]} cores={['#ffd640', '#1b6b3a']} de={ar} s={100} />}
    {f >= pq - 2 && <Foco x={lat[0]} y={lat[1]} r={230} k={0.35} />}
    <Seta f={f} a={[380, 1620]} b={[580, 1370]} de={ar - 6} duracao={8} />
    {f < ar - 2 ? (f >= pq - 2 && <Placa nome="PIQUEREZ?" cores={PAL.cores} x={1050} y={760} f={f} de={pq} size={110} rot={-2} />)
      : <Placa nome="ARTHUR" cores={PAL.cores} x={1050} y={760} f={f} de={ar} size={120} rot={2} />}
  </Palco>);
};

// 4 — caminho: calendários 12 e 16 de dezembro, torcedor apontando
const s4 = (f) => {
  const su = wt(4, 'Sundowns') - 3, ps = wt(4, 'PSG') - 3, dz = wt(4, 'dezesseis') - 3, hit = hitDe(f, [su, ps, dz]);
  const z = lerp(1.1, 0.98, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const cx = f >= ps ? 1300 : f >= su ? 900 : 1104;
  return (<Palco cam={[lerp(1104, cx, 0.25) + 15 * Math.sin(f * 0.05), 1350 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <ContaBg />
    {f >= su - 4 && <Calendario x={820} y={1180} dia="12" mes="DEZ" s={0.95} />}
    {f >= ps - 4 && <Calendario x={1390} y={1180} dia="16" mes="DEZ" s={1.05 * (1 + 0.08 * pulse(f, dz, 8))} />}
    <Pessoa f={f} x={1104} y={2080} h={860} {...TORC_PAL} seed={4} look={f >= ps ? 1 : -1}
      gesto={f >= dz ? 'comemora' : 'aponta'} flip={f < ps} expr={f >= dz ? 'sorriso' : f >= ps ? 'choque' : 'curioso'} />
    {f < ps - 2 ? (f >= su - 2 && <Placa nome="SUNDOWNS" cores={SUN.cores} x={1104} y={780} f={f} de={su} size={110} rot={-2} />)
      : <Placa nome="FINAL: PSG" cores={PSG.cores} x={1104} y={780} f={f} de={ps} size={110} rot={2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
