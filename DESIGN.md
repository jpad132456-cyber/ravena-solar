# DESIGN.md — Landing page Ravena Solar

Todas as decisões de design e de conteúdo da página. Os dados da empresa estão no `briefing.md`. As ideias que não foram escolhidas ficam no `BRAINSTORM.md` e não devem ser usadas sem pedido.

---

## 1. Princípio

- Escopo: uma landing page para vender energia solar residencial.
- Objetivo único: **levar o visitante a pedir uma simulação.** Em qualquer dúvida de layout, hierarquia ou conteúdo, vence a opção que aproxima o visitante desse pedido.
- Tudo o que é necessário para fazer o site fica nesta pasta, sem referência a arquivos externos (inclusive as fontes).

## 2. Regras de conteúdo

- **Não inventar dados.** Todo número ou afirmação sobre a empresa vem do `briefing.md`. Se faltar algum dado, deixar um placeholder visível (seção 9).
- **Fotos das obras (dobra 4) e da equipe (dobra 7):** a Ravena Solar é um negócio fictício, então essas fotos podem ser imagens reais tiradas da internet. O site é um exercício e não vai ao mercado, então não é preciso filtrar por licença. Regras: buscar só no Google Imagens e baixar direto da busca (sem navegar pelos sites); só fotos de verdade (nada de ilustração, render 3D ou imagem gerada por IA); casas e equipes com cara de Brasil, sem marca d'água nem logo de outra empresa à vista. Origem e licença de cada foto registradas em `assets/fotos/CREDITOS.md`.
- **O brief vence o site antigo** em qualquer conflito.
- **Tom:** direto, específico, técnico, com números.
- **Proibido:** "energia do futuro", "sustentabilidade" como slogan, "revolução solar", "grátis", economia de 95%, prazo inventado. A conta de luz não zera.
  - "95%" não aparece em lugar nenhum, nem riscado.
- **Fora da oferta:** bateria, indústria, comércio acima de 75 kWp e manutenção de sistema instalado por outra empresa.
- **Visita técnica:** "gratuita e sem compromisso" (palavras do cliente).

## 3. Estrutura: oito dobras, nesta ordem

| # | Dobra | Conteúdo | Elemento de destaque | CTA |
|---|---|---|---|---|
| 1 | Hero | Título com a queda de 75% a 90%, só a proposta de valor, sem ressalva no título; as ressalvas (média dos clientes, a conta não zera) vão numa nota discreta com asterisco, no pé do hero; subtítulo com como a Ravena entrega isso; caso de Sorocaba resumido; "Sorocaba e região" | **Painel que acende** (escolhido em 2/11/2026): o caso de Sorocaba numa folha de prancha (papel quadriculado em azul-marinho a 6%, marcas de corte nos cantos, sem moldura). Em cima, o sol e o painel da logo em traço fino, com o painel em 2 fileiras de 7 células e uma cota "6,4 kWp" embaixo; rótulo "Casa em Sorocaba · março de 2025". Embaixo, o antes/depois. **Animado uma vez** quando aparece: os traços do painel se desenham; depois o valor cai de R$ 780 para R$ 118 em cilindros de número, como um relógio de luz girando ao contrário (o dígito de cima só vira quando o de baixo passa pelo zero; a unidade em âmbar), em cerca de 2 s, rápido no começo e devagar no fim, enquanto as células acendem em âmbar, coluna por coluna, do lado do sol para o outro; ao parar, o R$ 780 é riscado em âmbar. O sol não se mexe. Sem "−85%" nem "R$ 662". Com `prefers-reduced-motion` ou sem JavaScript, aparece já no estado final (células acesas). No computador, o quadro ocupa a coluna da direita desde o rótulo da dobra. No celular, o quadro vem logo depois do subtítulo, antes do campo da conta, em versão baixa (painel à esquerda, valores à direita), para a animação **e o botão "Pedir simulação"** caberem na primeira tela (375 × 812). Fundo: grade de prancha que reage ao mouse (seção 7) | **Simulação nº 1** (campo da conta) |
| 2 | O problema | A conta que só sobe e como a energia solar a derruba (foco da dobra: a queda da conta é a proposta de valor principal); lista "O que você não vai ouvir de nós" (seção 3.1) | A lista, com os itens riscados | — |
| 3 | A solução | Equipe própria; 4 etapas (simulação → visita → instalação em 2 dias → acompanhamento); 45 a 60 dias; 3 garantias; entrada zero; faixa de R$ 14 mil a R$ 19 mil; retorno de 3 a 4 anos | Animação dia e noite (seção 8) | — |
| 4 | Prova social | 412 sistemas; 4,8 no Google (137 avaliações); ficha completa do caso de Sorocaba (R$ 780 → R$ 118, 6,4 kWp, março de 2025, média dos últimos doze meses); fotos das obras | Ficha técnica do caso | — |
| 5 | Convite forte | Formulário em 2 passos; resposta no mesmo dia útil, por WhatsApp; visita técnica gratuita e sem compromisso; aviso de conta mínima de R$ 450 | Única dobra azul-marinho até aqui | **Simulação nº 2** (a mais forte) |
| 6 | Perguntas frequentes | As seis objeções, na ordem do `briefing.md` (seção 5.1), com respostas curtas tiradas do brief, abertas em duas colunas (sem acordeão). Cada pergunta numerada de 01 a 06 em Plex Mono, com o raio do sol em âmbar como marcador; cada resposta começa pelo veredito em negrito, com os números em Plex Mono. No fim: "Ainda tem dúvida? Pergunte na simulação." | Seis mini-desenhos, um por pergunta, no mesmo quadro e em escala 1:1, com o dado principal em Plex Mono: carimbo (412 sistemas, 6 anos, sede em Sorocaba); corte do telhado de barro (5 anos de garantia, inclui infiltração causada pela obra); degraus da Lei 14.300 (sem números); casa → casa com o painel indo junto; sol, nuvem e lua com a produção e o crédito do mês; casa ↔ poste da rede da CPFL (sem bateria). Os traços se desenham uma vez ao entrar na tela | — |
| 7 | Quem somos | A empresa que some ("pelo menos três empresas que fecharam deixando obra pela metade"), como contraste; seis anos; onze pessoas; integradora; equipe própria com carteira assinada; assistência técnica autorizada da marca do inversor (Inversul, `briefing.md`, seção 16). Bloco "Onde atuamos": "Atendemos Sorocaba, Votorantim, Itu e Salto, num raio de 80 km." e "A distribuidora da região é a CPFL." | Foto da equipe recortada no trapézio do painel; mapa de satélite recortado num círculo de 80 km centrado em Sorocaba, com as quatro cidades marcadas | — |
| 8 | Fechamento | Uma frase | Fundo azul-marinho (o fim do dia) | **Simulação nº 3** (campo da conta) |
| — | Rodapé | Razão social, endereço, telefone, WhatsApp e política de privacidade (texto curto, no próprio carimbo, incluindo o registro de acessos da seção 13), com os dados do `briefing.md`, seção 16. Por último, depois do carimbo, a linha discreta "Quantidade de simulações feitas: N" (seção 14) | Carimbo de prancha técnica | — |

### 3.1 Lista "O que você não vai ouvir de nós" (dobra 2)

Três itens, todos riscados, cada um seguido de uma linha com o que a Ravena diz no lugar:

| Riscado | No lugar (do `briefing.md`) |
|---|---|
| ~~"Sua conta vai zerar"~~ | Na média dos clientes, a conta cai entre 75% e 90%; sempre resta a taxa mínima da distribuidora e o custo do fio |
| ~~"Prazo inventado"~~ | 45 a 60 dias; a instalação leva 2, o resto é projeto e homologação |
| ~~"Instalação terceirizada"~~ | A equipe que sobe no telhado é da Ravena, com carteira assinada |

Nenhum outro item. ⚠️ Avisar o cliente sobre a lista.

### 3.2 Quatro etapas e prazo (dobra 3)

Decidido pelo usuário em 2/11/2026, no lugar do calendário de 60 quadrados.

- Vem depois da animação e é secundário (não conta como elemento de destaque).
- **Etapas num trilho:** as quatro etapas ligadas por uma linha fina em azul-marinho, com um nó numerado em cada uma (círculo com o número em Plex Mono). No computador o trilho é horizontal; no celular, vertical, à esquerda.
- Cada etapa tem uma etiqueta em Plex Mono com o dado do brief ("mesmo dia útil", "gratuita", "2 dias", "1º ano") e um mini-desenho em traço fino, no estilo dos desenhos da dobra 6: balão de conversa com a resposta, telhado com a cota da medição, painel, gráfico da produção contra o previsto.
- **Animado uma vez** ao entrar na tela: o trilho se desenha da etapa 1 à 4, os nós acendem em âmbar na ordem e os desenhos se traçam. Com `prefers-reduced-motion` ou sem JavaScript, aparece pronto.
- **Prazo só em texto**, pequeno e discreto, embaixo das etapas: "45 a 60 dias da assinatura ao sistema ligado. A instalação leva 2 dias; o resto é projeto e homologação na CPFL, a parte que não depende de nós."

### 3.3 Não entra

| Dobra | Não entra |
|---|---|
| 1 | 412 sistemas, nota 4,8, entrada zero, lista de cidades |
| 2 | A empresa que some (foi para a dobra 7); "fama ruim do setor"; "três orçamentos / duas a oito semanas"; telhado; Lei 14.300 |
| 3 | Processo em 9 etapas; ticket médio; kWp; nº de painéis; vida útil |
| 4 | Assistência técnica autorizada |
| 5 | Entrada zero; três tamanhos de proposta |
| 6 | O que a empresa não faz; prazos |
| 7 | Cidades; acompanhamento; razão social |
| 8 | Repetição dos campos; dados de contato |

### 3.4 Não cortar de jeito nenhum

- Caso de Sorocaba.
- Nota 4,8 no Google.
- Garantia contra infiltração.
- Aviso de conta mínima de R$ 450.

## 4. Simulação

### Campos e passos

- **Um componente só**, reutilizado nos três CTAs. No hero e no fechamento aparece só o campo da conta; ao enviar, a página rola até o formulário da dobra 5, com o valor já preenchido e a origem marcada. Só existe um formulário completo na página (sem janela sobreposta).
- **Passo 1:** valor médio da conta (obrigatório) + cidade (obrigatório).
- **Passo 2:** nome (obrigatório) + WhatsApp (obrigatório) + foto ou PDF da conta (opcional) + consentimento (obrigatório).
- **Cidade:** lista com Sorocaba, Votorantim, Itu, Salto e "Outra cidade".
- **Consentimento (LGPD):** caixa obrigatória autorizando o contato pelo WhatsApp, com link para a política de privacidade do rodapé.
- **Origem do pedido:** campo oculto com `hero`, `convite`, `fechamento` ou `barra`, conforme o CTA usado. O botão do cabeçalho fixo (computador) também usa `barra`.

### Validação

- **Conta:** em R$, só números, com máscara.
- **WhatsApp:** DDD + 9 dígitos, com máscara `(15) 99999-9999`.
- **Anexo:** JPG, PNG ou PDF, até 10 MB.
- **Erros:** uma frase direta ao lado do campo, dizendo o que corrigir.

### Mensagens

- **Estimativa:** no passo 1, assim que o valor da conta é digitado (também abaixo de R$ 450), mostrar a faixa entre 10% e 25% do valor (queda de 90% a 75%), sempre com o aviso de que é a média dos clientes da Ravena, não uma garantia, e de que a conta não zera porque "sempre resta a taxa mínima da distribuidora e o custo do fio". ⚠️ Avisar o cliente.
- **Abaixo de R$ 450:** avisar, junto da estimativa e sem bloquear o envio: abaixo disso "a conta não fecha e nós mesmos desaconselhamos".
- **Depois do envio:** "Resposta no mesmo dia útil, por WhatsApp."
- **Envio:** placeholder até o cliente definir o destino. O formulário valida e mostra a confirmação, mas não envia.

### Verificação de CEP (hero)

Pedido do usuário em 8/11/2026.

- **Onde:** só no hero, embaixo do botão "Pedir simulação", na linha de "Resposta no mesmo dia útil, por WhatsApp.": um link discreto, em texto pequeno, "Meu CEP é atendido?". Sem JavaScript, não aparece.
- **Como:** o link abre um campo de CEP (máscara `00000-000`) e o botão "Verificar". O aparelho da pessoa **não fala com o ViaCEP**: a página pede `GET /api/cep?cep=<dígitos>` ao servidor do site (rota do Next em `app/api/cep/route.js`, no Vercel), que consulta o ViaCEP (`https://viacep.com.br/ws/<cep>/json/`, público), recebe a resposta e a devolve como veio (mesmo código HTTP e mesmo corpo). Pedido do usuário em 8/11/2026. Mostra embaixo o carregamento e depois o resultado.
- **Rota `/api/cep`:** aceita só dígitos, até 8; fora disso responde 400 por conta própria. Se o ViaCEP não responder em 8 s, 504; se não der para falar com ele, 502. O cabeçalho `X-Resposta-De` diz de quem é a resposta: `viacep` ou `intermediario` (erro da própria rota). Não guarda o CEP. A página espera até 10 s pela rota.
- **Três checagens:** formato (8 dígitos: CEP mais curto vai mesmo assim, e o 400 vem do próprio ViaCEP), CEP existente (ViaCEP) e área atendida: Sorocaba, Votorantim, Itu ou Salto, em SP. Fora delas: "Atendemos Sorocaba, Votorantim, Itu e Salto, num raio de 80 km: se a sua cidade fica perto, pergunte na simulação." (exceção à seção 3.3, que tira a lista de cidades da dobra 1: aparece só nessa resposta).
- **Resposta:** sempre o código (HTTP ou "Sem código HTTP"), o nome do erro e o motivo; no acerto, o endereço encontrado. Também a lista das três checagens e a resposta crua (do ViaCEP ou do servidor do site), fechada e com altura limitada.
- **Privacidade:** o CEP não é guardado nem entra no registro de acessos (seção 13). O ViaCEP vê o IP do servidor do Vercel, não o da pessoa. A política do rodapé não muda (decisão do usuário).

### Acesso de qualquer ponto

- **Computador:** cabeçalho fino e fixo, com a logo e o botão "Pedir simulação".
- **Celular:** cabeçalho só com a logo. Barra fixa na parte de baixo da tela, com o campo da conta, que aparece só depois que o campo do hero sai da tela.
- Cabeçalho e barra somem enquanto o formulário da dobra 5 está visível.
- A barra do celular também some enquanto o campo da conta do fechamento (dobra 8) está visível, para não mostrar dois campos iguais.
- Nenhum menu de navegação na página.

## 5. Marca e cores

- Logo: `assets/logo.svg` (vetor) e `assets/logo.png` (960 × 256 px, fundo transparente). No site, usar o `logo.svg` como imagem. O texto dele não está convertido em curvas e aparece na fonte instalada no aparelho; essa variação é aceita.
- **Cores: só as da logo, sempre lidas de `assets/logo.svg`.** Valores atuais (se divergirem, vale o arquivo):

  | Cor | Valor | Papel | Proporção aproximada |
  |---|---|---|---|
  | Branco | `#FFFFFF` | Fundo | ~75% |
  | Azul-marinho | `#123A55` | Texto, linhas, dobras escuras, foco | ~20% |
  | Âmbar | `#F2A03D` | Botão principal, dados, destaques gráficos, energia do sol, crédito | ~3% |
  | Laranja | `#E8721C` | Hover e clique do botão; degradê da dobra 5 | ~2% |

- **Transparência permitida** nas quatro cores (ex.: azul-marinho a 6% como fundo de cartão, a 70% como texto secundário). Nenhuma cor nova, com três exceções: a cena dia e noite da dobra 3 (seção 8), a imagem de satélite do bloco "Onde atuamos" (dobra 7) e as fotos das obras e da equipe (seção 2), que são fotos. Os traços desenhados sobre elas (borda, raio, pontos, nomes e a grade do trapézio) usam só as cores da logo.
- **Contraste:**

  | Combinação | Contraste | Uso |
  |---|---|---|
  | Azul-marinho sobre branco | ~11,9:1 | Todo texto |
  | Azul-marinho sobre âmbar | ~5,6:1 | Botão principal: fundo âmbar, texto azul-marinho |
  | Azul-marinho sobre laranja | ~3,4:1 | Hover do botão; o texto do botão é sempre tamanho médio em negrito |
  | Âmbar sobre azul-marinho | ~5,6:1 | Números em destaque nas dobras escuras |
  | Branco sobre laranja | ~3,5:1 | Só texto grande e em negrito |
  | Âmbar sobre branco | ~2,1:1 | Nunca como texto, só em formas |

- **Destaque em cor do título do hero:** marca-texto âmbar atrás das palavras, nunca texto âmbar.
- **Sem modo escuro.**

## 6. Tipografia

- **Família:** IBM Plex Sans no texto e IBM Plex Mono nos números e rótulos técnicos.
- **Arquivos locais** em `assets/fonts/` (`woff2`), sem Google Fonts. Pesos: Sans 300, 400 e 700; Mono 400.
- **Apenas três tamanhos.** Nenhum outro.

  | Tamanho | Computador | Celular |
  |---|---|---|
  | Grande | 56 px | 36 px |
  | Média | 22 px | 19 px |
  | Pequena | 15 px | 15 px |

- **Hierarquia** por peso, caixa e espaçamento entre letras, como na logo: "RAVENA" em peso 700 com espaçamento 2 e "SOLAR" em peso 300 com espaçamento 16. Um rótulo pequeno, em caixa alta e bem espaçado, faz o papel de quarto nível.

## 7. Linguagem visual: "Narrativa"

Prancha técnica que vai do dia à noite.

- **Prancha técnica:** fundo branco; linhas finas em azul-marinho; cotas (setas de medida) para mostrar números; dobras numeradas como folhas (`01/08`…`08/08`); números em Plex Mono; rodapé em forma de carimbo.
- **Do dia à noite:** a animação da dobra 3 mostra o dia passando, e a página termina em azul-marinho no fechamento. Não há outro sol animado na página.
- **Elementos tirados da logo:**
  - fotos recortadas no trapézio do painel, com as linhas brancas da grade por cima;
  - os raios do sol (traços curtos de ponta redonda) como marcadores e divisores, no lugar de emoji e ícone genérico;
  - linhas finas nos ângulos da grade do painel como divisória entre dobras, no lugar de blocos de cor.
- **Fundo do hero** (escolhido em 2/11/2026): papel quadriculado de 32 px em azul-marinho a 4%, centrado na largura, que some no pé da dobra; a folha do caso, branca, fica por cima. No computador, com mouse, os quadradinhos num raio de cerca de 80 px em volta do cursor acendem de leve (fundo em azul-marinho a no máximo 3% e linha um pouco mais forte), devagar (cerca de 0,5 s), e apagam mais devagar ainda (cerca de 1,5 s), deixando um rastro discreto por onde o mouse passou. Sem cruzes, mira ou réguas (testadas e tiradas em 2/11/2026 por exagero). É só enfeite: sem número, sem âmbar, invisível para teclado e leitor de tela. No celular, sem JavaScript ou com `prefers-reduced-motion`, fica só a grade parada.
- **Regras para não saturar:**
  1. Um único elemento de destaque por dobra.
  2. Âmbar é botão e dado, azul-marinho é texto, laranja só aparece na interação com o botão e na dobra 5.
  3. Animação só ao entrar na tela, uma vez, nada em loop. Duas exceções: a animação da dobra 3, que segue a rolagem, e o fundo do hero, que segue o mouse.
  4. Tudo desliga com `prefers-reduced-motion`.
  5. O degradê âmbar → laranja, se existir, aparece só na dobra 5.

## 8. Animação dia e noite (dobra 3)

### Comportamento

- A seção fica travada (`position: sticky`) enquanto a rolagem vertical faz a cena avançar. Duração: 1,5 tela de rolagem. **A animação termina quando a noite acaba** (a lua se põe) e a página volta a rolar normalmente; não volta a ser dia.
- **Layout:** no computador, a cena fica à direita e, à esquerda, as frases do roteiro vão aparecendo uma a uma conforme a rolagem; a da fase atual fica em destaque e as anteriores continuam visíveis, mais claras. No celular, a cena fica em cima e só a frase atual aparece embaixo.
- No celular, a barra fixa da simulação continua visível durante a animação.
- Com `prefers-reduced-motion`: dois quadros estáticos, dia e noite.
- **Sem números:** nada de kWh, medidor com valor ou porcentagem.
- **Sem bateria** em nenhum quadro.

### Desenho

- **SVG desenhado à mão no código.** Nenhuma imagem externa, nenhum modelo 3D e nenhuma biblioteca.
- **Vista isométrica (2,5D):** a casa vista de canto, com volume (duas paredes e o telhado à mostra), sobre um bloco de terreno, como uma maquete. Projeção isométrica, sem ponto de fuga. (Avaliado e descartado: 3D real com three.js e modelos prontos, por peso, desempenho no celular, falta de modelo de painel com licença livre e estilo de jogo.)
- **Cenário completo:** céu em degradê, nuvens de dia, estrelas à noite, terreno com grama, calçada e rua, árvores, casas vizinhas mais simples ao fundo, a casa, o poste e a fiação.
- **Quadro retangular e grande:** bem mais largo que alto (cerca de 3:2), com a casa no centro da largura. No computador, a cena avança sobre a margem direita da página para ficar maior; o texto ao lado continua alinhado com o resto da página.
- **Sol e lua fazem um semicírculo ao redor da casa:** o sol de dia e a lua à noite percorrem o mesmo arco, nascendo de um lado e se pondo do outro. Um arco tracejado fino, centralizado no quadro, mostra o caminho. O arco é largo o bastante para passar por fora de casas, árvores e terreno (nunca atravessa um modelo), e o quadro tem céu de sobra acima da maquete.
- **Nada se cruza:** nenhuma linha ou forma atravessa outra de um jeito torto (fio cruzando poste ou janela, faixa saindo do terreno, árvore encostando no telhado, sombra invadindo a calçada). O poste fica do outro lado da rua, e o ramal chega ao padrão de entrada sem passar na frente da casa.
- **Sol = sol da logo** (círculo com cinco raios de ponta redonda). **Painéis:** 14, em pé (2 fileiras de 7), cobrindo quase toda a água da frente do telhado, com sombra, moldura de alumínio e células com a grade clara, como na logo.
- **Cores próprias da cena** (exceção à seção 5, só aqui): céu azul, verdes da grama e das árvores, telha de barro, paredes claras, luz amarelada nas janelas à noite. Âmbar continua reservado ao sol, à energia do dia e ao crédito. O resto da página segue só com as cores da logo.
- **Ar-condicionado:** unidade externa (condensadora) presa na parede lateral, logo acima da janela, bem à vista, com suporte e cano entrando na parede. A ventoinha fica virada para quem olha e **gira à noite**, acompanhando a rolagem (nada em loop); três tracinhos de vento nascem por dentro do círculo da ventoinha, a cerca de 60% do raio (um pouco para dentro da borda da hélice), um a cada terço da volta, e saem para a frente (perpendiculares à face da máquina), levemente curvados, sinalizando a saída do ar. De dia fica parada e sem os tracinhos.
- Peças, cada uma um elemento animável: céu, sol, lua, nuvens, estrelas, casa com telha de barro, painéis, janelas com luz, ar-condicionado com ventoinha, fio até o poste, poste e painel do crédito. A casa vizinha também tem telhado completo e janelas que acendem à noite.

### Fluxo de energia

- Pontos correndo pelos fios (traço tracejado com pontas redondas, em movimento), grandes e com um contorno escuro fino, para ficarem visíveis também no céu claro do dia.
- **De dia:** pontos âmbar, do painel para a casa e da casa para a rede (cabo enterrado até o padrão de entrada, ramal até o poste).
- **À noite:** pontos brancos a 85% de opacidade, no caminho inverso: do poste para a casa.
- **Rede elétrica, como na vida real:** um poste só, do outro lado da rua, com transformador. Dele sai o ramal de entrada (dois cabos com a curva natural) atravessando a rua até o padrão de entrada (poste curto com a caixa do medidor), na frente do lote, à esquerda da casa. Do padrão até a casa, o cabo vai enterrado. Nada de fileira de postes; nenhum fio encosta na casa, no telhado ou nas árvores.

### Barrinha de crédito

- Fica **no canto inferior direito da cena**, como um painel plano (fora do desenho isométrico), com a legenda **"Seu crédito solar"** e, embaixo, "guardado na rede da CPFL". A legenda diz que é solar, que é do cliente e que fica na rede, para não ler como bateria. No celular, e nos quadros estáticos da versão sem movimento (que são menores), onde não cabe dentro da cena sem cobrir o desenho, fica colado logo abaixo do canto inferior direito.
- Preenchimento âmbar, sem números. Enche de dia, esvazia à noite **sem zerar**, e ao amanhecer ainda sobra um pouco.
- Um tracinho marca o nível que sobra ao amanhecer.

### Roteiro

| Rolagem | Cena | Crédito | Legenda |
|---|---|---|---|
| 0–24% | O sol nasce, os painéis acendem e o fluxo âmbar vai do painel para a casa e, desde o primeiro momento, da casa para a rede | Começa com um pouco e já começa a encher | A casa usa a energia que o telhado produz |
| 24–53% | Sol a pino; o excedente continua seguindo para a rede | Enche | O que sobra vai para a rede da CPFL e vira crédito |
| 53–71% | O céu escurece para azul-marinho | Para de encher | Em dia nublado produz menos; à noite, não produz |
| 71–100% | Luzes e ar ligam; o fluxo branco vai do poste para a casa; a lua se põe e a animação termina | Esvazia até o tracinho, sem zerar | O que compensa é o crédito acumulado ao longo do mês |

Sem aviso de fechamento ao final da animação.

### Técnica

- A rolagem vira um número de 0 a 1, e cada peça reage a ele: posição do sol e da lua no arco, cor do céu e das superfícies, giro da ventoinha à noite, brilho dos painéis, direção dos pontos, nível do crédito, luzes e ar.
- JavaScript puro, sem biblioteca.
- **Ordem de construção:** (1) quadros estáticos de dia e de noite para aprovação; (2) animação ligada à rolagem; (3) ajustes no celular e versão para `prefers-reduced-motion`.
- **Como ficou:** o palco fica preso por 1,5 tela de rolagem, com "Dia" ou "Noite" e as frases do roteiro ao lado (no celular, embaixo). As cores vêm das paletas dos quadros estáticos, misturadas conforme a rolagem. Os dois quadros estáticos continuam na página e são o que aparece com `prefers-reduced-motion` ou sem JavaScript.

## 9. Layout e componentes

- **Celular primeiro.** Ponto de troca para o layout de computador: 768 px.
- **Largura máxima do conteúdo:** 1120 px, centralizado. Espaçamentos em múltiplos de 8 px.
- **Formas:** cantos de 4 px (botões, campos, cartões); sem botão em pílula. Linhas de 1 px. Nenhuma sombra.
- **Botão principal:** fundo âmbar, texto azul-marinho, tamanho médio, peso 700. Hover e clique: fundo laranja.
- **Placeholders:** caixa com borda tracejada em azul-marinho e o texto "[aguardando: …]" dizendo o que falta (ex.: "[aguardando: foto da obra]", "[aguardando: telefone]"). Mesmo formato em toda a página.

## 10. Página: metadados e acessibilidade

- **Título:** "Energia solar residencial em Sorocaba e região | Ravena Solar".
- **Descrição:** escrita a partir do brief, com a queda de 75% a 90%. Não reaproveitar a do site antigo ("energia do futuro" é proibido).
- **Favicon:** o sol da logo. **Imagem de compartilhamento:** logo sobre fundo branco.
- **Acessibilidade (nível AA):** `lang="pt-BR"`; rótulo em todos os campos; tudo operável por teclado; foco visível em azul-marinho; textos alternativos nas imagens; a animação tem as legendas também como texto.

## 11. Verificação

Registrar em `VERIFICACAO.md`, com os prints em `verificacao/`:

- Prints de celular (375 px) e computador (1440 px) de cada dobra.
- Cada número e afirmação da página conferido contra o `briefing.md`.
- Ausência das palavras proibidas.
- Contraste das combinações usadas.
- Navegação por teclado e foco visível.
- `prefers-reduced-motion` ligado.
- Formulário: validações, aviso abaixo de R$ 450, estimativa, campo de origem e confirmação.
- Os três CTAs, o cabeçalho fixo e a barra do celular levando ao formulário.

## 12. Em aberto

- Nomes dos bancos e link do Google (fora da página até existirem). Contatos, razão social e marca do inversor foram adotados em 2/11/2026 (`briefing.md`, seção 16) e podem ser trocados pelos reais.
- Destino do pedido de simulação (hoje é placeholder).
- Avisar o cliente sobre a lista riscada (dobra 2) e a estimativa do formulário, por causa do Procon.

## 13. Registro de acessos

Decidido pelo usuário em 2/11/2026. Cada visita é registrada **por pessoa**, numa planilha do Google.

- **O que registra:** IP, horário, cidade, estado e país (calculados pelo Vercel a partir do IP, sem pedir a localização ao navegador), até onde a pessoa foi (a dobra mais funda: conta quando o topo dela passa do meio da tela; o rodapé conta quando aparece no fim da página), a maior % rolada, os botões de simulação usados e até onde chegou no formulário (não mexeu, começou a preencher, chegou ao passo 2, enviou). **Nunca o que a pessoa digita.**
- **Botões:** os mesmos nomes do campo `origem` (seção 4), mas o botão do cabeçalho fixo vira `cabecalho` e o atalho "Ir para a simulação" vira `pular`, para não se misturarem com a barra do celular.
- **Por pessoa:** um código aleatório guardado no navegador (`localStorage`, chave `ravena-visitante`), sem nome nem dado de contato. Se o navegador não deixar guardar, vale só para aquela visita. Sem cookies.
- **Caminho:** `public/js/registro.js` (navegador) → `app/api/registro/route.js` (rota do Next em `/api/registro`, que junta IP, horário e localização) → `planilha/registro.gs` (Apps Script da planilha). O endereço da planilha fica só na variável `PLANILHA_URL` do Vercel (ele funciona como chave), nunca no código nem na página.
- **Planilha:** aba "Visitas" (uma linha por visita) e aba "Pessoas" (uma linha por navegador, com o total de visitas e o mais longe que já foi). A coluna "Ambiente" marca de onde veio o registro (`production` no site no ar).
- **LGPD:** base no legítimo interesse, explicada na política de privacidade do rodapé, sem faixa de consentimento. Registros apagados 6 meses depois da última visita, por uma limpeza diária na própria planilha.

## 14. Contador de simulações (rodapé)

Pedido do usuário em 28/11/2026.

- **Onde:** no fim da página, depois de tudo: última linha do rodapé, abaixo do carimbo.
- **Texto:** "Quantidade de simulações feitas: N", em tamanho pequeno, com o número em Plex Mono.
- **Cor:** azul-marinho a 70% (`--marinho-70`), no lugar do cinza pedido, para não sair das cores da logo (seção 5). Decisão do usuário em 28/11/2026. Contraste de ~4,8:1 sobre branco (AA para texto pequeno, mínimo 4,5:1).
- **O número:** total de linhas da tabela `simulacoes` do Supabase, de todas as pessoas, contando cada pedido (`DADOS.md`). Se alguém pedir exclusão pela LGPD, as simulações da pessoa somem e o total diminui.
- **Caminho:** a página pede `GET /api/simulacoes` ao servidor do site (rota do Next em `app/api/simulacoes/route.js`), que pergunta ao Supabase só a contagem, com a chave de servidor (`SUPABASE_SERVICE_ROLE_KEY` e `SUPABASE_URL`, variáveis do Vercel, nunca no código nem na página). A rota responde `{ "total": N }` e guarda o resultado por 5 minutos. Nenhum dado pessoal sai do banco.
- **Sem número, sem linha:** a linha começa escondida e só aparece quando o número chega. Sem JavaScript, sem as variáveis ou com o Supabase fora do ar, não aparece (nunca um "0" falso).
- **Enquanto o formulário não grava no Supabase** (seção 4, envio ainda placeholder), o número fica parado. O usuário aceitou entrar assim (28/11/2026).

