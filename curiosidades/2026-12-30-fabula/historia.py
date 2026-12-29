"""Formato FÁBULA: "O irmão copião" (30/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, quem admira alguém anda igualzinho a ele. Tema: o irmão pequeno (Nino, 5 anos).
Piada nos 5 s: "Meu irmão anda igualzinho a mim. Ele tropeça até no mesmo buraco!"; o cachorro que admira o carteiro anda em duas patas.
Pista: o pulinho do Lipe escapa até no rebolado treinado no espelho, e o pai diz "Esse pulinho tem dono, filho".
Conflito: no recreio a turma do Rafa ri ("Olha o canguru e o filhote!") e o Lipe: "Para de me copiar, Nino!"; o Nino perde o pulinho.
Reviravolta: no vídeo antigo da família, o Nino com um ano dá os primeiros passos com um pulinho (pra não cair) e o Lipe, com quatro,
começa a pular igualzinho: o pulinho nunca foi do Lipe, era do Nino; o Lipe admirava o irmão desde o primeiro passo.
2ª virada (engraçada): na semana seguinte quem chega dando pulinho é o Rafa. Moral: "Às vezes, quem te copia foi quem te ensinou."
Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['admira', 'igualzinho', 'irmao', 'buraco', 'cachorro', 'carteiro', 'patas', 'conta', 'tras', 'rebola', 'rafa',
          'nino', 'cinco', 'pulinho', 'passos', 'pao', 'banheiro', 'copiar', 'espelho', 'rebolado', 'jeito', 'dono',
          'chance', 'canguru', 'filhote', 'vermelho', 'sozinho', 'videos', 'primeiros', 'cair', 'quatro', 'lipe',
          'gelou', 'dele', 'primeiro', 'falei', 'cama', 'ensina', 'primeiro', 'lado', 'semana', 'copia', 'ensinou']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'

LINES = [
    "Nesta cidade, quem admira alguém anda igualzinho a ele.",
    "E o Lipe tinha um problema: Meu irmão anda igualzinho a mim. Ele tropeça até no mesmo buraco!",
    "Funciona assim: o cachorro da vizinha admira o carteiro. Agora anda em duas patas e entrega até conta de luz.",
    "O pai anda de mão pra trás, igual ao vô. E a escola inteira rebola igual ao Rafa, o mais legal da sala.",
    "Mas atrás do Lipe só andava um: o Nino, o irmão de cinco anos.",
    "E o Lipe tinha um jeito só dele: três passos e um pulinho.",
    "Lá vinha o Nino atrás: três passos e um pulinho. Na fila do pão, na escola, até no banheiro.",
    "O Lipe bufava: Para de me copiar! E o Nino ria e pulava de novo.",
    "O Lipe queria mesmo era andar igual ao Rafa. Treinava o rebolado no espelho todo dia.",
    "Mas, no meio do rebolado, sempre escapava um pulinho. Não tinha jeito.",
    "O pai ria do sofá: Esse pulinho tem dono, filho.",
    "Um dia, o Rafa chamou o Lipe pra andar com a turma dele. Era a grande chance.",
    "Mas lá vinha o Nino atrás, pulando. E a turma caiu na risada: Olha o canguru e o filhote!",
    "O Lipe ficou vermelho e virou pro irmão: Para de me copiar, Nino! Arruma um jeito seu de andar!",
    "O Nino parou. Olhou pro chão. E foi pra casa sozinho, sem pulinho nenhum, arrastando o pé.",
    "Naquela noite, era dia de ver os vídeos antigos da família. Todo mundo no sofá, menos o Nino.",
    "Na tela, apareceu um vídeo: o Nino, com um ano, dando os primeiros passos.",
    "Um, dois, três passos e um pulinho. Ele ainda não sabia andar. Pulava pra não cair.",
    "E, logo atrás, um menino de quatro anos batia palma e pulava igualzinho. Era o Lipe.",
    "O Lipe gelou. O pulinho nunca foi dele. Era do Nino.",
    "Nesta cidade, quem admira alguém anda igual. E o Lipe admirava o irmão desde o primeiro passo.",
    "O pai apertou o ombro dele: Eu te falei. Esse pulinho tem dono.",
    "O Lipe correu pro quarto. O Nino estava encolhido na cama.",
    "Nino, me ensina a andar? O Nino fungou: Mas eu que copio você. E o Lipe: Não. Eu que copiei você primeiro.",
    "No dia seguinte, os dois foram pra escola lado a lado. Três passos e um pulinho.",
    "A turma riu de novo. Mas, na semana seguinte, quem chegou dando pulinho foi o Rafa.",
    "Às vezes, quem te copia foi quem te ensinou.",
]
FALA_TIKTOK = "Manda pro seu irmão que sempre te copiou. Ele vai entender o pulinho."
CTA_TEXTO = "MANDA PRO IRMÃO QUE TE COPIAVA"
TWIST = 16
FLASH = [19]
CAUDA = {14: .4, 19: .4}
CHECK = [(0, 'admira', 4), (1, 'buraco', 4), (2, 'patas', 4), (3, 'Rafa', 4), (4, 'cinco', 4), (5, 'pulinho', 4), (6, 'banheiro', 4),
         (7, 'copiar', 4), (8, 'espelho', 4), (9, 'pulinho', 4), (10, 'dono', 4), (11, 'chance', 4), (12, 'canguru', 4), (13, 'Nino', 4),
         (14, 'sozinho', 4), (15, 'sofa', 4), (16, 'passos', 4), (17, 'cair', 4), (18, 'Lipe', 4), (19, 'Nino', 4), (20, 'passo', 4),
         (21, 'dono', 4), (22, 'cama', 4), (23, 'primeiro', 4), (24, 'lado', 4), (25, 'Rafa', 4), (26, 'ensinou', 4)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (13, 'triste'), (22, 'inspiradora')])


def SFX(s):
    W = s.W
    s.ting(W(0, 'igualzinho'), .3)
    s.thunk(W(1, 'buraco'), 140, .35)
    s.trill(W(2, 'patas'), .4, .1); s.ting(W(2, 'luz'), .25)
    s.whoosh(W(3, 'rebola'), .4, .1)
    s.ting(W(4, 'Nino'), .3)
    s.ting(W(5, 'pulinho'), .3)
    s.ting(W(6, 'pulinho'), .3)
    s.trill(W(7, 'pulava'), .4, .1)
    s.whoosh(W(8, 'espelho'), .4, .1)
    s.ting(W(9, 'pulinho'), .35)
    s.ting(W(10, 'dono'), .25)
    s.whoosh(W(11, 'chance'), .4, .12)
    s.trill(W(12, 'canguru'), .5, .12)
    s.thunk(W(13, 'copiar'), 110, .5)
    s.whoosh(W(14, 'sozinho'), .5, .14)
    s.whoosh(W(16, 'video'), .4, .1)
    s.ting(W(17, 'pulinho'), .35)
    s.trill(W(18, 'Lipe'), .4, .1)
    s.whoosh(W(19, 'gelou'), .5, .14)
    s.whoosh(W(20, 'passo'), .5, .12)
    s.ting(W(23, 'primeiro'), .25)
    s.ting(W(24, 'pulinho'), .3)
    s.trill(W(25, 'Rafa'), .45, .1)
    s.ting(W(26, 'ensinou'), .25)
