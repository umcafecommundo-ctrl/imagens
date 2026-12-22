"""anima.futebol — 22/12/2026 12h — HISTÓRIA · EP. 9 (só registro interno; sem rótulo na tela).
Denílson: o jogador mais caro do mundo em 1998 era brasileiro... e não era o Ronaldo.
Fontes (ver fatos.txt): Wikipedia (en), Planet Football (31/07/2023), Goal (05/12/2022), FourFourTwo (25/10/2025), RPP.
Sem escudos/logos: clubes por plaquinhas e cores; personagens são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'FUTEBOL  ·  1998'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Em mil novecentos e noventa e oito, o jogador mais caro do mundo era brasileiro... e não era o Ronaldo.",
    "Era o Denílson, atacante do São Paulo.",
    "Na Copa de noventa e oito, ele jogou todos os jogos do Brasil... até a final.",
    "O Betis, da Espanha, pagou por ele... vinte e um milhões e meio de libras.",
    "Recorde mundial... mais até do que a Inter tinha pago pelo Ronaldo.",
    "E ainda deu a ele um contrato de... dez anos.",
    "Na primeira temporada: trinta e cinco jogos no Espanhol... e só dois gols.",
    "Na segunda, piora: o Betis é rebaixado.",
    "E o Denílson volta emprestado pro Brasil... pro Flamengo.",
    "Fim da história? Ainda não.",
    "Em dois mil e dois, Denílson é campeão do mundo com a Seleção.",
    "Saindo do banco em todos os jogos que disputou.",
    "No Betis, ele fica até dois mil e cinco... sete dos dez anos de contrato.",
    "E sai para o Bordeaux, da França.",
    "E em dois mil e nove, faz um teste no Bolton, da Inglaterra...",
    "e não é contratado.",
    "O ex-jogador mais caro do mundo... recusado num teste.",
    "Pra você, o Betis fez bom negócio?",
]
CAPTXT = [
    "Em 1998, o jogador mais caro do mundo era brasileiro...|e não era o Ronaldo.",
    "Era o Denílson,|atacante do São Paulo.",
    "Na Copa de 98, ele jogou todos os jogos|do Brasil... até a final.",
    "O Betis, da Espanha, pagou por ele...|21,5 milhões de libras.",
    "Recorde mundial... mais até do que|a Inter tinha pago pelo Ronaldo.",
    "E ainda deu a ele|um contrato de... 10 anos.",
    "Na primeira temporada: 35 jogos no Espanhol...|e só 2 gols.",
    "Na segunda, piora:|o Betis é rebaixado.",
    "E o Denílson volta emprestado pro Brasil...|pro Flamengo.",
    "Fim da história?|Ainda não.",
    "Em 2002, Denílson é campeão do mundo|com a Seleção.",
    "Saindo do banco|em todos os jogos que disputou.",
    "No Betis, ele fica até 2005...|7 dos 10 anos de contrato.",
    "E sai para o Bordeaux,|da França.",
    "E em 2009, faz um teste|no Bolton, da Inglaterra...",
    "e não é contratado.",
    "O ex-jogador mais caro do mundo... recusado num teste.",
    "Pra você, o Betis|fez bom negócio?",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "BOM NEGÓCIO?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [7, 10]
CHECK = [(0, 'Ronaldo', 2), (1, 'Paulo', 2), (2, 'final', 2), (3, 'libras', 2), (4, 'Ronaldo', 2), (5, 'anos', 2), (6, 'gols', 2),
         (7, 'rebaixado', 2), (8, 'Flamengo', 2), (9, 'nao', 2), (10, 'Selecao', 2), (11, 'disputou', 2), (12, 'contrato', 2),
         (13, 'Franca', 2), (14, 'Inglaterra', 2), (15, 'contratado', 2), (16, 'teste', 2), (17, 'negocio', 2)]


def SFX(s):
    T = lambda c, w, v=.9, p=170, n=0: s.thunk(s.W(c, w, n) - 3, p, v)
    T(0, 'oito', .9, 180); T(0, 'caro', .9); T(0, 'brasileiro', 1.0, 190); T(0, 'Ronaldo', 1.0, 200)
    T(1, 'Denilson', 1.0, 190); T(1, 'Paulo', .8, 160)
    T(2, 'Copa', .9); T(2, 'todos', .9, 180); T(2, 'final', 1.0, 190)
    T(3, 'Betis', .9); T(3, 'vinte', 1.0, 190); T(3, 'libras', .9, 180)
    s.ting(s.W(4, 'Recorde') - 2, .35); T(4, 'Recorde', 1.0, 190); T(4, 'Ronaldo', .9, 180)
    T(5, 'contrato', .8, 160); T(5, 'dez', 1.0, 200)
    T(6, 'trinta', .9, 180); T(6, 'dois', 1.0, 200)
    T(7, 'piora', .9); s.apito(s.W(7, 'rebaixado') - 6, longo=True); T(7, 'rebaixado', 1.0, 190)
    T(8, 'Brasil', .8, 160); T(8, 'Flamengo', 1.0, 190)
    T(9, 'Fim', .9); T(9, 'nao', 1.0, 190)
    T(10, 'dois', .9, 180); s.rugido(s.W(10, 'campeao') - 2); T(10, 'campeao', 1.0, 200)
    T(11, 'banco', .9, 170)
    T(12, 'cinco', .9, 180); T(12, 'sete', 1.0, 190)
    T(13, 'Bordeaux', .9, 180)
    T(14, 'nove', .9, 180); T(14, 'Bolton', 1.0, 190)
    T(15, 'nao', 1.0, 200); s.apito(s.W(15, 'contratado') - 2, longo=True)
    s.ting(s.W(16, 'recusado') - 2, .35); T(16, 'recusado', 1.0, 190)
    T(17, 'negocio', .9)
