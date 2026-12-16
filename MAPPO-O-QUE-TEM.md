# MAPPO — O que o app já tem

> **Leia este arquivo antes de começar qualquer trabalho no MAPPO.**
> Ele e o [MAPPO-O-QUE-FALTA.md](MAPPO-O-QUE-FALTA.md) são a fonte de verdade sobre o
> estado do produto. Não vasculhe o código para descobrir o que existe — comece por aqui.
>
> **Regra de atualização:** este arquivo descreve **o que está publicado**. Nada entra aqui
> antes do commit + publicação. Ao final de cada publicação: mover o item de
> `MAPPO-O-QUE-FALTA.md` para cá e registrar no histórico no fim do arquivo.

**Estado:** publicado até o commit `5a38dc7` · atualizado em 15/10/2026
**Endereço:** https://inteligenciaartificial341-code.github.io/MAPPO/

---

## 1. O que é

Aplicativo de gestão de equipes em campo. O gestor cria e distribui os serviços; o técnico
executa pelo celular registrando check-in por GPS, fotos, checklist e assinatura do cliente;
o gestor acompanha em tempo real, inclusive a posição da equipe no mapa.

Roda no navegador, instalável como app (Android, iPhone e computador). Dados na nuvem,
sincronizando sozinhos entre todos os aparelhos da empresa.

**Decisão de produto (16/09/2026):** ferramenta **interna** da Elite Ar. Não é SaaS para
vender — não há cadastro self-service nem cobrança, e isso é intencional por ora.

## 2. Perfis

| Perfil | O que enxerga |
|---|---|
| **Gestor** | Tudo: cria OS, cadastra clientes e equipe, define checklists e preços, aprova/devolve serviços, vê mapa e financeiro |
| **Técnico / prestador** | Só o que foi atribuído a ele: executa serviços, faz check-in, tira fotos, colhe assinatura, liga o GPS ao vivo |

O perfil vem do cadastro na empresa, não é escolhido no login. Cada empresa é isolada.

## 3. Entrada no app

- **Cadastro da empresa** — e-mail/senha, nome e ramo (Refrigeração/Climatização, Manutenção
  Predial ou ramo próprio digitado). O ramo já traz checklist e tabela de serviços prontos.
- **Aprovação manual** — a empresa nasce "pendente" e é liberada à mão no console do Firebase.
- **Convite do técnico** — o gestor cadastra e gera um código de uso único, **válido por 7
  dias**; o técnico cria a conta e se vincula sozinho. Revogável a qualquer momento.
- **Login** — e-mail e senha, com mensagens de erro em português.
- **Esqueci minha senha** — link na tela de login envia um e-mail de redefinição (pelo próprio
  Firebase, sem servidor). A resposta é sempre a mesma exista a conta ou não, para não revelar
  quais e-mails estão cadastrados.

## 4. Funções do gestor

### Painel
Contadores (total, pendentes, em andamento, concluídas), alerta de OS atrasadas, ordens
recentes, status da equipe e próximas manutenções. Card do VRF quando o ramo usa.

### Ordens de serviço
- Criar: cliente, endereço, tipo, técnico, data/hora, quantidade de itens, observações
- Filtros: Todas, Pendentes, Em andamento, Em revisão, Concluídas, Atrasadas
  (pendente com data vencida vira "atrasada" sozinha)
- No detalhe: **trocar o técnico responsável**, ver fotos em tela cheia, escrever nota pro
  técnico, lançar valor e marcar pago/a pagar, **devolver para revisão com motivo**, gerar
  link pro cliente, agendar a próxima manutenção, excluir
- Concluída, a OS pode virar **PDF para enviar ao cliente**: fotos dos equipamentos, checklist
  executado, registro fotográfico e o aceite assinado — o mesmo padrão do relatório VRF

### Clientes
Cadastro (nome, endereço, contato), histórico de visitas por cliente, sugestão automática
ao criar OS.

### Manutenções
Agendamento com tipo (Preventiva/Corretiva/Limpeza) e recorrência (única, 3, 6 ou 12 meses).
Ao concluir uma recorrente, **a próxima é criada sozinha**. Gera OS a partir da manutenção.
**Editável depois de criada** — inclusive trocar o técnico, essencial quando alguém sai da
empresa e a manutenção se repete mês a mês. Se já tinha sido enviada ao Google Agenda, o app
avisa e reabre a Agenda com os dados novos (o evento antigo precisa ser apagado à mão).
Aviso automático 7 dias antes (na plataforma e por notificação do navegador). Botão para
Google Agenda.

### Tarefas adicionais
Trabalhos avulsos fora do fluxo de OS: nome, descrição, técnico, limite de fotos e bloco de
notas opcional. O técnico faz check-in de presença.

### Módulo principal
Tela do serviço principal ("Sistema Split" em refrigeração; renomeável nos outros ramos).

### Mapa ao vivo
Posição de cada técnico (check-in e GPS ao vivo), painel por técnico, lista da equipe
(online / última posição / sem dado) e histórico completo de localização com horário.

**Check-in no mapa (`2a7df55`):** no histórico, a linha de check-in com local vira "Ver no mapa" — o mapa centraliza no ponto, com o marcador da pessoa, o círculo da precisão e "Voltar ao ao vivo". O local fica no documento `live/{uid}` de cada técnico, que **só ele grava** (no histórico compartilhado um colega poderia forjar o local); quem vê é a equipe, o mesmo alcance do GPS ao vivo. Guarda os **50 check-ins mais recentes** por técnico (o documento é regravado a cada 5 s no ao vivo e todo celular o baixa). Check-in anterior à entrega, ou mais antigo que os 50, diz "local não registrado". Limite conhecido: técnico renomeado perde o "Ver no mapa" dos check-ins com o nome antigo.

### Sistema VRF (obras)
Só no ramo com VRF. Várias obras simultâneas; configuração de andares e data-meta;
**10 fases fixas** com etapas editáveis (Perfuração e Suporte das Evaps, Linha Frigorígena,
Drenagem, Comunicação e Elétrica, Instalação da Condensadora, Conexões das Evaporadoras,
Pré-Vácuo, Startup Final, Acabamento e Entrega, Entrega); progresso em % por fase/andar/obra;
**missão da semana** (prioridades por andar); atribuição de técnicos por obra; abas Painel,
Andares, Mapa, Fotos e Relatórios; exportação de PDF por andar; link de acompanhamento por andar.

### Link de acompanhamento do cliente
Link por OS ou por andar de obra. Cliente abre no navegador, **sem instalar e sem login**, e
vê fotos e etapas atualizando conforme o técnico lança. Mostra só aquele serviço. Vale
**30 dias**, revogável. Botão de envio por WhatsApp.

### Financeiro
Tabela de preço por categoria (preenche a OS automaticamente); valores por prestador, OS a OS,
separados em pago / a pagar / sem status; notas de adiantamento (anotação, não entra no cálculo),
que podem ser **excluídas** com registro de quem excluiu. **Filtro de período** (este mês, 30
dias, 90 dias, este ano, desde sempre) valendo para o resumo e para as notas.

### Configurações
Equipe (cadastro, convite, módulos, obras VRF, remoção) · Checklist de Instalação e Manutenção ·
Checklist VRF · Nome do módulo · Notificações · Google Agenda · Sincronização (forçar sync,
diagnóstico).

### Abrir no mapa, a partir do endereço
No detalhe da OS (rodapé do modal) e na tela de execução do técnico há um botão
**Abrir no mapa**. **Não existe campo novo para preencher:** o app lê o endereço que já está
cadastrado e decide sozinho.

- Se o endereço **contém um link de mapa** — daqueles que o cliente manda pelo WhatsApp —
  o botão abre **aquele link**. Vale para `maps.app.goo.gl`, `goo.gl/maps`, `maps.google.*`,
  `google.*/maps` e `waze.com`.
- Se **não contém**, o botão abre a busca do Google Maps pelo endereço escrito.
- **O link é conferido pelo endereço real do site (hostname), nunca por pedaço de texto.**
  `evil.com/?x=maps.google.com` contém "maps.google" e não é mapa; `google.evil.com`,
  `evilgoo.gl` e `notwaze.com` também não passam. O que não for mapa **não sequestra o botão**:
  cai na busca pelo endereço. Só `http` e `https` abrem.
- **Apóstrofo e parêntese dentro do link não cortam mais o endereço.** Um link de
  `.../place/D'Avila+Comercio` abre inteiro; antes abriria `.../place/D` — levando o técnico
  ao lugar errado **sem avisar**, que é pior que não ter botão.
- Toque repetido abre **uma** vez; se o navegador bloquear a aba, o app **avisa** em vez de
  ficar mudo.

### Menu do cliente: editar, fixar e excluir
Cada cartão de cliente tem um **⋮** no canto, que abre **Editar · Fixar no topo · Selecionar
várias · Excluir**. O "Excluir" vem em vermelho e separado por uma linha — cor com significado,
de propósito.

- **Excluir apaga o cadastro, nunca as OS nem as manutenções.** O app diz **quantas** existem
  antes de perguntar, e explica o que acontece em cada caso: com OS o cartão continua na lista
  (ele é montado das OS); sem OS e com manutenção, o cartão **sai** e a manutenção agendada
  continua lá. Se o cliente estiver fixado, avisa que a fixação também se perde.
- **Se a gravação falhar no meio** (memória do aparelho cheia), nada fica pela metade: o estado
  volta ao de antes em memória **e** no disco, e o gestor é avisado.
- **Fixar no topo** guarda a marca no próprio cadastro do cliente, não numa lista de nomes à
  parte — lista por nome quebraria ao renomear, que é o defeito que a entrega anterior passou
  três rodadas consertando. Fixar quem só existe nas OS cria o cadastro, passando pelas mesmas
  guardas do "Novo cliente".
- **"Selecionar várias" ainda não faz nada** — a opção aparece e avisa que vem em seguida.

## 5. Funções do técnico

### Execução de uma OS — 4 passos
1. **Chegada** — check-in com horário e localização
2. **Registro fotográfico** — refrigeração: marca, modelo e foto das etiquetas da evaporadora
   e condensadora de cada split; outros ramos: foto de antes e depois de cada item
3. **Checklist** (ou "Registro da limpeza", em manutenção) — marcar cada item com foto obrigatória
4. **Assinatura do cliente** na tela

O botão **Concluir só libera** com tudo obrigatório feito: check-in, fotos de todos os itens,
itens críticos marcados com foto, e assinatura — e, quando algo falta, **o app lista o que
falta** em vez de só deixar o botão apagado. Fotos são comprimidas antes de enviar.
Devolvida para revisão, o técnico vê o motivo e refaz.

### Outros
- **GPS ao vivo** — até 10h contadas do check-in do dia, desliga sozinho, com consentimento
  explícito e tentativa de manter a tela ativa
- **Avatar** — como aparece no mapa do gestor
- **Tarefas** — check-in, fotos e notas
- **Editar cliente** — nome, endereço e contato. Renomear **arrasta o nome** pelas OS e pelas
  manutenções, então o cliente nunca se desliga do próprio histórico. Nome repetido é recusado
  nomeando o que já existe; duas grafias do mesmo nome o app **pergunta antes de juntar**, e
  cancelar não muda nada. Endereço e contato aparecem no cartão e no detalhe
- **Manutenções** — aparecem sozinhas na data
- **VRF** — escolha da obra, check-in diário com GPS, aba Missão e abas por andar (marcar etapa,
  foto, nota), mapa e fotos da obra, envio de relatório do dia

## 6. Recursos gerais

- Sincronização em nuvem em tempo real entre todos os aparelhos
- Instalável como app com ícone próprio e tela de abertura (Android, iPhone, computador)
- Layout Desktop (menu flutuante) e Mobile (barra inferior)
- **Tutorial guiado** no primeiro acesso (spotlight + cartão) e **mini-tutorial em cada tela**
  na primeira visita; botão "?" reabre
- Compartilhar o app e avaliar/enviar sugestões de dentro dele
- Vocabulário adaptado ao ramo

## 7. Segurança

- Login real por e-mail e senha; isolamento total entre empresas
- Dados sensíveis (equipe, preços, financeiro, checklists, obras) só o gestor altera
- Localização só com consentimento; GPS ao vivo expira sozinho
- **A posição de cada pessoa é um documento só dela** (`live/{uid}`): só o dono escreve,
  ninguém apaga — nem ele — e o caminho antigo, que era compartilhado, está **negado a**
  **todos**, inclusive ao gestor. Posição é a prova de onde o técnico esteve
- Links públicos expiram em 30 dias e são revogáveis; convites de acesso expiram em 7 dias
- O código do link público e o do convite saem do gerador seguro do navegador
  (`crypto.getRandomValues`), não de `Math.random`, que é previsível
- **Técnico removido perde o acesso na hora**, sem precisar recarregar a página
- Escape de conteúdo digitado (XSS) e verificação de integridade das bibliotecas externas (SRI)

## 8. Proteções contra falha silenciosa

- **Memória do aparelho cheia** — se o `localStorage` estoura, o app avisa com modal
  bloqueante dizendo que **não foi salvo** e o que fazer, em vez de perder o trabalho do
  técnico em silêncio
- **Falha de sincronização visível** — faixa de alerta na tela quando algum dado não está
  chegando ao servidor, com a hora em que o problema começou; some sozinha ao normalizar
- **Aviso preventivo de espaço** — alerta a 76% do teto de 1 MiB por documento, antes de
  estourar
- **Tabela de espaço por documento** em Configurações → Sincronização, com barra e
  porcentagem do limite (fotos de obra aparecem **uma linha por andar**, que é como vão
  para a nuvem)
- **Fotos de obra divididas por andar na nuvem** — cada andar tem seu próprio documento, com
  seu próprio limite. Além de remover o teto, faz cada foto nova trafegar só o andar que
  mudou, em vez do acervo inteiro
- **Fotos da OS em um documento por foto** — mesma ideia, levada ao limite onde ela mais doía:
  uma única OS com fotos chegava a 1082 KB e o servidor recusava o registro inteiro. Cada foto
  agora tem seu próprio documento, o registro das ordens ficou em poucos KB, e uma foto grande
  demais é deixada de lado com aviso **sem travar as outras**
- **Sessão do Firebase ausente não deixa mais o app numa casca vazia** — se a sessão da nuvem
  se perde com a sessão local presente, o app pede login de novo em vez de abrir sem nuvem e
  sem avisar. Nenhum dado do aparelho é apagado nesse caminho
- **Abrir o link do cliente não derruba o login de quem abriu** — o link público reaproveita a
  sessão que já existe no navegador, em vez de criar uma identidade anônima que substituía a
  do gestor (o Firebase só admite um usuário por navegador)

---

## 9. Aviso de versão nova, e quando o app se atualiza

O app avisa quando sai versão nova e **se atualiza sozinho** — decisão do proprietário em
01/10/2026 — mas só em hora segura: nunca com modal aberto, foto em tela cheia, campo com
texto não salvo, ou operação em voo (foto comprimindo, gravando no aparelho, ou subindo).
Perder foto de serviço executado é a linha vermelha do projeto.

- **O aviso é uma pílula fixa no rodapé**, na paleta da logo (petróleo), com botão "Atualizar"
  e ícone do sistema de ícones do app. No celular ocupa a largura toda, acima da barra.
- **Nunca aparece na página do cliente.** O link de acompanhamento é tela dele; nem o aviso
  aparece, nem a página recarrega sozinha.
- **O botão "Atualizar" apressa, não atropela:** mostra "Atualizando…" e recarrega assim que
  for seguro. Quando a espera não resolve (texto não salvo), diz o motivo em vez de fingir.
- **O `CACHE_VERSION` do `sw.js` é a impressão digital da casca** (`index.html` + os ícones).
  O navegador só instala um Service Worker novo quando esses bytes mudam, e é essa instalação
  que avisa as abas abertas. Publicar sem trocar o selo deixa o `npm test` vermelho, com a
  linha pronta para colar — depender de lembrar falhou em 41 publicações seguidas.
- **A faixa de "sem conexão" também passa pela guarda:** o toque reconecta, mas espera o que
  estiver sendo salvo; abandona o pedido se a nuvem voltar sozinha; e recusa quando o aparelho
  está sem rede, em vez de trocar o app pela tela de erro do navegador.

A receita de origem (do SONNAR IA, escrita pelo proprietário) está em
[RECEITA-ATUALIZACAO.md](RECEITA-ATUALIZACAO.md).

## 10. Rede anti-regressão (testes)

Não é funcionalidade para o usuário — é o que impede funcionalidade que já funcionava de
parar de funcionar. Existe porque em 24/09/2026 três defeitos apareceram juntos em coisas
que já funcionavam e **não havia como perceber** antes do usuário.

- **Suítes Playwright versionadas** em `testes/`, mais os diagnósticos. Antes viviam numa
  pasta temporária do sistema, que já tinha sido apagada **três vezes** — enquanto não
  estavam versionadas, não existiam. Quantas são hoje: `npm run test:lista` (o número não
  fica escrito em documento nenhum, para não envelhecer)
- **Um comando só:** `npm test` roda tudo em série, imprime o resultado de cada arquivo e
  termina com a contagem. Sai com código diferente de zero se qualquer suíte falhar
- **Suíte nova entra sozinha:** basta chamar-se `teste-algo.js` — não há lista para
  cadastrar. E um `teste-*.js` que **não** imprime o veredito `TODOS OS CHECKS … PASSARAM`
  é tratado como **falha**, nomeada na saída: não existe suíte que pare de reprovar em
  silêncio
- **O runner tem a sua própria suíte** (`teste-runner.js`): ele é o único ponto que
  converte "uma suíte falhou" em "CI vermelho", então está testado com arquivos de mentira
  numa pasta temporária
- **As regras do Firestore têm rede** (`teste-regras.js`, `npm run test:regras`): sobe o
  **Firestore Emulator** e exercita o `firestore.rules` do repositório nos **dois sentidos**
  — quem pode e quem **não** pode. Cobre isolamento entre empresas, link público do cliente
  (vivo, vencido, sem sessão, e a tentativa de listar a coleção para enumerar todos os
  tokens), workspace pendente de aprovação, documentos só-gestor, convite de prestador
  (criar, revogar, consumir, prazo, escalonamento), avaliação write-only, o metadado do
  workspace e o ponteiro de descoberta. Antes disso as regras eram a **única parte do app
  sem rede nenhuma** — e defeito de regra não tem sintoma: ninguém reclama, nada quebra na
  tela, e a empresa A lê os dados da empresa B em silêncio
- **Gap já aceito pelo proprietário ganha um caso marcado `[GAP ACEITO]`**, com o porquê
  escrito no próprio teste (técnico escreve `mappo_os` e `pub_*`; gestor cria ponteiro de
  qualquer uid; convite antigo sem prazo continua valendo; **o mesmo convite serve a duas
  pessoas** enquanto ninguém o marcar como usado). Não é para reprovar a decisão dele — é
  para **impedir que ela mude sozinha**, sem ele saber. A contagem final **separa** garantia
  de gap aceito, porque somar os dois fazia quem lê o verde superestimar a rede
- **A suíte de regras se defende de encolher em silêncio**, o mesmo buraco que o runner tinha
  um nível acima: a contagem de casos tem **piso conferido** (apagar um grupo reprova, não
  fica verde com um terço da cobertura); as listas de `isGestorOnlyDoc` (10 docIds) e
  `ramoValido` (8 chaves reservadas) são **lidas do próprio `firestore.rules`** e reprovam se
  divergirem das do teste — acrescentar um item na regra sem acrescentar o caso é falha
  nomeada; toda leitura permitida **confere o conteúdo** (para um membro a regra permite ler
  documento inexistente, então "não lançou" não provava nada); e a suíte **coleta todas as
  falhas** em vez de parar na primeira, porque afrouxar uma regra costuma derrubar dez
  garantias e ver só uma esconde o tamanho do estrago
- **A exigência do `CLAUDE.md` passou a ter comando.** "Regras só mudam após teste no
  Emulator" existia desde sempre sem suíte versionada: as verificações de `c56d38b` (19), da
  auditoria de 01/09 (50) e do ponteiro de workspace (9) foram rodadas à mão e
  **descartadas**. Agora é `npm run test:regras`, e entra sozinha no `npm test`
- **Publicar as regras deixou de ser ato de memória** (`npm run regras:publicar`): o comando
  roda a suíte de regras **primeiro** e só publica se ela passar; no fim imprime o sha256 do
  arquivo publicado, o commit e se a árvore estava suja, para sobrar com o que conferir
  depois. Antes não existia passo de publicação em lugar nenhum — editar as regras, ficar
  verde, commitar e **esquecer de publicar** deixava produção com as regras antigas e o
  `npm test` verde do mesmo jeito. O comando tem suíte própria (`teste-publicarregras.js`),
  porque ele é o único ponto que decide "pode publicar"
- **E dá para medir o que produção de fato aplica** (`diag-regrasreais.js`, fora do
  `npm test`): a ferramenta do Firebase publica regras mas **não consegue ler de volta**, então
  o diagnóstico não compara texto — ele **tenta operações que as regras devem negar** e acusa
  qualquer uma que passe. Rodado em 10/10/2026, logo depois da primeira publicação por esse
  caminho: **0 sondas passaram**
- **A suíte de regras nunca toca em produção:** projeto `demo-mappo-regras` no emulador
  local — o prefixo `demo-` é a garantia do próprio Firebase de que nem o SDK nem o emulador
  falam com um projeto real. Sem credencial, sem `firebase login`, sem rede. Custo zero,
  igual na máquina do proprietário e no CI (que instala Java 21 e guarda o emulador em cache)
- **`firebase.json`, `.firebaserc` e `firestore.indexes.json` passaram a ser versionados.**
  Os três eram arquivos não commitados desde a auditoria inicial — sem eles o emulador não
  sobe igual em lugar nenhum, e o CI não tinha como rodar a suíte de regras. O `firebase.json`
  ganhou o bloco `emulators` (porta fixa, interface desligada), e é de lá que a suíte lê a
  porta, para o número não viver em dois arquivos
- **Suítes x diagnósticos:** suíte reprova de verdade; diagnóstico só mede e nunca reprova
  a execução, então investigação não vira alarme falso
- **A suíte mede geometria de celular, não só texto** (desde 12/10/2026): a rede media só
  `textContent` num navegador de 1280×720, e foi por isso que um botão nasceu atrás do rodapé
  grudado do modal **com a suíte verde**. Agora há casos que abrem contexto de celular em quatro
  tamanhos (390×844, 375×667, 360×640, 320×568) e afirmam altura de alvo, sobreposição e
  `elementFromPoint` — e que **acusam medição inválida** em vez de devolver "nada encontrado"
  quando a tela de login ainda está no caminho
- **As cinco armadilhas de medição estão escritas** em `testes/README.md`, com o episódio real de
  cada uma. A da tela de login pegou três medições num único dia, e duas delas quase viraram
  relato de defeito inexistente
- **A regra dos ícones tem mecanismo** (desde 15/10/2026): a suíte varre os ícones do app
  rodando e reprova se **qualquer um** tiver cor própria (`fill=`, `stroke=`, cor literal), com
  controle positivo de ícones forjados. Antes a regra existia só no `CLAUDE.md` — e pintar um
  ícone de vermelho deixava a suíte verde, o que é a definição de regra sem mecanismo
- **GitHub Actions a cada push em `main` e a cada PR** (`.github/workflows/testes.yml`):
  roda o mesmo `npm test` e **marca** o commit. Custo zero — só runner público gratuito.
  O CI não publica, não faz deploy e não toca em produção. **Marcar não é impedir:** o job
  roda depois do commit já estar em `main`, e o GitHub Pages publica de `main` sem consultar
  o resultado. Para o vermelho de fato barrar a publicação falta ligar proteção de ramo
  exigindo o status check — o passo a passo está no `CLAUDE.md` e só o proprietário pode
  fazer
- **Artefatos da falha guardados:** quando o CI fica vermelho, as capturas de tela e os PDFs
  gerados pelas suítes ficam anexados à execução por 7 dias, em vez de morrerem com o runner
- **Os que batem em produção ficam fora** do `npm test` e do CI (`diag-difer`,
  `diag-linkreal`, `diag-pubreal`, `diag-swcache`, `diag-regrasreais` — quantos são, em
  `npm run test:lista`): dependem de rede, do site publicado e do estado da conta do
  proprietário. Rodam só à mão, com `npm run test:producao`
- **Timeout de 5 minutos por suíte:** suíte travada é abortada, contada como falha e
  nomeada — nunca deixa o CI pendurado
- **Regra escrita em `CLAUDE.md`:** todo defeito relatado **vira teste antes de virar
  correção**. O teste falha primeiro, provando que reproduz o defeito, e só depois passa
- **O que navegador automatizado não alcança** (Google Agenda, notificação real do
  aparelho, WhatsApp, câmera de celular, instalação do PWA) está em
  `testes/VERIFICACAO-MANUAL.md`, como lista curta de conferência à mão
- Como rodar, como rodar uma só, como provar que um teste pega o defeito (com `MAPPO_RAIZ`,
  contra a versão anterior) e como escrever uma suíte nova: `testes/README.md`

---

## Histórico de publicações

> Uma linha por commit publicado, do mais recente para o mais antigo.

| Data | Commit | O que entrou |
|---|---|---|
| 16/12/2026 | `2a7df55` | **Tocar num check-in do histórico abre o mapa no local dele (A2).** Pedido do proprietário: ver de onde o técnico fez o check-in, mesmo se ele estava offline. O local passou a ser gravado no check-in, no documento por pessoa que só o dono grava (o proprietário escolheu proteger antes de publicar). A revisão achou que um check-in fazia o celular regravar o documento sem parar (213 gravações em 3 s, estouraria a cota do Firebase no dia): corrigido e medido, 1 gravação; o teste reprova o código anterior. Limite de 50 check-ins por técnico aprovado pelo proprietário. Suíte nova `teste-checkinmapa.js` (41 verificações, 20 mutações pegas); `npm test` 39/39 |
| 16/12/2026 | `7da3533` | **O CI volta ao verde depois de dois meses.** Desde `bc2fb94` (15/10) todo push saía vermelho no GitHub, sempre na mesma suíte (`teste-editarcliente`, celular de 320 px), e passava no Windows — foi lido como instabilidade, mas falhava em **todas** as rodadas. Causa lida no log do CI: em Linux a lista cai alguns px mais baixo e, com a página rolada, o ⋮ do 1º cartão fica sob a barra do topo (sticky); a varredura só pulava botão acima de `top 0` e contou isso como toque roubado. O filtro passa a usar a borda de baixo da barra do topo, como já fazia com a de baixo. Controles: camada invisível sobre os botões ainda reprova a varredura (12–14 toques roubados por tela) e ⋮ sob o FAB ainda reprova. Medido no próprio CI: 38/38 |
| 16/12/2026 | `2a96be5` `5beaf1f` | **App mais leve e revisão por nível de risco.** O proprietário perguntou se dava para enxugar as linhas e se a forma de revisar gastava agente à toa. Medido: **35% do `index.html` eram comentários** contando a história das correções, baixados por todo celular e lidos por todo agente; código morto, quase nenhum (1 função, que é usada por teste e ficou). Comentário de várias linhas virou a primeira frase dele: **12.630 → 10.596 linhas, 806 → 657 KB (253 → 196 KB comprimido)**, com prova de código idêntico (a ferramenta reprova se uma letra de código mudar — controle positivo feito) e 38/38 suítes verdes. Botões só com ícone ganharam `aria-label` (Nova OS, menu, Sincronizar, avatares). Revisão: tabela de níveis 0–3 no `CLAUDE.md` — agente só onde ele já achou defeito real (dado, sincronização, segurança); `npm run controle -- testes/teste-x.js` prova sozinho que o teste reprova a versão anterior (testado nos dois sentidos com `teste-obras.js`). As duas ferramentas e as regras de dado do MAPPO foram para o kit de apps (`0490af0`, revisão geral 81/81) |
| 16/12/2026 | `14b2543` | **Caixinhas de obras ao entrar no VRF e "Nova obra" em Configurações.** O proprietário: *"tinha pedido para adicionar mais de uma obra... em configurações não tem como"*. Causa medida: o botão "Nova obra" só existia na lista de obras, e a lista (e o "Trocar obra") só aparecia com **duas ou mais** obras — com uma obra só, não havia caminho para criar a segunda. Agora o gestor que entra no Sistema VRF vindo de fora cai na lista de caixinhas (com "Nova obra") mesmo com uma obra; tocar na caixinha abre o painel daquela obra; o botão "Obras"/"Trocar obra" fica sempre no painel; Configurações ganha o cartão **Obras VRF** (criar e abrir qualquer obra); o subtítulo de Andares/Fotos/Relatórios mostra o nome da obra aberta. Técnico continua entrando direto no painel. Escolher ou criar obra a partir de Configurações abre o painel dela, não a lista — desfeito numa cópia, o teste pega. Suíte nova `teste-obras.js`. `npm test` 38/38 |
| 16/12/2026 | `7a8136c` | **Lixeira nos relatórios VRF, e a exclusão passa a sobreviver ao sync.** O proprietário: *"o relatório não é apagável... vai ficar cheio de relatório antigo"*. Lixeira por relatório, só gestor — a guarda é na função, não só na tela — com confirmação; apagar **marca** `removida` (a lista é `APPEND_LISTS`) e todo leitor passa por `vrfRelatoriosAtivos()`. **Defeito antigo achado no caminho:** `_mergeLista` ficava com a 1ª cópia de cada id e a nuvem vem primeiro no push e no pull, então a marca feita no aparelho perdia — **a nota financeira excluída voltava no sync seguinte**. A marca agora é união. Revisão de duas camadas: a adversarial descartou com prova o ping-pong entre aparelhos e a ressurreição pelo técnico, e achou que relatório **sem hora** fazia dois do mesmo dia virarem o mesmo item (agora grava hora); a de bordas mediu a lixeira marcando o **gêmeo errado**, saindo do cartão com palavra longa em 320 px, e a linha crescendo de 41 para 67 px — os três corrigidos. Cada conserto desfeito numa cópia é pego pelo teste. Suíte nova `teste-relatorioapagar.js`. `npm test` 37/37 |
| 16/12/2026 | `6ec5d8e` | **Histórico de localização em caixinhas por pessoa** (item A, parte de exibição). O proprietário: *"quem fez o check-in está aparecendo várias vezes o nome... tem que ser a caixinha"*. Era uma linha por evento, cortada nos 40 mais recentes — com 20 técnicos, o histórico de uma pessoa ficava inalcançável. Agora é uma caixinha por pessoa (quantos registros e o último); tocar abre os eventos dela, até 60. Aberto/fechado **sobrevive ao redesenho do sync**, gravado no toque, porque o evento `toggle` chega uma tarefa depois e perdia o clique — achado pelo próprio teste. Os emojis 📍/🔴 viraram ícones em traço. Apagar histórico continua pendente (é `APPEND_LISTS`). Suíte nova `teste-histpessoa.js`, que falhou no código anterior. `npm test` 36/36 |
| 16/12/2026 | `8bc9ca6` | **O ⋮ do cartão do cliente fica discreto.** O proprietário, olhando Clientes no celular: *"o botão tá muito grande, a gente tem que deixar ele pequeno, slim"*. Era um quadrado de 44×44 com borda, que parecia uma caixa vazia ao lado do nome. Agora são só os três pontos em cinza, sem borda nem fundo em repouso; a **área de toque continua 44×44**. Suíte nova `teste-menuslim.js`, que falhou no código anterior. `npm test` 35/35 |
| 15/12/2026 | `5d79f7d` | **O mapa mede igual no Windows e no CI.** `gerar-mapa.js` media o `index.html` pelo tamanho em disco, e no Windows (fim de linha CRLF) isso dá ~12 KB a mais que no Linux do CI: o mapa gerado aqui dizia 800 KB, o CI calculava 788 KB, e o guardião de `teste-atualizacao.js` reprovou `ef060e5`. Agora o tamanho vem do texto já normalizado. Controle positivo: o mapa antigo reprova numa cópia igual à do CI; o novo passa nas duas. Medido no caminho: `teste-reatribuir.js` falhou 1 vez em 3 execuções completas e passou 5 de 5 sozinho — oscila sob carga, não é desta mudança. `npm test` 34/34 |
| 15/12/2026 | `b9ba5ac` | **Três consertos da auditoria com o kit de apps.** (1) O código do link do cliente usava `Math.random`, que é previsível; passou a usar o mesmo gerador seguro do convite, sem mudar o formato — links já enviados continuam valendo. O caso novo (CHECK 7 de `teste-linkvalidade.js`) **falhou no código anterior** e passa no novo. (2) `_bmad-output/` e `.claude/skills/` deixaram de ser rastreados: o `.gitignore` de 10/10/2026 impedia arquivo novo, mas os 271 já commitados seguiam publicados — entre eles `deferred-work.md`, que lista as lacunas de segurança aceitas. Os arquivos continuam no disco; **o histórico antigo do GitHub continua público**, e só tornar o repositório privado o esconde. (3) `_ehDocFotoOS` saiu: nenhum chamador. `npm test` 34/34 |
| 15/10/2026 | `5a38dc7` | **O cartão do cliente ganhou menu, e o app ganhou excluir cliente.** O botão largo "Editar cliente" do rodapé virou um **⋮** no canto, com Editar · Fixar no topo · Selecionar várias · Excluir em vermelho. **Excluir cliente não existia em lugar nenhum do app** — nas palavras do proprietário: *"quando eu excluo a OS, o contato ainda fica lá, só que sem OS. Mas se eu não quiser mais aquele cliente, eu não tenho onde excluir."* Ele apaga o cadastro e **nunca** as OS ou manutenções, dizendo quantas existem antes de perguntar; se a gravação falhar no meio, desfaz memória e disco. Quatro emojis do cartão viraram ícones em traço, sob a regra nova de que **ícone é silhueta** — e a regra, que tinha nascido só como texto, ganhou **mecanismo**: pintar um ícone de vermelho agora reprova. Três camadas de revisão em três rodadas. A de bordas achou uma **regressão medida**: com nome ou endereço longo sem espaços o ⋮ saía inteiro da tela (`x=1742` numa tela de 320) e o cliente ficava **sem porta** para editar, fixar ou excluir — a correção já existia no detalhe do cliente e nunca tinha atravessado para o cartão. Também mediu que o "Excluir" era o texto de **pior contraste** da tela (4,13:1, abaixo do mínimo de acessibilidade; agora 5,47:1). A de mutação rodou **35 mutações** e achou **10 garantias sem rede**, entre elas o desfaz da gravação e um sumidouro novo de XSS — a suíte anterior pegava 1 de 8 garantias desfeitas, a nova pega 30. E achou um **assert que ficaria vermelho no dia em que acertássemos**: o controle afirmava que o detalhe do cliente ainda tem emoji, então corrigir o detalhe reprovaria a suíte. A suíte do item saiu de 469 para **693 verificações** |
| 12/10/2026 | `62f7086` | **Editar cliente, sem desligar o cliente do próprio histórico.** Não existia edição: o cadastro era só de ida, e o proprietário descreveu a dor assim — *"posso ter salvo um nome errado e não consigo mais editar. Se for um cliente que eu já fiz mais de cinco visitas, é perda ter que apagar e refazer."* O nome do cliente é a **chave de ligação** (`osList.filter(o=>o.cliente===nome)` e `mn.cliente`), então renomear arrasta o nome pelas OS e manutenções, no padrão provado de `da03885`; uma falha de gravação no meio **desfaz tudo**, memória e disco, em vez de deixar o registro renomeado e o histórico no nome antigo. Duas grafias do mesmo nome o app **pergunta antes de juntar** — fundir histórico é mexer em prova de serviço executado, e cancelar não muda nada. **Quatro defeitos que já estavam no app saíram de brinde:** cliente chamado `__proto__`, `toString`, `constructor`, `valueOf` ou `hasOwnProperty` **derrubava a tela de Clientes inteira**; cadastrar o mesmo nome criava **dois registros iguais**; grafias diferentes **rachavam um cliente em dois cartões**; e o botão flutuante "Nova OS" roubava 28 px do canto do cartão — medido, 30 pontos de toque errado em quatro tamanhos de tela, agora zero. Quatro rodadas de revisão, uma por dimensão: a adversarial achou 6 defeitos que o verde não cobria, a de mutação rodou **51 mutações** e provou **16 garantias sem rede** (todas ganharam caso), e a de bordas achou que a rede **media zero geometria** — e também **refutou** a minha hipótese principal, que ficou registrada. A suíte do item saiu de 0 para **364 verificações**. Dos meus seis erros de análise nesta entrega, **cinco foram pegos por um agente discordando de mim**, inclusive um spec meu que violava uma regra do próprio projeto e outro que se contradizia internamente |
| 11/10/2026 | `1d7118f` | **Abrir no mapa a partir do endereço, e nome com apóstrofo volta a funcionar.** Duas metades. (1) **Um cliente chamado `Sant'Ana` tinha o histórico inalcançável**, e isso foi medido no app publicado, não deduzido: o nome ia dentro de um `onclick` por `escapeHtml`, que vira `'` em `&#39;` — o parser de HTML desfaz a entidade **antes** de o JavaScript ler, e o apóstrofo fechava a string no meio (`SyntaxError`, cartão sem reação). A revisão mostrou que eu tinha varrido errado: a família era de **três** lugares, não um — também a lixeira de nota financeira e o "ver no mapa" do check-in de GPS, os dois com nome de pessoa. (2) O botão **Abrir no mapa**, sem campo novo. A revisão de três camadas achou o que as duas suítes verdes não cobriam: a extração da URL **truncava no apóstrofo** (o mesmo caractere da outra metade, reaparecendo pelo outro lado) e levava a lugar errado em silêncio; `google.lol`, `goo.gl/qualquercoisa` e qualquer subdomínio `.waze.com` passavam; o `window.open` com string de features virava popup, que é bloqueado em PWA instalado **sem lançar erro**, deixando o aviso inalcançável; e o botão **nascia atrás do rodapé grudado do modal em 375×667, 360×640 e 320×568** — medido com `elementFromPoint`, 3 de 4 telas, e resolvido movendo-o para o rodapé. **21 mutações rodadas; 7 garantias estavam sem rede** e ganharam caso. O agente **recusou uma instrução minha** do spec, com medição: tirar as aspas do conjunto da URL quebraria link colado entre aspas — virou regra de equilíbrio (aspa ímpar é delimitador, par é parte do endereço) |
| 10/10/2026 | `d23f1d7` | **Fecha o Bloco 2, e publicar regra deixa de ser ato de memória.** Duas metades. (1) **O caminho antigo de posição saiu de circulação:** `mappo_locations` e `mappo_live` saíram de `SYNC_KEYS` — o app não aplica mais nenhum dos dois — e a regra passou a **negar escrita neles a todos, inclusive ao gestor**. Enquanto esse caminho era escrevível, qualquer membro podia falsificar onde um colega esteve, e isso é a prova do serviço; o documento por uid já tinha precedência desde `bd4bfd6`, mas a garantia só valia para quem tinha atualizado. Só pôde sair porque o proprietário confirmou em 08/10/2026 que **hoje só ele usa o app** — com alguém na versão antiga, essa pessoa sumiria do mapa. O caso `[GAP ACEITO]` que afirmava "técnico escreve o blob de outra pessoa" virou **negado**. (2) **Publicar as regras ganhou mecanismo:** `npm run regras:publicar` só publica com a suíte verde, e `diag-regrasreais.js` mede o **comportamento** de produção em vez de ler arquivo, porque a ferramenta do Firebase publica mas não lê de volta. As regras foram publicadas por esse caminho no mesmo dia, e a medição logo depois deu **0 sondas passaram** |
| 08/10/2026 | `825b233` | **O que está pronto sai do `O-QUE-FALTA`.** O arquivo de pendências tinha 783 linhas, e 44% delas eram material de consulta — a receita de atualização do SONNAR, que virou `RECEITA-ATUALIZACAO.md` — mais seções de trabalho já publicado que nunca foram movidas. Ficou com 257. No `CLAUDE.md`, a autorização de commit passou a **incluir publicar**: eram dois pedidos para uma decisão que o proprietário já tinha tomado nas duas vezes. Continua em duas etapas só a entrega que depende de ele publicar a regra antes, senão o recurso nasce morto |
| 08/10/2026 | `5a34514` | **Nenhuma recarga escapa da guarda, e a página do cliente não recarrega sozinha.** A faixa de "sem conexão" tinha `onclick=()=>location.reload()` no elemento inteiro: um toque em qualquer ponto dela recarregava por cima de foto sendo gravada — o mesmo caminho de perda que a entrega anterior veio eliminar, a um `if` de distância, e que dói mais justamente offline. E a página do cliente ainda recarregava sozinha, porque a guarda não sabia nada de modo público. A revisão de três camadas pegou um defeito que iria ao ar: a primeira versão ligava uma bandeira global que **desligava o teto anti-laço** das recargas automáticas pelo resto da vida da página — a rede contra o app piscar sem abrir. Resolvido fazendo a intenção viajar com o pedido. **Doze mutações, doze vermelhos.** Confirmado em campo pelo proprietário em 08/10/2026 |
| 05/10/2026 | `42d2f8f` | **O aviso de versão nova ganhou a cara do MAPPO.** Usava âmbar de alerta (`#fffbeb`) e ficava no topo do layout sem `position:fixed`, sumindo de vista com a página rolada. Virou pílula fixa na paleta da logo, com ícone do próprio sistema do app. A revisão pegou duas coisas que iriam ao ar: a pílula **aparecia na página do cliente** (regressão de tirá-la de dentro do `#app` para deixá-la fixa) e, no celular, **cobria o botão "Nova OS" e roubava o toque** — medido com `elementFromPoint` |
| 03/10/2026 | `0016f50` | **O aviso de versão nova funcionava ao contrário**, e isso foi medido, não deduzido: avisava na **primeira instalação** e ficava **mudo** em toda publicação real. O `sw.js` tinha um único commit contra 41 mudanças do `index.html` depois dele, e o navegador só instala um Service Worker novo quando esses bytes mudam. O `CACHE_VERSION` passou a ser a impressão digital da casca, com suíte guardiã. Fora do escopo, a instrumentação expôs um defeito anterior: **a migração de fotos das OS podia se marcar como concluída deixando os bytes no aparelho** — o `setInterval` de 5 s trocava o `osList` no meio do `await` e os setters escreviam num objeto órfão. Silencioso e permanente |
| 06/10/2026 | `9b97b1a` | **Mapa do `index.html`, agentes por papel e regras de roteamento** — ferramenta, não app (`index.html` e `sw.js` intocados). Três entregas haviam gastado ~5,4 milhões de tokens e estouravam o limite de uso do proprietário; medido, a causa era cada agente varrer um arquivo de 744 KB (~213 mil tokens) para achar vinte linhas. `MAPA-INDEX.md` custa ~9 mil e diz onde cada coisa está, com guarda contra envelhecer. Seis agentes em `.claude/agents/`, os cinco que não implementam **sem permissão de editar** |
| 01/10/2026 | `bd4bfd6` | **A posição de cada pessoa passou a ser um documento só dela.** Antes a posição de todo mundo vivia em dois blobs compartilhados cuja regra só exigia ser membro do workspace — qualquer técnico podia gravar a posição de qualquer colega, e é a prova de onde a pessoa esteve. Agora cada pessoa tem o próprio documento em `live/{uid}` e a regra só deixa o dono escrever ali; o nome exibido no mapa é resolvido por `mappo_tecnicos`, que é gestor-only, nunca por campo dentro do documento. A regra também fechou dois pontos que ninguém tinha pedido: ninguém apaga posição (nem o dono) e a leitura exige autenticação real. **Confirmado funcionando em campo pelo proprietário em 01/10/2026.** Duas rodadas de revisão de três camadas: a primeira descobriu que a entrega **não fechava o buraco** (o caminho antigo vencia o novo por ser mais recente), a segunda achou um defeito criado pela correção da primeira. Fora do escopo, a instrumentação achou um defeito anterior: a migração de fotos das OS podia se marcar como concluída **deixando as fotos no aparelho**, em silêncio e para sempre |
| 26/09/2026 | `fc82b6a` | **Fotos de obra e de tarefa saem do aparelho, e as de tarefa ganham documento próprio.** As fotos de tarefa **nunca** tinham sido separadas na nuvem: todas as tarefas viviam num documento só e `maxFotos` vai até 20 — medido, uma tarefa com 20 fotos era **recusada inteira** pelo servidor (`recusas:1`, `nuvemKB:0`). Era o mesmo teto de 1 MiB que já parou as OS e as obras, de pé no último lugar onde cabia. A revisão de três camadas achou 21 defeitos, entre eles uma "lápide" que **apagava em silêncio** a foto readicionada, e testes que **não tocavam o código de produção** — desfazer a entrega inteira deixava a suíte verde. Os dois corrigidos e travados com teste |
| 26/09/2026 | `c8b3043` | **Correções da revisão adversarial da rede.** Três camadas de revisão acharam 19 defeitos no que tinha acabado de entrar — o mais grave: apagar uma linha `console.log` reclassificava a suíte como diagnóstico e ela **parava de reprovar em silêncio**. Agora `teste-*.js` é suíte sempre, e sem o veredito é erro nomeado. Junto: o runner ganhou a própria suíte (ninguém testava o testador), e o `CLAUDE.md` passou a dizer com honestidade que o CI **avisa e não impede** publicação, com o passo a passo da proteção de ramo que o transformaria em impedimento |
| 25/09/2026 | `56db2a0` | **Rede anti-regressão: suítes versionadas, um comando e CI.** As 25 suítes Playwright e 9 diagnósticos que provaram cada correção da semana viviam numa pasta temporária do sistema, **já apagada três vezes** — enquanto não estavam versionados, não existiam. Agora vivem em `testes/`, com `npm test` rodando tudo em série e terminando na contagem (`25/25 suites passaram`), e o GitHub Actions rodando o mesmo comando a cada push, de graça. O runner classifica pelo veredito `TODOS OS CHECKS … PASSARAM` e não por lista de nomes, então suíte nova entra sozinha e suíte que parou de imprimir o veredito aparece como falha. Os três que batem no site publicado e no Firestore real ficam fora do CI. Junto, a regra escrita em `CLAUDE.md`: **todo defeito relatado vira teste antes de virar correção** |
| 25/09/2026 | `3eb9663` | **A foto ficava presa no aparelho que a tirou.** O texto sincronizava entre celular e notebook, a foto não. As fotos estavam no servidor o tempo todo — faltava o **ponteiro**: o índice de fotos da ordem (`__f`) era decidido pelo merge campo a campo, e o índice velho da nuvem vencia o novo. Junto: marcar um item do checklist num aparelho fazia o array local inteiro vencer, levando junto a ausência das fotos do outro. Agora índice de foto é união e cada foto é decidida sozinha — uma foto só some quando ninguém mais a tem |
| 25/09/2026 | `82c6317` | **A nuvem apagava a foto recém-tirada ao devolver a ordem.** Salvar a etiqueta da condensadora fazia a da evaporadora sumir, e a OS voltava de concluída para em andamento (sem a foto ela deixa de cumprir os requisitos). O app só preservava as fotos locais que a **nuvem já conhecia** — uma foto tirada agora ainda não está lá, então o valor vazio do remoto a sobrescrevia. Regra agora explícita: a nuvem não conhecer uma foto nunca é razão para apagá-la |
| 25/09/2026 | `d96a174` | **A foto saiu do `localStorage`.** A ordem guarda só a referência; a imagem mora no IndexedDB e é carregada quando aparece na tela. Medido: uma OS com 4 fotos ocupava 960 KB no aparelho e passou a ocupar 0 KB, com os bytes voltando inteiros. O teto de ~5 MB era o que travava o técnico em campo (~10 a 12 ordens com foto) e o que fazia o iPhone descartar a página na câmera. Uma referência que chegue a um lugar não convertido vira imagem quebrada **na tela**, nunca um apagamento silencioso |
| 25/09/2026 | `d79ad5c` | **Armazém de fotos no aparelho (IndexedDB) e o espaço do aparelho na tela.** Medido lado a lado: as mesmas 40 fotos de 200 KB entram no IndexedDB e estouram o `localStorage` com `QuotaExceededError`. O teto do aparelho nunca aparecia em tela nenhuma — o gestor via o servidor todo verde e não entendia por que não conseguia salvar |
| 25/09/2026 | `8a21647` | **Fotos de obra em um documento por foto, e excluir andar libera de verdade.** As fotos de um andar iam todas num documento só: um andar bem fotografado chegava aos 94% do teto de 1 MiB e, ao encher, parava de sincronizar — foto tirada num celular não aparecia no outro. Medido: 16 fotos de 60 KB levavam o documento do andar a 961 KB; agora ele fica em 1 KB. Junto, duas causas de "excluí o andar e não diminuiu": nada no app apagava o documento na nuvem, e o outro celular ressuscitava o andar excluído ao reenviar |
| 25/09/2026 | `16a208e` | **Foto vira miniatura na OS e abre no tamanho da tela ao tocar.** Na tela do técnico ela ocupava 100% da largura e nem abria ao clicar. Junto: em 6 lugares a mesma foto era escrita duas vezes no HTML (no `src` e no `onclick`), dobrando a memória usada por foto |
| 25/09/2026 | `2cd2607` | **Tabela de espaço acusava 100% nas ordens com o servidor quase vazio.** Ela media a cópia do aparelho (com as fotos dentro) em vez do que de fato sobe (sem fotos, desde `ced6f69`) — e mandou o gestor atrás de um problema que não existia |
| 25/09/2026 | `9a7c928` | **A foto do técnico jogava ele de volta pra tela principal.** Ao enviar foto dentro da OS, o celular descartava a página por pressão de memória (a câmera em primeiro plano + fotos em base64) e recarregava — e o boot do técnico sempre termina na tela principal, então ele reaparecia fora da OS, sem a foto. Agora o app anota qual OS estava aberta e volta pra ela depois da recarga. Junto: três pontos que engoliam a confirmação "Foto salva" ao quebrar em elementos que já não estavam na tela |
| 25/09/2026 | `106e3ea` | **Todo link do cliente nascia mostrando "Link expirado".** Uma linha: `setTimeout` tem teto de ~24,8 dias e, acima disso, dispara **na hora** — o link vale 30 dias, então a tela do cliente era desenhada e apagada milissegundos depois, com o dado íntegro no servidor. Valia para **todos** os links desde 24/08/2026, e gerar outro nunca resolveria (o novo também nasce com 30 dias). Junto: o modal passa a conferir no servidor se o link funciona, mostra o endereço inteiro com o token destacado, avisa enquanto um endereço novo não foi enviado, e oferece "Emitir outro endereço" a qualquer momento |
| 24/09/2026 | `df4f313` | **Abrir o link do cliente derrubava o login do gestor.** Era a causa única do loop "entre de novo" a cada recarregamento — e, antes disso, a causa muda do "link sempre expirado": o link público criava uma identidade anônima que **substituía a sessão real** (o Firebase só admite um usuário por navegador), então publicar o link falhava em silêncio. Agora o link reaproveita a sessão que já existe |
| 24/09/2026 | `ced6f69` | **Fotos da OS em documentos próprios — destrava a sincronização.** Uma única OS com fotos chegava a 1082 KB e o servidor **recusava o registro inteiro** (teto de 1 MiB por documento): trabalhar com 2, 20 ou 100 OS ao mesmo tempo era impossível. Agora cada foto tem seu próprio documento e o registro das ordens ficou em poucos KB. Verificado com 12 OS (48 fotos) subindo sem uma recusa |
| 24/09/2026 | `2f17d2e` | **PDF da OS concluída para enviar ao cliente.** Relatório com fotos de equipamento, checklist executado, registro fotográfico e aceite assinado — o mesmo padrão que já existia no VRF |
| 24/09/2026 | `fb93a47` | **Sessão do Firebase ausente deixava o app numa casca vazia.** Com sessão local presente e sessão do Firebase perdida, o app abria sem nuvem e sem avisar — nada subia e nada era dito. Agora pede login de novo, preservando todos os dados do aparelho |
| 24/09/2026 | `39f490d` | **App avisa na tela quando está sem nuvem.** Era a causa visível do "link sempre expirado": sem conexão, publicar o link não acontecia e o cliente recebia um link que nunca existiu |
| 24/09/2026 | `526e7a3` | **App diz o que falta para concluir a OS**, em vez de só deixar o botão apagado, e **link morto vira link novo** ao ser reaberto |
| 24/09/2026 | `c0f295f` | **Layout cortado no celular** (o "revogar" e a aba de configuração eram engolidos), **link do cliente que nascia morto** e trava de foto |
| 23/09/2026 | `ed1ec31` | **Troca de técnico em OS e manutenção.** Antes, atribuído era definitivo: o técnico da OS era texto fixo e na manutenção nada era editável — um problema sério quando alguém sai da empresa e a manutenção recorrente segue no nome dele. Junto: aviso de nova versão do app disponível, e mensagem clara quando a aba está desatualizada |
| 22/09/2026 | `470751e` | **Recuperação de senha por e-mail.** Antes não existia caminho nenhum: quem esquecia a senha não entrava mais, e só o dono resolvia à mão no Console do Firebase |
| 22/09/2026 | `c56d38b` | **Bloco 2.** Técnico removido perde o acesso na hora (antes seguia lendo até fechar a aba) e o **convite de acesso passa a valer 7 dias** — antes o código valia para sempre até ser usado ou revogado. Regras do Firestore publicadas com 19/19 casos verificados no Emulator |
| 22/09/2026 | `da03885` | **Bloco 1 inteiro.** Valor monetário brasileiro lido certo ("1.234,56" virava R$ 1,23); foto acima de 25 MB recusada antes de travar o aparelho; toque duplo na foto não duplica mais; renomear técnico passa a arrastar as **tarefas** dele (ele deixava de vê-las); nota de adiantamento pode ser excluída, com registro de quem excluiu; **filtro de período** no Financeiro |
| 22/09/2026 | `121cbab` | **Bloco 0, item 1 — Etapa B.** Fotos de obra passam a ter **um documento por andar** na nuvem, removendo o teto de 1 MiB que estava a 90%; cada foto nova trafega só o andar que mudou, em vez do acervo inteiro. Corrigido junto um vazamento pré-existente: os documentos de link público do cliente eram baixados e **gravados no aparelho de todos os usuários** em todo boot, para sempre |
| 22/09/2026 | `9d49fba` | **Bloco 0, itens 3 e 2 + item 1 Etapa A.** Memória cheia deixa de perder o trabalho do técnico (avisa e não engole o erro); falha de sincronização vira faixa visível na tela, com aviso preventivo a 76% do teto e tabela de espaço em Configurações; fotos passam de 1024px/0,6 para 800px/0,5 (−51%) e assinatura de PNG para JPEG (−82%); imagem com transparência deixa de virar preta. Criados `MAPPO-O-QUE-TEM.md` e `MAPPO-O-QUE-FALTA.md` como fonte de verdade do estado do produto |
| 14/09/2026 | `c67125f` | Ícones do PWA refeitos com medição de dimensão e espessura: ocupação 72%, engrossamento com teto 8, maskable 62%, ícone de app sem tagline, favicon só com o glifo, 5 telas de abertura de iPhone |
| 02/09/2026 | `91af720` | Minitutorial contextual por tela (mini-tour na 1ª visita a cada tela) + correção do menu flutuante no modo Desktop |
| 01/09/2026 | `85d9204` | Conteúdo do minitutorial aprofundado (explica função e uso, não só o nome) |
| 01/09/2026 | `8fd8406` | jsPDF 2.5.1 → 4.2.1 (fecha CVEs de DoS e injeção) |
| 01/09/2026 | `920bdd5` | SRI nos CDNs, validação de ramo na regra do servidor, SEO básico |
| 01/09/2026 | `03de230` | Técnico removido volta a poder ser convidado (ponteiro travado) |
| 01/09/2026 | `8b9d7c1` | wsId ganha sufixo aleatório (fecha sequestro de slug) |
