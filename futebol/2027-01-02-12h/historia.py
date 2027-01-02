"""anima.futebol — 02/01/2027 12h — HISTÓRIA · EP. 18 (só registro interno; sem rótulo na tela).
Kaká 2009: o Manchester City ofereceu 100 milhões de libras... e ele disse não.
Fontes (ver fatos.txt): Sports Illustrated (05/10/2017), FourFourTwo (final word; 09/06/2009 Reuters), Record (04/10/2017),
Jamaica Gleaner/AP (20/01/2009), Stabroek News/Reuters (09/06/2009), Goal BR (30/11/2017).
Tom neutro. Sem escudo e sem rosto real: Kaká = boneco genérico + placa; times por cores e plaquinha."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'MERCADO  ·  2009'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Manchester City ofereceu cem milhões de libras pelo Kaká... e ele disse não.",
    "Janeiro de dois mil e nove. O Kaká joga no Milan, na Itália.",
    "E chega uma proposta do Manchester City, da Inglaterra.",
    "O valor? Cerca de... cem milhões de libras.",
    "Seria a transferência mais cara do mundo... na época.",
    "E o Milan? Aceitou a oferta.",
    "O salário? Muito, muito maior do que ele ganhava no Milan.",
    "O Milan pronto pra vender. O City pronto pra pagar. Só faltava ele.",
    "Anos depois, o Kaká contou: a única coisa entre mim e o City era a minha palavra final.",
    "E a palavra final foi... não.",
    "O motivo? Dúvida sobre como o City ia montar o elenco. E ele fica no Milan.",
    "Mas cinco meses depois, em junho de dois mil e nove...",
    "O Milan vende o Kaká... para o Real Madrid.",
    "Por cerca de sessenta e oito milhões de euros. A segunda maior venda da história, até então.",
    "Bem menos do que os cem milhões de libras do City.",
    "Recusou quem pagava mais, e foi vendido do mesmo jeito. Ele errou?",
]
CAPTXT = [
    "O Manchester City ofereceu £100 milhões|pelo Kaká... e ele disse NÃO.",
    "Janeiro de 2009.|O Kaká joga no Milan, na Itália.",
    "E chega uma proposta|do Manchester City, da Inglaterra.",
    "O valor?|Cerca de... £100 milhões.",
    "Seria a transferência mais cara|do mundo... na época.",
    "E o Milan?|Aceitou a oferta.",
    "O salário? Muito, muito maior|do que ele ganhava no Milan.",
    "O Milan pronto pra vender. O City pronto|pra pagar. Só faltava ele.",
    "Anos depois, o Kaká contou: a única coisa entre|mim e o City era a minha palavra final.",
    "E a palavra final|foi... NÃO.",
    "O motivo? Dúvida sobre como o City ia|montar o elenco. E ele fica no Milan.",
    "Mas 5 meses depois,|em junho de 2009...",
    "O Milan vende o Kaká...|para o Real Madrid.",
    "Por cerca de €68 milhões. A 2ª maior|venda da história, até então.",
    "Bem menos do que|os £100 milhões do City.",
    "Recusou quem pagava mais, e foi vendido|do mesmo jeito. Ele errou?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "ELE ERROU?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [8, 12]
CHECK = [(0, 'nao', 2), (1, 'Italia', 2), (2, 'Inglaterra', 2), (3, 'libras', 2), (4, 'epoca', 2), (5, 'oferta', 2),
         (6, 'Milan', 2), (7, 'ele', 2), (8, 'final', 2), (9, 'nao', 2), (10, 'Milan', 2), (11, 'nove', 2),
         (12, 'Madrid', 2), (13, 'entao', 2), (14, 'City', 2), (15, 'errou', 2)]


def SFX(s):
    T = lambda c, w, v=.9, p=170, n=0: s.thunk(s.W(c, w, n) - 3, p, v)
    T(0, 'cem', 1.0, 200); T(0, 'nao', 1.0, 210)
    T(1, 'Janeiro', .9, 170); T(1, 'Milan', .9, 180)
    T(2, 'proposta', .9, 180); T(2, 'City', 1.0, 200)
    T(3, 'valor', .8, 170); T(3, 'cem', 1.0, 210)
    T(4, 'cara', .9, 180); T(4, 'mundo', 1.0, 200)
    T(5, 'Milan', .8, 170); T(5, 'Aceitou', 1.0, 200)
    T(6, 'salario', .8, 170); T(6, 'maior', 1.0, 200)
    T(7, 'vender', .8, 170); T(7, 'pagar', .8, 180); T(7, 'ele', 1.0, 200)
    T(8, 'Anos', .8, 170); T(8, 'final', 1.0, 200)
    T(9, 'palavra', .8, 170); T(9, 'nao', 1.0, 220)
    T(10, 'motivo', .8, 170); T(10, 'elenco', .9, 190); s.rugido(s.W(10, 'fica') - 2)
    T(11, 'cinco', .9, 180); T(11, 'junho', .9, 190)
    T(12, 'vende', .9, 180); T(12, 'Madrid', 1.0, 210)
    T(13, 'sessenta', 1.0, 200); s.ting(s.W(13, 'segunda') - 2, .45)
    T(14, 'menos', .9, 180); T(14, 'cem', 1.0, 200)
    T(15, 'mais', .9, 180); T(15, 'errou', 1.0, 200)
