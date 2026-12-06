// Especial PENTA da Copa do Brasil (06/12/2026). Cenas = funções (f) => JSX; f = quadro local da cena. Base: exemplo futebol-especial-tetra.
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, Selo, Moral, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Gol, golBoca, Goleiro, Coletiva, Mesa,
  Sala, SofaFrente, Cozinha, MesaFrente, Rua, Trofeu, Estrela, Confete, FogosLoop, Bandeira, Brilho, Bola, BolaVoo, LinhasVel, Explosao, Foco,
  wt, boca, time, raioBola, lerp, ramp, smooth, easeOut, pop, pulse, kick, INK, ADU, KID, GENTE, camClose} from '../kit';

const VERDE = '#1b6b3a', VERDE2 = '#2f8f52';
const PAL = time('PALMEIRAS'), CRU = time('CRUZEIRO'), SAN = time('SANTOS'), GRE = time('GRÊMIO'), CTB = time('CORITIBA');
const GOLEIRO_PAL = {cores: ['#2a2a32', '#ffd640', '#2a2a32'], faixa: null};
const AVO = {pele: '#e9c3a0', cabelo: '#e8e6e0', penteado: 'careca', roupa: VERDE, calca: '#4a4a55', velho: true, oculos: true};
const AVO_JOVEM = {pele: '#e9c3a0', cabelo: '#4a3a2c', penteado: 'curto', roupa: VERDE, calca: '#3e4a6b', oculos: true};
const NETO = {pele: '#e8bd96', cabelo: '#3a2414', penteado: 'curto', roupa: VERDE2, calca: '#3e6fb8'};
const TORC = GENTE.map((g, i) => ({...g, roupa: [VERDE, '#ffffff', VERDE2, VERDE, '#ffffff'][i]}));
const TORCIDA_VERDE = ['#2fa35c', '#ffffff', '#0f5a30'];
const TORCIDA_VAZIA = ['#5c6270', '#4e5462', '#666c7a'];
const CAPA = 36;

const sofa = (f, ea, en, ga, gn, ba = 0, bn = 0, la = 0.5, ln = -0.5) => (<>
  <Pessoa f={f} x={900} y={1330 + 0.28 * ADU} h={ADU} seed={3} {...AVO} expr={ea} look={la} gesto={ga} boca={ba} sombra={false} />
  <Pessoa f={f} x={1290} y={1330 + 0.28 * KID} h={KID} seed={2} {...NETO} expr={en} look={ln} gesto={gn} boca={bn} sombra={false} />
  <SofaFrente />
</>);
const tvLuz = (f, k = 1) => <rect x={0} y={0} width={2208} height={2208} fill="#5a9aff" opacity={(0.1 + 0.07 * Math.abs(Math.sin(f * 0.7)) * (f % 9 < 5 ? 1 : 0.4)) * k} />;
const torcidaRua = (f, seed = 0) => [300, 680, 1500, 1900].map((x, i) => (
  <Pessoa key={i} f={f} x={x} y={1790 - Math.abs(Math.sin(f * 0.3 + i * 1.3)) * 50} h={880} seed={30 + i} {...TORC[(i + seed) % 5]} expr="sorriso"
    look={i < 2 ? 0.5 : -0.5} gesto={i % 2 ? 'acena' : 'comemora'} boca={0.5 + 0.5 * Math.abs(Math.sin(f * 0.4 + i))} />));

const Radio = ({f, x, y, w = 400}) => {
  const h = w * 0.62, x0 = x - w / 2, y0 = y - h;
  return (<g>
    <rect x={x0} y={y0} width={w} height={h} rx={w * 0.14} fill="#96603a" stroke={INK} strokeWidth={9} />
    <rect x={x0 + w * 0.08} y={y0 + h * 0.14} width={w * 0.52} height={h * 0.72} rx={20} fill="#d6be8c" stroke={INK} strokeWidth={7} />
    {Array.from({length: 6}, (_, k) => <line key={k} x1={x0 + w * 0.12} y1={y0 + h * (0.24 + k * 0.1)} x2={x0 + w * 0.56} y2={y0 + h * (0.24 + k * 0.1)} stroke="#96784e" strokeWidth={6} />)}
    {[0.35, 0.68].map((yy, k) => { const cx = x0 + w * 0.8, cy = y0 + h * yy, r = w * 0.07, a = f * 0.05 + k;
      return <g key={k}><circle cx={cx} cy={cy} r={r} fill="#5a3c22" stroke={INK} strokeWidth={6} /><line x1={cx} y1={cy} x2={cx + r * Math.cos(a)} y2={cy + r * Math.sin(a)} stroke="#f0dca0" strokeWidth={6} /></g>; })}
    {[0, 1, 2].map((k) => { const t = (f * 0.06 + k / 3) % 1, r = 70 + 60 * t; return <path key={k} d={`M${x0 + w + r * 0.5},${y0 + 40 - r * 0.85} A${r},${r} 0 0 1 ${x0 + w + r * 0.5},${y0 + 40 + r * 0.85}`} fill="none" stroke="#fff6c8" strokeWidth={9} opacity={1 - t} strokeLinecap="round" />; })}
  </g>);
};

// lance de gol genérico: chutador em sx, bate em `ba`, rede em `re`
const lance = (f, {tm, gk, num, pele, cabelo, ba, re, sx = 1120, H = 880, luz = 'noite', torcida = TORCIDA_VERDE, flip = true}) => {
  const rb = raioBola(H), d = Math.max(9, re - ba);
  const [gx, gy] = golBoca(1560, 1660), bx0 = sx - H * 0.13 - 30, by0 = 2010 - rb;
  return (<>
    <Estadio f={f} luz={luz} torcida={torcida} pulo={f >= re ? 2 : 1} />
    <Gol x={1560} base={1660} estufa={ramp(f, re, re + 6)} />
    <Goleiro f={f} time={gk} x={1540} base={1660} gesto={f >= ba + 4 ? 'up' : 'cintura'} expr={f >= re ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={tm} x={sx} y={2010} h={H} seed={9} num={num} flip={flip} chute={pulse(f, ba - 3, 5)} gesto={f >= re + 6 ? 'up' : null}
      expr={f >= re + 4 ? 'sorriso' : 'bravo'} look={-1} pele={pele} cabelo={cabelo} />
    {f < ba ? <Bola x={bx0} y={by0} r={rb} f={f} /> : f < re + 30 ? <BolaVoo f={f} de={ba} duracao={d} x0={bx0} y0={by0} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={90} /> : null}
  </>);
};

// ---------------------------------------------------------------- cenas
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1150, 1.0]} luz="noite_fab" desfoque={14}><Sala luz="noite" f={f} />{tvLuz(f)}</Palco>
    <Close f={f} {...AVO} expr="sorriso" lagrima={(f / 30) % 1} s={0.95} />
    <Texto f={f} linhas={['PALMEIRAS É', '*PENTA* DO BRASIL']} y={200} size={118} stagger={0} />
    <Selo f={f} t="ESPECIAL" y={520} size={60} cor="#16603a" rot={-3} />
  </>);
  const g = f - CAPA, tr = wt(0, 'trinta') - 3, k = smooth(ramp(f, tr - 6, tr + 20));
  return (<>
    <Palco cam={[lerp(1104, 1090, k), lerp(1080, 1010, k), lerp(1.22, 1.45, k) * (1 + 0.0012 * g)]} luz="noite_fab">
      <Sala luz="noite" f={f} />
      {sofa(f, 'sorriso', f >= tr ? 'curioso' : 'sorriso', f >= tr ? 'aponta' : 'comemora', f >= tr ? 'ombros' : 'comemora', 0, 0, 0.5, -0.75)}
      <Confete f={f} x={1104} y={700} de={CAPA} n={70} larg={1300} seed="s0" />
      {tvLuz(f)}
    </Palco>
    {f >= tr && <Texto f={f} linhas={['*30* ANOS']} y={260} size={120} de={tr} />}
  </>);
};

const s1 = (f) => {
  const no = wt(1, 'noventa') - 3, cr = wt(1, 'Cruzeiro') - 3, vi = wt(1, 'virou') - 3, es = wt(1, 'escapou') - 3;
  const hit = Math.max(0, ...[no, cr, vi, es].filter((x) => f >= x)), t = smooth(ramp(f, 0, 90));
  const z = lerp(1.05, 1.15, t) * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, hit, 6));
  return (<>
    <Palco cam={[1104, lerp(1000, 960, t) + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="sepia">
      <Cozinha luz="tarde" f={f} />
      <Pessoa f={f} x={1104} y={1300 + 0.28 * ADU} h={ADU} seed={4} {...AVO_JOVEM} expr={f < cr ? 'curioso' : f < es ? 'preocupado' : 'choque'}
        look={f < vi ? -0.5 : 0.5} gesto={f >= es ? 'cabeca' : f >= vi ? 'maos_peito' : 'punho'} sombra={false} />
      <MesaFrente />
      <Radio f={f} x={1450} y={1305} w={360} />
    </Palco>
    {f < cr - 2 ? <Texto f={f} linhas={['*1996*']} y={300} size={190} de={no} />
      : f < es - 2 ? <Selo f={f} t="x CRUZEIRO" y={330} de={cr} size={74} cor="#1d4fa8" rot={-3} />
        : <Selo f={f} t="VICE" y={330} de={es} size={90} cor="#7a2a2a" rot={3} />}
  </>);
};

const s2 = (f) => {
  const ds = wt(2, 'Dois') - 3, os = wt(2, 'Oseas') - 3, go = wt(2, 'gol') - 2, ti = wt(2, 'titulo') - 3;
  const z = lerp(1.05, 1.25, smooth(ramp(f, 0, os))) * (1 + 0.12 * pulse(f, go, 10));
  const [gx] = golBoca(1560, 1660), cx = f >= os ? lerp(1100, gx - 120, smooth(ramp(f, os, go))) : 1100;
  return (<Palco cam={[cx, lerp(1500, 1380, smooth(ramp(f, os, go))) + kick(f, go, 1.1) * 12, z, null, kick(f, go, 1.1) * 2]} luz="golden">
    {lance(f, {tm: PAL, gk: CRU, num: '9', pele: '#8a5a3c', cabelo: '#151010', ba: os + 6, re: go, sx: 1240, luz: 'tarde'})}
    {f >= go && <Explosao f={f} x={cx} y={1000} de={go} r={200} />}
    {f < os - 2 ? <TextoPalco f={f} t="1998" x={1104} y={860} de={ds} size={190} />
      : f < go - 2 ? <Placa nome="OSÉAS" cores={PAL.cores} x={1104} y={860} f={f} de={os} size={100} rot={2} />
        : f < ti - 2 ? <TextoPalco f={f} t="GOL!" x={cx} y={1000} de={go} size={170} rot={-4} />
          : <TextoPalco f={f} t="1º TÍTULO" x={cx} y={1000} de={ti} size={130} rot={3} />}
    <Confete f={f} x={1104} y={500} de={go + 2} n={90} larg={1400} seed="s2" />
  </Palco>);
};

const s3 = (f) => {
  const dz = wt(3, 'doze') - 3, fe = wt(3, 'Felipao') - 3, be = wt(3, 'Betinho') - 3, em = wt(3, 'empatou') - 3, bi = wt(3, 'bi') - 3;
  const hit = Math.max(0, ...[dz, be, em, bi].filter((x) => f >= x));
  const z = lerp(1.15, 1.03, easeOut(ramp(f, 0, 30))) * (1 + 0.0012 * f) * (1 + 0.09 * pulse(f, hit, 6));
  const festa = f >= em;
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.04), 1360 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={['#ffffff', '#1a6b3c', '#e8e8e8']} pulo={festa ? 0 : 1} />
    <Atleta f={f} time={PAL} x={860} y={2070 - (festa ? Math.abs(Math.sin(f * 0.3)) * 40 : 0)} h={840} seed={5} num="9" gesto={festa ? 'up' : 'cintura'}
      expr={festa ? 'sorriso' : 'neutro'} look={1} pele="#c98d62" cabelo="#151010" />
    <Atleta f={f} time={CTB} x={1370} y={2070} h={820} seed={6} num="10" flip gesto={festa ? 'cabeca' : 'cintura'} expr={festa ? 'preocupado' : 'bravo'} look={-1} pele="#e4b48c" />
    {f >= bi - 2 && <Trofeu x={1104} y={1450} h={360} s={pop(f, bi - 2)} />}
    {f < fe - 2 ? <TextoPalco f={f} t="2012" x={1104} y={820} de={dz} size={200} />
      : f < be - 2 ? <Placa nome="FELIPÃO" cores={PAL.cores} x={1104} y={820} f={f} de={fe} size={96} rot={-2} />
        : f < bi - 2 ? <Placa nome="BETINHO" cores={PAL.cores} x={1104} y={820} f={f} de={be} size={96} rot={2} />
          : <TextoPalco f={f} t="BI!" x={1104} y={820} de={bi} size={200} rot={3} />}
    <Confete f={f} x={1104} y={400} de={bi} n={90} larg={1300} seed="s3" />
  </Palco>);
};

const s4 = (f) => {
  const qz = wt(4, 'quinze') - 3, sa = wt(4, 'Santos') - 3, du = wt(4, 'Dudu') - 3, pe = wt(4, 'penaltis') - 4;
  const hit = Math.max(0, ...[qz, sa, du, pe].filter((x) => f >= x));
  const z = lerp(1.15, 1.03, easeOut(ramp(f, 0, 30))) * (1 + 0.0012 * f) * (1 + 0.09 * pulse(f, hit, 6));
  return (<Palco cam={[1104 - 20 * Math.sin(f * 0.04), 1360 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA_VERDE} />
    <Atleta f={f} time={PAL} x={860} y={2080} h={820} seed={3} num="7" gesto={f >= du ? 'up' : 'cintura'} expr={f >= pe ? 'preocupado' : f >= du ? 'sorriso' : 'neutro'} look={1} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={SAN} x={1380} y={2080} h={820} seed={8} num="9" flip gesto={f >= du ? 'cabeca' : 'cintura'} expr={f >= du ? 'preocupado' : 'bravo'} look={-1} pele="#e4b48c" cabelo="#3a2414" />
    {f < sa - 2 ? <TelaoTexto f={f} de={qz} linhas={[['2015', 240]]} y={740} />
      : f < du - 2 ? <TelaoTexto f={f} de={sa} linhas={[['x SANTOS', 170]]} y={760} />
        : f < pe - 2 ? <TelaoTexto f={f} de={du} linhas={[['DUDU: 2 GOLS', 140]]} y={770} />
          : <TelaoTexto f={f} de={pe} linhas={[['PÊNALTIS', 170]]} y={760} />}
  </Palco>);
};

const s5 = (f) => {
  const pr = wt(5, 'Prass') - 3, ba = wt(5, 'bateu') - 3, ex = wt(5, 'explodiu') - 3, tr = wt(5, 'tri') - 3, re = ba + 10;
  const z = lerp(1.05, 1.25, smooth(ramp(f, 0, ba))) * (1 + 0.12 * pulse(f, re, 10));
  const [gx] = golBoca(1560, 1660), cx = f >= ba ? lerp(1100, gx - 120, smooth(ramp(f, ba, re))) : 1100;
  return (<Palco cam={[cx, lerp(1500, 1380, smooth(ramp(f, ba, re))) + kick(f, re, 1.1) * 12, z, null, kick(f, re, 1.1) * 2]} luz="dusk">
    {lance(f, {tm: GOLEIRO_PAL, gk: SAN, num: '1', pele: '#e9c3a0', cabelo: '#2a2420', ba, re})}
    {f >= re && <Explosao f={f} x={cx} y={1000} de={re} r={200} />}
    {f < re - 2 ? <Placa nome="FERNANDO PRASS" cores={PAL.cores} x={1104} y={860} f={f} de={pr} size={88} rot={-2} />
      : f < tr - 2 ? <TextoPalco f={f} t="GOL!" x={cx} y={1000} de={re} size={170} rot={-4} />
        : <TextoPalco f={f} t="TRI!" x={cx} y={1000} de={tr} size={200} rot={3} />}
    <Confete f={f} x={1104} y={500} de={ex} n={100} larg={1400} seed="s5" />
  </Palco>);
};

const s6 = (f) => {
  const vi = wt(6, 'vinte') - 3, ab = wt(6, 'Abel') - 3, id = wt(6, 'ida') - 3, vo = wt(6, 'volta') - 3, te = wt(6, 'Tetra') - 3;
  const hit = Math.max(0, ...[vi, ab, id, vo, te].filter((x) => f >= x)), t = smooth(ramp(f, 0, 90));
  const z = lerp(0.98, 1.12, t) * (1 + 0.08 * pulse(f, hit, 6));
  return (<Palco cam={[lerp(1040, 1170, t), 1420 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="noite">
    <Estadio f={f} luz="noite" torcida={TORCIDA_VAZIA} pulo={0} />
    {[760, 1104].map((x, k) => <Atleta key={k} f={f} time={PAL} x={x} y={2060} h={800} seed={14 + k} num={['3', '8'][k]}
      gesto={f >= te ? 'up' : f >= id ? 'punho' : null} expr={f >= id ? 'sorriso' : 'neutro'} look={1} pele={['#c98d62', '#e4b48c'][k]} />)}
    <Atleta f={f} time={GRE} x={1460} y={2060} h={800} seed={17} num="10" flip gesto={f >= id ? 'cabeca' : 'cintura'} expr={f >= id ? 'preocupado' : 'bravo'} look={-1} pele="#f0d0b0" cabelo="#3a2414" />
    {f >= te - 2 && <Trofeu x={1104} y={1300} h={330} s={pop(f, te - 2)} />}
    {f < ab - 2 ? <TextoPalco f={f} t="2020" x={1104} y={820} de={vi} size={200} />
      : f < id - 2 ? <Placa nome="ABEL FERREIRA" cores={PAL.cores} x={1104} y={820} f={f} de={ab} size={88} rot={-2} />
        : f < vo - 2 ? <TextoPalco f={f} t="IDA: 1 x 0" x={1104} y={820} de={id} size={130} />
          : f < te - 2 ? <TextoPalco f={f} t="VOLTA: 2 x 0" x={1104} y={820} de={vo} size={120} rot={2} />
            : <TextoPalco f={f} t="TETRA!" x={1104} y={820} de={te} size={190} rot={-3} />}
    <Confete f={f} x={1104} y={500} de={te} n={70} larg={1300} seed="s6" />
  </Palco>);
};

const s7 = (f) => {
  const br = wt(7, 'Brasilia') - 3, gr = wt(7, 'Gremio') - 3, un = wt(7, 'unico') - 3;
  const hit = Math.max(0, ...[br, gr, un].filter((x) => f >= x));
  const z = lerp(1.2, 1.05, easeOut(ramp(f, 0, 30))) * (1 + 0.0012 * f) * (1 + 0.09 * pulse(f, hit, 6));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1360 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Telao f={f} luz="dia" torcida={['#2fa35c', '#1e6fbf', '#ffffff', '#0f5a30']} />
    <Atleta f={f} time={PAL} x={860} y={2080} h={820} seed={21} num="10" gesto={f >= un ? 'punho' : 'cintura'} expr={f >= gr ? 'desconfiado' : 'neutro'} look={1} pele="#e4b48c" />
    <Atleta f={f} time={GRE} x={1360} y={2080} h={820} seed={22} num="9" flip gesto={f >= un ? 'punho' : 'cintura'} expr="bravo" look={-1} pele="#8a5a3c" cabelo="#151010" />
    {f < gr - 2 ? <TelaoTexto f={f} de={br} linhas={[['BRASÍLIA', 190]]} y={760} />
      : f < un - 2 ? <TelaoTexto f={f} de={gr} linhas={[['x GRÊMIO', 180]]} y={760} />
        : <TelaoTexto f={f} de={un} linhas={[['JOGO ÚNICO', 160]]} y={760} />}
  </Palco>);
};

const s8 = (f) => {
  const fl = wt(8, 'Flaco') - 3, pe = wt(8, 'penalti') - 3, ar = wt(8, 'Arias') - 3, sg = wt(8, 'segundo') - 3;
  const doArias = f >= ar - 2, ba = doArias ? sg - 8 : pe, re = doArias ? sg : pe + 9;
  const g = doArias ? f - (ar - 2) : f;
  const z = lerp(1.05, 1.22, smooth(ramp(f, doArias ? ar : 0, ba))) * (1 + 0.12 * pulse(f, re, 10));
  const [gx] = golBoca(1560, 1660), cx = f >= ba ? lerp(1100, gx - 120, smooth(ramp(f, ba, re))) : 1100;
  return (<Palco cam={[cx, lerp(1500, 1390, smooth(ramp(f, ba, re))) + kick(f, re, 1.1) * 12, z * (1 + 0.001 * g), null, kick(f, re, 1.1) * 2]} luz={doArias ? 'noite' : 'dusk'}>
    {doArias
      ? lance(f, {tm: PAL, gk: GRE, num: '11', pele: '#8a5a3c', cabelo: '#151010', ba, re, sx: 980, H: 860})
      : lance(f, {tm: PAL, gk: GRE, num: '42', pele: '#e4b48c', cabelo: '#2a2420', ba, re})}
    {f >= re && <Explosao f={f} x={cx} y={1000} de={re} r={200} />}
    {f < (doArias ? sg - 2 : pe - 2) ? <Placa nome={doArias ? 'ARIAS' : 'FLACO LÓPEZ'} cores={PAL.cores} x={1104} y={860} f={f} de={doArias ? ar : fl} size={96} rot={doArias ? 2 : -2} />
      : <TextoPalco f={f} t={doArias ? '2 x 0' : 'GOL!'} x={cx} y={1000} de={re} size={170} rot={-4} />}
    <Confete f={f} x={1104} y={500} de={re + 2} n={80} larg={1400} seed={doArias ? 's8b' : 's8'} />
  </Palco>);
};

const s9 = (f) => {
  const de = wt(9, 'descontou') - 3, ap = wt(9, 'apito') - 3, um = wt(9, 'um') - 3;
  if (f < um - 2) return (<Palco cam={[1104, 1360 + kick(f, ap) * 8, 1.08 * (1 + 0.0015 * f) * (1 + 0.08 * pulse(f, ap, 8)), null, kick(f, ap)]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA_VERDE} />
    <Atleta f={f} time={GRE} x={860} y={2080} h={820} seed={23} num="5" gesto={f >= ap ? 'cabeca' : 'punho'} expr={f >= ap ? 'preocupado' : 'bravo'} look={1} pele="#f0d0b0" cabelo="#3a2414" />
    <Atleta f={f} time={PAL} x={1360} y={2080} h={820} seed={8} num="10" flip gesto={f >= ap ? 'up' : 'cintura'} expr={f >= ap ? 'sorriso' : 'preocupado'} look={-1} pele="#e4b48c" />
    {f < ap - 2 ? <TelaoTexto f={f} de={de} linhas={[['PAL 2 x 1 GRE', 140]]} y={760} /> : <TelaoTexto f={f} de={ap} linhas={[['FIM DE JOGO', 150]]} y={760} />}
  </Palco>);
  const g = f - um, z = lerp(1.6, 1.25, easeOut(ramp(g, 0, 16))) * (1 + 0.0012 * g);
  return (<>
    <Palco cam={[1104, 1300 + kick(f, um) * 10, z, z * 0.8, kick(f, um)]} luz="noite_fab">
      <Rua luz="noite" f={f} scroll={f * 5} />
      <Bandeira f={f} x={300} y={880} cores={[VERDE, '#ffffff', VERDE]} seed={3} />
      <Bandeira f={f} x={1700} y={920} cores={[VERDE, '#ffffff', VERDE]} seed={4} s={0.9} />
      <FogosLoop f={g} lista={[[360, 360, '#ffd640'], [720, 460, '#9ff0b8'], [1080, 360, '#ffffff'], [1440, 460, '#ffd640'], [1800, 360, '#9ff0b8']]} />
      {torcidaRua(f, 2)}
      <Pessoa f={f} x={980} y={1840 - Math.abs(Math.sin(f * 0.33)) * 50} h={ADU} seed={3} {...AVO} expr="sorriso" look={0.5} gesto="comemora" boca={0.75} />
      <Pessoa f={f} x={1260} y={1860 - Math.abs(Math.sin(f * 0.33 + 1)) * 70} h={KID} seed={2} {...NETO} expr="sorriso" look={-0.5} gesto="comemora" boca={0.75} />
      <Confete f={f} x={1104} y={600} de={um} n={100} larg={1500} seed="s9" />
    </Palco>
    <Texto f={f} linhas={['*2 x 1*']} y={250} size={140} de={um} />
  </>);
};

const s10 = (f) => {
  const qu = wt(10, 'quinto') - 3, co = wt(10, 'coroa') - 3, lift = smooth(ramp(f, 0, 30));
  const hit = Math.max(0, ...[qu, qu + 22, co].filter((x) => f >= x));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.04), 1330 + kick(f, hit) * 8, 1.08 * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, hit, 6)), null, kick(f, hit) * 0.8]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={TORCIDA_VERDE} pulo={2} />
    <FogosLoop f={f} lista={[[730, 450, '#ffd640'], [1100, 530, '#ffffff'], [1470, 450, '#9ff0b8']]} r={200} />
    {f < co ? <Trofeu x={1104} y={lerp(1500, 1180, lift) + 10 * Math.sin(f * 0.2)} h={460} />
      : [[760, -6, 330], [1104, 0, 420], [1448, 6, 330]].map(([x, r, h], i) => <Trofeu key={i} x={x} y={1240 + (i === 1 ? -40 : 0)} h={h} rot={r} s={pop(f, co + i * 4)} />)}
    {[840, 1104, 1370].map((x, k) => <Atleta key={k} f={f} time={PAL} x={x} y={2070 - Math.abs(Math.sin(f * 0.3 + k)) * 30} h={820} seed={20 + k}
      num={['5', '10', '7'][k]} flip={k === 2} gesto="up" expr="sorriso" look={[1, 0, -1][k]} pele={['#8a5a3c', '#e4b48c', '#c98d62'][k]} cabelo="#151010" />)}
    {f < co && [0, 1, 2, 3, 4].map((i) => <Estrela key={i} x={1104 + (i - 2) * 160} y={880} r={60} s={pop(f, qu + i * 4)} />)}
    {f >= co ? <TextoPalco f={f} t="TRÍPLICE COROA" x={1104} y={740} de={co} size={100} /> : f >= qu + 22 ? <TextoPalco f={f} t="PENTA" x={1104} y={740} de={qu + 22} size={170} rot={3} /> : null}
    <Confete f={f % 90} x={1104} y={400} de={0} n={70} larg={1300} seed="s10" />
  </Palco>);
};

const s11 = (f) => {
  const pa = wt(11, 'Parabens') - 3, pc = wt(11, 'Pentacampeao') - 3;
  if (f < pc) return (<>
    <Palco cam={[900, 1150, camClose(f, 1.15, 1.0, 0)]} luz="noite_fab" desfoque={14}><Sala luz="noite" f={f} />{tvLuz(f, 0.6)}</Palco>
    <Close f={f} {...AVO} expr={f >= pa ? 'sorriso' : 'preocupado'} lagrima={(f / 30) % 1} s={0.9} boca={boca(11, f, 'Parabens', 'Brasil')} />
  </>);
  const g = f - pc;
  return (<>
    <Palco cam={[1104, 1100 + kick(f, pc) * 10, lerp(1.7, 1.35, easeOut(ramp(g, 0, 14))) * (1 + 0.0012 * g), 1.1, kick(f, pc)]} luz="vivo">
      <Sala luz="noite" f={f} />
      {sofa(f, 'sorriso', 'sorriso', 'comemora', 'comemora', boca(11, f, 'Parabens', 'Brasil'), 0.75, 0.25, -0.25)}
      <FogosLoop f={g} lista={[[520, 560, '#ffd640'], [900, 600, '#9ff0b8'], [1300, 560, '#ffd640'], [1680, 600, '#9ff0b8']]} r={160} periodo={34} />
      <Confete f={g} x={1104} y={500} de={0} n={110} larg={1500} seed="s11" />
    </Palco>
    <Moral f={f} de={pc} linhas={['PARABÉNS,', '*PALMEIRAS*!', 'PENTA DA', '*COPA DO BRASIL*']} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11];
