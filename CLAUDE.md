# CLAUDE.md — Landing page Ravena Solar (P1)

## Objetivo

Landing page para vender **energia solar residencial** da Ravena Solar.
**Foco único: levar o visitante a pedir uma simulação.** Cada seção existe para aproximar o visitante desse pedido.

## Arquivos do projeto (tudo o que é necessário está nesta pasta)

- `briefing.md`: todos os dados da empresa, com as palavras exatas do cliente.
- `DESIGN.md`: todas as decisões de design e de conteúdo (dobras, textos permitidos, formulário, cores, tipografia, animação, layout, acessibilidade e verificação). **Ler inteiro antes de qualquer trabalho no site.**
- `BRAINSTORM.md`: ideias que **não** foram escolhidas. Não usar nada dele sem pedido.
- `SPEC.md`: resumo para pessoas. Não é instrução; em conflito, vale o `DESIGN.md`.
- `DADOS.md` e `supabase/`: tabelas `pessoas` e `simulacoes` do Supabase (plano em `DADOS.md`; migration em `supabase/migrations/`; descrição das colunas em `supabase/TABELAS.md`). O site só lê o total de simulações (contador do rodapé, `/api/simulacoes`); o formulário ainda não grava nelas.
- `VERIFICACAO.md` e `verificacao/`: evidências de verificação (a criar; ver `DESIGN.md`, seção 11).
- `public/assets/logo.svg` e `public/assets/logo.png`: logo da marca. `public/assets/fonts/`: fontes locais.

## Regras inegociáveis

1. **Não inventar dados.** Todo número, prazo, garantia ou afirmação sobre a empresa tem que estar no `briefing.md`. Se faltar algum dado, deixar um placeholder visível e avisar.
2. **Brief vence o site antigo.** Em qualquer conflito, vale o brief (`briefing.md`, seção 12).
3. **Cores da marca:** usar só as da logo, lidas de `public/assets/logo.svg`. Três exceções: a cena dia e noite da dobra 3 pode ter cores próprias (céu, grama, telha, árvores…), conforme o `DESIGN.md`, seção 8; a imagem de satélite do bloco "Onde atuamos" (dobra 7); e as fotos das obras (dobra 4) e da equipe (dobra 7), tiradas do Google Imagens porque o negócio é fictício (`DESIGN.md`, seção 2). Nas fotos, os traços por cima usam só as cores da logo (`DESIGN.md`, seção 5).
4. **Tom:** "Direto e específico. Somos técnicos e gostamos de número."
   - Proibido: "energia do futuro", "sustentabilidade" como slogan, "revolução solar", "grátis", economia de 95%, prazo inventado.
   - Conta de luz **não zera**: a queda média é de 75% a 90%.
5. **Não oferecer** bateria, sistemas para indústria ou comércio acima de 75 kWp, nem manutenção de sistema instalado por outra empresa.
6. **Na dúvida, parar e perguntar.** Diante de qualquer dúvida significativa, de contradição entre os documentos do projeto (`CLAUDE.md`, `DESIGN.md`, `briefing.md`) ou de qualquer adição que não esteja prevista neles, parar o que está fazendo e perguntar ao usuário antes de seguir. Não escolher sozinho, não presumir e não "resolver depois".
7. **Revisar antes de entregar.** Depois de qualquer trabalho no site, revisar todo o trabalho feito, no navegador, no celular (375 px) e no computador (1440 px):
   - a) verificar e relatar todos os problemas de funcionamento e de estética encontrados;
   - b) corrigir tudo antes de entregar.

   Se alguma correção depender de uma decisão que não está nos documentos, vale a regra 6.

## O cliente (resumo)

- Ravena Solar, integradora com sede em Sorocaba: seis anos, onze pessoas, 412 sistemas residenciais instalados.
- Atende Sorocaba, Votorantim, Itu e Salto, num raio de 80 km. Distribuidora: CPFL.
- Faz projeto, homologação, instalação e acompanhamento. Equipe própria, com carteira assinada, sem terceirizar.
- Sistema típico de 5 a 8 kWp, com 12 a 20 painéis, de R$ 14 mil a R$ 19 mil (ticket médio de R$ 16.300).
- Retorno em 3 a 4 anos. Vida útil acima de 25 anos.
- Prazo de 45 a 60 dias da assinatura à ligação, sendo 2 dias de instalação.
- Garantias: 25 anos de performance do painel, 10 do inversor e 5 da instalação (incluindo infiltração causada pela obra).
- Financiamento com dois bancos. Entrada zero é possível, e a parcela costuma ficar próxima da conta de luz atual.
- **Público:** dono da própria casa, de 35 a 60 anos, com conta de luz **acima de R$ 450/mês**. A página deve desestimular pedidos de quem tem conta baixa (ex.: R$ 200).
- **Provas:** nota 4,8 no Google (137 avaliações), 412 sistemas, fotos de 40 obras, 3 depoimentos em vídeo (Votorantim e Itu, 2025), caso de Sorocaba (conta de R$ 780 → R$ 118, 6,4 kWp, março de 2025) e assistência técnica autorizada da marca do inversor.
- **Meta:** passar de cerca de 12 para 25 simulações por mês.

## Simulação (conversão)

- Campos obrigatórios: **nome, WhatsApp, cidade, valor médio da conta de luz.**
- Anexo opcional: foto ou PDF da conta.
- Promessa: resposta no mesmo dia útil, por WhatsApp. Visita técnica "gratuita e sem compromisso" (palavras do cliente).
- O visitante deve conseguir pedir a simulação **de qualquer ponto da página**.
- A página tem três CTAs principais de simulação, e o segundo vem logo depois da prova social. Detalhes no `DESIGN.md`.

## Pendências

Em 2/11/2026 o usuário mandou tirar todos os placeholders da página: contatos, razão social e marca do inversor foram preenchidos com dados plausíveis, registrados no `briefing.md` (seção 16). Falta só o destino do pedido de simulação. Ver as lacunas no `briefing.md` (seção 14).

## Técnica e publicação

- **Stack:** projeto Next (desde 8/11/2026, a pedido do usuário). A página continua em HTML, CSS e JavaScript puros, sem React e sem biblioteca na página; o Next só serve os arquivos e roda as rotas `/api/registro`, `/api/cep` e `/api/simulacoes`.
- **Estrutura:** `public/index.html`, `public/css/`, `public/js/` e `public/assets/` (logo, fontes e imagens); o endereço `/` mostra `public/index.html` (reescrita em `next.config.mjs`). `vercel.json` fixa o framework como Next. Nada carregado de fora da pasta: a página só fala com o próprio site.
- **Rodar local:** `npm install` e depois `npx next build && npx next start` (ou `npx next dev`).
- **Registro de acessos:** `public/js/registro.js` → rota do Next em `app/api/registro/route.js` (endereço `/api/registro`) → planilha do Google (`planilha/registro.gs`). Registra IP, horário, localização, até onde a pessoa foi e se usou a simulação, por pessoa, sem guardar o que ela digita. Detalhes no `DESIGN.md`, seção 13.
- **Repositório:** `github.com/jpad132456-cyber/ravena-solar` (público), branch `main`.
- **Hospedagem:** Vercel, projeto `ravena-solar` (https://ravena-solar-kappa.vercel.app). Cada envio para a `main` publica **direto em produção**.
- **Fluxo de branches (vale a partir de 24/11/2026):**
  - **Toda alteração no site é feita numa branch**, criada a partir da `main` atualizada. Nunca commitar nem enviar direto na `main`.
  - A alteração só entra na `main` depois de juntada (merge) a partir da branch, e isso só acontece pelo pull request.
  - **Pull request: só abrir com autorização expressa do usuário**, dada no chat, para aquela alteração. Terminado o trabalho na branch, commitar, enviar a branch ao repositório se for útil e **perguntar** se o usuário quer o pull request. Sem um "sim" claro, não abrir, e não juntar nada à `main` por outro caminho (merge local, push na `main`, `gh pr merge`).
  - A autorização vale só para o pull request pedido; não se estende às próximas alterações.
- **Verificação de CEP:** o "Meu CEP é atendido?" do hero pede `/api/cep` (`app/api/cep/route.js`), que consulta o ViaCEP pelo servidor e devolve a resposta como veio. O aparelho do visitante nunca fala direto com o ViaCEP. Detalhes no `DESIGN.md`, seção 4.
- **Contador do rodapé:** "Quantidade de simulações feitas: N". A página pede `/api/simulacoes` (`app/api/simulacoes/route.js`), que conta as linhas de `simulacoes` no Supabase com `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY` (variáveis do Vercel). Sem número, a linha não aparece. Detalhes no `DESIGN.md`, seção 14.
- **Envio do formulário:** placeholder. O formulário valida os campos e mostra a confirmação, mas não envia nada até o cliente definir para onde vão os pedidos. Deixar isso comentado no código e registrado no `VERIFICACAO.md`. As tabelas `pessoas` e `simulacoes` já têm migration (`supabase/`, ver `DADOS.md`), mas o formulário não grava nelas: ligar é trabalho futuro. O site só lê o total de linhas de `simulacoes` para o contador do rodapé.

## Ordem de trabalho

1. Esqueleto das 8 dobras só com texto (sem visual), para o usuário revisar os textos.
2. Visual (cores, tipografia, layout e componentes), depois de aprovados os textos.
3. Animação da dobra 3, na ordem da seção 8 do `DESIGN.md`, começando pelos quadros estáticos para aprovação.
4. Ajustes no celular e verificação (`DESIGN.md`, seção 11).
