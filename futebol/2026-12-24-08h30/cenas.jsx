// BASTIDORES EP. 40 (só registro interno) — Botafogo rebaixado anuncia Paulo Pezzolano (24/12/2026 08h30).
import React from 'react';
import {INK, Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Vestiario, Telao, TelaoTexto, ContaBg, Coletiva, Mesa,
  Confete, Trofeu, Calendario, wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const BOT = time('BOTAFOGO');
const CRU = time('CRUZEIRO');
const VALL = {cores: ['#5b2a86', '#ffffff', '#5b2a86'], faixa: 'v'};
const T_COR = ['#111111', '#ffffff', '#111111', '#3a3a42'];
const TORC = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#17171d', calca: '#2b2b33'};
const TORC2 = {pele: '#7a4c33', cabelo: '#151010', penteado: 'curto', barba: true, roupa: '#f4f4f4', calca: '#17171d'};
const PEZ = {pele: '#e3b892', cabelo: '#2a1d14', penteado: 'curto', barba: true, roupa: '#17171d', calca: '#2b2b33'};
const CAPA = 34;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do botafoguense) -> coletiva: REBAIXADO -> PEZZOLANO
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="noite" desfoque={14}><Estadio f={f} luz="noite" torcida={T_COR} pulo={0} /></Palco>
    <Close f={f} {...TORC} expr={f < 14 ? 'preocupado' : 'curioso'} look={f < 18 ? 0 : -0.6} s={0.92} />
    <Texto f={f + 8} linhas={['BOTAFOGO JÁ', 'TEM *TÉCNICO*']} y={380} size={120} stagger={0} />
  </>);
  const g = f - CAPA, re = Math.max(CAPA, wt(0, 'rebaixado') - 3), pe = wt(0, 'Pezzolano') - 3, hit = hitDe(f, [re, pe]);
  const z = lerp(1.2, 1.05, easeOut(ramp(g, 0, 12))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 9, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={['#17171d', '#ffffff']} />
    <Pessoa f={f} x={1104} y={2010} h={1000} seed={21} {...PEZ} look={f >= pe ? 0 : 0.5}
      gesto={f >= pe ? 'acena' : 'cintura'} expr={f >= pe ? 'sorriso' : 'curioso'}/>
    <Mesa y={1720} />
    {f < pe - 2 ? <TextoPalco f={f} t="REBAIXADO" x={1104} y={830} de={re} size={150} rot={-2} />
      : <Placa nome="PEZZOLANO" cores={['#17171d', '#ffffff', '#17171d']} x={1104} y={830} f={f} de={pe} size={110} rot={2} />}
  </Palco>);
};

// 1 — vestiário do Botafogo: 43 ANOS -> NO LUGAR DO TITE
const s1 = (f) => {
  const qu = wt(1, 'quarenta') - 3, ti = wt(1, 'Tite') - 3, hit = hitDe(f, [qu, ti]);
  const z = lerp(1.2, 1.06, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 100))), 1340 + kick(f, hit) * 9, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={BOT.cores} />
    <Pessoa f={f} x={lerp(880, 1020, ramp(f, 0, 40))} y={1980} h={920} seed={21} {...PEZ} look={0.6}
      gesto={f >= ti ? 'aponta' : f >= qu ? 'punho' : 'segura'} expr={f >= ti ? 'desconfiado' : f >= qu ? 'sorriso' : 'neutro'} />
    <Atleta f={f} time={BOT} num="7" x={1620} y={2040} h={820} seed={9} pele="#7a4c33" cabelo="#151010" flip look={-0.7}
      gesto={f >= ti ? 'cabeca' : 'cintura'} expr={f >= ti ? 'choque' : 'curioso'} />
    {f < qu - 2 ? <TextoPalco f={f} t="URUGUAIO" x={1104} y={800} de={2} size={120} rot={-2} />
      : f < ti - 2 ? <TextoPalco f={f} t="43 ANOS" x={1104} y={800} de={qu} size={160} rot={2} cor="#ffd640" />
      : <TextoPalco f={f} t="NO LUGAR DO TITE" x={1104} y={800} de={ti} size={76} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 2 — estádio de dia: Cruzeiro comemora acesso, taça genérica -> CRUZEIRO -> 2022
const s2 = (f) => {
  const ac = wt(2, 'acesso') - 3, cr = wt(2, 'Cruzeiro') - 3, dd = wt(2, 'dois') - 3, hit = hitDe(f, [ac, cr, dd]);
  const z = lerp(1.18, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const pula = f >= cr ? Math.abs(Math.sin(f * 0.3)) * 50 : 0;
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1360 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={CRU.cores} pulo={f >= cr ? 1 : 0} />
    {f >= dd ? <Trofeu x={1104} y={1230 - 40 * easeOut(ramp(f, dd, dd + 10))} h={360} rot={3 * Math.sin(f * 0.15)} /> : null}
    <Atleta f={f} time={CRU} num="9" x={760} y={2010 - pula} h={860} seed={5} pele="#d9a77f" cabelo="#1b1410" look={0.5}
      gesto={f >= cr ? 'comemora' : 'cintura'} expr={f >= cr ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1450} y={2040} h={860} seed={21} {...PEZ} roupa="#1d4fa8" flip look={-0.5}
      gesto={f >= cr ? 'up' : 'aponta'} expr={f >= cr ? 'sorriso' : 'curioso'} />
    {f >= cr ? <Confete f={f + 60} de={cr} n={60} cores={['#1d4fa8', '#ffffff', '#ffd640']} /> : null}
    {f < ac - 2 ? null : f < cr - 2 ? <TextoPalco f={f} t="ACESSO" x={1104} y={800} de={ac} size={150} rot={-2} cor="#ffd640" />
      : f < dd - 2 ? <Placa nome="CRUZEIRO" cores={CRU.cores} x={1104} y={830} f={f} de={cr} size={110} rot={2} />
      : <TextoPalco f={f} t="2022" x={1104} y={780} de={dd} size={170} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 3 — telão à tarde: ESPANHA -> VALLADOLID -> 1ª DIVISÃO
const s3 = (f) => {
  const va = wt(3, 'Valladolid') - 3, pr = wt(3, 'primeira') - 3, hit = hitDe(f, [va, pr]);
  const z = lerp(1.18, 1.05, easeOut(ramp(f, 0, 12))) * (1 + 0.0014 * f) * (1 + 0.08 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1330 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="tarde">
    <Telao f={f} luz="tarde" torcida={VALL.cores} />
    <Atleta f={f} time={VALL} num="10" x={lerp(700, 980, ramp(f, 0, 35))} y={1990 - (f >= pr ? Math.abs(Math.sin(f * 0.3)) * 50 : 0)} h={860} seed={14}
      pele="#e8c09a" cabelo="#3a2a1c" look={0.6} {...(f < 30 ? {run: 1} : {gesto: f >= pr ? 'comemora' : 'aponta'})} expr={f >= pr ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1620} y={2060} h={760} seed={21} {...PEZ} roupa="#5b2a86" flip look={-0.6}
      gesto={f >= pr ? 'up' : 'cintura'} expr={f >= pr ? 'sorriso' : 'neutro'} />
    {f < va - 2 ? <TelaoTexto f={f} de={2} linhas={[['ESPANHA', 150]]} y={720} />
      : f < pr - 2 ? <TelaoTexto f={f} de={va} linhas={[['VALLADOLID', 120]]} y={720} cor="#ffd640" />
      : <TelaoTexto f={f} de={pr} linhas={[['1ª DIVISÃO', 120]]} y={720} cor="#ffd640" />}
  </Palco>);
};

// 4 — conta: calendário 2027 -> SE SUBIR, RENOVA
const s4 = (f) => {
  const vi = wt(4, 'vinte') - 3, re = wt(4, 'renova') - 3, hit = hitDe(f, [vi, re]);
  const z = lerp(1.2, 1.06, easeOut(ramp(f, 0, 14))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1070, 1130, smooth(ramp(f, 0, 100))), 1330 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <ContaBg />
    {f < vi - 2 ? <Placa nome="CONTRATO" cores={['#17171d', '#ffffff', '#17171d']} x={1104} y={830} f={f} de={2} size={100} rot={-2} />
      : f < re - 2 ? <Calendario x={1104} y={940} dia="2027" mes="DEZ" s={1.3 + 0.15 * pulse(f, vi, 10)} />
      : <Trofeu x={1104} y={1250 - 50 * easeOut(ramp(f, re, re + 10))} h={330} rot={3 * Math.sin(f * 0.15)} />}
    <Pessoa f={f} x={800} y={2020} h={900} seed={21} {...PEZ} look={0.7}
      gesto={f >= re ? 'comemora' : f >= vi ? 'aponta' : 'segura'} expr={f >= re ? 'sorriso' : f >= vi ? 'curioso' : 'neutro'} />
    <Pessoa f={f} x={1480} y={2050} h={760} seed={4} {...TORC2} flip look={-0.7}
      gesto={f >= re ? 'maos_peito' : 'cintura'} expr={f >= re ? 'desconfiado' : 'preocupado'} />
    {f >= re - 2 ? <TextoPalco f={f} t="SE SUBIR, RENOVA" x={1104} y={800} de={re} size={78} rot={2} cor="#ffd640" /> : null}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
