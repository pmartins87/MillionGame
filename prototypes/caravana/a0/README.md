# Caravana A0 — engenharia, não playtest liberado

Abra index.html diretamente em navegador desktop com JavaScript ou sirva a pasta via `python -m http.server 8000 --bind 127.0.0.1`. O HTML contém cópia embutida do engine.js; mantenha a igualdade literal ao alterar. Sem dependências de runtime, assets externos ou armazenamento de dados. Arte desenhada por Canvas procedural no código; áudio Web Audio sintetizado; sem trilha musical, assets de terceiros ou alegação de direção artística final.

Controles: selecione aliado, clique numa célula livre à esquerda; prepare óleo na faixa central; inicie; uma ordem adjacente por combate; pause; escolha uma melhoria após vitória. Nova expedição reinicia. Som opcional e volume; opção menos efeitos. 3 encontros fixos e recuperação integral entre eles.

Testes: `node test.cjs` verifica regras e callbacks usando DOM/Canvas simulados (não é browser); resultados em results.json. `python browser-a0.py` (pip install playwright; python -m playwright install chromium) testa navegador real, gera screenshots para revisão. Não executado nesta etapa: DNS bloqueou obtenção do HTML remoto no ambiente Chromium. A0 ainda não cumpre G1b: arte/legibilidade, som e controles reais não validados; batalhas iniciais curtas (3,6/4,2/9,2 s de simulação, apresentação desacelerada), falta rota alternativa, recrutamento, ferimentos e trilha. Não promover ao Pages nem pedir PT003 até checklist/QA.

Branch experiment/caravana. Código original Pista/gh-pages preservado. Ver docs/concepts/C002-A0-SPEC.md e main ROADMAP.md.
