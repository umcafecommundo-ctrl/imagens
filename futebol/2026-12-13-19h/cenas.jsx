// ESQUETE Bira (Palmeiras) x Duda (Flamengo) — Palmeiras de férias x Papa 13º técnico (13/12/2026 19h). BASTIDORES ep.32 só no registro interno.
import React from 'react';
import {Palco, Pessoa, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Sala, Coletiva, Mesa, Vestiario, Rua,
  Trofeu, Confete, Foco, BIRA, DUDA, wt, boca, time, lerp, ramp, easeOut, pulse, kick} from '../kit';

const FLA = time('FLAMENGO');
const PAL = time('PALMEIRAS');
const BIRA_P = {...BIRA, camisa: PAL.cores, faixa: PAL.faixa};
const DUDA_P = {...DUDA, camisa: FLA.cores, faixa: FLA.faixa};
const TORCIDA = ['#c8102e', '#111111', '#1b6b3a', '#ffffff'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// mala simples (sem marca)
const Mala = ({x, y, cor = '#1b6b3a'}) => (<g>
  <rect x={x - 26} y={y - 250} width={52} height={40} rx={14} fill="none" stroke="#241726" strokeWidth={12} />
  <rect x={x - 110} y={y - 215} width={220} height={215} rx={22} fill={cor} stroke="#241726" strokeWidth={9} />
  <rect x={x - 110} y={y - 130} width={220} height={22} fill="#ffffff" opacity={0.85} />
  <circle cx={x - 70} cy={y + 6} r={14} fill="#241726" /><circle cx={x + 70} cy={y + 6} r={14} fill="#241726" />
</g>);

// 0 — capa: close do Duda rindo -> rua de dia; Bira chega com a mala verde (placa DUDA -> CATAR -> DE FÉRIAS!)
const s0 = (f) => {
  const b = boca(0, f);
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="dia" desfoque={14}><Rua luz="dia" f={f} /></Palco>
    <Close f={f} {...DUDA} roupa={FLA.cores[0]} expr={f < 12 ? 'curioso' : 'sorriso'} look={f < 18 ? 0.5 : -0.3} boca={b} s={0.92} />
    <Texto f={f} linhas={['PALMEIRAS DE FÉRIAS.', '*PAPA DÁ CERTO*?']} y={400} size={104} stagger={0} />
  </>);
  const ca = wt(0, 'Catar') - 3, fe = wt(0, 'férias') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, ca, fe]);
  const z = lerp(1.25, 1.05, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, fe, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1300 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dia">
    <Rua luz="dia" f={f} scroll={g * 2} />
    <Pessoa f={f} x={760} y={1820} h={880} {...DUDA_P} look={1} boca={b}
      gesto={f >= fe ? 'aponta' : 'acena'} expr={f >= fe ? 'sorriso' : 'curioso'} />
    <Mala x={1110} y={1830} />
    <Pessoa f={f} x={1420} y={1820} h={880} {...BIRA_P} flip look={-1}
      gesto={f >= fe ? 'ombros' : 'cintura'} expr={f >= fe ? 'desconfiado' : 'neutro'} />
    {f < ca - 2 ? <Placa nome="DUDA" cores={FLA.cores} x={760} y={840} f={f} de={CAPA} size={90} rot={-3} />
      : f < fe - 2 ? <Placa nome="VOLTOU DO CATAR" cores={PAL.cores} x={1104} y={840} f={f} de={ca} size={80} rot={2} />
      : <TextoPalco f={f} t="DE FÉRIAS!" x={1104} y={840} de={fe} size={130} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 1 — vestiário verde com troféu: Bira lista o ano (placa BIRA -> PAULISTÃO -> LIBERTADORES -> PENTA!)
const s1 = (f) => {
  const b = boca(1, f), pa = wt(1, 'Paulistão') - 3, li = wt(1, 'Libertadores') - 3, pe = wt(1, 'penta') - 3, hit = hitDe(f, [pa, li, pe]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, pe, 8));
  return (<Palco cam={[1104 + 18 * Math.sin(f * 0.05), 1380 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={['#1b6b3a', '#ffffff', '#1b6b3a']} />
    {f >= pa - 2 && <Trofeu x={1104} y={1500} h={lerp(260, 380, easeOut(ramp(f, pa, pe + 10)))} />}
    {f >= pe && <Confete f={f} de={pe} cores={['#1b6b3a', '#ffffff', '#ffd640']} />}
    <Pessoa f={f} x={790} y={2080} h={860} {...BIRA_P} look={1} boca={b}
      gesto={f >= pe ? 'comemora' : f >= pa ? 'aponta' : 'maos_peito'} expr={f >= pe ? 'sorriso' : f >= pa ? 'curioso' : 'neutro'} />
    <Pessoa f={f} x={1420} y={2080} h={850} {...DUDA_P} flip look={-1}
      gesto={f >= pe ? 'ombros' : 'cintura'} expr={f >= pe ? 'choque' : f >= li ? 'desconfiado' : 'sorriso'} />
    {f < pa - 2 ? <Placa nome="BIRA" cores={PAL.cores} x={1104} y={880} f={f} de={0} size={90} rot={2} />
      : f < li - 2 ? <Placa nome="PAULISTÃO" cores={PAL.cores} x={1104} y={880} f={f} de={pa} size={90} rot={-2} />
      : f < pe - 2 ? <Placa nome="LIBERTADORES" cores={PAL.cores} x={1104} y={880} f={f} de={li} size={90} rot={2} />
      : <TextoPalco f={f} t="PENTA!" x={1104} y={880} de={pe} size={150} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 2 — coletiva rubro-negra: Duda anuncia (TÉCNICO NOVO -> placa JOAQUÍN PAPA); Bira desconfiado
const s2 = (f) => {
  const b = boca(2, f), te = wt(2, 'técnico') - 3, pp = wt(2, 'Papa') - 3, hit = hitDe(f, [te, pp]);
  const z = lerp(1.18, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, pp, 8));
  return (<Palco cam={[1104 + 18 * Math.sin(f * 0.05), 1400 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={[FLA.cores[0], '#111111']} />
    <Foco x={1104} y={1450} r={260} k={0.3} />
    <Mesa y={1700} />
    {[1010, 1198].map((x) => <g key={x}><rect x={x - 8} y={1590} width={16} height={110} fill="#333" /><ellipse cx={x} cy={1585} rx={26} ry={34} fill="#111" stroke="#241726" strokeWidth={6} /></g>)}
    <Pessoa f={f} x={780} y={2080} h={880} {...DUDA_P} look={1} boca={b}
      gesto={f >= pp ? 'punho' : 'comemora'} expr={f >= pp ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1420} y={2080} h={880} {...BIRA_P} flip look={-1}
      gesto={f >= pp ? 'cintura' : 'cabeca'} expr={f >= pp ? 'desconfiado' : 'neutro'} />
    {f < pp - 2 ? (f >= te - 2 && <TextoPalco f={f} t="TÉCNICO NOVO" x={1104} y={860} de={te} size={110} rot={-2} cor="#ffffff" />)
      : <Placa nome="JOAQUÍN PAPA" cores={['#ffffff', '#c8102e', '#c8102e']} x={1104} y={860} f={f} de={pp} size={90} rot={2} />}
  </Palco>);
};

// 3 — telão do estádio à noite: 13º -> DESDE 2019; Bira rindo, Duda em choque
const s3 = (f) => {
  const b = boca(3, f), tz = wt(3, 'treze') - 3, dz = wt(3, 'dezenove') - 3, hit = hitDe(f, [tz, dz]);
  const z = lerp(1.22, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, tz, 8));
  return (<Palco cam={[1104 + 22 * Math.sin(f * 0.05), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA} />
    {f < tz - 2 ? <TelaoTexto f={f} de={0} linhas={[['NOVO?', 130]]} y={800} cor="#ffffff" />
      : f < dz - 2 ? <TelaoTexto f={f} de={tz} linhas={[['13º TÉCNICO', 96]]} y={800} cor="#ffd640" />
      : <TelaoTexto f={f} de={dz} linhas={[['DESDE 2019', 130]]} y={800} cor="#ffffff" />}
    <Pessoa f={f} x={760} y={2060} h={880} {...BIRA_P} look={1} boca={b}
      gesto={f >= tz ? 'aponta' : 'cintura'} expr={f >= dz ? 'sorriso' : f >= tz ? 'curioso' : 'desconfiado'} />
    <Pessoa f={f} x={1380} y={2060} h={870} {...DUDA_P} flip look={-1}
      gesto={f >= tz ? 'cabeca' : 'cintura'} expr={f >= dz ? 'choque' : f >= tz ? 'preocupado' : 'curioso'} />
  </Palco>);
};

// 4 — sala: Duda desconversa e pergunta "DÁ CERTO?"; Bira confiante
const s4 = (f) => {
  const b = boca(4, f), tz = wt(4, 'Treze') - 3, ce = wt(4, 'certo') - 3, hit = hitDe(f, [tz, ce]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, ce, 8));
  return (<Palco cam={[1104 + 15 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="dia">
    <Sala luz="dia" f={f} />
    <Pessoa f={f} x={1420} y={1800} h={900} {...DUDA_P} flip look={-1} boca={b}
      gesto={f >= ce ? 'aponta' : 'ombros'} expr={f >= ce ? 'desconfiado' : 'choque'} />
    <Pessoa f={f} x={780} y={1800} h={900} {...BIRA_P} look={1}
      gesto={f >= ce ? 'punho' : 'cintura'} expr={f >= ce ? 'curioso' : 'sorriso'} />
    {f >= ce - 2 && <TextoPalco f={f} t="DÁ CERTO?" x={1104} y={760} de={ce} size={120} rot={-3} cor="#ffd640" />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
