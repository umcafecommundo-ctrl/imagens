// BASTIDORES EP. 17 — Flamengo avança por André Jardine (04/12/2026 18h). f = quadro local (30 fps).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, Selo, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Coletiva, Mesa, ContaBg,
  Vestiario, Trofeu, Foco, Confete, wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const FLA = time('FLAMENGO');
const VERM = '#c8102e';
const TORC_FLA = {pele: '#c98d62', cabelo: '#151010', penteado: 'curto', roupa: VERM, calca: '#1d1d24'};
const TORC_FLA2 = {pele: '#f0c8a0', cabelo: '#3a2414', penteado: 'longo', roupa: '#111111', calca: '#3e4a6b'};
const TEC = {pele: '#e8bf98', cabelo: '#2a1a10', penteado: 'curto', roupa: '#2a2f3a', calca: '#1d1d24', barba: '#2a1a10'};
const TORCIDA = [VERM, '#111111', '#ffffff'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor rubro-negro) + estádio à noite: torcedores e a pergunta "NOVO TÉCNICO?"
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA} /></Palco>
    <Close f={f} {...TORC_FLA} expr={f < 10 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Selo f={f} t="BASTIDORES · EP. 17" y={300} size={64} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['JARDINE NO', '*FLAMENGO*?']} y={430} size={124} stagger={0} />
  </>);
  const fl = wt(0, 'Flamengo') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, fl]);
  const z = lerp(1.3, 1.1, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, fl, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(g * 0.05), 1420 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA} />
    <Pessoa f={f} x={790} y={2050} h={880} {...TORC_FLA} seed={4} look={1} gesto={f >= fl ? 'punho' : 'aponta'}
      expr={f >= fl ? 'desconfiado' : 'curioso'} />
    <Pessoa f={f} x={1420} y={2060} h={860} {...TORC_FLA2} seed={7} flip look={-1} gesto={f >= fl ? 'ombros' : 'cintura'}
      expr={f >= fl ? 'preocupado' : 'neutro'} />
    <TextoPalco f={f} t="NOVO TÉCNICO?" x={1104} y={900} de={CAPA} size={96} rot={-3} cor="#ffd640" />
  </Palco>);
};

// 1 — telão: SAIU JARDIM -> ALVO: JARDINE -> BAP NEGOCIA
const s1 = (f) => {
  const ja = wt(1, 'Jardim') - 3, pr = wt(1, 'procurou') - 3, bp = wt(1, 'Bap') - 3, hit = hitDe(f, [ja, pr, bp]);
  const z = lerp(0.98, 1.08, smooth(ramp(f, 0, bp + 10))) * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, bp, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.04), 1340 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="tarde" torcida={TORCIDA} />
    <Pessoa f={f} x={780} y={2070} h={880} {...TORC_FLA} seed={3} look={1} gesto={f >= bp ? 'aponta' : f >= pr ? 'cabeca' : 'cintura'}
      expr={f >= bp ? 'curioso' : f >= pr ? 'choque' : 'preocupado'} />
    <Pessoa f={f} x={1420} y={2070} h={860} {...TORC_FLA2} seed={8} flip look={-1} gesto={f >= pr ? 'maos_peito' : 'ombros'}
      expr={f >= pr ? 'sorriso' : 'desconfiado'} />
    {f < pr - 2 ? <TelaoTexto f={f} de={Math.max(0, ja)} linhas={[['SAIU: JARDIM', 105]]} y={770} />
      : f < bp - 2 ? <TelaoTexto f={f} de={pr} linhas={[['ALVO:', 100], ['JARDINE', 140]]} y={700} cor="#ffd640" />
        : <TelaoTexto f={f} de={bp} linhas={[['BAP NEGOCIA', 100]]} y={770} />}
  </Palco>);
};

// 2 — coletiva: o técnico (boneco genérico) com a placa ANDRÉ JARDINE -> LIVRE!
const s2 = (f) => {
  const jd = 0, lv = wt(2, 'livre') - 3, ac = wt(2, 'acordo') - 3, hit = hitDe(f, [lv, ac]);
  const z = lerp(1.25, 1.12, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, lv, 8));
  return (<Palco cam={[1104, 1180 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={[VERM, '#111111']} />
    <Pessoa f={f} x={1104} y={1800} h={900} seed={11} {...TEC} expr={f >= ac ? 'sorriso' : f >= lv ? 'curioso' : 'neutro'}
      look={f < lv ? 0.4 : -0.3} gesto={f >= ac ? 'acena' : f >= lv ? 'up' : 'maos_peito'} sombra={false} />
    <Mesa y={1700} />
    {f < lv - 2 ? <Placa nome="ANDRÉ JARDINE" cores={FLA.cores} x={1104} y={760} f={f} de={jd} size={92} rot={-2} />
      : <TextoPalco f={f} t="LIVRE!" x={1104} y={760} de={lv} size={160} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 3 — conta: 3 taças genéricas (tricampeão mexicano pelo América)
const s3 = (f) => {
  const me = wt(3, 'Mexico') - 3, am = wt(3, 'America') - 3, tr = wt(3, 'tres') - 3, hit = hitDe(f, [am, tr]);
  const z = lerp(1.08, 0.96, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, tr, 8));
  return (<Palco cam={[1104 - 25 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <ContaBg />
    {f >= tr - 2 && <Foco x={1440} y={1450} r={480} k={0.35} />}
    {[0, 1, 2].map((i) => f >= tr - 2 + i * 4 &&
      <Trofeu key={i} x={1180 + i * 165} y={1580} h={200 * pop(f, tr - 2 + i * 4)} />)}
    <Pessoa f={f} x={900} y={2050} h={1000} seed={11} {...TEC} look={1} gesto={f >= tr ? 'comemora' : f >= am ? 'aponta' : 'cintura'}
      expr={f >= tr ? 'sorriso' : 'curioso'} />
    {f >= tr && <Confete f={f} de={tr} />}
    {f < am - 2 ? (f >= me - 2 && <TextoPalco f={f} t="MÉXICO" x={1104} y={820} de={Math.max(0, me)} size={130} rot={-2} />)
      : f < tr - 2 ? <Placa nome="AMÉRICA" cores={['#f2c500', '#1d2c6b']} x={1104} y={820} f={f} de={am} size={100} rot={2} />
        : <TextoPalco f={f} t="TRICAMPEÃO" x={1104} y={820} de={tr} size={112} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 4 — vestiário do Flamengo: PROPOSTA? -> AINDA NÃO -> CONCEIÇÃO MAIS LONGE
const s4 = (f) => {
  const of = wt(4, 'oficial') - 3, ai = wt(4, 'Ainda') - 3, co = wt(4, 'Conceicao') - 3, hit = hitDe(f, [of, ai, co]);
  const z = lerp(1.18, 1.04, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, ai, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={FLA.cores} />
    <Atleta f={f} time={FLA} x={790} y={1840} h={860} seed={2} num="10" look={0.6} gesto={f >= co ? 'ombros' : f >= ai ? 'cabeca' : 'cintura'}
      expr={f >= co ? 'desconfiado' : f >= ai ? 'choque' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={FLA} x={1410} y={1850} h={860} seed={6} num="9" flip look={-0.6} gesto={f >= ai ? 'maos_peito' : 'aponta'}
      expr={f >= co ? 'curioso' : f >= ai ? 'preocupado' : 'neutro'} pele="#e4b48c" cabelo="#3a2414" />
    {f < ai - 2 ? <TextoPalco f={f} t="PROPOSTA?" x={1104} y={780} de={Math.max(0, of)} size={140} rot={-2} />
      : f < co - 2 ? <TextoPalco f={f} t="AINDA NÃO" x={1104} y={780} de={ai} size={140} rot={2} cor="#ffd640" />
        : <Placa nome="CONCEIÇÃO: + LONGE" cores={['#1d1d24', '#ffffff']} x={1104} y={780} f={f} de={co} size={62} rot={-2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
