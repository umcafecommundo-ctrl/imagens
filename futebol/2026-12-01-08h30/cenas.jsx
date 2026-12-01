// BASTIDORES EP. 10 — Inter sem Mercado e Bruno Gomes contra o Cruzeiro (01/12/2026 08h30). f = quadro local da cena (30 fps).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, Selo, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta,
  Coletiva, Mesa, Vestiario, Calendario, Confete, Foco, Bola,
  wt, boca, time, raioBola, lerp, ramp, smooth, easeOut, pop, pulse, kick, INK} from '../kit';

const INT = time('INTERNACIONAL'), CRU = time('CRUZEIRO');
const VERM = '#c8102e';
const TORC_INT = {pele: '#e4b48c', cabelo: '#3a2414', penteado: 'curto', roupa: VERM, calca: '#ffffff'};
const TEC = {pele: '#e0b08a', cabelo: '#3a2c22', penteado: 'curto', roupa: '#1a1a22', calca: '#1a1a22', barba: true};
const JUIZ = {pele: '#c98d62', cabelo: '#151010', penteado: 'careca', roupa: '#2a2a2a', calca: '#111111'};
const TORCIDA_CRU = ['#1d4fa8', '#ffffff', '#2f66c8'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor colorado) + vestiário com 2 armários vazios
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1100, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Vestiario cores={[VERM, '#ffffff']} /></Palco>
    <Close f={f} {...TORC_INT} expr="preocupado" look={0} s={0.92} />
    <Selo f={f} t="BASTIDORES · EP. 10" y={300} size={64} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['O INTER SE SALVA', 'SEM *2 TITULARES*?']} y={430} size={108} stagger={0} />
  </>);
  const ti = wt(0, 'titulares') - 3, de = wt(0, 'desfalques') - 3, g = f - CAPA, hit = hitDe(f, [ti, de]);
  const z = lerp(1.35, 1.15, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, de, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1250 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={[VERM, '#ffffff']} />
    <Atleta f={f} time={INT} x={720} y={1800} h={860} seed={3} num="10" look={1} gesto={f >= de ? 'cabeca' : 'cintura'}
      expr={f >= de ? 'choque' : 'curioso'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={INT} x={1490} y={1800} h={860} seed={8} num="9" flip look={-1} gesto={f >= de ? 'maos_peito' : 'ombros'}
      expr={f >= de ? 'preocupado' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
    {f >= de - 2 && <TextoPalco f={f} t="DESFALQUES" x={1104} y={880} de={de} size={105} rot={-3} />}
  </Palco>);
};

// 1 — Mineirão: x CRUZEIRO e o zagueiro Mercado fora
const s1 = (f) => {
  const cr = wt(1, 'Cruzeiro') - 3, mi = wt(1, 'Mineirao') - 3, me = wt(1, 'Mercado') - 3, hit = hitDe(f, [cr, mi, me]);
  const t = smooth(ramp(f, 0, me));
  const z = lerp(1.0, 1.2, t) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, me, 8));
  return (<Palco cam={[lerp(1020, 1104, t), 1420 + kick(f, hit) * 10, z, null, kick(f, me) * 0.8]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA_CRU} />
    <Atleta f={f} time={CRU} x={760} y={2020} h={820} seed={5} num="9" look={1} gesto={f >= mi ? 'punho' : 'cintura'} expr="desconfiado" pele="#c98d62" cabelo="#151010" />
    <Atleta f={f} time={INT} x={1400} y={2040} h={860} seed={6} num="2" flip look={-1} gesto={f >= me ? 'cabeca' : 'cintura'}
      expr={f >= me ? 'preocupado' : 'curioso'} pele="#f0d0b0" cabelo="#6a5040" barba />
    {f >= me && <Foco x={1400} y={1620} r={500} k={0.6 * ramp(f, me, me + 8)} />}
    {f < mi - 2 ? (f >= cr - 2 && <Placa nome="x CRUZEIRO" cores={CRU.cores} x={1104} y={860} f={f} de={cr} size={96} rot={-2} />)
      : f < me - 2 ? <TextoPalco f={f} t="MINEIRÃO" x={1104} y={860} de={mi} size={130} rot={2} />
        : <Placa nome="SEM MERCADO" cores={INT.cores} x={1104} y={880} f={f} de={me} size={80} rot={-2} />}
  </Palco>);
};

// 2 — árbitro mostra o 3º amarelo para o Bruno Gomes (close no lance)
const s2 = (f) => {
  const br = wt(2, 'Bruno') - 3, te = wt(2, 'terceiro') - 3, am = wt(2, 'amarelo') - 3, hit = hitDe(f, [br, te, am]);
  const z = lerp(1.3, 1.18, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, am, 8));
  const cart = f >= te - 4;
  return (<Palco cam={[1104 - 30 * Math.sin(f * 0.05), 1440 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={['#ffffff', '#c8102e', '#1d4fa8']} />
    <Atleta f={f} time={INT} x={1430} y={2040} h={860} seed={7} num="5" flip look={-1} gesto={f >= am ? 'cabeca' : f >= br ? 'ombros' : 'cintura'}
      expr={f >= am ? 'choque' : 'desconfiado'} pele="#8a5a3c" cabelo="#151010" />
    <Pessoa f={f} x={820} y={2020} h={820} seed={12} {...JUIZ} expr={cart ? 'bravo' : 'neutro'} look={0.6} gesto={cart ? 'up' : 'cintura'} />
    {cart && <g transform={`translate(${1010},${1150}) rotate(${-8 + 4 * Math.sin(f * 0.3)}) scale(${pop(f, te - 4)})`}>
      <rect x={-75} y={-105} width={150} height={210} rx={14} fill="#ffd21f" stroke={INK} strokeWidth={10} /></g>}
    {f < te - 2 ? (f >= br - 2 && <Placa nome="BRUNO GOMES" cores={INT.cores} x={1104} y={960} f={f} de={br} size={80} rot={2} />)
      : <TextoPalco f={f} t="3º AMARELO" x={1104} y={960} de={te} size={100} rot={-3} />}
  </Palco>);
};

// 3 — prancheta: Maripán na zaga, Alerrandro no ataque
const ZAGA = [[760, 1680], [1104, 1720], [1448, 1680]], MEIO = [[560, 1300], [900, 1340], [1308, 1340], [1648, 1300], [1104, 1100]];
const s3 = (f) => {
  const ma = wt(3, 'Maripan') - 3, za = wt(3, 'zaga') - 3, al = wt(3, 'Alerrandro') - 3, hit = hitDe(f, [ma, al]);
  const t = smooth(ramp(f, 0, al + 20));
  const cy = lerp(1500, 900, smooth(ramp(f, al - 10, al + 10)));
  const z = 1.15 * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.04), cy + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    <Pino f={f} x={1104} y={1900} cores={INT.cores} de={0} rotulo="1" s={70} />
    {ZAGA.map(([x, y], i) => i !== 1 && <Pino key={i} f={f} x={x} y={y} cores={INT.cores} de={0} s={70} />)}
    {f >= ma && <Pino f={f} x={ZAGA[1][0]} y={ZAGA[1][1]} cores={['#ffd640', '#c8102e']} de={ma} rotulo="MA" s={95} />}
    {MEIO.map(([x, y], i) => <Pino key={i} f={f} x={x} y={y} cores={INT.cores} de={0} s={70} />)}
    <Pino f={f} x={1360} y={720} cores={INT.cores} de={0} s={70} />
    {f >= al && <Pino f={f} x={860} y={700} cores={['#ffd640', '#c8102e']} de={al} rotulo="AL" s={95} />}
    <Seta f={f} a={[1104, 1980 - 40]} b={[1104, 1820]} de={za} duracao={10} />
    <Seta f={f} a={[860, 1000]} b={[860, 820]} de={al + 4} duracao={10} />
    {f < al - 2 ? (f >= ma - 2 && <Placa nome="MARIPÁN" cores={INT.cores} x={1104} y={lerp(1300, 1300, t)} f={f} de={ma} size={92} rot={-2} />)
      : <Placa nome="ALERRANDRO" cores={INT.cores} x={1104} y={1060} f={f} de={al} size={92} rot={2} />}
  </Palco>);
};

// 4 — telão: 17º e 41 pontos
const s4 = (f) => {
  const se = wt(4, 'setimo') - 3, um = wt(4, 'um') - 3, hit = hitDe(f, [se, um]);
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 8, 1.0 * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={[VERM, '#ffffff']} />
    <Atleta f={f} time={INT} x={820} y={2080} h={820} seed={3} num="10" look={1} gesto={f >= um ? 'cabeca' : 'maos_peito'}
      expr={f >= um ? 'medo' : 'preocupado'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={INT} x={1400} y={2080} h={820} seed={8} num="9" flip look={-1} gesto={f >= se ? 'ombros' : 'cintura'}
      expr={f >= um ? 'choque' : 'preocupado'} pele="#8a5a3c" cabelo="#151010" />
    {f < se - 2 ? <TelaoTexto f={f} de={0} linhas={[['INTER', 200]]} y={740} />
      : f < um - 2 ? <TelaoTexto f={f} de={se} linhas={[['17º', 250]]} y={720} />
        : <TelaoTexto f={f} de={um} linhas={[['41 PONTOS', 170]]} y={750} />}
  </Palco>);
};

// 5 — coletiva: quarta à noite, só a vitória
const s5 = (f) => {
  const qu = wt(5, 'quarta') - 3, ve = wt(5, 'vencer') - 3, hit = hitDe(f, [qu, ve]);
  const z = lerp(1.25, 1.12, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, ve, 8));
  return (<>
    <Palco cam={[1104, 1180 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
      <Coletiva cores={[VERM, '#ffffff']} />
      <Pessoa f={f} x={1104} y={1800} h={900} seed={11} {...TEC} expr={f >= ve ? 'bravo' : 'desconfiado'} look={f < qu ? 0.4 : 0}
        gesto={f >= ve ? 'punho' : f >= qu ? 'aponta' : 'maos_peito'} sombra={false} />
      <Mesa y={1700} />
      {f >= qu - 2 && f < ve - 2 && <Calendario x={1360} y={800} dia="2" mes="DEZ" s={pop(f, qu - 2) * 0.8} />}
    </Palco>
    {f >= ve - 2 && <Texto f={f} linhas={['SÓ A *VITÓRIA*']} y={290} size={120} de={ve} />}
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
