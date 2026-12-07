// FIM DE JOGO EP. 14 — Itália 0x0 Brasil (3x2 nos pênaltis), quartas do Mundial Sub-17 (07/12/2026 13h25). f = quadro local (30 fps).
import React from 'react';
import {Palco, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto,
  Vestiario, ContaBg, Gol, golBoca, Goleiro, Bola, BolaVoo, Explosao, Calendario,
  wt, time, raioBola, lerp, ramp, smooth, easeOut, pop, pulse, kick} from '../kit';

const BRA = time('BRASIL'), ITA = {cores: ['#1d4fa8', '#ffffff', '#1d4fa8']};
const TORC_BRA = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#f6d32d', calca: '#1d4fa8'};
const TORCIDA_BRA = ['#f6d32d', '#1a7a3c', '#f6d32d', '#1d4fa8'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor chocado) -> palco de conta: atleta brasileiro lamenta, "FALTOU PONTARIA?"
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA_BRA} /></Palco>
    <Close f={f} {...TORC_BRA} expr={f < 14 ? 'preocupado' : 'choque'} look={f < 14 ? 0 : -1} s={0.92} />
    <Texto f={f} linhas={['O BRASIL', '*CAIU*!']} y={400} size={130} stagger={0} />
  </>);
  const po = wt(0, 'pontaria') - 3, g = f - CAPA, hit = hitDe(f, [po]);
  const z = lerp(1.25, 1.08, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1350 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA_BRA} />
    <Atleta f={f} time={BRA} x={880} y={2040} h={880} seed={6} num="9" look={1}
      gesto={f >= po ? 'cabeca' : 'cintura'} expr={f >= po ? 'choque' : 'preocupado'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={ITA} x={1500} y={2060} h={820} seed={8} num="1" flip look={-1}
      gesto={f >= po ? 'comemora' : 'punho'} expr="sorriso" pele="#e4b48c" cabelo="#3a2414" />
    {f < po - 2 ? <TextoPalco f={f} t="ELIMINADO" x={1104} y={820} de={CAPA} size={140} rot={-3} />
      : <TextoPalco f={f} t="PONTARIA?" x={1104} y={820} de={po} size={140} rot={2} />}
  </Palco>);
};

// 1 — telão: 26 finalizações -> 0 gols
const s1 = (f) => {
  const it = wt(1, 'Italia') - 3, vi = wt(1, 'vinte') - 3, ne = wt(1, 'nenhum') - 3, hit = hitDe(f, [it, vi, ne]);
  const z = lerp(0.96, 1.08, smooth(ramp(f, 0, ne + 10))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.04), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA_BRA} />
    <Atleta f={f} time={BRA} x={760} y={2080} h={820} seed={4} num="10" look={1} gesto={f >= ne ? 'cabeca' : 'aponta'}
      expr={f >= ne ? 'preocupado' : 'curioso'} />
    <Atleta f={f} time={ITA} x={1450} y={2080} h={820} seed={7} num="4" flip look={-1} gesto={f >= ne ? 'punho' : 'cintura'}
      expr={f >= ne ? 'sorriso' : 'desconfiado'} pele="#e4b48c" cabelo="#3a2414" />
    {f < vi - 2 ? (f >= it - 2 && <TelaoTexto f={f} de={it} linhas={[['x ITÁLIA', 130]]} y={790} />)
      : f < ne - 2 ? <TelaoTexto f={f} de={vi} linhas={[['26 CHUTES', 140]]} y={790} />
        : <TelaoTexto f={f} de={ne} linhas={[['0 GOLS', 200]]} y={790} cor="#ffd640" />}
  </Palco>);
};

// 2 — estádio de dia: pênalti marcado para o Brasil, revisão, ANULADO
const s2 = (f) => {
  const pe = wt(2, 'penalti') - 3, an = wt(2, 'anulado') - 3, hit = hitDe(f, [pe, an]);
  const z = lerp(1.05, 1.2, smooth(ramp(f, 0, an))) * (1 + 0.0012 * f) * (1 + 0.12 * pulse(f, hit, 9));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1450 + kick(f, hit, 1.1) * 12, z, null, kick(f, hit, 1.1) * 1.5]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={TORCIDA_BRA} />
    <Atleta f={f} time={BRA} x={800} y={2020} h={860} seed={12} num="7" look={1}
      gesto={f >= an ? 'cabeca' : f >= pe ? 'up' : 'aponta'} expr={f >= an ? 'bravo' : f >= pe ? 'sorriso' : 'curioso'} pele="#c98d62" cabelo="#1b1410" />
    <Atleta f={f} time={ITA} x={1420} y={2040} h={840} seed={3} num="5" flip look={-1}
      gesto={f >= an ? 'comemora' : f >= pe ? 'ombros' : 'cintura'} expr={f >= an ? 'sorriso' : 'preocupado'} pele="#e4b48c" cabelo="#6a4424" />
    {f < an - 2 ? (f >= pe - 2 && <TextoPalco f={f} t="PÊNALTI!" x={1104} y={960} de={pe} size={150} rot={-3} />)
      : <><Explosao f={f} x={1104} y={980} de={an} r={200} /><TextoPalco f={f} t="ANULADO" x={1104} y={980} de={an} size={130} rot={3} cor="#ff5a4a" /></>}
  </Palco>);
};

// 3 — pênalti: brasileiro bate, goleiro italiano pega; 3 DEFESAS -> 3 x 2 ITÁLIA
const s3 = (f) => {
  const go = wt(3, 'goleiro') - 3, tr = wt(3, 'tres') - 3, d2 = wt(3, 'dois') - 3, hit = hitDe(f, [tr, d2]);
  const H = 860, rb = raioBola(H), X = 900, ch = go - 4, d = 9;
  const [gx, gy] = golBoca(1450, 1640), bx0 = X + H * 0.13 + 30, by0 = 2010 - rb;
  const z = lerp(1.1, 1.0, smooth(ramp(f, 0, ch))) * (1 + 0.12 * pulse(f, ch + d, 10)) * (1 + 0.1 * pulse(f, hit, 8));
  const cx = lerp(1050, 1300, smooth(ramp(f, ch, ch + d)));
  return (<Palco cam={[cx, lerp(1520, 1440, smooth(ramp(f, ch, ch + d))) + kick(f, hit, 1.1) * 12, z, null, kick(f, ch + d, 1.1) * 2]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={TORCIDA_BRA} />
    <Gol x={1450} base={1640} estufa={0} />
    <Goleiro f={f} time={ITA} x={1450} base={1640} gesto={f >= ch + 3 ? 'up' : 'cintura'} expr={f >= ch + d ? 'sorriso' : 'bravo'} />
    <Atleta f={f} time={BRA} x={X} y={2010} h={H} seed={9} num="11" chute={pulse(f, ch - 3, 5)} gesto={f >= ch + d + 4 ? 'cabeca' : null}
      expr={f >= ch + d + 2 ? 'choque' : 'bravo'} look={1} pele="#8a5a3c" cabelo="#151010" />
    {f < ch ? <Bola x={bx0} y={by0} r={rb} f={f} />
      : f < ch + d + 20 ? <BolaVoo f={f} de={ch} duracao={d} x0={bx0} y0={by0} x1={1460} y1={gy - 30} r0={rb} r1={raioBola(300)} arco={80} /> : null}
    {f < tr - 2 ? null
      : f < d2 - 2 ? <TextoPalco f={f} t="3 DEFESAS" x={cx} y={900} de={tr} size={115} rot={-2} />
        : <Placa nome="3 x 2 ITÁLIA" cores={ITA.cores} x={cx} y={900} f={f} de={d2} size={95} rot={2} />}
  </Palco>);
};

// 4 — vestiário do Brasil, triste: "DE NOVO" / pênaltis
const s4 = (f) => {
  const pa = wt(4, 'passado') - 3, pe = wt(4, 'penaltis') - 3, hit = hitDe(f, [pa, pe]);
  const z = lerp(1.08, 1.22, smooth(ramp(f, 0, pe + 10))) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1300 + kick(f, hit, 1.1) * 10, z, null, kick(f, hit, 1.1) * 0.8]} luz="frio">
    <Vestiario cores={BRA.cores} />
    <Atleta f={f} time={BRA} x={720} y={1800} h={860} seed={6} num="9" look={0.5} gesto={f >= pe ? 'cabeca' : 'maos_peito'}
      expr={f >= pe ? 'preocupado' : 'desconfiado'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={BRA} x={1490} y={1800} h={860} seed={9} num="5" flip look={-0.5} gesto={f >= pe ? 'ombros' : 'cintura'}
      expr={f >= pe ? 'choque' : 'curioso'} pele="#e4b48c" cabelo="#3a2414" />
    {f < pe - 2 ? (f >= pa - 2 && <TextoPalco f={f} t="DE NOVO!" x={1104} y={820} de={pa} size={150} rot={-2} />)
      : <TextoPalco f={f} t="PÊNALTIS" x={1104} y={820} de={pe} size={130} rot={2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
