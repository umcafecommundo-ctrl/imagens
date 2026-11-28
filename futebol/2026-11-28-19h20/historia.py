"""anima.futebol — 28/11/2026 19h20 — FIM DE JOGO · EP. 7 — Palmeiras 1x0 Estudiantes, final da Libertadores no Centenário.
Fontes (conferidas em 28/11/2026, ver fatos.txt): Uno Entre Ríos, Head Topics/TyC Sports, Cooperativa.cl, Gazeta Esportiva,
Infoarenales, minutouno, TMC. Ramón Sosa sozinho na área no 2º tempo; Carlos Miguel defende a bicicleta de Carrillo;
Palmeiras tetra (1999, 2020, 2021, 2026) e iguala o Flamengo com 4.
Sem escudos/logos/taça real: times por plaquinhas e cores, taça genérica."""
from kit import *
import kit
from futebol import *
from futebol2 import *
from futebol3 import *
from sombrio import put_close

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'LIBERTADORES  ·  FINAL'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Palmeiras é tetra da Libertadores? Olha como foi a final.",
    "No segundo tempo, Ramón Sosa apareceu sozinho na área... um a zero.",
    "Logo depois, Carrillo tentou de bicicleta. Carlos Miguel salvou.",
    "Apito final no Centenário... Palmeiras campeão.",
    "É o quarto título do Verdão... o tetra.",
    "Agora Palmeiras e Flamengo têm quatro cada. Quem é maior?",
]
CAPTXT = [
    "O Palmeiras é tetra da Libertadores?|Olha como foi a final.",
    "No 2º tempo, Ramón Sosa apareceu|sozinho na área... 1 a 0.",
    "Logo depois, Carrillo tentou de|bicicleta. Carlos Miguel salvou.",
    "Apito final no Centenário...|Palmeiras campeão.",
    "É o 4º título do Verdão...|o tetra.",
    "Agora Palmeiras e Flamengo têm|4 cada. Quem é maior?",
]
FALA_TIKTOK = "Comenta o nome do time."
CTA_TEXTO = "QUEM É MAIOR?"
CTA_PALAVRA = 'O TIME'
TWIST = 3
FLASH = [3]
CHECK = [(0, 'tetra', 4), (0, 'final', 4), (1, 'segundo', 4), (1, 'Sosa', 4), (1, 'sozinho', 4), (1, 'zero', 4),
         (2, 'Carrillo', 4), (2, 'bicicleta', 4), (2, 'Miguel', 4), (2, 'salvou', 4), (3, 'Apito', 4),
         (3, 'Centenario', 4), (3, 'campeao', 4), (4, 'quarto', 4), (4, 'tetra', 4), (5, 'Flamengo', 4),
         (5, 'quatro', 4), (5, 'maior', 4)]

PAL, PAL_F = time_('PALMEIRAS')
EST, EST_F = time_('ESTUDIANTES')
FLA, FLA_F = time_('FLAMENGO')
VERDE = '#1b6b3a'
TORC = dict(roupa=VERDE, pele='#e0ac85', cabelo='#2a1a10')


def pal(c, x, y, h, f, seed, **kw):
    kw.setdefault('skin', 1); kw.setdefault('hs', 'curto'); kw.setdefault('hair', '#2a1a10')
    put_atleta(c, x, y, h, f, seed, cores=PAL, faixa=PAL_F, **kw)


def est(c, x, y, h, f, seed, **kw):
    kw.setdefault('skin', 0); kw.setdefault('hs', 'curto'); kw.setdefault('hair', '#3a2414')
    put_atleta(c, x, y, h, f, seed, cores=EST, faixa=EST_F, **kw)


def fla(c, x, y, h, f, seed, **kw):
    kw.setdefault('skin', 3); kw.setdefault('hs', 'curto'); kw.setdefault('hair', '#151010')
    put_atleta(c, x, y, h, f, seed, cores=FLA, faixa=FLA_F, **kw)


def put_trofeu(c, x, y, h, f, f0):
    if f < f0: return
    im = trofeu(); s = back(ramp(f, f0, f0 + 8)) * h / im.size[1]
    paste_c(c, im, x, y, s)


def voo(c, f, k0, x0, y0, x1, y1, r0, r1, arco=120, dur=10):
    t = ramp(f, k0, k0 + dur)
    def pos(t):
        return lerp(x0, x1, t), lerp(y0, y1, t) - arco * math.sin(t * math.pi), lerp(r0, r1, t)
    if 0 < t < 1:
        rastro(c, [pos(max(0, t - k * .06))[:2] for k in range(6, 0, -1)], pos(t)[2], f)
    x, y, r = pos(t); put_bola(c, x, y, r, f)


CLOSE_F = 36


def s0(f):
    """quadro 0 = capa: close do torcedor alviverde + série + pergunta; depois o vestiário do Palmeiras."""
    c = vestiario(PAL, PAL_F).copy()
    if f < CLOSE_F:
        c = put_close(c, f, expr='choque', s=.9, look=0, **TORC)
        num(c, 'FIM DE JOGO', 621, 300, f, 0, 100, -2)
        num(c, 'EP. 7', 621, 430, f, 0, 100, 2)
        num(c, 'PALMEIRAS', 621, 1350, f, 0, 150, -2)
        num(c, 'É TETRA?', 621, 1530, f, 0, 170, 2)
        return c, (621, 1104, 1.0 + .0015 * f, 0), 'dusk'
    fi = wt(0, 'final') - 3
    pal(c, 640, 2100, 880, f, 6, arms='cintura' if f < fi else 'point', expr='nervous' if f < fi else 'stern',
        look=1 if f < fi else 0, num_='10')
    if f < fi - 2:
        num(c, 'CENTENÁRIO', 640, 1000, f, CLOSE_F, 120, -3)
    else:
        put_placa(c, 'x ESTUDIANTES', EST, 640, 1000, f, fi, 100, 3)
    z = lerp(1.2, 1.03, easeOut(ramp(f, CLOSE_F, CLOSE_F + 30))) * (1 + .0008 * f) * (1 + .08 * pulse(f, fi, 10))
    k = kick(f, fi if f >= fi else CLOSE_F, .7)
    return c, (640, 1400 + k * 10, z, k), 'day'


def s1(f):
    """estádio à noite: Sosa sozinho na área, 1 x 0."""
    c = estadio2('dusk').copy()
    sg = wt(1, 'segundo') - 3; so = wt(1, 'Sosa') - 3; sz = wt(1, 'sozinho') - 3; ze = wt(1, 'zero') - 3
    ks = ze - 10
    gx, gy = put_gol2(c, estufa=ramp(f, ks + 8, ks + 14))
    put_goleiro(c, f, EST, EST_F, arms='up' if f >= ks + 2 else 'hang',
                expr='shock' if f >= ks + 8 else 'nervous', skin=1)
    H = 860
    sx = lerp(900, 600, easeOut(ramp(f, 0, ks - 2)))
    if f < ks - 2: linhas_vel(c, sx, 2010, H, f, dir=1)
    pal(c, sx, 2010, H, f, 9, num_='7', flip=True, skin=3, hair='#151010',
        arms='up' if f >= ks + 10 else 'run', run=(f * .1) % 1 if f < ks - 2 else None,
        kick=pulse(f, ks - 3, 5), expr='grin' if f >= ks + 6 else 'stern')
    rb = raio_bola(H)
    if f < ks:
        put_bola(c, sx - H * .13 - 30, 2010 - rb, rb, f)
    elif f < ks + 40:
        voo(c, f, ks, sx - H * .13 - 30, 2010 - rb, gx + 90, gy, rb, raio_bola(300), 60, 9)
    if f >= ks + 12: confete(c, 640, 700, f, ks + 12, 40, 400)
    if f < so - 2:
        num(c, '2º TEMPO', 640, 860, f, sg, 140, -2)
    elif f < ks + 8:
        put_placa(c, 'RAMÓN SOSA', PAL, 640, 860, f, so, 100, -2)
    else:
        explosao(c, 640, 860, f, ks + 8, 200)
        num(c, '1 x 0', 640, 860, f, ks + 8, 170, 3)
    k = kick(f, ks + 8 if f >= ks + 8 else (so if f >= so else 0), .9)
    return c, (lerp(600, 670, smooth(f / 120)), 1440 + k * 10,
               1.06 * (1 + .0012 * f) * (1 + .08 * pulse(f, sz, 10)), k), 'dusk'


def s2(f):
    """estádio golden: Carrillo de bicicleta, Carlos Miguel defende."""
    c = estadio2('golden').copy()
    ca = wt(2, 'Carrillo') - 3; bi = wt(2, 'bicicleta') - 3; mi = wt(2, 'Miguel') - 3; sa = wt(2, 'salvou') - 3
    gx, gy = put_gol2(c)
    ks = bi
    defende = f >= ks + 8
    put_goleiro(c, f, PAL, PAL_F, arms='up' if f >= ks + 2 else 'hang',
                expr='grin' if f >= sa else ('stern' if defende else 'nervous'), skin=2)
    H = 860
    pulo = 160 * math.sin(math.pi * ramp(f, ks - 6, ks + 10))
    est(c, 560, 2010 - pulo, H, f, 4, num_='9', flip=f < ks - 6,
        arms='up' if ks - 6 <= f < ks + 10 else ('cheek' if f >= sa else 'hang'),
        kick=pulse(f, ks - 2, 6), tilt=-.9 * math.sin(math.pi * ramp(f, ks - 6, ks + 10)),
        expr='stern' if f < sa else 'pained')
    rb = raio_bola(H)
    if f < ks:
        t = ramp(f, 0, ks)
        put_bola(c, lerp(1000, 600, t), lerp(1300, 1250, t) - 200 * math.sin(math.pi * t), rb, f)
    elif f < ks + 8:
        voo(c, f, ks, 600, 1250, gx + 40, gy - 40, rb, raio_bola(300), 40, 8)
    elif f < ks + 22:
        t = ramp(f, ks + 8, ks + 22)
        put_bola(c, lerp(gx + 40, gx + 320, t), lerp(gy - 40, gy - 220, t) + 300 * t * t, raio_bola(320), f)
    if f < mi - 2:
        put_placa(c, 'CARRILLO', EST, 640, 820, f, ca, 110, -2)
    else:
        if f >= sa: explosao(c, 640, 820, f, sa, 200)
        put_placa(c, 'CARLOS MIGUEL', PAL, 640, 820, f, mi, 96, 2)
    z = lerp(1.14, 1.04, easeOut(ramp(f, 0, 30))) * (1 + .0012 * f) * (1 + .1 * pulse(f, ks + 8, 10))
    k = kick(f, ks + 8 if f >= ks + 8 else ca, .9)
    return c, (640 + 20 * math.sin(f * .04), 1440 + k * 10, z, k), 'golden'


def s3(f):
    """telão: apito final, Palmeiras campeão."""
    c = telao('dusk').copy()
    ap = wt(3, 'Apito') - 3; cp = wt(3, 'campeao') - 3
    pal(c, 640, 2090, 860, f, 7, num_='10',
        arms='cintura' if f < cp else 'up', expr='nervous' if f < ap + 10 else ('stern' if f < cp else 'grin'), look=0)
    if f < cp - 2:
        telao_txt(c, [('FIM DE JOGO', 150)], f, ap, y=720)
    else:
        telao_txt(c, [('CAMPEÃO', 150)], f, cp, y=720)
    if f >= cp: confete(c, 640, 500, f, cp, 80, 650)
    z = lerp(1.15, 1.02, easeOut(ramp(f, 0, 30))) * (1 + .0012 * f) * (1 + .1 * pulse(f, cp, 10))
    k = kick(f, cp if f >= cp else ap, .8)
    return c, (640 - 20 * math.sin(f * .04), 1360 + k * 8, z, k), 'dusk'


def s4(f):
    """conta: taça genérica + 4º, o tetra."""
    c = conta_bg().copy()
    qu = wt(4, 'quarto') - 3; te = wt(4, 'tetra') - 4
    pal(c, 360, 2080, 820, f, 3, arms='up', expr='grin', look=1, num_='5', skin=2, hair='#151010')
    pal(c, 920, 2080, 820, f, 8, arms='punho', expr='grin', look=-1, flip=True, num_='9')
    put_trofeu(c, 640, 1420, 560, f, 0)
    if f < te - 2:
        if f >= qu: numero_gigante(c, '4º', 640, 860, f, qu, 260, -3)
    else:
        num(c, 'TETRA', 640, 860, f, te, 190, 3)
    if f >= te: confete(c, 640, 600, f, te, 60, 600)
    z = lerp(1.12, 1.02, easeOut(ramp(f, 0, 30))) * (1 + .0012 * f) * (1 + .1 * pulse(f, te, 10))
    k = kick(f, te if f >= te else (qu if f >= qu else 0), .7)
    return c, (640 + 20 * math.sin(f * .05), 1400 + k * 8, z, k), 'day'


def s5(f):
    """prancheta: Palmeiras e Flamengo, 4 cada; fecha no close com a pergunta."""
    c = prancheta().copy()
    fl = wt(5, 'Flamengo') - 3; qa = wt(5, 'quatro') - 3; ma = wt(5, 'maior') - 10
    if f >= ma:
        c = estadio2('dusk').copy()
        c = put_close(c, f, expr='curioso' if f < ma + 12 else 'desconfiado', look=-1 if f < ma + 8 else 0, s=.9, **TORC)
        num(c, 'QUEM É MAIOR?', 621, 1450, f, ma, 108, -3)
        return c, (621, 1104, 1.03 * (1 + .002 * (f - ma)), 0), 'dusk'
    pal(c, 400, 2080, 820, f, 6, arms='punho', expr='smug', look=1, num_='10')
    if f >= fl - 2:
        fla(c, 880, 2080, 820, f, 4, arms='cintura', expr='smug', look=-1, flip=True, num_='10')
    if f < qa - 2:
        if f < fl - 2: put_placa(c, 'PALMEIRAS', PAL, 640, 900, f, 0, 110, -3)
        else: put_placa(c, 'FLAMENGO', FLA, 640, 900, f, fl, 110, 3)
    else:
        num(c, '4 x 4', 640, 900, f, qa, 200, -3)
    z = lerp(1.1, 1.0, easeOut(ramp(f, 0, 30))) * (1 + .0012 * f) * (1 + .09 * pulse(f, qa, 10))
    k = kick(f, qa if f >= qa else (fl if f >= fl else 0), .7)
    return c, (640 + 20 * math.sin(f * .05), 1380 + k * 8, z, k), 'day'


SCENES = [s0, s1, s2, s3, s4, s5]


def OVERLAY(im, si, lf):
    return im


def SFX(s):
    s.thunk(0, 150, .9)
    s.thunk(CLOSE_F, 120, .8)
    s.thunk(s.W(0, 'final') - 3, 140, .8)
    s.thunk(s.W(1, 'segundo') - 3, 130, .7)
    s.thunk(s.W(1, 'Sosa') - 3, 140, .8)
    k1 = s.W(1, 'zero') - 10
    s.chute(k1); s.rede(k1 + 9); s.rugido(k1 + 10, 1.4, .5)
    s.thunk(k1 + 8, 160, 1.0)
    s.thunk(s.W(2, 'Carrillo') - 3, 140, .8)
    k2 = s.W(2, 'bicicleta') - 3
    s.chute(k2)
    s.thunk(k2 + 8, 150, .9)
    s.thunk(s.W(2, 'salvou') - 3, 160, .9)
    s.apito(s.W(3, 'Apito') - 4, longo=True)
    s.thunk(s.W(3, 'campeao') - 3, 170, 1.0)
    s.rugido(s.W(3, 'campeao') - 2, 1.4, .5)
    s.ting(s.W(3, 'campeao') + 6, .35)
    s.thunk(s.W(4, 'quarto') - 3, 160, 1.0)
    s.thunk(s.W(4, 'tetra') - 4, 170, 1.0)
    s.thunk(s.W(5, 'Flamengo') - 3, 140, .8)
    s.thunk(s.W(5, 'quatro') - 3, 160, .9)
    s.thunk(s.W(5, 'maior') - 10, 140, .8)
