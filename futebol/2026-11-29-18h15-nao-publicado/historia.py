"""anima.futebol — 29/11/2026 18h15 — FIM DE JOGO · EP. 8 — Coritiba 2x2 Flamengo (Brasileirão, 37ª rodada), Couto Pereira.
Fontes (conferidas em 29/11/2026, ver fatos.txt): VAVEL, Lance!, O Tempo, Diário 24 Horas, futboltotal, Boca, Trivela, ESPN.
Josué abriu o placar (19'), Pedro empatou de pênalti no fim do 1º tempo, Flamengo passou na frente no 2º tempo, Tinga empatou: 2x2.
Flamengo já campeão (80 antes do jogo -> 81). Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRÃO  ·  37ª RODADA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Coritiba segurou o campeão? Olha esse jogo.",
    "Josué abriu o placar para o Coxa no Couto Pereira.",
    "No fim do primeiro tempo, Pedro empatou de pênalti.",
    "No segundo tempo, o Flamengo passou na frente.",
    "Mas Tinga empatou de novo... e ficou dois a dois.",
    "O campeão Flamengo chega a... oitenta e um pontos.",
]
CAPTXT = [
    "O Coritiba segurou o campeão?|Olha esse jogo.",
    "Josué abriu o placar para o Coxa|no Couto Pereira.",
    "No fim do primeiro tempo,|Pedro empatou de pênalti.",
    "No segundo tempo,|o Flamengo passou na frente.",
    "Mas Tinga empatou de novo...|e ficou 2 a 2.",
    "O campeão Flamengo|chega a... 81 pontos.",
]
FALA_TIKTOK = "Comenta Coxa ou Fla."
CTA_TEXTO = "QUEM FOI MELHOR?"
CTA_PALAVRA = 'COXA ou FLA'
TWIST = 4
FLASH = [1, 4]
CHECK = [(0, 'Coritiba', 4), (0, 'campeao', 4), (1, 'Josue', 4), (1, 'Coxa', 4), (1, 'Pereira', 4),
         (2, 'primeiro', 4), (2, 'Pedro', 4), (2, 'penalti', 4), (3, 'segundo', 4), (3, 'Flamengo', 4), (3, 'frente', 4),
         (4, 'Tinga', 4), (4, 'dois', 4), (5, 'Flamengo', 4), (5, 'oitenta', 4), (5, 'pontos', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'campeao') - 3, 160, .8)
    s.apito(s.W(1, 'Josue') - 10)
    s.chute(s.W(1, 'placar') - 3); s.rede(s.W(1, 'Coxa') - 2); s.rugido(s.W(1, 'Coxa'), 1.4, .45)
    s.apito(s.W(2, 'primeiro') - 3)
    s.chute(s.W(2, 'penalti') - 6); s.thunk(s.W(2, 'penalti') - 3, 170, .9)
    s.thunk(s.W(3, 'segundo') - 3, 140, .6); s.thunk(s.W(3, 'frente') - 3, 170, .9)
    s.thunk(s.W(4, 'Tinga') - 3, 160, .9); s.rugido(s.W(4, 'Tinga'), 1.2, .4); s.thunk(s.W(4, 'dois') - 3, 170, 1.0)
    s.apito(s.W(4, 'dois', 1) + 6, longo=True)
    s.thunk(s.W(5, 'oitenta') - 3, 170, .9); s.ting(s.W(5, 'pontos'), .3)
