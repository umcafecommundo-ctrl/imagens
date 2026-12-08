// FIM DE JOGO EP. 15 — Barcelona 2x1 Manchester City, Champions League 6ª rodada (08/12/2026 19h20). f = quadro local (30 fps).
import React from 'react';
import {Palco, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta,
  Vestiario, Gol, golBoca, Goleiro, Bola, BolaVoo, Explosao, Confete,
  wt, time, raioBola, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const BAR = time('BARCELONA'), CITY = {cores: ['#6cabdd', '#ffffff', '#1c2c5b'], faixa: null};
const TORC_BAR = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#a3133a', calca: '#1d3f8a'};
const TORCIDA_BAR = ['#a3133a', '#1d3f8a', '#f6d32d', '#a3133a'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor do Barça, curioso -> choque) -> estádio: Raphinha comemora, placa e "CRAQUE?"
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA_BAR} /></Palco>
    <Close f={f} {...TORC_BAR} expr={f < 14 ? 'curioso' : 'choque'} look={f < 14 ? 0 : 1} s={0.92} />
    <Texto f={f} linhas={['RAPHINHA', 'DERRUBOU O *CITY*!']} y={400} size={120} stagger={0} />
  </>);
  const cr = wt(0, 'craque') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, cr]);
  const z = lerp(1.25, 1.08, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1350 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA_BAR} pulo={1.5} />
    <Atleta f={f} time={BAR} x={1000} y={2040 - Math.abs(Math.sin(g * 0.3)) * 40} h={880} seed={11} num="11" look={1}
      gesto={f >= cr ? 'aponta' : 'comemora'} expr={f >= cr ? 'sorriso' : 'choque'} pele="#c98d62" cabelo="#3a2414" />
    <Atleta f={f} time={CITY} x={1620} y={2060} h={800} seed={8} num="5" flip look={-1}
      gesto={f >= cr ? 'cabeca' : 'cintura'} expr="preocupado" pele="#e4b48c" cabelo="#6a4424" />
    {f < cr - 2 ? <Placa nome="RAPHINHA" cores={BAR.cores} x={1104} y={860} f={f} de={CAPA} size={95} rot={-3} />
      : <TextoPalco f={f} t="CRAQUE?" x={1104} y={860} de={cr} size={150} rot={2} />}
  </Palco>);
};

// 1 — prancheta: Fermín López finaliza, seta no gol, 1 x 0
const s1 = (f) => {
  const fe = wt(1, 'Fermin') - 3, pl = wt(1, 'placar') - 3, hit = hitDe(f, [fe, pl]);
  const z = lerp(1.0, 1.12, smooth(ramp(f, 0, pl + 12))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.04), lerp(1250, 1000, smooth(ramp(f, 0, pl))) + kick(f, hit) * 10, z, null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    {[[700, 1500], [1500, 1450], [1104, 1700]].map(([x, y], i) => <Pino key={'b' + i} f={f} x={x} y={y} cores={BAR.cores} de={i * 3} s={70} />)}
    {[[820, 700], [1380, 720], [1104, 520]].map(([x, y], i) => <Pino key={'c' + i} f={f} x={x} y={y} cores={CITY.cores} de={4 + i * 3} s={70} />)}
    <Pino f={f} x={1000} y={980} cores={['#ffd640', '#a3133a']} de={fe} rotulo="FL" s={95} />
    <Seta f={f} a={[1000, 900]} b={[1104, 400]} de={fe + 6} duracao={10} />
    {f >= pl && <Explosao f={f} x={1104} y={420} de={pl} r={200} />}
    {f < pl - 2 ? (f >= fe - 2 && <Placa nome="FERMÍN LÓPEZ" cores={BAR.cores} x={1104} y={1250} f={f} de={fe} size={85} rot={-2} />)
      : <TextoPalco f={f} t="1 x 0" x={1104} y={1250} de={pl} size={170} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 2 — telão: 73' -> 1 x 1; atacante do City comemora na frente, jogador do Barça lamenta
const s2 = (f) => {
  const se = wt(2, 'setenta') - 3, ha = wt(2, 'Haaland') - 3, um = wt(2, 'um') - 3, hit = hitDe(f, [se, ha, um]);
  const z = lerp(0.96, 1.08, smooth(ramp(f, 0, um + 10))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.04), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA_BAR} />
    <Atleta f={f} time={CITY} x={1400} y={2080} h={860} seed={9} num="9" flip look={-1} gesto={f >= ha ? 'comemora' : 'punho'}
      expr={f >= ha ? 'sorriso' : 'bravo'} pele="#f0c8a4" cabelo="#e8d27a" />
    <Atleta f={f} time={BAR} x={720} y={2080} h={820} seed={4} num="4" look={1} gesto={f >= um ? 'cabeca' : 'cintura'}
      expr={f >= um ? 'preocupado' : 'desconfiado'} />
    {f < se - 2 ? null
      : f < um - 2 ? <TelaoTexto f={f} de={se} linhas={[["73'", 220]]} y={790} />
        : <TelaoTexto f={f} de={um} linhas={[['1 x 1', 220]]} y={790} cor="#ffd640" />}
  </Palco>);
};

// 3 — estádio ao entardecer: Olmo passa, Raphinha chuta, gol
const s3 = (f) => {
  const ol = wt(3, 'Olmo') - 3, pa = wt(3, 'passe') - 3, ra = wt(3, 'Raphinha') - 3, ma = wt(3, 'marcou') - 3;
  const H = 860, rb = raioBola(H), X = 1000, ch = ra, d = 9;
  const [gx, gy] = golBoca(1450, 1640), bx0 = X + H * 0.13 + 30, by0 = 2010 - rb;
  const hit = hitDe(f, [ol, ch + d]);
  const z = lerp(1.12, 1.0, smooth(ramp(f, 0, ch))) * (1 + 0.12 * pulse(f, ch + d, 10)) * (1 + 0.08 * pulse(f, hit, 8));
  const cx = lerp(1150, 1300, smooth(ramp(f, ch, ch + d)));
  const bxPasse = lerp(500, bx0, smooth(ramp(f, pa, ch - 2))), byPasse = lerp(1900, by0, smooth(ramp(f, pa, ch - 2)));
  return (<Palco cam={[cx, lerp(1520, 1440, smooth(ramp(f, ch, ch + d))) + kick(f, hit, 1.1) * 12, z, null, kick(f, ch + d, 1.1) * 2]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={TORCIDA_BAR} pulo={f >= ma ? 2 : 1} />
    <Gol x={1450} base={1640} estufa={f >= ch + d ? Math.max(0, 1 - (f - ch - d) / 20) : 0} />
    <Goleiro f={f} time={CITY} x={f >= ch + 2 ? 1380 : 1450} base={1640} gesto={f >= ch + 3 ? 'up' : 'cintura'} expr={f >= ch + d ? 'choque' : 'bravo'} />
    <Atleta f={f} time={BAR} x={X} y={2010} h={H} seed={11} num="11" chute={pulse(f, ch - 3, 5)}
      gesto={f >= ch + d + 4 ? 'comemora' : null} expr={f >= ch + d ? 'sorriso' : 'bravo'} look={1} pele="#c98d62" cabelo="#3a2414" />
    {f < ch ? <Bola x={f < pa ? 500 : bxPasse} y={f < pa ? 1900 : byPasse} r={rb} f={f} />
      : f < ch + d + 20 ? <BolaVoo f={f} de={ch} duracao={d} x0={bx0} y0={by0} x1={gx - 40} y1={gy - 20} r0={rb} r1={raioBola(300)} arco={60} /> : null}
    {f < ra - 2 ? (f >= ol - 2 && <Placa nome="DANI OLMO" cores={BAR.cores} x={cx} y={900} f={f} de={ol} size={85} rot={-2} />)
      : f < ma - 2 ? <Placa nome="RAPHINHA" cores={BAR.cores} x={cx} y={900} f={f} de={ra} size={90} rot={2} />
        : <TextoPalco f={f} t="GOL!" x={cx} y={900} de={ma} size={180} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 4 — vestiário do Barcelona em festa: brasileiro comemora, 2 x 1
const s4 = (f) => {
  const br = wt(4, 'brasileiro') - 3, ve = wt(4, 'vence') - 3, dois = wt(4, 'dois') - 3, hit = hitDe(f, [br, dois]);
  const z = lerp(1.08, 1.2, smooth(ramp(f, 0, dois + 10))) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1300 + kick(f, hit, 1.1) * 10, z, null, kick(f, hit, 1.1) * 0.8]} luz="vivo">
    <Vestiario cores={BAR.cores} />
    <Atleta f={f} time={BAR} x={1104} y={1800 - (f >= ve ? Math.abs(Math.sin(f * 0.3)) * 50 : 0)} h={900} seed={11} num="11" look={0}
      gesto={f >= ve ? 'comemora' : 'punho'} expr={f >= ve ? 'sorriso' : 'curioso'} pele="#c98d62" cabelo="#3a2414" />
    <Atleta f={f} time={BAR} x={560} y={1800} h={840} seed={6} num="8" look={1} gesto={f >= dois ? 'comemora' : 'acena'} expr="sorriso" />
    <Atleta f={f} time={BAR} x={1650} y={1800} h={840} seed={7} num="3" flip look={-1} gesto={f >= dois ? 'up' : 'aponta'} expr="sorriso" pele="#e4b48c" />
    {f >= dois && <Confete f={f} de={dois} cores={['#a3133a', '#1d3f8a', '#ffd640', '#ffffff']} />}
    {f < dois - 2 ? (f >= br - 2 && <Placa nome="BARCELONA" cores={BAR.cores} x={1104} y={820} f={f} de={br} size={90} rot={-2} />)
      : <TextoPalco f={f} t="2 x 1" x={1104} y={820} de={dois} size={190} rot={2} cor="#ffd640" />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
