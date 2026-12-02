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

## Botões visíveis sem resposta (PT001)
Se turno/pontos estiverem vazios e nenhuma aeronave aparecer, scripts provavelmente não foram executados. Se turno e fila estiverem preenchidos, JavaScript iniciou; informar se alguma aeronave, avançar ou reiniciar responde. Evite prévia HTML dentro de aplicativos. Usar PC com navegador real é o caminho imediato. Para futuros playtests no celular, recomenda-se publicar apenas o artefato em branch dedicada de GitHub Pages, mediante autorização, e confirmar URL HTTPS e interação real antes de divulgar. Não habilitado nesta etapa. Documentação oficial: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Publicação autorizada (01/12/2026)
Branch gh-pages preparada com HTML idêntico e .nojekyll. Ativação pelo proprietário e validação do endereço pendentes: https://pmartins87.github.io/MillionGame/. Consultar [procedimento e critérios](../../../docs/DEPLOYMENT.md). Até validação, utilizar o método local acima.

## Pages ativado
A captura fornecida pelo proprietário confirma publicação no endereço https://pmartins87.github.io/MillionGame/. Abra-o diretamente em Chrome/Edge/Safari, fora de visualizadores de arquivos. Confirme os indicadores e clique/toque em uma aeronave. Verificação independente do endpoint pelo agente bloqueada por ambiente de rede; não há confirmação de interação online ainda. Ver [DEPLOYMENT.md](../../../docs/DEPLOYMENT.md) para teste e evidências.
