// FIM DE JOGO EP. 29 (só registro interno) — Premier League, rodada 18: Everton 0x0 Manchester City (29/12/2026 19h35).
import React from 'react';
import {Palco, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta, ContaBg, Calendario,
  Vestiario, Gol, Goleiro, Bola, BolaVoo, wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const EVE = time('EVERTON'), MCI = time('MANCHESTER CITY'), ARS = time('ARSENAL');
const FUL = ['#ffffff', '#111111', '#cc0000'];
const TORC_MCI = {pele: '#f0c8a4', cabelo: '#5a3a1e', penteado: 'curto', roupa: '#6cabdd', calca: '#1c2c5b'};
const T_MIX = ['#1d3f8f', '#ffffff', '#6cabdd', '#1d3f8f'];
const GK_MCI = {cores: ['#f2c230', '#111111', '#111111']};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (torcedor do City, preocupado) -> telão: 0 x 0 e o Arsenal
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="noite" torcida={T_MIX} /></Palco>
    <Close f={f} {...TORC_MCI} expr={f < 14 ? 'choque' : 'preocupado'} look={f < 18 ? 0 : -0.6} s={0.92} />
    <Texto f={f + 8} linhas={['0 x 0: O CITY', '*TRAVOU*']} y={390} size={120} maxw={920} stagger={0} />
  </>);
  const g = f - CAPA, ar = wt(0, 'Arsenal') - 3, hit = hitDe(f, [CAPA, ar]);
  const z = lerp(1.22, 1.02, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Telao f={f} luz="noite" torcida={T_MIX} />
    <Atleta f={f} time={MCI} num="" x={760} y={2060} h={860} seed={91} look={1} gesto={f >= ar ? 'cabeca' : 'cintura'}
      expr={f >= ar ? 'preocupado' : 'desconfiado'} pele="#f0c8a4" cabelo="#d8b060" />
    <Atleta f={f} time={EVE} num="" x={1460} y={2060 - Math.abs(Math.sin(g * 0.3)) * 36} h={860} seed={92} flip look={-1}
      gesto="comemora" expr="sorriso" pele="#c99a74" cabelo="#151010" />
    {f < ar - 2 ? <TelaoTexto f={f} de={CAPA} linhas={[['0 x 0', 180]]} y={860} cor="#ffd640" />
      : <TelaoTexto f={f} de={ar} linhas={[['ARSENAL', 140]]} y={860} />}
  </Palco>);
};

// 1 — estádio do Everton: Rulli no gol do City (no lugar de Donnarumma)
const s1 = (f) => {
  const ru = wt(1, 'Rulli') - 3, dn = wt(1, 'Donnarumma') - 3, hit = hitDe(f, [ru, dn]);
  const z = lerp(1.2, 1.05, easeOut(ramp(f, 0, 16))) * (1 + 0.0011 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1260, 1400, smooth(ramp(f, 0, 70))), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_MIX} />
    <Gol x={1580} base={1660} />
    <Goleiro f={f} time={GK_MCI} x={1560 + 30 * Math.sin(f * 0.12)} base={1665} gesto={f >= ru ? 'up' : 'cintura'}
      expr={f >= dn ? 'desconfiado' : f >= ru ? 'curioso' : 'bravo'} pele="#e8c09a" cabelo="#2a1a10" />
    <Atleta f={f} time={EVE} num="9" x={1150} y={2040} h={860} seed={93} look={1} chute={pulse(f, ru + 6, 5)}
      gesto={f >= ru + 10 ? 'cabeca' : 'cintura'} expr={f >= ru + 10 ? 'preocupado' : 'bravo'} pele="#4a2c1c" cabelo="#0c0808" />
    {f < ru + 6 ? <Bola x={1290} y={2020} r={46} f={f} />
      : <BolaVoo f={f} de={ru + 6} duracao={10} x0={1290} y0={2020} x1={1560} y1={1430} r0={46} r1={20} arco={140} />}
    {f < dn - 2 ? <Placa nome="RULLI" cores={MCI.cores} x={1330} y={860} f={f} de={Math.max(0, ru)} size={130} rot={-2} />
      : <Placa nome="DONNARUMMA" cores={['#333333', '#ffffff', '#ffffff']} x={1330} y={860} f={f} de={dn} size={84} rot={2} />}
  </Palco>);
};

// 2 — prancheta: o Everton fecha o meio, o City não passa
const s2 = (f) => {
  const ev = wt(2, 'Everton') - 3, sg = wt(2, 'segurou') - 3, gl = wt(2, 'gols') - 3, hit = hitDe(f, [ev, sg, gl]);
  const z = lerp(1.2, 1.06, smooth(ramp(f, 0, 30))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 60))), lerp(700, 640, smooth(ramp(f, 0, 60))) + kick(f, hit) * 10, z * 1.15, null, kick(f, hit) * 0.8]} luz="vivo">
    <rect x={0} y={-500} width={2208} height={520} fill="#3b2a1e" /><Prancheta />
    {[[700, 360], [920, 360], [1290, 360], [1510, 360], [1104, 470]].map(([x, y], i) =>
      <Pino key={i} f={f} x={x + (f >= sg ? lerp(0, (1104 - x) * 0.25, ramp(f, sg, sg + 10)) : 0)} y={y} cores={EVE.cores} de={i * 2} s={82} />)}
    {[[880, 650], [1104, 620], [1330, 650]].map(([x, y], i) => <Pino key={'c' + i} f={f} x={x} y={y + 8 * Math.sin(f * 0.25 + i)} cores={MCI.cores} de={4 + i * 2} s={72} />)}
    {f >= sg && <Seta f={f} a={[1104, 600]} b={[1104, 420]} de={sg} duracao={8} cor="#ff5a4a" />}
    {f < sg - 2 ? <Placa nome="EVERTON" cores={EVE.cores} x={1104} y={880} f={f} de={Math.max(0, ev)} size={110} rot={-2} />
      : f < gl - 2 ? <TextoPalco f={f} t="BLOQUEIO" x={1110} y={900} de={sg} size={120} rot={2} cor="#ffffff" />
      : <TextoPalco f={f} t="SEM GOLS" x={1110} y={900} de={gl} size={125} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 3 — telão (plano aberto, outro horário): 35 pontos, -3 do líder
const s3 = (f) => {
  const tr = wt(3, 'trinta') - 3, te = wt(3, 'tres') - 3, hit = hitDe(f, [tr, te]);
  const z = lerp(0.98, 0.9, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1140, 1060, smooth(ramp(f, 0, 90))), 1300 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Telao f={f} luz="tarde" torcida={T_MIX} />
    <Atleta f={f} time={MCI} num="" x={720} y={2060} h={820} seed={97} look={0.6}
      gesto={f >= te ? 'ombros' : 'aponta'} expr={f >= te ? 'preocupado' : 'curioso'} pele="#c99a74" cabelo="#151010" />
    <Atleta f={f} time={ARS} num="" x={1500} y={2060} h={820} seed={98} flip look={-0.6}
      gesto={f >= te ? 'punho' : 'cintura'} expr={f >= te ? 'sorriso' : 'desconfiado'} pele="#f0c8a4" cabelo="#3a2414" />
    {f < te - 2 ? <TelaoTexto f={f} de={Math.max(0, tr)} linhas={[['35 PONTOS', 130]]} y={860} />
      : <TelaoTexto f={f} de={te} linhas={[['-3 DO LÍDER', 112]]} y={860} cor="#ffd640" />}
  </Palco>);
};

// 4 — vestiário do City: com vitória, ficaria a 1 ponto
const s4 = (f) => {
  const vi = wt(4, 'vitoria') - 3, po = wt(4, 'ponto') - 3, hit = hitDe(f, [vi, po]);
  const z = lerp(1.25, 1.08, easeOut(ramp(f, 0, 14))) * (1 + 0.0014 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1070, 1140, smooth(ramp(f, 0, 70))), 1380 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="vivo">
    <Vestiario cores={MCI.cores} />
    <Atleta f={f} time={MCI} num="9" x={820} y={1800} h={900} seed={95} look={0.5}
      gesto={f >= po ? 'cabeca' : 'cintura'} expr={f >= po ? 'preocupado' : 'neutro'} pele="#f3d0b0" cabelo="#e0c070" />
    <Atleta f={f} time={MCI} num="11" x={1420} y={1800} h={880} seed={96} flip look={-0.5}
      gesto={f >= vi ? 'ombros' : 'cintura'} expr={f >= vi ? 'desconfiado' : 'curioso'} pele="#4a2c1c" cabelo="#0c0808" />
    {f < po - 2 ? <TextoPalco f={f} t="SE VENCESSE..." x={1110} y={900} de={Math.max(0, vi)} size={95} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="-1 PONTO" x={1110} y={900} de={po} size={140} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 5 — fundo da conta + calendário: o Arsenal joga amanhã (30/12) contra o Fulham
const s5 = (f) => {
  const ar = wt(5, 'Arsenal') - 3, am = wt(5, 'amanha') - 3, fu = wt(5, 'Fulham') - 3, hit = hitDe(f, [ar, am, fu]);
  const z = lerp(1.3, 1.1, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1350 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="vivo">
    <ContaBg />
    {f >= am - 2 && <Calendario x={1420} y={1250} dia="30" mes="DEZ" s={0.6 * (1 + 0.15 * pulse(f, am, 8))} />}
    <Atleta f={f} time={ARS} x={980} y={2000} h={880} seed={99} num=""
      look={f < am ? 0.2 : 0.6} gesto={f >= fu ? 'punho' : f >= am ? 'aponta' : 'cintura'} expr={f >= fu ? 'sorriso' : f >= am ? 'desconfiado' : 'curioso'}
      pele="#8a5a3c" cabelo="#151010" />
    {f < am - 2 ? <Placa nome="ARSENAL" cores={ARS.cores} x={1104} y={860} f={f} de={Math.max(0, ar)} size={120} rot={-2} />
      : f < fu - 2 ? <TextoPalco f={f} t="AMANHÃ" x={1104} y={880} de={am} size={150} rot={2} cor="#ffd640" />
      : <Placa nome="FULHAM" cores={FUL} x={1104} y={880} f={f} de={fu} size={120} rot={-2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
