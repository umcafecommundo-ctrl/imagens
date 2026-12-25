"""anima.futebol — 25/12/2026 19h — HISTÓRIA · EP. 12 (só registro interno; sem rótulo na tela).
Uma cidade italiana ameaçou trocar a Itália pela Áustria por causa do Zico: Flamengo -> Udinese (1983).
Fontes (ver fatos.txt): il Giornale (10/06/2023, "Dateci Zico o ci annettiamo all'Austria"), il Fatto Quotidiano (06/04/2020),
Wikipedia en (Zico), 3cat ("Zico i la independència del Friül"), Trivela ("Zico no Milan foi uma possibilidade..."),
football-italia ("Zico: I could've joined Milan"), national-football-teams (Udinese 1983, 9th), rsssf (15+ gols na 1ª temporada).
Sem escudos/logos: clubes por plaquinhas e cores; Zico, Pertini = bonecos genéricos + placa, nunca rosto real."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'ZICO  ·  1983'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Uma cidade italiana ameaçou trocar a Itália pela Áustria... por causa do Zico.",
    "Mil novecentos e oitenta e três. A pequena Udinese faz uma proposta pelo Zico.",
    "E o Flamengo aceita vender o seu maior ídolo... por uma fortuna.",
    "Antes disso, até o Milan já tinha tentado levar o Galinho.",
    "Mas aí, de repente... a Federação Italiana trava o negócio.",
    "Em Udine, a torcida não aceita perder o craque... e vai pra praça protestar.",
    "E o grito era um só: ou o Zico... ou a Áustria!",
    "É que aquela região já tinha sido do império austríaco.",
    "Ou seja: sem o Zico... Udine queria virar Áustria.",
    "A briga chega até o presidente da Itália, Sandro Pertini.",
    "E ele diz que queria ver o Zico jogando no Campeonato Italiano.",
    "E depois de toda essa confusão... o negócio é liberado.",
    "Na primeira temporada, o Zico faz... dezenove gols no Italiano.",
    "Só um a menos que o artilheiro do campeonato, o francês Platini.",
    "No fim, a Áustria ficou sem Udine... e Udine ficou com o Zico.",
    "E aí, você trocaria de país pelo Zico?",
]
CAPTXT = [
    "Uma cidade italiana ameaçou trocar a Itália|pela Áustria... por causa do Zico.",
    "1983. A pequena Udinese|faz uma proposta pelo Zico.",
    "E o Flamengo aceita vender|o seu maior ídolo... por uma fortuna.",
    "Antes disso, até o Milan|já tinha tentado levar o Galinho.",
    "Mas aí, de repente...|a Federação Italiana trava o negócio.",
    "Em Udine, a torcida não aceita perder o craque...|e vai pra praça protestar.",
    "E o grito era um só:|ou o Zico... ou a Áustria!",
    "É que aquela região já tinha sido|do império austríaco.",
    "Ou seja: sem o Zico...|Udine queria virar Áustria.",
    "A briga chega até o presidente da Itália,|Sandro Pertini.",
    "E ele diz que queria ver o Zico|jogando no Campeonato Italiano.",
    "E depois de toda essa confusão...|o negócio é liberado.",
    "Na primeira temporada, o Zico faz...|19 gols no Italiano.",
    "Só 1 a menos que o artilheiro do campeonato,|o francês Platini.",
    "No fim, a Áustria ficou sem Udine...|e Udine ficou com o Zico.",
    "E aí, você trocaria|de país pelo Zico?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "TROCARIA DE PAÍS?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [6, 14]
CHECK = [(0, 'Zico', 2), (1, 'Zico', 2), (2, 'fortuna', 2), (3, 'Galinho', 2), (4, 'negocio', 2), (5, 'protestar', 2),
         (6, 'Austria', 2), (7, 'austriaco', 2), (8, 'Austria', 2), (9, 'Pertini', 2), (10, 'Italiano', 2), (11, 'liberado', 2), (12, 'Italiano', 2),
         (13, 'Platini', 2), (14, 'Zico', 2), (15, 'Zico', 2)]


def SFX(s):
    T = lambda c, w, v=.9, p=170, n=0: s.thunk(s.W(c, w, n) - 3, p, v)
    T(0, 'Italia', 1.0, 190); T(0, 'Austria', 1.0, 200); T(0, 'Zico', .9, 180)
    T(1, 'tres', .9, 180); T(1, 'Udinese', .9, 170); T(1, 'proposta', .9, 170)
    T(2, 'Flamengo', .9, 180); T(2, 'fortuna', 1.0, 200)
    T(3, 'Milan', 1.0, 190); T(3, 'Galinho', .8, 160)
    T(4, 'Federacao', .9, 180); T(4, 'trava', 1.0, 200)
    T(5, 'Udine', .9, 170); T(5, 'praca', .9, 170)
    T(6, 'Zico', 1.0, 190); T(6, 'Austria', 1.0, 200)
    T(7, 'regiao', .8, 160); T(7, 'austriaco', .9, 180)
    T(8, 'Udine', .9, 180); T(8, 'Austria', 1.0, 200)
    T(9, 'presidente', .9, 180); T(9, 'Pertini', 1.0, 190)
    T(10, 'Zico', .9, 170); T(10, 'Italiano', .9, 170)
    s.ting(s.W(11, 'liberado') - 2, .4); T(11, 'liberado', 1.0, 200)
    s.apito(s.W(12, 'primeira') - 3); s.chute(s.W(12, 'dezenove') - 8); s.rede(s.W(12, 'dezenove') - 1); s.rugido(s.W(12, 'gols') + 2)
    T(13, 'um', 1.0, 190); T(13, 'Platini', .9, 180)
    T(14, 'Austria', .9, 180); T(14, 'Zico', 1.0, 200)
    T(15, 'pais', .9, 170)
