// FIM DE JOGO EP. 25 (só registro interno) — Premier League, Boxing Day: Hull 1x1 Liverpool (26/12/2026 16h50).
import React from 'react';
import {Palco, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta, Vestiario,
  Gol, Goleiro, Bola, BolaVoo, LinhasVel, Confete, wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const HUL = time('HULL'), LIV = time('LIVERPOOL');
const TORC_HUL = {pele: '#f0c8a4', cabelo: '#5a3a1e', penteado: 'curto', roupa: '#f5a300', calca: '#111111'};
const T_MIX = ['#f5a300', '#111111', '#c8102e', '#ffffff'];
const GK_HUL = {cores: ['#1f9a4a', '#111111', '#111111']}, GK_LIV = {cores: ['#7a2fbf', '#111111', '#111111']};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (torcedor do Hull) -> estádio do Hull: jogador do Hull comemora, do Liverpool lamenta
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="noite" torcida={T_MIX} /></Palco>
    <Close f={f} {...TORC_HUL} expr={f < 14 ? 'choque' : 'sorriso'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f + 8} linhas={['NINGUÉM GANHA', 'DO *HULL*']} y={390} size={115} maxw={900} stagger={0} />
  </>);
  const g = f - CAPA, lv = wt(0, 'Liverpool') - 3, hit = hitDe(f, [CAPA, lv]);
  const z = lerp(1.25, 1.06, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  const pula = Math.abs(Math.sin(g * 0.3)) * 40;
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_MIX} />
    <Atleta f={f} time={HUL} num="" x={760} y={2040 - pula} h={860} seed={91} look={1} gesto="comemora" expr="sorriso" pele="#f0c8a4" cabelo="#3a2414" />
    <Atleta f={f} time={LIV} num="" x={1460} y={2040} h={860} seed={92} flip look={-1}
      gesto={f >= lv ? 'cabeca' : 'cintura'} expr={f >= lv ? 'preocupado' : 'desconfiado'} pele="#c99a74" cabelo="#151010" />
    {f < lv - 2 ? <Placa nome="HULL" cores={HUL.cores} x={1104} y={760} f={f} de={CAPA} size={120} rot={-2} />
      : <Placa nome="LIVERPOOL" cores={LIV.cores} x={1104} y={760} f={f} de={lv} size={110} rot={2} />}
  </Palco>);
};

// 1 — telão: 8 jogos em casa -> 3 vitórias -> 5 empates
const s1 = (f) => {
  const oi = wt(1, 'oito') - 3, tr = wt(1, 'tres') - 3, ci = wt(1, 'cinco') - 3, hit = hitDe(f, [oi, tr, ci]);
  const z = lerp(1.12, 0.98, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 90))), 1390 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Telao f={f} luz="noite" torcida={T_MIX} />
    <Atleta f={f} time={HUL} num="" x={1420} y={2060} h={860} seed={93} flip look={-0.5}
      gesto={f >= ci ? 'up' : 'aponta'} expr={f >= tr ? 'sorriso' : 'curioso'} pele="#3a2418" cabelo="#0c0808" />
    {f < tr - 2 ? <TelaoTexto f={f} de={Math.max(0, oi)} linhas={[['8 JOGOS', 150]]} y={860} />
      : f < ci - 2 ? <TelaoTexto f={f} de={tr} linhas={[['3 VITÓRIAS', 112]]} y={860} cor="#ffd640" />
      : <TelaoTexto f={f} de={ci} linhas={[['5 EMPATES', 118]]} y={860} cor="#ffd640" />}
  </Palco>);
};

// 2 — Mac Allister finaliza (0x1). Estádio, gol à direita
const s2 = (f) => {
  const mc = wt(2, 'Mac') - 3, pl = wt(2, 'placar') - 3, entra = pl + 10, pt = wt(2, 'primeiro') - 3, hit = hitDe(f, [mc, pl, entra]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0011 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const corre = f < pl - 3;
  const xa = corre ? lerp(700, 1060, ramp(f, 0, pl - 3)) : 1060;
  return (<Palco cam={[lerp(980, 1200, smooth(ramp(f, 0, entra))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_MIX} />
    <Gol x={1580} base={1660} estufa={f >= entra ? Math.max(0, 1 - (f - entra) / 12) : 0} />
    <Goleiro f={f} time={GK_HUL} x={f >= pl ? lerp(1560, 1480, ramp(f, pl, pl + 6)) : 1560} base={1665} gesto={f >= pl ? 'up' : 'cintura'}
      expr={f >= entra ? 'choque' : 'bravo'} pele="#e8b48c" cabelo="#2a1a10" />
    <Atleta f={f} time={HUL} num="" x={1420} y={1960} h={760} seed={94} flip look={-1} gesto={f >= entra ? 'cabeca' : 'cintura'} expr={f >= entra ? 'preocupado' : 'bravo'} pele="#3a2418" cabelo="#0c0808" />
    <Atleta f={f} time={LIV} num="10" x={xa} y={2060 - (f >= entra + 4 ? Math.abs(Math.sin((f - entra) * 0.3)) * 50 : 0)} h={880} seed={95} look={1}
      run={corre} chute={pulse(f, pl, 5)} gesto={f >= entra + 4 ? 'comemora' : 'cintura'} expr={f >= entra ? 'sorriso' : 'curioso'} pele="#f0c8a4" cabelo="#6a4424" />
    {corre && <LinhasVel f={f} x={xa} y={2060} h={880} />}
    {f < pl ? <Bola x={xa + 120} y={2040} r={48} f={f} />
      : <BolaVoo f={f} de={pl} duracao={10} x0={1180} y0={2040} x1={1640} y1={1460} r0={48} r1={18} arco={160} />}
    {f < entra - 1 ? <Placa nome="MAC ALLISTER" cores={LIV.cores} x={1104} y={860} f={f} de={Math.max(0, mc)} size={84} rot={-2} />
      : f < pt - 2 ? <TextoPalco f={f} t="0 x 1" x={1180} y={880} de={entra} size={200} rot={3} cor="#ffd640" />
      : <TextoPalco f={f} t="1º TEMPO" x={1104} y={880} de={pt} size={120} rot={-2} cor="#ffffff" />}
  </Palco>);
};

// 3 — Egan (zagueiro do Hull) empata: 1x1. Estádio de dia? não: tarde, gol à esquerda
const s3 = (f) => {
  const eg = wt(3, 'Egan') - 3, em = wt(3, 'empatou') - 3, entra = em + 8, um = wt(3, 'um') - 3, hit = hitDe(f, [eg, em, entra, um]);
  const z = lerp(1.16, 1.02, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const pula = f >= entra + 4 ? Math.abs(Math.sin((f - entra) * 0.3)) * 50 : 0;
  return (<Palco cam={[lerp(1200, 980, smooth(ramp(f, 0, 80))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="tarde" torcida={T_MIX} />
    <Gol x={760} base={1660} estufa={f >= entra ? Math.max(0, 1 - (f - entra) / 12) : 0} />
    <Goleiro f={f} time={GK_LIV} x={f >= em ? lerp(760, 920, ramp(f, em, em + 6)) : 760 + 10 * Math.sin(f * 0.25)} base={1665}
      gesto={f >= em ? 'up' : 'cintura'} expr={f >= entra ? 'choque' : 'bravo'} pele="#e2b48e" cabelo="#3a2414" barba="#3a2414" />
    <Atleta f={f} time={HUL} num="4" x={1200} y={2060 - pula} h={880} seed={96} flip look={-1}
      chute={pulse(f, em, 5)} gesto={f >= entra + 4 ? 'comemora' : 'cintura'} expr={f >= entra ? 'sorriso' : f >= eg ? 'desconfiado' : 'curioso'} pele="#f0c8a4" cabelo="#3a2414" />
    {f < em ? <Bola x={1060} y={2040} r={48} f={f} />
      : <BolaVoo f={f} de={em} duracao={8} x0={1060} y0={2040} x1={650} y1={1440} r0={48} r1={18} arco={60} />}
    {f < entra - 1 ? (f >= eg - 2 && <Placa nome="EGAN" cores={HUL.cores} x={1104} y={860} f={f} de={eg} size={120} rot={2} />)
      : <TextoPalco f={f} t="1 x 1" x={1104} y={880} de={entra} size={200} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 4 — prancheta: apito final, INVICTO EM CASA
const s4 = (f) => {
  const rs = wt(4, 'Resultado') - 3, iv = wt(4, 'invicto') - 3, hit = hitDe(f, [rs, iv]);
  const z = lerp(1.2, 1.06, smooth(ramp(f, 0, 30))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1060, 1120, smooth(ramp(f, 0, 60))), lerp(700, 640, smooth(ramp(f, 0, 60))) + kick(f, hit) * 10, z * 1.15, null, kick(f, hit) * 0.8]} luz="vivo">
    <rect x={0} y={-500} width={2208} height={520} fill="#3b2a1e" /><Prancheta />
    {[[760, 420], [1104, 360], [1440, 420], [900, 620], [1300, 620]].map(([x, y], i) =>
      <Pino key={i} f={f} x={x + 10 * Math.sin(f * 0.3 + i)} y={y} cores={HUL.cores} de={i * 2} s={84} />)}
    {[[880, 260], [1330, 260]].map(([x, y], i) => <Pino key={'l' + i} f={f} x={x} y={y + 8 * Math.sin(f * 0.25 + i)} cores={LIV.cores} de={4 + i * 2} s={70} />)}
    {f >= iv && <Seta f={f} a={[760, 420]} b={[1440, 420]} de={iv} duracao={8} />}
    {f < iv - 2 ? <TextoPalco f={f} t="FIM DE JOGO" x={1100} y={900} de={Math.max(0, rs)} size={96} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="INVICTO" x={1100} y={900} de={iv} size={130} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 5 — vestiário do Liverpool: chance de subir pra 3º perdida
const s5 = (f) => {
  const lv = wt(5, 'Liverpool') - 3, te = wt(5, 'terceiro') - 3, hit = hitDe(f, [lv, te]);
  const z = lerp(1.2, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.04), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={LIV.cores} />
    <Atleta f={f} time={LIV} num="" x={760} y={1800} h={820} seed={97} look={0.6} gesto={f >= te ? 'cabeca' : 'cintura'} expr={f >= te ? 'preocupado' : 'desconfiado'} pele="#3a2418" cabelo="#0c0808" />
    <Atleta f={f} time={LIV} num="" x={1450} y={1800} h={820} seed={98} flip look={-0.6} gesto={f >= te ? 'ombros' : 'cintura'} expr={f >= te ? 'choque' : 'curioso'} pele="#f0c8a4" cabelo="#c8a060" />
    {f < te - 2 ? <Placa nome="LIVERPOOL" cores={LIV.cores} x={1104} y={760} f={f} de={Math.max(0, lv)} size={110} rot={-2} />
      : <TextoPalco f={f} t="SEM O 3º" x={1104} y={760} de={te} size={130} rot={3} cor="#ffd640" />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
