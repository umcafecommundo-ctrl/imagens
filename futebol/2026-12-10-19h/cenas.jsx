// ESQUETE Bira (Palmeiras) x Duda (Flamengo) — quem teve o melhor ano? (10/12/2026 19h). BASTIDORES ep.26 só no registro interno.
import React from 'react';
import {Palco, Pessoa, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Sala, Calendario, Coletiva, Mesa,
  Bandeira, Vestiario, Trofeu, Foco, Confete, BIRA, DUDA, wt, boca, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const FLA = time('FLAMENGO');
const PAL = time('PALMEIRAS');
const SUN = time('SUNDOWNS');
const PSG = time('PSG');
const BIRA_P = {...BIRA, camisa: PAL.cores, faixa: PAL.faixa};
const DUDA_P = {...DUDA, camisa: FLA.cores, faixa: FLA.faixa};
const TORCIDA = ['#c8102e', '#111111', '#1b6b3a', '#ffffff'];
const RUBRO = ['#c8102e', '#111111', '#ffd640'];
const VERDE = ['#1b6b3a', '#ffffff', '#ffd640'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa: close do Duda (Flamengo) -> telão "10º BRASILEIRO"; Duda provoca, Bira desconfiado
const s0 = (f) => {
  const b = boca(0, f);
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA} /></Palco>
    <Close f={f} {...DUDA} roupa={FLA.cores[0]} expr={f < 12 ? 'curioso' : 'sorriso'} look={f < 18 ? 0.5 : -0.3} boca={b} s={0.92} />
    <Texto f={f} linhas={['QUEM TEVE O', '*MELHOR ANO*?']} y={400} size={130} stagger={0} />
  </>);
  const fl = wt(0, 'Flamengo') - 3, de = wt(0, 'décimo') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, fl, de]);
  const z = lerp(1.25, 1.05, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, de, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA} />
    {f < de - 2 ? <TelaoTexto f={f} de={CAPA} linhas={[['CAMPEÃO 2026', 130]]} y={800} cor="#ffffff" />
      : <TelaoTexto f={f} de={de} linhas={[['10º BRASILEIRO', 100]]} y={800} cor="#ffd640" />}
    {f >= de && <Confete f={f} de={de} x={1104} y={420} n={40} cores={RUBRO} />}
    <Pessoa f={f} x={780} y={2060} h={880} {...DUDA_P} look={1} boca={b}
      gesto={f >= de ? 'comemora' : f >= fl ? 'aponta' : 'cintura'} expr={f >= de ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1420} y={2060} h={880} {...BIRA_P} flip look={-1}
      gesto={f >= de ? 'ombros' : 'cintura'} expr={f >= de ? 'desconfiado' : 'neutro'} />
    {f < de - 2 && <Placa nome="DUDA" cores={FLA.cores} x={780} y={1080} f={f} de={CAPA} size={90} rot={-3} />}
  </Palco>);
};

// 1 — estádio de dia, foco: três taças genéricas surgem (Paulistão, Libertadores, penta); Bira comemora (placa BIRA)
const s1 = (f) => {
  const b = boca(1, f), pa = wt(1, 'Paulistão') - 3, li = wt(1, 'Libertadores') - 3, pe = wt(1, 'penta') - 3, hit = hitDe(f, [pa, li, pe]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, pe, 8));
  return (<Palco cam={[1104 + 18 * Math.sin(f * 0.05), 1420 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={['#1b6b3a', '#ffffff', '#1b6b3a']} />
    <Foco x={1104} y={1500} r={420} k={0.3} />
    {f >= pa - 2 && <Trofeu x={700} y={1200} h={230} rot={-6} s={pop(f, pa - 2)} />}
    {f >= li - 2 && <Trofeu x={1104} y={1150} h={280} s={pop(f, li - 2)} />}
    {f >= pe - 2 && <Trofeu x={1508} y={1200} h={230} rot={6} s={pop(f, pe - 2)} />}
    {f >= pe && <Confete f={f} de={pe} x={1104} y={420} n={50} cores={VERDE} />}
    <Pessoa f={f} x={780} y={2080} h={860} {...BIRA_P} look={1} boca={b}
      gesto={f >= pe ? 'comemora' : f >= pa ? 'up' : 'maos_peito'} expr={f >= pa ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1430} y={2080} h={850} {...DUDA_P} flip look={-1}
      gesto={f >= pe ? 'cabeca' : 'cintura'} expr={f >= pe ? 'preocupado' : 'desconfiado'} />
    {f < pa - 2 ? <Placa nome="BIRA" cores={PAL.cores} x={1104} y={800} f={f} de={0} size={90} rot={2} />
      : f < li - 2 ? <Placa nome="PAULISTÃO" cores={PAL.cores} x={1104} y={800} f={f} de={pa} size={88} rot={-2} />
      : f < pe - 2 ? <Placa nome="LIBERTADORES" cores={PAL.cores} x={1104} y={800} f={f} de={li} size={84} rot={2} />
      : <TextoPalco f={f} t="PENTA!" x={1104} y={800} de={pe} size={170} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 2 — sala: calendário 12 DEZ, Duda aponta o Sundowns e depois o PSG
const s2 = (f) => {
  const b = boca(2, f), ca = wt(2, 'Catar') - 3, sd = wt(2, 'Sundowns') - 3, ps = wt(2, 'PSG') - 3, hit = hitDe(f, [ca, sd, ps]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, ps, 8));
  return (<Palco cam={[1104 + 22 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="dia">
    <Sala luz="dia" f={f} />
    <Calendario x={1104} y={1020} dia="12" mes="DEZ" s={lerp(0.7, 0.85, easeOut(ramp(f, 0, 10)))} />
    {f >= sd - 2 && f < ps - 2 && <Bandeira f={f} x={560} y={1000} cores={SUN.cores} s={0.9} seed={3} mastro={700} />}
    {f >= ps - 2 && <Bandeira f={f} x={560} y={1000} cores={PSG.cores} s={0.9} seed={4} mastro={700} />}
    <Pessoa f={f} x={760} y={1800} h={900} {...DUDA_P} look={1} boca={b}
      gesto={f >= ps ? 'up' : f >= sd ? 'aponta' : 'acena'} expr={f >= ps ? 'sorriso' : f >= sd ? 'desconfiado' : 'curioso'} />
    <Pessoa f={f} x={1450} y={1800} h={880} {...BIRA_P} flip look={-1}
      gesto={f >= ps ? 'punho' : 'cintura'} expr={f >= ps ? 'desconfiado' : 'curioso'} />
    {f < sd - 2 ? (f >= ca - 2 && <TextoPalco f={f} t="NO CATAR..." x={1104} y={720} de={ca} size={110} rot={-2} cor="#ffffff" />)
      : f < ps - 2 ? <Placa nome="SUNDOWNS" cores={SUN.cores} x={1104} y={720} f={f} de={sd} size={90} rot={-2} />
      : <Placa nome="PSG" cores={PSG.cores} x={1104} y={720} f={f} de={ps} size={120} rot={2} />}
  </Palco>);
};

// 3 — coletiva rubro-negra com a cadeira VAZIA (sem técnico); Bira devolve, Duda em choque
const s3 = (f) => {
  const b = boca(3, f), te = wt(3, 'técnico') - 3, ja = wt(3, 'Jardine') - 3, tr = wt(3, 'treinador') - 3, hit = hitDe(f, [te, ja, tr]);
  const z = lerp(1.18, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, tr, 8));
  return (<Palco cam={[1104 + 18 * Math.sin(f * 0.05), 1400 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={[FLA.cores[0], '#111111']} />
    <Foco x={1104} y={1450} r={260} k={0.3} />
    {/* cadeira vazia atrás da mesa */}
    <rect x={984} y={1300} width={240} height={420} rx={30} fill="#2b2f3f" stroke="#241726" strokeWidth={10} />
    <Mesa y={1700} />
    {[1010, 1198].map((x) => <g key={x}><rect x={x - 8} y={1590} width={16} height={110} fill="#333" /><ellipse cx={x} cy={1585} rx={26} ry={34} fill="#111" stroke="#241726" strokeWidth={6} /></g>)}
    <Pessoa f={f} x={1420} y={2080} h={880} {...BIRA_P} flip look={-1} boca={b}
      gesto={f >= tr ? 'ombros' : f >= ja ? 'aponta' : 'cintura'} expr={f >= ja ? 'sorriso' : 'desconfiado'} />
    <Pessoa f={f} x={780} y={2080} h={880} {...DUDA_P} look={1}
      gesto={f >= tr ? 'cabeca' : 'cintura'} expr={f >= tr ? 'choque' : f >= ja ? 'preocupado' : 'curioso'} />
    {f < ja - 2 ? (f >= te - 2 && <TextoPalco f={f} t="E O TÉCNICO?" x={1104} y={860} de={te} size={120} rot={-2} cor="#ffffff" />)
      : f < tr - 2 ? <Placa nome="JARDINE NÃO VEM" cores={['#ffffff', '#c8102e', '#c8102e']} x={1104} y={860} f={f} de={ja} size={80} rot={2} />
      : <TextoPalco f={f} t="SEM TÉCNICO" x={1104} y={860} de={tr} size={104} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 4 — vestiário rubro-negro: Duda ergue a taça genérica e pergunta; Bira de braços cruzados
const s4 = (f) => {
  const b = boca(4, f), ta = wt(4, 'taça') - 3, me = wt(4, 'melhor') - 3, hit = hitDe(f, [ta, me]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, me, 8));
  return (<Palco cam={[1104 + 15 * Math.sin(f * 0.05), 1280 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={FLA.cores} />
    {f >= ta - 2 && <Trofeu x={1330} y={1000} h={240} rot={6} s={pop(f, ta - 2)} />}
    <Pessoa f={f} x={1420} y={1800} h={900} {...DUDA_P} flip look={-1} boca={b}
      gesto={f >= ta ? 'up' : 'cintura'} expr={f >= me ? 'desconfiado' : f >= ta ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={780} y={1800} h={900} {...BIRA_P} look={1}
      gesto={f >= me ? 'punho' : 'cintura'} expr={f >= me ? 'sorriso' : 'preocupado'} />
    {f >= me - 2 && <TextoPalco f={f} t="MELHOR ANO?" x={1104} y={740} de={me} size={96} rot={-3} cor="#ffd640" />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
