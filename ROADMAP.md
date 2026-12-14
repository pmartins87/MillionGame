# Roadmap vivo — v0.1
Atualizado: 14/12/2026. Estado: pesquisa Android, nenhum produto aprovado.

## Prioridade vigente — D013 (Android primeiro)
Objetivo: maximizar lucro líquido por tempo e capital, com desenvolvimento assistido por IA; Steam como expansão posterior condicionada a evidência. Orçamento adicional ainda não aprovado.

| Gate | Entrega e critério |
|---|---|
| M0 — Mercado (atual) | Comparar nichos, concorrentes, demanda, retenção, monetização, aquisição e custo de produção; apresentar ranking e escolher até dois conceitos com hipótese diferenciada. Sem código de produto antes da decisão. |
| M1 — Viabilidade | Auditar skills, licenças e scripts; comparar engines e comprovar build Android e testes em dispositivo. |
| M2 — Protótipo | Validar diversão, clareza, repetição e experiência touch com jogadores independentes; até duas revisões por conceito antes de reavaliar. |
| M3 — Teste fechado | Cumprir requisitos da conta Play Console, testar estabilidade, retenção D1/D7/D30 conforme amostra; medir resultados sem indução. |
| M4 — Economia unitária | Estimar LTV líquido e CAC com coortes e incerteza; não escalar anúncios sem evidência de margem positiva e orçamento autorizado. |
| M5 — Lançamento | Revisão de política, privacidade, licenças, anúncios e compras; publicação apenas com autorização; medir lucro e manutenção. |
| M6 — Expansão | Avaliar portfólio e Steam a partir de resultados, não assumir portabilidade automática. |

**Próxima ação vigente:** playtest A1 O Último Farol (D015); QA real inicial aprovado, observar experiência e registrar PT005. A0 rejeitado. M0/M1 pendentes; não contratar serviços, iniciar produção ou publicar comercialmente. Caravana A2/PT003 em pausa, preservado; gates históricos abaixo não são tarefas ativas.

## Roadmap histórico PC/Steam (pausado)
Objetivo anterior: validar um jogo independente 2D, single-player, PC/Steam, internacional, com desenvolvimento assistido por IA. Preço hipotético US$ 9,99; orçamento de validação inicial R$ 0; sem compromisso financeiro.

| Fase | Estado | Entrega e gate |
|---|---|---|
| 0 — Pesquisa inicial | Concluída provisoriamente | Pesquisa exploratória, não validação de demanda; ver MARKET. |
| 1 / G1 — Conceito | Em andamento | Três partidas do protótipo; observar clareza, decisões, frustração e vontade de repetir. Uma rodada de ajuste se necessária. Avançar só com interesse real. |
| 2 / G2 — Teste externo | Pendente | 12–20 jogadores de estratégia sem instrução oral; 70% entendem em até 2 min, 50% reiniciam voluntariamente, diversão mediana ≥7/10. Metas internas exploratórias. Medir desistências. Até duas iterações de melhorias se falhar; depois reavaliar conceito. |
| 3 / G3 — Vertical slice | Pendente | Progressão de 15–30 min, upgrades, identidade visual provisória, som, build distribuível; testar com novos jogadores. Decidir tecnologia final após G1/G2; Godot é candidato. |
| 4 / G4 — Validação comercial | Pendente | Steam, demo, trailer, criadores de conteúdo, wishlists, conversões. Definir orçamento e metas com evidência de aquisição antes de abertura da página. Verificar taxa Steam Direct e regras de IA. Não autorizar produção completa apenas com wishlists. |
| 5 / G5 — Produção | Pendente | Evidência de interesse, viabilidade e orçamento aprovado; testes, balanceamento, acessibilidade, localização, revisão de licenças e IA. |
| 6 — Lançamento | Pendente | Build, QA, página, distribuição, acompanhamento de vendas, devoluções e feedback. |

## Próxima ação histórica (pausada)
D012 / DEP003: A2 QA real aprovado, screenshots revisados. Sessão exploratória PT003 liberada; artefato exato enviado para https://pmartins87.github.io/MillionGame/caravana/a2/ em gh-pages, raiz Pista preservada; HTTP ainda não confirmado pelo agente. Próximo: confirmar acesso, jogar uma expedição e registrar feedback humano (clareza, agência, diversão, detalhes, vontade espontânea de repetir). Não acrescentar conteúdo ou rebalancear antes de evidência. Gate G1b formal pendente (arte, áudio auditivo, recrutamento, variedade, duração). G2–G6 intactos.

### Histórico A2
C002 A2 implementado ([código](https://github.com/pmartins87/MillionGame/tree/experiment/caravana/prototypes/caravana/a2), PR #1 rascunho, D011/T004). A1 QA real aprovado em desktop/mobile, screenshots revisados. A2: ajuste de dano 0,46->0,42, 39 verificações simuladas, 253/672 trajetórias vitoriosas, comando persistente, alcance/cronômetros, terreno e silhuetas refinadas, música original opcional. CI A2 run 46798930797 em andamento na última consulta (46798881919 cancelado por concorrência); etapa Node aprovada, navegador pendente; checar resultado, recuperar screenshots/artefato e revisar legibilidade/áudio. Se estável, priorizar sessão exploratória curta com proprietário, sem declarar G1b formal aprovado (recrutamento, variedade e duração alvo ainda pendentes). Evitar ciclos de polimento sem feedback humano. Não publicar sem evidência de qualidade e decisão registrada. Pista, A0, A1 e Pages preservados; gates comerciais inalterados.

### Histórico A1
C002 A1 implementado na branch experiment/caravana ([código](https://github.com/pmartins87/MillionGame/tree/experiment/caravana/prototypes/caravana/a1)), PR #1 rascunho, D010/T003. 35 verificações simuladas, 573 trajetórias, 58 vitórias. Rotas, cura parcial/tratamento, perdas permanentes, equipamento exclusivo, ritmo/feedback visual implementados. Gate G1b não aprovado: QA via Actions: Node aprovado; instalação do Chromium falhou em Ubuntu 26.04; runner fixado em 24.04, nova execução a confirmar; revisão visual e áudio, balanceamento, recrutamento e variedade ainda pendentes. Próxima ação: consultar workflow do PR #1, inspecionar evidências de desktop/mobile, corrigir falhas, ajustar dificuldade/legibilidade e avaliar checklist de experiência; priorizar feedback real antes de ampliar escopo. Pista e Pages preservados. G2–G6 inalterados. Nenhuma nova despesa contratada.

### Histórico A0
C002 A0 em desenvolvimento experimental na branch experiment/caravana ([código](https://github.com/pmartins87/MillionGame/tree/experiment/caravana/prototypes/caravana/a0)). D009: direção experimental adotada, pesquisa exploratória e especificação A0 concluídas. 19 verificações de lógica/callbacks passaram; browser real e arte/áudio não validados, batalhas curtas. Prioridade: executar browser-a0.py em ambiente com acesso, inspecionar screenshots e animações, ajustar ritmo e introduzir escolhas de rota/equipamento e consequências persistentes dentro do escopo. Checklist G1b antes de PT003; não publicar A0 nem solicitar novo playtest prematuro. Pista histórico preservado; gates G2–G6 inalterados. Sem despesas.

### Histórico C002 (proposta)
PT002 confirmou acesso humano e trouxe rejeição qualitativa da experiência Pista. G1 não aprovado. Prioridade: aprovar ou revisar proposta [C002 — RPG tático roguelite](docs/concepts/C002-RPG-CARAVANA.md), pesquisar diferenciação e especificar recorte com checklist de experiência antes de implementar. Não investir em Pista nem substituir site enquanto decisão pendente. Manter metas G2 e fases comerciais; gate G1b proposto no C002. Validação HTTP/bytes e smoke test independente continuam pendentes, não impedem reconhecer interação humana confirmada. Sem novas despesas.

### Histórico da próxima ação anterior
T001 concluído: testes de lógica reproduzíveis e smoke test Chromium em três viewports aprovados; ver PLAYTESTS e tests/. PT001 (01/12): proprietário não conseguiu jogar; notas inválidas para avaliar mecânica. Publicação autorizada em 01/12: branch gh-pages preparada com artefato idêntico. Ativação confirmada pela captura do proprietário. Próximo passo: confirmar abertura e interação do endereço publicado em navegador real; registrar HTTP/identidade do HTML e smoke test HTTPS em ambiente com acesso externo; depois três partidas humanas (PT002). Ver [DEPLOYMENT.md](docs/DEPLOYMENT.md). Ver [instruções de execução](prototypes/pista/v0.1/README.md). Observar esperas forçadas, clareza, decisões e vontade de repetir; só então decidir ajustes e teste externo.

## Bloqueios
Pages publicado conforme interface do GitHub fornecida pelo proprietário. Verificação independente bloqueada: ferramenta web não acessa URL, curl não resolve host e Chromium retorna ERR_BLOCKED_BY_ADMINISTRATOR. Não é evidência de indisponibilidade pública. HTTP, bytes servidos e interação online ainda não verificados.
PT001: interface visível, botões inoperantes; comportamento semelhante reproduzido com JavaScript desabilitado (hipótese principal, causa não confirmada); nenhum feedback válido de jogabilidade. Smoke test Chromium concluído, mas file:// bloqueado no ambiente (HTML carregado diretamente); teste em dispositivo real pendente. Teste Node anterior não reproduzível exatamente; nova bateria independente versionada e aprovada. Não há prova de demanda, preço final, motor final, orçamento de produção, nome comercial ou página Steam. Repositório público; mudança de visibilidade cabe ao proprietário.

## Backlog
- [x] Versionar bateria automatizada com sementes fixas, casos de borda e smoke test de navegador (T001).
- [x] Registrar PT001 bruto e classificação de validade, sem confundir acesso com diversão.
- [x] Obter autorização e preparar branch gh-pages com artefato isolado.
- [x] Ativar Pages na interface do proprietário (captura confirma publicação, gh-pages / root e HTTPS).
- [x] Confirmar interação humana pelo Pages (PT002).
- [ ] Executar smoke test HTTPS independente em ambiente com acesso externo.
- [x] Registrar rejeição qualitativa PT002 e propor C002.
- [x] Direção C002 experimental, pesquisa e especificação A0.
- [x] Motor e interface A0; testes de lógica/callbacks simulados.
- [x] A1: rotas, saúde persistente, escolhas de recompensa, ritmo e efeitos; testes simulados.
- [x] Preparar QA Chromium via workflow de PR e teste reproduzível.
- [x] A1 QA real desktop/mobile e inspeção de capturas.
- [x] A2 balanceamento conservador, legibilidade, arte procedural e música opcional; testes simulados.
- [x] Confirmar QA A2, revisar capturas, decidir sessão exploratória D012 (áudio auditivo pendente).
- [x] Enviar A2 em caminho versionado separado no Pages (DEP003).
- [ ] Confirmar acesso HTTP e interação do proprietário, registrar PT003; decidir próximo ajuste.
- Registrar feedback por versão, sem induzir respostas.
- Comparar conceitos alternativos caso G1/G2 não passe.
- Investigar licenças, localização, acessibilidade e requisitos Steam no gate pertinente.

## D014 — experimento antecipado
14/12/2026 — D014: proprietário pediu usar skills e criar jogo imediatamente; autorizado experimento reversível antes de M0/M1 completos, não produção comercial. Bastião das Runas A0: autobattler de defesa 3 posições, 6 guardiões, 8 ondas, 3 vidas, loja/upgrade/posicionamento, feedback animado e som opcional. HTML/JS mobile-first, sem dependências, APK/AAB não gerado. Skills upstream lidas e aplicadas parcialmente, sem instalação ou execução de scripts terceiros. Branch experiment/runebastion; [brief](https://github.com/pmartins87/MillionGame/blob/experiment/runebastion/prototypes/runebastion/a0/BRIEF.md), [resultados](https://github.com/pmartins87/MillionGame/blob/experiment/runebastion/prototypes/runebastion/a0/results.json). Baseline 400/400 clear política upgrade; ajuste HP inimigo 2→3 por onda e ataque .57→.85; 1200 sessões (340/400 upgrade, 295/400 first, 4/400 random completaram com vida); 17825 asserções, DOM simulado, sem QA navegador real. Não são taxas humanas. A0 blob 7db0915b237f9006225b8eb4c17f9de228089fb4, cópia idêntica em gh-pages commit fe758f2d76438e93fce4362a39504037b2e5b287, URL https://pmartins87.github.io/MillionGame/runebastion/a0/; deploy/HTTP e interação física ainda não confirmados. Raiz e Caravana preservados. Próxima ação: testar em Chrome Android, feedback humano e QA real; no máximo duas retunagens antes de reavaliar. M0/M1 continuam pendentes antes de investimento e produção. Sem gastos, ads, coleta de dados ou lançamento Google Play.

## D015 — experiência e arte após rejeição A0
14/12/2026 — D015 / PT004: proprietário rejeitou A0 explicitamente por falta de qualidade visual, arte, contexto, história e engajamento. A0 não aprovado; preservar como histórico. A1 "O Último Farol": preservar núcleo de formação de equipe, reconstruir direção artística (10 personagens SVG originais, cenário em camadas, quatro variações de iluminação, introdução e oito capítulos), chefe final, bênçãos nos marcos 2/4/6, recorde local, animações de ataque/impacto, som opcional e controles touch. [Brief](https://github.com/pmartins87/MillionGame/blob/experiment/runebastion/prototypes/runebastion/a1/BRIEF.md); [A1](https://github.com/pmartins87/MillionGame/tree/experiment/runebastion/prototypes/runebastion/a1). Skills create-game-assets, level-design, roguelike, game-feel e UI/UX lidas; arte vetorial própria, sem assets externos ou scripts terceiros. Balanceamento: 600 simulações (300 por política), 254/300 concluídas priorizando upgrades, 1/300 aleatória; não são taxas humanas. QA real Chromium [run 49216945507](https://github.com/pmartins87/MillionGame/actions/runs/49216945507), 390×844, 320×640 e 1366×768, passou intro, recrutamento, combate, duas ondas, bênção quando disponível, ausência de overflow horizontal e zero pageerrors; screenshots intro/battle mobile finais inspecionados; ainda há rolagem vertical, arte estilizada simples e sem avaliação auditiva ou cobertura completa do jogo em navegador. Blob ead0884d358373875a4f7c4ed9ef5b287de2a50e, cópia gh-pages idêntica verificada, commit be40afaed181d65832249a913a9a18b1f4fe17d0. URL https://pmartins87.github.io/MillionGame/runebastion/a1/; HTTP e interação física pendentes. PT005: avaliação de experiência completa, sem induzir nota. Não confundir testes técnicos com qualidade comercial. A1 ainda experimental; M0/M1, Android nativo, licenças finais, produção, monetização pendentes. Sem despesas.
