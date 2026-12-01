// BASTIDORES EP. 11 — Pedro artilheiro sozinho? (01/12/2026 19h). f = quadro local da cena (30 fps).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, Selo, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Gol, golBoca, Goleiro, Bola, BolaVoo,
  Coletiva, Mesa, Vestiario, ContaBg, Foco, Confete, Explosao,
  wt, time, raioBola, lerp, ramp, smooth, easeOut, pop, pulse, kick, INK} from '../kit';

const FLA = time('FLAMENGO'), CAP = {cores: ['#d4282c', '#111111', '#111111'], faixa: null}, CHA = time('CHAPECOENSE');
const TORC_FLA = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#c8102e', calca: '#111111'};
const TORCIDA_MIX = ['#c8102e', '#111111', '#ffffff', '#1a7a3c'];
const PEDRO = {pele: '#c98d62', cabelo: '#151010'};
const VIV = {pele: '#a8714e', cabelo: '#151010'};
const CSKA = ['#c8102e', '#1b2f6b', '#ffffff'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor rubro-negro) + telão: SOZINHO?
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA_MIX} /></Palco>
    <Close f={f} {...TORC_FLA} expr="curioso" look={0} s={0.92} />
    <Selo f={f} t="BASTIDORES · EP. 11" y={300} size={64} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['PEDRO ARTILHEIRO', '*SOZINHO*?']} y={430} size={112} stagger={0} />
  </>);
  const so = wt(0, 'sozinho') - 3, ol = wt(0, 'isso') - 3, g = f - CAPA;
  const z = lerp(1.3, 1.1, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, ol, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(g * 0.05), 1360 + kick(f, ol) * 10, z, null, kick(f, ol) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA_MIX} />
    <Atleta f={f} time={FLA} x={1104} y={2080} h={980} seed={3} num="9" look={f >= ol ? 0 : -1} gesto={f >= ol ? 'aponta' : 'comemora'}
      expr={f >= ol ? 'desconfiado' : 'sorriso'} {...PEDRO} />
    <TelaoTexto f={f} de={CAPA} linhas={[['SOZINHO?', 170]]} y={760} />
  </Palco>);
};

// 1 — conta: Pedro x Viveros, 21 gols
const s1 = (f) => {
  const pe = wt(1, 'Pedro') - 3, vi = wt(1, 'Viveros') - 3, um = wt(1, 'um') - 3, hit = hitDe(f, [vi, um]);
  const z = lerp(1.08, 0.96, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, um, 8));
  return (<Palco cam={[1104 - 25 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <ContaBg />
    <Atleta f={f} time={FLA} x={760} y={1800} h={800} seed={3} num="9" look={1} gesto={f >= um ? 'punho' : f >= pe ? 'aponta' : 'cintura'}
      expr={f >= um ? 'sorriso' : 'curioso'} {...PEDRO} />
    <Atleta f={f} time={CAP} x={1450} y={1800} h={800} seed={8} num="9" flip look={-1} gesto={f >= um ? 'cintura' : f >= vi ? 'aponta' : 'ombros'}
      expr={f >= um ? 'desconfiado' : 'neutro'} {...VIV} />
    {f < vi - 2 ? (f >= pe - 2 && <Placa nome="PEDRO" cores={FLA.cores} x={1104} y={860} f={f} de={pe} size={100} rot={-2} />)
      : f < um - 2 ? <Placa nome="VIVEROS" cores={CAP.cores} x={1104} y={860} f={f} de={vi} size={100} rot={2} />
        : <TextoPalco f={f} t="21 x 21" x={1104} y={880} de={um} size={180} rot={-3} />}
  </Palco>);
};

// 2 — coletiva: Viveros de saída para o CSKA
const s2 = (f) => {
  const sa = wt(2, 'saida') - 3, ru = wt(2, 'Russia') - 3, hit = hitDe(f, [sa, ru]);
  const z = lerp(1.22, 1.1, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1200 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={[CSKA[0], CSKA[1]]} />
    <Atleta f={f} time={CAP} x={1104} y={1800} h={900} seed={8} num="9" look={f >= ru ? 0 : 0.5} gesto={f >= sa ? 'acena' : 'cintura'}
      expr={f >= ru ? 'sorriso' : 'curioso'} {...VIV} sombra={false} />
    <Mesa y={1700} />
    {f < ru - 2 ? (f >= sa - 2 && <TextoPalco f={f} t="DE SAÍDA" x={1104} y={780} de={sa} size={140} rot={-2} />)
      : <Placa nome="CSKA · RÚSSIA" cores={CSKA} x={1104} y={780} f={f} de={ru} size={92} rot={2} />}
  </Palco>);
};

// 3 — vestiário do Athletico: fora da última rodada
const s3 = (f) => {
  const de = wt(3, 'decidiu') - 3, ro = wt(3, 'rodada') - 3, hit = hitDe(f, [de, ro]);
  const z = lerp(1.0, 1.15, smooth(ramp(f, 0, ro))) * (1 + 0.0012 * f) * (1 + 0.12 * pulse(f, ro, 8));
  return (<Palco cam={[1104 - 30 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={CAP.cores} />
    <Atleta f={f} time={CAP} x={1104} y={1800} h={880} seed={8} num="9" look={f >= ro ? 0 : -0.5} gesto={f >= ro ? 'cabeca' : 'ombros'}
      expr={f >= ro ? 'choque' : 'preocupado'} {...VIV} />
    {f < ro - 2 ? (f >= de - 2 && <Placa nome="ATHLETICO" cores={CAP.cores} x={1104} y={820} f={f} de={de} size={100} rot={-2} />)
      : <TextoPalco f={f} t="FORA DA 38ª" x={1104} y={820} de={ro} size={105} rot={2} />}
  </Palco>);
};

// 4 — gol do Pedro (o que pode acontecer): contra a Chapecoense
const s4 = (f) => {
  const ch = wt(4, 'Chapecoense') - 3, ar = wt(4, 'artilharia') - 9, re = ar + 8, pe = wt(4, 'Pedro') - 3, H = 860, X = 820;
  const rb = raioBola(H), [gx, gy] = golBoca(1560, 1660), bx0 = X + H * 0.13 + 30, by0 = 2010 - rb;
  const z = lerp(1.05, 1.2, smooth(ramp(f, 0, ar))) * (1 + 0.0012 * f) * (1 + 0.12 * pulse(f, re, 10));
  const cx = f >= ar ? lerp(1104, 1280, smooth(ramp(f, ar, re))) : 1104;
  return (<Palco cam={[cx, 1420 + kick(f, re) * 10, z, null, kick(f, re)]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA_MIX} />
    <Gol x={1560} base={1660} estufa={ramp(f, re, re + 6)} />
    <Goleiro f={f} time={CHA} x={1540} base={1660} gesto={f >= ar + 4 ? 'up' : 'cintura'} expr={f >= re ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={FLA} x={X} y={2010} h={H} seed={3} num="9" chute={pulse(f, ar - 3, 5)} gesto={f >= re + 6 ? 'comemora' : null}
      expr={f >= re + 4 ? 'sorriso' : 'bravo'} look={1} {...PEDRO} />
    {f < ar ? <Bola x={bx0} y={by0} r={rb} f={f} /> : f < re + 30 ? <BolaVoo f={f} de={ar} duracao={8} x0={bx0} y0={by0} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={90} /> : null}
    {f < re - 2 ? (f >= ch - 2 && <Placa nome="CHAPECOENSE" cores={CHA.cores} x={1104} y={860} f={f} de={ch} size={92} rot={-2} />)
      : <><Explosao f={f} x={cx} y={950} de={re} r={200} /><TextoPalco f={f} t="22 GOLS" x={cx} y={950} de={re} size={170} rot={-3} /></>}
    <Confete f={f} x={1104} y={500} de={re + 2} n={70} larg={1300} seed="s4" />
  </Palco>);
};

// 5 — telão sob o holofote: 1ª artilharia do Brasileirão
const s5 = (f) => {
  const pr = wt(5, 'primeira') - 3, ca = wt(5, 'carreira') - 3, hit = hitDe(f, [pr, ca]);
  const z = lerp(1.0, 1.18, smooth(ramp(f, 0, ca + 10))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, pr, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.04), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA_MIX} />
    <Foco x={1104} y={1600} r={650} k={0.5 * ramp(f, pr, pr + 8)} />
    <Atleta f={f} time={FLA} x={1104} y={2080} h={980} seed={3} num="9" look={0} gesto={f >= pr ? 'up' : 'maos_peito'}
      expr={f >= pr ? 'sorriso' : 'curioso'} {...PEDRO} />
    {f >= pr - 2 && <TelaoTexto f={f} de={pr} linhas={[['1ª VEZ', 200]]} y={760} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
