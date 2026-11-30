// CONTA DA VAGA EP. 5 — O Santos vai pra Libertadores? (30/11/2026 12h). f = quadro local da cena (30 fps).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, Selo, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Gol, golBoca, Goleiro, Bola, BolaVoo,
  Prancheta, Pino, Seta, Vestiario, ContaBg, Calendario, Confete, Explosao, LinhasVel, Foco,
  wt, boca, time, raioBola, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const SAN = time('SANTOS'), VIT = time('VITÓRIA'), VAS = time('VASCO'), CAM = time('ATLÉTICO-MG'), GRE = time('GRÊMIO'),
  BOT = time('BOTAFOGO'), PAL = time('PALMEIRAS');
const TORC_SAN = {pele: '#c98d62', cabelo: '#151010', penteado: 'curto', roupa: '#ffffff', calca: '#111111'};
const TORCIDA_SAN = ['#ffffff', '#111111', '#ffffff'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do santista) + telão "CONTA DA VAGA" com o atleta do Santos apontando
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="noite" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA_SAN} /></Palco>
    <Close f={f} {...TORC_SAN} expr={f < 18 ? 'curioso' : 'choque'} look={f < 18 ? -0.4 : 0} s={0.92} />
    <Selo f={f} t="CONTA DA VAGA · EP. 5" y={300} size={62} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['O SANTOS VAI PRA', '*LIBERTADORES*?']} y={430} size={108} stagger={0} />
  </>);
  const co = wt(0, 'conta') - 3, g = f - CAPA, hit = hitDe(f, [co]);
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1300 + kick(f, hit) * 8, lerp(1.25, 1.05, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, co, 8)), null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA_SAN} />
    <Atleta f={f} time={SAN} x={1104} y={2080} h={860} seed={10} num="10" look={0.2} gesto={f >= co ? 'aponta' : 'cintura'}
      expr={f >= co ? 'desconfiado' : 'curioso'} pele="#c98d62" cabelo="#151010" />
    {f >= co - 2 && <TelaoTexto f={f} de={co} linhas={[['A CONTA', 170]]} y={760} />}
  </Palco>);
};

// 1 — prancheta: o tetra do Palmeiras abre a 7ª vaga
const s1 = (f) => {
  const te = wt(1, 'tetra') - 3, se = wt(1, 'sete') - 3, hit = hitDe(f, [te, se]);
  const z = lerp(1.3, 1.08, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, se, 8));
  const xs = [644, 874, 1104, 1334, 1564, 760, 1450];
  const ys = [1450, 1450, 1450, 1450, 1450, 1720, 1720];
  return (<><Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    {xs.map((x, i) => <Pino key={i} f={f} x={x} y={ys[i]} cores={i === 6 ? ['#ffd640', '#16603a'] : ['#ffffff', '#16603a']} rotulo={`${i + 1}º`} de={se - 30 + i * 4} s={i === 6 ? 110 : 90} />)}
    {f >= se && <Seta f={f} a={[1900, 1960]} b={[1600, 1760]} de={se} duracao={8} />}
    {f < se - 2 ? (f >= te - 2 && <Placa nome="PALMEIRAS TETRA" cores={PAL.cores} x={1104} y={860} f={f} de={te} size={92} rot={-2} />)
      : null}
  </Palco>{f < se - 2 ? (f >= te - 2 && null)
      : <Texto f={f} linhas={['*7 VAGAS*']} y={330} size={170} de={se} stagger={0} />}</>);
};

// 2 — Barradão: o 10 do Santos bate e é gol; 3 x 2
const s2 = (f) => {
  const ne = wt(2, 'Neymar') - 3, re = ne + 8, ve = wt(2, 'venceu') - 3, tr = wt(2, 'tres') - 3, H = 860, X = 860;
  const rb = raioBola(H), [gx, gy] = golBoca(1560, 1660);
  const hit = hitDe(f, [re, tr]);
  const fim = f >= ve - 2;
  const z = (fim ? 1.2 * (1 + 0.002 * (f - ve)) : lerp(1.05, 1.18, smooth(ramp(f, 0, ne)))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const cx = fim ? 1000 : f >= ne ? lerp(1104, 1300, smooth(ramp(f, ne, re))) : 1104;
  const bx0 = X + H * 0.13 + 30, by0 = 2010 - rb;
  return (<><Palco cam={[cx, 1440 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={['#d4282c', '#1b1b1b', '#ffffff']} />
    <Gol x={1560} base={1660} estufa={ramp(f, re, re + 6) * (fim ? 0 : 1)} />
    <Goleiro f={f} time={VIT} x={1540} base={1660} gesto={f >= ne ? 'up' : 'cintura'} expr={f >= re ? 'choque' : 'preocupado'} />
    {!fim && <LinhasVel f={f} x={X} y={2010} h={H} dir={-1} />}
    <Atleta f={f} time={SAN} x={X} y={2010 - (fim ? Math.abs(Math.sin(f * 0.3)) * 50 : 0)} h={H} seed={10} num="10" chute={fim ? 0 : pulse(f, ne - 3, 5)}
      gesto={fim ? 'comemora' : f >= re + 6 ? 'up' : null} expr={f >= re + 4 ? 'sorriso' : 'bravo'} look={1} pele="#c98d62" cabelo="#151010" />
    {fim ? null : f < ne ? <Bola x={bx0} y={by0} r={rb} f={f} />
      : <BolaVoo f={f} de={ne} duracao={8} x0={bx0} y0={by0} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={90} />}
    {f >= re && !fim && <Explosao f={f} x={1300} y={1000} de={re} r={180} />}
    {fim && <Confete f={f} x={1000} y={500} de={ve} n={60} larg={1200} cores={['#ffffff', '#111111', '#ffd640']} seed="s2" />}
    {f < tr - 2 ? (f >= re - 2 && null)
      : null}
  </Palco>{f < tr - 2 ? (f >= re - 2 && <Texto f={f} linhas={['NEYMAR *2*']} y={340} size={150} de={re} stagger={0} />)
      : <Texto f={f} linhas={['*3 x 2*']} y={340} size={190} de={tr} stagger={0} />}</>);
};

// 3 — noite em BH: Vasco comemora, Galo lamenta; cai pra 8º com 52
const s3 = (f) => {
  const va = wt(3, 'Vasco') - 3, oi = wt(3, 'oitavo') - 3, ci = wt(3, 'cinquenta') - 3, hit = hitDe(f, [va, oi, ci]);
  const z = lerp(1.35, 1.12, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<><Palco cam={[1104 - 30 * Math.sin(f * 0.05), 1500 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="noite">
    <Estadio f={f} luz="noite" torcida={['#111111', '#ffffff', '#111111']} />
    <Atleta f={f} time={VAS} x={720} y={2040 - (f >= va ? Math.abs(Math.sin(f * 0.32)) * 50 : 0)} h={840} seed={7} num="9" look={1}
      gesto={f >= va ? 'comemora' : 'cintura'} expr={f >= va ? 'sorriso' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={CAM} x={1480} y={2040} h={840} seed={5} num="7" flip look={-1} gesto={f >= oi ? 'cabeca' : 'maos_peito'}
      expr={f >= ci ? 'medo' : f >= oi ? 'choque' : 'preocupado'} pele="#e4b48c" cabelo="#3a2414" />
    {f < oi - 2 ? (f >= va - 2 && <Placa nome="VASCO 2 x 0 GALO" cores={VAS.cores} x={1104} y={900} f={f} de={va} size={84} rot={-2} />)
      : f < ci - 2 ? null
      : null}
  </Palco>{f < oi - 2 ? (f >= va - 2 && null)
      : f < ci - 2 ? <Texto f={f} linhas={['GALO *8º*']} y={340} size={160} de={oi} stagger={0} />
      : <Texto f={f} linhas={['*52*']} y={330} size={220} de={ci} stagger={0} />}</>);
};

// 4 — conta no fundo azul: Santos 53, Botafogo na Vila, está dentro
const s4 = (f) => {
  const st = wt(4, 'setimo') - 3, ci = wt(4, 'cinquenta') - 3, bo = wt(4, 'Botafogo') - 3, de = wt(4, 'dentro') - 3, hit = hitDe(f, [st, ci, bo, de]);
  const z = lerp(1.3, 1.1, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<><Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1350 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="vivo">
    <ContaBg />
    <Calendario x={1540} y={1330} dia="2" mes="DEZ" s={0.6} />
    <Atleta f={f} time={SAN} x={1104} y={2000 - (f >= de ? Math.abs(Math.sin(f * 0.3)) * 60 : 0)} h={880} seed={10} num="10"
      look={f < bo ? -0.4 : 0.5} gesto={f >= de ? 'comemora' : f >= bo ? 'punho' : 'aponta'} expr={f >= de ? 'sorriso' : f >= bo ? 'desconfiado' : 'curioso'}
      pele="#c98d62" cabelo="#151010" />
    {f >= de && <Confete f={f} x={1104} y={500} de={de} n={70} larg={1300} cores={['#ffffff', '#111111', '#ffd640']} seed="s4" />}
    {f < ci - 2 ? (f >= st - 2 && null)
      : f < bo - 2 ? null
      : f < de - 2 ? <Placa nome="x BOTAFOGO" cores={BOT.cores} x={1104} y={880} f={f} de={bo} size={90} rot={-2} />
      : null}
  </Palco>{f < ci - 2 ? (f >= st - 2 && <Texto f={f} linhas={['SANTOS *7º*']} y={330} size={150} de={st} stagger={0} />)
      : f < bo - 2 ? <Texto f={f} linhas={['*53*']} y={330} size={220} de={ci} stagger={0} />
      : f < de - 2 ? null
      : <Texto f={f} linhas={['*DENTRO!*']} y={330} size={180} de={de} stagger={0} />}</>);
};

// 5 — vestiário do Grêmio: se cair, abre a 8ª vaga
const s5 = (f) => {
  const gr = wt(5, 'Gremio') - 3, oi = wt(5, 'oitava') - 3, hit = hitDe(f, [gr, oi]);
  const z = lerp(1.4, 1.18, easeOut(ramp(f, 0, 12))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, oi, 8));
  return (<><Palco cam={[1104, 1300 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="frio">
    <Vestiario cores={GRE.cores} />
    <Atleta f={f} time={GRE} x={800} y={1820} h={880} seed={3} num="10" look={0.6} gesto={f >= oi ? 'cabeca' : 'maos_peito'}
      expr={f >= oi ? 'medo' : f >= gr ? 'preocupado' : 'neutro'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={GRE} x={1420} y={1820} h={880} seed={8} num="7" flip look={-0.6} gesto={f >= gr ? 'ombros' : 'cintura'}
      expr={f >= oi ? 'choque' : 'preocupado'} pele="#8a5a3c" cabelo="#151010" />
    {f < oi - 2 ? (f >= gr - 2 && <Placa nome="GRÊMIO 18º" cores={GRE.cores} x={1104} y={860} f={f} de={gr} size={96} rot={-2} />)
      : null}
  </Palco>{f < oi - 2 ? (f >= gr - 2 && null)
      : <Texto f={f} linhas={['*G-8?*']} y={330} size={210} de={oi} stagger={0} />}</>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
