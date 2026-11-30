// BASTIDORES EP. 7 — Renato Gaúcho detona o VAR após Corinthians 3 x 1 Grêmio (30/11/2026 08h30). f = quadro local da cena (30 fps).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, Selo, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Gol, golBoca, Goleiro, Bola, BolaVoo,
  Coletiva, Mesa, Rua, Bandeira, Foco, Confete, Explosao, LinhasVel,
  wt, boca, time, raioBola, lerp, ramp, smooth, easeOut, pulse, kick, GENTE} from '../kit';

const GRE = time('GRÊMIO'), COR = time('CORINTHIANS'), MIR = time('MIRASSOL');
const AZUL = '#1e6fbf';
const TORC_GRE = {pele: '#e4b48c', cabelo: '#3a2414', penteado: 'curto', roupa: AZUL, calca: '#111111'};
const TEC = {pele: '#e0b08a', cabelo: '#d9d4cc', penteado: 'curto', roupa: '#1a2a44', calca: '#1a2a44'};
const JUIZ = {pele: '#c98d62', cabelo: '#151010', penteado: 'careca', roupa: '#f2d23a', calca: '#111111'};
const TORCIDA = [AZUL, '#111111', '#ffffff'];
const TORC = GENTE.map((g, i) => ({...g, roupa: [AZUL, '#111111', '#ffffff', AZUL, '#3a8fe0'][i]}));
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor) + coletiva do Renato
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="noite" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA} /></Palco>
    <Close f={f} {...TORC_GRE} expr="choque" look={0} s={0.92} />
    <Selo f={f} t="BASTIDORES · EP. 7" y={300} size={64} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['FOI *MÃO* DO', 'YURI ALBERTO?']} y={430} size={112} stagger={0} />
  </>);
  const re = wt(0, 'Renato') - 3, si = wt(0, 'sim') - 3, g = f - CAPA, hit = hitDe(f, [re, si]);
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1330 + kick(f, hit) * 8, lerp(1.3, 1.12, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, si, 8)), null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={[AZUL, '#ffffff']} />
    <Pessoa f={f} x={1104} y={1800} h={900} seed={11} {...TEC} expr={f >= si ? 'bravo' : 'desconfiado'} look={f < si ? -0.5 : 0.3}
      gesto={f >= si ? 'aponta' : 'ombros'} boca={boca(0, f, 'Renato', 'sim')} sombra={false} />
    <Mesa y={1700} />
    {f >= re - 2 && <Placa nome="RENATO GAÚCHO" cores={GRE.cores} x={1104} y={820} f={f} de={re} size={88} rot={-2} />}
  </Palco>);
};

// 1 — o lance: bola no braço do 9 do Corinthians e gol
const s1 = (f) => {
  const pr = wt(1, 'primeiro') - 3, re = pr + 8, br = wt(1, 'braco') - 3, H = 860, X = 860;
  const rb = raioBola(H), [gx, gy] = golBoca(1560, 1660);
  const z = lerp(1.05, 1.18, smooth(ramp(f, 0, pr))) * (1 + 0.0012 * f) * (1 + 0.12 * pulse(f, hitDe(f, [re, br]), 9));
  const replay = f >= br - 2;
  const cx = replay ? 1060 : f >= pr ? lerp(1104, 1300, smooth(ramp(f, pr, re))) : 1104;
  const zz = replay ? 1.28 * (1 + 0.002 * (f - br)) : z;
  const bx0 = X + H * 0.13 + 30, by0 = 2010 - rb;
  return (<Palco cam={[cx, (replay ? 1500 : 1420) + kick(f, hitDe(f, [re, br])) * 10, zz, null, kick(f, br) * 0.8]} luz={replay ? 'frio' : 'dusk'}>
    <Estadio f={f} luz="noite" torcida={['#ffffff', '#111111']} />
    <Gol x={1560} base={1660} estufa={replay ? 0 : ramp(f, re, re + 6)} />
    <Goleiro f={f} time={GRE} x={1540} base={1660} gesto={f >= pr ? 'up' : 'cintura'} expr={f >= re ? 'choque' : 'preocupado'} />
    <LinhasVel f={f} x={X} y={2010} h={H} dir={-1} />
    <Atleta f={f} time={COR} x={X} y={2010} h={H} seed={9} num="9" chute={replay ? 0 : pulse(f, pr - 3, 5)}
      braco_d={replay ? -0.4 : undefined} gesto={replay ? null : f >= re + 6 ? 'up' : null}
      expr={f >= re + 4 ? 'sorriso' : 'bravo'} look={1} pele="#8a5a3c" cabelo="#151010" />
    {replay ? <Bola x={X + 150} y={2010 - H * 0.55} r={rb} f={0} />
      : f < pr ? <Bola x={bx0} y={by0} r={rb} f={f} />
        : <BolaVoo f={f} de={pr} duracao={8} x0={bx0} y0={by0} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={90} />}
    {replay && <Foco x={X + 120} y={2010 - H * 0.55} r={260} k={0.7} />}
    {!replay && f >= re && <Explosao f={f} x={1300} y={1000} de={re} r={180} />}
    {f < br - 2 ? <TextoPalco f={f} t="8 MIN" x={1104} y={900} de={re} size={150} rot={-2} />
      : <TextoPalco f={f} t="NO BRAÇO?" x={1060} y={1120} de={br} size={100} rot={2} />}
  </Palco>);
};

// 2 — por que o VAR não chamou? Jogadores do Grêmio cercam o árbitro
const s2 = (f) => {
  const va = wt(2, 'VAR') - 3, ar = wt(2, 'arbitro') - 3, hit = hitDe(f, [va, ar]);
  const z = lerp(1.35, 1.15, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 - 30 * Math.sin(f * 0.05), 1500 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="noite">
    <Estadio f={f} luz="noite" torcida={['#ffffff', '#111111']} />
    <Atleta f={f} time={GRE} x={700} y={2040} h={840} seed={4} num="4" look={1} gesto={f >= va ? 'aponta' : 'ombros'}
      expr={f >= ar ? 'bravo' : 'desconfiado'} pele="#e4b48c" cabelo="#3a2414" />
    <Pessoa f={f} x={1104} y={2000} h={820} seed={12} {...JUIZ} expr={f >= ar ? 'preocupado' : 'neutro'} look={f >= va ? -0.6 : 0.6}
      gesto={f >= ar ? 'ombros' : 'cintura'} />
    <Atleta f={f} time={GRE} x={1500} y={2040} h={840} seed={6} num="8" flip look={-1} gesto={f >= ar ? 'cabeca' : 'punho'}
      expr={f >= ar ? 'choque' : 'bravo'} pele="#8a5a3c" cabelo="#151010" />
    {f < ar - 2 ? <TextoPalco f={f} t="E O VAR?" x={1104} y={1050} de={va} size={130} rot={-3} />
      : <TextoPalco f={f} t="NÃO CHAMOU" x={1104} y={1050} de={ar} size={96} rot={2} />}
  </Palco>);
};

// 3 — telão: 3 x 1 e 18º
const s3 = (f) => {
  const pe = wt(3, 'perdeu') - 3, um = wt(3, 'um') - 3, oi = wt(3, 'oitavo') - 3, hit = hitDe(f, [um, oi]);
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 8, 1.0 * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA} />
    <Atleta f={f} time={GRE} x={820} y={2080} h={820} seed={3} num="10" look={1} gesto={f >= oi ? 'cabeca' : f >= pe ? 'maos_peito' : 'cintura'}
      expr={f >= oi ? 'medo' : 'preocupado'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={GRE} x={1400} y={2080} h={820} seed={8} num="7" flip look={-1} gesto={f >= um ? 'ombros' : 'cintura'}
      expr={f >= oi ? 'choque' : 'preocupado'} pele="#c98d62" cabelo="#151010" />
    {f < um - 2 ? <TelaoTexto f={f} de={0} linhas={[['FIM DE JOGO', 140]]} y={760} />
      : f < oi - 2 ? <TelaoTexto f={f} de={um} linhas={[['3 x 1', 240]]} y={720} />
      : <TelaoTexto f={f} de={oi} linhas={[['GRÊMIO 18º', 125]]} y={760} />}
  </Palco>);
};

// 4 — coletiva de perto: garante a 1ª divisão
const s4 = (f) => {
  const ga = wt(4, 'garantiu') - 3, di = wt(4, 'divisao') - 3, hit = hitDe(f, [ga, di]);
  const z = lerp(1.75, 1.6, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<>
    <Palco cam={[1104, 1200 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
      <Coletiva cores={[AZUL, '#ffffff']} />
      <Pessoa f={f} x={1104} y={1800} h={900} seed={11} {...TEC} expr={f >= di ? 'sorriso' : f >= ga ? 'bravo' : 'curioso'} look={f < ga ? 0.4 : 0}
        gesto={f >= di ? 'punho' : f >= ga ? 'maos_peito' : 'cintura'} boca={boca(4, f)} sombra={false} />
      <Mesa y={1700} />
    </Palco>
    {f >= di - 2 && <Texto f={f} linhas={['VAI FICAR NA', '*1ª DIVISÃO*']} y={300} size={118} de={di} />}
  </>);
};

// 5 — rua azul a caminho da Arena: 50 mil x Mirassol
const s5 = (f) => {
  const mi = wt(5, 'mil') - 4, ms = wt(5, 'Mirassol') - 3, hit = hitDe(f, [mi, ms]);
  const z = lerp(1.5, 1.22, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104, 1300 + kick(f, hit) * 10, z, z * 0.8, kick(f, hit)]} luz="noite_fab">
    <Rua luz="noite" f={f} scroll={f * 5} />
    <Bandeira f={f} x={320} y={880} cores={[AZUL, '#111111', '#ffffff']} seed={3} />
    <Bandeira f={f} x={1700} y={920} cores={[AZUL, '#111111', '#ffffff']} seed={4} s={0.9} />
    {[300, 680, 1500, 1900].map((x, i) => (
      <Pessoa key={i} f={f} x={x} y={1790 - (f >= mi ? Math.abs(Math.sin(f * 0.3 + i * 1.3)) * 50 : 0)} h={880} seed={30 + i} {...TORC[i % 5]}
        expr={f >= mi ? 'sorriso' : 'curioso'} look={i < 2 ? 0.5 : -0.5} gesto={f >= mi ? (i % 2 ? 'acena' : 'comemora') : 'cintura'}
        walk={f < mi ? 0.6 : undefined} boca={f >= mi ? 0.5 + 0.5 * Math.abs(Math.sin(f * 0.4 + i)) : 0} />))}
    <Pessoa f={f} x={1104} y={1850 - (f >= mi ? Math.abs(Math.sin(f * 0.33)) * 60 : 0)} h={960} seed={4} {...TORC_GRE} expr={f >= mi ? 'sorriso' : 'curioso'}
      gesto={f >= mi ? 'comemora' : 'aponta'} look={0} boca={f >= mi ? 0.75 : 0} />
    {f >= mi && <Confete f={f} x={1104} y={600} de={mi} n={80} larg={1400} seed="s5" />}
    {f < ms - 2 ? (f >= mi - 2 && <TextoPalco f={f} t="50 MIL" x={1104} y={840} de={mi} size={180} rot={-3} />)
      : <Placa nome="x MIRASSOL" cores={MIR.cores} x={1104} y={820} f={f} de={ms} size={96} rot={2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
