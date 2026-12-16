"""anima.futebol — 16/12/2026 19h — HISTÓRIA · EP. 3 (só registro interno; sem rótulo na tela). Teste HISTÓRIA (MUDANÇAS DE 13/12).
Caso Héverton (Portuguesa 2013), 13 anos do julgamento no STJD. Virada: se só o Flamengo fosse punido, cairia o Flamengo.
Resposta no fim: o Ministério Público investigou se foi de propósito e arquivou por falta de provas.
Fontes (ver fatos.txt): Monitor Mercantil, Migalhas, JB, Trivela, RSSSF, Wikipedia, Terra, Lance, PUC-SP, Folha PE, Gazeta Esportiva.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos com placa do nome."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRÃO 2013  ·  CASO HÉVERTON'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Um jogador entrou aos trinta e dois do segundo tempo... e a Portuguesa foi rebaixada.",
    "Última rodada do Brasileirão de dois mil e treze: Portuguesa e Grêmio, no Canindé.",
    "Zero a zero. A Lusa fecha com quarenta e oito pontos... e se salva em campo.",
    "Só que o Héverton, que saiu do banco, não podia jogar.",
    "Dois dias antes, ele tinha pegado dois jogos de suspensão... e só tinha cumprido um.",
    "A Portuguesa disse que não foi avisada a tempo.",
    "Não adiantou. Há exatos treze anos, o tribunal tirou quatro pontos da Lusa.",
    "De quarenta e oito pra quarenta e quatro... Série B.",
    "E o Fluminense, que tinha caído em campo, ficou na Série A.",
    "Mas tem uma conta que pouca gente lembra.",
    "O Flamengo também perdeu quatro pontos, por escalar o André Santos suspenso.",
    "Terminou com quarenta e cinco... só um a mais que a Lusa.",
    "Ou seja: se só o Flamengo fosse punido... quem caía era o Flamengo.",
    "Hoje, a Portuguesa está na Série D.",
    "E foi de propósito? O Ministério Público investigou... e arquivou, por falta de provas.",
]
CAPTXT = [
    "Um jogador entrou aos 32 do 2º tempo...|e a Portuguesa foi rebaixada.",
    "Última rodada do Brasileirão de 2013:|Portuguesa e Grêmio, no Canindé.",
    "0 a 0. A Lusa fecha com 48 pontos...|e se salva em campo.",
    "Só que o Héverton, que saiu do banco,|não podia jogar.",
    "Dois dias antes, ele tinha pegado 2 jogos|de suspensão... e só tinha cumprido 1.",
    "A Portuguesa disse que|não foi avisada a tempo.",
    "Não adiantou. Há exatos 13 anos,|o tribunal tirou 4 pontos da Lusa.",
    "De 48 pra 44...|Série B.",
    "E o Fluminense, que tinha caído em campo,|ficou na Série A.",
    "Mas tem uma conta|que pouca gente lembra.",
    "O Flamengo também perdeu 4 pontos,|por escalar o André Santos suspenso.",
    "Terminou com 45...|só 1 a mais que a Lusa.",
    "Ou seja: se só o Flamengo fosse punido...|quem caía era o Flamengo.",
    "Hoje, a Portuguesa|está na Série D.",
    "E foi de propósito? O Ministério Público|investigou... e arquivou, por falta de provas.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "FOI JUSTO?"
CTA_PALAVRA = 'SIM ou NÃO'
FLASH = [7, 12]
CHECK = [(0, 'rebaixada', 4), (1, 'Gremio', 4), (2, 'oito', 4), (3, 'jogar', 4), (4, 'cumprido', 4), (5, 'avisada', 4), (6, 'quatro', 4),
         (7, 'Serie', 4), (8, 'ficou', 4), (9, 'conta', 4), (10, 'Andre', 4), (11, 'cinco', 4), (12, 'caia', 4), (13, 'Serie', 4), (14, 'arquivou', 4)]


def SFX(s):
    s.thunk(s.W(0, 'trinta') - 3, 170, .9); s.thunk(s.W(0, 'rebaixada') - 3, 180, 1.0)
    s.apito(s.W(1, 'rodada') - 3); s.thunk(s.W(1, 'Gremio') - 3, 160, .8)
    s.apito(s.W(2, 'Zero') + 2, longo=True); s.thunk(s.W(2, 'oito') - 3, 180, 1.0); s.rugido(s.W(2, 'salva') - 3)
    s.thunk(s.W(3, 'Heverton') - 3, 160, .8); s.thunk(s.W(3, 'jogar') - 3, 180, 1.0)
    s.thunk(s.W(4, 'dois', 1) - 3, 170, .9); s.thunk(s.W(4, 'cumprido') - 3, 180, 1.0)
    s.thunk(s.W(5, 'avisada') - 3, 160, .8)
    s.thunk(s.W(6, 'treze') - 3, 160, .8); s.thunk(s.W(6, 'quatro') - 3, 190, 1.0)
    s.thunk(s.W(7, 'quatro') - 3, 180, 1.0); s.thunk(s.W(7, 'Serie') - 3, 190, 1.0)
    s.thunk(s.W(8, 'ficou') - 3, 170, .9)
    s.ting(s.W(9, 'conta') - 2, .3)
    s.thunk(s.W(10, 'quatro') - 3, 180, 1.0); s.thunk(s.W(10, 'Andre') - 3, 160, .8)
    s.thunk(s.W(11, 'cinco') - 3, 170, .9); s.thunk(s.W(11, 'um') - 3, 160, .8)
    s.thunk(s.W(12, 'so') - 3, 160, .8); s.thunk(s.W(12, 'caia') - 3, 190, 1.0)
    s.thunk(s.W(13, 'Serie') - 3, 180, 1.0)
    s.thunk(s.W(14, 'investigou') - 3, 160, .8); s.ting(s.W(14, 'arquivou') - 2, .3); s.thunk(s.W(14, 'arquivou') - 3, 180, 1.0)
