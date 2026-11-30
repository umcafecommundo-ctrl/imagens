// BASTIDORES EP. 8 — Grêmio ou Palmeiras: quem leva a Copa do Brasil? (30/11/2026 19h). f = quadro local da cena (30 fps).
import React from 'react';
import {Palco, Atleta, Close, Texto, Selo, Placa, Estadio, Telao, TelaoTexto, Vestiario, ContaBg, Calendario, Confete, Trofeu, Foco,
  Bandeira, wt, time, lerp, ramp, smooth, easeOut, pulse, kick, pop} from '../kit';

const GRE = time('GRÊMIO'), PAL = time('PALMEIRAS'), CRU = time('CRUZEIRO');
const TORC_GRE = {pele: '#e4b48c', cabelo: '#3a2414', penteado: 'curto', roupa: '#1e6fbf', calca: '#111111'};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do gremista) + estádio: Grêmio e Palmeiras cara a cara com a taça no meio
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={['#1e6fbf', '#111111', '#1b6b3a']} /></Palco>
    <Close f={f} {...TORC_GRE} expr={f < 18 ? 'curioso' : 'choque'} look={f < 18 ? -0.4 : 0} s={0.92} />
    <Selo f={f} t="BASTIDORES · EP. 8" y={300} size={62} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['GRÊMIO OU PALMEIRAS:', '*QUEM LEVA?*']} y={430} size={104} stagger={0} />
  </>);
  const pa = wt(0, 'Palmeiras') - 3, le = wt(0, 'leva') - 3, g = f - CAPA, hit = hitDe(f, [pa, le]);
  const z = lerp(1.15, 0.98, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, le, 8));
  return (<><Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1450 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={['#1e6fbf', '#111111', '#1b6b3a', '#ffffff']} />
    <Foco x={1104} y={1500} r={600} />
    <Trofeu x={1104} y={1560 - 10 * Math.sin(f * 0.15)} h={360} s={pop(f, CAPA)} />
    <Atleta f={f} time={GRE} x={720} y={2040} h={860} seed={3} num="10" look={1} gesto="punho" expr={f >= le ? 'bravo' : 'desconfiado'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={PAL} x={1490} y={2040} h={860} seed={9} num="9" flip look={-1} gesto={f >= pa ? 'aponta' : 'cintura'} expr={f >= le ? 'bravo' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
  </Palco><Texto f={f} linhas={['*QUEM LEVA?*']} y={330} size={160} de={CAPA} stagger={0} /></>);
};

// 1 — telão: domingo 16h em Brasília, jogo único
const s1 = (f) => {
  const dom = wt(1, 'domingo') - 3, qu = wt(1, 'quatro') - 3, br = wt(1, 'Brasilia') - 3, un = wt(1, 'unico') - 3, hit = hitDe(f, [dom, qu, br, un]);
  const z = lerp(1.3, 1.08, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<><Palco cam={[1104 - 25 * Math.sin(f * 0.05), 1180 + kick(f, hit) * 8, z * 0.82, null, kick(f, hit) * 0.6]} luz="vivo">
    <Telao f={f} luz="dia" torcida={['#1e6fbf', '#1b6b3a', '#ffffff']} />
    <Calendario x={1520} y={1560} dia="6" mes="DEZ" s={0.75 * pop(f, dom)} />
    <Atleta f={f} time={PAL} x={760} y={2000} h={820} seed={9} num="9" look={0.6} gesto={f >= un ? 'up' : 'aponta'} expr={f >= un ? 'choque' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
    {f < un - 2 ? (f >= qu - 2 && <TelaoTexto f={f} de={qu} linhas={[[f >= br - 2 ? 'BRASÍLIA' : 'DOMINGO 16H', 150]]} y={760} />) : null}
  </Palco>{f >= un - 2 && <Texto f={f} linhas={['*JOGO ÚNICO*']} y={330} size={160} de={un} stagger={0} />}</>);
};

// 2 — sala de troféus do Palmeiras: 4 taças e o lugar da 5ª
const s2 = (f) => {
  const te = wt(2, 'tetra') - 3, ci = wt(2, 'cinco') - 3, hit = hitDe(f, [te, ci]);
  const z = lerp(1.35, 1.1, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, ci, 8));
  const xs = [420, 760, 1100, 1440, 1780];
  return (<><Palco cam={[1104 + 30 * Math.sin(f * 0.05), 1180 + kick(f, hit) * 8, z * 0.9, null, kick(f, hit) * 0.6]} luz="golden">
    <Vestiario cores={PAL.cores} />
    <rect x={250} y={1180} width={1710} height={40} fill="#a8723f" stroke="#241726" strokeWidth={8} />
    {xs.slice(0, 4).map((x, i) => <Trofeu key={i} x={x} y={1030} h={260} s={pop(f, 4 + i * 4)} />)}
    {f >= ci - 2 ? <Trofeu x={xs[4]} y={1030 - 12 * Math.sin(f * 0.25)} h={260} s={pop(f, ci)} />
      : <text x={xs[4]} y={1080} textAnchor="middle" fontFamily="Archivo" fontSize={200} fill="#ffd640" stroke="#241726" strokeWidth={8}>?</text>}
    <Atleta f={f} time={PAL} x={1104} y={1980 - (f >= ci ? Math.abs(Math.sin(f * 0.3)) * 50 : 0)} h={860} seed={9} num="9" look={0.8}
      gesto={f >= ci ? 'comemora' : f >= te ? 'up' : 'aponta'} expr={f >= ci ? 'sorriso' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
  </Palco>{f < ci - 2 ? (f >= te - 2 && <Texto f={f} linhas={['TETRA DA *AMÉRICA*']} y={330} size={120} de={te} stagger={0} />)
    : <Texto f={f} linhas={['A *5ª*?']} y={330} size={190} de={ci} stagger={0} />}</>);
};

// 3 — gramado: gremista com bandeira; 5 taças; com a 6ª iguala o Cruzeiro
const s3 = (f) => {
  const ci = wt(3, 'cinco') - 3, se = wt(3, 'sexta') - 3, cr = wt(3, 'Cruzeiro') - 3, hit = hitDe(f, [ci, se, cr]);
  const z = lerp(1.3, 1.1, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<><Palco cam={[1104 - 30 * Math.sin(f * 0.05), 1450 + kick(f, hit) * 10, z * 0.85, null, kick(f, hit) * 0.7]} luz="tarde">
    <Estadio f={f} luz="tarde" torcida={['#1e6fbf', '#111111', '#ffffff']} />
    <Bandeira f={f} x={280} y={1200} cores={GRE.cores} s={1.1} />
    <Atleta f={f} time={GRE} x={820} y={2050} h={860} seed={3} num="10" look={f >= cr ? 0.8 : 0.2}
      gesto={f >= se ? 'punho' : 'aponta'} expr={f >= cr ? 'desconfiado' : f >= se ? 'sorriso' : 'curioso'} pele="#e4b48c" cabelo="#3a2414" />
    {f >= cr - 2 && <Atleta f={f} time={CRU} x={1420} y={2050} h={820} seed={6} num="8" flip look={-1} gesto="cintura" expr="desconfiado" pele="#c98d62" cabelo="#151010" />}
    {f < cr - 2 && f >= ci - 2 && [0, 1, 2, 3, 4].map((i) => <Trofeu key={i} x={1180 + (i % 3) * 200} y={1250 + Math.floor(i / 3) * 280} h={220} s={pop(f, ci + i * 2)} />)}
    {f >= cr - 2 && <Placa nome="CRUZEIRO 6" cores={CRU.cores} x={1420} y={1050} f={f} de={cr} size={90} rot={2} />}
  </Palco>{f >= se - 2 && f < cr - 2 && <Texto f={f} linhas={['A *6ª*']} y={330} size={190} de={se} stagger={0} />}</>);
};

// 4 — conta: Grêmio na zona da queda, 18º
const s4 = (f) => {
  const qu = wt(4, 'queda') - 3, de = wt(4, 'decimo') - 3, hit = hitDe(f, [qu, de]);
  const z = lerp(1.35, 1.12, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, de, 8));
  return (<><Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1350 + kick(f, hit) * 10, z * 0.85, null, kick(f, hit) * 0.8]} luz="frio">
    <ContaBg />
    <rect x={260} y={1000} width={1688} height={260} rx={30} fill="#b3202a" opacity={0.85 * ramp(f, qu - 2, qu + 4)} stroke="#241726" strokeWidth={10} />
    {f >= qu - 2 && f < de - 2 && <text x={1104} y={1175} textAnchor="middle" fontFamily="Archivo" fontSize={110} fill="#fff" stroke="#241726" strokeWidth={6}>ZONA DA QUEDA</text>}
    <Atleta f={f} time={GRE} x={1104} y={2010} h={880} seed={3} num="10" look={-0.3} gesto={f >= de ? 'cabeca' : 'maos_peito'}
      expr={f >= de ? 'medo' : f >= qu ? 'preocupado' : 'neutro'} pele="#e4b48c" cabelo="#3a2414" />
  </Palco>{f >= de - 2 && <Texto f={f} linhas={['GRÊMIO *18º*']} y={330} size={160} de={de} stagger={0} />}</>);
};

// 5 — lembrança (sépia): final de 2020, Palmeiras comemora, Grêmio lamenta; 3 x 0
const s5 = (f) => {
  const fi = wt(5, 'final') - 3, pa = wt(5, 'Palmeiras') - 3, tr = wt(5, 'tres') - 3, hit = hitDe(f, [pa, tr]);
  const z = lerp(1.3, 1.1, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<><Palco cam={[1104 - 25 * Math.sin(f * 0.05), 1450 + kick(f, hit) * 10, z * 0.85, null, kick(f, hit) * 0.7]} luz="sepia">
    <Estadio f={f} luz="noite" torcida={['#1b6b3a', '#ffffff', '#1b6b3a']} />
    <Atleta f={f} time={PAL} x={800} y={2040 - (f >= pa ? Math.abs(Math.sin(f * 0.32)) * 50 : 0)} h={860} seed={9} num="15" look={1}
      gesto={f >= pa ? 'comemora' : 'cintura'} expr={f >= pa ? 'sorriso' : 'curioso'} pele="#c98d62" cabelo="#151010" />
    <Atleta f={f} time={GRE} x={1420} y={2040} h={840} seed={3} num="10" flip look={-1} gesto={f >= pa ? 'cabeca' : 'cintura'}
      expr={f >= tr ? 'medo' : f >= pa ? 'choque' : 'preocupado'} pele="#e4b48c" cabelo="#3a2414" />
    {f >= pa && <Confete f={f} x={720} y={500} de={pa} n={50} larg={1100} cores={['#1b6b3a', '#ffffff', '#ffd640']} seed="s5" />}
  </Palco>{f < tr - 2 ? (f >= fi - 2 && <Texto f={f} linhas={['FINAL DE *2020*']} y={330} size={140} de={fi} stagger={0} />)
    : <Texto f={f} linhas={['*3 x 0*']} y={330} size={200} de={tr} stagger={0} />}</>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
