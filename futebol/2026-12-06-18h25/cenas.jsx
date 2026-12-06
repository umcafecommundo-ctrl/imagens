// FIM DE JOGO EP. 13 (só registro interno) — Final da Copa do Brasil: Grêmio x Palmeiras, resultado (06/12/2026 18h25).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta,
  Vestiario, Gol, Goleiro, Bola, BolaVoo, Foco, Trofeu, Confete, FogosLoop, wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const GRE = time('GRÊMIO');
const PAL = time('PALMEIRAS');
const TORC_PAL = {pele: '#c98d62', cabelo: '#151010', penteado: 'curto', roupa: '#1b6b3a', calca: '#2e3a52'};
const TORCIDA = ['#1b6b3a', '#ffffff', '#1b6b3a', '#1e6fbf'];
const PLACAR = 'PAL 2 x 1 GRE';
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor palmeirense) -> telão com o placar final
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA} /></Palco>
    <Close f={f} {...TORC_PAL} expr={f < 10 ? 'choque' : 'sorriso'} look={f < 18 ? 0 : -0.6} s={0.92} />
    <Texto f={f} linhas={['O PALMEIRAS É', '*CAMPEÃO*!']} y={400} size={130} stagger={0} />
  </>);
  const gr = wt(0, 'Gremio') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, gr]);
  const z = lerp(1.25, 1.06, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, gr, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="tarde" torcida={TORCIDA} />
    <Pessoa f={f} x={1104} y={2060 - Math.abs(Math.sin(f * 0.3)) * 40} h={880} {...TORC_PAL} seed={4} look={0}
      gesto={f >= gr ? 'comemora' : 'punho'} expr={f >= gr ? 'sorriso' : 'curioso'} />
    {f < gr - 2 ? <TelaoTexto f={f} de={CAPA} linhas={[['FIM DE JOGO', 130]]} y={780} />
      : <TelaoTexto f={f} de={gr} linhas={[[PLACAR, 120]]} y={800} cor="#ffd640" />}
  </Palco>);
};

// 1 — o pênalti: Flaco chuta, bola no canto, rede estufa
const s1 = (f) => {
  const fl = wt(1, 'Flaco') - 3, pe = wt(1, 'penalti') - 3, hit = hitDe(f, [fl, pe]);
  const chute = fl + 4, entra = chute + 10;
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, entra, 8));
  return (<Palco cam={[lerp(1000, 1180, smooth(ramp(f, 0, 50))), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={TORCIDA} />
    <Gol x={1560} base={1660} estufa={f >= entra ? Math.max(0, 1 - (f - entra) / 12) : 0} />
    <Goleiro f={f} time={{cores: ['#f2c21b', '#111111', '#111111']}} x={f >= chute ? lerp(1540, 1440, ramp(f, chute, chute + 6)) : 1540}
      base={1660} gesto={f >= chute ? 'up' : 'cintura'} expr={f >= entra ? 'choque' : 'bravo'} />
    <Atleta f={f} time={PAL} num="9" x={900} y={2040} h={880} seed={12} look={1} chute={pulse(f, chute, 5)}
      gesto={f >= entra + 4 ? 'comemora' : 'cintura'} expr={f >= entra ? 'sorriso' : 'curioso'} pele="#e4b48c" cabelo="#3a2414" />
    {f < chute ? <Bola x={1040} y={2030} r={48} f={f} />
      : <BolaVoo f={f} de={chute} duracao={10} x0={1040} y0={2030} x1={1700} y1={1560} r0={48} r1={18} arco={60} />}
    {f < pe - 2 ? (f >= fl - 2 && <Placa nome="FLACO LÓPEZ" cores={PAL.cores} x={1104} y={800} f={f} de={fl} size={100} rot={-2} />)
      : <TextoPalco f={f} t="DE PÊNALTI" x={1104} y={800} de={pe} size={120} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 2 — prancheta: Sosa lança, Arias bate cruzado
const s2 = (f) => {
  const ar = wt(2, 'Arias') - 3, so = wt(2, 'Sosa') - 3, hit = hitDe(f, [ar, so]);
  const z = lerp(1.15, 1.0, smooth(ramp(f, 0, 40))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const SO = [700, 1500], AR = [1300, 1000], G = [1104, 560];
  return (<Palco cam={[1104 + 15 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Prancheta />
    {[[1104, 1880], [780, 1620], [1430, 1620], [520, 1330], [1690, 1330], [900, 1300], SO, AR].map(([x, y], i) =>
      <Pino key={i} f={f} x={x} y={y} cores={PAL.cores} de={i * 2} s={i >= 6 ? 100 : 75} />)}
    <Foco x={f >= so ? SO[0] : AR[0]} y={f >= so ? SO[1] : AR[1]} r={230} k={0.35} />
    <Seta f={f} a={SO} b={AR} de={6} duracao={10} />
    <Seta f={f} a={AR} b={G} de={ar} duracao={8} cor="#ffffff" />
    {f < so - 2 ? <Placa nome="ARIAS" cores={PAL.cores} x={1104} y={700} f={f} de={Math.max(8, ar)} size={120} rot={-2} />
      : <Placa nome="PASSE DE SOSA" cores={PAL.cores} x={1104} y={700} f={f} de={so} size={90} rot={2} />}
  </Palco>);
};

// 3 — Wallace sobe e cabeceia após cruzamento (estádio à tarde, gol do outro lado)
const s3 = (f) => {
  const wa = wt(3, 'Wallace') - 3, ca = wt(3, 'cabeca') - 3, hit = hitDe(f, [wa, ca]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, ca, 8));
  const pulo = Math.sin(ramp(f, ca - 10, ca + 8) * Math.PI) * 120;
  return (<Palco cam={[lerp(1250, 1050, smooth(ramp(f, 0, 50))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={['#1e6fbf', '#111111', '#ffffff', '#1e6fbf']} />
    <Gol x={640} base={1660} estufa={f >= ca + 8 ? Math.max(0, 1 - (f - ca - 8) / 12) : 0} />
    <Goleiro f={f} time={{cores: ['#e85a5a', '#111111', '#111111']}} x={f >= ca ? lerp(640, 760, ramp(f, ca, ca + 6)) : 640} base={1660}
      gesto={f >= ca ? 'up' : 'cintura'} expr={f >= ca + 8 ? 'choque' : 'bravo'} />
    <Atleta f={f} time={GRE} num="3" x={1180} y={2030 - pulo} h={880} seed={7} flip look={-1}
      gesto={f >= ca + 14 ? 'comemora' : f >= ca - 10 ? 'up' : 'cintura'} expr={f >= ca + 8 ? 'sorriso' : f >= wa ? 'bravo' : 'curioso'}
      pele="#c98d62" cabelo="#151010" />
    {f < ca ? <BolaVoo f={f} de={Math.max(0, ca - 14)} duracao={14} x0={2100} y0={1300} x1={1180} y1={1300 - pulo} r0={30} r1={44} arco={160} />
      : <BolaVoo f={f} de={ca} duracao={8} x0={1180} y0={1200} x1={600} y1={1560} r0={44} r1={18} arco={20} />}
    {f < ca - 2 ? (f >= wa - 2 && <Placa nome="WALLACE" cores={GRE.cores} x={1104} y={800} f={f} de={wa} size={120} rot={-2} />)
      : <TextoPalco f={f} t="DE CABEÇA" x={1104} y={800} de={ca} size={125} rot={2} cor="#ffffff" />}
  </Palco>);
};

// 4 — taça genérica, confete verde: 5º título
const s4 = (f) => {
  const qu = wt(4, 'quinto') - 3, cr = wt(4, 'Cruzeiro') - 3, hit = hitDe(f, [qu, cr]);
  const z = lerp(1.25, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1350 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="noite">
    <Estadio f={f} luz="noite" torcida={['#1b6b3a', '#ffffff', '#1b6b3a', '#ffffff']} pulo={1.5} />
    <FogosLoop f={f} lista={[[500, 400, '#ffd640'], [1700, 350, '#2fa35c'], [1104, 250, '#ffffff']]} />
    <Atleta f={f} time={PAL} num="9" x={760} y={2040 - Math.abs(Math.sin(f * 0.3)) * 40} h={840} seed={12} look={1} gesto="comemora"
      expr="sorriso" pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={PAL} num="11" x={1450} y={2040 - Math.abs(Math.sin(f * 0.3 + 1)) * 40} h={840} seed={11} flip look={-1}
      gesto={f >= cr ? 'aponta' : 'comemora'} expr={f >= cr ? 'desconfiado' : 'sorriso'} pele="#8a5a3c" cabelo="#151010" />
    <Trofeu x={1104} y={1500 - 20 * Math.sin(f * 0.1)} h={420 * pop(f, 0, 10)} />
    <Confete f={f} de={qu} cores={['#ffd640', '#2fa35c', '#ffffff', '#1b6b3a']} />
    {f < cr - 2 ? (f >= qu - 2 && <TextoPalco f={f} t="5º TÍTULO" x={1104} y={800} de={qu} size={150} rot={-2} cor="#ffd640" />)
      : <Placa nome="CRUZEIRO: 6" cores={['#1d3f9a', '#ffffff', '#ffffff']} x={1104} y={800} f={f} de={cr} size={110} rot={2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
