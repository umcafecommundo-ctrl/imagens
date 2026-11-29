// FIM DE JOGO EP. 8 — Coritiba 2x2 Flamengo (29/11/2026 18h15). f = quadro local da cena (30 fps).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, Selo, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Gol, golBoca, Goleiro,
  Prancheta, Pino, Seta, Vestiario, ContaBg, Foco, Confete, Explosao, LinhasVel, Bola, BolaVoo, raioBola,
  wt, time, lerp, ramp, smooth, easeOut, pop, pulse, kick} from '../kit';

const CFC = time('CORITIBA'), FLA = time('FLAMENGO');
const TORC = {pele: '#e0b08a', cabelo: '#2a1a10', penteado: 'curto', roupa: '#ffffff', calca: '#1a6b3c'};
const TORCIDA_MIX = ['#ffffff', '#1a6b3c', '#c8102e', '#111111'];
const CAPA = 36;

const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="tarde" torcida={TORCIDA_MIX} /></Palco>
    <Close f={f} {...TORC} expr="choque" look={0} s={0.92} />
    <Selo f={f} t="FIM DE JOGO · EP. 8" y={300} size={64} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['O COXA SEGUROU', 'O *CAMPEÃO*?']} y={430} size={112} stagger={0} />
  </>);
  const ca = wt(0, 'campeao') - 3, ol = wt(0, 'Olha') - 3, g = f - CAPA;
  const hit = Math.max(0, ...[ca, ol].filter((x) => f >= x));
  return (<Palco cam={[1104 + 30 * Math.sin(g * 0.05), 1440 + kick(f, hit) * 10, 1.12 * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="tarde">
    <Estadio f={f} luz="tarde" torcida={TORCIDA_MIX} />
    <Atleta f={f} time={CFC} x={820} y={2020} h={860} seed={3} num="10" look={1} gesto={f >= ol ? 'punho' : 'cintura'} expr={f >= ol ? 'bravo' : 'desconfiado'} pele="#e0b08a" cabelo="#2a1a10" />
    <Atleta f={f} time={FLA} x={1390} y={2020} h={860} seed={6} num="9" flip look={-1} gesto={f >= ca ? 'aponta' : 'cintura'} expr={f >= ol ? 'curioso' : 'sorriso'} pele="#8a5a3c" cabelo="#151010" />
    {f < ca - 2 ? <Placa nome="CORITIBA" cores={CFC.cores} x={1104} y={860} f={f} de={CAPA} size={88} rot={-2} />
      : <Placa nome="x FLAMENGO" cores={FLA.cores} x={1104} y={860} f={f} de={ca} size={88} rot={2} />}
  </Palco>);
};

// gol do Josué: chute e bola na rede
const JX = 1120;
const s1 = (f) => {
  const ab = wt(1, 'abriu') - 3, pl = wt(1, 'placar') - 3, re = wt(1, 'Coxa') - 2, H = 880, rb = raioBola(H), d = Math.max(9, re - pl);
  const [gx, gy] = golBoca(1560, 1660), bx0 = JX - H * 0.13 - 30, by0 = 2010 - rb;
  const z = lerp(1.05, 1.25, smooth(ramp(f, 0, pl))) * (1 + 0.0012 * f) * (1 + 0.12 * pulse(f, re, 10));
  const cx = f >= pl ? lerp(1100, gx - 120, smooth(ramp(f, pl, re))) : 1100;
  return (<Palco cam={[cx, lerp(1500, 1380, smooth(ramp(f, pl, re))) + kick(f, re, 1.1) * 12, z, null, kick(f, re, 1.1) * 2]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA_MIX} pulo={f >= re ? 2 : 1} />
    <Gol x={1560} base={1660} estufa={ramp(f, re, re + 6)} />
    <Goleiro f={f} time={FLA} x={1540} base={1660} gesto={f >= pl + 4 ? 'up' : 'cintura'} expr={f >= re ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={CFC} x={JX} y={2010} h={H} seed={9} num="10" flip chute={pulse(f, pl - 3, 5)} gesto={f >= re + 6 ? 'comemora' : null}
      expr={f >= re + 4 ? 'sorriso' : 'bravo'} look={-1} pele="#e0b08a" cabelo="#2a1a10" />
    {f < pl ? <Bola x={bx0} y={by0} r={rb} f={f} /> : f < re + 30 ? <BolaVoo f={f} de={pl} duracao={d} x0={bx0} y0={by0} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={90} /> : null}
    {f < re - 2 ? <Placa nome="JOSUÉ" cores={CFC.cores} x={1104} y={860} f={f} de={0} size={100} rot={-2} />
      : <><Explosao f={f} x={cx} y={1000} de={re} r={200} /><TextoPalco f={f} t="1 x 0" x={cx} y={1000} de={re} size={190} rot={-4} /></>}
  </Palco>);
};

// pênalti do Pedro: telão + batedor
const s2 = (f) => {
  const pr = wt(2, 'primeiro') - 3, pe = wt(2, 'Pedro') - 3, em = wt(2, 'empatou') - 3, pn = wt(2, 'penalti') - 3;
  const hit = Math.max(0, ...[pr, pe, em, pn].filter((x) => f >= x));
  const z = lerp(1.2, 1.06, easeOut(ramp(f, 0, 20))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 6));
  return (<Palco cam={[1104 - 20 * Math.sin(f * 0.04), 1360 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA_MIX} />
    <Atleta f={f} time={FLA} x={860} y={2080} h={840} seed={6} num="9" gesto={f >= pn ? 'comemora' : f >= pe ? 'aponta' : 'cintura'}
      expr={f >= pn ? 'sorriso' : 'curioso'} look={1} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={CFC} x={1400} y={2080} h={820} seed={4} num="5" flip gesto={f >= pn ? 'cabeca' : 'cintura'}
      expr={f >= pn ? 'preocupado' : 'desconfiado'} look={-1} pele="#c98d62" cabelo="#3a2414" />
    {f < pe - 2 ? <TelaoTexto f={f} de={0} linhas={[['FIM DO 1º TEMPO', 120]]} y={780} />
      : f < pn - 2 ? <TelaoTexto f={f} de={pe} linhas={[['PEDRO', 200]]} y={740} />
        : <TelaoTexto f={f} de={pn} linhas={[['1 x 1', 230]]} y={720} />}
  </Palco>);
};

// 2º tempo: Flamengo na frente, na prancheta
const PINOS = [[1104, 1840, '1'], [600, 1500, '2'], [930, 1560, '3'], [1280, 1560, '4'], [1610, 1500, '6'],
  [800, 1150, '5'], [1104, 1200, '8'], [1410, 1150, '7'], [650, 760, '11'], [1104, 700, '9'], [1560, 760, '10']];
const s3 = (f) => {
  const sg = wt(3, 'segundo') - 3, fl = wt(3, 'Flamengo') - 3, fr = wt(3, 'frente') - 3;
  const hit = Math.max(0, ...[sg, fl, fr].filter((x) => f >= x));
  const t = smooth(ramp(f, 0, fr));
  const z = lerp(1.0, 1.2, t) * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, hit, 6));
  return (<Palco cam={[1104, lerp(1300, 1150, t) + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    {PINOS.map(([x, y, r], i) => <Pino key={i} f={f} x={x} y={y} cores={FLA.cores} rotulo={r} de={i * 1.5} s={78} />)}
    <Seta f={f} a={[1104, 1150]} b={[1104, 520]} de={fl} duracao={12} />
    <Seta f={f} a={[1560, 1100]} b={[1300, 560]} de={fl + 4} duracao={12} />
    {f < fl - 2 ? <TextoPalco f={f} t="2º TEMPO" x={1104} y={940} de={sg} size={140} rot={-2} />
      : f < fr - 2 ? <Placa nome="FLAMENGO" cores={FLA.cores} x={1104} y={940} f={f} de={fl} size={90} rot={2} />
        : <TextoPalco f={f} t="1 x 2" x={1104} y={940} de={fr} size={220} rot={-3} />}
  </Palco>);
};

// Tinga empata: festa do Coxa no palco da conta
const s4 = (f) => {
  const ti = wt(4, 'Tinga') - 3, nv = wt(4, 'novo') - 3, dd = wt(4, 'dois', 1) - 3;
  const hit = Math.max(0, ...[ti, nv, dd].filter((x) => f >= x));
  const z = lerp(1.15, 1.0, smooth(ramp(f, 0, 60))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 7));
  const pulo = f >= ti ? Math.abs(Math.sin((f - ti) * 0.3)) * 50 * (f < ti + 45 ? 1 : 0) : 0;
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <ContaBg />
    <Foco x={1104} y={1000} r={600} k={0.4} />
    <Atleta f={f} time={CFC} x={820} y={1980 - pulo} h={900} seed={5} num="2" gesto={f >= ti ? 'comemora' : 'cintura'}
      expr={f >= ti ? 'sorriso' : 'preocupado'} look={0.6} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={FLA} x={1390} y={1980} h={900} seed={6} num="9" flip gesto={f >= nv ? 'cabeca' : 'punho'}
      expr={f >= dd ? 'choque' : f >= nv ? 'preocupado' : 'sorriso'} look={-0.6} pele="#e4b48c" cabelo="#3a2414" />
    {f < dd - 2 ? <Placa nome="TINGA" cores={CFC.cores} x={1104} y={820} f={f} de={ti} size={110} rot={-2} />
      : <TextoPalco f={f} t="2 x 2" x={1104} y={820} de={dd} size={240} rot={2} />}
    <Confete f={f} x={1104} y={500} de={ti} n={60} larg={1200} seed="s4" />
  </Palco>);
};

// Flamengo campeão chega a 81
const s5 = (f) => {
  const fl = wt(5, 'Flamengo') - 3, oi = wt(5, 'oitenta') - 3, po = wt(5, 'pontos') - 3;
  const hit = Math.max(0, ...[fl, oi, po].filter((x) => f >= x));
  const z = lerp(1.08, 1.22, smooth(ramp(f, 0, po + 10))) * (1 + 0.12 * pulse(f, hit, 8));
  return (<Palco cam={[1104, 1300 + kick(f, hit, 1.1) * 10, z, null, kick(f, hit, 1.1) * 1.2]} luz="vivo">
    <Vestiario cores={FLA.cores} />
    <Atleta f={f} time={FLA} x={820} y={1800} h={860} seed={7} num="8" look={0.5} gesto={f >= oi ? 'up' : 'ombros'}
      expr={f >= oi ? 'sorriso' : 'curioso'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={FLA} x={1400} y={1800} h={860} seed={9} num="9" flip look={-0.5} gesto={f >= oi ? 'comemora' : 'cintura'}
      expr={f >= oi ? 'sorriso' : 'neutro'} pele="#8a5a3c" cabelo="#151010" />
    {f < oi - 2 ? <Placa nome="CAMPEÃO" cores={FLA.cores} x={1104} y={860} f={f} de={0} size={100} rot={-2} />
      : <TextoPalco f={f} t="81 PONTOS" x={1104} y={880} de={oi} size={118} rot={2} />}
    <Confete f={f} x={1104} y={500} de={oi} n={70} larg={1300} seed="s5" />
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
