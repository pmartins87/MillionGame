# Caravana A1 — protótipo experimental
Preserva A0; ainda não liberado para PT003 ou Pages. Motor HTML/Canvas, WebAudio; arte procedural original, sem assets externos, sem trilha. Abra index.html em navegador completo. Não exige servidor, mas `python -m http.server 8000 --bind 127.0.0.1` nesta pasta também funciona.
## Novidades
- Duas rotas nos dois primeiros encontros; chefe no terceiro. Ruínas têm mais inimigos e obstáculos, desbloqueiam talismã exclusivo. Mudar rota antes do combate reinicia formação e devolve óleo.
- Sobreviventes recuperam 45% da vida máxima entre encontros (arredondado para cima), tratamento recupera 80% sem equipamento. Aumento de vida máxima de equipamento é somado. Baixas permanentes; não aparecem como cadáver no próximo campo.
- Talismã +10 vida máxima, reduz dano direto em 30% antes de arredondar; não reduz fogo. Aço +4 dano, cota +20 vida, aljava +1 alcance, brasa +5 dano, botas intervalo de ataque 15% menor.
- Simulação determinística 0,1s, velocidade de apresentação 0,62x, óleo 12s, fogo 4s; HP inimigo multiplicado por 1,65; dano base aliado 0,82x, inimigo 0,46x, antes de upgrades. Limite 90s simulação. Uma ordem adjacente por batalha.
- Movimento de pernas, investida, flash de impacto, partículas, detalhes de terreno, trilha de progresso. Botões de personagens preservam identidade durante atualizações.
## QA
`node test.cjs` (sem dependências): 35 verificações, incluindo engine embutido, regras, simulações de rotas e callbacks DOM/Canvas simulados. 573 trajetórias terminais, 696 execuções de batalha, 58 vitórias; não são amostra aleatória, taxa de vitória humana ou prova de diversão. Resultados em results.json.
`python browser-a1.py` (pip install playwright; python -m playwright install chromium): QA real, screenshots e relatório. Não afirmar sucesso sem execução. A0/A1 não publicados na raiz do Pages. 
## Pendências
Batalhas mais longas, mas balanceamento ainda severo (58/573 caminhos testados vencem), pouca variedade, falta recrutamento, música, narrativa e revisão visual/sonora real. A1 não atinge G1b. Testar browser, revisar imagens e som, melhorar dificuldade/legibilidade e capricho; depois decidir se é momento de PT003. Não exigir mais conteúdo sem feedback; preservar escopo.

CI run 46796334812: Node aprovado; Chromium bloqueado por Ubuntu 26.04 incompatível; workflow agora usa Ubuntu 24.04. Nova execução a confirmar. 35 verificações em results.json.
