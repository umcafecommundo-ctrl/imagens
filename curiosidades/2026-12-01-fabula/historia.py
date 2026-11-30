"""Formato FÁBULA: "Os mil abraços" (01/12/2026, 11h). Roteiro do doc nº 5 ("5 Fábulas Emocionantes — Roteiros", do Luis).
Tema: amor não se guarda, se passa adiante (avô e neto). Adaptação pedida na tarefa: SEM hospital e SEM doença: o avô fica bem
velhinho e cansado, em casa, na poltrona; nada de morte (o Lipe devolve o abraço e o contador do avô acende de novo).
Moral: "Amor guardado não rende. Amor dado se multiplica." CTA: "Manda pro seu avô." Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['mil', 'abracos', 'abraco', 'pulso', 'contador', 'diminui', 'zero', 'nunca', 'longe', 'especial', 'guardador', 'manga',
          'medalha', 'tchauzinho', 'diferente', 'todo', 'cachorro', 'tres', 'tudo', 'investi', 'guardando', 'velhinho', 'cansado',
          'so', 'devagar', 'ultimo', 'voce', 'subido', 'segredo', 'passa', 'recebe', 'perdem', 'devolveu', 'acendeu', 'quente',
          'novecentos', 'oito', 'sete']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, cada pessoa nasce com só mil abraços pra dar na vida inteira.",
    "No pulso, um contador luminoso mostra quantos ainda faltam. Cada abraço dado, o número diminui.",
    "E quando chega a zero... nunca mais.",
    "Por isso, aqui ninguém abraça à toa. As pessoas se cumprimentam de longe, com aperto de mão. E guardam os abraços pra um dia especial.",
    "O Lipe era o maior guardador de abraços da escola. Olhava o pulso, via novecentos e noventa e sete, e escondia o contador na manga.",
    "Ganhou medalha? Aperto de mão. O melhor amigo mudou de cidade? Tchauzinho, de longe.",
    "Mas o avô do Lipe era diferente. O vô Tonico abraçava todo mundo.",
    "O padeiro. O carteiro. A vizinha do lado. Até o cachorro da rua ganhava abraço.",
    "Um dia, o Lipe olhou o pulso do avô e levou um susto. Só restavam três.",
    "Vô, você gastou tudo! E agora?",
    "Gastei não, Lipe. Investi.",
    "O Lipe não entendeu nada. E continuou guardando os dele.",
    "Os anos foram passando. O vô Tonico ficou bem velhinho e cansado. Quase não saía mais da poltrona.",
    "Numa tarde, o Lipe foi visitar o avô. E viu que o contador dele mostrava um só.",
    "O avô sorriu e abriu os braços, bem devagar.",
    "Eu guardei o último pra você.",
    "Os dois se abraçaram bem forte. E o contador do avô foi pra zero.",
    "O Lipe olhou o próprio pulso, esperando ver um a menos. Mas o número tinha subido. Novecentos e noventa e oito.",
    "Foi aí que ele entendeu o segredo do avô. Abraço dado não some. Ele passa pra quem recebe.",
    "Os abraços que a gente guarda... esses, sim, se perdem.",
    "Então o Lipe abriu os braços e devolveu um abraço pro avô. E o contador do vô Tonico acendeu de novo.",
    "Desde aquele dia, o Lipe nunca mais guardou um abraço. Abraçou a mãe, o pai, o amigo, o padeiro e até o cachorro.",
    "E a cidade inteira começou a ficar mais quentinha.",
    "Amor guardado não rende. Amor dado se multiplica.",
]
FALA_TIKTOK = "Manda pro seu avô."
CTA_TEXTO = "MANDA PRO SEU AVÔ"
TWIST = 15
FLASH = []
CHECK = [(0, 'mil', 6), (1, 'pulso', 6), (1, 'diminui', 6), (2, 'zero', 6), (3, 'mao', 6), (4, 'manga', 6), (5, 'medalha', 6),
         (6, 'Tonico', 6), (7, 'cachorro', 6), (8, 'tres', 4), (9, 'tudo', 4), (10, 'Investi', 4), (12, 'poltrona', 6), (13, 'so', 4),
         (14, 'devagar', 6), (15, 'ultimo', 4), (16, 'zero', 6), (17, 'oito', 4), (18, 'recebe', 6), (19, 'perdem', 6),
         (20, 'acendeu', 6), (21, 'cachorro', 6), (22, 'quentinha', 6)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (12, 'triste'), (17, 'inspiradora')])


def SFX(s):
    s.ting(s.W(0, 'mil'), .25)
    s.ting(s.W(1, 'diminui'), .2)
    s.thunk(s.W(2, 'zero') - 2, 110, .35)
    s.whoosh(s.W(4, 'manga') - 4, .35, .3)
    s.ting(s.W(5, 'medalha'), .2)
    s.ting(s.W(8, 'tres'), .3)
    s.ting(s.W(13, 'so'), .3)
    s.thunk(s.W(16, 'zero') - 2, 140, .2)
    s.trill(s.W(17, 'subido'), .8, .12)
    s.ting(s.W(20, 'acendeu'), .35)
    s.trill(s.W(22, 'quentinha'), .9, .1)
