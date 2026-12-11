---
name: michigan-corporate-lps
description: Monte e revise landing pages da Michigan Corporate usando os componentes e assets publicados das campanhas El Professor, Webinar Idiomas com ROI e Calculadora de ROI. Use para pedidos de navbar, CTA, prova social, rodapé, composição de seções ou alinhamento visual dessas landing pages.
---

# Landing pages Michigan Corporate

Use o pacote `@michigan/corporate-lps` da conta `paulocesarcustodio`. A rota principal do El Professor é a referência de identidade aprovada. O kit do Dashboard Corporate atende às interfaces internas. Esta skill atende às páginas de campanha.

## Iniciar pela referência

1. Identifique a rota, o objetivo da página e o perfil de design. Leia o lockfile e os layouts do aplicativo. Se a pessoa não especificou o projeto de referência, use o El Professor para a identidade institucional e o perfil mais próximo para o bloco funcional.
2. Use a versão já fixada no aplicativo. Para uma primeira instalação, use `npm install github:paulocesarcustodio/michigan-corporate-lps#v1.0.0` ou o equivalente do gerenciador presente. Consulte o inventário com o binário instalado, `npx corporate-lps list` e `npx corporate-lps info <peça>`. Consulte também `docs/padroes.md` e `assets/catalog.json` do pacote.
3. Mapeie cada trecho solicitado para uma peça existente. Comece pelos oito imports compartilhados de navbar, rodapé, CTA, separador, superfície final, grade de clientes, depoimentos e modal. Procure os elementos de campanha nos perfis `professor/`, `webinar/` e `roi/`. Preserve a variante escolhida, dependências, versões e ordem do CSS.

## Consumir e compor

- Quando `info` trouxer `import`, use exatamente o módulo, o símbolo e a folha de estilo indicados. Passe conteúdo, marcas e estados pela API do componente. Mantenha o layout da página responsável pelo posicionamento das seções. Ao usar um perfil e o núcleo compartilhado, carregue a folha do perfil e depois `@michigan/corporate-lps/styles.css`.
- Quando trouxer `compose`, materialize o original com `npx corporate-lps compose <peça>`, importe o arquivo gerado e preserve o recibo. Se houver `appProvided`, localize a implementação original autorizada no aplicativo e configure seus caminhos em `bindings` e `bindingStyles` no `corporate-lps.config.json`. Se a peça ou os direitos necessários estiverem ausentes, identifique o vínculo específico que falta. Uma reprodução visual à mão não atende ao pedido de reutilização.
- Para uma peça nova, confira o catálogo inteiro antes de criá-la. Se for uma diferença apenas de rótulo, dados, imagem ou destino, use propriedades. Se houver uma lacuna de design, registre a variante necessária para inclusão na biblioteca central e identifique em qual referência ela se baseia.
- Escolha a imagem pelo projeto e pela função no catálogo, use sua `url` e preserve texto alternativo, proporção e dimensões. Use a mídia verdadeira para marcas, retratos e depoimentos. Uma credencial de Blob é necessária apenas no fluxo de publicação de novos arquivos. A página consome as URLs públicas.

## Revisar a página com o Codex

Faça a revisão de design no próprio Codex, com um único provedor de modelos. Antes de montar a página, identifique a rota de referência, os componentes e as mídias correspondentes. Sobre a página já renderizada, faça três leituras curtas.

- **Identidade visual.** Compare hierarquia, tipografia, CTA, marcas e transição ao rodapé com a referência escolhida.
- **Experiência e acessibilidade.** Percorra a ação principal no celular e com teclado. Confira os estados da navbar, os rótulos, o foco e o movimento reduzido.
- **Implementação.** Siga os imports da rota até a biblioteca. Confira estilos, dependências e lockfile pelo perfil e verifique se cada peça está realmente em uso.

Para cada divergência, indique onde ocorre, qual referência foi comparada e qual ajuste no consumo resolve o problema. Confira a correção na rota antes da entrega.

1. Declare em `pages` do `corporate-lps.config.json` a rota, seu layout e os IDs das peças esperadas. Rode `npx corporate-lps check` e o build da aplicação. Corrija imports, versões, CSS e vinculações que divergirem. Verifique que a peça importada participa da renderização.
2. Confira a página em desktop e celular. Na navbar, teste topo, descida, retorno ao subir, foco por teclado e movimento reduzido. Verifique CTA, alvo de toque, linhas da grade e leitura de títulos. Em depoimentos, abra e feche um vídeo e confira o retorno do foco.
3. Na última seção azul, use `ClosingSurface` envolvendo a seção e `MichiganFooter`. Ambos recebem o mesmo `--corporate-section-navy`, por padrão `#0A142E`. A textura deve se dissolver antes do encontro. Confira a junção no navegador em ambas as larguras e procure qualquer faixa de outra cor, borda ou espaço.
4. Na entrega, indique a versão usada, os imports reais, os testes realizados e qualquer vínculo ainda pendente. Uma captura de tela confirma a aparência. O import, o inventário e o lockfile comprovam qual implementação está em uso.

Consulte a documentação da versão instalada. [Biblioteca v1.0.0](https://github.com/paulocesarcustodio/michigan-corporate-lps/tree/v1.0.0) · [Estudo dos padrões](https://github.com/paulocesarcustodio/michigan-corporate-lps/blob/v1.0.0/docs/padroes.md) · [Catálogo de mídia](https://github.com/paulocesarcustodio/michigan-corporate-lps/blob/v1.0.0/assets/catalog.json)
