"""anima.futebol — 11/12/2026 08h30 — BASTIDORES · EP. 27 (série só no registro interno, teste de 05/12 a 11/12).
Flamengo sem técnico: lista de 3 — Rogério Ceni (Bahia até dez/2027, já conversou com Bap), Dorival Júnior (avisou o São Paulo que sai),
Joaquín Papa (Independiente del Valle); meta: técnico até a reapresentação de 4 de janeiro.
Fontes (ver fatos.txt): Terra/Gávea News citando Lance! (10/12), NETFLA (10/12), 365Scores (09/12), ESPN (02/12 e 04/12).
Sem escudos/logos: times por plaquinhas e cores; técnicos são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'FLAMENGO  ·  NOVO TÉCNICO'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Rogério Ceni de volta ao Flamengo?",
    "Ele está numa lista de três nomes, com Dorival Júnior e Joaquín Papa.",
    "Ceni já conversou com o presidente Bap. Mas tem contrato com o Bahia...",
    "Dorival já avisou o São Paulo que não fica. Papa treina o Del Valle.",
    "E o Flamengo quer o novo técnico até a reapresentação... quatro de janeiro.",
]
CAPTXT = [
    "Rogério Ceni de volta|ao Flamengo?",
    "Ele está numa lista de 3 nomes, com|Dorival Júnior e Joaquín Papa.",
    "Ceni já conversou com o presidente Bap.|Mas tem contrato com o Bahia...",
    "Dorival já avisou o São Paulo que não fica.|Papa treina o Del Valle.",
    "E o Flamengo quer o novo técnico até|a reapresentação... 4 de janeiro.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "CENI NO FLA?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [1]
CHECK = [(0, 'Ceni', 4), (0, 'Flamengo', 4), (1, 'tres', 4), (1, 'Dorival', 4), (1, 'Papa', 4), (2, 'Bap', 4), (2, 'Bahia', 4),
         (3, 'Paulo', 4), (3, 'Valle', 4), (4, 'tecnico', 4), (4, 'janeiro', 4)]


def SFX(s):
    s.thunk(s.W(0, 'Ceni') - 3, 170, .9); s.thunk(s.W(0, 'Flamengo') - 3, 160, .8)
    s.thunk(s.W(1, 'tres') - 3, 180, 1.0); s.thunk(s.W(1, 'Dorival') - 3, 160, .8); s.thunk(s.W(1, 'Papa') - 3, 160, .8)
    s.thunk(s.W(2, 'Bap') - 3, 160, .8); s.thunk(s.W(2, 'Bahia') - 3, 180, 1.0)
    s.thunk(s.W(3, 'Paulo') - 3, 160, .8); s.thunk(s.W(3, 'Valle') - 3, 160, .8)
    s.apito(s.W(4, 'tecnico') - 3); s.thunk(s.W(4, 'quatro') - 3, 180, 1.0); s.ting(s.W(4, 'janeiro'), .3)
