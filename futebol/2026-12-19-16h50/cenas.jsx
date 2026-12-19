// FIM DE JOGO EP. 19 (só registro interno) — Premier League: Liverpool 2x1 Tottenham, Anfield (19/12/2026 16h50).
import React from 'react';
import {Palco, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta, Vestiario,
  Gol, Goleiro, Bola, BolaVoo, LinhasVel, Confete, wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const LIV = time('LIVERPOOL'), TOT = time('TOTTENHAM'), ARS = {cores: ['#db0007', '#ffffff', '#db0007']};
const TORC_LIV = {pele: '#f0c8a4', cabelo: '#6a3a1c', penteado: 'curto', roupa: '#c8102e', calca: '#2e3a52'};
const T_LIV = ['#c8102e', '#c8102e', '#ffffff', '#c8102e'], T_MIX = ['#c8102e', '#ffffff', '#132257', '#c8102e'];
const GK_LIV = {cores: ['#36b37e', '#111111', '#111111']}, GK_TOT = {cores: ['#f5c400', '#111111', '#111111']};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor do Liverpool) -> vestiário em festa, 5 PONTOS -> placa GAKPO
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_LIV} /></Palco>
    <Close f={f} {...TORC_LIV} expr={f < 14 ? 'choque' : 'sorriso'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f + 8} linhas={['A 5 PONTOS', 'DO *LÍDER!*']} y={390} size={135} maxw={960} stagger={0} />
  </>);
  const g = f - CAPA, ci = wt(0, 'cinco') - 3, ga = wt(0, 'Gakpo') - 3, hit = hitDe(f, [CAPA, ci, ga]);
  const z = lerp(1.25, 1.06, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={LIV.cores} />
    <Atleta f={f} time={LIV} num="" x={760} y={1800 - Math.abs(Math.sin(g * 0.3)) * 45} h={820} seed={21} look={1} gesto="comemora" expr="sorriso" pele="#5a3a28" cabelo="#151010" />
    <Atleta f={f} time={LIV} num="" x={1450} y={1800} h={840} seed={22} flip look={-0.5} gesto={f >= ga ? 'aponta' : 'punho'} expr={f >= ga ? 'sorriso' : 'curioso'} pele="#f0c8a4" cabelo="#c99a5a" />
    {f < ga - 2 ? (f >= ci - 2 && <TextoPalco f={f} t="5 PONTOS" x={1104} y={900} de={ci} size={135} rot={-3} cor="#ffd640" />)
      : <Placa nome="GAKPO" cores={LIV.cores} x={1104} y={880} f={f} de={ga} size={130} rot={2} />}
  </Palco>);
};

// 1 — Wirtz passa, Gakpo abre o placar (estádio de tarde, gol à direita)
const s1 = (f) => {
  const pr = wt(1, 'primeiro') - 3, wi = wt(1, 'Wirtz') - 3, pa = wt(1, 'passe') - 3, ga = wt(1, 'Gakpo') - 3, gol = wt(1, 'placar');
  const chute = gol - 8, hit = hitDe(f, [pr, wi, ga, gol]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0011 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const chega = pa + 14;
  return (<Palco cam={[lerp(960, 1210, smooth(ramp(f, pa, gol))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="tarde" torcida={T_LIV} />
    <Gol x={1580} base={1660} estufa={f >= gol ? Math.max(0, 1 - (f - gol) / 12) : 0} />
    <Goleiro f={f} time={GK_TOT} x={f >= chute ? lerp(1560, 1450, ramp(f, chute, gol)) : 1560 + 10 * Math.sin(f * 0.25)} base={1665}
      gesto={f >= chute ? 'up' : 'cintura'} expr={f >= gol ? 'choque' : 'bravo'} pele="#f3d1b0" cabelo="#3a2414" />
    <Atleta f={f} time={LIV} num="" x={f < pa ? lerp(470, 640, ramp(f, 0, pa)) : 640} y={1900} h={700} seed={44} look={1} run={f < pa - 3}
      chute={pulse(f, pa, 5)} gesto={f >= gol ? 'comemora' : 'cintura'} expr={f >= gol ? 'sorriso' : 'bravo'} pele="#f0c8a4" cabelo="#3a2414" />
    {f < pa - 3 && <LinhasVel f={f} x={470 + 170 * ramp(f, 0, pa)} y={1900} h={700} />}
    <Atleta f={f} time={LIV} num="" x={1080} y={f >= gol + 3 ? 2060 - Math.abs(Math.sin((f - gol) * 0.3)) * 55 : 2060} h={880} seed={21} look={f < chega ? -1 : 1}
      chute={pulse(f, chute, 5)} gesto={f >= gol + 3 ? 'comemora' : f >= pa ? 'cintura' : 'up'} expr={f >= gol ? 'sorriso' : 'curioso'} pele="#5a3a28" cabelo="#151010" />
    {f < pa ? <Bola x={lerp(470, 640, ramp(f, 0, pa)) + 105} y={1890} r={38} f={f} />
      : f < chega ? <BolaVoo f={f} de={pa} duracao={14} x0={745} y0={1890} x1={1225} y1={2030} r0={38} r1={48} arco={10} />
      : f < chute ? <Bola x={1225} y={2030} r={48} f={f} />
      : <BolaVoo f={f} de={chute} duracao={8} x0={1225} y0={2030} x1={1690} y1={1570} r0={48} r1={18} arco={40} />}
    {f < wi - 2 ? (f >= pr - 2 && <TextoPalco f={f} t="1º TEMPO" x={975} y={880} de={pr} size={120} rot={-2} cor="#ffffff" />)
      : f < ga - 2 ? <Placa nome="WIRTZ" cores={LIV.cores} x={985} y={880} f={f} de={wi} size={110} rot={-2} />
      : f < gol - 1 ? <Placa nome="GAKPO" cores={LIV.cores} x={1130} y={880} f={f} de={ga} size={110} rot={2} />
      : <TextoPalco f={f} t="1 x 0" x={1210} y={880} de={gol} size={200} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 2 — Alisson defende um chute; depois Maddison empata (noite, gol à esquerda)
const s2 = (f) => {
  const al = wt(2, 'Alisson') - 3, df = wt(2, 'defesas') - 3, ma = wt(2, 'Maddison') - 3, em = wt(2, 'empatou');
  const pega = al + 9, ch2 = em - 8, hit = hitDe(f, [al, df, ma, em]);
  const z = lerp(1.22, 1.06, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const px = f < ma ? 1380 : lerp(1380, 1300, ramp(f, ma, ch2));
  const gkx = f < al ? 740 + 12 * Math.sin(f * 0.25) : f < ma ? lerp(740, 800, ramp(f, al, pega)) : f >= ch2 ? lerp(760, 650, ramp(f, ch2, em)) : 760;
  return (<Palco cam={[lerp(1210, 1010, smooth(ramp(f, 0, 30))), 1390 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_MIX} />
    <Gol x={720} base={1690} s={1.15} estufa={f >= em ? Math.max(0, 1 - (f - em) / 12) : 0} />
    <Goleiro f={f} time={GK_LIV} s={1.3} x={gkx} base={1700}
      gesto={(f >= al + 3 && f < ma) || f >= ch2 ? 'up' : 'cintura'} expr={f >= em ? 'choque' : f >= pega ? 'sorriso' : 'bravo'} pele="#f3d1b0" cabelo="#3a2414" barba="#3a2414" />
    <Atleta f={f} time={TOT} num="" x={px} y={2050} h={870} seed={52} flip look={-1} chute={pulse(f, f < ma ? al : ch2, 5)}
      gesto={f >= em + 2 ? 'comemora' : 'cintura'} expr={f >= em ? 'sorriso' : f >= pega ? 'choque' : 'bravo'} pele="#8a5a3c" cabelo="#151010" />
    {f < al ? <Bola x={px - 150} y={2035} r={48} f={f} />
      : f < pega ? <BolaVoo f={f} de={al} duracao={9} x0={1230} y0={2035} x1={800} y1={1290} r0={48} r1={22} arco={30} />
      : f < ma ? <Bola x={lerp(800, 1180, ramp(f, pega, ma))} y={lerp(1290, 2035, ramp(f, pega, ma))} r={lerp(22, 48, ramp(f, pega, ma))} f={f} />
      : f < ch2 ? <Bola x={px - 150} y={2035} r={48} f={f} />
      : <BolaVoo f={f} de={ch2} duracao={8} x0={px - 150} y0={2035} x1={620} y1={1450} r0={48} r1={20} arco={30} />}
    {f < df - 2 ? (f >= al - 2 && <Placa nome="ALISSON" cores={GK_LIV.cores} x={1080} y={880} f={f} de={al} size={115} rot={-2} />)
      : f < ma - 2 ? <TextoPalco f={f} t="DEFENDEU!" x={1060} y={880} de={df} size={128} rot={-3} cor="#ffd640" />
      : f < em - 1 ? <Placa nome="MADDISON" cores={TOT.cores} x={1080} y={880} f={f} de={ma} size={110} rot={2} />
      : <TextoPalco f={f} t="1 x 1" x={1060} y={880} de={em} size={200} rot={-3} cor="#ffffff" />}
  </Palco>);
};

// 3 — prancheta: Barcola cruza, Gakpo cabeceia -> DE CABEÇA!
const s3 = (f) => {
  const pe = wt(3, 'Perto') - 3, ba = wt(3, 'Barcola') - 3, cr = wt(3, 'cruzou') - 3, ga = wt(3, 'Gakpo') - 3, ca = wt(3, 'cabeca') - 3, hit = hitDe(f, [ba, cr, ga, ca]);
  const z = lerp(1.2, 1.06, smooth(ramp(f, 0, 30))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const B = [420, 560], H = [1180, 520], G = [1060, 320];
  const tc = ramp(f, cr, cr + 12), th = ramp(f, ca, ca + 7);
  const bx = th > 0 ? lerp(H[0], G[0], th) : lerp(B[0] + 80, H[0], tc), by = th > 0 ? lerp(H[1], 305, th) : lerp(B[1] - 40, H[1] - 30, tc) - 120 * Math.sin(Math.PI * tc);
  return (<Palco cam={[lerp(900, 1000, smooth(ramp(f, 0, ca))), lerp(1080, 900, smooth(ramp(f, 0, ca))) + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <rect x={0} y={-500} width={2208} height={520} fill="#3b2a1e" /><Prancheta />
    <rect x={954} y={262} width={300} height={80} fill="rgba(255,255,255,.25)" stroke="#fff" strokeWidth={14} />
    {[[900, 600], [1320, 640], [760, 820]].map(([x, y], i) => <Pino key={i} f={f} x={x + (f > cr ? 18 * Math.sin(f * 0.3 + i) : 0)} y={y} cores={TOT.cores} de={i * 2} s={74} />)}
    <Pino f={f} x={lerp(1060, 1180, th)} y={420} cores={GK_TOT.cores} de={5} s={78} />
    <Pino f={f} x={B[0]} y={B[1]} cores={LIV.cores} de={0} s={96} />
    <Pino f={f} x={lerp(1260, H[0], ramp(f, 0, cr + 10))} y={lerp(760, H[1], ramp(f, 0, cr + 10))} cores={LIV.cores} de={0} s={100} />
    <Seta f={f} a={[B[0] + 60, B[1] - 40]} b={[H[0] - 50, H[1]]} de={cr} duracao={12} />
    <Seta f={f} a={H} b={G} de={ca} duracao={7} cor="#ffffff" />
    <Bola x={bx} y={by} r={32} f={f} />
    {f >= pe - 2 && (f < ba - 2 ? <TextoPalco f={f} t="PERTO DO FIM" x={960} y={1330} de={pe} size={100} rot={-2} cor="#ffffff" />
      : f < ga - 2 ? <Placa nome="BARCOLA" cores={LIV.cores} x={960} y={1390} f={f} de={ba} size={110} rot={-2} />
      : f < ca - 2 ? <Placa nome="GAKPO" cores={LIV.cores} x={960} y={1390} f={f} de={ga} size={110} rot={2} />
      : <TextoPalco f={f} t="DE CABEÇA!" x={960} y={1330} de={ca} size={120} rot={3} cor="#ffd640" />)}
  </Palco>);
};

// 4 — telão: 2 x 1 -> 29 PONTOS -> ARSENAL 34
const s4 = (f) => {
  const li = wt(4, 'Liverpool') - 3, vi = wt(4, 'Vinte') - 3, ar = wt(4, 'Arsenal') - 3, hit = hitDe(f, [li, vi, ar]);
  const z = lerp(1.1, 0.98, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 90))), 1390 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Telao f={f} luz="noite" torcida={T_LIV} />
    <Atleta f={f} time={LIV} num="" x={820} y={2060 - (f < vi ? Math.abs(Math.sin(f * 0.3)) * 50 : 0)} h={860} seed={21} look={0.6}
      gesto={f >= ar ? 'cintura' : 'comemora'} expr={f >= ar ? 'desconfiado' : 'sorriso'} pele="#5a3a28" cabelo="#151010" />
    <Atleta f={f} time={LIV} num="" x={1420} y={2060} h={840} seed={22} flip look={-0.4} gesto={f >= ar ? 'aponta' : 'punho'} expr={f >= ar ? 'curioso' : 'sorriso'} pele="#f0c8a4" cabelo="#c99a5a" />
    {f < vi - 2 ? <TelaoTexto f={f} de={li} linhas={[['LIVERPOOL 2 x 1', 90]]} y={860} cor="#ffd640" />
      : f < ar - 2 ? <TelaoTexto f={f} de={vi} linhas={[['29 PONTOS', 105]]} y={860} />
      : <TelaoTexto f={f} de={ar} linhas={[['ARSENAL 34', 100]]} y={860} cor="#ffd640" />}
    {f >= vi && <Confete f={f} de={vi} n={40} cores={['#c8102e', '#ffffff', '#ffd640']} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
