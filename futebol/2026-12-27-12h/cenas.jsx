// HISTÓRIA EP. 14 (só registro interno) — Leônidas, o Diamante Negro: o artilheiro da Copa de 1938 que virou chocolate (27/12/2026 12h).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, ContaBg, Vestiario, Prancheta, Pino, Seta,
  Coletiva, Mesa, Escritorio, Sala, Rua, Cozinha, Patio, Calendario, Confete, FogosLoop, Gol, golBoca, Goleiro, Bola, BolaVoo, raioBola,
  Explosao, Estrela, Brilho, Poeira, LinhasVel, Pufe,
  wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const INK = '#241726';
const BRA = time('BRASIL'), FLA = time('FLAMENGO'), ITA = time('ITALIA'), SPFC = time('SÃO PAULO');
const POL = {cores: ['#ffffff', '#d4213d', '#ffffff'], faixa: null}, SUE = {cores: ['#f6d32d', '#1d4fa8', '#1d4fa8'], faixa: null};
const LEO = {pele: '#6b4128', cabelo: '#141010', penteado: 'curto'};
const TB = {pele: '#c98e64', cabelo: '#1b1410', penteado: 'curto', roupa: '#f6d32d', calca: '#1d4fa8'};
const TB2 = {pele: '#f0c9a2', cabelo: '#6a3a1a', penteado: 'longo', roupa: '#f6d32d', calca: '#2e3a52'};
const MAE = {pele: '#e4b48c', cabelo: '#3a2414', penteado: 'coque', roupa: '#e06a55', calca: '#2e3a52'};
const KID1 = {pele: '#8a5a3c', cabelo: '#1b1410', penteado: 'curto', roupa: '#4d79b3', calca: '#2e3a52'};
const KID2 = {pele: '#f3d2b0', cabelo: '#c8742a', penteado: 'longo', roupa: '#2fa35c', calca: '#3e4a6b'};
const T_BRA = ['#f6d32d', '#1a7a3c', '#ffffff'], T_FR = ['#1d2f6b', '#ffffff', '#c8102e'];
const AMA = '#ffd640', VERM = '#ff5a4a', VERDE = '#8ff0a8';
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));
const zoomIn = (f, hit, a = 1.22, b = 1.04) => lerp(a, b, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));

// barra de chocolate genérica (sem marca, sem embalagem)
const Choco = ({x, y, s = 1, rot = 0, mordida = false}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <rect x={-230} y={-120} width={460} height={240} rx={22} fill="#4a2a18" stroke={INK} strokeWidth={10} />
  {[0, 1, 2, 3].map((i) => [0, 1].map((j) => (
    <rect key={`${i}${j}`} x={-205 + i * 104} y={-98 + j * 104} width={90} height={90} rx={12} fill="#6a3c22" stroke="#2e180c" strokeWidth={5} />)))}
  <rect x={-205} y={-98} width={90} height={22} rx={10} fill="#8a5232" opacity={0.6} />
  {mordida && <circle cx={230} cy={-120} r={70} fill="#00000000" stroke="none" />}
</g>);
// outdoor genérico com boneco (propaganda antiga, sem marca)
const Outdoor = ({x, y, s = 1, f = 0}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-24} y={0} width={48} height={520} fill="#7a6a5a" stroke={INK} strokeWidth={8} />
  <rect x={-540} y={-520} width={1080} height={560} rx={16} fill="#f3e2b8" stroke={INK} strokeWidth={12} />
  <rect x={-500} y={-480} width={1000} height={480} rx={10} fill="#e06a55" stroke={INK} strokeWidth={6} />
  {[0, 1, 2].map((i) => <Estrela key={i} x={-380 + i * 90} y={-380} r={34} brilho={0.5 + 0.5 * Math.abs(Math.sin(f * 0.2 + i))} />)}
  <rect x={-420} y={-160} width={420} height={40} rx={20} fill="#fff6e2" /><rect x={-420} y={-90} width={300} height={40} rx={20} fill="#fff6e2" />
</g>);

// 0 — capa -> o artilheiro da Copa de 38 virou chocolate
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="sepia" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_BRA} /></Palco>
    <Close f={f} {...TB} expr={f < 14 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f} linhas={['O ARTILHEIRO DA COPA', 'VIROU *CHOCOLATE*']} y={400} size={86} stagger={0} />
  </>);
  const ch = wt(0, 'chocolate') - 3, co = wt(0, 'compra') - 3, hit = hitDe(f, [CAPA, ch, co]);
  return (<Palco cam={[lerp(1080, 1130, smooth(ramp(f, CAPA, CAPA + 80))), 1330 + kick(f, hit) * 12, lerp(1.2, 1.02, easeOut(ramp(f, CAPA, CAPA + 14))) * (1 + 0.0016 * f) * (1 + 0.1 * pulse(f, hit, 8)), null, kick(f, hit)]} luz="tarde">
    <Estadio f={f} luz="tarde" torcida={T_BRA} />
    <Atleta f={f} time={BRA} num="9" x={760} y={2050} h={880} {...LEO} seed={10} look={0.6} gesto={f >= ch ? 'aponta' : 'comemora'} expr={f >= ch ? 'sorriso' : 'curioso'} />
    {f >= ch - 2 && <><Pufe f={f} x={1500} y={1500} de={ch - 2} r={200} /><Choco x={1500} y={1500} s={1.2 * pop(f, ch - 2) * (1 + 0.08 * pulse(f, co, 8))} rot={-10 + 4 * Math.sin(f * 0.15)} /></>}
    {f < ch - 1 ? <Placa nome="ARTILHEIRO" cores={BRA.cores} x={1104} y={790} f={f} de={CAPA} size={110} rot={-2} />
      : <TextoPalco f={f} t="VIROU CHOCOLATE" x={1104} y={790} de={ch} size={78} rot={-3} cor={AMA} />}
  </Palco>);
};

// 1 — Copa de 1938, na França: Leônidas, do Flamengo
const s1 = (f) => {
  const fr = wt(1, 'Franca') - 3, le = wt(1, 'Leonidas') - 3, fl = wt(1, 'Flamengo') - 3, hit = hitDe(f, [fr, le, fl]);
  return (<Palco cam={[lerp(1140, 1070, smooth(ramp(f, 0, 90))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.16, 1.0), null, kick(f, hit)]} luz="sepia">
    <Vestiario cores={T_FR} />
    <Atleta f={f} time={BRA} num="9" x={1104} y={2000} h={940} {...LEO} seed={10} look={Math.sin(f * 0.08)} gesto={f >= fl ? 'punho' : f >= le ? 'acena' : 'cintura'} expr={f >= le ? 'sorriso' : 'neutro'} />
    {f < le - 1 ? <TextoPalco f={f} t="FRANÇA 1938" x={1104} y={790} de={Math.max(2, fr)} size={140} rot={-2} cor={AMA} />
      : f < fl - 1 ? <Placa nome="LEÔNIDAS" cores={BRA.cores} x={1104} y={790} f={f} de={le} size={120} rot={-2} />
      : <Placa nome="FLAMENGO" cores={FLA.cores} x={1104} y={790} f={f} de={fl} size={120} rot={-3} />}
  </Palco>);
};

// 2 — na estreia, contra a Polônia... três gols
const s2 = (f) => {
  const po = wt(2, 'Polonia') - 3, tr = wt(2, 'tres') - 3, hit = hitDe(f, [po, tr]);
  const zz = f >= tr ? Math.abs(Math.sin((f - tr) * 0.3)) * 50 : 0;
  return (<Palco cam={[lerp(1060, 1150, smooth(ramp(f, 0, 80))), 1380 + kick(f, hit) * 12, zoomIn(f, hit, 1.05, 0.92), null, kick(f, hit)]} luz="dia">
    <Estadio f={f} luz="dia" torcida={T_BRA} pulo={f >= tr ? 2 : 1} />
    <Atleta f={f} time={POL} num="4" x={1650} y={1990} h={820} pele="#f0c9a2" cabelo="#c8a060" seed={21} flip look={-0.5} gesto={f >= tr ? 'cabeca' : 'cintura'} expr={f >= tr ? 'choque' : 'bravo'} />
    <Atleta f={f} time={BRA} num="9" x={820} y={2040 - zz} h={880} {...LEO} seed={10} look={0.4} gesto={f >= tr ? 'comemora' : 'aponta'} expr={f >= tr ? 'sorriso' : 'curioso'} />
    {f >= tr && <Confete f={f} x={1104} y={300} de={tr} n={80} larg={1500} seed="s2" cores={['#f6d32d', '#1a7a3c', '#ffffff']} />}
    {f < tr - 1 ? <Placa nome="POLÔNIA" cores={POL.cores} x={1104} y={790} f={f} de={Math.max(2, po)} size={120} rot={-2} />
      : <TextoPalco f={f} t="3 GOLS" x={1104} y={790} de={tr} size={190} rot={-3} cor={AMA} />}
  </Palco>);
};

// 3 — popularizar uma jogada... o gol de bicicleta
const s3 = (f) => {
  const jo = wt(3, 'jogada') - 3, bi = wt(3, 'bicicleta') - 3, H = 820;
  const [gx, gy] = golBoca(1560, 1660);
  const giro = easeOut(ramp(f, bi - 12, bi - 2)), alto = Math.sin(Math.PI * ramp(f, bi - 14, bi + 10)) * 260;
  const px = 900, py = 2000 - alto;
  const z = lerp(1.0, 1.14, smooth(ramp(f, 0, bi))) * (1 + 0.12 * pulse(f, bi + 6, 10)) * (1 + 0.001 * f);
  return (<Palco cam={[lerp(1050, 1250, smooth(ramp(f, bi - 6, bi + 8))), 1420 + kick(f, bi + 6, 1.1) * 12, z, null, kick(f, bi + 6, 1.1) * 2]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={T_BRA} pulo={f >= bi + 6 ? 2 : 1} />
    <Gol x={1560} base={1660} estufa={ramp(f, bi + 6, bi + 12)} />
    <Goleiro f={f} time={POL} x={1540} base={1660} gesto={f >= bi ? 'up' : 'cintura'} expr={f >= bi + 6 ? 'choque' : 'preocupado'} />
    <g transform={`rotate(${-170 * giro} ${px} ${py - H * 0.5})`}>
      <Atleta f={f} time={BRA} num="9" x={px} y={py} h={H} {...LEO} seed={10} chute={pulse(f, bi - 3, 6)} gesto={f >= bi + 14 ? 'comemora' : null} expr={f >= bi ? 'sorriso' : 'curioso'} look={1} />
    </g>
    {f >= bi - 12 && f < bi + 4 && <LinhasVel f={f} x={px} y={py - H * 0.6} h={300} />}
    {f < bi - 2 ? <BolaVoo f={f} de={0} duracao={Math.max(6, bi - 4)} x0={400} y0={1300} x1={px + 60} y1={py - H * 1.05} r0={raioBola(H)} r1={raioBola(H)} arco={200} />
      : f < bi + 40 ? <BolaVoo f={f} de={bi - 2} duracao={8} x0={px + 60} y0={py - H * 1.05} x1={gx + 90} y1={gy} r0={raioBola(H)} r1={raioBola(300)} arco={40} /> : null}
    {f < bi - 1 ? <TextoPalco f={f} t="UMA JOGADA..." x={1104} y={790} de={Math.max(2, jo)} size={100} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="BICICLETA" x={1104} y={790} de={bi} size={120} rot={-3} cor={AMA} />}
  </Palco>);
};

// 4 — naquela Copa, vira o Diamante Negro (close do Leônidas-boneco, sem rosto real)
const s4 = (f) => {
  const di = wt(4, 'Diamante') - 3;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.003 * f)]} luz="golden" desfoque={14}><Estadio f={f} luz="tarde" torcida={T_BRA} /></Palco>
    <Close f={f} {...LEO} roupa="#f6d32d" expr={f >= di ? 'sorriso' : 'curioso'} look={f >= di ? 0 : -0.6} s={0.92 * (1 + 0.003 * f) * (1 + 0.08 * pulse(f, di, 8))} />
    {f < di - 1 ? <Texto f={f} linhas={['NAQUELA COPA...']} y={400} size={130} de={0} stagger={0} />
      : <Texto f={f} linhas={['O *DIAMANTE*', '*NEGRO*']} y={400} size={150} de={di} stagger={0} />}
  </>);
};

// 5 — semifinal contra a Itália, em Marselha... o artilheiro fica fora
const s5 = (f) => {
  const it = wt(5, 'Italia') - 3, fo = wt(5, 'fora') - 3, hit = hitDe(f, [it, fo]);
  const sai = easeOut(ramp(f, fo, fo + 10));
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 90))), 1260 + kick(f, hit) * 10, lerp(0.98, 0.9, easeOut(ramp(f, 0, 12))) * (1 + 0.0016 * f) * (1 + 0.08 * pulse(f, hit, 8)), null, kick(f, hit) * 0.6]} luz="vivo">
    <Prancheta />
    <Pino f={f} x={1104 + 520 * sai} y={1200 + 300 * sai} cores={BRA.cores} de={0} rotulo="9" s={120} />
    {[[600, 1450], [1600, 1450], [860, 1700], [1350, 1700]].map(([x, y], i) => <Pino key={i} f={f} x={x} y={y} cores={BRA.cores} de={2 + i * 2} rotulo="" s={90} />)}
    {f >= it && [[700, 950], [1104, 900], [1500, 950]].map(([x, y], i) => <Pino key={`i${i}`} f={f} x={x} y={y} cores={ITA.cores} de={it + i * 2} rotulo="" s={90} />)}
    {f >= fo && <Seta f={f} a={[1104, 1200]} b={[1580, 1480]} de={fo} duracao={8} cor={VERM} />}
    {f < fo - 1 ? <Placa nome="SEMIFINAL x ITÁLIA" cores={ITA.cores} x={1104} y={790} f={f} de={Math.max(2, it)} size={86} rot={-2} />
      : <TextoPalco f={f} t="FICA FORA" x={1104} y={790} de={fo} size={125} rot={-3} cor={VERM} />}
  </Palco>);
};

// 6 — sem ele, o Brasil perde... dois a um
const s6 = (f) => {
  const pe = wt(6, 'perde') - 3, do2 = wt(6, 'dois') - 3, hit = hitDe(f, [pe, do2]);
  return (<Palco cam={[lerp(1080, 1130, smooth(ramp(f, 0, 70))), 1180 + kick(f, hit) * 14, zoomIn(f, hit, 1.0, 0.9), null, kick(f, hit)]} luz="noite">
    <Telao f={f} luz="noite" torcida={T_BRA} />
    {f >= do2 - 1 && <TelaoTexto f={f} de={do2} linhas={[['ITÁLIA 2', 170], ['BRASIL 1', 170]]} y={700} cor="#ffffff" />}
    {f < do2 - 1 && <TextoPalco f={f} t="SEM ELE..." x={1104} y={790} de={2} size={150} rot={-2} cor="#ffffff" />}
    <Pessoa f={f} x={640} y={1900} h={720} {...TB} seed={3} look={0.4} gesto={f >= do2 ? 'cabeca' : 'maos_peito'} expr={f >= do2 ? 'choque' : 'preocupado'} />
    <Pessoa f={f} x={1580} y={1900} h={700} {...TB2} seed={5} flip look={-0.4} gesto={f >= do2 ? 'cabeca' : 'segura'} expr={f >= do2 ? 'medo' : 'preocupado'} />
  </Palco>);
};

// 7 — 3º lugar: volta e faz mais dois. Quatro a dois na Suécia
const s7 = (f) => {
  const vo = wt(7, 'volta') - 3, d2 = wt(7, 'dois') - 3, qu = wt(7, 'Quatro') - 3, H = 860, rb = raioBola(H);
  const [gx, gy] = golBoca(1560, 1660);
  const bx0 = 760 + H * 0.13 + 30, by0 = 2030 - rb;
  const z = lerp(1.0, 1.14, smooth(ramp(f, 0, d2))) * (1 + 0.12 * pulse(f, qu, 10)) * (1 + 0.001 * f);
  const cx = lerp(1050, 1300, smooth(ramp(f, d2 - 4, d2 + 8)));
  return (<Palco cam={[cx, 1420 + kick(f, d2 + 4, 1.1) * 12, z, null, kick(f, d2 + 4, 1.1) * 2]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={T_BRA} pulo={f >= d2 + 4 ? 2 : 1} />
    <Gol x={1560} base={1660} estufa={ramp(f, d2 + 4, d2 + 10)} />
    <Goleiro f={f} time={SUE} x={1540} base={1660} gesto={f >= d2 ? 'up' : 'cintura'} expr={f >= d2 + 4 ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={BRA} num="9" x={760} y={2030} h={H} {...LEO} seed={10} chute={pulse(f, d2 - 6, 5)} gesto={f >= d2 + 6 ? 'comemora' : null} expr={f >= d2 ? 'sorriso' : 'curioso'} look={1} />
    {f < d2 - 4 ? <Bola x={bx0} y={by0} r={rb} f={f} />
      : f < qu + 40 ? <BolaVoo f={f} de={d2 - 4} duracao={8} x0={bx0} y0={by0} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={60} /> : null}
    {f < d2 - 1 ? <TextoPalco f={f} t="ELE VOLTA" x={1104} y={950} de={Math.max(2, vo)} size={150} rot={-2} cor="#ffffff" />
      : f < qu - 1 ? <TextoPalco f={f} t="+2 GOLS" x={cx} y={950} de={d2} size={160} rot={-2} cor={VERDE} />
      : <TextoPalco f={f} t="4 A 2" x={cx} y={950} de={qu} size={180} rot={-3} cor={AMA} />}
  </Palco>);
};

// 8 — Brasil em 3º... Leônidas artilheiro com sete gols
const s8 = (f) => {
  const te = wt(8, 'terceiro') - 3, se = wt(8, 'sete') - 3, hit = hitDe(f, [te, se]);
  return (<Palco cam={[lerp(1130, 1070, smooth(ramp(f, 0, 80))), 1260 + kick(f, hit) * 12, zoomIn(f, hit, 1.0, 0.9), null, kick(f, hit)]} luz="vivo">
    <ContaBg />
    <Atleta f={f} time={BRA} num="9" x={780} y={1760} h={800} {...LEO} seed={10} look={0.6} gesto={f >= se ? 'up' : 'acena'} expr={f >= se ? 'sorriso' : 'curioso'} />
    {f >= se && <Poeira f={f} x={1480} y={1250} de={se} r={300} />}
    {f < se - 1 ? <TextoPalco f={f} t="BRASIL EM 3º" x={1104} y={790} de={Math.max(2, te)} size={140} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="7 GOLS" x={1300} y={1250} de={se} size={190} rot={-4} cor={AMA} />}
  </Palco>);
};

// 9 — na volta, vira garoto-propaganda
const s9 = (f) => {
  const pr = wt(9, 'garoto-propaganda') - 3, hit = hitDe(f, [pr]);
  return (<Palco cam={[lerp(1150, 1060, smooth(ramp(f, 0, 70))), 1240 + kick(f, hit) * 12, zoomIn(f, hit, 1.04, 0.92), null, kick(f, hit)]} luz="tarde">
    <Rua luz="tarde" f={f} scroll={f * 2} />
    <Outdoor x={1300} y={1250} s={0.95 * (1 + 0.06 * pulse(f, pr, 8))} f={f} />
    <g transform={`translate(1520,1200) scale(${0.5})`}><Atleta f={f} time={BRA} num="9" x={0} y={0} h={800} {...LEO} seed={10} gesto="acena" expr="sorriso" look={-0.5} /></g>
    <Pessoa f={f} x={520} y={1800} h={820} {...TB} roupa="#4d79b3" seed={4} look={0.8} gesto={f >= pr ? 'aponta' : 'cintura'} expr={f >= pr ? 'sorriso' : 'curioso'} />
    {f < pr - 1 ? <TextoPalco f={f} t="NA VOLTA..." x={1104} y={790} de={2} size={150} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="GAROTO-PROPAGANDA" x={1104} y={790} de={pr} size={64} rot={-3} cor={AMA} />}
  </Palco>);
};

// 10 — a Lacta batiza um chocolate com o apelido dele... Diamante Negro (barra genérica)
const s10 = (f) => {
  const ap = wt(10, 'apelido') - 3, di = wt(10, 'Diamante') - 3, hit = hitDe(f, [ap, di]);
  return (<Palco cam={[lerp(1070, 1130, smooth(ramp(f, 0, 80))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.12, 0.98), null, kick(f, hit)]} luz="vivo">
    <Escritorio luz="dia" f={f} />
    <Choco x={1104} y={1350} s={1.7 * (1 + 0.08 * pulse(f, di, 8))} rot={-6 + 3 * Math.sin(f * 0.15)} />
    {f >= di && [0, 1, 2].map((i) => <Brilho key={i} x={700 + i * 400} y={1100 + 80 * Math.sin(f * 0.2 + i)} r={40} />)}
    <Pessoa f={f} x={640} y={2020} h={900} pele="#f0c9a2" cabelo="#5a5a62" penteado="curto" roupa="#1d1b26" calca="#1d1b26" oculos seed={6} look={0.6} gesto={f >= di ? 'aponta' : 'segura'} expr={f >= di ? 'sorriso' : 'curioso'} />
    {f < di - 1 ? <TextoPalco f={f} t="O APELIDO DELE..." x={1104} y={790} de={Math.max(2, ap)} size={86} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="DIAMANTE NEGRO" x={1104} y={790} de={di} size={88} rot={-3} cor={AMA} />}
  </Palco>);
};

// 11 — sai do Flamengo pro São Paulo... transferência recorde
const s11 = (f) => {
  const sp = wt(11, 'Sao') - 3, re = wt(11, 'recorde') - 3, hit = hitDe(f, [sp, re]);
  return (<Palco cam={[lerp(1130, 1080, smooth(ramp(f, 0, 80))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.14, 1.0), null, kick(f, hit)]} luz="vivo">
    <Coletiva cores={['#c8102e', '#ffffff']} />
    <Atleta f={f} time={f >= sp ? SPFC : FLA} num="9" x={1104} y={2040} h={960} {...LEO} seed={10} look={0} gesto={f >= re ? 'up' : 'segura'} expr={f >= re ? 'sorriso' : 'neutro'} />
    <Mesa y={1740} />
    {f >= sp - 1 && f < sp + 6 && <Pufe f={f} x={1104} y={1500} de={sp - 1} r={260} />}
    {f < sp - 1 ? <Placa nome="FLAMENGO" cores={FLA.cores} x={1104} y={790} f={f} de={2} size={120} rot={-2} />
      : f < re - 1 ? <Placa nome="SÃO PAULO" cores={SPFC.cores} x={1104} y={790} f={f} de={sp} size={120} rot={-2} />
      : <TextoPalco f={f} t="RECORDE" x={1104} y={790} de={re} size={130} rot={-3} cor={AMA} />}
  </Palco>);
};

// 12 — e o chocolate? continua à venda até hoje
const s12 = (f) => {
  const ch = wt(12, 'chocolate') - 3, ho = wt(12, 'hoje') - 3, hit = hitDe(f, [ch, ho]);
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 80))), 1300 + kick(f, hit) * 12, zoomIn(f, hit, 1.1, 0.96), null, kick(f, hit)]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <Pessoa f={f} x={760} y={1800} h={980} {...MAE} seed={8} look={0.6} gesto={f >= ho ? 'up' : 'segura'} expr={f >= ho ? 'sorriso' : 'curioso'} />
    <Choco x={1420} y={1250} s={0.9 * pop(f, ch) * (1 + 0.08 * pulse(f, ho, 8))} rot={8 * Math.sin(f * 0.15)} />
    {f < ho - 1 ? <TextoPalco f={f} t="E O CHOCOLATE?" x={1104} y={790} de={Math.max(2, ch)} size={96} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="ATÉ HOJE" x={1104} y={790} de={ho} size={130} rot={-3} cor={AMA} />}
  </Palco>);
};

// 13 — muita gente come e nem sabe que o nome é de um jogador
const s13 = (f) => {
  const co = wt(13, 'come') - 3, jo = wt(13, 'jogador') - 3, hit = hitDe(f, [co, jo]);
  const mord = (i) => (f >= co ? Math.abs(Math.sin(f * 0.4 + i)) * 20 : 0);
  return (<Palco cam={[lerp(1140, 1070, smooth(ramp(f, 0, 70))), 1320 + kick(f, hit) * 12, zoomIn(f, hit, 1.06, 0.94), null, kick(f, hit)]} luz="dia">
    <Patio luz="dia" f={f} />
    <Pessoa f={f} x={640} y={1800 - mord(0)} h={720} {...KID1} seed={14} look={0.5} gesto="segura" expr={f >= jo ? 'choque' : 'sorriso'} />
    <Pessoa f={f} x={1560} y={1800 - mord(2)} h={720} {...KID2} seed={15} flip look={-0.5} gesto="segura" expr={f >= jo ? 'curioso' : 'sorriso'} />
    <Choco x={820} y={1330 - mord(0)} s={0.4} rot={-20} /><Choco x={1380} y={1330 - mord(2)} s={0.4} rot={20} />
    {f < jo - 1 ? <TextoPalco f={f} t="NEM SABE..." x={1104} y={790} de={Math.max(2, co)} size={150} rot={-2} cor="#ffffff" />
      : <TextoPalco f={f} t="É UM JOGADOR!" x={1104} y={790} de={jo} size={100} rot={-3} cor={AMA} />}
  </Palco>);
};

// 14 — pergunta final
const s14 = (f) => {
  const sa = wt(14, 'sabia') - 3;
  return (<>
    <Palco cam={[1104, 1250, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Sala luz="dia" f={f} /></Palco>
    <Close f={f} {...TB2} expr={f >= sa ? 'desconfiado' : 'curioso'} look={f >= sa ? 0 : -0.6} s={0.9 * (1 + 0.002 * f) * (1 + 0.08 * pulse(f, sa, 8))} />
    <Texto f={f} linhas={['VOCÊ', '*SABIA*?']} y={400} size={150} de={2} stagger={3} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14];
