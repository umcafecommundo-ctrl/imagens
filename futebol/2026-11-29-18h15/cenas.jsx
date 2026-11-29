// FIM DE JOGO EP. 8 — Coritiba 2 x 2 Flamengo (29/11/2026 18h15). f = quadro local da cena (30 fps).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, Selo, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Gol, golBoca, Goleiro, Bola, BolaVoo,
  Prancheta, Pino, Seta, Vestiario, ContaBg, Foco, Confete, Explosao, LinhasVel,
  wt, boca, time, raioBola, lerp, ramp, smooth, easeOut, pop, pulse, kick, INK} from '../kit';

const FLA = time('FLAMENGO'), CFC = time('CORITIBA');
const TORC_FLA = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#c8102e', calca: '#111111'};
const TORCIDA_MIX = ['#ffffff', '#1a6b3c', '#c8102e', '#111111'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa + telão do campeão
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="tarde" desfoque={14}><Estadio f={f} luz="tarde" torcida={TORCIDA_MIX} /></Palco>
    <Close f={f} {...TORC_FLA} expr="preocupado" look={0} s={0.92} />
    <Selo f={f} t="FIM DE JOGO · EP. 8" y={300} size={64} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['O FLAMENGO DEIXOU', 'A *VITÓRIA* ESCAPAR?']} y={430} size={106} stagger={0} />
  </>);
  const vi = wt(0, 'vitoria') - 3, cu = wt(0, 'Curitiba') - 3, g = f - CAPA, hit = hitDe(f, [vi, cu]);
  return (<Palco cam={[1104 + 30 * Math.sin(g * 0.05), 1360 + kick(f, hit) * 10, 1.1 * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit) * 0.7]} luz="tarde">
    <Telao f={f} luz="tarde" torcida={TORCIDA_MIX} />
    <Atleta f={f} time={FLA} x={760} y={2060} h={820} seed={3} num="9" look={1} gesto={f >= cu ? 'cabeca' : 'comemora'} expr={f >= cu ? 'curioso' : 'sorriso'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={CFC} x={1450} y={2060} h={820} seed={6} num="10" flip look={-1} gesto={f >= cu ? 'punho' : 'cintura'} expr={f >= cu ? 'bravo' : 'desconfiado'} pele="#e0b08a" cabelo="#2a1a10" />
    {f < cu - 2 ? <TelaoTexto f={f} de={CAPA} linhas={[['CAMPEÃO', 140]]} y={760} />
      : <TelaoTexto f={f} de={cu} linhas={[['EM CURITIBA', 115]]} y={760} />}
  </Palco>);
};

// 1 — gol do Josué (Coritiba)
const s1 = (f) => {
  const jo = wt(1, 'Josue') - 6, re = jo + 8, H = 860, X = 820;
  const rb = raioBola(H), [gx, gy] = golBoca(1560, 1660), bx0 = X + H * 0.13 + 30, by0 = 2010 - rb;
  const z = lerp(1.05, 1.22, smooth(ramp(f, 0, jo))) * (1 + 0.0012 * f) * (1 + 0.12 * pulse(f, re, 10));
  const cx = f >= jo ? lerp(1104, 1300, smooth(ramp(f, jo, re))) : 1104;
  return (<Palco cam={[cx, 1420 + kick(f, re) * 10, z, null, kick(f, re)]} luz="dia">
    <Estadio f={f} luz="dia" torcida={TORCIDA_MIX} />
    <Gol x={1560} base={1660} estufa={ramp(f, re, re + 6)} />
    <Goleiro f={f} time={FLA} x={1540} base={1660} gesto={f >= jo + 4 ? 'up' : 'cintura'} expr={f >= re ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={CFC} x={X} y={2010} h={H} seed={9} num="8" chute={pulse(f, jo - 3, 5)} gesto={f >= re + 6 ? 'comemora' : null}
      expr={f >= re + 4 ? 'sorriso' : 'bravo'} look={1} pele="#e0b08a" cabelo="#2a1a10" />
    {f < jo ? <Bola x={bx0} y={by0} r={rb} f={f} /> : f < re + 30 ? <BolaVoo f={f} de={jo} duracao={8} x0={bx0} y0={by0} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={90} /> : null}
    {f < re - 2 ? <Placa nome="JOSUÉ" cores={CFC.cores} x={1104} y={860} f={f} de={0} size={96} rot={-2} />
      : <><Explosao f={f} x={cx} y={950} de={re} r={200} /><TextoPalco f={f} t="1 x 0" x={cx} y={950} de={re} size={190} rot={-3} /></>}
    <Confete f={f} x={1104} y={500} de={re + 2} n={70} larg={1300} seed="s1" />
  </Palco>);
};

// 2 — pênalti do Pedro na prancheta, 21 gols
const s2 = (f) => {
  const pe = wt(2, 'Pedro') - 3, pn = wt(2, 'penalti') - 3, um = wt(2, 'um') - 3, hit = hitDe(f, [pe, pn, um]);
  const z = lerp(1.0, 1.2, smooth(ramp(f, 0, pn + 10))) * (1 + 0.0012 * f) * (1 + 0.09 * pulse(f, hit, 6));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    <rect x={854} y={560} width={500} height={60} rx={10} fill="none" stroke="#ffffff" strokeWidth={10} opacity={0.8} />
    <circle cx={1104} cy={980} r={16} fill="#ffffff" />
    <Pino f={f} x={1104} y={1180} cores={FLA.cores} rotulo="9" de={0} s={96} />
    <Pino f={f} x={1104} y={620} cores={CFC.cores} rotulo="1" de={3} s={86} />
    <Seta f={f} a={[1104, 1100]} b={[1240, 640]} de={pn} duracao={8} />
    {f < pn - 2 ? <Placa nome="PEDRO" cores={FLA.cores} x={1104} y={1520} f={f} de={pe} size={100} rot={-2} />
      : f < um - 2 ? <TextoPalco f={f} t="PÊNALTI" x={1104} y={1520} de={pn} size={150} rot={2} />
        : <TextoPalco f={f} t="21 GOLS" x={1104} y={1520} de={um} size={170} rot={-2} />}
  </Palco>);
};

// 3 — Samuel Lino põe o Flamengo na frente
const s3 = (f) => {
  const se = wt(3, 'segundo') - 3, li = wt(3, 'Lino') - 3, re = li + 8, fr = wt(3, 'frente') - 3, H = 840, X = 1380;
  const rb = raioBola(H), [gx, gy] = golBoca(700, 1660), bx0 = X - H * 0.13 - 30, by0 = 2010 - rb;
  const z = lerp(1.18, 1.05, smooth(ramp(f, 0, 40))) * (1 + 0.0012 * f) * (1 + 0.11 * pulse(f, hitDe(f, [re, fr]), 8));
  const cx = f >= li ? lerp(1104, 950, smooth(ramp(f, li, re))) : 1104;
  return (<Palco cam={[cx, 1420 + kick(f, re) * 10, z, null, kick(f, re)]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={TORCIDA_MIX} />
    <Gol x={700} base={1660} estufa={ramp(f, re, re + 6)} />
    <Goleiro f={f} time={CFC} x={720} base={1660} gesto={f >= li + 4 ? 'up' : 'cintura'} expr={f >= re ? 'choque' : 'curioso'} />
    <Atleta f={f} time={FLA} x={X} y={2010} h={H} seed={5} num="16" flip chute={pulse(f, li - 3, 5)} gesto={f >= re + 6 ? 'comemora' : null}
      expr={f >= re + 4 ? 'sorriso' : 'bravo'} look={-1} pele="#8a5a3c" cabelo="#151010" />
    {f < li ? <Bola x={bx0} y={by0} r={rb} f={f} /> : f < re + 30 ? <BolaVoo f={f} de={li} duracao={8} x0={bx0} y0={by0} x1={gx - 50} y1={gy} r0={rb} r1={raioBola(300)} arco={90} /> : null}
    {f < re - 2 ? <Placa nome="SAMUEL LINO" cores={FLA.cores} x={1104} y={860} f={f} de={se} size={86} rot={2} />
      : <><Explosao f={f} x={cx} y={950} de={re} r={200} /><TextoPalco f={f} t="2 x 1" x={cx} y={950} de={re} size={190} rot={3} /></>}
  </Palco>);
};

// 4 — Tinga empata: 2 x 2 (conta)
const s4 = (f) => {
  const mi = wt(4, 'minutos') - 3, ti = wt(4, 'Tinga') - 3, dd = wt(4, 'dois', 1) - 3, hit = hitDe(f, [mi, ti, dd]);
  const z = lerp(1.2, 1.05, easeOut(ramp(f, 0, 20))) * (1 + 0.0012 * f) * (1 + 0.11 * pulse(f, hit, 7));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.9]} luz="vivo">
    <ContaBg />
    <Foco x={1104} y={1000} r={600} k={0.45} />
    <Atleta f={f} time={CFC} x={760} y={1980} h={880} seed={7} num="11" look={0.5} gesto={f >= ti ? 'comemora' : 'cintura'} expr={f >= ti ? 'sorriso' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={FLA} x={1440} y={1980} h={880} seed={4} num="5" flip look={-0.5} gesto={f >= ti ? 'cabeca' : 'cintura'} expr={f >= dd ? 'choque' : f >= ti ? 'preocupado' : 'neutro'} pele="#e4b48c" cabelo="#3a2414" />
    {f < ti - 2 ? <TextoPalco f={f} t="2 MINUTOS" x={1104} y={860} de={mi} size={115} rot={-2} />
      : f < dd - 2 ? <Placa nome="TINGA" cores={CFC.cores} x={1104} y={860} f={f} de={ti} size={110} rot={2} />
        : <TextoPalco f={f} t="2 x 2" x={1104} y={860} de={dd} size={260} />}
    <Confete f={f} x={1104} y={500} de={ti + 2} n={60} larg={1200} seed="s4" />
  </Palco>);
};

// 5 — vestiário do Coritiba: 46 pontos, briga pela Sul-Americana
const s5 = (f) => {
  const co = wt(5, 'Coritiba') - 3, se = wt(5, 'seis') - 3, br = wt(5, 'briga') - 3, hit = hitDe(f, [se, br]);
  const z = lerp(1.08, 1.22, smooth(ramp(f, 0, br + 10))) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104, 1300 + kick(f, hit) * 10, z, null, kick(f, hit)]} luz="vivo">
    <Vestiario cores={CFC.cores} />
    <Atleta f={f} time={CFC} x={820} y={1800} h={860} seed={8} num="8" look={0.5} gesto={f >= br ? 'punho' : f >= se ? 'aponta' : 'maos_peito'}
      expr={f >= br ? 'bravo' : f >= se ? 'sorriso' : 'curioso'} pele="#e0b08a" cabelo="#2a1a10" />
    <Atleta f={f} time={CFC} x={1400} y={1800} h={860} seed={11} num="11" flip look={-0.5} gesto={f >= br ? 'comemora' : 'cintura'}
      expr={f >= br ? 'sorriso' : 'desconfiado'} pele="#8a5a3c" cabelo="#151010" />
    {f < se - 2 ? <Placa nome="CORITIBA" cores={CFC.cores} x={1104} y={860} f={f} de={co} size={100} rot={-2} />
      : f < br - 2 ? <TextoPalco f={f} t="46 PONTOS" x={1104} y={860} de={se} size={115} />
        : <TextoPalco f={f} t="SUL-AMERICANA?" x={1104} y={860} de={br} size={78} rot={2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
