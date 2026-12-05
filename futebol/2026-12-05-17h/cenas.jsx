// ESQUETE Bira (Palmeiras) x Duda (Grêmio) — véspera da final da Copa do Brasil (05/12/2026 17h). BASTIDORES ep.18 só no registro interno.
import React from 'react';
import {Palco, Pessoa, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Gol, Goleiro, Rua, Sala, Calendario,
  Trofeu, Foco, Confete, Bandeira, BIRA, DUDA, wt, boca, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const GRE = time('GRÊMIO');
const PAL = time('PALMEIRAS');
const BIRA_P = {...BIRA, camisa: PAL.cores, faixa: PAL.faixa};
const DUDA_P = {...DUDA, camisa: GRE.cores, faixa: GRE.faixa};
const TORCIDA = ['#1b6b3a', '#1e6fbf', '#ffffff', '#111111'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa: close do Bira provocando -> rua, os dois frente a frente (placa BIRA)
const s0 = (f) => {
  const b = boca(0, f);
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Rua f={f} luz="dia" /></Palco>
    <Close f={f} {...BIRA} roupa={PAL.cores[0]} expr={f < 12 ? 'desconfiado' : 'sorriso'} look={f < 18 ? 0.5 : -0.3} boca={b} s={0.92} />
    <Texto f={f} linhas={['O GRÊMIO QUASE CAIU', 'E QUER *TAÇA*?']} y={400} size={116} stagger={0} />
  </>);
  const ca = wt(0, 'caiu') - 3, ta = wt(0, 'taca') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, ca, ta]);
  const z = lerp(1.25, 1.05, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, ta, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1480 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Rua f={f} luz="dia" scroll={g * 2} />
    <Bandeira f={f} x={560} y={1500} cores={PAL.cores} s={0.8} seed={1} />
    <Bandeira f={f} x={1650} y={1500} cores={GRE.cores} s={0.8} seed={2} />
    <Pessoa f={f} x={850} y={1960} h={880} {...BIRA_P} look={1} boca={b}
      gesto={f >= ta ? 'aponta' : f >= ca ? 'cintura' : 'acena'} expr={f >= ca ? 'sorriso' : 'desconfiado'} />
    <Pessoa f={f} x={1370} y={1960} h={880} {...DUDA_P} flip look={-1}
      gesto={f >= ta ? 'cintura' : 'segura'} expr={f >= ta ? 'bravo' : f >= ca ? 'choque' : 'curioso'} />
    {f < ta - 2 ? <Placa nome="BIRA" cores={PAL.cores} x={850} y={860} f={f} de={CAPA} size={100} rot={-3} />
      : <TextoPalco f={f} t="TAÇA?" x={1104} y={860} de={ta} size={170} rot={3} cor="#ffd640" />}
  </Palco>);
};

// 1 — estádio: Duda responde (placa DUDA) e aponta o goleiro do Grêmio (placa WEVERTON)
const s1 = (f) => {
  const b = boca(1, f), ca = wt(1, 'cair') - 3, we = wt(1, 'Weverton') - 3, go = wt(1, 'goleiro') - 3, hit = hitDe(f, [ca, we, go]);
  const z = lerp(1.18, 1.04, smooth(ramp(f, 0, 40))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, we, 8));
  const cx = lerp(1000, 1104, smooth(ramp(f, 0, 50)));
  return (<Palco cam={[cx + 18 * Math.sin(f * 0.06), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={TORCIDA} />
    <Gol x={1104} base={1560} s={0.8} />
    {f >= we - 2 && <Foco x={1104} y={1420} r={260} k={0.35} />}
    <Goleiro f={f} time={GRE} x={1104} base={1570} s={0.8} gesto={f >= we ? 'comemora' : 'cintura'} expr={f >= we ? 'sorriso' : 'bravo'} />
    <Pessoa f={f} x={820} y={2040} h={880} {...DUDA_P} look={1} boca={b}
      gesto={f >= we ? 'aponta' : f >= ca ? 'punho' : 'cintura'} expr={f >= we ? 'sorriso' : 'bravo'} />
    <Pessoa f={f} x={1400} y={2040} h={880} {...BIRA_P} flip look={-1}
      gesto={f >= we ? 'cabeca' : 'ombros'} expr={f >= we ? 'preocupado' : 'desconfiado'} />
    {f < we - 2 ? <Placa nome="DUDA" cores={GRE.cores} x={820} y={860} f={f} de={0} size={100} rot={2} />
      : <Placa nome="WEVERTON" cores={GRE.cores} x={1104} y={860} f={f} de={we} size={96} rot={-2} />}
  </Palco>);
};

// 2 — telão: a final de 2020 foi do Palmeiras (Bira comemora, Duda emburra)
const s2 = (f) => {
  const b = boca(2, f), vi = wt(2, 'vinte') - 3, no = wt(2, 'nossa') - 3, hit = hitDe(f, [vi, no]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, no, 8));
  return (<Palco cam={[1104 + 22 * Math.sin(f * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="dusk">
    <Telao f={f} luz="tarde" torcida={['#1b6b3a', '#ffffff', '#1b6b3a', '#ffffff']} />
    {f < no - 2 ? (f >= vi - 2 && <TelaoTexto f={f} de={vi} linhas={[['FINAL DE 2020', 130]]} y={800} />)
      : <TelaoTexto f={f} de={no} linhas={[['FOI DO PALMEIRAS', 80]]} y={800} cor="#ffd640" />}
    <Pessoa f={f} x={840} y={2060} h={900} {...BIRA_P} look={1} boca={b}
      gesto={f >= no ? 'comemora' : 'aponta'} expr={f >= no ? 'sorriso' : 'desconfiado'} />
    <Pessoa f={f} x={1370} y={2060} h={880} {...DUDA_P} flip look={-1}
      gesto={f >= no ? 'cintura' : 'ombros'} expr={f >= no ? 'bravo' : 'curioso'} />
    {f >= no && <Confete f={f} de={no} x={1104} y={500} n={80} cores={['#1b6b3a', '#ffffff', '#ffd640']} />}
  </Palco>);
};

// 3 — sala: Duda aponta o calendário (domingo, jogo único) -> GRÊMIO: 6º
const s3 = (f) => {
  const b = boca(3, f), un = wt(3, 'unico') - 3, dm = wt(3, 'domingo') - 3, sx = wt(3, 'sexto') - 3, hit = hitDe(f, [un, dm, sx]);
  const z = lerp(1.15, 1.02, smooth(ramp(f, 0, 50))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, sx, 8));
  const cx = lerp(1180, 1050, smooth(ramp(f, 0, 90)));
  return (<Palco cam={[cx + 15 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="tarde">
    <Sala f={f} luz="tarde" />
    {f < sx - 2 ? (f >= dm - 2 && <Calendario x={1104} y={850} dia="6" mes="DEZ" s={lerp(0.6, 1.0, easeOut(ramp(f, dm, dm + 8)))} />)
      : <Placa nome="GRÊMIO: 6º?" cores={GRE.cores} x={1040} y={860} f={f} de={sx} size={84} rot={-2} />}
    {f < dm - 2 && f >= un - 2 && <TextoPalco f={f} t="JOGO ÚNICO" x={1104} y={860} de={un} size={130} rot={-2} />}
    <Pessoa f={f} x={1370} y={1860} h={860} {...DUDA_P} flip look={-1} boca={b}
      gesto={f >= sx ? 'punho' : f >= dm ? 'aponta' : 'acena'} expr={f >= sx ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={850} y={1860} h={880} {...BIRA_P} look={1}
      gesto={f >= sx ? 'ombros' : 'cintura'} expr={f >= sx ? 'choque' : f >= dm ? 'curioso' : 'neutro'} />
  </Palco>);
};

// 4 — taça genérica entre os dois: PALMEIRAS: 5º -> QUEM LEVA?
const s4 = (f) => {
  const b = boca(4, f), qu = wt(4, 'quinto') - 3, du = wt(4, 'Duda') - 3, le = wt(4, 'leva') - 3, hit = hitDe(f, [qu, le]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, le, 8));
  return (<Palco cam={[1104 + 15 * Math.sin(f * 0.05), 1360 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA} />
    <Foco x={1104} y={1350} r={420} k={0.4} />
    <Trofeu x={1104} y={1600} h={lerp(330, 430, easeOut(ramp(f, 0, 12)))} />
    <Pessoa f={f} x={780} y={2060} h={880} {...BIRA_P} look={1} boca={b}
      gesto={f >= le ? 'aponta' : f >= qu ? 'punho' : 'cintura'} expr={f >= le ? 'desconfiado' : 'sorriso'} />
    <Pessoa f={f} x={1430} y={2060} h={880} {...DUDA_P} flip look={-1}
      gesto={f >= le ? 'aponta' : 'cintura'} expr={f >= le ? 'desconfiado' : f >= du ? 'curioso' : 'bravo'} />
    {f < le - 2 ? (f >= qu - 2 && <Placa nome="PALMEIRAS: 5º?" cores={PAL.cores} x={1104} y={860} f={f} de={qu} size={86} rot={2} />)
      : <TextoPalco f={f} t="QUEM LEVA?" x={1104} y={860} de={le} size={118} rot={-3} cor="#ffd640" />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
