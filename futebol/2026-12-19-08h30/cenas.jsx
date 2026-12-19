// BASTIDORES EP. 37 (só registro interno) — Palmeiras acerta Lucas Barbosa, do Bragantino (19/12/2026 08h30).
import React from 'react';
import {INK, Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Vestiario, Coletiva, Mesa, Telao, TelaoTexto,
  wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const PAL = time('PALMEIRAS'), BRA = time('BRAGANTINO'), SAN = time('SANTOS');
const TORC = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#1b6b3a', calca: '#2a2d3a'};
const T_PAL = ['#1b6b3a', '#ffffff', '#1b6b3a', '#ffffff'], T_BRA = ['#ffffff', '#d4282c', '#ffffff', '#111111'];
const LUCAS = {pele: '#8a5a3c', cabelo: '#151010'};
const CAPA = 34;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor do Palmeiras) -> estádio: R$ 45 MI -> SANTOS
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="noite" torcida={T_PAL} pulo={0} /></Palco>
    <Close f={f} {...TORC} expr={f < 14 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f + 8} linhas={['R$ 45 MILHÕES', 'REVELADO PELO *SANTOS*']} y={380} size={94} stagger={0} />
  </>);
  const g = f - CAPA, qa = wt(0, 'quarenta') - 3, sa = wt(0, 'Santos') - 3, hit = hitDe(f, [CAPA, qa, sa]);
  const z = lerp(1.2, 1.05, easeOut(ramp(g, 0, 12))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 9, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_PAL} pulo={f < sa ? 1 : 0} />
    <Pessoa f={f} x={760} y={2010} h={860} seed={3} {...TORC} look={0.6} gesto={f >= sa ? 'cabeca' : 'comemora'}
      expr={f >= sa ? 'desconfiado' : 'sorriso'} />
    <Pessoa f={f} x={1450} y={2020} h={840} seed={11} pele="#e8bd96" cabelo="#3a2a1e" penteado="curto" roupa="#ffffff" calca="#111111" flip look={-0.6}
      gesto={f >= sa ? 'aponta' : 'cintura'} expr={f >= sa ? 'sorriso' : 'curioso'} />
    {f < qa - 2 ? <Placa nome="PALMEIRAS" cores={PAL.cores} x={1104} y={820} f={f} de={CAPA} size={110} rot={-2} />
      : f < sa - 2 ? <TextoPalco f={f} t="R$ 45 MI" x={1104} y={820} de={qa} size={170} rot={2} cor="#ffd640" />
      : <Placa nome="SANTOS" cores={SAN.cores} x={1104} y={820} f={f} de={sa} size={110} rot={-2} />}
  </Palco>);
};

// 1 — coletiva: LUCAS BARBOSA (camisa do Bragantino) -> BRAGANTINO -> 25 ANOS
const s1 = (f) => {
  const lu = wt(1, 'Lucas') - 3, br = wt(1, 'Bragantino') - 3, vi = wt(1, 'vinte') - 3, hit = hitDe(f, [lu, br, vi]);
  const z = lerp(1.2, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1070, 1130, smooth(ramp(f, 0, 110))), 1330 + kick(f, hit) * 9, z * 0.95, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={['#d4282c', '#ffffff']} />
    <Atleta f={f} time={BRA} num="" x={1104} y={1990} h={940} seed={31} {...LUCAS} look={f >= vi ? 0 : f >= br ? 0.6 : -0.5}
      gesto={f >= vi ? 'punho' : f >= br ? 'acena' : 'maos_peito'} expr={f >= vi ? 'sorriso' : f >= br ? 'curioso' : 'neutro'} />
    <Mesa y={1850} />
    {f < lu - 2 ? null : f < br - 2 ? <TextoPalco f={f} t="LUCAS BARBOSA" x={1104} y={800} de={lu} size={86} rot={-2} />
      : f < vi - 2 ? <Placa nome="BRAGANTINO" cores={BRA.cores} x={1104} y={800} f={f} de={br} size={110} rot={2} />
      : <TextoPalco f={f} t="25 ANOS" x={1104} y={800} de={vi} size={160} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 2 — sala da diretoria: contrato na mesa -> 80% -> 5 TEMPORADAS
const Diretoria = ({f}) => (<g>
  <rect x={0} y={0} width={2208} height={1560} fill="#2f4a3a" />
  {Array.from({length: 6}, (_, i) => <rect key={i} x={i * 380 + 40} y={260} width={300} height={900} rx={10} fill="#3c5a48" stroke={INK} strokeWidth={8} />)}
  <rect x={760} y={340} width={690} height={420} rx={14} fill="#a9d6ee" stroke={INK} strokeWidth={10} />
  <line x1={1105} y1={340} x2={1105} y2={760} stroke={INK} strokeWidth={8} /><line x1={760} y1={550} x2={1450} y2={550} stroke={INK} strokeWidth={8} />
  <rect x={0} y={1560} width={2208} height={648} fill="#5a3b26" />
  {Array.from({length: 12}, (_, i) => <line key={i} x1={i * 200} y1={1560} x2={i * 200 - 120} y2={2208} stroke="#4a2f1e" strokeWidth={8} />)}
</g>);
const Contrato = ({f, x, y, ass}) => (<g transform={`translate(${x},${y}) rotate(-4)`}>
  <rect x={-230} y={-160} width={460} height={320} rx={10} fill="#fbf7ec" stroke={INK} strokeWidth={8} />
  {[0, 1, 2, 3].map((i) => <rect key={i} x={-180} y={-110 + i * 50} width={i === 3 ? 200 : 360} height={18} rx={8} fill="#b9b2a0" />)}
  <path d={`M -170 110 q 40 ${-40 * ass} 80 0 t 80 0 t ${80 * ass} 0`} fill="none" stroke="#1d3f8f" strokeWidth={9} strokeLinecap="round" />
</g>);
const s2 = (f) => {
  const ac = wt(2, 'acerto') - 3, oi = wt(2, 'oitenta') - 3, ci = wt(2, 'cinco') - 3, hit = hitDe(f, [ac, oi, ci]);
  const z = lerp(1.16, 1.03, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.04), 1360 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Diretoria f={f} />
    <Pessoa f={f} x={720} y={1990} h={880} seed={8} pele="#e4b48c" cabelo="#9a9a9a" penteado="curto" roupa="#1b6b3a" calca="#1c2233" oculos
      look={0.8} gesto={f >= ci ? 'comemora' : f >= oi ? 'aponta' : 'segura'} expr={f >= ci ? 'sorriso' : f >= oi ? 'curioso' : 'neutro'} />
    <Pessoa f={f} x={1490} y={1990} h={880} seed={21} pele="#c98d62" cabelo="#1b1410" penteado="careca" roupa="#d4282c" calca="#1c2233" flip
      look={-0.8} gesto={f >= ci ? 'acena' : 'cintura'} expr={f >= ci ? 'sorriso' : 'desconfiado'} />
    <rect x={700} y={1640} width={810} height={60} rx={10} fill="#3a2a1e" stroke={INK} strokeWidth={9} />
    <rect x={740} y={1700} width={730} height={420} fill="#2a1d14" stroke={INK} strokeWidth={9} />
    <Contrato f={f} x={1104} y={1560} ass={smooth(ramp(f, ci - 6, ci + 10))} />
    {f < ac - 2 ? null : f < oi - 2 ? <TextoPalco f={f} t="ACERTADO" x={1104} y={820} de={ac} size={130} rot={-2} />
      : f < ci - 2 ? <TextoPalco f={f} t="80%" x={1104} y={820} de={oi} size={210} rot={2} cor="#ffd640" />
      : <TextoPalco f={f} t="5 TEMPORADAS" x={1104} y={820} de={ci} size={88} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 3 — telão: 50 JOGOS -> 9 GOLS -> 10 ASSISTÊNCIAS
const s3 = (f) => {
  const ci = wt(3, 'cinquenta') - 3, no = wt(3, 'nove') - 3, de = wt(3, 'dez') - 3, hit = hitDe(f, [ci, no, de]);
  const z = lerp(1.16, 1.02, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1330 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dia">
    <Telao f={f} luz="tarde" torcida={T_BRA} />
    <Atleta f={f} time={BRA} num="" x={lerp(760, 880, ramp(f, 0, no))} y={1990} h={860} seed={31} {...LUCAS} look={1}
      {...(f < no ? {run: 1} : {gesto: f >= de ? 'aponta' : 'comemora'})} expr={f >= de ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1480} y={2020} h={820} seed={9} {...TORC} flip look={-0.5} gesto={f >= de ? 'up' : 'maos_peito'}
      expr={f >= de ? 'choque' : 'curioso'} />
    {f < ci - 2 ? <TelaoTexto f={f} de={0} linhas={[['EM 2026', 170]]} y={760} />
      : f < no - 2 ? <TelaoTexto f={f} de={ci} linhas={[['50', 200], ['JOGOS', 140]]} y={720} />
      : f < de - 2 ? <TelaoTexto f={f} de={no} linhas={[['9', 200], ['GOLS', 140]]} y={720} cor="#ffd640" />
      : <TelaoTexto f={f} de={de} linhas={[['10', 200], ['ASSISTÊNCIAS', 110]]} y={720} cor="#ffd640" />}
  </Palco>);
};

// 4 — vestiário do Bragantino: o jovem ERICK BELÉ chega -> RECOMPRA
const s4 = (f) => {
  const br = wt(4, 'Bragantino') - 3, be = wt(4, 'Bele') - 3, re = wt(4, 'recompra') - 3, hit = hitDe(f, [br, be, re]);
  const z = lerp(1.2, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1140, 1080, smooth(ramp(f, 0, 90))), 1330 + kick(f, hit) * 9, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={BRA.cores} />
    <Atleta f={f} time={BRA} num="" x={820} y={1960} h={940} seed={41} pele="#e8bd96" cabelo="#3a2a1e" look={0.6}
      gesto={f >= be ? 'acena' : 'cintura'} expr={f >= be ? 'sorriso' : 'curioso'} />
    <Atleta f={f} time={PAL} num="" x={lerp(1700, 1420, smooth(ramp(f, 0, be)))} y={1990} h={860} seed={42} flip pele="#6b4530" cabelo="#151010" look={-0.6}
      {...(f < be ? {walk: 0.6} : {gesto: f >= re ? 'maos_peito' : 'acena'})} expr={f >= re ? 'desconfiado' : 'sorriso'} />
    {f < be - 2 ? <Placa nome="BRAGANTINO" cores={BRA.cores} x={1104} y={800} f={f} de={Math.max(0, br)} size={110} rot={-2} />
      : f < re - 2 ? <TextoPalco f={f} t="ERICK BELÉ" x={1104} y={800} de={be} size={108} rot={2} />
      : <TextoPalco f={f} t="RECOMPRA" x={1104} y={800} de={re} size={130} rot={-2} cor="#ffd640" />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
