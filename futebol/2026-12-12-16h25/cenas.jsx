// FIM DE JOGO EP. 17 (só registro interno) — Copa Intercontinental: Palmeiras 0x0 Sundowns, 4x5 nos pênaltis (12/12/2026 16h25).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta,
  Vestiario, Gol, Goleiro, Bola, BolaVoo, Foco, Calendario, wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const PAL = time('PALMEIRAS');
const SUN = time('SUNDOWNS');
const PSG = time('PSG');
const TORC_PAL = {pele: '#c98d62', cabelo: '#151010', penteado: 'curto', roupa: '#1b6b3a', calca: '#2e3a52'};
const TORCIDA = ['#1b6b3a', '#ffffff', '#f5c400', '#1b6b3a'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor palmeirense em choque) -> telão com os pênaltis
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA} /></Palco>
    <Close f={f} {...TORC_PAL} expr={f < 12 ? 'preocupado' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['O PALMEIRAS', '*CAIU*!']} y={400} size={140} stagger={0} />
  </>);
  const pe = wt(0, 'penaltis') - 3, ci = wt(0, 'cinco') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, pe, ci]);
  const z = lerp(1.25, 1.06, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, ci, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA} />
    <Pessoa f={f} x={1104} y={2060} h={880} {...TORC_PAL} seed={4} look={0}
      gesto={f >= ci ? 'cabeca' : 'maos_peito'} expr={f >= ci ? 'choque' : 'preocupado'} />
    {f < ci - 2 ? <TelaoTexto f={f} de={CAPA} linhas={[['PÊNALTIS', 140]]} y={780} />
      : <TelaoTexto f={f} de={ci} linhas={[['SUN 5 x 4 PAL', 115]]} y={800} cor="#ffd640" />}
  </Palco>);
};

// 1 — Sosa bate, rede estufa... mas o gol é anulado (estádio à noite)
const s1 = (f) => {
  const so = wt(1, 'Sosa') - 3, an = wt(1, 'anulado') - 3, im = wt(1, 'impedimento') - 3, hit = hitDe(f, [so, an, im]);
  const chute = so + 4, entra = chute + 10;
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, an, 8));
  return (<Palco cam={[lerp(1000, 1180, smooth(ramp(f, 0, 50))), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="noite">
    <Estadio f={f} luz="noite" torcida={TORCIDA} />
    <Gol x={1560} base={1660} estufa={f >= entra ? Math.max(0, 1 - (f - entra) / 12) : 0} />
    <Goleiro f={f} time={{cores: ['#2b2b2b', '#111111', '#111111']}} x={f >= chute ? lerp(1540, 1440, ramp(f, chute, chute + 6)) : 1540}
      base={1660} gesto={f >= chute ? 'up' : 'cintura'} expr={f >= an ? 'sorriso' : f >= entra ? 'choque' : 'bravo'} />
    <Atleta f={f} time={PAL} num="19" x={900} y={2040} h={880} seed={11} look={1} chute={pulse(f, chute, 5)}
      gesto={f >= an ? 'cabeca' : f >= entra + 4 ? 'comemora' : 'cintura'} expr={f >= an ? 'choque' : f >= entra ? 'sorriso' : 'curioso'}
      pele="#8a5a3c" cabelo="#151010" />
    {f < chute ? <Bola x={1040} y={2030} r={48} f={f} />
      : <BolaVoo f={f} de={chute} duracao={10} x0={1040} y0={2030} x1={1700} y1={1560} r0={48} r1={18} arco={60} />}
    {f < an - 2 ? (f >= so - 2 && <Placa nome="RAMÓN SOSA" cores={PAL.cores} x={1104} y={800} f={f} de={so} size={110} rot={-2} />)
      : <TextoPalco f={f} t="ANULADO" x={1104} y={800} de={an} size={160} rot={2} cor="#ff5a4a" />}
  </Palco>);
};

// 2 — prancheta: duas bolas na trave (Giay e Maurício) e o 0 x 0
const s2 = (f) => {
  const gi = wt(2, 'Giay') - 3, ma = wt(2, 'Mauricio') - 3, ze = wt(2, 'Zero') - 3, hit = hitDe(f, [gi, ma, ze]);
  const z = lerp(1.15, 1.0, smooth(ramp(f, 0, 40))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const GI = [1600, 1300], MA = [700, 1250], T1 = [1250, 560], T2 = [960, 560];
  return (<Palco cam={[1104 + 15 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Prancheta />
    {[[1104, 1880], [780, 1700], [1430, 1700], [1000, 1450], GI, MA].map(([x, y], i) =>
      <Pino key={i} f={f} x={x} y={y} cores={PAL.cores} de={i * 2} s={i >= 4 ? 100 : 75} />)}
    {[[900, 900], [1250, 950], [1104, 700]].map(([x, y], i) =>
      <Pino key={'s' + i} f={f} x={x} y={y} cores={SUN.cores} de={4 + i * 2} s={75} />)}
    <Foco x={f >= ma ? MA[0] : GI[0]} y={f >= ma ? MA[1] : GI[1]} r={230} k={0.35} />
    <Seta f={f} a={GI} b={T1} de={gi} duracao={8} />
    <Seta f={f} a={MA} b={T2} de={ma} duracao={8} cor="#ffffff" />
    {f < ma - 2 ? (f >= gi - 2 && <Placa nome="GIAY: TRAVE" cores={PAL.cores} x={1104} y={1000} f={f} de={gi} size={90} rot={-2} />)
      : f < ze - 2 ? <Placa nome="MAURÍCIO: TRAVE" cores={PAL.cores} x={1104} y={1000} f={f} de={ma} size={84} rot={2} />
      : <TextoPalco f={f} t="0 x 0" x={1104} y={1000} de={ze} size={190} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 3 — disputa de pênaltis: Williams pega duas (estádio à tarde, gol no centro)
const s3 = (f) => {
  const wi = wt(3, 'Williams') - 3, go = wt(3, 'Gomez') - 3, an = wt(3, 'Anderson') - 3, hit = hitDe(f, [wi, go, an]);
  const c1 = go - 2, c2 = an - 4; // chutes
  const ch = f >= c2 ? c2 : c1;
  const lado = f >= c2 ? -1 : 1;
  const salto = ramp(f, ch, ch + 6);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={TORCIDA} />
    <Gol x={1180} base={1660} />
    <Goleiro f={f} time={{cores: ['#f5c400', '#111111', '#111111']}} x={f >= c1 ? 1180 + lado * 150 * salto : 1180} base={1660}
      gesto={f >= c1 ? 'up' : 'cintura'} expr={f >= an + 6 ? 'sorriso' : 'bravo'} />
    <Atleta f={f} time={PAL} num={f >= c2 - 8 ? '7' : '15'} x={760} y={2050} h={860} seed={f >= c2 - 8 ? 9 : 6} look={1}
      chute={pulse(f, ch, 5)} gesto={f >= ch + 8 ? 'cabeca' : 'cintura'} expr={f >= ch + 8 ? 'choque' : 'curioso'}
      pele={f >= c2 - 8 ? '#8a5a3c' : '#e4b48c'} cabelo="#151010" />
    {f < ch ? <Bola x={920} y={2030} r={44} f={f} />
      : <BolaVoo f={f} de={ch} duracao={7} x0={920} y0={2030} x1={1180 + lado * 170} y1={1560} r0={44} r1={20} arco={30} />}
    {f < go - 2 ? (f >= wi - 2 && <Placa nome="GOLEIRO WILLIAMS" cores={SUN.cores} x={1104} y={800} f={f} de={wi} size={70} rot={-2} />)
      : f < an - 2 ? <Placa nome="PEGOU GÓMEZ" cores={PAL.cores} x={1104} y={800} f={f} de={go} size={88} rot={2} />
      : <Placa nome="PEGOU F. ANDERSON" cores={PAL.cores} x={1104} y={800} f={f} de={an} size={66} rot={-2} />}
  </Palco>);
};

// 4 — vestiário em silêncio: o Sundowns vai à final contra o PSG, quarta 13h
const s4 = (f) => {
  const su = wt(4, 'Sundowns') - 3, ps = wt(4, 'PSG') - 3, qu = wt(4, 'quarta') - 3, hit = hitDe(f, [su, ps, qu]);
  const z = lerp(1.25, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1350 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="frio">
    <Vestiario cores={['#1b6b3a', '#ffffff', '#1b6b3a']} />
    <Atleta f={f} time={PAL} num="9" x={720} y={1800} h={840} seed={12} look={1} gesto={f >= ps ? 'cabeca' : 'cintura'}
      expr={f >= ps ? 'preocupado' : 'neutro'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={PAL} num="19" x={1490} y={1800} h={840} seed={11} flip look={-1}
      gesto={f >= qu ? 'ombros' : 'maos_peito'} expr={f >= qu ? 'desconfiado' : 'preocupado'} pele="#8a5a3c" cabelo="#151010" />
    {f < ps - 2 ? (f >= su - 2 && <Placa nome="SUNDOWNS" cores={SUN.cores} x={1104} y={800} f={f} de={su} size={120} rot={-2} />)
      : f < qu - 2 ? <Placa nome="FINAL: PSG" cores={PSG.cores} x={1104} y={800} f={f} de={ps} size={120} rot={2} />
      : <g transform={`translate(0, ${-30 * (1 - pop(f, qu, 8))})`}><Calendario x={1104} y={900} dia="16" mes="DEZ" s={pop(f, qu, 8)} /></g>}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
