"""anima.futebol — 23/12/2026 19h — HISTÓRIA · EP. 10 (só registro interno; sem rótulo na tela).
O Barcelona pagou 57 milhões de euros pelo Neymar... e só 17 foram pro Santos. O caso DIS na Justiça espanhola (2013-2026).
Fontes (ver fatos.txt): RTÉ (13/12/2022), The National (13/12/2022), Lance! (14/12/2022 e Lancepedia), ESPN (22/04/2026),
CNN Brasil (22/04/2026), Tribuna PR.
Sem escudos/logos: clubes por plaquinhas e cores; personagens são bonecos genéricos (Neymar = boneco + placa, nunca rosto real)."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'NEYMAR  ·  2013'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Barcelona pagou cinquenta e sete milhões de euros pelo Neymar... e só dezessete foram pro Santos.",
    "Foi em dois mil e treze, no valor oficial da transferência.",
    "E os outros quarenta milhões? Foram pra uma empresa da família do Neymar.",
    "E dos dezessete do Santos, quase sete foram pra um fundo de investimento... o DIS.",
    "O DIS tinha quarenta por cento dos direitos do Neymar... e ficou fora dos quarenta milhões.",
    "Depois, o próprio Barça admitiu: o Neymar custou bem mais que cinquenta e sete.",
    "Em dois mil e quinze, o DIS foi à Justiça da Espanha... dizendo que foi enganado.",
    "Em outubro de dois mil e vinte e dois, começa o julgamento, em Barcelona.",
    "A promotoria pede dois anos de prisão pro Neymar...",
    "e, no fim do julgamento, retira a acusação.",
    "Em dezembro, a resposta: Neymar, os pais, o Barça e o Santos... absolvidos.",
    "E em abril de dois mil e vinte e seis, o Supremo da Espanha confirmou.",
    "Sem corrupção e sem fraude... nem do Neymar, nem do Barça.",
    "Treze anos depois da transferência... ninguém foi condenado.",
    "Pra você, o Santos foi passado pra trás?",
]
CAPTXT = [
    "O Barcelona pagou €57 milhões pelo Neymar...|e só 17 foram pro Santos.",
    "Foi em 2013, no valor oficial|da transferência.",
    "E os outros 40 milhões? Foram pra|uma empresa da família do Neymar.",
    "E dos 17 do Santos, quase 7 foram|pra um fundo de investimento... o DIS.",
    "O DIS tinha 40% dos direitos do Neymar...|e ficou fora dos 40 milhões.",
    "Depois, o próprio Barça admitiu:|o Neymar custou bem mais que 57.",
    "Em 2015, o DIS foi à Justiça da Espanha...|dizendo que foi enganado.",
    "Em outubro de 2022, começa o julgamento,|em Barcelona.",
    "A promotoria pede|2 anos de prisão pro Neymar...",
    "e, no fim do julgamento,|retira a acusação.",
    "Em dezembro, a resposta: Neymar, os pais,|o Barça e o Santos... absolvidos.",
    "E em abril de 2026,|o Supremo da Espanha confirmou.",
    "Sem corrupção e sem fraude...|nem do Neymar, nem do Barça.",
    "13 anos depois da transferência...|ninguém foi condenado.",
    "Pra você, o Santos|foi passado pra trás?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "SANTOS PERDEU?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [6, 10]
CHECK = [(0, 'Santos', 2), (1, 'transferencia', 2), (2, 'Neymar', 2), (3, 'DIS', 2), (4, 'milhoes', 2), (5, 'sete', 2),
         (6, 'enganado', 2), (7, 'Barcelona', 2), (8, 'Neymar', 2), (9, 'acusacao', 2), (10, 'absolvidos', 2),
         (11, 'confirmou', 2), (12, 'Barca', 2), (13, 'condenado', 2), (14, 'tras', 2)]


def SFX(s):
    T = lambda c, w, v=.9, p=170, n=0: s.thunk(s.W(c, w, n) - 3, p, v)
    T(0, 'cinquenta', 1.0, 190); T(0, 'Neymar', .8, 160); T(0, 'dezessete', 1.0, 200); T(0, 'Santos', .9, 180)
    T(1, 'treze', .9, 180); T(1, 'oficial', .8, 160)
    T(2, 'quarenta', 1.0, 190); T(2, 'empresa', .9, 170); T(2, 'familia', 1.0, 190)
    T(3, 'sete', 1.0, 190); T(3, 'DIS', 1.0, 200)
    T(4, 'quarenta', .9, 180); T(4, 'fora', 1.0, 190)
    T(5, 'admitiu', .9, 170); s.ting(s.W(5, 'mais') - 2, .35); T(5, 'mais', 1.0, 190)
    T(6, 'quinze', .9, 180); T(6, 'Justica', 1.0, 190); T(6, 'enganado', .9, 170)
    T(7, 'outubro', .9, 170); T(7, 'julgamento', 1.0, 190)
    T(8, 'dois', 1.0, 200); T(8, 'prisao', 1.0, 190)
    T(9, 'fim', .8, 160); T(9, 'retira', 1.0, 200)
    T(10, 'resposta', .9, 170); s.ting(s.W(10, 'absolvidos') - 2, .4); T(10, 'absolvidos', 1.0, 200)
    T(11, 'abril', .9, 170); T(11, 'Supremo', 1.0, 190); T(11, 'confirmou', .9, 180)
    T(12, 'corrupcao', 1.0, 190); T(12, 'fraude', 1.0, 190)
    T(13, 'Treze', 1.0, 190); T(13, 'ninguem', 1.0, 200)
    T(14, 'Santos', .9)
