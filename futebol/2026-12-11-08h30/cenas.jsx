// BASTIDORES EP. 27 (só registro interno) — Flamengo sem técnico: Ceni, Dorival e Papa na lista; meta 4 de janeiro (11/12/2026 08h30).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Coletiva, Mesa, Prancheta, Pino, Seta,
  Vestiario, Calendario, Brilho, INK, wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const FLA = time('FLAMENGO');
const BAH = time('BAHIA').cores;
const SPC = time('SÃO PAULO').cores;
const IDV = ['#1b2a7a', '#111111', '#ffffff'];
const TORC_FLA = {pele: '#c98d62', cabelo: '#151010', penteado: 'curto', roupa: '#c8102e', calca: '#2e3a52'};
const TORC2 = {pele: '#f0c39a', cabelo: '#5a3a1e', penteado: 'longo', roupa: '#c8102e', calca: '#2e3a52'};
const TECNICO = {pele: '#e8bf9a', cabelo: '#6b6b6b', penteado: 'curto', roupa: '#2a2f45', calca: '#1f2333'};
const TORCIDA = ['#c8102e', '#111111', '#c8102e', '#ffffff'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor rubro-negro) -> torcedor no estádio
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA} /></Palco>
    <Close f={f} {...TORC_FLA} expr={f < 12 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['ROGÉRIO CENI', 'DE VOLTA AO *FLAMENGO*?']} y={400} size={110} stagger={0} />
  </>);
  const g = f - CAPA;
  const z = lerp(1.25, 1.06, easeOut(ramp(g, 0, 12))) * (1 + 0.0015 * g);
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1300 + kick(f, CAPA) * 10, z, null, kick(f, CAPA) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA} />
    <Pessoa f={f} x={1104} y={2060} h={880} {...TORC_FLA} seed={4} look={0} gesto="cabeca" expr="desconfiado" />
    <Placa nome="CENI?" cores={['#c8102e', '#111111']} x={1104} y={820} f={f} de={CAPA} size={110} rot={-2} />
  </Palco>);
};

// 1 — prancheta: a lista de três nomes
const s1 = (f) => {
  const tr = wt(1, 'tres') - 3, dv = wt(1, 'Dorival') - 3, pp = wt(1, 'Papa') - 3, hit = hitDe(f, [tr, dv, pp]);
  const z = lerp(1.08, 0.94, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, hit, 8));
  const nome = f >= pp - 2 ? ['PAPA', IDV, pp] : f >= dv - 2 ? ['DORIVAL', SPC, dv] : ['CENI', BAH, tr];
  return (<Palco cam={[1104 + 40 * Math.sin(f * 0.04), 1250 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Prancheta />
    <Pino f={f} x={1104} y={1720} cores={['#c8102e', '#111111']} de={0} s={110} />
    <Pino f={f} x={780} y={1060} cores={BAH} de={tr} s={130} />
    <Pino f={f} x={1104} y={1000} cores={SPC} de={dv} s={130} />
    <Pino f={f} x={1428} y={1060} cores={IDV} de={pp} s={130} />
    <Seta f={f} a={[1040, 1600]} b={[830, 1170]} de={tr} />
    <Seta f={f} a={[1104, 1590]} b={[1104, 1120]} de={dv} />
    <Seta f={f} a={[1170, 1600]} b={[1380, 1170]} de={pp} />
    {f >= tr - 2 && <Placa key={nome[0]} nome={nome[0]} cores={nome[1]} x={1104} y={760} f={f} de={nome[2]} size={100} rot={-2} />}
  </Palco>);
};

// 2 — coletiva tricolor: técnico genérico, conversa com Bap e o contrato com o Bahia
const s2 = (f) => {
  const bp = wt(2, 'Bap') - 3, ba = wt(2, 'Bahia') - 3, hit = hitDe(f, [bp, ba]);
  const z = lerp(1.2, 1.03, easeOut(ramp(f, 0, 16))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, ba, 8));
  return (<Palco cam={[lerp(1000, 1180, smooth(ramp(f, 0, 70))), 1350 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Coletiva cores={['#1d4fa8', '#ffffff']} />
    <Pessoa f={f} x={1104} y={1900} h={900} {...TECNICO} seed={21} look={f >= ba ? 0 : -0.5}
      gesto={f >= ba ? 'ombros' : f >= bp ? 'aponta' : 'maos_peito'} expr={f >= ba ? 'preocupado' : f >= bp ? 'sorriso' : 'neutro'} />
    <Mesa y={1640} />
    {f < ba - 2 ? (f >= bp - 2 && <TextoPalco f={f} t="CONVERSOU COM BAP" x={lerp(1000, 1180, smooth(ramp(f, 0, 70)))} y={820} de={bp} size={72} rot={-2} cor="#ffd640" />)
      : <TextoPalco f={f} t="BAHIA ATÉ DEZ/2027" x={lerp(1000, 1180, smooth(ramp(f, 0, 70)))} y={820} de={ba} size={72} rot={2} cor="#ffffff" />}
  </Palco>);
};

// 3 — telão: Dorival sai do São Paulo; Papa no Del Valle
const s3 = (f) => {
  const sp = wt(3, 'Paulo') - 3, pa = wt(3, 'Papa') - 3, hit = hitDe(f, [sp, pa]);
  const z = lerp(1.25, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA} />
    <Pessoa f={f} x={1104} y={2060} h={880} {...TORC2} seed={6} look={0}
      gesto={f >= pa ? 'cintura' : f >= sp ? 'aponta' : 'segura'} expr={f >= pa ? 'curioso' : f >= sp ? 'choque' : 'neutro'} />
    {f < pa - 2 ? <TelaoTexto f={f} de={Math.max(0, sp)} linhas={[['DORIVAL', 120], ['SAI DO SÃO PAULO', 86]]} y={720} />
      : <TelaoTexto f={f} de={pa} linhas={[['PAPA', 120], ['INDEPENDIENTE DEL VALLE', 64]]} y={720} cor="#ffd640" />}
  </Palco>);
};

// 4 — vestiário do Flamengo + calendário: técnico até 4 de janeiro
const s4 = (f) => {
  const te = wt(4, 'tecnico') - 3, qu = wt(4, 'quatro') - 3, hit = hitDe(f, [te, qu]);
  const z = lerp(1.22, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0014 * f) * (1 + 0.1 * pulse(f, qu, 8));
  return (<Palco cam={[lerp(1180, 1050, smooth(ramp(f, 0, 60))), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Vestiario cores={FLA.cores} />
    <Atleta f={f} time={FLA} num="9" x={800} y={1980} h={860} seed={12} look={1}
      gesto={f >= qu ? 'comemora' : 'ombros'} expr={f >= qu ? 'sorriso' : 'preocupado'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={FLA} num="10" x={1410} y={1980} h={860} seed={9} flip look={-1}
      gesto={f >= qu ? 'aponta' : 'cabeca'} expr={f >= qu ? 'curioso' : 'preocupado'} pele="#e4b48c" cabelo="#3a2414" />
    {f < qu - 2 ? (f >= te - 2 && <TextoPalco f={f} t="PRAZO?" x={1104} y={800} de={te} size={120} rot={-2} cor="#ffffff" />)
      : <g transform={`translate(1104,980) scale(${pop(f, qu)})`}><Calendario x={0} y={0} dia={4} mes="JAN" s={1.25} /></g>}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
