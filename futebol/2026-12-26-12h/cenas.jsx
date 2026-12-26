// HISTÓRIA EP. 13 (só registro interno) — Ronaldinho 2011: o Grêmio preparava a festa, ele assinou com o Flamengo (26/12/2026 12h).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Vestiario, Prancheta, Pino, Seta,
  Coletiva, Mesa, Escritorio, Sala, Rua, Celular, Calendario, Confete, FogosLoop, Gol, golBoca, Goleiro, Bola, BolaVoo, raioBola, Explosao,
  wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const INK = '#241726';
const FLA = time('FLAMENGO'), GRE = time('GRÊMIO'), PAL = time('PALMEIRAS'), MIL = time('MILAN');
const R10 = {pele: '#8a5a3c', cabelo: '#1b1410', penteado: 'longo'};
const TG = {pele: '#f0c9a2', cabelo: '#3a2414', penteado: 'curto', roupa: '#1e6fbf', calca: '#111111'};
const TG2 = {pele: '#e4b48c', cabelo: '#6a3a1a', penteado: 'longo', roupa: '#1e6fbf', calca: '#2e3a52'};
const TF = {pele: '#c98e64', cabelo: '#1b1410', penteado: 'curto', roupa: '#c8102e', calca: '#111111'};
const TF2 = {pele: '#f3d2b0', cabelo: '#9a6a3a', penteado: 'longo', roupa: '#111111', calca: '#2e3a52'};
const ASSIS = {pele: '#8a5a3c', cabelo: '#1b1410', penteado: 'careca', roupa: '#1d1b26', calca: '#1d1b26', barba: true};
const DIR_G = {pele: '#f0c9a2', cabelo: '#5a5a62', penteado: 'curto', roupa: '#1d1b26', calca: '#1d1b26', oculos: true};
const BELL = {pele: '#f3d2b0', cabelo: '#d8d8de', penteado: 'careca', roupa: '#2b2b33', calca: '#1d1b26', oculos: true, velho: true};
const T_GRE = ['#1e6fbf', '#111111', '#ffffff'], T_FLA = ['#c8102e', '#111111', '#c8102e'];
const AMA = '#ffd640', VERM = '#ff5a4a', VERDE = '#8ff0a8';
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));
const zoomIn = (f, hit, a = 1.22, b = 1.04) => lerp(a, b, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));

// caixa de som de show
const Caixa = ({x, y, s = 1, f = 0}) => {
  const b = 1 + 0.05 * Math.abs(Math.sin(f * 0.6));
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-110} y={-320} width={220} height={320} rx={14} fill="#2b2b33" stroke={INK} strokeWidth={10} />
    <circle cx={0} cy={-220} r={50 * b} fill="#555a66" stroke={INK} strokeWidth={8} />
    <circle cx={0} cy={-90} r={70 * b} fill="#555a66" stroke={INK} strokeWidth={8} />
    <circle cx={0} cy={-90} r={22} fill="#1b1b22" /></g>);
};
// palco com faixa (sem texto de clube)
const PalcoShow = ({x = 1104, y = 1720, cor = '#1e6fbf'}) => (<g>
  <rect x={x - 620} y={y - 80} width={1240} height={110} fill="#6a4426" stroke={INK} strokeWidth={10} />
  <rect x={x - 560} y={y - 700} width={1120} height={130} rx={12} fill={cor} stroke={INK} strokeWidth={10} />
  {[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={x - 480 + i * 160} cy={y - 635} r={22} fill="#ffe680" stroke={INK} strokeWidth={5} />)}
  <rect x={x - 600} y={y - 720} width={24} height={660} fill="#8a8f9e" stroke={INK} strokeWidth={6} />
  <rect x={x + 576} y={y - 720} width={24} height={660} fill="#8a8f9e" stroke={INK} strokeWidth={6} /></g>);
// folha/nota oficial
const Nota = ({x, y, s = 1, rot = 0, linhas = 6}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-170} y={-220} width={340} height={440} rx={10} fill="#fffdf2" stroke={INK} strokeWidth={9} />
  <rect x={-120} y={-180} width={240} height={30} rx={8} fill="#1b6b3a" />
  {Array.from({length: linhas}, (_, i) => <rect key={i} x={-130} y={-120 + i * 52} width={i === linhas - 1 ? 140 : 260} height={18} rx={9} fill="#b8b0a0" />)}</g>);
const Carimbo = ({f, de, x, y, t = 'DESISTIU', cor = '#d4282c'}) => {
  if (f < de) return null;
  const s = lerp(2.2, 1, easeOut(ramp(f, de, de + 6)));
  return (<g transform={`translate(${x},${y}) rotate(-12) scale(${s})`} opacity={ramp(f, de, de + 3)}>
    <rect x={-360} y={-90} width={720} height={180} rx={20} fill="none" stroke={cor} strokeWidth={18} />
    <text x={0} y={40} textAnchor="middle" fontFamily="Archivo" fontWeight={900} fontSize={120} fill={cor}>{t}</text></g>);
};

// 0 — capa -> o Grêmio já tinha instalado até o som da festa... e ele assinou com o Flamengo
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_GRE} /></Palco>
    <Close f={f} {...TG} expr={f < 14 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['FESTA PRONTA NO GRÊMIO...', 'E ELE FOI PRO *FLAMENGO*']} y={400} size={96} stagger={0} />
  </>);
  const so = wt(0, 'som') - 3, fl = wt(0, 'Flamengo') - 3, hit = hitDe(f, [CAPA, so, fl]);
  return (<Palco cam={[lerp(1080, 1130, smooth(ramp(f, CAPA, CAPA + 80))), 1330 + kick(f, hit) * 12, lerp(1.2, 1.02, easeOut(ramp(f, CAPA, CAPA + 14))) * (1 + 0.0016 * f) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="tarde">
    <Estadio f={f} luz="tarde" torcida={T_GRE} pulo={f >= fl ? 0.2 : 1} />
    <PalcoShow cor="#1e6fbf" />
    <Caixa x={560} y={1660} f={f < fl ? f : 0} s={1.1 * (1 + 0.08 * pulse(f, so, 8))} />
    <Caixa x={1650} y={1660} f={f < fl ? f : 0} s={1.1 * (1 + 0.08 * pulse(f, so, 8))} />
    <Pessoa f={f} x={1104} y={2060} h={900} {...TG} seed={3} look={0} gesto={f >= fl ? 'cabeca' : 'comemora'} expr={f >= fl ? 'choque' : 'sorriso'} />
    {f < fl - 1 ? <TextoPalco f={f} t="SOM INSTALADO" x={1104} y={790} de={Math.max(CAPA + 2, so)} size={104} rot={-2} cor="#ffffff" />
      : <Placa nome="FLAMENGO" cores={FLA.cores} x={1104} y={790} f={f} de={fl} size={130} rot={-3} />}
  </Palco>);
};

// 1 — fim de 2010: quer deixar o Milan e voltar pro Brasil
const s1 = (f) => {
  const de = wt(1, 'dez') - 3, mi = wt(1, 'Milan') - 3, br = wt(1, 'Brasil') - 3, hit = hitDe(f, [de, mi, br]);
  return (<Palco cam={[lerp(1140, 1070, smooth(ramp(f, 0, 80))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.16, 1.02), null, kick(f, hit)]} luz="noite">
    <Sala luz="noite" f={f} />
    <Atleta f={f} time={MIL} num="80" x={820} y={1800} h={920} {...R10} seed={10} look={0.6} gesto={f >= br ? 'aponta' : 'cintura'} expr={f >= br ? 'sorriso' : 'curioso'} />
    <g transform={`translate(1450,1800) scale(${f >= mi ? pop(f, mi) : 0.001})`}>
      <rect x={-200} y={-300} width={400} height={300} rx={30} fill="#2fa35c" stroke={INK} strokeWidth={10} />
      <rect x={-60} y={-350} width={120} height={60} rx={16} fill="none" stroke={INK} strokeWidth={12} />
      <rect x={-200} y={-170} width={400} height={30} fill="#ffd640" /></g>
    {f < mi - 1 ? <TextoPalco f={f} t="FIM DE 2010" x={1104} y={790} de={Math.max(2, de)} size={150} rot={-2} cor={AMA} />
      : f < br - 1 ? <Placa nome="MILAN" cores={MIL.cores} x={1104} y={790} f={f} de={mi} size={130} rot={-2} />
      : <TextoPalco f={f} t="VOLTA PRO BRASIL" x={1104} y={790} de={br} size={64} rot={-3} cor={VERDE} />}
  </Palco>);
};

// 2 — o irmão, o empresário Assis, negocia com três clubes ao mesmo tempo
const s2 = (f) => {
  const as = wt(2, 'Assis') - 3, tr = wt(2, 'tres') - 3, hit = hitDe(f, [as, tr]);
  const tel = (i, x, y) => (f >= tr + i * 3 ? <g transform={`translate(${x},${y}) rotate(${-10 + 8 * Math.sin(f * 0.5 + i)}) scale(${pop(f, tr + i * 3) * 2.4})`}><Celular x={0} y={0} h={120} /></g> : null);
  return (<Palco cam={[lerp(1070, 1130, smooth(ramp(f, 0, 70))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.14, 1.0), null, kick(f, hit)]} luz="vivo">
    <Escritorio luz="dia" f={f} />
    <Pessoa f={f} x={1104} y={2000} h={980} {...ASSIS} seed={4} look={Math.sin(f * 0.15)} gesto={f >= tr ? 'up' : 'segura'} expr={f >= tr ? 'sorriso' : 'desconfiado'} />
    {tel(0, 520, 1250)}{tel(1, 1690, 1200)}{tel(2, 1560, 1600)}
    {f < tr - 1 ? <Placa nome="EMPRESÁRIO ASSIS" cores={['#2b2b33', '#ffffff', '#ffffff']} x={1104} y={790} f={f} de={Math.max(2, as)} size={84} rot={-2} />
      : <TextoPalco f={f} t="3 CLUBES" x={1104} y={790} de={tr} size={145} rot={-3} cor={AMA} />}
  </Palco>);
};

// 3 — Grêmio, Palmeiras e Flamengo, cada um achando que o craque era seu
const s3 = (f) => {
  const g = wt(3, 'Gremio') - 3, p = wt(3, 'Palmeiras') - 3, fl = wt(3, 'Flamengo') - 3, se = wt(3, 'seu') - 3, hit = hitDe(f, [g, p, fl, se]);
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 90))), 1260 + kick(f, hit) * 10, lerp(0.98, 0.9, easeOut(ramp(f, 0, 12))) * (1 + 0.0016 * f) * (1 + 0.08 * pulse(f, hit, 8)), null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    <Pino f={f} x={1104} y={1180} cores={['#ffd640', '#111111', '#111111']} de={0} rotulo="R10" s={120} />
    <Pino f={f} x={560} y={1520} cores={GRE.cores} de={g} rotulo="G" s={100} />
    <Pino f={f} x={1104} y={1600} cores={PAL.cores} de={p} rotulo="P" s={100} />
    <Pino f={f} x={1650} y={1520} cores={FLA.cores} de={fl} rotulo="F" s={100} />
    {f >= se && <><Seta f={f} a={[600, 1460]} b={[1010, 1240]} de={se} duracao={8} /><Seta f={f} a={[1104, 1500]} b={[1104, 1290]} de={se} duracao={8} /><Seta f={f} a={[1610, 1460]} b={[1200, 1240]} de={se} duracao={8} /></>}
    {f < se - 1 ? <TextoPalco f={f} t={f >= fl ? 'FLAMENGO' : f >= p ? 'PALMEIRAS' : 'GRÊMIO'} x={1104} y={790} de={Math.max(2, g)} size={130} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="É MEU!" x={1104} y={790} de={se} size={190} rot={-4} cor={AMA} />}
  </Palco>);
};

// 4 — o Grêmio, clube que revelou o Ronaldinho, já preparava a festa no Olímpico
const s4 = (f) => {
  const re = wt(4, 'revelou') - 3, fe = wt(4, 'festa') - 3, hit = hitDe(f, [re, fe]);
  const zz = f >= fe ? Math.abs(Math.sin(f * 0.3)) * 40 : 0;
  return (<Palco cam={[lerp(1150, 1060, smooth(ramp(f, 0, 90))), 1340 + kick(f, hit) * 12, zoomIn(f, hit, 0.98, 0.86), null, kick(f, hit)]} luz="dia">
    <Estadio f={f} luz="dia" torcida={T_GRE} pulo={f >= fe ? 2 : 1} />
    <Pessoa f={f} x={560} y={2040 - zz} h={860} {...TG2} seed={7} look={0.4} gesto={f >= fe ? 'up' : 'cintura'} expr={f >= fe ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1650} y={2040 - zz} h={880} {...TG} seed={8} flip look={-0.4} gesto={f >= fe ? 'comemora' : 'aponta'} expr={f >= fe ? 'sorriso' : 'neutro'} />
    {f >= fe && <FogosLoop f={f - fe} lista={[[600, 600, '#5aa0ff'], [1600, 520, '#ffffff'], [1104, 420, '#ffd640']]} />}
    {f < fe - 1 ? <TextoPalco f={f} t="O CLUBE QUE O REVELOU" x={1104} y={790} de={Math.max(2, re)} size={78} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="FESTA PREPARADA" x={1104} y={790} de={fe} size={100} rot={-3} cor={AMA} />}
  </Palco>);
};

// 5 — as exigências do jogador e do Milan aumentam... e o Grêmio desiste
const s5 = (f) => {
  const ex = wt(5, 'exigencias') - 3, de = wt(5, 'desiste') - 3, hit = hitDe(f, [ex, de]);
  const sobe = easeOut(ramp(f, ex, de));
  return (<Palco cam={[lerp(1140, 1080, smooth(ramp(f, 0, 70))), 1290 + kick(f, hit) * 14, zoomIn(f, hit, 1.16, 1.02), null, kick(f, hit)]} luz="frio">
    <Coletiva cores={['#1e6fbf', '#ffffff']} />
    <Pessoa f={f} x={1104} y={2040} h={980} {...DIR_G} seed={6} look={0} gesto={f >= de ? 'punho' : 'cabeca'} expr={f >= de ? 'bravo' : 'preocupado'} />
    <Mesa y={1740} />
    {f >= ex && f < de - 1 && <path d={`M1600 1500 L1600 ${1500 - 520 * sobe}`} stroke={VERM} strokeWidth={40} strokeLinecap="round" />}
    {f >= ex && f < de - 1 && <polygon points={`1520,${1520 - 520 * sobe} 1680,${1520 - 520 * sobe} 1600,${1400 - 520 * sobe}`} fill={VERM} stroke={INK} strokeWidth={8} />}
    <Carimbo f={f} de={de} x={1104} y={1620} t="DESISTIU" />
    {f < de - 1 && <TextoPalco f={f} t="EXIGÊNCIAS" x={1104} y={790} de={Math.max(2, ex)} size={130} rot={-2} cor="#ffffff" />}
  </Palco>);
};

// 6 — logo depois, o Palmeiras também desiste... numa nota duríssima
const s6 = (f) => {
  const pa = wt(6, 'Palmeiras') - 3, du = wt(6, 'durissima') - 3, hit = hitDe(f, [pa, du]);
  return (<Palco cam={[lerp(1070, 1130, smooth(ramp(f, 0, 70))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.12, 0.98), null, kick(f, hit)]} luz="vivo">
    <Escritorio luz="tarde" f={f} />
    <Pessoa f={f} x={760} y={2000} h={960} {...BELL} seed={12} look={0.5} gesto={f >= du ? 'segura' : 'maos_peito'} expr={f >= du ? 'bravo' : 'desconfiado'} />
    <Nota x={1430} y={1300} s={f >= du ? 1.3 * (1 + 0.1 * pulse(f, du, 8)) : 1.0} rot={-6 + 3 * Math.sin(f * 0.2)} />
    {f < du - 1 ? <Placa nome="PALMEIRAS" cores={PAL.cores} x={1104} y={790} f={f} de={Math.max(2, pa)} size={130} rot={-2} />
      : <TextoPalco f={f} t="NOTA DURÍSSIMA" x={1104} y={790} de={du} size={76} rot={-3} cor={VERM} />}
  </Palco>);
};

// 7 — o empresário garantiu o negócio fechado... no dia dois de janeiro
const s7 = (f) => {
  const fe = wt(7, 'fechado') - 3, di = wt(7, 'dois') - 3, hit = hitDe(f, [fe, di]);
  return (<Palco cam={[lerp(1080, 1130, smooth(ramp(f, 0, 80))), 1260 + kick(f, hit) * 12, zoomIn(f, hit, 1.0, 0.9), null, kick(f, hit)]} luz="vivo">
    <ContaBg />
    <Pessoa f={f} x={820} y={1720} h={760} {...ASSIS} seed={4} look={0.6} gesto={f >= fe ? 'acena' : 'segura'} expr={f >= fe ? 'sorriso' : 'neutro'} />
    {f >= di - 2 && <g transform={`translate(0,${kick(f, di) * 8})`}><Calendario x={1420} y={1260} dia="2" mes="JAN 2011" s={1.6 * pop(f, di - 2)} /></g>}
    {f < di - 1 ? <TextoPalco f={f} t="“NEGÓCIO FECHADO”" x={1104} y={820} de={Math.max(2, fe)} size={92} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="2 DE JANEIRO" x={1104} y={790} de={di} size={130} rot={-3} cor="#ffffff" />}
  </Palco>);
};

// 8 — e chama a negociação paralela de contrária aos padrões éticos
const s8 = (f) => {
  const pa = wt(8, 'paralela') - 3, et = wt(8, 'eticos') - 3, hit = hitDe(f, [pa, et]);
  return (<Palco cam={[lerp(1130, 1080, smooth(ramp(f, 0, 80))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.14, 1.0), null, kick(f, hit)]} luz="vivo">
    <Coletiva cores={['#1b6b3a', '#ffffff']} />
    <Pessoa f={f} x={1104} y={2040} h={960} {...BELL} seed={12} look={0} gesto={f >= et ? 'aponta' : 'segura'} expr={f >= et ? 'bravo' : 'preocupado'} />
    <Mesa y={1740} />
    {f < et - 1 ? <TextoPalco f={f} t="NEGOCIAÇÃO PARALELA" x={1104} y={790} de={Math.max(2, pa)} size={70} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="PADRÕES ÉTICOS" x={1104} y={790} de={et} size={84} rot={-3} cor={VERM} />}
  </Palco>);
};

// 9 — sobrou um: assina com o Flamengo... até 2014 (resposta)
const s9 = (f) => {
  const fl = wt(9, 'Flamengo') - 3, ca = wt(9, 'catorze') - 3, hit = hitDe(f, [fl, ca]);
  const zz = f >= fl ? Math.abs(Math.sin((f - fl) * 0.3)) * 50 : 0;
  return (<Palco cam={[lerp(1070, 1130, smooth(ramp(f, 0, 70))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.12, 0.98), null, kick(f, hit)]} luz="vivo">
    <Vestiario cores={T_FLA} />
    <Atleta f={f} time={FLA} num="10" x={1104} y={2040 - zz} h={920} {...R10} seed={10} look={0} gesto={f >= fl ? 'comemora' : 'cintura'} expr={f >= fl ? 'sorriso' : 'curioso'} />
    {f >= fl && <Confete f={f} x={1104} y={400} de={fl} n={90} larg={1500} seed="s9" />}
    {f < ca - 1 ? <Placa nome="FLAMENGO" cores={FLA.cores} x={1104} y={790} f={f} de={Math.max(2, fl)} size={130} rot={-2} />
      : <TextoPalco f={f} t="ATÉ 2014" x={1104} y={790} de={ca} size={130} rot={-3} cor={AMA} />}
  </Palco>);
};

// 10 — na apresentação, mais de vinte mil torcedores: agora eu sou Mengão!
const s10 = (f) => {
  const vi = wt(10, 'vinte') - 3, me = wt(10, 'Mengao') - 3, hit = hitDe(f, [vi, me]);
  const pulo = (i) => Math.abs(Math.sin(f * 0.3 + i)) * 40;
  return (<Palco cam={[lerp(1150, 1060, smooth(ramp(f, 0, 90))), 1330 + kick(f, hit) * 12, zoomIn(f, hit, 1.1, 0.96), null, kick(f, hit)]} luz="noite">
    <Rua luz="noite" f={f} />
    <FogosLoop f={f} lista={[[500, 520, '#ff5a4a'], [1700, 460, '#ffffff'], [1104, 380, '#ffd640']]} />
    <Pessoa f={f} x={420} y={1800 - pulo(0)} h={780} {...TF} seed={7} look={0.5} gesto="up" expr="sorriso" />
    <Pessoa f={f} x={1790} y={1800 - pulo(2)} h={780} {...TF2} seed={9} flip look={-0.5} gesto="comemora" expr="sorriso" />
    <Atleta f={f} time={FLA} num="10" x={1104} y={1880} h={900} {...R10} seed={10} look={0} gesto={f >= me ? 'comemora' : 'acena'} expr="sorriso" boca={f >= me - 10 ? 0.5 + 0.5 * Math.sin(f * 0.8) : 0} />
    {f < me - 12 ? <TextoPalco f={f} t="+20 MIL" x={1104} y={790} de={Math.max(2, vi)} size={190} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="“AGORA EU SOU MENGÃO!”" x={1104} y={790} de={me - 11} size={52} rot={-3} cor="#ffffff" />}
  </Palco>);
};

// 11 — pro torcedor do Grêmio, o ídolo virou vilão (close)
const s11 = (f) => {
  const vi = wt(11, 'vilao') - 3;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.003 * f)]} luz="tarde" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_GRE} /></Palco>
    <Close f={f} {...TG2} expr={f >= vi ? 'bravo' : 'desconfiado'} look={f >= vi ? 0 : -0.6} s={0.92 * (1 + 0.003 * f) * (1 + 0.08 * pulse(f, vi, 8))} />
    {f < vi - 1 ? <Texto f={f} linhas={['O ÍDOLO...']} y={400} size={140} de={0} stagger={0} />
      : <Texto f={f} linhas={['VIROU', '*VILÃO*']} y={400} size={150} de={vi} stagger={0} />}
  </>);
};

// 12 — em julho, contra o próprio Grêmio, ele dá o passe pro primeiro gol
const s12 = (f) => {
  const ju = wt(12, 'julho') - 3, pa = wt(12, 'passe') - 3, go = wt(12, 'gol') - 3, H = 860, rb = raioBola(H);
  const [gx, gy] = golBoca(1560, 1660);
  const bx0 = 760 + H * 0.13 + 30, by0 = 2030 - rb, bx1 = 1180, by1 = 1990 - rb;
  const z = lerp(1.0, 1.16, smooth(ramp(f, 0, pa))) * (1 + 0.12 * pulse(f, go, 10)) * (1 + 0.001 * f);
  const cx = lerp(1050, 1300, smooth(ramp(f, pa, go)));
  const chute2 = Math.max(pa + 8, go - 8);
  return (<Palco cam={[cx, 1420 + kick(f, go, 1.1) * 12, z, null, kick(f, go, 1.1) * 2]} luz="noite">
    <Estadio f={f} luz="noite" torcida={T_FLA} pulo={f >= go ? 2 : 1} />
    <Gol x={1560} base={1660} estufa={ramp(f, go, go + 6)} />
    <Goleiro f={f} time={time('SANTOS')} x={1540} base={1660} gesto={f >= chute2 ? 'up' : 'cintura'} expr={f >= go ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={GRE} num="3" x={1500} y={1960} h={800} pele="#c98e64" seed={22} flip look={-0.5} gesto={f >= go ? 'cabeca' : 'cintura'} expr={f >= go ? 'preocupado' : 'bravo'} />
    <Atleta f={f} time={FLA} num="10" x={760} y={2030} h={H} {...R10} seed={10} chute={pulse(f, pa - 3, 5)} gesto={f >= go ? 'comemora' : null} expr={f >= go ? 'sorriso' : 'curioso'} look={1} />
    <Atleta f={f} time={FLA} num="7" x={1180} y={1990} h={840} pele="#e8bf98" cabelo="#2a1c12" seed={23} chute={pulse(f, chute2 - 3, 5)} gesto={f >= go + 2 ? 'comemora' : null} expr="bravo" look={1} />
    {f < pa ? <Bola x={bx0} y={by0} r={rb} f={f} />
      : f < chute2 ? <BolaVoo f={f} de={pa} duracao={Math.max(4, chute2 - pa)} x0={bx0} y0={by0} x1={bx1 - 40} y1={by1} r0={rb} r1={rb} arco={30} />
      : f < go + 30 ? <BolaVoo f={f} de={chute2} duracao={Math.max(5, go - chute2)} x0={bx1 - 40} y0={by1} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={60} /> : null}
    {f < pa - 1 ? <Placa nome="FLAMENGO x GRÊMIO" cores={FLA.cores} x={1104} y={950} f={f} de={Math.max(2, ju)} size={74} rot={-2} />
      : f < go - 1 ? <TextoPalco f={f} t="O PASSE" x={cx} y={950} de={pa} size={150} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="1 A 0" x={cx} y={950} de={go} size={170} rot={-3} cor={AMA} />}
  </Palco>);
};

// 13 — rouba a bola do goleiro e faz o segundo... dois a zero
const s13 = (f) => {
  const ro = wt(13, 'rouba') - 3, se = wt(13, 'segundo') - 3, ze = wt(13, 'zero') - 3;
  const [gx, gy] = golBoca(1560, 1660);
  const rb = raioBola(700), xA = lerp(1400, 1260, smooth(ramp(f, ro, ro + 8)));
  const z = (1.14 + 0.06 * smooth(ramp(f, 0, se))) * (1 + 0.12 * pulse(f, ze, 10)) * (1 + 0.001 * f);
  return (<Palco cam={[lerp(1220, 1300, smooth(ramp(f, 0, se))), 1400 + kick(f, se, 1.1) * 12, z, null, kick(f, se, 1.1) * 2]} luz="noite">
    <Estadio f={f} luz="noite" torcida={T_FLA} pulo={f >= se ? 2 : 1} />
    <Gol x={1560} base={1660} estufa={ramp(f, se + 6, se + 12)} />
    <Atleta f={f} time={time('SANTOS')} num="1" x={lerp(1140, 1070, smooth(ramp(f, ro, ro + 10)))} y={1880} h={720} pele="#f0c9a2" seed={24} look={f >= ro ? 0.8 : -0.3} gesto={f >= ro ? 'cabeca' : 'cintura'} expr={f >= ro ? 'choque' : 'neutro'} />
    <Atleta f={f} time={FLA} num="10" x={xA} y={1960} h={780} {...R10} seed={10} chute={pulse(f, se - 3, 5)} gesto={f >= se + 8 ? 'comemora' : null} expr={f >= se + 4 ? 'sorriso' : 'curioso'} look={1} />
    {f < ro ? <Bola x={1190} y={1880 - raioBola(720)} r={raioBola(720)} f={f} />
      : f < se ? <Bola x={xA + 140} y={1960 - rb} r={rb} f={f} />
      : f < ze + 30 ? <BolaVoo f={f} de={se} duracao={10} x0={xA + 140} y0={1960 - rb} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={20} /> : null}
    {f >= ze - 1 && <Explosao f={f} x={1300} y={1000} de={ze} r={200} />}
    {f < ze - 1 ? <TextoPalco f={f} t="ROUBOU DO GOLEIRO" x={1260} y={900} de={Math.max(2, ro)} size={66} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="2 A 0" x={1300} y={1000} de={ze} size={190} rot={-4} cor={AMA} />}
  </Palco>);
};

// 14 — pergunta final
const s14 = (f) => {
  const tr = wt(14, 'traiu') - 3;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Vestiario cores={T_GRE} /></Palco>
    <Close f={f} {...TG} expr={f >= tr ? 'desconfiado' : 'curioso'} look={f >= tr ? 0 : -0.6} s={0.9 * (1 + 0.002 * f) * (1 + 0.08 * pulse(f, tr, 8))} />
    <Texto f={f} linhas={['TRAIU O', '*GRÊMIO*?']} y={400} size={140} de={2} stagger={3} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14];
