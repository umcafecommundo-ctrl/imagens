// FIM DE JOGO EP. 23 (só registro interno) — Supercopa da Itália, final: Inter 1x2 Lazio, San Siro (22/12/2026 19h20).
import React from 'react';
import {Palco, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta, Vestiario, ContaBg,
  Gol, Goleiro, Bola, BolaVoo, LinhasVel, Confete, Trofeu, wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const INT = time('INTER_MILAO'), LAZ = time('LAZIO');
const TORC_LAZ = {pele: '#f0c8a4', cabelo: '#3a2414', penteado: 'curto', roupa: '#87c4ea', calca: '#2e3a52'};
const T_MIX = ['#0a3fa8', '#111111', '#87c4ea', '#ffffff'], T_INT = ['#0a3fa8', '#111111', '#0a3fa8', '#ffffff'];
const GK_INT = {cores: ['#f5c400', '#111111', '#111111']}, GK_LAZ = {cores: ['#2fbf5c', '#111111', '#111111']};
const ISK = {pele: '#f3d1b0', cabelo: '#d8b070'};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (torcedor da Lazio) -> vestiário da Lazio com a taça genérica: placa LAZIO -> CAMPEÃ
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="noite" torcida={T_MIX} /></Palco>
    <Close f={f} {...TORC_LAZ} expr={f < 14 ? 'choque' : 'sorriso'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f + 8} linhas={['O LÍDER DERRUBOU', 'A *INTER*']} y={390} size={112} maxw={900} stagger={0} />
  </>);
  const g = f - CAPA, it = wt(0, 'Inter') - 3, cp = wt(0, 'campea') - 3, hit = hitDe(f, [CAPA, it, cp]);
  const z = lerp(1.25, 1.06, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  const pula = f >= cp ? Math.abs(Math.sin((f - cp) * 0.3)) * 50 : 0;
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={LAZ.cores} />
    <Atleta f={f} time={LAZ} num="" x={1104} y={1800 - pula} h={860} seed={71} look={0}
      gesto={f >= cp ? 'comemora' : 'punho'} expr={f >= cp ? 'sorriso' : 'curioso'} {...ISK} />
    <Atleta f={f} time={LAZ} num="" x={560} y={1800} h={780} seed={72} look={1} gesto={f >= cp ? 'up' : 'aponta'} expr="sorriso" pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={LAZ} num="" x={1640} y={1800} h={780} seed={73} flip look={-1} gesto={f >= cp ? 'comemora' : 'cintura'} expr={f >= cp ? 'sorriso' : 'curioso'} pele="#e8b48c" cabelo="#2a1a10" />
    {f >= cp && <Confete f={f} de={cp} n={40} cores={['#87c4ea', '#ffffff', '#ffd640']} />}
    {f < cp - 2 ? (f >= it - 2 && <Placa nome="LAZIO" cores={LAZ.cores} x={1104} y={760} f={f} de={it} size={115} rot={-2} />)
      : <TextoPalco f={f} t="CAMPEÃ" x={1104} y={760} de={cp} size={160} rot={3} cor="#ffd640" />}
  </Palco>);
};

// 1 — Isaksen cara a cara com o goleiro e cavadinha (0x1). Estádio, gol à direita
const s1 = (f) => {
  const is = wt(1, 'Isaksen') - 3, tr = wt(1, 'primeiro') - 3, cv = wt(1, 'cavadinha') - 3, entra = cv + 10, hit = hitDe(f, [is, tr, cv, entra]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0011 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const corre = f < cv - 3;
  const xa = corre ? lerp(700, 1060, ramp(f, 0, cv - 3)) : 1060;
  return (<Palco cam={[lerp(980, 1200, smooth(ramp(f, 0, entra))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_INT} />
    <Gol x={1580} base={1660} estufa={f >= entra ? Math.max(0, 1 - (f - entra) / 12) : 0} />
    <Goleiro f={f} time={GK_INT} x={f >= cv ? lerp(1560, 1480, ramp(f, cv, cv + 6)) : 1560} base={1665} gesto={f >= cv ? 'up' : 'cintura'}
      expr={f >= entra ? 'choque' : 'bravo'} pele="#f3d1b0" cabelo="#3a2414" />
    <Atleta f={f} time={INT} num="" x={1420} y={1960} h={760} seed={74} flip look={-1} gesto={f >= entra ? 'cabeca' : 'cintura'} expr={f >= entra ? 'preocupado' : 'bravo'} pele="#5a3a28" cabelo="#151010" />
    <Atleta f={f} time={LAZ} num="" x={xa} y={2060 - (f >= entra + 4 ? Math.abs(Math.sin((f - entra) * 0.3)) * 50 : 0)} h={880} seed={71} look={1}
      run={corre} chute={pulse(f, cv, 5)} gesto={f >= entra + 4 ? 'comemora' : 'cintura'} expr={f >= entra ? 'sorriso' : 'curioso'} {...ISK} />
    {corre && <LinhasVel f={f} x={xa} y={2060} h={880} />}
    {f < cv ? <Bola x={xa + 120} y={2040} r={48} f={f} />
      : <BolaVoo f={f} de={cv} duracao={10} x0={1180} y0={2040} x1={1640} y1={1460} r0={48} r1={18} arco={420} />}
    {f < tr - 2 ? (f >= is - 2 && <Placa nome="ISAKSEN" cores={LAZ.cores} x={1104} y={860} f={f} de={is} size={115} rot={-2} />)
      : f < entra - 1 ? <TextoPalco f={f} t="1º TEMPO" x={1104} y={880} de={tr} size={130} rot={-3} cor="#ffffff" />
      : <TextoPalco f={f} t="0 x 1" x={1180} y={880} de={entra} size={200} rot={3} cor="#ffd640" />}
  </Palco>);
};

// 2 — prancheta: Zaccagni corta da esquerda e serve Isaksen, chute de canhota (0x2)
const s2 = (f) => {
  const zc = wt(2, 'Zaccagni') - 3, cn = wt(2, 'canhota') - 3, dz = wt(2, 'dois') - 3, hit = hitDe(f, [zc, cn, dz]);
  const z = lerp(1.2, 1.06, smooth(ramp(f, 0, 30))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const tp = ramp(f, zc, zc + 12), tc = ramp(f, cn, cn + 8);
  return (<Palco cam={[lerp(900, 1020, smooth(ramp(f, 0, dz))), lerp(1080, 940, smooth(ramp(f, 0, dz))) + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <rect x={0} y={-500} width={2208} height={520} fill="#3b2a1e" /><Prancheta />
    <rect x={954} y={262} width={300} height={80} fill="rgba(255,255,255,.25)" stroke="#fff" strokeWidth={14} />
    {[[900, 520], [1180, 500], [1040, 640]].map(([x, y], i) => <Pino key={i} f={f} x={x + 12 * Math.sin(f * 0.3 + i)} y={y} cores={INT.cores} de={i * 2} s={80} />)}
    <Pino f={f} x={1100} y={330} cores={GK_INT.cores} de={2} s={70} />
    <Pino f={f} x={lerp(640, 760, ramp(f, 0, zc))} y={720} cores={LAZ.cores} de={0} s={96} />
    <Pino f={f} x={1320} y={660} cores={LAZ.cores} de={0} s={96} />
    <Seta f={f} a={[760, 720]} b={[1300, 670]} de={zc} duracao={10} />
    <Seta f={f} a={[1320, 660]} b={[1160, 330]} de={cn} duracao={8} />
    <Bola x={f < cn ? lerp(780, 1300, tp) : lerp(1300, 1150, tc)} y={f < cn ? lerp(720, 670, tp) : lerp(660, 320, tc)} r={32} f={f} />
    {f < cn - 2 ? (f >= zc - 2 && <Placa nome="ZACCAGNI" cores={LAZ.cores} x={1000} y={1220} f={f} de={zc} size={110} rot={-2} />)
      : f < dz - 2 ? <TextoPalco f={f} t="CANHOTA" x={1000} y={1200} de={cn} size={140} rot={2} cor="#ffffff" />
      : <TextoPalco f={f} t="0 x 2" x={1000} y={1200} de={dz} size={200} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 3 — Spence diminui (1x2) e depois Mandas espalma: gol à esquerda, estádio de dia? não: telão noturno com goleiro da Lazio
const s3 = (f) => {
  const sp = wt(3, 'Spence') - 3, ds = wt(3, 'descontou'), md = wt(3, 'Mandas') - 3, ml = wt(3, 'milagre') - 3, hit = hitDe(f, [sp, ds, md, ml]);
  const z = lerp(1.16, 1.02, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const defesa = f >= md;
  return (<Palco cam={[lerp(1200, 980, smooth(ramp(f, 0, 80))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_MIX} />
    <Gol x={640} base={1660} estufa={f >= ds && f < md ? Math.max(0, 1 - (f - ds) / 12) : 0} />
    <Goleiro f={f} time={GK_LAZ} x={defesa ? lerp(640, 560, ramp(f, md, md + 6)) : 640 + 10 * Math.sin(f * 0.25)} base={1665}
      gesto={defesa || f >= sp ? 'up' : 'cintura'} expr={defesa ? 'bravo' : f >= ds ? 'choque' : 'curioso'} pele="#e8b48c" cabelo="#151010" />
    <Atleta f={f} time={INT} num="" x={1120} y={2060 - (f >= ds + 4 && f < md ? Math.abs(Math.sin((f - ds) * 0.3)) * 45 : 0)} h={880} seed={75} flip look={-1}
      chute={pulse(f, sp, 5) + pulse(f, md - 6, 5)} gesto={f >= md + 4 ? 'cabeca' : f >= ds + 4 ? 'comemora' : 'cintura'}
      expr={f >= md + 4 ? 'choque' : f >= ds ? 'sorriso' : 'curioso'} pele="#5a3a28" cabelo="#151010" />
    <Atleta f={f} time={LAZ} num="" x={1580} y={1980} h={800} seed={76} flip look={-1} gesto={f >= md + 4 ? 'comemora' : 'cintura'} expr={f >= md + 4 ? 'sorriso' : 'preocupado'} pele="#f0c8a4" cabelo="#3a2414" />
    {f < md - 6 ? (f < sp ? <Bola x={1000} y={2040} r={48} f={f} />
        : <BolaVoo f={f} de={sp} duracao={Math.max(6, ds - sp)} x0={1000} y0={2040} x1={600} y1={1450} r0={48} r1={18} arco={20} />)
      : <BolaVoo f={f} de={md - 6} duracao={8} x0={1000} y0={2040} x1={560} y1={1300} r0={48} r1={22} arco={60} />}
    {f < md - 2 ? (f < ds - 1 ? (f >= sp - 2 && <Placa nome="SPENCE" cores={INT.cores} x={1104} y={880} f={f} de={sp} size={115} rot={2} />)
        : <TextoPalco f={f} t="1 x 2" x={1104} y={880} de={ds} size={200} rot={-3} cor="#ffd640" />)
      : <Placa nome="MANDAS" cores={LAZ.cores} x={1104} y={880} f={f} de={md} size={115} rot={-2} />}
  </Palco>);
};

// 4 — telão: INTER 1 x 2 LAZIO -> ROMA, com a taça genérica e confete
const s4 = (f) => {
  const it = wt(4, 'Inter') - 3, dz = wt(4, 'dois') - 3, ia = wt(4, 'Italia') - 3, rm = wt(4, 'Roma') - 3, hit = hitDe(f, [it, dz, ia, rm]);
  const z = lerp(1.1, 0.98, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 90))), 1390 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Telao f={f} luz="noite" torcida={T_MIX} />
    <Atleta f={f} time={LAZ} num="" x={1420} y={2060 - (f >= dz ? Math.abs(Math.sin((f - dz) * 0.3)) * 50 : 0)} h={860} seed={71} flip look={-0.5}
      gesto={f >= rm ? 'up' : f >= dz ? 'comemora' : 'aponta'} expr={f >= dz ? 'sorriso' : 'curioso'} {...ISK} />
    <Atleta f={f} time={INT} num="" x={800} y={2060} h={840} seed={75} look={0.6} gesto={f >= dz ? 'cabeca' : 'cintura'} expr={f >= dz ? 'preocupado' : 'desconfiado'} pele="#5a3a28" cabelo="#151010" />
    {f >= rm && <Trofeu x={1420} y={1060 - Math.abs(Math.sin((f - dz) * 0.3)) * 50} h={220} />}
    {f < ia - 2 ? (f >= it - 2 && <TelaoTexto f={f} de={dz} linhas={[['1 x 2', 170]]} y={860} cor="#ffd640" />)
      : f < rm - 2 ? <TelaoTexto f={f} de={ia} linhas={[['ITÁLIA', 140]]} y={860} />
      : <TelaoTexto f={f} de={rm} linhas={[['ROMA', 170]]} y={860} cor="#87c4ea" />}
    {f >= rm && <Confete f={f} de={rm} n={40} cores={['#87c4ea', '#ffffff', '#ffd640']} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
