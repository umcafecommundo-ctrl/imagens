"""Formato FÁBULA: "O guarda-chuva da mãe" (30/11/2026, 11h). Roteiro do doc nº 4 ("5 Fábulas Emocionantes — Roteiros", do Luis).
Tema: quem cuida também precisa de cuidado (mãe). Moral: "Quem sempre segura o guarda-chuva pra você também se molha. Pergunta como ela está hoje."
CTA: "Manda pra sua mãe." Voz ElevenLabs Marcio (eleven_v3), montada com curiosidades/desenho/eleven.py.
Cenas: s0 CAPA close + rua no sol com 1 nuvem | s1 nuvenzinha só dela | s2 todo mundo com guarda-chuva, um abre pro outro |
s3 nota baixa, nuvem no Lipe | s4 a mãe chega com o guarda-chuva amarelo | s5 montagem briga / joelho / medo do escuro |
s6 sequinho | s7 câmera se afasta: mãe encharcada (triste) | s8 nuvem enorme: cansaço, preocupação, noites | s9 o dela sempre em cima dele |
s10 a mãe no sofá tremendo | s11 CLOSE Lipe "você tá chovendo?" | s12 CLOSE mãe "sereninho" | s13 fazia anos | s14 armário, ponta dos pés |
s15 Lipe segura o guarda-chuva (inspiradora) | s16 CLOSE "agora é minha vez" | s17 nuvem diminui | s18 raio de sol | s19 MORAL."""
from kit import *
import kit
from sombrio import *
from fabula import *
from fabula import _escuro, _nuvem

CHAVES = ['chuva', 'triste', 'nuvenzinha', 'sol', 'mal', 'guarda-chuva', 'precisar', 'nota', 'nuvem', 'gota', 'amarelo', 'sequinho',
          'encharcada', 'enorme', 'cansaco', 'preocupacao', 'dormir', 'ela', 'dele', 'tremendo', 'chovendo', 'sereninho', 'anos',
          'armario', 'pes', 'parou', 'vez', 'diminuir', 'percebeu', 'raio', 'molha', 'hoje']
instala_legenda_fab(CHAVES)
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, a chuva só cai em cima de quem está triste.",
    "Cada pessoa triste ganha uma nuvenzinha cinza, só dela. E o resto da rua continua no sol.",
    "Dá pra saber quem está mal só de olhar. Por isso, todo mundo aqui anda com um guarda-chuva. Não pra si. Pra quem precisar.",
    "Um dia, o Lipe tirou nota baixa na prova. Na mesma hora, uma nuvem apareceu em cima da cabeça dele.",
    "Mas antes da primeira gota, a mãe dele já estava lá, com um guarda-chuva amarelo.",
    "Foi sempre assim. Briga com o amigo? Guarda-chuva amarelo. Joelho ralado? Guarda-chuva amarelo. Medo do escuro? Guarda-chuva amarelo.",
    "O Lipe cresceu sequinho, sem tomar uma gota. E nunca reparou numa coisa.",
    "A mãe dele estava sempre encharcada.",
    "Em cima dela, tinha uma nuvem enorme, que chovia o tempo todo. Chuva de cansaço. De preocupação. De noites sem dormir.",
    "A mãe nunca tinha um guarda-chuva pra ela. Porque o dela estava sempre em cima dele.",
    "Uma tarde, o Lipe chegou da escola e encontrou a mãe sentada no sofá, molhada, tremendo de frio. Fingindo que estava tudo bem.",
    "Mãe, você tá chovendo?",
    "Imagina, filho. É só um sereninho.",
    "Mas o Lipe olhou bem. E percebeu que fazia anos que não era só um sereninho.",
    "Ele correu até o armário e pegou o guarda-chuva amarelo. Era grande demais pra ele. Ele teve que ficar na ponta dos pés.",
    "Com os braços tremendo, o Lipe segurou o guarda-chuva em cima da mãe. E a chuva parou de cair nela.",
    "Agora é minha vez, mãe.",
    "Pela primeira vez em muito tempo, a nuvem da mãe começou a diminuir. Não porque o problema acabou. Mas porque alguém finalmente percebeu.",
    "Naquela tarde, os dois ficaram juntinhos embaixo do mesmo guarda-chuva. E, pela janela, entrou um raio de sol.",
    "Quem sempre segura o guarda-chuva pra você também se molha. Pergunta como ela está hoje.",
]
FALA_TIKTOK = "Manda pra sua mãe."
CTA_TEXTO = "MANDA PRA SUA MÃE"
CTA_CARD = cta_card
ARROBA = ''
TWIST = 15
FLASH = []
CAPA = 36
CHECK = [(0, 'chuva', 4), (0, 'triste', 6), (1, 'nuvenzinha', 6), (1, 'sol', 6), (2, 'mal', 4), (2, 'guarda-chuva', 6), (2, 'precisar', 8),
         (3, 'prova', 6), (3, 'nuvem', 10), (4, 'gota', 4), (4, 'amarelo', 6), (5, 'briga', 8), (5, 'joelho', 8), (5, 'medo', 8),
         (6, 'sequinho', 4), (6, 'reparou', 6), (7, 'encharcada', 10), (8, 'enorme', 6), (8, 'cansaco', 4), (8, 'preocupacao', 4),
         (8, 'dormir', 4), (9, 'ela', 4), (9, 'dele', 6), (10, 'sofa', 4), (10, 'tremendo', 4), (10, 'bem', 4), (11, 'chovendo', 2),
         (12, 'sereninho', 2), (13, 'anos', 4), (14, 'armario', 6), (14, 'grande', 4), (14, 'pes', 4), (15, 'tremendo', 4), (15, 'parou', 8),
         (16, 'vez', 2), (17, 'diminuir', 8), (17, 'percebeu', 6), (18, 'guarda-chuva', 6), (18, 'sol', 10), (19, 'molha', 4), (19, 'hoje', 6)]

KID1 = dict(pele='#f0d0b0', cabelo='#c8902e', penteado='longo', roupa='#d65a8a', calca='#3b4f7a')
KID2 = dict(pele='#8a5a3c', cabelo='#141010', penteado='curto', roupa='#3aa0b0', calca='#5a3a30')
AMAR = '#f6c431'


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (7, 'triste'), (15, 'inspiradora')])


def SFX(s):
    s.patter(s.W(0, 'chuva'), s.W(0, 'triste') + 25, 9, .05)
    s.ting(s.W(1, 'nuvenzinha'), .15)
    s.splash(s.W(2, 'precisar') - 2, .25)
    s.thunk(s.W(3, 'prova'), 150, .35)
    s.patter(s.W(3, 'nuvem'), s.cut(4) - 2, 8, .05)
    s.splash(s.W(4, 'amarelo') - 4, .3)
    for k in range(3): s.splash(s.W(5, 'amarelo', k) - 4, .25)
    s.ting(s.W(6, 'sequinho'), .15)
    s.patter(s.cut(7), s.cut(10), 10, .06)
    s.patter(s.cut(10), s.cut(15) + 20, 9, .05)
    s.thunk(s.W(14, 'armario'), 160, .3)
    s.splash(s.W(14, 'guarda-chuva') + 2, .3)
    s.splash(s.W(15, 'segurou') - 2, .35)
    s.ting(s.W(15, 'parou'), .2)
    s.trill(s.W(17, 'diminuir'), .6, .05)
    s.ting(s.W(18, 'sol'), .3)
    s.ting(s.W(19, 'hoje'), .2)


# ---------------------------------------------------------------- guarda-chuva, nuvem e chuva
@lru_cache(maxsize=64)
def _gc_img(L, w, cor, aberto):
    """guarda-chuva com a MÃO no centro da imagem e a ponta em (S/2, S/2 - L). aberto 0..1."""
    S = int(2 * (L + w * .7)); im = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    cx, hy = S / 2, S / 2; ty = hy - L
    col = hexc(cor); dk = mul(col, .8); ow = max(5, int(w / 70))
    d.line((cx, hy, cx, ty), fill=INK + (255,), width=ow * 3); d.line((cx, hy, cx, ty), fill=(90, 70, 60, 255), width=ow * 2 - 2)
    d.arc((cx - w * .09, hy - w * .02, cx + w * .09, hy + w * .14), 0, 180, fill=INK + (255,), width=ow * 3)      # cabo em J
    d.arc((cx - w * .09, hy - w * .02, cx + w * .09, hy + w * .14), 0, 180, fill=(140, 80, 40, 255), width=ow * 2 - 2)
    if aberto > .15:
        ww = w * aberto; hh = w * .34
        top = ty + w * .04; rim = top + hh
        pts = [(cx + ww / 2 * math.cos(a), rim - hh * math.sin(a)) for a in [math.pi * k / 24 for k in range(25)]]
        n = 6; bumps = []
        for k in range(n * 6 + 1):   # borda com ondinhas
            t = k / (n * 6); x = cx - ww / 2 + ww * t
            bumps.append((x, rim + hh * .12 * abs(math.sin(math.pi * t * n))))
        poly = pts + bumps[::-1][1:]
        d.polygon(poly, fill=col + (255,))
        for k in range(1, n):   # gomos
            x = cx - ww / 2 + ww * k / n
            d.line((cx, top, x, rim + hh * .02), fill=dk + (255,), width=ow)
        d.line(poly + [poly[0]], fill=INK + (255,), width=ow + 2, joint='curve')
        d.ellipse((cx - ow * 2, top - ow * 3, cx + ow * 2, top + ow), fill=INK + (255,))
    else:   # fechado: gomos enrolados no cabo
        d.polygon([(cx, ty), (cx + w * .07, ty + L * .55), (cx, ty + L * .62), (cx - w * .07, ty + L * .55)], fill=col + (255,), outline=INK + (255,))
        d.line([(cx, ty), (cx + w * .07, ty + L * .55), (cx, ty + L * .62), (cx - w * .07, ty + L * .55), (cx, ty)], fill=INK + (255,), width=ow)
    return im


def guarda_chuva(c, hx, hy, tx, ty, w=560, cor=AMAR, aberto=1.0, treme=0.0, f=0):
    """guarda-chuva com o cabo na mão (hx, hy) e a ponta em (tx, ty)."""
    if treme: tx += treme * 10 * math.sin(f * 1.9); ty += treme * 4 * math.sin(f * 2.7)
    L = max(80, int(math.hypot(tx - hx, ty - hy) // 10 * 10))
    im = _gc_img(L, int(w // 10 * 10), cor, round(aberto * 10) / 10)
    ang = math.degrees(math.atan2(-(tx - hx), -(ty - hy)))
    if abs(ang) > .3: im = im.rotate(ang, Image.BICUBIC)
    c.alpha_composite(im, (int(hx - im.width / 2), int(hy - im.height / 2)))
    # devolve onde fica a borda do pano (para a chuva parar nele)
    ux, uy = (tx - hx) / max(1, math.hypot(tx - hx, ty - hy)), (ty - hy) / max(1, math.hypot(tx - hx, ty - hy))
    return (tx - ux * w * .1, ty - uy * w * .1 + w * .05, w * aberto)


@lru_cache(maxsize=64)
def _nuvem_img(s, cor='#8d97a6'):
    W, H = int(580 * s) + 60, int(400 * s) + 60
    p = Pen(W, H); ox, oy = W / 2, H / 2 + 25 * s
    col = hexc(cor); dk = mul(col, .82)
    blobs = ((-150, 30, 95), (-60, -30, 120), (70, -40, 125), (160, 25, 95), (0, 45, 110))
    for dx, dy, r in blobs: p.dot(ox + dx * s, oy + dy * s, r * s + 7, INK)
    for dx, dy, r in blobs: p.dot(ox + dx * s, oy + dy * s, r * s, col)
    for dx, dy, r in blobs[:3]: p.dot(ox + dx * s - 20 * s, oy + dy * s - 25 * s, r * s * .45, mul(col, 1.12))
    return p.img.resize((W, H), Image.LANCZOS), ox, oy


def nuvem_cinza(c, cx, cy, s=1.0, f=0, cor='#8d97a6', bob=True):
    if s < .05: return
    im, ox, oy = _nuvem_img(round(s * 20) / 20, cor)
    yb = 10 * math.sin(f * .12) if bob else 0
    c.alpha_composite(im, (int(cx - ox), int(cy - oy + yb)))


def chuva(c, x0, x1, y0, y1, f, dens=1.0, seed=1, abrigo=None, cor=(120, 175, 235)):
    """gotas caindo entre x0..x1 de y0 até y1. abrigo = (cx, cy, w) de um guarda-chuva: as gotas param no pano."""
    if dens <= .02: return
    d = ImageDraw.Draw(c); rnd = random.Random(seed)
    n = int((x1 - x0) / 22 * dens) + 3
    H = y1 - y0
    for k in range(n):
        x = rnd.uniform(x0, x1); ph = (rnd.random() + f * rnd.uniform(.045, .06)) % 1
        y = y0 + H * ph; ln = rnd.uniform(34, 56)
        stop = y1
        if abrigo:
            ax, ay, aw = abrigo
            if abs(x - ax) < aw * .48: stop = ay - aw * .22 * math.cos(min(1.5, abs(x - ax) / (aw * .5) * 1.5)) + aw * .05
        if y > stop:
            if y - stop < 30 and rnd.random() < .5: d.ellipse((x - 9, stop - 6, x + 9, stop + 2), fill=cor + (200,))
            continue
        d.line((x, y - ln, x - 4, y), fill=cor + (230,), width=7)


def poca(c, x, y, w, f=0):
    d = ImageDraw.Draw(c)
    d.ellipse((x - w / 2, y - w * .09, x + w / 2, y + w * .09), fill=(130, 185, 235, 170), outline=(80, 120, 170, 200), width=4)
    r = (f * 3) % 60
    d.ellipse((x - r * 2, y - r * .35, x + r * 2, y + r * .35), outline=(230, 245, 255, int(200 * (1 - r / 60))), width=3)


def molhado(c, x, feet, h, f, seed=3, n=10):
    """gotinhas escorrendo no corpo de quem está encharcado."""
    d = ImageDraw.Draw(c); rnd = random.Random(seed)
    for k in range(n):
        sx = rnd.uniform(170, 430); sy = rnd.uniform(160, 760)
        y = feet + .025 * h - h + (sy + (f * 4 + k * 37) % 120) * h / 1000; xx = x + (sx - 300) * h / 1000
        r = h * .012
        d.polygon([(xx, y - r * 2), (xx + r, y), (xx, y + r), (xx - r, y)], fill=(160, 215, 250, 240))
        d.ellipse((xx - r, y - r * .8, xx + r, y + r * 1.1), fill=(160, 215, 250, 240), outline=INK + (255,), width=2)


def _SX(x, h, sx, flip=False): return x + (-1 if flip else 1) * (sx - 300) * h / 1000
def _SY(feet, h, sy): return feet + .025 * h - h + sy * h / 1000


def mao(x, feet, h, a, lado=1):
    """posição da mão de pessoa(...) com braço no ângulo a (lado 1 = braco_d, -1 = braco_e)."""
    sx = 300 + lado * 112 + lado * 18 + 200 * math.sin(a); sy = 500 + 200 * math.cos(a) + 18 * math.cos(a)
    return _SX(x, h, sx), _SY(feet, h, sy)


def prova(c, x, y, w=210, rot=-6):
    im = Image.new('RGBA', (w + 20, int(w * 1.3) + 20), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rectangle((10, 10, w + 10, w * 1.3 + 10), fill=(252, 250, 244, 255), outline=INK + (255,), width=6)
    for k in range(5): d.line((30, 40 + k * w * .2, w - 20, 40 + k * w * .2), fill=(150, 180, 220, 255), width=4)
    fnt = font(F_STAMP, int(w * .6)); d.text((w * .45, w * .45), '4', font=fnt, fill=(220, 50, 40))
    d.ellipse((w * .32, w * .45, w * 1.0, w * 1.15), outline=(220, 50, 40, 255), width=7)
    im = im.rotate(rot, Image.BICUBIC, expand=True)
    c.alpha_composite(im, (int(x - im.width / 2), int(y - im.height / 2)))


def curativo(c, x, feet, h):
    d = ImageDraw.Draw(c); kx, ky = _SX(x, h, 348), _SY(feet, h, 850); r = h * .03
    d.rounded_rectangle((kx - r * 1.6, ky - r * .7, kx + r * 1.6, ky + r * .7), int(r * .5), fill=(244, 206, 160, 255), outline=INK + (255,), width=3)


def raio_sol(c, x0, y0, s=1.0):
    if s <= .02: return
    g = Image.new('RGBA', c.size, (0, 0, 0, 0)); gd = ImageDraw.Draw(g)
    gd.polygon([(x0 - 120, y0), (x0 + 180, y0), (x0 - 200 + 900, 2208), (x0 - 900 + 200, 2208)], fill=(255, 226, 120, int(110 * s)))
    c.alpha_composite(g.filter(ImageFilter.GaussianBlur(30)))


# ---------------------------------------------------------------- composições
def mae_protege(c, x, feet, f, lx=None, lfeet=None, lcores=LIPE, lexpr='sorriso', mexpr='sorriso', nuvem_lipe=1.0, lgesto=None, mae_vis=True,
                mae_molhada=0.0, nuvem_mae=0.0, lkw=None):
    """mãe em pé em x segurando o guarda-chuva amarelo sobre o Lipe (à direita dela)."""
    lx = x + 450 if lx is None else lx; lfeet = feet + 20 if lfeet is None else lfeet
    a = 2.75
    hx, hy = mao(x, feet, ADU, a, 1)
    tx, ty = lx - 10, lfeet - 980
    if nuvem_mae > 0:
        nuvem_cinza(c, x - 40, feet - 1300, 1.25 * nuvem_mae, f)
    if mae_vis:
        pessoa(c, x, feet, ADU, f, MAE, seed=3, expr=mexpr, look=.75, braco_d=a)
        if mae_molhada: molhado(c, x, feet, ADU, f); poca(c, x, feet + 10, 380, f)
    pessoa(c, lx, lfeet, KID, f, lcores, seed=2, expr=lexpr, look=-.5, gesto=lgesto, **(lkw or {}))
    if nuvem_lipe > 0: nuvem_cinza(c, lx, lfeet - 1220, .75 * nuvem_lipe, f)
    ab = guarda_chuva(c, hx, hy, tx, ty, 560, AMAR, 1.0, f=f)
    if nuvem_lipe > 0: chuva(c, lx - 190, lx + 190, lfeet - 1150, lfeet, f, .8 * nuvem_lipe, 5, abrigo=ab)
    if nuvem_mae > 0: chuva(c, x - 330, x + 250, feet - 1200, feet + 10, f, 2.6 * nuvem_mae, 9, abrigo=ab)
    return ab


def pessoa_chuva(c, x, feet, h, f, cores, nuvem=1.0, seed=4, **kw):
    """alguém triste com a nuvenzinha só dele."""
    if nuvem > 0: nuvem_cinza(c, x, feet - h - 230, .55 * nuvem * h / 700 + .1, f + seed * 10)
    pessoa(c, x, feet, h, f, cores, seed=seed, **kw)
    if nuvem > 0:
        chuva(c, x - h * .25, x + h * .25, feet - h - 170, feet, f, .7 * nuvem, seed)
        poca(c, x, feet + 8, h * .4, f)


# ---------------------------------------------------------------- cenas
def s0(f):
    if f < CAPA:
        c = rua_fab(0, 0, 'dia')
        nuvem_cinza(c, 1104, 700, 1.4, f)
        c = close_fab(c, f, 1104, 1200, expr='preocupado', look=0, s=V(.9, .95), dx=V(0, 480), lagrima=.35, **LIPE)
        chuva(c, V(200, 900), V(1050, 1900), 0, kit.BH, f, 1.6, 2)
        return c, cam_close(f, 1.04, 1.0), 'vivo'
    g = f - CAPA
    tr = wt(0, 'triste') - 3
    c = rua_fab(f, scroll=g * 6, luz='dia')
    pessoa(c, 600, 1790, ADU, f, GENTE[1], seed=5, walk=1, expr='sorriso', look=.75)
    pessoa_chuva(c, 1250, 1800, ADU, f, GENTE[3], nuvem=smooth(ramp(f, tr - 30, tr + 6)), seed=6, expr='preocupado', look=0)
    pessoa(c, 1850, 1790, KID, f, KID1, seed=7, walk=1, expr='sorriso', look=-.75)
    k = smooth(ramp(f, tr - 20, tr + 20))
    return c, cam(lerp(V(900, 1104), V(1250, 1200), k), lerp(V(1300, 1200), V(1100, 1050), k), lerp(1.15, 1.45, k) * (1 + .0006 * g), lerp(1.0, 1.25, k)), 'vivo'


def s1(f):
    nz, so = wt(1, 'nuvenzinha') - 3, wt(1, 'resto') - 3
    c = rua_fab(f, scroll=f * 3, luz='dia')
    if f < so:
        pessoa_chuva(c, 1104, 1800, ADU, f, GENTE[0], nuvem=back(ramp(f, nz, nz + 12)), seed=8, expr='preocupado' if f >= nz else 'neutro', look=0, gesto='ombros' if f >= nz + 10 else None)
        return c, cam(1104, V(1150, 1100), zf(1.5, f), zf(1.3, f)), 'vivo'
    g = f - so
    for i, (x, cr_) in enumerate(((350, GENTE[1]), (750, KID1), (1500, GENTE[4]), (1900, GENTE[2]))):
        pessoa(c, x, 1790, KID if cr_ is KID1 else ADU, f, cr_, seed=9 + i, expr='sorriso', look=.5 if i < 2 else -.5, gesto='acena' if i == 2 else None, walk=1 if i % 2 else 0)
    pessoa_chuva(c, 1104, 1800, ADU, f, GENTE[0], seed=8, expr='preocupado', look=0)
    k = smooth(ramp(g, 0, 30))
    return c, cam(1104, lerp(V(1150, 1100), V(1250, 1200), k), lerp(1.5, 1.0, k) * (1 + .0008 * g), lerp(1.3, 1.0, k) * (1 + .0006 * g)), 'vivo'


def s2(f):
    ma, gc, pr = wt(2, 'mal') - 3, wt(2, 'guarda-chuva') - 3, wt(2, 'pra', 1) - 3
    c = rua_fab(f, scroll=f * 2, luz='dia')
    if f < gc:
        pessoa_chuva(c, 700, 1800, ADU, f, GENTE[3], seed=6, expr='preocupado', look=.5)
        pessoa_chuva(c, 1550, 1790, KID, f, KID2, seed=11, expr='preocupado', look=-.5)
        return c, cam(lerp(V(800, 1104), V(1300, 1104), smooth(ramp(f, 0, gc))), V(1250, 1150), zf(1.25, f), zf(1.05, f)), 'vivo'
    # todo mundo com guarda-chuva fechado na mão; um abre pra quem precisa
    g = f - gc
    cores_gc = ('#e0473a', '#4d79b3', '#5aa36f')
    for i, (x, cr_) in enumerate(((420, GENTE[1]), (1800, GENTE[4]))):
        pessoa(c, x, 1790, ADU, f, cr_, seed=12 + i, expr='sorriso', look=.5 if i == 0 else -.5, braco_d=.5)
        hx, hy = mao(x, 1790, ADU, .5, 1)
        guarda_chuva(c, hx, hy, hx + 40, hy - 520, 300, cores_gc[i], 0.0)
    pessoa_chuva(c, 1150, 1800, KID, f, KID2, seed=11, expr='sorriso' if f >= pr + 20 else 'preocupado', look=-.5, nuvem=1.0 if f < pr else 1.0)
    # o adulto do lado abre o guarda-chuva sobre a criança
    a = lerp(.5, 2.6, smooth(ramp(f, pr - 6, pr + 8)))
    pessoa(c, 820, 1790, ADU, f, GENTE[2], seed=14, expr='sorriso', look=.75, braco_d=round(a * 10) / 10)
    hx, hy = mao(820, 1790, ADU, a, 1)
    ab_ = smooth(ramp(f, pr - 2, pr + 8))
    tx, ty = lerp(hx + 40, 1150, ab_), lerp(hy - 520, 1790 - 960, ab_)
    if ab_ > 0:
        guarda_chuva(c, hx, hy, tx, ty, 520, cores_gc[2], max(.0, ab_))
    else:
        guarda_chuva(c, hx, hy, hx + 40, hy - 520, 300, cores_gc[2], 0.0)
    k = smooth(ramp(f, pr - 10, pr + 20))
    return c, cam(lerp(1104, 1050, k), lerp(V(1250, 1150), V(1200, 1150), k), lerp(1.15, 1.6, k) * (1 + .0008 * g), lerp(1.0, 1.3, k)), 'vivo'


def escola_frente(luz='dia'):
    c = rua_base(luz).copy(); p = Pen(SW, SH)
    p.shape([(160, 500), (2050, 500), (2050, 1460), (160, 1460)], hexc('#f2c6a0'), hexc('#d9a882'), 8, 18)
    p.shape([(120, 510), (1104, 260), (2090, 510)], hexc('#c0453a'), hexc('#9a3328'), 8, 14)
    for r in range(2):
        for k in range(5):
            x = 260 + k * 360; y = 620 + r * 330
            if 900 < x + 85 < 1300: continue
            p.shape([(x, y), (x + 200, y), (x + 200, y + 200), (x, y + 200)], hexc('#fbf7ee'), None, 7, 0)
            p.poly([(x + 16, y + 16), (x + 184, y + 16), (x + 184, y + 184), (x + 16, y + 184)], hexc('#bfe3f5'))
    p.shape([(950, 1060), (1260, 1060), (1260, 1460), (950, 1460)], hexc('#5aa36f'), hexc('#3f8a52'), 8, 0)
    p.shape([(850, 900), (1360, 900), (1360, 1000), (850, 1000)], hexc('#4d79b3'), None, 7, 0)
    c.alpha_composite(p.img.resize((SW, SH), Image.LANCZOS))
    d = ImageDraw.Draw(c); fnt = font(F_STAMP, 76); t = 'ESCOLA'; tw = d.textlength(t, font=fnt)
    d.text((1105 - tw / 2, 905), t, font=fnt, fill=(255, 246, 226))
    return c


_ESC = {}


def s3(f):
    pv, nu = wt(3, 'prova') - 3, wt(3, 'nuvem') - 4
    if 'd' not in _ESC: _ESC['d'] = escola_frente('dia')
    c = _ESC['d'].copy()
    pessoa(c, 1104, 1790, KID, f, LIPE, seed=2, expr='preocupado' if f >= pv else 'neutro', look=0, gesto='segura')
    prova(c, _SX(1104, KID, 300), _SY(1790, KID, 640), 200)
    s_ = back(ramp(f, nu, nu + 12))
    nuvem_cinza(c, 1104, 1790 - KID - 260, .8 * s_, f)
    chuva(c, 1104 - 200, 1104 + 200, 1790 - KID - 200, 1790, f - nu, 1.0 * ramp(f, nu + 8, nu + 14), 3)
    k = smooth(ramp(f, pv - 6, pv + 14)); k2 = smooth(ramp(f, nu - 4, nu + 14))
    z = lerp(lerp(1.2, 2.2, k), 1.5, k2)
    return c, cam(1104, lerp(lerp(V(1250, 1200), 1400, k), V(1250, 1150), k2), z * (1 + .001 * f), lerp(lerp(1.0, 1.8, k), 1.3, k2)), 'vivo'


def s4(f):
    go, am = wt(4, 'gota') - 3, wt(4, 'amarelo') - 6
    c = _ESC['d'].copy() if 'd' in _ESC else escola_frente('dia')
    xm = lerp(-200, 654, smooth(ramp(f, 0, go + 4)))
    andando = f < go + 4
    lx, lf_ = 1104, 1790
    if f < am:
        nuvem_cinza(c, lx, lf_ - KID - 260, .8, f)
        pessoa(c, xm, 1770, ADU, f, MAE, seed=3, walk=1 if andando else 0, expr='curioso', look=.75, braco_d=.5)
        hx, hy = mao(xm, 1770, ADU, .5, 1)
        guarda_chuva(c, hx, hy, hx + 40, hy - 520, 320, AMAR, 0.0)
        pessoa(c, lx, lf_, KID, f, LIPE, seed=2, expr='preocupado', look=-.5, gesto='segura')
        prova(c, _SX(lx, KID, 300), _SY(lf_, KID, 640), 200)
        # a primeira gota se formando
        if f >= go - 6:
            d = ImageDraw.Draw(c); gy = lf_ - KID - 150 + 6 * ((f - go) % 10)
            d.ellipse((lx + 10, gy, lx + 40, gy + 40), fill=(160, 215, 250, 255), outline=INK + (255,), width=4)
        return c, cam(lerp(V(750, 900), 1000, smooth(ramp(f, 0, am))), V(1250, 1150), zf(1.3, f), zf(1.05, f)), 'vivo'
    g = f - am
    mae_protege(c, 654, 1770, f, lx, lf_, lexpr='curioso' if g < 15 else 'sorriso', mexpr='sorriso', nuvem_lipe=1.0)
    k = smooth(ramp(g, 0, 20))
    return c, cam(lerp(1000, 950, k), lerp(V(1250, 1150), V(1150, 1050), k), lerp(1.3, 1.45, k) * (1 + .001 * g), lerp(1.05, 1.15, k)), 'vivo'


def s5(f):
    jo, me = wt(5, 'joelho') - 3, wt(5, 'medo') - 3
    br = wt(5, 'briga') - 3
    amars = [wt(5, 'amarelo', k) - 6 for k in range(3)]
    if f < jo:
        i = 0; g = f
        c = rua_fab(f, scroll=0, luz='dia')
        xk = lerp(1500, 2400, smooth(ramp(f, br + 10, jo)))
        pessoa(c, xk, 1790, KID, f, KID2, seed=11, walk=1, flip=True, expr='desconfiado', look=.75)
    elif f < me:
        i = 1; g = f - jo
        c = quintal_fab('dia').copy()
    else:
        i = 2; g = f - me
        c = quarto_fab('noite').copy()
    lc = LIPE_PIJAMA if i == 2 else LIPE
    on = f >= amars[i]
    lexpr = ['preocupado', 'preocupado', 'medo'][i] if not on else 'sorriso'
    if on:
        mae_protege(c, 760, 1780, f, 1210, 1800, lcores=lc, lexpr=lexpr, nuvem_lipe=1.0)
    else:
        pessoa(c, 1210, 1800, KID, f, lc, seed=2, expr=lexpr, look=[.75, 0, -.5][i])
        nuvem_cinza(c, 1210, 1800 - 1220, .75 * back(ramp(g, 0, 10)), f)
        chuva(c, 1210 - 190, 1210 + 190, 1800 - 1150, 1800, f, .8 * ramp(g, 6, 12), 5)
    if i == 1: curativo(c, 1210, 1800, KID)
    z = [1.35, 1.45, 1.4][i] * (1 + .002 * g)
    return c, cam(1150, V(1200, 1100), z, z * .82, [-1.5, 1.5, -1][i]), 'noite_fab' if i == 2 else 'vivo'


def s6(f):
    re_ = wt(6, 'reparou') - 3
    c = quintal_fab('dia').copy()
    mae_protege(c, 760, 1780, f, 1210, 1800, lexpr='sorriso', nuvem_lipe=0.0, lgesto='comemora' if f < re_ else None)
    bola(c, 1600, 1760, 70, f * .2)
    k = smooth(ramp(f, re_ - 10, re_ + 30))
    return c, cam(lerp(1210, 1220, k), lerp(V(1200, 1150), V(1250, 1250), k), lerp(1.5, 2.1, k) * (1 + .001 * f), lerp(1.2, 1.7, k)), 'vivo'


def s7(f):
    en = wt(7, 'encharcada') - 3
    c = quintal_fab('dia').copy()
    mae_protege(c, 760, 1780, f, 1210, 1800, lexpr='sorriso', mexpr='preocupado' if f >= en else 'sorriso', nuvem_lipe=0.0,
                mae_molhada=1.0, nuvem_mae=1.0)
    k = smooth(ramp(f, 0, en + 10))
    return c, cam(lerp(1210, 950, k), lerp(V(1250, 1250), V(1100, 1050), k), lerp(2.1, 1.05, k) * (1 + .0008 * f), lerp(1.7, 1.0, k) * (1 + .0006 * f), -1.5 * k), 'tarde'


def s8(f):
    c = jantar_fab('noite').copy()
    pessoa(c, 1104, 1300 + .28 * ADU, ADU, f, MAE, seed=3, expr='preocupado', look=0, sombra=False, gesto='maos_peito' if f > 40 else None)
    c.alpha_composite(mesa_frente())
    nuvem_cinza(c, 1104, 520, 1.7, f)
    chuva(c, 1104 - 420, 1104 + 420, 640, 1560, f, 1.8, 21)
    molhado(c, 1104, 1580, ADU, f, 5)
    t = smooth(ramp(f, 0, 60))
    return c, cam(1104, lerp(V(1050, 950), V(1150, 1050), t), lerp(1.6, 1.3, t) * (1 + .001 * f), lerp(1.4, 1.15, t) * (1 + .001 * f)), 'noite_fab'


def s9(f):
    de = wt(9, 'porque') - 3
    c = rua_fab(f, scroll=f * 5, luz='tarde')
    mae_protege(c, 760, 1780, f, 1210, 1800, lcores=LIPE, lexpr='sorriso', mexpr='preocupado', nuvem_lipe=.6, mae_molhada=1.0, nuvem_mae=1.0)
    k = smooth(ramp(f, de - 10, de + 25))
    return c, cam(lerp(760, 1150, k), lerp(V(1100, 1050), V(1050, 1000), k), lerp(1.5, 1.5, k) * (1 + .0012 * f), lerp(1.2, 1.25, k)), 'tarde'


def mae_sofa(c, f, expr='sorriso', look=0.0, treme=1.0, chove=1.0, nuvem=1.0, nx=1104, **kw):
    sx = 1104 + (6 * math.sin(f * 2.1) if treme else 0)
    if nuvem > 0: nuvem_cinza(c, nx, 300, 1.35 * nuvem, f)
    pessoa(c, sx, 1330 + .28 * ADU, ADU, f, MAE, seed=3, expr=expr, look=look, sombra=False, **kw)
    if chove: molhado(c, sx, 1330 + .28 * ADU, ADU, f, 7, int(10 * chove))
    c.alpha_composite(sofa_frente())


def s10(f):
    so, tr, fi = wt(10, 'sofa') - 3, wt(10, 'tremendo') - 3, wt(10, 'fingindo') - 3
    c = sala_fab('tarde').copy()
    mae_sofa(c, f, expr='preocupado' if f < fi else 'sorriso', look=.5 if f >= so else 0, treme=f >= tr, gesto='ombros' if f >= fi else 'maos_peito')
    chuva(c, 1104 - 380, 1104 + 380, 380, 1560, f, 1.4, 31)
    xl = lerp(2300, 1640, smooth(ramp(f, 0, so + 10)))
    pessoa(c, xl, 1800, KID, f, LIPE, seed=2, walk=1 if f < so + 10 else 0, expr='choque' if f >= tr + 6 else 'neutro', look=-.75)
    poca(c, 1104, 1640, 520, f)
    k = smooth(ramp(f, tr - 6, tr + 20))
    return c, cam(lerp(1300, 1200, k), lerp(V(1200, 1150), V(1100, 1050), k), lerp(1.25, 1.55, k) * (1 + .001 * f), lerp(1.05, 1.25, k)), 'tarde'


def s11(f):
    c = sala_fab('tarde').copy()
    mae_sofa(c, f, expr='sorriso', look=.5)
    chuva(c, 1104 - 380, 1104 + 380, 380, 1560, f, 1.4, 31)
    pessoa(c, 1640, 1800, KID, f, LIPE, seed=2, expr='preocupado', look=-.75)
    c = close_fab(c, f, 1640, 1300, expr='preocupado', look=V(-.5, -.5), s=V(.95, .95), dx=V(0, 380), boca=boca_fala(11, f), **LIPE)
    return c, cam_close(f, 1.12, 1.0), 'tarde'


def s12(f):
    c = sala_fab('tarde').copy()
    mae_sofa(c, f, expr='sorriso', look=0)
    c = close_fab(c, f, 1104, 1100, expr='sorriso', look=V(.25, .5), s=V(.95, .95), dx=V(0, -380), lagrima=(f / 40) % 1, boca=boca_fala(12, f), **MAE)
    chuva(c, V(150, 450), V(1100, 1500), 0, kit.BH, f, 1.0, 41)
    return c, cam_close(f, 1.1, 1.0), 'tarde'


def s13(f):
    an = wt(13, 'anos') - 3
    c = sala_fab('tarde').copy()
    mae_sofa(c, f, expr='sorriso' if f < an else 'preocupado', look=0, nuvem=1.0 + .25 * smooth(ramp(f, an, an + 30)))
    chuva(c, 1104 - 420, 1104 + 420, 380, 1560, f, 1.4 + .8 * ramp(f, an, an + 20), 31)
    pessoa(c, 1640, 1800, KID, f, LIPE, seed=2, expr='curioso' if f < an else 'preocupado', look=-.75)
    k = smooth(ramp(f, an - 10, an + 30))
    return c, cam(lerp(1500, 1104, k), lerp(V(1250, 1150), V(1000, 950), k), lerp(1.6, 1.5, k) * (1 + .0012 * f), lerp(1.3, 1.15, k)), 'tarde'


def s14(f):
    gc, gr, pe = wt(14, 'guarda-chuva') - 3, wt(14, 'grande') - 3, wt(14, 'pes') - 6
    c = jantar_fab('tarde').copy()
    d = ImageDraw.Draw(c)
    d.rectangle((150, 710, 550, 1550), fill=(40, 26, 20, 255))   # armário aberto
    for k, cor in enumerate(('#7a5ab0', '#4d79b3')):
        d.rectangle((190 + k * 150, 760, 300 + k * 150, 1100), fill=hexc(cor) + (255,), outline=INK + (255,), width=6)   # casacos
    x = lerp(1500, 640, smooth(ramp(f, 0, gc)))
    if f < gc:
        guarda_chuva(c, 440, 1500, 470, 980, 300, AMAR, 0.0)
        pessoa(c, x, 1800, KID, f, LIPE, seed=2, walk=1, expr='curioso', look=-.75)
        return c, cam(lerp(1300, 800, smooth(ramp(f, 0, gc))), V(1250, 1150), zf(1.35, f), zf(1.1, f)), 'tarde'
    g = f - gc
    tip = 30 * smooth(ramp(f, pe - 4, pe + 6))     # ponta dos pés
    a = lerp(.5, 2.7, smooth(ramp(g, 0, 14)))
    pessoa(c, 640, 1800 - tip, KID, f, LIPE, seed=2, expr='curioso' if f < gr else 'sorriso', look=.5, braco_d=round(a * 10) / 10, braco_e=-.4 if f >= pe else None)
    hx, hy = mao(640, 1800 - tip, KID, a, 1)
    ab_ = smooth(ramp(f, gr, gr + 12))
    guarda_chuva(c, hx, hy, hx + lerp(30, 40, ab_), hy - lerp(520, 640, ab_), lerp(300, 640, ab_), AMAR, ab_, treme=.6, f=f)
    k = smooth(ramp(f, pe - 10, pe + 20))
    return c, cam(lerp(800, 700, k), lerp(V(1150, 1050), V(1250, 1150), k), lerp(1.35, 1.6, k) * (1 + .001 * g), lerp(1.1, 1.3, k)), 'tarde'


def lipe_segura(c, f, cobre=1.0, treme=1.0, expr='sorriso', nuvem=1.0, chove=1.0, mae_expr='choque', **kw):
    """Lipe na ponta dos pés à direita do sofá segurando o guarda-chuva sobre a mãe."""
    mae_sofa(c, f, expr=mae_expr, look=.5, treme=False, chove=chove * .5, nuvem=nuvem, **kw)
    lx, lfe = 1500, 1780
    a = -2.55
    pessoa(c, lx, lfe, KID, f, LIPE, seed=2, expr=expr, look=-.75, braco_e=a, braco_d=-2.3)
    hx, hy = mao(lx, lfe, KID, a, -1)
    tx, ty = lerp(hx - 60, 1130, cobre), lerp(hy - 500, 430, cobre)
    ab = guarda_chuva(c, hx, hy, tx, ty, 700, AMAR, 1.0, treme=treme, f=f)
    if chove > 0: chuva(c, 1104 - 420, 1104 + 420, 380, 1560, f, 1.4 * chove, 31, abrigo=ab if cobre > .8 else None)
    return ab


def s15(f):
    se, pa = wt(15, 'segurou') - 3, wt(15, 'parou') - 3
    c = sala_fab('tarde').copy()
    lipe_segura(c, f, cobre=smooth(ramp(f, se - 20, se + 6)), treme=1.0, expr='preocupado' if f < pa else 'sorriso', mae_expr='choque' if f < pa + 10 else 'sorriso')
    k = smooth(ramp(f, pa - 6, pa + 30))
    return c, cam(lerp(1350, 1250, k), lerp(V(1300, 1200), V(1050, 1000), k), lerp(1.2, 1.4, k) * (1 + .001 * f), lerp(1.0, 1.1, k)), 'tarde'


def s16(f):
    c = sala_fab('tarde').copy()
    lipe_segura(c, f, treme=.5)
    c = close_fab(c, f, 1500, 1300, expr='sorriso', look=V(-.25, -.5), s=V(.95, .95), dx=V(0, 380), lagrima=.6 if f > 20 else 0, boca=boca_fala(16, f), **LIPE)
    return c, cam_close(f, 1.15, 1.0), 'tarde'


def s17(f):
    di, pe = wt(17, 'diminuir') - 6, wt(17, 'percebeu') - 3
    n = lerp(1.0, .35, smooth(ramp(f, di, pe + 10)))
    c = sala_fab('tarde').copy()
    lipe_segura(c, f, treme=.3, nuvem=n, chove=n, mae_expr='sorriso')
    k = smooth(ramp(f, 0, 90))
    return c, cam(lerp(1104, 1250, k), lerp(V(950, 900), V(1150, 1100), k), lerp(1.6, 1.25, k) * (1 + .0008 * f), lerp(1.3, 1.02, k)), 'tarde'


def s18(f):
    so = wt(18, 'sol') - 8
    c = sala_fab('tarde').copy()
    raio_sol(c, 540, 600, smooth(ramp(f, so - 10, so + 20)))
    mae_sofa(c, f, expr='sorriso', look=.5, treme=False, chove=0, nuvem=.35 * (1 - smooth(ramp(f, so - 10, so + 10))), braco_d=1.0)
    pessoa(c, 1400, 1800, KID, f, LIPE, seed=2, expr='sorriso', look=-.75, braco_e=-2.55)
    hx, hy = mao(1400, 1800, KID, -2.55, -1)
    guarda_chuva(c, hx, hy, 1200, 420, 760, AMAR, 1.0)
    for k in range(5):
        ph = (f * .03 + k / 5) % 1
        brilho(c, 500 + k * 120 + 200 * ph, 800 + 700 * ph, 30 * math.sin(ph * math.pi) * smooth(ramp(f, so, so + 15)))
    k = smooth(ramp(f, 0, 120))
    return c, cam(lerp(1300, 1104, k), V(1150, 1150), lerp(1.5, 1.2, k) * (1 + .0008 * f), lerp(1.2, 1.0, k)), 'tarde'


def s19(f):
    c = sala_fab('tarde').copy()
    raio_sol(c, 540, 600, 1.0)
    mae_sofa(c, f, expr='sorriso', look=.5, treme=False, chove=0, nuvem=0, braco_d=1.0)
    pessoa(c, 1400, 1800, KID, f, LIPE, seed=2, expr='sorriso', look=-.75, braco_e=-2.55)
    hx, hy = mao(1400, 1800, KID, -2.55, -1)
    guarda_chuva(c, hx, hy, 1200, 420, 760, AMAR, 1.0)
    return c, cam(1150, V(1250, 1150), zf(1.25, f, .0006), zf(1.0, f, .0006)), 'tarde'


SCENES = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19]


def OVERLAY(im, si, lf):
    im = im.convert('RGBA'); f = lf
    if si == 0 and f < CAPA:
        if HOR: capa_txt(im, ['NESTA CIDADE, A *CHUVA*', 'SÓ CAI EM CIMA DE', 'QUEM ESTÁ *TRISTE*'], size=104, y=200)
        else: capa_txt(im, ['NESTA CIDADE, A *CHUVA*', 'SÓ CAI EM QUEM', 'ESTÁ *TRISTE*'], size=96)
    elif si == 3:
        nu = wt(3, 'nuvem') - 4
        if f >= wt(3, 'nota') - 3 and f < nu: selo_txt(im, 'NOTA 4', V(540, 960), V(300, 140), ramp(f, wt(3, 'nota') - 3, wt(3, 'nota') + 4), V(76, 72))
    elif si == 5:
        ks = [wt(5, w) - 3 for w in ('briga', 'joelho', 'medo')]; tx = ['BRIGA COM O AMIGO', 'JOELHO RALADO', 'MEDO DO ESCURO']
        i = 2 if f >= ks[2] else (1 if f >= ks[1] else (0 if f >= ks[0] else -1))
        if i >= 0: selo_txt(im, tx[i], V(540, 960), V(300, 140), ramp(f, ks[i], ks[i] + 6), V(64, 64), cor=(77, 121, 179))
    elif si == 8:
        ws = [('cansaco', 'CANSAÇO'), ('preocupacao', 'PREOCUPAÇÃO'), ('noites', 'NOITES SEM DORMIR')]
        cur = None
        for w, t in ws:
            if f >= wt(8, w) - 3: cur = (w, t)
        if cur: selo_txt(im, cur[1], V(540, 960), V(260, 120), ramp(f, wt(8, cur[0]) - 3, wt(8, cur[0]) + 4), V(68, 64), cor=(90, 100, 130))
    elif si == 13:
        an = wt(13, 'anos') - 3
        if f >= an: selo_txt(im, 'HÁ ANOS', V(540, 960), V(300, 130), ramp(f, an, an + 6), V(72, 68), cor=(90, 100, 130))
    elif si == 19:
        pe = wt(19, 'pergunta') - 3
        if HOR: moral_txt(im, ['QUEM SEMPRE SEGURA O GUARDA-CHUVA', 'PRA VOCÊ TAMBÉM SE *MOLHA*.'] + (['PERGUNTA COMO ELA', 'ESTÁ *HOJE*.'] if f >= pe else []), ramp(f, 0, 8))
        else: moral_txt(im, ['QUEM SEMPRE', 'SEGURA O', 'GUARDA-CHUVA', 'PRA VOCÊ TAMBÉM', 'SE *MOLHA*.'] + (['PERGUNTA COMO', 'ELA ESTÁ *HOJE*.'] if f >= pe else []), ramp(f, 0, 8))
    return im.convert('RGB')
