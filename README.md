# Landing Page — Higor Trigo Psicologia

Landing page profissional em **Next.js 16 (App Router) + React 19 + TypeScript**, com estética editorial premium (Cormorant Garamond + Manrope via `next/font/google`, CSS global sem Tailwind).

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

### Scripts úteis

- `npm run dev` — ambiente de desenvolvimento.
- `npm run build` — gera o build de produção.
- `npm start` — executa o build de produção.
- `npm run typecheck` — verifica os tipos TypeScript (`tsc --noEmit`).

## Dados profissionais aplicados (reais)

Centralizados em `src/data/site.ts`:

- **Nome / registro:** Higor Trigo · `CRP 04/88432`
- **Formação:** Psicologia pela **UNEC**; formação em **PBE** (Prática Baseada em Evidências) pela **NEPSI MG**
- **Abordagem:** Terapia Cognitivo-Comportamental (**TCC**)
- **Público:** adolescentes e adultos
- **Modalidade:** **somente on-line** (para todo o Brasil; sem presencial)
- **Contato:**
  - WhatsApp `(33) 99919-6381` (`https://wa.me/5533999196381`)
  - Instagram `@higortrigo` (`https://www.instagram.com/higortrigo`)
  - E-mail `psi.higortrigo@gmail.com` (link `mailto:` no rodapé)
- `isPreview` já está `false` (sem faixa de prévia, SEO `index/follow` liberado e JSON-LD `Psychologist` ativo em `src/app/page.tsx`).

## Fotos e direito de imagem

- Os 5 arquivos `.jpeg` originais enviados pelo titular estão na **raiz do repositório**, intactos (commit `9c25db9`).
- **`public/images/higor-retrato.jpg`** é o retrato usado no hero e na seção Sobre: recorte vertical 4:5 (1064×1330) derivado de `5F35000D-2168-4B80-82AB-EBA7FF768EC7_1_105_c.jpeg` (único close individual).
- As fotos de grupo (`0AA4...`, `B3DA...`, `C254...`) e a cena de interiores (`7995...`) **não são exibidas na página** para proteger a imagem e privacidade de terceiros (LGPD). A foto ilustrativa antiga (`public/images/ambiente.jpg`) foi removida.
- Se no futuro entrar outro retrato individual aprovado, salve em `public/images/` e ajuste `portraitImage` em `src/data/site.ts`.

## Cuidados éticos (CFP — Resolução 11/2018 e Código de Ética)

- Nome e CRP visíveis (hero, sobre, CTA final e rodapé).
- Sem promessas de cura/resultado, sensacionalismo, preços promocionais, descontos ou depoimentos de pacientes.
- Textos explicam TCC, PBE e sigilo de forma informativa; para adolescentes, menciona o espaço próprio e as exceções legais de sigilo previstas no Código de Ética.
- Aviso no rodapé com orientações de emergência: SAMU **192**, CAPS/serviço de saúde e CVV **188** (24h, gratuito).
- Contato inicial direcionado ao WhatsApp com mensagem neutra (sem formulário coletando dados sensíveis de saúde).

## Handoff — próximos passos sugeridos para quem continuar

1. **Validar textos propostos com o titular:** o item "principais demandas" (`focus.areas` e `themes`) **não foi informado pelo Higor** — foram propostas redações éticas e neutras para adolescentes e adultos. Pedir validação/ajuste das 6 demandas, do hero e das perguntas do FAQ.
2. **Conferir direção visual em andamento:** `globals.css` recebeu uma nova direção ("editorial ousado", paleta ameixa/lilás/bronze com tokens `--plum`, `--plum-deep`, `--lilac`, `ScrollReveal.tsx` com `data-reveal`, letreiro `.themes-marquee`). `data-reveal` também aparece nos componentes de conteúdo. Revisar contraste, consistência das seções claras restantes e se o retrato deve se repetir no hero e no Sobre (há dados prontos em `about.panel` em `site.ts` caso se prefira um painel tipográfico de credenciais no lugar da segunda foto).
3. **Domínio e deploy (Vercel recomendado):** quando houver domínio, configurar `metadataBase` em `src/app/layout.tsx` (e `url` no JSON-LD de `src/app/page.tsx`), além de Open Graph image (`opengraph-image` na convenção do Next 16).
4. **Antes de publicar:** rodar `npm run typecheck` e `npm run build` e revisar no mobile (`< 640px` e `960px`).

## Estrutura de componentes

```text
src/
├── app/
│   ├── layout.tsx       # Fontes, metadata SEO e configurações globais
│   ├── page.tsx         # Montagem da landing page e JSON-LD
│   └── globals.css      # Tokens visuais, estilos, animações e responsividade
├── components/
│   ├── SiteHeader.tsx   # Cabeçalho fixo e menu mobile acessível
│   ├── Hero.tsx         # Hero escuro, retrato e letreiro de temas
│   ├── About.tsx        # Apresentação, retrato e credenciais
│   ├── FocusAreas.tsx   # Principais demandas atendidas
│   ├── Approach.tsx     # Etapas da terapia e cards de atendimento on-line
│   ├── Faq.tsx          # Perguntas frequentes (<details>)
│   ├── FinalCta.tsx     # Convite final ao contato
│   ├── SiteFooter.tsx   # Rodapé, contatos (WhatsApp, Instagram, e-mail) e aviso ético
│   ├── ScrollReveal.tsx # Revelação ao rolar via IntersectionObserver (respeita reduced-motion)
│   ├── reveal.ts        # Helper revealDelay para animações escalonadas
│   └── Icons.tsx        # Ícones SVG locais
└── data/
    └── site.ts          # Conteúdo central da página e função getWhatsAppUrl
```
