"""anima.futebol — 29/11/2026 18h15 — FIM DE JOGO · EP. 8 — Coritiba 2 x 2 Flamengo (Brasileirão, 37ª rodada, Couto Pereira).
Fontes (conferidas em 29/11/2026, ver fatos.txt): CNN Brasil, UmDois Esportes, Jovem Pan, VAVEL, Lance!.
Josué abre; Pedro empata de pênalti no fim do 1º tempo e chega a 21 gols; Samuel Lino põe o Flamengo na frente no 2º tempo;
Tinga empata 2 minutos depois. Flamengo (já campeão) 81; Coritiba 46, 12º, na briga pela Sul-Americana.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRÃO  ·  37ª RODADA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O campeão Flamengo deixou a vitória escapar em Curitiba?",
    "O Coritiba saiu na frente com Josué, no primeiro tempo.",
    "Pedro empatou de pênalti... e chegou a vinte e um gols.",
    "No segundo tempo, Samuel Lino colocou o Flamengo na frente.",
    "Mas, dois minutos depois, Tinga empatou... dois a dois.",
    "O Coritiba chega a quarenta e seis e segue na briga pela Sul-Americana.",
]
CAPTXT = [
    "O campeão Flamengo deixou|a vitória escapar em Curitiba?",
    "O Coritiba saiu na frente|com Josué, no primeiro tempo.",
    "Pedro empatou de pênalti...|e chegou a 21 gols.",
    "No segundo tempo, Samuel Lino|colocou o Flamengo na frente.",
    "Mas, 2 minutos depois,|Tinga empatou... 2 a 2.",
    "O Coritiba chega a 46 e segue|na briga pela Sul-Americana.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "EMPATE JUSTO?"
CTA_PALAVRA = 'SIM ou NÃO'
TWIST = 4
FLASH = [1, 4]
CHECK = [(0, 'Flamengo', 4), (0, 'vitoria', 4), (0, 'Curitiba', 4), (1, 'Coritiba', 4), (1, 'Josue', 4), (1, 'primeiro', 4),
         (2, 'Pedro', 4), (2, 'penalti', 4), (2, 'um', 4), (3, 'segundo', 4), (3, 'Lino', 4), (3, 'frente', 4),
         (4, 'minutos', 4), (4, 'Tinga', 4), (4, 'dois', 4), (5, 'seis', 4), (5, 'briga', 4), (5, 'Sul-Americana', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'vitoria') - 3, 150, .7); s.thunk(s.W(0, 'Curitiba') - 3, 160, .8)
    ch = s.W(1, 'Josue') - 6
    s.chute(ch); s.rede(ch + 8); s.rugido(ch + 9, 1.6, .5); s.thunk(ch + 8, 170, .9)
    s.apito(s.W(2, 'Pedro') - 4)
    s.thunk(s.W(2, 'penalti') - 3, 170, .9); s.thunk(s.W(2, 'um') - 3, 170, 1.0)
    li = s.W(3, 'Lino') - 3
    s.apito(s.W(3, 'segundo') - 4); s.chute(li); s.rede(li + 8); s.thunk(li + 8, 170, .9); s.rugido(li + 9, 1.2, .4)
    s.thunk(s.W(4, 'Tinga') - 3, 160, .9); s.rede(s.W(4, 'Tinga') + 4); s.rugido(s.W(4, 'Tinga') + 5, 1.4, .5)
    s.thunk(s.W(4, 'dois', 1) - 3, 180, 1.0); s.ting(s.W(4, 'dois', 2), .3)
    s.apito(s.W(5, 'Coritiba') - 4, longo=True)
    s.thunk(s.W(5, 'seis') - 3, 170, .9); s.thunk(s.W(5, 'Sul-Americana') - 3, 160, .8)
