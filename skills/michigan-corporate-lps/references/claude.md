# Usar no Claude

## Primeira execução

Parta dos arquivos da aplicação abertos no Claude Code ou disponibilizados na conversa do Claude. Localize a pasta desta skill a partir de `SKILL.md`. O pacote de componentes que acompanha o ZIP fica em `assets/michigan-corporate-lps-1.2.2.tgz`. Na distribuição pelo GitHub, a mesma biblioteca está na tag `v1.2.2`. As referências de detalhe ficam em `references/`; consulte acabamento ao compor uma página e movimento ao integrar rolagem ou etapas.

Em um projeto npm, com o pacote já copiado para a pasta `vendor/` do consumidor, execute na raiz do projeto:

```sh
npm install ./vendor/michigan-corporate-lps-1.2.2.tgz
npx corporate-lps info navbar
npx corporate-lps info smooth-scroll
```

Para um projeto que usa outro gerenciador, use o do lockfile existente. Confirme os perfis do CSS e as dependências a partir da saída de `info`. As imagens catalogadas usam as URLs públicas no Blob. Os scripts de revisão em `scripts/` recebem uma página Playwright criada no projeto consumidor.

## Exemplo para o time

Pedido de criação. “Refaça a abertura e o rodapé desta landing page Michigan Corporate com os componentes do El Professor. Preserve os textos e a ação de contato.”

Examine a rota e o layout, consulte o catálogo e importe a navbar e o rodapé da biblioteca. Coloque a última seção azul e o rodapé dentro de `ClosingSurface`. Use a composição de hero da campanha fornecida. Deixe o título, a ação e o diagrama legíveis no celular. Entregue a rota, os imports e o que o build e o navegador confirmaram.

Pedido de revisão. “No diagnóstico dos 3 Cs, a troca de resposta está seca e o rodapé parece dividido.” Verifique a montagem do Lenis e a saída e entrada dos painéis com Motion. Compare o azul de ambos os lados da junção e o alinhamento das marcas. Quando o ambiente disponível só permitir ler arquivos, identifique essa revisão como estática e deixe os comandos de verificação vinculados à rota. Uma conclusão visual depende da página renderizada.
