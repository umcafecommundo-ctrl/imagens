// HISTÓRIA EP. 18 (só registro interno) — Kaká 2009: City ofereceu £100 mi e ele disse não; meses depois, vendido ao Real (02/01/2027 12h).
// Tom neutro. Sem escudo e sem rosto real: Kaká = boneco genérico + placa; dirigentes = bonecos genéricos de terno.
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Torcida, Telao, TelaoTexto, Vestiario, Prancheta, Pino, Seta,
  Coletiva, Mesa, Escritorio, ContaBg, Confete, Estrela, Pufe, Bola, LinhasVel,
  wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const INK = '#241726';
const MIL = time('MILAN');
const CITY = time('MANCHESTER CITY');
const REAL = time('REAL MADRID');
const AMA = '#ffd640', VERM = '#ff5a4a', CEL = '#6cabdd';
const CAPA = 36;
const T_MIL = ['#c8102e', '#111111', '#ffffff'];
const T_CITY = ['#6cabdd', '#ffffff', '#1c2c5b'];
const T_REAL = ['#ffffff', '#c9a227', '#e6e6e6'];
const KAKA = {pele: '#f0c9a2', cabelo: '#4a2e1c', penteado: 'curto', seed: 22};
const KAKAT = {...KAKA, roupa: '#2a2a34', calca: '#2a2a34'};
const TORM = {pele: '#e4b48c', cabelo: '#2a1a10', penteado: 'curto', roupa: '#c8102e', calca: '#2e3a52'};
const TORN = {pele: '#8a5a3c', cabelo: '#141010', penteado: 'curto', roupa: '#1a1a22', calca: '#2e3a52'};
const DIRCITY = {pele: '#f3d2b0', cabelo: '#c9a070', penteado: 'curto', roupa: '#1c2c5b', calca: '#1c2c5b', barba: true};
const DIRMIL = {pele: '#f0c9a2', cabelo: '#8a8a90', penteado: 'curto', roupa: '#2a2a34', calca: '#2a2a34', oculos: true, velho: true};
const J = (i) => ({pele: ['#f0c9a2', '#c98e64', '#8a5a3c', '#e4b48c', '#5a3420', '#f3d2b0'][i % 6], cabelo: ['#1a1410', '#3a2414', '#141010'][i % 3], penteado: i % 4 === 3 ? 'careca' : 'curto', seed: 80 + i});
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));
const zoomIn = (f, hit, a = 1.22, b = 1.04) => lerp(a, b, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
const cam = (f, hit, x0, x1, y, a, b) => [lerp(x0, x1, smooth(ramp(f, 0, 90))), y + kick(f, hit) * 12, zoomIn(f, hit, a, b), null, kick(f, hit)];

const Papel = ({x, y, s = 1, rot = 0, titulo = 'PROPOSTA', assinado = false}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-300} y={-400} width={600} height={800} rx={12} fill="#f6f1e4" stroke={INK} strokeWidth={10} />
  <text x={0} y={-280} textAnchor="middle" fontFamily="Archivo" fontWeight="900" fontSize={70} fill="#3a2a1a">{titulo}</text>
  {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={-230} y={-200 + i * 60} width={i % 3 === 2 ? 300 : 460} height={16} rx={8} fill="#c4b8a0" />)}
  <line x1={-200} y1={300} x2={200} y2={300} stroke={INK} strokeWidth={6} />
  {assinado && <path d="M-180 290 C-120 220 -80 330 -20 270 S 80 230 160 280" fill="none" stroke="#1f3f9a" strokeWidth={10} strokeLinecap="round" />}
</g>);
const Nota = ({x, y, rot = 0, s = 1}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-120} y={-60} width={240} height={120} rx={10} fill="#7cc47a" stroke={INK} strokeWidth={7} />
  <circle cx={0} cy={0} r={34} fill="#a8e0a0" stroke={INK} strokeWidth={5} />
  <text x={0} y={16} textAnchor="middle" fontFamily="Archivo" fontWeight="900" fontSize={46} fill="#2a5a2a">$</text>
</g>);
const Microfone = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-12} y={0} width={24} height={220} fill="#3a3a44" stroke={INK} strokeWidth={6} />
  <rect x={-55} y={-150} width={110} height={170} rx={55} fill="#5a5a66" stroke={INK} strokeWidth={8} />
  {[0, 1, 2].map((i) => <line key={i} x1={-40} y1={-110 + i * 40} x2={40} y2={-110 + i * 40} stroke="#2a2a30" strokeWidth={6} />)}
</g>);
const Barra = ({x, base, larg, alt, cor, k}) => (<rect x={x - larg / 2} y={base - alt * k} width={larg} height={alt * k} rx={14} fill={cor} stroke={INK} strokeWidth={10} />);

// 0 — capa -> City ofereceu £100 mi... e ele disse NÃO
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="dia" desfoque={14}><Estadio f={f} luz="dia" torcida={T_MIL} /></Palco>
    <Close f={f} {...TORM} expr={f < 14 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['*£100 MILHÕES*...', 'E O KAKÁ DISSE *NÃO*']} y={400} size={92} stagger={0} />
  </>);
  const ce = wt(0, 'cem') - 3, na = wt(0, 'nao') - 3, hit = hitDe(f, [CAPA, ce, na]);
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, CAPA, CAPA + 80))), 1330 + kick(f, hit) * 12, lerp(1.2, 1.0, easeOut(ramp(f, CAPA, CAPA + 14))) * (1 + 0.0016 * f) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={T_MIL} />
    <Atleta f={f} time={MIL} num="22" x={1104} y={2040} h={900} {...KAKA} look={f >= na ? 0 : -0.4}
      gesto={f >= na ? 'up' : f >= ce ? 'maos_peito' : 'cintura'} expr={f >= na ? 'desconfiado' : f >= ce ? 'choque' : 'curioso'} />
    {f < ce - 1 ? <Placa nome="KAKÁ" cores={['#ffd640', '#241726']} x={1104} y={760} f={f} de={CAPA} size={120} rot={2} />
      : f < na - 1 ? <TextoPalco f={f} t="£100 MI" x={1104} y={760} de={ce} size={160} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="NÃO!" x={1104} y={760} de={na} size={190} rot={-3} cor={VERM} />}
  </Palco>);
};

// 1 — janeiro de 2009, Kaká joga no Milan (estádio à noite, correndo com a bola)
const s1 = (f) => {
  const ja = wt(1, 'Janeiro') - 3, mi = wt(1, 'Milan') - 3, hit = hitDe(f, [ja, mi]);
  const corre = f < 50, xa = corre ? lerp(620, 1040, ramp(f, 0, 50)) : 1040;
  return (<Palco cam={cam(f, hit, 1000, 1160, 1380, 1.2, 1.04)} luz="noite">
    <Estadio f={f} luz="noite" torcida={T_MIL} pulo={f >= mi ? 2 : 1} />
    <Atleta f={f} time={MIL} num="22" x={xa} y={2040} h={880} {...KAKA} look={1} run={corre}
      gesto={corre ? 'run' : 'comemora'} expr={corre ? 'curioso' : 'sorriso'} />
    {corre && <LinhasVel f={f} x={xa} y={2040} h={880} />}
    <Bola x={xa + 130} y={2020} r={46} f={f} />
    {f < mi - 1 ? <TextoPalco f={f} t="JANEIRO 2009" x={1104} y={780} de={Math.max(2, ja)} size={110} rot={-2} cor="#ffffff" />
      : <Placa nome="MILAN" cores={MIL.cores} x={1104} y={780} f={f} de={mi} size={120} rot={-2} />}
  </Palco>);
};

// 2 — chega uma proposta do Manchester City (escritório, dirigente com a proposta)
const s2 = (f) => {
  const pr = wt(2, 'proposta') - 3, ci = wt(2, 'City') - 3, hit = hitDe(f, [pr, ci]);
  return (<Palco cam={cam(f, hit, 1060, 1150, 1300, 1.12, 0.98)} luz="dia">
    <Escritorio luz="dia" f={f} />
    <Pessoa f={f} x={820} y={2000} h={940} {...DIRCITY} look={0.6} gesto={f >= ci ? 'aponta' : f >= pr ? 'segura' : 'cintura'} expr={f >= ci ? 'sorriso' : 'curioso'} />
    {f >= pr - 2 && <Papel x={1440} y={1300} s={0.7 * pop(f, pr - 2)} rot={5 + 2 * Math.sin(f * 0.12)} />}
    {f < ci - 1 ? <TextoPalco f={f} t="PROPOSTA" x={1104} y={760} de={Math.max(2, pr - 2)} size={130} rot={-2} cor="#ffffff" />
      : <Placa nome="MANCHESTER CITY" cores={CITY.cores} x={1104} y={760} f={f} de={ci} size={90} rot={-3} />}
  </Palco>);
};

// 3 — o valor? cerca de... £100 milhões (telão)
const s3 = (f) => {
  const va = wt(3, 'valor') - 3, ce = wt(3, 'cem') - 3, hit = hitDe(f, [va, ce]);
  return (<Palco cam={cam(f, hit, 1080, 1140, 1320, 1.1, 0.96)} luz="noite">
    <Telao f={f} luz="noite" torcida={T_CITY} />
    {f < ce - 1 ? <TelaoTexto f={f} de={Math.max(2, va)} linhas={[['O VALOR?', 150]]} y={760} cor="#ffffff" />
      : <TelaoTexto f={f} de={ce} linhas={[['£100', 190], ['MILHÕES', 130]]} y={700} cor={AMA} />}
    <Pessoa f={f} x={1104} y={1960} h={820} {...TORN} roupa={CEL} look={0} gesto={f >= ce ? 'cabeca' : 'cintura'} expr={f >= ce ? 'choque' : 'curioso'} />
  </Palco>);
};

// 4 — seria a mais cara do mundo... na época (conta com estrelas)
const s4 = (f) => {
  const ca = wt(4, 'cara') - 3, mu = wt(4, 'mundo') - 3, ep = wt(4, 'epoca') - 3, hit = hitDe(f, [ca, mu, ep]);
  return (<Palco cam={cam(f, hit, 1104, 1104, 1200, 1.15, 1.0)} luz="vivo">
    <ContaBg />
    {[0, 1, 2, 3, 4].map((i) => f >= mu + i * 2 && <Estrela key={i} x={500 + i * 300} y={1550 + (i % 2) * 120} r={70} s={pop(f, mu + i * 2)} />)}
    <Atleta f={f} time={MIL} num="22" x={1104} y={1720} h={620} {...KAKA} look={0} gesto={f >= mu ? 'up' : 'aponta'} expr={f >= mu ? 'choque' : 'curioso'} />
    {f < mu - 1 ? <TextoPalco f={f} t="A MAIS CARA" x={1104} y={930} de={Math.max(2, ca - 2)} size={105} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="DO MUNDO" x={1104} y={930} de={mu} size={130} rot={-3} cor={AMA} />}
  </Palco>);
};

// 5 — e o Milan? aceitou a oferta (escritório, dirigente do Milan assina)
const s5 = (f) => {
  const mi = wt(5, 'Milan') - 3, ac = wt(5, 'Aceitou') - 3, hit = hitDe(f, [mi, ac]);
  return (<Palco cam={cam(f, hit, 1150, 1050, 1280, 1.0, 0.9)} luz="tarde">
    <Escritorio luz="tarde" f={f} />
    <Pessoa f={f} x={1420} y={2000} h={940} {...DIRMIL} flip look={-0.6} gesto={f >= ac ? 'up' : 'cintura'} expr={f >= ac ? 'sorriso' : 'desconfiado'} />
    <Papel x={760} y={1300} s={0.62 * pop(f, 2)} rot={-5 + 2 * Math.sin(f * 0.12)} assinado={f >= ac} />
    {f < ac - 1 ? <TextoPalco f={f} t="E O MILAN?" x={1104} y={760} de={Math.max(2, mi - 2)} size={130} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="ACEITOU!" x={1104} y={760} de={ac} size={160} rot={-3} cor={AMA} />}
  </Palco>);
};

// 6 — salário muito, muito maior (vestiário, notas caindo)
const s6 = (f) => {
  const sa = wt(6, 'salario') - 3, ma = wt(6, 'maior') - 3, hit = hitDe(f, [sa, ma]);
  return (<Palco cam={cam(f, hit, 1140, 1070, 1300, 1.1, 0.95)} luz="vivo">
    <Vestiario cores={T_MIL} />
    {f >= ma - 4 && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const t = f - (ma - 4) - i * 2; if (t < 0) return null;
      return <Nota key={i} x={420 + i * 200} y={Math.min(1700, 300 + t * 38)} rot={(i % 2 ? 1 : -1) * (10 + t * 3)} s={0.9} />;
    })}
    <Atleta f={f} time={MIL} num="22" x={1104} y={2000} h={880} {...KAKA} look={f >= ma ? 0 : -0.5}
      gesto={f >= ma ? 'maos_peito' : f >= sa ? 'ombros' : 'cintura'} expr={f >= ma ? 'choque' : 'curioso'} />
    {f < ma - 1 ? <TextoPalco f={f} t="SALÁRIO?" x={1104} y={760} de={Math.max(2, sa)} size={140} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="MUITO MAIOR" x={1104} y={760} de={ma} size={130} rot={-3} cor={AMA} />}
  </Palco>);
};

// 7 — Milan pronto pra vender, City pronto pra pagar, só faltava ele (prancheta)
const s7 = (f) => {
  const ve = wt(7, 'vender') - 3, pa = wt(7, 'pagar') - 3, el = wt(7, 'ele') - 3, hit = hitDe(f, [ve, pa, el]);
  return (<Palco cam={[1104, 1300, lerp(1.2, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.002 * f) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="golden">
    <Prancheta />
    <Pino f={f} x={880} y={1200} cores={MIL.cores} de={Math.max(2, ve - 4)} rotulo="MILAN" s={95} />
    <Pino f={f} x={1330} y={1200} cores={CITY.cores} de={Math.max(2, pa - 4)} rotulo="CITY" s={95} />
    {f >= pa && <Seta f={f} a={[960, 1330]} b={[1250, 1330]} de={pa} duracao={8} cor={AMA} w={28} />}
    {f >= el - 2 && <Pino f={f} x={1104} y={1520} cores={['#ffd640', '#241726']} de={el - 2} rotulo="KAKÁ" s={110} />}
    {f < el - 1 ? <TextoPalco f={f} t="TUDO PRONTO" x={1104} y={760} de={Math.max(2, ve - 4)} size={100} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="SÓ FALTAVA ELE" x={1104} y={760} de={el} size={74} rot={-3} cor={AMA} />}
  </Palco>);
};

// 8 — anos depois contou: minha palavra final (entrevista)
const s8 = (f) => {
  const an = wt(8, 'Anos') - 3, fi = wt(8, 'final') - 3, un = wt(8, 'unica') - 3, hit = hitDe(f, [un, fi]);
  return (<><Palco cam={cam(f, hit, 1120, 1060, 1420, 1.4, 1.22)} luz="noite_fab">
    <Coletiva cores={['#3a2a5a', '#ffd640']} />
    <Pessoa f={f} x={900} y={1990} h={940} {...KAKAT} look={0.4} gesto={f >= fi ? 'maos_peito' : f >= un ? 'aponta' : 'cintura'} expr={f >= fi ? 'sorriso' : f >= un ? 'curioso' : 'neutro'} />
    <Microfone x={1250} y={1500} s={1.1} />
    <Mesa y={1760} />
    {f < un - 1 && <TextoPalco f={f} t="ANOS DEPOIS..." x={1104} y={760} de={Math.max(2, an)} size={110} rot={-2} cor="#ffffff" />}
  </Palco>{f >= un - 1 && <Texto f={f} linhas={['"MINHA PALAVRA', '*FINAL*"']} y={420} size={120} de={un} stagger={3} />}</>);
};

// 9 — e a palavra final foi... NÃO (close do boneco)
const s9 = (f) => {
  const na = wt(9, 'nao') - 3;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="noite_fab" desfoque={14}><Coletiva cores={['#3a2a5a', '#ffd640']} /></Palco>
    <Close f={f} {...KAKAT} expr={f >= na ? 'desconfiado' : 'curioso'} look={f >= na ? 0 : -0.6} s={0.9 * (1 + 0.002 * f) * (1 + 0.1 * pulse(f, na, 8))} />
    {f >= na - 1 && <Texto f={f} linhas={['*NÃO*']} y={400} size={200} de={na} stagger={0} />}
  </>);
};

// 10 — motivo: dúvida sobre o elenco do City. E ele fica no Milan (torcida do Milan)
const s10 = (f) => {
  const mo = wt(10, 'motivo') - 3, el = wt(10, 'elenco') - 3, fi = wt(10, 'fica') - 3, hit = hitDe(f, [mo, el, fi]);
  return (<Palco cam={[lerp(1050, 1160, smooth(ramp(f, 0, 100))), 1300 + kick(f, hit) * 12, lerp(1.2, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="dia">
    <rect x={0} y={0} width={2208} height={2208} fill="#7fb0d8" />
    <Torcida f={f} y0={300} linhas={26} cores={T_MIL} pulo={f >= fi ? 2.5 : 1} luz="dia" />
    <Atleta f={f} time={MIL} num="22" x={1104} y={2040} h={900} {...KAKA} look={f >= fi ? 0 : 0.5}
      gesto={f >= fi ? 'acena' : f >= el ? 'ombros' : 'cintura'} expr={f >= fi ? 'sorriso' : 'preocupado'} />
    {f < fi - 1 ? <TextoPalco f={f} t="DÚVIDA NO ELENCO" x={1104} y={760} de={Math.max(2, mo)} size={78} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="FICA NO MILAN" x={1104} y={760} de={fi} size={96} rot={-3} cor={AMA} />}
  </Palco>);
};

// 11 — mas cinco meses depois, em junho de 2009 (telão)
const s11 = (f) => {
  const ci = wt(11, 'cinco') - 3, ju = wt(11, 'junho') - 3, hit = hitDe(f, [ci, ju]);
  return (<Palco cam={cam(f, hit, 1140, 1060, 1320, 1.15, 1.0)} luz="dusk">
    <Telao f={f} luz="noite" torcida={['#2a2a34', '#4a4a5a']} />
    {f < ju - 1 ? <TelaoTexto f={f} de={Math.max(2, ci)} linhas={[['5 MESES', 160], ['DEPOIS...', 120]]} y={700} cor="#ffffff" />
      : <TelaoTexto f={f} de={ju} linhas={[['JUNHO', 160], ['2009', 160]]} y={700} cor={AMA} />}
    <Pessoa f={f} x={1104} y={1960} h={820} {...TORM} look={0} gesto={f >= ju ? 'maos_peito' : 'cintura'} expr={f >= ju ? 'preocupado' : 'curioso'} />
  </Palco>);
};

// 12 — o Milan vende o Kaká... para o Real Madrid (apresentação)
const s12 = (f) => {
  const ve = wt(12, 'vende') - 3, rm = wt(12, 'Madrid') - 3, hit = hitDe(f, [ve, rm]);
  const real = f >= rm - 2;
  return (<Palco cam={cam(f, hit, 1060, 1140, 1300, 1.1, 0.96)} luz="vivo">
    <Coletiva cores={real ? T_REAL : T_MIL} />
    {f >= rm - 2 && f < rm + 8 && <Pufe f={f} x={1104} y={1500} de={rm - 2} r={320} />}
    <Atleta f={f} time={real ? REAL : MIL} num={real ? '8' : '22'} x={1104} y={2000} h={900} {...KAKA} look={real ? 0.3 : -0.4}
      gesto={real ? 'acena' : 'cintura'} expr={real ? 'sorriso' : 'preocupado'} />
    {f < rm - 1 ? <TextoPalco f={f} t="VENDIDO!" x={1104} y={760} de={Math.max(2, ve)} size={150} rot={-2} cor={VERM} />
      : <Placa nome="REAL MADRID" cores={['#ffffff', '#c9a227']} x={1104} y={760} f={f} de={rm} size={110} rot={-3} />}
  </Palco>);
};

// 13 — cerca de €68 milhões; 2ª maior venda da história até então (conta)
const s13 = (f) => {
  const se = wt(13, 'sessenta') - 3, sg = wt(13, 'segunda') - 3, hit = hitDe(f, [se, sg]);
  return (<Palco cam={cam(f, hit, 1090, 1120, 1220, 1.2, 1.02)} luz="golden">
    <ContaBg />
    {f >= sg && <Confete f={f} x={1104} y={250} de={sg} n={60} larg={1500} seed="s13" cores={['#ffffff', '#c9a227', '#ffd640']} />}
    {f < sg - 1 ? <TextoPalco f={f} t="€68 MILHÕES" x={1104} y={1100} de={Math.max(2, se)} size={112} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="2ª MAIOR" x={1104} y={1100} de={sg} size={150} rot={-3} cor="#ffffff" />}
  </Palco>);
};

// 14 — bem menos do que os £100 mi do City (prancheta com barras)
const s14 = (f) => {
  const me = wt(14, 'menos') - 3, ce = wt(14, 'cem') - 3, hit = hitDe(f, [me, ce]);
  const k1 = easeOut(ramp(f, 2, 14)), k2 = easeOut(ramp(f, ce - 2, ce + 10));
  return (<Palco cam={[1104, 1320, lerp(1.2, 1.04, easeOut(ramp(f, 0, 14))) * (1 + 0.002 * f) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="vivo">
    <Prancheta />
    <Barra x={880} base={1560} larg={300} alt={470} cor="#f4f4f4" k={k1} />
    <Barra x={1330} base={1560} larg={300} alt={700} cor={CEL} k={k2} />
    <Placa nome="REAL" cores={['#ffffff', '#c9a227']} x={880} y={1650} f={f} de={2} size={70} rot={0} />
    {f >= ce - 2 && <Placa nome="CITY" cores={CITY.cores} x={1330} y={1650} f={f} de={ce - 2} size={70} rot={0} />}
    <TextoPalco f={f} t="BEM MENOS" x={1104} y={760} de={Math.max(2, me - 2)} size={120} rot={-2} cor={AMA} />
  </Palco>);
};

// 15 — recusou quem pagava mais e foi vendido do mesmo jeito. Ele errou?
const s15 = (f) => {
  const ma = wt(15, 'mais') - 3, ve = wt(15, 'vendido') - 3, er = wt(15, 'errou') - 3, troca = wt(15, 'Ele') - 3;
  if (f < troca) return (<Palco cam={cam(f, hitDe(f, [ma, ve]), 1140, 1060, 1300, 1.1, 0.96)} luz="frio">
    <Vestiario cores={T_REAL} />
    <Atleta f={f} time={REAL} num="8" x={1104} y={2000} h={880} {...KAKA} look={f >= ve ? 0 : 0.5} gesto={f >= ve ? 'ombros' : 'cintura'} expr={f >= ve ? 'desconfiado' : 'neutro'} />
    {f < ve - 1 ? <TextoPalco f={f} t="RECUSOU +" x={1104} y={760} de={Math.max(2, ma - 4)} size={140} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="VENDIDO IGUAL" x={1104} y={760} de={ve} size={96} rot={-3} cor={VERM} />}
  </Palco>);
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="dia" torcida={T_MIL} /></Palco>
    <Close f={f} {...TORM} expr={f >= er ? 'desconfiado' : 'curioso'} look={f >= er ? 0 : -0.6} s={0.9 * (1 + 0.002 * f) * (1 + 0.08 * pulse(f, er, 8))} />
    <Texto f={f} linhas={['ELE', '*ERROU*?']} y={400} size={140} de={troca} stagger={3} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15];
