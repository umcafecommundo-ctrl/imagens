// HISTÓRIA EP. 12 (só registro interno) — Zico na Udinese (1983): "ou o Zico, ou a Áustria" (25/12/2026 19h).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Vestiario, Prancheta, Pino, Seta,
  Coletiva, Mesa, Escritorio, Sala, Rua, Confete, Gol, golBoca, Goleiro, Bola, BolaVoo, raioBola, Explosao, Foco,
  wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const INK = '#241726';
const FLA = time('FLAMENGO'), UDI = time('UDINESE'), MIL = time('MILAN'), JUV = time('JUVENTUS');
const ZICO = {pele: '#e8bf98', cabelo: '#2a1c12'};
const TORC = {pele: '#f0c9a2', cabelo: '#3a2414', penteado: 'curto', roupa: '#ffffff', calca: '#111111'};
const TORC2 = {pele: '#e4b48c', cabelo: '#6a3a1a', penteado: 'longo', roupa: '#111111', calca: '#2e3a52'};
const TORC3 = {pele: '#f3d2b0', cabelo: '#9a6a3a', penteado: 'curto', roupa: '#ffffff', calca: '#2e3a52', barba: true};
const DIR_U = {pele: '#f0c9a2', cabelo: '#5a5a62', penteado: 'curto', roupa: '#1d1b26', calca: '#1d1b26', oculos: true};
const DIR_F = {pele: '#c98e64', cabelo: '#1b1410', penteado: 'curto', roupa: '#c8102e', calca: '#1d1b26', barba: true};
const FED = {pele: '#f3d2b0', cabelo: '#2a1c12', penteado: 'careca', roupa: '#2a3a5a', calca: '#1d1b26', oculos: true};
const PERT = {pele: '#f0d0b0', cabelo: '#d8d8de', penteado: 'careca', roupa: '#2b2b33', calca: '#1d1b26', oculos: true, velho: true};
const T_UDI = ['#ffffff', '#111111', '#ffffff'], T_FLA = ['#c8102e', '#111111', '#c8102e'];
const AMA = '#ffd640', VERM = '#ff5a4a', VERDE = '#8ff0a8';
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));
const zoomIn = (f, hit, a = 1.22, b = 1.04) => lerp(a, b, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));

const Maleta = ({x, y, s = 1, aberta = 0}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  {aberta > 0 && [0, 1, 2, 3, 4].map((i) => <rect key={i} x={-200 + i * 70} y={-120 - 60 * aberta - (i % 2) * 30} width={150} height={80} rx={8} fill="#6fbf6a" stroke={INK} strokeWidth={7} transform={`rotate(${(i - 2) * 9})`} />)}
  <rect x={-250} y={-110} width={500} height={300} rx={22} fill="#6a4426" stroke={INK} strokeWidth={12} />
  <rect x={-80} y={-160} width={160} height={60} rx={20} fill="none" stroke={INK} strokeWidth={14} />
  <rect x={-40} y={-10} width={80} height={50} rx={8} fill="#e8c04a" stroke={INK} strokeWidth={8} /></g>);
// cartaz de protesto (texto curto, sem bandeira oficial)
const Cartaz = ({x, y, t, rot = 0, s = 1, cor = '#ffffff'}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-12} y={0} width={24} height={420} fill="#8a5a2a" stroke={INK} strokeWidth={6} />
  <rect x={-190} y={-150} width={380} height={170} rx={10} fill={cor} stroke={INK} strokeWidth={10} />
  <text x={0} y={-40} textAnchor="middle" fontFamily="Archivo" fontWeight={900} fontSize={84} fill={INK}>{t}</text></g>);
// mapa simples: duas regiões (ITÁLIA x ÁUSTRIA) e o ponto de Udine
const Mapa = ({f, de = 0, k = 0, dy = 250}) => (<g transform={`translate(0,${dy})`}>
  <path d="M260 700 L1200 620 L1300 900 L1120 1180 L980 1500 L760 1700 L520 1640 L420 1320 L300 1040 Z" fill="#7fbf7a" stroke={INK} strokeWidth={12} />
  <path d="M1200 620 L1980 560 L2040 860 L1700 980 L1300 900 Z" fill={k > 0 ? '#f2b0a0' : '#e8d8a8'} stroke={INK} strokeWidth={12} />
  <text x={700} y={1240} textAnchor="middle" fontFamily="Archivo" fontWeight={900} fontSize={92} fill={INK}>ITÁLIA</text>
  <text x={1660} y={790} textAnchor="middle" fontFamily="Archivo" fontWeight={900} fontSize={84} fill={INK}>ÁUSTRIA</text>
  <circle cx={1230} cy={880} r={30 + 10 * Math.sin(f * 0.3)} fill={VERM} stroke={INK} strokeWidth={8} />
  <text x={1230} y={980} textAnchor="middle" fontFamily="Archivo" fontWeight={900} fontSize={60} fill={INK}>UDINE</text>
  {k > 0 && <path d={`M1230 880 Q${1400} ${700 - 80 * k} ${lerp(1260, 1600, k)} ${lerp(860, 720, k)}`} fill="none" stroke={VERM} strokeWidth={18} strokeDasharray="30 20" />}
</g>);
// carimbo "TRAVADO"
const Carimbo = ({f, de, x, y}) => {
  if (f < de) return null;
  const s = lerp(2.2, 1, easeOut(ramp(f, de, de + 6)));
  return (<g transform={`translate(${x},${y}) rotate(-12) scale(${s})`} opacity={ramp(f, de, de + 3)}>
    <rect x={-330} y={-90} width={660} height={180} rx={20} fill="none" stroke="#d4282c" strokeWidth={18} />
    <text x={0} y={40} textAnchor="middle" fontFamily="Archivo" fontWeight={900} fontSize={120} fill="#d4282c">TRAVADO</text></g>);
};

// 0 — capa -> cidade italiana ameaçou trocar a Itália pela Áustria por causa do Zico
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Rua luz="dia" f={f} /></Palco>
    <Close f={f} {...TORC} expr={f < 14 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['TROCAR A ITÁLIA', 'PELA *ÁUSTRIA*?']} y={400} size={104} stagger={0} />
  </>);
  const au = wt(0, 'Austria') - 3, zi = wt(0, 'Zico') - 3, hit = hitDe(f, [CAPA, au, zi]);
  return (<Palco cam={[lerp(1260, 1320, smooth(ramp(f, CAPA, CAPA + 80))), 1250 + kick(f, hit) * 12, lerp(0.8, 0.7, easeOut(ramp(f, CAPA, CAPA + 14))) * (1 + 0.0016 * f) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="vivo">
    <ContaBg />
    <Mapa f={f} k={easeOut(ramp(f, au, au + 18))} />
    <Pessoa f={f} x={1750} y={1560} h={560} {...TORC} seed={3} flip look={-0.6} gesto={f >= zi ? 'cabeca' : 'aponta'} expr={f >= zi ? 'choque' : 'curioso'} />
    {f >= zi - 1 && <Placa nome="POR CAUSA DO ZICO" cores={FLA.cores} x={1300} y={720} f={f} de={zi} size={80} rot={-2} />}
  </Palco>);
};

// 1 — 1983, a pequena Udinese faz uma proposta pelo Zico
const s1 = (f) => {
  const tr = wt(1, 'tres') - 3, ud = wt(1, 'Udinese') - 3, pr = wt(1, 'proposta') - 3, hit = hitDe(f, [tr, ud, pr]);
  return (<Palco cam={[lerp(1140, 1070, smooth(ramp(f, 0, 80))), 1290 + kick(f, hit) * 12, zoomIn(f, hit, 1.16, 1.02), null, kick(f, hit)]} luz="vivo">
    <Escritorio luz="dia" f={f} />
    <Pessoa f={f} x={1000} y={1990} h={960} {...DIR_U} seed={4} look={0.5} gesto={f >= pr ? 'segura' : 'cintura'} expr={f >= pr ? 'sorriso' : 'curioso'} />
    {f >= pr - 4 && <g transform={`translate(1330,1330) rotate(${-8 + 4 * Math.sin(f * 0.2)}) scale(${pop(f, pr - 4)})`}>
      <rect x={-150} y={-190} width={300} height={380} rx={10} fill="#fffdf2" stroke={INK} strokeWidth={9} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-110} y={-140 + i * 60} width={i === 4 ? 120 : 220} height={18} rx={9} fill="#b8b0a0" />)}</g>}
    {f < ud - 1 ? <TextoPalco f={f} t="1983" x={1104} y={790} de={Math.max(2, tr)} size={220} rot={-2} cor={AMA} />
      : <Placa nome="UDINESE" cores={UDI.cores} x={1104} y={790} f={f} de={ud} size={120} rot={-2} />}
  </Palco>);
};

// 2 — o Flamengo aceita vender o seu maior ídolo... por uma fortuna
const s2 = (f) => {
  const fl = wt(2, 'Flamengo') - 3, fo = wt(2, 'fortuna') - 3, hit = hitDe(f, [fl, fo]);
  return (<Palco cam={[lerp(1070, 1130, smooth(ramp(f, 0, 70))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.12, 0.98), null, kick(f, hit)]} luz="vivo">
    <Vestiario cores={T_FLA} />
    <Atleta f={f} time={FLA} num="10" x={700} y={2040} h={880} {...ZICO} seed={10} look={0.5} gesto={f >= fo ? 'ombros' : 'cintura'} expr={f >= fo ? 'preocupado' : 'neutro'} />
    <Pessoa f={f} x={1560} y={2060} h={900} {...DIR_F} seed={5} flip look={-0.5} gesto={f >= fo ? 'comemora' : 'segura'} expr={f >= fo ? 'sorriso' : 'desconfiado'} />
    <Maleta x={1130} y={1700} s={0.95 * (1 + 0.1 * pulse(f, fo, 8))} aberta={easeOut(ramp(f, fo, fo + 10))} />
    {f < fo - 1 ? <Placa nome="FLAMENGO" cores={FLA.cores} x={1104} y={790} f={f} de={Math.max(2, fl)} size={120} rot={-2} />
      : <TextoPalco f={f} t="UMA FORTUNA" x={1104} y={790} de={fo} size={98} rot={-3} cor={VERDE} />}
  </Palco>);
};

// 3 — antes disso, até o Milan já tinha tentado levar o Galinho
const s3 = (f) => {
  const mi = wt(3, 'Milan') - 3, ga = wt(3, 'Galinho') - 3, hit = hitDe(f, [mi, ga]), a = smooth(ramp(f, mi, mi + 18));
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 90))), 1240 + kick(f, hit) * 10, lerp(0.98, 0.9, easeOut(ramp(f, 0, 12))) * (1 + 0.0016 * f) * (1 + 0.08 * pulse(f, hit, 8)), null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    <Pino f={f} x={1104} y={1330} cores={FLA.cores} de={0} rotulo="10" s={115} />
    <Pino f={f} x={lerp(520, 860, a)} y={1330} cores={MIL.cores} de={0} rotulo="M" s={100} />
    <Seta f={f} a={[560, 1180]} b={[960, 1260]} de={mi} duracao={12} />
    {f < ga - 1 ? <Placa nome="MILAN" cores={MIL.cores} x={1104} y={780} f={f} de={Math.max(2, mi)} size={130} rot={-2} />
      : <TextoPalco f={f} t="JÁ TINHA TENTADO" x={1104} y={780} de={ga} size={78} rot={-3} cor={AMA} />}
  </Palco>);
};

// 4 — mas aí, de repente... a Federação Italiana trava o negócio
const s4 = (f) => {
  const fe = wt(4, 'Federacao') - 3, tr = wt(4, 'trava') - 3, hit = hitDe(f, [fe, tr]);
  return (<Palco cam={[lerp(1140, 1080, smooth(ramp(f, 0, 70))), 1290 + kick(f, hit) * 14, zoomIn(f, hit, 1.16, 1.02), null, kick(f, hit)]} luz="frio">
    <Coletiva cores={['#1f5fbf', '#ffffff']} />
    <Pessoa f={f} x={1104} y={2040} h={980} {...FED} seed={6} look={0} gesto={f >= tr ? 'punho' : 'maos_peito'} expr={f >= tr ? 'bravo' : 'desconfiado'} />
    <Mesa y={1740} />
    <Carimbo f={f} de={tr} x={1104} y={1620} />
    {f < tr - 1 && <TextoPalco f={f} t="FEDERAÇÃO" x={1104} y={790} de={Math.max(2, fe)} size={130} rot={-2} cor="#ffffff" />}
  </Palco>);
};

// 5 — em Udine, a torcida não aceita perder o craque... e vai pra praça protestar
const s5 = (f) => {
  const ud = wt(5, 'Udine') - 3, pr = wt(5, 'praca') - 3, hit = hitDe(f, [ud, pr]);
  const pulo = (i) => f >= pr ? Math.abs(Math.sin(f * 0.3 + i)) * 40 : 0;
  return (<Palco cam={[lerp(1150, 1060, smooth(ramp(f, 0, 90))), 1330 + kick(f, hit) * 12, zoomIn(f, hit, 1.12, 0.98), null, kick(f, hit)]} luz="tarde">
    <Rua luz="tarde" f={f} scroll={f * 2} />
    <Pessoa f={f} x={560} y={1800 - pulo(0)} h={860} {...TORC2} seed={7} look={0.4} gesto={f >= pr ? 'punho' : 'cintura'} expr={f >= pr ? 'bravo' : 'preocupado'} />
    <Pessoa f={f} x={1104} y={1810 - pulo(1)} h={900} {...TORC} seed={8} look={0} gesto={f >= pr ? 'up' : 'ombros'} expr={f >= pr ? 'bravo' : 'preocupado'} />
    <Pessoa f={f} x={1650} y={1800 - pulo(2)} h={860} {...TORC3} seed={9} flip look={-0.4} gesto={f >= pr ? 'punho' : 'cabeca'} expr={f >= pr ? 'bravo' : 'choque'} />
    {f >= pr && <Cartaz x={1560} y={880 - pulo(1) * 0.5} t="ZICO!" rot={6} s={pop(f, pr)} />}
    {f < pr - 1 ? <TextoPalco f={f} t="UDINE" x={1104} y={780} de={Math.max(2, ud)} size={190} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="PROTESTO" x={1104} y={780} de={pr} size={140} rot={-3} cor={AMA} />}
  </Palco>);
};

// 6 — o grito era um só: ou o Zico... ou a Áustria!
const s6 = (f) => {
  const zi = wt(6, 'Zico') - 3, au = wt(6, 'Austria') - 3, hit = hitDe(f, [zi, au]);
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 80))), 1330 + kick(f, hit) * 14, zoomIn(f, hit, 1.18, 1.02), null, kick(f, hit) * 1.4]} luz="noite">
    <Estadio f={f} luz="noite" torcida={T_UDI} pulo={f >= au ? 2.2 : 1.2} />
    <Pessoa f={f} x={760} y={2060 - Math.abs(Math.sin(f * 0.35)) * 40} h={900} {...TORC} seed={8} look={0.5} gesto="up" expr={f >= au ? 'bravo' : 'curioso'} boca={0.6 + 0.4 * Math.sin(f * 0.5)} />
    <Pessoa f={f} x={1450} y={2060 - Math.abs(Math.sin(f * 0.35 + 1)) * 40} h={880} {...TORC2} seed={7} flip look={-0.5} gesto="punho" expr={f >= au ? 'bravo' : 'sorriso'} boca={0.6 + 0.4 * Math.sin(f * 0.5 + 1)} />
    {f < au - 1 ? <TextoPalco f={f} t="OU O ZICO..." x={1104} y={800} de={Math.max(2, zi)} size={160} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="...OU A ÁUSTRIA!" x={1104} y={800} de={au} size={84} rot={-3} cor={VERM} />}
  </Palco>);
};

// 7 — aquela região já tinha sido do império austríaco
const s7 = (f) => {
  const re = wt(7, 'regiao') - 3, au = wt(7, 'austriaco') - 3, hit = hitDe(f, [re, au]);
  return (<Palco cam={[lerp(1360, 1300, smooth(ramp(f, 0, 90))), 1260 + kick(f, hit) * 10, zoomIn(f, hit, 0.9, 0.8), null, kick(f, hit) * 0.6]} luz="tarde">
    <ContaBg />
    <Mapa f={f} k={0} />
    {f >= au && <path transform="translate(0,250)" d="M1200 620 L1980 560 L2040 860 L1700 980 L1300 900 L1120 1180 L1060 1000 Z" fill="#d4a050" opacity={0.55 * ramp(f, au, au + 8)} stroke={INK} strokeWidth={10} />}
    {f < au - 1 ? <TextoPalco f={f} t="ESSA REGIÃO" x={1320} y={760} de={Math.max(2, re)} size={120} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="JÁ FOI AUSTRÍACA" x={1320} y={760} de={au} size={92} rot={-3} cor={AMA} />}
  </Palco>);
};

// 8 — ou seja: sem o Zico... Udine queria virar Áustria (close)
const s8 = (f) => {
  const au = wt(8, 'Austria') - 3;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.003 * f)]} luz="tarde" desfoque={14}><Rua luz="tarde" f={f} /></Palco>
    <Close f={f} {...TORC3} expr={f >= au ? 'desconfiado' : 'curioso'} look={f >= au ? 0 : 0.6} s={0.92 * (1 + 0.003 * f) * (1 + 0.08 * pulse(f, au, 8))} />
    {f < au - 1 ? <Texto f={f} linhas={['SEM O ZICO...']} y={400} size={130} de={0} stagger={0} />
      : <Texto f={f} linhas={['UDINE VIRA', '*ÁUSTRIA*']} y={400} size={140} de={au} stagger={0} />}
  </>);
};

// 9 — a briga chega até o presidente da Itália, Sandro Pertini
const s9 = (f) => {
  const pr = wt(9, 'presidente') - 3, pe = wt(9, 'Pertini') - 3, hit = hitDe(f, [pr, pe]);
  return (<Palco cam={[lerp(1080, 1130, smooth(ramp(f, 0, 80))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.14, 1.0), null, kick(f, hit)]} luz="vivo">
    <Coletiva cores={['#1a7a3c', '#ffffff']} />
    <Pessoa f={f} x={1104} y={2040} h={960} {...PERT} seed={12} look={0} gesto={f >= pe ? 'acena' : 'maos_peito'} expr={f >= pe ? 'sorriso' : 'curioso'} />
    <Mesa y={1740} />
    {f < pe - 1 ? <TextoPalco f={f} t="PRESIDENTE DA ITÁLIA" x={1104} y={790} de={Math.max(2, pr)} size={72} rot={-2} cor="#ffffff" />
      : <Placa nome="SANDRO PERTINI" cores={['#1a7a3c', '#ffffff', '#ffffff']} x={1104} y={790} f={f} de={pe} size={78} rot={-2} />}
  </Palco>);
};

// 10 — ele diz que queria ver o Zico jogando no Campeonato Italiano
const s10 = (f) => {
  const zi = wt(10, 'Zico') - 3, it = wt(10, 'Italiano') - 3, hit = hitDe(f, [zi, it]);
  return (<Palco cam={[lerp(1140, 1070, smooth(ramp(f, 0, 80))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.16, 1.02), null, kick(f, hit)]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <Pessoa f={f} x={760} y={1800} h={940} {...PERT} seed={12} look={0.5} gesto={f >= it ? 'aponta' : 'cintura'} expr={f >= it ? 'sorriso' : 'curioso'} />
    {f >= zi - 4 && <g transform={`translate(1420,1180) scale(${pop(f, zi - 4)})`}>
      <rect x={-300} y={-220} width={600} height={440} rx={30} fill="#2b2b33" stroke={INK} strokeWidth={12} />
      <rect x={-260} y={-185} width={520} height={370} rx={18} fill="#3a8a4a" />
      <Atleta f={f} time={UDI} num="10" x={0} y={170} h={320} {...ZICO} seed={10} gesto="comemora" expr="sorriso" look={0} />
    </g>}
    {f < it - 1 ? <TextoPalco f={f} t="QUERIA O ZICO" x={1104} y={790} de={Math.max(2, zi)} size={110} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="NA ITÁLIA" x={1104} y={790} de={it} size={130} rot={-3} cor="#ffffff" />}
  </Palco>);
};

// 11 — depois de toda essa confusão... o negócio é liberado (resposta)
const s11 = (f) => {
  const li = wt(11, 'liberado') - 3, g = Math.max(0, f - li);
  return (<Palco cam={[1104, 1320 + kick(f, li) * 14, (f >= li ? lerp(1.3, 1.1, easeOut(ramp(g, 0, 12))) : 1.14) * (1 + 0.002 * f), null, kick(f, li)]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={T_UDI} pulo={f >= li ? 2 : 0.6} />
    <Atleta f={f} time={UDI} num="10" x={1104} y={2020 - (f >= li ? Math.abs(Math.sin(g * 0.3)) * 50 : 0)} h={900} {...ZICO} seed={10} gesto={f >= li ? 'comemora' : 'cintura'} expr={f >= li ? 'sorriso' : 'preocupado'} look={0} />
    {f >= li && <Confete f={f} x={1104} y={400} de={li} n={100} larg={1500} seed="s11" />}
    {f < li - 1 ? <TextoPalco f={f} t="E DEPOIS..." x={1104} y={790} de={2} size={150} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="LIBERADO!" x={1104} y={790} de={li} size={120} rot={-3} cor={VERDE} />}
  </Palco>);
};

// 12 — na primeira temporada, o Zico faz... dezenove gols no Italiano
const s12 = (f) => {
  const go = wt(12, 'dezenove') - 3, H = 880, rb = raioBola(H), X = 760;
  const ch = Math.max(0, go - 12), d = Math.max(9, go - ch);
  const [gx, gy] = golBoca(1560, 1660), bx0 = X + H * 0.13 + 30, by0 = 2010 - rb;
  const z = lerp(1.05, 1.22, smooth(ramp(f, 0, ch))) * (1 + 0.12 * pulse(f, go, 10)) * (1 + 0.001 * f);
  const cx = f >= ch ? lerp(1100, gx - 120, smooth(ramp(f, ch, go))) : 1100;
  return (<Palco cam={[cx, lerp(1500, 1380, smooth(ramp(f, ch, go))) + kick(f, go, 1.1) * 12, z, null, kick(f, go, 1.1) * 2]} luz="dia">
    <Estadio f={f} luz="dia" torcida={T_UDI} pulo={f >= go ? 2 : 1} />
    <Gol x={1560} base={1660} estufa={ramp(f, go, go + 6)} />
    <Goleiro f={f} time={time('ROMA')} x={1540} base={1660} gesto={f >= ch + 4 ? 'up' : 'cintura'} expr={f >= go ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={UDI} num="10" x={X} y={2010} h={H} {...ZICO} seed={10} chute={pulse(f, ch - 3, 5)} gesto={f >= go + 4 ? 'comemora' : null} expr={f >= go + 2 ? 'sorriso' : 'bravo'} look={1} />
    {f < ch ? <Bola x={bx0} y={by0} r={rb} f={f} /> : f < go + 30 ? <BolaVoo f={f} de={ch} duracao={d} x0={bx0} y0={by0} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={90} /> : null}
    {f >= go && <><Explosao f={f} x={cx} y={1000} de={go} r={200} /><TextoPalco f={f} t="19 GOLS" x={cx} y={1000} de={go} size={170} rot={-4} cor={AMA} /></>}
    {f < go - 1 && <TextoPalco f={f} t="1ª TEMPORADA" x={1100} y={800} de={2} size={84} rot={-2} cor="#ffffff" />}
  </Palco>);
};

// 13 — só um a menos que o artilheiro do campeonato, o francês Platini
const s13 = (f) => {
  const um = wt(13, 'um') - 3, pl = wt(13, 'Platini') - 3, hit = hitDe(f, [um, pl]);
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 80))), 1330 + kick(f, hit) * 12, zoomIn(f, hit, 1.18, 1.02), null, kick(f, hit)]} luz="noite">
    <Telao f={f} luz="noite" torcida={T_UDI} />
    {f < pl - 1 ? <TelaoTexto f={f} de={Math.max(2, um)} linhas={[['ZICO 19', 150], ['1 A MENOS', 110]]} y={740} cor={AMA} />
      : <TelaoTexto f={f} de={pl} linhas={[['ARTILHEIRO', 110], ['20 GOLS', 150]]} y={740} cor="#ffffff" />}
    <Atleta f={f} time={UDI} num="10" x={780} y={2080} h={840} {...ZICO} seed={10} look={0.5} gesto={f >= pl ? 'ombros' : 'punho'} expr={f >= pl ? 'curioso' : 'sorriso'} />
    <Atleta f={f} time={JUV} num="10" x={1430} y={2080} h={860} pele="#f0d0b0" cabelo="#4a2a14" seed={21} flip look={-0.5} gesto={f >= pl ? 'acena' : 'cintura'} expr={f >= pl ? 'sorriso' : 'desconfiado'} />
    {f >= pl && <Placa nome="PLATINI" cores={['#1d2f6b', '#ffffff', '#ffffff']} x={1300} y={1080} f={f} de={pl} size={70} rot={2} />}
  </Palco>);
};

// 14 — no fim, a Áustria ficou sem Udine... e Udine ficou com o Zico
const s14 = (f) => {
  const au = wt(14, 'Austria') - 3, zi = wt(14, 'Zico', 0) - 3, hit = hitDe(f, [au, zi]);
  const zz = f >= zi ? Math.abs(Math.sin((f - zi) * 0.3)) * 50 : 0;
  return (<Palco cam={[lerp(1080, 1130, smooth(ramp(f, 0, 90))), 1330 + kick(f, hit) * 12, zoomIn(f, hit, 1.14, 0.98), null, kick(f, hit)]} luz="golden">
    <Rua luz="tarde" f={f} scroll={-f * 2} />
    <Pessoa f={f} x={520} y={1800 - zz} h={840} {...TORC2} seed={7} look={0.5} gesto={f >= zi ? 'comemora' : 'ombros'} expr={f >= zi ? 'sorriso' : 'curioso'} />
    <Atleta f={f} time={UDI} num="10" x={1104} y={1810 - zz} h={900} {...ZICO} seed={10} gesto={f >= zi ? 'up' : 'acena'} expr="sorriso" look={0} />
    <Pessoa f={f} x={1690} y={1800 - zz} h={840} {...TORC} seed={8} flip look={-0.5} gesto={f >= zi ? 'comemora' : 'cintura'} expr={f >= zi ? 'sorriso' : 'desconfiado'} />
    {f >= zi && <Confete f={f} x={1104} y={400} de={zi} n={90} larg={1500} seed="s14" />}
    {f < zi - 1 ? <TextoPalco f={f} t="ÁUSTRIA SEM UDINE" x={1104} y={790} de={Math.max(2, au)} size={84} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="UDINE COM O ZICO" x={1104} y={790} de={zi} size={74} rot={-3} cor={AMA} />}
  </Palco>);
};

// 15 — pergunta final
const s15 = (f) => {
  const pa = wt(15, 'pais') - 3;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_UDI} /></Palco>
    <Close f={f} {...TORC} expr={f >= pa ? 'desconfiado' : 'curioso'} look={f >= pa ? 0 : -0.6} s={0.9 * (1 + 0.002 * f) * (1 + 0.08 * pulse(f, pa, 8))} />
    <Texto f={f} linhas={['TROCARIA', 'DE *PAÍS*?']} y={400} size={130} de={2} stagger={3} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15];
