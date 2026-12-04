// BASTIDORES EP. 15 — Inter rebaixado: nota "Falhamos", conta da Série B e fim do mandato (04/12/2026 08h30). f = quadro local (30 fps).
import React from 'react';
import {Palco, Pessoa, Atleta, Close, Texto, Selo, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Coletiva, Mesa, Vestiario, ContaBg,
  Foco, Pufe, wt, boca, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const INT = time('INTERNACIONAL');
const TORC_INT = {pele: '#e2b48e', cabelo: '#2a1a10', penteado: 'curto', roupa: '#c8102e', calca: '#1d1d24'};
const TORC2 = {pele: '#a86a45', cabelo: '#151010', penteado: 'curto', roupa: '#ffffff', calca: '#3e4a6b'};
const TORCIDA_INT = ['#c8102e', '#ffffff', '#c8102e', '#8a0c20'];
// presidente genérico (boneco inventado, sem rosto real)
const PRES = {pele: '#e6bc98', cabelo: '#6a6058', penteado: 'curto', roupa: '#1d1d24', calca: '#1d1d24', oculos: true};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do torcedor colorado preocupado) + estádio: jogadores do Inter abatidos
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="dusk" desfoque={14}><Estadio f={f} luz="noite" torcida={TORCIDA_INT} /></Palco>
    <Close f={f} {...TORC_INT} expr="preocupado" look={f < 18 ? 0 : -0.6} s={0.92} />
    <Selo f={f} t="BASTIDORES · EP. 15" y={300} size={64} cor="#16603a" rot={-3} />
    <Texto f={f} linhas={['O INTER VOLTA', 'EM *1 ANO*?']} y={430} size={118} stagger={0} />
  </>);
  const an = wt(0, 'ano') - 3, ss = wt(0, 'assusta') - 3, g = f - CAPA, hit = hitDe(f, [an, ss]);
  const z = lerp(1.3, 1.1, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, ss, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(g * 0.05), 1420 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Estadio f={f} luz="noite" torcida={TORCIDA_INT} />
    <Atleta f={f} time={INT} x={820} y={2040} h={860} seed={4} num="10" look={1} gesto={f >= ss ? 'cabeca' : 'cintura'}
      expr={f >= ss ? 'choque' : 'preocupado'} pele="#c98d62" cabelo="#151010" />
    <Atleta f={f} time={INT} x={1400} y={2050} h={860} seed={7} num="8" flip look={-1} gesto={f >= an ? 'maos_peito' : 'ombros'}
      expr={f >= ss ? 'medo' : 'curioso'} pele="#e4b48c" cabelo="#3a2414" />
    {f >= Math.max(CAPA, ss) - 2 && <TextoPalco f={f} t="SÉRIE B" x={1104} y={880} de={Math.max(CAPA, ss)} size={150} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 1 — vestiário: o clube pede desculpas em nota... "FALHAMOS"
const s1 = (f) => {
  const qu = wt(1, 'queda') - 3, de = wt(1, 'desculpas') - 3, fa = wt(1, 'Falhamos') - 3, hit = hitDe(f, [qu, de, fa]);
  const z = lerp(1.15, 1.0, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.12 * pulse(f, fa, 8));
  return (<><Palco cam={[lerp(1060, 1150, smooth(ramp(f, 0, 100))), 1300 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="frio">
    <Vestiario cores={INT.cores} />
    <Atleta f={f} time={INT} x={780} y={1840} h={880} seed={2} num="9" look={0.6} gesto={f >= fa ? 'cabeca' : 'maos_peito'}
      expr={f >= fa ? 'medo' : f >= de ? 'preocupado' : 'neutro'} pele="#8a5a3c" cabelo="#151010" />
    <Atleta f={f} time={INT} x={1430} y={1850} h={880} seed={6} num="5" flip look={-0.6} gesto={f >= de ? 'ombros' : 'cintura'}
      expr={f >= fa ? 'choque' : 'curioso'} pele="#f0d0b0" cabelo="#3a2414" />
    {f < fa - 2 && f >= de - 2 && <TextoPalco f={f} t="NOTA OFICIAL" x={1104} y={820} de={de} size={120} rot={-2} />}
  </Palco>
  {f >= fa - 2 && <Texto f={f} de={fa} linhas={['"*FALHAMOS*"']} y={330} size={128} />}
  </>);
};

// 2 — telão: a cota de TV, de ~150 milhões para ~24 milhões
const s2 = (f) => {
  const co = wt(2, 'cota') - 3, ci = wt(2, 'cinquenta') - 3, qa = wt(2, 'quatro') - 3, hit = hitDe(f, [co, ci, qa]);
  const z = lerp(0.98, 1.06, smooth(ramp(f, 0, qa + 10))) * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, qa, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.04), 1340 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA_INT} />
    <Pessoa f={f} x={780} y={2070} h={880} {...TORC_INT} seed={3} look={1} gesto={f >= qa ? 'cabeca' : f >= ci ? 'aponta' : 'cintura'}
      expr={f >= qa ? 'choque' : f >= ci ? 'curioso' : 'neutro'} />
    <Pessoa f={f} x={1420} y={2070} h={860} {...TORC2} seed={8} flip look={-1} gesto={f >= qa ? 'maos_peito' : 'ombros'}
      expr={f >= qa ? 'medo' : 'desconfiado'} />
    {f < ci - 2 ? (f >= co - 2 && <TelaoTexto f={f} de={co} linhas={[['COTA DE TV', 150]]} y={760} />)
      : f < qa - 2 ? <TelaoTexto f={f} de={ci} linhas={[['R$ 150 MI', 170]]} y={770} />
        : <TelaoTexto f={f} de={qa} linhas={[['R$ 24 MI', 175]]} y={770} cor="#ffd640" />}
  </Palco>);
};

// 3 — conta: a dívida passa de 1 bilhão
const s3 = (f) => {
  const di = wt(3, 'divida') - 3, bi = wt(3, 'bilhao') - 3, hit = hitDe(f, [di, bi]);
  const z = lerp(1.15, 1.0, smooth(ramp(f, 0, 50))) * (1 + 0.0012 * f) * (1 + 0.12 * pulse(f, bi, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="vivo">
    <ContaBg />
    <Foco x={1104} y={1000} r={600} k={0.4} />
    <Pessoa f={f} x={1104} y={1990} h={920} {...TORC_INT} seed={5} look={f >= bi ? 0 : -0.5}
      gesto={f >= bi ? 'cabeca' : f >= di ? 'aponta' : 'maos_peito'} expr={f >= bi ? 'choque' : f >= di ? 'preocupado' : 'curioso'} />
    {f < bi - 2 ? (f >= di - 2 && <TextoPalco f={f} t="DÍVIDA" x={1104} y={820} de={di} size={170} rot={-2} />)
      : <TextoPalco f={f} t="R$ 1 BILHÃO" x={1104} y={820} de={bi} size={112} rot={2} cor="#ffd640" />}
  </Palco>);
};

// 4 — coletiva: presidente Barcellos sai no fim do ano; o próximo herda tudo
const s4 = (f) => {
  const ba = wt(4, 'Barcellos') - 3, fi = wt(4, 'fim') - 3, he = wt(4, 'herda') - 3, hit = hitDe(f, [ba, fi, he]);
  const z = lerp(1.25, 1.1, easeOut(ramp(f, 0, 14))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, he, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1220 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={[INT.cores[0], '#ffffff']} />
    <Pessoa f={f} x={1104} y={1800} h={900} {...PRES} seed={9} look={f >= he ? 0 : f >= fi ? -0.6 : 0.6}
      gesto={f >= he ? 'ombros' : f >= fi ? 'acena' : 'maos_peito'} expr={f >= he ? 'preocupado' : f >= fi ? 'neutro' : 'desconfiado'} sombra={false} />
    <Mesa y={1700} />
    {f < fi - 2 ? (f >= ba - 2 && <Placa nome="BARCELLOS" cores={INT.cores} x={1104} y={800} f={f} de={ba} size={96} rot={-2} />)
      : f < he - 2 ? <TextoPalco f={f} t="FIM DO MANDATO" x={1104} y={800} de={fi} size={88} rot={2} />
        : <TextoPalco f={f} t="O PRÓXIMO HERDA" x={1104} y={800} de={he} size={72} rot={-2} cor="#ffd640" />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
