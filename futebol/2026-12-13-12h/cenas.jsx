// BASTIDORES EP. 31 (só registro interno) — Joaquín Papa novo técnico do Flamengo (13/12/2026 12h).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Coletiva, Mesa,
  Vestiario, Prancheta, Pino, Seta, Trofeu, Confete, wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const FLA = time('FLAMENGO');
const VALLE = ['#1d3f9a', '#111111', '#ffffff'];
const TORC_FLA = {pele: '#c98d62', cabelo: '#151010', penteado: 'curto', roupa: '#c8102e', calca: '#2e3a52'};
const TECNICO = {pele: '#e8c09a', cabelo: '#2a2420', penteado: 'curto', roupa: '#1e2530', calca: '#1e2530', barba: true};
const TORCIDA = ['#c8102e', '#111111', '#c8102e', '#ffffff'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor rubro-negro) -> coletiva: o anúncio do uruguaio
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Coletiva cores={['#c8102e', '#111111']} /></Palco>
    <Close f={f} {...TORC_FLA} expr={f < 14 ? 'curioso' : 'desconfiado'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['PAPA DÁ CERTO', 'NO *FLAMENGO*?']} y={400} size={112} stagger={0} />
  </>);
  const ur = wt(0, 'uruguaio') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, ur]);
  const z = lerp(1.25, 1.06, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, ur, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(g * 0.05), 1340 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={['#c8102e', '#111111']} />
    <Pessoa f={f} x={1104} y={1800} h={900} seed={21} {...TECNICO} expr={f >= ur ? 'sorriso' : 'neutro'}
      look={f < ur ? 0.4 : -0.3} gesto={f >= ur ? 'acena' : 'maos_peito'} sombra={false} />
    <Mesa y={1700} />
    {f < ur - 2 ? <Placa nome="TÉCNICO NOVO" cores={FLA.cores} x={1104} y={820} f={f} de={CAPA} size={80} rot={-2} />
      : <Placa nome="JOAQUÍN PAPA" cores={['#5aa9e6', '#ffffff', '#ffffff']} x={1104} y={820} f={f} de={ur} size={96} rot={2} />}
  </Palco>);
};

// 1 — estádio: 40 anos, vinha do Independiente del Valle
const s1 = (f) => {
  const qu = wt(1, 'quarenta') - 3, iv = wt(1, 'Independiente') - 3, eq = wt(1, 'Equador') - 3, hit = hitDe(f, [qu, iv, eq]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1000, 1180, smooth(ramp(f, 0, 60))), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="dia">
    <Estadio f={f} luz="dia" torcida={['#1d3f9a', '#111111', '#ffffff']} />
    <Atleta f={f} time={{cores: VALLE, faixa: 'v'}} num="8" x={780} y={2040} h={820} seed={7} look={1} run={f >= iv ? 0.6 : 0}
      gesto={f >= iv ? 'run' : 'cintura'} expr="curioso" pele="#8a5a3c" cabelo="#151010" />
    <Pessoa f={f} x={1380} y={2050} h={880} seed={21} {...TECNICO} expr={f >= iv ? 'curioso' : 'neutro'}
      look={-0.8} gesto={f >= iv ? 'aponta' : 'cintura'} flip />
    {f < iv - 2 ? (f >= qu - 2 && <TextoPalco f={f} t="40 ANOS" x={1104} y={800} de={qu} size={170} rot={-2} />)
      : (f < eq - 2 ? <Placa nome="DEL VALLE" cores={VALLE} x={1104} y={800} f={f} de={iv} size={110} rot={2} />
        : <Placa nome="EQUADOR" cores={['#f5c400', '#1d3f9a', '#1d3f9a']} x={1104} y={800} f={f} de={eq} size={110} rot={-2} />)}
  </Palco>);
};

// 2 — telão: duas temporadas, até o fim de 2028
const s2 = (f) => {
  const te = wt(2, 'temporadas') - 3, oi = wt(2, 'oito') - 3, hit = hitDe(f, [te, oi]);
  const z = lerp(1.25, 1.06, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA} />
    <Pessoa f={f} x={1104} y={2060} h={880} {...TORC_FLA} seed={4} look={0}
      gesto={f >= oi ? 'punho' : 'maos_peito'} expr={f >= oi ? 'sorriso' : 'curioso'} />
    {f < oi - 2 ? (f >= te - 2 && <TelaoTexto f={f} de={te} linhas={[['2 TEMPORADAS', 120]]} y={790} />)
      : <TelaoTexto f={f} de={oi} linhas={[['ATÉ 2028', 160]]} y={780} cor="#ffd640" />}
  </Palco>);
};

// 3 — prancheta: fã de Bielsa + Barroca coordenador técnico
const s3 = (f) => {
  const bi = wt(3, 'Bielsa') - 3, ba = wt(3, 'Barroca') - 3, hit = hitDe(f, [bi, ba]);
  const z = lerp(1.15, 1.0, easeOut(ramp(f, 0, 16))) * (1 + 0.0013 * f) * (1 + 0.08 * pulse(f, hit, 8));
  const P = [[700, 1500], [1104, 1600], [1508, 1500], [820, 1150], [1388, 1150], [1104, 900]];
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.04), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    {P.map(([x, y], i) => <Pino key={i} f={f} x={x} y={y} cores={FLA.cores} de={2 + i * 3} />)}
    <Seta f={f} a={[820, 1150]} b={[1050, 920]} de={bi} />
    <Seta f={f} a={[1508, 1500]} b={[1400, 1200]} de={bi + 6} />
    <Seta f={f} a={[1104, 1600]} b={[1104, 1250]} de={ba} cor="#ffffff" />
    {f < ba - 2 ? (f >= bi - 2 && <Placa nome="FÃ DE BIELSA" cores={['#5aa9e6', '#ffffff', '#ffffff']} x={1104} y={780} f={f} de={bi} size={100} rot={-2} />)
      : <Placa nome="BARROCA" cores={FLA.cores} x={1104} y={780} f={f} de={ba} size={120} rot={2} />}
  </Palco>);
};

// 4 — vestiário: a missão é comandar o campeão brasileiro
const s4 = (f) => {
  const co = wt(4, 'comandar') - 3, ca = wt(4, 'campeao') - 3, hit = hitDe(f, [co, ca]);
  const z = lerp(1.0, 1.12, smooth(ramp(f, 0, 90))) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 15 * Math.sin(f * 0.04), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="golden">
    <Vestiario cores={FLA.cores} />
    <Atleta f={f} time={FLA} num="10" x={620} y={1800} h={800} seed={12} look={1} gesto={f >= ca ? 'comemora' : 'cintura'}
      expr={f >= ca ? 'sorriso' : 'curioso'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={FLA} num="9" x={1588} y={1800} h={800} seed={6} flip look={-1}
      gesto={f >= ca ? 'comemora' : 'maos_peito'} expr={f >= ca ? 'sorriso' : 'neutro'} pele="#8a5a3c" cabelo="#151010" />
    <Pessoa f={f} x={1104} y={1840} h={880} seed={21} {...TECNICO} expr={f >= co ? 'sorriso' : 'curioso'}
      look={0} gesto={f >= ca ? 'segura' : 'aponta'} />
    {f >= ca - 2 && <Trofeu x={1104} y={1620} h={260} s={pop(f, ca - 2)} />}
    {f < ca - 2 ? (f >= co - 2 && <Placa nome="A MISSÃO" cores={FLA.cores} x={1104} y={780} f={f} de={co} size={110} rot={-2} />)
      : <TextoPalco f={f} t="CAMPEÃO" x={1104} y={780} de={ca} size={170} rot={2} cor="#ffd640" />}
    <Confete f={f} x={1104} y={500} de={ca} n={60} larg={1200} seed="s4" />
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
