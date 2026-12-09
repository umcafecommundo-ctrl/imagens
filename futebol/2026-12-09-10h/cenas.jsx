// RAIO-X EP. 15 (só registro interno) — Dia de Toluca x Palmeiras no Intercontinental (09/12/2026 10h).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta,
  Vestiario, ContaBg, Calendario, Bola, Foco, wt, time, lerp, ramp, smooth, easeOut, pulse, kick, INK} from '../kit';

const PAL = time('PALMEIRAS');
const TOL = time('TOLUCA');
const SUN = time('SUNDOWNS');
const PSG = time('PSG');
const TORC_PAL = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#1b6b3a', calca: '#2e3a52'};
const TORCIDA = ['#1b6b3a', '#ffffff', '#d0102b', '#ffffff'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor) -> telão HOJE -> 14H -> DOHA
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="tarde" torcida={TORCIDA} /></Palco>
    <Close f={f} {...TORC_PAL} expr={f < 10 ? 'curioso' : 'choque'} look={f < 18 ? 0 : -0.6} s={0.92} />
    <Texto f={f} linhas={['O *PALMEIRAS* PASSA', 'PELO TOLUCA?']} y={400} size={118} stagger={0} />
  </>);
  const du = wt(0, 'duas') - 3, dh = wt(0, 'Doha') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, du, dh]);
  const z = lerp(1.25, 1.06, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="tarde">
    <Telao f={f} luz="tarde" torcida={TORCIDA} />
    <Pessoa f={f} x={1104} y={2060} h={880} {...TORC_PAL} seed={4} look={0} gesto={f >= du ? 'punho' : 'aponta'}
      expr={f >= du ? 'sorriso' : 'curioso'} />
    {f < du - 2 ? <TelaoTexto f={f} de={CAPA} linhas={[['HOJE', 170]]} y={780} />
      : f < dh - 2 ? <TelaoTexto f={f} de={du} linhas={[['14H', 200]]} y={800} cor="#ffd640" />
      : <TelaoTexto f={f} de={dh} linhas={[['DOHA', 180]]} y={800} />}
  </Palco>);
};

// 1 — prancheta do Palmeiras: lateral esquerda -> ARTHUR
const s1 = (f) => {
  const le = wt(1, 'esquerda') - 3, ar = wt(1, 'Arthur') - 3, hit = hitDe(f, [le, ar]);
  const z = lerp(1.15, 1.0, smooth(ramp(f, 0, 40))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const pinos = [[1104, 1880], [780, 1600], [1104, 1620], [1430, 1600], [1700, 1300], [940, 1320], [1270, 1320],
    [700, 960], [1508, 960], [1104, 880]].filter(([x, y]) => !(x === 780 && y === 1600));
  const lat = [760, 1300];
  return (<Palco cam={[lerp(1104, lat[0], 0.12 * smooth(ramp(f, le - 6, le + 6))) + 15 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Prancheta />
    {pinos.map(([x, y], i) => <Pino key={i} f={f} x={x} y={y} cores={PAL.cores} de={i * 2} s={75} />)}
    {f >= le - 4 && (f < ar ? <Pino f={f} x={lat[0]} y={lat[1]} cores={['#9aa4b2', '#ffffff']} de={le - 4} s={100} />
      : <Pino f={f} x={lat[0]} y={lat[1]} cores={['#ffd640', '#1b6b3a']} de={ar} s={110} />)}
    {f >= le - 2 && <Foco x={lat[0]} y={lat[1]} r={230} k={0.35} />}
    <Seta f={f} a={[520, 1650]} b={[700, 1390]} de={le} duracao={8} />
    {f >= ar - 2 && <Placa nome="ARTHUR" cores={PAL.cores} x={1104} y={760} f={f} de={ar} size={120} rot={2} />}
  </Palco>);
};

// 2 — estádio à noite, 3 atacantes do Toluca correndo; placas uma por vez
const s2 = (f) => {
  const he = wt(2, 'Helinho') - 3, ve = wt(2, 'Vega') - 3, pa = wt(2, 'Paulinho') - 3, hit = hitDe(f, [he, ve, pa]);
  const foco = f >= pa ? 1500 : f >= ve ? 1104 : 700;
  const cx = lerp(1104, foco, 0.3 * smooth(ramp(f, he - 6, he + 10)));
  const z = lerp(1.2, 1.02, easeOut(ramp(f, 0, 16))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const nome = f >= pa - 2 ? ['PAULINHO', pa] : f >= ve - 2 ? ['ALEXIS VEGA', ve] : f >= he - 2 ? ['HELINHO', he] : null;
  return (<Palco cam={[cx + 15 * Math.sin(f * 0.05), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="noite">
    <Estadio f={f} luz="noite" torcida={['#d0102b', '#ffffff', '#d0102b', '#ffffff']} />
    <Atleta f={f} time={TOL} x={700} y={2010} h={820} seed={31} num="" look={1} run={f < he + 10} gesto={f >= he ? 'comemora' : 'run'}
      expr={f >= he ? 'sorriso' : 'neutro'} pele="#c98d62" cabelo="#151010" />
    <Atleta f={f} time={TOL} x={1104} y={2060} h={860} seed={32} num="" look={0} run={f < ve + 8} gesto={f >= ve ? 'punho' : 'run'}
      expr={f >= ve ? 'desconfiado' : 'curioso'} pele="#e4b48c" cabelo="#2a1a10" />
    <Atleta f={f} time={TOL} x={1500} y={2020} h={830} seed={33} num="" flip look={-1} chute={pulse(f, pa, 6)} gesto={f >= pa ? 'aponta' : 'cintura'}
      expr={f >= pa ? 'choque' : 'neutro'} pele="#e9c19a" cabelo="#4a2a14" />
    <Bola x={lerp(1450, 1200, ramp(f, pa, pa + 20))} y={1990 - Math.sin(ramp(f, pa, pa + 20) * Math.PI) * 140} r={40} f={f} />
    {nome && <Placa nome={nome[0]} cores={TOL.cores} x={cx} y={800} f={f} de={nome[1]} size={110} rot={nome[1] === ve ? 2 : -2} />}
  </Palco>);
};

// 3 — vestiário: atleta do Palmeiras sentado, lamenta; FORA
const s3 = (f) => {
  const fo = wt(3, 'fora') - 3, to = wt(3, 'Toluca', 0) - 3, hit = hitDe(f, [fo, to]);
  const z = lerp(1.05, 1.18, smooth(ramp(f, 0, 90))) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1000, 1200, smooth(ramp(f, 0, 100))), 1250 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Vestiario cores={PAL.cores} />
    <Atleta f={f} time={PAL} x={900} y={1500 + 0.28 * 820} h={820} seed={41} num="" look={1}
      gesto={f >= fo ? 'cabeca' : 'maos_peito'} expr={f >= fo ? 'preocupado' : f >= 15 ? 'curioso' : 'neutro'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={TOL} x={1430} y={1800} h={860} seed={33} num="" flip look={-1} gesto={f >= to ? 'comemora' : 'cintura'}
      expr={f >= to ? 'sorriso' : 'desconfiado'} pele="#e9c19a" cabelo="#4a2a14" />
    {f >= fo - 2 && (f < to - 2 ? <TextoPalco f={f} t="FORA" x={1050} y={820} de={fo} size={150} rot={-3} cor="#ff5a5a" />
      : <Placa nome="TOLUCA: JOGA" cores={TOL.cores} x={1200} y={820} f={f} de={to} size={100} rot={2} />)}
  </Palco>);
};

// 4 — gramado de dia, árbitro com apito; bandeira da Itália desenhada (3 faixas lisas) -> nome
const s4 = (f) => {
  const ap = wt(4, 'apita') - 3, it = wt(4, 'italiano') - 3, ma = wt(4, 'Mariani') - 3, hit = hitDe(f, [ap, it, ma]);
  const z = lerp(1.3, 1.05, easeOut(ramp(f, 0, 18))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const tremula = (k) => 12 * Math.sin(f * 0.25 + k);
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.06), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={TORCIDA} />
    <Pessoa f={f} x={1104} y={2060} h={900} pele="#e4b48c" cabelo="#2a1a10" penteado="careca" roupa="#1a1a1a" calca="#1a1a1a" seed={7}
      gesto={f >= ma ? 'up' : f >= ap ? 'aponta' : 'cintura'} expr={f >= ma ? 'bravo' : f >= it ? 'desconfiado' : 'neutro'} look={f >= it ? 0 : 1} />
    {f >= it - 2 && f < ma - 2 && (<g transform={`translate(1104,${900 + tremula(0)}) scale(${0.6 + 0.4 * easeOut(ramp(f, it - 2, it + 6))})`}>
      <rect x={-330} y={-200} width={220} height={400} fill="#1b8a3e" stroke={INK} strokeWidth={10} />
      <rect x={-110} y={-200} width={220} height={400} fill="#ffffff" stroke={INK} strokeWidth={10} />
      <rect x={110} y={-200} width={220} height={400} fill="#d0202b" stroke={INK} strokeWidth={10} />
    </g>)}
    {f >= ma - 2 && <Placa nome="MARIANI" cores={['#1a1a1a', '#ffd640']} x={1104} y={800} f={f} de={ma} size={110} rot={-2} />}
  </Palco>);
};

// 5 — caminho: calendário 12 DEZ (Sundowns) e 16 DEZ (PSG)
const s5 = (f) => {
  const su = wt(5, 'Sundowns') - 3, ps = wt(5, 'PSG') - 3, hit = hitDe(f, [su, ps]);
  const z = lerp(1.1, 0.98, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const cx = f >= ps ? 1300 : f >= su ? 900 : 1104;
  return (<Palco cam={[lerp(1104, cx, 0.25) + 15 * Math.sin(f * 0.05), 1350 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <ContaBg />
    {f >= su - 4 && <Calendario x={820} y={1180} dia="12" mes="DEZ" s={0.95} />}
    {f >= ps - 4 && <Calendario x={1390} y={1180} dia="16" mes="DEZ" s={1.05 * (1 + 0.08 * pulse(f, ps, 8))} />}
    <Pessoa f={f} x={1104} y={2080} h={860} {...TORC_PAL} seed={4} look={f >= ps ? 1 : -1}
      gesto={f >= ps ? 'comemora' : 'aponta'} flip={f < ps} expr={f >= ps ? 'choque' : 'curioso'} />
    {f < ps - 2 ? (f >= su - 2 && <Placa nome="SUNDOWNS" cores={SUN.cores} x={1104} y={780} f={f} de={su} size={110} rot={-2} />)
      : <Placa nome="FINAL: PSG" cores={PSG.cores} x={1104} y={780} f={f} de={ps} size={110} rot={2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
