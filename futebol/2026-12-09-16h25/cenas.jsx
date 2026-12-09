// FIM DE JOGO EP. 16 (só registro interno) — Copa Intercontinental: Palmeiras 2x1 Toluca em Doha (09/12/2026 16h25).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta,
  Vestiario, Gol, Goleiro, Bola, BolaVoo, Foco, Calendario, Confete, FogosLoop, wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const PAL = time('PALMEIRAS');
const TOL = time('TOLUCA');
const SUN = time('SUNDOWNS');
const PSG = time('PSG');
const TORC_PAL = {pele: '#c98d62', cabelo: '#151010', penteado: 'curto', roupa: '#1b6b3a', calca: '#2e3a52'};
const TORCIDA = ['#1b6b3a', '#ffffff', '#d0102b', '#1b6b3a'];
const PLACAR = 'PAL 2 x 1 TOL';
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor palmeirense) -> telão com o placar final
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA} /></Palco>
    <Close f={f} {...TORC_PAL} expr={f < 10 ? 'choque' : 'sorriso'} look={f < 18 ? 0 : -0.6} s={0.92} />
    <Texto f={f} linhas={['O PALMEIRAS', '*PASSOU*!']} y={400} size={140} stagger={0} />
  </>);
  const tl = wt(0, 'Toluca') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, tl]);
  const z = lerp(1.25, 1.06, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, tl, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA} />
    <Pessoa f={f} x={1104} y={2060 - Math.abs(Math.sin(f * 0.3)) * 40} h={880} {...TORC_PAL} seed={4} look={0}
      gesto={f >= tl ? 'comemora' : 'punho'} expr={f >= tl ? 'sorriso' : 'curioso'} />
    {f < tl - 2 ? <TelaoTexto f={f} de={CAPA} linhas={[['FIM DE JOGO', 130]]} y={780} />
      : <TelaoTexto f={f} de={tl} linhas={[[PLACAR, 120]]} y={800} cor="#ffd640" />}
  </Palco>);
};

// 1 — Flaco López bate de primeira, rede estufa (estádio à noite em Doha)
const s1 = (f) => {
  const fl = wt(1, 'Flaco') - 3, go = wt(1, 'Gomez') - 3, hit = hitDe(f, [fl, go]);
  const chute = fl + 4, entra = chute + 10;
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, entra, 8));
  return (<Palco cam={[lerp(1000, 1180, smooth(ramp(f, 0, 50))), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="noite">
    <Estadio f={f} luz="noite" torcida={TORCIDA} />
    <Gol x={1560} base={1660} estufa={f >= entra ? Math.max(0, 1 - (f - entra) / 12) : 0} />
    <Goleiro f={f} time={{cores: ['#2b2b2b', '#111111', '#111111']}} x={f >= chute ? lerp(1540, 1440, ramp(f, chute, chute + 6)) : 1540}
      base={1660} gesto={f >= chute ? 'up' : 'cintura'} expr={f >= entra ? 'choque' : 'bravo'} />
    <Atleta f={f} time={PAL} num="9" x={900} y={2040} h={880} seed={12} look={1} chute={pulse(f, chute, 5)}
      gesto={f >= go ? 'aponta' : f >= entra + 4 ? 'comemora' : 'cintura'} expr={f >= entra ? 'sorriso' : 'curioso'} pele="#e4b48c" cabelo="#3a2414" />
    {f < chute ? <Bola x={1040} y={2030} r={48} f={f} />
      : <BolaVoo f={f} de={chute} duracao={10} x0={1040} y0={2030} x1={1700} y1={1560} r0={48} r1={18} arco={60} />}
    {f < go - 2 ? (f >= fl - 2 && <Placa nome="FLACO LÓPEZ" cores={PAL.cores} x={1104} y={800} f={f} de={fl} size={100} rot={-2} />)
      : <Placa nome="PASSE DE GÓMEZ" cores={PAL.cores} x={1104} y={800} f={f} de={go} size={78} rot={2} />}
  </Palco>);
};

// 2 — Nicolás Castro chuta rasteiro e empata (estádio à tarde, gol do outro lado)
const s2 = (f) => {
  const ca = wt(2, 'Castro') - 3, em = wt(2, 'empatou') - 3, hit = hitDe(f, [ca, em]);
  const chute = ca + 4;
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, em, 8));
  return (<Palco cam={[lerp(1250, 1050, smooth(ramp(f, 0, 50))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={['#d0102b', '#ffffff', '#d0102b', '#1b6b3a']} />
    <Gol x={640} base={1660} estufa={f >= chute + 10 ? Math.max(0, 1 - (f - chute - 10) / 12) : 0} />
    <Goleiro f={f} time={{cores: ['#f2c21b', '#111111', '#111111']}} x={f >= chute ? lerp(640, 780, ramp(f, chute, chute + 6)) : 640} base={1660}
      gesto={f >= chute ? 'up' : 'cintura'} expr={f >= chute + 10 ? 'choque' : 'bravo'} />
    <Atleta f={f} time={TOL} num="10" x={1250} y={2040} h={880} seed={7} flip look={-1} chute={pulse(f, chute, 5)}
      gesto={f >= chute + 14 ? 'comemora' : 'cintura'} expr={f >= chute + 10 ? 'sorriso' : 'curioso'} pele="#c98d62" cabelo="#151010" />
    {f < chute ? <Bola x={1110} y={2030} r={48} f={f} />
      : <BolaVoo f={f} de={chute} duracao={10} x0={1110} y0={2030} x1={520} y1={1610} r0={48} r1={18} arco={10} />}
    {f < em - 2 ? (f >= ca - 2 && <Placa nome="NICOLÁS CASTRO" cores={TOL.cores} x={1104} y={800} f={f} de={ca} size={80} rot={-2} />)
      : <TextoPalco f={f} t="1 x 1" x={1104} y={800} de={em} size={170} rot={2} cor="#ffffff" />}
  </Palco>);
};

// 3 — prancheta: Andreas Pereira lança, Sosa sai na cara e marca
const s3 = (f) => {
  const an = wt(3, 'Andreas') - 3, so = wt(3, 'Sosa') - 3, vi = wt(3, 'vitoria') - 3, hit = hitDe(f, [an, so, vi]);
  const z = lerp(1.15, 1.0, smooth(ramp(f, 0, 40))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const AN = [800, 1550], SO = [1350, 1000], G = [1104, 560];
  return (<Palco cam={[1104 + 15 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Prancheta />
    {[[1104, 1880], [780, 1700], [1430, 1700], [520, 1330], [1690, 1330], [1000, 1250], AN, SO].map(([x, y], i) =>
      <Pino key={i} f={f} x={x} y={y} cores={PAL.cores} de={i * 2} s={i >= 6 ? 100 : 75} />)}
    {[[900, 1050], [1250, 1150], [1450, 850]].map(([x, y], i) =>
      <Pino key={'t' + i} f={f} x={x} y={y} cores={TOL.cores} de={4 + i * 2} s={75} />)}
    <Foco x={f >= so ? SO[0] : AN[0]} y={f >= so ? SO[1] : AN[1]} r={230} k={0.35} />
    <Seta f={f} a={AN} b={SO} de={an} duracao={10} />
    <Seta f={f} a={SO} b={G} de={so} duracao={8} cor="#ffffff" />
    {f < so - 2 ? (f >= an - 2 && <Placa nome="ANDREAS PEREIRA" cores={PAL.cores} x={1104} y={700} f={f} de={an} size={90} rot={-2} />)
      : f < vi - 2 ? <Placa nome="RAMÓN SOSA" cores={PAL.cores} x={1104} y={700} f={f} de={so} size={110} rot={2} />
      : <TextoPalco f={f} t="2 x 1" x={1104} y={720} de={vi} size={170} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 4 — vestiário em festa: sábado o Sundowns, depois o PSG
const s4 = (f) => {
  const su = wt(4, 'Sundowns') - 3, sa = wt(4, 'sabado') - 3, ps = wt(4, 'PSG') - 3, hit = hitDe(f, [su, sa, ps]);
  const z = lerp(1.25, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1350 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Vestiario cores={['#1b6b3a', '#ffffff', '#1b6b3a']} />
    <Atleta f={f} time={PAL} num="9" x={720} y={1800 - Math.abs(Math.sin(f * 0.3)) * 40} h={840} seed={12} look={1} gesto="comemora"
      expr="sorriso" pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={PAL} num="19" x={1490} y={1800 - Math.abs(Math.sin(f * 0.3 + 1)) * 40} h={840} seed={11} flip look={-1}
      gesto={f >= ps ? 'aponta' : 'comemora'} expr={f >= ps ? 'desconfiado' : 'sorriso'} pele="#8a5a3c" cabelo="#151010" />
    <Confete f={f} de={0} cores={['#ffd640', '#2fa35c', '#ffffff', '#1b6b3a']} />
    {f < sa - 2 ? (f >= su - 2 && <Placa nome="SUNDOWNS" cores={SUN.cores} x={1104} y={800} f={f} de={su} size={120} rot={-2} />)
      : f < ps - 2 ? <g transform={`translate(0, ${-30 * (1 - pop(f, sa, 8))})`}><Calendario x={1104} y={900} dia="12" mes="DEZ" s={pop(f, sa, 8)} /></g>
      : <Placa nome="FINAL: PSG" cores={PSG.cores} x={1104} y={800} f={f} de={ps} size={120} rot={2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
