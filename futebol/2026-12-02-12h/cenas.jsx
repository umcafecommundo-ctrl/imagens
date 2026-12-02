// BASTIDORES EP. 13 — Flamengo recebe a taça hoje no Maracanã (02/12/2026 12h). f = quadro local da cena (30 fps).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, Selo, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Coletiva, Mesa, ContaBg, Calendario,
  Trofeu, Foco, Confete, Explosao, FogosLoop,
  wt, time, lerp, ramp, smooth, easeOut, pop, pulse, kick, INK} from '../kit';

const FLA = time('FLAMENGO'), PAL = time('PALMEIRAS'), CHA = time('CHAPECOENSE');
const TORC_FLA = {pele: '#c98e66', cabelo: '#1a120c', penteado: 'curto', roupa: '#c8102e', calca: '#111111'};
const TORCIDA_FLA = ['#c8102e', '#111111', '#c8102e', '#ffffff'];
const TORCIDA_PAL = ['#1b6b3a', '#ffffff', '#1b6b3a', '#1b6b3a'];
// técnico genérico (boneco inventado, sem rosto real)
const TEC = {pele: '#e6bc98', cabelo: '#5a5048', penteado: 'curto', roupa: '#1d1d24', calca: '#1d1d24'};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor rubro-negro curioso) + jogador do Fla olhando a taça no estádio
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA_FLA} /></Palco>
    <Close f={f} {...TORC_FLA} expr="curioso" look={0} s={0.92} />
    <Selo f={f} t="BASTIDORES · EP. 13" y={300} size={64} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['A TAÇA DO FLA', 'SÓ *HOJE*?']} y={430} size={118} stagger={0} />
  </>);
  const ho = wt(0, 'hoje') - 3, ol = wt(0, 'isso') - 3, g = f - CAPA;
  const z = lerp(1.3, 1.1, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, ol, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(g * 0.05), 1420 + kick(f, ol) * 10, z, null, kick(f, ol) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA_FLA} />
    <Trofeu x={1500} y={1820} h={460} rot={4} />
    <Atleta f={f} time={FLA} x={820} y={2050} h={880} seed={2} num="9" look={1} gesto={f >= ol ? 'aponta' : 'cabeca'}
      expr={f >= ol ? 'desconfiado' : 'curioso'} />
    {f >= Math.max(CAPA, ho) - 2 && <TextoPalco f={f} t="SÓ HOJE?" x={1104} y={880} de={Math.max(CAPA, ho)} size={130} rot={-3} />}
  </Palco>);
};

// 1 — estádio de dia: o 1 a 1 com o Palmeiras fora de casa
const s1 = (f) => {
  const em = wt(1, 'empate') - 3, pa = wt(1, 'Palmeiras') - 3, fo = wt(1, 'fora') - 3, hit = hitDe(f, [em, pa, fo]);
  const z = lerp(1.12, 1.0, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, pa, 8));
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 80))), 1440 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={TORCIDA_PAL} />
    <Atleta f={f} time={PAL} x={1440} y={1980} h={760} seed={4} num="10" flip look={-1} gesto={f >= fo ? 'ombros' : 'cintura'}
      expr={f >= fo ? 'preocupado' : 'neutro'} />
    <Atleta f={f} time={FLA} x={770} y={1980} h={760} seed={2} num="9" look={1} gesto={f >= fo ? 'comemora' : 'punho'}
      expr={f >= fo ? 'sorriso' : 'curioso'} />
    {f < pa - 2 ? (f >= em - 2 && <TextoPalco f={f} t="1 x 1" x={1104} y={860} de={em} size={170} rot={-2} />)
      : <Placa nome="FORA DE CASA" cores={PAL.cores} x={1104} y={860} f={f} de={pa} size={96} rot={2} />}
  </Palco>);
};

// 2 — calendário: a festa ficou pra última rodada
const s2 = (f) => {
  const fe = wt(2, 'festa') - 3, ul = wt(2, 'ultima') - 3, hit = hitDe(f, [fe, ul]);
  const z = lerp(1.1, 0.98, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, ul, 8));
  return (<Palco cam={[1104 - 25 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <ContaBg />
    <Calendario x={1460} y={1060} dia={2} mes="DEZ" s={1.15 * (1 + 0.08 * pulse(f, ul, 8))} />
    <Pessoa f={f} x={820} y={1820} h={860} {...TORC_FLA} seed={3} look={1} gesto={f >= ul ? 'aponta' : f >= fe ? 'segura' : 'cintura'}
      expr={f >= ul ? 'sorriso' : 'curioso'} />
    {f >= fe - 2 && <Trofeu x={1460} y={1760} h={300 * easeOut(ramp(f, fe - 2, fe + 6))} rot={-5} />}
    {f >= ul - 2 && <TextoPalco f={f} t="ÚLTIMA RODADA" x={1104} y={760} de={ul} size={100} rot={-2} />}
  </Palco>);
};

// 3 — telão: hoje x Chapecoense, Maracanã, 21h30
const s3 = (f) => {
  const ch = wt(3, 'Chapecoense') - 3, ma = wt(3, 'Maracana') - 3, me = wt(3, 'meia') - 3, hit = hitDe(f, [ch, ma, me]);
  const z = lerp(0.96, 1.04, smooth(ramp(f, 0, me + 8))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, me, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.04), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA_FLA} />
    <Atleta f={f} time={CHA} x={1460} y={2080} h={820} seed={9} num="8" flip look={-1} gesto="cintura" expr="desconfiado" />
    <Atleta f={f} time={FLA} x={750} y={2080} h={820} seed={2} num="9" look={1} gesto={f >= me ? 'acena' : 'cintura'}
      expr={f >= me ? 'sorriso' : 'curioso'} />
    {f < ma - 2 ? (f >= ch - 2 && <TelaoTexto f={f} de={ch} linhas={[['x CHAPECOENSE', 96]]} y={760} />)
      : f < me - 2 ? <TelaoTexto f={f} de={ma} linhas={[['MARACANÃ', 116]]} y={760} />
      : <TelaoTexto f={f} de={me} linhas={[['HOJE 21H30', 120]]} y={760} cor="#ffd640" />}
  </Palco>);
};

// 4 — estádio à noite: apito, 81 pontos, taça levantada
const s4 = (f) => {
  const ap = wt(4, 'apito') - 3, oi = wt(4, 'oitenta') - 3, ta = wt(4, 'taca') - 3, hit = hitDe(f, [ap, oi, ta]);
  const z = lerp(0.98, 1.08, smooth(ramp(f, 0, ta + 10))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, ta, 8));
  const sobe = easeOut(ramp(f, ta - 2, ta + 10));
  return (<Palco cam={[1104 - 25 * Math.sin(f * 0.05), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA_FLA} pulo={f >= ta ? 2 : 1} />
    {f >= ta && <FogosLoop f={f - ta} lista={[[500, 500, '#ffd640'], [1700, 450, '#ffffff'], [1104, 380, '#e85a5a']]} />}
    <Atleta f={f} time={FLA} x={1470} y={2030} h={780} seed={5} num="7" flip look={-1} gesto={f >= ta ? 'comemora' : 'punho'}
      expr={f >= oi ? 'sorriso' : 'neutro'} />
    <Atleta f={f} time={FLA} x={820} y={2060} h={840} seed={2} num="9" look={0} gesto={f >= ta ? 'up' : 'cintura'}
      expr={f >= ta ? 'sorriso' : 'curioso'} />
    {f >= ta - 2 && <Trofeu x={900} y={lerp(1330, 1110, sobe)} h={300} rot={2 * Math.sin(f * 0.2)} />}
    {f < ta - 2 && f >= oi - 2 && <TextoPalco f={f} t="81 PONTOS" x={1104} y={860} de={oi} size={150} rot={-2} />}
    <Confete f={f} x={1104} y={400} de={ta + 2} n={70} larg={1400} cores={['#c8102e', '#111111', '#ffffff', '#ffd640']} seed="s4" />
  </Palco>);
};

// 5 — coletiva: despedida do Leonardo Jardim
const s5 = (f) => {
  const de = wt(5, 'despedida') - 3, ja = wt(5, 'Jardim') - 3, hit = hitDe(f, [de, ja]);
  const z = lerp(1.22, 1.1, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, de, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1200 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={[FLA.cores[0], FLA.cores[1]]} />
    <Pessoa f={f} x={1104} y={1800} h={900} {...TEC} seed={5} look={f >= ja ? 0 : 0.6} gesto={f >= de ? 'acena' : 'maos_peito'}
      expr={f >= ja ? 'sorriso' : 'preocupado'} lagrima={f >= ja ? ramp(f, ja, ja + 20) : 0} sombra={false} />
    <Mesa y={1700} />
    {f < ja - 2 ? (f >= de - 2 && <TextoPalco f={f} t="DESPEDIDA" x={1104} y={780} de={de} size={150} rot={-3} />)
      : <Placa nome="LEONARDO JARDIM" cores={FLA.cores} x={1104} y={780} f={f} de={ja} size={84} rot={2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
