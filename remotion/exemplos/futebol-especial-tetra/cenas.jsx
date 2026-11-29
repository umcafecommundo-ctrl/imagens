// TESTE Remotion: Especial Tetra (28/11/2026) refeito no kit novo. Cenas = funções (f) => JSX; f = quadro local da cena.
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, Selo, Moral, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Gol, golBoca, Goleiro, Coletiva, Mesa,
  Sala, SofaFrente, Cozinha, MesaFrente, Rua, Trofeu, Estrela, Confete, Fogos, FogosLoop, Bandeira, Brilho, Bola, BolaVoo, LinhasVel, Explosao, Foco,
  wt, boca, time, raioBola, lerp, ramp, smooth, easeOut, pop, pulse, kick, mola, INK, ADU, KID, GENTE, camClose} from '../kit';

const VERDE = '#1b6b3a', VERDE2 = '#2f8f52';
const PAL = time('PALMEIRAS'), EST = time('ESTUDIANTES');
const AVO = {pele: '#e9c3a0', cabelo: '#e8e6e0', penteado: 'careca', roupa: VERDE, calca: '#4a4a55', velho: true, oculos: true};
const AVO_JOVEM = {pele: '#e9c3a0', cabelo: '#4a3a2c', penteado: 'curto', roupa: VERDE, calca: '#3e4a6b', oculos: true, barba: true};
const NETO = {pele: '#e8bd96', cabelo: '#3a2414', penteado: 'curto', roupa: VERDE2, calca: '#3e6fb8'};
const BISA = {pele: '#e4b48c', cabelo: '#2e2420', penteado: 'curto', roupa: '#f1ece0', calca: '#5a4a3a', barba: true};
const AVO_MENINO = {pele: '#e9c3a0', cabelo: '#4a3a2c', penteado: 'curto', roupa: VERDE, calca: '#6a5a4a'};
const ABEL = {pele: '#e4b48c', cabelo: '#2a2420', penteado: 'curto', roupa: '#1e2530', calca: '#1e2530', barba: true};
const TORC = GENTE.map((g, i) => ({...g, roupa: [VERDE, '#ffffff', VERDE2, VERDE, '#ffffff'][i]}));
const TORCIDA_VERDE = ['#2fa35c', '#ffffff', '#0f5a30'];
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

const SalaTrofeus = () => (<g>
  <rect x={0} y={0} width={2208} height={1560} fill="#1f5c3a" />
  {Array.from({length: 23}, (_, i) => <rect key={i} x={i * 100} y={0} width={46} height={1560} fill="#1a5233" />)}
  {[700, 1100].map((y) => <g key={y}><rect x={360} y={y} width={1490} height={44} fill="#a8723f" stroke={INK} strokeWidth={8} />
    {[420, 1790].map((x) => <rect key={x} x={x - 14} y={y + 44} width={28} height={70} fill="#7e5430" />)}</g>)}
  {[650, 1104, 1560].map((x) => <polygon key={x} points={`${x - 40},150 ${x + 40},150 ${x + 260},1150 ${x - 260},1150`} fill="#fff0b4" opacity={0.12} />)}
  <rect x={0} y={1560} width={2208} height={648} fill="#b98a58" /><line x1={0} y1={1560} x2={2208} y2={1560} stroke={INK} strokeWidth={9} />
</g>);
const COPAS = [654, 954, 1254, 1554];
const OUTRAS = [[754, 'Mercosul'], [1104, 'Recopa'], [1454, 'Supercopa']];

// ---------------------------------------------------------------- cenas
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1150, 1.0]} luz="noite_fab" desfoque={14}><Sala luz="noite" f={f} />{tvLuz(f)}</Palco>
    <Close f={f} {...AVO} expr="sorriso" lagrima={(f / 30) % 1} s={0.95} />
    <Texto f={f} linhas={['PALMEIRAS É', '*TETRA* DA AMÉRICA']} y={200} size={118} stagger={0} />
    <Selo f={f} t="ESPECIAL" y={520} size={60} cor="#16603a" rot={-3} />
  </>);
  const g = f - CAPA, ch = wt(0, 'chorou') - 3, ab = f >= ch;
  const k = smooth(ramp(f, ch - 6, ch + 20));
  return (<Palco cam={[lerp(1104, 1090, k), lerp(1080, 1010, k), lerp(1.22, 1.45, k) * (1 + 0.0012 * g)]} luz="noite_fab">
    <Sala luz="noite" f={f} />
    {sofa(f, 'sorriso', 'sorriso', ab ? 'abraco' : 'comemora', ab ? 'abraco' : 'comemora')}
    <Confete f={f} x={1104} y={700} de={CAPA} n={70} larg={1300} seed="s0" />
    {tvLuz(f)}
  </Palco>);
};

const s1 = (f) => {
  const [mo, li, pa, es] = ['Montevideu', 'Libertadores', 'Palmeiras', 'Estudiantes'].map((w) => wt(1, w) - 3);
  const z = lerp(1.0, 1.4, smooth(ramp(f, 0, li + 10))) * (1 + 0.08 * pulse(f, pa, 8));
  return (<Palco cam={[1104, lerp(1180, 1110, smooth(ramp(f, 0, li))) + kick(f, es) * 10, z, null, kick(f, es)]} luz="noite_fab">
    <rect x={0} y={0} width={2208} height={2208} fill="#5a5f8f" />
    <rect x={0} y={1800} width={2208} height={408} fill="#8a5a3c" /><line x1={0} y1={1800} x2={2208} y2={1800} stroke={INK} strokeWidth={9} />
    <rect x={524} y={560} width={1160} height={1100} rx={40} fill="#1a1a22" stroke={INK} strokeWidth={12} />
    <svg x={564} y={600} width={1080} height={1020} viewBox="560 1000 1088 1028" preserveAspectRatio="xMidYMid slice">
      <Estadio f={f} luz="noite" torcida={TORCIDA_VERDE} />
      <FogosLoop f={f} lista={[[800, 1150, '#ffd640'], [1400, 1100, '#ffffff']]} r={160} />
      <Atleta f={f} time={PAL} x={930} y={1990} h={820} seed={5} num="10" look={1} gesto={f >= pa ? 'punho' : 'cintura'} pele="#c98d62" />
      <Atleta f={f} time={EST} x={1290} y={1990} h={820} seed={6} num="5" flip look={1} gesto="cintura" pele="#e4b48c" cabelo="#3a2414" expr={f >= es ? 'desconfiado' : 'bravo'} />
      <Bola x={1110} y={1990 - raioBola(820)} r={raioBola(820)} f={0} />
    </svg>
    <rect x={1060} y={1660} width={88} height={140} fill="#2a2a32" stroke={INK} strokeWidth={8} />
    {f < li - 2 ? <TextoPalco f={f} t="MONTEVIDÉU" x={1104} y={760} de={mo} size={110} />
      : f < pa - 2 ? <TextoPalco f={f} t="FINAL" x={1104} y={760} de={li} size={150} rot={3} />
        : f < es - 2 ? <Placa nome="PALMEIRAS" cores={PAL.cores} x={1104} y={760} f={f} de={pa} size={92} rot={-3} />
          : <Placa nome="x ESTUDIANTES" cores={EST.cores} x={1104} y={760} f={f} de={es} size={86} rot={3} />}
  </Palco>);
};

const s2 = (f) => {
  const hi = wt(2, 'historia') - 3, na = wt(2, 'nascer') - 3, t = smooth(ramp(f, 0, 70));
  return (<>
    <Palco cam={[lerp(1300, 1060, t), lerp(1000, 1060, t), lerp(1.6, 1.4, t) * (1 + 0.0012 * f)]} luz={f >= na ? 'sepia' : 'tarde'}>
      <Sala luz="tarde" f={f} />
      <Trofeu x={1150} y={650} h={150} /><Trofeu x={1490} y={690} h={110} />
      {sofa(f, f < hi ? 'sorriso' : 'neutro', f >= hi ? 'curioso' : 'neutro', f >= hi ? 'ombros' : 'aponta', null, f > 10 ? boca(2, f) : 0, 0, f < hi ? 0.5 : -0.25, -0.75)}
    </Palco>
    {f < 70 && <Selo f={f} t="ANTES DO JOGO" y={330} size={62} cor="#16603a" />}
  </>);
};

const s3 = (f) => {
  const ho = wt(3, 'Hoje') - 3, se = wt(3, 'sete') - 4, t = smooth(ramp(f, 0, ho));
  const z = lerp(1.25, 1.38, t) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, se, 8));
  const viva = 50 < f % 120 && f % 120 < 80;
  return (<>
    <Palco cam={[1104, lerp(1150, 1120, t) + kick(f, se) * 10, z, null, kick(f, se)]} luz={f < ho ? 'sepia' : 'vivo'}>
      <Cozinha luz="tarde" f={f} />
      <Pessoa f={f} x={880} y={1300 + 0.28 * ADU} h={ADU} seed={8} {...BISA} expr={viva ? 'sorriso' : 'curioso'} look={0.5} gesto={viva ? 'comemora' : 'maos_peito'} sombra={false} />
      <Pessoa f={f} x={1340} y={1300 + 0.28 * KID} h={KID} seed={9} {...AVO_MENINO} expr={f < 40 ? 'curioso' : 'sorriso'} look={-0.5} gesto={viva ? 'comemora' : null} sombra={false} />
      <MesaFrente />
      <Radio f={f} x={1104} y={1305} w={380} />
      <Confete f={f} x={1104} y={500} de={se} n={70} larg={1200} seed="s3" />
    </Palco>
    {f < ho ? <Selo f={f} t="NO RÁDIO" y={330} de={10} size={62} cor="#8c5a28" /> : f >= se ? <Texto f={f} linhas={['*27* PAULISTAS']} y={280} size={130} de={se} /> : null}
  </>);
};

const BR_ANOS = ['1960', '1993', '2016'];
const s4 = (f) => {
  const br = wt(4, 'Brasileiro') - 3, dz = wt(4, 'doze') - 4, nv = [0, 1, 2].map((k) => wt(4, 'novo', k) - 3);
  const hit = Math.max(0, ...[...nv, dz].filter((x) => f >= x));
  const z = lerp(1.15, 1.03, easeOut(ramp(f, 0, 30))) * (1 + 0.0012 * f) * (1 + 0.09 * pulse(f, hit, 6));
  const k = nv.filter((x) => f >= x - 2).length - 1;
  return (<Palco cam={[1104 - 20 * Math.sin(f * 0.04), 1360 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA_VERDE} />
    <Atleta f={f} time={PAL} x={860} y={2080} h={820} seed={3} num="9" gesto={f >= nv[0] ? 'up' : 'cintura'} expr="sorriso" look={1} pele="#8a5a3c" />
    <Atleta f={f} time={PAL} x={1380} y={2080} h={820} seed={8} num="7" flip gesto={f >= nv[1] ? 'punho' : 'cintura'} expr="sorriso" look={-1} pele="#e4b48c" cabelo="#3a2414" />
    {f < nv[0] - 2 ? <TelaoTexto f={f} de={br} linhas={[['BRASILEIRO', 150]]} y={760} />
      : f < dz - 2 ? <TelaoTexto f={f} de={nv[k]} linhas={[[BR_ANOS[k], 230]]} y={740} />
        : <TelaoTexto f={f} de={dz} linhas={[['12 BRASILEIROS', 130]]} y={770} />}
    <Confete f={f} x={1104} y={400} de={dz} n={90} larg={1300} seed="s4" />
  </Palco>);
};

const s5 = (f) => {
  const qu = wt(5, 'Quatro') - 3, tops = OUTRAS.map(([, w]) => wt(5, w) - 3);
  const hit = Math.max(0, ...[qu, ...tops].filter((x) => f >= x)), t = smooth(ramp(f, 0, 200));
  const ko = tops.filter((x) => f >= x - 2).length - 1;
  return (<>
    <Palco cam={[1104, lerp(1250, 1050, t) + kick(f, hit) * 8, 1.22 * (1 + 0.0008 * f) * (1 + 0.07 * pulse(f, hit, 6)), 1.0, kick(f, hit) * 0.6]} luz="vivo">
      <SalaTrofeus />
      {COPAS.map((x, i) => f >= qu + i * 4 && <Trofeu key={x} x={x} y={950} h={300} s={pop(f, qu + i * 4)} />)}
      {OUTRAS.map(([x], i) => f >= tops[i] && <Trofeu key={x} x={x} y={550} h={300} s={pop(f, tops[i])} />)}
      {[...COPAS.map((x, i) => [x, 950, qu + i * 4]), ...OUTRAS.map(([x], i) => [x, 550, tops[i]])].map(([x, y, t0], i) => f >= t0 && f < t0 + 30 && <Brilho key={i} x={x + 60} y={y - 100} r={44 * Math.sin((Math.PI * (f - t0)) / 30)} />)}
      <Pessoa f={f} x={860} y={1980} h={880} seed={3} {...AVO} expr="sorriso" look={0.5} gesto={f >= qu ? 'aponta' : 'maos_peito'} />
      <Pessoa f={f} x={1380} y={1985} h={640} seed={2} {...NETO} expr={f >= qu + 10 && f < qu + 40 ? 'choque' : f >= qu + 40 ? 'sorriso' : 'curioso'} look={-0.5} gesto={f >= tops[2] ? 'comemora' : null} />
    </Palco>
    {ko >= 0 ? <Selo key={ko} f={f} t={OUTRAS[ko][1].toUpperCase()} y={300} de={tops[ko]} size={76} cor="#16603a" rot={[-3, 3, -3][ko]} />
      : f >= qu ? <Selo f={f} t="4 COPAS DO BRASIL" y={300} de={qu} size={70} cor="#16603a" /> : null}
  </>);
};

const s6 = (f) => {
  const pr = wt(6, 'primeira') - 3, nv = wt(6, 'noventa') - 3, festa = f >= pr;
  const z = (festa ? lerp(1.45, 1.25, easeOut(ramp(f, pr, pr + 12))) : 1.45) * (1 + 0.0012 * f);
  return (<>
    <Palco cam={[1104, 1250 + kick(f, pr) * 10, z, z * 0.8, kick(f, pr)]} luz="tarde">
      <Rua luz="noite" f={f} scroll={f * (festa ? 6 : 2)} />
      {festa && <>
        <Bandeira f={f} x={420} y={900} cores={[VERDE, '#ffffff', VERDE]} seed={1} />
        <Bandeira f={f} x={1650} y={960} cores={[VERDE, '#ffffff', VERDE]} seed={2} s={0.9} />
        <FogosLoop f={f - pr} lista={[[500, 380, '#ffd640'], [880, 470, '#ffffff'], [1260, 380, '#9ff0b8'], [1640, 470, '#ffd640']]} />
        {torcidaRua(f, 1)}
        <Pessoa f={f} x={1104} y={1850 - Math.abs(Math.sin(f * 0.33)) * 70} h={960} seed={4} {...AVO_JOVEM} expr="sorriso" gesto="comemora" boca={0.75} />
        <Confete f={f} x={1104} y={600} de={nv} n={80} larg={1400} seed="s6" />
      </>}
      {!festa && <Pessoa f={f} x={1104} y={1830} h={960} seed={4} {...AVO_JOVEM} expr="preocupado" look={f < 40 ? -0.5 : 0.5} walk={0.6} />}
    </Palco>
    {f >= nv ? <Texto f={f} linhas={['*1999*']} y={300} size={190} de={nv} /> : !festa ? <Selo f={f} t="A AMÉRICA DEMOROU" y={330} de={4} size={60} cor="#4d79b3" /> : null}
  </>);
};

const s7 = (f) => {
  const ab = wt(7, 'Abel') - 3, du = wt(7, 'duas') - 3, v1 = wt(7, 'vinte') - 3, v2 = wt(7, 'vinte', 1) - 3;
  const hit = Math.max(0, ...[ab, du, v1, v2].filter((x) => f >= x));
  const z = lerp(1.18, 1.05, easeOut(ramp(f, 0, 30))) * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, hit, 6));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1340 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={[VERDE, '#ffffff']} />
    <Pessoa f={f} x={1104} y={1800} h={900} seed={11} {...ABEL} expr={f >= du ? 'sorriso' : 'neutro'} look={f < du ? 0 : 0.5} gesto={f >= v2 + 10 ? 'comemora' : f >= du ? 'acena' : null} sombra={false} />
    <Mesa y={1700} />
    {f >= v1 - 2 && <Trofeu x={700} y={1500} h={330} rot={-6} s={pop(f, v1 - 2)} />}
    {f >= v2 - 2 && <Trofeu x={1508} y={1500} h={330} rot={6} s={pop(f, v2 - 2)} />}
    {f < du - 2 ? <Placa nome="ABEL FERREIRA" cores={PAL.cores} x={1104} y={820} f={f} de={ab} size={88} rot={-2} />
      : f < v1 - 2 ? <TextoPalco f={f} t="+2" x={1104} y={820} de={du} size={190} />
        : f < v2 - 2 ? <TextoPalco f={f} t="2020" x={1104} y={820} de={v1} size={200} />
          : <TextoPalco f={f} t="2021" x={1104} y={820} de={v2} size={200} rot={3} />}
    <Confete f={f} x={1104} y={500} de={v2} n={60} larg={1200} seed="s7" />
  </Palco>);
};

const s8 = (f) => {
  const es = wt(8, 'estadio') - 3, ce = wt(8, 'Centenario') - 4, t = smooth(ramp(f, 0, ce + 20));
  return (<Palco cam={[lerp(1040, 1170, t), lerp(1250, 1400, t) + kick(f, ce) * 8, lerp(1.0, 1.15, t) * (1 + 0.1 * pulse(f, ce, 8)), null, kick(f, ce) * 0.7]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={TORCIDA_VERDE} />
    {[780, 1104, 1420].map((x, k) => <Atleta key={k} f={f} time={PAL} x={x} y={2060} h={760} seed={12 + k} num={['3', '8', '11'][k]} flip={k === 2}
      gesto={f >= ce ? 'up' : null} run={f < es ? true : null} expr={f >= ce ? 'sorriso' : 'neutro'} look={[1, 0, -1][k]} pele={['#c98d62', '#e4b48c', '#8a5a3c'][k]} />)}
    <Trofeu x={1104} y={1250} h={420} />
    {f < ce - 2 ? <TextoPalco f={f} t="2021" x={1104} y={820} de={0} size={200} /> : <TextoPalco f={f} t="CENTENÁRIO" x={1104} y={820} de={ce} size={130} rot={3} />}
    <Confete f={f} x={1104} y={500} de={ce} n={70} larg={1300} seed="s8" />
  </Palco>);
};

const SOSA_X = 1120;
const s9 = (f) => {
  const sg = wt(9, 'segundo') - 3, so = wt(9, 'Sosa') - 3, H = 860, rb = raioBola(H);
  const sx = lerp(1300, SOSA_X, easeOut(ramp(f, 0, so)));
  return (<Palco cam={[lerp(1040, 1140, smooth(f / 90)), 1440 + kick(f, so) * 10, 1.06 * (1 + 0.0015 * f) * (1 + 0.08 * pulse(f, so, 8)), null, kick(f, so) * 0.6]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA_VERDE} />
    <Gol x={1560} base={1660} />
    <Goleiro f={f} time={EST} x={1540} base={1660} gesto="cintura" expr="preocupado" />
    <Atleta f={f} time={PAL} x={740} y={1960} h={700} seed={4} num="11" gesto={f < so ? 'up' : 'aponta'} look={1} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={EST} x={1480} y={2000} h={820} seed={9} num="4" flip look={-1} run expr="preocupado" pele="#f0d0b0" cabelo="#3a2414" />
    <LinhasVel f={f} x={sx} y={2010} h={H} dir={1} />
    <Atleta f={f} time={PAL} x={sx} y={2010} h={H} seed={9} num="7" flip run expr="bravo" look={-1} pele="#8a5a3c" cabelo="#151010" />
    {f < so - 24 ? <Bola x={800} y={1960 - 700 - 40 - 20 * Math.sin(f * 0.3)} r={raioBola(700)} f={f} />
      : f < so ? <BolaVoo f={f} de={so - 24} duracao={24} x0={800} y0={1220} x1={sx - H * 0.13 - 30} y1={2010 - rb} r0={raioBola(700)} r1={rb} arco={260} />
        : <Bola x={sx - H * 0.13 - 30} y={2010 - rb} r={rb} f={f} />}
    <Foco x={sx} y={1600} r={520} k={0.6 * ramp(f, so, so + 8)} />
    {f < so - 2 ? <TextoPalco f={f} t="2º TEMPO" x={1104} y={860} de={sg} size={150} rot={-2} /> : <Placa nome="RAMÓN SOSA" cores={PAL.cores} x={1104} y={860} f={f} de={so} size={100} rot={2} />}
  </Palco>);
};

const s10 = (f) => {
  const ba = wt(10, 'bateu') - 3, re = wt(10, 'rede') - 2, H = 880, rb = raioBola(H), d = Math.max(9, re - ba);
  const [gx, gy] = golBoca(1560, 1660), bx0 = SOSA_X - H * 0.13 - 30, by0 = 2010 - rb;
  const z = lerp(1.05, 1.25, smooth(ramp(f, 0, ba))) * (1 + 0.12 * pulse(f, re, 10));
  const cx = f >= ba ? lerp(1100, gx - 120, smooth(ramp(f, ba, re))) : 1100;
  return (<Palco cam={[cx, lerp(1500, 1380, smooth(ramp(f, ba, re))) + kick(f, re, 1.1) * 12, z, null, kick(f, re, 1.1) * 2]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA_VERDE} pulo={f >= re ? 2 : 1} />
    <Gol x={1560} base={1660} estufa={ramp(f, re, re + 6)} />
    <Goleiro f={f} time={EST} x={1540} base={1660} gesto={f >= ba + 4 ? 'up' : 'cintura'} expr={f >= re ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={PAL} x={SOSA_X} y={2010} h={H} seed={9} num="7" flip chute={pulse(f, ba - 3, 5)} gesto={f >= re + 6 ? 'up' : null}
      expr={f >= re + 4 ? 'sorriso' : 'bravo'} look={-1} pele="#8a5a3c" cabelo="#151010" />
    {f < ba ? <Bola x={bx0} y={by0} r={rb} f={f} /> : f < re + 30 ? <BolaVoo f={f} de={ba} duracao={d} x0={bx0} y0={by0} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={90} /> : null}
    {f >= re && <><Explosao f={f} x={cx} y={1000} de={re} r={200} /><TextoPalco f={f} t="GOL!" x={cx} y={1000} de={re} size={170} rot={-4} /></>}
    <Confete f={f} x={1104} y={500} de={re + 2} n={90} larg={1400} seed="s10" />
  </Palco>);
};

const s11 = (f) => {
  const ap = wt(11, 'apito') - 3, ru = wt(11, 'rua') - 3, ve = wt(11, 'verde') - 4;
  if (f < ru) return (<Palco cam={[1104, 1360 + kick(f, ap) * 8, 1.08 * (1 + 0.0015 * f) * (1 + 0.08 * pulse(f, ap, 8)), null, kick(f, ap)]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA_VERDE} />
    <Atleta f={f} time={PAL} x={860} y={2080} h={820} seed={3} num="7" gesto={f >= ap ? 'up' : 'punho'} expr="sorriso" look={1} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={PAL} x={1360} y={2080} h={820} seed={8} num="10" flip gesto={f >= ap ? 'up' : 'cintura'} expr={f >= ap ? 'sorriso' : 'bravo'} look={-1} pele="#e4b48c" />
    {f < ap - 2 ? <TelaoTexto f={f} de={0} linhas={[['1 x 0', 240]]} y={720} /> : <TelaoTexto f={f} de={ap} linhas={[['FIM DE JOGO', 150]]} y={760} />}
  </Palco>);
  const g = f - ru, z = lerp(1.6, 1.25, easeOut(ramp(g, 0, 16))) * (1 + 0.0012 * g);
  return (<>
    <Palco cam={[1104, 1300 + kick(f, ru) * 10, z, z * 0.8, kick(f, ru)]} luz="noite_fab">
      <Rua luz="noite" f={f} scroll={f * 5} />
      <Bandeira f={f} x={300} y={880} cores={[VERDE, '#ffffff', VERDE]} seed={3} />
      <Bandeira f={f} x={1700} y={920} cores={[VERDE, '#ffffff', VERDE]} seed={4} s={0.9} />
      <FogosLoop f={g} lista={[[360, 360, '#ffd640'], [720, 460, '#9ff0b8'], [1080, 360, '#ffffff'], [1440, 460, '#ffd640'], [1800, 360, '#9ff0b8']]} />
      {torcidaRua(f, 2)}
      <Pessoa f={f} x={980} y={1840 - Math.abs(Math.sin(f * 0.33)) * 50} h={ADU} seed={3} {...AVO} expr="sorriso" look={0.5} gesto="comemora" boca={0.75} />
      <Pessoa f={f} x={1260} y={1860 - Math.abs(Math.sin(f * 0.33 + 1)) * 70} h={KID} seed={2} {...NETO} expr="sorriso" look={-0.5} gesto="comemora" boca={0.75} />
      <Confete f={f} x={1104} y={600} de={ve} n={100} larg={1500} seed="s11" />
    </Palco>
    {f >= ve && <Texto f={f} linhas={['A RUA FICOU', '*VERDE*']} y={280} size={120} de={ve} />}
  </>);
};

const s12 = (f) => {
  const qu = wt(12, 'quarta') - 3, ne = wt(12, 'Nenhum') - 3, lift = smooth(ramp(f, 0, 30));
  const hit = Math.max(0, ...[qu, qu + 22, ne].filter((x) => f >= x));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.04), 1330 + kick(f, hit) * 8, 1.08 * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, hit, 6)), null, kick(f, hit) * 0.8]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={TORCIDA_VERDE} pulo={2} />
    <FogosLoop f={f} lista={[[730, 450, '#ffd640'], [1100, 530, '#ffffff'], [1470, 450, '#9ff0b8']]} r={200} />
    <Trofeu x={1104} y={lerp(1500, 1180, lift) + 10 * Math.sin(f * 0.2)} h={460} />
    {[840, 1104, 1370].map((x, k) => <Atleta key={k} f={f} time={PAL} x={x} y={2070 - Math.abs(Math.sin(f * 0.3 + k)) * 30} h={820} seed={20 + k}
      num={['5', '10', '7'][k]} flip={k === 2} gesto="up" expr="sorriso" look={[1, 0, -1][k]} pele={['#8a5a3c', '#e4b48c', '#c98d62'][k]} cabelo="#151010" />)}
    {[0, 1, 2, 3].map((i) => <Estrela key={i} x={1104 + (i - 1.5) * 170} y={880} r={64} s={pop(f, qu + i * 5)} />)}
    {f >= ne ? <TextoPalco f={f} t="NINGUÉM TEM MAIS" x={1104} y={740} de={ne} size={72} /> : f >= qu + 22 ? <TextoPalco f={f} t="TETRA" x={1104} y={740} de={qu + 22} size={170} rot={3} /> : null}
    <Confete f={f % 90} x={1104} y={400} de={0} n={70} larg={1300} seed="s12" />
  </Palco>);
};

const s13 = (f) => {
  const vo = wt(13, 'vo') - 6;
  if (f < vo) return (<Palco cam={[1150, 1080, lerp(1.4, 1.65, smooth(ramp(f, 0, vo))) * (1 + 0.001 * f)]} luz="noite_fab">
    <Sala luz="noite" f={f} />{sofa(f, 'sorriso', 'curioso', 'maos_peito', 'ombros', 0, 0, 0.5, -0.75)}{tvLuz(f, 0.6)}
  </Palco>);
  return (<>
    <Palco cam={[1290, 1150, camClose(f, 1.15, 1.0, vo)]} luz="noite_fab" desfoque={14}><Sala luz="noite" f={f} />{sofa(f, 'sorriso', 'curioso', 'maos_peito', 'ombros')}</Palco>
    <Close f={f} {...NETO} expr="curioso" look={-0.5} s={0.9} boca={boca(13, f, 'vo', 'quinta')} />
    <Selo f={f} t="VAI TER A 5ª?" y={330} de={vo} size={74} cor="#16603a" />
  </>);
};

const s14 = (f) => {
  const te = wt(14, 'Tetracampeao') - 3;
  if (f < te) return (<>
    <Palco cam={[900, 1150, 1.0]} luz="noite_fab" desfoque={14}><Sala luz="noite" f={f} />{tvLuz(f, 0.6)}</Palco>
    <Close f={f} {...AVO} expr={f >= wt(14, 'Parabens') - 3 ? 'sorriso' : 'preocupado'} lagrima={(f / 30) % 1} s={0.9} boca={boca(14, f, 'Parabens', 'America')} />
  </>);
  const g = f - te;
  return (<>
    <Palco cam={[1104, 1100 + kick(f, te) * 10, lerp(1.7, 1.35, easeOut(ramp(g, 0, 14))) * (1 + 0.0012 * g), 1.1, kick(f, te)]} luz="vivo">
      <Sala luz="noite" f={f} />
      {sofa(f, 'sorriso', 'sorriso', 'comemora', 'comemora', boca(14, f, 'Parabens', 'America'), 0.75, 0.25, -0.25)}
      <FogosLoop f={g} lista={[[520, 560, '#ffd640'], [900, 600, '#9ff0b8'], [1300, 560, '#ffd640'], [1680, 600, '#9ff0b8']]} r={160} periodo={34} />
      <Confete f={g} x={1104} y={500} de={0} n={110} larg={1500} seed="s14" />
    </Palco>
    <Moral f={f} de={te} linhas={['PARABÉNS,', '*PALMEIRAS*!', 'TETRA DA', '*AMÉRICA*']} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14];
