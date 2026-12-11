# Acabamento das landing pages

Abra a rota principal do [El Professor](https://elprofessor.michiganidiomas.com.br/) como referência institucional. [Webinar](https://webinar.michiganidiomas.com.br/) e [Calculadora de ROI](https://materiais.michiganidiomas.com.br/calculadora-roi-corporate) mostram como a mesma marca acomoda objetivos diferentes. Compare a página renderizada com as referências em 1440 × 900 e 390 × 844, desde a abertura até a última ação.

## Composição e prioridade

Escolha a ação que move cada etapa. Dê espaço para que o visitante compreenda a promessa e encontre essa ação. Use a tipografia, a escala e a paleta do perfil escolhido. Mantenha a largura de leitura confortável dentro da grade ampla das seções. Um retrato, ornamento ou botão flutuante merece o espaço que contribui para a decisão.

Nos 3 Cs, a primeira ação é comparar Clareza, Confiança e Convencimento. Na primeira tela de 390 × 844, apresente a pergunta e os três rótulos de escolha com peso equivalente, descrições legíveis e alvos de toque desobstruídos. Reorganize a abertura e o diagrama conforme a largura. Quando um controle de contato interfere nessa escolha, coloque o contato na etapa em que faz sentido. Nas trocas de etapa, direcione o foco ao novo título ou ao controle de retorno correspondente. Agrupe a navegação de retorno junto à etapa a que pertence.

## Rodapé e marca

Renderize o próprio `MichiganFooter`. Reserve o slot `brand` para uma marca explicitamente diferente. A marca institucional padrão é um SVG de 145 × 29, sem margem transparente interna. Ela alinha à primeira coluna. A marca-d'água grande fica centralizada na largura total da grade. O rodapé precisa ficar fora de qualquer coluna estreita de texto. Em 1440 px, as referências começam a grade a 80 px e terminam a 80 px. Em 390 px, o El Professor usa 20 px de cada lado. Os links institucionais ficam em torno de 15–16 px. Compare as caixas e a área visível da imagem, inclusive até o fim da página.

Junte a última seção azul e o rodapé dentro de `ClosingSurface`. Aplique `--corporate-section-navy` ao ancestral comum, com o valor do trecho que chega ao rodapé. Pinte a superfície de ponta a ponta e posicione as colunas dentro dela. Confira a junção em cada estado que termina no rodapé. No screenshot, amostre pixels um pouco acima, na linha e logo abaixo, em diversos pontos livres de texto. Uma borda, uma sombra ou um gradiente ainda visível pode criar a faixa mesmo quando os valores computados de fundo coincidem.

## Comparação no navegador

Abra a página construída, com as fontes e as marcas carregadas. Confira a primeira decisão e o caminho até o contato nas duas larguras. Percorra também com teclado e veja onde o foco reaparece após avançar ou voltar. Aprove a composição pelas capturas e confirme o consumo pelo build, pelos imports utilizados na rota e pelos elementos renderizados. Se um módulo inteiro da campanha estiver importado apenas por dados, confira separadamente o componente que o visitante vê.

### Medição com Playwright

No teste do consumidor, carregue o módulo da pasta da skill, abra a rota e espere as fontes. No início do diagnóstico, passe os três botões de resposta em `escolhas`. Nas etapas seguintes, passe a página já no estado desejado. Use `secaoAzul: false` somente quando a cor da seção anterior for intencionalmente diferente, como o marfim da calculadora. O relatório inclui pixels, caixas das duas marcas, controles cobertos e endereços das imagens catalogadas. Confira também se imagens com nomes alterados pelo build vêm da URL de origem correta.

```js
const { conferirAcabamento } = require(caminhoDaSkill + '/scripts/conferir-acabamento.cjs');
const catalogo = require('@michigan/corporate-lps/assets');
const resultado = await conferirAcabamento(page, { catalogo, secaoAzul: true, escolhas });
if (resultado.problemas.length) throw Error(JSON.stringify(resultado));
```

Para uma imagem específica, filtre o catálogo no build por perfil e caminho, como `catalogo.professor.find(m => m.path === '/assets/3cs/giovanni.jpg').url`. O navegador da prévia em localhost consegue requisitar a URL pública em HTTPS. Confira a resposta no navegador de teste. Na navbar e no rodapé, as marcas institucionais já têm URLs padrão.
