# Projeto Pista v0.1 — execução e diagnóstico

O protótipo é um único HTML/JavaScript, sem dependências, servidor ou instalação. Código canônico: [index.html](index.html).

## Caminho recomendado (PC)
1. Abra https://github.com/pmartins87/MillionGame/blob/main/prototypes/pista/v0.1/index.html.
2. Use o botão de download do arquivo bruto ("Download raw file"), se disponível; salve como index.html. Alternativamente clone o repositório ou baixe o ZIP pelo botão Code da página inicial e extraia-o.
3. Abra o arquivo local no Chrome, Edge ou Firefox com JavaScript habilitado; não apenas no visualizador do GitHub ou editor de texto.
4. Confirme turno 1/12, três aeronaves, pontuação 0. Clique em uma aeronave disponível e confira mudança do turno e da pontuação. O reinício da mesma fila deve voltar ao estado inicial.
5. Só depois faça três partidas e registre o PT002 conforme docs/PLAYTESTS.md.

## Se não funcionar
Anote dispositivo, navegador, método de abertura, etapa de falha e mensagem de erro (se houver). Diferencie link/download que falha, código HTML exibido como texto, tela vazia/estática, botões sem efeito e erro durante partida. Visualizadores de arquivos em aplicativos podem não executar JavaScript; isso é hipótese até confirmação. No celular, preferir navegador que permita abrir arquivos locais; se indisponível, testar no PC.

Alternativa em PC com Python instalado: na pasta deste protótipo executar `python -m http.server 8000 --bind 127.0.0.1` (ou `py -m http.server 8000 --bind 127.0.0.1` no Windows) e abrir http://127.0.0.1:8000/ no navegador. Ctrl+C encerra o servidor. Não expor a rede.

PT001 falhou antes de jogar; causa ainda não identificada. Nenhuma hospedagem pública nova foi habilitada. Não alterar a mecânica por essa ocorrência.
