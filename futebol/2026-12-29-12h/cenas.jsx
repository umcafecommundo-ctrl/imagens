// HISTÓRIA EP. 16 (só registro interno) — A Arrancada Heroica (1942): mudou de nome e, 6 dias depois, foi campeão em cima do São Paulo (29/12/2026 12h).
// Tom neutro entre torcidas. Sem escudo: times por plaquinha; jogadores genéricos; governo e capitão = bonecos genéricos.
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Torcida, Telao, TelaoTexto, ContaBg, Vestiario, Prancheta, Pino, Seta,
  Coletiva, Mesa, Escritorio, Calendario, Confete, Trofeu, Poeira, Brilho, Pufe, Estrela, Gol, Goleiro, Bola, BolaVoo, LinhasVel,
  wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const INK = '#241726';
const PAL = time('PALMEIRAS');
const SAO = time('SÃO PAULO');
const AMA = '#ffd640', VERM = '#ff5a4a', VERDE = '#8ff0a8';
const CAPA = 36;
const T_MIX = ['#1b6b3a', '#ffffff', '#c8102e', '#111111'];
const T_PAL = ['#1b6b3a', '#ffffff', '#0f4a28'];
const TOR = {pele: '#f0c9a2', cabelo: '#2a1a10', penteado: 'curto', roupa: '#1b6b3a', calca: '#2e3a52'};
const TOR2 = {pele: '#8a5a3c', cabelo: '#141010', penteado: 'curto', roupa: '#c8102e', calca: '#2e3a52'};
const GOV = {pele: '#f3d2b0', cabelo: '#4a4a50', penteado: 'careca', roupa: '#2a2a34', calca: '#2a2a34', oculos: true};
const DIR = {pele: '#f0c9a2', cabelo: '#2a2420', penteado: 'curto', roupa: '#1d3a2a', calca: '#1d3a2a', barba: true};
const DIR2 = {pele: '#e4b48c', cabelo: '#6a6a70', penteado: 'curto', roupa: '#3a3240', calca: '#3a3240'};
const CAP = {pele: '#e8b48c', cabelo: '#1a1410', penteado: 'curto', roupa: '#5a6a3a', calca: '#4a5a30', bone: '#4a5a30'};
const JUIZ = {pele: '#d9a47c', cabelo: '#1a1410', penteado: 'curto', roupa: '#111111', calca: '#111111'};
const J = (i) => ({pele: ['#f0c9a2', '#c98e64', '#8a5a3c', '#e4b48c', '#5a3420', '#f3d2b0'][i % 6], cabelo: ['#1a1410', '#3a2414', '#141010'][i % 3], penteado: i % 4 === 3 ? 'careca' : 'curto', seed: 70 + i});
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));
const zoomIn = (f, hit, a = 1.22, b = 1.04) => lerp(a, b, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
const cam = (f, hit, x0, x1, y, a, b) => [lerp(x0, x1, smooth(ramp(f, 0, 90))), y + kick(f, hit) * 12, zoomIn(f, hit, a, b), null, kick(f, hit)];

// bandeira do Brasil simplificada, tremulando (sem texto)
const BandeiraBR = ({f, x, y, s = 1, mastro = 700}) => {
  const w = 420 * s, h = 290 * s, onda = (t) => 22 * s * t * Math.sin(f * 0.3 + t * 5);
  const pts = (k) => Array.from({length: 13}, (_, i) => { const t = i / 12; return [x + t * w, y + k * h + onda(t)]; });
  const top = pts(0), bot = pts(1).reverse();
  const cx = x + w / 2, cy = y + h / 2 + onda(0.5);
  return (<g>
    <line x1={x} y1={y - 10} x2={x} y2={y + mastro * s} stroke="#6e4a2c" strokeWidth={16} strokeLinecap="round" />
    <polygon points={[...top, ...bot].map((p) => p.join(',')).join(' ')} fill="#1f9a4a" stroke={INK} strokeWidth={8} />
    <polygon points={`${x + 40 * s},${cy} ${cx},${cy - h * 0.38} ${x + w - 40 * s},${cy} ${cx},${cy + h * 0.38}`} fill="#ffd21f" stroke={INK} strokeWidth={5} />
    <circle cx={cx} cy={cy} r={h * 0.24} fill="#1f3f9a" stroke={INK} strokeWidth={5} />
    <path d={`M${cx - h * 0.24} ${cy - 6 * s} Q${cx} ${cy - 26 * s} ${cx + h * 0.24} ${cy + 4 * s}`} fill="none" stroke="#ffffff" strokeWidth={9 * s} />
  </g>);
};
// documento genérico (decreto)
const Papel = ({x, y, s = 1, rot = 0, titulo = 'DECRETO', carimbo = false}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-300} y={-400} width={600} height={800} rx={12} fill="#f3e6c4" stroke={INK} strokeWidth={10} />
  <text x={0} y={-280} textAnchor="middle" fontFamily="Archivo" fontWeight="900" fontSize={70} fill="#3a2a1a">{titulo}</text>
  {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={-230} y={-200 + i * 60} width={i % 3 === 2 ? 300 : 460} height={16} rx={8} fill="#b8a47a" />)}
  {carimbo && <g transform="translate(120,300) rotate(-14)"><rect x={-130} y={-50} width={260} height={100} rx={12} fill="none" stroke="#b02020" strokeWidth={10} /><text x={0} y={22} textAnchor="middle" fontFamily="Archivo" fontWeight="900" fontSize={56} fill="#b02020">1942</text></g>}
</g>);
// sede do clube vista de fora (genérica)
const Sede = ({f, risco = 0}) => (<g>
  <rect x={0} y={0} width={2208} height={1200} fill="#9fc9e8" />
  <rect x={0} y={1700} width={2208} height={508} fill="#b89a6a" />
  <rect x={360} y={900} width={1488} height={800} fill="#efe6d2" stroke={INK} strokeWidth={12} />
  <polygon points="300,920 1104,560 1908,920" fill="#1b6b3a" stroke={INK} strokeWidth={12} />
  {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={480 + i * 270} y={1040} width={150} height={220} rx={10} fill="#c9d6e2" stroke={INK} strokeWidth={8} />)}
  <rect x={980} y={1380} width={248} height={320} rx={10} fill="#7a4a2a" stroke={INK} strokeWidth={8} />
  {risco > 0 && <g opacity={risco}><line x1={420} y1={940} x2={1800} y2={1660} stroke={VERM} strokeWidth={40} strokeLinecap="round" /><line x1={1800} y1={940} x2={420} y2={1660} stroke={VERM} strokeWidth={40} strokeLinecap="round" /></g>}
</g>);
// cartão vermelho na mão do juiz
const Cartao = ({x, y, s = 1, rot = 8}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}><rect x={-60} y={-90} width={120} height={180} rx={12} fill="#e02020" stroke={INK} strokeWidth={8} /></g>);

// 0 — capa -> obrigado a mudar de nome... 6 dias depois, campeão
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="sepia" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_PAL} /></Palco>
    <Close f={f} {...TOR} expr={f < 14 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['MUDOU DE NOME', 'E *6 DIAS* DEPOIS...']} y={400} size={100} stagger={0} />
  </>);
  const no = wt(0, 'nome') - 3, se = wt(0, 'seis') - 3, ca = wt(0, 'campeao') - 3, hit = hitDe(f, [CAPA, no, se, ca]);
  return (<Palco cam={[lerp(1080, 1130, smooth(ramp(f, CAPA, CAPA + 80))), 1330 + kick(f, hit) * 12, lerp(1.2, 1.0, easeOut(ramp(f, CAPA, CAPA + 14))) * (1 + 0.0016 * f) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="sepia">
    <Estadio f={f} luz="tarde" torcida={T_PAL} pulo={f >= ca ? 2 : 1} />
    {f >= ca && <Confete f={f} x={1104} y={250} de={ca} n={80} larg={1600} seed="s0" cores={['#1b6b3a', '#ffffff', '#ffd640']} />}
    {[0, 1, 2, 3, 4].map((i) => <Atleta key={i} f={f} time={PAL} num={String(i + 5)} x={420 + i * 340} y={2000 - (i % 2) * 40 - (f >= ca ? Math.abs(Math.sin((f + i * 5) * 0.3)) * 40 : 0)} h={800} {...J(i)}
      look={0} gesto={f >= ca ? (i % 2 ? 'up' : 'comemora') : f >= no ? 'maos_peito' : 'cintura'} expr={f >= ca ? 'sorriso' : f >= no ? 'preocupado' : 'neutro'} />)}
    {f < se - 1 ? <Placa nome="PALESTRA ITÁLIA" cores={PAL.cores} x={1104} y={790} f={f} de={CAPA} size={100} rot={-2} />
      : f < ca - 1 ? <TextoPalco f={f} t="6 DIAS DEPOIS" x={1104} y={790} de={se} size={95} rot={-3} cor="#ffffff" />
      : <TextoPalco f={f} t="CAMPEÃO" x={1104} y={790} de={ca} size={115} rot={-3} cor={AMA} />}
  </Palco>);
};

// 1 — Segunda Guerra; governo Vargas baixa um decreto (gabinete, boneco genérico)
const s1 = (f) => {
  const gu = wt(1, 'Guerra') - 3, de = wt(1, 'decreto') - 3, hit = hitDe(f, [gu, de]);
  return (<Palco cam={cam(f, hit, 1140, 1060, 1300, 1.12, 0.96)} luz="sepia">
    <Escritorio luz="dia" f={f} />
    <Pessoa f={f} x={720} y={2000} h={960} {...GOV} seed={51} look={0.6} gesto={f >= de ? 'aponta' : 'cintura'} expr={f >= de ? 'desconfiado' : 'neutro'} />
    {f >= de - 1 && <Papel x={1480} y={1330} s={0.8 * pop(f, de - 1)} rot={6 + 2 * Math.sin(f * 0.12)} carimbo />}
    {f < de - 1 ? <TextoPalco f={f} t="2ª GUERRA" x={1104} y={790} de={Math.max(2, gu - 4)} size={115} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="DECRETO" x={1104} y={790} de={de} size={115} rot={-3} cor={AMA} />}
  </Palco>);
};

// 2 — nome ligado ao Eixo... pode perder todo o patrimônio (sede com X vermelho)
const s2 = (f) => {
  const ei = wt(2, 'Eixo') - 3, pa = wt(2, 'patrimonio') - 3, hit = hitDe(f, [ei, pa]);
  return (<Palco cam={cam(f, hit, 1060, 1140, 1320, 1.06, 0.92)} luz="dia">
    <Sede f={f} risco={easeOut(ramp(f, pa, pa + 6))} />
    <Pessoa f={f} x={560} y={2080} h={760} {...DIR} seed={52} look={0.6} gesto={f >= pa ? 'cabeca' : 'maos_peito'} expr={f >= pa ? 'medo' : 'preocupado'} />
    <Pessoa f={f} x={1650} y={2080} h={740} {...DIR2} seed={53} flip look={-0.6} gesto={f >= pa ? 'cabeca' : 'cintura'} expr={f >= pa ? 'choque' : 'curioso'} />
    {f < pa - 1 ? <TextoPalco f={f} t="NOME DO EIXO?" x={1104} y={640} de={Math.max(2, ei - 6)} size={85} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="PERDE TUDO" x={1104} y={640} de={pa} size={100} rot={-3} cor={VERM} />}
  </Palco>);
};

// 3 — em março vira Palestra de São Paulo (coletiva verde)
const s3 = (f) => {
  const ma = wt(3, 'marco') - 3, vi = wt(3, 'vira') - 3, hit = hitDe(f, [ma, vi]);
  return (<><Palco cam={cam(f, hit, 1080, 1130, 1300, 1.14, 1.0)} luz="sepia">
    <Coletiva cores={['#1b6b3a', '#ffffff']} />
    <Pessoa f={f} x={700} y={1990} h={920} {...DIR} seed={52} look={0.5} gesto={f >= vi ? 'segura' : 'cintura'} expr={f >= vi ? 'preocupado' : 'neutro'} />
    <Pessoa f={f} x={1500} y={1990} h={900} {...DIR2} seed={53} flip look={-0.5} gesto={f >= vi ? 'ombros' : 'maos_peito'} expr={f >= vi ? 'desconfiado' : 'curioso'} />
    <Mesa y={1760} />
    {f < vi - 1 ? <TextoPalco f={f} t="MARÇO" x={1104} y={790} de={Math.max(2, ma)} size={170} rot={-2} cor="#ffffff" />
      : null}
  </Palco>{f >= vi - 1 && <Texto f={f} linhas={['PALESTRA DE', '*SÃO PAULO*']} y={420} size={110} de={vi} stagger={3} />}</>);
};

// 4 — setembro, a pressão volta: trocar de novo (calendário + dirigentes)
const s4 = (f) => {
  const se = wt(4, 'setembro') - 3, pr = wt(4, 'pressao') - 3, no = wt(4, 'novo') - 3, hit = hitDe(f, [se, pr, no]);
  return (<Palco cam={cam(f, hit, 1140, 1070, 1300, 1.02, 0.9)} luz="frio">
    <Vestiario cores={T_PAL} />
    <Pessoa f={f} x={640} y={1990} h={880} {...DIR} seed={52} look={0.5} gesto={f >= no ? 'cabeca' : 'cintura'} expr={f >= no ? 'choque' : f >= pr ? 'preocupado' : 'neutro'} />
    {f < pr - 1 && <Calendario x={1500} y={1250} dia={14} mes="SET" s={1.2 * pop(f, 2)} />}
    {f >= pr - 1 && <Pessoa f={f} x={1550} y={1990} h={940} {...GOV} seed={51} flip look={-0.6} gesto="aponta" expr="desconfiado" />}
    {f < pr - 1 ? <TextoPalco f={f} t="SETEMBRO" x={1104} y={790} de={Math.max(2, se)} size={115} rot={-2} cor="#ffffff" />
      : f < no - 1 ? <TextoPalco f={f} t="PRESSÃO" x={1104} y={790} de={pr} size={120} rot={-3} cor={VERM} />
      : <TextoPalco f={f} t="DE NOVO!" x={1104} y={790} de={no} size={120} rot={-3} cor={AMA} />}
  </Palco>);
};

// 5 — 14 de setembro: nasce a Sociedade Esportiva... Palmeiras (telão)
const s5 = (f) => {
  const ca = wt(5, 'catorze') - 3, so = wt(5, 'Sociedade') - 3, pa = wt(5, 'Palmeiras') - 3, hit = hitDe(f, [ca, so, pa]);
  return (<Palco cam={cam(f, hit, 1080, 1140, 1320, 1.1, 0.96)} luz="noite">
    <Telao f={f} luz="noite" torcida={T_PAL} />
    {f < so - 1 ? <TelaoTexto f={f} de={2} linhas={[['14 DE', 150], ['SETEMBRO', 130]]} y={700} cor="#ffffff" />
      : f < pa - 1 ? <TelaoTexto f={f} de={so} linhas={[['SOCIEDADE', 120], ['ESPORTIVA...', 120]]} y={700} cor="#ffffff" />
      : <TelaoTexto f={f} de={pa} linhas={[['PALMEIRAS', 135]]} y={760} cor="#8ff0a8" />}
    <Pessoa f={f} x={620} y={1900} h={740} {...TOR} seed={60} look={0.4} gesto={f >= pa ? 'comemora' : 'maos_peito'} expr={f >= pa ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1600} y={1900} h={720} {...TOR} pele="#8a5a3c" cabelo="#141010" penteado="longo" seed={61} flip look={-0.4} gesto={f >= pa ? 'up' : 'segura'} expr={f >= pa ? 'sorriso' : 'curioso'} />
    {f >= pa && <Confete f={f} x={1104} y={200} de={pa} n={60} larg={1500} seed="s5" cores={['#1b6b3a', '#ffffff', '#ffd640']} />}
  </Palco>);
};

// 6 — 6 dias depois, o jogo que vale o título, contra o São Paulo (prancheta)
const s6 = (f) => {
  const ti = wt(6, 'titulo') - 3, sp = wt(6, 'Paulo') - 3, hit = hitDe(f, [ti, sp]);
  const ver = [[700, 1000], [700, 1400], [900, 1200], [1000, 900], [1000, 1500]];
  const sao = [[1500, 1000], [1500, 1400], [1300, 1200], [1200, 900], [1200, 1500]];
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 90))), 1300 + kick(f, hit) * 10, lerp(0.98, 0.9, easeOut(ramp(f, 0, 12))) * (1 + 0.0016 * f) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    {ver.map(([x, y], i) => <Pino key={`v${i}`} f={f} x={x} y={y} cores={PAL.cores} de={2 + i * 2} rotulo="" s={95} />)}
    {sao.map(([x, y], i) => <Pino key={`s${i}`} f={f} x={x} y={y} cores={['#ffffff', '#c8102e']} de={Math.max(2, sp - 6) + i * 2} rotulo="" s={95} />)}
    {f >= ti && <Seta f={f} a={[900, 1200]} b={[1300, 1200]} de={ti} duracao={8} cor={AMA} w={30} />}
    {f < sp - 1 ? <TextoPalco f={f} t="VALE O TÍTULO" x={1104} y={700} de={Math.max(2, ti - 4)} size={95} rot={-2} cor={AMA} />
      : <Placa nome="x SÃO PAULO" cores={SAO.cores} x={1104} y={700} f={f} de={sp} size={90} rot={-2} />}
  </Palco>);
};

// 7 — 20 de setembro, Pacaembu lotado (torcida em close)
const s7 = (f) => {
  const vi = wt(7, 'Vinte') - 3, lo = wt(7, 'lotado') - 3, hit = hitDe(f, [vi, lo]);
  return (<><Palco cam={[lerp(900, 1300, smooth(ramp(f, 0, 70))), 1150 + kick(f, hit) * 12, lerp(1.3, 1.15, easeOut(ramp(f, 0, 14))) * (1 + 0.002 * f) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="dia">
    <rect x={0} y={0} width={2208} height={2208} fill="#7fb0d8" />
    <Torcida f={f} y0={200} linhas={30} cores={T_MIX} pulo={f >= lo ? 2.5 : 1} luz="dia" />
    {f < lo - 1 ? <><Calendario x={1104} y={1150} dia={20} mes="SET" s={1.3 * pop(f, Math.max(2, vi - 4))} /></>
      : null}
  </Palco>{f >= lo - 1 && <Texto f={f} linhas={['PACAEMBU', '*LOTADO*']} y={700} size={130} de={lo} stagger={3} />}</>);
};

// 8 — o Palmeiras entra carregando a bandeira do Brasil
const s8 = (f) => {
  const en = wt(8, 'entra') - 3, br = wt(8, 'Brasil') - 3, hit = hitDe(f, [en, br]);
  const anda = Math.min(1, f / 60);
  return (<Palco cam={[lerp(1000, 1180, smooth(ramp(f, 0, 90))), 1340 + kick(f, hit) * 12, lerp(1.15, 1.0, easeOut(ramp(f, 0, 14))) * (1 + 0.0016 * f) * (1 + 0.1 * pulse(f, br, 8)), null, kick(f, hit)]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={T_MIX} pulo={f >= br ? 2 : 1} />
    {[0, 1, 2, 3].map((i) => <Atleta key={i} f={f} time={PAL} num={String([2, 4, 8, 11][i])} x={lerp(200, 520, anda) + i * 260} y={1990 - (i % 2) * 40} h={780} {...J(i + 2)}
      walk={f < 60 ? 0.6 : 0} look={0.6} gesto={i === 0 ? 'segura' : f >= br ? 'acena' : 'maos_peito'} expr={f >= br ? 'sorriso' : 'neutro'} />)}
    <BandeiraBR f={f} x={lerp(320, 640, anda)} y={1040} s={1.25} mastro={620} />
    {f < br - 1 ? <TextoPalco f={f} t="ENTRA EM CAMPO..." x={1104} y={760} de={Math.max(2, en - 4)} size={80} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="COM A BANDEIRA!" x={1150} y={760} de={br} size={70} rot={-3} cor={AMA} />}
  </Palco>);
};

// 9 — ideia de um capitão do Exército, Adalberto Mendes (close no capitão -> coletiva)
const s9 = (f) => {
  const ca = wt(9, 'capitao') - 3, me = wt(9, 'Mendes') - 3, hit = hitDe(f, [ca, me]);
  return (<><Palco cam={cam(f, hit, 1130, 1070, 1280, 1.2, 1.04)} luz="sepia">
    <Coletiva cores={['#1b6b3a', '#ffffff']} />
    <Pessoa f={f} x={900} y={2000} h={980} {...CAP} seed={62} look={0.5} gesto={f >= me ? 'aponta' : f >= ca ? 'punho' : 'cintura'} expr={f >= me ? 'sorriso' : 'curioso'} />
    <BandeiraBR f={f} x={1250} y={1000} s={0.9} mastro={1000} />
    {f < me - 1 ? <TextoPalco f={f} t="A IDEIA?" x={1104} y={790} de={2} size={120} rot={-2} cor="#ffffff" />
      : null}
  </Palco>{f >= me - 1 && <Texto f={f} linhas={['CAPITÃO', '*ADALBERTO MENDES*']} y={420} size={100} de={me} stagger={3} />}</>);
};

// 10 — Cláudio abre o placar; Waldemar de Brito empata (gol)
const s10 = (f) => {
  const cl = wt(10, 'Claudio') - 3, ab = wt(10, 'abre') - 3, entra = ab + 10, wa = wt(10, 'Waldemar') - 3, em = wt(10, 'empata') - 3, hit = hitDe(f, [ab, entra, em]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0011 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const corre = f < ab - 3;
  const xa = corre ? lerp(700, 1060, ramp(f, 0, Math.max(1, ab - 3))) : 1060;
  const pula = f >= entra + 4 && f < wa ? Math.abs(Math.sin((f - entra) * 0.3)) * 50 : 0;
  return (<Palco cam={[lerp(980, 1200, smooth(ramp(f, 0, entra))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={T_MIX} pulo={f >= entra ? 2 : 1} />
    <Gol x={1580} base={1660} estufa={f >= entra ? Math.max(0, 1 - (f - entra) / 12) : 0} />
    <Goleiro f={f} time={SAO} x={f >= ab ? lerp(1560, 1480, ramp(f, ab, ab + 6)) : 1560} base={1665} gesto={f >= ab ? 'up' : 'cintura'}
      expr={f >= entra ? 'choque' : 'bravo'} pele="#e8b48c" cabelo="#2a1a10" />
    <Atleta f={f} time={SAO} num="" x={1420} y={1960} h={760} {...J(4)} flip look={-1} gesto={f >= em ? 'comemora' : f >= entra ? 'cabeca' : 'cintura'}
      expr={f >= em ? 'sorriso' : f >= entra ? 'preocupado' : 'bravo'} />
    <Atleta f={f} time={PAL} num="9" x={xa} y={2060 - pula} h={900} {...J(0)} look={1}
      run={corre} chute={pulse(f, ab, 5)} gesto={f >= em ? 'cintura' : f >= entra + 4 ? 'comemora' : 'cintura'}
      expr={f >= em ? 'preocupado' : f >= entra ? 'sorriso' : 'curioso'} />
    {corre && <LinhasVel f={f} x={xa} y={2060} h={900} />}
    {f < ab ? <Bola x={xa + 120} y={2040} r={48} f={f} />
      : <BolaVoo f={f} de={ab} duracao={10} x0={1180} y0={2040} x1={1640} y1={1460} r0={48} r1={18} arco={160} />}
    {f < wa - 1 ? <Placa nome="CLÁUDIO" cores={PAL.cores} x={1104} y={860} f={f} de={Math.max(2, cl)} size={120} rot={-2} />
      : f < em - 1 ? <Placa nome="WALDEMAR DE BRITO" cores={SAO.cores} x={1104} y={860} f={f} de={wa} size={80} rot={-2} />
      : <TextoPalco f={f} t="1 x 1" x={1104} y={860} de={em} size={180} rot={-3} cor={AMA} />}
  </Palco>);
};

// 11 — Del Nero 2x1; 2º tempo, Echevarrieta... 3x1 (telão de placar)
const s11 = (f) => {
  const de = wt(11, 'Del') - 3, d2 = wt(11, 'dois') - 3, se = wt(11, 'segundo') - 3, ec = wt(11, 'Echevarrieta') - 3, tr = wt(11, 'tres') - 3, hit = hitDe(f, [d2, se, tr]);
  return (<Palco cam={cam(f, hit, 1140, 1070, 1330, 1.1, 0.96)} luz="golden">
    <Telao f={f} luz="tarde" torcida={T_MIX} />
    {f < se - 1 ? <TelaoTexto f={f} de={d2} linhas={[['PAL 2 x 1 SAO', 120]]} y={760} cor="#ffffff" />
      : f < tr - 1 ? <TelaoTexto f={f} de={se} linhas={[['2º TEMPO', 140]]} y={760} cor="#ffffff" />
      : <TelaoTexto f={f} de={tr} linhas={[['PAL 3 x 1 SAO', 120]]} y={760} cor="#ffd640" />}
    <Atleta f={f} time={PAL} num="10" x={620} y={1960 - (f >= tr ? Math.abs(Math.sin(f * 0.3)) * 50 : 0)} h={780} {...J(1)} look={0.4}
      gesto={f >= tr ? 'comemora' : f >= d2 ? 'up' : 'cintura'} expr={f >= d2 ? 'sorriso' : 'curioso'} />
    <Atleta f={f} time={PAL} num="7" x={1600} y={1960 - (f >= tr ? Math.abs(Math.sin(f * 0.3 + 1)) * 50 : 0)} h={760} {...J(3)} flip look={-0.4}
      gesto={f >= tr ? 'comemora' : f >= ec ? 'aponta' : 'maos_peito'} expr={f >= tr ? 'sorriso' : 'curioso'} />
    {f >= tr && <Confete f={f} x={1104} y={200} de={tr} n={50} larg={1500} seed="s11" cores={['#1b6b3a', '#ffffff', '#ffd640']} />}
  </Palco>);
};

// 12 — pênalti para o Palmeiras; Virgílio, do São Paulo, é expulso (juiz com cartão vermelho)
const s12 = (f) => {
  const pe = wt(12, 'penalti') - 3, vi = wt(12, 'Virgilio') - 3, ex = wt(12, 'expulso') - 3, hit = hitDe(f, [pe, ex]);
  return (<Palco cam={cam(f, hit, 1060, 1150, 1360, 1.25, 1.08)} luz="vivo">
    <Estadio f={f} luz="tarde" torcida={T_MIX} />
    <Atleta f={f} time={SAO} num="4" x={700} y={2020} h={860} {...J(2)} look={0.6} gesto={f >= ex ? 'cabeca' : f >= pe ? 'ombros' : 'cintura'}
      expr={f >= ex ? 'choque' : f >= pe ? 'bravo' : 'neutro'} />
    <Pessoa f={f} x={1180} y={2020} h={880} {...JUIZ} seed={63} flip look={-0.7} gesto={f >= ex ? 'up' : f >= pe ? 'aponta' : 'cintura'} expr="desconfiado" />
    {f >= ex && <Cartao x={1300} y={1060} s={1.2 * pop(f, ex)} />}
    <Atleta f={f} time={PAL} num="8" x={1680} y={2000} h={820} {...J(5)} flip look={-0.5} gesto={f >= pe ? 'punho' : 'maos_peito'} expr={f >= pe ? 'sorriso' : 'curioso'} />
    {f < ex - 1 ? <TextoPalco f={f} t="PÊNALTI!" x={1104} y={760} de={Math.max(2, pe)} size={115} rot={-3} cor={AMA} />
      : <TextoPalco f={f} t="EXPULSO" x={1104} y={760} de={ex} size={115} rot={-3} cor={VERM} />}
  </Palco>);
};

// 13 — revoltado... o São Paulo sai de campo (plano aberto, time andando para fora)
const s13 = (f) => {
  const re = wt(13, 'Revoltado') - 3, sa = wt(13, 'sai') - 3, hit = hitDe(f, [sa]);
  const anda = ramp(f, sa, sa + 45);
  return (<Palco cam={[lerp(1180, 1000, smooth(ramp(f, 0, 90))), 1300 + kick(f, hit) * 12, lerp(1.0, 0.9, easeOut(ramp(f, 0, 14))) * (1 + 0.0016 * f) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="dusk">
    <Estadio f={f} luz="tarde" torcida={T_MIX} />
    {[0, 1, 2, 3].map((i) => <Atleta key={i} f={f} time={SAO} num={String([3, 5, 6, 10][i])} x={1100 + i * 260 - anda * 900} y={1980 - (i % 2) * 40} h={760} {...J(i + 1)}
      flip walk={f >= sa ? 0.6 : 0} look={-0.6} gesto={f >= sa ? 'cintura' : i % 2 ? 'ombros' : 'punho'} expr={f >= re ? 'bravo' : 'desconfiado'} />)}
    <Atleta f={f} time={PAL} num="8" x={500} y={2040} h={820} {...J(5)} look={0.6} gesto={f >= sa ? 'ombros' : 'cintura'} expr={f >= sa ? 'choque' : 'curioso'} />
    {f >= sa && <Seta f={f} a={[1500, 1050]} b={[700, 1050]} de={sa} duracao={10} cor={VERM} w={30} />}
    {f < sa - 1 ? <TextoPalco f={f} t="REVOLTA" x={1104} y={760} de={Math.max(2, re)} size={120} rot={-2} cor={VERM} />
      : <TextoPalco f={f} t="SAI DE CAMPO" x={1104} y={760} de={sa} size={95} rot={-3} cor="#ffffff" />}
  </Palco>);
};

// 14 — pênalti nem é cobrado; 3x1 vale; Palmeiras campeão paulista (vestiário em festa + taça genérica)
const s14 = (f) => {
  const co = wt(14, 'cobrado') - 3, va = wt(14, 'vale') - 3, ca = wt(14, 'campeao') - 3, hit = hitDe(f, [co, va, ca]);
  return (<Palco cam={cam(f, hit, 1060, 1140, 1300, 1.12, 0.98)} luz="golden">
    <Vestiario cores={T_PAL} />
    {f >= ca && <Confete f={f} x={1104} y={250} de={ca} n={90} larg={1600} seed="s14" cores={['#1b6b3a', '#ffffff', '#ffd640']} />}
    <Atleta f={f} time={PAL} num="5" x={600} y={1980} h={820} {...J(3)} look={0.5} gesto={f >= ca ? 'comemora' : 'cintura'} expr={f >= va ? 'sorriso' : 'curioso'} />
    <Atleta f={f} time={PAL} num="10" x={1600} y={1980} h={820} {...J(1)} flip look={-0.5} gesto={f >= ca ? 'comemora' : 'maos_peito'} expr={f >= ca ? 'sorriso' : 'curioso'} />
    {f >= ca - 2 && <><Pufe f={f} x={1104} y={1450} de={ca - 2} r={220} /><Trofeu x={1104} y={1700} h={520 * pop(f, ca - 2)} rot={3 * Math.sin(f * 0.15)} /></>}
    {f < va - 1 ? <TextoPalco f={f} t="NEM COBRADO" x={1104} y={790} de={Math.max(2, co - 6)} size={95} rot={-2} cor="#ffffff" />
      : f < ca - 1 ? <TextoPalco f={f} t="3 x 1 VALE" x={1104} y={790} de={va} size={110} rot={-3} cor={AMA} />
      : <TextoPalco f={f} t="CAMPEÃO 1942" x={1104} y={790} de={ca} size={95} rot={-3} cor={AMA} />}
  </Palco>);
};

// 15 — 6 dias depois de mudar de nome. O São Paulo errou em sair?
const s15 = (f) => {
  const no = wt(15, 'nome') - 3, sa = wt(15, 'sair') - 3;
  if (f < no + 10) return (<Palco cam={[1104, 1300, lerp(1.2, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.002 * f) * (1 + 0.1 * pulse(f, no, 8))]} luz="golden">
    <Sede f={f} />
    <Pessoa f={f} x={1104} y={2080} h={760} {...TOR} seed={60} look={0} gesto={f >= no ? 'up' : 'cintura'} expr={f >= no ? 'sorriso' : 'curioso'} />
    <TextoPalco f={f} t="6 DIAS" x={1104} y={640} de={2} size={190} rot={-3} cor={AMA} />
  </Palco>);
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="dia" torcida={T_MIX} /></Palco>
    <Close f={f} {...TOR2} expr={f >= sa ? 'desconfiado' : 'curioso'} look={f >= sa ? 0 : -0.6} s={0.9 * (1 + 0.002 * f) * (1 + 0.08 * pulse(f, sa, 8))} />
    <Texto f={f} linhas={['O SÃO PAULO', 'ERROU EM *SAIR*?']} y={400} size={120} de={no + 10} stagger={3} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15];
