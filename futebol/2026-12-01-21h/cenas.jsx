// BASTIDORES EP. 12 — Leonardo Jardim deixa o Flamengo (01/12/2026 21h). f = quadro local da cena (30 fps).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, Selo, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Coletiva, Mesa, Vestiario, ContaBg,
  Trofeu, Foco, Confete, Explosao,
  wt, time, lerp, ramp, smooth, easeOut, pop, pulse, kick, INK} from '../kit';

const FLA = time('FLAMENGO'), CHA = time('CHAPECOENSE');
const TORC_FLA = {pele: '#e0b08a', cabelo: '#2a1a10', penteado: 'curto', roupa: '#c8102e', calca: '#111111'};
const TORCIDA_FLA = ['#c8102e', '#111111', '#c8102e', '#ffffff'];
// técnico genérico (boneco inventado, sem rosto real): agasalho escuro com detalhe vermelho
const TEC = {pele: '#e6bc98', cabelo: '#5a5048', penteado: 'curto', roupa: '#1d1d24', calca: '#1d1d24'};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor rubro-negro) + técnico na beira do campo
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA_FLA} /></Palco>
    <Close f={f} {...TORC_FLA} expr="preocupado" look={0} s={0.92} />
    <Selo f={f} t="BASTIDORES · EP. 12" y={300} size={64} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['JARDIM TINHA QUE', '*FICAR*?']} y={430} size={112} stagger={0} />
  </>);
  const fi = wt(0, 'Flamengo') - 3, ol = wt(0, 'isso') - 3, g = f - CAPA;
  const z = lerp(1.3, 1.1, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, ol, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(g * 0.05), 1420 + kick(f, ol) * 10, z, null, kick(f, ol) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA_FLA} />
    <Pessoa f={f} x={1104} y={2050} h={900} {...TEC} seed={5} look={f >= ol ? 0 : -1} gesto={f >= ol ? 'aponta' : 'cintura'}
      expr={f >= ol ? 'curioso' : 'neutro'} />
    <Placa nome="LEONARDO JARDIM" cores={FLA.cores} x={1104} y={880} f={f} de={Math.max(CAPA, fi)} size={84} rot={-2} />
  </Palco>);
};

// 1 — sala de troféus: Carioca e Brasileirão
const s1 = (f) => {
  const ca = wt(1, 'Carioca') - 3, br = wt(1, 'Brasileirao') - 3, hit = hitDe(f, [ca, br]);
  const z = lerp(1.1, 0.98, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, br, 8));
  return (<Palco cam={[1104 - 25 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <ContaBg />
    {f >= ca - 2 && <Trofeu x={700} y={1500} h={330 * easeOut(ramp(f, ca - 2, ca + 6))} rot={-6} />}
    {f >= br - 2 && <Trofeu x={1500} y={1480} h={420 * easeOut(ramp(f, br - 2, br + 6))} rot={5} />}
    <Pessoa f={f} x={1104} y={1820} h={880} {...TEC} seed={5} look={f >= br ? 1 : -1} gesto={f >= br ? 'comemora' : f >= ca ? 'punho' : 'acena'}
      expr={f >= br ? 'sorriso' : 'curioso'} />
    {f < br - 2 ? (f >= ca - 2 && <Placa nome="CARIOCA" cores={FLA.cores} x={1104} y={820} f={f} de={ca} size={100} rot={-2} />)
      : <><Explosao f={f} x={1104} y={820} de={br} r={180} /><TextoPalco f={f} t="BRASILEIRÃO" x={1104} y={820} de={br} size={130} rot={2} /></>}
    <Confete f={f} x={1104} y={400} de={br + 2} n={60} larg={1300} seed="s1" />
  </Palco>);
};

// 2 — coletiva: decidiu sair
const s2 = (f) => {
  const im = wt(2, 'imprensa') - 3, sa = wt(2, 'sair') - 3, hit = hitDe(f, [im, sa]);
  const z = lerp(1.22, 1.1, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, sa, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1200 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={[FLA.cores[0], FLA.cores[1]]} />
    <Pessoa f={f} x={1104} y={1800} h={900} {...TEC} seed={5} look={f >= sa ? 0 : 0.6} gesto={f >= sa ? 'ombros' : 'maos_peito'}
      expr={f >= sa ? 'preocupado' : 'neutro'} sombra={false} />
    <Mesa y={1700} />
    {f >= sa - 2 && <TextoPalco f={f} t="VAI SAIR" x={1104} y={780} de={sa} size={160} rot={-3} />}
  </Palco>);
};

// 3 — telão: contrato até 2027, sem multa
const s3 = (f) => {
  const co = wt(3, 'contrato') - 3, se = wt(3, 'sete') - 3, mu = wt(3, 'multa') - 3, hit = hitDe(f, [se, mu]);
  const z = lerp(0.98, 1.08, smooth(ramp(f, 0, mu + 8))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.04), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA_FLA} />
    <Pessoa f={f} x={1104} y={2080} h={940} {...TEC} seed={5} look={f >= mu ? 0 : -0.5} gesto={f >= mu ? 'acena' : f >= co ? 'segura' : 'cintura'}
      expr={f >= mu ? 'sorriso' : 'desconfiado'} />
    {f < mu - 2 ? (f >= se - 2 && <TelaoTexto f={f} de={se} linhas={[['ATÉ 2027', 120]]} y={760} />)
      : <TelaoTexto f={f} de={mu} linhas={[['SEM MULTA', 110]]} y={760} cor="#ffd640" />}
  </Palco>);
};

// 4 — Maracanã: despedida contra a Chapecoense
const s4 = (f) => {
  const de = wt(4, 'despedida') - 3, ch = wt(4, 'Chapecoense') - 3, ma = wt(4, 'Maracana') - 3, hit = hitDe(f, [ch, ma]);
  const z = lerp(1.0, 1.1, smooth(ramp(f, 0, ma + 10))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, ma, 8));
  return (<Palco cam={[lerp(1040, 1120, smooth(ramp(f, 0, 90))), 1440 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA_FLA} />
    <Atleta f={f} time={CHA} x={1660} y={1960} h={780} seed={9} num="8" flip look={-1} gesto="cintura" expr="desconfiado" />
    <Atleta f={f} time={FLA} x={560} y={1960} h={780} seed={2} num="10" look={1} gesto={f >= ma ? 'acena' : 'cintura'} expr="sorriso" />
    <Pessoa f={f} x={1104} y={2060} h={920} {...TEC} seed={5} look={0} gesto={f >= de ? 'acena' : 'cintura'}
      expr={f >= ma ? 'sorriso' : 'curioso'} lagrima={f >= ma ? ramp(f, ma, ma + 20) : 0} />
    {f < ma - 2 ? (f >= ch - 2 && <Placa nome="x CHAPECOENSE" cores={CHA.cores} x={1104} y={860} f={f} de={ch} size={92} rot={-2} />)
      : <TextoPalco f={f} t="ÚLTIMO JOGO" x={1104} y={920} de={ma} size={92} rot={2} />}
  </Palco>);
};

// 5 — vestiário do Flamengo: quem vem agora?
const s5 = (f) => {
  const ve = wt(5, 'vem') - 3, dn = wt(5, 'definiu') - 3, hit = hitDe(f, [ve, dn]);
  const z = lerp(0.98, 1.08, smooth(ramp(f, 0, dn + 10))) * (1 + 0.0012 * f) * (1 + 0.12 * pulse(f, ve, 8));
  return (<Palco cam={[1104 - 30 * Math.sin(f * 0.05), 1280 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={FLA.cores} />
    <Atleta f={f} time={FLA} x={760} y={1800} h={820} seed={2} num="10" look={0.5} gesto={f >= ve ? 'ombros' : 'cintura'}
      expr={f >= dn ? 'preocupado' : 'curioso'} />
    <Atleta f={f} time={FLA} x={1450} y={1800} h={820} seed={7} num="9" flip look={-0.5} gesto={f >= ve ? 'cabeca' : 'cintura'}
      expr={f >= dn ? 'desconfiado' : 'curioso'} />
    <Foco x={1104} y={1600} r={420} k={0.5 * ramp(f, ve, ve + 8)} />
    {f >= ve - 2 && <TextoPalco f={f} t="QUEM VEM?" x={1104} y={880} de={ve} size={120} rot={-3} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
