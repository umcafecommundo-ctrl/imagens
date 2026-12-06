// RAIO-X EP. 13 (só registro interno) — Dia da final da Copa do Brasil: escalações prováveis e árbitro (06/12/2026 12h).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta,
  Vestiario, Gol, Goleiro, Bola, Foco, wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const GRE = time('GRÊMIO');
const PAL = time('PALMEIRAS');
const GOL_GRE = {cores: ['#f2c21b', '#111111', '#111111'], faixa: null};   // uniforme de goleiro genérico
const ARB = {cores: ['#111111', '#f2c21b', '#111111'], faixa: null};
const TORC_GRE = {pele: '#e4b48c', cabelo: '#3a2414', penteado: 'curto', roupa: '#1e6fbf', calca: '#2e3a52'};
const TORCIDA = ['#1e6fbf', '#1b6b3a', '#ffffff', '#111111'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor gremista) -> telão "HOJE · 16H"
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA} /></Palco>
    <Close f={f} {...TORC_GRE} expr={f < 10 ? 'curioso' : 'desconfiado'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['O GRÊMIO PARA', 'O *PALMEIRAS* HOJE?']} y={400} size={118} stagger={0} />
  </>);
  const qu = wt(0, 'quatro') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, qu]);
  const z = lerp(1.25, 1.06, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, qu, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="tarde" torcida={TORCIDA} />
    <Pessoa f={f} x={1104} y={2060} h={880} {...TORC_GRE} seed={4} look={0} gesto={f >= qu ? 'punho' : 'aponta'}
      expr={f >= qu ? 'choque' : 'curioso'} />
    {f < qu - 2 ? <TelaoTexto f={f} de={CAPA} linhas={[['FINAL HOJE', 140]]} y={780} />
      : <TelaoTexto f={f} de={qu} linhas={[['16H', 200]]} y={800} cor="#ffd640" />}
  </Palco>);
};

// 1 — goleiro do Grêmio defendendo no estádio -> WEVERTON / EX-PALMEIRAS
const s1 = (f) => {
  const we = wt(1, 'Weverton') - 3, pa = wt(1, 'Palmeiras') - 3, hit = hitDe(f, [we, pa]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const pega = ramp(f, we - 10, we);
  return (<Palco cam={[lerp(1250, 1104, smooth(ramp(f, 0, 50))), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={TORCIDA} />
    <Gol x={1560} base={1660} />
    <Goleiro f={f} time={PAL} x={1540} base={1660} gesto="cintura" expr="neutro" />
    <Atleta f={f} time={GOL_GRE} x={1000} y={2040} h={880} seed={3} num="1" look={1}
      gesto={f >= we ? 'up' : 'cintura'} expr={f >= pa ? 'sorriso' : f >= we ? 'bravo' : 'curioso'} pele="#c98d62" cabelo="#151010" />
    {f < we
      ? <Bola x={lerp(1900, 1040, pega)} y={lerp(1900, 1130, pega) - Math.sin(pega * Math.PI) * 180} r={lerp(30, 46, pega)} f={f} />
      : <Bola x={1040} y={1120} r={46} f={f} />}
    {f < pa - 2 ? (f >= we - 2 && <Placa nome="WEVERTON" cores={GRE.cores} x={1104} y={800} f={f} de={we} size={110} rot={-2} />)
      : <Placa nome="EX-PALMEIRAS" cores={PAL.cores} x={1104} y={800} f={f} de={pa} size={96} rot={2} />}
  </Palco>);
};

// 2 — prancheta do Grêmio: os 3 da frente, um de cada vez
const s2 = (f) => {
  const pv = wt(2, 'Pavon') - 3, am = wt(2, 'Amuzu') - 3, cv = wt(2, 'Carlos') - 3, hit = hitDe(f, [pv, am, cv]);
  const z = lerp(1.15, 1.0, smooth(ramp(f, 0, 40))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const pinos = [[1104, 1880], [780, 1620], [1104, 1640], [1430, 1620], [520, 1330], [900, 1360], [1300, 1360], [1690, 1330],
    [700, 960], [1508, 960], [1104, 880]];
  const alvo = f >= cv ? [1104, 880] : f >= am ? [1508, 960] : f >= pv ? [700, 960] : [1104, 1300];
  return (<Palco cam={[lerp(1104, alvo[0], 0.35) + 15 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Prancheta />
    {pinos.map(([x, y], i) => <Pino key={i} f={f} x={x} y={y} cores={GRE.cores} de={i * 2} s={i >= 8 ? 100 : 75} />)}
    {f >= pv - 2 && <Foco x={alvo[0]} y={alvo[1]} r={230} k={0.35} />}
    <Seta f={f} a={[1104, 1300]} b={[1104, 1000]} de={cv} duracao={10} />
    {f < am - 2 ? <Placa nome="PAVÓN" cores={GRE.cores} x={1104} y={620} f={f} de={pv} size={110} rot={-2} />
      : f < cv - 2 ? <Placa nome="AMUZU" cores={GRE.cores} x={1104} y={620} f={f} de={am} size={110} rot={2} />
        : <Placa nome="CARLOS VINÍCIUS" cores={GRE.cores} x={1104} y={620} f={f} de={cv} size={80} rot={-2} />}
  </Palco>);
};

// 3 — ataque do Palmeiras correndo no gramado (tarde), placas uma de cada vez
const s3 = (f) => {
  const ar = wt(3, 'Arias') - 3, fl = wt(3, 'Flaco') - 3, so = wt(3, 'Sosa') - 3, hit = hitDe(f, [ar, fl, so]);
  const z = lerp(1.22, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const cx = f >= so ? 1380 : f >= fl ? 1104 : f >= ar ? 830 : 1104;
  return (<Palco cam={[lerp(1104, cx, 0.4) + 15 * Math.sin(f * 0.05), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={['#1b6b3a', '#ffffff', '#1b6b3a', '#ffffff']} />
    <Atleta f={f} time={PAL} x={760} y={2000} h={820} seed={11} num="11" look={1} run={f < 30} gesto={f >= ar ? 'comemora' : 'run'}
      expr={f >= ar ? 'sorriso' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={PAL} x={1104} y={2060} h={880} seed={12} num="9" look={0} run={f < 30} gesto={f >= fl ? 'punho' : 'run'}
      expr={f >= fl ? 'bravo' : 'neutro'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={PAL} x={1450} y={2000} h={820} seed={13} num="7" flip look={-1} run={f < 30} gesto={f >= so ? 'aponta' : 'run'}
      expr={f >= so ? 'desconfiado' : 'neutro'} pele="#c98d62" cabelo="#151010" />
    {f < fl - 2 ? (f >= ar - 2 && <Placa nome="ARIAS" cores={PAL.cores} x={830} y={820} f={f} de={ar} size={110} rot={-2} />)
      : f < so - 2 ? <Placa nome="FLACO LÓPEZ" cores={PAL.cores} x={1104} y={820} f={f} de={fl} size={96} rot={2} />
        : <Placa nome="RAMÓN SOSA" cores={PAL.cores} x={1150} y={820} f={f} de={so} size={92} rot={-2} />}
  </Palco>);
};

// 4 — vestiário da arbitragem: o árbitro com apito -> BRUNO ARLEU
const s4 = (f) => {
  const ap = wt(4, 'apita') - 3, br = wt(4, 'Bruno') - 3, ri = wt(4, 'Rio') - 3, hit = hitDe(f, [ap, br, ri]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.06), 1340 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Vestiario cores={['#111111', '#f2c21b', '#ffffff']} />
    <Atleta f={f} time={ARB} num="" x={1104} y={1900} h={900} seed={8} look={0}
      gesto={f >= ri ? 'aponta' : f >= ap ? 'up' : 'cintura'} expr={f >= br ? 'bravo' : f >= ap ? 'curioso' : 'neutro'}
      pele="#e4b48c" cabelo="#151010" />
    {f < br - 2 ? (f >= ap - 2 && <TextoPalco f={f} t="ÁRBITRO" x={1104} y={780} de={ap} size={160} rot={-2} cor="#ffd640" />)
      : <Placa nome="BRUNO ARLEU (RJ)" cores={['#111111', '#f2c21b', '#ffffff']} x={1104} y={780} f={f} de={br} size={74} rot={2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
