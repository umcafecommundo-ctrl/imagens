// HISTÓRIA EP. 6 (só registro interno) — "O Palmeiras tem Mundial?" Copa Rio 1951 e os 2 papéis da Fifa (19/12/2026 19h).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Vestiario, Prancheta, Pino, Seta,
  Coletiva, Mesa, Escritorio, Sala, Gol, golBoca, Goleiro, BolaVoo, Trofeu, Confete, wt, boca, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const INK = '#241726';
const PAL = time('PALMEIRAS'), JUV = time('JUVENTUS'), VAS = time('VASCO');
const SPO = {cores: ['#1a7a45', '#ffffff', '#111111'], faixa: 'h'}, EST = {cores: ['#c8102e', '#ffffff', '#ffffff'], faixa: 'v'};
const VERDAO = {pele: '#f0c9a2', cabelo: '#6b4423', penteado: 'curto', roupa: '#1b6b3a', calca: '#ffffff'};
const RIVAL = {pele: '#8a5a3c', cabelo: '#1b1410', penteado: 'longo', roupa: '#2b5fae', calca: '#2b2d3a'};
const CARTOLA = {pele: '#e4b48c', cabelo: '#8f8f98', penteado: 'curto', roupa: '#1d1b26', calca: '#1d1b26', oculos: true};
const NEUTRA = {pele: '#a86b45', cabelo: '#151010', penteado: 'coque', roupa: '#e2a02e', calca: '#2b2d3a', oculos: true};
const T_MIX = ['#ffffff', '#1b6b3a', '#111111', '#c8102e'];
const T_PAL = ['#1b6b3a', '#ffffff', '#0f5a30'];
const AMA = '#ffd640', VERM = '#ff5a4a', VERDE = '#8ff0a8';
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));
const zoomIn = (f, hit, a = 1.22, b = 1.04) => lerp(a, b, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));

// ---- objetos próprios
const Ok = () => <path d="M-120,10 L-35,100 L130,-90" stroke="#1f9a4a" strokeWidth={46} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
const Nao = () => <g stroke="#d8342c" strokeWidth={46} strokeLinecap="round"><line x1={-110} y1={-80} x2={110} y2={120} /><line x1={110} y1={-80} x2={-110} y2={120} /></g>;
const Folha = ({x, y, s = 1, rot = 0, children}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-190} y={-250} width={380} height={500} rx={14} fill="#fffaf0" stroke={INK} strokeWidth={10} />
  {[-190, -150, -110, 170, 210].map((v) => <line key={v} x1={-140} y1={v} x2={140} y2={v} stroke="#b9b4a6" strokeWidth={12} strokeLinecap="round" />)}{children}</g>);
const Tela = ({x, y, s = 1, children}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-380} y={-250} width={760} height={500} rx={30} fill="#2b2d3a" stroke={INK} strokeWidth={12} />
  <rect x={-345} y={-215} width={690} height={430} rx={12} fill="#f6f2e6" />
  <rect x={-345} y={-215} width={690} height={70} fill="#1d4fa8" />{children}
  <rect x={-90} y={250} width={180} height={70} fill="#3c4058" stroke={INK} strokeWidth={8} /><rect x={-200} y={310} width={400} height={30} rx={12} fill="#3c4058" stroke={INK} strokeWidth={8} /></g>);
const Tribunal = () => (<g>
  <rect x={0} y={0} width={2208} height={1560} fill="#7d4a2c" />
  {Array.from({length: 9}, (_, i) => <rect key={i} x={i * 250 - 10} y={120} width={220} height={1200} rx={10} fill={i % 2 ? '#93592f' : '#8a5230'} stroke="#5b331d" strokeWidth={9} />)}
  <rect x={0} y={60} width={2208} height={70} fill="#c9922e" stroke={INK} strokeWidth={8} />
  <rect x={0} y={1560} width={2208} height={648} fill="#5d3a4a" /><rect x={0} y={1545} width={2208} height={26} fill="#3f2230" />
</g>);
const Balanca = ({x, y, s = 1, f = 0, a0 = 7}) => {
  const a = a0 * Math.sin(f * 0.07), dy = 170 * Math.sin((a * Math.PI) / 180);
  const prato = (px, py) => (<g><path d={`M${px},${py} l-70,130 M${px},${py} l70,130`} stroke={INK} strokeWidth={7} fill="none" /><path d={`M${px - 90},${py + 130} h180 q-20,70 -90,70 q-70,0 -90,-70 z`} fill="#e2b04a" stroke={INK} strokeWidth={9} /></g>);
  return (<g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-13} y={-20} width={26} height={380} fill="#e2b04a" stroke={INK} strokeWidth={8} />
    <rect x={-100} y={350} width={200} height={36} rx={12} fill="#c9922e" stroke={INK} strokeWidth={8} />
    <line x1={-170} y1={-dy} x2={170} y2={dy} stroke={INK} strokeWidth={34} strokeLinecap="round" /><line x1={-170} y1={-dy} x2={170} y2={dy} stroke="#e2b04a" strokeWidth={18} strokeLinecap="round" />
    {prato(-170, -dy)}{prato(170, dy)}<circle cx={0} cy={0} r={26} fill="#f4d27a" stroke={INK} strokeWidth={8} />
  </g>);
};

// 0 — capa -> os dois papéis: ✓ e ✗
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_PAL} /></Palco>
    <Close f={f} {...VERDAO} expr={f < 14 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['O PALMEIRAS', 'TEM *MUNDIAL*?']} y={400} size={112} stagger={0} />
  </>);
  const pr = wt(0, 'primeiro') - 3, de = wt(0, 'depois') - 3, li = wt(0, 'lista') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, pr, li]), b = f >= de;
  return (<Palco cam={[lerp(b ? 1180 : 1000, b ? 1200 : 1040, smooth(ramp(g, 0, 40))), 1300 + kick(f, hit) * 14, lerp(1.3, 1.1, easeOut(ramp(g, 0, 14))) * (1 + 0.0016 * g) * (1 + 0.1 * pulse(f, li, 8)), null, kick(f, hit)]} luz="vivo">
    <Sala luz="dia" f={f} />
    <Pessoa f={f} x={700} y={1820} h={900} {...VERDAO} seed={5} look={0.6} gesto={b ? 'ombros' : 'segura'} expr={b ? 'preocupado' : 'sorriso'} />
    <Folha x={790} y={1500 - 20 * pop(f, CAPA)} s={0.6} rot={-6}><Ok /></Folha>
    {b && <Pessoa f={f} x={1600} y={1820} h={900} {...RIVAL} seed={8} flip look={-0.6} gesto="segura" expr="desconfiado" />}
    {b && <Folha x={1510} y={1500 + 200 * (1 - easeOut(ramp(f, de, de + 8)))} s={0.6} rot={6}><Nao /></Folha>}
    {f < li - 1 ? (f >= pr - 1 && <TextoPalco f={f} t="1º MUNDIAL" x={1030} y={760} de={pr} size={110} rot={-3} cor={AMA} />)
      : <TextoPalco f={f} t="FORA DA LISTA" x={1170} y={760} de={li} size={88} rot={-3} cor={VERM} />}
  </Palco>);
};

// 1 — 1951, Copa Rio, CBD
const s1 = (f) => {
  const an = wt(1, 'mil') - 3, ri = wt(1, 'Rio') - 3, cb = wt(1, 'CBD') - 3, hit = hitDe(f, [an, ri, cb]);
  return (<Palco cam={[lerp(1170, 1060, smooth(ramp(f, 0, 70))), 1300 + kick(f, hit) * 10, zoomIn(f, hit, 1.18, 1.0), null, kick(f, hit) * 0.7]} luz="sepia">
    <Telao f={f} luz="tarde" torcida={T_MIX} />
    {f < ri - 1 ? <TelaoTexto f={f} de={an} linhas={[['1951', 330]]} y={830} cor={AMA} /> : f < cb - 1 ? <TelaoTexto f={f} de={ri} linhas={[['COPA RIO', 220]]} y={830} cor={VERDE} />
      : <TelaoTexto f={f} de={cb} linhas={[['ORGANIZAÇÃO', 120], ['CBD', 200]]} y={720} cor="#ffffff" />}
    <Pessoa f={f} x={800} y={2040} h={780} {...CARTOLA} seed={7} look={0.6} gesto={f >= cb ? 'aponta' : 'cintura'} expr={f >= ri ? 'curioso' : 'neutro'} bone="#5b4632" />
    <Pessoa f={f} x={1400} y={2040} h={760} {...NEUTRA} seed={9} flip look={-0.5} gesto={f >= ri ? 'up' : 'maos_peito'} expr={f >= ri ? 'sorriso' : 'curioso'} />
  </Palco>);
};

// 2 — 8 campeões: 5 da Europa, 3 da América do Sul
const s2 = (f) => {
  const oi = wt(2, 'Oito') - 3, ci = wt(2, 'cinco') - 3, tr = wt(2, 'tres') - 3, hit = hitDe(f, [oi, ci, tr]);
  const EU = ['#2b5fae', '#ffffff'], AS = ['#1b6b3a', '#ffd640'];
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1200 + kick(f, hit) * 10, lerp(1.08, 0.98, easeOut(ramp(f, 0, 12))) * (1 + 0.0014 * f) * (1 + 0.07 * pulse(f, hit, 8)), null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    {[560, 830, 1100, 1370, 1640].map((x, i) => <Pino key={x} f={f} x={x} y={1000} cores={f >= ci ? EU : ['#d0d0d0', '#ffffff']} de={oi + i * 2} s={95} />)}
    {[830, 1100, 1370].map((x, i) => <Pino key={x} f={f} x={x} y={1380} cores={f >= tr ? AS : ['#d0d0d0', '#ffffff']} de={oi + 10 + i * 2} s={95} />)}
    {f < ci - 1 ? <TextoPalco f={f} t="8 CAMPEÕES" x={1104} y={700} de={oi} size={130} rot={-2} cor={AMA} />
      : f < tr - 1 ? <TextoPalco f={f} t="5 DA EUROPA" x={1104} y={700} de={ci} size={120} rot={-2} cor="#9cc4ff" />
      : <TextoPalco f={f} t="3 DA AMÉRICA DO SUL" x={1104} y={1700} de={tr} size={78} rot={-2} cor={VERDE} />}
  </Palco>);
};

// 3 — quem estava: Juventus, Sporting, Estrela Vermelha... Palmeiras e Vasco
const s3 = (f) => {
  const ju = wt(3, 'Juventus') - 3, sp = wt(3, 'Sporting') - 3, es = wt(3, 'Estrela') - 3, br = wt(3, 'Brasil') - 3, pa = wt(3, 'Palmeiras') - 3, va = wt(3, 'Vasco') - 3;
  const hit = hitDe(f, [ju, sp, es, pa, va]), bra = f >= br;
  const placa = f >= va ? ['VASCO', ['#111111', '#ffffff', '#111111']] : f >= pa ? ['PALMEIRAS', PAL.cores] : f >= es ? ['ESTRELA VERMELHA', EST.cores] : f >= sp ? ['SPORTING', SPO.cores] : ['JUVENTUS', ['#111111', '#ffffff', '#111111']];
  const pde = f >= va ? va : f >= pa ? pa : f >= es ? es : f >= sp ? sp : ju;
  return (<Palco cam={[lerp(1070, 1140, smooth(ramp(f, 0, 90))), 1380 + kick(f, hit) * 12, lerp(1.2, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0016 * f) * (1 + 0.08 * pulse(f, hit, 8)), null, kick(f, hit) * 0.7]} luz="sepia">
    <Estadio f={f} luz="dia" torcida={T_MIX} pulo={0.5} />
    {!bra && f >= ju && <Atleta f={f} time={JUV} num="9" x={640} y={2000 - 60 * (1 - easeOut(ramp(f, ju, ju + 8)))} h={800} seed={3} gesto="cintura" expr="desconfiado" look={0.5} pele="#f0c9a2" cabelo="#3a2414" />}
    {!bra && f >= sp && <Atleta f={f} time={SPO} num="7" x={1104} y={2000 - 60 * (1 - easeOut(ramp(f, sp, sp + 8)))} h={820} seed={4} gesto="punho" expr="bravo" look={0} pele="#e4b48c" cabelo="#1b1410" />}
    {!bra && f >= es && <Atleta f={f} time={EST} num="10" x={1570} y={2000 - 60 * (1 - easeOut(ramp(f, es, es + 8)))} h={800} seed={6} flip gesto="cintura" expr="neutro" look={-0.5} pele="#f0c9a2" cabelo="#6b4423" />}
    {bra && f >= pa && <Atleta f={f} time={PAL} num="10" x={820} y={2000} h={860} seed={5} gesto="comemora" expr="sorriso" look={0.5} pele="#c98d62" cabelo="#1b1410" />}
    {bra && f >= va && <Atleta f={f} time={VAS} num="8" x={1420} y={2000} h={850} seed={8} flip gesto="up" expr="sorriso" look={-0.5} pele="#8a5a3c" cabelo="#1b1410" />}
    {!(bra && f < pa) && <Placa nome={placa[0]} cores={placa[1]} x={1104} y={860} f={f} de={pde} size={placa[0].length > 12 ? 66 : 92} rot={-2} />}
    {bra && f < pa && <TextoPalco f={f} t="DO BRASIL..." x={1104} y={860} de={br} size={120} rot={-2} cor={AMA} />}
  </Palco>);
};

// 4 — final: Palmeiras x Juventus, ida 1 x 0
const s4 = (f) => {
  const fi = wt(4, 'final') - 3, id = wt(4, 'ida') - 3, ze = wt(4, 'zero') - 3, hit = hitDe(f, [fi, id, ze]), r = f >= ze;
  return (<Palco cam={[lerp(1050, 1150, smooth(ramp(f, 0, 70))), 1320 + kick(f, hit) * 12, zoomIn(f, hit, 1.2, 1.02), null, kick(f, hit)]} luz="sepia">
    <Telao f={f} luz="noite" torcida={T_MIX} />
    {f < id - 1 ? <TelaoTexto f={f} de={fi} linhas={[['FINAL', 170], ['PAL x JUV', 170]]} y={700} cor="#ffffff" />
      : f < ze - 1 ? <TelaoTexto f={f} de={id} linhas={[['JOGO DE IDA', 180]]} y={820} cor={VERDE} />
      : <TelaoTexto f={f} de={ze} linhas={[['1 x 0', 300]]} y={830} cor={AMA} />}
    <Atleta f={f} time={PAL} num="10" x={760} y={2040 - (r ? Math.abs(Math.sin((f - ze) * 0.3)) * 50 : 0)} h={820} seed={5} gesto={r ? 'comemora' : 'cintura'} expr={r ? 'sorriso' : 'curioso'} look={0.5} pele="#c98d62" cabelo="#1b1410" />
    <Atleta f={f} time={JUV} num="9" x={1450} y={2040} h={820} seed={3} flip gesto={r ? 'cabeca' : 'cintura'} expr={r ? 'preocupado' : 'desconfiado'} look={-0.5} pele="#f0c9a2" cabelo="#3a2414" />
  </Palco>);
};

// 5 — volta no Maracanã: Liminha empata, 2 x 2
const s5 = (f) => {
  const li = wt(5, 'Liminha') - 3, go = wt(5, 'gol') - 2, em = wt(5, 'empate') - 3, dd = wt(5, 'dois', 1) - 3, hit = hitDe(f, [li, go, dd]);
  const [bx, by] = golBoca(1360, 1560, 0.85), chegou = f >= li + 10;
  return (<Palco cam={[lerp(1000, 1180, smooth(ramp(f, 0, 60))), 1420 + kick(f, hit) * 14, lerp(1.22, 1.06, easeOut(ramp(f, 0, 14))) * (1 + 0.0016 * f) * (1 + 0.1 * pulse(f, go, 8)), null, kick(f, hit)]} luz="sepia">
    <Estadio f={f} luz="noite" torcida={T_MIX} pulo={chegou ? 1.2 : 0.4} />
    <Gol x={1360} base={1560} s={0.85} estufa={chegou ? Math.max(0, 1 - (f - li - 10) / 12) : 0} />
    <Goleiro f={f} time={JUV} x={chegou ? 1180 : 1330} base={1570} s={0.85} gesto={chegou ? 'cabeca' : 'cintura'} expr={chegou ? 'choque' : 'bravo'} />
    <Atleta f={f} time={PAL} num="9" x={780} y={2010} h={860} seed={5} chute={pulse(f, li, 5)} gesto={f >= em ? 'comemora' : null} expr={f >= em ? 'sorriso' : 'bravo'} look={0.7} pele="#c98d62" cabelo="#1b1410" />
    {f < li + 10 && <BolaVoo f={f} de={li} duracao={10} x0={900} y0={1960} x1={bx + 90} y1={by} r0={46} r1={18} arco={140} />}
    {f < dd - 1 ? (f >= li - 1 && <Placa nome="LIMINHA" cores={PAL.cores} x={1104} y={860} f={f} de={li} size={100} rot={-2} />)
      : <TextoPalco f={f} t="2 x 2" x={1104} y={860} de={dd} size={210} rot={-3} cor={AMA} />}
  </Palco>);
};

// 6 — Palmeiras fica com a taça
const s6 = (f) => {
  const pa = wt(6, 'Palmeiras') - 3, ta = wt(6, 'taca') - 3, hit = hitDe(f, [pa, ta]);
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.06), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.2, 1.04), null, kick(f, hit)]} luz="golden">
    <Vestiario cores={['#1b6b3a', '#ffffff', '#ffffff']} />
    <Trofeu x={1104} y={1180 - 60 * easeOut(ramp(f, ta, ta + 10))} h={430} rot={3 * Math.sin(f * 0.15)} />
    <Atleta f={f} time={PAL} num="10" x={700} y={1840 - Math.abs(Math.sin(f * 0.3)) * 45} h={820} seed={5} gesto="comemora" expr="sorriso" look={0.6} pele="#c98d62" cabelo="#1b1410" />
    <Atleta f={f} time={PAL} num="5" x={1510} y={1840 - Math.abs(Math.sin(f * 0.3 + 1)) * 45} h={800} seed={7} flip gesto="up" expr="sorriso" look={-0.6} pele="#f0c9a2" cabelo="#6b4423" />
    <Confete f={f} de={ta} />
    {f >= ta - 1 && <TextoPalco f={f} t="CAMPEÃO" x={1104} y={760} de={ta} size={160} rot={-3} cor={AMA} />}
  </Palco>);
};

// 7 — primeiro papel: 2014, em São Paulo
const s7 = (f) => {
  const pp = wt(7, 'papel') - 3, ca = wt(7, 'catorze') - 3, sp = wt(7, 'Sao') - 3, hit = hitDe(f, [pp, ca, sp]);
  return (<Palco cam={[lerp(1180, 1050, smooth(ramp(f, 0, 60))), 1250 + kick(f, hit) * 10, zoomIn(f, hit, 1.15, 1.0), null, kick(f, hit) * 0.7]} luz="vivo">
    <ContaBg />
    <Folha x={1104} y={1280 - 120 * (1 - easeOut(ramp(f, pp, pp + 10)))} s={1.15} rot={-4 + 2 * Math.sin(f * 0.08)}><Ok /></Folha>
    <Pessoa f={f} x={720} y={2000} h={800} {...CARTOLA} seed={7} look={0.6} gesto={f >= ca ? 'aponta' : 'cintura'} expr={f >= ca ? 'curioso' : 'neutro'} />
    {f < ca - 1 ? <TextoPalco f={f} t="PAPEL 1" x={1104} y={700} de={pp} size={140} rot={-2} cor={VERDE} />
      : f < sp - 1 ? <TextoPalco f={f} t="2014" x={1104} y={700} de={ca} size={200} rot={-2} cor={AMA} />
      : <Placa nome="SÃO PAULO" cores={['#2b2d3a', '#ffd640', '#2b2d3a']} x={1104} y={700} f={f} de={sp} size={100} rot={-2} />}
  </Palco>);
};

// 8 — Fifa aceita pedido da CBF
const s8 = (f) => {
  const fi = wt(8, 'Fifa') - 3, ac = wt(8, 'aceitou') - 3, cb = wt(8, 'CBF') - 3, hit = hitDe(f, [fi, ac, cb]);
  return (<Palco cam={[lerp(1050, 1150, smooth(ramp(f, 0, 50))), 1250 + kick(f, hit) * 10, zoomIn(f, hit, 1.2, 1.05), null, kick(f, hit) * 0.6]} luz="vivo">
    <Coletiva cores={['#1d4fa8', '#ffffff']} />
    <Pessoa f={f} x={1104} y={2060} h={1060} {...CARTOLA} seed={7} look={0} gesto={f >= ac ? 'acena' : 'maos_peito'} expr={f >= ac ? 'sorriso' : 'neutro'} boca={null} />
    <Mesa y={1720} />
    {f < cb - 1 ? <Placa nome="FIFA" cores={['#1d4fa8', '#ffffff', '#1d4fa8']} x={1104} y={760} f={f} de={fi} size={120} rot={-2} />
      : <Placa nome="PEDIDO DA CBF" cores={['#f6d32d', '#1a7a3c', '#1d4fa8']} x={1104} y={760} f={f} de={cb} size={88} rot={-2} />}
  </Palco>);
};

// 9 — reconhece como 1ª competição mundial de clubes
const s9 = (f) => {
  const re = wt(9, 'reconheceu') - 3, pr = wt(9, 'primeira') - 3, hit = hitDe(f, [re, pr]);
  return (<Palco cam={[lerp(1150, 1080, smooth(ramp(f, 0, 60))), 1150 + kick(f, hit) * 10, zoomIn(f, hit, 1.35, 1.2), null, kick(f, hit) * 0.6]} luz="golden">
    <Coletiva cores={['#1d4fa8', '#ffffff']} />
    <Trofeu x={1500} y={1480} h={360} rot={3 * Math.sin(f * 0.1)} />
    <Pessoa f={f} x={760} y={1880} h={880} {...CARTOLA} seed={7} look={0.5} gesto="aponta" expr={f >= pr ? 'sorriso' : 'curioso'} />
    <Folha x={1180} y={1000 - 80 * (1 - easeOut(ramp(f, re, re + 10)))} s={0.75} rot={-5}><Ok /></Folha>
    {f >= pr - 1 && <Texto f={f} linhas={['1ª COMPETIÇÃO', '*MUNDIAL* DE CLUBES']} y={360} size={104} de={pr} stagger={4} />}
  </Palco>);
};

// 10 — segundo papel: 2017
const s10 = (f) => {
  const de = wt(10, 'dezessete') - 3, pp = wt(10, 'papel') - 3, hit = hitDe(f, [de, pp]);
  return (<Palco cam={[lerp(1000, 1150, smooth(ramp(f, 0, 60))), 1250 + kick(f, hit) * 14, zoomIn(f, hit, 1.25, 1.06), null, kick(f, hit)]} luz="frio">
    <ContaBg />
    <Folha x={1250} y={1280 - 120 * (1 - easeOut(ramp(f, pp, pp + 10)))} s={1.15} rot={4 + 2 * Math.sin(f * 0.08)}>{f >= pp && <Nao />}</Folha>
    <Pessoa f={f} x={800} y={2000} h={820} {...VERDAO} seed={5} look={0.6} gesto={f >= pp ? 'cabeca' : 'cintura'} expr={f >= pp ? 'choque' : 'desconfiado'} />
    {f < pp - 1 ? <TextoPalco f={f} t="2017" x={1104} y={700} de={de} size={200} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="PAPEL 2" x={1104} y={700} de={pp} size={140} rot={-2} cor={VERM} />}
  </Palco>);
};

// 11 — Intercontinental 1960-2004
const s11 = (f) => {
  const ca = wt(11, 'campeoes') - 3, it = wt(11, 'Intercontinental') - 3, se = wt(11, 'sessenta') - 3, qu = wt(11, 'quatro') - 3, hit = hitDe(f, [ca, it, se, qu]);
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.04), 1200 + kick(f, hit) * 10, lerp(1.08, 0.98, easeOut(ramp(f, 0, 12))) * (1 + 0.0012 * f) * (1 + 0.07 * pulse(f, hit, 8)), null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    <Pino f={f} x={520} y={1250} cores={['#ffd640', '#ffffff']} de={se} rotulo="60" s={110} />
    <Seta f={f} a={[640, 1250]} b={[1560, 1250]} de={se + 4} duracao={Math.max(8, qu - se - 4)} />
    <Pino f={f} x={1690} y={1250} cores={['#ffd640', '#ffffff']} de={qu} rotulo="04" s={110} />
    <Trofeu x={1104} y={980} h={300 * pop(f, ca)} />
    {f < se - 1 ? (f >= it - 1 && <TextoPalco f={f} t="INTERCONTINENTAL" x={1104} y={1620} de={it} size={86} rot={-2} cor={AMA} />)
      : <TextoPalco f={f} t="1960 A 2004" x={1104} y={1620} de={qu} size={110} rot={-2} cor={VERDE} />}
  </Palco>);
};

// 12 — a Copa Rio ficou de fora
const s12 = (f) => {
  const ri = wt(12, 'Rio') - 3, fo = wt(12, 'fora') - 3, hit = hitDe(f, [ri, fo]);
  const x = 1 - easeOut(ramp(f, fo, fo + 6));
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 50))), 1260 + kick(f, hit) * 14, zoomIn(f, hit, 1.18, 1.03), null, kick(f, hit)]} luz="vivo">
    <Escritorio luz="dia" f={f} />
    <Tela x={1000} y={1000} s={1.25}>
      <text x={0} y={-160} textAnchor="middle" fontFamily="Archivo" fontSize={44} fill="#fff">LISTA OFICIAL</text>
      {[-80, 0].map((v) => <rect key={v} x={-290} y={v} width={520} height={34} rx={14} fill="#c9c4b4" />)}
      <text x={-290} y={130} fontFamily="Archivo" fontSize={64} fill={f >= fo ? '#b0aaa0' : INK}>COPA RIO</text>
      {f >= fo && <line x1={-300} y1={110} x2={20} y2={110} stroke="#d8342c" strokeWidth={16} strokeLinecap="round" />}
      {f >= fo && <g transform={`translate(180,110) scale(${0.6 + 1.6 * x})`}><Nao /></g>}
    </Tela>
    <Pessoa f={f} x={1640} y={2000} h={820} {...VERDAO} seed={5} flip look={-0.7} gesto={f >= fo ? 'cabeca' : 'aponta'} expr={f >= fo ? 'choque' : 'curioso'} />
    {f >= fo - 1 && <TextoPalco f={f} t="DE FORA" x={1000} y={1560} de={fo} size={150} rot={-3} cor={VERM} />}
  </Palco>);
};

// 13 — hoje: Intercontinental + Mundial da Fifa
const s13 = (f) => {
  const of = wt(13, 'oficial') - 3, it = wt(13, 'Intercontinental') - 3, mu = wt(13, 'Mundial') - 3, hit = hitDe(f, [of, it, mu]);
  return (<Palco cam={[lerp(1120, 1060, smooth(ramp(f, 0, 70))), 1200 + kick(f, hit) * 10, zoomIn(f, hit, 1.15, 1.0), null, kick(f, hit) * 0.6]} luz="tarde">
    <Escritorio luz="tarde" f={f} />
    <Folha x={1240} y={1100} s={1.45} rot={-2}>
      <text x={0} y={-180} textAnchor="middle" fontFamily="Archivo" fontSize={46} fill={INK}>LISTA DA FIFA</text>
      {f >= it && <g transform={`scale(${pop(f, it)})`}><text x={0} y={-40} textAnchor="middle" fontFamily="Archivo" fontSize={38} fill="#1d4fa8">INTERCONTINENTAL</text></g>}
      {f >= mu && <g transform={`scale(${pop(f, mu)})`}><text x={0} y={60} textAnchor="middle" fontFamily="Archivo" fontSize={44} fill="#1f9a4a">MUNDIAL DA FIFA</text></g>}
    </Folha>
    <Pessoa f={f} x={720} y={2000} h={860} {...NEUTRA} seed={9} look={0.6} gesto={f >= it ? 'aponta' : 'maos_peito'} expr={f >= mu ? 'desconfiado' : 'curioso'} />
  </Palco>);
};

// 14 — resposta: os 2 lados têm papel
const s14 = (f) => {
  const re = wt(14, 'Resposta') - 3, dl = wt(14, 'dois') - 3, ca = wt(14, 'cada') - 3, hit = hitDe(f, [re, dl, ca]);
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 10, lerp(1.0, 0.9, easeOut(ramp(f, 0, 14))) * (1 + 0.0014 * f) * (1 + 0.08 * pulse(f, hit, 8)), null, kick(f, hit) * 0.6]} luz="vivo">
    <Tribunal />
    <Balanca x={1104} y={1050} s={1.1} f={f} />
    <Pessoa f={f} x={640} y={1840} h={860} {...VERDAO} seed={5} look={0.5} gesto={f >= ca ? 'up' : 'segura'} expr={f >= ca ? 'sorriso' : 'curioso'} />
    <Folha x={700} y={1480} s={0.55} rot={-6}><Ok /></Folha>
    <Pessoa f={f} x={1570} y={1840} h={860} {...RIVAL} seed={8} flip look={-0.5} gesto={f >= ca ? 'up' : 'segura'} expr={f >= ca ? 'sorriso' : 'desconfiado'} />
    <Folha x={1510} y={1480} s={0.55} rot={6}><Nao /></Folha>
    {f >= dl - 1 && <Texto f={f} linhas={['2 LADOS,', '2 *PAPÉIS*']} y={330} size={120} de={dl} stagger={4} />}
  </Palco>);
};

// 15 — pergunta final
const s15 = (f) => {
  const mu = wt(15, 'Mundial') - 3;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Sala luz="tarde" f={f} /></Palco>
    <Close f={f} {...RIVAL} expr={f >= mu ? 'desconfiado' : 'curioso'} look={f >= mu ? 0 : -0.6} s={0.9 * (1 + 0.002 * f) * (1 + 0.08 * pulse(f, mu, 8))} />
    <Texto f={f} linhas={['VALE COMO', '*MUNDIAL*?']} y={400} size={130} de={2} stagger={3} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15];
