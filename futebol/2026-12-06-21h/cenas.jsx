// ESQUETE Bira (Palmeiras) x Duda (Grêmio) — depois da final da Copa do Brasil (06/12/2026 21h). BASTIDORES ep.19 só no registro interno.
import React from 'react';
import {Palco, Pessoa, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Gol, Goleiro, golBoca, Atleta, BolaVoo, Sala,
  Trofeu, Foco, Confete, Bandeira, Rua, BIRA, DUDA, wt, boca, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const GRE = time('GRÊMIO');
const PAL = time('PALMEIRAS');
const BIRA_P = {...BIRA, camisa: PAL.cores, faixa: PAL.faixa};
const DUDA_P = {...DUDA, camisa: GRE.cores, faixa: GRE.faixa};
const TORCIDA = ['#1b6b3a', '#1e6fbf', '#ffffff', '#111111'];
const VERDE = ['#1b6b3a', '#ffffff', '#ffd640'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa: close do Bira rindo -> estádio à noite, Bira provoca e Duda emburrado (placa BIRA -> 6º?)
const s0 = (f) => {
  const b = boca(0, f);
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="noite" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA} /></Palco>
    <Close f={f} {...BIRA} roupa={PAL.cores[0]} expr={f < 12 ? 'desconfiado' : 'sorriso'} look={f < 18 ? 0.5 : -0.3} boca={b} s={0.92} />
    <Texto f={f} linhas={['CADÊ O *6º* TÍTULO,', 'DUDA?']} y={400} size={116} stagger={0} />
  </>);
  const sx = wt(0, 'sexto') - 3, br = wt(0, 'Brasilia') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, sx, br]);
  const z = lerp(1.25, 1.05, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, br, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1440 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="noite">
    <Estadio f={f} luz="noite" torcida={TORCIDA} />
    <Confete f={f} de={CAPA} x={1104} y={400} n={60} cores={VERDE} />
    <Pessoa f={f} x={850} y={2050} h={880} {...BIRA_P} look={1} boca={b}
      gesto={f >= br ? 'aponta' : f >= sx ? 'comemora' : 'acena'} expr={f >= sx ? 'sorriso' : 'desconfiado'} />
    <Pessoa f={f} x={1380} y={2050} h={880} {...DUDA_P} flip look={-1}
      gesto={f >= br ? 'cintura' : 'cabeca'} expr={f >= br ? 'bravo' : f >= sx ? 'preocupado' : 'curioso'} />
    {f < br - 2 ? <Placa nome="BIRA" cores={PAL.cores} x={850} y={860} f={f} de={CAPA} size={100} rot={-3} />
      : <TextoPalco f={f} t="BRASÍLIA?" x={1104} y={860} de={br} size={150} rot={3} cor="#ffd640" />}
  </Palco>);
};

// 1 — telão: Duda (placa DUDA) mostra o 1 x 2 e o gol do Wallace
const s1 = (f) => {
  const b = boca(1, f), dz = wt(1, 'dois') - 3, wa = wt(1, 'Wallace') - 3, cb = wt(1, 'cabeca') - 3, hit = hitDe(f, [dz, wa, cb]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, cb, 8));
  return (<Palco cam={[1104 + 22 * Math.sin(f * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA} />
    {f >= dz - 2 && f < wa - 2 && <TelaoTexto f={f} de={dz} linhas={[['1 x 2', 170]]} y={800} />}
    {f >= wa - 2 && <TelaoTexto f={f} de={wa} linhas={[['WALLACE', 140]]} y={800} cor="#6fb6ff" />}
    <Pessoa f={f} x={840} y={2060} h={890} {...DUDA_P} look={1} boca={b}
      gesto={f >= cb ? 'punho' : f >= wa ? 'aponta' : 'ombros'} expr={f >= cb ? 'sorriso' : f >= wa ? 'curioso' : 'bravo'} />
    <Pessoa f={f} x={1380} y={2060} h={880} {...BIRA_P} flip look={-1}
      gesto={f >= cb ? 'ombros' : 'cintura'} expr={f >= cb ? 'desconfiado' : 'sorriso'} />
    {f < dz - 2 && <Placa nome="DUDA" cores={GRE.cores} x={840} y={860} f={f} de={0} size={100} rot={2} />}
  </Palco>);
};

// 2 — gramado de dia: pênalti do Flaco López (placa), depois ARIAS, depois PENTA! com confete; Bira comemora
const s2 = (f) => {
  const b = boca(2, f), fl = wt(2, 'Flaco') - 3, pe = wt(2, 'penalti') - 3, ar = wt(2, 'Arias') - 3, pt = wt(2, 'penta') - 3;
  const hit = hitDe(f, [pe + 8, ar, pt]);
  const [gx, gy] = golBoca(1104, 1560, 0.8);
  const z = lerp(1.18, 1.03, smooth(ramp(f, 0, 40))) * (1 + 0.0012 * f) * (1 + 0.12 * pulse(f, pt, 8));
  return (<Palco cam={[1104 + 18 * Math.sin(f * 0.06), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={TORCIDA} />
    <Gol x={1104} base={1560} s={0.8} estufa={pulse(f, pe + 8, 10)} />
    <Goleiro f={f} time={GRE} x={f >= pe ? 1020 : 1104} base={1570} s={0.8} gesto={f >= pe + 6 ? 'cabeca' : 'cintura'} expr={f >= pe + 6 ? 'preocupado' : 'bravo'} />
    {f >= pe - 1 && f < pe + 10 && <BolaVoo f={f} de={pe} duracao={9} x0={820} y0={1990} x1={gx + 90} y1={gy} r0={44} r1={18} arco={60} />}
    <Atleta f={f} time={PAL} num="9" x={720} y={2030} h={860} look={1} chute={pulse(f, pe, 5)}
      gesto={f >= pe + 8 ? 'comemora' : 'cintura'} expr={f >= pe + 8 ? 'sorriso' : 'bravo'} />
    <Pessoa f={f} x={1480} y={2060} h={860} {...BIRA_P} flip look={-1} boca={b}
      gesto={f >= pt ? 'comemora' : f >= ar ? 'punho' : 'aponta'} expr={f >= ar ? 'sorriso' : 'curioso'} />
    {f >= fl - 2 && f < ar - 2 && <Placa nome="FLACO LÓPEZ" cores={PAL.cores} x={1104} y={860} f={f} de={fl} size={90} rot={-2} />}
    {f >= ar - 2 && f < pt - 2 && <Placa nome="ARIAS" cores={PAL.cores} x={1104} y={860} f={f} de={ar} size={100} rot={2} />}
    {f >= pt - 2 && <TextoPalco f={f} t="PENTA!" x={1104} y={860} de={pt} size={190} rot={-3} cor="#ffd640" />}
    {f >= pt && <Confete f={f} de={pt} x={1104} y={500} n={90} cores={VERDE} />}
  </Palco>);
};

// 3 — sala: Duda rebate (GRÊMIO TAMBÉM TEM 5 -> 5 x 5), Bira em choque
const s3 = (f) => {
  const b = boca(3, f), ci = wt(3, 'cinco') - 3, em = wt(3, 'empatou') - 3, hit = hitDe(f, [ci, em]);
  const z = lerp(1.15, 1.02, smooth(ramp(f, 0, 50))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, ci, 8));
  const cx = lerp(1180, 1050, smooth(ramp(f, 0, 90)));
  return (<Palco cam={[cx + 15 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="tarde">
    <Sala f={f} luz="noite" />
    {f >= ci - 2 && f < em - 2 && <Placa nome="GRÊMIO: 5 TÍTULOS" cores={GRE.cores} x={1104} y={860} f={f} de={ci} size={80} rot={-2} />}
    {f >= em - 2 && <TextoPalco f={f} t="5 x 5" x={1104} y={860} de={em} size={190} rot={2} cor="#ffd640" />}
    <Pessoa f={f} x={1370} y={1860} h={860} {...DUDA_P} flip look={-1} boca={b}
      gesto={f >= em ? 'cintura' : f >= ci ? 'aponta' : 'ombros'} expr={f >= em ? 'sorriso' : f >= ci ? 'desconfiado' : 'curioso'} />
    <Pessoa f={f} x={850} y={1860} h={880} {...BIRA_P} look={1}
      gesto={f >= em ? 'cabeca' : 'segura'} expr={f >= em ? 'choque' : f >= ci ? 'curioso' : 'sorriso'} />
  </Palco>);
};

// 4 — rua com bandeiras, taça genérica no meio: A TAÇA É NOSSA -> FOI JUSTO?
const s4 = (f) => {
  const b = boca(4, f), co = wt(4, 'conta') - 3, ta = wt(4, 'taca') - 3, ju = wt(4, 'justo') - 3, hit = hitDe(f, [co, ta, ju]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, ju, 8));
  return (<Palco cam={[1104 + 15 * Math.sin(f * 0.05), 1440 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Rua f={f} luz="noite" scroll={f * 1.5} />
    <Bandeira f={f} x={520} y={1500} cores={PAL.cores} s={0.8} seed={1} />
    <Bandeira f={f} x={1690} y={1500} cores={GRE.cores} s={0.8} seed={2} />
    {f >= ta - 2 && <Foco x={1104} y={1450} r={300} k={0.35} />}
    {f >= ta - 2 && <Trofeu x={1104} y={1700} h={lerp(200, 380, easeOut(ramp(f, ta, ta + 10)))} />}
    <Pessoa f={f} x={800} y={1980} h={880} {...BIRA_P} look={1} boca={b}
      gesto={f >= ju ? 'aponta' : f >= ta ? 'comemora' : 'ombros'} expr={f >= ju ? 'desconfiado' : f >= ta ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1410} y={1980} h={880} {...DUDA_P} flip look={-1}
      gesto={f >= ju ? 'cintura' : f >= ta ? 'cabeca' : 'punho'} expr={f >= ju ? 'bravo' : f >= ta ? 'preocupado' : 'sorriso'} />
    {f < ju - 2 ? (f >= ta - 2 && <Placa nome="A TAÇA É NOSSA" cores={PAL.cores} x={1104} y={860} f={f} de={ta} size={84} rot={2} />)
      : <TextoPalco f={f} t="FOI JUSTO?" x={1104} y={860} de={ju} size={118} rot={-3} cor="#ffd640" />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
