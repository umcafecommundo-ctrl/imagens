"""anima.futebol — 28/11/2026 21h30 — ESPECIAL TETRA (post extra pedido pelo Luis): o tetra da Libertadores e todos os títulos.
Estilo FÁBULA das Curiosidades (palco quadrado 2208, pessoas com gesto e boca falando, closes com lágrima, trilha gerada em
código) misturado com as cenas de futebol (estádio, telão, coletiva). Voz ElevenLabs Marcio (eleven_v3) só neste vídeo.
Fontes (ver fatos.txt): CNN Brasil, SBT News, Metrópoles, Bahia Notícias (final 1x0, Sosa no 2º tempo de primeira,
tetra 1999/2020/2021/2026, 2021 também no Centenário, empate com o Flamengo em 4); Portal do Palestra e Zap Livre Verdão
(27 Paulistas, 12 Brasileiros, 4 Copas do Brasil, Mercosul 1998, Recopa 2022, Supercopa 2023).
Personagens inventados (avô e neto palmeirenses). Sem escudos/logos/taça real: plaquinhas, cores e taça genérica."""
from kit import *
import kit
from sombrio import *
from fabula import *
from fabula import _piso, _base, _escuro
from futebol import *
from futebol2 import *
from futebol3 import *
import futebol as _FUT

CHAVES = ['tetra', 'tetracampeao', 'paulistas', 'vinte', 'sete', 'doze', 'quatro', 'libertadores', 'noventa', 'nove', 'centenario',
          'sosa', 'rede', 'verde', 'quarta', 'mais', 'parabens', 'palmeiras', 'america', 'chorou', 'brasileiro', 'novo',
          'mercosul', 'recopa', 'supercopa', 'primeira', 'quinta', 'abel', 'lagrimas', 'zero']
instala_legenda_fab(CHAVES)
MUSICA = True            # trilha gerada em código (sem música de terceiros), como nas fábulas
MUSICA_NIVEL = .12
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+12%'   # só se a ElevenLabs falhar
ARROBA = ''
SELO = 'LIBERTADORES  ·  CAMPEÃO'
SELO_CORES = ((22, 92, 52), (255, 255, 255))

LINES = [
    "Hoje à noite, um avô palmeirense chorou abraçado com o neto.",
    "Na televisão, Montevidéu. Final da Libertadores. Palmeiras contra o Estudiantes.",
    "Antes do jogo, o avô contou uma história que começou muito antes do neto nascer.",
    "Ele cresceu ouvindo o pai falar dos Paulistas no rádio. Hoje, são vinte e sete.",
    "Depois, viu o Brasileiro chegar de novo, e de novo, e de novo... São doze.",
    "Quatro Copas do Brasil. E ainda a Mercosul, a Recopa e a Supercopa.",
    "Mas a América demorou. A primeira Libertadores só veio em noventa e nove.",
    "Com Abel Ferreira, vieram mais duas. Dois mil e vinte... e dois mil e vinte e um.",
    "E a de vinte e um foi no mesmo estádio de hoje... o Centenário.",
    "Hoje, no segundo tempo, a bola chegou pro Ramón Sosa.",
    "Ele bateu de primeira... e a rede balançou!",
    "Um a zero. O apito final tocou. E a rua inteira ficou verde.",
    "É a quarta Libertadores do Palmeiras. Nenhum clube brasileiro tem mais.",
    "O neto olhou pro avô e perguntou: vô, vai ter a quinta?",
    "O avô enxugou as lágrimas e respondeu: Parabéns, Palmeiras. Tetracampeão da América!",
]
FALA_TIKTOK = "Comenta tetra."
CTA_TEXTO = "PARABÉNS, VERDÃO!"
CTA_PALAVRA = 'TETRA'
CTA_CARD = _FUT.cta_card
TWIST = 10
FLASH = [10, 11]
CAPA = 36
CHECK = [(0, 'chorou', 4), (0, 'neto', 6), (1, 'Montevideu', 4), (1, 'Libertadores', 4), (1, 'Palmeiras', 4), (1, 'Estudiantes', 6),
         (2, 'historia', 4), (2, 'nascer', 4), (3, 'radio', 4), (3, 'Hoje', 4), (3, 'sete', 6), (4, 'Brasileiro', 4), (4, 'novo', 4),
         (4, 'novo', 4), (4, 'doze', 6), (5, 'Quatro', 8), (5, 'Mercosul', 6), (5, 'Recopa', 6), (5, 'Supercopa', 8),
         (6, 'demorou', 4), (6, 'primeira', 6), (6, 'nove', 8), (7, 'Abel', 6), (7, 'vinte', 4), (7, 'um', 6), (8, 'estadio', 4),
         (8, 'Centenario', 6), (9, 'segundo', 4), (9, 'Sosa', 6), (10, 'bateu', 4), (10, 'rede', 4), (10, 'balancou', 10),
         (11, 'zero', 4), (11, 'apito', 6), (11, 'verde', 8), (12, 'quarta', 6), (12, 'mais', 6), (13, 'vo', 4), (13, 'quinta', 4),
         (14, 'lagrimas', 4), (14, 'Parabens', 4), (14, 'Tetracampeao', 8)]

PAL, PAL_F = time_('PALMEIRAS')
EST, EST_F = time_('ESTUDIANTES')
VERDE, VERDE2 = '#1b6b3a', '#2f8f52'
AVO = dict(pele='#e9c3a0', cabelo='#e8e6e0', penteado='careca', roupa=VERDE, calca='#4a4a55', velho=True, oculos=True)
AVO_JOVEM = dict(pele='#e9c3a0', cabelo='#4a3a2c', penteado='curto', roupa=VERDE, calca='#3e4a6b', oculos=True, barba=True)
NETO = dict(pele='#e8bd96', cabelo='#3a2414', penteado='curto', roupa=VERDE2, calca='#3e6fb8')
BISA = dict(pele='#e4b48c', cabelo='#2e2420', penteado='curto', roupa='#f1ece0', calca='#5a4a3a', barba=True)
AVO_MENINO = dict(pele='#e9c3a0', cabelo='#4a3a2c', penteado='curto', roupa=VERDE, calca='#6a5a4a')
ABEL = dict(pele='#e4b48c', cabelo='#2a2420', penteado='curto', roupa='#1e2530', calca='#1e2530', barba=True)
TORCIDA = [dict(g, roupa=r) for g, r in zip(GENTE, (VERDE, '#ffffff', VERDE2, VERDE, '#ffffff'))]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'inspiradora'), (6, 'triste'), (9, 'inspiradora')])


# ---------------------------------------------------------------- ajudantes
def sepia(c, k=1.0):
    """lembrança antiga: tons de sépia (k 0..1)."""
    if k <= 0: return c
    a = np.asarray(c).astype(np.float32)
    l = a[..., :3] @ np.array([.299, .587, .114], np.float32)
    s = np.stack([l * 1.08 + 12, l * .94 + 4, l * .74], -1)
    a[..., :3] = a[..., :3] * (1 - k) + np.clip(s, 0, 255) * k
    return Image.fromarray(a.astype(np.uint8), 'RGBA')


def tv_luz(c, f, k=1.0):
    """luz azulada da televisão piscando na sala."""
    a = int((26 + 14 * abs(math.sin(f * .7)) * (f % 9 < 5)) * k)
    c.alpha_composite(Image.new('RGBA', c.size, (90, 150, 255, a)))


def put_trofeu(c, x, y, h, f, f0, rot=0):
    """taça genérica (não é a taça real de nenhum torneio), centrada em (x, y)."""
    if f < f0: return
    im = trofeu()
    if rot: im = im.rotate(rot, Image.BICUBIC, expand=True)
    paste_c(c, im, x, y, back(ramp(f, f0, f0 + 8)) * h / 700)


def estrela(c, x, y, r, s=1.0, cor=(255, 214, 64)):
    if s <= .02: return
    r *= s; pts = []
    for i in range(10):
        a = -math.pi / 2 + i * math.pi / 5; rr = r if i % 2 == 0 else r * .45
        pts.append((x + rr * math.cos(a), y + rr * math.sin(a)))
    d = ImageDraw.Draw(c); d.polygon(pts, fill=cor + (255,), outline=INK + (255,)); d.line(pts + [pts[0]], fill=INK + (255,), width=max(3, int(r * .09)))


def fogos(c, x, y, f, f0, r=220, cor=(255, 214, 64), n=16):
    """fogos de artifício: raios que abrem e somem."""
    age = f - f0
    if age < 0 or age > 34: return
    d = ImageDraw.Draw(c); t = easeOut(age / 20); al = int(255 * clamp(1 - (age - 14) / 20))
    for i in range(n):
        a = i * 2 * math.pi / n
        r0, r1 = r * t * .45, r * t
        d.line((x + r0 * math.cos(a), y + r0 * math.sin(a), x + r1 * math.cos(a), y + r1 * math.sin(a)), fill=cor + (al,), width=10)
        d.ellipse((x + r1 * math.cos(a) - 9, y + r1 * math.sin(a) - 9, x + r1 * math.cos(a) + 9, y + r1 * math.sin(a) + 9), fill=(255, 255, 255, al))


def bandeira(c, x, y0, f, h=520, cor1=VERDE, cor2='#ffffff', seed=0):
    """bandeira lisa (sem escudo) em listras verde e branca, balançando no mastro."""
    d = ImageDraw.Draw(c)
    d.line((x, y0, x, y0 + h), fill=(110, 80, 50, 255), width=14)
    W_, H_ = 300, 190; pts_top = []; pts_bot = []
    for i in range(13):
        t = i / 12; xx = x + t * W_; wv = 22 * t * math.sin(f * .35 + t * 5 + seed)
        pts_top.append((xx, y0 + 10 + wv)); pts_bot.append((xx, y0 + 10 + H_ + wv))
    for k in range(3):   # 3 listras horizontais
        a = [(px, py + H_ * k / 3) for px, py in pts_top]; b = [(px, py + H_ * (k + 1) / 3) for px, py in pts_top]
        d.polygon(a + b[::-1], fill=hexc(cor1 if k != 1 else cor2) + (255,))
    d.line(pts_top + pts_bot[::-1] + [pts_top[0]], fill=INK + (255,), width=7)


def radio(c, x, y, f, w=420):
    """rádio antigo de madeira em cima da mesa (base em y)."""
    h = w * .62; d = ImageDraw.Draw(c); x0, y0 = x - w / 2, y - h
    d.rounded_rectangle((x0, y0, x0 + w, y), int(w * .14), fill=(150, 96, 54, 255), outline=INK + (255,), width=8)
    d.rounded_rectangle((x0 + w * .08, y0 + h * .14, x0 + w * .6, y - h * .14), int(w * .06), fill=(214, 190, 140, 255), outline=INK + (255,), width=6)
    for k in range(6): d.line((x0 + w * .12, y0 + h * (.24 + k * .1), x0 + w * .56, y0 + h * (.24 + k * .1)), fill=(150, 120, 80, 255), width=5)
    for k, yy in enumerate((.35, .68)):
        cx, cy, r = x0 + w * .8, y0 + h * yy, w * .07
        d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(90, 60, 34, 255), outline=INK + (255,), width=5)
        a = f * .05 + k; d.line((cx, cy, cx + r * math.cos(a), cy + r * math.sin(a)), fill=(240, 220, 160, 255), width=5)
    for k in range(3):   # ondas de som
        r = 60 + 40 * ((f * .06 + k / 3) % 1); al = int(200 * (1 - (f * .06 + k / 3) % 1))
        d.arc((x0 + w - r, y0 + h * .2 - r, x0 + w + r, y0 + h * .2 + r), -60, 10, fill=(255, 246, 200, al), width=8)


def sofa_avo_neto(c, f, expr_avo='sorriso', expr_neto='sorriso', look_avo=.5, look_neto=-.5, gesto_avo=None, gesto_neto=None,
                  boca_avo=0.0, boca_neto=0.0):
    """avô (x 900) e neto (x 1300) sentados no sofá da sala (assento y≈1330)."""
    pessoa(c, 900, 1330 + .28 * ADU, ADU, f, AVO, seed=3, expr=expr_avo, look=look_avo, gesto=gesto_avo, boca=boca_avo, sombra=False)
    pessoa(c, 1290, 1330 + .28 * KID, KID, f, NETO, seed=2, expr=expr_neto, look=look_neto, gesto=gesto_neto, boca=boca_neto, sombra=False)
    c.alpha_composite(sofa_frente())


def pal(c, x, y, h, f, seed, **kw):
    kw.setdefault('skin', 1); kw.setdefault('hs', 'curto'); kw.setdefault('hair', '#2a1a10')
    put_atleta(c, x, y, h, f, seed, cores=PAL, faixa=PAL_F, **kw)


def est(c, x, y, h, f, seed, **kw):
    kw.setdefault('skin', 0); kw.setdefault('hs', 'curto'); kw.setdefault('hair', '#3a2414')
    put_atleta(c, x, y, h, f, seed, cores=EST, faixa=EST_F, **kw)


def voo(c, f, k0, x0, y0, x1, y1, r0, r1, arco=120, dur=10):
    t = ramp(f, k0, k0 + dur)
    def pos(t):
        return lerp(x0, x1, t), lerp(y0, y1, t) - arco * math.sin(t * math.pi), lerp(r0, r1, t)
    if 0 < t < 1:
        rastro(c, [pos(max(0, t - k * .06))[:2] for k in range(6, 0, -1)], pos(t)[2], f)
    x, y, r = pos(t); put_bola(c, x, y, r, f)


def torcida_rua(c, f, x0=300, x1=1900, feet=1790, seed=0, pula=1.0):
    """torcedores de verde e branco comemorando na rua (pulando e acenando)."""
    n = 5
    for i in range(n):
        x = lerp(x0, x1, i / (n - 1)); y = feet - abs(math.sin(f * .3 + i * 1.3)) * 50 * pula + (i % 2) * 20
        pessoa(c, x, y, 900 - 60 * (i % 2), f, TORCIDA[(i + seed) % len(TORCIDA)], seed=30 + i, expr='sorriso',
               look=[-.5, .25, 0, -.25, .5][i], gesto='comemora' if i % 2 == 0 else 'acena', boca=.5 + .5 * abs(math.sin(f * .4 + i)))


@lru_cache(maxsize=1)
def trofeus_bg():
    """sala de troféus: parede verde-escura com faixas, 2 prateleiras de madeira (y 700 e 1100), piso."""
    c = Image.new('RGBA', (SW, SH), (0, 0, 0, 255))
    p = _base('#1f5c3a', '#1a5233')
    _piso(p, '#b98a58')
    for y in (700, 1100):
        p.shape([(360, y), (1850, y), (1850, y + 44), (360, y + 44)], hexc('#a8723f'), hexc('#7e5430'), 7, 8)
        for x in (420, 1790): p.shape([(x - 14, y + 44), (x + 14, y + 44), (x + 14, y + 110), (x - 14, y + 110)], hexc('#7e5430'), None, 5, 0)
    c.alpha_composite(p.img.resize((SW, SH), Image.LANCZOS))
    g = Image.new('RGBA', (SW, SH), (0, 0, 0, 0)); gd = ImageDraw.Draw(g)
    for x in (650, 1104, 1560):   # focos de luz
        gd.polygon([(x - 40, 160), (x + 40, 160), (x + 260, 1150), (x - 260, 1150)], fill=(255, 240, 180, 34))
    c.alpha_composite(g.filter(ImageFilter.GaussianBlur(20)))
    return c


@lru_cache(maxsize=4)
def tv_moldura(parede='#f6e1b8'):
    """parede da sala com o buraco da TV (x 70..1172, y 560..1560) para o palco de futebol (1242 de largura)."""
    im = Image.new('RGBA', (1242, 2208), hexc(parede) + (255,)); d = ImageDraw.Draw(im)
    d.rectangle((0, 1720, 1242, 2208), fill=(150, 106, 66, 255)); d.line((0, 1720, 1242, 1720), fill=INK + (255,), width=8)
    d.rounded_rectangle((30, 520, 1212, 1600), 40, fill=(26, 26, 32, 255), outline=INK + (255,), width=10)
    d.rectangle((560, 1600, 680, 1720), fill=(40, 40, 48, 255), outline=INK + (255,), width=6)
    m = Image.new('L', im.size, 255); ImageDraw.Draw(m).rounded_rectangle((70, 560, 1172, 1560), 18, fill=0)
    im.putalpha(m)
    return im


# ---------------------------------------------------------------- cenas
def s0(f):
    """capa: close do avô chorando de alegria; depois avô e neto abraçados no sofá, com a luz da TV."""
    if f < CAPA:
        c = sala_fab('noite').copy(); tv_luz(c, f)
        c = close_fab(c, f, 1104, 1200, expr='sorriso', look=0, s=.9, lagrima=(f / 30) % 1, **AVO)
        return c, cam_close(f, 1.04, 1.0), 'noite_fab'
    g = f - CAPA; ch = wt(0, 'chorou') - 3
    c = sala_fab('noite').copy()
    ab = f >= ch
    sofa_avo_neto(c, f, 'sorriso', 'sorriso', .5, -.5, 'abraco' if ab else 'comemora', 'abraco' if ab else 'comemora')
    for k in range(3): confete(c, 900 + k * 250, 900, (f + k * 17) % 60, 0, 24, 300)
    tv_luz(c, f)
    k = smooth(ramp(f, ch - 6, ch + 20))
    return c, cam(lerp(1104, 1090, k), lerp(1080, 1010, k), lerp(1.22, 1.45, k) * (1 + .0012 * g)), 'noite_fab'


def s1(f):
    """a TV da sala mostrando a final: estádio à noite, Palmeiras x Estudiantes; a câmera entra na tela."""
    mo, li, pa, es = (wt(1, w) - 3 for w in ('Montevideu', 'Libertadores', 'Palmeiras', 'Estudiantes'))
    j = estadio2('dusk').copy()
    pal(j, 430, 2040, 860, f, 5, num_='10', look=1, arms='punho' if f >= pa else 'cintura', expr='stern')
    est(j, 830, 2040, 860, f, 6, num_='5', flip=True, look=-1, arms='cintura', expr='stern' if f < es else 'smug')
    put_bola(j, 630, 2040 - raio_bola(860), raio_bola(860), 0)
    for k in range(2): fogos(j, 300 + k * 650, 520 + k * 60, (f + k * 20) % 50, 0, 160, ((255, 214, 64), (255, 255, 255))[k])
    tela = j.crop((0, 980, 1242, 2110)).resize((1102, 1000), Image.LANCZOS)
    c = Image.new('RGBA', (1242, 2208), (0, 0, 0, 255)); c.alpha_composite(tela, (70, 560))
    c.alpha_composite(tv_moldura())
    # um só texto por vez, na parte de cima da tela da TV
    if f < li - 2: num(c, 'MONTEVIDÉU', 621, 760, f, mo, 116, -3)
    elif f < pa - 2: num(c, 'FINAL', 621, 760, f, li, 150, 3)
    elif f < es - 2: put_placa(c, 'PALMEIRAS', PAL, 621, 760, f, pa, 96, -3)
    else: put_placa(c, 'x ESTUDIANTES', EST, 621, 760, f, es, 92, 3)
    z = lerp(1.0, 1.45, smooth(ramp(f, 0, li + 10))) * (1 + .1 * pulse(f, pa, 8))
    kk = kick(f, es, .6) if f >= es else 0
    return c, (621, lerp(1150, 1080, smooth(ramp(f, 0, li))) + kk * 10, z, kk), 'noite_fab'


def s2(f):
    """sala, antes do jogo: o avô conta a história (boca mexe), o neto ouve curioso; quadros antigos na parede."""
    hi = wt(2, 'historia') - 3; na = wt(2, 'nascer') - 3
    c = sala_fab('tarde').copy()
    d = ImageDraw.Draw(c)
    for k, (x, y) in enumerate(((1000, 520), (1380, 600))):   # fotos antigas nos quadros (em sépia)
        d.rectangle((x + 20, y + 20, x + (280 if k == 0 else 200), y + (210 if k == 0 else 150)), fill=(196, 170, 128, 255))
        put_trofeu(c, x + (150 if k == 0 else 110), y + (115 if k == 0 else 85), 150 if k == 0 else 110, f, 0)
    sofa_avo_neto(c, f, 'sorriso' if f < hi else 'neutro', 'curioso' if f >= hi else 'neutro', .5 if f < hi else -.25, -.75,
                  'ombros' if f >= hi else 'aponta', None, boca_avo=.5 * abs(math.sin(f * .5)) if f > 10 else 0)
    if f >= na: c = sepia(c, ramp(f, na, na + 20) * .8)
    t = smooth(ramp(f, 0, 70))
    return c, cam(lerp(1300, 1050, t), lerp(1000, 1060, t), lerp(1.6, 1.4, t) * (1 + .0012 * f)), 'tarde'


@lru_cache(maxsize=2)
def mesa_radio_frente():
    p = Pen(SW, SH)
    p.shape([(560, 1380), (1650, 1380), (1650, 1450), (560, 1450)], hexc('#a8723f'), hexc('#7e5430'), 8, 10)
    p.shape([(620, 1450), (1590, 1450), (1590, 1720), (620, 1720)], hexc('#8a5a32'), hexc('#6a4428'), 8, 12)
    return p.img.resize((SW, SH), Image.LANCZOS)


def s3(f):
    """lembrança em sépia: o pai do avô e o avô menino ouvindo o Paulista no rádio; 'hoje' volta a cor: 27 Paulistas."""
    ho = wt(3, 'Hoje') - 3; se = wt(3, 'sete') - 4
    c = jantar_fab('tarde').copy()
    ouvindo = f < ho
    pessoa(c, 880, 1330 + .28 * ADU, ADU, f, BISA, seed=8, expr='sorriso' if (f // 40) % 2 else 'curioso', look=.5, sombra=False,
           gesto='comemora' if 50 < f % 120 < 80 else 'maos_peito')
    pessoa(c, 1340, 1330 + .28 * KID, KID, f, AVO_MENINO, seed=9, expr='curioso' if f < 40 else 'sorriso', look=-.5, sombra=False,
           gesto='comemora' if 50 < f % 120 < 80 else None)
    c.alpha_composite(mesa_radio_frente())
    radio(c, 1104, 1385, f, 380)
    c = sepia(c, 1 - smooth(ramp(f, ho, ho + 12)))
    if f >= se: confete(c, 1104, 900, f, se, 60, 600)
    kk = kick(f, se, .8) if f >= se else 0
    t = smooth(ramp(f, 0, ho))
    z = lerp(1.25, 1.38, t) * (1 + .0012 * f) * (1 + .1 * pulse(f, se, 8))
    return c, cam(1104, lerp(1150, 1120, t) + kk * 10, z, z * .8, kk), ('tarde' if ouvindo else 'vivo')


BR_ANOS = ['1960', '1993', '2016']


def s4(f):
    """telão do estádio: o Brasileiro chegando de novo (anos que mudam a cada 'novo') e os 12 títulos; time comemora."""
    br = wt(4, 'Brasileiro') - 3; do = wt(4, 'doze') - 4
    nv = [wt(4, 'novo', k) - 3 for k in range(3)]
    c = telao('dusk').copy()
    pal(c, 380, 2080, 820, f, 3, arms='up' if f >= nv[0] else 'cintura', expr='grin', look=1, num_='9', skin=2, hair='#151010')
    pal(c, 900, 2080, 820, f, 8, arms='punho' if f >= nv[1] else 'cintura', expr='grin', look=-1, flip=True, num_='7')
    if f < nv[0] - 2: telao_txt(c, [('BRASILEIRO', 150)], f, br, y=760)
    elif f < do - 2:
        k = max(i for i in range(3) if f >= nv[i] - 2)
        telao_txt(c, [(BR_ANOS[k], 220)], f, nv[k], y=760)
    else: telao_txt(c, [('12 BRASILEIROS', 130)], f, do, y=780)
    if f >= do: confete(c, 621, 500, f, do, 80, 650)
    hit = max([x for x in nv + [do] if f >= x] or [0])
    z = lerp(1.15, 1.03, easeOut(ramp(f, 0, 30))) * (1 + .0012 * f) * (1 + .09 * pulse(f, hit, 6))
    kk = kick(f, hit, .7)
    return c, (621 - 20 * math.sin(f * .04), 1360 + kk * 8, z, kk), 'dusk'


COPAS = [(654, 950), (954, 950), (1254, 950), (1554, 950)]
OUTRAS = [(754, 550, 'Mercosul'), (1104, 550, 'Recopa'), (1454, 550, 'Supercopa')]


def s5(f):
    """sala de troféus: 4 Copas do Brasil na prateleira de baixo, Mercosul, Recopa e Supercopa na de cima."""
    qu = wt(5, 'Quatro') - 3
    c = trofeus_bg().copy()
    for i, (x, y) in enumerate(COPAS): put_trofeu(c, x, y, 300, f, qu + i * 4)
    tops = [wt(5, w) - 3 for _, _, w in OUTRAS]
    for (x, y, _), t0 in zip(OUTRAS, tops): put_trofeu(c, x, y, 300, f, t0)
    for (x, y), t0 in zip(COPAS + [(a, b) for a, b, _ in OUTRAS], [qu + i * 4 for i in range(4)] + tops):
        if t0 <= f < t0 + 30: brilho(c, x + 60, y - 100, 40 * math.sin(math.pi * (f - t0) / 30))
    pessoa(c, 860, 1980, 880, f, AVO, seed=3, expr='sorriso', look=.5, gesto='aponta' if f >= qu else 'maos_peito')
    pessoa(c, 1380, 1985, 640, f, NETO, seed=2, expr='choque' if qu + 10 <= f < qu + 40 else ('sorriso' if f >= qu + 40 else 'curioso'), look=-.5,
           gesto='comemora' if f >= tops[-1] else None)
    hit = max([x for x in [qu] + tops if f >= x] or [0])
    kk = kick(f, hit, .6)
    t = smooth(ramp(f, 0, 200))
    return c, cam(1104, lerp(1250, 1050, t) + kk * 8, 1.22 * (1 + .0008 * f) * (1 + .07 * pulse(f, hit, 6)), 1.0, kk), 'vivo'


def s6(f):
    """noite de 1999 (lembrança): rua quieta e o avô jovem com a bandeira enrolada; na 1ª Libertadores, a rua explode."""
    pr = wt(6, 'primeira') - 3; nv = wt(6, 'noventa') - 3
    festa = f >= pr
    c = rua_fab(f, scroll=f * (2 if not festa else 6), luz='noite')
    if festa:
        bandeira(c, 420, 900, f, 600, seed=1); bandeira(c, 1650, 960, f, 560, seed=2)
        torcida_rua(c, f, 320, 1880, 1790, seed=1)
        for k in range(4): fogos(c, 500 + k * 380, 380 + 90 * (k % 2), (f - pr + k * 11) % 40, 0, 220, ((255, 214, 64), (255, 255, 255), (120, 220, 140), (255, 214, 64))[k])
        pessoa(c, 1104, 1850 - abs(math.sin(f * .33)) * 70, 960, f, AVO_JOVEM, seed=4, expr='sorriso', look=0, gesto='comemora', boca=.75)
        if f >= nv: confete(c, 1104, 800, f, nv, 70, 700)
    else:
        pessoa(c, 1104, 1830, 960, f, AVO_JOVEM, seed=4, expr='preocupado', look=-.5 if f < 40 else .5, walk=.5)
    kk = kick(f, pr, .8) if festa else 0
    z = (1.45 if not festa else lerp(1.45, 1.25, easeOut(ramp(f, pr, pr + 12)))) * (1 + .0012 * f)
    return c, cam(1104, 1250 + kk * 10, z, z * .8, kk), 'tarde'


def s7(f):
    """coletiva: o técnico (boneco genérico + placa) e as duas taças de 2020 e 2021 na mesa."""
    ab = wt(7, 'Abel') - 3; du = wt(7, 'duas') - 3
    v1 = wt(7, 'vinte') - 3; v2 = wt(7, 'vinte', 1) - 3
    c = coletiva(PAL).copy()
    pessoa(c, 621, 1760 + .02 * 900, 900, f, ABEL, seed=11, expr='sorriso' if f >= du else 'neutro', look=0 if f < du else .5,
           gesto='comemora' if f >= v2 + 10 else ('acena' if f >= du else None), sombra=False)
    mesa_coletiva(c)
    put_trofeu(c, 330, 1450, 330, f, v1 - 2, -6); put_trofeu(c, 912, 1450, 330, f, v2 - 2, 6)
    if f < du - 2: put_placa(c, 'ABEL FERREIRA', PAL, 621, 820, f, ab, 92, -2)
    elif f < v1 - 2: num(c, '+2', 621, 820, f, du, 190, 3)
    elif f < v2 - 2: num(c, '2020', 621, 820, f, v1, 200, -3)
    else: num(c, '2021', 621, 820, f, v2, 200, 3)
    if f >= v2: confete(c, 621, 600, f, v2, 50, 500)
    hit = max([x for x in (ab, du, v1, v2) if f >= x] or [0])
    kk = kick(f, hit, .7)
    z = lerp(1.18, 1.05, easeOut(ramp(f, 0, 30))) * (1 + .0012 * f) * (1 + .08 * pulse(f, hit, 6))
    return c, (621 + 20 * math.sin(f * .05), 1340 + kk * 8, z, kk), 'day'


def s8(f):
    """estádio de dia, plano aberto: 2021 ali mesmo; o Centenário."""
    es = wt(8, 'estadio') - 3; ce = wt(8, 'Centenario') - 4
    c = estadio2('golden').copy()
    for k, x in enumerate((300, 621, 940)):
        pal(c, x, 2060, 760, f, 12 + k, arms='up' if f >= ce else 'hang', expr='grin' if f >= ce else 'neutral', look=[1, 0, -1][k],
            flip=k == 2, num_=['3', '8', '11'][k], skin=[1, 3, 2][k], run=((f * .08 + k * .3) % 1) if f < es else None)
    put_trofeu(c, 621, 1250, 420, f, 0)
    if f < ce - 2: num(c, '2021', 621, 820, f, 0, 200, -3)
    else: num(c, 'CENTENÁRIO', 621, 820, f, ce, 130, 3)
    if f >= ce: confete(c, 621, 600, f, ce, 60, 600)
    t = smooth(ramp(f, 0, ce + 20))
    kk = kick(f, ce, .7) if f >= ce else 0
    return c, (lerp(560, 680, t), lerp(1250, 1400, t) + kk * 8, lerp(1.0, 1.15, t) * (1 + .1 * pulse(f, ce, 8)), kk), 'golden'


SOSA_X = 640


def s9(f):
    """o lance: segundo tempo, a bola chega para o Sosa (Arias ajeita lá atrás)."""
    sg = wt(9, 'segundo') - 3; so = wt(9, 'Sosa') - 3
    c = estadio2('dusk').copy()
    put_gol2(c)
    put_goleiro(c, f, EST, EST_F, arms='hang', expr='nervous', skin=1)
    H = 860; rb = raio_bola(H)
    pal(c, 260, 1960, 700, f, 4, num_='11', arms='up' if f < so else 'point', expr='stern', look=1,
        tilt=-.4 * math.sin(math.pi * ramp(f, so - 24, so - 8)))
    est(c, 1000, 2000, 820, f, 9, num_='4', flip=True, look=-1, run=(f * .1) % 1, expr='nervous')
    sx = lerp(820, SOSA_X, easeOut(ramp(f, 0, so)))
    linhas_vel(c, sx, 2010, H, f, dir=1)
    pal(c, sx, 2010, H, f, 9, num_='7', flip=True, skin=3, hair='#151010', run=(f * .1) % 1, expr='stern', look=-1)
    if f < so - 24: put_bola(c, 260 + 60, 1960 - 700 - 40 - 20 * math.sin(f * .3), raio_bola(700), f)
    elif f < so: voo(c, f, so - 24, 320, 1220, sx - H * .13 - 30, 2010 - rb, raio_bola(700), rb, 260, 24)
    else: put_bola(c, sx - H * .13 - 30, 2010 - rb, rb, f)
    if f < so - 2: num(c, '2º TEMPO', 640, 860, f, sg, 150, -2)
    else: put_placa(c, 'RAMÓN SOSA', PAL, 640, 860, f, so, 100, 2)
    foco(c, sx, 1600, 520, .6 * ramp(f, so, so + 8))
    kk = kick(f, so, .6) if f >= so else 0
    return c, (lerp(560, 660, smooth(f / 90)), 1440 + kk * 10, 1.06 * (1 + .0015 * f) * (1 + .08 * pulse(f, so, 8)), kk), 'dusk'


def s10(f):
    """o chute de primeira, a bola voando até a rede que estufa, GOL!"""
    ba = wt(10, 'bateu') - 3; re = wt(10, 'rede') - 2
    c = estadio2('dusk').copy()
    dur = max(9, re - ba)
    gx, gy = put_gol2(c, estufa=ramp(f, re, re + 6))
    put_goleiro(c, f, EST, EST_F, arms='up' if f >= ba + 4 else 'hang', expr='shock' if f >= re else 'nervous', skin=1)
    H = 880; rb = raio_bola(H)
    pal(c, SOSA_X, 2010, H, f, 9, num_='7', flip=True, skin=3, hair='#151010', kick=pulse(f, ba - 3, 5),
        arms='up' if f >= re + 6 else 'hang', expr='grin' if f >= re + 4 else 'stern', look=-1)
    bx0, by0 = SOSA_X - H * .13 - 30, 2010 - rb
    if f < ba: put_bola(c, bx0, by0, rb, f)
    elif f < re + 30: voo(c, f, ba, bx0, by0, gx + 90, gy, rb, raio_bola(300), 90, dur)
    if f >= re:
        explosao(c, 640, 880, f, re, 230); num(c, 'GOL!', 640, 880, f, re, 200, -4)
        confete(c, 640, 700, f, re + 2, 70, 600)
    z = lerp(1.05, 1.25, smooth(ramp(f, 0, ba))) * (1 + .12 * pulse(f, re, 10))
    kk = kick(f, re, 1.1) if f >= re else 0
    cx = lerp(600, gx - 120, smooth(ramp(f, ba, re))) if f >= ba else 600
    return c, (cx, lerp(1500, 1380, smooth(ramp(f, ba, re))) + kk * 12, z, kk * 2), 'dusk'


def s11(f):
    """1 x 0 e apito final no telão; depois a rua inteira verde: torcida, bandeiras, fogos; avô e neto no meio."""
    ap = wt(11, 'apito') - 3; ru = wt(11, 'rua') - 3; ve = wt(11, 'verde') - 4
    if f < ru:
        c = telao('dusk').copy()
        pal(c, 420, 2080, 820, f, 3, arms='up' if f >= ap else 'punho', expr='grin', look=1, num_='7', skin=3, hair='#151010')
        pal(c, 860, 2080, 820, f, 8, arms='up' if f >= ap else 'cintura', expr='grin' if f >= ap else 'stern', look=-1, flip=True, num_='10')
        if f < ap - 2: telao_txt(c, [('1 x 0', 240)], f, 0, y=720)
        else: telao_txt(c, [('FIM DE JOGO', 150)], f, ap, y=760)
        kk = kick(f, ap, .8) if f >= ap else 0
        return c, (621, 1360 + kk * 8, 1.08 * (1 + .0015 * f) * (1 + .08 * pulse(f, ap, 8)), kk), 'dusk'
    g = f - ru
    c = rua_fab(f, scroll=f * 5, luz='noite')
    bandeira(c, 300, 880, f, 620, seed=3); bandeira(c, 1700, 920, f, 580, seed=4)
    for k in range(5): fogos(c, 360 + k * 360, 360 + 100 * (k % 2), (g + k * 9) % 38, 0, 240, ((255, 214, 64), (120, 220, 140), (255, 255, 255))[k % 3])
    torcida_rua(c, f, 300, 1900, 1780, seed=2)
    pessoa(c, 980, 1840 - abs(math.sin(f * .33)) * 50, ADU, f, AVO, seed=3, expr='sorriso', look=.5, gesto='comemora', boca=.75)
    pessoa(c, 1260, 1860 - abs(math.sin(f * .33 + 1)) * 70, KID, f, NETO, seed=2, expr='sorriso', look=-.5, gesto='comemora', boca=.75)
    if f >= ve: confete(c, 1104, 800, f, ve, 90, 800)
    kk = kick(f, ru, .8)
    z = lerp(1.6, 1.25, easeOut(ramp(g, 0, 16))) * (1 + .0012 * g)
    return c, cam(1104, 1300 + kk * 10, z, z * .8, kk), 'noite_fab'


def s12(f):
    """estádio dourado: o time ergue a taça genérica; 4 estrelas acendem; nenhum brasileiro tem mais."""
    qu = wt(12, 'quarta') - 3; ne = wt(12, 'Nenhum') - 3
    c = estadio2('golden').copy()
    for k in range(3): fogos(c, 250 + k * 370, 450 + 80 * (k % 2), (f + k * 13) % 40, 0, 200, ((255, 214, 64), (255, 255, 255), (120, 220, 140))[k])
    lift = smooth(ramp(f, 0, 30))
    put_trofeu(c, 621, lerp(1500, 1180, lift) + 10 * math.sin(f * .2), 460, f, 0)
    for k, x in enumerate((360, 621, 880)):
        pal(c, x, 2070 - abs(math.sin(f * .3 + k)) * 30, 820, f, 20 + k, arms='up', expr='grin', look=[1, 0, -1][k], flip=k == 2,
            num_=['5', '10', '7'][k], skin=[2, 1, 3][k], hair='#151010')
    for i in range(4):
        estrela(c, 621 + (i - 1.5) * 170, 880, 64, back(ramp(f, qu + i * 5, qu + i * 5 + 8)) if f >= qu + i * 5 else 0)
    if f >= ne: num(c, 'NINGUÉM TEM MAIS', 621, 760, f, ne, 80, -3)
    elif f >= qu + 22: num(c, 'TETRA', 621, 740, f, qu + 22, 170, 3)
    confete(c, 621, 500, f % 90, 0, 60, 600)
    hit = max([x for x in (qu, qu + 22, ne) if f >= x] or [0])
    kk = kick(f, hit, .8)
    return c, (621 + 20 * math.sin(f * .04), 1330 + kk * 8, 1.08 * (1 + .0012 * f) * (1 + .08 * pulse(f, hit, 6)), kk), 'golden'


def s13(f):
    """sala de noite: o neto olha para o avô; close no neto perguntando (boca mexe)."""
    vo = wt(13, 'vo') - 6
    c = sala_fab('noite').copy()
    sofa_avo_neto(c, f, 'sorriso', 'curioso', .5, -.75, 'maos_peito', 'ombros')
    tv_luz(c, f, .6)
    if f < vo:
        return c, cam(1150, 1080, lerp(1.4, 1.65, smooth(ramp(f, 0, vo))) * (1 + .001 * f)), 'noite_fab'
    c = close_fab(c, f, 1290, 1150, expr='curioso', look=-.5, s=.9, boca=boca_fala(13, f, 'vo', 'quinta'), **NETO)
    return c, cam_close(f, 1.15, 1.0, vo), 'noite_fab'


def s14(f):
    """close do avô com lágrimas respondendo; no 'tetracampeão', os dois comemoram no sofá com confete."""
    te = wt(14, 'Tetracampeao') - 3
    c = sala_fab('noite').copy()
    if f < te:
        tv_luz(c, f, .6)
        c = close_fab(c, f, 900, 1150, expr='sorriso' if f >= wt(14, 'Parabens') - 3 else 'preocupado', look=0, s=.9,
                      lagrima=(f / 30) % 1, boca=boca_fala(14, f, 'Parabens', 'America'), **AVO)
        return c, cam_close(f, 1.12, 1.0), 'noite_fab'
    g = f - te
    sofa_avo_neto(c, f, 'sorriso', 'sorriso', .25, -.25, 'comemora', 'comemora', boca_avo=boca_fala(14, f, 'Parabens', 'America'))
    for k in range(4): fogos(c, 520 + k * 380, 560, (g + k * 8) % 34, 0, 160, ((255, 214, 64), (120, 220, 140))[k % 2])
    confete(c, 1104, 700, g, 0, 100, 900)
    kk = kick(f, te, .8)
    return c, cam(1104, 1100 + kk * 10, lerp(1.7, 1.35, easeOut(ramp(g, 0, 14))) * (1 + .0012 * g), 1.1, kk), 'vivo'


SCENES = [s0, s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12, s13, s14]


def OVERLAY(im, si, lf):
    """textos das cenas de fábula (saída 1080x1920): no máximo 1 por vez."""
    im = im.convert('RGBA'); f = lf
    if si == 0 and f < CAPA:
        capa_txt(im, ['PALMEIRAS É', '*TETRA* DA AMÉRICA'], size=118, y=230)
        selo_txt(im, 'ESPECIAL', OW / 2, 560, 1.0, 60, cor=(22, 92, 52), rot=-3)
    elif si == 2:
        if f < 70: selo_txt(im, 'ANTES DO JOGO', OW / 2, 330, ramp(f, 0, 8), 64, cor=(22, 92, 52))
    elif si == 3:
        se = wt(3, 'sete') - 4
        if f < wt(3, 'Hoje') - 3: selo_txt(im, 'NO RÁDIO', OW / 2, 330, ramp(f, 10, 18), 64, cor=(140, 90, 40))
        elif f >= se: capa_txt(im, ['*27* PAULISTAS'], ramp(f, se, se + 8), size=130, y=300)
    elif si == 5:
        qu = wt(5, 'Quatro') - 3; tops = [wt(5, w) - 3 for _, _, w in OUTRAS]
        if f >= tops[0] - 2:
            k = max(i for i in range(3) if f >= tops[i] - 2)
            selo_txt(im, OUTRAS[k][2].upper(), OW / 2, 300, ramp(f, tops[k], tops[k] + 6), 76, cor=(22, 92, 52), rot=[-3, 3, -3][k])
        elif f >= qu: selo_txt(im, '4 COPAS DO BRASIL', OW / 2, 300, ramp(f, qu, qu + 6), 70, cor=(22, 92, 52))
    elif si == 6:
        nv = wt(6, 'noventa') - 3
        if f >= nv: capa_txt(im, ['*1999*'], ramp(f, nv, nv + 8), size=190, y=300)
        elif f < wt(6, 'primeira') - 3: selo_txt(im, 'A AMÉRICA DEMOROU', OW / 2, 330, ramp(f, 4, 12), 60, cor=(77, 121, 179))
    elif si == 11:
        if f >= wt(11, 'verde') - 4: capa_txt(im, ['A RUA FICOU', '*VERDE*'], ramp(f, wt(11, 'verde') - 4, wt(11, 'verde') + 4), size=120, y=280)
    elif si == 13:
        if f >= wt(13, 'vo') - 6: selo_txt(im, 'VAI TER A 5ª?', OW / 2, 330, ramp(f, wt(13, 'vo') - 6, wt(13, 'vo')), 74, cor=(22, 92, 52))
    elif si == 14:
        te = wt(14, 'Tetracampeao') - 3
        if f >= te: moral_txt(im, ['PARABÉNS,', '*PALMEIRAS*!', 'TETRA DA', '*AMÉRICA*'], ramp(f, te, te + 8))
    return im.convert('RGB')


def SFX(s):
    s.thunk(0, 150, .8)
    s.ting(s.W(0, 'chorou'), .2)
    s.apito(s.W(1, 'Montevideu') - 4)
    s.thunk(s.W(1, 'Libertadores') - 3, 140, .7); s.thunk(s.W(1, 'Palmeiras') - 3, 140, .6); s.thunk(s.W(1, 'Estudiantes') - 3, 140, .6)
    s.ting(s.W(2, 'nascer'), .15)
    s.thunk(s.W(3, 'sete') - 4, 160, .9); s.ting(s.W(3, 'sete'), .25)
    for k in range(3): s.thunk(s.W(4, 'novo', k) - 3, 140, .6)
    s.thunk(s.W(4, 'doze') - 4, 170, 1.0); s.rugido(s.W(4, 'doze') - 2, 1.4, .35)
    for k in range(4): s.ting(s.W(5, 'Quatro') - 3 + k * 4, .12)
    for w in ('Mercosul', 'Recopa', 'Supercopa'): s.thunk(s.W(5, w) - 3, 150, .7)
    s.thunk(s.W(6, 'primeira') - 3, 160, .9); s.rugido(s.W(6, 'primeira') - 2, 1.8, .45); s.thunk(s.W(6, 'noventa') - 3, 170, .9)
    s.thunk(s.W(7, 'Abel') - 3, 140, .7); s.thunk(s.W(7, 'vinte') - 3, 160, .8); s.thunk(s.W(7, 'vinte', 1) - 3, 160, .9)
    s.thunk(s.W(8, 'Centenario') - 4, 170, .9); s.ting(s.W(8, 'Centenario'), .2)
    s.apito(s.W(9, 'segundo') - 4); s.thunk(s.W(9, 'Sosa') - 3, 150, .8)
    ba = s.W(10, 'bateu') - 3; re = s.W(10, 'rede') - 2
    s.chute(ba); s.rede(re); s.rugido(re + 1, 2.4, .7); s.thunk(re, 180, 1.0)
    s.thunk(s.W(11, 'zero') - 3, 160, .8); s.apito(s.W(11, 'apito') - 4, longo=True)
    s.rugido(s.W(11, 'rua') - 3, 2.0, .55); s.thunk(s.W(11, 'verde') - 4, 170, .9)
    qu = s.W(12, 'quarta') - 3
    for i in range(4): s.ting(qu + i * 5, .2)
    s.thunk(qu + 22, 170, 1.0); s.thunk(s.W(12, 'Nenhum') - 3, 160, .9)
    s.ting(s.W(13, 'quinta'), .2)
    s.thunk(s.W(14, 'Tetracampeao') - 3, 180, 1.0); s.rugido(s.W(14, 'Tetracampeao') - 2, 2.0, .45); s.ting(s.W(14, 'America'), .35)
