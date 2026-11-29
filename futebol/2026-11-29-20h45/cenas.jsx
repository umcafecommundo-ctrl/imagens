// QUEM CAI? EP. 9 — Corinthians 3 x 1 Grêmio e Inter 1 x 0 Bragantino (29/11/2026 20h45). f = quadro local da cena (30 fps).
import React from 'react';
import {Palco, Atleta, Close, Texto, Selo, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Gol, golBoca, Goleiro, Bola, BolaVoo,
  Prancheta, Pino, Seta, Vestiario, ContaBg, Foco, Confete, Explosao,
  wt, time, raioBola, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const GRE = time('GRÊMIO'), INT = time('INTERNACIONAL'), COR = time('CORINTHIANS'), BRA = time('BRAGANTINO');
const MIR = time('MIRASSOL'), CRU = time('CRUZEIRO');
const TORC_GRE = {pele: '#e4b48c', cabelo: '#3a2414', penteado: 'curto', roupa: '#1e6fbf', calca: '#111111'};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa + telão: Grêmio ou Inter?
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="noite" desfoque={14}><Estadio f={f} luz="noite" torcida={['#1e6fbf', '#c8102e', '#ffffff']} /></Palco>
    <Close f={f} {...TORC_GRE} expr="preocupado" look={0} s={0.92} />
    <Selo f={f} t="QUEM CAI? · EP. 9" y={300} size={64} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['GRÊMIO OU INTER:', 'QUEM *ESCAPA*?']} y={430} size={110} stagger={0} />
  </>);
  const es = wt(0, 'escapa') - 3, ul = wt(0, 'ultima') - 3, g = f - CAPA, hit = hitDe(f, [es, ul]);
  return (<Palco cam={[1104 + 30 * Math.sin(g * 0.05), 1360 + kick(f, hit) * 10, 1.1 * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit) * 0.7]} luz="noite">
    <Telao f={f} luz="noite" torcida={['#1e6fbf', '#c8102e', '#ffffff']} />
    <Atleta f={f} time={GRE} x={760} y={2060} h={820} seed={3} num="9" look={1} gesto={f >= ul ? 'cabeca' : 'maos_peito'} expr={f >= ul ? 'medo' : 'preocupado'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={INT} x={1450} y={2060} h={820} seed={6} num="10" flip look={-1} gesto={f >= ul ? 'punho' : 'cintura'} expr={f >= ul ? 'bravo' : 'desconfiado'} pele="#8a5a3c" cabelo="#151010" />
    {f < ul - 2 ? <TelaoTexto f={f} de={CAPA} linhas={[['QUEM ESCAPA?', 120]]} y={760} />
      : <TelaoTexto f={f} de={ul} linhas={[['ÚLTIMA RODADA', 105]]} y={760} />}
  </Palco>);
};

// 1 — Itaquera: Corinthians 3 x 0 antes dos 20 minutos
const s1 = (f) => {
  const co = wt(1, 'Corinthians') - 3, re = co + 8, ze = wt(1, 'zero') - 3, vi = wt(1, 'vinte') - 3, H = 860, X = 820;
  const rb = raioBola(H), [gx, gy] = golBoca(1560, 1660), bx0 = X + H * 0.13 + 30, by0 = 2010 - rb;
  const z = lerp(1.05, 1.2, smooth(ramp(f, 0, co))) * (1 + 0.0012 * f) * (1 + 0.12 * pulse(f, hitDe(f, [re, ze, vi]), 9));
  const cx = f >= co ? lerp(1104, 1300, smooth(ramp(f, co, re))) : 1104;
  return (<Palco cam={[cx, 1420 + kick(f, hitDe(f, [re, ze])) * 10, z, null, kick(f, re)]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={['#ffffff', '#111111']} />
    <Gol x={1560} base={1660} estufa={ramp(f, re, re + 6)} />
    <Goleiro f={f} time={GRE} x={1540} base={1660} gesto={f >= co + 4 ? 'up' : 'cintura'} expr={f >= re ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={COR} x={X} y={2010} h={H} seed={9} num="9" chute={pulse(f, co - 3, 5)} gesto={f >= re + 6 ? 'comemora' : null}
      expr={f >= re + 4 ? 'sorriso' : 'bravo'} look={1} pele="#8a5a3c" cabelo="#151010" />
    {f < co ? <Bola x={bx0} y={by0} r={rb} f={f} /> : f < re + 30 ? <BolaVoo f={f} de={co} duracao={8} x0={bx0} y0={by0} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={90} /> : null}
    {f < ze - 2 ? <Placa nome="CORINTHIANS" cores={['#ffffff', '#111111']} x={cx} y={860} f={f} de={0} size={70} rot={-2} />
      : f < vi - 2 ? <><Explosao f={f} x={cx} y={950} de={ze} r={200} /><TextoPalco f={f} t="3 x 0" x={cx} y={950} de={ze} size={200} rot={-3} /></>
        : <TextoPalco f={f} t="20 MIN" x={cx} y={950} de={vi} size={170} rot={2} />}
    <Confete f={f} x={1104} y={500} de={re + 2} n={60} larg={1300} seed="s1" />
  </Palco>);
};

// 2 — vestiário do Grêmio: Wallace expulso, 3 x 1
const s2 = (f) => {
  const wa = wt(2, 'Wallace') - 3, ex = wt(2, 'expulso') - 3, um = wt(2, 'um') - 3, hit = hitDe(f, [ex, um]);
  const z = lerp(1.2, 1.06, easeOut(ramp(f, 0, 24))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 10, z, null, kick(f, hit)]} luz="vivo">
    <Vestiario cores={GRE.cores} />
    <Atleta f={f} time={GRE} x={820} y={1800} h={860} seed={8} num="4" look={0.5} gesto={f >= um ? 'cabeca' : f >= ex ? 'maos_peito' : 'cintura'}
      expr={f >= um ? 'medo' : f >= ex ? 'choque' : 'curioso'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={GRE} x={1400} y={1800} h={860} seed={11} num="11" flip look={-0.5} gesto={f >= um ? 'ombros' : 'cintura'}
      expr={f >= um ? 'preocupado' : 'desconfiado'} pele="#8a5a3c" cabelo="#151010" />
    {f < ex - 2 ? <Placa nome="WALLACE" cores={GRE.cores} x={1104} y={860} f={f} de={wa - 4} size={100} rot={-2} />
      : f < um - 2 ? <><rect x={1040} y={720} width={130} height={180} rx={12} fill="#d4282c" stroke="#241726" strokeWidth={10} transform={`rotate(${-8 + 4 * kick(f, ex)} 1104 810)`} />
        <TextoPalco f={f} t="EXPULSO" x={1104} y={1000} de={ex} size={120} rot={2} /></>
        : <TextoPalco f={f} t="3 x 1" x={1104} y={880} de={um} size={220} rot={-2} />}
  </Palco>);
};

// 3 — Beira-Rio: Matheus Bahia, Inter 1 x 0
const s3 = (f) => {
  const ba = wt(3, 'Bahia') - 3, re = ba + 8, ve = wt(3, 'venceu') - 3, ze = wt(3, 'zero') - 3, H = 840, X = 1300;
  const rb = raioBola(H), [gx, gy] = golBoca(700, 1660), bx0 = X - H * 0.13 - 30, by0 = 2010 - rb;
  const z = lerp(1.18, 1.05, smooth(ramp(f, 0, 40))) * (1 + 0.0012 * f) * (1 + 0.11 * pulse(f, hitDe(f, [re, ze]), 8));
  const cx = f >= ba ? lerp(1104, 1000, smooth(ramp(f, ba, re))) : 1104;
  return (<Palco cam={[cx, 1420 + kick(f, re) * 10, z, null, kick(f, re)]} luz="noite">
    <Estadio f={f} luz="noite" torcida={['#c8102e', '#ffffff']} />
    <Gol x={700} base={1660} estufa={ramp(f, re, re + 6)} />
    <Goleiro f={f} time={BRA} x={720} base={1660} gesto={f >= ba + 4 ? 'up' : 'cintura'} expr={f >= re ? 'choque' : 'curioso'} />
    <Atleta f={f} time={INT} x={X} y={2010} h={H} seed={5} num="6" flip chute={pulse(f, ba - 3, 5)} gesto={f >= re + 6 ? 'comemora' : null}
      expr={f >= re + 4 ? 'sorriso' : 'bravo'} look={-1} pele="#c98d62" cabelo="#1b1410" />
    {f < ba ? <Bola x={bx0} y={by0} r={rb} f={f} /> : f < re + 30 ? <BolaVoo f={f} de={ba} duracao={8} x0={bx0} y0={by0} x1={gx - 50} y1={gy} r0={rb} r1={raioBola(300)} arco={90} /> : null}
    {f < ze - 2 ? <Placa nome="MATHEUS BAHIA" cores={INT.cores} x={cx} y={860} f={f} de={0} size={68} rot={2} />
      : <><Explosao f={f} x={cx} y={950} de={ze} r={200} /><TextoPalco f={f} t="1 x 0" x={cx} y={950} de={ze} size={200} rot={3} /></>}
    <Confete f={f} x={1104} y={500} de={re + 2} n={60} larg={1300} seed="s3" />
  </Palco>);
};

// 4 — a conta: 41 pontos, os dois na zona
const s4 = (f) => {
  const um = wt(4, 'um') - 3, zo = wt(4, 'zona') - 3, hit = hitDe(f, [um, zo]);
  const z = lerp(1.2, 1.05, easeOut(ramp(f, 0, 20))) * (1 + 0.0012 * f) * (1 + 0.11 * pulse(f, hit, 7));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.9]} luz="vivo">
    <ContaBg />
    <Foco x={1104} y={1000} r={600} k={0.45} />
    <Atleta f={f} time={INT} x={760} y={1980} h={880} seed={7} num="5" look={0.5} gesto={f >= zo ? 'cabeca' : 'cintura'} expr={f >= zo ? 'choque' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={GRE} x={1440} y={1980} h={880} seed={4} num="8" flip look={-0.5} gesto={f >= zo ? 'maos_peito' : 'cintura'} expr={f >= zo ? 'medo' : 'preocupado'} pele="#e4b48c" cabelo="#3a2414" />
    {f < zo - 2 ? <TextoPalco f={f} t="41 PONTOS" x={1104} y={860} de={um} size={150} rot={-2} />
      : <TextoPalco f={f} t="NA ZONA" x={1104} y={860} de={zo} size={170} rot={2} cor="#ff5a4a" />}
  </Palco>);
};

// 5 — prancheta da 38ª: Grêmio x Mirassol, Cruzeiro x Inter
const s5 = (f) => {
  const qu = wt(5, 'quarta') - 3, mi = wt(5, 'Mirassol') - 3, cr = wt(5, 'Cruzeiro') - 3, hit = hitDe(f, [qu, mi, cr]);
  const z = lerp(1.0, 1.18, smooth(ramp(f, 0, cr + 10))) * (1 + 0.0012 * f) * (1 + 0.09 * pulse(f, hit, 6));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    <Pino f={f} x={840} y={1000} cores={GRE.cores} rotulo="G" de={0} s={110} />
    <Pino f={f} x={1370} y={1000} cores={MIR.cores} rotulo="M" de={mi} s={110} />
    <Seta f={f} a={[930, 1000]} b={[1270, 1000]} de={mi} duracao={8} />
    <Pino f={f} x={840} y={1380} cores={INT.cores} rotulo="I" de={4} s={110} />
    <Pino f={f} x={1370} y={1380} cores={CRU.cores} rotulo="C" de={cr} s={110} />
    <Seta f={f} a={[930, 1380]} b={[1270, 1380]} de={cr} duracao={8} />
    {f < mi - 2 ? <TextoPalco f={f} t="QUARTA" x={1104} y={720} de={qu} size={140} rot={-2} />
      : f < cr - 2 ? <Placa nome="MIRASSOL" cores={MIR.cores} x={1104} y={720} f={f} de={mi} size={96} rot={2} />
        : <Placa nome="CRUZEIRO" cores={CRU.cores} x={1104} y={720} f={f} de={cr} size={96} rot={-2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
