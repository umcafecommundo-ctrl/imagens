#!/usr/bin/env python3
"""Prepara um post para o Remotion (29/11/2026): lê <pasta>/historia.py (só LINES, CAPTXT, CHAVES, SFX, TRILHA, MUSICA, SELO, CTA_...)
e <pasta>/falas.json (da voz: `motor.py narrar` ou `eleven.py`) e escreve:
  <pasta>/tempos.json  -> tempo de cada cena e de cada palavra (para wt/boca no Remotion), legendas, selo, cartão final
  <pasta>/voz/mix.wav  -> voz + efeitos (SFX) + trilha, já com o fim do cartão (mesma mixagem do motor antigo)
Uso: python3 curiosidades/desenho/remotion_prep.py <pasta>   (o remotion/render.mjs chama sozinho)
"""
import os, sys, json, shutil
AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, AQUI)
import motor, kit


def main(pasta):
    pasta = os.path.abspath(pasta)
    h = motor.load(pasta)
    if not os.path.exists(os.path.join(pasta, 'falas.json')):
        raise SystemExit('falta falas.json: rode antes motor.py narrar (ou eleven.py)')
    SC, total, cta = motor.timing(h)
    F = kit.T.falas
    pal = {}
    for si in range(len(F)):
        pal[si] = [{'w': w['w'], 'f': round((motor.LEAD + w['t']) * kit.FPS), 'd': max(1, round(w['d'] * kit.FPS))} for w in F[si]['words']]
    caps = [[si, [[w, int(t)] for w, t in ws]] for si, ws in motor.caps(h)]
    futebol = (os.sep + 'futebol') in pasta or getattr(h, 'CTA_ESTILO', None) == 'futebol'
    estilo_cta = getattr(h, 'CTA_ESTILO', 'futebol' if futebol else 'fabula')
    selo_cores = getattr(h, 'SELO_CORES', None)
    hexc = lambda c: '#%02x%02x%02x' % tuple(c) if isinstance(c, (tuple, list)) else c
    tempos = {
        'SC': [list(x) for x in SC], 'total': total, 'cta': cta, 'palavras': pal, 'caps': caps,
        'chaves': [kit._norm(c) for c in getattr(h, 'CHAVES', [])],
        'legenda': getattr(h, 'LEGENDA', 'frase' if futebol else 'palavra'),
        'selo': getattr(h, 'SELO', None), 'selo_cores': [hexc(c) for c in selo_cores] if selo_cores else ['#16603a', '#ffffff'],
        'cta_texto': getattr(h, 'CTA_TEXTO', 'COMENTA AQUI!'), 'cta_palavra': getattr(h, 'CTA_PALAVRA', 'AQUI'), 'cta_estilo': estilo_cta,
        'flash': list(getattr(h, 'FLASH', [])), 'capa': getattr(h, 'CAPA_QUADRO', 3), 'audio': 'mix.wav',
        'check': [[si, w, off] for si, w, off in getattr(h, 'CHECK', [])],
    }
    json.dump(tempos, open(os.path.join(pasta, 'tempos.json'), 'w'), ensure_ascii=False)
    os.makedirs(os.path.join(pasta, 'scenes'), exist_ok=True)
    mix = motor.build_audio(h, SC, total, cta, True, pasta)
    os.makedirs(os.path.join(pasta, 'voz'), exist_ok=True)
    shutil.move(mix, os.path.join(pasta, 'voz', 'mix.wav'))
    shutil.rmtree(os.path.join(pasta, 'scenes'), ignore_errors=True)
    print(f'tempos.json ok: {len(SC)} cenas, {total / kit.FPS:.1f}s de história + {cta / kit.FPS:.1f}s de cartão; voz/mix.wav ok')


if __name__ == '__main__':
    main(sys.argv[1])
