// BASTIDORES EP. 9 — O Jardim fica no Flamengo? (30/11/2026 21h). f = quadro local da cena (30 fps).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, Selo, Placa, Estadio, Telao, TelaoTexto, Coletiva, Mesa, Vestiario, ContaBg, Calendario,
  Confete, Trofeu, Foco, TextoPalco, Bandeira, wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const FLA = time('FLAMENGO'), CHA = time('CHAPECOENSE');
const TORC_FLA = {pele: '#c98d62', cabelo: '#151010', penteado: 'curto', roupa: '#c8102e', calca: '#111111'};
const TEC = {pele: '#ecc29c', cabelo: '#9a9a9a', penteado: 'curto', roupa: '#1a1a1a', calca: '#222222'};
const NOVO = {pele: '#e8b892', cabelo: '#2a1d14', penteado: 'curto', roupa: '#2b2f3a', calca: '#1a1a1a', barba: '#2a1d14'};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do rubro-negro) + coletiva: o técnico na mesa, placa JARDIM
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1200, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Coletiva cores={FLA.cores} /><Mesa y={1700} /></Palco>
    <Close f={f} {...TORC_FLA} expr={f < 16 ? 'curioso' : 'choque'} look={f < 16 ? -0.4 : 0} s={0.92} />
    <Selo f={f} t="BASTIDORES · EP. 9" y={300} size={62} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['O JARDIM', '*FICA?*']} y={430} size={120} stagger={0} />
  </>);
  const fi = wt(0, 'Flamengo') - 3, di = wt(0, 'disse') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, di]);
  const z = lerp(1.6, 1.42, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, di, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1350 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={FLA.cores} />
    <Pessoa f={f} x={1104} y={1800} h={900} seed={11} {...TEC} expr={f >= di ? 'desconfiado' : 'neutro'} look={f >= di ? 0.6 : -0.3}
      gesto={f >= di ? 'ombros' : 'maos_peito'} boca={0.5} sombra={false} />
    <Mesa y={1700} />
    <Placa nome="JARDIM" cores={FLA.cores} x={1104} y={860} f={f} de={CAPA} size={96} rot={-2} />
  </Palco>);
};

// 1 — estádio: campeão no 1º ano (taça genérica, confete) -> pode sair
const s1 = (f) => {
  const ca = wt(1, 'Campeao') - 3, sa = wt(1, 'sair') - 3, hit = hitDe(f, [ca, sa]);
  const z = lerp(1.3, 1.08, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, sa, 8));
  const festa = f < sa - 2;
  return (<><Palco cam={[1104 - 25 * Math.sin(f * 0.05), 1450 + kick(f, hit) * 10, z * 0.85, null, kick(f, hit) * 0.7]} luz={festa ? 'golden' : 'dusk'}>
    <Estadio f={f} luz="noite" torcida={['#c8102e', '#111111', '#ffffff']} />
    <Foco x={1104} y={1500} r={600} />
    <Pessoa f={f} x={1104} y={1980 - (festa ? Math.abs(Math.sin(f * 0.3)) * 50 : 0)} h={900} seed={11} {...TEC}
      expr={festa ? 'sorriso' : 'preocupado'} look={festa ? 0 : -0.7} gesto={festa ? 'comemora' : 'cabeca'} />
    {festa && <Trofeu x={1104} y={900 - 10 * Math.sin(f * 0.2)} h={220} s={pop(f, ca)} />}
    <Atleta f={f} time={FLA} x={690} y={2060} h={820} seed={5} num="9" look={1} gesto={festa ? 'comemora' : 'cintura'} expr={festa ? 'sorriso' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={FLA} x={1520} y={2060} h={820} seed={7} num="10" flip look={-1} gesto={festa ? 'up' : 'ombros'} expr={festa ? 'sorriso' : 'choque'} pele="#e4b48c" cabelo="#3a2414" />
    {f >= ca && festa && <Confete f={f} x={1104} y={500} de={ca} n={60} larg={1300} cores={['#c8102e', '#111111', '#ffd640']} seed="s1" />}
  </Palco>{festa ? (f >= ca - 2 && <Texto f={f} linhas={['*CAMPEÃO*']} y={330} size={170} de={ca} stagger={0} />)
    : <Texto f={f} linhas={['PODE *SAIR?*']} y={330} size={160} de={sa} stagger={0} />}</>);
};

// 2 — close da coletiva: "uma minoria quer que eu fique... a maioria não"
const s2 = (f) => {
  const mi = wt(2, 'minoria') - 3, ma = wt(2, 'maioria') - 3, hit = hitDe(f, [mi, ma]);
  const z = lerp(2.0, 1.75, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, ma, 8));
  return (<><Palco cam={[1104 + 20 * Math.sin(f * 0.06), 1180 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Coletiva cores={FLA.cores} />
    <Pessoa f={f} x={1104} y={1800} h={900} seed={11} {...TEC} expr={f >= ma ? 'desconfiado' : f >= mi ? 'curioso' : 'neutro'}
      look={f >= ma ? 0.8 : f >= mi ? -0.8 : 0} gesto={f >= ma ? 'ombros' : 'aponta'} boca={0.7} sombra={false} />
    <Mesa y={1700} />
  </Palco>{f < ma - 2 ? (f >= mi - 2 && <Texto f={f} linhas={['MINORIA: *FICA*']} y={330} size={140} de={mi} stagger={0} />)
    : <Texto f={f} linhas={['MAIORIA: *NÃO*']} y={330} size={140} de={ma} stagger={0} />}</>);
};

// 3 — conta: o contrato até 2027 e a cláusula de saída
const s3 = (f) => {
  const co = wt(3, 'contrato') - 3, se = wt(3, 'sete') - 3, cl = wt(3, 'clausula') - 3, hit = hitDe(f, [co, se, cl]);
  const z = lerp(1.35, 1.12, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, cl, 8));
  const k = pop(f, co);
  return (<><Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1350 + kick(f, hit) * 10, z * 0.85, null, kick(f, hit) * 0.8]} luz="frio">
    <ContaBg />
    <g transform={`translate(1330,1250) rotate(4) scale(${0.85 * k})`}>
      <rect x={-330} y={-430} width={660} height={860} rx={16} fill="#fbf6ea" stroke="#241726" strokeWidth={10} />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-250} y={-200 + i * 80} width={i % 2 ? 380 : 500} height={22} rx={10} fill="#c9c1b0" />)}
      <text x={0} y={-290} textAnchor="middle" fontFamily="Archivo" fontSize={84} fill="#241726">CONTRATO</text>
      {f >= cl - 2 && <g transform={`rotate(-12) scale(${pop(f, cl)})`}><rect x={-300} y={210} width={600} height={150} rx={20} fill="none" stroke="#c8102e" strokeWidth={14} />
        <text x={0} y={315} textAnchor="middle" fontFamily="Archivo" fontSize={86} fill="#c8102e">SAÍDA</text></g>}
    </g>
    <Pessoa f={f} x={760} y={1990} h={880} seed={11} {...TEC} look={0.8} gesto={f >= cl ? 'segura' : 'cintura'}
      expr={f >= cl ? 'desconfiado' : f >= se ? 'curioso' : 'neutro'} />
  </Palco>{f < cl - 2 ? (f >= se - 2 && <Texto f={f} linhas={['ATÉ *2027*']} y={330} size={170} de={se} stagger={0} />)
    : <Texto f={f} linhas={['CLÁUSULA DE *SAÍDA*']} y={330} size={120} de={cl} stagger={0} />}</>);
};

// 4 — telão: quarta, Flamengo x Chapecoense (2/12)
const s4 = (f) => {
  const qu = wt(4, 'quarta') - 3, ch = wt(4, 'Chapecoense') - 3, hit = hitDe(f, [qu, ch]);
  const z = lerp(1.5, 1.38, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 - 25 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 8, z * 0.82, null, kick(f, hit) * 0.6]} luz="vivo">
    <Telao f={f} luz="noite" torcida={['#c8102e', '#111111', '#1a7a3c']} />
    <Atleta f={f} time={FLA} x={800} y={2010} h={840} seed={5} num="9" look={0.8} gesto={f >= ch ? 'punho' : 'cintura'} expr={f >= ch ? 'bravo' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={CHA} x={1400} y={2010} h={820} seed={8} num="7" flip look={-0.8} gesto={f >= ch ? 'aponta' : 'cintura'} expr={f >= ch ? 'desconfiado' : 'neutro'} pele="#e4b48c" cabelo="#3a2414" />
    {f < ch - 2 ? (f >= qu - 2 && <TelaoTexto f={f} de={qu} linhas={[['QUARTA', 140]]} y={760} />)
      : <TelaoTexto f={f} de={ch} linhas={[['FLA x CHAPE', 100]]} y={780} />}
  </Palco>);
};

// 5 — vestiário: quem chega? Boneco genérico + placa SÉRGIO CONCEIÇÃO
const s5 = (f) => {
  const no = wt(5, 'nomes') - 3, se = wt(5, 'Sergio') - 3, hit = hitDe(f, [no, se]);
  const z = lerp(1.35, 1.1, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, se, 8));
  const chega = f >= se - 2;
  return (<><Palco cam={[1104 + 30 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 8, z * 0.9, null, kick(f, hit) * 0.6]} luz={chega ? 'vivo' : 'frio'}>
    <Vestiario cores={FLA.cores} />
    {chega ? <Pessoa f={f} x={1104} y={1800} h={900} seed={14} {...NOVO} expr="desconfiado" look={0} gesto="cintura" />
      : <Pessoa f={f} x={1104} y={1800} h={900} seed={14} pele="#2b2f3a" cabelo="#2b2f3a" roupa="#2b2f3a" calca="#2b2f3a" expr="neutro" />}
    {chega && <Placa nome="SÉRGIO CONCEIÇÃO" cores={['#ffffff', '#241726', '#241726']} x={1104} y={830} f={f} de={se} size={70} rot={-2} />}
  </Palco>{!chega && f >= no - 2 && <Texto f={f} linhas={['QUEM *CHEGA?*']} y={330} size={140} de={no} stagger={0} />}</>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
