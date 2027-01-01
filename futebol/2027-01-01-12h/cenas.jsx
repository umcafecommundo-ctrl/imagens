// BASTIDORES EP. 41 (só registro interno) — Napoli oficializa André, revelado pelo Corinthians (01/01/2027 12h).
import React from 'react';
import {INK, Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Vestiario, Telao, TelaoTexto, ContaBg, Coletiva, Mesa,
  Calendario, wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const COR = time('CORINTHIANS');
const NAP = {cores: ['#3fa9f5', '#ffffff', '#ffffff'], faixa: null};
const T_COR = ['#111111', '#ffffff', '#111111', '#3a3a42'];
const TORC = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#f4f4f4', calca: '#17171d'};
const TORC2 = {pele: '#7a4c33', cabelo: '#151010', penteado: 'curto', barba: true, roupa: '#111111', calca: '#2b2b33'};
const DIR = {pele: '#e3b892', cabelo: '#5a4636', penteado: 'curto', oculos: true, roupa: '#17171d', calca: '#2b2b33'};
const AND = {pele: '#8a5a3c', cabelo: '#151010'};
const CAPA = 34;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do corintiano) -> telão: € 11 MILHÕES -> SÓ METADE
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="noite" desfoque={14}><Estadio f={f} luz="noite" torcida={T_COR} pulo={0} /></Palco>
    <Close f={f} {...TORC} expr={f < 14 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f + 8} linhas={['VENDEU POR 11 MI', 'E FICA COM *METADE*']} y={380} size={110} stagger={0} />
  </>);
  const g = f - CAPA, on = Math.max(CAPA, wt(0, 'onze') - 3), me = wt(0, 'metade') - 3, hit = hitDe(f, [on, me]);
  const z = lerp(1.2, 1.05, easeOut(ramp(g, 0, 12))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(g * 0.05), 1360 + kick(f, hit) * 9, z, null, kick(f, hit) * 0.7]} luz="noite">
    <Telao f={f} luz="noite" torcida={T_COR} />
    <Pessoa f={f} x={800} y={2030} h={880} seed={3} {...TORC} look={0.6}
      gesto={f >= me ? 'cabeca' : 'aponta'} expr={f >= me ? 'choque' : 'curioso'} />
    <Pessoa f={f} x={1450} y={2050} h={800} seed={4} {...TORC2} flip look={-0.6}
      gesto={f >= me ? 'ombros' : 'cintura'} expr={f >= me ? 'desconfiado' : 'neutro'} />
    {f < on - 2 ? <TelaoTexto f={f} de={CAPA} linhas={[['ANDRÉ', 130]]} y={720} />
      : f < me - 2 ? <TelaoTexto f={f} de={on} linhas={[['€ 11 MILHÕES', 110]]} y={720} cor="#ffd640" />
      : <TelaoTexto f={f} de={me} linhas={[['SÓ METADE', 112]]} y={720} cor="#ffd640" />}
  </Palco>);
};

// 1 — coletiva do Napoli: NAPOLI -> OFICIAL -> calendário 31 DEZ
const s1 = (f) => {
  const na = wt(1, 'Napoli') - 3, of = wt(1, 'oficializou') - 3, ul = wt(1, 'ultimo') - 3, hit = hitDe(f, [na, of, ul]);
  const z = lerp(1.2, 1.05, easeOut(ramp(f, 0, 12))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1380 + kick(f, hit) * 9, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={['#3fa9f5', '#ffffff']} />
    <Atleta f={f} time={NAP} num="8" x={1104} y={2010} h={960} seed={8} {...AND} look={f >= of ? 0 : 0.5}
      gesto={f >= of ? 'acena' : 'segura'} expr={f >= ul ? 'sorriso' : f >= of ? 'curioso' : 'neutro'} />
    <Mesa y={1720} />
    {f < of - 2 ? <Placa nome="NAPOLI" cores={NAP.cores} x={1104} y={830} f={f} de={Math.max(2, na)} size={110} rot={-2} />
      : f < ul - 2 ? <TextoPalco f={f} t="OFICIAL" x={1104} y={820} de={of} size={150} rot={2} cor="#ffd640" />
      : <Calendario x={1104} y={1010} dia="31" mes="DEZ" s={1.2 + 0.12 * pulse(f, ul, 10)} />}
  </Palco>);
};

// 2 — vestiário do Corinthians: JUSTIÇA -> FGTS ATRASADO
const s2 = (f) => {
  const ju = wt(2, 'Justica') - 3, fg = wt(2, 'FGTS') - 3, hit = hitDe(f, [ju, fg]);
  const z = lerp(1.2, 1.06, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 100))), 1340 + kick(f, hit) * 9, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={COR.cores} />
    <Atleta f={f} time={COR} num="8" x={lerp(860, 980, ramp(f, 0, 40))} y={1990} h={900} seed={8} {...AND} look={0.6}
      gesto={f >= fg ? 'aponta' : f >= ju ? 'cintura' : 'segura'} expr={f >= fg ? 'bravo' : f >= ju ? 'desconfiado' : 'preocupado'} />
    <Pessoa f={f} x={1600} y={2040} h={860} seed={21} {...DIR} flip look={-0.7}
      gesto={f >= fg ? 'cabeca' : 'ombros'} expr={f >= fg ? 'choque' : 'curioso'} />
    {f < ju - 2 ? null : f < fg - 2 ? <TextoPalco f={f} t="JUSTIÇA" x={1104} y={800} de={ju} size={150} rot={-2} />
      : <TextoPalco f={f} t="FGTS ATRASADO" x={1104} y={800} de={fg} size={76} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 3 — conta: 70% -> 50%
const s3 = (f) => {
  const se = wt(3, 'setenta') - 3, ce = wt(3, 'cedeu') - 3, hit = hitDe(f, [se, ce]);
  const z = lerp(1.2, 1.06, easeOut(ramp(f, 0, 14))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1070, 1130, smooth(ramp(f, 0, 90))), 1330 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <ContaBg />
    {f < ce - 2 ? <TextoPalco f={f} t="70%" x={1104} y={880} de={Math.max(2, se)} size={230} rot={-2} />
      : <TextoPalco f={f} t="50%" x={1104} y={880} de={ce} size={230} rot={2} cor="#ffd640" />}
    <Pessoa f={f} x={780} y={2020} h={900} seed={21} {...DIR} look={0.7}
      gesto={f >= ce ? 'maos_peito' : 'punho'} expr={f >= ce ? 'preocupado' : 'sorriso'} />
    <Atleta f={f} time={NAP} num="8" x={1480} y={2050} h={860} seed={8} {...AND} flip look={-0.7}
      gesto={f >= ce ? 'comemora' : 'cintura'} expr={f >= ce ? 'sorriso' : 'neutro'} />
  </Palco>);
};

// 4 — estádio à tarde: R$ 33 MILHÕES
const s4 = (f) => {
  const tr = wt(4, 'trinta') - 3, co = wt(4, 'Corinthians') - 3, hit = hitDe(f, [tr, co]);
  const z = lerp(1.18, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1360 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="tarde">
    <Estadio f={f} luz="tarde" torcida={T_COR} pulo={0} />
    <Pessoa f={f} x={760} y={2030} h={880} seed={3} {...TORC} look={0.5}
      gesto={f >= co ? 'ombros' : 'aponta'} expr={f >= co ? 'desconfiado' : 'curioso'} />
    <Pessoa f={f} x={1460} y={2050} h={820} seed={4} {...TORC2} flip look={-0.5}
      gesto={f >= tr ? 'cintura' : 'segura'} expr={f >= tr ? 'preocupado' : 'neutro'} />
    {f < tr - 2 ? <Placa nome="CORINTHIANS" cores={COR.cores} x={1104} y={830} f={f} de={2} size={96} rot={-2} />
      : <TextoPalco f={f} t="R$ 33 MILHÕES" x={1104} y={800} de={tr} size={84} rot={2} cor="#ffd640" />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
