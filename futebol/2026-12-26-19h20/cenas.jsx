// FIM DE JOGO EP. 26 (só registro interno) — Premier League, Boxing Day: Newcastle 1x2 Manchester City (26/12/2026 19h20).
import React from 'react';
import {Palco, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta, ContaBg, Calendario,
  Gol, Goleiro, Bola, BolaVoo, LinhasVel, Confete, wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const NEW = time('NEWCASTLE'), MCI = time('MANCHESTER CITY'), ARS = time('ARSENAL');
const TORC_MCI = {pele: '#f0c8a4', cabelo: '#5a3a1e', penteado: 'curto', roupa: '#6cabdd', calca: '#1c2c5b'};
const T_MIX = ['#ffffff', '#111111', '#6cabdd', '#ffffff'];
const GK_NEW = {cores: ['#f2c230', '#111111', '#111111']}, GK_MCI = {cores: ['#2a9a4a', '#111111', '#111111']};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (torcedor do City) -> telão: placar e o Arsenal
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="noite" torcida={T_MIX} /></Palco>
    <Close f={f} {...TORC_MCI} expr={f < 14 ? 'choque' : 'sorriso'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f + 8} linhas={['O CITY ENCOSTOU', 'NO *ARSENAL*']} y={390} size={110} maxw={920} stagger={0} />
  </>);
  const g = f - CAPA, ar = wt(0, 'Arsenal') - 3, hit = hitDe(f, [CAPA, ar]);
  const z = lerp(1.22, 1.02, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  const pula = Math.abs(Math.sin(g * 0.3)) * 40;
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Telao f={f} luz="noite" torcida={T_MIX} />
    <Atleta f={f} time={MCI} num="" x={760} y={2060 - pula} h={860} seed={91} look={1} gesto="comemora" expr="sorriso" pele="#f0c8a4" cabelo="#d8b060" />
    <Atleta f={f} time={NEW} num="" x={1460} y={2060} h={860} seed={92} flip look={-1}
      gesto={f >= ar ? 'cabeca' : 'cintura'} expr={f >= ar ? 'preocupado' : 'desconfiado'} pele="#c99a74" cabelo="#151010" />
    {f < ar - 2 ? <TelaoTexto f={f} de={CAPA} linhas={[['1 x 2', 170]]} y={860} cor="#ffd640" />
      : <TelaoTexto f={f} de={ar} linhas={[['ARSENAL', 140]]} y={860} />}
  </Palco>);
};

// 1 — Haaland abre o placar (0x1), estádio à noite, gol à direita
const s1 = (f) => {
  const ha = wt(1, 'Haaland') - 3, pl = wt(1, 'placar') - 3, entra = pl + 10, dz = wt(1, 'dezessete') - 3, hit = hitDe(f, [ha, pl, entra, dz]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0011 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const corre = f < pl - 3;
  const xa = corre ? lerp(700, 1060, ramp(f, 0, pl - 3)) : 1060;
  return (<Palco cam={[lerp(980, 1200, smooth(ramp(f, 0, entra))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_MIX} />
    <Gol x={1580} base={1660} estufa={f >= entra ? Math.max(0, 1 - (f - entra) / 12) : 0} />
    <Goleiro f={f} time={GK_NEW} x={f >= pl ? lerp(1560, 1480, ramp(f, pl, pl + 6)) : 1560} base={1665} gesto={f >= pl ? 'up' : 'cintura'}
      expr={f >= entra ? 'choque' : 'bravo'} pele="#e8b48c" cabelo="#2a1a10" />
    <Atleta f={f} time={NEW} num="" x={1420} y={1960} h={760} seed={94} flip look={-1} gesto={f >= entra ? 'cabeca' : 'cintura'} expr={f >= entra ? 'preocupado' : 'bravo'} pele="#3a2418" cabelo="#0c0808" />
    <Atleta f={f} time={MCI} num="9" x={xa} y={2060 - (f >= entra + 4 ? Math.abs(Math.sin((f - entra) * 0.3)) * 50 : 0)} h={900} seed={95} look={1}
      run={corre} chute={pulse(f, pl, 5)} gesto={f >= entra + 4 ? 'comemora' : 'cintura'} expr={f >= entra ? 'sorriso' : 'curioso'} pele="#f3d0b0" cabelo="#e0c070" />
    {corre && <LinhasVel f={f} x={xa} y={2060} h={900} />}
    {f < pl ? <Bola x={xa + 120} y={2040} r={48} f={f} />
      : <BolaVoo f={f} de={pl} duracao={10} x0={1180} y0={2040} x1={1640} y1={1460} r0={48} r1={18} arco={160} />}
    {f < entra - 1 ? <Placa nome="HAALAND" cores={MCI.cores} x={1104} y={860} f={f} de={Math.max(0, ha)} size={110} rot={-2} />
      : f < dz - 2 ? <TextoPalco f={f} t="0 x 1" x={1180} y={880} de={entra} size={200} rot={3} cor="#ffd640" />
      : <TextoPalco f={f} t="17'" x={1104} y={880} de={dz} size={200} rot={-2} cor="#ffffff" />}
  </Palco>);
};

// 2 — prancheta: Murphy empata (1x1) aos 41
const s2 = (f) => {
  const ne = wt(2, 'Newcastle') - 3, em = wt(2, 'empatou') - 3, mu = wt(2, 'Murphy') - 3, qu = wt(2, 'quarenta') - 3, hit = hitDe(f, [em, mu, qu]);
  const z = lerp(1.2, 1.06, smooth(ramp(f, 0, 30))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const tb = ramp(f, em, em + 10);
  return (<Palco cam={[lerp(1060, 1120, smooth(ramp(f, 0, 60))), lerp(700, 640, smooth(ramp(f, 0, 60))) + kick(f, hit) * 10, z * 1.15, null, kick(f, hit) * 0.8]} luz="vivo">
    <rect x={0} y={-500} width={2208} height={520} fill="#3b2a1e" /><Prancheta />
    {[[760, 620], [1104, 560], [1440, 620], [940, 420]].map(([x, y], i) =>
      <Pino key={i} f={f} x={x + 10 * Math.sin(f * 0.3 + i)} y={y} cores={NEW.cores} de={i * 2} s={84} rotulo={i === 2 ? '' : ''} />)}
    {[[880, 280], [1330, 280], [1104, 380]].map(([x, y], i) => <Pino key={'c' + i} f={f} x={x} y={y + 8 * Math.sin(f * 0.25 + i)} cores={MCI.cores} de={4 + i * 2} s={70} />)}
    <Pino f={f} x={1500} y={480} cores={GK_MCI.cores} de={6} s={70} />
    {f >= em && <Seta f={f} a={[1440, 620]} b={[1180, 210]} de={em} duracao={10} />}
    {f >= em && <circle cx={lerp(1440, 1180, tb)} cy={lerp(600, 210, tb)} r={26} fill="#fff" stroke="#241726" strokeWidth={7} />}
    {f < mu - 2 ? <Placa nome="NEWCASTLE" cores={NEW.cores} x={1104} y={880} f={f} de={Math.max(0, ne)} size={100} rot={-2} />
      : f < qu - 2 ? <Placa nome="MURPHY" cores={NEW.cores} x={1104} y={880} f={f} de={mu} size={120} rot={2} />
      : <TextoPalco f={f} t="1 x 1" x={1104} y={900} de={qu} size={190} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 3 — passe do Haaland, gol do Doku (1x2), estádio à tarde, gol à esquerda
const s3 = (f) => {
  const pa = wt(3, 'passe') - 3, dk = wt(3, 'Doku') - 3, entra = dk + 8, di = wt(3, 'dois') - 3, hit = hitDe(f, [pa, dk, entra, di]);
  const z = lerp(1.16, 1.02, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const pula = f >= entra + 4 ? Math.abs(Math.sin((f - entra) * 0.3)) * 50 : 0;
  return (<Palco cam={[lerp(1200, 980, smooth(ramp(f, 0, 80))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="tarde" torcida={T_MIX} />
    <Gol x={760} base={1660} estufa={f >= entra ? Math.max(0, 1 - (f - entra) / 12) : 0} />
    <Goleiro f={f} time={GK_NEW} x={f >= dk ? lerp(760, 920, ramp(f, dk, dk + 6)) : 760 + 10 * Math.sin(f * 0.25)} base={1665}
      gesto={f >= dk ? 'up' : 'cintura'} expr={f >= entra ? 'choque' : 'bravo'} pele="#e2b48e" cabelo="#3a2414" />
    <Atleta f={f} time={MCI} num="9" x={1480} y={1990} h={780} seed={95} flip look={-1}
      chute={pulse(f, pa, 5)} gesto={f >= entra + 4 ? 'comemora' : 'aponta'} expr={f >= entra ? 'sorriso' : 'curioso'} pele="#f3d0b0" cabelo="#e0c070" />
    <Atleta f={f} time={MCI} num="11" x={1180} y={2060 - pula} h={880} seed={96} flip look={-1}
      chute={pulse(f, dk, 5)} gesto={f >= entra + 4 ? 'comemora' : 'cintura'} expr={f >= entra ? 'sorriso' : 'desconfiado'} pele="#4a2c1c" cabelo="#0c0808" />
    {f < pa ? <Bola x={1380} y={1975} r={42} f={f} />
      : f < dk ? <BolaVoo f={f} de={pa} duracao={Math.max(4, dk - pa)} x0={1380} y0={1975} x1={1060} y1={2040} r0={44} r1={48} arco={40} />
      : <BolaVoo f={f} de={dk} duracao={8} x0={1060} y0={2040} x1={650} y1={1440} r0={48} r1={18} arco={60} />}
    {f < dk - 2 ? (f >= pa - 2 && <Placa nome="HAALAND" cores={MCI.cores} x={1104} y={860} f={f} de={pa} size={110} rot={2} />)
      : f < di - 2 ? <Placa nome="DOKU" cores={MCI.cores} x={1104} y={860} f={f} de={dk} size={130} rot={-2} />
      : <TextoPalco f={f} t="1 x 2" x={1104} y={880} de={di} size={200} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 4 — telão (diferente do s0: plano mais aberto e só números): 34 pontos, 3 atrás
const s4 = (f) => {
  const tr = wt(4, 'trinta') - 3, te = wt(4, 'tres') - 3, hit = hitDe(f, [tr, te]);
  const z = lerp(0.98, 0.9, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1140, 1060, smooth(ramp(f, 0, 90))), 1300 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Telao f={f} luz="tarde" torcida={T_MIX} />
    <Atleta f={f} time={MCI} num="" x={720} y={2060} h={820} seed={97} look={0.6}
      gesto={f >= te ? 'punho' : 'aponta'} expr={f >= te ? 'sorriso' : 'curioso'} pele="#c99a74" cabelo="#151010" />
    <Atleta f={f} time={ARS} num="" x={1500} y={2060} h={820} seed={98} flip look={-0.6}
      gesto={f >= te ? 'cintura' : 'ombros'} expr={f >= te ? 'preocupado' : 'desconfiado'} pele="#f0c8a4" cabelo="#3a2414" />
    {f < te - 2 ? <TelaoTexto f={f} de={Math.max(0, tr)} linhas={[['34 PONTOS', 130]]} y={860} />
      : <TelaoTexto f={f} de={te} linhas={[['-3 DO LÍDER', 112]]} y={860} cor="#ffd640" />}
  </Palco>);
};

// 5 — fundo da conta + calendário: o Arsenal só joga amanhã (27/12)
const s5 = (f) => {
  const ar = wt(5, 'Arsenal') - 3, am = wt(5, 'amanha') - 3, cr = wt(5, 'Crystal') - 3, hit = hitDe(f, [ar, am, cr]);
  const z = lerp(1.3, 1.1, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1350 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="vivo">
    <ContaBg />
    {f >= am - 2 && <Calendario x={1420} y={1250} dia="27" mes="DEZ" s={0.6 * (1 + 0.15 * pulse(f, am, 8))} />}
    <Atleta f={f} time={ARS} x={980} y={2000} h={880} seed={99} num=""
      look={f < am ? 0.2 : 0.6} gesto={f >= cr ? 'ombros' : f >= am ? 'aponta' : 'cintura'} expr={f >= cr ? 'preocupado' : f >= am ? 'desconfiado' : 'curioso'}
      pele="#8a5a3c" cabelo="#151010" />
    {f < am - 2 ? <Placa nome="ARSENAL" cores={ARS.cores} x={1104} y={860} f={f} de={Math.max(0, ar)} size={120} rot={-2} />
      : f < cr - 2 ? <TextoPalco f={f} t="AMANHÃ" x={1104} y={880} de={am} size={150} rot={2} cor="#ffd640" />
      : <Placa nome="CRYSTAL PALACE" cores={['#1b458f', '#c4122e', '#ffffff']} x={1104} y={880} f={f} de={cr} size={64} rot={-2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
