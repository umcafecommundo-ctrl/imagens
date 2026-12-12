// RAIO-X EP. 17 (só registro interno) — dia de Palmeiras x Sundowns (12/12/2026 10h).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, ContaBg, Calendario, Trofeu,
  Prancheta, Pino, Seta, Gol, Goleiro, Bola, BolaVoo, Confete, wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const PAL = time('PALMEIRAS');
const SUN = time('SUNDOWNS');
const PSG = time('PSG');
const TORC_PAL = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#1b6b3a', calca: '#2e3a52'};
const TORCIDA = ['#1b6b3a', '#ffffff', '#1b6b3a', '#ffffff'];
const TORC_MIX = ['#1b6b3a', '#f5c400', '#ffffff', '#1b6b3a'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor) -> estádio à noite em Doha: EMPATE? -> PRORROGAÇÃO
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA} /></Palco>
    <Close f={f} {...TORC_PAL} expr={f < 10 ? 'curioso' : 'choque'} look={f < 18 ? 0 : -0.6} s={0.92} />
    <Texto f={f} linhas={['O *PALMEIRAS*', 'PASSA HOJE?']} y={400} size={120} stagger={0} />
  </>);
  const g = f - CAPA, em = wt(0, 'empatar') - 3, pr = wt(0, 'prorrogacao') - 3, hit = hitDe(f, [CAPA, em, pr]);
  const z = lerp(1.25, 1.05, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORC_MIX} />
    <Atleta f={f} time={SUN} x={1520} y={2020} h={820} seed={51} num="" flip look={-1}
      gesto={f >= pr ? 'cabeca' : 'cintura'} expr={f >= pr ? 'choque' : 'desconfiado'} pele="#5a3a28" cabelo="#151010" />
    <Atleta f={f} time={PAL} x={860} y={2060} h={870} seed={21} num="" look={1}
      gesto={f >= pr ? 'cabeca' : f >= em ? 'ombros' : 'aponta'} expr={f >= pr ? 'preocupado' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
    {f >= em - 2 && (f < pr - 2 ? <TextoPalco f={f} t="EMPATE?" x={1104} y={900} de={em} size={160} rot={-3} cor="#ffffff" />
      : <TextoPalco f={f} t="PRORROGAÇÃO" x={1104} y={900} de={pr} size={92} rot={2} cor="#ffd640" />)}
  </Palco>);
};

// 1 — pênalti: atleta do Palmeiras bate, goleiro do Sundowns pula, rede estufa -> PÊNALTIS
const s1 = (f) => {
  const ep = wt(1, 'empate') - 3, pe = wt(1, 'penaltis') - 3, hit = hitDe(f, [ep, pe]);
  const chute = pe, entra = chute + 10;
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, entra, 8));
  return (<Palco cam={[lerp(1000, 1180, smooth(ramp(f, 0, 60))), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="tarde">
    <Estadio f={f} luz="tarde" torcida={TORC_MIX} />
    <Gol x={1560} base={1660} estufa={f >= entra ? Math.max(0, 1 - (f - entra) / 12) : 0} />
    <Goleiro f={f} time={{cores: ['#f5c400', '#1b6b3a', '#1b6b3a']}} x={f >= chute ? lerp(1540, 1440, ramp(f, chute, chute + 6)) : 1540}
      base={1660} gesto={f >= chute ? 'up' : 'cintura'} expr={f >= entra ? 'choque' : 'bravo'} pele="#3e2a1e" cabelo="#151010" />
    <Atleta f={f} time={PAL} num="" x={900} y={2040} h={880} seed={12} look={1} chute={pulse(f, chute, 5)}
      gesto={f >= entra + 4 ? 'comemora' : 'cintura'} expr={f >= entra ? 'sorriso' : f >= ep ? 'preocupado' : 'neutro'} pele="#e4b48c" cabelo="#3a2414" />
    {f < chute ? <Bola x={1040} y={2030} r={48} f={f} />
      : <BolaVoo f={f} de={chute} duracao={10} x0={1040} y0={2030} x1={1700} y1={1560} r0={48} r1={18} arco={60} />}
    {f >= ep - 2 && (f < pe - 2 ? <Placa nome="EMPATE DE NOVO?" cores={PAL.cores} x={1104} y={800} f={f} de={ep} size={80} rot={-2} />
      : <TextoPalco f={f} t="PÊNALTIS" x={1120} y={860} de={pe} size={125} rot={3} cor="#ffd640" />)}
  </Palco>);
};

// 2 — telão à noite com o árbitro apitando: 14H -> JUIZ DA JORDÂNIA -> VAR DO CATAR
const s2 = (f) => {
  const du = wt(2, 'duas') - 3, jo = wt(2, 'Jordania') - 3, ca = wt(2, 'Catar') - 3, hit = hitDe(f, [du, jo, ca]);
  const z = lerp(1.1, 1.0, easeOut(ramp(f, 0, 14))) * (1 + 0.0014 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="noite">
    <Telao f={f} luz="noite" torcida={TORCIDA} />
    <Pessoa f={f} x={1104} y={2060} h={880} pele="#c98d62" cabelo="#151010" penteado="curto" roupa="#1a1a1a" calca="#1a1a1a" seed={7}
      look={f >= ca ? 0.6 : f >= jo ? 0 : -0.5} gesto={f >= ca ? 'aponta' : f >= jo ? 'up' : 'cintura'}
      expr={f >= jo ? 'bravo' : 'neutro'} />
    {f >= du - 2 && (f < jo - 2 ? <TextoPalco f={f} t="14H" x={1104} y={800} de={du} size={170} rot={-3} cor="#ffd640" />
      : f < ca - 2 ? <Placa nome="JUIZ DA JORDÂNIA" cores={['#1a1a1a', '#ffffff']} x={1104} y={800} f={f} de={jo} size={82} rot={2} />
      : <Placa nome="VAR DO CATAR" cores={['#7a1f3d', '#ffffff']} x={1104} y={800} f={f} de={ca} size={90} rot={-2} />)}
  </Palco>);
};

// 3 — prancheta: PIQUEREZ? -> pino AR na ala esquerda, ARTHUR
const ZAGA = [[760, 1660], [1104, 1700], [1448, 1660]], MEIO = [[1500, 1320], [1060, 1380], [1330, 1360]], ATQ = [[700, 800], [1104, 720], [1508, 800]];
const s3 = (f) => {
  const pq = wt(3, 'Piquerez') - 3, ar = wt(3, 'Arthur') - 3, hit = hitDe(f, [pq, ar]);
  const z = 1.12 * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const cy = lerp(1350, 1200, smooth(ramp(f, ar - 10, ar + 10)));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.04), cy + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    <Pino f={f} x={1104} y={1900} cores={PAL.cores} de={0} rotulo="1" s={70} />
    {ZAGA.map(([x, y], i) => <Pino key={'z' + i} f={f} x={x} y={y} cores={PAL.cores} de={0} s={70} />)}
    {MEIO.map(([x, y], i) => <Pino key={'m' + i} f={f} x={x} y={y} cores={PAL.cores} de={0} s={70} />)}
    {ATQ.map(([x, y], i) => <Pino key={'a' + i} f={f} x={x} y={y} cores={PAL.cores} de={0} s={70} />)}
    {f >= ar ? <Pino f={f} x={790} y={1250} cores={['#ffd640', '#1b6b3a']} de={ar} rotulo="AR" s={95} />
      : <Pino f={f} x={790} y={1250} cores={['#bbbbbb', '#666666']} de={pq} rotulo="?" s={95} />}
    <Seta f={f} a={[790, 1150]} b={[790, 960]} de={ar + 4} duracao={10} />
    {f >= pq - 2 && (f < ar - 2 ? <Placa nome="PIQUEREZ?" cores={['#9a9a9a', '#ffffff']} x={1104} y={1060} f={f} de={pq} size={100} rot={-2} />
      : <Placa nome="ARTHUR" cores={PAL.cores} x={1104} y={1060} f={f} de={ar} size={100} rot={2} />)}
  </Palco>);
};

// 4 — calendário 16 DEZ com taça genérica: FINAL: PSG -> QUARTA
const s4 = (f) => {
  const ps = wt(4, 'PSG') - 3, qu = wt(4, 'quarta-feira') - 3, hit = hitDe(f, [ps, qu]);
  const z = lerp(1.1, 0.98, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1350 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="tarde">
    <ContaBg />
    <Calendario x={1104} y={1180} dia="16" mes="DEZ" s={0.9 * (1 + 0.08 * pulse(f, qu, 8))} />
    <Pessoa f={f} x={760} y={2080} h={860} {...TORC_PAL} seed={4} look={f >= ps ? 1 : 0.5}
      gesto={f >= qu ? 'punho' : 'aponta'} expr={f >= qu ? 'sorriso' : 'curioso'} />
    <Atleta f={f} time={PSG} x={1480} y={2060} h={840} seed={71} num="" flip look={-1} gesto={f >= ps ? 'cintura' : 'ombros'}
      expr={f >= ps ? 'desconfiado' : 'neutro'} pele="#e9c19a" cabelo="#3a2414" />
    {f >= ps - 2 && (f < qu - 2 ? <Placa nome="FINAL: PSG" cores={PSG.cores} x={1104} y={780} f={f} de={ps} size={110} rot={2} />
      : <TextoPalco f={f} t="QUARTA" x={1104} y={780} de={qu} size={160} rot={-3} cor="#ffd640" />)}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
