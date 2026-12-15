"""anima.futebol — 15/12/2026 19h — HISTÓRIA · EP. 2 (só registro interno; sem rótulo na tela). Teste HISTÓRIA (MUDANÇAS DE 13/12).
Brasileiro de 1987: Flamengo campeão da Copa União (Módulo Verde), não jogou o quadrangular; Sport 1x0 Guarani; a Justiça diz Sport.
Resposta no fim: vale a decisão do STF de 2017 (3 a 1), só Sport; a PGR defendeu em fev/2026 os dois campeões.
Fontes (ver fatos.txt): STJ, Migalhas, ConJur, IstoÉ, Band, Lance, Folha PE, Goal, Agência Brasil, CNN Brasil.
Sem escudos/logos: times por plaquinhas e cores; jogadores são bonecos genéricos com placa do nome."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'BRASILEIRO DE 1987  ·  DE QUEM É?'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "A Justiça diz que o Brasileiro de oitenta e sete é do Sport... não do Flamengo.",
    "Mas quem fez a festa no Maracanã naquele ano foi o Flamengo.",
    "Um a zero no Inter, em dezembro... e a Copa União era rubro-negra.",
    "Só que a Copa União era só uma parte do campeonato: o Módulo Verde.",
    "Do outro lado, no Módulo Amarelo, estavam Sport e Guarani.",
    "O regulamento da CBF mandava os dois melhores de cada lado se enfrentarem.",
    "Flamengo e Inter disseram não... e se recusaram a jogar.",
    "Pra eles, o campeonato já estava decidido.",
    "Então Sport e Guarani foram pra decisão, no Recife, em fevereiro de oitenta e oito.",
    "Gol de Marco Antônio... um a zero, e o Sport levou o título.",
    "A briga foi parar na Justiça... e a Justiça deu razão ao Sport.",
    "Em dois mil e onze, a CBF declarou os dois campeões.",
    "Mas a Justiça derrubou essa divisão.",
    "O Flamengo foi até o Supremo. Em dois mil e dezessete, perdeu por três a um.",
    "E este ano a Procuradoria-Geral defendeu, no Supremo, o título pros dois.",
    "Mas a decisão que vale hoje diz que o campeão de oitenta e sete... é só o Sport.",
]
CAPTXT = [
    "A Justiça diz que o Brasileiro de 87|é do Sport... não do Flamengo.",
    "Mas quem fez a festa no Maracanã|naquele ano foi o Flamengo.",
    "1 a 0 no Inter, em dezembro...|e a Copa União era rubro-negra.",
    "Só que a Copa União era só uma parte|do campeonato: o Módulo Verde.",
    "Do outro lado, no Módulo Amarelo,|estavam Sport e Guarani.",
    "O regulamento da CBF mandava os 2 melhores|de cada lado se enfrentarem.",
    "Flamengo e Inter disseram não...|e se recusaram a jogar.",
    "Pra eles, o campeonato|já estava decidido.",
    "Então Sport e Guarani foram pra decisão,|no Recife, em fevereiro de 88.",
    "Gol de Marco Antônio... 1 a 0,|e o Sport levou o título.",
    "A briga foi parar na Justiça...|e a Justiça deu razão ao Sport.",
    "Em 2011, a CBF declarou|os dois campeões.",
    "Mas a Justiça derrubou|essa divisão.",
    "O Flamengo foi até o Supremo.|Em 2017, perdeu por 3 a 1.",
    "E este ano a Procuradoria-Geral defendeu,|no Supremo, o título pros dois.",
    "Mas a decisão que vale hoje diz que|o campeão de 87... é só o Sport.",
]
FALA_TIKTOK = "Comenta Sport ou Flamengo."
CTA_TEXTO = "DE QUEM É?"
CTA_PALAVRA = 'SPORT ou FLAMENGO'
FLASH = [1, 9]
CHECK = [(0, 'Sport', 4), (1, 'Maracana', 4), (2, 'Inter', 4), (3, 'Verde', 4), (4, 'Guarani', 4), (5, 'CBF', 4), (6, 'nao', 4),
         (8, 'Recife', 4), (9, 'Marco', 4), (10, 'Sport', 4), (11, 'CBF', 4), (12, 'derrubou', 4), (13, 'tres', 4), (14, 'titulo', 4), (15, 'Sport', 4)]


def SFX(s):
    s.thunk(s.W(0, 'Sport') - 3, 180, 1.0); s.thunk(s.W(0, 'Flamengo') - 3, 160, .8)
    s.rugido(s.W(1, 'Maracana') - 3)
    s.chute(s.W(2, 'Um') + 1); s.rede(s.W(2, 'Inter') - 2); s.apito(s.W(2, 'Uniao') - 3, longo=True)
    s.thunk(s.W(3, 'parte') - 3, 160, .8); s.thunk(s.W(3, 'Verde') - 3, 170, .9)
    s.thunk(s.W(4, 'Sport') - 3, 170, .9); s.thunk(s.W(4, 'Guarani') - 3, 170, .9)
    s.thunk(s.W(5, 'enfrentarem') - 3, 170, .9)
    s.thunk(s.W(6, 'nao') - 3, 180, 1.0)
    s.thunk(s.W(7, 'decidido') - 3, 160, .8)
    s.apito(s.W(8, 'decisao') - 3); s.thunk(s.W(8, 'oito') - 3, 160, .8)
    s.chute(s.W(9, 'Marco') - 3); s.rede(s.W(9, 'um') - 2); s.rugido(s.W(9, 'zero'))
    s.thunk(s.W(10, 'razao') - 3, 180, 1.0)
    s.thunk(s.W(11, 'onze') - 3, 160, .8); s.thunk(s.W(11, 'dois', 1) - 3, 170, .9)
    s.thunk(s.W(12, 'derrubou') - 3, 180, 1.0)
    s.thunk(s.W(13, 'Supremo') - 3, 160, .8); s.thunk(s.W(13, 'tres') - 3, 180, 1.0)
    s.thunk(s.W(14, 'titulo') - 3, 170, .9)
    s.ting(s.W(15, 'Sport') - 2, .3); s.thunk(s.W(15, 'Sport') - 3, 180, 1.0)
