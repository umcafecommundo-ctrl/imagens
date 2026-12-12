"""anima.futebol — 12/12/2026 19h — ESQUETE Bira (Palmeiras) x Duda (Flamengo) com o resultado de Palmeiras x Mamelodi Sundowns
(BASTIDORES · EP. 29 só no registro interno; sem rótulo de série).
Palmeiras cai nos pênaltis (0x0, 5x4); Bira lembra Paulistão, Libertadores e penta da Copa do Brasil; Duda: Flamengo anuncia o
uruguaio Joaquín Papa por dois anos; Bira: a Supercopa é Flamengo x Palmeiras.
Fontes (ver fatos.txt): Placar, Jovem Pan, TMC, Lance!, Revista Oeste, Tribuna de Jundiaí, ABC do ABC, GP1, ABCD Jornal, TV Sim, NETFLA.
Sem escudos/logos: times por cores; personagens originais, nenhum jogador ou técnico real desenhado."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
BIRA_V = ('pt-BR-AntonioNeural', '+12%', '-8Hz')   # Bira: voz mais grave
DUDA_V = ('pt-BR-AntonioNeural', '+22%', '+16Hz')  # Duda: voz mais aguda
VOZ_LINHA = {0: DUDA_V, 1: BIRA_V, 2: DUDA_V, 3: BIRA_V, 4: DUDA_V}
ARROBA = ''
SELO = 'INTERCONTINENTAL  ·  BIRA x DUDA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Ô Bira, caiu! Zero a zero... e cinco a quatro nos pênaltis!",
    "Doeu, Duda. Mas o ano teve Paulistão, Libertadores... e o penta da Copa do Brasil!",
    "E o Flamengo já tem técnico! O uruguaio Joaquín Papa, por dois anos!",
    "Então se prepara: a Supercopa é Flamengo contra o Palmeiras!",
    "Tá bom, tá bom... Mas o Palmeiras fez um ano bom?",
]
CAPTXT = [
    "Ô Bira, caiu! 0 a 0...|e 5 a 4 nos pênaltis!",
    "Doeu, Duda. Mas o ano teve Paulistão,|Libertadores... e o penta da Copa do Brasil!",
    "E o Flamengo já tem técnico!|O uruguaio Joaquín Papa, por 2 anos!",
    "Então se prepara: a Supercopa é|Flamengo contra o Palmeiras!",
    "Tá bom, tá bom...|Mas o Palmeiras fez um ano bom?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "ANO BOM?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [2]
CHECK = [(0, 'caiu', 4), (0, 'Zero', 4), (0, 'cinco', 4), (0, 'pênaltis', 4), (1, 'Doeu', 4), (1, 'Paulistão', 4), (1, 'Libertadores', 4),
         (1, 'penta', 4), (2, 'técnico', 4), (2, 'Papa', 4), (2, 'dois', 4), (3, 'Supercopa', 4), (3, 'Palmeiras', 4), (4, 'bom', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.apito(s.W(0, 'caiu') - 2, longo=True); s.thunk(s.W(0, 'Zero') - 3, 170, .9); s.thunk(s.W(0, 'cinco') - 3, 190, 1.0)
    s.thunk(s.W(1, 'Paulistão') - 3, 170, .9); s.thunk(s.W(1, 'Libertadores') - 3, 180, .9); s.thunk(s.W(1, 'penta') - 3, 190, 1.0)
    s.thunk(s.W(2, 'técnico') - 3, 170, .9); s.thunk(s.W(2, 'Papa') - 3, 180, .9); s.thunk(s.W(2, 'dois') - 3, 190, 1.0)
    s.thunk(s.W(3, 'Supercopa') - 3, 180, .9); s.thunk(s.W(3, 'Palmeiras') - 3, 190, 1.0)
    s.ting(s.W(4, 'bom'), .35)
