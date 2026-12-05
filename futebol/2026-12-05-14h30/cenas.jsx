// RAIO-X EP. 12 (só registro interno) — Final da Copa do Brasil: desfalques do Palmeiras (05/12/2026 14h30, extra só no Instagram).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta,
  Vestiario, Trofeu, Foco, wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const GRE = time('GRÊMIO');
const PAL = time('PALMEIRAS');
const TORC_PAL = {pele: '#a86a45', cabelo: '#151010', penteado: 'curto', roupa: '#1b6b3a', calca: '#3e4a6b'};
const MEDICO = {pele: '#e4b48c', cabelo: '#5a3a22', penteado: 'curto', roupa: '#f2f2f2', calca: '#2e3a52'};
const TORCIDA = ['#1b6b3a', '#1e6fbf', '#ffffff', '#111111'];
const CAPA = 36;
const INK = '#241726';
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor palmeirense preocupado) -> telão com os dois nomes
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA} /></Palco>
    <Close f={f} {...TORC_PAL} expr={f < 10 ? 'curioso' : 'preocupado'} look={f < 18 ? 0 : -0.6} s={0.92} />
    <Texto f={f} linhas={['SEM PAULINHO NA FINAL', 'PALMEIRAS *PERDE FORÇA?*']} y={400} size={112} stagger={0} />
  </>);
  const pq = wt(0, 'Piquerez') - 3, fi = wt(0, 'final') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, pq, fi]);
  const z = lerp(1.25, 1.06, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, fi, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="tarde" torcida={TORCIDA} />
    <Pessoa f={f} x={1104} y={2060} h={880} {...TORC_PAL} seed={4} look={0} gesto={f >= fi ? 'cabeca' : 'aponta'}
      expr={f >= fi ? 'choque' : 'preocupado'} />
    {f < pq - 2 ? <TelaoTexto f={f} de={CAPA} linhas={[['SEM PAULINHO', 130]]} y={780} />
      : f < fi - 2 ? <TelaoTexto f={f} de={pq} linhas={[['SEM PIQUEREZ?', 125]]} y={780} />
        : <TelaoTexto f={f} de={fi} linhas={[['PERDE FORÇA?', 140]]} y={780} cor="#ffd640" />}
  </Palco>);
};

// maca do departamento médico (desenhada aqui)
const Maca = ({x, y}) => (<g>
  <rect x={x - 380} y={y} width={760} height={70} rx={20} fill="#e9eef2" stroke={INK} strokeWidth={10} />
  <rect x={x - 380} y={y - 40} width={180} height={50} rx={22} fill="#ffffff" stroke={INK} strokeWidth={8} />
  {[-330, 330].map((d) => <rect key={d} x={x + d - 15} y={y + 70} width={30} height={250} fill="#8a8f9e" stroke={INK} strokeWidth={8} />)}
</g>);

// 1 — departamento médico: Paulinho com problema na perna, FORA
const s1 = (f) => {
  const pe = wt(1, 'perna') - 3, fo = wt(1, 'fora') - 3, hit = hitDe(f, [pe, fo]);
  const z = lerp(1.18, 1.03, smooth(ramp(f, 0, fo))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.06), 1330 + kick(f, hit, 1.1) * 12, z, null, kick(f, hit, 1.1) * 1.2]} luz="vivo">
    <Vestiario cores={PAL.cores} />
    <Maca x={1104} y={1480} />
    <Atleta f={f} time={PAL} x={820} y={1880} h={860} seed={9} num="10" look={1}
      gesto={f >= fo ? 'cabeca' : 'maos_peito'} expr={f >= fo ? 'choque' : 'preocupado'} pele="#8a5a3c" cabelo="#151010" />
    <Pessoa f={f} x={1420} y={1880} h={880} {...MEDICO} seed={5} flip look={-1}
      gesto={f >= pe ? 'aponta' : 'segura'} expr={f >= fo ? 'preocupado' : 'curioso'} />
    {f >= pe - 2 && f < fo + 40 && <circle cx={860} cy={1700} r={lerp(40, 90, pulse(f, pe, 14))} fill="none" stroke="#e23b3b" strokeWidth={14} opacity={0.9} />}
    {f < fo - 2 ? <Placa nome="PAULINHO" cores={PAL.cores} x={1104} y={800} f={f} de={0} size={100} rot={-2} />
      : <TextoPalco f={f} t="FORA" x={1104} y={800} de={fo} size={190} rot={3} cor="#ff5a4a" />}
  </Palco>);
};

// cone de treino
const Cone = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <polygon points="-45,0 45,0 12,-110 -12,-110" fill="#ff7a1a" stroke={INK} strokeWidth={8} />
  <rect x={-30} y={-62} width={60} height={16} fill="#ffffff" />
</g>);

// 2 — treino: Piquerez separado do grupo, com gelo na coxa -> DÚVIDA
const s2 = (f) => {
  const co = wt(2, 'coxa') - 3, se = wt(2, 'separado') - 3, du = wt(2, 'duvida') - 3, hit = hitDe(f, [co, se, du]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 18))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, du, 8));
  const cx = lerp(1250, 1050, smooth(ramp(f, 0, 80)));
  const anda = f >= se && f < se + 40;
  return (<Palco cam={[cx, 1420 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={['#1b6b3a', '#ffffff', '#1b6b3a', '#ffffff']} />
    {[1450, 1600, 1750].map((x, i) => <Cone key={i} x={x} y={1700} s={0.9} />)}
    {[1500, 1700].map((x, i) => <Atleta key={i} f={f} time={PAL} x={x} y={1720} h={560} seed={20 + i} num={String(5 + i)} flip look={-1}
      run gesto="run" expr="neutro" pele={i ? '#c98d62' : '#e4b48c'} cabelo="#2a1a10" />)}
    <Atleta f={f} time={PAL} x={820 + (anda ? (f - se) * 3 : f >= se + 40 ? 120 : 0)} y={2040} h={860} seed={6} num="22" look={1}
      walk={anda ? 0.6 : 0} gesto={f >= du ? 'ombros' : f >= co ? 'maos_peito' : 'cintura'}
      expr={f >= du ? 'preocupado' : f >= co ? 'curioso' : 'neutro'} pele="#e4b48c" cabelo="#6a4a2a" />
    {f >= co - 2 && <rect x={780 + (anda ? (f - se) * 3 : f >= se + 40 ? 120 : 0)} y={1700} width={110} height={70} rx={16}
      fill="#bfe6ff" stroke={INK} strokeWidth={8} />}
    {f < du - 2 ? <Placa nome="PIQUEREZ" cores={PAL.cores} x={cx} y={820} f={f} de={0} size={100} rot={2} />
      : <TextoPalco f={f} t="DÚVIDA" x={cx} y={820} de={du} size={180} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 3 — prancheta do Palmeiras (3 zagueiros): seta na ala esquerda -> ARTHUR
const s3 = (f) => {
  const ar = wt(3, 'Arthur') - 3, es = wt(3, 'esquerda') - 3, hit = hitDe(f, [ar, es]);
  const z = lerp(1.15, 1.0, smooth(ramp(f, 0, 40))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, es, 8));
  // 3-4-3 visto de baixo para cima; ala esquerda = lado esquerdo da tela
  const pinos = [[1104, 1880], [800, 1600], [1104, 1620], [1410, 1600], [560, 1300], [930, 1330], [1280, 1330], [1650, 1300],
    [760, 950], [1104, 900], [1450, 950]];
  return (<Palco cam={[lerp(1104, 900, smooth(ramp(f, ar, ar + 15))) + 15 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Prancheta />
    {pinos.map(([x, y], i) => <Pino key={i} f={f} x={x} y={y} cores={PAL.cores} de={i * 2} s={i === 4 ? 100 : 75} />)}
    {f >= ar - 2 && <Foco x={560} y={1300} r={260} k={0.35} />}
    <Seta f={f} a={[560, 1480]} b={[560, 880]} de={es} duracao={12} />
    {f >= ar - 2 && <Placa nome="ARTHUR" cores={PAL.cores} x={900} y={640} f={f} de={ar} size={100} rot={-2} />}
  </Palco>);
};

// 4 — taça genérica entre os dois times: 6º do Grêmio x 5º do Palmeiras
const s4 = (f) => {
  const dm = wt(4, 'Domingo') - 3, sx = wt(4, 'sexto') - 3, qu = wt(4, 'quinto') - 3, hit = hitDe(f, [dm, sx, qu]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, hit, 8));
  const cx = f >= qu ? lerp(1104, 1250, smooth(ramp(f, qu, qu + 12))) : f >= sx ? lerp(1104, 950, smooth(ramp(f, sx, sx + 12))) : 1104;
  return (<Palco cam={[cx + 15 * Math.sin(f * 0.05), 1320 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA} />
    <Foco x={1104} y={1300} r={420} k={0.4} />
    <Trofeu x={1104} y={1560} h={lerp(330, 430, easeOut(ramp(f, dm, dm + 12)))} />
    <Atleta f={f} time={GRE} x={700} y={2040} h={860} seed={4} num="9" look={1} gesto={f >= sx ? 'punho' : 'cintura'}
      expr={f >= sx ? 'bravo' : 'curioso'} pele="#c98d62" cabelo="#151010" />
    <Atleta f={f} time={PAL} x={1510} y={2050} h={860} seed={7} num="10" flip look={-1} gesto={f >= qu ? 'aponta' : 'cintura'}
      expr={f >= qu ? 'desconfiado' : 'neutro'} pele="#8a5a3c" cabelo="#151010" />
    {f < sx - 2 ? (f >= dm - 2 && <TextoPalco f={f} t="DOMINGO · 16H" x={cx} y={820} de={dm} size={105} rot={-2} />)
      : f < qu - 2 ? <Placa nome="GRÊMIO: 6º?" cores={GRE.cores} x={cx} y={820} f={f} de={sx} size={88} rot={-2} />
        : <Placa nome="PALMEIRAS: 5º?" cores={PAL.cores} x={cx} y={820} f={f} de={qu} size={84} rot={2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
