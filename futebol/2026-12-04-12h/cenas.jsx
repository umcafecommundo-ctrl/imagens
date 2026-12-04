// BASTIDORES EP. 16 — Final da Copa do Brasil: Weverton e Marcos Rocha, ex-Palmeiras, no Grêmio (04/12/2026 12h). f = quadro local (30 fps).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, Selo, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Gol, Goleiro, Prancheta, Pino, Seta,
  Vestiario, Trofeu, Foco, wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const GRE = time('GRÊMIO');
const PAL = time('PALMEIRAS');
const TORC_GRE = {pele: '#e2b48e', cabelo: '#2a1a10', penteado: 'curto', roupa: '#1e6fbf', calca: '#1d1d24'};
const TORC_PAL = {pele: '#a86a45', cabelo: '#151010', penteado: 'curto', roupa: '#1b6b3a', calca: '#3e4a6b'};
const TORCIDA = ['#1e6fbf', '#1b6b3a', '#ffffff', '#111111'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor gremista em choque) + estádio: jogador do Grêmio e do Palmeiras frente a frente
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA} /></Palco>
    <Close f={f} {...TORC_GRE} expr={f < 10 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Selo f={f} t="BASTIDORES · EP. 16" y={300} size={64} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['EX-PALMEIRAS', '*TIRAM A TAÇA*?']} y={430} size={118} stagger={0} />
  </>);
  const tc = wt(0, 'taca') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, tc]);
  const z = lerp(1.3, 1.1, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, tc, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(g * 0.05), 1420 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA} />
    <Atleta f={f} time={GRE} x={800} y={2040} h={860} seed={4} num="1" look={1} gesto={f >= tc ? 'punho' : 'aponta'}
      expr={f >= tc ? 'bravo' : 'desconfiado'} pele="#c98d62" cabelo="#151010" />
    <Atleta f={f} time={PAL} x={1410} y={2050} h={860} seed={7} num="10" flip look={-1} gesto={f >= tc ? 'maos_peito' : 'cintura'}
      expr={f >= tc ? 'choque' : 'curioso'} pele="#e4b48c" cabelo="#3a2414" />
    {f >= Math.max(CAPA, tc) - 2 && <TextoPalco f={f} t="A FINAL" x={1104} y={880} de={Math.max(CAPA, tc)} size={160} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 1 — telão: domingo, Grêmio x Palmeiras, jogo único em Brasília
const s1 = (f) => {
  const dm = wt(1, 'Domingo') - 3, un = wt(1, 'unico') - 3, br = wt(1, 'Brasilia') - 3, hit = hitDe(f, [dm, un, br]);
  const z = lerp(0.98, 1.07, smooth(ramp(f, 0, br + 10))) * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, un, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.04), 1340 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="tarde" torcida={TORCIDA} />
    <Pessoa f={f} x={780} y={2070} h={880} {...TORC_GRE} seed={3} look={1} gesto={f >= un ? 'comemora' : 'aponta'}
      expr={f >= un ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={1420} y={2070} h={860} {...TORC_PAL} seed={8} flip look={-1} gesto={f >= br ? 'punho' : 'cintura'}
      expr={f >= br ? 'sorriso' : 'desconfiado'} />
    {f < un - 2 ? <TelaoTexto f={f} de={Math.max(0, dm)} linhas={[['GRÊMIO x PALMEIRAS', 100], ['DOMINGO · 16H', 110]]} y={700} />
      : f < br - 2 ? <TelaoTexto f={f} de={un} linhas={[['JOGO ÚNICO', 125]]} y={770} cor="#ffd640" />
        : <TelaoTexto f={f} de={br} linhas={[['BRASÍLIA', 135]]} y={770} />}
  </Palco>);
};

// 2 — estádio de dia: no gol do Grêmio, Weverton (placa); 8 temporadas e 12 títulos pelo Palmeiras
const s2 = (f) => {
  const we = wt(2, 'Weverton') - 3, oi = wt(2, 'oito') - 3, dz = wt(2, 'doze') - 3, hit = hitDe(f, [we, oi, dz]);
  const z = lerp(1.25, 1.05, easeOut(ramp(f, 0, 16))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, dz, 8));
  const cx = lerp(1300, 1150, smooth(ramp(f, 0, 90)));
  return (<Palco cam={[cx, 1350 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Estadio f={f} luz="dia" torcida={TORCIDA} />
    <Gol x={1560} base={1660} />
    <Goleiro f={f} time={GRE} x={1540} base={1660} gesto={f >= dz ? 'up' : 'cintura'} expr={f >= dz ? 'sorriso' : 'bravo'} />
    <Pessoa f={f} x={cx - 330} y={2040} h={880} {...TORC_GRE} seed={11} look={1} gesto={f >= dz ? 'comemora' : f >= oi ? 'aponta' : 'segura'}
      expr={f >= dz ? 'sorriso' : f >= oi ? 'curioso' : 'neutro'} />
    {f < oi - 2 ? (f >= we - 2 && <Placa nome="WEVERTON" cores={GRE.cores} x={cx} y={820} f={f} de={we} size={96} rot={-2} />)
      : f < dz - 2 ? <TextoPalco f={f} t="8 TEMPORADAS" x={cx} y={820} de={oi} size={82} rot={2} />
        : <TextoPalco f={f} t="12 TÍTULOS" x={cx} y={820} de={dz} size={108} rot={-2} cor="#ffd640" />}
  </Palco>);
};

// 3 — prancheta: lateral direita do Grêmio, Marcos Rocha, também 12 títulos
const s3 = (f) => {
  const la = wt(3, 'lateral') - 3, ro = wt(3, 'Rocha') - 3, dz = wt(3, 'doze') - 3, hit = hitDe(f, [la, ro, dz]);
  const z = lerp(1.15, 1.0, smooth(ramp(f, 0, 50))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, dz, 8));
  const pinos = [[1104, 1850], [700, 1550], [1000, 1580], [1210, 1580], [1510, 1550], [800, 1250], [1104, 1200], [1400, 1250], [760, 900], [1104, 860], [1450, 900]];
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1250 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <Prancheta />
    {pinos.map(([x, y], i) => <Pino key={i} f={f} x={x} y={y} cores={GRE.cores} de={i * 2} rotulo={i === 4 ? '2' : ''} s={i === 4 ? 100 : 75} />)}
    <Seta f={f} a={[1560, 1600]} b={[1580, 1020]} de={la} duracao={12} />
    {f >= ro - 2 && <Foco x={1510} y={1550} r={260} k={0.35} />}
    {f < dz - 2 ? (f >= ro - 2 && <Placa nome="MARCOS ROCHA" cores={GRE.cores} x={1104} y={600} f={f} de={ro} size={84} rot={-2} />)
      : <TextoPalco f={f} t="+12 TÍTULOS" x={1104} y={600} de={dz} size={100} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 4 — vestiário do Grêmio com a taça genérica: 2020 o Palmeiras venceu a final; agora o troco?
const s4 = (f) => {
  const vi = wt(4, 'vinte') - 3, fi = wt(4, 'final') - 3, tr = wt(4, 'troco') - 3, hit = hitDe(f, [vi, fi, tr]);
  const z = lerp(1.18, 1.04, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, tr, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={GRE.cores} />
    {f >= tr - 2 && <Foco x={1104} y={1250} r={420} k={0.4} />}
    <Trofeu x={1104} y={1520} h={lerp(330, 420, easeOut(ramp(f, tr - 2, tr + 10)))} />
    <Atleta f={f} time={GRE} x={800} y={1840} h={860} seed={2} num="2" look={0.6} gesto={f >= tr ? 'punho' : f >= fi ? 'cabeca' : 'cintura'}
      expr={f >= tr ? 'bravo' : f >= fi ? 'preocupado' : 'neutro'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={GRE} x={1410} y={1850} h={860} seed={6} num="1" flip look={-0.6} gesto={f >= tr ? 'aponta' : 'ombros'}
      expr={f >= tr ? 'desconfiado' : 'curioso'} pele="#8a5a3c" cabelo="#151010" />
    {f < tr - 2 ? (f >= vi - 2 && <TextoPalco f={f} t="FINAL DE 2020" x={1104} y={780} de={vi} size={95} rot={-2} />)
      : <TextoPalco f={f} t="O TROCO?" x={1104} y={780} de={tr} size={125} rot={2} cor="#ffd640" />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
