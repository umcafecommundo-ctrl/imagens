// BASTIDORES EP. 39 (só registro interno) — Neymar renova com o Santos até o fim de 2027 (22/12/2026 08h30).
import React from 'react';
import {INK, Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Vestiario, Telao, TelaoTexto, ContaBg, Coletiva, Mesa,
  Gol, Goleiro, BolaVoo, Confete, Trofeu, Calendario, wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const SAN = time('SANTOS');
const T_COR = ['#ffffff', '#111111', '#ffffff', '#3a3a42'];
const TORC = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#f4f4f4', calca: '#17171d'};
const TORC2 = {pele: '#7a4c33', cabelo: '#151010', penteado: 'curto', barba: true, roupa: '#1c1c22', calca: '#3a3f52'};
const NEY = {pele: '#c99a72', cabelo: '#2a1d14'};
const RIVAL = {cores: ['#1d4fa8', '#ffffff', '#1d4fa8'], faixa: null};
const CAPA = 34;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do santista) -> coletiva: assinatura -> SANTOS -> ATÉ 2027
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="noite" torcida={T_COR} pulo={0} /></Palco>
    <Close f={f} {...TORC} expr={f < 14 ? 'curioso' : 'sorriso'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f + 8} linhas={['NEYMAR FICA', 'ATÉ *2027*']} y={380} size={120} stagger={0} />
  </>);
  const g = f - CAPA, sa = Math.max(CAPA, wt(0, 'Santos') - 3), vi = wt(0, 'vinte') - 3, hit = hitDe(f, [sa, vi]);
  const z = lerp(1.2, 1.05, easeOut(ramp(g, 0, 12))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  const pena = Math.sin(f * 0.6) * 14;
  return (<Palco cam={[1104 + 20 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 9, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={['#2b2b33', '#ffffff']} />
    <Atleta f={f} time={SAN} num="10" x={1104} y={2010} h={1000} seed={31} {...NEY} look={f >= vi ? 0 : 0.5}
      gesto={f >= vi ? 'comemora' : 'segura'} expr={f >= vi ? 'sorriso' : 'curioso'} />
    <Mesa y={1720} />
    <g transform={`translate(1104,1712) rotate(-4)`}>
      <rect x={-170} y={-36} width={340} height={30} fill="#fbf7ec" stroke={INK} strokeWidth={6} />
      {f < vi ? <line x1={40 + pena} y1={-30} x2={110 + pena} y2={-150} stroke="#1c1c22" strokeWidth={16} strokeLinecap="round" /> : null}
    </g>
    {f < vi - 2 ? <Placa nome="SANTOS" cores={['#ffffff', '#111111', '#ffffff']} x={1104} y={830} f={f} de={sa} size={110} rot={-2} />
      : <TextoPalco f={f} t="ATÉ 2027" x={1104} y={830} de={vi} size={170} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 1 — vestiário à noite: SEGUNDA À NOITE -> SEGUE EM CASA
const s1 = (f) => {
  const se = wt(1, 'segunda') - 3, pr = wt(1, 'Principe') - 3, ca = wt(1, 'casa') - 3, hit = hitDe(f, [se, pr, ca]);
  const z = lerp(1.2, 1.06, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 110))), 1340 + kick(f, hit) * 9, z, null, kick(f, hit) * 0.7]} luz="noite">
    <Vestiario cores={SAN.cores} />
    <Atleta f={f} time={SAN} num="10" x={lerp(900, 1050, ramp(f, 0, 40))} y={1980} h={920} seed={31} {...NEY} look={f >= ca ? 0 : 0.6}
      gesto={f >= ca ? 'maos_peito' : f >= pr ? 'acena' : 'cintura'} expr={f >= ca ? 'sorriso' : f >= pr ? 'curioso' : 'neutro'} />
    <Pessoa f={f} x={1600} y={2040} h={780} seed={4} {...TORC2} flip look={-0.7} gesto={f >= ca ? 'comemora' : 'aponta'} expr={f >= ca ? 'sorriso' : 'curioso'} />
    {f >= ca ? <Confete f={f + 60} de={ca} n={60} cores={['#ffffff', '#ffd640', '#17171d']} /> : null}
    {f < pr - 2 ? <TextoPalco f={f} t="SEGUNDA À NOITE" x={1104} y={800} de={Math.max(2, se)} size={84} rot={-2} />
      : f < ca - 2 ? <TextoPalco f={f} t="PRÍNCIPE DA VILA" x={1104} y={800} de={pr} size={84} rot={2} cor="#ffd640" />
      : <TextoPalco f={f} t="SEGUE EM CASA" x={1104} y={800} de={ca} size={96} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 2 — estádio: chute, bola na rede -> 162 GOLS -> 9º ARTILHEIRO
const s2 = (f) => {
  const ce = wt(2, 'cento') - 3, no = wt(2, 'nono') - 3, hit = hitDe(f, [ce, no]);
  const ch = Math.max(4, ce - 10), dentro = f >= ce;
  const z = lerp(1.18, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1360 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_COR} pulo={dentro ? 1 : 0} />
    <Gol x={1450} base={1560} s={0.95} estufa={dentro ? Math.max(0, 1 - (f - ce) / 12) : 0} />
    <Goleiro f={f} time={RIVAL} x={dentro ? 1660 : 1430} base={1570} s={0.95} gesto={dentro ? 'cabeca' : 'cintura'} expr={dentro ? 'choque' : 'bravo'} />
    {f >= ch && f < ce + 1 ? <BolaVoo f={f} de={ch} duracao={Math.max(6, ce + 1 - ch)} x0={1010} y0={1990} x1={1540} y1={1470} r0={46} r1={18} arco={140} /> : null}
    <Atleta f={f} time={SAN} num="10" x={900} y={2030} h={880} seed={31} {...NEY} look={0.7}
      {...(f < ch ? {run: 1} : f < ch + 8 ? {chute: pulse(f, ch, 5)} : {gesto: f >= no ? 'up' : 'comemora'})} expr={f >= ch + 8 ? 'sorriso' : 'curioso'} />
    {f < ce - 2 ? null : f < no - 2 ? <TextoPalco f={f} t="162 GOLS" x={1104} y={820} de={ce} size={170} rot={-2} cor="#ffd640" />
      : <TextoPalco f={f} t="9º ARTILHEIRO" x={1104} y={820} de={no} size={92} rot={2} />}
  </Palco>);
};

// 3 — telão: 22 GOLS -> 33 JOGOS
const s3 = (f) => {
  const vi = wt(3, 'vinte') - 3, tr = wt(3, 'trinta') - 3, hit = hitDe(f, [vi, tr]);
  const z = lerp(1.18, 1.05, easeOut(ramp(f, 0, 12))) * (1 + 0.0014 * f) * (1 + 0.08 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1330 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dia">
    <Telao f={f} luz="tarde" torcida={T_COR} />
    <Atleta f={f} time={SAN} num="10" x={lerp(700, 1000, ramp(f, 0, 40))} y={1990 - (f >= tr ? Math.abs(Math.sin(f * 0.3)) * 50 : 0)} h={880} seed={31} {...NEY} look={0.6}
      {...(f < 30 ? {run: 1} : {gesto: f >= tr ? 'up' : 'aponta'})} expr={f >= tr ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1650} y={2060} h={720} seed={11} {...TORC} flip look={-0.6} gesto={f >= tr ? 'comemora' : 'cabeca'} expr={f >= tr ? 'sorriso' : 'choque'} />
    {f < vi - 2 ? <TelaoTexto f={f} de={2} linhas={[['2026', 190]]} y={720} />
      : f < tr - 2 ? <TelaoTexto f={f} de={vi} linhas={[['22', 210], ['GOLS', 140]]} y={720} cor="#ffd640" />
      : <TelaoTexto f={f} de={tr} linhas={[['33', 210], ['JOGOS', 140]]} y={720} cor="#ffd640" />}
  </Palco>);
};

// 4 — Libertadores: taça genérica -> EVERTON (CHILE)
const s4 = (f) => {
  const li = wt(4, 'Libertadores') - 3, ev = wt(4, 'Everton') - 3, hit = hitDe(f, [li, ev]);
  const z = lerp(1.2, 1.06, easeOut(ramp(f, 0, 14))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1070, 1130, smooth(ramp(f, 0, 100))), 1330 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <ContaBg />
    {f < li - 2 ? <Calendario x={1104} y={940} dia="2027" mes="" s={1.3 + 0.1 * pulse(f, 2, 10)} />
      : f < ev - 2 ? <Trofeu x={1104} y={1150 - 60 * easeOut(ramp(f, li, li + 10))} h={430} rot={3 * Math.sin(f * 0.15)} /> : null}
    <Atleta f={f} time={SAN} num="10" x={790} y={2020} h={820} seed={31} {...NEY} look={0.7}
      gesto={f >= ev ? 'cintura' : f >= li ? 'aponta' : 'segura'} expr={f >= ev ? 'desconfiado' : f >= li ? 'sorriso' : 'curioso'} />
    <Atleta f={f} time={RIVAL} num="9" x={1490} y={2030} h={800} seed={7} pele="#d9a77f" cabelo="#1b1410" flip look={-0.7}
      gesto={f >= ev ? 'punho' : 'cintura'} expr={f >= ev ? 'bravo' : 'neutro'} />
    {f < li - 2 ? null : f < ev - 2 ? <TextoPalco f={f} t="LIBERTADORES" x={1104} y={760} de={li} size={98} rot={-2} cor="#ffd640" />
      : <Placa nome="EVERTON (CHI)" cores={['#1d4fa8', '#ffffff', '#1d4fa8']} x={1104} y={900} f={f} de={ev} size={82} rot={2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
