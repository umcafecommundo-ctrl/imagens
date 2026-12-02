// CONTA DA VAGA EP. 6 — O Santos vai pra Libertadores hoje? (02/12/2026 08h30). f = quadro local da cena (30 fps).
import React from 'react';
import {Palco, Atleta, Close, Texto, Selo, Placa, Estadio, Telao, TelaoTexto, Goleiro, Gol,
  Prancheta, Pino, Seta, Vestiario, ContaBg, Calendario, Confete, Foco,
  wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const SAN = time('SANTOS'), CAM = time('ATLÉTICO-MG'), BRA = time('BRAGANTINO'), VAS = time('VASCO'), GRE = time('GRÊMIO'),
  BOT = time('BOTAFOGO'), BAH = time('BAHIA');
const TORC_SAN = {pele: '#c98d62', cabelo: '#151010', penteado: 'curto', roupa: '#ffffff', calca: '#111111'};
const TORCIDA_SAN = ['#ffffff', '#111111', '#ffffff'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do santista) + telão "CONTA FINAL"
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="noite" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA_SAN} /></Palco>
    <Close f={f} {...TORC_SAN} expr={f < 16 ? 'curioso' : 'choque'} look={f < 16 ? 0.4 : 0} s={0.92} />
    <Selo f={f} t="CONTA DA VAGA · EP. 6" y={300} size={62} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['O SANTOS VAI PRA', '*LIBERTADORES* HOJE?']} y={430} size={104} stagger={0} />
  </>);
  const co = wt(0, 'conta') - 3, g = f - CAPA, hit = hitDe(f, [co]);
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1300 + kick(f, hit) * 8, lerp(1.25, 1.05, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, co, 8)), null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA_SAN} />
    <Atleta f={f} time={SAN} x={1104} y={2080} h={860} seed={10} num="10" look={-0.3} gesto={f >= co ? 'aponta' : 'cintura'}
      expr={f >= co ? 'desconfiado' : 'curioso'} pele="#c98d62" cabelo="#151010" />
    {f >= co - 2 && <TelaoTexto f={f} de={co} linhas={[['CONTA FINAL', 140]]} y={760} />}
  </Palco>);
};

// 1 — estádio à noite: 4 times lado a lado, 7ª vaga, 21h30
const s1 = (f) => {
  const qu = wt(1, 'Quatro') - 3, se = wt(1, 'setima') - 3, no = wt(1, 'nove') - 3, hit = hitDe(f, [qu, se, no]);
  const z = lerp(0.96, 0.88, smooth(ramp(f, 0, 70))) * (1 + 0.1 * pulse(f, hit, 8));
  const ts = [[SAN, 660, '10', '#c98d62'], [CAM, 950, '7', '#e4b48c'], [BRA, 1250, '9', '#8a5a3c'], [VAS, 1540, '11', '#e4b48c']];
  return (<><Palco cam={[1104 + 40 * Math.sin(f * 0.04), 1700 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.6]} luz="noite">
    <Estadio f={f} luz="noite" torcida={['#ffffff', '#111111', '#d4282c']} />
    {ts.map(([t, x, n, p], i) => (
      <Atleta key={i} f={f} time={t} x={x} y={2030 - (f >= se ? Math.abs(Math.sin(f * 0.28 + i)) * 30 : 0)} h={700} seed={i + 2} num={n}
        look={i < 2 ? 0.6 : -0.6} flip={i >= 2} gesto={f >= se ? (i % 2 ? 'punho' : 'aponta') : 'cintura'}
        expr={f >= no ? (i === 0 ? 'curioso' : 'preocupado') : f >= qu ? 'desconfiado' : 'neutro'} pele={p} cabelo="#151010" />))}
  </Palco>{f < se - 2 ? (f >= qu - 2 && <Texto f={f} linhas={['*4* TIMES']} y={340} size={170} de={qu} stagger={0} />)
      : f < no - 2 ? <Texto f={f} linhas={['*7ª* VAGA']} y={340} size={170} de={se} stagger={0} />
      : <Texto f={f} linhas={['*21H30*']} y={340} size={190} de={no} stagger={0} />}</>);
};

// 2 — conta no fundo azul: Santos 53, x Botafogo, está dentro
const s2 = (f) => {
  const ci = wt(2, 'cinquenta') - 3, bo = wt(2, 'Botafogo') - 3, de = wt(2, 'dentro') - 3, hit = hitDe(f, [ci, bo, de]);
  const z = lerp(1.3, 1.1, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<><Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1350 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="vivo">
    <ContaBg />
    <Calendario x={1580} y={1330} dia="2" mes="DEZ" s={0.6} />
    <Atleta f={f} time={SAN} x={1050} y={2000 - (f >= de ? Math.abs(Math.sin(f * 0.3)) * 60 : 0)} h={880} seed={10} num="10"
      look={f < bo ? -0.4 : 0.5} gesto={f >= de ? 'comemora' : f >= bo ? 'punho' : 'aponta'} expr={f >= de ? 'sorriso' : f >= bo ? 'desconfiado' : 'curioso'}
      pele="#c98d62" cabelo="#151010" />
    {f >= de && <Confete f={f} x={1104} y={500} de={de} n={70} larg={1300} cores={['#ffffff', '#111111', '#ffd640']} seed="s2" />}
    {f >= bo - 2 && f < de - 2 && <Placa nome="x BOTAFOGO" cores={BOT.cores} x={1104} y={880} f={f} de={bo} size={90} rot={-2} />}
  </Palco>{f < bo - 2 ? (f >= ci - 2 && <Texto f={f} linhas={['SANTOS *53*']} y={330} size={170} de={ci} stagger={0} />)
      : f < de - 2 ? null
      : <Texto f={f} linhas={['*DENTRO!*']} y={330} size={180} de={de} stagger={0} />}</>);
};

// 3 — prancheta: empate serve se o Galo não vencer
const s3 = (f) => {
  const em = wt(3, 'empate') - 3, ga = wt(3, 'Galo') - 3, hit = hitDe(f, [em, ga]);
  const z = lerp(1.3, 1.08, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<><Palco cam={[1104 - 20 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    <Pino f={f} x={880} y={1500} cores={['#ffffff', '#111111']} rotulo="SAN" de={2} s={120} />
    <Pino f={f} x={1330} y={1500} cores={['#111111', '#ffffff']} rotulo="CAM" de={ga} s={120} />
    {f >= ga && <Seta f={f} a={[1330, 1340]} b={[1000, 1360]} de={ga + 2} duracao={8} />}
  </Palco>{f < ga - 2 ? (f >= em - 2 && <Texto f={f} linhas={['*EMPATE*', 'SERVE?']} y={330} size={150} de={em} stagger={0} />)
      : <Texto f={f} linhas={['SE O GALO', '*NÃO VENCER*']} y={330} size={130} de={ga} stagger={0} />}</>);
};

// 4 — Salvador ao entardecer: Galo 52 x Bahia, precisa vencer e secar o Santos
const s4 = (f) => {
  const ci = wt(4, 'cinquenta') - 3, ba = wt(4, 'Bahia') - 3, sc = wt(4, 'secar') - 3, hit = hitDe(f, [ci, ba, sc]);
  const z = lerp(1.35, 1.12, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<><Palco cam={[1104 + 30 * Math.sin(f * 0.05), 1480 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={['#1d4fa8', '#ffffff', '#d4282c']} />
    <Atleta f={f} time={CAM} x={850} y={2040} h={860} seed={5} num="7" look={0.8}
      gesto={f >= sc ? 'cabeca' : f >= ba ? 'punho' : 'cintura'} expr={f >= sc ? 'desconfiado' : f >= ba ? 'bravo' : 'preocupado'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={BAH} x={1370} y={2040} h={860} seed={6} num="10" flip look={-0.8}
      gesto={f >= ba ? 'cintura' : 'maos_peito'} expr={f >= ba ? 'desconfiado' : 'neutro'} pele="#8a5a3c" cabelo="#151010" />
    {f >= ba - 2 && f < sc - 2 && <Placa nome="x BAHIA" cores={BAH.cores} x={1104} y={900} f={f} de={ba} size={96} rot={-2} />}
  </Palco>{f < ba - 2 ? (f >= ci - 2 && <Texto f={f} linhas={['GALO *52*']} y={330} size={170} de={ci} stagger={0} />)
      : f < sc - 2 ? null
      : <Texto f={f} linhas={['SECAR O', '*SANTOS*']} y={330} size={150} de={sc} stagger={0} />}</>);
};

// 5 — vestiário do Grêmio: se cair, vira G-8 e o empate basta
const s5 = (f) => {
  const gr = wt(5, 'Gremio') - 3, vi = wt(5, 'vira') - 3, ba = wt(5, 'empate') - 3, hit = hitDe(f, [gr, vi, ba]);
  const z = lerp(1.4, 1.18, easeOut(ramp(f, 0, 12))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, hit, 8));
  return (<><Palco cam={[1104, 1300 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="frio">
    <Vestiario cores={GRE.cores} />
    <Atleta f={f} time={GRE} x={800} y={1820} h={880} seed={3} num="10" look={0.6} gesto={f >= vi ? 'cabeca' : 'maos_peito'}
      expr={f >= vi ? 'medo' : f >= gr ? 'preocupado' : 'neutro'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={GRE} x={1420} y={1820} h={880} seed={8} num="7" flip look={-0.6} gesto={f >= gr ? 'ombros' : 'cintura'}
      expr={f >= vi ? 'choque' : 'preocupado'} pele="#8a5a3c" cabelo="#151010" />
    {f >= gr - 2 && f < vi - 2 && <Placa nome="GRÊMIO CAIU?" cores={GRE.cores} x={1104} y={860} f={f} de={gr} size={92} rot={-2} />}
  </Palco>{f < vi - 2 ? null
      : f < ba - 2 ? <Texto f={f} linhas={['*G-8*']} y={330} size={220} de={vi} stagger={0} />
      : <Texto f={f} linhas={['EMPATE', '*BASTA*']} y={330} size={160} de={ba} stagger={0} />}</>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
