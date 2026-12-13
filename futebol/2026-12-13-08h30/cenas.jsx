// BASTIDORES EP. 30 (só registro interno) — Abel depois da queda no Intercontinental (13/12/2026 08h30).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Coletiva, Mesa,
  Vestiario, Gol, Goleiro, Bola, BolaVoo, Trofeu, Confete, Calendario, wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const PAL = time('PALMEIRAS');
const SUN = time('SUNDOWNS');
const PSG = time('PSG');
const VERDE = '#1b6b3a';
const TORC_PAL = {pele: '#e4b48c', cabelo: '#3a2414', penteado: 'curto', roupa: VERDE, calca: '#2e3a52'};
const TECNICO = {pele: '#e4b48c', cabelo: '#2a2420', penteado: 'curto', roupa: '#1e2530', calca: '#1e2530', barba: true};
const TORCIDA = ['#1b6b3a', '#ffffff', '#f5c400', '#1b6b3a'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor palmeirense) -> coletiva do técnico: "justo vencedor"
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Coletiva cores={[VERDE, '#ffffff']} /></Palco>
    <Close f={f} {...TORC_PAL} expr={f < 14 ? 'curioso' : 'desconfiado'} look={f < 18 ? 0 : -0.6} s={0.92} />
    <Texto f={f} linhas={['O ABEL TEM', '*RAZÃO*?']} y={400} size={140} stagger={0} />
  </>);
  const ab = wt(0, 'Abel') - 3, ju = wt(0, 'justo') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, ju]);
  const z = lerp(1.25, 1.06, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, ju, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(g * 0.05), 1340 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={[VERDE, '#ffffff']} />
    <Pessoa f={f} x={1104} y={1800} h={900} seed={11} {...TECNICO} expr={f >= ju ? 'preocupado' : 'neutro'}
      look={f < ju ? 0.4 : -0.3} gesto={f >= ju ? 'ombros' : 'maos_peito'} sombra={false} />
    <Mesa y={1700} />
    {f < ju - 2 ? <Placa nome="TÉCNICO DO PALMEIRAS" cores={PAL.cores} x={1104} y={820} f={f} de={CAPA} size={72} rot={-2} />
      : <TextoPalco f={f} t="“JUSTO VENCEDOR”" x={1104} y={820} de={ju} size={76} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 1 — estádio: chance na cara do gol que não entra
const s1 = (f) => {
  const ch = wt(1, 'chances') - 3, ma = wt(1, 'marcar') - 3, hit = hitDe(f, [ch, ma]);
  const chute = ch, fora = chute + 9;
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, ma, 8));
  return (<Palco cam={[lerp(1000, 1180, smooth(ramp(f, 0, 50))), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="noite">
    <Estadio f={f} luz="noite" torcida={TORCIDA} />
    <Gol x={1560} base={1660} />
    <Goleiro f={f} time={{cores: ['#2b2b2b', '#111111', '#111111']}} x={f >= chute ? lerp(1540, 1640, ramp(f, chute, chute + 6)) : 1540}
      base={1660} gesto={f >= chute ? 'up' : 'cintura'} expr="bravo" />
    <Atleta f={f} time={PAL} num="9" x={900} y={2040} h={880} seed={11} look={1} chute={pulse(f, chute, 5)}
      gesto={f >= fora + 2 ? 'cabeca' : 'cintura'} expr={f >= fora + 2 ? 'choque' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
    {f < chute ? <Bola x={1040} y={2030} r={48} f={f} />
      : <BolaVoo f={f} de={chute} duracao={10} x0={1040} y0={2030} x1={1820} y1={1380} r0={48} r1={18} arco={80} />}
    {f < ma - 2 ? (f >= ch - 2 && <Placa nome="CHANCES DE SOBRA" cores={PAL.cores} x={1104} y={800} f={f} de={ch} size={72} rot={-2} />)
      : <TextoPalco f={f} t="0 GOLS" x={1104} y={800} de={ma} size={170} rot={2} cor="#ff5a4a" />}
  </Palco>);
};

// 2 — vestiário: calma ou cansaço? "ganha quem faz mais gols"
const s2 = (f) => {
  const ca = wt(2, 'calma') - 3, cs = wt(2, 'cansaco') - 3, go = wt(2, 'gols') - 3, hit = hitDe(f, [ca, cs, go]);
  const z = lerp(1.25, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1350 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="frio">
    <Vestiario cores={[VERDE, '#ffffff', VERDE]} />
    <Atleta f={f} time={PAL} num="7" x={720} y={1800} h={840} seed={12} look={1} gesto={f >= cs ? 'cabeca' : 'cintura'}
      expr={f >= cs ? 'preocupado' : 'neutro'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={PAL} num="15" x={1490} y={1800} h={840} seed={6} flip look={-1}
      gesto={f >= go ? 'ombros' : 'maos_peito'} expr={f >= go ? 'desconfiado' : 'preocupado'} pele="#c98d62" cabelo="#151010" />
    {f < cs - 2 ? (f >= ca - 2 && <Placa nome="FALTOU CALMA?" cores={PAL.cores} x={1104} y={800} f={f} de={ca} size={100} rot={-2} />)
      : f < go - 2 ? <Placa nome="CANSAÇO?" cores={PAL.cores} x={1104} y={800} f={f} de={cs} size={110} rot={2} />
      : <TextoPalco f={f} t="MAIS GOLS VENCE" x={1104} y={800} de={go} size={92} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 3 — coletiva de novo, em plano aberto e luz dourada: orgulho e as 3 taças do ano
const s3 = (f) => {
  const or = wt(3, 'orgulhoso') - 3, pa = wt(3, 'Paulistao') - 3, li = wt(3, 'Libertadores') - 3, co = wt(3, 'Copa') - 3;
  const hit = hitDe(f, [or, pa, li, co]);
  const z = lerp(0.98, 1.1, smooth(ramp(f, 0, 120))) * (1 + 0.1 * pulse(f, hit, 8));
  const T = [[770, pa, 1640, 240], [1104, li, 1640, 240], [1438, co, 1640, 240]];
  return (<Palco cam={[1104 + 15 * Math.sin(f * 0.04), 1250 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="golden">
    <Coletiva cores={[VERDE, '#ffffff']} />
    <Pessoa f={f} x={1104} y={1820} h={820} seed={11} {...TECNICO} expr={f >= or ? 'sorriso' : 'neutro'}
      look={f >= li ? 0.6 : f >= pa ? -0.6 : 0} gesto={f >= co ? 'comemora' : f >= or ? 'maos_peito' : null} sombra={false} />
    <Mesa y={1720} />
    {T.map(([x, t, y, h], i) => f >= t - 2 && <Trofeu key={i} x={x} y={y} h={h} rot={[-6, 0, 6][i]} s={pop(f, t - 2)} />)}
    {f < pa - 2 ? (f >= or - 2 && <TextoPalco f={f} t="ORGULHOSO" x={1104} y={820} de={or} size={150} rot={-2} />)
      : f < li - 2 ? <Placa nome="PAULISTÃO" cores={PAL.cores} x={1104} y={820} f={f} de={pa} size={110} rot={-2} />
      : f < co - 2 ? <Placa nome="LIBERTADORES" cores={PAL.cores} x={1104} y={820} f={f} de={li} size={100} rot={2} />
      : <Placa nome="COPA DO BRASIL" cores={PAL.cores} x={1104} y={820} f={f} de={co} size={96} rot={-2} />}
    <Confete f={f} x={1104} y={500} de={co} n={60} larg={1200} seed="s3" />
  </Palco>);
};

// 4 — telão: a final é Sundowns x PSG, quarta 16/12
const s4 = (f) => {
  const su = wt(4, 'Sundowns') - 3, ps = wt(4, 'PSG') - 3, qu = wt(4, 'quarta') - 3, hit = hitDe(f, [su, ps, qu]);
  const z = lerp(1.25, 1.06, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA} />
    <Pessoa f={f} x={1104} y={2060} h={880} {...TORC_PAL} seed={4} look={0}
      gesto={f >= ps ? 'cintura' : 'maos_peito'} expr={f >= ps ? 'desconfiado' : 'preocupado'} />
    {f < ps - 2 ? (f >= su - 2 && <TelaoTexto f={f} de={su} linhas={[['SUNDOWNS', 140]]} y={780} cor="#ffd640" />)
      : f < qu - 2 ? <TelaoTexto f={f} de={ps} linhas={[['SUN x PSG', 140]]} y={790} />
      : <g transform={`translate(0, ${-30 * (1 - pop(f, qu, 8))})`}><Calendario x={1104} y={900} dia="16" mes="DEZ" s={pop(f, qu, 8)} /></g>}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
