// HISTÓRIA EP. 11 (só registro interno) — Vinícius Júnior: 45 milhões por um garoto de 16 anos (24/12/2026 12h).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Vestiario, Prancheta, Pino, Seta,
  Coletiva, Mesa, Escritorio, Sala, Rua, Confete, Calendario, Gol, golBoca, Goleiro, Bola, BolaVoo, raioBola, Explosao, Foco, Trofeu,
  wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const INK = '#241726';
const FLA = time('FLAMENGO'), RMA = time('REAL MADRID'), BAR = time('BARCELONA'), LIV = time('LIVERPOOL'), CAM = time('ATLÉTICO-MG');
const VINI = {pele: '#7a4a2e', cabelo: '#1b1410'};
const TORC = {pele: '#e4b48c', cabelo: '#3a2414', penteado: 'curto', roupa: '#c8102e', calca: '#111111'};
const TORC2 = {pele: '#8a5a3c', cabelo: '#1b1410', penteado: 'longo', roupa: '#ffffff', calca: '#2e3a52'};
const DIR_R = {pele: '#f0c9a2', cabelo: '#9a9aa2', penteado: 'curto', roupa: '#ffffff', calca: '#1d1b26', oculos: true, velho: true};
const DIR_B = {pele: '#e8c39e', cabelo: '#2a1c12', penteado: 'curto', roupa: '#a3133a', calca: '#1d1b26', barba: true};
const APRES = {pele: '#f3d2b0', cabelo: '#2a1c12', penteado: 'coque', roupa: '#1d1b26', calca: '#1d1b26'};
const T_FLA = ['#c8102e', '#111111', '#c8102e'], T_RMA = ['#ffffff', '#c9a227', '#ffffff'], T_LIV = ['#c8102e', '#ffffff', '#c8102e'];
const AMA = '#ffd640', VERM = '#ff5a4a', VERDE = '#8ff0a8';
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));
const zoomIn = (f, hit, a = 1.22, b = 1.04) => lerp(a, b, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));

const Maleta = ({x, y, s = 1, aberta = 0}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  {aberta > 0 && [0, 1, 2, 3, 4].map((i) => <rect key={i} x={-200 + i * 70} y={-120 - 60 * aberta - (i % 2) * 30} width={150} height={80} rx={8} fill="#6fbf6a" stroke={INK} strokeWidth={7} transform={`rotate(${(i - 2) * 9})`} />)}
  <rect x={-250} y={-110} width={500} height={300} rx={22} fill="#6a4426" stroke={INK} strokeWidth={12} />
  <rect x={-80} y={-160} width={160} height={60} rx={20} fill="none" stroke={INK} strokeWidth={14} />
  <rect x={-40} y={-10} width={80} height={50} rx={8} fill="#e8c04a" stroke={INK} strokeWidth={8} /></g>);
const Binoculo = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-90} y={-40} width={80} height={110} rx={20} fill="#2b3240" stroke={INK} strokeWidth={9} />
  <rect x={10} y={-40} width={80} height={110} rx={20} fill="#2b3240" stroke={INK} strokeWidth={9} />
  <rect x={-12} y={-10} width={24} height={40} fill="#4a5468" stroke={INK} strokeWidth={6} />
  <circle cx={-50} cy={70} r={30} fill="#9fd4ff" stroke={INK} strokeWidth={8} /><circle cx={50} cy={70} r={30} fill="#9fd4ff" stroke={INK} strokeWidth={8} /></g>);
// palco de premiação: cortina escura, holofotes, tablado
const Premio = ({f}) => (<g>
  <rect x={0} y={0} width={2208} height={1600} fill="#1a1230" />
  {Array.from({length: 14}, (_, i) => <rect key={i} x={i * 160} y={0} width={110} height={1600} fill="#2a1a4a" opacity={0.7} />)}
  {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={200 + i * 360} cy={140} r={36} fill="#fff6c0" opacity={0.6 + 0.4 * Math.sin(f * 0.15 + i)} />)}
  <rect x={0} y={1560} width={2208} height={648} fill="#3a2a5a" />
  <rect x={300} y={1520} width={1608} height={80} rx={20} fill="#c9a227" stroke={INK} strokeWidth={10} />
  <rect x={0} y={1555} width={2208} height={12} fill={INK} />
</g>);

// 0 — capa -> Real pagou 45 milhões por um garoto de 16 que mal tinha estreado
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="dia" torcida={T_FLA} /></Palco>
    <Close f={f} {...TORC} expr={f < 14 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['€45 MILHÕES', 'POR UM GAROTO DE *16*']} y={400} size={100} stagger={0} />
  </>);
  const qu = wt(0, 'quarenta') - 3, dz = wt(0, 'dezesseis') - 3, es = wt(0, 'estreado') - 3, hit = hitDe(f, [CAPA, qu, dz, es]);
  return (<Palco cam={[lerp(1060, 1130, smooth(ramp(f, CAPA, CAPA + 80))), 1320 + kick(f, hit) * 12, lerp(1.14, 1.0, easeOut(ramp(f, CAPA, CAPA + 14))) * (1 + 0.0016 * f) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="noite">
    <Telao f={f} luz="noite" torcida={T_RMA} />
    {f < dz - 1 ? <TelaoTexto f={f} de={CAPA} linhas={[['€ 45 MI', 210]]} y={820} cor={AMA} />
      : <TelaoTexto f={f} de={dz} linhas={[['16 ANOS', 150]]} y={820} cor={VERDE} />}
    <Pessoa f={f} x={760} y={2080} h={880} {...DIR_R} seed={3} look={0.4} gesto={f >= es ? 'ombros' : 'aponta'} expr={f >= es ? 'desconfiado' : 'sorriso'} />
    <Atleta f={f} time={FLA} num="20" x={1450} y={2080} h={760} {...VINI} seed={20} flip look={-0.4} gesto={f >= dz ? 'acena' : 'cintura'} expr={f >= es ? 'curioso' : 'sorriso'} />
  </Palco>);
};

// 1 — maio de 2017, estreia no profissional do Flamengo
const s1 = (f) => {
  const dz = wt(1, 'dezessete') - 3, fl = wt(1, 'Flamengo') - 3, hit = hitDe(f, [dz, fl]);
  return (<Palco cam={[lerp(1070, 1130, smooth(ramp(f, 0, 70))), 1290 + kick(f, hit) * 12, zoomIn(f, hit, 1.14, 1.0), null, kick(f, hit)]} luz="vivo">
    <Vestiario cores={T_FLA} />
    <Atleta f={f} time={FLA} num="20" x={lerp(900, 1104, smooth(ramp(f, 0, 36)))} y={1990} h={880} {...VINI} seed={20} walk={f < 36 ? 0.6 : 0} look={0.5} gesto={f >= fl ? 'punho' : null} expr={f >= fl ? 'sorriso' : 'curioso'} />
    {f < fl - 1 ? <TextoPalco f={f} t="MAIO DE 2017" x={1104} y={790} de={Math.max(2, dz)} size={116} rot={-2} cor={AMA} />
      : <Placa nome="VINÍCIUS JR" cores={FLA.cores} x={1104} y={790} f={f} de={fl} size={100} rot={-2} />}
  </Palco>);
};

// 2 — abertura do Brasileirão, Maracanã, empate com o Atlético-MG
const s2 = (f) => {
  const ab = wt(2, 'abertura') - 3, em = wt(2, 'empate') - 3, hit = hitDe(f, [ab, em]);
  return (<Palco cam={[lerp(1150, 1060, smooth(ramp(f, 0, 90))), 1360 + kick(f, hit) * 12, zoomIn(f, hit, 1.12, 0.98), null, kick(f, hit)]} luz="dia">
    <Estadio f={f} luz="dia" torcida={T_FLA} />
    <Atleta f={f} time={FLA} num="20" x={780} y={2040} h={860} {...VINI} seed={20} run={f < em} look={0.6} gesto={f >= em ? 'cabeca' : null} expr={f >= em ? 'preocupado' : 'bravo'} />
    <Atleta f={f} time={CAM} num="5" x={1420} y={2040} h={860} pele="#e4b48c" cabelo="#3a2414" seed={5} flip run={f < em} look={-0.6} gesto={f >= em ? 'ombros' : null} expr={f >= em ? 'neutro' : 'bravo'} />
    {f < em ? <Bola x={1104} y={2040 - 40 - 30 * Math.abs(Math.sin(f * 0.3))} r={raioBola(860)} f={f} /> : <Bola x={1104} y={2000} r={raioBola(860)} f={f} />}
    {f < em - 1 ? <TextoPalco f={f} t="BRASILEIRÃO" x={1104} y={780} de={Math.max(2, ab)} size={130} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="EMPATE" x={1104} y={780} de={em} size={180} rot={-3} cor={AMA} />}
  </Palco>);
};

// 3 — dias depois, Real anuncia: fechou com o garoto de 16
const s3 = (f) => {
  const an = wt(3, 'anuncia') - 3, dz = wt(3, 'dezesseis') - 3, hit = hitDe(f, [an, dz]);
  return (<Palco cam={[lerp(1140, 1080, smooth(ramp(f, 0, 70))), 1290 + kick(f, hit) * 14, zoomIn(f, hit, 1.16, 1.02), null, kick(f, hit)]} luz="vivo">
    <Coletiva cores={['#ffffff', '#c9a227']} />
    <Pessoa f={f} x={1104} y={2040} h={980} {...DIR_R} seed={3} look={0} gesto={f >= dz ? 'comemora' : 'maos_peito'} expr={f >= dz ? 'sorriso' : 'neutro'} />
    <Mesa y={1740} />
    {f < dz - 1 ? <Placa nome="REAL MADRID" cores={RMA.cores} x={1104} y={800} f={f} de={Math.max(2, an)} size={110} rot={-2} />
      : <TextoPalco f={f} t="16 ANOS" x={1104} y={800} de={dz} size={200} rot={-3} cor={AMA} />}
  </Palco>);
};

// 4 — segundo a imprensa, 45 milhões de euros
const s4 = (f) => {
  const im = wt(4, 'imprensa') - 3, qu = wt(4, 'quarenta') - 3, hit = hitDe(f, [im, qu]);
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.1, 0.96), null, kick(f, hit)]} luz="vivo">
    <ContaBg />
    <Maleta x={1000} y={1580} s={1.25 * (1 + 0.1 * pulse(f, qu, 8))} aberta={easeOut(ramp(f, qu, qu + 10))} />
    <Pessoa f={f} x={1500} y={2100} h={820} {...TORC2} seed={8} flip look={-0.6} gesto={f >= qu ? 'cabeca' : 'segura'} expr={f >= qu ? 'choque' : 'curioso'} />
    {f < qu - 1 ? <TextoPalco f={f} t="SEGUNDO A IMPRENSA" x={1104} y={790} de={Math.max(2, im - 4)} size={84} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="€ 45 MILHÕES" x={1104} y={790} de={qu} size={120} rot={-3} cor={VERDE} />}
  </Palco>);
};

// 5 — e o Barcelona? também de olho
const s5 = (f) => {
  const ba = wt(5, 'Barcelona') - 3, ol = wt(5, 'olho') - 3, hit = hitDe(f, [ba, ol]);
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 80))), 1290 + kick(f, hit) * 12, zoomIn(f, hit, 1.16, 1.02), null, kick(f, hit)]} luz="tarde">
    <Escritorio luz="tarde" f={f} />
    <Pessoa f={f} x={900} y={1990} h={940} {...DIR_B} seed={6} look={0.7} gesto={f >= ol ? 'segura' : 'cintura'} expr={f >= ol ? 'desconfiado' : 'curioso'} />
    {f >= ol - 6 && <Binoculo x={1010} y={1210} s={0.8 * pop(f, ol - 6)} rot={-8} />}
    {f < ol - 1 ? <Placa nome="BARCELONA" cores={BAR.cores} x={1104} y={790} f={f} de={Math.max(2, ba)} size={110} rot={-2} />
      : <TextoPalco f={f} t="DE OLHO" x={1104} y={790} de={ol} size={180} rot={-3} cor={AMA} />}
  </Palco>);
};

// 6 — quem levou foi o Real; mais de um ano no Rio
const s6 = (f) => {
  const re = wt(6, 'Real') - 3, an = wt(6, 'ano') - 3, hit = hitDe(f, [re, an]), a = smooth(ramp(f, re, re + 16));
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 90))), 1240 + kick(f, hit) * 10, lerp(0.98, 0.9, easeOut(ramp(f, 0, 12))) * (1 + 0.0016 * f) * (1 + 0.08 * pulse(f, hit, 8)), null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    <Pino f={f} x={1104} y={1330} cores={FLA.cores} de={0} rotulo="20" s={110} />
    <Pino f={f} x={lerp(560, 900, a)} y={1330} cores={['#ffffff', '#c9a227']} de={0} rotulo="R" s={100} />
    <Pino f={f} x={lerp(1500, 1560, a)} y={1330} cores={['#a3133a', '#1d3f8a']} de={0} rotulo="B" s={90} />
    <Seta f={f} a={[600, 1180]} b={[960, 1250]} de={re} duracao={12} />
    {f < an - 1 ? <TextoPalco f={f} t="O REAL LEVOU" x={1104} y={780} de={Math.max(2, re)} size={118} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="+ 1 ANO NO RIO" x={1104} y={780} de={an} size={108} rot={-3} cor={AMA} />}
  </Palco>);
};

// 7 — julho de 2018, apresentado em Madri
const s7 = (f) => {
  const ju = wt(7, 'julho') - 3, ma = wt(7, 'Madri') - 3, hit = hitDe(f, [ju, ma]);
  return (<Palco cam={[lerp(1150, 1070, smooth(ramp(f, 0, 90))), 1320 + kick(f, hit) * 12, zoomIn(f, hit, 1.2, 1.04), null, kick(f, hit)]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={T_RMA} pulo={f >= ma ? 1.2 : 0.5} />
    <Atleta f={f} time={RMA} num="28" x={900} y={2030} h={880} {...VINI} seed={20} look={0.5} gesto={f >= ma ? 'acena' : 'maos_peito'} expr={f >= ma ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1450} y={2040} h={900} {...DIR_R} seed={3} flip look={-0.4} gesto={f >= ma ? 'aponta' : 'cintura'} expr="sorriso" />
    {f < ma - 1 ? <TextoPalco f={f} t="JULHO DE 2018" x={1104} y={800} de={Math.max(2, ju)} size={112} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="MADRI" x={1104} y={800} de={ma} size={200} rot={-3} cor="#ffffff" />}
  </Palco>);
};

// 8 — tudo isso por um menino que quase não tinha jogado?
const s8 = (f) => {
  const jo = wt(8, 'jogado') - 3;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.003 * f)]} luz="vivo" desfoque={14}><Sala luz="dia" f={f} /></Palco>
    <Close f={f} {...TORC2} expr={f >= jo ? 'desconfiado' : 'curioso'} look={f >= jo ? 0 : 0.6} s={0.92 * (1 + 0.003 * f) * (1 + 0.08 * pulse(f, jo, 8))} />
    {f < jo - 1 ? <Texto f={f} linhas={['TUDO ISSO', 'POR UM *MENINO*?']} y={400} size={120} de={0} stagger={0} />
      : <Texto f={f} linhas={['QUASE', '*SEM JOGAR*']} y={400} size={140} de={jo} stagger={0} />}
  </>);
};

// 9 — 2022, final da Champions contra o Liverpool
const s9 = (f) => {
  const vi = wt(9, 'vinte') - 3, ch = wt(9, 'Champions') - 3, li = wt(9, 'Liverpool') - 3, hit = hitDe(f, [vi, ch, li]);
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 80))), 1330 + kick(f, hit) * 12, zoomIn(f, hit, 1.18, 1.02), null, kick(f, hit)]} luz="noite">
    <Telao f={f} luz="noite" torcida={T_LIV} />
    {f < ch - 1 ? <TelaoTexto f={f} de={Math.max(2, vi)} linhas={[['2022', 230]]} y={800} cor={AMA} />
      : f < li - 1 ? <TelaoTexto f={f} de={ch} linhas={[['FINAL DA', 120], ['CHAMPIONS', 130]]} y={740} cor="#ffffff" />
        : <TelaoTexto f={f} de={li} linhas={[['x LIVERPOOL', 108]]} y={820} cor={VERM} />}
    <Atleta f={f} time={RMA} num="20" x={800} y={2080} h={840} {...VINI} seed={20} look={0.5} gesto={f >= li ? 'punho' : 'cintura'} expr={f >= li ? 'bravo' : 'neutro'} />
    <Atleta f={f} time={LIV} num="4" x={1420} y={2080} h={860} pele="#e4b48c" cabelo="#3a2414" seed={4} flip look={-0.5} gesto="cintura" expr="desconfiado" />
  </Palco>);
};

// 10 — gol do Vinícius! Real campeão da Europa
const s10 = (f) => {
  const go = wt(10, 'Gol') - 3, ca = wt(10, 'campeao') - 3, H = 880, rb = raioBola(H), X = 760;
  const ch = Math.max(0, go - 12), d = Math.max(9, go - ch);
  const [gx, gy] = golBoca(1560, 1660), bx0 = X + H * 0.13 + 30, by0 = 2010 - rb;
  if (f >= ca) {
    const g = f - ca;
    return (<Palco cam={[1104, 1300 + kick(f, ca) * 12, lerp(1.25, 1.08, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g), null, kick(f, ca)]} luz="golden">
      <Estadio f={f} luz="noite" torcida={T_RMA} pulo={2} />
      <Trofeu x={1104} y={1500} h={460} s={0.9 + 0.1 * pop(f, ca)} />
      <Atleta f={f} time={RMA} num="20" x={700} y={2040 - Math.abs(Math.sin(g * 0.3)) * 50} h={860} {...VINI} seed={20} gesto="comemora" expr="sorriso" look={0.5} />
      <Atleta f={f} time={RMA} num="1" x={1500} y={2040 - Math.abs(Math.sin(g * 0.3 + 1)) * 50} h={860} pele="#f0d0b0" cabelo="#3a2414" seed={1} flip gesto="up" expr="sorriso" look={-0.5} />
      <Confete f={f} x={1104} y={400} de={ca} n={100} larg={1500} seed="s10b" />
      <TextoPalco f={f} t="CAMPEÃO DA EUROPA" x={1104} y={790} de={ca} size={82} rot={-3} cor={AMA} />
    </Palco>);
  }
  const z = lerp(1.05, 1.25, smooth(ramp(f, 0, ch))) * (1 + 0.12 * pulse(f, go, 10));
  const cx = f >= ch ? lerp(1100, gx - 120, smooth(ramp(f, ch, go))) : 1100;
  return (<Palco cam={[cx, lerp(1500, 1380, smooth(ramp(f, ch, go))) + kick(f, go, 1.1) * 12, z, null, kick(f, go, 1.1) * 2]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={T_RMA} pulo={f >= go ? 2 : 1} />
    <Gol x={1560} base={1660} estufa={ramp(f, go, go + 6)} />
    <Goleiro f={f} time={LIV} x={1540} base={1660} gesto={f >= ch + 4 ? 'up' : 'cintura'} expr={f >= go ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={RMA} num="20" x={X} y={2010} h={H} {...VINI} seed={20} chute={pulse(f, ch - 3, 5)} gesto={f >= go + 4 ? 'comemora' : null} expr={f >= go + 2 ? 'sorriso' : 'bravo'} look={1} />
    {f < ch ? <Bola x={bx0} y={by0} r={rb} f={f} /> : f < go + 30 ? <BolaVoo f={f} de={ch} duracao={d} x0={bx0} y0={by0} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={90} /> : null}
    {f >= go && <><Explosao f={f} x={cx} y={1000} de={go} r={200} /><TextoPalco f={f} t="GOL!" x={cx} y={1000} de={go} size={170} rot={-4} /></>}
  </Palco>);
};

// 11 — dezembro de 2024, a Fifa elege o melhor do mundo...
const s11 = (f) => {
  const de = wt(11, 'dezembro') - 3, me = wt(11, 'melhor') - 3, hit = hitDe(f, [de, me]);
  return (<Palco cam={[lerp(1090, 1120, smooth(ramp(f, 0, 80))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.14, 1.0), null, kick(f, hit)]} luz="noite_fab">
    <Premio f={f} />
    <Foco x={1104} y={1300} r={560} k={0.5 + 0.3 * ramp(f, me, me + 10)} />
    <Pessoa f={f} x={1450} y={1900} h={900} {...APRES} seed={7} flip look={-0.6} gesto={f >= me ? 'aponta' : 'segura'} expr={f >= me ? 'sorriso' : 'curioso'} />
    <Trofeu x={880} y={1480} h={420} s={1 + 0.08 * pulse(f, me, 8)} />
    {f < me - 1 ? <TextoPalco f={f} t="DEZEMBRO DE 2024" x={1104} y={790} de={Math.max(2, de)} size={90} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="MELHOR DO MUNDO" x={1104} y={790} de={me} size={88} rot={-3} cor={AMA} />}
  </Palco>);
};

// 12 — Vinícius Júnior (a resposta)
const s12 = (f) => (<Palco cam={[1104, 1340 + kick(f, 2) * 14, lerp(1.4, 1.2, easeOut(ramp(f, 0, 12))) * (1 + 0.002 * f), null, kick(f, 2)]} luz="noite_fab">
  <Premio f={f} />
  <Foco x={1104} y={1300} r={520} k={0.9} />
  <Atleta f={f} time={RMA} num="7" x={1104} y={1960 - Math.abs(Math.sin(f * 0.3)) * 30} h={900} {...VINI} seed={20} gesto="comemora" expr="sorriso" look={0} />
  <Confete f={f} x={1104} y={500} de={0} n={90} larg={1300} seed="s12" />
  <Placa nome="VINÍCIUS JR" cores={RMA.cores} x={1104} y={790} f={f} de={0} size={110} rot={-2} />
</Palco>);

// 13 — o garoto que mal tinha estreado virou o melhor do mundo
const s13 = (f) => {
  const ga = wt(13, 'garoto') - 3, me = wt(13, 'melhor') - 3, hit = hitDe(f, [Math.max(0, ga), me]);
  return (<Palco cam={[lerp(1080, 1120, smooth(ramp(f, 0, 90))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.14, 0.98), null, kick(f, hit)]} luz="vivo">
    <Vestiario cores={T_RMA} />
    {f < me ? <Atleta f={f} time={FLA} num="20" x={1104} y={1990} h={760} {...VINI} seed={20} gesto="cintura" expr="curioso" look={0.3} />
      : <Atleta f={f} time={RMA} num="7" x={1104} y={1990 - Math.abs(Math.sin((f - me) * 0.3)) * 40} h={900} {...VINI} seed={20} gesto="up" expr="sorriso" look={0} />}
    {f < me - 1 ? <TextoPalco f={f} t="MAL TINHA ESTREADO" x={1104} y={790} de={Math.max(2, ga)} size={82} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="MELHOR DO MUNDO" x={1104} y={790} de={me} size={94} rot={-3} cor={AMA} />}
  </Palco>);
};

// 14 — pergunta final
const s14 = (f) => {
  const qu = wt(14, 'quarenta') - 3;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_RMA} /></Palco>
    <Close f={f} {...TORC} expr={f >= qu ? 'desconfiado' : 'curioso'} look={f >= qu ? 0 : -0.6} s={0.9 * (1 + 0.002 * f) * (1 + 0.08 * pulse(f, qu, 8))} />
    <Texto f={f} linhas={['VALEU OS', '*€45 MILHÕES*?']} y={400} size={120} de={2} stagger={3} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14];
