---
name: michigan-corporate-lps
description: Monta e revisa landing pages Michigan Corporate com os componentes e assets reais das campanhas El Professor, Webinar e Calculadora de ROI. Use ao criar ou refazer essas páginas, o diagnóstico dos 3 Cs, a navbar, o CTA, a prova social, as transições Motion, a rolagem Lenis ou a junção azul do rodapé.
---

# Landing pages Michigan Corporate

Use o pacote `@michigan/corporate-lps` da conta `paulocesarcustodio`. A rota principal do El Professor é a referência de identidade aprovada. O kit do Dashboard Corporate atende às interfaces internas. Esta skill atende às páginas de campanha.

## Iniciar pela referência

1. Identifique a rota, o objetivo da página e o perfil de design. Leia o lockfile e os layouts do aplicativo. Se a pessoa não especificou o projeto de referência, use o El Professor para a identidade institucional e o perfil mais próximo para o bloco funcional.
2. Use a versão já fixada no aplicativo ou a cópia indicada para um teste local. Em uma primeira instalação, fixe no lockfile uma versão da biblioteca que contenha as peças necessárias. Consulte o inventário com o binário instalado, `npx corporate-lps list` e `npx corporate-lps info <peça>`, além de `docs/padroes.md` e `assets/catalog.json` do pacote.
   A distribuição para o time traz `assets/michigan-corporate-lps-1.2.2.tgz` dentro da pasta da skill. Copie o arquivo para o projeto consumidor, instale pelo caminho relativo e versione esse arquivo junto com o lockfile quando usar uma dependência `file:`. Outra forma de obter a mesma versão é a tag `v1.2.2` do repositório. Consulte o [exemplo de uso no Claude](references/claude.md) para uma primeira página ou revisão.
3. Mapeie cada trecho solicitado para uma peça existente. Confira no núcleo compartilhado a navbar, o rodapé, os CTAs, separadores, superfícies finais, clientes, depoimentos e os controladores de rolagem, transição e entrada de seções. Procure os elementos de campanha nos perfis `professor/`, `webinar/` e `roi/`. Preserve a variante escolhida, dependências, versões e ordem do CSS.

Quando o pedido for **refazer** uma página, use a entrega anterior como fonte de conteúdo, estados e destinos. Implemente uma rota com a composição visual da campanha aprovada e entregue a URL do build novo. Uma reprodução fiel do HTML integral só corresponde a um pedido de cópia. Consulte os [critérios de acabamento](references/acabamento.md) para montar e comparar a nova rota.

## Consumir e compor

- Quando `info` trouxer `import`, use exatamente o módulo, o símbolo e a folha de estilo indicados. Passe conteúdo, marcas e estados pela API do componente. Mantenha o layout da página responsável pelo posicionamento das seções. Ao usar um perfil e o núcleo compartilhado, carregue a folha do perfil e depois `@michigan/corporate-lps/styles.css`.
- Quando trouxer `compose`, materialize o original com `npx corporate-lps compose <peça>`, importe o arquivo gerado e preserve o recibo. Se houver `appProvided`, localize a implementação original autorizada no aplicativo e configure seus caminhos em `bindings` e `bindingStyles` no `corporate-lps.config.json`. Se a peça ou os direitos necessários estiverem ausentes, identifique o vínculo específico que falta. Uma reprodução visual à mão não atende ao pedido de reutilização.
- Para uma peça nova, confira o catálogo inteiro antes de criá-la. Se for uma diferença apenas de rótulo, dados, imagem ou destino, use propriedades. Se houver uma lacuna de design, registre a variante necessária para inclusão na biblioteca central e identifique em qual referência ela se baseia.
- Nas marcas, fotos, ícones institucionais e capas de vídeo, use o campo `url` de `@michigan/corporate-lps/assets` tanto na prévia em localhost quanto no site publicado. Conserve os padrões de mídia dos componentes compartilhados. A origem React pode trazer só as URLs selecionadas para a campanha. Uma prévia offline com cópias locais corresponde a um pedido explícito de uso sem rede.
- Para os 3 Cs, a entrada `professor/three-cs-diagram` fornece `ThreeCsDiagram` e `threeCsChoices`. Monte as três respostas e as reflexões com esses dados. Passe o índice selecionado em `selected`, o destaque opcional em `highlighted` e a ação em `onChoose`. Sem ação, o diagrama funciona como ilustração. O documento `professor/static/3Cs` preserva a página histórica para quem pede a réplica integral.

## Revisar a página

Faça a revisão no próprio assistente em que o time abriu o projeto. Identifique a rota de referência, os componentes e as mídias correspondentes. Sobre a página já renderizada, faça três leituras curtas.

- **Identidade visual.** Compare hierarquia, tipografia, CTA, marcas e transição ao rodapé com a referência escolhida.
- **Experiência e acessibilidade.** Percorra a ação principal com movimento normal, no celular e com teclado. Repita com movimento reduzido. Confira a suavização da roda, as transições entre estados, a navbar e o foco.
- **Implementação.** Siga os imports da rota até a biblioteca. Confira estilos, dependências e lockfile pelo perfil e verifique se cada peça está realmente em uso.

Para cada divergência, indique onde ocorre, qual referência foi comparada e qual ajuste no consumo resolve o problema. Confira a correção na rota antes da entrega.

1. Declare em `pages` do `corporate-lps.config.json` a rota, seu layout e os IDs das peças esperadas. Rode `npx corporate-lps check` e o build da aplicação. Corrija imports, versões, CSS e vinculações que divergirem. Verifique que a peça importada participa da renderização.
2. Monte o Lenis no layout da campanha. Nas rotas React sem controlador existente, use `smooth-scroll`, que consome o `ReactLenis` da calculadora. Para fluxos com etapas, monte `stage-transition` em torno do conteúdo que muda e use `section-reveal` nos grupos que entram pela rolagem. Siga os [padrões de movimento](references/movimento.md) e verifique quadros reais no navegador.
   Confira também a navbar ao descer e subir, o teclado, os alvos de toque e as linhas da grade. Em depoimentos, abra e feche um vídeo e confira o retorno do foco.
3. Na última seção azul, use `ClosingSurface` envolvendo a seção e `MichiganFooter`. Ambos recebem o mesmo `--corporate-section-navy`, por padrão `#0A142E`. A textura deve se dissolver antes do encontro. Confira a junção no navegador em ambas as larguras e procure qualquer faixa de outra cor, borda ou espaço.
4. Na entrega, indique a rota nova, a versão usada, os imports reais, os testes e as divergências visíveis. Compare as capturas nas mesmas larguras. No teste com Playwright, use [conferir-acabamento.cjs](scripts/conferir-acabamento.cjs) em cada estado, seguindo o [exemplo](references/acabamento.md#medição-com-playwright). Corrija as divergências observadas e repita sobre o build final.

Consulte a documentação da versão instalada. [Biblioteca](https://github.com/paulocesarcustodio/michigan-corporate-lps) · [Estudo dos padrões](https://github.com/paulocesarcustodio/michigan-corporate-lps/blob/main/docs/padroes.md) · [Catálogo de mídia](https://github.com/paulocesarcustodio/michigan-corporate-lps/blob/main/assets/catalog.json)
