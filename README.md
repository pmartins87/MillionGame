# Million Game

Projeto independente de desenvolvimento comercial de jogos assistido por IA, com Android como plataforma prioritária e Steam como expansão posterior. Nome do repositório não implica nome comercial definitivo nem promessa de faturamento.

## Prioridade vigente — 14/12/2026
D013: Android primeiro, foco em lucro líquido por tempo e capital. Próxima ação: playtest experimental O Último Farol A1 (D015), ver [ROADMAP.md](ROADMAP.md). M0/M1 pendentes. Caravana A2/PT003 em pausa; nenhuma aprovação de produto, gasto ou publicação comercial. Histórico PC/Steam abaixo preservado.

## Comece aqui
1. Leia [AGENTS.md](AGENTS.md) — regras obrigatórias de continuidade.
2. Leia [ROADMAP.md](ROADMAP.md) — estado, gates e próximos passos.
3. Leia [docs/DECISIONS.md](docs/DECISIONS.md) — decisões e hipóteses.
4. Consulte [docs/PLAYTESTS.md](docs/PLAYTESTS.md) — evidências e testes.
5. Consulte [docs/MARKET.md](docs/MARKET.md) — pesquisa e referências.
6. Abra [prototypes/pista/v0.1/index.html](prototypes/pista/v0.1/index.html) localmente em um navegador.

## Estado em 01/12/2026
Fase 1: validação de mecânica. Projeto Pista é o primeiro conceito experimental, não um produto aprovado. Protótipo HTML/JS sem dependências. T001: 10.000 execuções automatizadas e smoke test Chromium em três viewports aprovados; testes e resultados em [tests/](tests/). PT001: interface visível, botões inoperantes; hipótese de JavaScript bloqueado reproduzida em ambiente simulado, ainda não confirmada no dispositivo; nenhuma avaliação de jogabilidade válida. Não há validação humana, receita, página Steam ou orçamento comercial aprovado. Nenhum compromisso financeiro.

## Hospedagem de playtests
Branch [gh-pages](https://github.com/pmartins87/MillionGame/tree/gh-pages) preparada; ativação e publicação confirmadas pela captura de Settings > Pages fornecida pelo proprietário. Verificação independente de HTTP e interação online bloqueada pelo ambiente de teste. URL publicada: https://pmartins87.github.io/MillionGame/. Ver [DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Estado atual após PT002
O proprietário confirmou que conseguiu jogar no Pages, mas rejeitou a experiência como estática, repetitiva e pouco clara. G1 do Pista não aprovado. Recomenda-se preservar o protótipo como experimento histórico e avaliar [C002 — RPG tático roguelite 2D](docs/concepts/C002-RPG-CARAVANA.md), ainda proposta, com foco em capricho e coerência sistêmica. Nenhuma nova versão ou produto aprovado. Ver D008 e PT002.

## Desenvolvimento atual: C002 A0
[RPG experimental A0](https://github.com/pmartins87/MillionGame/tree/experiment/caravana/prototypes/caravana/a0) na branch `experiment/caravana`. HTML/Canvas autocontido, três encontros, interações ambientais, progressão, 19 verificações automatizadas de lógica e callbacks simulados. Não aprovado para playtest; QA real e qualidade artística pendentes. Pista permanece na raiz do Pages. Consulte D009, T002, ROADMAP e README do A0.

## Desenvolvimento atual: C002 A1
[RPG A1](https://github.com/pmartins87/MillionGame/tree/experiment/caravana/prototypes/caravana/a1) na branch experimental; [PR #1 em rascunho](https://github.com/pmartins87/MillionGame/pull/1). Rotas, perdas permanentes, tratamento, equipamentos, ritmo/feedback refinados. 35 verificações simuladas, 58 vitórias em 573 trajetórias exploradas; não é taxa humana. QA por Actions: Node aprovado; navegador bloqueado por incompatibilidade de runner corrigida, nova execução a confirmar. Sem publicação, sem aprovação de produto.

## Desenvolvimento atual: C002 A2
[A2](https://github.com/pmartins87/MillionGame/tree/experiment/caravana/prototypes/caravana/a2) na branch experimental. A1 passou QA real desktop/mobile; imagens inspecionadas. A2 traz balanceamento conservador, ordem persistente, alcance, causa de dano, cenário/silhuetas refinados e música opcional. 39 verificações simuladas aprovadas, 253/672 trajetórias vitoriosas; CI A2 pendente na consulta inicial. Sem publicação nem validação humana.

## Sessão exploratória A2 — PT003
A2 passou QA real desktop/mobile (run 46798930797). D012: artefato de teste enviado ao Pages em https://pmartins87.github.io/MillionGame/caravana/a2/ (endereço de destino; HTTP ainda não confirmado pelo agente). Pista preservado. Aguardando feedback humano, sem aprovação G1b.

## Próxima ação histórica (pausada)
Abrir A2 no navegador, confirmar acesso e jogar uma expedição sem explicação oral; registrar feedback PT003 e decidir ajustes com evidência. Ver DEPLOYMENT e PLAYTESTS.

### Histórico da verificação A2
Verificar CI A2 (run 46798930797; anterior cancelado por concorrência), revisar capturas e áudio; se estável, priorizar sessão exploratória curta antes de expandir escopo. G1b formal ainda pendente. Não publicar sem decisão registrada.

### Histórico A1
Consultar CI do PR #1, revisar evidências reais de navegador, dificuldade e qualidade audiovisual; cumprir G1b antes de PT003. Não publicar nem mesclar enquanto pendente.

### Histórico A0
Executar QA real, revisar ritmo e direção artística, completar gate de experiência G1b antes de PT003. Não publicar A0 nem iniciar produção comercial.

### Histórico da proposta C002
Decidir proposta C002, pesquisar diferenciação e especificar recorte/qualidade mínima de experiência. Não avançar produção nem alterar a publicação Pista antes dessa decisão. Smoke test HTTPS independente permanece pendente; interação humana confirmada.

### Histórico do próximo passo anterior
Confirmar abertura e interação do site publicado no navegador do proprietário; registrar HTTP/identidade do HTML e smoke test HTTPS quando houver ambiente com acesso externo (ver [instruções](prototypes/pista/v0.1/README.md)); repetir três partidas humanas como PT002, registrar feedback e decidir se há evidência para uma rodada de melhorias ou testes externos. Não iniciar produção final antes dos gates.

## Fonte de verdade
O GitHub é o registro canônico de código, decisões, experimentos, pesquisa e planejamento. Chats não são necessários para a retomada. A documentação deve acompanhar alterações de código. Não registrar segredos, credenciais, dados pessoais ou materiais sem direito de uso. Repositório público na inicialização; recomenda-se privacidade durante desenvolvimento, decisão pendente do proprietário.

## Experimento Android A0 — Bastião das Runas
14/12/2026 — D014: proprietário pediu usar skills e criar jogo imediatamente; autorizado experimento reversível antes de M0/M1 completos, não produção comercial. Bastião das Runas A0: autobattler de defesa 3 posições, 6 guardiões, 8 ondas, 3 vidas, loja/upgrade/posicionamento, feedback animado e som opcional. HTML/JS mobile-first, sem dependências, APK/AAB não gerado. Skills upstream lidas e aplicadas parcialmente, sem instalação ou execução de scripts terceiros. Branch experiment/runebastion; [brief](https://github.com/pmartins87/MillionGame/blob/experiment/runebastion/prototypes/runebastion/a0/BRIEF.md), [resultados](https://github.com/pmartins87/MillionGame/blob/experiment/runebastion/prototypes/runebastion/a0/results.json). Baseline 400/400 clear política upgrade; ajuste HP inimigo 2→3 por onda e ataque .57→.85; 1200 sessões (340/400 upgrade, 295/400 first, 4/400 random completaram com vida); 17825 asserções, DOM simulado, sem QA navegador real. Não são taxas humanas. A0 blob 7db0915b237f9006225b8eb4c17f9de228089fb4, cópia idêntica em gh-pages commit fe758f2d76438e93fce4362a39504037b2e5b287, URL https://pmartins87.github.io/MillionGame/runebastion/a0/; deploy/HTTP e interação física ainda não confirmados. Raiz e Caravana preservados. Próxima ação: testar em Chrome Android, feedback humano e QA real; no máximo duas retunagens antes de reavaliar. M0/M1 continuam pendentes antes de investimento e produção. Sem gastos, ads, coleta de dados ou lançamento Google Play.

## Experimento Android A1 — O Último Farol
14/12/2026 — D015 / PT004: proprietário rejeitou A0 explicitamente por falta de qualidade visual, arte, contexto, história e engajamento. A0 não aprovado; preservar como histórico. A1 "O Último Farol": preservar núcleo de formação de equipe, reconstruir direção artística (10 personagens SVG originais, cenário em camadas, quatro variações de iluminação, introdução e oito capítulos), chefe final, bênçãos nos marcos 2/4/6, recorde local, animações de ataque/impacto, som opcional e controles touch. [Brief](https://github.com/pmartins87/MillionGame/blob/experiment/runebastion/prototypes/runebastion/a1/BRIEF.md); [A1](https://github.com/pmartins87/MillionGame/tree/experiment/runebastion/prototypes/runebastion/a1). Skills create-game-assets, level-design, roguelike, game-feel e UI/UX lidas; arte vetorial própria, sem assets externos ou scripts terceiros. Balanceamento: 600 simulações (300 por política), 254/300 concluídas priorizando upgrades, 1/300 aleatória; não são taxas humanas. QA real Chromium [run 49216945507](https://github.com/pmartins87/MillionGame/actions/runs/49216945507), 390×844, 320×640 e 1366×768, passou intro, recrutamento, combate, duas ondas, bênção quando disponível, ausência de overflow horizontal e zero pageerrors; screenshots intro/battle mobile finais inspecionados; ainda há rolagem vertical, arte estilizada simples e sem avaliação auditiva ou cobertura completa do jogo em navegador. Blob ead0884d358373875a4f7c4ed9ef5b287de2a50e, cópia gh-pages idêntica verificada, commit be40afaed181d65832249a913a9a18b1f4fe17d0. URL https://pmartins87.github.io/MillionGame/runebastion/a1/; HTTP e interação física pendentes. PT005: avaliação de experiência completa, sem induzir nota. Não confundir testes técnicos com qualidade comercial. A1 ainda experimental; M0/M1, Android nativo, licenças finais, produção, monetização pendentes. Sem despesas.
