// HISTÓRIA EP. 1 (só registro interno) — O Grêmio jogou pra não ganhar: Flamengo 2x1 Grêmio, última rodada de 2009 (14/12/2026 19h).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Prancheta, Pino, Seta,
  Gol, golBoca, Goleiro, Coletiva, Mesa, Vestiario, Sala, Escritorio, Notebook, Trofeu, Confete, Explosao, Bola, BolaVoo, raioBola,
  LinhasVel, Foco, Calendario, wt, boca, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const GRE = time('GRÊMIO');
const FLA = time('FLAMENGO');
const INT = time('INTERNACIONAL');
const AZUL = '#1e6fbf';
const GREMISTA = {pele: '#f0c9a2', cabelo: '#6b4423', penteado: 'curto', roupa: AZUL, calca: '#2e3a52'};
const COLORADO = {pele: '#c98d62', cabelo: '#151010', penteado: 'curto', roupa: '#c8102e', calca: '#2e3a52', barba: true};
const RUBRO = {pele: '#a86b45', cabelo: '#1b1410', penteado: 'curto', roupa: '#c8102e', calca: '#111111'};
const DC = {pele: '#c98d62', cabelo: '#151010', penteado: 'curto', roupa: '#2b2d3a', calca: '#3e4a6b'};
const TORC_FLA = ['#c8102e', '#111111', '#c8102e', '#ffffff'];
const TORC_MIX = ['#c8102e', '#111111', '#1e6fbf', '#c8102e'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));
const zoomIn = (f, hit, a = 1.22, b = 1.04) => lerp(a, b, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));

// 0 — capa (close do gremista) -> painel: Inter perde por 2 pontos
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="tarde" torcida={TORC_MIX} /></Palco>
    <Close f={f} {...GREMISTA} expr={f < 14 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['O GRÊMIO JOGOU', 'PRA *NÃO GANHAR*']} y={400} size={98} stagger={0} />
  </>);
  const in_ = wt(0, 'Inter') - 3, po = wt(0, 'pontos') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, in_, po]);
  const z = lerp(1.2, 1.04, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, po, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(g * 0.05), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <ContaBg />
    <Atleta f={f} time={INT} num="9" x={1104} y={2000} h={860} seed={11} look={f >= po ? -0.5 : 0.4}
      gesto={f >= po ? 'cabeca' : 'cintura'} expr={f >= po ? 'choque' : 'preocupado'} pele="#c98d62" cabelo="#151010" />
    {f < po - 2 ? (f >= in_ - 2 && <Placa nome="INTERNACIONAL" cores={INT.cores} x={1104} y={820} f={f} de={in_} size={84} rot={-2} />)
      : <TextoPalco f={f} t="2 PONTOS" x={1104} y={900} de={po} size={140} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 1 — Maracanã à tarde: 2009, última rodada
const s1 = (f) => {
  const mi = wt(1, 'mil') - 3, ma = wt(1, 'Maracana') - 3, hit = hitDe(f, [mi, ma]);
  return (<Palco cam={[lerp(900, 1250, smooth(ramp(f, 0, 100))), 1250 + kick(f, hit) * 10, zoomIn(f, hit, 1.05, 0.92), null, kick(f, hit) * 0.8]} luz="tarde">
    <Estadio f={f} luz="tarde" torcida={TORC_FLA} pulo={1.5} />
    {f < ma - 2 ? <TextoPalco f={f} t="2009" x={1104} y={1150} de={mi} size={220} rot={-3} cor="#ffd640" />
      : <Placa nome="MARACANÃ LOTADO" cores={['#16603a', '#ffffff']} x={1104} y={1150} f={f} de={ma} size={76} rot={2} />}
  </Palco>);
};

// 2 — telão: Flamengo precisa vencer
const s2 = (f) => {
  const ve = wt(2, 'vencer') - 3, ca = wt(2, 'campeao') - 3, hit = hitDe(f, [ve, ca]);
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1380 + kick(f, hit) * 10, zoomIn(f, hit), null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="tarde" torcida={TORC_FLA} />
    <Pessoa f={f} x={1104} y={2060} h={880} {...RUBRO} seed={4} look={0}
      gesto={f >= ca ? 'punho' : f >= ve ? 'maos_peito' : 'cintura'} expr={f >= ca ? 'bravo' : f >= ve ? 'preocupado' : 'curioso'} />
    {f >= ve - 2 && <TelaoTexto f={f} de={ve} linhas={[['FLA PRECISA', 110], ['VENCER', 140]]} y={740} cor="#ffd640" />}
  </Palco>);
};

// 3 — painel: se não vencer, a taça vai pro Inter (rival do Grêmio)
const s3 = (f) => {
  const ta = wt(3, 'taca') - 3, ri = wt(3, 'rival') - 3, hit = hitDe(f, [ta, ri]);
  return (<Palco cam={[lerp(1250, 1000, smooth(ramp(f, 0, 90))), 1300 + kick(f, hit) * 10, zoomIn(f, hit, 1.15, 1.0), null, kick(f, hit) * 0.8]} luz="vivo">
    <Vestiario cores={INT.cores} />
    {f >= ta - 2 && <Trofeu x={1104} y={1250} h={420} s={pop(f, ta - 2)} rot={4 * Math.sin(f * 0.1)} />}
    <Pessoa f={f} x={790} y={1840} h={820} {...COLORADO} seed={6} look={1} gesto={f >= ta ? 'comemora' : 'cintura'} expr={f >= ta ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1420} y={1840} h={820} {...GREMISTA} seed={8} flip look={-1} gesto={f >= ri ? 'cabeca' : 'cintura'} expr={f >= ri ? 'choque' : 'desconfiado'} />
    {f < ri - 2 ? (f >= ta - 2 && <Placa nome="TAÇA PRO INTER" cores={INT.cores} x={1104} y={760} f={f} de={ta} size={80} rot={-2} />)
      : <Placa nome="RIVAL DO GRÊMIO" cores={GRE.cores} x={1104} y={760} f={f} de={ri} size={76} rot={2} />}
  </Palco>);
};

// 4 — prancheta: só 3 titulares
const s4 = (f) => {
  const ti = wt(4, 'tres') - 3, hit = hitDe(f, [ti]);
  const P = [[1104, 1880], [600, 1600], [880, 1640], [1328, 1640], [1608, 1600], [760, 1330], [1104, 1380], [1448, 1330], [700, 1080], [1104, 1040], [1508, 1080]];
  const tit = [0, 6, 9];
  return (<Palco cam={[1104 + 40 * Math.sin(f * 0.04), 1300 + kick(f, hit) * 10, (1.08 - 0.12 * easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, ti, 8)), null, kick(f, hit) * 0.8]} luz="vivo">
    <Prancheta />
    {P.map(([x, y], i) => <Pino key={i} f={f} x={x} y={y} cores={f >= ti && !tit.includes(i) ? ['#9aa3b5', '#ffffff'] : GRE.cores} de={2 + i * 2} s={90}
      rotulo={f >= ti ? (tit.includes(i) ? 'T' : 'R') : ''} />)}
    {f >= ti - 2 && <TextoPalco f={f} t="SÓ 3 TITULARES" x={1104} y={720} de={ti} size={100} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 5 — arquibancada: gremistas torcendo pelo Flamengo
const s5 = (f) => {
  const ar = wt(5, 'arquibancada') - 3, fl = wt(5, 'Flamengo') - 3, hit = hitDe(f, [ar, fl]);
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.06), 1200 + kick(f, hit) * 10, zoomIn(f, hit, 1.25, 1.08), null, kick(f, hit) * 0.8]} luz="tarde">
    <Estadio f={f} luz="tarde" torcida={['#1e6fbf', '#111111', '#ffffff', '#1e6fbf']} pulo={f >= fl ? 2 : 0.5} />
    <Pessoa f={f} x={830} y={1900} h={840} {...GREMISTA} seed={3} look={0.5} gesto={f >= fl ? 'comemora' : 'cintura'} expr={f >= fl ? 'sorriso' : 'desconfiado'} />
    <Pessoa f={f} x={1390} y={1920} h={860} pele="#8a5a3c" cabelo="#151010" penteado="careca" roupa={AZUL} calca="#2e3a52" seed={5} flip look={-0.5}
      gesto={f >= fl ? 'punho' : 'ombros'} expr={f >= fl ? 'sorriso' : 'curioso'} />
    {f < fl - 2 ? (f >= ar - 2 && <Placa nome="GREMISTAS" cores={GRE.cores} x={1104} y={820} f={f} de={ar} size={84} rot={-2} />)
      : <Placa nome="VAI, FLAMENGO!" cores={FLA.cores} x={1104} y={820} f={f} de={fl} size={74} rot={2} />}
  </Palco>);
};

// gol genérico: atacante (time tm) chuta no gol defendido por (gk)
const lance = (si, f, tm, gk, wChute, wRede, nome, luz, pele, num, cabeca = false) => {
  const ch = wt(si, wChute) - 3, re = wt(si, wRede) - 2, H = 860, rb = raioBola(H), d = Math.max(9, re - ch);
  const [gx, gy] = golBoca(1560, 1660), AX = 1080;
  const bx0 = cabeca ? AX - 40 : AX - H * 0.13 - 30, by0 = cabeca ? 2010 - H - 60 : 2010 - rb;
  const z = lerp(1.05, 1.22, smooth(ramp(f, 0, Math.max(10, ch)))) * (1 + 0.12 * pulse(f, re, 10));
  const cx = f >= ch ? lerp(1100, gx - 120, smooth(ramp(f, ch, re))) : 1100;
  const pulo = cabeca ? Math.max(0, Math.sin(Math.PI * ramp(f, ch - 12, ch + 10))) * 160 : 0;
  return (<Palco cam={[cx, lerp(1500, 1380, smooth(ramp(f, ch, re))) + kick(f, re, 1.1) * 12, z, null, kick(f, re, 1.1) * 2]} luz={luz}>
    <Estadio f={f} luz="tarde" torcida={TORC_MIX} pulo={f >= re ? 2 : 1} />
    <Gol x={1560} base={1660} estufa={ramp(f, re, re + 6)} />
    <Goleiro f={f} time={gk} x={1540} base={1660} gesto={f >= ch + 4 ? 'up' : 'cintura'} expr={f >= re ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={tm} x={AX} y={2010 - pulo} h={H} seed={9} num={num} flip chute={cabeca ? 0 : pulse(f, ch - 3, 5)} gesto={f >= re + 6 ? 'comemora' : cabeca ? 'up' : null}
      expr={f >= re + 4 ? 'sorriso' : 'bravo'} look={-1} pele={pele} cabelo="#151010" />
    {f < ch ? <Bola x={bx0} y={by0} r={rb} f={f} /> : f < re + 30 ? <BolaVoo f={f} de={ch} duracao={d} x0={bx0} y0={by0} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={cabeca ? 30 : 90} /> : null}
    {f < re ? <Placa nome={nome} cores={tm.cores} x={1104} y={860} f={f} de={0} size={nome.length > 12 ? 64 : 78} rot={-2} />
      : <><Explosao f={f} x={cx} y={1000} de={re} r={200} /><TextoPalco f={f} t="GOL!" x={cx} y={1000} de={re} size={170} rot={-4} /></>}
  </Palco>);
};

// 6 — Roberson abre o placar
const s6 = (f) => lance(6, f, GRE, FLA, 'Roberson', 'placar', "ROBERSON · 21'", 'tarde', '#e4b48c', '9');

// 7 — David empata; 1x1 no intervalo (telão)
const s7 = (f) => {
  const it = wt(7, 'intervalo') - 3;
  if (f < it - 6) return lance(7, f, FLA, GRE, 'David', 'empatou', "DAVID · 29'", 'tarde', '#8a5a3c', '17');
  const g = f - it;
  return (<Palco cam={[1104, 1380 + kick(f, it) * 10, 1.1 * (1 + 0.002 * g) * (1 + 0.1 * pulse(f, it, 8)), null, kick(f, it)]} luz="dusk">
    <Telao f={f} luz="tarde" torcida={TORC_MIX} />
    <Pessoa f={f} x={1104} y={2060} h={860} {...GREMISTA} seed={2} gesto="maos_peito" expr="preocupado" look={0} />
    <TelaoTexto f={f} de={it} linhas={[['FLA 1 x 1 GRE', 120], ['INTERVALO', 90]]} y={740} />
  </Palco>);
};

// 8 — naquela hora o título era do Inter (sala, torcedor colorado na TV)
const s8 = (f) => {
  const in_ = wt(8, 'Inter') - 3, hit = hitDe(f, [in_]);
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.06), 1250 + kick(f, hit) * 10, zoomIn(f, hit, 1.2, 1.05), null, kick(f, hit) * 0.8]} luz="vivo">
    <Sala luz="tarde" f={f} />
    <Pessoa f={f} x={1104} y={1800} h={900} {...COLORADO} seed={6} look={0} gesto={f >= in_ ? 'comemora' : 'maos_peito'} expr={f >= in_ ? 'sorriso' : 'curioso'} />
    {f >= in_ - 2 && <><Trofeu x={1104} y={780} h={260} s={pop(f, in_ - 2)} /><Placa nome="TÍTULO DO INTER" cores={INT.cores} x={1104} y={1060} f={f} de={in_} size={90} rot={-2} /></>}
  </Palco>);
};

// 9 — Ronaldo Angelim de cabeça, virada
const s9 = (f) => lance(9, f, FLA, GRE, 'cabeca', 'virou', 'RONALDO ANGELIM', 'dusk', '#a86b45', '3', true);

// 10 — Flamengo campeão 67 x Inter 65 (vestiário rubro-negro, taça, confete)
const s10 = (f) => {
  const fl = wt(10, 'Flamengo') - 3, se = wt(10, 'sete', 1) - 3, ci = wt(10, 'cinco') - 3, hit = hitDe(f, [fl, se, ci]);
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 10, zoomIn(f, hit, 1.2, 1.02), null, kick(f, hit) * 0.8]} luz="vivo">
    <Vestiario cores={FLA.cores} />
    <Trofeu x={1104} y={lerp(1450, 1150, easeOut(ramp(f, fl, fl + 20)))} h={380} />
    <Atleta f={f} time={FLA} num="10" x={800} y={1880} h={780} seed={2} gesto="comemora" expr="sorriso" look={1} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={FLA} num="3" x={1410} y={1880} h={800} seed={5} flip gesto="up" expr="sorriso" look={-1} pele="#a86b45" cabelo="#151010" />
    <Confete f={f} x={1104} y={300} de={fl} n={90} larg={1500} seed="s10" cores={['#c8102e', '#111111', '#ffffff', '#ffd640']} />
    {f < se - 2 ? <Placa nome="CAMPEÃO" cores={FLA.cores} x={1104} y={760} f={f} de={fl} size={110} rot={-2} />
      : f < ci - 2 ? <TextoPalco f={f} t="FLA 67" x={1104} y={780} de={se} size={140} rot={-2} cor="#ffd640" />
        : <TextoPalco f={f} t="INTER 65" x={1104} y={780} de={ci} size={130} rot={2} />}
  </Palco>);
};

// 11 — Inter venceu o Santo André, mas não adiantou (estádio à noite, torcedor colorado)
const s11 = (f) => {
  const sa = wt(11, 'Santo') - 3, ad = wt(11, 'adiantou') - 3, hit = hitDe(f, [sa, ad]);
  return (<Palco cam={[lerp(1000, 1200, smooth(ramp(f, 0, 90))), 1350 + kick(f, hit) * 10, zoomIn(f, hit, 1.2, 1.05), null, kick(f, hit) * 0.8]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={['#c8102e', '#ffffff', '#c8102e', '#ffffff']} pulo={f >= ad ? 0 : 1} />
    <Atleta f={f} time={INT} num="9" x={1104} y={2000} h={860} seed={11} look={f >= ad ? -0.4 : 0.3}
      gesto={f >= ad ? 'cabeca' : f >= sa ? 'comemora' : 'punho'} expr={f >= ad ? 'preocupado' : 'sorriso'} pele="#c98d62" cabelo="#151010" />
    {f < ad - 2 ? (f >= sa - 2 && <Placa nome="INTER VENCEU" cores={INT.cores} x={1104} y={820} f={f} de={sa} size={78} rot={-2} />)
      : <TextoPalco f={f} t="NÃO ADIANTOU" x={1104} y={840} de={ad} size={105} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 12 — 2018: Douglas Costa abre o jogo num canal (escritório + notebook)
const s12 = (f) => {
  const dz = wt(12, 'dezoito') - 3, dc = wt(12, 'Douglas') - 3, ab = wt(12, 'abriu') - 3, hit = hitDe(f, [dz, dc, ab]);
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 10, zoomIn(f, hit, 1.15, 1.0), null, kick(f, hit) * 0.7]} luz="vivo">
    <Escritorio luz="dia" f={f} />
    <Pessoa f={f} x={1104} y={1820} h={900} {...DC} seed={7} look={0} boca={boca(12, f, 'abriu')}
      gesto={f >= ab ? 'aponta' : f >= dc ? 'maos_peito' : 'cintura'} expr={f >= ab ? 'sorriso' : 'neutro'} />
    <Notebook x={1650} y={1500} />
    {f < dc - 2 ? <TextoPalco f={f} t="2018" x={1104} y={820} de={dz} size={190} rot={-3} cor="#ffd640" />
      : <Placa nome="DOUGLAS COSTA" cores={GRE.cores} x={1104} y={800} f={f} de={dc} size={76} rot={2} />}
  </Palco>);
};

// 13 — a fala: foi com reservas, tinha que jogar pra não ganhar (mesa com microfones)
const s13 = (f) => {
  const rs = wt(13, 'reservas') - 3, ga = wt(13, 'ganhar') - 3, hit = hitDe(f, [rs, ga]);
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1350 + kick(f, hit) * 10, zoomIn(f, hit, 1.2, 1.04), null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={['#3a3f6b', '#ffffff']} />
    <Pessoa f={f} x={1104} y={1960} h={900} {...DC} seed={7} look={0} boca={boca(13, f)}
      gesto={f >= ga ? 'ombros' : f >= rs ? 'aponta' : 'maos_peito'} expr={f >= ga ? 'desconfiado' : 'curioso'} />
    <Mesa y={1720} />
    {f < ga - 2 ? (f >= rs - 2 && <Placa nome="TIME RESERVA" cores={GRE.cores} x={1104} y={760} f={f} de={rs} size={80} rot={-2} />)
      : <TextoPalco f={f} t="PRA NÃO GANHAR" x={1104} y={780} de={ga} size={76} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 14 — close: "não tinha como ganhar do Flamengo ali"
const s14 = (f) => {
  const fl = wt(14, 'Flamengo') - 3;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.003 * f)]} luz="vivo" desfoque={14}><Escritorio luz="dia" f={f} /></Palco>
    <Close f={f} {...DC} expr={f >= fl ? 'desconfiado' : 'curioso'} look={f >= fl ? -0.6 : 0.3} boca={boca(14, f)} s={0.9 * (1 + 0.08 * pulse(f, fl, 8))} />
    {f >= fl - 2 && <Texto f={f} linhas={['"NÃO TINHA COMO', 'GANHAR DO *FLAMENGO*"']} y={420} size={68} maxw={940} de={fl} stagger={0} />}
  </>);
};

// 15 — fim: por 2 pontos, com ajuda do maior rival (colorado x gremista no estádio)
const s15 = (f) => {
  const po = wt(15, 'pontos') - 3, ri = wt(15, 'rival') - 3, hit = hitDe(f, [po, ri]);
  return (<Palco cam={[lerp(1250, 1000, smooth(ramp(f, 0, 100))), 1350 + kick(f, hit) * 10, zoomIn(f, hit, 1.15, 1.0), null, kick(f, hit) * 0.8]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORC_MIX} pulo={0.5} />
    <Pessoa f={f} x={800} y={1960} h={840} {...COLORADO} seed={6} look={1} gesto={f >= ri ? 'cabeca' : 'cintura'} expr={f >= ri ? 'bravo' : 'preocupado'} />
    <Pessoa f={f} x={1410} y={1960} h={840} {...GREMISTA} seed={8} flip look={-1} gesto={f >= ri ? 'ombros' : 'cintura'} expr={f >= ri ? 'sorriso' : 'desconfiado'} />
    {f < ri - 2 ? (f >= po - 2 && <TextoPalco f={f} t="POR 2 PONTOS" x={1104} y={820} de={po} size={110} rot={-2} cor="#ffd640" />)
      : <Placa nome="AJUDA DO RIVAL" cores={GRE.cores} x={1104} y={820} f={f} de={ri} size={78} rot={2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15];
