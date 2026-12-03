// BASTIDORES EP. 14 — Flamengo oficializa a saída de Leonardo Jardim e José Boto (03/12/2026 19h). f = quadro local da cena (30 fps).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, Selo, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Coletiva, Mesa, Vestiario, Prancheta,
  Pino, Seta, Trofeu, Pufe, wt, boca, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const FLA = time('FLAMENGO');
const TORC_FLA = {pele: '#c98e66', cabelo: '#1a120c', penteado: 'curto', roupa: '#c8102e', calca: '#111111'};
const TORCIDA_FLA = ['#c8102e', '#111111', '#c8102e', '#ffffff'];
// técnico e diretor genéricos (bonecos inventados, sem rosto real)
const TEC = {pele: '#e6bc98', cabelo: '#5a5048', penteado: 'curto', roupa: '#1d1d24', calca: '#1d1d24'};
const DIR = {pele: '#d9a885', cabelo: '#3a3430', penteado: 'careca', roupa: '#2b3a55', calca: '#2b3a55', oculos: true};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor rubro-negro preocupado) + técnico no gramado com as 2 taças
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA_FLA} /></Palco>
    <Close f={f} {...TORC_FLA} expr="preocupado" look={f < 18 ? 0 : -0.6} s={0.92} />
    <Selo f={f} t="BASTIDORES · EP. 14" y={300} size={64} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['2 TÍTULOS', '*NÃO BASTAM*?']} y={430} size={118} stagger={0} />
  </>);
  const ja = wt(0, 'Jardim') - 3, na = wt(0, 'nao', 1) - 3, g = f - CAPA, hit = hitDe(f, [ja, na]);
  const z = lerp(1.3, 1.1, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, na, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(g * 0.05), 1420 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA_FLA} />
    <Trofeu x={1240} y={1880} h={300} rot={-4} />
    <Trofeu x={1470} y={1900} h={300} rot={5} />
    <Pessoa f={f} x={860} y={2040} h={900} {...TEC} seed={5} look={f >= na ? 0 : 1} gesto={f >= na ? 'ombros' : f >= ja ? 'cintura' : 'aponta'}
      expr={f >= na ? 'desconfiado' : 'curioso'} />
    {f >= Math.max(CAPA, na) - 2 && <TextoPalco f={f} t="PRA ELE, NÃO" x={1104} y={880} de={Math.max(CAPA, na)} size={100} rot={-3} />}
  </Palco>);
};

// 1 — telão: é oficial, Jardim e Boto deixam o Flamengo
const s1 = (f) => {
  const of = wt(1, 'oficial') - 3, bo = wt(1, 'Boto') - 3, de = wt(1, 'deixa') - 3, hit = hitDe(f, [of, bo, de]);
  const z = lerp(0.96, 1.05, smooth(ramp(f, 0, de + 10))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, of, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.04), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA_FLA} />
    <Atleta f={f} time={FLA} x={640} y={2080} h={760} seed={2} num="9" look={1} gesto={f >= de ? 'cabeca' : 'cintura'}
      expr={f >= de ? 'choque' : f >= of ? 'curioso' : 'neutro'} />
    <Pessoa f={f} x={1060} y={2060} h={800} {...TEC} seed={5} flip look={-1} gesto={f >= de ? 'acena' : 'maos_peito'}
      expr={f >= de ? 'sorriso' : 'neutro'} />
    {f >= bo - 2 && <Pufe f={f} x={1480} y={1900} de={bo - 2} />}
    {f >= bo - 2 && <Pessoa f={f} x={1490} y={2070} h={780} {...DIR} seed={7} flip look={-1} gesto={f >= de ? 'acena' : 'cintura'}
      expr={f >= de ? 'preocupado' : 'neutro'} />}
    {f < bo - 2 ? (f >= of - 2 && <TelaoTexto f={f} de={of} linhas={[['É OFICIAL', 140]]} y={760} cor="#ffd640" />)
      : <TelaoTexto f={f} de={bo} linhas={[['JARDIM E BOTO', 110], ['SAEM!', 150]]} y={700} />}
  </Palco>);
};

// 2 — vestiário: 2 taças (Carioca e Brasileirão)... mas caiu na Copa do Brasil e na Libertadores
const s2 = (f) => {
  const ca = wt(2, 'Carioca') - 3, br = wt(2, 'Brasileirao') - 3, cu = wt(2, 'caiu') - 3, hit = hitDe(f, [ca, br, cu]);
  const z = lerp(1.12, 1.0, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, cu, 8));
  const t1 = easeOut(ramp(f, ca - 2, ca + 6)), t2 = easeOut(ramp(f, br - 2, br + 6));
  return (<Palco cam={[lerp(1060, 1150, smooth(ramp(f, 0, 90))), 1300 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={FLA.cores} />
    {t1 > 0.02 && <Trofeu x={1200} y={1500} h={320 * t1} rot={-4} />}
    {t2 > 0.02 && <Trofeu x={1440} y={1500} h={320 * t2} rot={4} />}
    <Pessoa f={f} x={830} y={1820} h={900} {...TEC} seed={5} look={f >= cu ? 0 : 1} gesto={f >= cu ? 'cabeca' : f >= br ? 'comemora' : 'aponta'}
      expr={f >= cu ? 'preocupado' : 'sorriso'} />
    {f < cu - 2 ? (f >= br - 2 && <TextoPalco f={f} t="2 TAÇAS" x={1104} y={800} de={br} size={150} rot={-2} />)
      : <TextoPalco f={f} t="MAS CAIU" x={1104} y={800} de={cu} size={130} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 3 — coletiva: "só dois títulos não é suficiente"
const s3 = (f) => {
  const di = wt(3, 'disparou') - 3, ti = wt(3, 'dois') - 3, su = wt(3, 'suficiente') - 3, hit = hitDe(f, [di, ti, su]);
  const z = lerp(1.25, 1.1, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, su, 8));
  return (<><Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1200 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={[FLA.cores[0], FLA.cores[1]]} />
    <Pessoa f={f} x={1104} y={1800} h={900} {...TEC} seed={5} look={f >= su ? 0 : f >= ti ? -0.6 : 0.6} boca={boca(3, f)}
      gesto={f >= su ? 'punho' : f >= ti ? 'aponta' : 'maos_peito'} expr={f >= su ? 'bravo' : f >= di ? 'desconfiado' : 'neutro'} sombra={false} />
    <Mesa y={1700} />
    {f < su - 2 ? (f >= ti - 2 && <TextoPalco f={f} t="SÓ 2 TÍTULOS" x={1104} y={780} de={ti} size={112} rot={-3} />)
      : null}
  </Palco>
  {f >= su - 2 && <Texto f={f} de={su} linhas={['NÃO É', '*SUFICIENTE*']} y={330} size={112} />}
  </>);
};

// 4 — prancheta: o substituto? Sérgio Conceição entre os cotados
const s4 = (f) => {
  const co = wt(4, 'cotados') - 3, lu = wt(4, 'lugar') - 3, se = wt(4, 'Sergio') - 3, hit = hitDe(f, [co, lu, se]);
  const z = lerp(1.08, 0.96, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, se, 8));
  const pinos = [[560, 700], [1104, 620], [1650, 700], [760, 1000], [1450, 1000]];
  return (<Palco cam={[1104 - 25 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Prancheta />
    {pinos.map(([x, y], i) => <Pino key={i} f={f} x={x} y={y} cores={FLA.cores} de={2 + i * 3} s={70} />)}
    <Pino f={f} x={1104} y={1420} cores={['#ffd640', '#241726']} de={co} rotulo="?" s={110} />
    <Seta f={f} a={[1104, 1300]} b={[1104, 1120]} de={lu} duracao={10} />
    <Pessoa f={f} x={1480} y={2160} h={900} {...TORC_FLA} seed={3} flip look={-1} gesto={f >= se ? 'aponta' : 'cintura'}
      expr={f >= se ? 'choque' : f >= co ? 'curioso' : 'desconfiado'} />
    {f >= se - 2 && <Placa nome="SÉRGIO CONCEIÇÃO" cores={['#1d1d24', '#ffffff']} x={1104} y={820} f={f} de={se} size={70} rot={-2} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
