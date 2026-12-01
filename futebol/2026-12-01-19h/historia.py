"""anima.futebol — 01/12/2026 19h — BASTIDORES · EP. 11 — Pedro artilheiro sozinho? Viveros de saída para o CSKA e fora da 38ª.
Fontes (ver fatos.txt): TMC (01/12), Agora RN (01/12), Correio Braziliense/1News (01/12), Banda B (30/11), Lance! (30/11), 365Scores (30/11).
Pedro e Viveros com 21 gols; Athletico encaminha venda de Viveros ao CSKA e não vai relacioná-lo contra o São Paulo;
Flamengo x Chapecoense qua 2/12 21h30 no Maracanã; 1 gol e Pedro fica isolado, 1ª artilharia de Brasileirão da carreira.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRÃO  ·  ARTILHARIA'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Pedro vai ser artilheiro sozinho? Olha isso.",
    "Pedro e Viveros estão empatados, com... vinte e um gols.",
    "Mas o Viveros está de saída para o CSKA, da Rússia.",
    "E o Athletico decidiu: ele não joga a última rodada.",
    "Um gol contra a Chapecoense, no Maracanã... e a artilharia é do Pedro.",
    "Seria a primeira do Brasileirão na carreira dele.",
]
CAPTXT = [
    "O Pedro vai ser artilheiro|sozinho? Olha isso.",
    "Pedro e Viveros estão|empatados, com... 21 gols.",
    "Mas o Viveros está de saída|para o CSKA, da Rússia.",
    "E o Athletico decidiu:|ele não joga a última rodada.",
    "1 gol contra a Chapecoense, no|Maracanã... e a artilharia é do Pedro.",
    "Seria a primeira do Brasileirão|na carreira dele.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "PEDRO ARTILHEIRO?"
CTA_PALAVRA = 'SIM ou NÃO'
TWIST = 3
FLASH = [1, 4]
CHECK = [(0, 'Pedro', 4), (0, 'artilheiro', 4), (0, 'sozinho', 4), (1, 'Viveros', 4), (1, 'empatados', 4), (1, 'um', 4),
         (2, 'saida', 4), (2, 'Russia', 4), (3, 'Athletico', 4), (3, 'rodada', 4),
         (4, 'Chapecoense', 4), (4, 'Maracana', 4), (4, 'Pedro', 4), (5, 'primeira', 4), (5, 'carreira', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'sozinho') - 3, 170, .9)
    s.thunk(s.W(1, 'Viveros') - 3, 160, .8); s.thunk(s.W(1, 'um') - 3, 180, 1.0)
    s.thunk(s.W(2, 'saida') - 3, 170, .9); s.thunk(s.W(2, 'Russia') - 3, 160, .8)
    s.apito(s.W(3, 'decidiu') - 4); s.thunk(s.W(3, 'rodada') - 3, 180, 1.0)
    s.chute(s.W(4, 'artilharia') - 9); s.rede(s.W(4, 'artilharia') - 1); s.rugido(s.W(4, 'artilharia') + 2)
    s.ting(s.W(4, 'Pedro'), .3)
    s.thunk(s.W(5, 'primeira') - 3, 170, .9); s.apito(s.W(5, 'carreira') - 4, longo=True)
