// RAIO-X EP. 18 (só registro interno) — final PSG x Mamelodi Sundowns (16/12/2026 10h).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Vestiario, Coletiva, Mesa, Trofeu, Brilho,
  Gol, Goleiro, Bola, BolaVoo, Confete, wt, boca, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const PAL = time('PALMEIRAS'), SUN = time('SUNDOWNS'), PSG = time('PSG'), FLA = time('FLAMENGO');
const TORC_SUN = {pele: '#6b4530', cabelo: '#151010', penteado: 'curto', roupa: '#f5c400', calca: '#1b6b3a'};
const T_SUN = ['#f5c400', '#f5c400', '#1b6b3a', '#ffffff'], T_MIX = ['#f5c400', '#1d2f5e', '#1b6b3a', '#d4282c'], T_FLA = ['#c8102e', '#111111', '#c8102e', '#1d2f5e'];
const CAPA = 34;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor do Sundowns) -> Sundowns comemora, Palmeiras lamenta: HISTÓRIA HOJE?
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_SUN} /></Palco>
    <Close f={f} {...TORC_SUN} expr={f < 12 ? 'choque' : 'sorriso'} look={f < 16 ? 0 : 0.6} s={0.92} />
    <Texto f={f + 8} linhas={['ELIMINOU O', '*PALMEIRAS!*']} y={380} size={130} stagger={0} />
  </>);
  const g = f - CAPA, hi = wt(0, 'historia') - 3, ho = wt(0, 'hoje') - 3, hit = hitDe(f, [CAPA, hi, ho]);
  const z = lerp(1.2, 1.04, easeOut(ramp(g, 0, 12))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104, 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Estadio f={f} luz="tarde" torcida={T_SUN} />
    <Atleta f={f} time={PAL} x={1430} y={1990} h={760} seed={21} num="" flip look={-1} gesto="cabeca" expr="preocupado" pele="#c98d62" cabelo="#1b1410" />
    <Atleta f={f} time={SUN} x={820} y={2060 - Math.abs(Math.sin(g * 0.3)) * 55} h={880} seed={51} num="" look={1} gesto="comemora" expr="sorriso" pele="#5a3a28" cabelo="#151010" />
    <Confete f={g} de={0} n={70} cores={['#f5c400', '#1b6b3a', '#ffffff']} />
    {f >= hi - 2 && <TextoPalco f={f} t={f < ho - 2 ? 'HISTÓRIA...' : 'É HOJE!'} x={1104} y={880} de={f < ho - 2 ? hi : ho} size={f < ho - 2 ? 120 : 170} rot={f < ho - 2 ? -3 : 2} cor="#ffd640" />}
  </Palco>);
};

// 1 — taça genérica no gramado, atleta do Sundowns de olho: INÉDITO -> 13H
const s1 = (f) => {
  const af = wt(1, 'Africa') - 3, su = wt(1, 'Sundowns') - 3, um = wt(1, 'uma') - 3, hit = hitDe(f, [af, su, um]);
  const z = lerp(1.25, 1.06, easeOut(ramp(f, 0, 18))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1150, 1100, smooth(ramp(f, 0, 70))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={T_MIX} />
    <rect x={1230} y={1800} width={300} height={230} rx={14} fill="#e9edf5" stroke="#241726" strokeWidth={10} />
    <rect x={1200} y={1770} width={360} height={50} rx={12} fill="#ffffff" stroke="#241726" strokeWidth={10} />
    <rect x={1352} y={1480} width={56} height={120} fill="#e8b93c" stroke="#241726" strokeWidth={10} />
    <Trofeu x={1380} y={1560} h={420 * (1 + 0.05 * pulse(f, hit, 8))} />
    <Brilho x={1500} y={1330} r={34 + 18 * Math.sin(f * 0.3)} /><Brilho x={1260} y={1470} r={26 + 14 * Math.cos(f * 0.25)} />
    <Atleta f={f} time={SUN} x={f < su ? 790 : lerp(790, 840, smooth(ramp(f, su, su + 10)))} y={2050} h={870} seed={51} num="" look={f >= um ? 0 : 1}
      gesto={f >= um ? 'punho' : f >= su ? 'aponta' : 'cintura'} expr={f >= um ? 'sorriso' : f >= su ? 'bravo' : 'curioso'} pele="#5a3a28" cabelo="#151010" />
    {f >= af - 2 && (f < um - 2 ? <Placa nome="TÍTULO INÉDITO" cores={SUN.cores} x={1110} y={880} f={f} de={af} size={84} rot={-2} />
      : <TextoPalco f={f} t="13H" x={1104} y={880} de={um} size={210} rot={3} cor="#ffd640" />)}
  </Palco>);
};

// 2 — final de 2025: Flamengo bate, goleiro do PSG defende -> PÊNALTIS
const s2 = (f) => {
  const ps = wt(2, 'PSG') - 3, fl = wt(2, 'Flamengo') - 3, pe = wt(2, 'penaltis') - 3, hit = hitDe(f, [ps, fl, pe]);
  const pega = pe + 9;
  const z = lerp(1.18, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1060, 1210, smooth(ramp(f, 10, 80))), 1390 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_FLA} />
    <Gol x={1500} base={1680} s={1.1} />
    <Goleiro f={f} time={PSG} s={1.15} x={f >= pe ? lerp(1480, 1570, ramp(f, pe + 2, pega)) : 1480 + 14 * Math.sin(f * 0.25)} base={1680}
      gesto={f >= pe ? 'up' : 'cintura'} expr={f >= pega ? 'sorriso' : 'bravo'} pele="#f3d1b0" cabelo="#8a6a3c" />
    <Atleta f={f} time={FLA} num="" x={900} y={2050} h={860} seed={12} look={f >= pega + 4 ? 0 : 1} chute={pulse(f, pe, 5)}
      gesto={f >= pega + 4 ? 'cabeca' : 'cintura'} expr={f >= pega ? 'choque' : f >= fl ? 'preocupado' : 'neutro'} pele="#8a5a3c" cabelo="#151010" />
    {f < pe ? <Bola x={1050} y={2030} r={48} f={f} />
      : f < pega ? <BolaVoo f={f} de={pe} duracao={9} x0={1050} y0={2030} x1={1590} y1={1400} r0={48} r1={18} arco={50} /> : <Bola x={1590} y={1370} r={19} f={0} />}
    {f >= ps - 2 && (f < fl - 2 ? <Placa nome="PSG" cores={PSG.cores} x={1140} y={880} f={f} de={ps} size={140} rot={-2} />
      : f < pe - 2 ? <Placa nome="FLAMENGO" cores={FLA.cores} x={1140} y={880} f={f} de={fl} size={110} rot={2} />
      : <TextoPalco f={f} t="PÊNALTIS" x={1160} y={880} de={pe} size={135} rot={-3} cor="#ffd640" />)}
  </Palco>);
};

// 3 — vestiário do PSG: dois jogadores fora, joelho enfaixado
const Faixa = ({x, y}) => (<g><rect x={x - 46} y={y - 42} width={92} height={84} rx={18} fill="#ffffff" stroke="#241726" strokeWidth={8} /><rect x={x - 10} y={y - 26} width={20} height={52} fill="#d4282c" /><rect x={x - 26} y={y - 10} width={52} height={20} fill="#d4282c" /></g>);
const s3 = (f) => {
  const kv = wt(3, 'Kvaratskhelia') - 3, dd = wt(3, 'Doue') - 3, jo = wt(3, 'joelho') - 3, hit = hitDe(f, [kv, dd, jo]);
  const z = lerp(1.18, 1.06, easeOut(ramp(f, 0, 14))) * (1 + 0.0011 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const cy = lerp(1380, 1440, smooth(ramp(f, jo - 8, jo + 8)));
  return (<Palco cam={[lerp(1080, 1130, smooth(ramp(f, kv, dd + 6))), cy + kick(f, hit) * 9, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={PSG.cores} />
    <Atleta f={f} time={PSG} num="" x={850} y={1980} h={850} seed={31} look={f >= dd ? 1 : -0.4} gesto={f >= kv ? 'ombros' : 'cintura'} expr={f >= jo ? 'choque' : f >= kv ? 'preocupado' : 'neutro'} pele="#f0c8a4" cabelo="#3a2414" barba />
    <Atleta f={f} time={PSG} num="" x={1390} y={1980} h={830} seed={44} flip look={f >= dd ? 0 : -1} gesto={f >= dd ? 'cabeca' : 'cintura'} expr={f >= dd ? 'preocupado' : 'curioso'} pele="#7a4f36" cabelo="#151010" />
    {f >= kv - 2 && (f < dd - 2 ? <Placa nome="KVARATSKHELIA" cores={PSG.cores} x={1095} y={880} f={f} de={kv} size={88} rot={-2} />
      : f < jo - 2 ? <Placa nome="DOUÉ" cores={PSG.cores} x={1140} y={880} f={f} de={dd} size={140} rot={2} />
      : <TextoPalco f={f} t="FORA!" x={1150} y={900} de={jo} size={190} rot={-3} cor="#ff5a4a" />)}
  </Palco>);
};

// 4 — coletiva do técnico do PSG: FAVORITO? -> plaquinha PALMEIRAS que despenca
const s4 = (f) => {
  const fa = wt(4, 'favorito') - 3, pa = wt(4, 'Palmeiras') - 3, ca = wt(4, 'caiu') - 3, hit = hitDe(f, [fa, pa, ca]);
  const z = lerp(1.22, 1.08, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const q = ramp(f, ca, ca + 14);
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1330 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Coletiva cores={['#3b5cb0', '#d4282c']} />
    <Pessoa f={f} x={1104} y={2060} h={1000} pele="#e4b48c" cabelo="#3a3230" penteado="curto" barba roupa="#7d8fb5" calca="#3a4460" seed={8}
      look={f >= ca ? 0 : f >= pa ? 0.6 : -0.4} boca={boca(4, f)} gesto={f >= ca ? 'ombros' : f >= pa ? 'aponta' : 'up'}
      expr={f >= ca ? 'choque' : f >= pa ? 'curioso' : 'curioso'} />
    <Mesa y={1760} />
    {f >= fa - 2 && f < pa - 2 && <TextoPalco f={f} t="FAVORITO?" x={1104} y={860} de={fa} size={135} rot={-3} cor="#ffffff" />}
    {f >= pa - 2 && f < ca + 1 && <Placa nome="PALMEIRAS" cores={PAL.cores} x={1104} y={860} f={f} de={pa} size={115} rot={-2} />}
    {f >= ca + 1 && f < ca + 14 && <g transform={`translate(${-60 * q},${1100 * q * q}) rotate(${-35 * q} 1104 860)`}><Placa nome="PALMEIRAS" cores={PAL.cores} x={1104} y={860} f={f} de={0} size={115} rot={-2} /></g>}
    {f >= ca + 10 && <TextoPalco f={f} t="CAIU!" x={1104} y={860} de={ca + 10} size={190} rot={3} cor="#ffd640" />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
