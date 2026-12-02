# Registro de decisões e ideias
Atualizado: 01/12/2026.

## D001 — Conceito experimental: Projeto Pista
Status: provisório. Priorizar jogo fictício de sequenciamento aéreo em turnos, com combos de rotas, prazos e restrição abstrata de aeronaves. Não simula procedimentos reais. Diferenciação hipotética de Mini Airways (tempo real). Alternativas: leilões estratégicos e dominó roguelite. Nenhuma descartada definitivamente. Critério de revisão: falha de G1/G2 ou evidência superior de outro conceito. Mecânica antes de gráficos.

## D002 — Estratégia de produto
Status: hipóteses. PC/Steam, internacional, 2D estilizado, single-player, estratégia roguelite, partidas finais 15–30 min, preço de referência US$ 9,99. Priorizar rejogabilidade, clareza, decisões significativas, momentos compartilháveis. Demo e criadores de conteúdo para validação; não copiar concorrentes. Nenhuma garantia de demanda. Reavaliar com testes de jogadores e mercado.

## D003 — Tecnologia
Status: HTML/JS para prototipagem; Godot candidato futuro, não aprovado. Evitar custos e complexidade prematuros. Decidir engine depois de G1/G2.

## D004 — Governança
Status: aprovado pelo proprietário em 30/11/2026. Repositório MillionGame é a fonte de verdade exclusiva do projeto até lançamento na Steam. Registrar código, ideias, decisões, planejamento, evidência e histórico para transferência a qualquer colaborador. AGENTS.md orienta continuidade. Repositório inicialmente público; recomendação de torná-lo privado pendente, sem alteração de visibilidade nesta etapa.

## Banco de ideias
- Pista: risco de perder reputação versus combo, restrições de fila, upgrades, progressão, eventos surpreendentes. Apenas o núcleo atual foi implementado; upgrades e eventos são propostas, não requisitos aprovados.
- Leilão roguelite: gestão de recursos, disputa e sinergias; pesquisar concorrentes antes de prototipar.
- Dominó roguelite: combinações e encadeamentos; pesquisar diferenciação.
- Distribuição: demo gratuita, contato direcionado a YouTubers/streamers, trailer curto, Steam Next Fest quando elegível; avaliar resultados antes de investimento em anúncios.

## D005 — Preservar mecânica durante validação G1
30/11/2026. T001: 10.000 execuções, asserções aprovadas, políticas de pontuação e urgência superam aleatória; smoke test Chromium aprovado. Não há evidência humana para mudar regras, dificuldade, interface ou engine. Esperas forçadas merecem observação (hipótese de fricção). Alternativas: rebalancear imediatamente ou preservar baseline; recomenda-se preservar até feedback. Rever se jogadores relatarem frustração, baixa agência ou falta de vontade de repetir. Sem aprovação de produto comercial.

## D006 — Separar falha de acesso de avaliação da mecânica
01/12/2026. PT001 reportou impossibilidade de jogar. Notas 5/10 e intenção indeterminada não são observações de jogabilidade. Preservar resposta bruta, excluir de métricas de diversão e manter G1 pendente. Priorizar acesso/execução; não rebalancear nem pivotar. Alternativas: baixar HTML canônico e abrir em navegador desktop; hospedagem HTTPS futura mediante autorização do proprietário; diagnosticar sintoma se persistir. Causa desconhecida. Reavaliar após uma interação confirmada e três partidas humanas válidas (PT002).

### D006 — complemento técnico
01/12/2026: toque funciona com JS habilitado e interface estática reproduzida sem JS. Preservar código. Recomenda-se resolver o canal de entrega, preferencialmente GitHub Pages com somente artefato de playtest publicado (branch dedicada), não publicar documentação interna como site. Publicação depende de autorização; nenhuma configuração alterada. Ver PLAYTESTS e guia de execução. Se indicadores estavam preenchidos, hipótese de JS desabilitado perde força; investigar ambiente real.

## D007 — Hospedagem de playtests em branch dedicada
01/12/2026. Proprietário autorizou expressamente publicação do protótipo no GitHub Pages. Branch gh-pages criada com árvore contendo somente index.html e .nojekyll; blob original preservado, main não mesclada. Configurar deploy a partir da raiz da branch, sem alterar visibilidade ou assumir custos. Integração sem operação Pages; ativação manual pendente. URL prevista não acessível na tentativa de verificação, status HTTP e interação não confirmados. Ver [DEPLOYMENT.md](DEPLOYMENT.md). Validar HTTPS e interação antes de PT002; não consumir rodada de ajuste de mecânica.

### D007 — ativação confirmada pelo proprietário
Captura da interface Settings > Pages confirma site publicado no endereço previsto, gh-pages / (root) e HTTPS. Não alterar configuração nem código. Verificação independente bloqueada por restrições de acesso externo (web inacessível, curl DNS, Chromium ERR_BLOCKED_BY_ADMINISTRATOR); não afirmar que os botões funcionam online antes de observação. Próximo passo: teste de abertura/interação pelo proprietário e smoke test HTTPS em ambiente com acesso. G1 não liberado automaticamente pela publicação.

## D008 — Reavaliação após PT002 (proposta)
Nova evidência: proprietário conseguiu jogar, rejeitou experiência estática/repetitiva e explicitou requisito de RPG 2D caprichado, incluindo coerência sistêmica e comunicação audiovisual. T001 mede correção e vantagem estratégica, não diversão. Recomenda-se encerrar investimento incremental no Pista e manter código/site histórico, em vez de apenas animar botões; é uma recomendação de mudança de conceito, não aprovação de produto. Proposta [C002](concepts/C002-RPG-CARAVANA.md): RPG tático roguelite em caravana, combate visível e interações coerentes, inspirado estruturalmente em Slotbound sem copiar. Nome, tema, escopo e regras candidatos aguardam decisão; nenhum código novo publicado, engine não definida. Preservar infraestrutura e gates comerciais; ajustar gate de experiência antes de novo playtest. Rever após protótipo com qualidade mínima e feedback externo.

## D009 — Executar C002 A0 como experimento reversível
O proprietário pediu continuidade após a proposta. Interpretado como autorização para desenvolver e testar um recorte C002, não para aprovar produto, gastos ou nova publicação. Comparação exploratória confirma concorrência direta em autobattlers e caravanas. Diferencial hipotético: consequências ambientais legíveis e coerência das interações, não temática ou quantidade. Branch experiment/caravana criada; [A0](https://github.com/pmartins87/MillionGame/tree/experiment/caravana/prototypes/caravana/a0) contém engine, HTML autocontido, testes e resultados. HTML/Canvas/WebAudio escolhidos para prototipagem, motor final em aberto. Preservar Pista e raiz gh-pages. G1b ainda não liberado: 19 verificações de lógica/callbacks em JS com DOM simulado, não navegador; DNS bloqueou download remoto no ambiente; batalhas demasiado curtas; apresentação e som não validados. Próximo passo: QA real, revisão artística e ritmo/decisões; completar qualidade mínima e então PT003. Não iniciar produção completa.

## D010 — C002 A1: persistência, rotas e QA independente
Continuar C002 como experimento reversível (pedido de continuidade). A0 preservado, Pista/Pages intocados. A1 adiciona duas rotas nos dois primeiros encontros, recompensa exclusiva das ruínas, cura parcial ou tratamento em vez de equipamento, baixas permanentes, ajustes de ritmo e feedback visual. Decisão técnica: não expandir escopo de produção. HTML/engine em [A1](https://github.com/pmartins87/MillionGame/tree/experiment/caravana/prototypes/caravana/a1), especificação C002-A1-SPEC.md na branch. T003: 35 verificações e 573 trajetórias terminais (58 vitórias); não mede diversão, dificuldade aparentemente alta. Não promover ao Pages até gate G1b. Para superar bloqueio DNS local, preparado QA via GitHub Actions em PR #1 rascunho (runner padrão de repo público, sem deploy, permissões leitura). Nenhuma execução confirmada até a consulta inicial. Próxima ação: checar CI e screenshots, avaliar legibilidade, ajustar dificuldade com dados e testar áudio/interações; então PT003. Sem gasto adicional contratado.

Complemento D010: CI executado; lógica Node aprovada; instalação Chromium falhou por Ubuntu 26.04 incompatível. Fixado Ubuntu 24.04; não confundir falha de infraestrutura com bug de jogabilidade. Teste de navegador ainda pendente. T003 tem 35 verificações.

## D011 — A2: balanceamento conservador e legibilidade
Prosseguir no C002, sem pivotar. A1 QA real aprovado (run 46798345163); screenshots reais revisados revelaram cenário muito quadriculado, sprites pequenos, mobile longo. A2 melhora terreno contínuo, silhuetas, composição, controles e feedback; comando mantém posição 2,5 s, causa do fogo no log, motivo musical original opcional. Dano inimigo 0,46->0,42 escolhido após sensibilidade; 253/672 trajetórias vitoriosas vs 58/573, sem ordens; reduções adicionais não recomendadas sem feedback humano. 39 verificações simuladas passaram. [A2](https://github.com/pmartins87/MillionGame/tree/experiment/caravana/prototypes/caravana/a2); especificação C002-A2-SPEC.md na branch. CI A2 iniciado (46798881919), resultado pendente. Não ampliar escopo antes de avaliação humana. Após QA e revisão visual, priorizar sessão exploratória curta, distinguindo-a do gate formal G1b e aprovação comercial. Recrutamento, variedade, duração alvo e teste auditivo pendentes. Pista e versões anteriores preservados; nenhuma publicação ou gasto contratado.
