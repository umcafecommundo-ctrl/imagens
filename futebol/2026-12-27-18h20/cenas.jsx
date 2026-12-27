// FIM DE JOGO EP. 28 (só registro interno) — Premier League: Crystal Palace 1x1 Arsenal (27/12/2026 18h20).
import React from 'react';
import {Palco, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta, ContaBg,
  Gol, Goleiro, Bola, BolaVoo, LinhasVel, wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const ARS = time('ARSENAL'), CRY = time('CRYSTAL PALACE'), MCI = time('MANCHESTER CITY');
const TORC_ARS = {pele: '#e8c09a', cabelo: '#2a1a10', penteado: 'curto', roupa: '#db0007', calca: '#ffffff'};
const T_MIX = ['#1b458f', '#c4122e', '#db0007', '#ffffff'];
const GK_CRY = {cores: ['#f2c200', '#111111', '#111111']};
const GK_ARS = {cores: ['#2a9a4a', '#111111', '#111111']};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (torcedor do Arsenal) -> telão 1 x 1, jogador do Arsenal lamenta
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="noite" torcida={T_MIX} /></Palco>
    <Close f={f} {...TORC_ARS} expr={f < 14 ? 'preocupado' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f + 8} linhas={['O LÍDER', '*TROPEÇOU*']} y={390} size={120} maxw={920} stagger={0} />
  </>);
  const g = f - CAPA, en = wt(0, 'encostou') - 3, hit = hitDe(f, [CAPA, en]);
  const z = lerp(1.22, 1.02, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Telao f={f} luz="noite" torcida={T_MIX} />
    <Atleta f={f} time={ARS} num="" x={760} y={2060} h={860} seed={81} look={1} gesto="cabeca" expr={f >= en ? 'choque' : 'preocupado'} pele="#e8c09a" cabelo="#2a1a10" />
    <Atleta f={f} time={CRY} num="" x={1460} y={2060 - Math.abs(Math.sin(g * 0.3)) * 40} h={860} seed={82} flip look={-1}
      gesto="comemora" expr="sorriso" pele="#5a3422" cabelo="#0c0808" />
    {f < en - 2 ? <TelaoTexto f={f} de={CAPA} linhas={[['1 x 1', 170]]} y={860} cor="#ffd640" />
      : <TextoPalco f={f} t="CITY ENCOSTOU" x={1104} y={880} de={en} size={110} rot={-2} cor="#6cabdd" />}
  </Palco>);
};

// 1 — Havertz abre o placar (estádio à noite, gol à direita)
const s1 = (f) => {
  const se = wt(1, 'segundo') - 3, ha = wt(1, 'Havertz') - 3, entra = ha + 10, pl = wt(1, 'placar') - 3, hit = hitDe(f, [se, ha, entra]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0011 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const corre = f < ha - 3;
  const xa = corre ? lerp(700, 1060, ramp(f, 0, Math.max(1, ha - 3))) : 1060;
  const pula = f >= entra + 4 ? Math.abs(Math.sin((f - entra) * 0.3)) * 50 : 0;
  return (<Palco cam={[lerp(980, 1200, smooth(ramp(f, 0, entra))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_MIX} />
    <Gol x={1580} base={1660} estufa={f >= entra ? Math.max(0, 1 - (f - entra) / 12) : 0} />
    <Goleiro f={f} time={GK_CRY} x={f >= ha ? lerp(1560, 1480, ramp(f, ha, ha + 6)) : 1560} base={1665} gesto={f >= ha ? 'up' : 'cintura'}
      expr={f >= entra ? 'choque' : 'bravo'} pele="#e8b48c" cabelo="#2a1a10" />
    <Atleta f={f} time={CRY} num="" x={1420} y={1960} h={760} seed={84} flip look={-1} gesto={f >= entra ? 'cabeca' : 'cintura'}
      expr={f >= entra ? 'preocupado' : 'bravo'} pele="#3a2418" cabelo="#0c0808" />
    <Atleta f={f} time={ARS} num="29" x={xa} y={2060 - pula} h={900} seed={85} look={1}
      run={corre} chute={pulse(f, ha, 5)} gesto={f >= entra + 4 ? 'comemora' : 'cintura'}
      expr={f >= entra ? 'sorriso' : 'curioso'} pele="#f3d0b0" cabelo="#6a4a2a" />
    {corre && <LinhasVel f={f} x={xa} y={2060} h={900} />}
    {f < ha ? <Bola x={xa + 120} y={2040} r={48} f={f} />
      : <BolaVoo f={f} de={ha} duracao={10} x0={1180} y0={2040} x1={1640} y1={1460} r0={48} r1={18} arco={160} />}
    {f < pl - 2 ? <TextoPalco f={f} t="2º TEMPO" x={1104} y={880} de={Math.max(0, se)} size={130} rot={-2} cor="#ffffff" />
      : <Placa nome="HAVERTZ" cores={ARS.cores} x={1104} y={860} f={f} de={pl} size={120} rot={-2} />}
  </Palco>);
};

// 2 — prancheta: 9 minutos depois, Disasi empata (1 x 1)
const s2 = (f) => {
  const no = wt(2, 'Nove') - 3, di = wt(2, 'Disasi') - 3, em = wt(2, 'empatou') - 3, um = wt(2, 'um') - 3, hit = hitDe(f, [no, di, em, um]);
  const z = lerp(1.2, 1.06, smooth(ramp(f, 0, 30))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const t1 = ramp(f, di, em);
  const bx = lerp(1180, 1104, t1), by = lerp(440, 110, t1);
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 60))), lerp(700, 640, smooth(ramp(f, 0, 60))) + kick(f, hit) * 10, z * 1.15, null, kick(f, hit) * 0.8]} luz="vivo">
    <rect x={0} y={-500} width={2208} height={520} fill="#3b2a1e" /><Prancheta />
    {[[820, 300], [1000, 360], [1330, 320], [1104, 210]].map(([x, y], i) =>
      <Pino key={i} f={f} x={x + 10 * Math.sin(f * 0.3 + i)} y={y} cores={ARS.cores} de={i * 2} s={74} />)}
    {[[920, 460], [1180, 440], [1440, 460]].map(([x, y], i) => <Pino key={'c' + i} f={f} x={x} y={y + 8 * Math.sin(f * 0.25 + i)} cores={CRY.cores} de={4 + i * 2} s={84} />)}
    <Pino f={f} x={1104} y={90} cores={GK_ARS.cores} de={6} s={70} />
    {f >= di && <Seta f={f} a={[1180, 440]} b={[1104, 130]} de={di} duracao={Math.max(6, em - di)} />}
    {f >= di && <circle cx={bx} cy={by} r={26} fill="#fff" stroke="#241726" strokeWidth={7} />}
    {f < di - 2 ? <TextoPalco f={f} t="9 MIN DEPOIS" x={1104} y={900} de={Math.max(0, no)} size={95} rot={-2} cor="#ffffff" />
      : f < um - 2 ? <Placa nome="DISASI" cores={CRY.cores} x={1104} y={880} f={f} de={di} size={120} rot={2} />
      : <TextoPalco f={f} t="1 x 1" x={1104} y={900} de={um} size={190} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 3 — telão à tarde: podia abrir 6, chegou a 38
const s3 = (f) => {
  const se = wt(3, 'seis') - 3, tr = wt(3, 'trinta') - 3, hit = hitDe(f, [se, tr]);
  const z = lerp(1.18, 1.0, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1180, 1030, smooth(ramp(f, 0, 90))), 1420 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Telao f={f} luz="tarde" torcida={T_MIX} />
    <Atleta f={f} time={ARS} num="6" x={1104} y={2060} h={900} seed={86} look={f < tr ? -0.5 : 0.5}
      gesto={f >= tr ? 'ombros' : f >= se ? 'aponta' : 'cintura'} expr={f >= tr ? 'desconfiado' : f >= se ? 'curioso' : 'neutro'} pele="#c99a74" cabelo="#151010" />
    {f < tr - 2 ? <TelaoTexto f={f} de={Math.max(0, se)} linhas={[['PODIA SER +6', 100]]} y={860} />
      : <TelaoTexto f={f} de={tr} linhas={[['38 PONTOS', 120]]} y={860} cor="#ffd640" />}
  </Palco>);
};

// 4 — conta: City a 4 pontos, mesmos jogos
const s4 = (f) => {
  const ci = wt(4, 'City') - 3, qu = wt(4, 'quatro') - 3, jo = wt(4, 'jogos') - 3, hit = hitDe(f, [ci, qu, jo]);
  const z = lerp(1.3, 1.1, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1350 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="vivo">
    <ContaBg />
    <Atleta f={f} time={ARS} x={760} y={2000} h={860} seed={87} num="" look={0.6}
      gesto={f >= qu ? 'cabeca' : 'cintura'} expr={f >= qu ? 'medo' : 'preocupado'} pele="#f0c8a4" cabelo="#3a2414" />
    <Atleta f={f} time={MCI} x={1450 - 120 * smooth(ramp(f, ci, ci + 20))} y={2000} h={860} seed={88} num="" flip look={-0.6} walk={f >= ci && f < ci + 20 ? 0.6 : 0}
      gesto={f >= qu ? 'punho' : 'aponta'} expr={f >= qu ? 'sorriso' : 'curioso'} pele="#e2b48e" cabelo="#2a1a10" />
    {f < qu - 2 ? (f >= ci - 2 && <Placa nome="MANCHESTER CITY" cores={MCI.cores} x={1104} y={880} f={f} de={ci} size={72} rot={2} />)
      : <TextoPalco f={f} t="4 PONTOS" x={1104} y={880} de={qu} size={115} rot={-2} cor="#ffd640" />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
