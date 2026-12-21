// FIM DE JOGO EP. 22 (só registro interno) — Premier League: Chelsea 0x2 Aston Villa, Stamford Bridge (21/12/2026 19h20).
import React from 'react';
import {Palco, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta, Vestiario, ContaBg,
  Gol, Goleiro, Bola, BolaVoo, LinhasVel, Confete, wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const CHE = time('CHELSEA'), AVL = time('ASTON_VILLA');
const TORC_AVL = {pele: '#e8b48c', cabelo: '#2a1a10', penteado: 'curto', roupa: '#670e36', calca: '#2e3a52'};
const T_CHE = ['#034694', '#ffffff', '#034694', '#ffffff'], T_MIX = ['#034694', '#ffffff', '#670e36', '#95bfe5'];
const GK_CHE = {cores: ['#f5c400', '#111111', '#111111']};
const ALY = {pele: '#8a5a3c', cabelo: '#151010'};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (torcedor do Villa) -> vestiário do Villa: placa ALYSSON -> 2 GOLS
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="noite" torcida={T_MIX} /></Palco>
    <Close f={f} {...TORC_AVL} expr={f < 14 ? 'choque' : 'sorriso'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f + 8} linhas={['BRASILEIRO CALOU', 'O *CHELSEA*']} y={390} size={112} maxw={900} stagger={0} />
  </>);
  const g = f - CAPA, al = wt(0, 'Alysson') - 3, dz = wt(0, 'dois') - 3, hit = hitDe(f, [CAPA, al, dz]);
  const z = lerp(1.25, 1.06, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={AVL.cores} />
    <Atleta f={f} time={AVL} num="" x={1104} y={1800 - (f >= dz ? Math.abs(Math.sin((f - dz) * 0.3)) * 50 : 0)} h={860} seed={61} look={0}
      gesto={f >= dz ? 'comemora' : 'punho'} expr={f >= dz ? 'sorriso' : 'curioso'} {...ALY} />
    <Atleta f={f} time={AVL} num="" x={560} y={1800} h={780} seed={62} look={1} gesto={f >= dz ? 'up' : 'aponta'} expr="sorriso" pele="#f0c8a4" cabelo="#c99a5a" />
    {f < dz - 2 ? (f >= al - 2 && <Placa nome="ALYSSON" cores={AVL.cores} x={1104} y={880} f={f} de={al} size={115} rot={-2} />)
      : <TextoPalco f={f} t="2 GOLS" x={1104} y={900} de={dz} size={150} rot={3} cor="#ffd640" />}
  </Palco>);
};

// 1 — Manzambi cruza, Alysson de cabeça (0x1); depois de canhota (0x2). Estádio à noite, gol à direita
const s1 = (f) => {
  const pr = wt(1, 'primeiro') - 3, ca = wt(1, 'cabeca'), se = wt(1, 'segundo') - 3, cn = wt(1, 'canhota') - 3, mz = wt(1, 'Manzambi') - 3;
  const chega = ca - 6, gol2 = cn + 8, hit = hitDe(f, [pr, ca, cn, gol2, mz]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0011 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const segundo = f >= se - 2;
  const pulo = !segundo && f >= chega - 6 && f < ca + 6 ? Math.sin(Math.PI * ramp(f, chega - 6, ca + 6)) * 120 : 0;
  return (<Palco cam={[lerp(980, 1200, smooth(ramp(f, pr, ca))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_CHE} />
    <Gol x={1580} base={1660} estufa={f >= ca && f < se ? Math.max(0, 1 - (f - ca) / 12) : f >= gol2 ? Math.max(0, 1 - (f - gol2) / 12) : 0} />
    <Goleiro f={f} time={GK_CHE} x={1560 + 10 * Math.sin(f * 0.25)} base={1665} gesto={f >= chega || f >= cn ? 'up' : 'cintura'}
      expr={f >= ca ? 'choque' : 'bravo'} pele="#f3d1b0" cabelo="#3a2414" />
    <Atleta f={f} time={AVL} num="" x={f < pr ? lerp(430, 600, ramp(f, 0, pr)) : 600} y={1900} h={700} seed={63} look={1} run={f < pr - 3}
      chute={pulse(f, pr, 5)} gesto={f >= ca ? 'comemora' : 'cintura'} expr={f >= ca ? 'sorriso' : 'bravo'} pele="#5a3a28" cabelo="#151010" />
    {f < pr - 3 && <LinhasVel f={f} x={430 + 170 * ramp(f, 0, pr)} y={1900} h={700} />}
    <Atleta f={f} time={CHE} num="" x={1380} y={1960} h={780} seed={64} flip look={-1} gesto={f >= ca ? 'cabeca' : 'cintura'} expr={f >= ca ? 'preocupado' : 'bravo'} pele="#f0c8a4" cabelo="#c99a5a" />
    <Atleta f={f} time={AVL} num="" x={1080} y={2060 - pulo - (f >= ca + 6 && f < se ? Math.abs(Math.sin((f - ca) * 0.3)) * 50 : 0)} h={880} seed={61} look={1}
      chute={pulse(f, cn, 5)} gesto={f >= ca + 6 && f < se ? 'comemora' : f >= gol2 + 3 ? 'comemora' : 'up'} expr={f >= ca ? 'sorriso' : 'curioso'} {...ALY} />
    {segundo ? (f < cn ? <Bola x={1180} y={2040} r={48} f={f} />
        : <BolaVoo f={f} de={cn} duracao={8} x0={1180} y0={2040} x1={1700} y1={1480} r0={48} r1={18} arco={18} />)
      : f < pr ? <Bola x={lerp(430, 600, ramp(f, 0, pr)) + 105} y={1890} r={38} f={f} />
      : f < chega ? <BolaVoo f={f} de={pr} duracao={chega - pr} x0={705} y0={1890} x1={1090} y1={1180 - 60} r0={38} r1={34} arco={260} />
      : <BolaVoo f={f} de={chega} duracao={6} x0={1090} y0={1120} x1={1690} y1={1500} r0={34} r1={18} arco={10} />}
    {f < ca - 1 ? (f >= pr - 2 && <TextoPalco f={f} t="DE CABEÇA" x={1104} y={880} de={pr} size={130} rot={-3} cor="#ffffff" />)
      : f < gol2 - 1 ? <TextoPalco f={f} t="0 x 1" x={1180} y={880} de={ca} size={200} rot={-3} cor="#ffd640" />
      : f < mz - 2 ? <TextoPalco f={f} t="0 x 2" x={1180} y={880} de={gol2} size={200} rot={3} cor="#ffd640" />
      : <Placa nome="MANZAMBI" cores={AVL.cores} x={1104} y={880} f={f} de={mz} size={115} rot={-2} />}
  </Palco>);
};

// 2 — expulsão: cartão vermelho para João Gomes, Villa com 10 (estádio, plano mais fechado)
const s2 = (f) => {
  const se = wt(2, 'segundo') - 3, jg = wt(2, 'Gomes') - 3, ex = wt(2, 'expulso') - 3, dz = wt(2, 'dez') - 3, hit = hitDe(f, [se, jg, ex, dz]);
  const z = lerp(1.18, 1.04, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const sai = f >= ex + 6 ? (f - ex - 6) * 4 : 0;
  const cart = f >= ex - 2;
  return (<Palco cam={[lerp(1150, 1050, smooth(ramp(f, 0, 40))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_MIX} />
    <Atleta f={f} time={AVL} num="" x={900 - sai} y={1960} h={860} seed={65} look={1} walk={f >= ex + 6 ? 0.6 : 0}
      gesto={f >= ex ? 'cabeca' : 'ombros'} expr={f >= ex ? 'preocupado' : 'desconfiado'} pele="#5a3a28" cabelo="#151010" />
    <Atleta f={f} time={CHE} num="" x={1450} y={1980} h={820} seed={66} flip look={-1} gesto={f >= jg ? 'aponta' : 'cintura'} expr={f >= ex ? 'sorriso' : 'bravo'} pele="#f0c8a4" cabelo="#3a2414" />
    {cart && <g transform={`translate(1200 ${1220 - 40 * easeOut(ramp(f, ex - 2, ex + 6))}) rotate(${-8 + 4 * Math.sin(f * 0.2)})`}>
      <rect x={-70} y={-100} width={140} height={200} rx={14} fill="#e01b24" stroke="#241726" strokeWidth={10} />
    </g>}
    {f < jg - 2 ? (f >= se - 2 && <TextoPalco f={f} t="2º TEMPO" x={1104} y={900} de={se} size={120} rot={-2} cor="#ffffff" />)
      : f < dz - 2 ? <Placa nome="JOÃO GOMES" cores={AVL.cores} x={1104} y={900} f={f} de={jg} size={110} rot={2} />
      : <TextoPalco f={f} t="COM 10" x={1104} y={900} de={dz} size={170} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 3 — telão do VAR: vermelho -> amarelo
const s3 = (f) => {
  const vm = wt(3, 'vermelho') - 3, va = wt(3, 'VAR') - 3, am = wt(3, 'amarelo') - 3, hit = hitDe(f, [vm, va, am]);
  const z = lerp(1.1, 0.98, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 90))), 1390 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Telao f={f} luz="noite" torcida={T_MIX} />
    <Atleta f={f} time={AVL} num="" x={820} y={2060 - (f >= am ? Math.abs(Math.sin((f - am) * 0.3)) * 45 : 0)} h={860} seed={61} look={0.6}
      gesto={f >= am ? 'comemora' : f >= vm ? 'maos_peito' : 'cintura'} expr={f >= am ? 'sorriso' : f >= vm ? 'choque' : 'curioso'} {...ALY} />
    <Atleta f={f} time={CHE} num="" x={1420} y={2060} h={840} seed={67} flip look={-0.4} gesto={f >= am ? 'ombros' : 'aponta'} expr={f >= am ? 'bravo' : 'desconfiado'} pele="#f0c8a4" cabelo="#d8b070" />
    {f < va - 2 ? (f >= vm - 2 && <TelaoTexto f={f} de={vm} linhas={[['VERMELHO?', 130]]} y={860} cor="#ff4a4a" />)
      : f < am - 2 ? <TelaoTexto f={f} de={va} linhas={[['VAR', 150]]} y={860} />
      : <TelaoTexto f={f} de={am} linhas={[['AMARELO', 140]]} y={860} cor="#ffd640" />}
  </Palco>);
};

// 4 — prancheta: 2 gols do Chelsea anulados (impedimento) -> placa JOÃO PEDRO
const s4 = (f) => {
  const ch = wt(4, 'Chelsea') - 3, an = wt(4, 'anulados') - 3, jp = wt(4, 'Pedro') - 3, hit = hitDe(f, [ch, an, jp]);
  const z = lerp(1.2, 1.06, smooth(ramp(f, 0, 30))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const t1 = ramp(f, ch, ch + 14);
  return (<Palco cam={[lerp(900, 1000, smooth(ramp(f, 0, jp))), lerp(1080, 920, smooth(ramp(f, 0, jp))) + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <rect x={0} y={-500} width={2208} height={520} fill="#3b2a1e" /><Prancheta />
    <rect x={954} y={262} width={300} height={80} fill="rgba(255,255,255,.25)" stroke="#fff" strokeWidth={14} />
    {[[860, 560], [1300, 640], [700, 860]].map(([x, y], i) => <Pino key={i} f={f} x={x + 15 * Math.sin(f * 0.3 + i)} y={y} cores={AVL.cores} de={i * 2} s={74} />)}
    <Pino f={f} x={1000} y={430} cores={AVL.cores} de={4} s={80} />
    <Pino f={f} x={760} y={520} cores={CHE.cores} de={0} s={96} />
    <Pino f={f} x={1240} y={480} cores={CHE.cores} de={0} s={96} />
    <Seta f={f} a={[760, 520]} b={[1060, 320]} de={ch} duracao={10} />
    <Seta f={f} a={[1240, 480]} b={[1110, 320]} de={ch + 8} duracao={10} />
    <Bola x={lerp(1240, 1100, t1)} y={lerp(480, 310, t1)} r={32} f={f} />
    {f >= an && [[900, 420], [1175, 400]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${easeOut(ramp(f, an + i * 3, an + i * 3 + 6))})`}>
        <path d="M-60,-60 L60,60 M60,-60 L-60,60" stroke="#e01b24" strokeWidth={26} strokeLinecap="round" />
      </g>))}
    {f >= an - 2 && (f < jp - 2 ? <TextoPalco f={f} t="ANULADOS" x={960} y={1180} de={an} size={140} rot={-2} cor="#ffffff" />
      : <Placa nome="JOÃO PEDRO" cores={CHE.cores} x={960} y={1220} f={f} de={jp} size={110} rot={2} />)}
  </Palco>);
};

// 5 — conta: 0 x 2 -> VILLA 7º
const s5 = (f) => {
  const ze = wt(5, 'zero') - 3, dz = wt(5, 'dois') - 3, st = wt(5, 'setimo') - 3, hit = hitDe(f, [ze, dz, st]);
  const z = lerp(1.18, 1.02, easeOut(ramp(f, 0, 14))) * (1 + 0.0014 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1000, 1160, smooth(ramp(f, 0, 80))), 1300 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <ContaBg />
    <Atleta f={f} time={AVL} num="" x={1380} y={1900 - (f >= dz ? Math.abs(Math.sin((f - dz) * 0.3)) * 60 : 0)} h={900} seed={61} flip look={-0.6}
      gesto={f >= dz ? 'comemora' : 'aponta'} expr={f >= dz ? 'sorriso' : 'curioso'} {...ALY} />
    <Atleta f={f} time={CHE} num="" x={880} y={1900} h={840} seed={64} look={0.8}
      gesto={f >= dz ? 'cabeca' : 'cintura'} expr={f >= dz ? 'medo' : 'preocupado'} pele="#f0c8a4" cabelo="#c99a5a" />
    {f < st - 2 ? (f >= ze - 2 && <TextoPalco f={f} t="0 x 2" x={1104} y={920} de={dz} size={220} rot={-3} cor="#ffd640" />)
      : <TextoPalco f={f} t="VILLA 7º" x={1104} y={920} de={st} size={170} rot={3} cor="#ffffff" />}
    {f >= st && <Confete f={f} de={st} n={40} cores={['#670e36', '#95bfe5', '#ffd640']} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
