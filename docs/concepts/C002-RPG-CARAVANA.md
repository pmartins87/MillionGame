# C002 — RPG tático roguelite 2D (proposta para decisão)

Status: proposta técnica; não aprovada para produção. Motivação: PT002 e requisito explícito de experiência caprichada, coerência lógica, feedback visual e atenção aos detalhes. Nome de trabalho: A Última Caravana (não pesquisado para uso comercial).

## Fantasia e diferenciação
O jogador lidera um pequeno grupo de mercenários escoltando uma caravana por uma região hostil. Recruta e equipa pessoas, escolhe rotas, enfrenta emboscadas e vê suas escolhas materializadas em combate 2D. Inspiração estrutural em Slotbound: ciclos de expectativa, formação, sinergias, evolução e batalhas visíveis; não reproduzir sua máquina 3x3, personagens, nomes, arte, textos ou progressão. Não é RPG de mundo aberto. A identidade deve emergir de terreno, equipamento, comportamento e risco de expedição.

## Loop central
1. Acampamento: escolher um entre dois contratos/rotas, recrutar ou equipar, posicionar grupo.
2. Travessia: prévia de terreno, inimigos e recompensa; decidir se assume risco.
3. Combate: unidades se movimentam e atacam automaticamente conforme posição, alcance e função; jogador pode pausar para ler e usar uma intervenção tática limitada. Consequência visual/sonora imediata.
4. Desfecho: saque, ferimentos temporários, experiência e escolha de melhoria; voltar ao acampamento com grupo transformado.
5. Chefe final; reiniciar com escolhas diferentes. Sem dinheiro real ou monetização de sorte.

## Detalhes sistêmicos candidatos (regras exatas de primeiro recorte)
- Escudeiro intercepta o primeiro ataque de projétil destinado a aliado adjacente atrás dele a cada 5 s, desde que vivo e sem atordoamento. Animação/ícone de bloqueio; tooltip indica recarga. Sem interceptação em ataques corpo a corpo.
- Arqueiro prefere inimigo acessível mais próximo; obstáculo de pedra bloqueia projéteis, não ataques corpo a corpo a partir de célula adjacente. Caminho até alvo deve ser alcançável. Trajetória, impacto e barra de vida explicam o resultado.
- Óleo ocupa uma célula por 6 s; ataque de fogo que a atravessa incendeia a célula por 4 s, causando dano a qualquer unidade nela, inclusive aliadas. Fogo de célula não é propagação ilimitada. O efeito mostra área e duração. Permite preparar armadilha ou cometer erro compreensível.
- Uma habilidade de comando por combate: reposicionar um aliado para uma célula livre adjacente; não atravessar parede, não alterar estatísticas escondidas. Sem ação disponível, UI explica por quê.
- Regra de prioridade e desempate determinísticos, passo fixo da simulação, RNG com semente, registro resumido de eventos e testes de interação. Tooltips devem corresponder ao código.

## Qualidade mínima antes de apresentar um novo playtest
Uma tela de acampamento enxuta e arena 2D com personagens reconhecíveis, idle/movimento/ataque/impacto/derrota, projéteis legíveis, estados de terreno, efeitos/áudio funcional e controles de volume; HUD mostra causa e consequência, não apenas números. Interface comunica objetivo sem explicação externa. Arte coerente em escala, paleta, silhuetas e contraste; assets originais ou licenciados com proveniência. Não exigir arte final nem dezenas de conteúdos. Opção de reduzir efeitos e pausar.

## Recorte experimental
Alvo: 5–8 min, 3 encontros, 3 classes (escudeiro, arqueiro, incendiário), 2 inimigos comuns e 1 chefe, 2 tipos de terreno, 6 melhorias/equipamentos no máximo, uma intervenção por combate. Uma arena com variações; sem mapa aberto, multiplayer, inventário gigante, árvores narrativas ou geração procedural complexa. Números e tema são hipóteses. Protótipo web mantém distribuição atual; avaliar Godot para produção somente após demonstração de viabilidade. Nenhum gasto autorizado.

## Gate proposto G1b
Antes de código: aprovar direção e recorte; pesquisar concorrentes/diferenciação; especificar regras, casos limites e direção artística. Antes de teste humano: checklist acima, 3 interações verificadas por testes e visíveis, loop completo, estabilidade do navegador. Testar inicialmente com proprietário e 3–5 pessoas sem explicação oral; observar compreensão da primeira batalha, pelo menos uma combinação descoberta sem indução, desejo de experimentar outra composição, feedback de capricho e fricção. Métricas G2 previamente definidas (12–20 jogadores, 70% compreensão em 2 min, 50% reinício espontâneo, diversão mediana >=7) mantidas; se após duas iterações de G1b não houver sinal de interesse, reavaliar recorte/conceito. Não confundir teste técnico com experiência.
 
## Decisões pendentes
Aprovação do conceito e recorte pelo proprietário; pesquisa de concorrentes; identidade visual; especificação de regras e testes; definição do motor do protótipo. Não substituir a publicação Pista antes da aprovação e validação de nova versão.

## Continuidade — D009 / A0
Direção aceita para experimento reversível a partir do pedido de continuidade; não aprovação comercial. [Implementação e testes](https://github.com/pmartins87/MillionGame/tree/experiment/caravana/prototypes/caravana/a0), especificação C002-A0-SPEC.md na mesma branch. A0 parcial, sem QA real, não atingiu qualidade mínima G1b. Próximo: revisão visual/ritmo, escolhas e consequências, browser QA, só então PT003. Ver ROADMAP, D009 e T002 na main.

## Continuidade — D010 / A1
[Implementação e testes A1](https://github.com/pmartins87/MillionGame/tree/experiment/caravana/prototypes/caravana/a1) e C002-A1-SPEC.md na branch experimental. Rotas, saúde persistente, baixas permanentes, recompensa de tratamento e melhorias implementadas; apresentação refinada. T003 indica dificuldade elevada em trajetórias exploradas; sem teste humano. PR #1 rascunho com QA real preparado, não confirmado. A1 não liberado para PT003 nem publicação. Próxima ação conforme ROADMAP.

## Continuidade — D011 / A2
[A2](https://github.com/pmartins87/MillionGame/tree/experiment/caravana/prototypes/caravana/a2) preserva A0/A1. QA real A1 aprovado em dois viewports; screenshots revisados. Ajuste conservador de dano, ordem de 2,5s, alcance/cronômetros, causa do fogo, arte procedural e motivo musical original. T004: 39 verificações, 253/672 trajetórias, sem validade de diversão. CI A2 em andamento na consulta inicial. Após confirmação técnica e revisão de capturas, priorizar sessão exploratória com proprietário sem declarar G1b concluído. Recrutamento, duração e variedade pendentes. Ver D011 e ROADMAP.

## Continuidade — D012 / PT003
A2 passou QA real desktop/mobile; sessão exploratória liberada, artefato enviado ao Pages em https://pmartins87.github.io/MillionGame/caravana/a2/; HTTP independente ainda não verificado. Sem aprovação G1b, sem mudança de conceito. Aguardar feedback antes de expandir escopo.
