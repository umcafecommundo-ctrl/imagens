"""anima.futebol — 28/11/2026 23h15 — CONTA DA VAGA · EP. 4 — Botafogo 1x2 Bahia no Nilton Santos (Brasileirão, 37ª rodada).
Fontes (conferidas em 28/11/2026, ver fatos.txt): Lance!, VAVEL, Diário 24 Horas, Itatiaia.
Rodrigo Nestor abre aos 7 com chute de perna esquerda no ângulo; Alex Telles empata de pênalti no 2º tempo;
Michel Araujo faz o 2º do Bahia no fim; Bahia chega a 57 e segue no G6; Botafogo fica com 43.
Sem escudos/logos: times por plaquinhas e cores."""
from kit import *
import kit
from futebol import *
from futebol2 import *
from futebol3 import *
from sombrio import put_close

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRÃO  ·  37ª RODADA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Bahia vai pra Libertadores? Olha a conta.",
    "Logo no começo, Rodrigo Nestor acertou o ângulo... um a zero.",
    "No segundo tempo, Alex Telles empatou de pênalti... um a um.",
    "Mas no fim, Michel Araujo desempatou... dois a um.",
    "O Bahia chega a cinquenta e sete... e segue no G seis.",
    "O Botafogo fica nos quarenta e três. O Bahia vai?",
]
CAPTXT = [
    "O Bahia vai pra Libertadores?|Olha a conta.",
    "Logo no começo, Rodrigo Nestor|acertou o ângulo... 1 a 0.",
    "No 2º tempo, Alex Telles|empatou de pênalti... 1 a 1.",
    "Mas no fim, Michel Araujo|desempatou... 2 a 1.",
    "O Bahia chega a 57...|e segue no G6.",
    "O Botafogo fica nos 43.|O Bahia vai?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "O BAHIA VAI?"
CTA_PALAVRA = 'SIM ou NÃO'
TWIST = 4
FLASH = [3, 4]
CHECK = [(0, 'Bahia', 4), (0, 'conta', 4), (1, 'Nestor', 4), (1, 'angulo', 4), (1, 'zero', 4), (2, 'Telles', 4),
         (2, 'penalti', 4), (2, 'um', 4), (3, 'Michel', 4), (3, 'desempatou', 4), (3, 'dois', 4),
         (4, 'cinquenta', 4), (4, 'seis', 4), (5, 'Botafogo', 4), (5, 'tres', 4), (5, 'vai', 4)]

BOTC, BOT_F = time_('BOTAFOGO')
BAHC, BAH_F = time_('BAHIA')
TORC = dict(roupa='#1d4fa8', pele='#c98e64', cabelo='#1a120c')
TORC_BAH2 = dict(roupa='#c8102e', pele='#e0b08a', cabelo='#3a2414')


def bah(c, x, y, h, f, seed, **kw):
    kw.setdefault('skin', 3); kw.setdefault('hs', 'curto'); kw.setdefault('hair', '#151010')
    put_atleta(c, x, y, h, f, seed, cores=BAHC, faixa=BAH_F, **kw)


def bot(c, x, y, h, f, seed, **kw):
    kw.setdefault('skin', 1); kw.setdefault('hs', 'curto'); kw.setdefault('hair', '#2a1a10')
    put_atleta(c, x, y, h, f, seed, cores=BOTC, faixa=BOT_F, **kw)


def voo(c, f, k0, x0, y0, x1, y1, r0, r1, arco=120, dur=10):
    t = ramp(f, k0, k0 + dur)
    def pos(t):
        return lerp(x0, x1, t), lerp(y0, y1, t) - arco * math.sin(t * math.pi), lerp(r0, r1, t)
    if 0 < t < 1:
        rastro(c, [pos(max(0, t - k * .06))[:2] for k in range(6, 0, -1)], pos(t)[2], f)
    x, y, r = pos(t); put_bola(c, x, y, r, f)


CLOSE_F = 36


def s0(f):
    """quadro 0 = capa: close do torcedor do Bahia + série + pergunta; depois o vestiário do Bahia."""
    c = vestiario(BAHC, BAH_F).copy()
    if f < CLOSE_F:
        c = put_close(c, f, expr='choque', s=.9, **TORC)
        num(c, 'CONTA DA VAGA', 621, 300, f, 0, 96, -2)
        num(c, 'EP. 4', 621, 430, f, 0, 100, 2)
        num(c, 'BAHIA NA', 621, 1350, f, 0, 130, -2)
        num(c, 'LIBERTA?', 621, 1530, f, 0, 160, 2)
        return c, (621, 1104, 1.0 + .0015 * f, 0), 'dusk'
    co = wt(0, 'conta') - 3
    bah(c, 640, 2100, 860, f, 6, arms='cintura' if f < co else 'point', expr='nervous' if f < co else 'stern',
        look=1 if f < co else 0, num_='10')
    if f < co - 2:
        num(c, 'NILTON SANTOS', 640, 1000, f, CLOSE_F, 110, -3)
    else:
        put_placa(c, 'BAHIA', BAHC, 640, 1000, f, co, 110, 3)
    z = lerp(1.2, 1.03, easeOut(ramp(f, CLOSE_F, CLOSE_F + 30))) * (1 + .0008 * f) * (1 + .08 * pulse(f, co, 10))
    k = kick(f, co if f >= co else CLOSE_F, .7)
    return c, (640, 1400 + k * 10, z, k), 'day'


def s1(f):
    """estádio à noite: Nestor bate no ângulo, 0 x 1 (Bahia na frente)."""
    c = estadio2('dusk').copy()
    ne = wt(1, 'Nestor') - 3; an = wt(1, 'angulo') - 3; ze = wt(1, 'zero') - 3
    ks = an - 4
    gx, gy = put_gol2(c, estufa=ramp(f, ks + 8, ks + 14))
    put_goleiro(c, f, BOTC, BOT_F, arms='up' if f >= ks + 2 else 'hang',
                expr='shock' if f >= ks + 8 else 'nervous', skin=1)
    H = 860
    sx = lerp(900, 600, easeOut(ramp(f, 0, ks - 2)))
    if f < ks - 2: linhas_vel(c, sx, 2010, H, f, dir=1)
    bah(c, sx, 2010, H, f, 9, num_='11', flip=True,
        arms='up' if f >= ks + 10 else 'run', run=(f * .1) % 1 if f < ks - 2 else None,
        kick=pulse(f, ks - 3, 5), expr='grin' if f >= ks + 6 else 'stern')
    rb = raio_bola(H)
    if f < ks:
        put_bola(c, sx - H * .13 - 30, 2010 - rb, rb, f)
    elif f < ks + 40:
        voo(c, f, ks, sx - H * .13 - 30, 2010 - rb, gx + 90, gy - 60, rb, raio_bola(300), 90, 9)
    if f >= ks + 12: confete(c, 640, 700, f, ks + 12, 40, 400)
    if f < ze - 2:
        put_placa(c, 'RODRIGO NESTOR', BAHC, 640, 860, f, ne, 90, -2)
    else:
        explosao(c, 640, 860, f, ze, 200)
        num(c, '1 x 0', 640, 860, f, ze, 170, 3)
    k = kick(f, ks + 8 if f >= ks + 8 else ne, .9)
    return c, (lerp(600, 670, smooth(f / 120)), 1440 + k * 10, 1.06 * (1 + .0012 * f) * (1 + .08 * pulse(f, ne, 10)), k), 'dusk'


def s2(f):
    """prancheta: pênalti de Alex Telles, 1 x 1."""
    c = prancheta().copy()
    te = wt(2, 'Telles') - 3; pe = wt(2, 'penalti') - 3; um = wt(2, 'um') - 3
    # defesa do Bahia e o batedor do Botafogo na marca do pênalti
    for i, (x, y) in enumerate([(380, 1300), (520, 1340), (720, 1340), (860, 1300)]):
        pino(c, x, y + 6 * math.sin(f * .2 + i), BAHC, f, 2 + i * 2, '', 62)
    pino(c, 621, 700 + 6 * math.sin(f * .15), BAHC, f, 2, 'G', 70)
    bx, by = 621, 960
    tx = lerp(621, bx, ramp(f, pe, pe + 8)); ty = lerp(1420, by + 120, ramp(f, pe, pe + 8))
    pino(c, tx, ty, BOTC, f, te, '13', 80)
    if f >= pe + 6:
        seta(c, (bx, by), (760, 600), f, pe + 6, 10)
    if f < pe - 2:
        put_placa(c, 'ALEX TELLES', BOTC, 640, 1560, f, te, 90, -2)
    elif f < um - 2:
        num(c, 'PÊNALTI', 640, 1560, f, pe, 140, 2)
    else:
        explosao(c, 640, 1560, f, um, 180)
        num(c, '1 x 1', 640, 1560, f, um, 170, -3)
    z = lerp(1.08, 1.0, easeOut(ramp(f, 0, 30))) * (1 + .0012 * f) * (1 + .1 * pulse(f, pe, 10))
    k = kick(f, um if f >= um else (pe if f >= pe else te), .7)
    return c, (640 + 12 * math.sin(f * .06), 1180 + k * 8, z, lerp(0, -1, smooth(ramp(f, 0, 60)))), 'day'


def s3(f):
    """estádio golden: Michel Araujo desempata no fim, 2 x 1."""
    c = estadio2('golden').copy()
    mi = wt(3, 'Michel') - 3; de = wt(3, 'desempatou') - 3; do = wt(3, 'dois') - 3
    ks = de - 4
    gx, gy = put_gol2(c, estufa=ramp(f, ks + 8, ks + 14))
    put_goleiro(c, f, BOTC, BOT_F, arms='up' if f >= ks + 2 else 'hang',
                expr='shock' if f >= ks + 8 else 'nervous', skin=1)
    H = 860
    sx = lerp(300, 560, easeOut(ramp(f, 0, ks - 2)))
    if f < ks - 2: linhas_vel(c, sx, 2010, H, f, dir=-1)
    bah(c, sx, 2010, H, f, 4, num_='7', skin=2,
        arms='up' if f >= ks + 10 else 'run', run=(f * .1) % 1 if f < ks - 2 else None,
        kick=pulse(f, ks - 3, 5), expr='grin' if f >= ks + 6 else 'stern')
    rb = raio_bola(H)
    if f < ks:
        put_bola(c, sx + H * .13 + 30, 2010 - rb, rb, f)
    elif f < ks + 40:
        voo(c, f, ks, sx + H * .13 + 30, 2010 - rb, gx + 90, gy, rb, raio_bola(300), 60, 9)
    if f >= ks + 12: confete(c, 640, 700, f, ks + 12, 50, 500)
    if f < de - 2:
        put_placa(c, 'MICHEL ARAUJO', BAHC, 640, 860, f, mi, 90, 2)
    elif f < do - 2:
        num(c, 'NO FIM!', 640, 860, f, de, 150, -2)
    else:
        explosao(c, 640, 860, f, do, 200)
        num(c, '1 x 2', 640, 860, f, do, 170, 3)
    z = lerp(1.14, 1.04, easeOut(ramp(f, 0, 30))) * (1 + .0012 * f) * (1 + .1 * pulse(f, ks + 8, 10))
    k = kick(f, ks + 8 if f >= ks + 8 else mi, .9)
    return c, (640 + 20 * math.sin(f * .04), 1440 + k * 10, z, k), 'golden'


def s4(f):
    """telão: 57 pontos, segue no G6."""
    c = telao('dusk').copy()
    ci = wt(4, 'cinquenta') - 3; g6 = wt(4, 'seis') - 3
    bah(c, 640, 2090, 820, f, 7, num_='10',
        arms='punho' if f < g6 else 'up', expr='stern' if f < ci else 'grin', look=0)
    if f < ci - 2:
        telao_txt(c, [('FIM DE JOGO', 150)], f, 0, y=720)
    elif f < g6 - 2:
        telao_txt(c, [('57 PTS', 230)], f, ci, y=700)
    else:
        telao_txt(c, [('NO G6', 220)], f, g6, y=700)
    if f >= g6: confete(c, 640, 500, f, g6, 70, 600)
    z = lerp(1.15, 1.02, easeOut(ramp(f, 0, 30))) * (1 + .0012 * f) * (1 + .1 * pulse(f, g6, 10))
    k = kick(f, g6 if f >= g6 else ci, .8)
    return c, (640 - 20 * math.sin(f * .04), 1360 + k * 8, z, k), 'dusk'


def s5(f):
    """vestiário do Botafogo: 43 pontos; fecha no close do torcedor do Bahia."""
    c = vestiario(BOTC, BOT_F).copy()
    bo = wt(5, 'Botafogo') - 3; tr = wt(5, 'tres') - 3; va = wt(5, 'vai') - 8
    bot(c, 640, 2100, 840, f, 5, num_='13', arms='hang' if f < tr else 'cheek',
        expr='nervous' if f < tr else 'pained', look=-1 if f < bo + 10 else 1)
    if f < tr - 2:
        put_placa(c, 'BOTAFOGO', BOTC, 640, 1000, f, bo, 100, -2)
    else:
        num(c, '43 PTS', 640, 1000, f, tr, 170, 3)
    if f >= va:
        c = put_close(c, f, expr='curioso' if f < va + 12 else 'sorriso', look=-1 if f < va + 8 else 0, s=.9, **TORC_BAH2)
        num(c, 'O BAHIA VAI?', 621, 1450, f, va, 140, -3)
        return c, (621, 1104, 1.03 * (1 + .002 * (f - va)), 0), 'dusk'
    z = lerp(1.12, 1.02, easeOut(ramp(f, 0, 30))) * (1 + .0012 * f) * (1 + .1 * pulse(f, tr, 10))
    k = kick(f, tr if f >= tr else 0, .7)
    return c, (640 + 25 * math.sin(f * .05), 1400 + k * 8, z, k), 'day'


SCENES = [s0, s1, s2, s3, s4, s5]


def OVERLAY(im, si, lf):
    return im


def SFX(s):
    s.thunk(0, 150, .9)
    s.thunk(CLOSE_F, 120, .8)
    s.thunk(s.W(0, 'conta') - 3, 140, .9)
    s.apito(s.W(1, 'Nestor') - 6)
    s.thunk(s.W(1, 'Nestor') - 3, 140, .8)
    k1 = s.W(1, 'angulo') - 4
    s.chute(k1); s.rede(k1 + 9); s.rugido(k1 + 10, 1.4, .5)
    s.thunk(s.W(1, 'zero') - 3, 160, 1.0)
    s.thunk(s.W(2, 'Telles') - 3, 140, .8)
    s.apito(s.W(2, 'penalti') - 4)
    s.thunk(s.W(2, 'penalti') - 3, 150, .9)
    s.thunk(s.W(2, 'um') - 3, 160, 1.0)
    s.thunk(s.W(3, 'Michel') - 3, 140, .8)
    k2 = s.W(3, 'desempatou') - 4
    s.chute(k2); s.rede(k2 + 9); s.rugido(k2 + 10, 1.4, .5)
    s.thunk(s.W(3, 'dois') - 3, 170, 1.0)
    s.apito(s.W(4, 'cinquenta') - 8, longo=True)
    s.thunk(s.W(4, 'cinquenta') - 3, 160, 1.0)
    s.thunk(s.W(4, 'seis') - 3, 170, 1.0)
    s.ting(s.W(4, 'seis') + 6, .35)
    s.thunk(s.W(5, 'Botafogo') - 3, 140, .8)
    s.thunk(s.W(5, 'tres') - 3, 150, .9)
