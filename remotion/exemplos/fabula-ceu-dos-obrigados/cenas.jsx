// TESTE Remotion: fábula "O céu dos obrigados" (vertical e horizontal com as mesmas cenas).
import React from 'react';
import {Palco, Pessoa, Close, Texto, Selo, Moral, Quarto, Cozinha, Escola, Rua, Quintal, Estrela, Brilho, Poeira, Cachorro,
  LIPE, LIPE_PIJAMA, PAI, MAE, VO, GENTE, KID, ADU, wt, boca, V, lerp, ramp, smooth, easeOut, pop, kick, pulse, camClose, rnd} from '../kit';

const CAPA = 36;
const PORTEIRO = {...GENTE[2], roupa: '#4d79b3', bone: '#2a3f6a'};

/** estrela que nasce em (x0,y0) e sobe até (x1,y1) entre de e de+24 */
const EstrelaSobe = ({f, de, x0, y0, x1, y1, r = 46}) => {
  if (f < de) return null;
  const t = easeOut(ramp(f, de, de + 24));
  return (<g><Estrela x={lerp(x0, x1, t)} y={lerp(y0, y1, t)} r={r} s={pop(f, de, 6)} />
    {t < 1 && <Poeira f={f} x={lerp(x0, x1, t)} y={lerp(y0, y1, t)} de={de} r={120} n={10} seed={de} />}</g>);
};
/** céu cheio de estrelas acendendo em sequência a partir de de */
const CeuDeEstrelas = ({f, de, n = 40, y1 = 900}) => (<g>{Array.from({length: n}, (_, i) => {
  const t0 = de + i * 1.5; if (f < t0) return null;
  return <Estrela key={i} x={60 + rnd(`ex${i}`) * 2090} y={60 + rnd(`ey${i}`) * y1} r={22 + 18 * rnd(`er${i}`)} s={pop(f, t0, 6) * (0.85 + 0.15 * Math.sin(f * 0.2 + i))} brilho={0.6} />;
})}</g>);

const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1150, 1.0]} luz="noite_fab" desfoque={14}><Quarto luz="noite" f={f} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr="curioso" look={V(-0.5, 0.5)} dx={V(0, 420)} s={0.95} />
    <Texto f={f} linhas={['NESTA CIDADE, UM', '*OBRIGADO* ACENDE', 'UMA *ESTRELA*']} y={V(170, 120)} size={V(96, 100)} stagger={0} x={V(null, 80)} alinha={V('center', 'left')} maxw={V(null, 1050)} />
  </>);
  const ob = wt(0, 'obrigado') - 3, g = f - CAPA;
  return (<Palco cam={[1104, lerp(1350, 1050, smooth(ramp(f, ob, ob + 40))), lerp(1.35, 1.15, smooth(ramp(g, 0, 60))) * (1 + 0.0008 * f), 1.0]} luz="noite_fab">
    <Rua luz="noite" f={f} scroll={f * 3} estrelas={false} />
    <Pessoa f={f} x={850} y={1790} h={ADU} {...GENTE[0]} seed={5} expr="sorriso" look={0.75} gesto={f >= ob ? 'acena' : null} boca={f >= ob && f < ob + 12 ? 0.75 : 0} />
    <Pessoa f={f} x={1360} y={1790} h={ADU} {...GENTE[3]} seed={6} expr={f >= ob + 6 ? 'sorriso' : 'neutro'} look={-0.75} gesto="segura" />
    <EstrelaSobe f={f} de={ob + 4} x0={1104} y0={1000} x1={1180} y1={420} />
  </Palco>);
};

const s1 = (f) => {
  const es = wt(1, 'estrelas') - 3;
  return (<Palco cam={[lerp(760, 640, smooth(ramp(f, 0, 90))), 1050, 1.45 * (1 + 0.0012 * f), 1.15]} luz="noite_fab">
    <Quarto luz="noite" f={f} />
    <CeuDeEstrelas f={f} de={-200} n={0} />
    <Pessoa f={f} x={840} y={1760} h={KID} {...LIPE_PIJAMA} seed={2} flip expr={f >= es ? 'sorriso' : 'curioso'} look={1} gesto={f >= es ? 'aponta' : null} />
    {f >= es && [0, 1, 2].map((k) => <Brilho key={k} x={420 + k * 130} y={520 + (k % 2) * 160} r={30 * Math.abs(Math.sin(f * 0.15 + k))} />)}
  </Palco>);
};

const s2 = (f) => {
  const ne = wt(2, 'Nenhuma') - 3;
  if (f < ne) return (<Palco cam={[600, 700, lerp(2.0, 2.3, ramp(f, 0, ne)), lerp(1.6, 1.85, ramp(f, 0, ne))]} luz="noite_fab">
    <Quarto luz="noite" f={f} estrelas={false} />
    <Pessoa f={f} x={960} y={1760} h={KID} {...LIPE_PIJAMA} seed={2} flip expr="preocupado" look={1} />
  </Palco>);
  return (<>
    <Palco cam={[960, 1200, camClose(f, 1.15, 1, ne)]} luz="noite_fab" desfoque={14}><Quarto luz="noite" f={f} estrelas={false} /></Palco>
    <Close f={f} {...LIPE_PIJAMA} expr="preocupado" look={V(-0.5, 0.5)} dx={V(0, 380)} s={0.95} lagrima={ramp(f, ne + 20, ne + 60) * ((f / 40) % 1)} />
    <Selo f={f} t="NENHUMA ESTRELA" y={V(330, 140)} de={ne} size={64} cor="#4d79b3" />
  </>);
};

const s3 = (f) => {
  const [m, p, v] = ['mae', 'pai', 'vo'].map((w) => wt(3, w) - 3);
  const quem = f < p ? [MAE, 'segura'] : f < v ? [PAI, 'acena'] : [VO, 'segura'];
  const t0 = f < p ? m : f < v ? p : v;
  return (<Palco cam={[1104, 1200 + kick(f, t0) * 8, 1.4 * (1 + 0.0015 * (f - t0)), 1.05]} luz="vivo">
    <Cozinha luz="dia" f={f} />
    <Pessoa f={f} x={1300} y={1790} h={ADU} {...quem[0]} seed={3} expr={f >= t0 + 8 ? 'sorriso' : 'neutro'} look={-0.75} gesto={quem[1]} />
    <Pessoa f={f} x={860} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.75} gesto={f >= t0 ? 'acena' : null} boca={boca(3, f) * (f >= m ? 1 : 0)} />
    <EstrelaSobe f={f} de={t0 + 6} x0={1080} y0={1000} x1={1080 + 120 * Math.sin(t0)} y1={300} />
  </Palco>);
};

const s4 = (f) => {
  const po = wt(4, 'porteiro') - 3, so = wt(4, 'sorriu') - 3;
  return (<Palco cam={[lerp(1000, 1200, smooth(ramp(f, 0, so))), 1250, 1.35 * (1 + 0.0012 * f), 1.0]} luz="vivo">
    <Escola luz="dia" f={f} />
    <Pessoa f={f} x={1400} y={1790} h={ADU} {...PORTEIRO} seed={7} expr={f >= so ? 'sorriso' : f >= po + 6 ? 'curioso' : 'neutro'} look={-0.75} gesto={f >= so ? 'maos_peito' : f >= po + 6 ? 'cabeca' : null} />
    <Pessoa f={f} x={900} y={1800} h={KID} {...LIPE} seed={2} expr="sorriso" look={0.75} gesto={f >= po ? 'acena' : null} boca={f >= po && f < po + 15 ? 0.75 : 0} />
    <EstrelaSobe f={f} de={so} x0={1300} y0={950} x1={1500} y1={300} />
  </Palco>);
};

const s5 = (f) => {
  const ac = wt(5, 'acendeu') - 6;
  return (<Palco cam={[1104, lerp(1300, 1000, smooth(ramp(f, 0, ac + 20))), lerp(1.3, 1.1, smooth(ramp(f, 0, 60))), 1.0]} luz="noite_fab">
    <Rua luz="noite" f={f} estrelas={false} />
    <CeuDeEstrelas f={f} de={ac} n={46} y1={850} />
    <Pessoa f={f} x={700} y={1790} h={ADU} {...MAE} seed={3} expr={f >= ac ? 'sorriso' : 'curioso'} look={0.25} gesto={f >= ac + 10 ? 'comemora' : null} />
    <Pessoa f={f} x={1104} y={1800} h={KID} {...LIPE_PIJAMA} seed={2} expr={f >= ac ? 'sorriso' : 'curioso'} gesto={f >= ac ? 'comemora' : null} />
    <Pessoa f={f} x={1500} y={1790} h={ADU} {...PAI} seed={4} expr={f >= ac ? 'sorriso' : 'curioso'} look={-0.25} gesto={f >= ac + 6 ? 'acena' : null} />
    <Cachorro f={f} x={1800} y={1800} h={260} flip andando={f >= ac} />
  </Palco>);
};

const s6 = (f) => {
  const ma = wt(6, 'Mas') - 3;
  return (<>
    <Palco cam={[1104, 1150, 1.25 * (1 + 0.0008 * f), 1.0]} luz="tarde">
      <Quintal luz="tarde" f={f} />
      <Pessoa f={f} x={900} y={1800} h={ADU} {...VO} seed={5} expr="sorriso" look={0.5} gesto="abraco" />
      <Pessoa f={f} x={1240} y={1810} h={KID} {...LIPE} seed={2} expr="sorriso" look={-0.5} gesto="abraco" />
      <Poeira f={(f % 70)} x={1104} y={900} de={0} r={300} n={22} seed={9} />
    </Palco>
    <Moral f={f} de={4} linhas={f < ma ? ['UM *OBRIGADO*', 'PARECE PEQUENO.'] : ['UM *OBRIGADO*', 'PARECE PEQUENO.', 'MAS *ILUMINA*', 'MAIS DO QUE', 'VOCÊ IMAGINA.']} />
  </>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5, s6];
