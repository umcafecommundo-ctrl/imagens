"""anima.futebol — 29/12/2026 12h — HISTÓRIA · EP. 16 (só registro interno; sem rótulo na tela).
A Arrancada Heroica (1942): o Palestra Itália foi obrigado a mudar de nome e, seis dias depois, foi campeão em cima do São Paulo.
Fontes (ver fatos.txt): palmeiras.com.br (A Arrancada Heroica; Jogos marcantes; Linha do tempo 1941-1950),
Gazeta Esportiva ("Arrancada teve clima hostil, arbitragem polêmica e fuga tricolor"), Goal Brasil ("De Palestra Itália ao Palmeiras").
Tom neutro entre torcidas. Sem escudo: times por plaquinha; jogadores genéricos; Adalberto Mendes = boneco genérico de farda + placa."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'PAULISTA  ·  1942'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Em mil novecentos e quarenta e dois, o Palestra Itália foi obrigado a mudar de nome... e seis dias depois, foi campeão.",
    "É a Segunda Guerra Mundial. E o governo Vargas baixa um decreto.",
    "Clube com nome ligado aos países do Eixo... pode perder todo o patrimônio.",
    "Em março, o Palestra Itália vira... Palestra de São Paulo.",
    "Mas em setembro, a pressão volta. E o clube precisa trocar de novo.",
    "No dia catorze de setembro, nasce a Sociedade Esportiva... Palmeiras.",
    "Seis dias depois, vem o jogo que vale o título. Contra o São Paulo.",
    "Vinte de setembro, Pacaembu lotado.",
    "E o Palmeiras entra em campo... carregando a bandeira do Brasil.",
    "A ideia foi de um capitão do Exército, Adalberto Mendes.",
    "Cláudio abre o placar. Waldemar de Brito empata.",
    "Del Nero põe dois a um. E no segundo tempo, Echevarrieta faz... três a um.",
    "Aí, pênalti para o Palmeiras. E Virgílio, do São Paulo, é expulso.",
    "Revoltado com o pênalti e a expulsão... o São Paulo sai de campo.",
    "O pênalti nem é cobrado. O três a um vale... e o Palmeiras é campeão paulista.",
    "Seis dias depois de mudar de nome. E aí... o São Paulo errou em sair?",
]
CAPTXT = [
    "Em 1942, o Palestra Itália foi obrigado a mudar de nome...|e 6 dias depois, foi campeão.",
    "É a Segunda Guerra Mundial.|E o governo Vargas baixa um decreto.",
    "Clube com nome ligado aos países do Eixo...|pode perder todo o patrimônio.",
    "Em março, o Palestra Itália vira...|Palestra de São Paulo.",
    "Mas em setembro, a pressão volta.|E o clube precisa trocar de novo.",
    "No dia 14 de setembro, nasce|a Sociedade Esportiva... Palmeiras.",
    "6 dias depois, vem o jogo que vale o título.|Contra o São Paulo.",
    "20 de setembro,|Pacaembu lotado.",
    "E o Palmeiras entra em campo...|carregando a bandeira do Brasil.",
    "A ideia foi de um capitão do Exército,|Adalberto Mendes.",
    "Cláudio abre o placar.|Waldemar de Brito empata.",
    "Del Nero põe 2 a 1. E no 2º tempo,|Echevarrieta faz... 3 a 1.",
    "Aí, pênalti para o Palmeiras.|E Virgílio, do São Paulo, é expulso.",
    "Revoltado com o pênalti e a expulsão...|o São Paulo sai de campo.",
    "O pênalti nem é cobrado. O 3 a 1 vale...|e o Palmeiras é campeão paulista.",
    "6 dias depois de mudar de nome.|E aí... o São Paulo errou em sair?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "ERROU EM SAIR?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [5, 8, 13]
CHECK = [(0, 'campeao', 2), (1, 'decreto', 2), (2, 'patrimonio', 2), (3, 'Paulo', 2), (4, 'novo', 2), (5, 'Palmeiras', 2),
         (6, 'Paulo', 2), (7, 'lotado', 2), (8, 'Brasil', 2), (9, 'Mendes', 2), (10, 'empata', 2), (11, 'um', 2),
         (12, 'expulso', 2), (13, 'campo', 2), (14, 'paulista', 2), (15, 'sair', 2)]


def SFX(s):
    T = lambda c, w, v=.9, p=170, n=0: s.thunk(s.W(c, w, n) - 3, p, v)
    T(0, 'nome', .9, 180); T(0, 'seis', 1.0, 200); s.ting(s.W(0, 'campeao') - 2, .45)
    T(1, 'Guerra', .9, 170); T(1, 'decreto', 1.0, 200)
    T(2, 'Eixo', .9, 180); T(2, 'patrimonio', 1.0, 210)
    T(3, 'marco', .8, 170); T(3, 'Paulo', 1.0, 200)
    T(4, 'setembro', .9, 180); T(4, 'novo', 1.0, 200)
    T(5, 'catorze', .9, 180); T(5, 'Palmeiras', 1.0, 210)
    T(6, 'titulo', 1.0, 200); T(6, 'Paulo', .9, 180)
    T(7, 'Vinte', .9, 180); s.rugido(s.W(7, 'lotado') - 2)
    T(8, 'Brasil', 1.0, 200)
    T(9, 'capitao', .9, 180); T(9, 'Mendes', .9, 180)
    s.apito(s.W(10, 'Claudio') - 8)
    s.chute(s.W(10, 'abre') - 3); s.rede(s.W(10, 'placar') - 2); s.rugido(s.W(10, 'placar') + 2)
    T(10, 'empata', 1.0, 200)
    T(11, 'dois', 1.0, 200); s.chute(s.W(11, 'Echevarrieta') - 3); s.rede(s.W(11, 'tres') - 3); T(11, 'tres', 1.0, 210)
    s.apito(s.W(12, 'penalti') - 3); T(12, 'expulso', 1.0, 200)
    T(13, 'expulsao', .9, 180); T(13, 'campo', 1.0, 210)
    s.apito(s.W(14, 'vale') - 3, longo=True); s.ting(s.W(14, 'paulista') - 2, .5); s.rugido(s.W(14, 'campeao') + 2)
    T(15, 'nome', .9, 180); T(15, 'sair', 1.0, 200)
