# Padrões das landing pages Michigan Corporate

A rota principal do El Professor é a referência aprovada para a identidade e para a transição ao rodapé. Webinar e ROI compartilham outra implementação da barra, dos botões e de blocos de campanha. O 3Cs contribui com um diagnóstico interativo e tem uma identidade tipográfica própria. A versão 1.0.0 preserva essas diferenças ao escolher o perfil de cada rota.

## Fontes e cobertura

| Perfil | Rotas estudadas | Módulos no inventário | Imports específicos disponíveis | Módulos fornecidos pela aplicação |
| --- | --- | ---: | ---: | ---: |
| El Professor | `/`, `/bonus`, `/3Cs` | 82 | 27 | 21 |
| Webinar Idiomas com ROI | `/` | 43 | 23 | 8 |
| Calculadora de ROI | `/calculadora-roi-corporate` | 58 | 25 | 9 |

Os 183 registros incluem componentes, módulos auxiliares, workers, arquivos de dados e fragmentos HTML. Um registro pode ser dependência de várias seções. Há oito entradas compartilhadas além dos 75 imports específicos. Os demais blocos que aparecem como `composição` são montados a partir dos arquivos da biblioteca e de dependências da aplicação. `usedOnRoute` distingue uso na referência de disponibilidade no acervo. Os arquivos divididos registram o arquivo maior de onde vieram.

Os registros têm assinatura da fonte original, dependências locais, pacotes e exportações. O campo `hash` atesta a cópia redistribuída após a adaptação de caminhos. O inventário também registra as folhas de estilo na ordem de carregamento. Os oito módulos do webinar e três da calculadora marcados como `working-tree` refletem o estado local escolhido para a exportação. Isso inclui o estado de inscrições encerradas do webinar. [Inventário completo](../catalog.json)

## O que as páginas compartilham

| Família | Observação nas referências | Escolha para a próxima página |
| --- | --- | --- |
| Navegação | Webinar e ROI usam a barra executiva flutuante. O El Professor compõe a marca, os links internos, um menu para tela pequena e a implementação de navbar de sua campanha. | Use `Navbar` para a barra compartilhada. Para repetir exatamente o cabeçalho do El Professor, consulte `professor/executive-navbar` e forneça as dependências indicadas. |
| Chamadas para ação | Webinar e ROI compartilham o CTA em camadas com seta. El Professor tem um primário dourado Kokonut e um secundário ScrollX. | Use `Action` para o CTA compartilhado ou o import da variante catalogada. Passe o rótulo e a ação pela API. Preserve hover, foco, contraste e movimento reduzido. |
| Divisórias | O webinar separa marcos da agenda, células da grade e blocos com linhas finas cujas pontas desaparecem. O El Professor também usa linhas associadas a títulos e parcerias. | Use `Divider` para a linha avulsa. As divisórias estruturais de agenda e grade já pertencem aos respectivos componentes. |
| Prova social | O webinar organiza clientes em grade e depoimentos em galeria. El Professor diferencia as marcas do parceiro, seus clientes e a autoridade do porta-voz. | Use `ClientLogos` para uma grade de clientes, as peças `professor/partner-client-logos` e `professor/el-professor-client-logos` para os blocos correspondentes, e `VideoTestimonials` para prova em vídeo. |
| Seção final e rodapé | No El Professor, contato e rodapé recebem o mesmo azul. No webinar publicado, os dois fundos já resolviam para `#0A142E`, mas o grão terminava abruptamente no último pixel de inscrição. | Use `ClosingSurface` com a última seção azul e o rodapé. Aplique o token uma vez ao contêiner e faça o grão desaparecer antes da junção. |
| Hierarquia e tipografia | Na rota principal do professor, Source Sans 3 acompanha Newsreader. O webinar usa Inter e variações de Barlow na hierarquia. A calculadora reutiliza essa família de campanha. No 3Cs, o par é Inter e Lora. | Carregue o perfil completo da página. Respeite pesos, métricas, quebras e as folhas de fonte de cada referência. |

### Rolagem, foco e largura da barra

No topo, a barra fica visível em largura cheia. Ao passar de 100 px de rolagem, o corpo entra no estado compacto. Com mais de 12 px percorridos na mesma direção, descer esconde a barra e subir volta a exibi-la. Focar um link da barra com o teclado também a revela. No desktop, o corpo recolhe aproximadamente 6% de cada lado. Até 800 px, conserva sua largura. O controle original usa Motion, arredonda o deslocamento conforme a densidade de pixels e atende à preferência por movimento reduzido. [Comportamento de rolagem](../src/mount-navbar.js)

Na validação em navegador, o corpo passou de 1280 para 1126 px em uma janela de 1440 px. Em uma janela de 390 px, permaneceu em 366 px nos dois estados. A seção de inscrição e o rodapé exportados se tocaram com espaço de 0 px, ambos sobre `rgb(10, 20, 46)`. [Folha compartilhada](../src/styles.css) · [Tratamento do webinar](../registry/webinar/closing-surface.css)

### Lenis e movimento entre etapas

O layout do El Professor, o runtime do webinar e o provedor React da calculadora inicializam Lenis 1.3.26. Para páginas React independentes, a entrada compartilhada `smooth-scroll` aponta para o próprio provedor da calculadora. Na navegação de um diagnóstico, `stage-transition` aplica presença de saída e entrada com Motion 12.43.0. Reutiliza a curva do modal de depoimentos e os tempos de saída e entrada dos painéis do webinar. `section-reveal` consome o componente de revelação do El Professor para conteúdo abaixo da dobra. [Consumo e validação](../skills/michigan-corporate-lps/references/movimento.md)

### Botões, separadores e estados

O CTA dourado mantém as superfícies separadas de fundo, acento e brilho, a seta e o rótulo. O destino por URL gera um link. Uma ação da interface gera um botão com `type` definido. O estado encerrado do webinar tem mensagem própria no cabeçalho e na seção de inscrição. Na calculadora, o seletor de precificação e o controle de modalidade têm comportamento e estado próprios. Preserve o componente correspondente ao significado da ação. [CTA compartilhado](../src/action.jsx) · [Controles da calculadora](../registry/roi/components) · [Estado encerrado](../registry/webinar/components/Registration.jsx)

O separador avulso tem 1 px, transparência nas pontas e uma transição limitada a 36 px na horizontal ou 16 px na vertical. A grade do webinar calcula as linhas conforme o número de marcas, com seis colunas no desktop e três no celular. Os itens preservam o nome acessível, a proporção da imagem e o carregamento adiado. [Separador](../src/divider.jsx) · [Grade de clientes](../src/client-logos.jsx)

### Depoimentos e identidade das campanhas

A apresentação em vídeo tem três peças com responsabilidades distintas. A seção recebe os dados e controla a seleção. A galeria original animada com GSAP abre o item. O modal controla o vídeo, o fechamento, o foco e os estados de carregamento e erro. Ao reutilizar a seção, forneça a implementação original da galeria e sua folha de estilo. Use as mídias associadas ao depoimento e à campanha correspondente. [Seção](../src/testimonials.jsx) · [Modal](../src/testimonial-modal.jsx) · [Mídias](../assets/catalog.json)

No El Professor, `Authority`, `Planning`, retrato, barra de leitura, menu móvel e efeitos de entrada têm arquivos próprios. Seções como contato, parceria e competências também podem ser materializadas individualmente. Na composição dos 3 Cs, use a entrada `professor/three-cs-diagram` para o diagrama e os dados das três opções, mantendo a página livre para definir a hierarquia de cada etapa. A réplica histórica integral continua disponível como documento HTML com IDs, CSS e eventos. [Diagrama](../src/three-cs-diagram.jsx) · [Diagnóstico de origem](../registry/professor/static) · [Benchmark de composição](benchmark-3cs.md)

No webinar, agenda, marcadores da linha do tempo, audiência, palestrante, evidências, FAQ, calendário e fechamento têm entradas próprias. Na calculadora, slider e entrada numérica compartilham normalização de limites. O valor apresentado usa NumberFlow, e as barras empilhadas, escalas e tooltips reutilizam as peças Bklit/Visx. O simulador completo preserva o cálculo e a composição de resultados da referência. [Peças do webinar](../registry/webinar/components) · [Peças de ROI](../registry/roi/components) · [Regras do simulador](../registry/roi/lib)

## Stacks e material de terceiros

| Perfil | Renderização | CSS e interação |
| --- | --- | --- |
| El Professor | React 19.2.6, Vinext 1.0.0-beta.5 e Vite 8.0.13 | Tailwind e PostCSS 4.2.1, shadcn e componentes específicos. 3Cs usa HTML, CSS e JavaScript nativos. |
| Webinar | React 19.3.0 e Next.js 16.4.4 | CSS da campanha, Motion 12.43.0, Lenis 1.3.26 e GSAP 3.15.0 nas peças que o utilizam. |
| Calculadora | React 19.3.0 e Next.js 16.4.0 | CSS da campanha, Tailwind e PostCSS 4.3.3, NumberFlow 0.6.2 e Visx 4.0.0 para as peças de dados. |

Na versão 1.0.0, 38 módulos exigem fornecimento pela aplicação. Esse total inclui a configuração de formulário da campanha e componentes de terceiros com limites de redistribuição ou procedência pendente de confirmação. O campo `appProvided` de cada peça identifica o arquivo, o fornecedor e, quando aplicável, a folha de estilo. Implementações autorizadas para distribuição, como o CTA Kokonut, o modal SmoothUI, o globo Magic UI e as peças Bklit, acompanham o pacote e seus avisos. [Inventário](../catalog.json) · [Licenças distribuídas](../licenses) · [React Bits](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md) · [ScrollX UI](https://github.com/Adityakishore0/ScrollX-UI/blob/main/LICENSE.md) · [Aceternity UI](https://ui.aceternity.com/licence)

No 3Cs, o rodapé deixa transparecer o fundo contínuo do documento, preservando o azul próprio dessa experiência. Na calculadora, a arte do convite ao webinar pode ser a última seção azul. Nesse caso, o tratamento publicado mantém o tom até o rodapé e dissolve a arte de fundo na junção. [3Cs](../registry/professor/static/3cs/style.css) · [Fechamento da calculadora](../registry/roi/closing-surface.css)

## Mídia e evolução

O catálogo contém 244 imagens copiadas para o Blob do Smart Management, 40 arquivos de fontes referenciados nas origens públicas e 12 URLs já existentes de mídia em Blob. As imagens copiadas usam um prefixo versionado e foram conferidas por SHA-256 na origem e no destino. O perfil e o nome original permitem distinguir logos, fotos e artes específicas de campanha. [Catálogo de assets](../assets/catalog.json)

Ao adicionar um projeto, identifique primeiro a rota que o time aprovou, trace seus imports e compare as peças candidatas com este catálogo. Variações de marca, rótulo ou dados podem virar propriedades. Uma mudança de interação ou hierarquia merece uma variante com referência visual, dependências e versão. A inclusão termina com o import real em uma rota de teste, revisão desktop e mobile e uma nova tag para os consumidores.
