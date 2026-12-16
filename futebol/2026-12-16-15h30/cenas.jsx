// FIM DE JOGO EP. 18 (só registro interno) — final do Intercontinental: PSG 2x0 Mamelodi Sundowns (16/12/2026 15h30).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta, Trofeu, Brilho,
  Gol, Goleiro, Bola, BolaVoo, LinhasVel, Confete, wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const PAL = time('PALMEIRAS'), SUN = time('SUNDOWNS'), PSG = time('PSG'), FLA = time('FLAMENGO');
const TORC_PAL = {pele: '#c98d62', cabelo: '#151010', penteado: 'curto', roupa: '#1b6b3a', calca: '#2e3a52'};
const T_SUN = ['#f5c400', '#f5c400', '#1b6b3a', '#ffffff'], T_PSG = ['#1d2f5e', '#d4282c', '#ffffff', '#1d2f5e'], T_MIX = ['#f5c400', '#1d2f5e', '#1b6b3a', '#d4282c'];
const GK_SUN = {cores: ['#e8752a', '#111111', '#111111']}, GK_PSG = {cores: ['#36b37e', '#1d2f5e', '#1d2f5e']};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor palmeirense) -> telão PSG 2 x 0, jogador do Sundowns lamenta
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_SUN} /></Palco>
    <Close f={f} {...TORC_PAL} expr={f < 14 ? 'choque' : 'sorriso'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f + 8} linhas={['ALGOZ DO VERDÃO', '*PERDEU!*']} y={390} size={130} maxw={960} stagger={0} />
  </>);
  const g = f - CAPA, pe = wt(0, 'perdeu') - 3, do_ = wt(0, 'dois') - 3, hit = hitDe(f, [CAPA, pe, do_]);
  const z = lerp(1.25, 1.06, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, do_, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Telao f={f} luz="noite" torcida={T_MIX} />
    <Atleta f={f} time={SUN} num="" x={830} y={2060} h={860} seed={51} look={f >= do_ ? 0 : 0.5} gesto="cabeca" expr={f >= do_ ? 'choque' : 'preocupado'} pele="#5a3a28" cabelo="#151010" />
    <Atleta f={f} time={PSG} num="" x={1400} y={2040 - Math.abs(Math.sin(g * 0.3)) * 50} h={840} seed={31} flip look={-0.5} gesto="comemora" expr="sorriso" pele="#f0c8a4" cabelo="#3a2414" />
    {f < do_ - 2 ? <TelaoTexto f={f} de={CAPA} linhas={[['FIM DE JOGO', 120]]} y={800} />
      : <TelaoTexto f={f} de={do_} linhas={[['PSG 2 x 0', 135]]} y={800} cor="#ffd640" />}
  </Palco>);
};

// 1 — gol de Ferran Torres: cruzamento rasteiro da esquerda, ele completa
const s1 = (f) => {
  const pr = wt(1, 'primeiro') - 3, me = wt(1, 'Nuno') - 3, cr = wt(1, 'cruzou') - 3, to = wt(1, 'Ferran') - 3, gol = wt(1, 'fez');
  const chute = gol - 8, hit = hitDe(f, [pr, me, to, gol]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0011 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const chega = cr + 14;
  return (<Palco cam={[lerp(960, 1210, smooth(ramp(f, cr, gol))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="tarde" torcida={T_PSG} />
    <Gol x={1580} base={1660} estufa={f >= gol ? Math.max(0, 1 - (f - gol) / 12) : 0} />
    <Goleiro f={f} time={GK_SUN} x={f >= chute ? lerp(1560, 1450, ramp(f, chute, gol)) : 1560 + 10 * Math.sin(f * 0.25)} base={1665}
      gesto={f >= chute ? 'up' : 'cintura'} expr={f >= gol ? 'choque' : 'bravo'} pele="#5a3a28" />
    <Atleta f={f} time={PSG} num="" x={f < cr ? lerp(470, 640, ramp(f, 0, cr)) : 640} y={1900} h={700} seed={44} look={1} run={f < cr - 3}
      chute={pulse(f, cr, 5)} gesto={f >= gol ? 'comemora' : 'cintura'} expr={f >= gol ? 'sorriso' : 'bravo'} pele="#8a5a3c" cabelo="#151010" />
    {f < cr - 3 && <LinhasVel f={f} x={470 + 170 * ramp(f, 0, cr)} y={1900} h={700} />}
    <Atleta f={f} time={PSG} num="" x={1080} y={f >= gol + 3 ? 2060 - Math.abs(Math.sin((f - gol) * 0.3)) * 55 : 2060} h={880} seed={31} look={f < chega ? -1 : 1}
      chute={pulse(f, chute, 5)} gesto={f >= gol + 3 ? 'comemora' : f >= cr ? 'cintura' : 'up'} expr={f >= gol ? 'sorriso' : 'curioso'} pele="#f0c8a4" cabelo="#3a2414" />
    {f < cr ? <Bola x={lerp(470, 640, ramp(f, 0, cr)) + 105} y={1890} r={38} f={f} />
      : f < chega ? <BolaVoo f={f} de={cr} duracao={14} x0={745} y0={1890} x1={1225} y1={2030} r0={38} r1={48} arco={10} />
      : f < chute ? <Bola x={1225} y={2030} r={48} f={f} />
      : <BolaVoo f={f} de={chute} duracao={8} x0={1225} y0={2030} x1={1690} y1={1570} r0={48} r1={18} arco={40} />}
    {f < me - 2 ? (f >= pr - 2 && <TextoPalco f={f} t="FIM DO 1º TEMPO" x={975} y={880} de={pr} size={84} rot={-2} cor="#ffffff" />)
      : f < to - 2 ? <Placa nome="NUNO MENDES" cores={PSG.cores} x={985} y={880} f={f} de={me} size={84} rot={-2} />
      : f < gol - 1 ? <Placa nome="FERRAN TORRES" cores={PSG.cores} x={1130} y={880} f={f} de={to} size={84} rot={2} />
      : <TextoPalco f={f} t="1 x 0" x={1210} y={880} de={gol} size={200} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 2 — Matuludi rouba e bate, Safonov defende (noite, gol à esquerda)
const s2 = (f) => {
  const qu = wt(2, 'quase') - 3, ma = wt(2, 'Matuludi') - 3, fo = wt(2, 'forte') - 3, de = wt(2, 'defendeu') - 3, sa = wt(2, 'Safonov') - 3;
  const pega = fo + 9, hit = hitDe(f, [qu, ma, fo, de]);
  const z = lerp(1.22, 1.06, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const px = lerp(1640, 1380, easeOut(ramp(f, ma, fo)));
  return (<Palco cam={[lerp(1210, 1010, smooth(ramp(f, ma, fo + 8))), 1390 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_SUN} />
    <Gol x={720} base={1690} s={1.15} />
    <Goleiro f={f} time={GK_PSG} s={1.3} x={f >= fo ? lerp(740, 800, ramp(f, fo, pega)) : 740 + 12 * Math.sin(f * 0.25)} base={1700}
      gesto={f >= fo + 3 ? 'up' : 'cintura'} expr={f >= pega + 3 ? 'sorriso' : 'bravo'} pele="#f3d1b0" cabelo="#8a6a3c" />
    <Atleta f={f} time={SUN} num="" x={px} y={2050} h={870} seed={52} flip look={f >= de ? 0 : -1} run={f >= ma && f < fo - 5} chute={pulse(f, fo, 5)}
      gesto={f >= de ? 'cabeca' : 'cintura'} expr={f >= pega ? 'choque' : f >= ma ? 'bravo' : 'curioso'} pele="#5a3a28" cabelo="#151010" />
    {f >= ma && f < fo - 5 && <LinhasVel f={f} x={px + 60} y={2050} h={870} dir={1} />}
    {f < fo ? <Bola x={px - 150} y={2035} r={48} f={f} />
      : f < pega ? <BolaVoo f={f} de={fo} duracao={9} x0={1230} y0={2035} x1={800} y1={1290} r0={48} r1={22} arco={30} /> : <Bola x={800} y={1290} r={22} f={0} />}
    {f < ma - 2 ? (f >= qu - 2 && <TextoPalco f={f} t="QUASE!" x={1180} y={880} de={qu} size={170} rot={-3} cor="#ffd640" />)
      : f < sa - 2 ? <Placa nome="MATULUDI" cores={SUN.cores} x={1080} y={880} f={f} de={ma} size={115} rot={-2} />
      : f < de + 2 ? <Placa nome="SAFONOV" cores={PSG.cores} x={1010} y={880} f={f} de={sa} size={120} rot={2} />
      : <TextoPalco f={f} t="DEFENDEU!" x={1010} y={880} de={de + 2} size={128} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 3 — prancheta: Ndjantou dribla e bate quase sem ângulo -> close do goleiro que falhou
const s3 = (f) => {
  const nd = wt(3, 'Ndjantou') - 3, an = wt(3, 'angulo') - 3, go = wt(3, 'goleiro') - 3, pa = wt(3, 'Palmeiras') - 3, fa = wt(3, 'falhou') - 3, hit = hitDe(f, [nd, an, pa, fa]);
  if (f >= go) { const g = f - go; return (<>
    <Palco cam={[1480 + 40 * Math.sin(g * 0.06), 1400, 1.3 * (1 + 0.002 * g), null, kick(f, hit) * 0.8]} luz="vivo" desfoque={10}><Estadio f={f} luz="dia" torcida={T_SUN} /><Gol x={1480} base={1660} s={1.6} /></Palco>
    <Close f={f} pele="#5a3a28" cabelo="#151010" penteado="curto" roupa="#e8752a" expr={f >= fa ? 'choque' : f >= pa ? 'preocupado' : 'sorriso'} look={f >= fa ? 0 : f >= pa ? 0.7 : -0.5} s={0.88 * (1 + 0.0012 * g) * (1 + 0.08 * pulse(f, hit, 8))} />
    {f < fa ? <Texto f={f} de={go} linhas={['O HERÓI DOS', '*PÊNALTIS*']} y={390} size={120} /> : <Texto f={f} de={fa} linhas={['*FALHOU!*']} y={430} size={190} />}
  </>); }
  const z = lerp(1.2, 1.06, smooth(ramp(f, 0, 30))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const R = [[640, 1280], [800, 960], [520, 470]], G = [1060, 320];
  const t1 = ramp(f, nd, nd + 12), t2 = ramp(f, nd + 12, an - 2), ts = ramp(f, an, an + 8);
  const bx = t2 > 0 ? lerp(R[1][0], R[2][0], t2) : lerp(R[0][0], R[1][0], t1), by = t2 > 0 ? lerp(R[1][1], R[2][1], t2) : lerp(R[0][1], R[1][1], t1);
  return (<Palco cam={[lerp(980, 940, smooth(ramp(f, nd, an))), lerp(1120, 960, smooth(ramp(f, 0, an))) + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <rect x={0} y={-500} width={2208} height={520} fill="#3b2a1e" /><Prancheta />
    <rect x={954} y={262} width={300} height={80} fill="rgba(255,255,255,.25)" stroke="#fff" strokeWidth={14} />
    {[[900, 700], [560, 900], [1240, 760]].map(([x, y], i) => <Pino key={i} f={f} x={x + (f > nd ? 22 * Math.sin(f * 0.3 + i) : 0)} y={y} cores={SUN.cores} de={i * 2} s={74} />)}
    <Pino f={f} x={lerp(1060, 960, ts)} y={440} cores={GK_SUN.cores} de={5} s={78} />
    <Seta f={f} a={R[0]} b={R[1]} de={nd} duracao={12} /><Seta f={f} a={R[1]} b={R[2]} de={nd + 12} duracao={Math.max(4, an - nd - 14)} />
    <Seta f={f} a={R[2]} b={G} de={an} duracao={8} cor="#ffffff" />
    <Pino f={f} x={bx} y={by} cores={PSG.cores} de={0} s={100} />
    <Bola x={ts > 0 ? lerp(R[2][0] + 95, G[0], ts) : bx + 95} y={ts > 0 ? lerp(R[2][1] - 40, 305, ts) : by - 40} r={32} f={f} />
    {f >= nd - 2 && (f < an - 2 ? <Placa nome="NDJANTOU" cores={PSG.cores} x={960} y={1390} f={f} de={nd} size={110} rot={-2} />
      : <TextoPalco f={f} t="SEM ÂNGULO!" x={950} y={1330} de={an} size={104} rot={3} cor="#ffd640" />)}
  </Palco>);
};

// 4 — festa do PSG com taça genérica -> BICAMPEÃO -> Flamengo, a vítima de 2025
const s4 = (f) => {
  const ca = wt(4, 'campeao') - 3, se = wt(4, 'segundo') - 3, pa = wt(4, 'passado') - 3, fl = wt(4, 'Flamengo') - 3, hit = hitDe(f, [ca, se, pa, fl]);
  const v = f >= pa;
  const z = (v ? lerp(1.2, 1.08, easeOut(ramp(f, pa, pa + 12))) : lerp(1.25, 1.06, easeOut(ramp(f, 0, 14)))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  if (!v) return (<Palco cam={[1104 + 22 * Math.sin(f * 0.05), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={T_PSG} />
    <Atleta f={f} time={PSG} num="" x={700} y={1960 - Math.abs(Math.sin(f * 0.28)) * 50} h={760} seed={44} look={1} gesto="comemora" expr="sorriso" pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={PSG} num="" x={1510} y={1960 - Math.abs(Math.sin(f * 0.28 + 1)) * 50} h={760} seed={31} flip look={-1} gesto="comemora" expr="sorriso" pele="#f0c8a4" cabelo="#3a2414" />
    <rect x={960} y={1800} width={290} height={230} rx={14} fill="#e9edf5" stroke="#241726" strokeWidth={10} /><rect x={930} y={1770} width={350} height={50} rx={12} fill="#ffffff" stroke="#241726" strokeWidth={10} />
    <rect x={1076} y={1495} width={56} height={120} fill="#e8b93c" stroke="#241726" strokeWidth={10} /><Trofeu x={1104} y={1575} h={420 * (1 + 0.06 * pulse(f, hit, 8))} /><Brilho x={1230} y={1340} r={34 + 18 * Math.sin(f * 0.3)} />
    <Confete f={f} de={0} n={80} cores={['#1d2f5e', '#d4282c', '#ffffff', '#ffd640']} />
    {f >= ca - 2 && (f < se - 2 ? <TextoPalco f={f} t="CAMPEÃO!" x={1104} y={880} de={ca} size={140} rot={-3} cor="#ffffff" />
      : <TextoPalco f={f} t="BICAMPEÃO!" x={1104} y={880} de={se} size={122} rot={2} cor="#ffd640" />)}
  </Palco>);
  return (<Palco cam={[lerp(1060, 1130, smooth(ramp(f, pa, pa + 50))), 1390 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Telao f={f} luz="noite" torcida={['#c8102e', '#111111', '#c8102e', '#1d2f5e']} />
    <Atleta f={f} time={FLA} num="" x={1104} y={2070} h={900} seed={12} look={f >= fl ? 0 : 0.5} gesto={f >= fl ? 'cabeca' : 'cintura'} expr={f >= fl ? 'preocupado' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
    {f < fl - 2 ? <TelaoTexto f={f} de={pa} linhas={[['2025', 220]]} y={820} />
      : <Placa nome="FLAMENGO" cores={FLA.cores} x={1104} y={860} f={f} de={fl} size={108} rot={-2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
