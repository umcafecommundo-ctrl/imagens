// BASTIDORES EP. 34 (só registro interno) — Cuca renova com o Santos até dez/2027 (15/12/2026 08h30).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Sala, Escritorio, Coletiva, Mesa,
  Confete, MAE, LIPE, wt, time, boca, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const SAN = time('SANTOS');
const TORC = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#f4f4f4', calca: '#2a2d3a'};
const TECNICO = {pele: '#e8bd96', cabelo: '#5a5148', penteado: 'curto', roupa: '#b5482f', calca: '#3a3f52'};
const DIRETOR = {pele: '#e4b48c', cabelo: '#cfcac2', penteado: 'curto', roupa: '#3d5a80', calca: '#2a2d3a', oculos: true};
const TORCIDA = ['#ffffff', '#222222', '#ffffff', '#dddddd'];
const PRETO = ['#6f8fae', '#ffffff', '#ffffff'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor santista) -> coletiva: CUCA / ATÉ 2027
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="dia" torcida={TORCIDA} pulo={0} /></Palco>
    <Close f={f} {...TORC} expr={f < 14 ? 'curioso' : 'sorriso'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['CUCA FICA NO', 'SANTOS *ATÉ* *2027*']} y={400} size={120} stagger={0} />
  </>);
  const an = wt(0, 'dois') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, an]);
  const z = lerp(1.22, 1.05, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, an, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(g * 0.05), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={PRETO} />
    <Pessoa f={f} x={1104} y={2010} h={960} seed={11} {...TECNICO} look={f >= an ? 0.5 : -0.4}
      gesto={f >= an ? 'punho' : 'acena'} expr={f >= an ? 'sorriso' : 'neutro'} />
    <Mesa />
    {f < an - 2 ? <Placa nome="CUCA" cores={SAN.cores} x={1104} y={820} f={f} de={CAPA} size={120} rot={-2} />
      : <TextoPalco f={f} t="ATÉ 2027" x={1104} y={850} de={an} size={185} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 1 — sala de casa: pensou em parar para ficar com a família
const s1 = (f) => {
  const pa = wt(1, 'parar') - 3, fa = wt(1, 'familia') - 3, hit = hitDe(f, [pa, fa]);
  const z = lerp(1.12, 0.98, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.07 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1060, 1120, smooth(ramp(f, 0, 70))), 1250 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <Pessoa f={f} x={1430} y={1770} h={850} seed={4} {...MAE} look={-1} gesto={f >= fa - 6 ? 'acena' : 'cintura'} expr={f >= fa - 6 ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1120} y={1820} h={560} seed={9} {...LIPE} look={-0.8} gesto={f >= pa ? 'comemora' : 'maos_peito'} expr={f >= pa ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={800} y={1790} h={900} seed={11} {...TECNICO} roupa="#f2f2f2" look={f >= pa ? 0.9 : -0.3}
      gesto={f >= fa - 6 ? 'abraco' : f >= pa ? 'ombros' : 'cabeca'} expr={f >= fa - 6 ? 'sorriso' : f >= pa ? 'curioso' : 'preocupado'} />
    {f < pa - 2 ? null : <TextoPalco f={f} t="QUASE PAROU" x={1104} y={680} de={pa} size={112} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 2 — estádio à noite: 10 primeiros jogos, 2 vitórias
const s2 = (f) => {
  const de = wt(2, 'dez') - 3, du = wt(2, 'duas') - 3, hit = hitDe(f, [de, du]);
  const z = lerp(1.14, 0.98, easeOut(ramp(f, 0, 16))) * (1 + 0.0011 * f) * (1 + 0.07 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1150, 1065, smooth(ramp(f, 0, 100))), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={TORCIDA} pulo={0} />
    <Atleta f={f} time={SAN} num="9" x={800} y={1990} h={820} seed={3} look={f >= du ? -0.5 : 0.8} gesto={f >= du ? 'cabeca' : 'cintura'}
      expr={f >= du ? 'choque' : 'preocupado'} pele="#8a5a3c" cabelo="#151010" />
    <Pessoa f={f} x={1400} y={2030} h={880} seed={11} {...TECNICO} look={f >= du ? 0 : -1} gesto={f >= du ? 'ombros' : f >= de ? 'aponta' : 'cabeca'}
      expr={f >= du ? 'preocupado' : 'bravo'} />
    {f < du - 2 ? (f >= de - 2 && <TextoPalco f={f} t="10 JOGOS" x={1104} y={850} de={de} size={140} rot={-2} />)
      : <TextoPalco f={f} t="2 VITÓRIAS" x={1104} y={850} de={du} size={135} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 3 — telão de dia: 7º lugar e Libertadores
const s3 = (f) => {
  const se = wt(3, 'setimo') - 3, li = wt(3, 'Libertadores') - 3, hit = hitDe(f, [se, li]);
  const z = lerp(1.14, 0.98, easeOut(ramp(f, 0, 14))) * (1 + 0.0011 * f) * (1 + 0.07 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dia">
    <Telao f={f} luz="dia" torcida={TORCIDA} />
    <Atleta f={f} time={SAN} num="7" x={790} y={2040 - (f >= li ? Math.abs(Math.sin((f - li) * 0.3)) * 50 : 0)} h={800} seed={6} look={0.8}
      gesto={f >= li ? 'comemora' : 'cintura'} expr={f >= li ? 'sorriso' : 'curioso'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={SAN} num="11" x={1410} y={2060 - (f >= li ? Math.abs(Math.sin((f - li) * 0.3 + 1)) * 50 : 0)} h={830} seed={8} look={-0.8}
      gesto={f >= li ? 'punho' : f >= se ? 'aponta' : 'maos_peito'} expr={f >= se ? 'sorriso' : 'neutro'} pele="#8a5a3c" cabelo="#151010" />
    {f < se - 2 ? <TelaoTexto f={f} de={0} linhas={[['BRASILEIRÃO', 115]]} y={790} />
      : f < li - 2 ? (<TelaoTexto f={f} de={se} linhas={[['7º LUGAR', 165]]} y={790} />)
      : <TelaoTexto f={f} de={li} linhas={[['LIBERTADORES', 100]]} y={790} cor="#ffd640" />}
    {f >= li && <Confete f={f} de={li} cores={['#ffffff', '#222222', '#ffd640']} />}
  </Palco>);
};

// 4 — escritório da diretoria: o plano B era Renato Gaúcho
const s4 = (f) => {
  const sa = wt(4, 'saisse') - 3, fv = wt(4, 'favorito') - 3, re = wt(4, 'Renato') - 3, hit = hitDe(f, [sa, fv, re]);
  const z = lerp(1.12, 0.97, easeOut(ramp(f, 0, 14))) * (1 + 0.001 * f) * (1 + 0.06 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1060, 1120, smooth(ramp(f, 0, 110))), 1250 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Escritorio luz="dia" f={f} />
    <Pessoa f={f} x={1400} y={1810} h={900} seed={5} {...TORC} look={f >= re ? 0 : -1} gesto={f >= re ? 'cabeca' : f >= fv ? 'maos_peito' : 'cintura'}
      expr={f >= re ? 'choque' : f >= fv ? 'curioso' : 'neutro'} />
    <Pessoa f={f} x={820} y={1800} h={900} seed={2} {...DIRETOR} look={f >= re ? 0.6 : f >= fv ? 1 : -0.4}
      gesto={f >= re ? 'aponta' : f >= fv ? 'punho' : f >= sa ? 'ombros' : 'cabeca'} expr={f >= re ? 'sorriso' : f >= sa ? 'desconfiado' : 'preocupado'} />
    {f < re - 2 ? (f >= sa - 2 && <TextoPalco f={f} t="E SE SAÍSSE?" x={1104} y={690} de={sa} size={115} rot={-2} />)
      : <Placa nome="RENATO GAÚCHO" cores={['#ffd640', '#241726', '#241726']} x={1104} y={690} f={f} de={re} size={80} rot={2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
