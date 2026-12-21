"""anima.futebol — 21/12/2026 12h — HISTÓRIA · EP. 8 (só registro interno; sem rótulo na tela).
Pelé "tesouro nacional": os clubes ricos da Europa, a Inter que rasgou o contrato e o bilhete do presidente.
Fontes (ver fatos.txt): ESPN, ESPN Deportes, IstoÉ/ANSA, inter.it, These Football Times, Sports History Weekly, NOS, Agência Brasil, Wikipedia.
Sem escudos/logos: clubes por plaquinhas e cores; personagens são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'FUTEBOL  ·  PELÉ 1961'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Os clubes mais ricos da Europa queriam o Pelé... e o presidente do Brasil não deixou.",
    "Mil novecentos e cinquenta e oito. Pelé é campeão do mundo... com dezessete anos.",
    "A Inter de Milão corre e fecha um contrato com ele.",
    "Só que a torcida do Santos se revolta...",
    "e o dono da Inter rasga... o contrato.",
    "Real Madrid e Juventus também tentaram.",
    "Segundo o próprio Pelé, o dono da Juventus ofereceu até... ações da Fiat.",
    "Em mil novecentos e sessenta e um, o presidente Jânio Quadros entra em campo.",
    "Num bilhete, ele reclama que os estrangeiros agora querem importar até... o Pelé.",
    "E o governo declara Pelé... tesouro nacional, pra ele não ser vendido.",
    "Só que Jânio ficou apenas sete meses no cargo... e renunciou.",
    "E mesmo assim, Pelé seguiu no Santos por mais... treze anos.",
    "Por quê? Ele mesmo contou: não queria sair, estava muito bem no Santos.",
    "Só em mil novecentos e setenta e cinco ele foi jogar fora... em Nova York.",
    "Clube europeu? O Rei nunca defendeu... nenhum.",
    "Pra você, Pelé brilharia na Europa?",
]
CAPTXT = [
    "Os clubes mais ricos da Europa queriam o Pelé...|e o presidente do Brasil não deixou.",
    "1958. Pelé é campeão do mundo...|com 17 anos.",
    "A Inter de Milão corre|e fecha um contrato com ele.",
    "Só que a torcida do Santos|se revolta...",
    "e o dono da Inter rasga...|o contrato.",
    "Real Madrid e Juventus|também tentaram.",
    "Segundo o próprio Pelé, o dono da Juventus|ofereceu até... ações da Fiat.",
    "Em 1961, o presidente Jânio Quadros|entra em campo.",
    "Num bilhete, ele reclama que os estrangeiros|agora querem importar até... o Pelé.",
    "E o governo declara Pelé... tesouro nacional,|pra ele não ser vendido.",
    "Só que Jânio ficou apenas 7 meses no cargo...|e renunciou.",
    "E mesmo assim, Pelé seguiu no Santos|por mais... 13 anos.",
    "Por quê? Ele mesmo contou: não queria sair,|estava muito bem no Santos.",
    "Só em 1975 ele foi jogar fora...|em Nova York.",
    "Clube europeu?|O Rei nunca defendeu... nenhum.",
    "Pra você, Pelé brilharia|na Europa?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "BRILHARIA?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [4, 9]
CHECK = [(0, 'deixou', 2), (1, 'anos', 4), (2, 'contrato', 4), (3, 'revolta', 4), (4, 'contrato', 4), (5, 'tentaram', 4), (6, 'Fiat', 2),
         (7, 'campo', 4), (8, 'Pele', 2), (9, 'vendido', 2), (10, 'renunciou', 4), (11, 'anos', 4), (12, 'Santos', 2), (13, 'York', 2),
         (14, 'nenhum', 2), (15, 'Europa', 2)]


def SFX(s):
    T = lambda c, w, v=.9, p=170, n=0: s.thunk(s.W(c, w, n) - 3, p, v)
    T(0, 'ricos', .9); T(0, 'Pele', .9, 180); T(0, 'presidente', .9); T(0, 'deixou', 1.0, 190)
    T(1, 'oito', 1.0, 180); s.rugido(s.W(1, 'campeao') - 2); T(1, 'dezessete', 1.0, 190)
    T(2, 'Inter', .9); T(2, 'contrato', 1.0, 180)
    T(3, 'torcida', .8, 160); T(3, 'revolta', 1.0, 190)
    T(4, 'dono', .8, 160); T(4, 'rasga', 1.0, 200)
    T(5, 'Real', .9); T(5, 'Juventus', .9, 180)
    T(6, 'dono', .8, 160); T(6, 'acoes', 1.0, 190)
    T(7, 'um', .9, 180); T(7, 'Janio', .9); s.apito(s.W(7, 'campo') - 3)
    T(8, 'bilhete', .9); T(8, 'importar', .9, 170); T(8, 'Pele', 1.0, 190)
    s.ting(s.W(9, 'tesouro') - 2, .35); T(9, 'tesouro', 1.0, 190); T(9, 'vendido', .9)
    T(10, 'sete', 1.0, 180); T(10, 'renunciou', 1.0, 190)
    T(11, 'Santos', .8, 160); T(11, 'treze', 1.0, 190)
    T(12, 'Por', .8, 160); s.ting(s.W(12, 'bem') - 2, .35)
    T(13, 'cinco', 1.0, 180); T(13, 'Nova', 1.0, 190)
    T(14, 'europeu', .8, 160); T(14, 'nenhum', 1.0, 200)
    T(15, 'brilharia', .9)
