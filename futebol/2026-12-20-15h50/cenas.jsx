// FIM DE JOGO EP. 20 (só registro interno) — Premier League: Arsenal 3x2 Manchester United, Emirates (20/12/2026 15h50).
import React from 'react';
import {Palco, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta, Vestiario, ContaBg,
  Gol, Goleiro, Bola, BolaVoo, LinhasVel, Confete, wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const ARS = time('ARSENAL'), MUN = time('MANCHESTER_UNITED'), CITY = {cores: ['#6cabdd', '#ffffff', '#1c2c5b']};
const TORC_ARS = {pele: '#f0c8a4', cabelo: '#3a2414', penteado: 'curto', roupa: '#db0007', calca: '#2e3a52'};
const T_ARS = ['#db0007', '#ffffff', '#db0007', '#ffffff'], T_MIX = ['#db0007', '#ffffff', '#111111', '#da291c'];
const GK_ARS = {cores: ['#f5c400', '#111111', '#111111']}, GK_MUN = {cores: ['#36b37e', '#111111', '#111111']};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor do Arsenal) -> vestiário: 3 GOLS -> placa B. FERNANDES
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_ARS} /></Palco>
    <Close f={f} {...TORC_ARS} expr={f < 14 ? 'choque' : 'preocupado'} look={f < 18 ? 0 : -0.6} s={0.92} />
    <Texto f={f + 8} linhas={['LÍDER LEVOU 2', 'DO *LANTERNA*']} y={390} size={112} maxw={900} stagger={0} />
  </>);
  const g = f - CAPA, tr = wt(0, 'tres') - 3, bf = wt(0, 'Fernandes') - 3, hit = hitDe(f, [CAPA, tr, bf]);
  const z = lerp(1.25, 1.06, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={ARS.cores} />
    <Atleta f={f} time={ARS} num="" x={760} y={1800 - (f < bf ? Math.abs(Math.sin(g * 0.3)) * 45 : 0)} h={820} seed={31} look={1}
      gesto={f >= bf ? 'cabeca' : 'comemora'} expr={f >= bf ? 'preocupado' : 'sorriso'} pele="#5a3a28" cabelo="#151010" />
    <Atleta f={f} time={ARS} num="" x={1450} y={1800} h={840} seed={32} flip look={-0.5} gesto={f >= bf ? 'ombros' : 'punho'} expr={f >= bf ? 'desconfiado' : 'curioso'} pele="#f0c8a4" cabelo="#c99a5a" />
    {f < bf - 2 ? (f >= tr - 2 && <TextoPalco f={f} t="3 GOLS" x={1104} y={900} de={tr} size={140} rot={-3} cor="#ffd640" />)
      : <Placa nome="B. FERNANDES" cores={MUN.cores} x={1104} y={880} f={f} de={bf} size={110} rot={2} />}
  </Palco>);
};

// 1 — Gabriel passa, Tzolis solta a bomba (1x0); Hincapié de cabeça (2x0). Estádio de tarde, gol à direita
const s1 = (f) => {
  const ga = wt(1, 'Gabriel') - 3, pa = wt(1, 'passe') - 3, tz = wt(1, 'Tzolis') - 3, bo = wt(1, 'bomba') - 3;
  const hi = wt(1, 'Hincapie') - 3, ca = wt(1, 'cabeca');
  const gol = bo + 8, hit = hitDe(f, [ga, tz, gol, hi, ca]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0011 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const chega = Math.min(pa + 14, bo - 1);
  const segundo = f >= hi - 2;
  return (<Palco cam={[lerp(960, 1210, smooth(ramp(f, pa, gol))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="tarde" torcida={T_ARS} />
    <Gol x={1580} base={1660} estufa={f >= gol && f < hi ? Math.max(0, 1 - (f - gol) / 12) : f >= ca ? Math.max(0, 1 - (f - ca) / 12) : 0} />
    <Goleiro f={f} time={GK_MUN} x={f >= bo && f < hi ? lerp(1560, 1470, ramp(f, bo, gol)) : 1560 + 10 * Math.sin(f * 0.25)} base={1665}
      gesto={f >= bo ? 'up' : 'cintura'} expr={f >= gol ? 'choque' : 'bravo'} pele="#f3d1b0" cabelo="#3a2414" />
    <Atleta f={f} time={ARS} num="" x={f < pa ? lerp(470, 640, ramp(f, 0, pa)) : 640} y={1900} h={700} seed={44} look={1} run={f < pa - 3}
      chute={pulse(f, pa, 5)} gesto={f >= gol ? 'comemora' : 'cintura'} expr={f >= gol ? 'sorriso' : 'bravo'} pele="#8a5a3c" cabelo="#151010" />
    {f < pa - 3 && <LinhasVel f={f} x={470 + 170 * ramp(f, 0, pa)} y={1900} h={700} />}
    <Atleta f={f} time={ARS} num="" x={1080} y={f >= gol + 3 ? 2060 - Math.abs(Math.sin((f - gol) * 0.3)) * 55 : 2060} h={880} seed={33} look={f < chega ? -1 : 1}
      chute={pulse(f, bo, 5)} gesto={f >= gol + 3 ? 'comemora' : f >= pa ? 'cintura' : 'up'} expr={f >= gol ? 'sorriso' : 'curioso'} pele="#f0c8a4" cabelo="#d8b070" />
    {segundo ? (f < ca - 6 ? <Bola x={lerp(1500, 1400, ramp(f, hi, ca - 6))} y={1350} r={26} f={f} />
        : <BolaVoo f={f} de={ca - 6} duracao={6} x0={1400} y0={1350} x1={1660} y1={1560} r0={26} r1={18} arco={10} />)
      : f < pa ? <Bola x={lerp(470, 640, ramp(f, 0, pa)) + 105} y={1890} r={38} f={f} />
      : f < chega ? <BolaVoo f={f} de={pa} duracao={chega - pa} x0={745} y0={1890} x1={1225} y1={2030} r0={38} r1={48} arco={10} />
      : f < bo ? <Bola x={1225} y={2030} r={48} f={f} />
      : <BolaVoo f={f} de={bo} duracao={8} x0={1225} y0={2030} x1={1720} y1={1480} r0={48} r1={18} arco={20} />}
    {f < tz - 2 ? (f >= ga - 2 && <Placa nome="GABRIEL" cores={ARS.cores} x={985} y={880} f={f} de={ga} size={115} rot={-2} />)
      : f < gol - 1 ? <Placa nome="TZOLIS" cores={ARS.cores} x={1130} y={880} f={f} de={tz} size={115} rot={2} />
      : f < hi - 2 ? <TextoPalco f={f} t="1 x 0" x={1210} y={880} de={gol} size={200} rot={-3} cor="#ffd640" />
      : f < ca - 1 ? <Placa nome="HINCAPIÉ" cores={ARS.cores} x={1150} y={880} f={f} de={hi} size={115} rot={-2} />
      : <TextoPalco f={f} t="2 x 0" x={1210} y={880} de={ca} size={200} rot={3} cor="#ffd640" />}
  </Palco>);
};

// 2 — pênalti: Gabriel derruba Maguire; Bruno Fernandes cobra (noite, gol à esquerda)
const s2 = (f) => {
  const ga = wt(2, 'Gabriel') - 3, de = wt(2, 'derrubou') - 3, mg = wt(2, 'Maguire') - 3, bf = wt(2, 'Fernandes') - 3, pe = wt(2, 'penalti');
  const ch = pe - 8, hit = hitDe(f, [ga, mg, bf, pe]);
  const z = lerp(1.22, 1.06, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const cobranca = f >= bf - 2;
  return (<Palco cam={[lerp(1210, 1010, smooth(ramp(f, 0, 30))), 1390 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_MIX} />
    <Gol x={720} base={1690} s={1.15} estufa={f >= pe ? Math.max(0, 1 - (f - pe) / 12) : 0} />
    <Goleiro f={f} time={GK_ARS} s={1.3} x={f >= ch ? lerp(760, 900, ramp(f, ch, pe)) : 760 + 12 * Math.sin(f * 0.25)} base={1700}
      gesto={f >= ch ? 'up' : 'cintura'} expr={f >= pe ? 'choque' : 'bravo'} pele="#f3d1b0" cabelo="#3a2414" barba="#3a2414" />
    {!cobranca ? (<>
      <Atleta f={f} time={MUN} num="" x={1120} y={f >= de + 4 ? 2080 : 2050} h={870} seed={52} flip look={-1} tilt={f >= de + 2 ? -25 * ramp(f, de + 2, de + 8) : 0}
        gesto={f >= de + 4 ? 'up' : 'cintura'} expr={f >= de ? 'choque' : 'bravo'} pele="#f0c8a4" cabelo="#c99a5a" />
      <Atleta f={f} time={ARS} num="" x={lerp(1500, 1300, ramp(f, ga, de + 2))} y={2060} h={880} seed={34} flip look={-1} run={f < de}
        gesto={f >= de + 4 ? 'ombros' : 'cintura'} expr={f >= de + 4 ? 'preocupado' : 'bravo'} pele="#8a5a3c" cabelo="#151010" />
    </>) : (<>
      <Atleta f={f} time={MUN} num="" x={1160} y={2050} h={880} seed={53} flip look={-1} chute={pulse(f, ch, 5)}
        gesto={f >= pe + 2 ? 'comemora' : 'cintura'} expr={f >= pe ? 'sorriso' : 'curioso'} pele="#e8b48c" cabelo="#2a1a10" />
      {f < ch ? <Bola x={1010} y={2035} r={48} f={f} /> : <BolaVoo f={f} de={ch} duracao={8} x0={1010} y0={2035} x1={560} y1={1480} r0={48} r1={20} arco={20} />}
    </>)}
    {f < mg - 2 ? (f >= ga - 2 && <Placa nome="GABRIEL" cores={ARS.cores} x={1080} y={880} f={f} de={ga} size={115} rot={-2} />)
      : f < bf - 2 ? <Placa nome="MAGUIRE" cores={MUN.cores} x={1080} y={880} f={f} de={mg} size={115} rot={2} />
      : f < pe - 1 ? <TextoPalco f={f} t="PÊNALTI!" x={1060} y={880} de={bf} size={135} rot={-3} cor="#ffffff" />
      : <TextoPalco f={f} t="2 x 1" x={1060} y={880} de={pe} size={200} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 3 — prancheta: Bruno Guimarães inicia, White escora, Havertz faz -> 3 x 1
const s3 = (f) => {
  const se = wt(3, 'segundo') - 3, bg = wt(3, 'Guimaraes') - 3, ha = wt(3, 'Havertz') - 3, te = wt(3, 'terceiro') - 3, hit = hitDe(f, [se, bg, ha, te]);
  const z = lerp(1.2, 1.06, smooth(ramp(f, 0, 30))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const B = [420, 760], W = [1280, 560], H = [1060, 470], G = [1060, 320];
  const t1 = ramp(f, bg, bg + 12), t2 = ramp(f, bg + 12, ha), t3 = ramp(f, ha, ha + 7);
  const bx = t3 > 0 ? lerp(H[0], G[0], t3) : t2 > 0 ? lerp(W[0], H[0], t2) : lerp(B[0] + 60, W[0], t1);
  const by = t3 > 0 ? lerp(H[1], 305, t3) : t2 > 0 ? lerp(W[1], H[1], t2) : lerp(B[1] - 40, W[1], t1) - 120 * Math.sin(Math.PI * t1);
  return (<Palco cam={[lerp(900, 1000, smooth(ramp(f, 0, te))), lerp(1080, 900, smooth(ramp(f, 0, te))) + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <rect x={0} y={-500} width={2208} height={520} fill="#3b2a1e" /><Prancheta />
    <rect x={954} y={262} width={300} height={80} fill="rgba(255,255,255,.25)" stroke="#fff" strokeWidth={14} />
    {[[860, 620], [1420, 700], [700, 900]].map(([x, y], i) => <Pino key={i} f={f} x={x + (f > bg ? 18 * Math.sin(f * 0.3 + i) : 0)} y={y} cores={MUN.cores} de={i * 2} s={74} />)}
    <Pino f={f} x={lerp(1060, 1180, t3)} y={420} cores={GK_MUN.cores} de={5} s={78} />
    <Pino f={f} x={B[0]} y={B[1]} cores={ARS.cores} de={0} s={96} />
    <Pino f={f} x={W[0]} y={W[1]} cores={ARS.cores} de={0} s={96} />
    <Pino f={f} x={lerp(1000, H[0], ramp(f, 0, ha))} y={lerp(700, H[1], ramp(f, 0, ha))} cores={ARS.cores} de={0} s={100} />
    <Seta f={f} a={[B[0] + 60, B[1] - 40]} b={[W[0] - 50, W[1]]} de={bg} duracao={12} />
    <Seta f={f} a={W} b={[H[0] + 50, H[1]]} de={bg + 12} duracao={8} />
    <Seta f={f} a={H} b={G} de={ha} duracao={7} cor="#ffffff" />
    <Bola x={bx} y={by} r={32} f={f} />
    {f >= se - 2 && (f < bg - 2 ? <TextoPalco f={f} t="2º TEMPO" x={960} y={1180} de={se} size={110} rot={-2} cor="#ffffff" />
      : f < ha - 2 ? <Placa nome="B. GUIMARÃES" cores={ARS.cores} x={960} y={1220} f={f} de={bg} size={105} rot={-2} />
      : f < te - 2 ? <Placa nome="HAVERTZ" cores={ARS.cores} x={960} y={1220} f={f} de={ha} size={110} rot={2} />
      : <TextoPalco f={f} t="3 x 1" x={960} y={1180} de={te} size={190} rot={3} cor="#ffd640" />)}
  </Palco>);
};

// 4 — conta: Bruno Fernandes de cabeça -> 3 x 2 (fundo da conta, atleta do United pulando)
const s4 = (f) => {
  const bf = wt(4, 'Bruno') - 3, ca = wt(4, 'cabeca') - 3, dz = wt(4, 'dois') - 3, hit = hitDe(f, [bf, ca, dz]);
  const z = lerp(1.18, 1.02, easeOut(ramp(f, 0, 14))) * (1 + 0.0014 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1000, 1160, smooth(ramp(f, 0, 80))), 1300 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <ContaBg />
    <Atleta f={f} time={MUN} num="" x={1380} y={1900 - (f >= ca ? Math.abs(Math.sin((f - ca) * 0.3)) * 60 : 0)} h={900} seed={53} flip look={-0.6}
      gesto={f >= ca ? 'comemora' : 'aponta'} expr={f >= ca ? 'sorriso' : 'curioso'} pele="#e8b48c" cabelo="#2a1a10" />
    <Atleta f={f} time={ARS} num="" x={830} y={1900} h={840} seed={31} look={0.8}
      gesto={f >= dz ? 'cabeca' : 'cintura'} expr={f >= dz ? 'medo' : 'preocupado'} pele="#5a3a28" cabelo="#151010" />
    {f < ca - 2 ? <Placa nome="B. FERNANDES" cores={MUN.cores} x={1104} y={900} f={f} de={bf} size={115} rot={-2} />
      : f < dz - 2 ? <TextoPalco f={f} t="DE CABEÇA!" x={1104} y={920} de={ca} size={130} rot={3} cor="#ffffff" />
      : <TextoPalco f={f} t="3 x 2" x={1104} y={920} de={dz} size={220} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 5 — telão: ARSENAL 37 -> +6 SOBRE O CITY -> UNITED LANTERNA
const s5 = (f) => {
  const ar = wt(5, 'Arsenal') - 3, se = wt(5, 'seis') - 3, la = wt(5, 'United') - 3, hit = hitDe(f, [ar, se, la]);
  const z = lerp(1.1, 0.98, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 90))), 1390 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Telao f={f} luz="noite" torcida={T_ARS} />
    <Atleta f={f} time={ARS} num="" x={820} y={2060 - (f < la ? Math.abs(Math.sin(f * 0.3)) * 50 : 0)} h={860} seed={33} look={0.6}
      gesto={f >= la ? 'aponta' : 'comemora'} expr={f >= la ? 'curioso' : 'sorriso'} pele="#f0c8a4" cabelo="#d8b070" />
    <Atleta f={f} time={MUN} num="" x={1420} y={2060} h={840} seed={52} flip look={-0.4} gesto={f >= la ? 'cabeca' : 'cintura'} expr={f >= la ? 'medo' : 'desconfiado'} pele="#f0c8a4" cabelo="#c99a5a" />
    {f < se - 2 ? <TelaoTexto f={f} de={ar} linhas={[['ARSENAL 37', 100]]} y={860} cor="#ffd640" />
      : f < la - 2 ? <TelaoTexto f={f} de={se} linhas={[['+6 SOBRE O CITY', 80]]} y={860} />
      : <TelaoTexto f={f} de={la} linhas={[['UNITED LANTERNA', 80]]} y={860} cor="#ffd640" />}
    {f >= ar && f < la && <Confete f={f} de={ar} n={40} cores={['#db0007', '#ffffff', '#ffd640']} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
