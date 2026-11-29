"""anima.futebol — 29/11/2026 08h30 — BASTIDORES · EP. 6 — a chegada do Palmeiras tetra e a festa no trio elétrico.
Fontes (conferidas em 29/11/2026, ver fatos.txt): Terra/Estadão Conteúdo (29/11 05h09), Portal do Palestra (29/11 05h54),
Gazeta Esportiva (28/11 21h54). Gómez levou a taça ao avião em Montevidéu; elenco cantou no voo; delegação chegou à Academia
de Futebol de madrugada; torcida esperava desde sábado; festa no trio elétrico em frente à Academia.
Sem escudos/logos/taça real: times por plaquinhas e cores, taça genérica."""
from kit import *
import kit
from futebol import *
from futebol2 import *
from futebol3 import *
from sombrio import put_close, put_menino, rua
from functools import lru_cache
from PIL import Image, ImageDraw

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'LIBERTADORES  ·  TETRA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Você esperaria a madrugada toda pelo Palmeiras? A torcida esperou.",
    "Em Montevidéu, o capitão Gustavo Gómez levou a taça até o avião.",
    "No voo de volta, o elenco do tetra foi cantando.",
    "Mas a delegação só chegou na Academia de Futebol... de madrugada.",
    "E a torcida, que esperava desde sábado, ganhou festa no trio elétrico.",
]
CAPTXT = [
    "Você esperaria a madrugada toda|pelo Palmeiras? A torcida esperou.",
    "Em Montevidéu, o capitão Gustavo|Gómez levou a taça até o avião.",
    "No voo de volta, o elenco|do tetra foi cantando.",
    "Mas a delegação só chegou na Academia|de Futebol... de madrugada.",
    "E a torcida, que esperava desde sábado,|ganhou festa no trio elétrico.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "VOCÊ ESPERARIA?"
CTA_PALAVRA = 'SIM ou NÃO'
TWIST = 4
FLASH = [4]
CHECK = [(0, 'madrugada', 4), (0, 'Palmeiras', 4), (0, 'esperou', 4), (1, 'Montevideu', 4), (1, 'Gomez', 4),
         (1, 'taca', 4), (1, 'aviao', 4), (2, 'voo', 4), (2, 'tetra', 4), (2, 'cantando', 4), (3, 'Academia', 4),
         (3, 'madrugada', 4), (4, 'sabado', 4), (4, 'festa', 4), (4, 'trio', 4)]

PAL, PAL_F = time_('PALMEIRAS')
VERDE = '#1b6b3a'
INKC = (36, 23, 38, 255)
TORC = dict(roupa=VERDE, pele='#e0ac85', cabelo='#2a1a10')
FAS = [dict(roupa=VERDE, pele='#e0ac85', cabelo='#2a1a10'), dict(roupa='#ffffff', pele='#8d5a3b', cabelo='#151010'),
       dict(roupa=VERDE, pele='#f1c9a5', cabelo='#6b4423', penteado='longo'), dict(roupa='#2e8b57', pele='#c58c62', cabelo='#1b1410'),
       dict(roupa=VERDE, pele='#6e4429', cabelo='#0f0b08', penteado='careca')]


def pal(c, x, y, h, f, seed, **kw):
    kw.setdefault('skin', 1); kw.setdefault('hs', 'curto'); kw.setdefault('hair', '#2a1a10')
    put_atleta(c, x, y, h, f, seed, cores=PAL, faixa=PAL_F, **kw)


@lru_cache(None)
def _taca(h):
    im = trofeu(); return im.resize((int(im.size[0] * h / im.size[1]), h), Image.LANCZOS)


def taca_mao(c, x, feet, h, f, alt=300):
    """taça genérica erguida acima da cabeça de quem está com arms='up'."""
    im = _taca(alt)
    y = feet - .93 * h - alt * .5 + 6 * math.sin(f * .3)
    c.alpha_composite(im, (int(x - im.size[0] / 2), int(y - im.size[1] / 2)))


def _ceu_noite(d, W, H, top='#070c22', bot='#2b3d78', seed=3):
    y = np.linspace(0, 1, H)[:, None, None]
    g = np.array(hexc(top)) * (1 - y) + np.array(hexc(bot)) * y
    im = Image.fromarray(np.broadcast_to(g, (H, W, 3)).astype(np.uint8)).convert('RGBA')
    dd = ImageDraw.Draw(im); rnd = random.Random(seed)
    for i in range(70):
        x, yy = rnd.random() * W, rnd.random() * H * .45; r = rnd.choice((1.5, 2, 3))
        dd.ellipse([x - r, yy - r, x + r, yy + r], fill=(255, 255, 230, 255))
    return im


@lru_cache(None)
def aeroporto_bg():
    """pista à noite com um avião genérico (sem marca) de lado e a escada."""
    W, H = BW, BH
    out = _ceu_noite(None, W, H, '#060a1e', '#33467f')
    d = ImageDraw.Draw(out)
    d.rectangle([0, 1500, W, H], fill=(52, 56, 70, 255))
    for x in range(-100, W, 260):
        d.rectangle([x, 1880, x + 150, 1905], fill=(240, 220, 120, 255))
    for x in (120, 520, 980):      # luzes da pista
        d.ellipse([x - 14, 1520, x + 14, 1548], fill=(255, 200, 90, 255))
    # avião (fuselagem branca, faixa verde genérica)
    d.rounded_rectangle([-200, 950, 1400, 1360], 200, fill=(236, 238, 244, 255), outline=INKC, width=10)
    d.rectangle([-200, 1230, 1400, 1270], fill=(27, 107, 58, 255))
    d.polygon([(250, 1300), (900, 1300), (620, 1560), (350, 1560)], fill=(200, 204, 214, 255), outline=INKC)
    for x in range(-120, 1300, 120):
        d.ellipse([x, 1060, x + 56, 1120], fill=(70, 110, 170, 255), outline=INKC, width=6)
    # porta + escada
    d.rounded_rectangle([700, 1020, 860, 1300], 30, fill=(255, 226, 150, 255), outline=INKC, width=10)
    d.polygon([(700, 1300), (860, 1300), (1180, 1980), (980, 1980)], fill=(180, 184, 194, 255), outline=INKC)
    for k in range(1, 9):
        t = k / 9
        d.line([(lerp(700, 980, t), lerp(1300, 1980, t)), (lerp(860, 1180, t), lerp(1300, 1980, t))], fill=INKC, width=8)
    return out


@lru_cache(None)
def cabine_bg():
    """dentro do avião: janelas ovais com o céu da noite e as poltronas."""
    W, H = BW, BH
    out = Image.new('RGBA', (W, H), (226, 214, 190, 255))
    d = ImageDraw.Draw(out)
    d.rectangle([0, 0, W, 520], fill=(244, 238, 226, 255))
    for x in range(0, W, 70):
        d.ellipse([x - 8, 430, x + 8, 446], fill=(255, 236, 170, 255))
    d.rectangle([0, 520, W, 560], fill=(190, 178, 154, 255))
    for x in (80, 470, 860):
        d.rounded_rectangle([x, 720, x + 300, 1120], 140, fill=(20, 28, 70, 255), outline=INKC, width=14)
        d.ellipse([x + 200, 790, x + 216, 806], fill=(255, 255, 230, 255))
        d.ellipse([x + 90, 900, x + 102, 912], fill=(255, 255, 230, 255))
    d.rectangle([0, 1700, W, H], fill=(70, 84, 110, 255))
    for x in range(-60, W, 330):  # encostos
        d.rounded_rectangle([x, 1450, x + 260, 2208], 60, fill=(27, 107, 58, 255), outline=INKC, width=10)
        d.rounded_rectangle([x + 30, 1470, x + 230, 1560], 30, fill=(236, 236, 236, 255), outline=INKC, width=6)
    return out


@lru_cache(None)
def academia_bg():
    """portão da Academia de Futebol à noite (genérico, sem escudo)."""
    W, H = BW, BH
    out = _ceu_noite(None, W, H, '#050818', '#2a3460', 7)
    d = ImageDraw.Draw(out)
    d.rectangle([0, 900, W, 1700], fill=(232, 232, 226, 255), outline=INKC, width=10)
    d.rectangle([0, 1180, W, 1230], fill=(27, 107, 58, 255))
    d.rectangle([380, 1250, 860, 1700], fill=(40, 46, 56, 255), outline=INKC, width=10)
    for x in range(400, 860, 40):
        d.line([(x, 1260), (x, 1700)], fill=(120, 126, 140, 255), width=8)
    for x in (120, 1120):   # postes
        d.rectangle([x - 10, 600, x + 10, 1700], fill=(40, 40, 50, 255))
        d.ellipse([x - 50, 560, x + 50, 640], fill=(255, 230, 150, 255), outline=INKC, width=6)
    d.rectangle([0, 1700, W, H], fill=(60, 62, 72, 255))
    return out


@lru_cache(None)
def trio_img():
    """trio elétrico genérico: caminhão com caixas de som, verde e branco. 1200x900."""
    im = Image.new('RGBA', (1200, 900), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([20, 160, 1180, 760], 40, fill=(27, 107, 58, 255), outline=INKC, width=12)
    d.rectangle([20, 140, 1180, 200], fill=(240, 240, 240, 255), outline=INKC, width=10)  # grade do teto
    for x in range(60, 1160, 70):
        d.line([(x, 60), (x, 160)], fill=INKC, width=8)
    d.line([(20, 60), (1180, 60)], fill=INKC, width=12)
    for x in (80, 380, 680, 980):  # caixas de som
        d.rounded_rectangle([x, 280, x + 140, 700], 20, fill=(30, 30, 36, 255), outline=INKC, width=8)
        for cy in (360, 520, 640):
            d.ellipse([x + 20, cy - 50, x + 120, cy + 50], fill=(70, 70, 80, 255), outline=(150, 150, 160, 255), width=6)
    for x in (200, 980):
        d.ellipse([x - 90, 700, x + 90, 880], fill=(30, 30, 36, 255), outline=INKC, width=10)
        d.ellipse([x - 40, 750, x + 40, 830], fill=(160, 160, 170, 255))
    return im


def multidao(c, f, n=6, y=2140, h=640, x0=60, x1=1180, braco=0.0, seed=5):
    rnd = random.Random(seed)
    for i in range(n):
        x = lerp(x0, x1, i / max(1, n - 1)) + rnd.uniform(-30, 30)
        kw = dict(FAS[i % len(FAS)])
        up = braco * (1 if (i + int(f / 8)) % 2 else .8)
        put_menino(c, x, y + rnd.uniform(-20, 30), h + rnd.uniform(-40, 40), f, seed=i + 3,
                   expr='sorriso' if braco > .5 else 'curioso', look=rnd.choice((-1, 0, 1)),
                   braco_e=-2.6 * up if up else None, braco_d=2.6 * up if up else None, **kw)


def notas(c, f, x, y, f0):
    if f < f0: return
    d = ImageDraw.Draw(c)
    for k in range(4):
        t = ((f - f0) * .025 + k * .25) % 1
        xx = x + 160 * math.sin(k * 2 + t * 6) + k * 60 - 90; yy = y - t * 500
        a = int(255 * (1 - t))
        d.ellipse([xx - 26, yy - 20, xx + 26, yy + 20], fill=(255, 216, 74, a), outline=(36, 23, 38, a), width=6)
        d.line([(xx + 22, yy), (xx + 22, yy - 110)], fill=(36, 23, 38, a), width=10)


CLOSE_F = 36


def s0(f):
    """capa: close do torcedor alviverde + série + pergunta; depois a torcida na rua à noite."""
    c = rua(f, scroll=f * 4, luz='noite').copy()
    if f < CLOSE_F:
        c = put_close(c, f, expr='choque', s=.9, look=0, **TORC)
        num(c, 'BASTIDORES', 621, 300, f, 0, 100, -2)
        num(c, 'EP. 6', 621, 430, f, 0, 100, 2)
        num(c, 'MADRUGADA', 621, 1350, f, 0, 150, -2)
        num(c, 'TODA?', 621, 1530, f, 0, 170, 2)
        return c, (621, 1104, 1.0 + .0015 * f, 0), 'dusk'
    pa = wt(0, 'Palmeiras') - 3; es = wt(0, 'esperou') - 3
    multidao(c, f, n=5, y=1930, h=880, braco=1.0 if f >= es else 0.0)
    if f < es - 2:
        put_placa(c, 'PALMEIRAS', PAL, 621, 900, f, max(CLOSE_F, pa), 110, -3)
    else:
        num(c, 'ESPEROU!', 621, 900, f, es, 150, 3)
    z = lerp(1.18, 1.03, easeOut(ramp(f, CLOSE_F, CLOSE_F + 30))) * (1 + .0012 * f) * (1 + .08 * pulse(f, es, 10))
    k = kick(f, es if f >= es else CLOSE_F, .7)
    return c, (621, 1400 + k * 10, z, k), 'dusk'


def s1(f):
    """aeroporto à noite: Gómez sobe a escada do avião com a taça."""
    c = aeroporto_bg().copy()
    mo = wt(1, 'Montevideu') - 3; go = wt(1, 'Gomez') - 3; ta = wt(1, 'taca') - 3; av = wt(1, 'aviao') - 3
    t = easeOut(ramp(f, ta, av + 10))
    x = lerp(1120, 1000, t); y = lerp(1960, 1820, t)
    pal(c, x, y, 780, f, 4, num_='15', skin=1, hair='#151010', arms='up' if f >= ta else 'cintura',
        expr='grin' if f >= ta else 'smug', look=-1, flip=True)
    if f >= ta: taca_mao(c, x, y, 780, f, 280)
    pal(c, 330, 1980, 720, f, 7, num_='10', arms='point' if f >= go else 'hang', expr='grin', look=1)
    if f < go - 2:
        num(c, 'MONTEVIDÉU', 621, 820, f, mo, 120, -3)
    else:
        put_placa(c, 'GUSTAVO GÓMEZ', PAL, 621, 820, f, go, 96, 2)
    z = lerp(1.12, 1.02, easeOut(ramp(f, 0, 30))) * (1 + .0012 * f) * (1 + .09 * pulse(f, ta, 10))
    k = kick(f, ta if f >= ta else go, .8)
    return c, (700 + 30 * math.sin(f * .04), 1420 + k * 10, z, k), 'dusk'


def s2(f):
    """dentro do avião: elenco canta com a taça."""
    c = cabine_bg().copy()
    vo = wt(2, 'voo') - 3; te = wt(2, 'tetra') - 3; ca = wt(2, 'cantando') - 3
    sw = math.sin(f * .35)
    pal(c, 300, 2060, 760, f, 3, num_='7', skin=3, hair='#151010', arms='up' if f >= ca else 'cheek',
        expr='grin', look=1, tilt=.08 * sw)
    pal(c, 640, 2080, 800, f, 5, num_='5', arms='up', expr='grin', look=0, tilt=-.08 * sw)
    taca_mao(c, 640, 2080, 800, f, 260)
    pal(c, 980, 2060, 760, f, 8, num_='9', skin=2, arms='punho' if f >= te else 'cintura', expr='grin',
        look=-1, flip=True, tilt=.08 * sw)
    notas(c, f, 640, 1100, vo)
    if f < te - 2:
        num(c, 'VOO DE VOLTA', 621, 760, f, vo, 110, -3)
    else:
        num(c, 'TETRA', 621, 760, f, te, 170, 3)
    z = lerp(1.15, 1.03, easeOut(ramp(f, 0, 30))) * (1 + .0012 * f) * (1 + .09 * pulse(f, te, 10))
    k = kick(f, te if f >= te else 0, .7)
    return c, (621 - 25 * math.sin(f * .05), 1440 + k * 8, z, k), 'day'


def s3(f):
    """portão da Academia de madrugada: ônibus chega; telão do relógio sem números exatos."""
    c = academia_bg().copy()
    ac = wt(3, 'Academia') - 3; ma = wt(3, 'madrugada') - 3
    # ônibus verde genérico entrando pela direita
    bx = lerp(1500, 640, easeOut(ramp(f, 0, ac + 6)))
    d = ImageDraw.Draw(c)
    d.rounded_rectangle([bx - 520, 1360, bx + 520, 1900], 60, fill=(27, 107, 58, 255), outline=INKC, width=12)
    for k in range(5):
        xx = bx - 470 + k * 190
        d.rounded_rectangle([xx, 1420, xx + 150, 1580], 20, fill=(150, 200, 240, 255), outline=INKC, width=8)
    for xx in (bx - 330, bx + 330):
        d.ellipse([xx - 90, 1820, xx + 90, 2000], fill=(30, 30, 36, 255), outline=INKC, width=10)
    pal(c, 980, 2120, 720, f, 6, num_='10', arms='hang' if f < ma else 'joinha', expr='nervous' if f < ma else 'grin',
        look=-1, flip=True)
    if f < ma - 2:
        put_placa(c, 'ACADEMIA', PAL, 621, 820, f, ac, 110, -2)
    else:
        explosao(c, 621, 820, f, ma, 180, (120, 150, 255))
        num(c, 'MADRUGADA', 621, 820, f, ma, 118, 3)
    z = lerp(1.2, 1.04, easeOut(ramp(f, 0, 30))) * (1 + .0012 * f) * (1 + .1 * pulse(f, ma, 10))
    k = kick(f, ma if f >= ma else ac, .8)
    return c, (621 + 20 * math.sin(f * .05), 1500 + k * 10, z, k), 'dusk'


def s4(f):
    """rua da Academia: o trio elétrico com a taça e a torcida; fecha no close do torcedor."""
    c = rua(f, scroll=0, luz='noite').copy()
    sa = wt(4, 'sabado') - 3; fe = wt(4, 'festa') - 3; tr = wt(4, 'trio') + 2
    if f >= tr:
        c = put_close(c, f, expr='curioso' if f < tr + 10 else 'sorriso', look=-1 if f < tr + 8 else 0, s=.9, **TORC)
        num(c, 'VOCÊ ESPERARIA?', 621, 1450, f, tr, 100, -3)
        return c, (621, 1104, 1.03 * (1 + .002 * (f - tr)), 0), 'dusk'
    tim = trio_img()
    c.alpha_composite(tim, (21, 1300))
    for x, sd, nm in ((300, 3, '15'), (621, 5, '19'), (940, 8, '9')):
        pal(c, x, 1390, 600, f, sd, num_=nm, arms='up', expr='grin', look=0, tilt=.06 * math.sin(f * .3 + sd))
    taca_mao(c, 621, 1390, 600, f, 240)
    if f >= fe: confete(c, 621, 600, f, fe, 80, 650)
    if f < fe - 2:
        num(c, 'DESDE SÁBADO', 621, 1640, f, sa, 102, -3)
    else:
        num(c, 'FESTA!', 621, 1640, f, fe, 170, 3)
    z = lerp(1.12, 1.0, easeOut(ramp(f, 0, 30))) * (1 + .0012 * f) * (1 + .1 * pulse(f, fe, 10))
    k = kick(f, fe if f >= fe else sa, .8)
    return c, (621 + 20 * math.sin(f * .05), 1420 + k * 8, z * 1.08, k), 'dusk'


SCENES = [s0, s1, s2, s3, s4]


def OVERLAY(im, si, lf):
    return im


def SFX(s):
    s.thunk(0, 150, .9)
    s.thunk(CLOSE_F, 120, .8)
    s.thunk(s.W(0, 'esperou') - 3, 150, .9)
    s.rugido(s.W(0, 'esperou') - 2, 1.0, .35)
    s.thunk(s.W(1, 'Montevideu') - 3, 130, .7)
    s.thunk(s.W(1, 'Gomez') - 3, 140, .8)
    s.thunk(s.W(1, 'taca') - 3, 160, .9)
    s.thunk(s.W(2, 'voo') - 3, 130, .7)
    s.thunk(s.W(2, 'tetra') - 3, 160, 1.0)
    s.thunk(s.W(3, 'Academia') - 3, 140, .8)
    s.thunk(s.W(3, 'madrugada') - 3, 170, 1.0)
    s.thunk(s.W(4, 'sabado') - 3, 140, .8)
    s.thunk(s.W(4, 'festa') - 3, 170, 1.0)
    s.rugido(s.W(4, 'festa') - 2, 1.4, .5)
    s.ting(s.W(4, 'trio') - 4, .35)
    s.thunk(s.W(4, 'trio') + 2, 140, .8)
