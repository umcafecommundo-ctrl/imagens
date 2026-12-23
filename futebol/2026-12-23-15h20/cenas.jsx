// FIM DE JOGO EP. 24 (só registro interno) — Supercopa Saudita, final no Kuwait: Al Ahli 1x3 Al Nassr (23/12/2026 15h20).
import React from 'react';
import {Palco, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta, Vestiario,
  Gol, Goleiro, Bola, BolaVoo, LinhasVel, Confete, Trofeu, wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const NAS = time('AL_NASSR'), AHL = time('AL_AHLI');
const TORC_NAS = {pele: '#c99a74', cabelo: '#151010', penteado: 'curto', roupa: '#f5d000', calca: '#1a3a8f'};
const T_MIX = ['#f5d000', '#1a3a8f', '#0f7a3a', '#ffffff'];
const GK_AHL = {cores: ['#7a2fbf', '#111111', '#111111']}, GK_NAS = {cores: ['#ff7a1a', '#111111', '#111111']};
const CR7 = {pele: '#e2b48e', cabelo: '#1a1210'};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (torcedor do Al Nassr) -> vestiário: CR7 (boneco genérico) com a taça genérica, CAMPEÃO -> REVANCHE
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="noite" torcida={T_MIX} /></Palco>
    <Close f={f} {...TORC_NAS} expr={f < 14 ? 'choque' : 'sorriso'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f + 8} linhas={['CR7 ENFIM', '*CAMPEÃO*']} y={390} size={120} maxw={900} stagger={0} />
  </>);
  const g = f - CAPA, sc = wt(0, 'Supercopa') - 3, rv = wt(0, 'revanche') - 3, hit = hitDe(f, [CAPA, sc, rv]);
  const z = lerp(1.25, 1.06, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  const pula = f >= sc ? Math.abs(Math.sin((f - sc) * 0.3)) * 50 : 0;
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={NAS.cores} />
    <Atleta f={f} time={NAS} num="7" x={1104} y={1800 - pula} h={860} seed={81} look={0}
      gesto={f >= sc ? 'up' : 'punho'} expr={f >= sc ? 'sorriso' : 'curioso'} {...CR7} />
    <Atleta f={f} time={NAS} num="" x={560} y={1800} h={780} seed={82} look={1} gesto={f >= sc ? 'comemora' : 'aponta'} expr="sorriso" pele="#1c1210" cabelo="#0c0808" />
    <Atleta f={f} time={NAS} num="" x={1640} y={1800} h={780} seed={83} flip look={-1} gesto={f >= rv ? 'comemora' : 'cintura'} expr={f >= sc ? 'sorriso' : 'curioso'} pele="#e8b48c" cabelo="#2a1a10" />
    {f >= sc && <Confete f={f} de={sc} n={40} cores={['#f5d000', '#1a3a8f', '#ffffff']} />}
    {f < sc - 2 ? <Placa nome="RONALDO" cores={NAS.cores} x={1104} y={700} f={f} de={CAPA} size={115} rot={-2} />
      : f < rv - 2 ? <TextoPalco f={f} t="CAMPEÃO" x={1104} y={700} de={sc} size={130} rot={3} cor="#ffd640" />
      : <TextoPalco f={f} t="REVANCHE" x={1104} y={700} de={rv} size={120} rot={-3} cor="#ffffff" />}
  </Palco>);
};

// 1 — Rakan finaliza cedo (0x1), passe de João Félix. Estádio, gol à direita
const s1 = (f) => {
  const rk = wt(1, 'Rakan') - 3, cd = wt(1, 'cedo') - 3, entra = cd + 10, jf = wt(1, 'Joao') - 3, hit = hitDe(f, [rk, cd, entra, jf]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0011 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const corre = f < cd - 3;
  const xa = corre ? lerp(700, 1060, ramp(f, 0, cd - 3)) : 1060;
  return (<Palco cam={[lerp(980, 1200, smooth(ramp(f, 0, entra))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_MIX} />
    <Gol x={1580} base={1660} estufa={f >= entra ? Math.max(0, 1 - (f - entra) / 12) : 0} />
    <Goleiro f={f} time={GK_AHL} x={f >= cd ? lerp(1560, 1480, ramp(f, cd, cd + 6)) : 1560} base={1665} gesto={f >= cd ? 'up' : 'cintura'}
      expr={f >= entra ? 'choque' : 'bravo'} pele="#3a2418" cabelo="#0c0808" />
    <Atleta f={f} time={AHL} num="" x={1420} y={1960} h={760} seed={84} flip look={-1} gesto={f >= entra ? 'cabeca' : 'cintura'} expr={f >= entra ? 'preocupado' : 'bravo'} pele="#f0c8a4" cabelo="#3a2414" />
    <Atleta f={f} time={NAS} num="" x={xa} y={2060 - (f >= entra + 4 ? Math.abs(Math.sin((f - entra) * 0.3)) * 50 : 0)} h={880} seed={85} look={1}
      run={corre} chute={pulse(f, cd, 5)} gesto={f >= entra + 4 ? 'comemora' : 'cintura'} expr={f >= entra ? 'sorriso' : 'curioso'} pele="#b07a55" cabelo="#151010" />
    {corre && <LinhasVel f={f} x={xa} y={2060} h={880} />}
    {f < cd ? <Bola x={xa + 120} y={2040} r={48} f={f} />
      : <BolaVoo f={f} de={cd} duracao={10} x0={1180} y0={2040} x1={1640} y1={1460} r0={48} r1={18} arco={160} />}
    {f < cd - 2 ? (f >= rk - 2 && <Placa nome="RAKAN" cores={NAS.cores} x={1104} y={860} f={f} de={rk} size={115} rot={-2} />)
      : f < jf - 2 ? <TextoPalco f={f} t="0 x 1" x={1180} y={880} de={entra} size={200} rot={3} cor="#ffd640" />
      : <Placa nome="JOÃO FÉLIX" cores={NAS.cores} x={1104} y={860} f={f} de={jf} size={88} rot={2} />}
  </Palco>);
};

// 2 — prancheta: pênalti para o Al Ahli, Toney bate e empata (1x1)
const s2 = (f) => {
  const sg = wt(2, 'segundo') - 3, pn = wt(2, 'penalti') - 3, tn = wt(2, 'Toney') - 3, hit = hitDe(f, [sg, pn, tn]);
  const z = lerp(1.2, 1.06, smooth(ramp(f, 0, 30))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const tc = ramp(f, tn, tn + 8);
  return (<Palco cam={[lerp(1060, 1120, smooth(ramp(f, 0, tn))), lerp(820, 720, smooth(ramp(f, 0, tn))) + kick(f, hit) * 10, z * 1.45, null, kick(f, hit) * 0.8]} luz="vivo">
    <rect x={0} y={-500} width={2208} height={520} fill="#3b2a1e" /><Prancheta />
    <rect x={954} y={262} width={300} height={80} fill="rgba(255,255,255,.25)" stroke="#fff" strokeWidth={14} />
    <Pino f={f} x={1104 + (f >= tn ? lerp(0, -70, ramp(f, tn, tn + 6)) : 0)} y={330} cores={GK_NAS.cores} de={2} s={70} />
    {[[860, 620], [1340, 600]].map(([x, y], i) => <Pino key={i} f={f} x={x + 10 * Math.sin(f * 0.3 + i)} y={y} cores={NAS.cores} de={i * 2} s={80} />)}
    <Pino f={f} x={1104} y={lerp(640, 560, ramp(f, 0, pn))} cores={AHL.cores} de={0} s={96} />
    <circle cx={1104} cy={500} r={12} fill="#fff" />
    {f >= pn && <Seta f={f} a={[1104, 520]} b={[1190, 320]} de={tn} duracao={8} />}
    <Bola x={f < tn ? 1104 : lerp(1104, 1190, tc)} y={f < tn ? 500 : lerp(500, 300, tc)} r={30} f={f} />
    {f < pn - 2 ? (f >= sg - 2 && <TextoPalco f={f} t="2º TEMPO" x={1100} y={900} de={sg} size={88} rot={-2} cor="#ffffff" />)
      : f < tn - 2 ? <TextoPalco f={f} t="PÊNALTI" x={1100} y={900} de={pn} size={100} rot={2} cor="#ffd640" />
      : f < tn + 10 ? <Placa nome="TONEY" cores={AHL.cores} x={1100} y={900} f={f} de={tn} size={80} rot={-2} />
      : <TextoPalco f={f} t="1 x 1" x={1100} y={900} de={tn + 10} size={140} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 3 — CR7 (boneco genérico, camisa amarela) bate o pênalti no meio do gol: 1x2 e o gol 992
const s3 = (f) => {
  const cr = wt(3, 'Cristiano') - 3, pn = wt(3, 'penalti') - 3, entra = pn + 8, nv = wt(3, 'noventa') - 3, hit = hitDe(f, [cr, pn, entra, nv]);
  const z = lerp(1.16, 1.02, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const pula = f >= entra + 4 ? Math.abs(Math.sin((f - entra) * 0.3)) * 50 : 0;
  return (<Palco cam={[lerp(1200, 980, smooth(ramp(f, 0, 80))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={T_MIX} />
    <Gol x={760} base={1660} estufa={f >= entra ? Math.max(0, 1 - (f - entra) / 12) : 0} />
    <Goleiro f={f} time={GK_AHL} x={f >= pn ? lerp(760, 600, ramp(f, pn, pn + 6)) : 760 + 10 * Math.sin(f * 0.25)} base={1665}
      gesto={f >= pn ? 'up' : 'cintura'} expr={f >= entra ? 'choque' : 'bravo'} pele="#3a2418" cabelo="#0c0808" />
    <Atleta f={f} time={NAS} num="7" x={1200} y={2060 - pula} h={880} seed={81} flip look={-1}
      chute={pulse(f, pn, 5)} gesto={f >= entra + 4 ? 'comemora' : 'cintura'} expr={f >= entra ? 'sorriso' : f >= cr ? 'desconfiado' : 'curioso'} {...CR7} />
    {f < pn ? <Bola x={1060} y={2040} r={48} f={f} />
      : <BolaVoo f={f} de={pn} duracao={8} x0={1060} y0={2040} x1={790} y1={1440} r0={48} r1={18} arco={40} />}
    {f < entra - 1 ? (f >= cr - 2 && <Placa nome="CRISTIANO" cores={NAS.cores} x={1104} y={860} f={f} de={cr} size={115} rot={2} />)
      : f < nv - 2 ? <TextoPalco f={f} t="1 x 2" x={1104} y={880} de={entra} size={200} rot={-3} cor="#ffd640" />
      : <TextoPalco f={f} t="GOL 992" x={1040} y={880} de={nv} size={140} rot={3} cor="#ffffff" />}
  </Palco>);
};

// 4 — telão: Mané fecha, 1 x 3 -> FALTAM 8 pro gol mil, com a taça genérica e confete
const s4 = (f) => {
  const mn = wt(4, 'Mane') - 3, tr = wt(4, 'tres') - 3, ot = wt(4, 'oito') - 3, hit = hitDe(f, [mn, tr, ot]);
  const z = lerp(1.1, 0.98, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const pula = f >= tr ? Math.abs(Math.sin((f - tr) * 0.3)) * 50 : 0;
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 90))), 1390 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Telao f={f} luz="noite" torcida={T_MIX} />
    <Atleta f={f} time={NAS} num="" x={1420} y={2060 - pula} h={860} seed={86} flip look={-0.5}
      gesto={f >= ot ? 'up' : f >= tr ? 'comemora' : 'aponta'} expr={f >= tr ? 'sorriso' : 'curioso'} pele="#3a2418" cabelo="#0c0808" />
    <Atleta f={f} time={AHL} num="" x={800} y={2060} h={840} seed={84} look={0.6} gesto={f >= tr ? 'cabeca' : 'cintura'} expr={f >= tr ? 'preocupado' : 'desconfiado'} pele="#f0c8a4" cabelo="#3a2414" />
    {f >= ot && <Trofeu x={1420} y={1060 - pula} h={220} />}
    {f < tr - 2 ? (f >= mn - 2 && <Placa nome="MANÉ" cores={NAS.cores} x={1104} y={860} f={f} de={mn} size={115} rot={-2} />)
      : f < ot - 2 ? <TelaoTexto f={f} de={tr} linhas={[['1 x 3', 170]]} y={860} cor="#ffd640" />
      : <TelaoTexto f={f} de={ot} linhas={[['FALTAM 8', 150]]} y={860} />}
    {f >= tr && <Confete f={f} de={tr} n={40} cores={['#f5d000', '#1a3a8f', '#ffffff']} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
