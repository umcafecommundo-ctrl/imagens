# ROTINA do Anima Futebol (versão 29/11/2026 — animação no Remotion; mudanças pedidas pelo Luis)

Página "Anima Futebol": @anima.futebol no Instagram e no TikTok, canal "Anima Futebol" no YouTube. Tudo em português do Brasil.
Publicação AUTOMÁTICA pelo Metricool (brandId/blogId "7958170", timezone "America/Sao_Paulo", autoPublish true), sem aprovação
manual. Como sai sem revisão, a checagem dos fatos e do vídeo é responsabilidade de quem roda: **na dúvida sobre um fato, não use**.

Há dois modos:
- **PLANEJAR** (tarefa diária ~17:41): monta a agenda do DIA SEGUINTE (não cria tarefas).
- **POST**: faz o desenho e agenda 1 post (chamado pelo EXECUTOR, que roda de hora em hora e lê a agenda).
- **EXECUTOR** (tarefa fixa de hora em hora, HH:05, 07h-23h): pega o slot da agenda daquela hora e roda o MODO POST.

---------------------------------------------------------------------------------------------------
## MUDANÇAS DE 13/12/2026 (aprovadas pelo Luis: teste de 7 dias, agendas de 14/12 a 20/12)
Valem acima de qualquer regra deste arquivo que diga o contrário (inclusive duração, ESQUETE diário e quantidade de prévias).
1. **1 HISTÓRIA por dia** (tipo HISTORIA na agenda, TikTok sim): UMA história curiosa ou polêmica do futebol, com começo, meio e
   resposta no fim. NÃO é boletim nem lista de notícias. Preferir dinheiro e rivalidade (ex. de formato: quanto custou um erro, o
   dia em que um rival ajudou o outro). **60 a 80 s**, 10 a 16 frases; o limite de 30 s e de 4 a 6 frases NÃO vale para ela.
   Pode usar fato antigo. Horário: 12h ou 19h, o que ficar a 1h30 ou mais dos outros; inicio = post - 90 min.
2. **1ª frase = a afirmação ou o número que gera discussão**, já no 1º segundo (capa e voz), sem introdução. A afirmação tem que
   ser verdadeira e provada no próprio vídeo; a regra de 2 fontes por fato continua. A resposta só vem no fim.
3. **Total de 2 a 3 posts por dia**: a HISTÓRIA + até 2 de jogo grande (20 a 30 s). Prévia: no máximo 1 por dia, só de jogo grande,
   e nunca o mesmo "passa ou não passa?" repetido em dois posts. ESQUETE só em dia de final ou clássico.
4. **TikTok**: a HISTÓRIA + no máximo 1 outro. Continua sem rótulo de série/episódio.
5. **Medir em 21/12**: views, taxa de pulo (IGRE30), tempo médio (IGRE24) e compartilhamentos (IGRE21 e TKPO10), HISTÓRIA x demais.

---------------------------------------------------------------------------------------------------
## MUDANÇAS DE 05/12/2026 (aprovadas pelo Luis após a análise das visualizações)
Valem acima de qualquer regra deste arquivo que diga o contrário (inclusive quantidade de posts e séries na tela).
1. **2 a 3 posts por dia** (não mais 4) no Instagram e no YouTube; TikTok continua no máximo 2. Menos posts, só assunto forte:
   europeu, base e Sub-17 só entram se não houver nenhum fato forte do futebol brasileiro ou da Libertadores.
2. **1 ESQUETE por dia** (conta como um dos 2-3 posts; tipo ESQUETE na agenda; de preferência o do jogo principal; tiktok sim):
   dois personagens FIXOS e originais, torcedores rivais, o **BIRA** e o **DUDA** (mesmo rosto e cabelo em todos os vídeos; a camisa
   leva as cores dos times do assunto). Diálogo curto e bem-humorado sobre fatos checados, 20 a 30 s, com placa do nome de quem fala
   na 1ª aparição e boca mexendo em quem fala. Começa já na provocação (sem narrador explicando) e termina pedindo comentário de 1
   palavra. Valem as regras de sempre: sem escudo, mascote oficial, jogador real desenhado, aposta ou ofensa a torcida; sem humor em
   assunto de briga, violência ou tragédia. Primeiro esquete: final da Copa do Brasil, Grêmio x Palmeiras (05/12, véspera).
   Rostos fixos: `BIRA` e `DUDA` em `remotion/src/kit/futebol.jsx` (camisa = `camisa={time('X').cores}`); voz de cada um por frase com
   `VOZ_LINHA` no historia.py (Bira grave, Duda agudo). Modelo: `futebol/2026-12-05-17h/` (1º esquete).
3. **SEM RÓTULO DE SÉRIE (teste de 05/12 a 11/12)**: não mostrar "SÉRIE · EP. N" na 1ª cena, na capa nem nas legendas; trocar a frase
   "pra não perder o próximo episódio" por "Segue @anima.futebol". O 1º quadro abre direto no fato ou na provocação (o rosto em close
   continua). A série segue só no registro interno (agenda, temas.txt, series.txt).
4. **O QUE MEDIR**: no passo 1b, registrar também a taxa de pulo do Reel (IGRE30) e os compartilhamentos (IGRE21) em
   futebol/metricas.txt. Referência de 20/11 a 04/12: pulo ~38% (antes ~32%). No planejamento de 12/12, comparar o teste com isso
   e avisar o Luis do resultado com PushNotification.

---------------------------------------------------------------------------------------------------
## MUDANÇAS DE 21/11/2026 (pedido do Luis, a partir do vídeo "O Jeito Certo de Postar Shorts Feitos com IA")
Valem acima de qualquer regra antiga que diga o contrário:
1. **PRIMEIRO QUADRO = CAPA NO FEED**: o vídeo já abre (quadro 0, sem fade) com um ROSTO EM CLOSE enchendo a tela, já reagindo,
   e a pergunta polêmica GRANDE escrita em cima. Detalhes no item 2) do Desenho.
2. **FIM COM COMENTÁRIO DE UMA PALAVRA**: nada de "segue"/"se inscreve" falado no vídeo. O fim pede um comentário de UMA palavra
   (`CTA_PALAVRA`, ex.: SIM ou NÃO, o nome do time, um número). O cartão final mostra "COMENTA <CTA_PALAVRA>".
3. **O MESMO vídeo nas 3 redes**: `video_tiktok.mp4` (que termina no cartão do comentário) vai para Instagram, TikTok e YouTube.
4. **CAPA DE VERDADE** (`capa.jpg`, sempre no mesmo padrão), enviada como `videoThumbnailUrl` no Instagram e no YouTube.
5. **Título do YouTube**: até 50 caracteres, a ideia nas primeiras palavras, 1 palavra em MAIÚSCULA, SEM hashtag.
   Descrição curta, sem hashtags; sem tags.
6. **SEM rótulo de IA em nenhuma rede** (decisão do Luis em 22/11/2026): YouTube isAiGeneratedContent false, Instagram
   isAiGenerated false e TikTok isAigc false. Desenho animado não é conteúdo realista; as regras das 3 redes valem para
   cena/pessoa realista. Nunca desenhe jogador ou lance com cara de foto/vídeo real.
7. **Teste do "substituível"**: se o vídeo pudesse sair em qualquer outra página sem ninguém notar, ele não serve. Todo vídeo tem a
   cara do Anima: o boneco/torcedor da página, a série com episódio e um ângulo próprio (a conta, a prancheta, a pergunta).
8. **48 h depois**: o planejador confere os números dos posts de 2 dias antes (veja MODO PLANEJAR, passo 1b). Nunca apague post
   que travou (quando um vídeo estoura, ele puxa os antigos).

---------------------------------------------------------------------------------------------------
## Regras gerais (valem nos dois modos)

### Quantidade e horários (decisão do Luis em 20/11/2026)
- **Instagram (Reel) e YouTube (Short): até 4 posts por dia**, em horários FLEXÍVEIS que seguem os jogos:
  - **PÓS-JOGO**: o post sai logo que o jogo grande TERMINA (alvo: até ~30 min depois do apito final).
  - **PRÉVIA / RAIO-X**: análise do jogo principal do dia, 2 a 5 h antes do início.
  - **NOTÍCIA**: só quando o dia não tem jogo grande suficiente; use os horários 07h, 12h, 19h ou 21h.
  - De manhã (~07h-09h) pode sair o resultado de jogo que acabou tarde na noite anterior (se ainda não saiu) ou a prévia do dia.
  - Pelo menos 1h30 entre dois posts; nada entre 00h30 e 06h30 (jogo que acaba depois de 00h vira post das 07h).
- **TikTok: só 2 vídeos por dia, e só do JOGO PRINCIPAL do dia** (normalmente a prévia/raio-x e o pós-jogo dele).
  Os outros posts saem só no Instagram e no YouTube. Em dia sem jogo grande, os 2 TikToks vão para os 2 assuntos mais fortes.

### Pauta (regras do Luis, 08/11/2026)
- Foco: FUTEBOL BRASILEIRO (Brasileirão, Copa do Brasil, Seleção, clubes brasileiros, transferências de/para o Brasil) e
  LIBERTADORES (também Sul-Americana com time brasileiro). Sem nada forte do Brasil: futebol europeu, de preferência com brasileiro.
- MESSI ou CRISTIANO RONALDO: só com grande notícia (recorde, gol histórico, título, aposentadoria, transferência, polêmica grande).
- Sempre o que está MAIS EM ALTA (jogo grande que acabou, decisão, classificação, eliminação, contratação bombástica, recorde).
- Jogo principal do dia = o que mais gente está acompanhando: decisão de título, final, clássico, jogo de Flamengo/Corinthians/
  Palmeiras/São Paulo/Vasco/Grêmio/Inter/Atlético-MG/Cruzeiro com algo em jogo, Seleção, mata-mata de Libertadores/Copa do Brasil.
- NUNCA repita postagem: um assunto só volta com FATO NOVO (resultado, decisão, número novo), e o vídeo destaca o fato novo.
- Nada de apostas, palpites de bet, odds ou casas de apostas. Tom neutro entre torcidas, sem ofensa. Brigas/violência/tragédias:
  tom sério, sem humor e sem mostrar violência.

### SÉRIES que geram retorno (decisão do Luis em 20/11/2026)
Todo post entra numa série fixa, com número de episódio, para quem segue voltar. Registro em `futebol/series.txt`
(`série | último episódio | data | assunto`). Use o próximo número e atualize a linha ao publicar.
- **CONTA DO TÍTULO** — a briga pelo título do Brasileirão (quem precisa de quê, a conta após cada rodada). Quando o título for
  decidido, o episódio final é o do campeão e a série passa a ser **CONTA DA VAGA** (Libertadores/G-?), se fizer sentido.
- **QUEM CAI?** — a briga contra o rebaixamento (Z4, conta de cada time, confrontos diretos).
- **RAIO-X** — prévia/análise do jogo principal do dia (o que está em jogo, desfalques, como cada time joga, na prancheta).
- **FIM DE JOGO** — pós-jogo de jogo grande que não é título nem rebaixamento (final, mata-mata, clássico, Seleção, Europa).
- **BASTIDORES** — notícias fora de campo (técnico, contratação, polêmica de arbitragem, declaração).
No vídeo: a 1ª cena mostra a marca da série grande (ex.: `QUEM CAI? · EP. 4`) por ~1,5 s; o SELO do topo continua
'<COMPETIÇÃO>  ·  <FASE/RODADA>'. Nos títulos/legendas: veja "Legendas".

---------------------------------------------------------------------------------------------------
## MODO PLANEJAR (tarefa diária)

1. Data de amanhã em America/Sao_Paulo (D). Repositório (veja "Repositório" abaixo). Leia `futebol/temas.txt`, `futebol/series.txt`
   e as agendas recentes em `futebol/agenda/`.
1b. **48 h DEPOIS (decisão do Luis em 21/11/2026)**: com o Metricool (getAnalyticsAvailableMetrics e getAnalyticsDataByMetrics,
   brand "7958170"), pegue os posts de D-3 (2 dias antes de hoje) no YouTube e no Instagram: views, quantos continuaram assistindo
   (% que ficou / retenção), tempo médio assistido e comentários. Acrescente 1 linha por post em `futebol/metricas.txt`
   (`data | hora | série | rede | views | % que ficou | tempo médio / duração | comentários`; crie o arquivo se não existir).
   Meta: 75% que ficou e tempo médio perto da duração do vídeo. Use isso na pauta de D: dê preferência às séries e tipos com melhor
   retenção; se um post ficou abaixo de 60%, anote em 1 linha o provável motivo (1ª cena, pergunta fraca, vídeo longo).
   Se a métrica não existir no Metricool, registre o que tiver (views, comentários) e siga. Commit junto com a agenda.
2. Pesquise (WebSearch/WebFetch, 2 fontes) os JOGOS de D com horário de Brasília: Brasileirão, Copa do Brasil, Série B/playoffs,
   Libertadores, Sul-Americana, Seleção, e os grandes da Europa com brasileiro. Escolha o **JOGO PRINCIPAL** e até 2 outros jogos grandes.
3. Monte 2 a 3 slots para D (1 deles ESQUETE, ver MUDANÇAS DE 05/12) (regras em "Quantidade e horários"). Para cada slot defina:
   - `post` = horário do post; `inicio` = quando a tarefa POST deve começar:
     - PRÉVIA/NOTÍCIA: inicio = post - 50 min.
     - PÓS-JOGO de pontos corridos: inicio = início do jogo + 1h50 (o post sai ~25-35 min depois).
     - PÓS-JOGO de mata-mata que pode ter prorrogação/pênaltis: inicio = início + 1h55 (se o jogo não tiver acabado, a tarefa espera).
   - tipo (PREVIA, POS-JOGO, NOTICIA, ESQUETE), série, jogo/assunto, `tiktok: sim/não` (só 2 no dia, do jogo principal).
4. Escreva `futebol/agenda/D.txt` (uma linha por slot: `inicio | post | tipo | série | jogo ou assunto | tiktok sim/não`),
   commit "futebol: agenda D" e push (fetch+rebase+push até 3 vezes).
5. **NÃO crie tarefas** (decisão do Luis em 22/11/2026): uma tarefa agendada não pode mais criar outras tarefas sem aprovação,
   e por isso os posts de 22/11 não saíram. A partir de 24/11 quem publica é o **EXECUTOR** (tarefa fixa de hora em hora,
   HH:05, das 07h às 23h, veja MODO EXECUTOR): ele lê `futebol/agenda/D.txt` e faz o post de cada slot. Por isso o arquivo da
   agenda é o que vale: confira o formato (`inicio | post | tipo | série | jogo ou assunto | tiktok sim/não`, horários HH:MM) e
   garanta que o push deu certo. Se o push falhar 3 vezes, avise o Luis com PushNotification (o que falhou e a agenda de D).
6. Pelo menos 1h30 entre dois posts continua valendo (o executor faz 1 slot por rodada).
7. Termine com 1 linha por slot (horário do post, tipo, série, assunto, TikTok sim/não).

---------------------------------------------------------------------------------------------------
## MODO POST (1 post)

### 1. Horário e duplicidade
Pegue data/hora em America/Sao_Paulo. Chame getScheduledPosts do Metricool (brandId "7958170", timezone "America/Sao_Paulo", hoje):
se já existe post desse slot numa rede, não duplique. Se o tipo é PÓS-JOGO e o jogo ainda não terminou (confira placar ao vivo em
2 fontes), espere com `sleep 300` e confira de novo (até 45 min); se ainda não acabou, faça a notícia mais forte do momento e avise.

### 2. Repositório e voz
Veja "Repositório" abaixo. `pip install --break-system-packages edge-tts pillow numpy` e `npm ci --prefix remotion` (Remotion, ~15 s).
**DESDE 29/11/2026 A ANIMAÇÃO É FEITA NO REMOTION (pedido do Luis)**: leia INTEIRO `remotion/LEIA.md` e o exemplo
`remotion/exemplos/futebol-especial-tetra/` (historia.py + cenas.jsx; ponto de partida). As regras de roteiro e visual desta ROTINA
continuam valendo; os nomes de funções Python citados nelas têm equivalente no kit Remotion: put_close = `<Close>`, estadio2 = `<Estadio>`,
telao/telao_txt = `<Telao>`/`<TelaoTexto>`, prancheta/pino/seta = `<Prancheta>`/`<Pino>`/`<Seta>`, coletiva/mesa_coletiva = `<Coletiva>`/`<Mesa>`,
vestiario = `<Vestiario>`, conta_bg/numero_gigante = `<ContaBg>`/`<TextoPalco>`, put_placa = `<Placa>`, put_atleta = `<Atleta>`,
put_gol2/put_goleiro = `<Gol>`/`<Goleiro>`, num/destaque = `<TextoPalco>`/`<Texto>`, trofeu = `<Trofeu>`, confete = `<Confete>`, calendario = `<Calendario>`.
O motor antigo (`curiosidades/desenho/LEIA.md`, futebol.py/futebol2.py/futebol3.py, `futebol/2026-11-20-07h/historia.py`) fica só como RESERVA
(se o Remotion falhar 2 vezes: faça do jeito antigo e avise o Luis com PushNotification).

### 3. Pesquisa e checagem de fatos (OBRIGATÓRIA — pedido do Luis em 20/11/2026)
a) Leia `futebol/temas.txt` e liste para você os assuntos dos últimos 7 dias; leia `futebol/series.txt`.
b) Pesquise o assunto do slot (ge.globo, UOL Esporte, ESPN, Lance!, CNN Esporte, Gazeta Esportiva, Agência Brasil, sites oficiais;
   Europa: BBC Sport, ESPN, AS, Marca, A Bola, Record). ~10-15 min.
c) Escreva `$P/fatos.txt`: UMA LINHA POR FATO que vai entrar no vídeo ou nas legendas, com as 2 fontes que confirmam.
   Fato sem 2 fontes que batem: arredonde ("no fim do primeiro tempo") ou tire.
d) **Palavras de lance só se a fonte disser exatamente isso**: virada/virou (só se o time esteve PERDENDO e terminou ganhando),
   empatou, descontou (só quem estava perdendo por 2+), de cabeça, de pênalti, de falta, contra, nos acréscimos, expulso, VAR.
   "Abriu o placar" ≠ "virou". Confira quem marcou para qual time.
e) RESERVA: fetch+rebase, releia `futebol/temas.txt` (outro post pode ter reservado o mesmo assunto; se sim, troque), acrescente
   "AAAA-MM-DD | HHhMM | COMPETIÇÃO | [SÉRIE EP. N] tema com palavras-chave (reservado) | fato novo, ou -", commit
   ("futebol: reserva <HHhMM>") e push na hora (até 3 tentativas).

### 4. Desenho (identidade visual + mudanças de 20/11/2026)
Pasta `P=futebol/<AAAA-MM-DD>-<HHhMM>` (ex.: futebol/2026-11-21-18h50). **REMOTION (29/11/2026)**: copie
`remotion/exemplos/futebol-especial-tetra/historia.py` e `cenas.jsx` para `$P/` e REESCREVA tudo: historia.py = só texto e áudio (LINES,
CAPTXT, FALA_TIKTOK, CTA_TEXTO, CTA_PALAVRA, SELO, SELO_CORES, MUSICA = False, SFX, CHECK; tire LEGENDA = 'palavra', TRILHA, MUSICA = True
e CHAVES do exemplo, que é um especial; o padrão do futebol é a legenda 'frase'); cenas.jsx = 1 cena por frase com o kit (`from '../kit'`).
Fontes no comentário do topo do historia.py.

**MUDANÇAS DE 24/11/2026 (pedido do Luis: vídeos travando em 300-500 views e "cara de sono"; valem acima das regras abaixo):**
- ROSTO ACORDADO (sombrio.py já corrigido): sem olheiras, íris azul viva, sobrancelhas altas, neutro com leve sorriso de canto.
  Nunca desenhe olheiras, pálpebra caída ou olhar parado. Expressões: neutro, curioso, preocupado, desconfiado, choque, medo,
  sorriso. Use PELO MENOS 3 expressões diferentes por vídeo e passe por uma intermediária antes do susto (neutro -> curioso ->
  choque), nunca de neutro direto para choque. Mude o `look` (para onde o olho mira) durante a frase: -1, 0, 1.
- NADA PARADO MAIS DE 2 s: a cada 2 s algo muda (corte, zoom rápido de 8-12% numa palavra forte, troca de expressão, HUD entrando).
  Câmera sempre em movimento (zoom multiplicado por (1 + .0012 * f) ou panorâmica lenta). Ação repetida em loop (subir escada,
  girar manivela, andar no mesmo lugar) no máximo 1,5 s e corta. Texto escrito/caderno/placar sendo preenchido: no máximo 1 vez
  por vídeo, no máximo 2 s, com zoom e tremida, e já aparece quase todo escrito.
- NADA DE FUNDO VAZIO: personagem nunca fica sozinho num fundo liso; toda cena tem cenário que combina com a frase e o personagem
  ocupa a tela (sem metade de cima vazia). Duas cenas seguidas iguais (mesmo fundo, mesmo enquadramento) são proibidas: mude o
  cenário ou o enquadramento (close, plano médio, plano aberto).
- FIM CURTO: a fala final é SÓ o pedido de comentário (a pergunta fica escrita no cartão). O cartão final dura no máximo ~2 s
  (o motor já segura só 1 s depois da última frase).
- SEGUNDO 1 FORTE: depois do close da capa (~1,2 s), corte para uma cena CHEIA (lance no estádio, telão, prancheta, vestiário),
  nunca para um jogador parado num fundo azul vazio. Jogador sempre num cenário, com ação (comemora, lamenta, aponta, corre).
- "mostra jogador -> sobe número" no máximo 1 vez por vídeo; a 2ª conta vai para o telão ou para a prancheta.
- Placar/número aparece JÁ preenchido com batida (s.thunk), nunca uma caixa vazia esperando o número.
- FALA_TIKTOK = "Comenta <CTA_PALAVRA>." (só isso; a pergunta fica no CTA_TEXTO do cartão). Ex.: "Comenta sim ou não."
- VOZ: RATE = '+18%' (antes '+15%'), frases de no máximo ~12 palavras; "..." antes do número decisivo.

**Identidade visual (obrigatória, não muda):**
- Desenho animado narrado 100% em código; NUNCA escudos, logos de clubes/ligas/patrocinadores, taças reais nem rosto de jogador real.
  Times por PLAQUINHAS com o nome nas cores do clube (put_placa) e jogadores genéricos com camisa nas cores (put_atleta; cores em
  TIMES de futebol.py — se faltar um time, acrescente só as cores). Jogador citado = boneco genérico + placa do nome.
- Gol LONGE, atrás dos jogadores (put_gol2 + put_goleiro; mire a bola em (gx + 90, gy)); bola proporcional (r = raio_bola(altura);
  diminui até raio_bola(300) indo para o gol). Quem chuta fica na frente (pés y≈1950-2030, altura ~820-880).
- CARTÃO FINAL pronto (CTA_CARD de futebol.py: pergunta CTA_TEXTO + pílula "COMENTA <CTA_PALAVRA>"); ARROBA = ''. Não reescreva
  nem desative. Todo historia.py define `CTA_PALAVRA` (1 palavra ou "SIM ou NÃO"; ex.: 'SIM ou NÃO', 'PALMEIRAS', 'DEZ').
- SEM MÚSICA (MUSICA = False) e SEM torcida de fundo, só efeitos pontuais (veja item 6). Voz pt-BR-AntonioNeural; SELO = '<COMPETIÇÃO>  ·  <FASE/RODADA>'; SELO_CORES = ((22, 92, 52), (255, 255, 255)).

**1) VÍDEO CURTO: história de 20 a 30 s** (o motor imprime a duração em `narrar`; passou de 30 s, corte frases e narre de novo).
   LINES = 4 a 6 frases, 1 por cena, cada frase com NO MÁXIMO ~14 palavras. Números por extenso nas LINES, algarismos na CAPTXT.
   Estrutura: PERGUNTA POLÊMICA -> o fato principal -> 1 ou 2 detalhes que escalam -> o que muda / a conta -> fim curto.

**2) PRIMEIRO QUADRO = CAPA (decisão do Luis em 21/11/2026, OBRIGATÓRIO)**: a cena 0 começa JÁ no quadro 0 com um CLOSE no rosto
   de um torcedor genérico com a camisa nas cores do time do assunto, já reagindo:
   `from sombrio import put_close` e `c = put_close(c, f, expr='choque', s=.9, roupa=<cor principal do time>, pele=..., cabelo=...)`
   (expr: 'choque', 'sorriso', 'preocupado' ou 'medo', conforme a pergunta; o fundo é o cenário da cena, borrado). Por cima, a
   pergunta polêmica GRANDE em até 2 linhas (txt/destaque >= 110, y entre 700 e 1000, sem cobrir os olhos) e a marca da série.
   Nada de fade-in nem tela vazia: quem rola o feed vê o rosto + a pergunta no primeiro quadro. Depois de ~1,2 s corta para a ação.
   Esse primeiro quadro também vira a capa (`capa.jpg`, veja **CAPA** depois do render), então mantenha sempre o mesmo padrão (rosto no centro,
   pergunta em cima em branco com contorno, série no topo).

**3) PERGUNTA POLÊMICA NO COMEÇO**: a 1ª frase é a pergunta que divide a torcida e que o vídeo responde
   (ex.: "O Inter vai cair? Olha a conta.", "Foi pênalti no Gabigol?", "O Flamengo já pode comemorar?"). Na 1ª cena ela aparece
   GRANDE na tela junto com a marca da série (e o close do item 2). CTA_TEXTO e FALA_TIKTOK repetem a pergunta no fim,
   pedindo comentário de UMA palavra e SEM "segue"/"se inscreve" (decisão do Luis em 21/11/2026):
   FALA_TIKTOK = "<pergunta de 1 toque>? Comenta <CTA_PALAVRA>." (ex.: "Foi pênalti? Comenta sim ou não.");
   CTA_TEXTO até ~14 letras; CTA_PALAVRA a mesma palavra em maiúsculas. Nada de "segue"/"se inscreve" em nenhuma fala.

**4) MENOS TEXTO NA TELA, TUDO MAIOR**:
   - Em cada momento, além do SELO e da legenda, no MÁXIMO 1 elemento de texto (um número, OU uma placa, OU a manchete).
     Quando entra o próximo, o anterior sai (desenhe só enquanto `f < próximo - 2`).
   - Tamanhos mínimos: put_placa >= 64; num/txt >= 110 (textos longos 90-100, sem cortar nas laterais); tabela no máximo 3 linhas.
   - `destaque(...)` (manchete do OVERLAY) no máximo em 2 cenas e nunca junto de um num(...) na mesma hora.
   - Textos em y >= 680 do palco (acima disso o SELO cobre); rostos e ação acima da legenda (y≈1600 da saída).

**5) CENÁRIO VARIADO**: no máximo 2 cenas no mesmo cenário; use pelo menos 3 cenários diferentes por vídeo, conforme a frase:
   - lance/gol: `estadio2('dusk'|'day'|'golden')` + gol, bola e atleta;
   - placar, conta, tabela: `telao()` + `telao_txt(...)` ou `conta_bg()` + `numero_gigante(...)`;
   - esquema, desfalques, como o time joga, lance explicado: `prancheta()` + `pino(...)` + `seta(...)`;
   - técnico, declaração, demissão, contratação: `coletiva(cores)` + atleta + `mesa_coletiva(c)`;
   - clima do elenco, tristeza/alegria pós-jogo, pressão: `vestiario(cores, faixa)`;
   - datas: `calendario(dia, mes)`; títulos/finais: `trofeu()`. Câmera sempre em movimento.

**6) VOZ E RITMO**: RATE '+18%' (24/11/2026); frases curtas; ponha o número no FIM da frase depois de vírgula ou "...", para dar uma pausa antes
   dele ("E o placar final... dois a um."). Um som de impacto (`s.thunk`) em CADA número, gol e virada de cena, e `s.ting` na resposta
   da pergunta. Corte seco entre cenas (o whoosh é automático).

**SEM MÚSICA E SEM TORCIDA DE FUNDO (pedidos do Luis em 20/11/2026)**: todo historia.py tem `MUSICA = False`. O clima vem dos
   efeitos pontuais do motor, chamados em `SFX(s)`:
   - **NUNCA use `s.torcida(...)`** (murmúrio de torcida de fundo): o Luis pediu para tirar em 20/11/2026 porque soa como chiado.
     Nenhuma cena tem som contínuo de torcida; o clima vem só da voz e dos efeitos pontuais abaixo.
   - gol: `s.chute(s.W(cena, 'palavra') - 3)` no chute, `s.rede(...)` quando a bola entra e `s.rugido(...)` logo depois (a torcida explode);
   - `s.apito(quadro)` no início do lance/jogo e `s.apito(quadro, longo=True)` no fim do jogo/resultado;
   - continue com `s.thunk` nos números e `s.ting` na resposta da pergunta. Nada de música, nem trecho de música real.
   Exemplo de SFX: `futebol/2026-11-20-12h/historia.py` (sem torcida de fundo; o de 2026-11-20-07h ainda tem `s.torcida`, não copie essa parte).

Depois: `python3 curiosidades/desenho/motor.py narrar $P` (erro de certificado: `SSL_CERT_FILE=~/.ccr/ca-bundle.crt` antes do
comando; NoAudioReceived: espere 5 s e tente até 3 vezes) -> confira a duração (20-30 s) -> `node remotion/render.mjs $P stills` e abra
`$P/conferir_cenas.jpg` com Read. Corrija: mais de 1 texto de efeito ao mesmo tempo, texto pequeno/cortado/sobreposto, placa ou
jogador fora do quadro, gol grande ou jogador "voando" na frente da trave, bola fora de proporção, legenda cobrindo rosto, cena vazia,
cenário repetido em mais de 2 cenas, erro de português (até 4 rodadas; `node remotion/render.mjs $P quadro <cena> <quadro>` para
1 quadro grande; `--sem-prep` quando só mudou o cenas.jsx). Depois `node remotion/render.mjs $P tudo --sem-prep` (timeout 600000 ms):
gera `capa.jpg` (quadro 3), `video_tiktok.mp4` ("ok (sem quadro parado ou preto)") e `conferir_video.jpg`; abra o conferir_video.jpg.
**video_tiktok.mp4 vai para as 3 redes (Instagram, TikTok e YouTube)**.
**CAPA** (21/11/2026): abra `$P/capa.jpg` com Read e confira rosto + pergunta legíveis (se não, ajuste a cena 0 e rode
`node remotion/render.mjs $P capa --sem-prep`). A capa.jpg vai no commit. (Reserva sem Remotion: `motor.py stills/render/final` e
`motor.py quadro $P 0 3`, como antes.)

**7) CONFERÊNCIA FINAL DE FATOS** (antes de publicar): releia LINES, CAPTXT, os textos que aparecem na tela (placas, num, telão,
destaque) e as 3 legendas, frase por frase, contra `$P/fatos.txt`. Qualquer palavra de lance, placar, minuto, autor de gol,
posição ou pontos que não esteja lá = erro: corrija (e renderize de novo se estiver no vídeo).

### 5. Publicar arquivos
fetch + rebase; em `futebol/temas.txt` troque "(reservado)" da sua linha por "(desenho)"; atualize `futebol/series.txt`.
`git add futebol remotion/src/kit` (sem voz/, scenes/, __pycache__; se acrescentou time em remotion/src/kit/futebol.jsx, ele vai junto); commit (user.name "umcafecommundo",
user.email "umcafecommundo@users.noreply.github.com"); fetch + rebase + `git push origin HEAD:main` (até 3 vezes).
Links fixos: `https://raw.githubusercontent.com/umcafecommundo-ctrl/imagens/<git rev-parse HEAD>/<P>/video_tiktok.mp4` e
`.../capa.jpg` (confira 200 com `curl -s -o /dev/null -w "%{http_code}"`). Push falhou: espelho
`https://cdn.jsdelivr.net/gh/umcafecommundo-ctrl/imagens@main/...`; último recurso: SendUserFile (proactive) + SendUserMessage +
PushNotification.

### 6. Legendas (com a série)
- Instagram: 1ª linha = a pergunta polêmica com palavras que as pessoas pesquisam + ⚽ e 1 emoji; linha em branco;
  "📺 <SÉRIE> · Ep. <N>"; 2 a 3 linhas curtas com emoji (resultado/detalhe/o que muda); linha em branco; a pergunta de 1 toque +
  "Comenta 👇"; linha em branco; "Segue @anima.futebol pra não perder o próximo episódio ⚽"; linha em branco; 4 a 5 hashtags sem
  acentos (#futebol + competição + times). Nunca #fyp #viral #bet.
- TikTok (só se o slot tem tiktok sim): tiktokData.title (até ~90 caracteres) = a pergunta + emoji; legenda: a pergunta; linha em
  branco; "<SÉRIE> · Ep. <N>" + 1 linha que aumenta a curiosidade + "Assiste até o fim 👀"; linha em branco; pergunta de 1 toque +
  "Comenta 👇"; linha em branco; "Segue @anima.futebol pra não perder o próximo episódio ⚽"; linha em branco; 4 a 5 hashtags.
- YouTube Short (decisão do Luis em 21/11/2026): youtubeData.title ATÉ 50 CARACTERES, sem "<" ou ">", SEM hashtag e sem o nome
  da série: começa pela ideia (quem + o que), 1 palavra em MAIÚSCULA, no máximo 1 emoji (ex.: "Flamengo CAMPEÃO? A conta final ⚽").
  text = 2 linhas curtas: "<SÉRIE> · Ep. <N>" e "Comenta <CTA_PALAVRA> 👇". Sem hashtags, sem "se inscreve". youtubeData.tags = [].
- Nas legendas do Instagram e do TikTok, o pedido de comentário também é de 1 palavra: "Comenta <CTA_PALAVRA> 👇".

### 7. Agendar (Metricool createScheduledPost)
Horário = o `post` do slot; se já passou ou faltam menos de 5 min, use 5 minutos a partir de agora (é o normal no PÓS-JOGO).
Todos com blogId "7958170", date "<AAAA-MM-DD>T<HH:MM>:00-03:00", publicationDate {"dateTime":"<AAAA-MM-DD>T<HH:MM>:00",
"timezone":"America/Sao_Paulo"} (mesmo horário), autoPublish true, draft false, descendants [], firstCommentText "",
hasNotReadNotes false, mediaAltText [], shortener false, smartLinkData {"ids":[]}:
a) Instagram: media [video_tiktok.mp4], providers [{"network":"instagram"}], instagramData {"type":"REEL","collaborators":[],
   "showReelOnFeed":true,"isAiGenerated":false}, videoThumbnailUrl = link raw da capa.jpg, text = legenda do Instagram.
   Sem audioConfiguration. Se der erro por causa da capa, mande de novo com videoCoverMilliseconds 100 no lugar.
b) TikTok — SÓ se o slot tem tiktok sim: media [video_tiktok.mp4], providers [{"network":"tiktok"}], tiktokData {"title":"<título>",
   "privacyOption":"PUBLIC_TO_EVERYONE","disableComment":false,"disableDuet":false,"disableStitch":false,
   "commercialContentThirdParty":false,"commercialContentOwnBrand":false,"autoAddMusic":false,"isAigc":false}, text = legenda do TikTok.
c) YouTube: media [video_tiktok.mp4], providers [{"network":"youtube"}], text = descrição, videoThumbnailUrl = link raw da capa.jpg,
   youtubeData {"title":"...","type":"short","privacy":"public","tags":[],"category":"SPORTS","madeForKids":false,
   "isAiGeneratedContent":false}. Se voltar VIDEO_THUMBNAIL_NOT_APPLICABLE (canal sem capa de Shorts liberada), mande de novo SEM
   videoThumbnailUrl e diga isso na linha final.
Confira em cada resposta que media voltou com 1 .mp4. No máximo 2 tentativas por rede; se uma falhar, mantenha as outras e avise
com PushNotification.

### 8. Falhas
Desenho travou ou não ficou bom em 2 tentativas, ou passou 25 min do horário: simplifique (menos cenas, reaproveite cenas de posts
anteriores) e avise com PushNotification. Voz não funcionou: PushNotification ("voz da Microsoft indisponível: confira se
speech.platform.bing.com segue nos domínios permitidos do Claude") e não publique sem voz.

### 9. Fim
1 linha: horário, redes agendadas, série/episódio, competição, tema, duração do vídeo e se a capa entrou no YouTube.

---------------------------------------------------------------------------------------------------
## MODO EXECUTOR (tarefa fixa de hora em hora, HH:05, 07h-23h; decisão do Luis em 22/11/2026)

1. Pegue data/hora em America/Sao_Paulo (hoje = D, agora = T). Antes de 2026-11-24: termine sem fazer nada (os slots de 22 e
   23/11 têm tarefas próprias).
2. Repositório (veja "Repositório"). Leia `futebol/agenda/D.txt`. Sem arquivo ou sem slot: termine em silêncio.
3. Escolha os slots com `inicio` entre T - 20 min e T + 60 min. Para cada um, veja se já foi feito: existe em `futebol/temas.txt`
   uma linha que começa com "D | <post em HHhMM>" (ex.: "2026-11-24 | 21h50"; post 21:00 = "21h") ou getScheduledPosts do
   Metricool (brand 7958170, hoje) já tem post no horário do slot. Já feito: pule. Nenhum pendente: termine em silêncio, sem notificação.
4. Se o `inicio` ainda não chegou, espere com `sleep` (blocos de até 9 min) até o inicio. Depois siga o **MODO POST** com os dados
   desse slot (data D; post; tipo; série; assunto; tiktok). Um slot por rodada; se houver 2 pendentes, faça o de inicio mais cedo
   e avise o Luis do outro.
5. Slot com `inicio` que passou há mais de 20 min e não foi feito (rodada perdida): faça-o agora mesmo se ainda fizer sentido
   (pós-jogo do dia, prévia antes do jogo começar); se não fizer mais sentido, pule e avise com PushNotification.

---------------------------------------------------------------------------------------------------
## Repositório
Se a ferramenta add_repo existir (ToolSearch "add_repo"), chame com owner "umcafecommundo-ctrl", repo "imagens", access "push".
`git clone --depth 1 https://github.com/umcafecommundo-ctrl/imagens /home/claude/imagens` (se já existir:
`git -C /home/claude/imagens fetch origin main` e `git -C /home/claude/imagens checkout -B main origin/main`).
Teste: `git -C /home/claude/imagens push --dry-run origin HEAD:main`.
