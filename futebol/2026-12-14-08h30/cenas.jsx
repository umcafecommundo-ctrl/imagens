// BASTIDORES EP. 33 (só registro interno) — Palmeiras de férias: volta em 6/1, Abel sem data, Paulistão e Supercopa (14/12/2026 08h30).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Prancheta, Pino, Seta,
  Quintal, Calendario, Confete, wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const PAL = time('PALMEIRAS');
const FLA = time('FLAMENGO');
const VERDE = '#1b6b3a';
const TORC_PAL = {pele: '#e4b48c', cabelo: '#3a2414', penteado: 'curto', roupa: VERDE, calca: '#2e3a52'};
const TECNICO = {pele: '#e4b48c', cabelo: '#2a2420', penteado: 'curto', roupa: '#f2f2f2', calca: '#c9b48a', barba: true};
const TORCIDA = ['#1b6b3a', '#ffffff', '#f5c400', '#1b6b3a'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor palmeirense) -> painel da conta: 23 DIAS
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><ContaBg /></Palco>
    <Close f={f} {...TORC_PAL} expr={f < 14 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['PALMEIRAS SÓ', 'VOLTA EM *23 DIAS*']} y={400} size={120} stagger={0} />
  </>);
  const tr = wt(0, 'tres') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, tr]);
  const z = lerp(1.2, 1.04, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, tr, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(g * 0.05), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <ContaBg />
    <Atleta f={f} time={PAL} num="10" x={1104} y={2000} h={860} seed={11} look={f >= tr ? -0.5 : 0.4}
      gesto={f >= tr ? 'cabeca' : 'cintura'} expr={f >= tr ? 'choque' : 'curioso'} pele="#c98d62" cabelo="#151010" />
    {f < tr - 2 ? <Placa nome="DE FÉRIAS" cores={PAL.cores} x={1104} y={820} f={f} de={CAPA} size={110} rot={-2} />
      : <TextoPalco f={f} t="23 DIAS" x={1104} y={900} de={tr} size={175} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 1 — gramado da Academia de dia: elenco volta a treinar em 6 de janeiro
const s1 = (f) => {
  const el = wt(1, 'elenco') - 3, se = wt(1, 'seis') - 3, hit = hitDe(f, [el, se]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, se, 8));
  const corre = f >= el && f < el + 40;
  return (<Palco cam={[lerp(980, 1200, smooth(ramp(f, 0, 80))), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="dia">
    <Estadio f={f} luz="dia" torcida={TORCIDA} pulo={0} />
    <Atleta f={f} time={PAL} num="5" x={720} y={1980} h={800} seed={3} look={1} run={corre ? 0.7 : null}
      gesto={f >= se ? 'comemora' : 'cintura'} expr={f >= se ? 'sorriso' : 'neutro'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={PAL} num="8" x={1480} y={2010} h={820} seed={7} flip look={-1} run={corre ? 0.7 : null}
      gesto={f >= se ? 'punho' : 'maos_peito'} expr={f >= se ? 'sorriso' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
    {f < se - 2 ? (f >= el - 2 && <Placa nome="REAPRESENTAÇÃO" cores={PAL.cores} x={1104} y={800} f={f} de={el} size={90} rot={-2} />)
      : <g transform={`translate(0, ${-30 * (1 - pop(f, se, 8))})`}><Calendario x={1104} y={950} dia="6" mes="JAN" s={pop(f, se, 8) * 1.2} /></g>}
  </Palco>);
};

// 2 — quintal ensolarado: o técnico em férias mais longas, volta sem data
const s2 = (f) => {
  const fe = wt(2, 'ferias') - 3, da = wt(2, 'data') - 3, hit = hitDe(f, [fe, da]);
  const z = lerp(1.22, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1330 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dia">
    <Quintal luz="dia" f={f} />
    <Pessoa f={f} x={1104} y={1820} h={900} seed={11} {...TECNICO} expr={f >= da ? 'desconfiado' : f >= fe ? 'sorriso' : 'neutro'}
      look={f >= da ? -0.6 : 0.5} gesto={f >= da ? 'ombros' : f >= fe ? 'acena' : 'cintura'} />
    {f < da - 2 ? <Placa nome="FÉRIAS DO TÉCNICO" cores={PAL.cores} x={1104} y={800} f={f} de={Math.max(0, fe)} size={84} rot={-2} />
      : <TextoPalco f={f} t="VOLTA: SEM DATA" x={1104} y={820} de={da} size={110} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 3 — prancheta: estreia x Capivariano, fora, com time alternativo
const s3 = (f) => {
  const ca = wt(3, 'Capivariano') - 3, al = wt(3, 'alternativo') - 3, ti = wt(3, 'time') - 3, hit = hitDe(f, [ca, ti, al]);
  const z = lerp(1.08, 0.94, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, hit, 8));
  const P = [[700, 1500], [1104, 1580], [1508, 1500], [820, 1260], [1388, 1260], [1104, 1180]];
  return (<Palco cam={[1104 + 40 * Math.sin(f * 0.04), 1250 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Prancheta />
    <Pino f={f} x={1104} y={1880} cores={PAL.cores} de={0} s={100} />
    {P.map(([x, y], i) => <Pino key={i} f={f} x={x} y={y} cores={f >= ti ? ['#ffd640', VERDE] : PAL.cores} de={4 + i * 3} s={95} rotulo={f >= ti ? 'B' : ''} />)}
    <Seta f={f} a={[1104, 1120]} b={[1104, 700]} de={ca} />
    {f < ti - 2 ? (f >= ca - 2 && <TextoPalco f={f} t="x CAPIVARIANO" x={1104} y={600} de={ca} size={92} rot={-2} />)
      : <TextoPalco f={f} t="TIME ALTERNATIVO" x={1104} y={600} de={ti} size={78} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 4 — telão: Supercopa contra o Flamengo, 24 de janeiro
const s4 = (f) => {
  const qu = wt(4, 'quatro') - 3, su = wt(4, 'Supercopa') - 3, fl = wt(4, 'Flamengo') - 3, hit = hitDe(f, [qu, su, fl]);
  const z = lerp(1.25, 1.06, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA} />
    <Pessoa f={f} x={1104} y={2060} h={880} {...TORC_PAL} seed={4} look={0}
      gesto={f >= fl ? 'punho' : f >= su ? 'aponta' : 'maos_peito'} expr={f >= fl ? 'bravo' : f >= su ? 'choque' : 'curioso'} />
    {f < su - 2 ? (f >= qu - 2 && <g transform={`translate(0, ${-30 * (1 - pop(f, qu, 8))})`}><Calendario x={1104} y={880} dia="24" mes="JAN" s={pop(f, qu, 8)} /></g>)
      : f < fl - 2 ? <TelaoTexto f={f} de={su} linhas={[['SUPERCOPA', 130]]} y={790} cor="#ffd640" />
      : <TelaoTexto f={f} de={fl} linhas={[['PAL x FLA', 140]]} y={790} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
