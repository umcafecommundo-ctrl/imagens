// HISTÓRIA EP. 17 (só registro interno) — Ronaldo 2008: 4 meses treinando na Gávea... e assinou com o Corinthians (30/12/2026 12h).
// Tom neutro entre torcidas. Sem escudo e sem rosto real: Ronaldo = boneco genérico + placa; dirigentes = bonecos genéricos de terno.
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Torcida, Telao, TelaoTexto, Vestiario, Prancheta, Pino, Seta,
  Coletiva, Mesa, Escritorio, Calendario, Confete, Trofeu, Pufe, Gol, Goleiro, Bola, BolaVoo, LinhasVel,
  wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const INK = '#241726';
const FLA = time('FLAMENGO');
const COR = time('CORINTHIANS');
const MIL = time('MILAN');
const INT = time('INTERNACIONAL');
const AMA = '#ffd640', VERM = '#ff5a4a';
const CAPA = 36;
const T_FLA = ['#c8102e', '#111111', '#ffffff'];
const T_COR = ['#ffffff', '#111111', '#e6e6e6'];
const T_MIX = ['#c8102e', '#111111', '#ffffff', '#e6e6e6'];
const RON = {pele: '#c98e64', cabelo: '#1a1410', penteado: 'careca', seed: 9};
const TORF = {pele: '#f0c9a2', cabelo: '#2a1a10', penteado: 'curto', roupa: '#c8102e', calca: '#2e3a52'};
const TORC = {pele: '#8a5a3c', cabelo: '#141010', penteado: 'curto', roupa: '#ffffff', calca: '#2e3a52'};
const RONC = {pele: '#c98e64', cabelo: '#1a1410', penteado: 'careca', roupa: '#2a2a34', calca: '#2a2a34'};
const DIRF = {pele: '#f3d2b0', cabelo: '#8a8a90', penteado: 'curto', roupa: '#2a2a34', calca: '#2a2a34', oculos: true, velho: true};
const DIRC = {pele: '#e4b48c', cabelo: '#3a2a20', penteado: 'curto', roupa: '#1a1a22', calca: '#1a1a22', barba: true};
const J = (i) => ({pele: ['#f0c9a2', '#c98e64', '#8a5a3c', '#e4b48c', '#5a3420', '#f3d2b0'][i % 6], cabelo: ['#1a1410', '#3a2414', '#141010'][i % 3], penteado: i % 4 === 3 ? 'careca' : 'curto', seed: 80 + i});
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));
const zoomIn = (f, hit, a = 1.22, b = 1.04) => lerp(a, b, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
const cam = (f, hit, x0, x1, y, a, b) => [lerp(x0, x1, smooth(ramp(f, 0, 90))), y + kick(f, hit) * 12, zoomIn(f, hit, a, b), null, kick(f, hit)];

// contrato genérico
const Papel = ({x, y, s = 1, rot = 0, titulo = 'CONTRATO', x_vermelho = 0, assinado = false}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-300} y={-400} width={600} height={800} rx={12} fill="#f6f1e4" stroke={INK} strokeWidth={10} />
  <text x={0} y={-280} textAnchor="middle" fontFamily="Archivo" fontWeight="900" fontSize={70} fill="#3a2a1a">{titulo}</text>
  {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={-230} y={-200 + i * 60} width={i % 3 === 2 ? 300 : 460} height={16} rx={8} fill="#c4b8a0" />)}
  <line x1={-200} y1={300} x2={200} y2={300} stroke={INK} strokeWidth={6} />
  {assinado && <path d="M-180 290 C-120 220 -80 330 -20 270 S 80 230 160 280" fill="none" stroke="#1f3f9a" strokeWidth={10} strokeLinecap="round" />}
  {x_vermelho > 0 && <g opacity={x_vermelho}><line x1={-260} y1={-360} x2={260} y2={360} stroke="#e02020" strokeWidth={40} strokeLinecap="round" /><line x1={260} y1={-360} x2={-260} y2={360} stroke="#e02020" strokeWidth={40} strokeLinecap="round" /></g>}
</g>);
// microfone de podcast
const Microfone = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-12} y={0} width={24} height={220} fill="#3a3a44" stroke={INK} strokeWidth={6} />
  <rect x={-55} y={-150} width={110} height={170} rx={55} fill="#5a5a66" stroke={INK} strokeWidth={8} />
  {[0, 1, 2].map((i) => <line key={i} x1={-40} y1={-110 + i * 40} x2={40} y2={-110 + i * 40} stroke="#2a2a30" strokeWidth={6} />)}
</g>);

// 0 — capa -> 4 meses no Flamengo... e assinou com o Corinthians
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="dia" desfoque={14}><Estadio f={f} luz="dia" torcida={T_MIX} /></Palco>
    <Close f={f} {...TORF} expr={f < 14 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['4 MESES NO *FLA*...', 'E FOI PRO *CORINTHIANS*']} y={400} size={92} stagger={0} />
  </>);
  const qu = wt(0, 'quatro') - 3, co = wt(0, 'Corinthians') - 3, hit = hitDe(f, [CAPA, qu, co]);
  const tim = f >= co ? COR : FLA;
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, CAPA, CAPA + 80))), 1330 + kick(f, hit) * 12, lerp(1.2, 1.0, easeOut(ramp(f, CAPA, CAPA + 14))) * (1 + 0.0016 * f) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={f >= co ? T_COR : T_FLA} pulo={f >= co ? 2 : 1} />
    {f >= co - 2 && f < co + 8 && <Pufe f={f} x={1104} y={1500} de={co - 2} r={320} />}
    <Atleta f={f} time={tim} num="9" x={1104} y={2040} h={900} {...RON} look={f >= co ? 0.4 : -0.3}
      gesto={f >= co ? 'acena' : f >= qu ? 'cintura' : 'maos_peito'} expr={f >= co ? 'sorriso' : 'curioso'} />
    {f < qu - 1 ? <Placa nome="RONALDO" cores={['#ffd640', '#241726']} x={1104} y={760} f={f} de={CAPA} size={110} rot={2} />
      : f < co - 1 ? <TextoPalco f={f} t="4 MESES" x={1104} y={760} de={qu} size={150} rot={-2} cor="#ffffff" />
      : <Placa nome="CORINTHIANS" cores={COR.cores} x={1104} y={760} f={f} de={co} size={100} rot={-3} />}
  </Palco>);
};

// 1 — 2008, ainda no Milan, machuca o joelho esquerdo (estádio à noite)
const s1 = (f) => {
  const mi = wt(1, 'Milan') - 3, jo = wt(1, 'joelho') - 3, hit = hitDe(f, [mi, jo]);
  return (<Palco cam={cam(f, hit, 1150, 1060, 1360, 1.2, 1.04)} luz="noite">
    <Estadio f={f} luz="noite" torcida={['#c8102e', '#111111']} />
    <Atleta f={f} time={MIL} num="99" x={1000} y={2040 - (f >= jo ? 0 : 0)} h={880} {...RON} look={0.5}
      gesto={f >= jo ? 'cabeca' : f >= mi ? 'run' : 'cintura'} run={f >= mi && f < jo - 2} expr={f >= jo ? 'medo' : f >= mi ? 'curioso' : 'neutro'} tilt={f >= jo ? 10 : 0} />
    {f >= mi && f < jo - 2 && <LinhasVel f={f} x={1000} y={2040} h={880} />}
    <Atleta f={f} time={MIL} num="8" x={1640} y={1990} h={780} {...J(1)} flip look={-0.6} gesto={f >= jo ? 'maos_peito' : 'cintura'} expr={f >= jo ? 'preocupado' : 'neutro'} />
    {f < jo - 1 ? <Placa nome="MILAN · 2008" cores={MIL.cores} x={1104} y={780} f={f} de={2} size={100} rot={-2} />
      : <TextoPalco f={f} t="JOELHO!" x={1104} y={780} de={jo} size={140} rot={-3} cor={VERM} />}
  </Palco>);
};

// 2 — sai do Milan sem contrato; vai se recuperar onde? Na Gávea (escritório + contrato com X)
const s2 = (f) => {
  const co = wt(2, 'contrato') - 3, on = wt(2, 'onde') - 3, ga = wt(2, 'Gavea') - 3, hit = hitDe(f, [co, on, ga]);
  return (<><Palco cam={cam(f, hit, 1060, 1150, 1300, 1.12, 0.98)} luz="dia">
    <Escritorio luz="dia" f={f} />
    <Pessoa f={f} x={880} y={2000} h={940} {...RONC} look={0.6} gesto={f >= ga ? 'aponta' : f >= on ? 'ombros' : 'cintura'} expr={f >= ga ? 'sorriso' : f >= co ? 'preocupado' : 'neutro'} />
    {f < ga - 1 && <Papel x={1420} y={1300} s={0.7 * pop(f, 2)} rot={5 + 2 * Math.sin(f * 0.12)} x_vermelho={easeOut(ramp(f, co, co + 6))} />}
    {f < on - 1 ? <TextoPalco f={f} t="SEM CONTRATO" x={1104} y={760} de={Math.max(2, co)} size={100} rot={-2} cor="#ffffff" />
      : f < ga - 1 ? <TextoPalco f={f} t="ONDE?" x={1104} y={760} de={on} size={150} rot={-3} cor={AMA} /> : null}
  </Palco>{f >= ga - 1 && <Texto f={f} linhas={['NA *GÁVEA*']} y={520} size={140} de={ga} stagger={0} />}</>);
};

// 3 — treina no Flamengo 4 meses... mas não assina nada (treino no campo)
const s3 = (f) => {
  const qu = wt(3, 'quatro') - 3, na = wt(3, 'nada') - 3, hit = hitDe(f, [qu, na]);
  const corre = f < 40;
  return (<Palco cam={[lerp(980, 1200, smooth(ramp(f, 0, 90))), 1380 + kick(f, hit) * 12, zoomIn(f, hit, 1.15, 1.0), null, kick(f, hit)]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={['#c9c2b0', '#b8b0a0']} />
    <Pino f={f} x={1600} y={1820} cores={['#ff8a1f', '#ffffff']} de={2} rotulo="" s={60} />
    <Pino f={f} x={1800} y={1860} cores={['#ff8a1f', '#ffffff']} de={4} rotulo="" s={60} />
    <Atleta f={f} time={FLA} num="" x={corre ? lerp(600, 1000, ramp(f, 0, 40)) : 1000} y={2040} h={880} {...RON} look={f >= na ? 0 : 1}
      run={corre} gesto={f >= na ? 'ombros' : f >= qu ? 'punho' : 'cintura'} expr={f >= na ? 'desconfiado' : f >= qu ? 'sorriso' : 'curioso'} />
    {corre && <LinhasVel f={f} x={lerp(600, 1000, ramp(f, 0, 40))} y={2040} h={880} />}
    <Bola x={(corre ? lerp(600, 1000, ramp(f, 0, 40)) : 1000) + 130} y={2020} r={46} f={f} />
    {f < na - 1 ? <TextoPalco f={f} t="4 MESES" x={1104} y={780} de={Math.max(2, qu)} size={150} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="SEM ASSINAR" x={1104} y={780} de={na} size={88} rot={-3} cor="#ffffff" />}
  </Palco>);
};

// 4 — anos depois contou: tinha certeza absoluta que ia jogar ali (podcast)
const s4 = (f) => {
  const an = wt(4, 'Anos') - 3, ce = wt(4, 'certeza') - 3, al = wt(4, 'ali') - 3, hit = hitDe(f, [ce, al]);
  return (<><Palco cam={cam(f, hit, 1120, 1060, 1420, 1.4, 1.22)} luz="noite_fab">
    <Coletiva cores={['#3a2a5a', '#ffd640']} />
    <Pessoa f={f} x={900} y={1990} h={940} {...RONC} look={0.4} gesto={f >= al ? 'maos_peito' : f >= ce ? 'punho' : 'cintura'} expr={f >= ce ? 'sorriso' : 'neutro'} />
    <Microfone x={1250} y={1500} s={1.1} />
    <Mesa y={1760} />
    {f < ce - 1 && <TextoPalco f={f} t="ANOS DEPOIS..." x={1104} y={760} de={Math.max(2, an)} size={100} rot={-2} cor="#ffffff" />}
  </Palco>{f >= ce - 1 && <Texto f={f} linhas={['"CERTEZA', '*ABSOLUTA*"']} y={420} size={120} de={ce} stagger={3} />}</>);
};

// 5 — e completou: não fizeram nada (close do boneco, bravo)
const s5 = (f) => {
  const na = wt(5, 'nada') - 3;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="noite_fab" desfoque={14}><Coletiva cores={['#3a2a5a', '#ffd640']} /></Palco>
    <Close f={f} {...RONC} expr={f >= na ? 'bravo' : 'desconfiado'} look={f >= na ? 0 : -0.6} s={0.9 * (1 + 0.002 * f) * (1 + 0.1 * pulse(f, na, 8))} />
    <Texto f={f} linhas={['"NÃO FIZERAM', '*NADA*"']} y={400} size={130} de={Math.max(2, na - 4)} stagger={3} />
  </>);
};

// 6 — Flamengo: esperar a recuperação física antes do contrato (dirigente + contrato em espera)
const s6 = (f) => {
  const ou = wt(6, 'outra') - 3, es = wt(6, 'esperar') - 3, co = wt(6, 'contrato') - 3, hit = hitDe(f, [ou, es, co]);
  return (<Palco cam={cam(f, hit, 1060, 1140, 1300, 1.1, 0.96)} luz="vivo">
    <Coletiva cores={T_FLA} />
    <Pessoa f={f} x={900} y={1990} h={940} {...DIRF} seed={91} look={0.5} gesto={f >= es ? 'up' : f >= ou ? 'aponta' : 'cintura'} expr={f >= es ? 'desconfiado' : 'curioso'} />
    <Mesa y={1760} />
    {f >= es - 1 && <Papel x={1420} y={1250} s={0.6 * pop(f, es - 1)} rot={-6 + 2 * Math.sin(f * 0.12)} />}
    {f < es - 1 ? <TextoPalco f={f} t="OUTRA VERSÃO" x={1104} y={760} de={Math.max(2, ou - 4)} size={100} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="ESPERAR..." x={1104} y={760} de={es} size={130} rot={-3} cor={AMA} />}
  </Palco>);
};

// 7 — aí entra o Corinthians, do presidente Andrés Sanchez (telão)
const s7 = (f) => {
  const co = wt(7, 'Corinthians') - 3, an = wt(7, 'Andres') - 3, hit = hitDe(f, [co, an]);
  return (<Palco cam={cam(f, hit, 1080, 1140, 1320, 1.1, 0.96)} luz="noite">
    <Telao f={f} luz="noite" torcida={T_COR} />
    {f < an - 1 ? <TelaoTexto f={f} de={Math.max(2, co)} linhas={[['CORINTHIANS', 130]]} y={760} cor="#ffffff" />
      : <TelaoTexto f={f} de={an} linhas={[['ANDRÉS', 140], ['SANCHEZ', 140]]} y={700} cor="#ffd640" />}
    <Pessoa f={f} x={1104} y={1960} h={820} {...DIRC} seed={92} look={0} gesto={f >= an ? 'acena' : f >= co ? 'aponta' : 'cintura'} expr={f >= an ? 'sorriso' : 'curioso'} />
  </Palco>);
};

// 8 — detalhe: o Corinthians tinha acabado de jogar... a Série B (vestiário)
const s8 = (f) => {
  const de = wt(8, 'Detalhe') - 3, b = wt(8, 'B') - 3, hit = hitDe(f, [de, b]);
  return (<Palco cam={cam(f, hit, 1140, 1070, 1300, 1.04, 0.92)} luz="frio">
    <Vestiario cores={T_COR} />
    <Atleta f={f} time={COR} num="5" x={620} y={1990} h={820} {...J(2)} look={0.4} gesto={f >= b ? 'cabeca' : 'cintura'} expr={f >= b ? 'preocupado' : 'neutro'} />
    <Atleta f={f} time={COR} num="7" x={1600} y={1990} h={800} {...J(3)} flip look={-0.4} gesto={f >= b ? 'ombros' : 'maos_peito'} expr={f >= b ? 'desconfiado' : 'curioso'} />
    {f < b - 1 ? <TextoPalco f={f} t="DETALHE..." x={1104} y={780} de={Math.max(2, de)} size={110} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="SÉRIE B" x={1104} y={780} de={b} size={150} rot={-3} cor={VERM} />}
  </Palco>);
};

// 9 — dezembro de 2008, Ronaldo fecha com o Corinthians (calendário -> assinatura)
const s9 = (f) => {
  const dz = wt(9, 'dezembro') - 3, fe = wt(9, 'fecha') - 3, hit = hitDe(f, [dz, fe]);
  return (<Palco cam={cam(f, hit, 1080, 1130, 1300, 1.0, 0.9)} luz="vivo">
    <Coletiva cores={T_COR} />
    <Pessoa f={f} x={720} y={1990} h={900} {...DIRC} seed={92} look={0.5} gesto={f >= fe ? 'abraco' : 'cintura'} expr={f >= fe ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1490} y={1990} h={940} {...RONC} roupa="#ffffff" flip look={-0.5} gesto={f >= fe ? 'abraco' : 'maos_peito'} expr={f >= fe ? 'sorriso' : 'neutro'} />
    <Mesa y={1760} />
    {f < fe - 1 ? <Calendario x={1104} y={1150} dia={9} mes="DEZ" s={1.1 * pop(f, Math.max(2, dz - 4))} />
      : <Papel x={1104} y={1180} s={0.65 * pop(f, fe - 1)} rot={-4} assinado />}
    {f >= fe - 1 && <TextoPalco f={f} t="FECHOU!" x={1104} y={680} de={fe} size={140} rot={-3} cor={AMA} />}
  </Palco>);
};

// 10 — dia 12, milhares de torcedores no Parque São Jorge (torcida)
const s10 = (f) => {
  const dz = wt(10, 'doze') - 3, jo = wt(10, 'Jorge') - 3, hit = hitDe(f, [dz, jo]);
  return (<><Palco cam={[lerp(900, 1300, smooth(ramp(f, 0, 70))), 1150 + kick(f, hit) * 12, lerp(1.3, 1.15, easeOut(ramp(f, 0, 14))) * (1 + 0.002 * f) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="dia">
    <rect x={0} y={0} width={2208} height={2208} fill="#7fb0d8" />
    <Torcida f={f} y0={200} linhas={30} cores={T_COR} pulo={f >= jo ? 2.5 : 1.5} luz="dia" />
    {f < jo - 1 && <Calendario x={1104} y={1150} dia={12} mes="DEZ" s={1.3 * pop(f, Math.max(2, dz - 4))} />}
  </Palco>{f >= jo - 1 && <Texto f={f} linhas={['PARQUE', '*SÃO JORGE*']} y={700} size={130} de={jo} stagger={3} />}</>);
};

// 11 — ex-presidente do Flamengo, Márcio Braga, chamou o Ronaldo de... falso (coletiva)
const s11 = (f) => {
  const br = wt(11, 'Braga') - 3, fa = wt(11, 'falso') - 3, hit = hitDe(f, [br, fa]);
  return (<Palco cam={cam(f, hit, 1140, 1060, 1290, 1.2, 1.04)} luz="vivo">
    <Coletiva cores={T_FLA} />
    <Pessoa f={f} x={1104} y={1990} h={960} {...DIRF} seed={91} look={f >= fa ? 0 : -0.5} gesto={f >= fa ? 'aponta' : f >= br ? 'punho' : 'cintura'} expr={f >= fa ? 'bravo' : f >= br ? 'desconfiado' : 'neutro'} />
    <Mesa y={1760} />
    {f < fa - 1 ? <Placa nome="MÁRCIO BRAGA" cores={FLA.cores} x={1104} y={760} f={f} de={Math.max(2, br - 2)} size={100} rot={-2} />
      : <TextoPalco f={f} t='"FALSO!"' x={1104} y={760} de={fa} size={130} rot={-3} cor={VERM} />}
  </Palco>);
};

// 12 — 2009: campeão paulista (vestiário em festa + taça genérica)
const s12 = (f) => {
  const no = wt(12, 'nove') - 3, pa = wt(12, 'paulista') - 3, hit = hitDe(f, [no, pa]);
  return (<Palco cam={cam(f, hit, 1060, 1140, 1300, 1.12, 0.98)} luz="golden">
    <Vestiario cores={T_COR} />
    {f >= pa && <Confete f={f} x={1104} y={250} de={pa} n={80} larg={1600} seed="s12" cores={['#ffffff', '#111111', '#ffd640']} />}
    <Atleta f={f} time={COR} num="9" x={640} y={1980 - (f >= pa ? Math.abs(Math.sin(f * 0.3)) * 40 : 0)} h={860} {...RON} look={0.5} gesto={f >= pa ? 'comemora' : 'cintura'} expr={f >= pa ? 'sorriso' : 'curioso'} />
    <Atleta f={f} time={COR} num="11" x={1600} y={1980} h={800} {...J(4)} flip look={-0.5} gesto={f >= pa ? 'up' : 'maos_peito'} expr={f >= pa ? 'sorriso' : 'curioso'} />
    {f >= pa - 2 && <><Pufe f={f} x={1104} y={1450} de={pa - 2} r={220} /><Trofeu x={1104} y={1700} h={480 * pop(f, pa - 2)} rot={3 * Math.sin(f * 0.15)} /></>}
    {f < pa - 1 ? <TextoPalco f={f} t="2009" x={1104} y={780} de={Math.max(2, no)} size={190} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="PAULISTA" x={1104} y={780} de={pa} size={140} rot={-3} cor={AMA} />}
  </Palco>);
};

// 13 — campeão da Copa do Brasil, gol na final contra o Internacional (lance de gol)
const s13 = (f) => {
  const cp = wt(13, 'Copa') - 3, go = wt(13, 'gol') - 3, entra = go + 10, it = wt(13, 'Internacional') - 3, hit = hitDe(f, [cp, go, entra, it]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0011 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const corre = f < go - 3;
  const xa = corre ? lerp(700, 1060, ramp(f, 0, Math.max(1, go - 3))) : 1060;
  const pula = f >= entra + 4 ? Math.abs(Math.sin((f - entra) * 0.3)) * 50 : 0;
  return (<Palco cam={[lerp(980, 1200, smooth(ramp(f, 0, entra))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={T_COR} pulo={f >= entra ? 2 : 1} />
    <Gol x={1580} base={1660} estufa={f >= entra ? Math.max(0, 1 - (f - entra) / 12) : 0} />
    <Goleiro f={f} time={INT} x={f >= go ? lerp(1560, 1480, ramp(f, go, go + 6)) : 1560} base={1665} gesto={f >= go ? 'up' : 'cintura'}
      expr={f >= entra ? 'choque' : 'bravo'} pele="#e8b48c" cabelo="#2a1a10" />
    <Atleta f={f} time={INT} num="" x={1420} y={1960} h={760} {...J(5)} flip look={-1} gesto={f >= entra ? 'cabeca' : 'cintura'} expr={f >= entra ? 'preocupado' : 'bravo'} />
    <Atleta f={f} time={COR} num="9" x={xa} y={2060 - pula} h={900} {...RON} look={1}
      run={corre} chute={pulse(f, go, 5)} gesto={f >= entra + 4 ? 'comemora' : 'cintura'} expr={f >= entra ? 'sorriso' : 'curioso'} />
    {corre && <LinhasVel f={f} x={xa} y={2060} h={900} />}
    {f < go ? <Bola x={xa + 120} y={2040} r={48} f={f} />
      : <BolaVoo f={f} de={go} duracao={10} x0={1180} y0={2040} x1={1640} y1={1460} r0={48} r1={18} arco={160} />}
    {f < entra ? <TextoPalco f={f} t="COPA DO BRASIL" x={1104} y={860} de={Math.max(2, cp)} size={78} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="GOL NA FINAL" x={1104} y={860} de={entra} size={92} rot={-3} cor={AMA} />}
  </Palco>);
};

// 14 — 4 meses na Gávea, título no Corinthians. O Flamengo errou?
const s14 = (f) => {
  const ga = wt(14, 'Gavea') - 3, ti = wt(14, 'titulo') - 3, er = wt(14, 'errou') - 3, troca = wt(14, 'aí') - 3;
  if (f < troca) return (<Palco cam={[1104, 1300, lerp(1.2, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.002 * f) * (1 + 0.1 * pulse(f, hitDe(f, [ga, ti]), 8))]} luz="golden">
    <Prancheta />
    <Pino f={f} x={800} y={1250} cores={FLA.cores} de={2} rotulo="" s={130} />
    <Pino f={f} x={1400} y={1250} cores={['#ffffff', '#111111']} de={Math.max(2, ti - 4)} rotulo="" s={130} />
    {f >= ti && <Seta f={f} a={[880, 1250]} b={[1320, 1250]} de={ti} duracao={8} cor={AMA} w={30} />}
    {f < ti - 1 ? <TextoPalco f={f} t="4 MESES" x={1104} y={760} de={Math.max(2, ga - 4)} size={150} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="TÍTULO" x={1104} y={760} de={ti} size={150} rot={-3} cor={AMA} />}
  </Palco>);
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="dia" torcida={T_MIX} /></Palco>
    <Close f={f} {...TORC} expr={f >= er ? 'desconfiado' : 'curioso'} look={f >= er ? 0 : -0.6} s={0.9 * (1 + 0.002 * f) * (1 + 0.08 * pulse(f, er, 8))} />
    <Texto f={f} linhas={['O FLAMENGO', '*ERROU*?']} y={400} size={130} de={troca} stagger={3} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14];
