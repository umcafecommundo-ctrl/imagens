"""anima.futebol — 11/12/2026 13h — RAIO-X · EP. 16 (série só no registro interno, teste de 05/12 a 11/12).
Véspera de Palmeiras x Mamelodi Sundowns, semi do Intercontinental (sáb 12/12, 14h, Jassim Bin Hamad, Doha):
Piquerez (coxa direita) deve ficar fora de novo, Arthur segue na lateral; Abel mantém o time que bateu o Toluca;
Sundowns sem 3 lesionados (Nuno Santos, Bryan León, Tashreeq Matthews); campeão da África, bateu o Al Ahli 2x1; PSG na final.
Fontes (ver fatos.txt): ESPN 09/12, Portal do Palestra 10/12, Tribuna de Jundiaí 10/12, Bolavip 11/12, GP1 10/12.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'INTERCONTINENTAL  ·  SEMIFINAL'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Palmeiras passa pelo Sundowns amanhã?",
    "Primeiro, a baixa: Piquerez, com lesão na coxa, deve ficar fora de novo.",
    "Na lateral esquerda segue o Arthur, e Abel deve manter o time que bateu o Toluca.",
    "Mas o Sundowns também tem problema... três lesionados fora.",
    "Mesmo assim, é o campeão da África. Bateu o Al Ahli por dois a um.",
    "Amanhã, às duas da tarde, em Doha. Quem vencer pega o PSG.",
]
CAPTXT = [
    "O Palmeiras passa pelo|Sundowns amanhã?",
    "Primeiro, a baixa: Piquerez, com lesão|na coxa, deve ficar fora de novo.",
    "Na lateral esquerda segue o Arthur, e Abel|deve manter o time que bateu o Toluca.",
    "Mas o Sundowns também tem|problema... 3 lesionados fora.",
    "Mesmo assim, é o campeão da África.|Bateu o Al Ahli por 2 a 1.",
    "Amanhã, às 14h, em Doha.|Quem vencer pega o PSG.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "PALMEIRAS PASSA?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Palmeiras', 4), (0, 'Sundowns', 4), (1, 'Piquerez', 4), (1, 'fora', 4), (2, 'Arthur', 4), (2, 'Toluca', 4),
         (3, 'Sundowns', 4), (3, 'tres', 4), (4, 'Africa', 4), (4, 'Ahli', 4), (4, 'dois', 4), (5, 'duas', 4), (5, 'Doha', 4), (5, 'PSG', 4)]


def SFX(s):
    s.thunk(0, 150, .8); s.thunk(s.W(0, 'amanha') - 3, 160, .8)
    s.thunk(s.W(1, 'Piquerez') - 3, 170, .9); s.thunk(s.W(1, 'fora') - 3, 180, 1.0)
    s.thunk(s.W(2, 'Arthur') - 3, 160, .8); s.thunk(s.W(2, 'Toluca') - 3, 160, .8)
    s.thunk(s.W(3, 'Sundowns') - 3, 160, .8); s.thunk(s.W(3, 'tres') - 3, 180, 1.0); s.ting(s.W(3, 'tres'), .3)
    s.thunk(s.W(4, 'Africa') - 3, 160, .8); s.chute(s.W(4, 'Ahli') - 3); s.rede(s.W(4, 'dois') - 2); s.thunk(s.W(4, 'dois') - 3, 180, 1.0)
    s.apito(s.W(5, 'duas') - 3); s.thunk(s.W(5, 'Doha') - 3, 160, .8); s.thunk(s.W(5, 'PSG') - 3, 180, 1.0)
