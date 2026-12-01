"""anima.futebol — 01/12/2026 08h30 — BASTIDORES · EP. 10 — Inter sem Mercado e Bruno Gomes contra o Cruzeiro (38ª).
Fontes (ver fatos.txt): Jornal do Comércio, Rede 98, Diário Celeste, Zona Mista, Terra (Jogada10), matérias de 29 e 30/11/2026.
Mercado e Bruno Gomes suspensos pelo 3º amarelo; Maripán deve entrar na zaga; Alerrandro volta; Inter 17º com 41 precisa vencer.
Sem escudos/logos: times por plaquinhas e cores; jogadores, árbitro e técnico são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRÃO  ·  38ª RODADA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Inter se salva sem dois titulares? Olha os desfalques.",
    "Contra o Cruzeiro, no Mineirão, o Inter não terá o zagueiro Mercado.",
    "Nem o Bruno Gomes, peça-chave do time. Os dois levaram o terceiro amarelo.",
    "O Maripán deve entrar na zaga. E o Alerrandro volta de suspensão.",
    "O Inter é o décimo sétimo, com... quarenta e um pontos.",
    "E só tem uma saída na quarta à noite... vencer.",
]
CAPTXT = [
    "O Inter se salva sem 2 titulares?|Olha os desfalques.",
    "Contra o Cruzeiro, no Mineirão, o Inter|não terá o zagueiro Mercado.",
    "Nem o Bruno Gomes, peça-chave do time.|Os 2 levaram o 3º amarelo.",
    "O Maripán deve entrar na zaga.|E o Alerrandro volta de suspensão.",
    "O Inter é o 17º, com...|41 pontos.",
    "E só tem uma saída na quarta|à noite... vencer.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "INTER SE SALVA?"
CTA_PALAVRA = 'SIM ou NÃO'
TWIST = 5
FLASH = [2, 5]
CHECK = [(0, 'Inter', 4), (0, 'titulares', 4), (0, 'desfalques', 4), (1, 'Cruzeiro', 4), (1, 'Mineirao', 4), (1, 'Mercado', 4),
         (2, 'Bruno', 4), (2, 'chave', 4), (2, 'terceiro', 4), (2, 'amarelo', 4), (3, 'Maripan', 4), (3, 'zaga', 4),
         (3, 'Alerrandro', 4), (3, 'suspensao', 4), (4, 'setimo', 4), (4, 'um', 4), (4, 'pontos', 4), (5, 'saida', 4),
         (5, 'quarta', 4), (5, 'vencer', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'titulares') - 3, 160, .8); s.thunk(s.W(0, 'desfalques') - 3, 170, .9)
    s.apito(s.W(1, 'Cruzeiro') - 4); s.thunk(s.W(1, 'Mineirao') - 3, 150, .7); s.thunk(s.W(1, 'Mercado') - 3, 180, 1.0)
    s.thunk(s.W(2, 'Bruno') - 3, 170, .9); s.apito(s.W(2, 'terceiro') - 4); s.thunk(s.W(2, 'amarelo') - 3, 180, 1.0)
    s.thunk(s.W(3, 'Maripan') - 3, 160, .8); s.thunk(s.W(3, 'Alerrandro') - 3, 170, .9); s.ting(s.W(3, 'volta'), .25)
    s.thunk(s.W(4, 'setimo') - 3, 170, .9); s.thunk(s.W(4, 'um') - 3, 180, 1.0)
    s.thunk(s.W(5, 'quarta') - 3, 150, .7); s.thunk(s.W(5, 'vencer') - 3, 180, 1.0); s.ting(s.W(5, 'vencer'), .3)
