# Michigan Corporate · Landing pages

Biblioteca compartilhada das páginas El Professor, Webinar Idiomas com ROI e Calculadora de ROI. O pacote entrega componentes React, as folhas de estilo que os acompanham, o catálogo de imagens e uma skill para orientar quem trabalha nas páginas.

## Usar em um projeto

Baixe o ZIP da skill na release para enviar ao time. No Claude, abra **Plugins → Add → Upload plugin** e selecione o ZIP. Na interface com **Customize → Skills**, escolha **Create skill → Upload a skill**. No Claude Code, extraia a pasta `michigan-corporate-lps/` em `.claude/skills/` do projeto ou em `~/.claude/skills/` para uso pessoal. [ZIP da skill para Claude](https://github.com/paulocesarcustodio/michigan-corporate-lps/releases/download/v1.2.2/michigan-corporate-lps-claude.zip) · [Guia do Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude) · [Claude Code](https://code.claude.com/docs/en/skills)

O ZIP inclui a biblioteca em `assets/`. Também é possível instalá-la pela tag abaixo. Fixe a versão no lockfile do aplicativo. Os três projetos de referência usam React 19. O comando `info` mostra as versões exatas do perfil e as dependências de cada peça.

Para reexportar a skill a partir desta revisão, rode `npm run build`, `npm pack` e `python3 scripts/export-skill.py michigan-corporate-lps-1.2.2.tgz michigan-corporate-lps-claude.zip`.

```sh
npm install github:paulocesarcustodio/michigan-corporate-lps#v1.2.2
npx corporate-lps list
npx corporate-lps info navbar
npx corporate-lps info webinar/Agenda
```

No layout da rota, carregue o CSS compartilhado. Se usar peças de campanha, carregue primeiro a folha do perfil correspondente. As folhas de perfil contêm seletores globais da página original. Use um perfil por entrada de estilos. El Professor e ROI usam o plugin PostCSS do Tailwind nas versões indicadas por `info`.

```jsx
// app/layout.jsx de uma landing page baseada no webinar
import '@michigan/corporate-lps/webinar.css';
import '@michigan/corporate-lps/styles.css';

export default function Layout({ children }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
```

```jsx
// app/page.jsx
import { Navbar } from '@michigan/corporate-lps/navbar';
import { Action } from '@michigan/corporate-lps/action';
import { ClosingSurface } from '@michigan/corporate-lps/ending';
import { MichiganFooter } from '@michigan/corporate-lps/footer';
import Agenda from '@michigan/corporate-lps/webinar/Agenda';

export default function Page() {
  return (
    <>
      <Navbar action={<Action href="#contato">Fale com o time</Action>} />
      <main id="topo"><Agenda /></main>
      <ClosingSurface>
        <section id="contato"><h2>Fale com o time Corporate</h2></section>
        <MichiganFooter />
      </ClosingSurface>
    </>
  );
}
```

O fundo da última seção azul e o do rodapé vêm de `--corporate-section-navy`, com padrão `#0A142E`. Se uma campanha aprovada usar outro azul nessa seção, defina o token no contêiner que engloba os dois. A textura da seção deve chegar transparente à junção.

## Escolher a peça

| Import compartilhado | O que o aplicativo fornece |
| --- | --- |
| `navbar` → `Navbar` | Marca, conteúdo de navegação, ação e destino do link inicial quando necessário. A barra controla rolagem, compactação e foco. |
| `action` → `Action` | Rótulo e destino, ou `type` e manipulador de evento. Inclui as camadas e a seta do CTA dourado. |
| `divider` → `Divider` | `orientation="horizontal"` ou `"vertical"` e `tone="dark"` ou `"light"`, conforme a superfície. |
| `client-logos` → `ClientLogos` | `items` com `name`, `src`, `width` e `height`. Título e descrição acessível da lista são configuráveis. |
| `testimonials` → `VideoTestimonials` | Depoimentos e a galeria original da aplicação na prop `gallery`. A seção integra a galeria ao modal. |
| `testimonial-modal` → exportação padrão | Item selecionado e `onClose`. Usa o player original adaptado de SmoothUI. |
| `ending` → `ClosingSurface` | Última seção azul e rodapé como irmãos dentro do componente. |
| `footer` → `MichiganFooter` | Marca institucional por padrão. `partnerGroups`, `brand`, `contactHref` e `iconBase` permitem os dados da campanha. |

Os imports de campanha incluem peças menores, como `professor/parts/ReadingProgress`, `webinar/AgendaTimeline` e `roi/CalculatorSlider`. `info` informa nome exportado, caminho de importação ou composição, versões e vínculos externos. Algumas peças de campanha conservam o conteúdo editorial da referência. Para um texto novo, escolha a peça de menor granularidade que atenda ao layout. [Estudo das páginas e componentes](docs/padroes.md)

### Usar composições com dependências da aplicação

Quando `info` retornar `compose`, execute `npx corporate-lps compose <peça>` no aplicativo. O comando materializa os arquivos da versão sob `corporate-lps/`, preserva suas dependências e grava um recibo. Importe o arquivo indicado na saída. Uma nova execução reaproveita arquivos idênticos e indica alterações locais antes da escrita.

Quando houver `appProvided`, a implementação original precisa estar presente no projeto consumidor. Configure o caminho do arquivo que o time obteve do fornecedor. Para os módulos que pedem `bindingStyles`, indique também a cópia da folha original identificada por `styles` na saída de `info`. O comando confere as assinaturas do código e dessa folha. Uma atualização do fornecedor entra primeiro na biblioteca, com a nova assinatura e a revisão visual. A integração de formulário recebe a configuração própria da campanha.

```json
{
  "bindings": {
    "webinar/components/reactbits/TestimonialAccordion.jsx": "components/reactbits/TestimonialAccordion.jsx"
  },
  "bindingStyles": {
    "webinar/components/reactbits/TestimonialAccordion.jsx": "styles/testimonials.css"
  }
}
```

Para recompor o diagnóstico dos 3 Cs, importe `ThreeCsDiagram` e `threeCsChoices` de `@michigan/corporate-lps/professor/three-cs-diagram`. A entrada fornece o diagrama selecionável e os textos originais das três escolhas. A página consumidora posiciona as escolhas e usa o cabeçalho, as ações e o rodapé da biblioteca. Para uma cópia histórica integral, `npx corporate-lps compose professor/static/3Cs` materializa o documento HTML com o fluxo e as URLs de mídia. [Fontes do 3Cs](registry/professor/static) · [Benchmark de composição](docs/benchmark-3cs.md)

## Conferir a rota no CI

Declare as peças esperadas por rota em `corporate-lps.config.json`. Os campos `bindings`, `bindingStyles` e `pages` podem coexistir no mesmo arquivo.

```json
{
  "pages": [{
    "entries": ["app/page.jsx", "app/layout.jsx"],
    "items": ["navbar", "action", "webinar/Agenda", "ending", "footer"]
  }]
}
```

```sh
npx corporate-lps check
npm run build
```

Para examinar uma peça isolada, use `npx corporate-lps verify navbar app/page.jsx app/layout.jsx`. A verificação percorre imports da rota e do layout, confere versões e CSS e sinaliza implementações materializadas que divergem da referência. A revisão em navegador cobre o que a verificação estática não mede, como textura, movimento e encaixe entre seções.

## Skill e mídias

A skill orienta a escolha do componente, a conferência da stack e a revisão visual. Para disponibilizá-la a todo o time, mantenha a pasta da skill em `.agents/skills/michigan-corporate-lps/` do projeto consumidor. Para uso pessoal, copie-a para `~/.codex/skills/michigan-corporate-lps/`. [Skill para Codex](skills/michigan-corporate-lps/SKILL.md)

Procure pelo projeto e pelo nome do arquivo no catálogo de assets. Use o campo `url` no componente. `sourceUrl` identifica a referência e `sha256` permite conferir as imagens copiadas. As fontes usam a origem pública das campanhas. Os vídeos e capas previamente hospedados estão em `existingBlob`. [Catálogo de assets](assets/catalog.json)

O catálogo técnico registra o projeto, a rota de origem, as dependências, a versão e a assinatura de cada módulo. `snapshot: working-tree` identifica arquivos exportados da cópia local que já divergiam do commit indicado. As licenças e créditos dos fornecedores acompanham as implementações redistribuídas. [Catálogo técnico](catalog.json) · [Avisos de terceiros](licenses)
