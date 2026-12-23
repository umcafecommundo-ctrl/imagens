"""anima.futebol — 23/12/2026 15h20 — FIM DE JOGO · EP. 24 (série só no registro interno; sem rótulo na tela).
Supercopa Saudita, final em jogo único no Kuwait: Al Ahli 1x3 Al Nassr (revanche da final de 2025).
Fontes (ver fatos.txt): beIN Sports (ao vivo, en/es), World Soccer Talk, A Bola, Brasileirao.com.br, Bolavip, Daily Sports.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos (CR7 = boneco com camisa amarela + placa)."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'SUPERCOPA SAUDITA  ·  FINAL'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Cristiano Ronaldo enfim ganhou a Supercopa Saudita... na revanche contra o Al Ahli.",
    "Rakan abriu o placar cedo... com passe de João Félix.",
    "No segundo tempo, o Al Ahli empatou de pênalti, com Ivan Toney.",
    "Aí Cristiano bateu pênalti... e fez o gol novecentos e noventa e dois.",
    "Mané fechou: Al Ahli um, Al Nassr três. Faltam oito pro gol mil.",
]
CAPTXT = [
    "Cristiano Ronaldo enfim ganhou a Supercopa|Saudita... na revanche contra o Al Ahli.",
    "Rakan abriu o placar cedo...|com passe de João Félix.",
    "No 2º tempo, o Al Ahli empatou|de pênalti, com Ivan Toney.",
    "Aí Cristiano bateu pênalti...|e fez o gol 992.",
    "Mané fechou: Al Ahli 1, Al Nassr 3.|Faltam 8 pro gol mil.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "CR7 CHEGA AOS 1000?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Ronaldo', 4), (0, 'Supercopa', 4), (0, 'Ahli', 4), (1, 'Rakan', 4), (1, 'Joao', 4), (1, 'Felix', 4),
         (2, 'segundo', 4), (2, 'empatou', 4), (2, 'penalti', 4), (2, 'Toney', 4), (3, 'Cristiano', 4), (3, 'penalti', 4),
         (3, 'noventa', 4), (3, 'dois', 4), (4, 'Mane', 4), (4, 'um', 4), (4, 'tres', 4), (4, 'oito', 4), (4, 'mil', 4)]


def SFX(s):
    s.thunk(s.W(0, 'Supercopa') - 3, 190, 1.0); s.thunk(s.W(0, 'Ahli') - 3, 170, .9)
    s.apito(s.W(1, 'Rakan') - 8); s.chute(s.W(1, 'cedo') - 3); s.rede(s.W(1, 'cedo') + 6); s.rugido(s.W(1, 'cedo') + 8)
    s.thunk(s.W(1, 'Joao') - 3, 170, .9)
    s.thunk(s.W(2, 'penalti') - 3, 170, .9); s.chute(s.W(2, 'Toney') - 3); s.rede(s.W(2, 'Toney') + 6)
    s.chute(s.W(3, 'penalti') - 3); s.rede(s.W(3, 'penalti') + 6); s.rugido(s.W(3, 'penalti') + 8); s.thunk(s.W(3, 'dois') - 3, 190, 1.0)
    s.apito(s.W(4, 'Ahli') - 3, longo=True); s.thunk(s.W(4, 'tres') - 3, 190, 1.0)
    s.thunk(s.W(4, 'mil') - 3, 190, 1.0); s.ting(s.W(4, 'mil') - 1, .3)
