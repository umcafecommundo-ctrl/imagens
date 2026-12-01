// QUEM CAI? EP. 10 — a conta final antes da 38ª (01/12/2026 12h). f = quadro local da cena (30 fps).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, Selo, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta,
  Coletiva, Mesa, Vestiario, ContaBg, Calendario, Foco,
  wt, time, lerp, ramp, smooth, easeOut, pop, pulse, kick, INK} from '../kit';

const GRE = time('GRÊMIO'), INT = time('INTERNACIONAL'), BOT = time('BOTAFOGO'), MIR = time('MIRASSOL');
const AZUL = '#1e6fbf';
const TORC_GRE = {pele: '#f0c8a0', cabelo: '#5a3a1e', penteado: 'curto', roupa: AZUL, calca: '#111111'};
const TEC = {pele: '#e0b08a', cabelo: '#9a9a9a', penteado: 'curto', roupa: '#1a1a22', calca: '#1a1a22', barba: true};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor gremista) + vestiário do Grêmio: "A CONTA"
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1100, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Vestiario cores={[AZUL, '#111111', '#ffffff']} /></Palco>
    <Close f={f} {...TORC_GRE} expr="preocupado" look={0} s={0.92} />
    <Selo f={f} t="QUEM CAI? · EP. 10" y={300} size={64} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['O GRÊMIO', '*CAI AMANHÃ*?']} y={430} size={118} stagger={0} />
  </>);
  const co = wt(0, 'conta') - 3, g = f - CAPA;
  const z = lerp(1.35, 1.15, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, co, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1250 + kick(f, co) * 8, z, null, kick(f, co) * 0.7]} luz="vivo">
    <Vestiario cores={[AZUL, '#111111', '#ffffff']} />
    <Atleta f={f} time={GRE} x={720} y={1800} h={860} seed={3} num="10" look={1} gesto={f >= co ? 'cabeca' : 'cintura'}
      expr={f >= co ? 'medo' : 'curioso'} pele="#f0c8a0" cabelo="#5a3a1e" />
    <Atleta f={f} time={GRE} x={1490} y={1800} h={860} seed={8} num="7" flip look={-1} gesto={f >= co ? 'maos_peito' : 'ombros'}
      expr={f >= co ? 'preocupado' : 'desconfiado'} pele="#8a5a3c" cabelo="#151010" />
    {f >= co - 2 && <TextoPalco f={f} t="A CONTA" x={1104} y={880} de={co} size={130} rot={-3} />}
  </Palco>);
};

// 1 — telão: Remo e Chapecoense já caíram; 2 vagas
const s1 = (f) => {
  const re = wt(1, 'Remo') - 3, du = wt(1, 'duas') - 3, hit = hitDe(f, [re, du]);
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 8, 1.0 * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={[AZUL, '#c8102e', '#ffffff']} />
    <Atleta f={f} time={GRE} x={820} y={2080} h={820} seed={3} num="10" look={1} gesto={f >= du ? 'cabeca' : 'cintura'}
      expr={f >= du ? 'choque' : 'curioso'} pele="#f0c8a0" cabelo="#5a3a1e" />
    <Atleta f={f} time={INT} x={1400} y={2080} h={820} seed={8} num="9" flip look={-1} gesto={f >= du ? 'maos_peito' : 'ombros'}
      expr={f >= du ? 'medo' : 'preocupado'} pele="#8a5a3c" cabelo="#151010" />
    {f < du - 2 ? (f >= re - 2 && <TelaoTexto f={f} de={re} linhas={[['REMO E CHAPE', 130], ['JÁ CAÍRAM', 130]]} y={720} />)
      : <TelaoTexto f={f} de={du} linhas={[['2 VAGAS', 230]]} y={740} />}
  </Palco>);
};

// 2 — conta: Inter e Grêmio com 41
const s2 = (f) => {
  const it = wt(2, 'Inter') - 3, gr = wt(2, 'Gremio') - 3, um = wt(2, 'um') - 3, hit = hitDe(f, [it, gr, um]);
  const z = lerp(1.05, 0.95, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, um, 8));
  return (<Palco cam={[1104 - 25 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <ContaBg />
    <Atleta f={f} time={INT} x={780} y={1800} h={780} seed={6} num="5" look={1} gesto={f >= um ? 'cabeca' : f >= it ? 'aponta' : 'cintura'}
      expr={f >= um ? 'choque' : 'curioso'} pele="#c98d62" cabelo="#151010" />
    <Atleta f={f} time={GRE} x={1430} y={1800} h={780} seed={9} num="9" flip look={-1} gesto={f >= um ? 'maos_peito' : f >= gr ? 'aponta' : 'cintura'}
      expr={f >= um ? 'medo' : 'desconfiado'} pele="#f0c8a0" cabelo="#3a2414" />
    {f < gr - 2 ? (f >= it - 2 && <Placa nome="INTER 17º" cores={INT.cores} x={1104} y={880} f={f} de={it} size={90} rot={-2} />)
      : f < um - 2 ? <Placa nome="GRÊMIO 18º" cores={GRE.cores} x={1104} y={880} f={f} de={gr} size={90} rot={2} />
        : <TextoPalco f={f} t="41 PONTOS" x={1104} y={880} de={um} size={115} rot={-3} />}
  </Palco>);
};

// 3 — coletiva: empate não serve, só vencer
const s3 = (f) => {
  const em = wt(3, 'Empate') - 3, ve = wt(3, 'vencer') - 3, hit = hitDe(f, [em, ve]);
  const z = lerp(1.25, 1.12, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, ve, 8));
  return (<Palco cam={[1104, 1180 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={[AZUL, '#c8102e']} />
    <Pessoa f={f} x={1104} y={1800} h={900} seed={11} {...TEC} expr={f >= ve ? 'bravo' : 'desconfiado'} look={f < ve ? 0.4 : 0}
      gesto={f >= ve ? 'punho' : 'aponta'} sombra={false} />
    <Mesa y={1700} />
    {f < ve - 2 ? (f >= em - 2 && <TextoPalco f={f} t="EMPATE = QUEDA" x={1104} y={760} de={em} size={88} rot={-2} />)
      : <TextoPalco f={f} t="VENCER!" x={1104} y={760} de={ve} size={150} rot={2} />}
  </Palco>);
};

// 4 — prancheta: dependem do Botafogo e do Mirassol
const s4 = (f) => {
  const vd = wt(4, 'vencendo') - 3, bo = wt(4, 'Botafogo') - 3, mi = wt(4, 'Mirassol') - 3, hit = hitDe(f, [bo, mi]);
  const cx = 1104;
  const z = 1.02 * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[cx + 20 * Math.sin(f * 0.04), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    <Pino f={f} x={880} y={1480} cores={INT.cores} de={0} rotulo="IN" s={140} />
    <Pino f={f} x={1328} y={1480} cores={GRE.cores} de={0} rotulo="GR" s={140} />
    {f >= bo && <Pino f={f} x={880} y={1080} cores={BOT.cores} de={bo} rotulo="BOT" s={150} />}
    {f >= mi && <Pino f={f} x={1328} y={1080} cores={MIR.cores} de={mi} rotulo="MIR" s={150} />}
    <Seta f={f} a={[880, 1330]} b={[880, 1240]} de={bo + 2} duracao={10} />
    <Seta f={f} a={[1328, 1330]} b={[1328, 1240]} de={mi + 2} duracao={10} />
    {f < bo - 2 ? (f >= vd - 2 && <TextoPalco f={f} t="MESMO VENCENDO" x={1104} y={800} de={vd} size={88} rot={-2} />)
      : f < mi - 2 ? <Placa nome="BOTAFOGO" cores={BOT.cores} x={1104} y={800} f={f} de={bo} size={90} rot={-2} />
        : <Placa nome="MIRASSOL" cores={MIR.cores} x={1104} y={800} f={f} de={mi} size={90} rot={2} />}
  </Palco>);
};

// 5 — estádio à noite: quarta 21h30, sai a resposta
const s5 = (f) => {
  const qu = wt(5, 'quarta') - 3, me = wt(5, 'meia') - 3, re = wt(5, 'resposta') - 3, hit = hitDe(f, [qu, me, re]);
  const z = lerp(1.0, 1.2, smooth(ramp(f, 0, re))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, re, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.04), 1420 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={[AZUL, '#c8102e', '#ffffff']} />
    <Atleta f={f} time={GRE} x={760} y={2030} h={860} seed={4} num="10" look={1} gesto={f >= re ? 'punho' : 'maos_peito'}
      expr={f >= re ? 'bravo' : 'preocupado'} pele="#f0c8a0" cabelo="#5a3a1e" />
    <Atleta f={f} time={INT} x={1450} y={2030} h={860} seed={7} num="8" flip look={-1} gesto={f >= re ? 'punho' : 'cabeca'}
      expr={f >= re ? 'curioso' : 'medo'} pele="#8a5a3c" cabelo="#151010" />
    {f >= re && <Foco x={1104} y={1500} r={700} k={0.5 * ramp(f, re, re + 8)} />}
    {f < me - 2 ? (f >= qu - 2 && <Calendario x={1104} y={900} dia="2" mes="DEZ" s={pop(f, qu - 2) * 1.15} />)
      : <TextoPalco f={f} t="21H30" x={1104} y={880} de={me} size={170} rot={-2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
