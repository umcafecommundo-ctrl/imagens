// HISTÓRIA EP. 15 (só registro interno) — A Resposta Histórica do Vasco (1924): cortar 12 jogadores? O Vasco disse não (28/12/2026 19h).
// Tom sério (tema de racismo): sem piada. Sem escudo nem cruz de Malta; clubes da nova liga sem nome; Prestes = boneco genérico de terno.
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Vestiario, Prancheta, Pino, Seta,
  Coletiva, Mesa, Escritorio, Rua, Calendario, Confete, Trofeu, Poeira, Brilho, Pufe, Estrela,
  wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const INK = '#241726';
const VAS = time('VASCO');
const LIGA = ['#5a6a8a', '#ffffff'];
const AMA = '#ffd640', VERM = '#ff5a4a', VERDE = '#8ff0a8';
const CAPA = 36;
const T_VAS = ['#111111', '#ffffff', '#2a2a2a'];
// elenco: tons de pele variados (a maioria negros), cabelos curtos
const PELES = ['#5a3420', '#6b4128', '#8a5a3c', '#4a2a18', '#c98e64', '#7a4a2c', '#3e2414', '#9a6a48', '#5e3a22', '#f0c9a2', '#6b4128', '#4a2a18'];
const J = (i) => ({pele: PELES[i % 12], cabelo: '#141010', penteado: i % 5 === 3 ? 'careca' : 'curto', seed: 30 + i});
const TOR = {pele: '#6b4128', cabelo: '#141010', penteado: 'curto', roupa: '#111111', calca: '#2e3a52'};
const TOR2 = {pele: '#f0c9a2', cabelo: '#3a2414', penteado: 'longo', roupa: '#111111', calca: '#2e3a52'};
const PRES = {pele: '#f0c9a2', cabelo: '#4a4a50', penteado: 'curto', roupa: '#1d1b26', calca: '#1d1b26', barba: true};
const DIR = {pele: '#f3d2b0', cabelo: '#2a2420', penteado: 'curto', roupa: '#2e3446', calca: '#2e3446', oculos: true};
const DIR2 = {pele: '#e4b48c', cabelo: '#6a6a70', penteado: 'careca', roupa: '#3a3240', calca: '#3a3240'};
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));
const zoomIn = (f, hit, a = 1.22, b = 1.04) => lerp(a, b, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
const cam = (f, hit, x0, x1, y, a, b) => [lerp(x0, x1, smooth(ramp(f, 0, 90))), y + kick(f, hit) * 12, zoomIn(f, hit, a, b), null, kick(f, hit)];

// carta antiga genérica (papel, linhas, título)
const Carta = ({x, y, s = 1, rot = 0, titulo = 'OFÍCIO Nº 261', frase = null}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-330} y={-430} width={660} height={860} rx={14} fill="#f3e6c4" stroke={INK} strokeWidth={10} />
  <rect x={-300} y={-400} width={600} height={800} rx={8} fill="none" stroke="#c9b88e" strokeWidth={4} />
  <text x={0} y={-300} textAnchor="middle" fontFamily="Archivo" fontWeight="900" fontSize={64} fill="#3a2a1a">{titulo}</text>
  {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <rect key={i} x={-250} y={-220 + i * 58} width={i % 3 === 2 ? 340 : 500} height={16} rx={8} fill="#b8a47a" />)}
  {frase && <text x={0} y={330} textAnchor="middle" fontFamily="Archivo" fontWeight="900" fontSize={46} fill="#8a1a1a">{frase}</text>}
  <path d="M120 390 q40 -50 80 0 t80 -10" fill="none" stroke="#3a2a1a" strokeWidth={6} />
</g>);
// moedas/notas (contribuição dos sócios)
const Moeda = ({x, y, r = 40}) => (<g><circle cx={x} cy={y} r={r} fill="#f2c230" stroke={INK} strokeWidth={6} /><circle cx={x} cy={y} r={r * 0.6} fill="none" stroke="#c8961a" strokeWidth={5} /></g>);
// estádio em obra / pronto, visto de fora (genérico)
const EstadioFora = ({f, pronto = 1}) => (<g>
  <rect x={0} y={0} width={2208} height={2208} fill="#e9c98f" />
  <rect x={0} y={0} width={2208} height={1100} fill="#9fc9e8" />
  <rect x={0} y={1700} width={2208} height={508} fill="#b89a6a" />
  <path d={`M260 1700 L360 ${1700 - 700 * pronto} L1848 ${1700 - 700 * pronto} L1948 1700 Z`} fill="#f4f0e4" stroke={INK} strokeWidth={12} />
  {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={430 + i * 200} y={1700 - 560 * pronto} width={120} height={Math.max(0, 380 * pronto)} rx={60} fill="#c9d6e2" stroke={INK} strokeWidth={8} />)}
  <rect x={360} y={1700 - 720 * pronto} width={1488} height={40} fill="#111111" stroke={INK} strokeWidth={8} />
  {pronto < 1 && [0, 1, 2].map((i) => <rect key={`a${i}`} x={500 + i * 560} y={900} width={14} height={800} fill="#7a5a3a" />)}
</g>);

// 0 — capa -> exigiram que o Vasco cortasse 12 jogadores... e o Vasco disse não
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="sepia" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_VAS} /></Palco>
    <Close f={f} {...TOR} expr={f < 14 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['CORTAR *12*', 'JOGADORES?']} y={400} size={120} stagger={0} />
  </>);
  const dz = wt(0, 'doze') - 3, na = wt(0, 'nao') - 3, hit = hitDe(f, [CAPA, dz, na]);
  return (<Palco cam={[lerp(1080, 1130, smooth(ramp(f, CAPA, CAPA + 80))), 1330 + kick(f, hit) * 12, lerp(1.2, 1.0, easeOut(ramp(f, CAPA, CAPA + 14))) * (1 + 0.0016 * f) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="sepia">
    <Estadio f={f} luz="tarde" torcida={T_VAS} />
    {[0, 1, 2, 3, 4].map((i) => <Atleta key={i} f={f} time={VAS} num={String(i + 2)} x={420 + i * 340} y={2000 - (i % 2) * 40} h={800} {...J(i)}
      look={0} gesto={f >= na ? (i === 2 ? 'punho' : 'cintura') : 'maos_peito'} expr={f >= na ? 'desconfiado' : f >= dz ? 'preocupado' : 'neutro'} />)}
    {f < dz - 1 ? <Placa nome="VASCO · 1924" cores={VAS.cores} x={1104} y={790} f={f} de={CAPA} size={110} rot={-2} />
      : f < na - 1 ? <TextoPalco f={f} t="CORTAR 12" x={1104} y={790} de={dz} size={130} rot={-3} cor={VERM} />
      : <TextoPalco f={f} t="DISSE NÃO" x={1104} y={790} de={na} size={120} rot={-3} cor={AMA} />}
  </Palco>);
};

// 1 — 1922: ganha a segundona do Rio e sobe
const s1 = (f) => {
  const se = wt(1, 'segundona') - 3, so = wt(1, 'sobe') - 3, hit = hitDe(f, [se, so]);
  const pul = f >= so ? Math.abs(Math.sin((f - so) * 0.3)) * 60 : 0;
  return (<Palco cam={cam(f, hit, 1140, 1070, 1360, 1.08, 0.94)} luz="sepia">
    <Estadio f={f} luz="dia" torcida={T_VAS} pulo={f >= so ? 2 : 1} />
    <Atleta f={f} time={VAS} num="9" x={760} y={2030 - pul} h={860} {...J(1)} look={0.5} gesto={f >= so ? 'comemora' : 'aponta'} expr={f >= se ? 'sorriso' : 'curioso'} />
    <Atleta f={f} time={VAS} num="7" x={1480} y={2010 - pul * 0.8} h={830} {...J(2)} flip look={-0.5} gesto={f >= so ? 'up' : 'cintura'} expr={f >= so ? 'sorriso' : 'neutro'} />
    {f >= so && <Seta f={f} a={[1104, 1300]} b={[1104, 980]} de={so} duracao={8} cor={VERDE} w={30} />}
    {f < se - 1 ? <TextoPalco f={f} t="1922" x={1104} y={790} de={2} size={170} rot={-2} cor="#ffffff" />
      : f < so - 1 ? <TextoPalco f={f} t="SEGUNDONA" x={1104} y={790} de={se} size={140} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="SOBE!" x={1104} y={790} de={so} size={160} rot={-3} cor={VERDE} />}
  </Palco>);
};

// 2 — 1923: campeão carioca pela 1ª vez
const s2 = (f) => {
  const ca = wt(2, 'campeao') - 3, hit = hitDe(f, [ca]);
  return (<Palco cam={cam(f, hit, 1060, 1140, 1300, 1.12, 0.98)} luz="golden">
    <Vestiario cores={T_VAS} />
    {f >= ca && <Confete f={f} x={1104} y={250} de={ca} n={90} larg={1600} seed="s2" cores={['#111111', '#ffffff', '#ffd640']} />}
    <Atleta f={f} time={VAS} num="5" x={600} y={1980} h={820} {...J(3)} look={0.5} gesto={f >= ca ? 'comemora' : 'cintura'} expr={f >= ca ? 'sorriso' : 'curioso'} />
    <Atleta f={f} time={VAS} num="10" x={1600} y={1980} h={820} {...J(4)} flip look={-0.5} gesto={f >= ca ? 'comemora' : 'maos_peito'} expr={f >= ca ? 'sorriso' : 'curioso'} />
    {f >= ca - 2 && <><Pufe f={f} x={1104} y={1450} de={ca - 2} r={220} /><Trofeu x={1104} y={1700} h={520 * pop(f, ca - 2)} rot={3 * Math.sin(f * 0.15)} /></>}
    {f < ca - 1 ? <TextoPalco f={f} t="NO ANO SEGUINTE..." x={1104} y={790} de={2} size={100} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="CAMPEÃO 1923" x={1104} y={790} de={ca} size={100} rot={-3} cor={AMA} />}
  </Palco>);
};

// 3 — time de negros e operários: os Camisas Negras
const s3 = (f) => {
  const op = wt(3, 'operarios') - 3, ne = wt(3, 'Negras') - 3, hit = hitDe(f, [op, ne]);
  return (<Palco cam={cam(f, hit, 1150, 1060, 1380, 1.02, 0.9)} luz="tarde">
    <Estadio f={f} luz="tarde" torcida={T_VAS} />
    {[0, 1, 2, 3, 4, 5].map((i) => <Atleta key={i} f={f} time={VAS} num={String([1, 4, 6, 8, 9, 11][i])} x={300 + i * 320} y={1990 + (i % 2) * 50} h={780} {...J(i + 5)}
      look={(i - 2.5) * -0.2} gesto={f >= ne ? 'punho' : i % 2 ? 'cintura' : 'maos_peito'} expr={f >= ne ? 'sorriso' : 'neutro'} />)}
    {f < ne - 1 ? <TextoPalco f={f} t="NEGROS E OPERÁRIOS" x={1104} y={790} de={Math.max(2, op - 8)} size={76} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="CAMISAS NEGRAS" x={1104} y={790} de={ne} size={88} rot={-3} cor={AMA} />}
  </Palco>);
};

// 4 — 1924: os clubes grandes da época criam uma nova liga
const s4 = (f) => {
  const no = wt(4, 'nova') - 3, hit = hitDe(f, [no]);
  return (<Palco cam={cam(f, hit, 1080, 1130, 1300, 1.14, 1.0)} luz="sepia">
    <Coletiva cores={LIGA} />
    <Pessoa f={f} x={640} y={1980} h={900} {...DIR} seed={41} look={0.5} gesto={f >= no ? 'aponta' : 'segura'} expr={f >= no ? 'desconfiado' : 'neutro'} />
    <Pessoa f={f} x={1104} y={1990} h={920} {...DIR2} seed={42} look={0} gesto={f >= no ? 'up' : 'cintura'} expr={f >= no ? 'sorriso' : 'neutro'} />
    <Pessoa f={f} x={1560} y={1980} h={900} {...DIR} cabelo="#8a5a2a" oculos={false} seed={43} flip look={-0.5} gesto={f >= no ? 'acena' : 'maos_peito'} expr="neutro" />
    <Mesa y={1760} />
    {f < no - 1 ? <TextoPalco f={f} t="1924" x={1104} y={790} de={2} size={190} rot={-2} cor="#ffffff" />
      : <Placa nome="NOVA LIGA" cores={LIGA} x={1104} y={790} f={f} de={no} size={130} rot={-3} />}
  </Palco>);
};

// 5 — só entra se tirar do elenco... doze jogadores (prancheta, 12 pinos ficam vermelhos)
const s5 = (f) => {
  const en = wt(5, 'entra') - 3, dz = wt(5, 'doze') - 3, hit = hitDe(f, [en, dz]);
  const pos = Array.from({length: 12}, (_, i) => [600 + (i % 4) * 335, 980 + Math.floor(i / 4) * 330]);
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 90))), 1300 + kick(f, hit) * 10, lerp(0.98, 0.9, easeOut(ramp(f, 0, 12))) * (1 + 0.0016 * f) * (1 + 0.1 * pulse(f, dz, 8)), null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    {pos.map(([x, y], i) => <Pino key={i} f={f} x={x} y={y} cores={f >= dz + i ? [VERM, '#ffffff'] : VAS.cores} de={2 + i * 2} rotulo="" s={95 * (1 + 0.2 * pulse(f, dz + i, 4))} />)}
    {f < dz - 1 ? <TextoPalco f={f} t="SÓ ENTRA SE..." x={1104} y={790} de={Math.max(2, en)} size={120} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="TIRAR 12" x={1104} y={790} de={dz} size={190} rot={-3} cor={VERM} />}
  </Palco>);
};

// 6 — a maioria, negros e pobres (vestiário, jogadores apreensivos)
const s6 = (f) => {
  const po = wt(6, 'pobres') - 3, hit = hitDe(f, [po]);
  return (<Palco cam={cam(f, hit, 1130, 1080, 1320, 1.16, 1.02)} luz="frio">
    <Vestiario cores={T_VAS} />
    {[0, 1, 2].map((i) => <Atleta key={i} f={f} time={VAS} num={String([3, 8, 11][i])} x={660 + i * 444} y={1990 - (i === 1 ? 30 : 0)} h={860} {...J(i * 3 + 1)}
      look={i === 0 ? 0.5 : i === 2 ? -0.5 : 0} flip={i === 2} gesto={i === 1 ? 'cabeca' : 'maos_peito'} expr={f >= po ? 'preocupado' : 'neutro'} />)}
    {f < po - 1 ? <TextoPalco f={f} t="A MAIORIA..." x={1104} y={790} de={2} size={140} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="NEGROS E POBRES" x={1104} y={790} de={po} size={82} rot={-3} cor={AMA} />}
  </Palco>);
};

// 7 — a desculpa? fora dos... padrões morais
const s7 = (f) => {
  const de = wt(7, 'desculpa') - 3, mo = wt(7, 'morais') - 3, hit = hitDe(f, [de, mo]);
  return (<Palco cam={cam(f, hit, 1080, 1140, 1260, 1.04, 0.92)} luz="vivo">
    <ContaBg />
    <Pessoa f={f} x={720} y={1800} h={900} {...DIR2} seed={42} look={0.7} gesto={f >= mo ? 'aponta' : 'cintura'} expr={f >= mo ? 'desconfiado' : 'neutro'} />
    {f < mo - 1 ? <TextoPalco f={f} t="A DESCULPA?" x={1104} y={790} de={Math.max(2, de)} size={140} rot={-2} cor="#ffffff" />
      : <><TextoPalco f={f} t="PADRÕES" x={1300} y={1150} de={mo} size={115} rot={-4} cor={VERM} /><TextoPalco f={f} t="MORAIS" x={1300} y={1320} de={mo + 3} size={115} rot={-4} cor={VERM} /></>}
  </Palco>);
};

// 8 — 7 de abril: o presidente José Augusto Prestes responde por carta
const s8 = (f) => {
  const ab = wt(8, 'abril') - 3, pr = wt(8, 'Prestes') - 3, ca = wt(8, 'carta') - 3, hit = hitDe(f, [ab, pr, ca]);
  return (<Palco cam={cam(f, hit, 1140, 1070, 1300, 1.1, 0.96)} luz="sepia">
    <Escritorio luz="dia" f={f} />
    <Pessoa f={f} x={760} y={2000} h={960} {...PRES} seed={50} look={0.6} gesto={f >= ca ? 'segura' : f >= pr ? 'maos_peito' : 'cintura'} expr={f >= ca ? 'sorriso' : f >= pr ? 'curioso' : 'neutro'} />
    {f < pr - 1 && <Calendario x={1500} y={1250} dia={7} mes="ABR" s={1.2 * pop(f, Math.max(2, ab - 6))} />}
    {f >= ca - 1 && <Carta x={1480} y={1350} s={0.75 * pop(f, ca - 1)} rot={6 + 2 * Math.sin(f * 0.12)} />}
    {f < pr - 1 ? <TextoPalco f={f} t="7 DE ABRIL" x={1104} y={790} de={Math.max(2, ab)} size={150} rot={-2} cor="#ffffff" />
      : <Placa nome="PRESIDENTE PRESTES" cores={VAS.cores} x={1104} y={790} f={f} de={pr} size={64} rot={-2} />}
  </Palco>);
};

// 9 — Ofício número... 261 (a carta em close, na mesa)
const s9 = (f) => {
  const du = wt(9, 'duzentos') - 3, hit = hitDe(f, [du]);
  return (<Palco cam={[lerp(1104, 1104, 0), 1250 + kick(f, hit) * 12, lerp(1.25, 1.1, easeOut(ramp(f, 0, 16))) * (1 + 0.002 * f) * (1 + 0.1 * pulse(f, du, 8)), null, kick(f, hit) + 2 * Math.sin(f * 0.05)]} luz="golden">
    <rect x={0} y={0} width={2208} height={2208} fill="#7a4a2a" />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={0} y={i * 380} width={2208} height={10} fill="#6a3c22" />)}
    <Carta x={1104} y={1300} s={1.25} rot={-3} titulo={f >= du ? 'OFÍCIO Nº 261' : 'OFÍCIO Nº ...'} />
    {f >= du && [0, 1, 2].map((i) => <Brilho key={i} x={700 + i * 400} y={880 + 60 * Math.sin(f * 0.2 + i)} r={36} />)}
    {f >= du - 1 && <TextoPalco f={f} t="261" x={1104} y={1180} de={du} size={230} rot={-4} cor={AMA} />}
  </Palco>);
};

// 10 — "Desistimos de fazer parte", diz a carta. E os doze ficam.
const s10 = (f) => {
  const fi = wt(10, 'ficam') - 3, hit = hitDe(f, [fi]);
  if (f < fi - 4) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.003 * f)]} luz="sepia" desfoque={14}><Escritorio luz="dia" f={f} /></Palco>
    <Close f={f} {...PRES} expr={f < 20 ? 'neutro' : 'desconfiado'} look={f < 20 ? -0.5 : 0} s={0.9 * (1 + 0.003 * f)} />
    <Texto f={f} linhas={['"DESISTIMOS', 'DE FAZER *PARTE*"']} y={400} size={110} de={2} stagger={3} />
  </>);
  return (<Palco cam={[lerp(1060, 1150, smooth(ramp(f, fi - 4, fi + 60))), 1360 + kick(f, hit) * 12, lerp(1.2, 1.0, easeOut(ramp(f, fi - 4, fi + 10))) * (1 + 0.0016 * f) * (1 + 0.1 * pulse(f, fi, 8)), null, kick(f, hit)]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={T_VAS} pulo={2} />
    <Confete f={f} x={1104} y={250} de={fi} n={90} larg={1600} seed="s10" cores={['#111111', '#ffffff', '#ffd640']} />
    {[0, 1, 2, 3, 4].map((i) => <Atleta key={i} f={f} time={VAS} num={String(i + 2)} x={420 + i * 340} y={2000 - (i % 2) * 40 - Math.abs(Math.sin((f + i * 5) * 0.3)) * 40} h={800} {...J(i)}
      look={0} gesto={i % 2 ? 'up' : 'comemora'} expr="sorriso" />)}
    <TextoPalco f={f} t="OS 12 FICAM" x={1104} y={790} de={fi} size={100} rot={-3} cor={AMA} />
  </Palco>);
};

// 11 — joga a liga antiga... e é campeão de novo
const s11 = (f) => {
  const an = wt(11, 'antiga') - 3, ca = wt(11, 'campeao') - 3, hit = hitDe(f, [an, ca]);
  return (<Palco cam={cam(f, hit, 1080, 1140, 1320, 1.1, 0.96)} luz="noite">
    <Telao f={f} luz="noite" torcida={T_VAS} />
    {f >= ca - 1 && <TelaoTexto f={f} de={ca} linhas={[['CAMPEÃO', 150], ['DE NOVO', 150]]} y={700} cor="#ffd640" />}
    {f < ca - 1 && <TextoPalco f={f} t="LIGA ANTIGA" x={1104} y={790} de={Math.max(2, an - 6)} size={140} rot={-2} cor="#ffffff" />}
    <Pessoa f={f} x={620} y={1900} h={740} {...TOR} seed={60} look={0.4} gesto={f >= ca ? 'comemora' : 'maos_peito'} expr={f >= ca ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1600} y={1900} h={720} {...TOR2} seed={61} flip look={-0.4} gesto={f >= ca ? 'up' : 'segura'} expr={f >= ca ? 'sorriso' : 'curioso'} />
    {f >= ca && <Confete f={f} x={1104} y={200} de={ca} n={60} larg={1500} seed="s11" cores={['#111111', '#ffffff', '#ffd640']} />}
  </Palco>);
};

// 12 — no ano seguinte, a nova liga aceita o Vasco
const s12 = (f) => {
  const ac = wt(12, 'aceita') - 3, hit = hitDe(f, [ac]);
  return (<Palco cam={cam(f, hit, 1130, 1080, 1300, 1.14, 1.0)} luz="sepia">
    <Coletiva cores={LIGA} />
    <Pessoa f={f} x={760} y={1990} h={920} {...DIR2} seed={42} look={0.6} gesto={f >= ac ? 'acena' : 'cintura'} expr={f >= ac ? 'sorriso' : 'neutro'} />
    <Pessoa f={f} x={1450} y={1990} h={940} {...PRES} seed={50} flip look={-0.6} gesto={f >= ac ? 'acena' : 'maos_peito'} expr={f >= ac ? 'sorriso' : 'desconfiado'} />
    <Mesa y={1760} />
    {f < ac - 1 ? <TextoPalco f={f} t="1925" x={1104} y={790} de={2} size={190} rot={-2} cor="#ffffff" />
      : <Placa nome="VASCO ACEITO" cores={VAS.cores} x={1104} y={790} f={f} de={ac} size={110} rot={-3} />}
  </Palco>);
};

// 13 — com dinheiro de sócios e torcedores, ergue São Januário em 1927
const s13 = (f) => {
  const di = wt(13, 'dinheiro') - 3, sj = wt(13, 'Januario') - 3, se = wt(13, 'sete') - 3, hit = hitDe(f, [di, sj, se]);
  const pronto = easeOut(ramp(f, di, sj + 4));
  return (<Palco cam={cam(f, hit, 1060, 1140, 1320, 1.06, 0.92)} luz="dia">
    <EstadioFora f={f} pronto={0.25 + 0.75 * pronto} />
    {f >= di && f < sj + 10 && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Moeda key={i} x={300 + i * 230} y={((f - di) * 22 + i * 140) % 1300 + 300} r={44} />)}
    <Pessoa f={f} x={600} y={2080} h={760} {...TOR} seed={60} look={0.6} gesto={f >= sj ? 'comemora' : 'segura'} expr={f >= sj ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1620} y={2080} h={740} {...TOR2} seed={61} flip look={-0.6} gesto={f >= sj ? 'up' : 'segura'} expr={f >= sj ? 'sorriso' : 'curioso'} />
    {f >= sj && <Poeira f={f} x={1104} y={1200} de={sj} r={420} />}
    {f < sj - 1 ? <TextoPalco f={f} t="SÓCIOS E TORCEDORES" x={1104} y={790} de={Math.max(2, di)} size={72} rot={-2} cor="#ffffff" />
      : f < se - 1 ? <Placa nome="SÃO JANUÁRIO" cores={VAS.cores} x={1104} y={790} f={f} de={sj} size={120} rot={-2} />
      : <TextoPalco f={f} t="1927" x={1104} y={790} de={se} size={190} rot={-3} cor={AMA} />}
  </Palco>);
};

// 14 — o maior estádio do Brasil... até 1940
const s14 = (f) => {
  const ma = wt(14, 'maior') - 3, qu = wt(14, 'quarenta') - 3, hit = hitDe(f, [ma, qu]);
  return (<Palco cam={cam(f, hit, 1140, 1070, 1300, 1.0, 0.9)} luz="dusk">
    <Estadio f={f} luz="noite" torcida={T_VAS} pulo={2} />
    {f >= ma && [0, 1, 2, 3].map((i) => <Estrela key={i} x={400 + i * 470} y={420 + 40 * Math.sin(f * 0.15 + i)} r={46} brilho={0.5 + 0.5 * Math.abs(Math.sin(f * 0.2 + i))} />)}
    <Pessoa f={f} x={1104} y={2060} h={860} {...TOR} seed={60} look={0} gesto={f >= qu ? 'aponta' : 'up'} expr={f >= ma ? 'sorriso' : 'curioso'} />
    {f < qu - 1 ? <TextoPalco f={f} t="MAIOR DO BRASIL" x={1104} y={790} de={Math.max(2, ma)} size={110} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="ATÉ 1940" x={1104} y={790} de={qu} size={140} rot={-3} cor="#ffffff" />}
  </Palco>);
};

// 15 — 100 anos depois, a carta virou troféu. O Vasco fez certo?
const s15 = (f) => {
  const tr = wt(15, 'trofeu') - 3, ce = wt(15, 'certo') - 3;
  if (f < tr + 14) return (<Palco cam={[1104, 1300, lerp(1.2, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.002 * f) * (1 + 0.1 * pulse(f, tr, 8))]} luz="golden">
    <rect x={0} y={0} width={2208} height={2208} fill="#2a2030" />
    <rect x={604} y={700} width={1000} height={1200} rx={20} fill="#3a2a40" stroke={INK} strokeWidth={12} />
    <Carta x={1104} y={1260} s={0.9} rot={0} />
    <rect x={640} y={740} width={928} height={1120} rx={14} fill="#bfe3ff" opacity={0.12} stroke="#ffffff" strokeWidth={6} />
    {f >= tr && [0, 1, 2].map((i) => <Brilho key={i} x={800 + i * 300} y={800 + 50 * Math.sin(f * 0.2 + i)} r={40} />)}
    {f < tr - 1 ? <TextoPalco f={f} t="100 ANOS DEPOIS" x={1104} y={560} de={2} size={110} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="VIROU TROFÉU" x={1104} y={560} de={tr} size={120} rot={-3} cor={AMA} />}
  </Palco>);
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="dia" torcida={T_VAS} /></Palco>
    <Close f={f} {...TOR2} expr={f >= ce ? 'desconfiado' : 'curioso'} look={f >= ce ? 0 : -0.6} s={0.9 * (1 + 0.002 * f) * (1 + 0.08 * pulse(f, ce, 8))} />
    <Texto f={f} linhas={['O VASCO', 'FEZ *CERTO*?']} y={400} size={140} de={tr + 14} stagger={3} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15];
