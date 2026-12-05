"""Formato FÁBULA: "A chuva de penas" (06/12/2026, 11h). ORIGINAL (os 5 roteiros do doc já saíram). Primeira com as MUDANÇAS DE 05/12.
Premissa: nesta cidade, toda vez que alguém pensa em você, cai uma pena na sua cabeça. Tema: a avó que pensa na gente todo dia (vó Cida).
Pistas no meio: a chuva mais forte cai sempre às cinco da tarde; a vó pede o saco de penas toda sexta; na vó não cai pena nenhuma.
Reviravolta: as penas eram todas da vó (ela pensava nele todo dia às cinco) e ela costurava com elas um cobertor; quando ele jogou o saco
fora e gritou "chega", ela achou que ele tinha cansado dela e parou. Nela nunca caía pena porque ninguém pensava nela.
Moral: "Tem alguém que pensa em você todo dia. Hoje, pensa nela de volta." CTA: "Manda pra sua vó e faz chover pena nela."
Voz ElevenLabs Marcio (eleven_v3). Cenas no cenas.jsx (Remotion)."""
import sys, os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'desenho'))
from fabula import trilha

CHAVES = ['pena', 'penas', 'problema', 'demais', 'travesseiro', 'explodiu', 'espirrou', 'cacarejar', 'cinquenta', 'cinco',
          'quem', 'cachorro', 'vo', 'saco', 'nenhuma', 'chega', 'nada', 'leve', 'cobertor', 'todas', 'bebe', 'eu',
          'parei', 'esquece', 'forca', 'colo', 'cem', 'riu']
MUSICA = True
MUSICA_NIVEL = .14
STING = False
VOZ = 'pt-BR-AntonioNeural'; RATE = '+2%'; PITCH = '-2Hz'   # só se precisar voltar para a voz reserva

LINES = [
    "Nesta cidade, toda vez que alguém pensa em você, cai uma pena na sua cabeça.",
    "E o Lipe tinha um problema: caía pena demais.",
    "Ele acordava parecendo um travesseiro que explodiu.",
    "Na escola, espirrou no meio da prova, e voou pena pra todo lado.",
    "A turma inteira começou a cacarejar.",
    "Os outros meninos ganhavam uma pena por semana. O Lipe ganhava cinquenta por dia.",
    "E a chuva mais forte caía sempre às cinco da tarde. Em ponto.",
    "Mãe, quem é que pensa tanto em mim? E a mãe só sorriu: Não sou só eu, filho.",
    "Ele desconfiou da professora, do padeiro, até do cachorro do vizinho.",
    "Toda sexta, ele passava correndo na casa da vó Cida, pra deixar um saco com as penas da semana.",
    "Junta pra mim, meu amor, ela pedia. E ele nunca perguntou pra quê.",
    "Mas o Lipe reparou numa coisa estranha. No telhado da vó, no quintal, no cabelo branquinho dela, não tinha pena nenhuma.",
    "Um dia, cansado, ele jogou o saco no lixo e gritou pro céu: Chega de pena!",
    "Às cinco da tarde, não caiu nada. Nem no dia seguinte. Nem no outro.",
    "No começo, ele comemorou. Depois, a cabeça dele começou a ficar leve demais.",
    "Na sexta, ele correu até a casa da vó.",
    "Ela estava no quarto, costurando. Em cima da cama, tinha um cobertor enorme, fofinho, feito de penas.",
    "Eram as penas dele. Todas. Desde que ele era bebê.",
    "Sabe quem mandava essas penas, Lipe? Era eu. Todo dia, às cinco, eu pensava em você.",
    "Essa semana, eu achei que você tinha cansado de mim. Aí eu parei.",
    "Vó, por que nunca cai pena em você? Ela deu de ombros: Vó a gente esquece fácil, meu amor.",
    "O Lipe fechou os olhos e pensou nela com força. No bolo de fubá. Nas histórias antes de dormir. No colo.",
    "E caiu uma pena na cabeça da vó. Depois dez. Depois cem.",
    "Ela riu tanto que ficou parecendo um travesseiro que explodiu.",
    "Tem alguém que pensa em você todo dia. Hoje, pensa nela de volta.",
]
FALA_TIKTOK = "Manda pra sua vó e faz chover pena nela."
CTA_TEXTO = "MANDA PRA SUA VÓ"
TWIST = 18
FLASH = []
CHECK = [(0, 'pena', 6), (1, 'demais', 6), (2, 'travesseiro', 6), (3, 'espirrou', 6), (4, 'cacarejar', 6), (5, 'cinquenta', 6),
         (6, 'cinco', 6), (9, 'saco', 6), (11, 'nenhuma', 6), (12, 'chega', 6), (16, 'cobertor', 6), (18, 'eu', 6),
         (20, 'esquece', 6), (22, 'cem', 6)]


def TRILHA(SC, N, SR):
    return trilha(SC, N, SR, [(0, 'misteriosa'), (12, 'triste'), (21, 'inspiradora')])


def SFX(s):
    s.ting(s.W(0, 'pena'), .25)
    s.whoosh(s.W(2, 'explodiu') - 4, .35, .3)
    s.thunk(s.W(3, 'espirrou'), 140, .3)
    s.whoosh(s.W(3, 'voou') - 3, .3, .3)
    s.ting(s.W(6, 'cinco'), .3)
    s.thunk(s.W(12, 'lixo'), 110, .35)
    s.thunk(s.W(15, 'correu'), 130, .25)
    s.ting(s.W(16, 'cobertor'), .25)
    s.ting(s.W(22, 'pena'), .3)
    s.trill(s.W(22, 'cem'), .7, .12)
