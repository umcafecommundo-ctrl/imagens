// FIM DE JOGO EP. 21 (só registro interno) — Final do Paulistão Feminino: Ferroviária 1x3 Palmeiras, Araraquara (20/12/2026 17h55).
import React from 'react';
import {Palco, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta, Vestiario, ContaBg,
  Gol, Goleiro, Bola, BolaVoo, LinhasVel, Confete, Trofeu, wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const PAL = time('PALMEIRAS'), FER = time('FERROVIÁRIA');
const TORC_PAL = {pele: '#e8b48c', cabelo: '#2a1a10', penteado: 'longo', roupa: '#1b6b3a', calca: '#2e3a52'};
const T_PAL = ['#1b6b3a', '#ffffff', '#1b6b3a', '#ffffff'], T_FER = ['#7a1f2b', '#ffffff', '#7a1f2b', '#ffffff'], T_MIX = ['#7a1f2b', '#ffffff', '#1b6b3a', '#ffffff'];
const GK_FER = {cores: ['#f5c400', '#111111', '#111111']}, GK_PAL = {cores: ['#36b37e', '#111111', '#111111']};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close da torcedora do Palmeiras) -> vestiário verde: PERDENDO -> TRI SEGUIDO
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_MIX} /></Palco>
    <Close f={f} {...TORC_PAL} expr={f < 14 ? 'choque' : 'sorriso'} look={f < 18 ? 0 : -0.6} s={0.92} />
    <Texto f={f + 8} linhas={['PERDIA E VIROU', 'PRA SER *TRI*']} y={390} size={112} maxw={900} stagger={0} />
  </>);
  const g = f - CAPA, pe = wt(0, 'perdendo') - 3, tr = wt(0, 'tri') - 3, vi = wt(0, 'virou') - 3, hit = hitDe(f, [CAPA, pe, vi, tr]);
  const z = lerp(1.25, 1.06, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  const festa = f >= vi;
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={PAL.cores} />
    <Atleta f={f} time={PAL} num="" x={760} y={1800 - (festa ? Math.abs(Math.sin(g * 0.3)) * 45 : 0)} h={820} seed={31} look={1}
      gesto={festa ? 'comemora' : 'cabeca'} expr={festa ? 'sorriso' : 'preocupado'} pele="#5a3a28" cabelo="#151010" penteado="coque" />
    <Atleta f={f} time={PAL} num="" x={1450} y={1800 - (festa ? Math.abs(Math.sin(g * 0.3 + 1)) * 45 : 0)} h={840} seed={32} flip look={-0.5}
      gesto={festa ? 'punho' : 'cintura'} expr={festa ? 'sorriso' : 'curioso'} pele="#f0c8a4" cabelo="#c99a5a" penteado="longo" />
    {f < tr - 2 ? (f >= pe - 2 && <TextoPalco f={f} t="0 x 1" x={1104} y={900} de={pe} size={170} rot={-3} cor="#ffffff" />)
      : <TextoPalco f={f} t="TRI SEGUIDO" x={1104} y={900} de={tr} size={105} rot={2} cor="#ffd640" />}
    {festa && <Confete f={f} de={vi} n={40} cores={['#1b6b3a', '#ffffff', '#ffd640']} />}
  </Palco>);
};

// 1 — Nat Vendito abre para a Ferroviária (estádio de tarde, gol à direita) -> 23 MIN
const s1 = (f) => {
  const nv = wt(1, 'Vendito') - 3, ab = wt(1, 'abriu') - 3, pl = wt(1, 'placar'), tm = wt(1, 'tres') - 3;
  const gol = pl, hit = hitDe(f, [nv, gol, tm]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0011 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(980, 1200, smooth(ramp(f, 0, gol))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="tarde" torcida={T_FER} />
    <Gol x={1580} base={1660} estufa={f >= gol ? Math.max(0, 1 - (f - gol) / 12) : 0} />
    <Goleiro f={f} time={GK_PAL} x={f >= ab ? lerp(1560, 1470, ramp(f, ab, gol)) : 1560 + 10 * Math.sin(f * 0.25)} base={1665}
      gesto={f >= ab ? 'up' : 'cintura'} expr={f >= gol ? 'choque' : 'bravo'} pele="#f3d1b0" cabelo="#3a2414" penteado="coque" />
    <Atleta f={f} time={PAL} num="" x={1450} y={1960} h={800} seed={41} flip look={-1}
      gesto={f >= gol ? 'cabeca' : 'cintura'} expr={f >= gol ? 'preocupado' : 'bravo'} pele="#8a5a3c" cabelo="#151010" penteado="longo" />
    <Atleta f={f} time={FER} num="" x={f < ab ? lerp(800, 1000, ramp(f, 0, ab)) : 1000} y={f >= gol + 3 ? 2060 - Math.abs(Math.sin((f - gol) * 0.3)) * 55 : 2060} h={880} seed={33} look={1}
      run={f < ab - 3} chute={pulse(f, ab, 5)} gesto={f >= gol + 3 ? 'comemora' : 'cintura'} expr={f >= gol ? 'sorriso' : 'curioso'} pele="#f0c8a4" cabelo="#3a2414" penteado="longo" />
    {f < ab - 3 && <LinhasVel f={f} x={800 + 200 * ramp(f, 0, ab)} y={2060} h={880} />}
    {f < ab ? <Bola x={lerp(800, 1000, ramp(f, 0, ab)) + 120} y={2040} r={48} f={f} />
      : <BolaVoo f={f} de={ab} duracao={Math.max(4, gol - ab)} x0={1120} y0={2040} x1={1720} y1={1470} r0={48} r1={18} arco={20} />}
    {f < tm - 2 ? (f >= nv - 2 && <Placa nome="NAT VENDITO" cores={FER.cores} x={1104} y={880} f={f} de={nv} size={110} rot={-2} />)
      : <TextoPalco f={f} t="23 MIN" x={1150} y={880} de={tm} size={170} rot={3} cor="#ffd640" />}
  </Palco>);
};

// 2 — Brena (contra na ida) encobre a goleira e empata (estádio ao anoitecer, gol à esquerda) -> 1 x 1
const s2 = (f) => {
  const br = wt(2, 'Brena') - 3, co = wt(2, 'contra') - 3, em = wt(2, 'empatou'), ch = em - 9, hit = hitDe(f, [br, co, em]);
  const z = lerp(1.22, 1.06, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1210, 1010, smooth(ramp(f, 0, 40))), 1390 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_MIX} />
    <Gol x={720} base={1690} s={1.15} estufa={f >= em ? Math.max(0, 1 - (f - em) / 12) : 0} />
    <Goleiro f={f} time={GK_FER} s={1.3} x={f >= ch ? lerp(860, 980, ramp(f, ch, em)) : 860 + 12 * Math.sin(f * 0.25)} base={1700}
      gesto={f >= ch ? 'up' : 'cintura'} expr={f >= em ? 'choque' : 'bravo'} pele="#f3d1b0" cabelo="#3a2414" penteado="coque" />
    <Atleta f={f} time={PAL} num="" x={lerp(1350, 1160, ramp(f, 0, ch))} y={f >= em + 3 ? 2050 - Math.abs(Math.sin((f - em) * 0.3)) * 55 : 2050} h={880} seed={53} flip look={-1}
      run={f < ch - 3} chute={pulse(f, ch, 5)} gesto={f >= em + 2 ? 'comemora' : f < co ? 'maos_peito' : 'cintura'} expr={f >= em ? 'sorriso' : f < co ? 'preocupado' : 'curioso'}
      pele="#e8b48c" cabelo="#2a1a10" penteado="longo" />
    {f < ch ? <Bola x={lerp(1350, 1160, ramp(f, 0, ch)) - 150} y={2035} r={48} f={f} />
      : <BolaVoo f={f} de={ch} duracao={9} x0={1010} y0={2035} x1={600} y1={1500} r0={48} r1={20} arco={60} />}
    {f < co - 2 ? (f >= br - 2 && <Placa nome="BRENA" cores={PAL.cores} x={1080} y={880} f={f} de={br} size={120} rot={-2} />)
      : f < em - 1 ? <TextoPalco f={f} t="CONTRA NA IDA" x={1104} y={880} de={co} size={92} rot={2} cor="#ffffff" />
      : <TextoPalco f={f} t="1 x 1" x={1080} y={880} de={em} size={200} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 3 — prancheta: cruzamento, Glaucia de cabeça -> 2 x 1
const s3 = (f) => {
  const se = wt(3, 'segundo') - 3, gl = wt(3, 'Glaucia') - 3, ca = wt(3, 'cabeca') - 3, hit = hitDe(f, [se, gl, ca]);
  const z = lerp(1.2, 1.06, smooth(ramp(f, 0, 30))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const C = [1500, 700], G = [1040, 470], R = [1060, 320];
  const t1 = ramp(f, gl - 6, ca), t2 = ramp(f, ca, ca + 6);
  const bx = t2 > 0 ? lerp(G[0], R[0], t2) : lerp(C[0] - 40, G[0], t1);
  const by = t2 > 0 ? lerp(G[1], 305, t2) : lerp(C[1], G[1], t1) - 140 * Math.sin(Math.PI * t1);
  return (<Palco cam={[lerp(900, 1000, smooth(ramp(f, 0, ca))), lerp(1080, 900, smooth(ramp(f, 0, ca))) + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <rect x={0} y={-500} width={2208} height={520} fill="#3b2a1e" /><Prancheta />
    <rect x={954} y={262} width={300} height={80} fill="rgba(255,255,255,.25)" stroke="#fff" strokeWidth={14} />
    {[[860, 600], [1250, 560], [700, 880]].map(([x, y], i) => <Pino key={i} f={f} x={x + (f > gl ? 18 * Math.sin(f * 0.3 + i) : 0)} y={y} cores={FER.cores} de={i * 2} s={74} />)}
    <Pino f={f} x={lerp(1060, 1180, t2)} y={400} cores={GK_FER.cores} de={5} s={78} />
    <Pino f={f} x={C[0]} y={C[1]} cores={PAL.cores} de={0} s={96} />
    <Pino f={f} x={lerp(980, G[0], ramp(f, 0, ca))} y={lerp(700, G[1], ramp(f, 0, ca))} cores={PAL.cores} de={0} s={100} />
    <Seta f={f} a={[C[0] - 40, C[1]]} b={[G[0] + 50, G[1]]} de={gl - 6} duracao={10} />
    <Seta f={f} a={G} b={R} de={ca} duracao={6} cor="#ffffff" />
    <Bola x={bx} y={by} r={32} f={f} />
    {f < gl - 2 ? (f >= se - 2 && <TextoPalco f={f} t="2º TEMPO" x={960} y={1180} de={se} size={110} rot={-2} cor="#ffffff" />)
      : f < ca + 3 ? <Placa nome="GLAUCIA" cores={PAL.cores} x={960} y={1220} f={f} de={gl} size={115} rot={-2} />
      : <TextoPalco f={f} t="2 x 1" x={960} y={1180} de={ca + 3} size={190} rot={3} cor="#ffd640" />}
  </Palco>);
};

// 4 — conta: cartão vermelho na Ferroviária, Benítez no contra-ataque -> 3 x 1
const s4 = (f) => {
  const ex = wt(4, 'expulsa') - 3, be = wt(4, 'Benitez') - 3, um = wt(4, 'tres') - 3, hit = hitDe(f, [ex, be, um]);
  const z = lerp(1.18, 1.02, easeOut(ramp(f, 0, 14))) * (1 + 0.0014 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const card = f >= ex - 2 && f < be - 2;
  return (<Palco cam={[lerp(1000, 1160, smooth(ramp(f, 0, 90))), 1300 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <ContaBg />
    <Atleta f={f} time={PAL} num="" x={1380} y={1900 - (f >= um ? Math.abs(Math.sin((f - um) * 0.3)) * 60 : 0)} h={900} seed={54} flip look={-0.6}
      run={f >= be && f < um - 4} gesto={f >= um ? 'comemora' : 'aponta'} expr={f >= um ? 'sorriso' : 'curioso'} pele="#c98d62" cabelo="#151010" penteado="longo" />
    <Atleta f={f} time={FER} num="" x={830} y={1900} h={840} seed={36} look={0.8}
      gesto={f >= um ? 'cabeca' : f >= ex ? 'ombros' : 'cintura'} expr={f >= um ? 'medo' : f >= ex ? 'choque' : 'preocupado'} pele="#f0c8a4" cabelo="#3a2414" penteado="coque" />
    {card && <g transform={`translate(1104 ${720 - 40 * easeOut(ramp(f, ex - 2, ex + 6))}) rotate(${-8 + 4 * Math.sin(f * 0.3)})`}>
      <rect x={-70} y={-100} width={140} height={200} rx={14} fill="#e0242a" stroke="#241726" strokeWidth={10} /></g>}
    {card ? <TextoPalco f={f} t="EXPULSA" x={1104} y={1000} de={ex} size={130} rot={3} cor="#ffffff" />
      : f >= be - 2 && f < um - 2 ? <Placa nome="BENÍTEZ" cores={PAL.cores} x={1104} y={900} f={f} de={be} size={115} rot={-2} />
      : f >= um - 2 && <TextoPalco f={f} t="3 x 1" x={1104} y={920} de={um} size={220} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 5 — telão: TRICAMPEÃO -> 5º TÍTULO, taça genérica e confete
const s5 = (f) => {
  const pa = wt(5, 'Palmeiras') - 3, tr = wt(5, 'tricampeao') - 3, qu = wt(5, 'quinto') - 3, hit = hitDe(f, [pa, tr, qu]);
  const z = lerp(1.1, 0.98, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 90))), 1390 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Telao f={f} luz="noite" torcida={T_PAL} />
    <Atleta f={f} time={PAL} num="" x={820} y={2060 - Math.abs(Math.sin(f * 0.3)) * 50} h={860} seed={33} look={0.6}
      gesto={f >= qu ? 'up' : 'comemora'} expr="sorriso" pele="#f0c8a4" cabelo="#d8b070" penteado="longo" />
    <Atleta f={f} time={PAL} num="" x={1420} y={2060 - Math.abs(Math.sin(f * 0.3 + 1.2)) * 50} h={840} seed={55} flip look={-0.4}
      gesto={f >= qu ? 'comemora' : 'punho'} expr={f >= qu ? 'sorriso' : 'curioso'} pele="#5a3a28" cabelo="#151010" penteado="coque" />
    {f >= qu && <Trofeu x={1120} y={1700} h={360 * easeOut(ramp(f, qu, qu + 8))} />}
    {f < qu - 2 ? <TelaoTexto f={f} de={tr} linhas={[['TRICAMPEÃO', 100]]} y={860} cor="#ffd640" />
      : <TelaoTexto f={f} de={qu} linhas={[['5º TÍTULO', 110]]} y={860} />}
    {f >= pa && <Confete f={f} de={pa} n={50} cores={['#1b6b3a', '#ffffff', '#ffd640']} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
