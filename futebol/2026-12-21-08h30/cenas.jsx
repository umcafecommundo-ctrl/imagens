// BASTIDORES EP. 38 (só registro interno) — Yuri Alberto abre mão de R$ 164 mi e deixa o Corinthians (21/12/2026 08h30).
import React from 'react';
import {INK, Palco, Pessoa, Atleta, Close, Texto, TextoPalco, Placa, Estadio, Vestiario, Telao, TelaoTexto, ContaBg, Calendario, Confete,
  wt, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const COR = time('CORINTHIANS');
const TORC = {pele: '#c98d62', cabelo: '#1b1410', penteado: 'curto', roupa: '#f4f4f4', calca: '#17171d'};
const TORC2 = {pele: '#7a4c33', cabelo: '#151010', penteado: 'curto', barba: true, roupa: '#1c1c22', calca: '#3a3f52'};
const T_COR = ['#ffffff', '#111111', '#ffffff', '#3a3a42'];
const YURI = {pele: '#c08660', cabelo: '#17110e'};
const CAPA = 34;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close do corintiano) -> estádio: R$ 164 MI -> CORINTHIANS
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Estadio f={f} luz="noite" torcida={T_COR} pulo={0} /></Palco>
    <Close f={f} {...TORC} expr={f < 14 ? 'curioso' : 'choque'} look={f < 18 ? 0 : 0.6} s={0.92} />
    <Texto f={f + 8} linhas={['YURI ABRIU MÃO DE', '*R$* *164* *MILHÕES*']} y={380} size={112} stagger={0} />
  </>);
  const g = f - CAPA, qa = Math.max(CAPA, wt(0, 'cento') - 3), co = wt(0, 'Corinthians') - 3, hit = hitDe(f, [qa, co]);
  const z = lerp(1.2, 1.05, easeOut(ramp(g, 0, 12))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 20 * Math.sin(g * 0.05), 1380 + kick(f, hit) * 9, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Estadio f={f} luz="noite" torcida={T_COR} pulo={0} />
    <Atleta f={f} time={COR} num="" x={lerp(1010, 1130, ramp(g, 0, 90))} y={2010} h={900} seed={31} {...YURI} look={f >= co ? 0 : 0.6}
      gesto={f >= co ? 'acena' : 'maos_peito'} expr={f >= co ? 'sorriso' : 'preocupado'} />
    <Pessoa f={f} x={715} y={2070} h={740} seed={11} {...TORC2} look={0.7} gesto={f >= co ? 'cabeca' : 'ombros'} expr={f >= co ? 'choque' : 'desconfiado'} />
    <Pessoa f={f} x={1520} y={2070} h={740} seed={4} {...TORC} flip look={-0.7} gesto={f >= co ? 'aponta' : 'cabeca'} expr={f >= co ? 'preocupado' : 'choque'} />
    {f < co - 2 ? <TextoPalco f={f} t="R$ 164 MI" x={1104} y={830} de={qa} size={165} rot={2} cor="#ffd640" />
      : <Placa nome="CORINTHIANS" cores={['#111111', '#ffffff', '#111111']} x={1104} y={830} f={f} de={co} size={104} rot={-2} />}
  </Palco>);
};

// 1 — vestiário: DOMINGO -> R$ 19 MI (atrasados)
const Boleto = ({x, y, r}) => (<g transform={`translate(${x},${y}) rotate(${r})`}>
  <rect x={-120} y={-80} width={240} height={160} rx={8} fill="#fbf7ec" stroke={INK} strokeWidth={8} />
  <rect x={-95} y={-55} width={130} height={18} fill="#b9b2a0" /><rect x={-95} y={-22} width={190} height={14} fill="#d5cfbf" />
  <rect x={-95} y={15} width={190} height={40} rx={6} fill="#d4282c" />
</g>);
const s1 = (f) => {
  const dm = wt(1, 'domingo') - 3, dz = wt(1, 'Dezenove') - 3, at = wt(1, 'atrasados') - 3, hit = hitDe(f, [dm, dz, at]);
  const z = lerp(1.2, 1.06, easeOut(ramp(f, 0, 14))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[lerp(1060, 1140, smooth(ramp(f, 0, 140))), 1340 + kick(f, hit) * 9, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={COR.cores} />
    <Atleta f={f} time={COR} num="" x={860} y={1980} h={920} seed={31} {...YURI} look={f >= dz ? 0.8 : -0.4}
      gesto={f >= at ? 'cabeca' : f >= dz ? 'ombros' : 'cintura'} expr={f >= at ? 'bravo' : f >= dz ? 'desconfiado' : 'neutro'} />
    {Array.from({length: 7}, (_, i) => { const k = easeOut(ramp(f, dz + i * 4, dz + i * 4 + 9)); return k > 0
      ? <Boleto key={i} x={1400 + (i % 2) * 50} y={lerp(900, 1900 - i * 95, k)} r={(i % 3 - 1) * 7} /> : null; })}
    {f < dm - 2 ? <TextoPalco f={f} t="ACORDO" x={1104} y={800} de={3} size={140} rot={-2} />
      : f < dz - 2 ? <TextoPalco f={f} t="DOMINGO" x={1104} y={800} de={dm} size={140} rot={2} />
      : f < at - 2 ? <TextoPalco f={f} t="R$ 19 MI" x={1104} y={800} de={dz} size={175} rot={-2} cor="#ffd640" />
      : <TextoPalco f={f} t="ATRASADOS" x={1120} y={800} de={at} size={100} rot={2} cor="#ff8a7a" />}
  </Palco>);
};

// 2 — sala da diretoria: contrato rasgado -> R$ 145 MI -> ATÉ 2030
const Diretoria = () => (<g>
  <rect x={0} y={0} width={2208} height={1560} fill="#3a3d4c" />
  {Array.from({length: 6}, (_, i) => <rect key={i} x={i * 380 + 40} y={260} width={300} height={900} rx={10} fill="#4a4e60" stroke={INK} strokeWidth={8} />)}
  <rect x={760} y={340} width={690} height={420} rx={14} fill="#a9d6ee" stroke={INK} strokeWidth={10} />
  <line x1={1105} y1={340} x2={1105} y2={760} stroke={INK} strokeWidth={8} /><line x1={760} y1={550} x2={1450} y2={550} stroke={INK} strokeWidth={8} />
  <rect x={0} y={1560} width={2208} height={648} fill="#5a3b26" />
  {Array.from({length: 12}, (_, i) => <line key={i} x1={i * 200} y1={1560} x2={i * 200 - 120} y2={2208} stroke="#4a2f1e" strokeWidth={8} />)}
</g>);
const Meio = ({lado, k}) => (<g transform={`translate(${lado * k * 90},${k * 25}) rotate(${lado * k * 14})`}>
  <path d={lado < 0 ? 'M -250 -190 L 0 -190 L -22 -120 L 18 -50 L -22 30 L 14 110 L 0 190 L -250 190 Z' : 'M 250 -190 L 0 -190 L -22 -120 L 18 -50 L -22 30 L 14 110 L 0 190 L 250 190 Z'}
    fill="#fbf7ec" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={lado < 0 ? -215 : 50} y={-140 + i * 58} width={165} height={18} rx={8} fill="#b9b2a0" />)}
</g>);
const s2 = (f) => {
  const re = wt(2, 'resto') - 3, ju = wt(2, 'julho') - 3, hit = hitDe(f, [re, ju]);
  const z = lerp(1.2, 1.06, easeOut(ramp(f, 0, 14))) * (1 + 0.0014 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(f * 0.05), 1370 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Diretoria />
    <Pessoa f={f} x={760} y={1990} h={860} seed={8} pele="#e4b48c" cabelo="#9a9a9a" penteado="curto" roupa="#1c1c22" calca="#1c2233" oculos
      look={0.8} gesto={f >= ju ? 'cabeca' : 'aponta'} expr={f >= ju ? 'choque' : 'curioso'} />
    <Atleta f={f} time={COR} num="" x={1460} y={1990} h={860} seed={31} {...YURI} flip look={-0.8}
      gesto={f >= ju ? 'punho' : 'segura'} expr={f >= ju ? 'desconfiado' : 'preocupado'} />
    <rect x={740} y={1700} width={730} height={420} fill="#2a1d14" stroke={INK} strokeWidth={9} />
    <rect x={700} y={1640} width={810} height={60} rx={10} fill="#3a2a1e" stroke={INK} strokeWidth={9} />
    <g transform="translate(1110,1500) scale(.7)"><Meio lado={-1} k={easeOut(ramp(f, ju, ju + 14))} /><Meio lado={1} k={easeOut(ramp(f, ju, ju + 14))} />{f < ju ? <rect x={-34} y={-185} width={64} height={370} fill="#fbf7ec" /> : null}</g>
    {f < ju - 2 ? <TextoPalco f={f} t="R$ 145 MI" x={1104} y={830} de={Math.max(2, re)} size={160} rot={-2} cor="#ffd640" />
      : <TextoPalco f={f} t="ATÉ 2030" x={1104} y={830} de={ju} size={160} rot={2} />}
  </Palco>);
};

// 3 — telão: 87 GOLS -> 3 TÍTULOS -> tribunal: JUSTIÇA
const Tribunal = ({f, de}) => { const m = kick(f, de) * 1; const a = lerp(-50, 8, easeOut(ramp(f, de - 2, de + 5))); return (<g>
  <rect x={0} y={0} width={2208} height={1560} fill="#6b4a32" />
  {Array.from({length: 7}, (_, i) => <g key={i}><rect x={i * 330 + 20} y={180} width={90} height={1380} fill="#e6d9bd" stroke={INK} strokeWidth={8} />
    <rect x={i * 330} y={150} width={130} height={60} fill="#cdbd9a" stroke={INK} strokeWidth={8} /></g>)}
  <rect x={0} y={1560} width={2208} height={648} fill="#8a3434" />
  <Pessoa f={f} x={1104} y={1880} h={900} seed={15} pele="#e4b48c" cabelo="#c9c9c9" penteado="coque" roupa="#17171d" calca="#17171d" oculos look={0} gesto="maos_peito" expr="bravo" />
  <rect x={640} y={1500} width={930} height={620} rx={14} fill="#5a3420" stroke={INK} strokeWidth={11} />
  <rect x={600} y={1450} width={1010} height={70} rx={12} fill="#7a4a2e" stroke={INK} strokeWidth={11} />
  <g transform={`translate(1560,1440) rotate(${a}) translate(-210,${-20 + m * 6})`}>
    <rect x={0} y={-16} width={230} height={32} rx={14} fill="#a8703f" stroke={INK} strokeWidth={8} />
    <rect x={-60} y={-65} width={95} height={130} rx={16} fill="#8a5630" stroke={INK} strokeWidth={9} /></g>
</g>); };
const s3 = (f) => {
  const oi = wt(3, 'oitenta') - 3, tr = wt(3, 'tres') - 3, ju = wt(3, 'Justica') - 8, hit = hitDe(f, [oi, tr, ju]);
  const z = lerp(1.18, 1.05, easeOut(ramp(f, f >= ju ? ju : 0, (f >= ju ? ju : 0) + 12))) * (1 + 0.0014 * f) * (1 + 0.08 * pulse(f, hit, 8));
  if (f >= ju) return (<Palco cam={[1104, 1350 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Tribunal f={f} de={ju + 5} />
    <TextoPalco f={f} t="JUSTIÇA" x={1104} y={820} de={ju + 4} size={150} rot={-2} cor="#ff8a7a" />
  </Palco>);
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1330 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dia">
    <Telao f={f} luz="tarde" torcida={T_COR} />
    <Atleta f={f} time={COR} num="" x={lerp(720, 1080, ramp(f, 0, 50))} y={1990 - (f >= tr ? Math.abs(Math.sin(f * 0.3)) * 50 : 0)} h={880} seed={31} {...YURI} look={0.6}
      {...(f < oi + 14 ? {run: 1} : {gesto: f >= tr ? 'up' : 'comemora'})} expr="sorriso" />
    {f < tr - 2 ? <TelaoTexto f={f} de={oi} linhas={[['87', 210], ['GOLS', 140]]} y={720} cor="#ffd640" />
      : <TelaoTexto f={f} de={tr} linhas={[['3', 210], ['TÍTULOS', 130]]} y={720} cor="#ffd640" />}
    {f >= tr ? <Confete f={f + 60} de={tr} n={70} cores={['#ffffff', '#ffd640', '#17171d']} /> : null}
  </Palco>);
};

// 4 — conta: calendário 4 JAN -> moeda dividida ao meio (METADE)
const s4 = (f) => {
  const qa = wt(4, 'quatro') - 3, me = wt(4, 'metade') - 3, hit = hitDe(f, [qa, me]);
  const z = lerp(1.2, 1.06, easeOut(ramp(f, 0, 14))) * (1 + 0.0013 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const k = easeOut(ramp(f, me, me + 10)), fl = f < qa ? Math.floor(f / 5) % 9 : 0;
  return (<Palco cam={[lerp(1070, 1130, smooth(ramp(f, 0, 100))), 1330 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <ContaBg />
    {f < me - 2 ? <Calendario x={1104} y={940} dia={f < qa ? String(22 + fl) : '4'} mes={f < qa ? 'DEZ' : 'JAN'} s={1.45 + 0.15 * pulse(f, qa, 10)} />
      : <g transform="translate(1104,1130)">{[-1, 1].map((l) => <g key={l} transform={`translate(${l * k * 75},0) rotate(${l * k * 6})`} opacity={l < 0 ? 1 : 1 - 0.55 * k}>
        <path d={`M 0 -210 A 210 210 0 0 ${l < 0 ? 0 : 1} 0 210 Z`} fill="#ffcf3a" stroke={INK} strokeWidth={11} />
        <path d={`M 0 -160 A 160 160 0 0 ${l < 0 ? 0 : 1} 0 160`} fill="none" stroke="#c99417" strokeWidth={12} /></g>)}</g>}
    <Pessoa f={f} x={760} y={2020} h={760} seed={8} pele="#e4b48c" cabelo="#9a9a9a" penteado="curto" roupa="#1c1c22" calca="#1c2233" oculos
      look={0.7} gesto={f >= me ? 'comemora' : f >= qa ? 'aponta' : 'segura'} expr={f >= me ? 'sorriso' : f >= qa ? 'preocupado' : 'curioso'} />
    <Pessoa f={f} x={1460} y={2030} h={760} seed={3} {...TORC} flip look={-0.7} gesto={f >= me ? 'up' : 'cintura'} expr={f >= me ? 'sorriso' : 'desconfiado'} />
    {f >= me ? <TextoPalco f={f} t="METADE" x={1104} y={800} de={me} size={150} rot={-2} cor="#ffd640" /> : null}
  </Palco>);
};

// 5 — saída do CT: jogador vai embora com a mala -> DE GRAÇA
const s5 = (f) => {
  const pa = wt(5, 'Passou') - 3, gr = wt(5, 'graca') - 3, hit = hitDe(f, [gr]);
  const z = lerp(1.18, 1.05, easeOut(ramp(f, 0, 14))) * (1 + 0.0016 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const x = lerp(960, 1240, ramp(f, 0, 44));
  return (<Palco cam={[lerp(1060, 1130, smooth(ramp(f, 0, 70))), 1360 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="tarde">
    <rect x={0} y={0} width={2208} height={1560} fill="#f3b878" />
    <circle cx={1500} cy={900} r={170} fill="#ffe7a8" />
    <rect x={0} y={1160} width={2208} height={420} fill="#e9e4da" stroke={INK} strokeWidth={9} />
    {Array.from({length: 12}, (_, i) => <rect key={i} x={i * 190} y={1240} width={95} height={320} fill="#2a2a32" />)}
    <rect x={1240} y={960} width={60} height={620} fill="#17171d" stroke={INK} strokeWidth={9} /><rect x={1760} y={960} width={60} height={620} fill="#17171d" stroke={INK} strokeWidth={9} />
    <rect x={1300} y={1100} width={460} height={480} fill="#f7c98c" />
    <rect x={0} y={1560} width={2208} height={648} fill="#7b8a5a" /><path d="M 1300 1560 L 1760 1560 L 2100 2208 L 500 2208 Z" fill="#b9a98c" stroke={INK} strokeWidth={8} />
    <Pessoa f={f} x={720} y={2060} h={760} seed={3} {...TORC} look={0.8} gesto={f >= gr ? 'cabeca' : 'acena'} expr={f >= gr ? 'choque' : 'preocupado'} />
    <g transform={`translate(${x + 215},1990)`}><rect x={-85} y={-250} width={170} height={230} rx={20} fill="#c9452f" stroke={INK} strokeWidth={10} />
      <path d="M -45 -250 V -330 H 45 V -250" fill="none" stroke={INK} strokeWidth={14} /><circle cx={-50} cy={-8} r={18} fill={INK} /><circle cx={50} cy={-8} r={18} fill={INK} /></g>
    <Pessoa f={f} x={x} y={1990} h={880} seed={31} {...YURI} penteado="curto" roupa="#4d79b3" calca="#2a2d3a" look={f >= gr ? -0.4 : 0.8}
      {...(f < 42 ? {walk: 0.6} : {gesto: 'acena'})} expr={f >= gr ? 'sorriso' : 'neutro'} />
    {f < gr - 2 ? <Calendario x={1104} y={860} dia="5" mes="JAN" s={0.95 + 0.15 * pulse(f, Math.max(0, pa), 10)} />
      : <TextoPalco f={f} t="DE GRAÇA" x={1104} y={830} de={gr} size={150} rot={-2} cor="#ffd640" />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
