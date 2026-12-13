"""anima.futebol — 13/12/2026 19h — ESQUETE Bira (Palmeiras) x Duda (Flamengo) (BASTIDORES · EP. 32 só no registro interno; sem rótulo).
Palmeiras volta do Catar e o elenco entra de férias; Bira lembra o ano; Duda: Flamengo tem técnico novo, o uruguaio Joaquín Papa;
Bira: é o 13º técnico do Flamengo desde 2019.
Fontes (ver fatos.txt): Terra, Gazeta Esportiva, TV Sim (volta e férias, 13/12); SBT Sports e Surgiu (13º técnico, 13/12); Revista Oeste,
Tribuna de Jundiaí, ABC do ABC (títulos); GP1, ABCD Jornal (anúncio de Papa).
Sem escudos/logos: times por cores; personagens originais, nenhum jogador ou técnico real desenhado."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
BIRA_V = ('pt-BR-AntonioNeural', '+12%', '-8Hz')   # Bira: voz mais grave
DUDA_V = ('pt-BR-AntonioNeural', '+22%', '+16Hz')  # Duda: voz mais aguda
VOZ_LINHA = {0: DUDA_V, 1: BIRA_V, 2: DUDA_V, 3: BIRA_V, 4: DUDA_V}
ARROBA = ''
SELO = 'TEMPORADA 2026  ·  BIRA x DUDA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Ô Bira, o Palmeiras voltou do Catar... e já tá de férias!",
    "Férias merecidas! Paulistão, Libertadores... e o penta da Copa do Brasil!",
    "E o Flamengo já tem técnico novo: o uruguaio Joaquín Papa!",
    "Novo mesmo: é o técnico número... treze desde dois mil e dezenove!",
    "Treze?! Tá bom... Mas o Papa vai dar certo?",
]
CAPTXT = [
    "Ô Bira, o Palmeiras voltou do Catar...|e já tá de férias!",
    "Férias merecidas! Paulistão, Libertadores...|e o penta da Copa do Brasil!",
    "E o Flamengo já tem técnico novo:|o uruguaio Joaquín Papa!",
    "Novo mesmo: é o técnico número...|13 desde 2019!",
    "13?! Tá bom...|Mas o Papa vai dar certo?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "DÁ CERTO?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [3]
CHECK = [(0, 'Catar', 4), (0, 'férias', 4), (1, 'Paulistão', 4), (1, 'Libertadores', 4), (1, 'penta', 4), (2, 'técnico', 4), (2, 'Papa', 4),
         (3, 'treze', 4), (3, 'dezenove', 4), (4, 'Treze', 4), (4, 'certo', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'Catar') - 3, 160, .8); s.thunk(s.W(0, 'férias') - 3, 180, .9)
    s.thunk(s.W(1, 'Paulistão') - 3, 170, .9); s.thunk(s.W(1, 'Libertadores') - 3, 180, .9); s.thunk(s.W(1, 'penta') - 3, 190, 1.0)
    s.thunk(s.W(2, 'técnico') - 3, 170, .9); s.thunk(s.W(2, 'Papa') - 3, 190, 1.0)
    s.thunk(s.W(3, 'treze') - 3, 200, 1.0); s.thunk(s.W(3, 'dezenove') - 3, 180, .9)
    s.thunk(s.W(4, 'Treze') - 3, 170, .9); s.ting(s.W(4, 'certo'), .35)
