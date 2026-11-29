"""TESTE Remotion (29/11/2026): fábula curta "O céu dos obrigados" no kit novo (cenas em cenas.jsx). Voz de teste: Antonio (edge-tts)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'curiosidades', 'desenho'))
from fabula import trilha

CHAVES = ['obrigado', 'estrela', 'estrelas', 'escuro', 'nenhuma', 'agradeceu', 'sorriu', 'inteiro', 'ilumina', 'pequeno']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+8%'; PITCH = '-2Hz'
LINES = [
    "Nesta cidade, toda vez que alguém diz obrigado, uma estrela pequenininha acende no céu.",
    "O Lipe adorava contar as estrelas da janela do quarto, antes de dormir.",
    "Mas uma noite, o céu estava escuro. Nenhuma estrela.",
    "No dia seguinte, ele agradeceu a mãe pelo café. O pai pela carona. E a vó pelo bolo.",
    "Na escola, agradeceu até o porteiro, que ficou sem jeito e sorriu.",
    "E naquela noite, o céu da cidade acendeu inteiro.",
    "Um obrigado parece pequeno. Mas ilumina mais do que você imagina.",
]
FALA_TIKTOK = "Manda pra quem você agradece."
CTA_TEXTO = "MANDA PRA QUEM VOCÊ AMA"
TWIST = 5
FLASH = []
CHECK = [(0, 'obrigado', 6), (0, 'estrela', 8), (3, 'mae', 6), (3, 'pai', 6), (3, 'vo', 8), (4, 'sorriu', 6), (5, 'inteiro', 8)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (2, 'triste'), (3, 'inspiradora')])


def SFX(s):
    s.ting(s.W(0, 'estrela'), .25)
    s.ting(s.W(1, 'estrelas'), .15)
    s.thunk(s.W(2, 'escuro') - 2, 90, .4)
    for w in ('mae', 'pai', 'vo'): s.ting(s.W(3, w) + 6, .22)
    s.ting(s.W(4, 'sorriu'), .25)
    s.trill(s.W(5, 'acendeu'), .8, .08); s.ting(s.W(5, 'inteiro'), .3)
