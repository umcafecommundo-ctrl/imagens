"""anima.futebol — 12/12/2026 10h — RAIO-X · EP. 17 (série só no registro interno; sem rótulo na tela).
Dia de Palmeiras x Mamelodi Sundowns, semi do Intercontinental (hoje, 14h, Jassim Bin Hamad, Doha, jogo único):
fato novo = empate tem prorrogação e pênaltis; árbitro jordaniano (Adham Makhadmeh); Piquerez dúvida, Arthur na ala esquerda;
quem vencer pega o PSG na final, quarta 16/12.
Fontes (ver fatos.txt): Terra/Gávea 12/12, Terra/Estadão 12/12, Gazeta Esportiva 11/12, Lance! 11/12, BNews 12/12,
Portal do Palestra 11/12, palmeiras.com.br.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'INTERCONTINENTAL  ·  SEMIFINAL'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Palmeiras passa pelo Sundowns hoje? Se empatar... tem prorrogação.",
    "E se o empate continuar, a vaga na final sai... nos pênaltis.",
    "É jogo único, às duas da tarde, com juiz da Jordânia e VAR do Catar.",
    "Piquerez é dúvida, e o Arthur deve seguir na ala esquerda.",
    "Quem passar pega o PSG na final... quarta-feira.",
]
CAPTXT = [
    "O Palmeiras passa pelo Sundowns hoje?|Se empatar... tem prorrogação.",
    "E se o empate continuar, a vaga|na final sai... nos pênaltis.",
    "É jogo único, às 14h, com juiz|da Jordânia e VAR do Catar.",
    "Piquerez é dúvida, e o Arthur deve|seguir na ala esquerda.",
    "Quem passar pega o PSG|na final... quarta-feira.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "PALMEIRAS PASSA?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Palmeiras', 4), (0, 'Sundowns', 4), (0, 'prorrogacao', 4), (1, 'empate', 4), (1, 'penaltis', 4),
         (2, 'unico', 4), (2, 'duas', 4), (2, 'Jordania', 4), (2, 'Catar', 4), (3, 'Piquerez', 4), (3, 'Arthur', 4), (3, 'esquerda', 4),
         (4, 'PSG', 4), (4, 'quarta-feira', 4)]


def SFX(s):
    s.thunk(0, 150, .8); s.thunk(s.W(0, 'empatar') - 3, 160, .8); s.thunk(s.W(0, 'prorrogacao') - 3, 180, 1.0)
    s.thunk(s.W(1, 'empate') - 3, 160, .8); s.chute(s.W(1, 'penaltis') - 3); s.rede(s.W(1, 'penaltis') + 7)
    s.rugido(s.W(1, 'penaltis') + 10); s.ting(s.W(1, 'penaltis'), .3)
    s.apito(s.W(2, 'unico') - 3); s.thunk(s.W(2, 'duas') - 3, 170, .9); s.thunk(s.W(2, 'Jordania') - 3, 180, 1.0); s.thunk(s.W(2, 'Catar') - 3, 160, .8)
    s.thunk(s.W(3, 'Piquerez') - 3, 170, .9); s.thunk(s.W(3, 'Arthur') - 3, 160, .8)
    s.thunk(s.W(4, 'PSG') - 3, 180, 1.0); s.thunk(s.W(4, 'quarta-feira') - 3, 170, .9)
