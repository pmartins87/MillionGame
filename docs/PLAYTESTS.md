# Registro de testes e evidências

## 30/11/2026 — protótipo v0.1
Código: prototypes/pista/v0.1/index.html. Núcleo de 12 turnos, reputação, combos, prazos e fila pseudorrandômica reproduzível. Regras fictícias, não ATC real.
Relato da sessão inicial: teste automatizado Node com 1.000 partidas por heurística simples, 795 vitórias; limites, reinício determinístico e derrota por ociosidade verificados. Script original de teste não foi preservado, portanto esse resultado é histórico e ainda não reproduzido nesta migração. Não mede diversão nem demanda. Interface de navegador não validada.
Nenhum playtest humano registrado.

## Protocolo G1
Abrir HTML localmente. Jogar três partidas, usando uma fila nova e repetição da mesma fila quando útil. Registrar por partida: versão, semente se disponível, pontos, vitória/derrota, duração, regras confusas, decisões interessantes, frustrações, vontade de repetir sem incentivo. Perguntar o que tentou mudar na estratégia. Não induzir elogios. Registrar defeitos com passos de reprodução.

## Protocolo G2
12–20 jogadores independentes de estratégia, sem explicação oral inicial. Registrar tempo para compreender objetivo/regras, reinício espontâneo, diversão 0–10, desistência e motivo. Reportar contagem e denominador; metas internas: ≥70% em 2 min, ≥50% reinício, mediana ≥7. Até duas rodadas de melhoria se falhar; reavaliar conceito. Sem dados pessoais identificáveis.

## Modelo de entrada
Data | versão/commit | ambiente | método | tamanho amostral | resultado bruto | interpretação | limitações | decisão/ação.

## 30/11/2026 — ciclo técnico reproduzível T001
Protótipo preservado: blob 8f732cd51d76c883d2e1584bba7dc6934ada430d, confirmado por git hash-object no arquivo local. Node 22.16.0. Executar na raiz: `node tests/pista-v01.cjs`. Cinco políticas, sementes 1–1000, duas execuções por política/semente: 10.000 partidas, 5.000 pares distintos. Todas as asserções passaram (ações inválidas sem mutação, bloqueio, pontuação, combo, reputação, prazo, término e determinismo do resultado). Dados completos: [JSON](../tests/results/2026-11-30-v01.json).

| Política | Vitórias/1000 | Pontos médios | Reputação média | Esperas forçadas médias |
|---|---:|---:|---:|---:|
| Ociosa | 0 | 0 | 0 | 0 |
| Prazo | 450 | 160,354 | 3,668 | 1,430 |
| Pontos imediatos/combos | 635 | 172,862 | 2,128 | 2,234 |
| Urgência e pontos | 627 | 170,828 | 2,937 | 1,907 |
| Aleatória entre ações legais | 360 | 152,966 | 2,419 | 1,757 |

Estratégias simples superam aleatoriedade; diferença de 27,5 pontos percentuais entre política greedy e aleatória neste conjunto. Esperas forçadas (~1,4–2,2 por partida não ociosa) podem comprometer agência; investigar com jogadores antes de alterar. A política ociosa foi controle negativo. Não é reprodução exata dos 795 resultados históricos: método antigo indisponível. Não se estima diversão nem dificuldade humana. Sementes consecutivas e políticas heurísticas não cobrem todos os estados; sem análise ótima ou teste de demanda.

Browser: Chromium 144.0.7559.96 via Playwright, três viewports (1366×768, 390×844, 320×640). Interações iniciais, pontuação, repetição da fila, derrota por ociosidade, desabilitação pós-término e reinício aprovados; zero pageerrors e sem overflow horizontal inicial. Arquivo local file:// bloqueado pelo ambiente; teste carregou HTML integral via set_content, não instalação/navegação local real nem dispositivo físico. Executar `python tests/browser-v01.py` com Python, Playwright e Chromium em /usr/bin/chromium (ajustar caminho se necessário). Sem cobertura visual completa ou de todos os navegadores.

**Gate G1 ainda pendente:** zero partidas humanas. Próxima ação: três partidas humanas, registrar observações. Sem alteração de mecânica ou engine. 

## 01/12/2026 — Playtest 001 (PT001): acesso bloqueado
Versão: Pista v0.1, blob 8f732cd51d76c883d2e1584bba7dc6934ada430d. Participante: proprietário; tentativa de abertura do protótipo entregue pelo chat. Ambiente, navegador, sintoma exato e ponto de falha não confirmados.

**Resposta bruta:** clareza 5/10; diversão 5/10; profundidade 5/10; vontade de repetir: “Não sei”; observação literal: “Não funcionou, não consegui jogar”.

**Classificação:** falha de acesso/execução reportada; zero partidas humanas concluídas/confirmadas. Notas preservadas como resposta bruta, mas não utilizáveis como avaliação da mecânica. Não se sabe se são valores padrão do formulário. Não computar nas médias, no denominador de playtests válidos nem nos gates G1/G2. Registrar uma tentativa de acesso malsucedida. Causa não estabelecida: entrega do arquivo, abertura em visualizador sem JavaScript, navegador ou outro defeito são hipóteses, não diagnóstico.

**Ação:** preservar v0.1; disponibilizar instruções de execução a partir do arquivo canônico do GitHub, testar abertura em navegador real (preferencialmente PC) e confirmar uma ação de jogo. Se falhar, coletar sintoma exato (link não abre, download falha, tela estática, botão sem resposta ou erro) e ambiente. Considerar hospedagem HTTPS de playtest mediante autorização de publicação. Repetir três partidas e registrar como PT002, sem alterar registro PT001. G1 bloqueado por acesso, não reprovado por diversão.

### PT001 — complemento diagnóstico (01/12/2026)
Sintoma informado pelo proprietário: “O jogo apareceu, mas os botões não funcionaram”. Conferido o arquivo local com git hash-object: 8f732cd51d76c883d2e1584bba7dc6934ada430d, igual ao GitHub. Chromium/Playwright, viewport 390×844, is_mobile e has_touch habilitados, HTML carregado por set_content: com JavaScript habilitado, turno 1/12, três aeronaves, toque em avançar mudou para 2/12, reinício voltou a 1/12, zero pageerrors. Com JavaScript desabilitado, turno vazio, zero aeronaves, toques não alteraram o estado, zero pageerrors. Reprodutor: `python tests/diagnostic-pt001.py` (Playwright e Chromium em /usr/bin/chromium). Teste adicional de navegação HTTP local bloqueado pelo ambiente (ERR_BLOCKED_BY_ADMINISTRATOR), não por defeito observado no jogo. Não houve teste físico no dispositivo do proprietário. Hipótese principal: visualizador não executa scripts; se havia aeronaves e indicadores preenchidos, investigar eventos de toque ou erro após inicialização. Não é causa confirmada. Recomenda-se navegador desktop local para teste imediato e hospedagem HTTPS de protótipo isolado para playtests, sujeita à autorização de publicação. Nenhuma alteração de mecânica ou ativação de Pages.

## 01/12/2026 — Preparação de publicação DEP001
Autorização do proprietário recebida. Branch gh-pages commit 1972d26802af4c89872d3b1cb57b5fbed995d78a; fetch de index.html confirmou blob 8f732cd51d76c883d2e1584bba7dc6934ada430d (mesmo da main); .nojekyll vazio confirmado. Site previsto https://pmartins87.github.io/MillionGame/ não acessível na verificação web; sem status HTTP confirmado. Não há ação de configuração Pages no conector. Nenhum teste de interação online executado, nenhuma partida humana nova. Teste HTTPS preparado em tests/browser-pages.py, ainda não executado. Ativação e critérios em [DEPLOYMENT.md](DEPLOYMENT.md). G1 segue bloqueado por distribuição.

## DEP002 — ativação confirmada; validação online independente bloqueada
Evidência fornecida pelo proprietário: captura de Settings > Pages, mensagem “Your site is live at https://pmartins87.github.io/MillionGame/”, branch gh-pages, / (root), Enforce HTTPS marcado, publicação pelo workflow Pages. Comparação via GitHub dos arquivos canônicos main e gh-pages: SHA 8f732cd51d76c883d2e1584bba7dc6934ada430d em ambos e igualdade de conteúdo. Tentativas independentes: ferramenta web não acessa URL; curl HTTP 000 / Could not resolve host; Chromium/Playwright net::ERR_BLOCKED_BY_ADMINISTRATOR antes do carregamento. Nenhuma resposta HTTP do servidor nem interação online observadas pelo agente. Não é evidência de defeito do site. Próxima ação: proprietário abrir URL em navegador real, confirmar turno 1/12, três aeronaves e ação que muda para 2/12 e pontos positivos. Executar tests/browser-pages.py em ambiente com acesso externo e registrar resultado. PT002 ainda não iniciado; manter mecânica e gates.

## PT002 — primeiro feedback humano de jogabilidade (após DEP002)
Proprietário confirmou que conseguiu jogar pelo Pages. Feedback qualitativo: jogo sem graça/decepcionante; repetição de cliques, falta de compreensão do que acontece, ausência de animação, grande distância da experiência de Slotbound. Solicita RPG 2D bem concebido, capricho visual e especialmente lógico, detalhes que façam sentido e surpreendam. Não informou número de partidas concluídas, duração, pontuação ou notas; não inventar nem reutilizar PT001. Evidência de acesso e interação humana e de rejeição qualitativa, não amostra de mercado. G1 não aprovado para Pista. Não insistir em três partidas diante do feedback de rejeição; preservar baseline, recomendar reavaliação. Ver C002 e D008. HTTP/hash dos bytes servidos e smoke test externo independente permanecem pendentes.

## T002 — Caravana A0, teste de engenharia (sem playtest humano)
Branch experiment/caravana, [código e testes](https://github.com/pmartins87/MillionGame/tree/experiment/caravana/prototypes/caravana/a0), HTML blob e27b4187774899183b0e73daeecc7303e31b3915. Engine executado no sandbox JS: 9 verificações de regras e três encontros terminaram em vitória em 3,6/4,2/9,2 s de simulação (upgrades aço e cota nos encontros posteriores). Depois, HTML remoto recuperado pelo conector, engine embutido comparado ao engine.js (igual), script sintaticamente válido e executado por new Function com DOM/Canvas simulados: 19 verificações passaram, incluindo fluxo inicial, óleo, início, pausa, dois equipamentos, terceira batalha, vitória final e reset. Reprodutor node test.cjs, results.json. Não houve renderização real, teste de som, layout, navegador ou avaliação humana. Curl para raw.githubusercontent.com falhou por DNS; Chromium instalado mas não conseguiu obter o arquivo remoto neste ambiente. browser-a0.py preparado, não executado. A0 não cumpre G1b; ritmo curto e arte ainda sem revisão. Nenhuma nota de diversão atribuída, nenhuma publicação nova. Próximo: QA real e revisão de apresentação, melhorar ritmo/variação antes de PT003.

## T003 — Caravana A1, regras e trajetórias (sem playtest humano)
[Código, teste e resultados](https://github.com/pmartins87/MillionGame/tree/experiment/caravana/prototypes/caravana/a1); HTML blob 73d03a343010cc29f7d04f1509d914ca5f13ee7e, engine 867ec7b2ee9275343daf512377e588177e3d30a3. Bytes recuperados via conector; 35 verificações aprovadas por JS sandbox/DOM e Canvas simulados, incluindo sintaxe, igualdade engine embutido, interceptação/parede/fogo amigo, cura parcial, morte permanente, atributos exatos, rotas, recompensa, pausa, fluxo e reset. Enumeração determinística: 3 formações fixas × óleo sim/não, rotas e recompensas disponíveis, sem ordens durante combate. 696 execuções de batalha, 573 trajetórias terminais; estrada inicial 31/246 vitórias, ruínas inicial 27/327; total 58. Não são partidas aleatórias, proporções não estimam habilidade humana; frequência depende da árvore de escolhas, e há combinações/ordens não exploradas. Dificuldade aparentemente alta. Intervalo de durações observado 6–37,9 s de simulação (0,62x apresentação). Exemplo vencedor estrada/aço/cota: 7,5/8,4/27 s com óleo, restou incendiário 38 HP. Sem renderização real ou teste sonoro nesta rodada. Curl raw GitHub falhou DNS; web retornou DisabledError. Preparado browser-a1.py e workflow no [PR #1](https://github.com/pmartins87/MillionGame/pull/1) em rascunho, sem deploy. Consulta inicial não retornou run. G1b não liberado; nenhuma nota de diversão; próximo revisar QA/artes, ritmo e dificuldade antes de PT003.

### T003 — CI real (primeira execução)
Run 46796334812, job 143171233959: etapa Node de lógica/enumeração aprovada em runner GitHub; navegador não iniciou. Playwright 1.51.0 instalou via pip, mas instalação do Chromium falhou por incompatibilidade com ubuntu-latest (26.04). Corrigido workflow para ubuntu-24.04 no commit a06d240c3cfc7d99fb149327da932370b4e6490b. Segunda execução a confirmar. Contagem correta: 35 verificações (results.json), não 34. [Log do run](https://github.com/pmartins87/MillionGame/actions/runs/46796334812).
