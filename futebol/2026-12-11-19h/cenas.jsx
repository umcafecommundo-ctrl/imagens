// ESQUETE Bira (Palmeiras) x Duda (Flamengo) — véspera de Palmeiras x Sundowns (11/12/2026 19h). BASTIDORES ep.28 só no registro interno.
import React from 'react';
import {Palco, Pessoa, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Sala, Calendario, Coletiva, Mesa,
  Bandeira, Prancheta, Pino, Seta, Foco, Confete, BIRA, DUDA, wt, boca, time, lerp, ramp, easeOut, pulse, kick, pop} from '../kit';

const FLA = time('FLAMENGO');
const PAL = time('PALMEIRAS');
const SUN = time('SUNDOWNS');
const BIRA_P = {...BIRA, camisa: PAL.cores, faixa: PAL.faixa};
const DUDA_P = {...DUDA, camisa: FLA.cores, faixa: FLA.faixa};
const TORCIDA = ['#1b6b3a', '#ffffff', '#f5c400', '#1b6b3a'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa: close do Duda -> estádio à noite em Doha; Duda provoca (placa DUDA), depois "SEM PIQUEREZ"; Bira preocupado
const s0 = (f) => {
  const b = boca(0, f);
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA} /></Palco>
    <Close f={f} {...DUDA} roupa={FLA.cores[0]} expr={f < 12 ? 'curioso' : 'sorriso'} look={f < 18 ? 0.5 : -0.3} boca={b} s={0.92} />
    <Texto f={f} linhas={['O PALMEIRAS', '*PASSA AMANHÃ*?']} y={400} size={110} stagger={0} />
  </>);
  const se = wt(0, 'secar') - 3, pq = wt(0, 'Piquerez') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, se, pq]);
  const z = lerp(1.25, 1.05, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, pq, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1420 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA} />
    <Pessoa f={f} x={780} y={2060} h={880} {...DUDA_P} look={1} boca={b}
      gesto={f >= pq ? 'aponta' : f >= se ? 'comemora' : 'cintura'} expr={f >= pq ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1420} y={2060} h={880} {...BIRA_P} flip look={-1}
      gesto={f >= pq ? 'cabeca' : 'cintura'} expr={f >= pq ? 'preocupado' : f >= se ? 'desconfiado' : 'neutro'} />
    {f < pq - 2 ? <Placa nome="DUDA" cores={FLA.cores} x={780} y={1080} f={f} de={CAPA} size={90} rot={-3} />
      : <Placa nome="SEM PIQUEREZ" cores={['#ffffff', '#1b6b3a', '#1b6b3a']} x={1104} y={900} f={f} de={pq} size={84} rot={2} />}
  </Palco>);
};

// 1 — prancheta: pino ARTHUR desliza para a lateral esquerda, depois "MESMO TIME"; Bira tranquilo (placa BIRA)
const s1 = (f) => {
  const b = boca(1, f), ar = wt(1, 'Arthur') - 3, ti = wt(1, 'time') - 3, hit = hitDe(f, [ar, ti]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, ti, 8));
  const px = lerp(1104, 720, easeOut(ramp(f, ar, ar + 14))), py = lerp(1150, 900, easeOut(ramp(f, ar, ar + 14)));
  const pinos = [[1104, 640], [800, 760], [1408, 760], [880, 1100], [1328, 1100], [1104, 1000], [1690, 900], [760, 1350], [1104, 1400], [1448, 1350]];
  return (<Palco cam={[1104 + 18 * Math.sin(f * 0.05), 1350 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Prancheta />
    {pinos.map(([x, y], i) => <Pino key={i} f={f} x={x} y={y} cores={PAL.cores} de={f >= ti ? ti + (i % 5) : 0} s={62} />)}
    {f >= ar - 2 && <Pino f={f} x={px} y={py} cores={['#ffd640', '#1b6b3a']} de={ar - 2} s={74} />}
    {f >= ar && <Seta f={f} a={[1104, 1150]} b={[760, 930]} de={ar} duracao={12} />}
    <Pessoa f={f} x={760} y={2100} h={820} {...BIRA_P} look={1} boca={b}
      gesto={f >= ti ? 'punho' : f >= ar ? 'aponta' : 'maos_peito'} expr={f >= ti ? 'sorriso' : f >= ar ? 'curioso' : 'neutro'} />
    <Pessoa f={f} x={1460} y={2100} h={810} {...DUDA_P} flip look={-1}
      gesto={f >= ti ? 'ombros' : 'cintura'} expr={f >= ti ? 'desconfiado' : 'curioso'} />
    {f < ar - 2 ? <Placa nome="BIRA" cores={PAL.cores} x={1104} y={880} f={f} de={0} size={90} rot={2} />
      : f < ti - 2 ? <Placa nome="ARTHUR NA LATERAL" cores={PAL.cores} x={1104} y={880} f={f} de={ar} size={76} rot={-2} />
      : <TextoPalco f={f} t="MESMO TIME" x={1104} y={880} de={ti} size={104} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 2 — telão: Sundowns (bandeira amarela e verde), "CAMPEÃO DA ÁFRICA", depois "2x1 NO AL AHLI"; Duda empolgado
const s2 = (f) => {
  const b = boca(2, f), sd = wt(2, 'Sundowns') - 3, af = wt(2, 'África') - 3, dz = wt(2, 'dois') - 3, hit = hitDe(f, [sd, af, dz]);
  const z = lerp(1.22, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, dz, 8));
  return (<Palco cam={[1104 + 22 * Math.sin(f * 0.05), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="dusk">
    <Telao f={f} luz="noite" torcida={['#f5c400', '#1b6b3a', '#ffffff']} />
    {f < af - 2 ? <TelaoTexto f={f} de={sd} linhas={[['SUNDOWNS', 130]]} y={800} cor="#f5c400" />
      : f < dz - 2 ? <TelaoTexto f={f} de={af} linhas={[['CAMPEÃO DA ÁFRICA', 90]]} y={800} cor="#ffffff" />
      : <TelaoTexto f={f} de={dz} linhas={[['2x1 NO AL AHLI', 84]]} y={800} cor="#ffd640" />}
    {f >= sd - 2 && <Bandeira f={f} x={1560} y={1150} cores={SUN.cores} s={0.7} seed={3} mastro={650} />}
    <Pessoa f={f} x={760} y={2060} h={880} {...DUDA_P} look={1} boca={b}
      gesto={f >= dz ? 'comemora' : f >= af ? 'up' : 'aponta'} expr={f >= dz ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1380} y={2060} h={870} {...BIRA_P} flip look={-1}
      gesto={f >= dz ? 'maos_peito' : 'cintura'} expr={f >= dz ? 'preocupado' : 'desconfiado'} />
  </Palco>);
};

// 3 — coletiva rubro-negra com a cadeira VAZIA; Bira devolve com os 3 nomes; Duda em choque
const s3 = (f) => {
  const b = boca(3, f), te = wt(3, 'técnico') - 3, ce = wt(3, 'Ceni') - 3, dv = wt(3, 'Dorival') - 3, pp = wt(3, 'Papa') - 3, nd = wt(3, 'definido') - 3;
  const hit = hitDe(f, [te, ce, dv, pp, nd]);
  const z = lerp(1.18, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, nd, 8));
  return (<Palco cam={[1104 + 18 * Math.sin(f * 0.05), 1400 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={[FLA.cores[0], '#111111']} />
    <Foco x={1104} y={1450} r={260} k={0.3} />
    <rect x={984} y={1300} width={240} height={420} rx={30} fill="#2b2f3f" stroke="#241726" strokeWidth={10} />
    <Mesa y={1700} />
    {[1010, 1198].map((x) => <g key={x}><rect x={x - 8} y={1590} width={16} height={110} fill="#333" /><ellipse cx={x} cy={1585} rx={26} ry={34} fill="#111" stroke="#241726" strokeWidth={6} /></g>)}
    <Pessoa f={f} x={1420} y={2080} h={880} {...BIRA_P} flip look={-1} boca={b}
      gesto={f >= nd ? 'ombros' : f >= ce ? 'aponta' : 'cintura'} expr={f >= nd ? 'sorriso' : f >= ce ? 'curioso' : 'desconfiado'} />
    <Pessoa f={f} x={780} y={2080} h={880} {...DUDA_P} look={1}
      gesto={f >= nd ? 'cabeca' : 'cintura'} expr={f >= nd ? 'choque' : f >= ce ? 'preocupado' : 'curioso'} />
    {f < ce - 2 ? (f >= te - 2 && <TextoPalco f={f} t="E O TÉCNICO?" x={1104} y={860} de={te} size={120} rot={-2} cor="#ffffff" />)
      : f < dv - 2 ? <Placa nome="CENI?" cores={['#ffffff', '#c8102e', '#c8102e']} x={1104} y={860} f={f} de={ce} size={100} rot={2} />
      : f < pp - 2 ? <Placa nome="DORIVAL?" cores={['#ffffff', '#c8102e', '#c8102e']} x={1104} y={860} f={f} de={dv} size={100} rot={-2} />
      : f < nd - 2 ? <Placa nome="PAPA?" cores={['#ffffff', '#c8102e', '#c8102e']} x={1104} y={860} f={f} de={pp} size={100} rot={2} />
      : <TextoPalco f={f} t="NADA DEFINIDO" x={1104} y={860} de={nd} size={84} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 4 — sala com calendário 12 DEZ: Duda desconversa e pergunta; Bira confiante
const s4 = (f) => {
  const b = boca(4, f), dp = wt(4, 'depois') - 3, pa = wt(4, 'passa') - 3, hit = hitDe(f, [dp, pa]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, pa, 8));
  return (<Palco cam={[1104 + 15 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="dia">
    <Sala luz="dia" f={f} />
    <Calendario x={1104} y={1020} dia="12" mes="DEZ" s={lerp(0.7, 0.85, easeOut(ramp(f, 0, 10)))} />
    <Pessoa f={f} x={1420} y={1800} h={900} {...DUDA_P} flip look={-1} boca={b}
      gesto={f >= pa ? 'aponta' : 'acena'} expr={f >= pa ? 'desconfiado' : 'sorriso'} />
    <Pessoa f={f} x={780} y={1800} h={900} {...BIRA_P} look={1}
      gesto={f >= pa ? 'punho' : 'cintura'} expr={f >= pa ? 'sorriso' : 'desconfiado'} />
    {f >= pa - 2 && <TextoPalco f={f} t="PASSA AMANHÃ?" x={1104} y={740} de={pa} size={84} rot={-3} cor="#ffd640" />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
