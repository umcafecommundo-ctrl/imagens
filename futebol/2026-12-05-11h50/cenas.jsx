// FIM DE JOGO EP. 12 (só registro interno) — Chelsea 3x0 Liverpool, Premier League, Stamford Bridge (05/12/2026 11h50).
import React from 'react';
import {Palco, Atleta, Pessoa, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Vestiario,
  Gol, golBoca, Goleiro, Bola, BolaVoo, Explosao, Confete,
  wt, time, raioBola, lerp, ramp, smooth, easeOut, pop, pulse, kick} from '../kit';

const CHE = time('CHELSEA'), LIV = time('LIVERPOOL');
const TORCEDOR = {pele: '#c98d62', cabelo: '#2a1a12', penteado: 'curto', roupa: '#034694', calca: '#1d2a44'};
const JUIZ = {pele: '#e4b48c', cabelo: '#3a2414', penteado: 'curto', roupa: '#1b1b1b', calca: '#1b1b1b'};
const TORC_CHE = ['#034694', '#ffffff', '#034694', '#ffffff'];
const TORC_MIX = ['#034694', '#c8102e', '#ffffff', '#034694'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor do Chelsea: choque -> sorriso) -> telão: Estêvão comemora, TITULAR?
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Telao f={f} luz="dia" torcida={TORC_CHE} /></Palco>
    <Close f={f} {...TORCEDOR} expr={f < 18 ? 'choque' : 'sorriso'} look={f < 18 ? 0 : 1} s={0.92} />
    <Texto f={f} linhas={['SAIU DO BANCO E MARCOU.', '*TITULAR?*']} y={400} size={120} stagger={0} />
  </>);
  const ma = wt(0, 'marcou') - 3, ti = wt(0, 'titular') - 3, g = f - CAPA, hit = hitDe(f, [ma, ti]);
  const z = lerp(1.22, 1.05, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Telao f={f} luz="dia" torcida={TORC_CHE} />
    <Atleta f={f} time={CHE} x={1104} y={2060 - Math.abs(Math.sin(f * 0.3)) * 45} h={860} seed={8} num="41" look={0}
      gesto="comemora" expr={f >= ti ? 'sorriso' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
    {f < ti - 2 ? <TelaoTexto f={f} de={CAPA} linhas={[['ESTÊVÃO', 150]]} y={790} />
      : <TelaoTexto f={f} de={ti} linhas={[['TITULAR?', 150]]} y={790} cor="#ffd640" />}
  </Palco>);
};

// 1 — estádio de dia: escanteio, Caicedo sobe e cabeceia, 1 x 0
const s1 = (f) => {
  const ca = wt(1, 'Caicedo') - 3, cb = wt(1, 'cabeca') - 2, pl = wt(1, 'placar') - 3;
  const H = 860, X = 900, Y = 2010, sobe = f >= cb - 10 && f < cb + 12 ? Math.sin(ramp(f, cb - 10, cb + 12) * Math.PI) * 120 : 0;
  const hx = X + 20, hy = Y - sobe - H * 0.9;
  const [gx, gy] = golBoca(1620, 1640);
  const z = lerp(1.1, 1.0, smooth(ramp(f, 0, ca))) * (1 + 0.0012 * f) * (1 + 0.12 * pulse(f, cb + 8, 10));
  const cx = lerp(1000, gx - 260, smooth(ramp(f, cb, cb + 14)));
  const hit = cb + 8;
  return (<Palco cam={[cx, 1460 + kick(f, hit, 1.1) * 12, z, null, kick(f, hit, 1.1) * 2]} luz="dia">
    <Estadio f={f} luz="dia" torcida={TORC_CHE} pulo={f >= hit ? 2 : 1} />
    <Gol x={1620} base={1640} estufa={ramp(f, hit, hit + 6)} />
    <Goleiro f={f} time={LIV} x={1600} base={1640} gesto={f >= cb ? 'up' : 'cintura'} expr={f >= hit ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={CHE} x={X} y={Y - sobe} h={H} seed={5} num="25" look={1} gesto={f >= hit + 6 ? 'comemora' : f >= cb - 10 ? 'up' : 'cintura'}
      expr={f >= hit + 4 ? 'sorriso' : 'bravo'} pele="#8a5a3c" cabelo="#151010" />
    {f < cb - 14 ? null
      : f < cb ? <BolaVoo f={f} de={cb - 14} duracao={14} x0={60} y0={1250} x1={hx} y1={hy} r0={raioBola(500)} r1={raioBola(H)} arco={180} />
        : f < hit + 30 ? <BolaVoo f={f} de={cb} duracao={8} x0={hx} y0={hy} x1={gx + 90} y1={gy} r0={raioBola(H)} r1={raioBola(300)} arco={40} /> : null}
    {f < pl - 2 ? (f >= ca - 2 && <Placa nome="CAICEDO" cores={CHE.cores} x={cx} y={880} f={f} de={ca} size={96} rot={-2} />)
      : <><Explosao f={f} x={cx} y={900} de={pl} r={200} /><TextoPalco f={f} t="1 x 0" x={cx} y={900} de={pl} size={200} rot={-4} /></>}
  </Palco>);
};

// 2 — estúdio da conta: o juiz mostra o vermelho, Barcola sai, Liverpool com 10
const s2 = (f) => {
  const ba = wt(2, 'Barcola') - 3, am = wt(2, 'amarelo') - 3, de = wt(2, 'dez') - 3, hit = hitDe(f, [ba, am, de]);
  const z = lerp(1.15, 1.0, smooth(ramp(f, 0, de))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const cartao = f >= am ? '#d4282c' : '#f6d32d';
  const ergue = f >= ba + 4;
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.06), 1330 + kick(f, hit, 1.1) * 12, z, null, kick(f, hit, 1.1) * 1.2]} luz="vivo">
    <ContaBg />
    <Pessoa f={f} x={900} y={1880} h={880} seed={3} {...JUIZ} expr={f >= am ? 'bravo' : 'desconfiado'} look={1}
      gesto={ergue ? 'up' : 'cintura'} sombra={false} />
    {ergue && <rect x={700} y={lerp(1300, 860, easeOut(ramp(f, ba + 4, ba + 12)))} width={110} height={150} rx={12}
      fill={cartao} stroke="#241726" strokeWidth={8} transform={`rotate(-8 755 ${lerp(1375, 935, easeOut(ramp(f, ba + 4, ba + 12)))})`} />}
    <Atleta f={f} time={LIV} x={1330 + (f >= de + 6 ? 6 * (f - de - 6) : 0)} y={1880} h={860} seed={10} num="29" flip look={-1}
      gesto={f >= de ? 'cabeca' : f >= am ? 'ombros' : 'maos_peito'} expr={f >= de ? 'choque' : f >= am ? 'preocupado' : 'curioso'}
      pele="#8a5a3c" cabelo="#151010" walk={f >= de + 6 ? 0.6 : 0} />
    {f < de - 2 ? (f >= ba - 2 && <Placa nome="BARCOLA" cores={LIV.cores} x={1104} y={800} f={f} de={ba} size={100} rot={2} />)
      : <TextoPalco f={f} t="COM 10" x={1104} y={800} de={de} size={170} rot={-3} />}
  </Palco>);
};

// 3 — estádio à tarde (outro ângulo): Estêvão chuta e fecha, 3 x 0
const s3 = (f) => {
  const em = wt(3, 'Emegha') - 3, es = wt(3, 'Estevao') - 3, fe = wt(3, 'fecha') - 2, tr = wt(3, 'tres') - 3;
  const H = 860, rb = raioBola(H), X = 1360;
  const [gx, gy] = golBoca(620, 1640), bx0 = X - H * 0.13 - 30, by0 = 2010 - rb, d = Math.max(9, fe - es);
  const z = lerp(1.15, 1.03, smooth(ramp(f, 0, es))) * (1 + 0.0012 * f) * (1 + 0.12 * pulse(f, fe, 10)) * (1 + 0.1 * pulse(f, tr, 8));
  const cx = f >= es ? lerp(1250, gx + 560, smooth(ramp(f, es, fe))) : 1250;
  return (<Palco cam={[cx, lerp(1520, 1420, smooth(ramp(f, es, fe))) + kick(f, fe, 1.1) * 12, z, null, kick(f, fe, 1.1) * 2]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={TORC_MIX} pulo={f >= fe ? 2 : 1} />
    <Gol x={620} base={1640} estufa={ramp(f, fe, fe + 6)} />
    <Goleiro f={f} time={LIV} x={600} base={1640} gesto={f >= es + 4 ? 'up' : 'cintura'} expr={f >= fe ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={CHE} x={X} y={2010} h={H} seed={8} num="41" flip chute={pulse(f, es - 3, 5)} gesto={f >= fe + 6 ? 'comemora' : f < es - 6 ? 'run' : null}
      run={f < es - 6} expr={f >= fe + 4 ? 'sorriso' : 'bravo'} look={-1} pele="#8a5a3c" cabelo="#151010" />
    {f < es ? <Bola x={bx0} y={by0} r={rb} f={f} />
      : f < fe + 30 ? <BolaVoo f={f} de={es} duracao={d} x0={bx0} y0={by0} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={110} /> : null}
    {f < es - 2 ? (f >= em - 2 && <Placa nome="EMEGHA  2 x 0" cores={CHE.cores} x={cx} y={880} f={f} de={em} size={90} rot={-2} />)
      : f < tr - 2 ? <Placa nome="ESTÊVÃO" cores={CHE.cores} x={cx} y={880} f={f} de={es} size={100} rot={2} />
        : <><Explosao f={f} x={cx} y={900} de={tr} r={200} /><TextoPalco f={f} t="3 x 0" x={cx} y={900} de={tr} size={200} rot={-4} /></>}
    <Confete f={f} x={cx} y={500} de={tr} n={50} larg={1300} cores={['#034694', '#ffffff', '#f6d32d']} seed="s3" />
  </Palco>);
};

// 4 — vestiário do Chelsea: festa, 22 pontos, 3 atrás do Liverpool
const s4 = (f) => {
  const vi = wt(4, 'vinte') - 3, li = wt(4, 'Liverpool') - 3, hit = hitDe(f, [vi, li]);
  const z = lerp(1.18, 1.04, easeOut(ramp(f, 0, 30))) * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, hit, 6));
  const pulo = Math.abs(Math.sin(f * 0.3)) * 40;
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1340 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={CHE.cores} />
    <Atleta f={f} time={CHE} x={760} y={1800 - pulo} h={840} seed={5} num="25" look={1} gesto="comemora" expr="sorriso" pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={CHE} x={1450} y={1800} h={840} seed={8} num="41" flip look={-1}
      gesto={f >= li ? 'aponta' : 'punho'} expr={f >= li ? 'desconfiado' : 'sorriso'} pele="#8a5a3c" cabelo="#151010" />
    {f < li - 2 ? (f >= vi - 2 && <TextoPalco f={f} t="22 PONTOS" x={1104} y={820} de={vi} size={150} rot={-2} />)
      : <Placa nome="LIVERPOOL  25" cores={LIV.cores} x={1104} y={820} f={f} de={li} size={100} rot={2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
