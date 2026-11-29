// Motor: junta as cenas do post (src/post/cenas.jsx, copiado da pasta do post), a legenda, o selo, o cartão final e o áudio.
import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {T, useFontes} from './kit/base';
import {Legenda, SeloTopo, CtaFutebol, CtaFabula} from './kit/textos';
import * as POST from './post/cenas.jsx';

export const Motor = (tempos) => {
  useFontes();
  T.tempos = tempos;
  const {width, height} = useVideoConfig();
  T.hor = width > height;
  const g = useCurrentFrame();
  const {SC, total} = tempos;
  const n = SC.length;
  const noCta = g >= total;
  T.noCta = noCta;
  const si = noCta ? n - 1 : SC.findIndex(([a, b]) => g >= a && g < b);
  const lf = g - SC[si][0];
  const cena = POST.CENAS[si](lf);
  const flash = !noCta && (tempos.flash || []).includes(si) && lf < 6 ? 1 - lf / 6 : 0;
  const grupoAtivo = (s, l) => {
    const gs = tempos.caps.filter(([cs, ws]) => cs === s && l >= ws[0][1] - 2);
    return gs.length ? gs[gs.length - 1][1] : null;
  };
  const cl = g - total;
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <AbsoluteFill style={{filter: noCta && tempos.cta_estilo === 'futebol' ? `blur(${Math.min(9, cl * 1.2)}px)` : undefined}}>{cena}</AbsoluteFill>
      {flash > 0 && <AbsoluteFill style={{background: '#fff', opacity: flash}} />}
      {!noCta && POST.OVERLAY ? POST.OVERLAY(si, lf) : null}
      {noCta && (tempos.cta_estilo === 'fabula' ? <CtaFabula cl={cl} texto={tempos.cta_texto} /> : <CtaFutebol cl={cl} texto={tempos.cta_texto} palavra={tempos.cta_palavra} />)}
      <Legenda grupo={noCta ? grupoAtivo(n, cl) : grupoAtivo(si, lf)} lf={noCta ? cl : lf} estilo={tempos.legenda} />
      <SeloTopo t={tempos.selo} cores={tempos.selo_cores} />
      {tempos.audio && <Audio src={staticFile('post/' + tempos.audio)} />}
    </AbsoluteFill>
  );
};
