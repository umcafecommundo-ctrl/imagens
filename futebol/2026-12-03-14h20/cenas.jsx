// FIM DE JOGO EP. 9 — Brasil 2x0 Marrocos, oitavas do Mundial Sub-17 (03/12/2026 14h20). f = quadro local da cena (30 fps).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, Selo, TextoPalco, Placa, Estadio, Telao, TelaoTexto,
  Vestiario, ContaBg, Gol, golBoca, Goleiro, Bola, BolaVoo, Explosao, Trofeu, Brilho, Confete,
  wt, time, raioBola, lerp, ramp, smooth, easeOut, pop, pulse, kick, INK} from '../kit';

const BRA = time('BRASIL'), MAR = time('MARROCOS'), ITA = {cores: ['#1d4fa8', '#ffffff', '#1d4fa8']};
const TORC_BRA = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#f6d32d', calca: '#1d4fa8'};
const TORCIDA_BRA = ['#f6d32d', '#1a7a3c', '#f6d32d', '#1d4fa8'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor brasileiro comemorando) -> palco de conta: atleta comemora, taça genérica no "título?"
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA_BRA} /></Palco>
    <Close f={f} {...TORC_BRA} expr={f < 16 ? 'choque' : 'sorriso'} look={f < 16 ? 0 : 1} s={0.92} />
    <Selo f={f} t="FIM DE JOGO · EP. 9" y={300} size={64} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['O BRASIL ESTÁ', 'NAS *QUARTAS*!']} y={430} size={120} stagger={0} />
  </>);
  const ti = wt(0, 'titulo') - 3, so = wt(0, 'sonhar') - 3, g = f - CAPA, hit = hitDe(f, [so, ti]);
  const z = lerp(1.25, 1.08, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1350 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz={f >= ti ? 'golden' : 'vivo'}>
    <ContaBg />
    {f >= ti && <><Brilho x={1450} y={1150} r={220} /><Trofeu x={1450} y={1320} h={380} s={pop(f, ti)} /></>}
    <Atleta f={f} time={BRA} x={f >= ti ? 880 : 1104} y={1900} h={880} seed={6} num="9" look={1}
      gesto={f >= ti ? 'aponta' : 'comemora'} expr={f >= so ? 'curioso' : 'sorriso'} pele="#8a5a3c" cabelo="#151010" />
    {f < ti - 2 ? <TextoPalco f={f} t="QUARTAS!" x={1104} y={800} de={CAPA} size={150} rot={-3} />
      : <TextoPalco f={f} t="TÍTULO?" x={1104} y={800} de={ti} size={150} rot={2} />}
    <Confete f={f} x={1104} y={400} de={CAPA} n={50} larg={1300} cores={TORCIDA_BRA} seed="s0" />
  </Palco>);
};

// 1 — telão: primeiro tempo travado, 0 x 0; brasileiro e marroquino preocupados
const s1 = (f) => {
  const ma = wt(1, 'Marrocos') - 3, tr = wt(1, 'travou') - 3, ze = wt(1, 'zero') - 3, hit = hitDe(f, [ma, tr, ze]);
  const z = lerp(0.96, 1.08, smooth(ramp(f, 0, ze + 10))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.04), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA_BRA} />
    <Atleta f={f} time={BRA} x={760} y={2080} h={820} seed={4} num="10" look={1} gesto={f >= tr ? 'cabeca' : 'cintura'}
      expr={f >= tr ? 'preocupado' : 'neutro'} />
    <Atleta f={f} time={MAR} x={1450} y={2080} h={820} seed={7} num="8" flip look={-1} gesto={f >= ze ? 'ombros' : 'cintura'}
      expr={f >= ze ? 'desconfiado' : 'neutro'} pele="#b07a52" cabelo="#151010" />
    {f < tr - 2 ? (f >= ma - 2 && <TelaoTexto f={f} de={ma} linhas={[['x MARROCOS', 120]]} y={790} />)
      : f < ze - 2 ? <TelaoTexto f={f} de={tr} linhas={[['1º TEMPO', 140]]} y={790} />
        : <TelaoTexto f={f} de={ze} linhas={[['0 x 0', 200]]} y={790} cor="#ffd640" />}
  </Palco>);
};

// 2 — estádio ao entardecer: cruzamento, Caramico sobe e cabeceia; bola na rede
const s2 = (f) => {
  const vi = wt(2, 'vinte') - 3, ca = wt(2, 'Caramico') - 3, ma = wt(2, 'marca') - 3, cb = wt(2, 'cabeca') - 2;
  const H = 860, X = 960, rb = raioBola(H), headY = 2010 - H * 0.92;
  const [gx, gy] = golBoca(1560, 1660);
  const salto = 70 * Math.sin(Math.PI * ramp(f, ma - 6, cb + 6));
  const z = lerp(1.04, 1.2, smooth(ramp(f, 0, ma))) * (1 + 0.12 * pulse(f, cb, 10)) * (1 + 0.08 * pulse(f, vi, 8));
  const cx = lerp(1050, gx - 140, smooth(ramp(f, ma, cb + 4)));
  return (<Palco cam={[cx, 1480 + kick(f, cb, 1.1) * 12, z, null, kick(f, cb, 1.1) * 2]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA_BRA} pulo={f >= cb ? 2 : 1} />
    <Gol x={1560} base={1660} estufa={ramp(f, cb, cb + 6)} />
    <Goleiro f={f} time={MAR} x={1540} base={1660} gesto={f >= cb - 2 ? 'up' : 'cintura'} expr={f >= cb ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={BRA} x={X} y={2010 - salto} h={H} seed={11} num="9" look={1}
      gesto={f >= cb + 6 ? 'comemora' : f >= ma - 6 ? 'up' : 'cintura'} expr={f >= cb + 4 ? 'sorriso' : 'bravo'} pele="#e4b48c" cabelo="#3a2414" />
    {f < ma - 6 ? null
      : f < cb - 3 ? <BolaVoo f={f} de={ma - 6} duracao={Math.max(4, cb - 3 - (ma - 6))} x0={200} y0={1300} x1={X + 40} y1={headY - salto} r0={rb} r1={rb} arco={160} />
        : f < cb + 30 ? <BolaVoo f={f} de={cb - 3} duracao={8} x0={X + 40} y0={headY - salto} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={30} /> : null}
    {f < ca - 2 ? (f >= vi - 2 && <TextoPalco f={f} t="29' DO 2º T" x={1104} y={860} de={vi} size={110} rot={-2} />)
      : f < cb - 2 ? <Placa nome="CARAMICO" cores={BRA.cores} x={cx} y={860} f={f} de={ca} size={100} rot={2} />
        : <TextoPalco f={f} t="DE CABEÇA!" x={cx} y={860} de={cb} size={120} rot={-3} />}
  </Palco>);
};

// 3 — estádio ao pôr do sol: Rodrigo Júnior chuta de fora da área, 2 x 0
const s3 = (f) => {
  const ro = wt(3, 'Rodrigo') - 3, ch = wt(3, 'chuta') - 3, ar = wt(3, 'area') - 2, d2 = wt(3, 'dois') - 3;
  const H = 860, rb = raioBola(H), X = 760, d = Math.max(9, ar - ch);
  const [gx, gy] = golBoca(1620, 1640), bx0 = X + H * 0.13 + 30, by0 = 2010 - rb;
  const z = lerp(1.1, 1.0, smooth(ramp(f, 0, ch))) * (1 + 0.12 * pulse(f, ar, 10)) * (1 + 0.1 * pulse(f, d2, 8));
  const cx = f >= ch ? lerp(1000, gx - 160, smooth(ramp(f, ch, ar))) : 1000;
  return (<Palco cam={[cx, lerp(1520, 1420, smooth(ramp(f, ch, ar))) + kick(f, ar, 1.1) * 12, z, null, kick(f, ar, 1.1) * 2]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={TORCIDA_BRA} pulo={f >= ar ? 2 : 1} />
    <Gol x={1620} base={1640} estufa={ramp(f, ar, ar + 6)} />
    <Goleiro f={f} time={MAR} x={1600} base={1640} gesto={f >= ch + 4 ? 'up' : 'cintura'} expr={f >= ar ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={BRA} x={X} y={2010} h={H} seed={9} num="20" chute={pulse(f, ch - 3, 5)} gesto={f >= ar + 6 ? 'comemora' : null}
      expr={f >= ar + 4 ? 'sorriso' : 'bravo'} look={1} pele="#8a5a3c" cabelo="#151010" />
    {f < ch ? <Bola x={bx0} y={by0} r={rb} f={f} />
      : f < ar + 30 ? <BolaVoo f={f} de={ch} duracao={d} x0={bx0} y0={by0} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={120} /> : null}
    {f < d2 - 2 ? (f >= ro - 2 && <Placa nome="RODRIGO JÚNIOR" cores={BRA.cores} x={cx} y={880} f={f} de={ro} size={88} rot={-2} />)
      : <><Explosao f={f} x={cx} y={900} de={d2} r={200} /><TextoPalco f={f} t="2 x 0" x={cx} y={900} de={d2} size={200} rot={-4} /></>}
  </Palco>);
};

// 4 — vestiário do Brasil: 5 jogos, 5 vitórias; Itália nas quartas
const s4 = (f) => {
  const ci = wt(4, 'Cinco') - 3, vi = wt(4, 'vitorias') - 3, it = wt(4, 'Italia') - 3, hit = hitDe(f, [ci, vi, it]);
  const z = lerp(1.08, 1.22, smooth(ramp(f, 0, it + 10))) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1300 + kick(f, hit, 1.1) * 10, z, null, kick(f, hit, 1.1) * 0.8]} luz="vivo">
    <Vestiario cores={BRA.cores} />
    <Atleta f={f} time={BRA} x={720} y={1800} h={860} seed={6} num="9" look={0.5} gesto={f >= it ? 'aponta' : 'comemora'}
      expr={f >= it ? 'desconfiado' : 'sorriso'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={BRA} x={1490} y={1800} h={860} seed={9} num="5" flip look={-0.5} gesto={f >= it ? 'punho' : 'up'}
      expr={f >= it ? 'curioso' : 'sorriso'} pele="#e4b48c" cabelo="#3a2414" />
    {f < vi - 2 ? (f >= ci - 2 && <TextoPalco f={f} t="5 JOGOS" x={1104} y={820} de={ci} size={130} rot={-2} />)
      : f < it - 2 ? <TextoPalco f={f} t="5 VITÓRIAS" x={1104} y={820} de={vi} size={120} rot={2} />
        : <Placa nome="ITÁLIA" cores={ITA.cores} x={1104} y={820} f={f} de={it} size={110} rot={-2} />}
    <Confete f={f} x={1104} y={400} de={ci} n={60} larg={1300} cores={TORCIDA_BRA} seed="s4" />
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
