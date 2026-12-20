// HISTÓRIA EP. 7 (só registro interno) — Fla-Flu da final do Carioca de 1995: o gol de barriga (20/12/2026 12h).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Vestiario, Prancheta, Pino, Seta,
  Coletiva, Mesa, Escritorio, Sala, Gol, golBoca, Goleiro, BolaVoo, Trofeu, Confete, LinhasVel, Calendario, wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const INK = '#241726';
const FLA = time('FLAMENGO'), FLU = time('FLUMINENSE');
const RUBRO = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#c8102e', calca: '#111111'};
const TRICOLOR = {pele: '#f0c9a2', cabelo: '#6b4423', penteado: 'longo', roupa: '#7a1f3d', calca: '#ffffff'};
const JUIZ = {pele: '#e4b48c', cabelo: '#3a2414', penteado: 'careca', roupa: '#1d1b26', calca: '#1d1b26'};
const T_MIX = ['#c8102e', '#111111', '#7a1f3d', '#1f7a4a', '#ffffff'];
const T_FLU = ['#7a1f3d', '#1f7a4a', '#ffffff'];
const AMA = '#ffd640', VERM = '#ff5a4a', VERDE = '#8ff0a8';
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));
const zoomIn = (f, hit, a = 1.22, b = 1.04) => lerp(a, b, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));

const TV = ({x, y, s = 1, children}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-380} y={-250} width={760} height={500} rx={30} fill="#2b2d3a" stroke={INK} strokeWidth={12} />
  <rect x={-345} y={-215} width={690} height={430} rx={12} fill="#2f8a3e" />
  <rect x={-345} y={60} width={690} height={155} fill="#3a9a48" />{children}
  <rect x={-200} y={250} width={400} height={40} rx={12} fill="#3c4058" stroke={INK} strokeWidth={8} /></g>);
const Cartao = ({x, y, s = 1, rot = 0}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-70} y={-100} width={140} height={200} rx={14} fill="#e0262a" stroke={INK} strokeWidth={10} /></g>);
const Tabela = ({x, y, s = 1, f, de}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-380} y={-300} width={760} height={600} rx={30} fill="#f6f2e6" stroke={INK} strokeWidth={12} />
  <rect x={-380} y={-300} width={760} height={90} rx={30} fill="#1d4fa8" stroke={INK} strokeWidth={12} />
  <text x={0} y={-238} textAnchor="middle" fontFamily="Archivo" fontSize={50} fill="#fff">BRASILEIRO 1995</text>
  {[19, 20, 21, 22].map((p, i) => {
    const eu = p === 21, yy = -130 + i * 110;
    return (<g key={p}>
      {eu && f >= de && <rect x={-350} y={yy - 62} width={700} height={92} rx={14} fill="#ffd640" opacity={0.9} />}
      <text x={-320} y={yy} fontFamily="Archivo" fontSize={60} fill={INK}>{p}º</text>
      {eu ? <text x={-160} y={yy} fontFamily="Archivo" fontSize={60} fill="#c8102e">FLAMENGO</text>
        : <rect x={-160} y={yy - 40} width={380} height={34} rx={14} fill="#c9c4b4" />}
    </g>);
  })}
</g>);

// 0 — capa -> melhor do mundo / só empate / gol de barriga
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_MIX} /></Palco>
    <Close f={f} {...RUBRO} expr={f < 14 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['PERDEU COM UM', 'GOL DE *BARRIGA*']} y={400} size={108} stagger={0} />
  </>);
  const em = wt(0, 'empate') - 3, ba = wt(0, 'barriga') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, em, ba]), b = f >= ba;
  return (<Palco cam={[lerp(1000, 1150, smooth(ramp(g, 0, 60))), 1300 + kick(f, hit) * 14, lerp(1.3, 1.1, easeOut(ramp(g, 0, 14))) * (1 + 0.0016 * g) * (1 + 0.1 * pulse(f, ba, 8)), null, kick(f, hit)]} luz="vivo">
    <Sala luz="dia" f={f} />
    <Pessoa f={f} x={760} y={1820} h={920} {...RUBRO} seed={5} look={0.6} gesto={b ? 'cabeca' : f >= em ? 'punho' : 'comemora'} expr={b ? 'choque' : f >= em ? 'curioso' : 'sorriso'} />
    <Pessoa f={f} x={1560} y={1820} h={900} {...TRICOLOR} seed={8} flip look={-0.6} gesto={b ? 'comemora' : 'cintura'} expr={b ? 'sorriso' : 'desconfiado'} />
    {f < em - 1 ? <TextoPalco f={f} t="MELHOR DO MUNDO" x={1104} y={760} de={CAPA} size={70} rot={-3} cor={AMA} />
      : f < ba - 1 ? <TextoPalco f={f} t="SÓ O EMPATE" x={1104} y={760} de={em} size={86} rot={-3} cor={VERDE} />
      : <TextoPalco f={f} t="GOL DE BARRIGA" x={1104} y={760} de={ba} size={76} rot={-3} cor={VERM} />}
  </Palco>);
};

// 1 — 1995, Flamengo faz 100 anos
const s1 = (f) => {
  const ci = wt(1, 'cinco') - 3, ce = wt(1, 'cem') - 3, hit = hitDe(f, [ci, ce]);
  return (<Palco cam={[lerp(1150, 1060, smooth(ramp(f, 0, 70))), 1250 + kick(f, hit) * 10, zoomIn(f, hit, 1.18, 1.0), null, kick(f, hit) * 0.7]} luz="vivo">
    <ContaBg />
    <Calendario x={1400} y={1250} dia="100" mes="1995" s={0.9 + 0.05 * pop(f, ci)} />
    <Pessoa f={f} x={720} y={2000} h={860} {...RUBRO} seed={5} look={0.6} gesto={f >= ce ? 'comemora' : 'aponta'} expr={f >= ce ? 'sorriso' : 'curioso'} />
    {f >= ce && <Confete f={f} de={ce} cores={['#c8102e', '#111111', '#ffffff', '#ffd640']} />}
    {f < ce - 1 ? <TextoPalco f={f} t="1995" x={1104} y={720} de={ci} size={210} rot={-2} cor={AMA} />
      : <TextoPalco f={f} t="100 ANOS" x={1104} y={720} de={ce} size={140} rot={-2} cor={VERM} />}
  </Palco>);
};

// 2 — chega Romário, do Barcelona, campeão do mundo
const s2 = (f) => {
  const ro = wt(2, 'Romario') - 3, mu = wt(2, 'mundo') - 3, hit = hitDe(f, [ro, mu]);
  return (<Palco cam={[lerp(1050, 1150, smooth(ramp(f, 0, 50))), 1250 + kick(f, hit) * 10, zoomIn(f, hit, 1.2, 1.05), null, kick(f, hit) * 0.6]} luz="vivo">
    <Coletiva cores={['#c8102e', '#111111']} />
    <Atleta f={f} time={FLA} num="11" x={1104} y={2060 - 40 * (1 - easeOut(ramp(f, ro, ro + 8)))} h={1040} seed={5} look={0} gesto={f >= mu ? 'up' : 'acena'} expr={f >= mu ? 'sorriso' : 'curioso'} pele="#8a5a3c" cabelo="#1b1410" />
    <Mesa y={1720} />
    {f < mu - 1 ? (f >= ro - 1 && <Placa nome="ROMÁRIO" cores={FLA.cores} x={1104} y={760} f={f} de={ro} size={120} rot={-2} />)
      : <TextoPalco f={f} t="CAMPEÃO DO MUNDO" x={1104} y={760} de={mu} size={68} rot={-2} cor={AMA} />}
  </Palco>);
};

// 3 — final do Carioca: empate dá o título ao Flamengo
const s3 = (f) => {
  const fi = wt(3, 'final') - 3, fl = wt(3, 'Fluminense') - 3, em = wt(3, 'empate') - 3, hit = hitDe(f, [fi, fl, em]);
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1200 + kick(f, hit) * 10, lerp(0.95, 0.88, easeOut(ramp(f, 0, 12))) * (1 + 0.0014 * f) * (1 + 0.07 * pulse(f, em, 8)), null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    {[720, 880, 1040].map((x, i) => <Pino key={x} f={f} x={x} y={1150 + (i % 2) * 180} cores={['#c8102e', '#111111']} de={fi + i * 2} s={95} />)}
    {[1170, 1330, 1490].map((x, i) => <Pino key={x} f={f} x={x} y={1150 + (i % 2) * 180} cores={['#7a1f3d', '#1f7a4a']} de={fl + i * 2} s={95} />)}
    {f < fl - 1 ? <TextoPalco f={f} t="FINAL DO CARIOCA" x={1104} y={720} de={fi} size={86} rot={-2} cor={AMA} />
      : f < em - 1 ? <Placa nome="FLA x FLU" cores={['#c8102e', '#7a1f3d', '#ffffff']} x={1104} y={720} f={f} de={fl} size={96} rot={-2} />
      : <TextoPalco f={f} t="EMPATE = TÍTULO" x={1104} y={1680} de={em} size={80} rot={-2} cor={VERDE} />}
  </Palco>);
};

// 4 — Maracanã cheio, Renato abre o placar
const s4 = (f) => {
  const fr = wt(4, 'frente') - 3, re = wt(4, 'Renato') - 3, hit = hitDe(f, [fr, re]);
  const [bx, by] = golBoca(1360, 1560, 0.85), chegou = f >= fr + 9;
  return (<Palco cam={[lerp(1000, 1180, smooth(ramp(f, 0, 60))), 1420 + kick(f, hit) * 14, lerp(1.22, 1.06, easeOut(ramp(f, 0, 14))) * (1 + 0.0016 * f) * (1 + 0.1 * pulse(f, fr + 9, 8)), null, kick(f, hit)]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={T_MIX} pulo={chegou ? 1.2 : 0.5} />
    <Gol x={1360} base={1560} s={0.85} estufa={chegou ? Math.max(0, 1 - (f - fr - 9) / 12) : 0} />
    <Goleiro f={f} time={FLA} x={chegou ? 1180 : 1330} base={1570} s={0.85} gesto={chegou ? 'cabeca' : 'cintura'} expr={chegou ? 'choque' : 'bravo'} />
    <Atleta f={f} time={FLU} num="7" x={780} y={2010} h={860} seed={6} chute={pulse(f, fr, 5)} gesto={chegou ? 'comemora' : null} expr={chegou ? 'sorriso' : 'bravo'} look={0.7} pele="#f0c9a2" cabelo="#3a2414" />
    {f < fr + 9 && <BolaVoo f={f} de={fr} duracao={9} x0={900} y0={1960} x1={bx + 90} y1={by} r0={46} r1={18} arco={140} />}
    {f < fr - 1 ? <TextoPalco f={f} t="MARACANÃ" x={1104} y={820} de={2} size={110} rot={-2} cor={AMA} />
      : <Placa nome="RENATO GAÚCHO" cores={FLU.cores} x={1104} y={820} f={f} de={fr} size={70} rot={-2} />}
  </Palco>);
};

// 5 — Leonardo faz 2 x 0
const s5 = (f) => {
  const le = wt(5, 'Leonardo') - 3, ze = wt(5, 'zero') - 3, hit = hitDe(f, [le, ze]), r = f >= ze;
  return (<Palco cam={[lerp(1050, 1150, smooth(ramp(f, 0, 70))), 1320 + kick(f, hit) * 12, zoomIn(f, hit, 1.2, 1.02), null, kick(f, hit)]} luz="tarde">
    <Telao f={f} luz="tarde" torcida={T_FLU} />
    {f < le - 1 ? <TelaoTexto f={f} de={0} linhas={[['1º TEMPO', 200]]} y={820} cor="#ffffff" />
      : f < ze - 1 ? <TelaoTexto f={f} de={le} linhas={[['LEONARDO', 180]]} y={820} cor={VERDE} />
      : <TelaoTexto f={f} de={ze} linhas={[['FLU 2 x 0', 180]]} y={830} cor={AMA} />}
    <Atleta f={f} time={FLU} num="10" x={760} y={2040 - (f >= le ? Math.abs(Math.sin((f - le) * 0.3)) * 50 : 0)} h={820} seed={6} gesto={f >= le ? 'comemora' : 'cintura'} expr={f >= le ? 'sorriso' : 'curioso'} look={0.5} pele="#c98d62" cabelo="#1b1410" />
    <Atleta f={f} time={FLA} num="4" x={1450} y={2040} h={820} seed={3} flip gesto={r ? 'cabeca' : 'cintura'} expr={r ? 'preocupado' : 'desconfiado'} look={-0.5} pele="#8a5a3c" cabelo="#1b1410" />
  </Palco>);
};

// 6 — Romário diminui (torcedor na TV)
const s6 = (f) => {
  const ro = wt(6, 'Romario') - 3, di = wt(6, 'diminui') - 3, hit = hitDe(f, [ro, di]);
  return (<Palco cam={[lerp(1150, 1050, smooth(ramp(f, 0, 50))), 1250 + kick(f, hit) * 12, zoomIn(f, hit, 1.2, 1.05), null, kick(f, hit)]} luz="tarde">
    <Sala luz="tarde" f={f} />
    <TV x={1350} y={1050} s={1.05}>
      <circle cx={-120} cy={30} r={34} fill="#fff" stroke={INK} strokeWidth={6} />
      {f >= di && <text x={0} y={-80} textAnchor="middle" fontFamily="Archivo" fontSize={110} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">1 x 2</text>}
    </TV>
    <Pessoa f={f} x={640} y={1840 - (f >= di ? Math.abs(Math.sin((f - di) * 0.3)) * 50 : 0)} h={900} {...RUBRO} seed={5} look={0.6} gesto={f >= di ? 'comemora' : 'maos_peito'} expr={f >= di ? 'sorriso' : 'preocupado'} />
    {f >= ro - 1 && <Placa nome="ROMÁRIO" cores={FLA.cores} x={1104} y={700} f={f} de={ro} size={110} rot={-2} />}
  </Palco>);
};

// 7 — expulsões: Flu com 9
const s7 = (f) => {
  const ex = wt(7, 'expulsao') - 3, no = wt(7, 'nove') - 3, hit = hitDe(f, [ex, no]);
  return (<Palco cam={[lerp(1050, 1150, smooth(ramp(f, 0, 60))), 1250 + kick(f, hit) * 14, zoomIn(f, hit, 1.18, 1.02), null, kick(f, hit)]} luz="frio">
    <ContaBg />
    <Pessoa f={f} x={760} y={2000} h={880} {...JUIZ} seed={7} look={0.5} gesto={f >= ex ? 'up' : 'cintura'} expr={f >= ex ? 'bravo' : 'neutro'} />
    {f >= ex && <Cartao x={1010} y={1050 - 60 * easeOut(ramp(f, ex, ex + 8))} s={1.2} rot={8 + 3 * Math.sin(f * 0.2)} />}
    <Atleta f={f} time={FLU} num="5" x={1500} y={2000} h={840} seed={8} flip gesto={f >= ex ? 'cabeca' : 'cintura'} expr={f >= ex ? 'choque' : 'desconfiado'} look={-0.6} pele="#8a5a3c" cabelo="#1b1410" />
    {f >= no - 1 && <TextoPalco f={f} t="FLU COM 9" x={1104} y={720} de={no} size={124} rot={-3} cor={VERM} />}
  </Palco>);
};

// 8 — Fabinho empata: 2 x 2, título do Flamengo
const s8 = (f) => {
  const fa = wt(8, 'Fabinho') - 3, dd = wt(8, 'dois', 1) - 3, ti = wt(8, 'titulo') - 3, hit = hitDe(f, [fa, dd, ti]);
  return (<Palco cam={[lerp(1150, 1050, smooth(ramp(f, 0, 70))), 1320 + kick(f, hit) * 12, zoomIn(f, hit, 1.2, 1.02), null, kick(f, hit)]} luz="noite">
    <Telao f={f} luz="noite" torcida={T_MIX} />
    {f < dd - 1 ? <TelaoTexto f={f} de={fa} linhas={[['FABINHO', 210]]} y={820} cor={VERDE} />
      : f < ti - 1 ? <TelaoTexto f={f} de={dd} linhas={[['2 x 2', 300]]} y={830} cor={AMA} />
      : <TelaoTexto f={f} de={ti} linhas={[['TÍTULO DO', 120], ['FLAMENGO', 130]]} y={720} cor="#ffffff" />}
    <Atleta f={f} time={FLA} num="8" x={760} y={2040 - (f >= fa ? Math.abs(Math.sin((f - fa) * 0.3)) * 50 : 0)} h={830} seed={4} gesto={f >= fa ? 'comemora' : 'punho'} expr={f >= fa ? 'sorriso' : 'bravo'} look={0.5} pele="#e4b48c" cabelo="#1b1410" />
    <Atleta f={f} time={FLU} num="3" x={1450} y={2040} h={820} seed={9} flip gesto={f >= fa ? 'cabeca' : 'cintura'} expr={f >= fa ? 'preocupado' : 'bravo'} look={-0.5} pele="#f0c9a2" cabelo="#6b4423" />
  </Palco>);
};

// 9 — aos 42 do 2º tempo, Aílton puxa pela direita e chuta
const s9 = (f) => {
  const qu = wt(9, 'quarenta') - 3, ai = wt(9, 'Ailton') - 3, ch = wt(9, 'chuta') - 3, hit = hitDe(f, [qu, ai, ch]);
  const x = lerp(1500, 1000, smooth(ramp(f, ai, ch)));
  return (<Palco cam={[lerp(1250, 1050, smooth(ramp(f, 0, 90))), 1450 + kick(f, hit) * 12, lerp(1.2, 1.04, easeOut(ramp(f, 0, 14))) * (1 + 0.0016 * f) * (1 + 0.1 * pulse(f, ch, 8)), null, kick(f, hit)]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={T_MIX} pulo={0.7} />
    {f >= ai && f < ch && <LinhasVel f={f} x={x + 260} y={1600} h={600} dir={1} />}
    <Atleta f={f} time={FLA} num="2" x={x + 330} y={2000} h={800} seed={3} flip run={f >= ai && f < ch ? 0.8 : 0} gesto={f >= ch ? 'cabeca' : null} expr={f >= ch ? 'choque' : 'bravo'} look={-0.6} pele="#8a5a3c" cabelo="#1b1410" />
    <Atleta f={f} time={FLU} num="11" x={x} y={2020} h={860} seed={10} flip run={f >= ai && f < ch ? 0.8 : 0} chute={pulse(f, ch, 5)} expr="bravo" look={-0.7} pele="#8a5a3c" cabelo="#1b1410" />
    {f >= ch && <BolaVoo f={f} de={ch} duracao={14} x0={x - 120} y0={1960} x1={300} y1={1500} r0={46} r1={24} arco={120} />}
    {f < ai - 1 ? <TextoPalco f={f} t="42 DO 2º TEMPO" x={1104} y={820} de={qu} size={80} rot={-2} cor={AMA} />
      : <Placa nome="AÍLTON" cores={FLU.cores} x={1104} y={820} f={f} de={ai} size={110} rot={-2} />}
  </Palco>);
};

// 10 — o chute ia pra fora... barriga do Renato... entra
const s10 = (f) => {
  const fo = wt(10, 'fora') - 3, ba = wt(10, 'barriga') - 3, en = wt(10, 'entra') - 3, hit = hitDe(f, [fo, ba, en]);
  const [bx, by] = golBoca(1450, 1560, 0.95), bel = [1020, 1690];
  const dentro = f >= en;
  return (<Palco cam={[lerp(1000, 1200, smooth(ramp(f, 0, 60))), 1450 + kick(f, hit) * 16, lerp(1.25, 1.08, easeOut(ramp(f, 0, 14))) * (1 + 0.0016 * f) * (1 + 0.12 * pulse(f, ba, 8)), null, kick(f, hit) * 1.2]} luz="noite">
    <Estadio f={f} luz="noite" torcida={T_MIX} pulo={dentro ? 1.3 : 0.4} />
    <Gol x={1450} base={1560} s={0.95} estufa={dentro ? Math.max(0, 1 - (f - en) / 12) : 0} />
    <Goleiro f={f} time={FLA} x={f >= ba ? 1700 : 1420} base={1570} s={0.95} gesto={f >= ba ? 'cabeca' : 'cintura'} expr={f >= ba ? 'choque' : 'bravo'} />
    <Atleta f={f} time={FLU} num="7" x={1000} y={2010} h={880} seed={6} flip={f < en} gesto={dentro ? 'comemora' : f >= ba ? 'maos_peito' : null} expr={dentro ? 'sorriso' : f >= ba ? 'choque' : 'curioso'} look={dentro ? 0.6 : -0.7} pele="#f0c9a2" cabelo="#3a2414" />
    {f < ba && <BolaVoo f={f} de={Math.max(0, ba - 12)} duracao={12} x0={200} y0={1850} x1={bel[0]} y1={bel[1]} r0={30} r1={40} arco={60} />}
    {f >= ba && f < en + 2 && <BolaVoo f={f} de={ba} duracao={Math.max(6, en + 2 - ba)} x0={bel[0]} y0={bel[1]} x1={bx + 60} y1={by + 30} r0={40} r1={22} arco={40} />}
    {f < ba - 1 ? (f >= fo - 1 && <TextoPalco f={f} t="IA PRA FORA..." x={1104} y={820} de={fo} size={88} rot={-2} cor="#ffffff" />)
      : <TextoPalco f={f} t="BARRIGA!" x={1104} y={820} de={ba} size={140} rot={-4} cor={AMA} />}
  </Palco>);
};

// 11 — 3 x 2, Fluminense campeão
const s11 = (f) => {
  const tr = wt(11, 'Tres') - 3, ca = wt(11, 'campeao') - 3, hit = hitDe(f, [tr, ca]);
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.06), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.2, 1.04), null, kick(f, hit)]} luz="golden">
    <Vestiario cores={['#7a1f3d', '#1f7a4a', '#ffffff']} />
    <Trofeu x={1104} y={1180 - 60 * easeOut(ramp(f, ca, ca + 10))} h={430} rot={3 * Math.sin(f * 0.15)} />
    <Atleta f={f} time={FLU} num="7" x={700} y={1840 - Math.abs(Math.sin(f * 0.3)) * 45} h={820} seed={6} gesto="comemora" expr="sorriso" look={0.6} pele="#f0c9a2" cabelo="#3a2414" />
    <Atleta f={f} time={FLU} num="11" x={1510} y={1840 - Math.abs(Math.sin(f * 0.3 + 1)) * 45} h={800} seed={10} flip gesto="up" expr="sorriso" look={-0.6} pele="#8a5a3c" cabelo="#1b1410" />
    <Confete f={f} de={ca} cores={['#7a1f3d', '#1f7a4a', '#ffffff', '#ffd640']} />
    {f < ca - 1 ? <TextoPalco f={f} t="3 x 2" x={1104} y={760} de={tr} size={220} rot={-3} cor={AMA} />
      : <TextoPalco f={f} t="FLU CAMPEÃO" x={1104} y={760} de={ca} size={104} rot={-3} cor={VERDE} />}
  </Palco>);
};

// 12 — ataque dos sonhos: Romário, Sávio, Edmundo
const s12 = (f) => {
  const ro = wt(12, 'Romario') - 3, sa = wt(12, 'Savio') - 3, ed = wt(12, 'Edmundo') - 3, so = wt(12, 'sonhos') - 3, hit = hitDe(f, [ro, sa, ed, so]);
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.04), 1200 + kick(f, hit) * 10, lerp(0.9, 0.84, easeOut(ramp(f, 0, 12))) * (1 + 0.0012 * f) * (1 + 0.07 * pulse(f, so, 8)), null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    <Pino f={f} x={760} y={1200} cores={['#c8102e', '#111111']} de={ro} rotulo="ROM" s={115} />
    <Pino f={f} x={1104} y={1050} cores={['#c8102e', '#111111']} de={sa} rotulo="SÁV" s={115} />
    <Pino f={f} x={1450} y={1200} cores={['#c8102e', '#111111']} de={ed} rotulo="EDM" s={115} />
    <Seta f={f} a={[1104, 1450]} b={[1104, 1180]} de={so} duracao={10} />
    {f >= so - 1 && <TextoPalco f={f} t="ATAQUE DOS SONHOS" x={1104} y={1700} de={so} size={78} rot={-2} cor={AMA} />}
  </Palco>);
};

// 13 — Brasileiro de 1995: 21º de 24
const s13 = (f) => {
  const br = wt(13, 'Brasileiro') - 3, vi = wt(13, 'vigesimo') - 3, qu = wt(13, 'quatro') - 3, hit = hitDe(f, [br, vi, qu]);
  return (<Palco cam={[lerp(1120, 1060, smooth(ramp(f, 0, 70))), 1200 + kick(f, hit) * 12, zoomIn(f, hit, 1.15, 1.0), null, kick(f, hit) * 0.7]} luz="tarde">
    <Escritorio luz="tarde" f={f} />
    <Tabela x={1180} y={1080} s={1.2 * (0.6 + 0.4 * easeOut(ramp(f, br, br + 10)))} f={f} de={vi} />
    <Pessoa f={f} x={600} y={2000} h={860} {...RUBRO} seed={5} look={0.6} gesto={f >= vi ? 'cabeca' : 'aponta'} expr={f >= vi ? 'choque' : 'curioso'} />
    {f >= vi - 1 && <TextoPalco f={f} t={f >= qu ? '21º DE 24' : '21º'} x={1104} y={1700} de={vi} size={120} rot={-3} cor={VERM} />}
  </Palco>);
};

// 14 — pergunta final
const s14 = (f) => {
  const ma = wt(14, 'maior') - 3;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="noite" torcida={T_FLU} /></Palco>
    <Close f={f} {...TRICOLOR} expr={f >= ma ? 'sorriso' : 'curioso'} look={f >= ma ? 0 : -0.6} s={0.9 * (1 + 0.002 * f) * (1 + 0.08 * pulse(f, ma, 8))} />
    <Texto f={f} linhas={['O MAIOR', '*FLA-FLU*?']} y={400} size={130} de={2} stagger={3} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14];
