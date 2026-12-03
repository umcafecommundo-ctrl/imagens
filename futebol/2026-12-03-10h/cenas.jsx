// RAIO-X EP. 11 — Brasil x Marrocos hoje 12h, oitavas do Mundial Sub-17 (03/12/2026 10h). f = quadro local da cena (30 fps).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, Selo, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta,
  Vestiario, ContaBg, Calendario, Gol, golBoca, Goleiro, Bola, BolaVoo, Explosao, Trofeu, Brilho, Confete,
  wt, time, raioBola, lerp, ramp, smooth, easeOut, pop, pulse, kick, INK} from '../kit';

const BRA = time('BRASIL'), MAR = time('MARROCOS'), CHI = time('CHILE'), ITA = {cores: ['#1d4fa8', '#ffffff', '#1d4fa8']},
  BEL = {cores: ['#d4282c', '#111111', '#f4c430']};
const TORC_BRA = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#f6d32d', calca: '#1d4fa8'};
const TORCIDA_BRA = ['#f6d32d', '#1a7a3c', '#f6d32d', '#1d4fa8'];
const TORCIDA_MAR = ['#c1272d', '#006233', '#c1272d', '#ffffff'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor brasileiro, curioso -> preocupado) + atacante do Brasil no estádio ao entardecer
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA_BRA} /></Palco>
    <Close f={f} {...TORC_BRA} expr={f < 18 ? 'curioso' : 'preocupado'} look={0} s={0.92} />
    <Selo f={f} t="RAIO-X · EP. 11" y={300} size={64} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['O BRASIL', 'PASSA *HOJE*?']} y={430} size={124} stagger={0} />
  </>);
  const pr = wt(0, 'prancheta') - 3, g = f - CAPA;
  const z = lerp(1.3, 1.1, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, pr, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(g * 0.05), 1420 + kick(f, pr) * 10, z, null, kick(f, pr) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA_BRA} />
    <Atleta f={f} time={BRA} x={1104} y={2050} h={880} seed={6} num="9" look={f >= pr ? 1 : -1} gesto={f >= pr ? 'aponta' : 'cabeca'}
      expr={f >= pr ? 'desconfiado' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
    <TextoPalco f={f} t="PASSA HOJE?" x={1104} y={860} de={CAPA} size={108} rot={-3} />
  </Palco>);
};

// 1 — calendário: hoje, meio-dia, x Marrocos, oitavas do Sub-17
const s1 = (f) => {
  const ho = wt(1, 'Hoje') - 3, ma = wt(1, 'Marrocos') - 3, mu = wt(1, 'Mundial') - 3, hit = hitDe(f, [ho, ma, mu]);
  const z = lerp(1.12, 0.98, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 - 25 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <ContaBg />
    <Calendario x={1360} y={1080} dia={3} mes="DEZ" s={1.1 * (1 + 0.08 * pulse(f, ho, 8))} />
    <Pessoa f={f} x={790} y={1820} h={860} {...TORC_BRA} seed={3} look={1} gesto={f >= mu ? 'punho' : f >= ma ? 'aponta' : 'cintura'}
      expr={f >= mu ? 'sorriso' : 'curioso'} />
    {f < ma - 2 ? <TextoPalco f={f} t="12H" x={1104} y={760} de={ho} size={190} rot={-2} />
      : f < mu - 2 ? <Placa nome="x MARROCOS" cores={MAR.cores} x={1104} y={760} f={f} de={ma} size={96} rot={2} />
        : <TextoPalco f={f} t="OITAVAS" x={1104} y={760} de={mu} size={150} rot={-2} />}
  </Palco>);
};

// 2 — telão: 4 vitórias, 11 gols, só 1 sofrido
const s2 = (f) => {
  const qu = wt(2, 'quatro') - 3, on = wt(2, 'onze') - 3, um = wt(2, 'um') - 3, hit = hitDe(f, [qu, on, um]);
  const z = lerp(0.96, 1.06, smooth(ramp(f, 0, um + 8))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.04), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA_BRA} />
    <Atleta f={f} time={BRA} x={760} y={2080} h={820} seed={4} num="10" look={1} gesto={f >= on ? 'comemora' : 'punho'}
      expr={f >= on ? 'sorriso' : 'curioso'} />
    <Atleta f={f} time={BRA} x={1450} y={2080} h={820} seed={7} num="7" flip look={-1} gesto={f >= um ? 'up' : 'cintura'}
      expr={f >= um ? 'sorriso' : 'neutro'} pele="#8a5a3c" cabelo="#151010" />
    {f < qu - 2 ? null : f < on - 2 ? <TelaoTexto f={f} de={qu} linhas={[['4 VITÓRIAS', 135]]} y={790} />
      : f < um - 2 ? <TelaoTexto f={f} de={on} linhas={[['11 GOLS', 190]]} y={790} cor="#ffd640" />
        : <TelaoTexto f={f} de={um} linhas={[['1 SOFRIDO', 130]]} y={790} />}
  </Palco>);
};

// 3 — estádio de dia: Marrocos marca contra o Chile, 4 a 1 de virada
const s3 = (f) => {
  const em = wt(3, 'embalado') - 3, vi = wt(3, 'virou') - 3, ch = wt(3, 'Chile') - 2, qu = wt(3, 'quatro') - 3;
  const H = 860, rb = raioBola(H), X = 900, d = Math.max(9, ch - vi);
  const [gx, gy] = golBoca(1560, 1660), bx0 = X - H * 0.13 - 30, by0 = 2010 - rb;
  const z = lerp(1.05, 1.22, smooth(ramp(f, 0, vi))) * (1 + 0.12 * pulse(f, ch, 10)) * (1 + 0.1 * pulse(f, qu, 8));
  const cx = f >= vi ? lerp(1100, gx - 120, smooth(ramp(f, vi, ch))) : 1100;
  return (<Palco cam={[cx, lerp(1500, 1400, smooth(ramp(f, vi, ch))) + kick(f, ch, 1.1) * 12, z, null, kick(f, ch, 1.1) * 2]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={TORCIDA_MAR} pulo={f >= ch ? 2 : 1} />
    <Gol x={1560} base={1660} estufa={ramp(f, ch, ch + 6)} />
    <Goleiro f={f} time={CHI} x={1540} base={1660} gesto={f >= vi + 4 ? 'up' : 'cintura'} expr={f >= ch ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={MAR} x={X} y={2010} h={H} seed={9} num="10" chute={pulse(f, vi - 3, 5)} gesto={f >= ch + 6 ? 'comemora' : null}
      expr={f >= ch + 4 ? 'sorriso' : 'bravo'} look={1} pele="#b07a52" cabelo="#151010" />
    {f < vi ? <Bola x={bx0 + 2 * H * 0.13 + 60} y={by0} r={rb} f={f} />
      : f < ch + 30 ? <BolaVoo f={f} de={vi} duracao={d} x0={bx0 + 2 * H * 0.13 + 60} y0={by0} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={90} /> : null}
    {f < ch - 2 ? (f >= em - 2 && <Placa nome="MARROCOS" cores={MAR.cores} x={1104} y={900} f={f} de={em} size={96} rot={-2} />)
      : f < qu - 2 ? <Placa nome="x CHILE" cores={CHI.cores} x={cx} y={900} f={f} de={ch} size={96} rot={2} />
        : <><Explosao f={f} x={cx} y={900} de={qu} r={200} /><TextoPalco f={f} t="4 x 1" x={cx} y={900} de={qu} size={200} rot={-4} /></>}
  </Palco>);
};

// 4 — prancheta: Brasil (amarelo) x Marrocos (vermelho); empate no tempo normal = pênaltis
const BR_P = [[1104, 1880], [700, 1640], [1000, 1680], [1210, 1680], [1510, 1640], [850, 1420], [1360, 1420]];
const MA_P = [[1104, 560], [700, 800], [1000, 760], [1210, 760], [1510, 800], [850, 1020], [1360, 1020]];
const s4 = (f) => {
  const em = wt(4, 'empatar') - 3, no = wt(4, 'normal') - 3, pe = wt(4, 'penaltis') - 3, hit = hitDe(f, [em, no, pe]);
  const t = smooth(ramp(f, no, pe));
  const z = lerp(1.0, 1.3, t) * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, hit, 6));
  return (<Palco cam={[1104, lerp(1300, 900, t) + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    {BR_P.map(([x, y], i) => <Pino key={`b${i}`} f={f} x={x} y={y} cores={BRA.cores} rotulo={String(i + 1)} de={i * 1.5} s={78} />)}
    {MA_P.map(([x, y], i) => <Pino key={`m${i}`} f={f} x={x} y={y} cores={MAR.cores} rotulo={String(i + 1)} de={4 + i * 1.5} s={78} />)}
    <Seta f={f} a={[850, 1360]} b={[1080, 1100]} de={8} duracao={14} />
    {f >= pe && <g transform={`translate(1104,760) scale(${pop(f, pe)})`}>
      <circle r={22} fill="#fff" stroke={INK} strokeWidth={6} cy={210} />
      <Bola x={0} y={150} r={46} f={f} /></g>}
    {f < pe - 2 ? (f >= em - 2 && <TextoPalco f={f} t="EMPATE?" x={1104} y={1230} de={em} size={150} rot={-2} />)
      : <TextoPalco f={f} t="PÊNALTIS" x={1104} y={1040} de={pe} size={115} rot={-3} />}
  </Palco>);
};

// 5 — vestiário do Brasil: Itália ou Bélgica nas quartas; o sonho do 5º título (taça genérica)
const s5 = (f) => {
  const it = wt(5, 'Italia') - 3, be = wt(5, 'Belgica') - 3, qu = wt(5, 'quinto') - 3, hit = hitDe(f, [it, be, qu]);
  const z = lerp(1.08, 1.2, smooth(ramp(f, 0, qu + 10))) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1300 + kick(f, hit, 1.1) * 10, z, null, kick(f, hit, 1.1) * 0.8]} luz={f >= qu ? 'golden' : 'vivo'}>
    <Vestiario cores={BRA.cores} />
    {f >= qu && <><Brilho x={1104} y={1120} r={200} /><Trofeu x={1104} y={1280} h={340} s={pop(f, qu)} /></>}
    <Atleta f={f} time={BRA} x={720} y={1800} h={860} seed={6} num="9" look={0.5} gesto={f >= qu ? 'up' : f >= it ? 'cintura' : 'maos_peito'}
      expr={f >= qu ? 'sorriso' : f >= be ? 'desconfiado' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={BRA} x={1490} y={1800} h={860} seed={9} num="5" flip look={-0.5} gesto={f >= qu ? 'comemora' : 'ombros'}
      expr={f >= qu ? 'sorriso' : 'curioso'} pele="#e4b48c" cabelo="#3a2414" />
    {f < it - 2 ? null : f < be - 2 ? <Placa nome="ITÁLIA?" cores={ITA.cores} x={1104} y={820} f={f} de={it} size={100} rot={-2} />
      : f < qu - 2 ? <Placa nome="BÉLGICA?" cores={BEL.cores} x={1104} y={820} f={f} de={be} size={100} rot={2} />
        : <TextoPalco f={f} t="5º TÍTULO?" x={1104} y={820} de={qu} size={115} rot={-3} />}
    <Confete f={f} x={1104} y={400} de={qu + 2} n={70} larg={1300} cores={TORCIDA_BRA} seed="s5" />
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
