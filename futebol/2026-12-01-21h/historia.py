"""anima.futebol — 01/12/2026 21h — BASTIDORES · EP. 12 — Leonardo Jardim deixa o Flamengo (fato novo após o EP. 9, "Jardim fica?").
Fontes (ver fatos.txt): 365Scores/Itatiaia (01/12), Rádio Manchete Rio (01/12), Mix Vale (01/12), ESPN e Flashscore (março/2026).
Chegou em março, campeão carioca e brasileiro; decidiu sair mesmo com contrato até o fim de 2027 (cláusula sem multa);
despedida x Chapecoense qua 2/12 21h30 no Maracanã; anúncio oficial depois do jogo; substituto não definido.
Sem escudos/logos: times por plaquinhas e cores; técnico e jogadores são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'FLAMENGO  ·  BASTIDORES'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "O Leonardo Jardim tinha que ficar no Flamengo? Olha isso.",
    "Ele chegou em março e ganhou o Carioca e o Brasileirão.",
    "Mesmo assim, segundo a imprensa, ele decidiu sair.",
    "O contrato ia até dois mil e vinte e sete... mas sem multa pra sair.",
    "A despedida é quarta, contra a Chapecoense, no Maracanã.",
    "E quem vem agora? O Flamengo ainda não definiu.",
]
CAPTXT = [
    "O Leonardo Jardim tinha que|ficar no Flamengo? Olha isso.",
    "Ele chegou em março e ganhou|o Carioca e o Brasileirão.",
    "Mesmo assim, segundo a imprensa,|ele decidiu sair.",
    "O contrato ia até 2027...|mas sem multa pra sair.",
    "A despedida é quarta, contra|a Chapecoense, no Maracanã.",
    "E quem vem agora?|O Flamengo ainda não definiu.",
]
FALA_TIKTOK = "Comenta sim ou não."
CTA_TEXTO = "ERA PRA FICAR?"
CTA_PALAVRA = 'SIM ou NÃO'
TWIST = 2
FLASH = [1, 4]
CHECK = [(0, 'Jardim', 4), (0, 'ficar', 4), (0, 'Flamengo', 4), (1, 'marco', 4), (1, 'Carioca', 4), (1, 'Brasileirao', 4),
         (2, 'imprensa', 4), (2, 'sair', 4), (3, 'contrato', 4), (3, 'sete', 4), (3, 'multa', 4),
         (4, 'despedida', 4), (4, 'Chapecoense', 4), (4, 'Maracana', 4), (5, 'vem', 4), (5, 'definiu', 4)]


def SFX(s):
    s.thunk(0, 150, .8)
    s.thunk(s.W(0, 'ficar') - 3, 170, .9)
    s.thunk(s.W(1, 'Carioca') - 3, 160, .8); s.thunk(s.W(1, 'Brasileirao') - 3, 180, 1.0); s.rugido(s.W(1, 'Brasileirao'), 1.4, .35)
    s.thunk(s.W(2, 'decidiu') - 3, 170, .9); s.ting(s.W(2, 'sair'), .3)
    s.thunk(s.W(3, 'sete') - 3, 180, 1.0); s.thunk(s.W(3, 'multa') - 3, 170, .9)
    s.apito(s.W(4, 'despedida') - 4); s.thunk(s.W(4, 'Chapecoense') - 3, 160, .8); s.thunk(s.W(4, 'Maracana') - 3, 170, .9)
    s.thunk(s.W(5, 'vem') - 3, 170, .9); s.apito(s.W(5, 'definiu') - 4, longo=True)
