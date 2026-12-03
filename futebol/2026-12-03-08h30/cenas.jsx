// CONTA DA VAGA EP. 7 — Santos na Libertadores (03/12/2026 08h30). f = quadro local (30 fps).
import React from 'react';
import {Palco, Atleta, Close, Texto, Selo, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Gol, golBoca, Goleiro, Bola, BolaVoo,
  Vestiario, ContaBg, Confete, Explosao, Trofeu,
  wt, time, raioBola, lerp, ramp, smooth, easeOut, pop, pulse, kick, INK} from '../kit';

const SAN = time('SANTOS'), BOT = time('BOTAFOGO'), CAM = time('ATLÉTICO-MG'), BAH = time('BAHIA');
const TORC_SAN = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#ffffff', calca: '#111111'};
const TORCIDA_SAN = ['#ffffff', '#111111', '#ffffff', '#ffffff'];
const CEBO = {pele: '#8a5a3c', cabelo: '#151010'};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor santista sorrindo) + jogador do Santos comemorando na Vila de dia
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="dia" torcida={TORCIDA_SAN} /></Palco>
    <Close f={f} {...TORC_SAN} expr="sorriso" look={0} s={0.92} />
    <Selo f={f} t="CONTA DA VAGA · EP. 7" y={300} size={60} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['SANTOS NA', '*LIBERTADORES*!']} y={430} size={120} stagger={0} />
  </>);
  const go = wt(0, 'goleada') - 3, g = f - CAPA;
  const z = lerp(1.3, 1.1, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, go, 8));
  const pulo = Math.abs(Math.sin(f * 0.3)) * 40;
  return (<Palco cam={[1104 + 30 * Math.sin(g * 0.05), 1420 + kick(f, go) * 10, z, null, kick(f, go) * 0.7]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={TORCIDA_SAN} />
    <Atleta f={f} time={SAN} x={850} y={2050 - pulo} h={880} seed={5} num="11" look={1} gesto="comemora" expr="sorriso" {...CEBO} />
    <Atleta f={f} time={SAN} x={1400} y={2050} h={860} seed={8} num="10" flip look={-1} gesto={f >= go ? 'punho' : 'aponta'}
      expr={f >= go ? 'sorriso' : 'curioso'} pele="#e4b48c" cabelo="#3a2414" />
    {f < go - 2 ? <Placa nome="SANTOS" cores={SAN.cores} x={1104} y={860} f={f} de={CAPA} size={110} rot={-2} />
      : <TextoPalco f={f} t="GOLEADA!" x={1104} y={860} de={go} size={160} rot={-3} />}
    <Confete f={f} x={1104} y={500} de={go} n={60} larg={1300} seed="s0" />
  </Palco>);
};

// 1 — telão da Vila: Santos 4 x 0 Botafogo
const s1 = (f) => {
  const vi = wt(1, 'Vila') - 3, bo = wt(1, 'Botafogo') - 3, ze = wt(1, 'zero') - 3, hit = hitDe(f, [vi, bo, ze]);
  const z = lerp(1.12, 0.98, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, ze, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.04), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA_SAN} />
    <Atleta f={f} time={SAN} x={760} y={2080} h={820} seed={4} num="11" look={1} gesto={f >= ze ? 'comemora' : 'cintura'}
      expr={f >= ze ? 'sorriso' : 'curioso'} {...CEBO} />
    <Atleta f={f} time={BOT} x={1450} y={2080} h={820} seed={7} num="7" flip look={-1} gesto={f >= ze ? 'cabeca' : 'ombros'}
      expr={f >= ze ? 'choque' : 'preocupado'} />
    {f < bo - 2 ? (f >= vi - 2 && <TelaoTexto f={f} de={vi} linhas={[['VILA', 150]]} y={790} />)
      : f < ze - 2 ? <TelaoTexto f={f} de={bo} linhas={[['x BOTAFOGO', 110]]} y={790} />
        : <TelaoTexto f={f} de={ze} linhas={[['SANTOS 4 x 0', 120]]} y={790} cor="#ffd640" />}
  </Palco>);
};

// 2 — gol do Cebolinha (estádio à tarde): 3 gols no 1º tempo
const s2 = (f) => {
  const ce = wt(2, 'Cebolinha') - 3, re = ce + 8, tr = wt(2, 'tres') - 3, pr = wt(2, 'primeiro') - 3, H = 860, X = 900;
  const rb = raioBola(H), [gx, gy] = golBoca(1560, 1660), bx0 = X + H * 0.13 + 30, by0 = 2010 - rb;
  const z = lerp(1.0, 1.1, smooth(ramp(f, 0, re))) * (1 + 0.0012 * f) * (1 + 0.12 * pulse(f, tr, 10));
  const cx = lerp(1104, 1180, smooth(ramp(f, ce, re)));
  return (<Palco cam={[cx, 1420 + kick(f, re) * 10, z, null, kick(f, re)]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={TORCIDA_SAN} />
    <Gol x={1560} base={1660} estufa={ramp(f, re, re + 6)} />
    <Goleiro f={f} time={BOT} x={1540} base={1660} gesto={f >= ce + 4 ? 'up' : 'cintura'} expr={f >= re ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={SAN} x={X} y={2010} h={H} seed={3} num="11" chute={pulse(f, ce - 3, 5)} gesto={f >= re + 6 ? 'comemora' : null}
      expr={f >= re + 4 ? 'sorriso' : 'bravo'} look={1} {...CEBO} />
    {f < ce ? <Bola x={bx0} y={by0} r={rb} f={f} /> : f < re + 30 ? <BolaVoo f={f} de={ce} duracao={8} x0={bx0} y0={by0} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={90} /> : null}
    {f < tr - 2 ? (f >= ce - 2 && <Placa nome="CEBOLINHA" cores={SAN.cores} x={1104} y={860} f={f} de={ce} size={96} rot={-2} />)
      : f < pr - 2 ? <><Explosao f={f} x={cx} y={950} de={tr} r={200} /><TextoPalco f={f} t="3 GOLS" x={cx} y={950} de={tr} size={180} rot={-3} /></>
        : <TextoPalco f={f} t="1º TEMPO" x={cx} y={950} de={pr} size={150} rot={2} />}
    <Confete f={f} x={1104} y={500} de={re + 2} n={60} larg={1300} seed="s2" />
  </Palco>);
};

// 3 — vestiário do Botafogo: goleado e na Série B
const s3 = (f) => {
  const go = wt(3, 'goleado') - 3, sb = wt(3, 'Serie') - 3, hit = hitDe(f, [go, sb]);
  const z = lerp(1.08, 1.22, smooth(ramp(f, 0, sb + 10))) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104, 1300 + kick(f, hit, 1.1) * 10, z, null, kick(f, hit, 1.1) * 1.0]} luz={f >= sb ? 'sombrio' : 'vivo'}>
    <Vestiario cores={BOT.cores} />
    <Atleta f={f} time={BOT} x={800} y={1800} h={860} seed={6} num="9" look={0.5} gesto={f >= sb ? 'cabeca' : 'maos_peito'}
      expr={f >= sb ? 'medo' : 'preocupado'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={BOT} x={1410} y={1800} h={860} seed={9} num="5" flip look={-0.5} gesto={f >= go ? 'cabeca' : 'ombros'}
      expr={f >= go ? 'choque' : 'desconfiado'} pele="#e4b48c" cabelo="#3a2414" />
    {f < sb - 2 ? <Placa nome="BOTAFOGO" cores={BOT.cores} x={1104} y={860} f={f} de={0} size={100} rot={-2} />
      : <TextoPalco f={f} t="SÉRIE B" x={1104} y={860} de={sb} size={170} rot={-3} />}
  </Palco>);
};

// 4 — conta: Santos 7º com 56 pontos
const s4 = (f) => {
  const se = wt(4, 'setimo') - 3, si = wt(4, 'seis') - 3, hit = hitDe(f, [se, si]);
  const z = lerp(1.05, 0.96, smooth(ramp(f, 0, 60))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 - 25 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <ContaBg />
    <Atleta f={f} time={SAN} x={1104} y={1900} h={820} seed={5} num="11" look={0} gesto={f >= si ? 'comemora' : 'aponta'}
      expr={f >= si ? 'sorriso' : 'curioso'} {...CEBO} />
    {f < se - 2 ? <Placa nome="SANTOS" cores={SAN.cores} x={1104} y={760} f={f} de={0} size={110} rot={2} />
      : f < si - 2 ? <TextoPalco f={f} t="7º" x={1104} y={780} de={se} size={260} />
        : <TextoPalco f={f} t="56 PONTOS" x={1104} y={780} de={si} size={170} rot={-2} />}
  </Palco>);
};

// 5 — telão à tarde (torcida do Bahia): Atlético-MG perdeu e ficou fora
const TORCIDA_BAH = ['#1d4fa8', '#ffffff', '#d4282c', '#1d4fa8'];
const s5 = (f) => {
  const ba = wt(5, 'Bahia') - 3, fo = wt(5, 'fora') - 3, hit = hitDe(f, [ba, fo]);
  const z = lerp(1.15, 1.0, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, fo, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="golden">
    <Telao f={f} luz="tarde" torcida={TORCIDA_BAH} />
    <Atleta f={f} time={BAH} x={760} y={2080} h={820} seed={4} num="8" look={1} gesto={f >= ba ? 'comemora' : 'cintura'}
      expr={f >= ba ? 'sorriso' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={CAM} x={1450} y={2080} h={840} seed={6} num="9" flip look={-1} gesto={f >= fo ? 'cabeca' : 'cintura'}
      expr={f >= fo ? 'choque' : f >= ba ? 'preocupado' : 'desconfiado'} />
    {f < ba - 2 ? <TelaoTexto f={f} de={0} linhas={[['ATLÉTICO-MG', 110]]} y={790} />
      : f < fo - 2 ? <TelaoTexto f={f} de={ba} linhas={[['x BAHIA', 140]]} y={790} />
        : <TelaoTexto f={f} de={fo} linhas={[['FORA', 170]]} y={790} cor="#ff5a4a" />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
