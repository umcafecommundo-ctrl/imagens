"""anima.futebol — 19/12/2026 19h — HISTÓRIA · EP. 6 (só registro interno; sem rótulo na tela). Teste HISTÓRIA (MUDANÇAS DE 13/12).
"O Palmeiras tem Mundial?" A Copa Rio de 1951 e os 2 papéis da Fifa (2014 reconhece como 1ª competição mundial de clubes; 2017 lista só o Intercontinental).
Fontes (ver fatos.txt): palmeiras.com.br, RSSSF, Goal, O Povo, Trivela, Gazeta Esportiva, Gazeta SP, Jornal de Brasília, Lance, TNH1.
Sem escudos/logos: times por plaquinhas e cores; personagens são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'COPA RIO 1951  ·  MUNDIAL?'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "A Fifa já disse que o Palmeiras ganhou o primeiro mundial de clubes... e depois deixou fora da lista.",
    "Começa em mil novecentos e cinquenta e um, na Copa Rio, organizada pela CBD.",
    "Oito clubes campeões: cinco da Europa... e três da América do Sul.",
    "Tinha Juventus, Sporting, Estrela Vermelha... e, do Brasil, Palmeiras e Vasco.",
    "Na final, Palmeiras e Juventus. Na ida, o Palmeiras venceu... um a zero.",
    "Na volta, no Maracanã, Liminha fez o gol de empate... dois a dois.",
    "E o Palmeiras ficou com a taça.",
    "Agora, o primeiro papel. Em dois mil e catorze, em São Paulo...",
    "a Fifa aceitou um pedido da CBF...",
    "e reconheceu a Copa Rio como a primeira competição mundial de clubes.",
    "Só que, em dois mil e dezessete, veio o segundo papel.",
    "A Fifa declarou campeões mundiais os vencedores do Intercontinental, de mil novecentos e sessenta a dois mil e quatro.",
    "E a Copa Rio... ficou de fora.",
    "Hoje, a lista oficial da Fifa tem só o Intercontinental e o Mundial da Fifa.",
    "Resposta: os dois lados têm papel da Fifa. E cada torcida mostra o seu.",
    "Pra você, vale como Mundial?",
]
CAPTXT = [
    "A Fifa já disse que o Palmeiras ganhou o 1º mundial de clubes...|e depois deixou fora da lista.",
    "Começa em 1951, na Copa Rio,|organizada pela CBD.",
    "8 clubes campeões: 5 da Europa...|e 3 da América do Sul.",
    "Tinha Juventus, Sporting, Estrela Vermelha...|e, do Brasil, Palmeiras e Vasco.",
    "Na final, Palmeiras e Juventus.|Na ida, o Palmeiras venceu... 1 a 0.",
    "Na volta, no Maracanã,|Liminha fez o gol de empate... 2 a 2.",
    "E o Palmeiras|ficou com a taça.",
    "Agora, o 1º papel.|Em 2014, em São Paulo...",
    "a Fifa aceitou|um pedido da CBF...",
    "e reconheceu a Copa Rio como a|1ª competição mundial de clubes.",
    "Só que, em 2017,|veio o 2º papel.",
    "A Fifa declarou campeões mundiais os vencedores|do Intercontinental, de 1960 a 2004.",
    "E a Copa Rio...|ficou de fora.",
    "Hoje, a lista oficial da Fifa tem só|o Intercontinental e o Mundial da Fifa.",
    "Resposta: os dois lados têm papel da Fifa.|E cada torcida mostra o seu.",
    "Pra você,|vale como Mundial?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "VALE COMO MUNDIAL?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [7, 10]
CHECK = [(0, 'lista', 2), (1, 'um', 4), (2, 'Sul', 4), (3, 'Vasco', 4), (4, 'zero', 4), (5, 'dois', 4), (6, 'taca', 4), (7, 'Paulo', 4), (8, 'CBF', 4),
         (9, 'clubes', 2), (10, 'papel', 2), (11, 'quatro', 2), (12, 'fora', 2), (13, 'Fifa', 2), (14, 'seu', 2), (15, 'Mundial', 2)]


def SFX(s):
    T = lambda c, w, v=.9, p=170, n=0: s.thunk(s.W(c, w, n) - 3, p, v)
    T(0, 'Palmeiras', .8, 160); T(0, 'primeiro', 1.0, 180); T(0, 'lista', 1.0, 190)
    T(1, 'um', 1.0, 180); T(1, 'Rio', .9); T(1, 'CBD', .8, 160)
    T(2, 'Oito', 1.0, 180); T(2, 'cinco', .9); T(2, 'tres', .9)
    T(3, 'Juventus', .7, 160); T(3, 'Sporting', .7, 160); T(3, 'Vermelha', .7, 160); T(3, 'Vasco', .9, 180)
    s.apito(s.W(4, 'final') - 4); T(4, 'Juventus', .8); T(4, 'zero', 1.0, 190)
    s.chute(s.W(5, 'Liminha') - 3); s.rede(s.W(5, 'gol') - 2); s.rugido(s.W(5, 'empate')); T(5, 'dois', 1.0, 190, 1)
    s.apito(s.W(6, 'Palmeiras') - 4, longo=True); s.ting(s.W(6, 'taca') - 2, .35)
    T(7, 'papel', .9); T(7, 'catorze', 1.0, 180)
    T(8, 'aceitou', .9); T(8, 'CBF', .9)
    T(9, 'reconheceu', .9); s.ting(s.W(9, 'primeira') - 2, .3); T(9, 'clubes', 1.0, 180)
    T(10, 'dezessete', 1.0, 180); T(10, 'papel', 1.0, 190)
    T(11, 'campeoes', .9); T(11, 'sessenta', .9); T(11, 'quatro', 1.0, 180)
    T(12, 'Rio', .8, 160); T(12, 'fora', 1.0, 190)
    T(13, 'oficial', .8); T(13, 'Intercontinental', .9); T(13, 'Mundial', .9)
    s.ting(s.W(14, 'Resposta') - 2, .35); T(14, 'dois', .9); T(14, 'seu', 1.0, 180)
    T(15, 'Mundial', .9)
