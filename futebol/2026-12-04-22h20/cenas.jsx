// FIM DE JOGO EP. 10 — Palmeiras 2x2 Atlético-MG, Galo campeão nos pênaltis, final Copa do Brasil Sub-20 (04/12/2026 22h20).
import React from 'react';
import {Palco, Atleta, Close, Texto, Selo, TextoPalco, Placa, Estadio, Telao, TelaoTexto,
  Vestiario, ContaBg, Gol, golBoca, Goleiro, Bola, BolaVoo, Explosao, Trofeu, Brilho, Confete,
  wt, time, raioBola, lerp, ramp, smooth, easeOut, pop, pulse, kick} from '../kit';

const CAM = time('ATLÉTICO-MG'), PAL = time('PALMEIRAS');
const TORC_GALO = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#111111', calca: '#ffffff'};
const TORCIDA_GALO = ['#111111', '#ffffff', '#111111', '#ffffff'];
const TORCIDA_MIX = ['#111111', '#1b6b3a', '#ffffff', '#1b6b3a'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor do Galo em choque -> sorriso) -> palco de conta: atleta do Galo com a taça genérica
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA_GALO} /></Palco>
    <Close f={f} {...TORC_GALO} expr={f < 16 ? 'choque' : 'sorriso'} look={f < 16 ? 0 : 1} s={0.92} />
    <Selo f={f} t="FIM DE JOGO · EP. 10" y={300} size={64} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['O GALO É', '*CAMPEÃO*!']} y={430} size={130} stagger={0} />
  </>);
  const ju = wt(0, 'justo') - 3, ca = wt(0, 'campeao') - 3, g = f - CAPA, hit = hitDe(f, [ca, ju]);
  const z = lerp(1.25, 1.08, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1350 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz={f >= ju ? 'golden' : 'vivo'}>
    <ContaBg />
    <Brilho x={1480} y={1150} r={220} /><Trofeu x={1480} y={1320} h={380} s={pop(f, CAPA)} />
    <Atleta f={f} time={CAM} x={860} y={1900} h={880} seed={6} num="10" look={1}
      gesto={f >= ju ? 'ombros' : 'comemora'} expr={f >= ju ? 'curioso' : 'sorriso'} pele="#8a5a3c" cabelo="#151010" />
    {f < ju - 2 ? <TextoPalco f={f} t="CAMPEÃO!" x={1104} y={800} de={CAPA} size={150} rot={-3} />
      : <TextoPalco f={f} t="FOI JUSTO?" x={1104} y={800} de={ju} size={112} rot={2} />}
    <Confete f={f} x={1104} y={400} de={CAPA} n={50} larg={1300} cores={TORCIDA_GALO} seed="s0" />
  </Palco>);
};

// 1 — telão em Barueri: Mathias abre (Galo), Heittor empata (Palmeiras), 1 x 1
const s1 = (f) => {
  const ba = wt(1, 'Barueri') - 3, ma = wt(1, 'Mathias') - 3, he = wt(1, 'Heittor') - 3, em = wt(1, 'empata') - 3;
  const hit = hitDe(f, [ba, ma, he, em]);
  const z = lerp(0.96, 1.1, smooth(ramp(f, 0, em + 10))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.04), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA_MIX} />
    <Atleta f={f} time={CAM} x={760} y={2080} h={820} seed={4} num="9" look={1} gesto={f >= he ? 'cintura' : f >= ma ? 'comemora' : 'cintura'}
      expr={f >= he ? 'preocupado' : f >= ma ? 'sorriso' : 'neutro'} />
    <Atleta f={f} time={PAL} x={1450} y={2080} h={820} seed={7} num="11" flip look={-1} gesto={f >= he ? 'comemora' : f >= ma ? 'cabeca' : 'cintura'}
      expr={f >= he ? 'sorriso' : f >= ma ? 'desconfiado' : 'neutro'} pele="#e4b48c" cabelo="#3a2414" />
    {f < ma - 2 ? (f >= ba - 2 && <TelaoTexto f={f} de={ba} linhas={[['BARUERI', 130]]} y={790} />)
      : f < he - 2 ? <Placa nome="MATHIAS" cores={CAM.cores} x={1104} y={820} f={f} de={ma} size={100} rot={-2} />
        : f < em + 4 ? <Placa nome="HEITTOR" cores={PAL.cores} x={1104} y={820} f={f} de={he} size={100} rot={2} />
          : <TelaoTexto f={f} de={em + 6} linhas={[['1 x 1', 200]]} y={790} cor="#ffd640" />}
  </Palco>);
};

// 2 — estádio ao entardecer: João Gabriel chuta de longe, Palmeiras 2 x 1
const s2 = (f) => {
  const jo = wt(2, 'Joao') - 3, ch = wt(2, 'chuta') - 3, lo = wt(2, 'longe') - 2, d2 = wt(2, 'dois') - 3;
  const H = 860, rb = raioBola(H), X = 700, d = Math.max(9, lo - ch);
  const [gx, gy] = golBoca(1620, 1640), bx0 = X + H * 0.13 + 30, by0 = 2010 - rb;
  const z = lerp(1.1, 1.0, smooth(ramp(f, 0, ch))) * (1 + 0.12 * pulse(f, lo, 10)) * (1 + 0.1 * pulse(f, d2, 8));
  const cx = f >= ch ? lerp(1000, gx - 160, smooth(ramp(f, ch, lo))) : 1000;
  return (<Palco cam={[cx, lerp(1520, 1420, smooth(ramp(f, ch, lo))) + kick(f, lo, 1.1) * 12, z, null, kick(f, lo, 1.1) * 2]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={TORCIDA_MIX} pulo={f >= lo ? 2 : 1} />
    <Gol x={1620} base={1640} estufa={ramp(f, lo, lo + 6)} />
    <Goleiro f={f} time={CAM} x={1600} base={1640} gesto={f >= ch + 4 ? 'up' : 'cintura'} expr={f >= lo ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={PAL} x={X} y={2010} h={H} seed={9} num="8" chute={pulse(f, ch - 3, 5)} gesto={f >= lo + 6 ? 'comemora' : null}
      expr={f >= lo + 4 ? 'sorriso' : 'bravo'} look={1} pele="#8a5a3c" cabelo="#151010" />
    {f < ch ? <Bola x={bx0} y={by0} r={rb} f={f} />
      : f < lo + 30 ? <BolaVoo f={f} de={ch} duracao={d} x0={bx0} y0={by0} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={120} /> : null}
    {f < d2 - 2 ? (f >= jo - 2 && <Placa nome="JOÃO GABRIEL" cores={PAL.cores} x={cx} y={880} f={f} de={jo} size={88} rot={-2} />)
      : <><Explosao f={f} x={cx} y={900} de={d2} r={200} /><TextoPalco f={f} t="2 x 1" x={cx} y={900} de={d2} size={200} rot={-4} /></>}
  </Palco>);
};

// 3 — palco de conta: Índio empata nos acréscimos, 2 x 2, pênaltis
const s3 = (f) => {
  const ac = wt(3, 'acrescimos') - 3, in_ = wt(3, 'Indio') - 3, d2 = wt(3, 'dois') - 3, pe = wt(3, 'Penaltis') - 3;
  const hit = hitDe(f, [ac, in_, d2, pe]);
  const z = lerp(1.2, 1.05, smooth(ramp(f, 0, pe))) * (1 + 0.0012 * f) * (1 + 0.12 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.06), 1330 + kick(f, hit, 1.1) * 12, z, null, kick(f, hit, 1.1) * 1.2]} luz={f >= pe ? 'noite' : 'vivo'}>
    <ContaBg />
    <Atleta f={f} time={CAM} x={780} y={1900 - (f >= in_ ? Math.abs(Math.sin(f * 0.3)) * 50 : 0)} h={880} seed={12} num="7" look={1}
      gesto={f >= in_ ? 'comemora' : 'run'} run={f < in_} expr={f >= in_ ? 'sorriso' : 'bravo'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={PAL} x={1460} y={1900} h={860} seed={5} num="4" flip look={-1}
      gesto={f >= in_ ? 'cabeca' : 'cintura'} expr={f >= in_ ? 'choque' : 'curioso'} />
    {f < in_ - 2 ? (f >= ac - 2 && <TextoPalco f={f} t="ACRÉSCIMOS" x={1104} y={800} de={ac} size={96} rot={-2} />)
      : f < d2 - 2 ? <Placa nome="ÍNDIO" cores={CAM.cores} x={1104} y={820} f={f} de={in_} size={110} rot={2} />
        : f < pe - 2 ? <><Explosao f={f} x={1104} y={820} de={d2} r={200} /><TextoPalco f={f} t="2 x 2" x={1104} y={820} de={d2} size={200} rot={-3} /></>
          : <TextoPalco f={f} t="PÊNALTIS!" x={1104} y={820} de={pe} size={118} rot={2} />}
  </Palco>);
};

// 4 — estádio à noite: pênalti de Coutinho, Pedro Cobra defende; Cauã Soares dá o título
const s4 = (f) => {
  const co = wt(4, 'Cobra') - 3, de = wt(4, 'defende') - 3, cu = wt(4, 'Coutinho') - 3, ca = wt(4, 'Caua') - 3, ti = wt(4, 'titulo') - 3;
  const H = 840, rb = raioBola(H), X = 1000;
  const [gx, gy] = golBoca(1300, 1660), bx0 = X + H * 0.13 + 30, by0 = 2010 - rb;
  const k = Math.max(0, de - 8), sv = de;
  const z = lerp(1.15, 1.25, smooth(ramp(f, 0, de))) * (1 + 0.12 * pulse(f, sv, 10)) * (1 + 0.1 * pulse(f, ti, 8));
  const camX = lerp(1150, 1300, smooth(ramp(f, 0, de)));
  return (<Palco cam={[camX, 1500 + kick(f, sv, 1.1) * 12, z, null, kick(f, sv, 1.1) * 2]} luz="noite">
    <Estadio f={f} luz="noite" torcida={TORCIDA_GALO} pulo={f >= ti ? 2 : 1} />
    <Gol x={1300} base={1660} />
    <Goleiro f={f} time={CAM} x={1300 + (f >= sv - 2 ? 120 * smooth(ramp(f, sv - 4, sv + 2)) : 0)} base={1660}
      gesto={f >= sv - 4 ? 'up' : 'cintura'} expr={f >= sv + 2 ? 'sorriso' : 'bravo'} />
    <Atleta f={f} time={PAL} x={X} y={2010} h={H} seed={3} num="10" chute={pulse(f, k - 3, 5)} gesto={f >= sv + 4 ? 'cabeca' : null}
      expr={f >= sv + 2 ? 'preocupado' : 'neutro'} look={1} pele="#c98d62" cabelo="#1b1410" />
    {f < k ? <Bola x={bx0} y={by0} r={rb} f={f} />
      : f < sv ? <BolaVoo f={f} de={k} duracao={Math.max(4, sv - k)} x0={bx0} y0={by0} x1={gx + 210} y1={gy - 40} r0={rb} r1={raioBola(320)} arco={40} />
        : f < sv + 20 ? <BolaVoo f={f} de={sv} duracao={14} x0={gx + 210} y0={gy - 40} x1={gx + 700} y1={gy + 200} r0={raioBola(320)} r1={raioBola(360)} arco={140} /> : null}
    {f < cu - 2 ? (f >= co - 2 && <Placa nome="PEDRO COBRA" cores={CAM.cores} x={camX} y={860} f={f} de={co} size={90} rot={-2} />)
      : f < ca - 2 ? <TextoPalco f={f} t="DEFENDEU!" x={camX} y={860} de={cu} size={105} rot={2} />
        : <Placa nome="CAUÃ SOARES" cores={CAM.cores} x={camX} y={860} f={f} de={ca} size={90} rot={-2} />}
  </Palco>);
};

// 5 — vestiário do Galo: bicampeão
const s5 = (f) => {
  const se = wt(5, 'segundo') - 3, bi = wt(5, 'bicampeao') - 3, hit = hitDe(f, [se, bi]);
  const z = lerp(1.08, 1.22, smooth(ramp(f, 0, bi + 10))) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1300 + kick(f, hit, 1.1) * 10, z, null, kick(f, hit, 1.1) * 0.8]} luz="vivo">
    <Vestiario cores={CAM.cores} />
    <Atleta f={f} time={CAM} x={720} y={1800 - (f >= bi ? Math.abs(Math.sin(f * 0.3)) * 50 : 0)} h={860} seed={6} num="10" look={0.5}
      gesto={f >= bi ? 'comemora' : 'punho'} expr="sorriso" pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={CAM} x={1490} y={1800} h={860} seed={9} num="1" flip look={-0.5} gesto={f >= bi ? 'up' : 'aponta'}
      expr={f >= bi ? 'sorriso' : 'curioso'} pele="#e4b48c" cabelo="#3a2414" />
    {f < bi - 2 ? (f >= se - 2 && <TextoPalco f={f} t="2º TÍTULO" x={1104} y={820} de={se} size={130} rot={-2} />)
      : <TextoPalco f={f} t="BICAMPEÃO!" x={1104} y={820} de={bi} size={108} rot={2} />}
    <Confete f={f} x={1104} y={400} de={se} n={60} larg={1300} cores={TORCIDA_GALO} seed="s5" />
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
