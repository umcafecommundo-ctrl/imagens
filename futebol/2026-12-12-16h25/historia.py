"""anima.futebol — 12/12/2026 16h25 — FIM DE JOGO · EP. 17 (série só no registro interno; sem rótulo na tela).
Copa Intercontinental FIFA, semifinal: Palmeiras 0x0 Mamelodi Sundowns (120 min), Sundowns 5x4 nos pênaltis, Doha.
Fontes (ver fatos.txt): Revista Placar, Jovem Pan, TMC, Lance! (tempo real), VAVEL, Exame, gcmais.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'INTERCONTINENTAL  ·  SEMIFINAL'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Palmeiras caiu! O Sundowns venceu nos pênaltis... cinco a quatro.",
    "Logo no começo, Ramón Sosa marcou, mas o gol foi anulado por impedimento.",
    "Giay e Maurício ainda acertaram a trave. Zero a zero em cento e vinte minutos.",
    "Nos pênaltis, o goleiro Williams pegou Gustavo Gómez... e Felipe Anderson.",
    "Agora o Sundowns pega o PSG na final, quarta, às treze horas.",
]
CAPTXT = [
    "O Palmeiras caiu! O Sundowns venceu|nos pênaltis... 5 a 4.",
    "Logo no começo, Ramón Sosa marcou,|mas o gol foi anulado por impedimento.",
    "Giay e Maurício ainda acertaram a trave.|0 a 0 em 120 minutos.",
    "Nos pênaltis, o goleiro Williams pegou|Gustavo Gómez... e Felipe Anderson.",
    "Agora o Sundowns pega o PSG na final,|quarta, às 13h.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "MERECIA PASSAR?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Palmeiras', 4), (0, 'Sundowns', 4), (1, 'Sosa', 4), (1, 'impedimento', 4), (2, 'Giay', 4),
         (2, 'Mauricio', 4), (3, 'Williams', 4), (3, 'Gomez', 4), (3, 'Anderson', 4), (4, 'PSG', 4)]


def SFX(s):
    s.apito(2, longo=True); s.thunk(s.W(0, 'caiu') - 3, 170, .9); s.thunk(s.W(0, 'cinco') - 3, 180, 1.0)
    s.chute(s.W(1, 'Sosa') + 1); s.rede(s.W(1, 'marcou') + 2); s.apito(s.W(1, 'anulado') - 4)
    s.thunk(s.W(1, 'impedimento') - 3, 170, .9)
    s.thunk(s.W(2, 'Giay') - 3, 160, .8); s.thunk(s.W(2, 'Mauricio') - 3, 160, .8); s.thunk(s.W(2, 'Zero') - 3, 180, 1.0)
    s.chute(s.W(3, 'Gomez') - 2); s.thunk(s.W(3, 'Gomez') + 6, 170, .9)
    s.chute(s.W(3, 'Anderson') - 4); s.thunk(s.W(3, 'Anderson') + 4, 180, 1.0); s.ting(s.W(3, 'Anderson') + 8, .3)
    s.thunk(s.W(4, 'Sundowns') - 3, 170, .9); s.thunk(s.W(4, 'PSG') - 3, 180, 1.0)
