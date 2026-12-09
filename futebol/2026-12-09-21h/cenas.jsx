// ESQUETE Bira (Palmeiras) x Duda (Grêmio) — com o resultado: Palmeiras 2x1 Toluca em Doha (09/12/2026 21h). BASTIDORES ep.23 só no registro interno.
import React from 'react';
import {Palco, Pessoa, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta, Sala, Calendario,
  Bandeira, Vestiario, Trofeu, Foco, Confete, BIRA, DUDA, wt, boca, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const GRE = time('GRÊMIO');
const PAL = time('PALMEIRAS');
const TOL = time('TOLUCA');
const SUN = time('SUNDOWNS');
const PSG = time('PSG');
const BIRA_P = {...BIRA, camisa: PAL.cores, faixa: PAL.faixa};
const DUDA_P = {...DUDA, camisa: GRE.cores, faixa: GRE.faixa};
const TORCIDA = ['#1b6b3a', '#ffffff', '#d0102b', '#1b6b3a'];
const VERDE = ['#1b6b3a', '#ffffff', '#ffd640'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa: close do Duda -> telão com o placar; Duda provoca, Bira orgulhoso
const s0 = (f) => {
  const b = boca(0, f);
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA} /></Palco>
    <Close f={f} {...DUDA} roupa={GRE.cores[0]} expr={f < 12 ? 'curioso' : 'desconfiado'} look={f < 18 ? 0.5 : -0.3} boca={b} s={0.92} />
    <Texto f={f} linhas={['2 A 1 SÓ NO', '*FINZINHO*?']} y={400} size={130} stagger={0} />
  </>);
  const di = wt(0, 'dois') - 3, fz = wt(0, 'finzinho') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, di, fz]);
  const z = lerp(1.25, 1.05, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, fz, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA} />
    {f < fz - 2 ? <TelaoTexto f={f} de={CAPA} linhas={[['PAL 2 x 1 TOL', 140]]} y={800} cor="#ffd640" />
      : <TelaoTexto f={f} de={fz} linhas={[['NO FINZINHO!', 130]]} y={800} cor="#ffffff" />}
    <Pessoa f={f} x={780} y={2060} h={880} {...DUDA_P} look={1} boca={b}
      gesto={f >= fz ? 'aponta' : 'cintura'} expr={f >= fz ? 'sorriso' : 'desconfiado'} />
    <Pessoa f={f} x={1420} y={2060} h={880} {...BIRA_P} flip look={-1}
      gesto={f >= fz ? 'ombros' : 'punho'} expr={f >= fz ? 'curioso' : 'sorriso'} />
    {f < fz - 2 && <Placa nome="DUDA" cores={GRE.cores} x={780} y={1080} f={f} de={CAPA} size={90} rot={-3} />}
  </Palco>);
};

// 1 — prancheta: Flaco abre; Andreas lança, Sosa decide; Bira explica (placa BIRA)
const s1 = (f) => {
  const b = boca(1, f), fl = wt(1, 'Flaco') - 3, so = wt(1, 'Sosa') - 3, an = wt(1, 'Andreas') - 3, hit = hitDe(f, [fl, so, an]);
  const z = lerp(1.08, 0.98, smooth(ramp(f, 0, 50))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, so, 8));
  const AN = [760, 1250], SO = [1350, 1000], G = [1104, 780];
  return (<Palco cam={[1104 + 15 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Prancheta />
    {[[1000, 1150], AN, SO].map(([x, y], i) => <Pino key={i} f={f} x={x} y={y} cores={PAL.cores} de={i * 3} s={90} />)}
    {[[900, 980], [1250, 1120], [1500, 900]].map(([x, y], i) => <Pino key={'t' + i} f={f} x={x} y={y} cores={TOL.cores} de={4 + i * 2} s={75} />)}
    <Foco x={f >= so ? SO[0] : AN[0]} y={f >= so ? SO[1] : AN[1]} r={220} k={0.3} />
    <Seta f={f} a={AN} b={SO} de={so} duracao={8} />
    <Seta f={f} a={SO} b={G} de={so + 6} duracao={8} cor="#ffffff" />
    <Pessoa f={f} x={790} y={2080} h={820} {...BIRA_P} look={1} boca={b}
      gesto={f >= an ? 'comemora' : f >= so ? 'aponta' : 'maos_peito'} expr={f >= so ? 'sorriso' : 'neutro'} />
    <Pessoa f={f} x={1420} y={2080} h={810} {...DUDA_P} flip look={-1}
      gesto={f >= so ? 'cabeca' : 'cintura'} expr={f >= so ? 'preocupado' : 'desconfiado'} />
    {f < fl - 2 ? <Placa nome="BIRA" cores={PAL.cores} x={1104} y={620} f={f} de={0} size={90} rot={2} />
      : f < so - 2 ? <Placa nome="FLACO ABRIU" cores={PAL.cores} x={1104} y={620} f={f} de={fl} size={80} rot={-2} />
      : f < an - 2 ? <Placa nome="SOSA NO FIM!" cores={PAL.cores} x={1104} y={620} f={f} de={so} size={84} rot={2} />
      : <Placa nome="PASSE DO ANDREAS" cores={PAL.cores} x={1104} y={620} f={f} de={an} size={70} rot={-2} />}
  </Palco>);
};

// 2 — sala: calendário 12 DEZ na parede, Duda balança bandeira amarela e verde (cores do Sundowns)
const s2 = (f) => {
  const b = boca(2, f), sd = wt(2, 'Sundowns') - 3, su = wt(2, 'sul-africanos') - 3, hit = hitDe(f, [sd, su]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, su, 8));
  return (<Palco cam={[1104 + 22 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="dia">
    <Sala luz="dia" f={f} />
    <Calendario x={1104} y={1020} dia="12" mes="DEZ" s={lerp(0.7, 0.85, easeOut(ramp(f, 0, 10)))} />
    {f >= su - 2 && <Bandeira f={f} x={560} y={1000} cores={SUN.cores} s={0.9} seed={3} mastro={700} />}
    <Pessoa f={f} x={760} y={1800} h={900} {...DUDA_P} look={1} boca={b}
      gesto={f >= su ? 'up' : f >= sd ? 'aponta' : 'cintura'} expr={f >= su ? 'sorriso' : f >= sd ? 'desconfiado' : 'curioso'} />
    <Pessoa f={f} x={1450} y={1800} h={880} {...BIRA_P} flip look={-1}
      gesto={f >= su ? 'ombros' : 'cintura'} expr={f >= su ? 'choque' : 'curioso'} />
    {f < su - 2 ? (f >= sd - 2 && <Placa nome="SUNDOWNS" cores={SUN.cores} x={1104} y={720} f={f} de={sd} size={90} rot={-2} />)
      : <TextoPalco f={f} t="VAI SECAR!" x={1104} y={720} de={su} size={130} rot={3} cor="#ffd640" />}
  </Palco>);
};

// 3 — estádio à noite, taça genérica no foco: SUNDOWNS -> FINAL x PSG; Bira de punho
const s3 = (f) => {
  const b = boca(3, f), se = wt(3, 'secar') - 3, fi = wt(3, 'final') - 3, ps = wt(3, 'PSG') - 3, hit = hitDe(f, [se, fi, ps]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, fi, 8));
  return (<Palco cam={[1104 + 15 * Math.sin(f * 0.05), 1440 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="noite">
    <Estadio f={f} luz="noite" torcida={TORCIDA} />
    <Foco x={1104} y={1450} r={300} k={0.35} />
    <Trofeu x={1104} y={1720} h={lerp(240, 340, easeOut(ramp(f, 0, 14)))} />
    {f >= fi && <Confete f={f} de={fi} x={1104} y={420} n={40} cores={VERDE} />}
    <Pessoa f={f} x={800} y={2060} h={890} {...BIRA_P} look={1} boca={b}
      gesto={f >= fi ? 'punho' : f >= se ? 'aponta' : 'cintura'} expr={f >= fi ? 'sorriso' : f >= se ? 'desconfiado' : 'curioso'} />
    <Pessoa f={f} x={1410} y={2060} h={880} {...DUDA_P} flip look={-1}
      gesto={f >= ps ? 'cabeca' : 'ombros'} expr={f >= ps ? 'choque' : 'curioso'} />
    {f < fi - 2 ? (f >= se - 2 && <TextoPalco f={f} t="PODE SECAR!" x={1104} y={900} de={se} size={120} rot={-2} cor="#ffffff" />)
      : f < ps - 2 ? <TextoPalco f={f} t="FINAL" x={1104} y={900} de={fi} size={170} rot={2} cor="#ffd640" />
      : <Placa nome="PSG" cores={PSG.cores} x={1104} y={900} f={f} de={ps} size={120} rot={-2} />}
  </Palco>);
};

// 4 — vestiário: Duda pergunta, Bira pensa
const s4 = (f) => {
  const b = boca(4, f), pa = wt(4, 'Palmeiras') - 3, ps = wt(4, 'PSG') - 3, hit = hitDe(f, [pa, ps]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, ps, 8));
  return (<Palco cam={[1104 + 15 * Math.sin(f * 0.05), 1280 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={PAL.cores} />
    <Pessoa f={f} x={1420} y={1800} h={900} {...DUDA_P} flip look={-1} boca={b}
      gesto={f >= ps ? 'aponta' : 'cintura'} expr={f >= ps ? 'desconfiado' : 'curioso'} />
    <Pessoa f={f} x={780} y={1800} h={900} {...BIRA_P} look={1}
      gesto={f >= ps ? 'punho' : 'cabeca'} expr={f >= ps ? 'sorriso' : 'preocupado'} />
    {f >= ps - 2 && <TextoPalco f={f} t="GANHA DO PSG?" x={1104} y={780} de={ps} size={86} rot={-3} cor="#ffd640" />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
