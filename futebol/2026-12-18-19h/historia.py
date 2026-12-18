"""anima.futebol — 18/12/2026 19h — HISTÓRIA · EP. 5 (só registro interno; sem rótulo na tela). Teste HISTÓRIA (MUDANÇAS DE 13/12).
O "Jogo das Barricas" de 1938: Corinthians e Palestra jogaram e a renda foi pro São Paulo. Ajuda de rival ou lenda? Os 2 lados, cada um atribuído.
Fontes (ver fatos.txt): palmeiras.com.br (Rivais Solidários; 70 anos da Arrancada Heroica), Wikipedia (Derby Paulista), Arquibancada Tricolor (2 textos).
Sem escudos/logos: times por plaquinhas e cores; personagens são bonecos genéricos."""

VOZ = 'pt-BR-AntonioNeural'; RATE = '+18%'
ARROBA = ''
SELO = 'TORNEIO DE 1938  ·  JOGO DAS BARRICAS'
SELO_CORES = ((22, 92, 52), (255, 255, 255))
MUSICA = False

LINES = [
    "Corinthians e Palmeiras entraram em campo... e o dinheiro foi pro São Paulo.",
    "Foi em mil novecentos e trinta e oito, num torneio de quatro clubes.",
    "Corinthians, Palestra Itália, que hoje é o Palmeiras, Portuguesa... e São Paulo.",
    "O site oficial do Palmeiras diz que o São Paulo estava... à beira da falência.",
    "E que toda a renda do clássico foi para o tricolor.",
    "Conta a história que a torcida jogava dinheiro em barris... as barricas.",
    "Por isso, o jogo ficou conhecido como... Jogo das Barricas.",
    "Em campo, Corinthians e Palestra empataram... e a vaga saiu nos escanteios.",
    "O São Paulo caiu pra Portuguesa... que perdeu a final pro Corinthians.",
    "Só que, do lado do São Paulo, tem gente que diz: é lenda.",
    "O site Arquibancada Tricolor admite aperto... mas diz que falar em falência é absurdo.",
    "E explica: naquela época, a renda ficava com quem organizava o torneio.",
    "E quem organizou... foi o São Paulo.",
    "No fim, o torneio existiu e a renda ficou com o São Paulo. Nisso, os dois lados concordam.",
    "As barricas e a falência... nenhum lado provou.",
    "Foi ajuda de rival... ou é lenda?",
]
CAPTXT = [
    "Corinthians e Palmeiras entraram em campo...|e o dinheiro foi pro São Paulo.",
    "Foi em 1938,|num torneio de 4 clubes.",
    "Corinthians, Palestra Itália (hoje Palmeiras),|Portuguesa... e São Paulo.",
    "O site oficial do Palmeiras diz que o São Paulo|estava... à beira da falência.",
    "E que toda a renda do clássico|foi para o tricolor.",
    "Conta a história que a torcida jogava|dinheiro em barris... as barricas.",
    "Por isso, o jogo ficou conhecido como...|Jogo das Barricas.",
    "Em campo, Corinthians e Palestra empataram...|e a vaga saiu nos escanteios.",
    "O São Paulo caiu pra Portuguesa...|que perdeu a final pro Corinthians.",
    "Só que, do lado do São Paulo,|tem gente que diz: é lenda.",
    "O site Arquibancada Tricolor admite aperto...|mas diz que falar em falência é absurdo.",
    "E explica: naquela época, a renda ficava|com quem organizava o torneio.",
    "E quem organizou...|foi o São Paulo.",
    "No fim, o torneio existiu e a renda ficou com o São Paulo.|Nisso, os dois lados concordam.",
    "As barricas e a falência...|nenhum lado provou.",
    "Foi ajuda de rival...|ou é lenda?",
]
FALA_TIKTOK = "Comenta ajuda ou lenda."
CTA_TEXTO = "AJUDA OU LENDA?"
CTA_PALAVRA = 'AJUDA ou LENDA'
FLASH = [6, 12]
CHECK = [(0, 'Sao', 4), (1, 'oito', 4), (2, 'Palestra', 4), (3, 'falencia', 4), (4, 'renda', 4), (5, 'barris', 4), (6, 'Barricas', 4), (7, 'escanteios', 4),
         (8, 'Portuguesa', 4), (8, 'Corinthians', 4), (9, 'lenda', 2), (10, 'absurdo', 2), (11, 'organizava', 4), (12, 'Paulo', 4), (13, 'concordam', 2), (14, 'provou', 2), (15, 'lenda', 2)]


def SFX(s):
    T = lambda c, w, v=.9, p=170, n=0: s.thunk(s.W(c, w, n) - 3, p, v)
    s.apito(s.W(0, 'campo') - 4); T(0, 'dinheiro', 1.0, 180); T(0, 'Paulo', 1.0, 190)
    T(1, 'oito', 1.0, 180); T(1, 'quatro', .9)
    T(2, 'Corinthians', .7, 160); T(2, 'Palestra', .7, 160); T(2, 'Portuguesa', .7, 160); T(2, 'Paulo', .9, 180)
    T(3, 'Palmeiras', .8, 160); T(3, 'falencia', 1.0, 190)
    T(4, 'toda', .9); T(4, 'tricolor', 1.0, 180)
    T(5, 'barris', 1.0, 180); T(5, 'barricas', .9)
    T(6, 'Barricas', 1.0, 190)
    s.apito(s.W(7, 'campo') - 3); T(7, 'empataram', .9); T(7, 'escanteios', 1.0, 180)
    T(8, 'Portuguesa', .9); T(8, 'Corinthians', 1.0, 180)
    T(9, 'lenda', 1.0, 190)
    T(10, 'aperto', .8, 160); T(10, 'absurdo', 1.0, 180)
    T(11, 'renda', .9); T(11, 'organizava', .9)
    s.ting(s.W(12, 'Paulo') - 2, .35); T(12, 'Paulo', 1.0, 190)
    T(13, 'existiu', .9); s.ting(s.W(13, 'concordam') - 2, .3)
    T(14, 'barricas', .8, 160); T(14, 'provou', 1.0, 180)
    T(15, "rival", .8, 160); T(15, 'lenda', .9)
