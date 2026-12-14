# Publicação de protótipos — GitHub Pages

## Estado — 01/12/2026
O proprietário autorizou explicitamente a publicação do protótipo Pista. Branch dedicada `gh-pages` criada no commit 1972d26802af4c89872d3b1cb57b5fbed995d78a; árvore 6e799d6daf049433f77815d9e6211775eab06dda criada do zero com somente index.html e .nojekyll. Blob do HTML: 8f732cd51d76c883d2e1584bba7dc6934ada430d, igual ao canônico em main. Não houve alteração da mecânica. A documentação continua em main. O histórico Git da branch deriva de main; isso não cria isolamento de acesso a um repositório público.

**Estado atual:** captura de Settings > Pages enviada pelo proprietário confirma “Your site is live at https://pmartins87.github.io/MillionGame/”, Deploy from a branch, gh-pages / (root), workflow de publicação e Enforce HTTPS marcado. Ativação concluída. Comparação dos blobs main e gh-pages confirmou igualdade de conteúdo (8f732cd51d76c883d2e1584bba7dc6934ada430d). Validação independente do endpoint bloqueada: ferramenta web não acessa URL; curl retornou HTTP 000 e Could not resolve host; Chromium/Playwright retornou net::ERR_BLOCKED_BY_ADMINISTRATOR. Não foi possível conferir HTTP, bytes servidos nem botões online. Não interpretar a limitação do ambiente como falha pública do site. Próximo passo: proprietário abrir URL em navegador real e confirmar primeira interação; executar tests/browser-pages.py em ambiente com acesso à internet.

## Ativação única pelo proprietário (concluída; instruções preservadas)
1. https://github.com/pmartins87/MillionGame/settings/pages
2. Build and deployment > Source: Deploy from a branch.
3. Branch: gh-pages; pasta: / (root). Save.
4. Conferir resultado em https://github.com/pmartins87/MillionGame/actions e o endereço exibido em Pages. Usar HTTPS.
Referência oficial: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Validação (obrigatória antes de PT002)
- Acessar https://pmartins87.github.io/MillionGame/ e confirmar HTTP 200 e título Projeto Pista.
- Confirmar identidade dos bytes servidos com o blob da versão publicada (git hash-object do HTML baixado; se diferenças, investigar).
- Executar smoke test de navegação HTTPS: `python tests/browser-pages.py` (Python + Playwright + Chromium: `python -m pip install playwright`, `python -m playwright install chromium`).
- Em Chrome/Edge/Safari real, confirmar 1/12, três aeronaves, clicar/tocar em aeronave disponível, verificar turno 2/12 e pontos positivos, repetir fila e reiniciar. Registrar navegador/dispositivo e resultado.
- Registrar HTTP, versão/commit, interação automatizada e humana separadamente em PLAYTESTS. Só então PT002: três partidas humanas, sem alteração de mecânica.

## Publicações futuras
Manter código e documentação em main. Copiar apenas artefato aprovado para raiz de gh-pages (index.html e .nojekyll), com commit que cite versão/hash canônico. Nunca mesclar main diretamente em gh-pages. Conferir árvore, identidade do blob, implantação e validação HTTPS; registrar resultados em main. Se necessário, voltar ao artefato anterior com novo commit. Não mudar visibilidade, incluir dados pessoais/segredos ou habilitar custos sem autorização. A página é pública; não é lançamento comercial.

## Atualização após PT002
O proprietário confirmou que conseguiu jogar pelo Pages. Acesso/interação humana confirmados por relato; sem medição independente de HTTP, bytes servidos ou smoke test HTTPS. O feedback qualitativo foi negativo quanto à experiência Pista, não quanto à hospedagem. Preservar publicação atual até aprovação e validação de eventual novo conceito. Ver PLAYTESTS e D008.

## DEP003 — Caravana A2 em caminho separado
A2 QA real aprovado: run 46798930797, job 143180168474, artefato 15565128027; Chromium 134.0.6998.35 desktop 1366×768 e mobile emulado 390×844, status pass e zero pageerrors nos dois. ZIP baixado, results.json conferido, git hash-object do HTML b072b1593193352bece9bb73322cb61a148f37e2. Capturas battle-1366 e camp-390 inspecionadas: terreno contínuo e silhuetas mais claras, arte ainda simples, mobile exige rolagem e sprites pequenos. Controles WebAudio testados, qualidade auditiva não avaliada. D012 libera sessão exploratória, não G1b formal. DEP003: commit gh-pages 206111d686f64d18b8e642fdec804fddc06f0aca, caravana/a2/index.html idêntico ao artefato testado, raiz Pista blob 8f732cd51d76c883d2e1584bba7dc6934ada430d preservada. URL https://pmartins87.github.io/MillionGame/caravana/a2/; tentativa web inacessível, deploy HTTP e interação no dispositivo ainda não confirmados. Sem lançamento comercial, sem merge.
Atualizações futuras de playtest devem preservar versões históricas e usar caminho versionado, sem mesclar main em gh-pages. Se HTTP ainda não disponível, usar HTML autocontido do artefato em navegador completo; não visualizador do chat.

## DEP004 — Bastião das Runas A0
14/12/2026 — D014: proprietário pediu usar skills e criar jogo imediatamente; autorizado experimento reversível antes de M0/M1 completos, não produção comercial. Bastião das Runas A0: autobattler de defesa 3 posições, 6 guardiões, 8 ondas, 3 vidas, loja/upgrade/posicionamento, feedback animado e som opcional. HTML/JS mobile-first, sem dependências, APK/AAB não gerado. Skills upstream lidas e aplicadas parcialmente, sem instalação ou execução de scripts terceiros. Branch experiment/runebastion; [brief](https://github.com/pmartins87/MillionGame/blob/experiment/runebastion/prototypes/runebastion/a0/BRIEF.md), [resultados](https://github.com/pmartins87/MillionGame/blob/experiment/runebastion/prototypes/runebastion/a0/results.json). Baseline 400/400 clear política upgrade; ajuste HP inimigo 2→3 por onda e ataque .57→.85; 1200 sessões (340/400 upgrade, 295/400 first, 4/400 random completaram com vida); 17825 asserções, DOM simulado, sem QA navegador real. Não são taxas humanas. A0 blob 7db0915b237f9006225b8eb4c17f9de228089fb4, cópia idêntica em gh-pages commit fe758f2d76438e93fce4362a39504037b2e5b287, URL https://pmartins87.github.io/MillionGame/runebastion/a0/; deploy/HTTP e interação física ainda não confirmados. Raiz e Caravana preservados. Próxima ação: testar em Chrome Android, feedback humano e QA real; no máximo duas retunagens antes de reavaliar. M0/M1 continuam pendentes antes de investimento e produção. Sem gastos, ads, coleta de dados ou lançamento Google Play.
