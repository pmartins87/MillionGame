# Caravana A2 — candidato experimental (não publicado)
Preserva A0 e A1. Abra index.html em navegador com JavaScript. Arquivo autocontido, sem ativos externos.
## Alterações
- Dano inimigo base 0,42 (A1 0,46), antes de arredondar. Comparação de cinco fatores: 0,46: 58/573; 0,42: 253/672; 0,40: 253/672; 0,38: 284/672; 0,36: 284/672. Escolha conservadora 0,42. Enumeração parcial, não taxa humana.
- Ordem única adjacente segura posição por 2,5 s, mas não impede ataques. Log explica ordem e dano por fogo. Alcance e células de ordem destacados; contagem regressiva do óleo/fogo; descrição de papel persistente.
- Motivo musical original sintetizado por Web Audio, opcional (som começa desligado), botão de música e volume; não há áudio de terceiros. Não confundir geração de áudio com validação auditiva.
- A1 teve QA real aprovado (run 46798345163) após correção de asserção inner_text transformado em maiúsculas por CSS. Capturas revisadas: tabuleiro genérico, personagens pequenos, layout vertical longo no celular. A2 melhora textura contínua de terreno, vegetação periférica decorativa, pedras, silhuetas/armaduras, escala e layout, cache de cenário. Ainda não há avaliação estética humana.
## Testes
node test.cjs: 39 verificações; 816 batalhas, 672 trajetórias, 253 vitórias. Resultados em results.json. DOM/Canvas simulados. python browser-a2.py (Playwright Chromium): teste real de desktop/mobile, som ativado e controle de volume, rotas, pausa, três encontros e reset, screenshots. Executado pelo workflow quando PR atualizado; confirmar resultado antes de aprovar. Sem publicação enquanto gate G1b pendente. 
## Próxima ação
Revisar capturas A2 e verificar execução real, legibilidade, feedback audiovisual e ritmo. Se tecnicamente estável, priorizar uma sessão exploratória curta com proprietário, documentando o que falta (recrutamento, variação e duração alvo) em vez de expandir no escuro. Gate formal e publicação sujeitos a decisão registrada. Não mudar direção sem evidência.
