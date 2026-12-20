"""anima.futebol — 20/12/2026 15h50 — FIM DE JOGO · EP. 20 (série só no registro interno; sem rótulo na tela).
Premier League, 16ª rodada: Arsenal 3x2 Manchester United, Emirates.
Fontes (ver fatos.txt): Placar, ABC do ABC, nowarsenal, ESPN, VAVEL, SpaceMoney.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'PREMIER LEAGUE  ·  16ª RODADA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O líder fez três gols no lanterna... e levou dois de Bruno Fernandes.",
    "Gabriel deu o passe, Tzolis soltou a bomba... e Hincapié fez o segundo, de cabeça.",
    "Mas Gabriel derrubou Maguire... e Bruno Fernandes descontou de pênalti.",
    "No segundo tempo, Bruno Guimarães iniciou a jogada e Havertz fez o terceiro.",
    "Bruno Fernandes ainda fez de cabeça... três a dois.",
    "Arsenal com trinta e sete pontos, seis à frente do City. O United é o lanterna.",
]
CAPTXT = [
    "O líder fez 3 gols no lanterna...|e levou 2 de Bruno Fernandes.",
    "Gabriel deu o passe, Tzolis soltou a bomba...|e Hincapié fez o 2º, de cabeça.",
    "Mas Gabriel derrubou Maguire...|e Bruno Fernandes descontou de pênalti.",
    "No 2º tempo, Bruno Guimarães iniciou|a jogada e Havertz fez o 3º.",
    "Bruno Fernandes ainda fez de cabeça...|3 a 2.",
    "Arsenal com 37 pontos, 6 à frente do City.|O United é o lanterna.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "ARSENAL CAMPEÃO?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'lider', 4), (0, 'tres', 4), (0, 'lanterna', 4), (0, 'Fernandes', 4), (1, 'Gabriel', 4), (1, 'Tzolis', 4), (1, 'Hincapie', 4), (1, 'cabeca', 4),
         (2, 'Maguire', 4), (2, 'penalti', 4), (3, 'Guimaraes', 4), (3, 'Havertz', 4), (3, 'terceiro', 4), (4, 'cabeca', 4), (4, 'dois', 4),
         (5, 'sete', 4), (5, 'seis', 4), (5, 'City', 4), (5, 'lanterna', 4)]


def SFX(s):
    s.thunk(s.W(0, 'tres') - 3, 190, 1.0); s.thunk(s.W(0, 'dois') - 3, 170, .9)
    s.apito(s.W(1, 'Gabriel') - 3); s.chute(s.W(1, 'passe') - 3); s.chute(s.W(1, 'bomba') - 4); s.rede(s.W(1, 'bomba') + 6)
    s.thunk(s.W(1, 'Hincapie') - 3, 170, .9); s.rede(s.W(1, 'cabeca')); s.rugido(s.W(1, 'cabeca') + 2)
    s.thunk(s.W(2, 'derrubou') - 3, 170, .9); s.apito(s.W(2, 'Maguire') + 4); s.chute(s.W(2, 'penalti') - 6); s.rede(s.W(2, 'penalti')); s.thunk(s.W(2, 'penalti') - 1, 190, 1.0)
    s.thunk(s.W(3, 'Guimaraes') - 3, 170, .9); s.chute(s.W(3, 'Havertz') - 3); s.rede(s.W(3, 'terceiro')); s.rugido(s.W(3, 'terceiro') + 2)
    s.thunk(s.W(4, 'cabeca') - 3, 190, 1.0); s.rede(s.W(4, 'cabeca')); s.thunk(s.W(4, 'dois') - 3, 190, 1.0)
    s.apito(s.W(5, 'Arsenal') - 3, longo=True); s.thunk(s.W(5, 'sete') - 3, 190, 1.0); s.thunk(s.W(5, 'seis') - 3, 170, .9)
    s.thunk(s.W(5, 'lanterna') - 3, 190, 1.0); s.ting(s.W(5, 'lanterna') - 1, .3)
