// FIM DE JOGO EP. 11 — Japão 4x3 Brasil, amistoso de futebol feminino em Okayama (05/12/2026 08h30).
import React from 'react';
import {Palco, Atleta, Pessoa, Close, Texto, TextoPalco, Placa, Estadio, Telao, TelaoTexto, Coletiva, Mesa,
  Vestiario, ContaBg, Gol, golBoca, Goleiro, Bola, BolaVoo, Explosao, Confete, Calendario,
  wt, time, raioBola, lerp, ramp, smooth, easeOut, pop, pulse, kick} from '../kit';

const BRA = time('BRASIL'), JAP = time('JAPÃO');
const TORCEDORA = {pele: '#c98d62', cabelo: '#2a1a12', penteado: 'longo', roupa: '#f6d32d', calca: '#1d4fa8'};
const TECNICO = {pele: '#e4b48c', cabelo: '#3a2414', penteado: 'curto', roupa: '#1d2a44', calca: '#1d2a44', barba: true};
const TORC_JAP = ['#1d3f8a', '#ffffff', '#1d3f8a', '#ffffff'];
const TORC_MIX = ['#1d3f8a', '#f6d32d', '#ffffff', '#1a7a3c'];
const MULH = {penteado: 'longo'};
const CAPA = 36;
const hitDe = (f, arr) => Math.max(0, ...arr.filter((x) => f >= x));

// 0 — capa (close da torcedora do Brasil: choque -> preocupada) -> vestiário do Brasil, jogadora lamenta
const s0 = (f) => {
  if (f < CAPA) return (<>
    <Palco cam={[1104, 1300, 1.1 * (1 + 0.002 * f)]} luz="vivo" desfoque={14}><Vestiario cores={BRA.cores} /></Palco>
    <Close f={f} {...TORCEDORA} expr={f < 18 ? 'choque' : 'preocupado'} look={f < 18 ? 0 : -1} s={0.92} />
    <Texto f={f} linhas={['PERDEU NO FIM.', '*PREOCUPA?*']} y={400} size={130} stagger={0} />
  </>);
  const fi = wt(0, 'fim') - 3, pr = wt(0, 'Preocupa') - 3, g = f - CAPA, hit = hitDe(f, [fi, pr]);
  const z = lerp(1.25, 1.08, easeOut(ramp(g, 0, 14))) * (1 + 0.0015 * g) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 25 * Math.sin(g * 0.05), 1300 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Vestiario cores={BRA.cores} />
    <Atleta f={f} time={BRA} {...MULH} x={780} y={1800} h={860} seed={6} num="10" look={1} pele="#8a5a3c" cabelo="#151010"
      gesto={f >= pr ? 'cabeca' : 'cintura'} expr={f >= pr ? 'preocupado' : 'curioso'} />
    <Atleta f={f} time={BRA} {...MULH} x={1450} y={1800} h={840} seed={9} num="7" flip look={-1} pele="#e4b48c" cabelo="#3a2414"
      gesto={f >= pr ? 'ombros' : 'maos_peito'} expr={f >= pr ? 'desconfiado' : 'preocupado'} />
    {f >= pr - 2 && <TextoPalco f={f} t="PREOCUPA?" x={1104} y={800} de={pr} size={130} rot={-3} />}
  </Palco>);
};

// 1 — estádio à noite: Priscila abre o placar, 1 x 0 Brasil
const s1 = (f) => {
  const pr = wt(1, 'Priscila') - 3, ab = wt(1, 'abre') - 2, br = wt(1, 'Brasil') - 3;
  const H = 860, rb = raioBola(H), X = 860, d = Math.max(9, ab - pr);
  const [gx, gy] = golBoca(1620, 1640), bx0 = X + H * 0.13 + 30, by0 = 2010 - rb;
  const z = lerp(1.1, 1.0, smooth(ramp(f, 0, pr))) * (1 + 0.12 * pulse(f, ab, 10)) * (1 + 0.1 * pulse(f, br, 8));
  const cx = f >= pr ? lerp(1080, gx - 220, smooth(ramp(f, pr, ab))) : 1080;
  return (<Palco cam={[cx, lerp(1520, 1420, smooth(ramp(f, pr, ab))) + kick(f, ab, 1.1) * 12, z, null, kick(f, ab, 1.1) * 2]} luz="noite">
    <Estadio f={f} luz="noite" torcida={TORC_JAP} pulo={1} />
    <Gol x={1620} base={1640} estufa={ramp(f, ab, ab + 6)} />
    <Goleiro f={f} time={JAP} {...MULH} x={1600} base={1640} gesto={f >= pr + 4 ? 'up' : 'cintura'} expr={f >= ab ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={BRA} {...MULH} x={X} y={2010} h={H} seed={9} num="9" chute={pulse(f, pr - 3, 5)} gesto={f >= ab + 6 ? 'comemora' : null}
      expr={f >= ab + 4 ? 'sorriso' : 'bravo'} look={1} pele="#8a5a3c" cabelo="#151010" />
    {f < pr ? <Bola x={bx0} y={by0} r={rb} f={f} />
      : f < ab + 30 ? <BolaVoo f={f} de={pr} duracao={d} x0={bx0} y0={by0} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={120} /> : null}
    {f < br - 2 ? (f >= pr - 2 && <Placa nome="PRISCILA" cores={BRA.cores} x={cx} y={880} f={f} de={pr} size={96} rot={-2} />)
      : <><Explosao f={f} x={cx} y={900} de={br} r={200} /><TextoPalco f={f} t="1 x 0" x={cx} y={900} de={br} size={200} rot={-4} /></>}
  </Palco>);
};

// 2 — telão: o Japão vira no 1º tempo e faz 3 x 1
const s2 = (f) => {
  const vi = wt(2, 'vira') - 3, pt = wt(2, 'primeiro') - 3, tr = wt(2, 'tres') - 3;
  const hit = hitDe(f, [vi, pt, tr]);
  const z = lerp(0.94, 1.02, smooth(ramp(f, 0, tr + 10))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  return (<Palco cam={[1104 + 30 * Math.sin(f * 0.04), 1380 + kick(f, hit) * 10, z, null, kick(f, hit) * 0.7]} luz="dusk">
    <Telao f={f} luz="noite" torcida={TORC_JAP} />
    <Atleta f={f} time={JAP} {...MULH} x={760} y={2080 - (f >= vi ? Math.abs(Math.sin(f * 0.3)) * 40 : 0)} h={820} seed={4} num="11" look={1}
      gesto={f >= vi ? 'comemora' : 'cintura'} expr={f >= vi ? 'sorriso' : 'neutro'} pele="#f0cfa8" cabelo="#121012" />
    <Atleta f={f} time={BRA} {...MULH} x={1450} y={2080} h={820} seed={7} num="5" flip look={-1}
      gesto={f >= tr ? 'cabeca' : f >= vi ? 'cintura' : 'aponta'} expr={f >= tr ? 'choque' : f >= vi ? 'preocupado' : 'neutro'} pele="#c98d62" cabelo="#2a1a12" />
    {f < tr - 2 ? (f >= vi - 2 && <TelaoTexto f={f} de={vi} linhas={[['VIROU!', 150]]} y={790} />)
      : <TelaoTexto f={f} de={tr} linhas={[['3 x 1', 170]]} y={820} cor="#ffd640" />}
  </Palco>);
};

// 3 — palco de conta: Luany entra, 2 assistências; Gio Garbelini e Raissa Bahia empatam 3 x 3
const s3 = (f) => {
  const lu = wt(3, 'Luany') - 3, du = wt(3, 'duas') - 3, gi = wt(3, 'Garbelini') - 3, ra = wt(3, 'Raissa') - 3, tr = wt(3, 'tres') - 3;
  const hit = hitDe(f, [lu, du, gi, ra, tr]);
  const z = lerp(1.0, 0.92, smooth(ramp(f, 0, tr))) * (1 + 0.0012 * f) * (1 + 0.1 * pulse(f, hit, 8));
  const pulo = (on) => (on ? Math.abs(Math.sin(f * 0.3)) * 50 : 0);
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.06), 1330 + kick(f, hit, 1.1) * 12, z, null, kick(f, hit, 1.1) * 1.2]} luz="vivo">
    <ContaBg />
    <Atleta f={f} time={BRA} {...MULH} x={820} y={1900 - pulo(f >= tr)} h={860} seed={12} num="19" look={1}
      gesto={f >= tr ? 'comemora' : f >= du ? 'aponta' : 'run'} run={f >= lu && f < du} expr={f >= gi ? 'sorriso' : 'curioso'} pele="#e4b48c" cabelo="#3a2414" />
    <Atleta f={f} time={BRA} {...MULH} x={1390} y={1900 - pulo(f >= tr)} h={860} seed={5} num="20" flip look={-1}
      gesto={f >= ra ? 'comemora' : f >= gi ? 'punho' : 'cintura'} expr={f >= gi ? 'sorriso' : 'bravo'} pele="#8a5a3c" cabelo="#151010" />
    {f < du - 2 ? (f >= lu - 2 && <Placa nome="LUANY" cores={BRA.cores} x={1104} y={820} f={f} de={lu} size={110} rot={-2} />)
      : f < gi - 2 ? <TextoPalco f={f} t="2 PASSES" x={1104} y={820} de={du} size={140} rot={2} />
        : f < ra - 2 ? <Placa nome="GIO GARBELINI" cores={BRA.cores} x={1104} y={820} f={f} de={gi} size={84} rot={-2} />
          : f < tr - 2 ? <Placa nome="RAISSA BAHIA" cores={BRA.cores} x={1104} y={820} f={f} de={ra} size={88} rot={2} />
            : <><Explosao f={f} x={1104} y={820} de={tr} r={200} /><TextoPalco f={f} t="3 x 3" x={1104} y={820} de={tr} size={200} rot={-3} /></>}
    <Confete f={f} x={1104} y={400} de={tr} n={50} larg={1300} cores={['#f6d32d', '#1a7a3c', '#1d4fa8']} seed="s3" />
  </Palco>);
};

// 4 — estádio ao entardecer (outro ângulo): Ishikawa decide no fim, 4 x 3 Japão
const s4 = (f) => {
  const is = wt(4, 'Ishikawa') - 3, de = wt(4, 'decide') - 2, qu = wt(4, 'quatro') - 3;
  const H = 840, rb = raioBola(H), X = 1360;
  const [gx, gy] = golBoca(620, 1640), bx0 = X - H * 0.13 - 30, by0 = 2010 - rb, d = Math.max(9, de - is);
  const z = lerp(1.15, 1.03, smooth(ramp(f, 0, is))) * (1 + 0.12 * pulse(f, de, 10)) * (1 + 0.1 * pulse(f, qu, 8));
  const cx = f >= is ? lerp(1150, gx + 260, smooth(ramp(f, is, de))) : 1150;
  return (<Palco cam={[cx, lerp(1520, 1420, smooth(ramp(f, is, de))) + kick(f, de, 1.1) * 12, z, null, kick(f, de, 1.1) * 2]} luz="golden">
    <Estadio f={f} luz="tarde" torcida={TORC_MIX} pulo={f >= de ? 2 : 1} />
    <Gol x={620} base={1640} estufa={ramp(f, de, de + 6)} />
    <Goleiro f={f} time={BRA} {...MULH} x={600} base={1640} gesto={f >= is + 4 ? 'up' : 'cintura'} expr={f >= de ? 'choque' : 'preocupado'} />
    <Atleta f={f} time={JAP} {...MULH} x={X} y={2010} h={H} seed={3} num="18" flip chute={pulse(f, is - 3, 5)} gesto={f >= de + 6 ? 'comemora' : null}
      expr={f >= de + 4 ? 'sorriso' : 'bravo'} look={-1} pele="#f0cfa8" cabelo="#121012" />
    {f < is ? <Bola x={bx0} y={by0} r={rb} f={f} />
      : f < de + 30 ? <BolaVoo f={f} de={is} duracao={d} x0={bx0} y0={by0} x1={gx + 90} y1={gy} r0={rb} r1={raioBola(300)} arco={120} /> : null}
    {f < qu - 2 ? (f >= is - 2 && <Placa nome="ISHIKAWA" cores={JAP.cores} x={cx} y={880} f={f} de={is} size={96} rot={2} />)
      : <><Explosao f={f} x={cx} y={900} de={qu} r={200} /><TextoPalco f={f} t="4 x 3" x={cx} y={900} de={qu} size={200} rot={-4} /></>}
  </Palco>);
};

// 5 — coletiva: técnico genérico (placa ARTHUR ELIAS), último jogo de 2026
const s5 = (f) => {
  const ul = wt(5, 'ultimo') - 3, ar = wt(5, 'Arthur') - 3, dm = wt(5, 'dois') - 3, hit = hitDe(f, [ul, ar, dm]);
  const z = lerp(1.18, 1.05, easeOut(ramp(f, 0, 30))) * (1 + 0.0012 * f) * (1 + 0.08 * pulse(f, hit, 6));
  return (<Palco cam={[1104 + 20 * Math.sin(f * 0.05), 1340 + kick(f, hit) * 8, z, null, kick(f, hit) * 0.7]} luz="vivo">
    <Coletiva cores={['#1a7a3c', '#ffffff']} />
    <Pessoa f={f} x={1104} y={1800} h={900} seed={11} {...TECNICO} expr={f >= dm ? 'desconfiado' : f >= ar ? 'neutro' : 'preocupado'}
      look={f < ar ? 0 : 0.6} gesto={f >= dm ? 'ombros' : f >= ar ? 'aponta' : 'cintura'} sombra={false} />
    <Mesa y={1700} />
    {f < ar - 2 ? (f >= ul - 2 && <TextoPalco f={f} t="ÚLTIMO JOGO" x={1104} y={820} de={ul} size={120} rot={-2} />)
      : f < dm - 2 ? <Placa nome="ARTHUR ELIAS" cores={BRA.cores} x={1104} y={820} f={f} de={ar} size={88} rot={2} />
        : <TextoPalco f={f} t="2026" x={1104} y={820} de={dm} size={200} rot={-3} />}
  </Palco>);
};

export const CENAS = [s0, s1, s2, s3, s4, s5];
