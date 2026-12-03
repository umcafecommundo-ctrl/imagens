"""anima.futebol — 03/12/2026 10h — RAIO-X · EP. 11 — Brasil x Marrocos hoje 12h, oitavas do Mundial Sub-17 (Aspire Zone, Doha).
Fontes (ver fatos.txt): CBF (30/11 e 02/12), Netvasco, Manchete Esportiva, Central da Toca (02-03/12/2026).
Brasil 4 vitórias em 4 jogos, 11 gols feitos e 1 sofrido; Marrocos virou 4x1 no Chile; empate = pênaltis; Itália ou Bélgica nas quartas;
Brasil busca o 5º título. Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'MUNDIAL SUB-17  ·  OITAVAS'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Brasil passa hoje? Olha a prancheta.",
    "Hoje, meio-dia... Brasil contra Marrocos, oitavas do Mundial Sub-17, no Catar.",
    "O Brasil venceu os quatro jogos... onze gols feitos e só um sofrido.",
    "Mas o Marrocos vem embalado: virou pra cima do Chile... quatro a um.",
    "Se empatar no tempo normal... a vaga sai nos pênaltis.",
    "Quem passar pega Itália ou Bélgica. E o Brasil sonha com o quinto título.",
]
CAPTXT = [
    "O Brasil passa hoje?|Olha a prancheta.",
    "Hoje, 12h... Brasil x Marrocos, oitavas|do Mundial Sub-17, no Catar.",
    "O Brasil venceu os 4 jogos...|11 gols feitos e só 1 sofrido.",
    "Mas o Marrocos vem embalado:|virou pra cima do Chile... 4 a 1.",
    "Se empatar no tempo normal...|a vaga sai nos pênaltis.",
    "Quem passar pega Itália ou Bélgica.|E o Brasil sonha com o 5º título.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "O BRASIL PASSA?"
CTA_PALAVRA = 'SIM ou NÃO'
TWIST = 3
FLASH = [1, 4]
CHECK = [(0, 'Brasil', 4), (0, 'hoje', 4), (0, 'prancheta', 4), (1, 'Catar', 4), (1, 'Marrocos', 4), (1, 'Mundial', 4),
         (2, 'quatro', 4), (2, 'onze', 4), (2, 'um', 4), (3, 'embalado', 4), (3, 'Chile', 4), (3, 'quatro', 4),
         (4, 'empatar', 4), (4, 'normal', 4), (4, 'penaltis', 4), (5, 'Italia', 4), (5, 'Belgica', 4), (5, 'quinto', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'hoje') - 3, 170, .9)
    s.apito(s.W(1, 'Hoje') - 2); s.thunk(s.W(1, 'Marrocos') - 3, 160, .8); s.thunk(s.W(1, 'Mundial') - 3, 170, .9)
    s.thunk(s.W(2, 'quatro') - 3, 180, 1.0); s.thunk(s.W(2, 'onze') - 3, 180, 1.0); s.thunk(s.W(2, 'um') - 3, 160, .8)
    s.chute(s.W(3, 'virou') - 3); s.rede(s.W(3, 'Chile') - 2); s.rugido(s.W(3, 'Chile'), 1.4, .45); s.thunk(s.W(3, 'quatro') - 3, 180, 1.0)
    s.thunk(s.W(4, 'empatar') - 3, 160, .8); s.apito(s.W(4, 'normal') - 4, longo=True); s.thunk(s.W(4, 'penaltis') - 3, 180, 1.0)
    s.thunk(s.W(5, 'Italia') - 3, 160, .8); s.thunk(s.W(5, 'Belgica') - 3, 160, .8); s.ting(s.W(5, 'quinto'), .3)
