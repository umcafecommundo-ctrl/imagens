// ESQUETE Bira (Palmeiras) x Duda (Flamengo) — com o resultado de Palmeiras x Sundowns (12/12/2026 19h). BASTIDORES ep.29 só no registro interno.
import React from 'react';
import {Palco, Pessoa, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Sala, Coletiva, Mesa, Vestiario,
  Trofeu, Confete, Foco, BIRA, DUDA, wt, boca, time, lerp, ramp, easeOut, pulse, kick} from '../kit';

const FLA = time('FLAMENGO');
const PAL = time('PALMEIRAS');
const BIRA_P = {...BIRA, camisa: PAL.cores, faixa: PAL.faixa};
const DUDA_P = {...DUDA, camisa: FLA.cores, faixa: FLA.faixa};
const TORCIDA = ['#f5c400', '#1b6b3a', '#ffffff', '#1b6b3a'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa: close do Duda rindo -> estádio à noite em Doha; Duda comemora (placa DUDA), depois "5x4 NOS PÊNALTIS"; Bira lamenta
const s0 = (f) => {
  const b = boca(0, f);
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA} /></Palco>
    <Close f={f} {...DUDA} roupa={FLA.cores[0]} expr={f < 12 ? 'curioso' : 'sorriso'} look={f < 18 ? 0.5 : -0.3} boca={b} s={0.92} />
    <Texto f={f} linhas={['O PALMEIRAS CAIU.', '*ANO BOM*?']} y={400} size={110} stagger={0} />
  </>);
  const ca = wt(0, 'caiu') - 3, ci = wt(0, 'cinco') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, ci]);
  const z = lerp(1.25, 1.05, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, ci, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1420 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA} />
    <Pessoa f={f} x={780} y={2060} h={880} {...DUDA_P} look={1} boca={b}
      gesto={f >= ci ? 'aponta' : 'comemora'} expr={f >= ci ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1420} y={2060} h={880} {...BIRA_P} flip look={-1}
      gesto={f >= ci ? 'cabeca' : 'cintura'} expr={f >= ci ? 'preocupado' : 'desconfiado'} />
    {f < ci - 2 ? <Placa nome="DUDA" cores={FLA.cores} x={780} y={1080} f={f} de={CAPA} size={90} rot={-3} />
      : <TextoPalco f={f} t="5x4 NOS PÊNALTIS" x={1104} y={880} de={ci} size={80} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 1 — vestiário verde com troféu: Bira se recupera e lista o ano (placa BIRA -> PAULISTÃO -> LIBERTADORES -> PENTA DA COPA DO BRASIL)
const s1 = (f) => {
  const b = boca(1, f), pa = wt(1, 'Paulistão') - 3, li = wt(1, 'Libertadores') - 3, pe = wt(1, 'penta') - 3, hit = hitDe(f, [pa, li, pe]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, pe, 8));
  return (<Palco cam={[1104 + 18 * Math.sin(f * 0.05), 1380 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={['#1b6b3a', '#ffffff', '#1b6b3a']} />
    {f >= pa - 2 && <Trofeu x={1104} y={1500} h={lerp(260, 380, easeOut(ramp(f, pa, pe + 10)))} />}
    {f >= pe && <Confete f={f} de={pe} cores={['#1b6b3a', '#ffffff', '#ffd640']} />}
    <Pessoa f={f} x={790} y={2080} h={860} {...BIRA_P} look={1} boca={b}
      gesto={f >= pe ? 'comemora' : f >= pa ? 'aponta' : 'cabeca'} expr={f >= pe ? 'sorriso' : f >= pa ? 'curioso' : 'preocupado'} />
    <Pessoa f={f} x={1420} y={2080} h={850} {...DUDA_P} flip look={-1}
      gesto={f >= pe ? 'ombros' : 'cintura'} expr={f >= pe ? 'choque' : f >= li ? 'desconfiado' : 'sorriso'} />
    {f < pa - 2 ? <Placa nome="BIRA" cores={PAL.cores} x={1104} y={880} f={f} de={0} size={90} rot={2} />
      : f < li - 2 ? <Placa nome="PAULISTÃO" cores={PAL.cores} x={1104} y={880} f={f} de={pa} size={90} rot={-2} />
      : f < pe - 2 ? <Placa nome="LIBERTADORES" cores={PAL.cores} x={1104} y={880} f={f} de={li} size={90} rot={2} />
      : <TextoPalco f={f} t="PENTA!" x={1104} y={880} de={pe} size={150} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 2 — coletiva rubro-negra: Duda anuncia o técnico (placa JOAQUÍN PAPA -> 2 ANOS); cadeira com boneco genérico de terno; Bira surpreso
const s2 = (f) => {
  const b = boca(2, f), te = wt(2, 'técnico') - 3, pp = wt(2, 'Papa') - 3, dz = wt(2, 'dois') - 3, hit = hitDe(f, [te, pp, dz]);
  const z = lerp(1.18, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, dz, 8));
  return (<Palco cam={[1104 + 18 * Math.sin(f * 0.05), 1400 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={[FLA.cores[0], '#111111']} />
    <Foco x={1104} y={1450} r={260} k={0.3} />
    <Mesa y={1700} />
    {[1010, 1198].map((x) => <g key={x}><rect x={x - 8} y={1590} width={16} height={110} fill="#333" /><ellipse cx={x} cy={1585} rx={26} ry={34} fill="#111" stroke="#241726" strokeWidth={6} /></g>)}
    <Pessoa f={f} x={780} y={2080} h={880} {...DUDA_P} look={1} boca={b}
      gesto={f >= dz ? 'punho' : f >= pp ? 'aponta' : 'comemora'} expr={f >= pp ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1420} y={2080} h={880} {...BIRA_P} flip look={-1}
      gesto={f >= dz ? 'ombros' : 'cintura'} expr={f >= dz ? 'desconfiado' : f >= pp ? 'curioso' : 'neutro'} />
    {f < pp - 2 ? (f >= te - 2 && <TextoPalco f={f} t="TÉCNICO NOVO" x={1104} y={860} de={te} size={110} rot={-2} cor="#ffffff" />)
      : f < dz - 2 ? <Placa nome="JOAQUÍN PAPA" cores={['#ffffff', '#c8102e', '#c8102e']} x={1104} y={860} f={f} de={pp} size={90} rot={2} />
      : <TextoPalco f={f} t="2 ANOS" x={1104} y={860} de={dz} size={130} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 3 — telão do estádio: SUPERCOPA -> FLAMENGO x PALMEIRAS; Bira confiante, Duda desconfiado
const s3 = (f) => {
  const b = boca(3, f), su = wt(3, 'Supercopa') - 3, pm = wt(3, 'Palmeiras') - 3, hit = hitDe(f, [su, pm]);
  const z = lerp(1.22, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, pm, 8));
  return (<Palco cam={[1104 + 22 * Math.sin(f * 0.05), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="dusk">
    <Telao f={f} luz="noite" torcida={['#c8102e', '#111111', '#1b6b3a', '#ffffff']} />
    {f < pm - 2 ? (f >= su - 2 && <TelaoTexto f={f} de={su} linhas={[['SUPERCOPA', 130]]} y={800} cor="#ffd640" />)
      : <TelaoTexto f={f} de={pm} linhas={[['FLAMENGO x PALMEIRAS', 76]]} y={800} cor="#ffffff" />}
    <Pessoa f={f} x={760} y={2060} h={880} {...BIRA_P} look={1} boca={b}
      gesto={f >= pm ? 'punho' : 'aponta'} expr={f >= pm ? 'sorriso' : 'desconfiado'} />
    <Pessoa f={f} x={1380} y={2060} h={870} {...DUDA_P} flip look={-1}
      gesto={f >= pm ? 'maos_peito' : 'cintura'} expr={f >= pm ? 'preocupado' : 'curioso'} />
  </Palco>);
};

// 4 — sala: Duda desconversa e pergunta; Bira confiante; "ANO BOM?"
const s4 = (f) => {
  const b = boca(4, f), bo = wt(4, 'bom') - 3, hit = hitDe(f, [bo]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, bo, 8));
  return (<Palco cam={[1104 + 15 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="dia">
    <Sala luz="dia" f={f} />
    <Pessoa f={f} x={1420} y={1800} h={900} {...DUDA_P} flip look={-1} boca={b}
      gesto={f >= bo ? 'aponta' : 'acena'} expr={f >= bo ? 'desconfiado' : 'sorriso'} />
    <Pessoa f={f} x={780} y={1800} h={900} {...BIRA_P} look={1}
      gesto={f >= bo ? 'punho' : 'cintura'} expr={f >= bo ? 'sorriso' : 'curioso'} />
    {f >= bo - 2 && <TextoPalco f={f} t="ANO BOM?" x={1104} y={760} de={bo} size={120} rot={-3} cor="#ffd640" />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
