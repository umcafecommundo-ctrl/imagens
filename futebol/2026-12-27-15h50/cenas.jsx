// FIM DE JOGO EP. 27 (só registro interno) — Premier League: Manchester United 2x0 Nottingham Forest (27/12/2026 15h50).
import React from 'react';
import {Palco, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta, ContaBg, Calendario,
  Gol, Goleiro, Bola, BolaVoo, LinhasVel, wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const MUN = time('MANCHESTER_UNITED'), NFO = time('NOTTINGHAM FOREST'), CRY = time('CRYSTAL PALACE');
const TORC_MUN = {pele: '#f0c8a4', cabelo: '#3a2414', penteado: 'curto', roupa: '#da291c', calca: '#111111'};
const T_MIX = ['#da291c', '#ffffff', '#111111', '#da291c'];
const GK_NFO = {cores: ['#2a9a4a', '#111111', '#111111']};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (torcedor do United) -> telão: 2 x 0 e fora da zona
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="noite" torcida={T_MIX} /></Palco>
    <Close f={f} {...TORC_MUN} expr={f < 14 ? 'choque' : 'sorriso'} look={f < 18 ? 0 : -0.6} s={0.92} />
    <Texto f={f + 8} linhas={['O LANTERNA', 'SAIU DA *ZONA*']} y={390} size={110} maxw={920} stagger={0} />
  </>);
  const g = f - CAPA, zo = wt(0, 'zona') - 3, hit = hitDe(f, [CAPA, zo]);
  const z = lerp(1.22, 1.02, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  const pula = Math.abs(Math.sin(g * 0.3)) * 40;
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Telao f={f} luz="noite" torcida={T_MIX} />
    <Atleta f={f} time={MUN} num="" x={760} y={2060 - pula} h={860} seed={71} look={1} gesto="comemora" expr="sorriso" pele="#f0c8a4" cabelo="#3a2414" />
    <Atleta f={f} time={NFO} num="" x={1460} y={2060} h={860} seed={72} flip look={-1}
      gesto={f >= zo ? 'cabeca' : 'cintura'} expr={f >= zo ? 'preocupado' : 'desconfiado'} pele="#c99a74" cabelo="#151010" />
    {f < zo - 2 ? <TelaoTexto f={f} de={CAPA} linhas={[['2 x 0', 170]]} y={860} cor="#ffd640" />
      : <TelaoTexto f={f} de={zo} linhas={[['FORA DA ZONA', 110]]} y={860} />}
  </Palco>);
};

// 1 — Mount marca, mas impedimento (estádio à noite, gol à direita)
const s1 = (f) => {
  const mo = wt(1, 'Mount') - 3, ma = wt(1, 'marcou') - 3, entra = ma + 10, im = wt(1, 'impedimento') - 3, hit = hitDe(f, [mo, ma, entra, im]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0011 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const corre = f < ma - 3;
  const xa = corre ? lerp(700, 1060, ramp(f, 0, ma - 3)) : 1060;
  const anul = f >= im;
  return (<Palco cam={[lerp(980, 1200, smooth(ramp(f, 0, entra))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_MIX} />
    <Gol x={1580} base={1660} estufa={f >= entra ? Math.max(0, 1 - (f - entra) / 12) : 0} />
    <Goleiro f={f} time={GK_NFO} x={f >= ma ? lerp(1560, 1480, ramp(f, ma, ma + 6)) : 1560} base={1665} gesto={anul ? 'aponta' : f >= ma ? 'up' : 'cintura'}
      expr={anul ? 'sorriso' : f >= entra ? 'choque' : 'bravo'} pele="#e8b48c" cabelo="#2a1a10" />
    <Atleta f={f} time={NFO} num="" x={1420} y={1960} h={760} seed={74} flip look={-1} gesto={anul ? 'punho' : f >= entra ? 'cabeca' : 'cintura'}
      expr={anul ? 'sorriso' : f >= entra ? 'preocupado' : 'bravo'} pele="#3a2418" cabelo="#0c0808" />
    <Atleta f={f} time={MUN} num="7" x={xa} y={2060 - (f >= entra + 4 && !anul ? Math.abs(Math.sin((f - entra) * 0.3)) * 50 : 0)} h={900} seed={75} look={1}
      run={corre} chute={pulse(f, ma, 5)} gesto={anul ? 'cabeca' : f >= entra + 4 ? 'comemora' : 'cintura'}
      expr={anul ? 'choque' : f >= entra ? 'sorriso' : 'curioso'} pele="#f3d0b0" cabelo="#5a3a1e" />
    {corre && <LinhasVel f={f} x={xa} y={2060} h={900} />}
    {f < ma ? <Bola x={xa + 120} y={2040} r={48} f={f} />
      : <BolaVoo f={f} de={ma} duracao={10} x0={1180} y0={2040} x1={1640} y1={1460} r0={48} r1={18} arco={160} />}
    {f < im - 2 ? <Placa nome="MOUNT" cores={MUN.cores} x={1104} y={860} f={f} de={Math.max(0, mo)} size={120} rot={-2} />
      : <TextoPalco f={f} t="IMPEDIMENTO" x={1104} y={880} de={im} size={100} rot={3} cor="#ffd640" />}
  </Palco>);
};

// 2 — prancheta: escanteio e Tielemans abre o placar aos 47
const s2 = (f) => {
  const qu = wt(2, 'quarenta') - 3, es = wt(2, 'escanteio') - 3, ti = wt(2, 'Tielemans') - 3, pl = wt(2, 'placar') - 3, hit = hitDe(f, [qu, es, ti, pl]);
  const z = lerp(1.2, 1.06, smooth(ramp(f, 0, 30))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const t1 = ramp(f, es, es + 10), t2 = ramp(f, ti, ti + 8);
  const bx = f < ti ? lerp(1780, 1180, t1) : lerp(1180, 1104, t2), by = f < ti ? lerp(120, 420, t1) : lerp(420, 120, t2);
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 60))), lerp(700, 640, smooth(ramp(f, 0, 60))) + kick(f, hit) * 10, z * 1.15, null, kick(f, hit) * 0.8]} luz="vivo">
    <rect x={0} y={-500} width={2208} height={520} fill="#3b2a1e" /><Prancheta />
    {[[820, 300], [1000, 360], [1330, 320], [1104, 180]].map(([x, y], i) =>
      <Pino key={i} f={f} x={x + 10 * Math.sin(f * 0.3 + i)} y={y} cores={NFO.cores} de={i * 2} s={74} />)}
    {[[920, 440], [1180, 440], [1440, 420]].map(([x, y], i) => <Pino key={'u' + i} f={f} x={x} y={y + 8 * Math.sin(f * 0.25 + i)} cores={MUN.cores} de={4 + i * 2} s={84} />)}
    <Pino f={f} x={1104} y={90} cores={GK_NFO.cores} de={6} s={70} />
    {f >= es && f < ti && <Seta f={f} a={[1780, 120]} b={[1180, 420]} de={es} duracao={10} />}
    {f >= ti && <Seta f={f} a={[1180, 420]} b={[1104, 130]} de={ti} duracao={8} />}
    {f >= es && <circle cx={bx} cy={by} r={26} fill="#fff" stroke="#241726" strokeWidth={7} />}
    {f < es - 2 ? <TextoPalco f={f} t="47'" x={1104} y={900} de={Math.max(0, qu)} size={200} rot={-2} cor="#ffffff" />
      : f < pl - 2 ? <Placa nome="TIELEMANS" cores={MUN.cores} x={1104} y={880} f={f} de={Math.max(es, ti - 6)} size={110} rot={2} />
      : <TextoPalco f={f} t="1 x 0" x={1104} y={900} de={pl} size={190} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 3 — passe do Bruno, gol do Rashford (2x0), estádio à tarde, gol à esquerda
const s3 = (f) => {
  const pa = wt(3, 'passe') - 3, br = wt(3, 'Bruno') - 3, ra = wt(3, 'Rashford') - 3, entra = ra + 8, di = wt(3, 'dois') - 3, hit = hitDe(f, [pa, ra, entra, di]);
  const z = lerp(1.16, 1.02, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const pula = f >= entra + 4 ? Math.abs(Math.sin((f - entra) * 0.3)) * 50 : 0;
  return (<Palco cam={[lerp(1200, 980, smooth(ramp(f, 0, 80))), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Estadio f={f} luz="tarde" torcida={T_MIX} />
    <Gol x={760} base={1660} estufa={f >= entra ? Math.max(0, 1 - (f - entra) / 12) : 0} />
    <Goleiro f={f} time={GK_NFO} x={f >= ra ? lerp(760, 920, ramp(f, ra, ra + 6)) : 760 + 10 * Math.sin(f * 0.25)} base={1665}
      gesto={f >= ra ? 'up' : 'cintura'} expr={f >= entra ? 'choque' : 'bravo'} pele="#e2b48e" cabelo="#3a2414" />
    <Atleta f={f} time={MUN} num="8" x={1480} y={1990} h={780} seed={76} flip look={-1}
      chute={pulse(f, br, 5)} gesto={f >= entra + 4 ? 'comemora' : 'aponta'} expr={f >= entra ? 'sorriso' : 'curioso'} pele="#e8c4a0" cabelo="#2a1a10" />
    <Atleta f={f} time={MUN} num="10" x={1180} y={2060 - pula} h={880} seed={77} flip look={-1}
      chute={pulse(f, ra, 5)} gesto={f >= entra + 4 ? 'comemora' : 'cintura'} expr={f >= entra ? 'sorriso' : 'desconfiado'} pele="#5a3422" cabelo="#0c0808" />
    {f < br ? <Bola x={1380} y={1975} r={42} f={f} />
      : f < ra ? <BolaVoo f={f} de={br} duracao={Math.max(4, ra - br)} x0={1380} y0={1975} x1={1060} y1={2040} r0={44} r1={48} arco={40} />
      : <BolaVoo f={f} de={ra} duracao={8} x0={1060} y0={2040} x1={650} y1={1440} r0={48} r1={18} arco={60} />}
    {f < ra - 2 ? (f >= pa - 2 && <Placa nome="BRUNO FERNANDES" cores={MUN.cores} x={1104} y={860} f={f} de={pa} size={80} rot={2} />)
      : f < di - 2 ? <Placa nome="RASHFORD" cores={MUN.cores} x={1104} y={860} f={f} de={ra} size={120} rot={-2} />
      : <TextoPalco f={f} t="2 x 0" x={1104} y={880} de={di} size={200} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 4 — fundo da conta: 14 pontos, mas o Crystal Palace ainda joga hoje
const s4 = (f) => {
  const ca = wt(4, 'catorze') - 3, pa = wt(4, 'Palace') - 3, ho = wt(4, 'hoje') - 3, hit = hitDe(f, [ca, pa, ho]);
  const z = lerp(1.3, 1.1, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1350 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.6]} luz="vivo">
    <ContaBg />
    {f >= ho - 2 && <Calendario x={1440} y={1250} dia="27" mes="DEZ" s={0.6 * (1 + 0.15 * pulse(f, ho, 8))} />}
    <Atleta f={f} time={MUN} x={900} y={2000} h={880} seed={78} num=""
      look={f < pa ? 0.2 : 0.6} gesto={f >= pa ? 'ombros' : f >= ca ? 'punho' : 'cintura'} expr={f >= pa ? 'preocupado' : f >= ca ? 'sorriso' : 'curioso'}
      pele="#f0c8a4" cabelo="#3a2414" />
    {f < pa - 2 ? <TextoPalco f={f} t="14 PONTOS" x={1104} y={880} de={Math.max(0, ca)} size={120} rot={-2} cor="#ffd640" />
      : <Placa nome="CRYSTAL PALACE" cores={CRY.cores} x={1104} y={880} f={f} de={pa} size={72} rot={2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
