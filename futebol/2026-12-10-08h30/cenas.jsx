// BASTIDORES EP. 24 (só registro interno) — Jardine escolhe o Orlando City e o Flamengo segue sem técnico (10/12/2026 08h30).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Coletiva, Mesa, Prancheta, Pino, Seta,
  Vestiario, Brilho, INK, wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const FLA = time('FLAMENGO');
const ORL = ['#61259e', '#ffffff', '#61259e'];
const TIG = ['#f6b800', '#00539f', '#f6b800'];
const TOL = time('TOLUCA').cores;
const TORC_FLA = {pele: '#c98d62', cabelo: '#151010', penteado: 'curto', roupa: '#c8102e', calca: '#2e3a52'};
const TORC2 = {pele: '#f0c39a', cabelo: '#5a3a1e', penteado: 'longo', roupa: '#c8102e', calca: '#2e3a52'};
const TECNICO = {pele: '#e4b48c', cabelo: '#3a2414', penteado: 'curto', roupa: '#2a2f45', calca: '#1f2333', barba: true};
const TORCIDA = ['#c8102e', '#111111', '#c8102e', '#ffffff'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor rubro-negro) -> torcedor na frente do telão
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA} /></Palco>
    <Close f={f} {...TORC_FLA} expr={f < 12 ? 'curioso' : 'choque'} look={f < 18 ? 0 : -0.6} s={0.92} />
    <Texto f={f} linhas={['JARDINE TROCOU', 'O FLAMENGO PELOS *EUA*?']} y={400} size={110} stagger={0} />
  </>);
  const un = wt(0, 'Unidos') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, un]);
  const z = lerp(1.25, 1.06, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, un, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1250 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA} />
    <Pessoa f={f} x={1104} y={2060} h={880} {...TORC_FLA} seed={4} look={0}
      gesto={f >= un ? 'cabeca' : 'aponta'} expr={f >= un ? 'choque' : 'curioso'} />
    <TelaoTexto f={f} de={CAPA} linhas={[['RUMO AOS EUA?', 120]]} y={800} cor={f >= un ? '#ffd640' : '#ffffff'} />
  </Palco>);
};

// 1 — coletiva roxa: técnico genérico escolhe o Orlando City
const s1 = (f) => {
  const tr = wt(1, 'Trocou') - 3, or = wt(1, 'Orlando') - 3, hit = hitDe(f, [tr, or]);
  const z = lerp(1.2, 1.03, easeOut(ramp(f, 0, 16))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, or, 8));
  return (<Palco cam={[lerp(1000, 1180, smooth(ramp(f, 0, 60))), 1350 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Coletiva cores={ORL} />
    <Pessoa f={f} x={1104} y={1900} h={900} {...TECNICO} seed={21} look={f >= or ? 0 : -0.5}
      gesto={f >= or ? 'acena' : 'maos_peito'} expr={f >= or ? 'sorriso' : 'neutro'} />
    <Mesa y={1640} />
    {f < or - 2 ? (f >= tr - 2 && <TextoPalco f={f} t="TROCOU!" x={1104} y={800} de={tr} size={120} rot={-2} cor="#ffd640" />)
      : <Placa nome="ORLANDO CITY" cores={ORL} x={1104} y={820} f={f} de={or} size={80} rot={2} />}
  </Palco>);
};

// 2 — a conta do contrato: 1 ano x 3 anos
const s2 = (f) => {
  const um = wt(2, 'um') - 3, tr = wt(2, 'tres') - 3, hit = hitDe(f, [um, tr]);
  const z = lerp(1.15, 1.0, smooth(ramp(f, 0, 40))) * (1 + 0.0012 * f) * (1 + 0.11 * pulse(f, tr, 8));
  return (<Palco cam={[1104 + 15 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <ContaBg />
    <Pessoa f={f} x={1104} y={2080} h={860} {...TORC2} seed={6} look={f >= tr ? 0 : 0.5}
      gesto={f >= tr ? 'cabeca' : f >= um ? 'ombros' : 'segura'} expr={f >= tr ? 'choque' : f >= um ? 'preocupado' : 'neutro'} />
    {f >= tr && f < tr + 30 && <Brilho x={1104} y={820} r={90 * Math.sin((Math.PI * (f - tr)) / 30)} />}
    {f < tr - 2 ? (f >= um - 2 && <TextoPalco f={f} t="FLAMENGO: 1 ANO" x={1104} y={820} de={um} size={92} rot={-2} />)
      : <TextoPalco f={f} t="ORLANDO: 3 ANOS" x={1104} y={820} de={tr} size={92} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 3 — prancheta: as duas propostas do México riscadas
const s3 = (f) => {
  const ti = wt(3, 'Tigres') - 3, to = wt(3, 'Toluca') - 3, hit = hitDe(f, [ti, to]);
  const z = lerp(1.12, 0.98, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, hit, 8));
  const X = ({x, y, de}) => f >= de + 4 && (<g transform={`translate(${x},${y}) scale(${pop(f, de + 4)})`}>
    {[45, -45].map((a) => <rect key={a} x={-150} y={-24} width={300} height={48} rx={20} fill="#e0302e" stroke={INK} strokeWidth={8} transform={`rotate(${a})`} />)}</g>);
  return (<Palco cam={[1104 + 40 * Math.sin(f * 0.04), 1250 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Prancheta />
    <Pino f={f} x={1104} y={1700} cores={['#2a2f45', '#e4b48c']} de={0} s={110} />
    <Pino f={f} x={800} y={950} cores={TIG} de={ti} s={130} />
    <Pino f={f} x={1410} y={950} cores={TOL} de={to} s={130} />
    <Seta f={f} a={[1050, 1580]} b={[850, 1060]} de={ti} />
    <Seta f={f} a={[1160, 1580]} b={[1360, 1060]} de={to} />
    <X x={800} y={950} de={ti} /><X x={1410} y={950} de={to} />
    {f < to - 2 ? (f >= ti - 2 && <Placa nome="TIGRES" cores={TIG} x={1104} y={640} f={f} de={ti} size={100} rot={-2} />)
      : <Placa nome="TOLUCA" cores={TOL} x={1104} y={640} f={f} de={to} size={100} rot={2} />}
  </Palco>);
};

// 4 — vestiário do Flamengo: campeão sem técnico, Rui Borges no radar
const s4 = (f) => {
  const te = wt(4, 'tecnico') - 3, bo = wt(4, 'Borges') - 3, hit = hitDe(f, [te, bo]);
  const z = lerp(1.22, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0014 * f) * (1 + 0.1 * pulse(f, bo, 8));
  return (<Palco cam={[lerp(1180, 1050, smooth(ramp(f, 0, 60))), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Vestiario cores={FLA.cores} />
    <Atleta f={f} time={FLA} num="9" x={760} y={1980} h={860} seed={12} look={1}
      gesto={f >= bo ? 'cintura' : 'ombros'} expr={f >= bo ? 'curioso' : 'preocupado'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={FLA} num="10" x={1420} y={1980} h={860} seed={9} flip look={-1}
      gesto={f >= bo ? 'aponta' : 'cabeca'} expr={f >= bo ? 'desconfiado' : 'preocupado'} pele="#e4b48c" cabelo="#3a2414" />
    {f < bo - 2 ? (f >= te - 2 && <TextoPalco f={f} t="SEM TÉCNICO" x={1104} y={800} de={te} size={100} rot={-2} cor="#ffffff" />)
      : <Placa nome="RUI BORGES?" cores={['#1b7a46', '#ffffff']} x={1104} y={800} f={f} de={bo} size={84} rot={2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
