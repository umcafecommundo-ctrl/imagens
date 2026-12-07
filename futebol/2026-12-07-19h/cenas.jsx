// ESQUETE Bira (Palmeiras) x Duda (Grêmio) — Palmeiras embarca para o Intercontinental (07/12/2026 19h). BASTIDORES ep.21 só no registro interno.
import React from 'react';
import {Palco, Pessoa, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Prancheta, Pino, Seta, Rua, Ceu, Nuvem,
  Trofeu, Foco, Confete, LinhasVel, BIRA, DUDA, INK, wt, boca, time, lerp, ramp, smooth, easeOut, pulse, kick} from '../kit';

const GRE = time('GRÊMIO');
const PAL = time('PALMEIRAS');
const BIRA_P = {...BIRA, camisa: PAL.cores, faixa: PAL.faixa};
const DUDA_P = {...DUDA, camisa: GRE.cores, faixa: GRE.faixa};
const TORCIDA = ['#1b6b3a', '#ffffff', '#1e6fbf', '#111111'];
const VERDE = ['#1b6b3a', '#ffffff', '#ffd640'];
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// ônibus genérico (branco com faixa verde), sem marca
const Onibus = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <rect x={-420} y={-330} width={840} height={300} rx={40} fill="#f4f4f0" stroke={INK} strokeWidth={12} />
  <rect x={-420} y={-160} width={840} height={60} fill="#1b6b3a" />
  {[-330, -190, -50, 90, 230].map((dx) => <rect key={dx} x={dx} y={-300} width={110} height={110} rx={12} fill="#9ccbe8" stroke={INK} strokeWidth={8} />)}
  <rect x={340} y={-300} width={60} height={190} rx={10} fill="#9ccbe8" stroke={INK} strokeWidth={8} />
  {[-260, 260].map((dx) => <g key={dx}><circle cx={dx} cy={-20} r={66} fill="#2a2a32" stroke={INK} strokeWidth={10} /><circle cx={dx} cy={-20} r={26} fill="#b9bcc6" /></g>)}
</g>);
// van genérica
const Van = ({x, y, s = 1}) => (<g transform={`translate(${x},${y}) scale(${s})`}>
  <path d="M-260,-40 L-260,-260 L120,-260 L250,-140 L260,-40 Z" fill="#e9e5da" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <path d="M130,-240 L230,-150 L130,-150 Z" fill="#9ccbe8" stroke={INK} strokeWidth={7} />
  {[-220, -100, 10].map((dx) => <rect key={dx} x={dx} y={-235} width={90} height={80} rx={8} fill="#9ccbe8" stroke={INK} strokeWidth={7} />)}
  {[-150, 160].map((dx) => <circle key={dx} cx={dx} cy={-30} r={50} fill="#2a2a32" stroke={INK} strokeWidth={9} />)}
</g>);
// avião genérico
const Aviao = ({x, y, s = 1, rot = -8}) => (<g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`}>
  <path d="M-60,0 L-260,170 L-170,170 L60,20 Z" fill="#c9ced8" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
  <path d="M-330,-20 L-400,-150 L-330,-150 L-260,-30 Z" fill="#1b6b3a" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
  <rect x={-380} y={-50} width={760} height={100} rx={50} fill="#f4f4f0" stroke={INK} strokeWidth={10} />
  {[-200, -120, -40, 40, 120, 200].map((dx) => <circle key={dx} cx={dx} cy={-8} r={14} fill="#6fa8d8" stroke={INK} strokeWidth={5} />)}
  <path d="M-60,0 L-200,-150 L-130,-150 L40,-5 Z" fill="#b9bcc6" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
</g>);

// 0 — capa: close do Duda desconfiado -> rua ao entardecer, ônibus indo embora; Duda ri, Bira em choque
const s0 = (f) => {
  const b = boca(0, f);
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="tarde" desfoque={14}><Rua f={f} luz="tarde" /></Palco>
    <Close f={f} {...DUDA} roupa={GRE.cores[0]} expr={f < 12 ? 'curioso' : 'desconfiado'} look={f < 18 ? 0.5 : -0.3} boca={b} s={0.92} />
    <Texto f={f} linhas={['O FLACO PERDEU', 'O *ÔNIBUS*?']} y={400} size={116} stagger={0} />
  </>);
  const fl = wt(0, 'Flaco') - 3, on = wt(0, 'ônibus') - 3, g = f - CAPA, hit = hitDe(f, [CAPA, fl, on]);
  const z = lerp(1.25, 1.05, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, on, 8));
  const bx = 1250 + Math.max(0, f - on) * 22;
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1440 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="tarde">
    <Rua f={f} luz="tarde" scroll={f * 1.5} />
    <Onibus x={bx} y={1990} s={0.75} />
    {f >= on && <LinhasVel f={f} x={bx - 360} y={1780} h={180} dir={-1} />}
    <Pessoa f={f} x={760} y={2060} h={880} {...DUDA_P} look={1} boca={b}
      gesto={f >= on ? 'aponta' : f >= fl ? 'cintura' : 'acena'} expr={f >= on ? 'sorriso' : f >= fl ? 'desconfiado' : 'curioso'} />
    <Pessoa f={f} x={1400} y={2060} h={880} {...BIRA_P} flip look={-1}
      gesto={f >= on ? 'cabeca' : 'ombros'} expr={f >= on ? 'choque' : 'curioso'} />
    {f < on - 2 ? <Placa nome="DUDA" cores={GRE.cores} x={760} y={860} f={f} de={CAPA} size={100} rot={-3} />
      : <TextoPalco f={f} t="SEM ÔNIBUS!" x={1104} y={900} de={on} size={125} rot={3} cor="#ffd640" />}
  </Palco>);
};

// 1 — pista do aeroporto: van chega, avião decola para o Catar; Bira (placa BIRA) explica
const s1 = (f) => {
  const b = boca(1, f), va = wt(1, 'van') - 3, ca = wt(1, 'Catar') - 3, vo = wt(1, 'voa') - 3, hit = hitDe(f, [va, ca]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0015 * f) * (1 + 0.1 * pulse(f, ca, 8));
  const t = smooth(ramp(f, vo - 6, vo + 40));
  return (<Palco cam={[1104 + 22 * Math.sin(f * 0.05), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="tarde">
    <Ceu luz="tarde" f={f} />
    <Nuvem x={400 + f * 1.2} y={420} s={0.8} /><Nuvem x={1500 - f * 0.8} y={300} s={0.6} />
    <rect x={0} y={1480} width={2208} height={728} fill="#7d8492" />
    <line x1={0} y1={1480} x2={2208} y2={1480} stroke={INK} strokeWidth={8} />
    {Array.from({length: 7}, (_, i) => <rect key={i} x={((i * 360 - f * 6) % 2520 + 2520) % 2520 - 200} y={1700} width={200} height={26} fill="#f0f0e6" />)}
    <Aviao x={lerp(700, 1900, t)} y={lerp(1380, 520, t)} s={lerp(0.9, 0.6, t)} rot={lerp(0, -16, t)} />
    {f >= va - 2 && <Van x={lerp(-300, 1104, easeOut(ramp(f, va - 2, va + 14)))} y={1640} s={0.7} />}
    <Pessoa f={f} x={760} y={2070} h={890} {...BIRA_P} look={1} boca={b}
      gesto={f >= ca ? 'up' : f >= va ? 'aponta' : 'ombros'} expr={f >= ca ? 'sorriso' : f >= va ? 'curioso' : 'preocupado'} />
    <Pessoa f={f} x={1420} y={2070} h={880} {...DUDA_P} flip look={-1}
      gesto={f >= ca ? 'cintura' : 'punho'} expr={f >= ca ? 'desconfiado' : 'sorriso'} />
    {f < va - 2 ? <Placa nome="BIRA" cores={PAL.cores} x={760} y={860} f={f} de={0} size={100} rot={2} />
      : f < ca - 2 ? <TextoPalco f={f} t="DE VAN!" x={1104} y={900} de={va} size={150} rot={-3} cor="#ffd640" />
      : <TextoPalco f={f} t="PRO CATAR!" x={1104} y={900} de={ca} size={135} rot={2} cor="#ffffff" />}
  </Palco>);
};

// 2 — telão no estádio: TOLUCA -> QUA 9/12
const s2 = (f) => {
  const b = boca(2, f), to = wt(2, 'Toluca') - 3, qu = wt(2, 'quarta-feira') - 3, hit = hitDe(f, [to, qu]);
  const z = lerp(1.15, 1.03, smooth(ramp(f, 0, 40))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, qu, 8));
  return (<Palco cam={[1104 + 18 * Math.sin(f * 0.06), 1400 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.8]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORCIDA} />
    {f < to - 2 && <TelaoTexto f={f} de={0} linhas={[['ESTREIA', 150]]} y={800} cor="#ffd640" />}
    {f >= to - 2 && f < qu - 2 && <TelaoTexto f={f} de={to} linhas={[['TOLUCA', 170]]} y={800} />}
    {f >= qu - 2 && <TelaoTexto f={f} de={qu} linhas={[['QUA 9/12', 170]]} y={800} cor="#ffd640" />}
    <Pessoa f={f} x={820} y={2060} h={890} {...DUDA_P} look={1} boca={b}
      gesto={f >= qu ? 'punho' : f >= to ? 'aponta' : 'acena'} expr={f >= qu ? 'desconfiado' : 'curioso'} />
    <Pessoa f={f} x={1400} y={2060} h={880} {...BIRA_P} flip look={-1}
      gesto={f >= to ? 'maos_peito' : 'cintura'} expr={f >= to ? 'preocupado' : 'sorriso'} />
  </Palco>);
};

// 3 — prancheta: caminho TOLUCA -> SUNDOWNS -> PSG (final)
const s3 = (f) => {
  const b = boca(3, f), to = wt(3, 'Toluca') - 3, su = wt(3, 'Sundowns') - 3, fi = wt(3, 'final') - 3, ps = wt(3, 'PSG') - 3;
  const hit = hitDe(f, [to, su, ps]);
  const z = lerp(1.18, 1.02, smooth(ramp(f, 0, 50))) * (1 + 0.0012 * f) * (1 + 0.12 * pulse(f, ps, 8));
  const A = [720, 1080], B = [1104, 930], C = [1490, 1080];
  return (<Palco cam={[1104 + 15 * Math.sin(f * 0.05), 1300 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Prancheta />
    <Pino f={f} x={A[0]} y={A[1]} cores={['#c8102e', '#ffffff']} de={to} rotulo="1" s={90} />
    <Seta f={f} a={[A[0] + 80, A[1] - 60]} b={[B[0] - 100, B[1] + 40]} de={su - 4} />
    <Pino f={f} x={B[0]} y={B[1]} cores={['#ffd640', '#1d4fa8']} de={su} rotulo="2" s={90} />
    <Seta f={f} a={[B[0] + 100, B[1] + 40]} b={[C[0] - 80, C[1] - 60]} de={fi - 2} />
    <Pino f={f} x={C[0]} y={C[1]} cores={['#1d2b5a', '#c8102e']} de={ps} rotulo="3" s={100} />
    {f >= ps && <Trofeu x={1490} y={960} h={lerp(120, 220, easeOut(ramp(f, ps, ps + 10)))} />}
    <Pessoa f={f} x={1450} y={2080} h={880} {...BIRA_P} flip look={-1} boca={b}
      gesto={f >= ps ? 'comemora' : f >= su ? 'aponta' : 'punho'} expr={f >= ps ? 'sorriso' : f >= su ? 'curioso' : 'neutro'} />
    <Pessoa f={f} x={760} y={2080} h={880} {...DUDA_P} look={1}
      gesto={f >= ps ? 'cabeca' : 'cintura'} expr={f >= ps ? 'choque' : 'desconfiado'} />
    {f < su - 2 ? (f >= to - 2 && <Placa nome="TOLUCA" cores={['#c8102e', '#ffffff']} x={1104} y={740} f={f} de={to} size={90} rot={-2} />)
      : f < ps - 2 ? <Placa nome="SUNDOWNS" cores={['#ffd640', '#1d4fa8']} x={1104} y={740} f={f} de={su} size={90} rot={2} />
      : <TextoPalco f={f} t="FINAL: PSG!" x={1104} y={740} de={ps} size={130} rot={-3} cor="#ffd640" />}
  </Palco>);
};

// 4 — estádio à noite, taça genérica no foco: DÁ PRA GANHAR?
const s4 = (f) => {
  const b = boca(4, f), on = wt(4, 'ônibus') - 3, ga = wt(4, 'ganhar') - 3, hit = hitDe(f, [on, ga]);
  const z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 16))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, ga, 8));
  return (<Palco cam={[1104 + 15 * Math.sin(f * 0.05), 1440 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="noite">
    <Estadio f={f} luz="noite" torcida={TORCIDA} />
    <Foco x={1104} y={1450} r={300} k={0.35} />
    <Trofeu x={1104} y={1720} h={lerp(240, 360, easeOut(ramp(f, 0, 14)))} />
    {f >= ga && <Confete f={f} de={ga} x={1104} y={420} n={60} cores={VERDE} />}
    <Pessoa f={f} x={1410} y={2060} h={880} {...DUDA_P} flip look={-1} boca={b}
      gesto={f >= ga ? 'aponta' : f >= on ? 'ombros' : 'cintura'} expr={f >= ga ? 'desconfiado' : f >= on ? 'sorriso' : 'curioso'} />
    <Pessoa f={f} x={800} y={2060} h={880} {...BIRA_P} look={1}
      gesto={f >= ga ? 'punho' : 'segura'} expr={f >= ga ? 'sorriso' : f >= on ? 'preocupado' : 'curioso'} />
    {f >= ga - 2 && <TextoPalco f={f} t="GANHA?" x={1104} y={900} de={ga} size={170} rot={-3} cor="#ffd640" />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4];
