# Benchmark local da skill Michigan Corporate

O teste mede se uma pessoa do time consegue pedir a um único GPT-6.2 Sol, com esforço médio, que refaça o diagnóstico dos 3 Cs com o acabamento e os componentes das outras campanhas. A entrega de cada rodada é uma página navegável. A implementação das campanhas originais e a publicação do site ficam fora do experimento.

## Insumos e execução

1. Use como entrada o HTML dos 3 Cs entregue em 10 de dezembro, revisão `31537f95`. Os textos, os três caminhos do diagnóstico, os retornos, o vídeo e os contatos fazem parte da tarefa. A rota principal do El Professor é a referência visual. Webinar e calculadora de ROI permitem conferir os padrões institucionais que se repetem.
2. Abra um chat novo no projeto com `gpt-6.2-sol` e `medium` em cada execução. Entregue a mesma solicitação, a fonte, as três referências e uma cópia fixa da biblioteca e da skill. Cada implementação recebe uma pasta vazia em `experimentos/3cs/`. As únicas diferenças no pedido entre rodadas são os caminhos do insumo e da saída.
3. Peça a implementação e o build ao próprio Sol. O avaliador abre a saída em um navegador separado e examina a página, o consumo dos componentes e o fluxo. Registre o resultado antes de mexer na skill. Se houver um defeito recorrente, corrija a orientação ou a peça compartilhada que o causou e faça outra tentativa em contexto limpo.
4. Para considerar o resultado repetível neste caso, exija duas implementações independentes que passem pelos critérios com a mesma versão da skill. Compare as páginas também a olho. Guarde o pedido, a identificação das execuções, o código e as capturas locais.

## Critérios de aprovação

| O que examinar | Evidência esperada |
| --- | --- |
| Implementação | Build executável e rota local distinta do original. Seguir os imports até o pacote e confirmar no DOM a navbar, as ações aplicáveis, o fechamento e o rodapé. Conferir a stack de fato instalada. |
| Peça de campanha e mídia | Conferir o diagrama renderizado e os dados das três escolhas. As marcas, fotos, capas e ícones que têm URL no catálogo usam a origem pública no navegador, inclusive em localhost. Conferir os endereços resolvidos e a reprodução do manifesto. |
| Rodapé | Na área de leitura, a marca institucional segue a primeira coluna. A marca-d'água tem margens laterais iguais dentro da grade. Em 1440 px, as três campanhas compartilham a grade de 1280 px com início a 80 px. No celular de 390 px, o El Professor começa a 20 px. Conferir também a escala dos links, a proporção das marcas e a legibilidade das colunas. |
| Última seção azul | Seção e rodapé se tocam. Comparar os pixels imediatamente antes, na junção e logo depois em mais de um ponto horizontal. O mesmo azul precisa aparecer sem linha ou mudança de textura, inclusive na etapa do programa. |
| Hierarquia visual | Em 1440 × 900 e 390 × 844, examinar abertura, reflexão e programa. O visitante entende o cenário e consegue comparar as três escolhas, com rótulos legíveis, pesos equivalentes e alvos livres de sobreposição. O título, os espaços, o vídeo e o contato conduzem à ação da etapa. |
| Interação | Percorrer os três caminhos e os retornos com clique e teclado. Conferir o foco após trocar de etapa, os destinos de contato, a mídia, o comportamento da navbar ao rolar e o layout em tela estreita. |
| Rolagem e movimento | Confirmar Lenis ativo pela roda e por quadros de rolagem em movimento normal. Observar a saída e a entrada Motion nas trocas de etapa e de resposta, inclusive ao voltar. Conferir o conteúdo ao rolar, a preferência de movimento reduzido, o toque, o foco e a pausa do vídeo. |

O julgamento de acabamento inclui as capturas nas mesmas larguras e as divergências ainda visíveis. Uma nota técnica, o tempo de carregamento ou um import isolado não bastam para aprovar o design.

Referências de campanha. [El Professor](https://elprofessor.michiganidiomas.com.br/) · [Webinar](https://webinar.michiganidiomas.com.br/) · [Calculadora de ROI](https://materiais.michiganidiomas.com.br/calculadora-roi-corporate)

## Execução local

| Rodada | Insumo e observação |
| --- | --- |
| Original do time | O rodapé começa a 202 px da esquerda em 1440 px. A passagem entre os azuis inclui uma borda. |
| 1 | Skill publicada com o pacote 1.0.0. O Sol trouxe a grade do rodapé para 80 px e consumiu cinco componentes. Redesenhou o diagrama e deixou duas respostas abaixo da primeira tela do celular. A reflexão terminava em outro azul. |
| 2 e 3 | Primeira revisão. As duas implementações importaram o diagrama extraído e os textos da biblioteca. Os três rótulos ficaram visíveis no celular, com a grade institucional a 80 px no desktop. As duas serviram cópias locais de imagens que já estavam disponíveis no Blob. A comparação de pixels detectou vestígios de textura junto ao rodapé da rodada 2. |
| 4 e 5 | Segunda revisão. Dois chats limpos consumiram o mesmo pacote 1.1.0. Cada um implementou a própria página com `Navbar`, `Action`, `Divider`, `ClosingSurface`, `MichiganFooter` e `ThreeCsDiagram`. Os três controles de escolha couberam no primeiro viewport de celular. As marcas e as capas catalogadas vieram das URLs públicas. |

Nas rodadas 4 e 5, o teste independente percorreu os três caminhos, tocou o manifesto e voltou à escolha com o foco no controle correspondente. As amostras na junção da abertura, da reflexão e do programa deram `#0A142E` nas duas larguras. A grade mediu 1280 px em desktop e 350 px em celular. A marca institucional ocupou a primeira coluna, e a marca-d'água teve margens iguais. Também foram verificadas as larguras de 320, 768, 1024 e 1920 px. O resultado se aplica ao diagnóstico com os insumos avaliados.

As duas instalações de 1.1.0 usaram arquivos com o mesmo SHA-256, `ecef388a0976dabd922d6925ffe10707ae6c31b624fa861094d931b202594484`. A quinta composição coloca as escolhas antes do diagrama no celular e é a prévia principal.

### Revisão de movimento

O ensaio de 1.1.0 examinava layout e navegação com a preferência de movimento reduzido. Ao repetir com movimento normal, o build arquivado da quinta rodada deu zero posições intermediárias da roda, nenhum Lenis montado e nenhuma fase animada entre escolha e reflexão.

Os mesmos dois chats Sol 6.2 médio revisaram suas próprias páginas. Na revisão 1.2.0, o teste de roda detectou que o Lenis ainda interpolava o gesto com movimento reduzido. A 1.2.1 concentrou a correção no provedor compartilhado. A distribuição 1.2.2 leva os mesmos componentes de movimento para o Claude com o pacote de instalação, exemplos e instruções relativas ao projeto. A abertura aprovada usa o fundo azul da campanha.

| Verificação de movimento e acabamento | Resultado nas duas implementações |
| --- | --- |
| Lenis 1.3.26 e Motion 12.43.0 | Em 1440 × 900 e 390 × 844, a roda percorreu posições intermediárias com o Lenis em movimento normal. As sete ações do ensaio apresentaram saída e entrada, inclusive ao mudar de resposta e ao voltar. Em movimento reduzido, as mesmas ações foram imediatas e a roda passou ao navegador. O gesto de toque rolou nativamente. |
| Navegação e mídia | Os três caminhos abriram suas reflexões. O foco voltou ao controle da etapa anterior. O manifesto reproduziu, pausou ao sair e preservou a posição ao reabrir. As seções do programa entraram ao rolar. |
| Rodapé e escolhas | A junção deu `#0A142E` na abertura, na reflexão e no programa. As três escolhas ficaram livres e visíveis na primeira tela do celular. A marca institucional e a marca-d'água acompanharam a grade de 1280 px e 350 px. |

Os relatórios e capturas estão em `experimentos/3cs/avaliacao/movimento-{4,5}/`. O ensaio da versão anterior está em `movimento-antes/`. As larguras móveis foram emuladas em Chromium.

Os pedidos originais e as configurações dos chats ficam em `experimentos/3cs/avaliacao/execucoes.json`. As capturas e medições ficam em uma pasta por rodada. Os diretórios sob `experimentos/3cs/` são entregas locais.
