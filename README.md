# Landing Page — Higor Trigo Psicologia

Landing page profissional em **Next.js (App Router) + React + TypeScript**, com direção visual editorial e premium (tons de oliva, areia e bronze; tipografia serifada Cormorant Garamond + sans Manrope).

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

### Scripts úteis

- `npm run dev` — ambiente de desenvolvimento.
- `npm run build` — gera o build estático de produção.
- `npm start` — executa o build de produção.
- `npm run typecheck` — verifica os tipos TypeScript.

## Onde editar os dados do psicólogo

Quase todo o conteúdo está centralizado em:

```text
src/data/site.ts
```

Nesse arquivo você ajusta:

1. **Dados profissionais:** `name`, `crp`, `role`, `therapyApproach`, `audience`, `attendanceMode`.
2. **Contato:** `whatsappNumber` (com `55` + DDD + número, apenas dígitos), `whatsappDisplay`, `whatsappMessage`, `instagramHandle`, `instagramUrl`, `email`.
3. **Localização:** `city`, `locationLabel`, `address`.
4. **Textos da página:** seções `hero`, `about`, `focus`, `approach`, `faq` e `cta`.
5. **Modo demonstração:** quando substituir todos os dados reais, mude:
   ```ts
   isPreview: false
   ```
   Isso remove o aviso superior de prévia, libera `index/follow` nos metadados e ativa o JSON-LD (`Psychologist`) para SEO local.

## Fotos

- A imagem de ambiente atual (`public/images/ambiente.jpg`) é **ilustrativa**.
- O espaço de retrato mostra um placeholder elegante até a foto real chegar.
- Quando tiver a foto, salve em `public/images/retrato.jpg` e configure no `site.ts`:
  ```ts
  portraitImage: "/images/retrato.jpg",
  showPhotoPlaceholder: false,
  ```

## Cuidados éticos já incorporados (CFP)

- CRP visível no topo, hero, seção sobre, CTA e rodapé.
- Ausência de promessas de cura/resultado, sensacionalismo, preços promocionais e depoimentos de pacientes.
- Texto explícito de confidencialidade e referência ao Código de Ética Profissional do Psicólogo.
- Aviso no rodapé orientando CVV (**188**) para apoio emocional e SAMU (**192**)/CAPS/serviço de saúde em emergências.
- Sem formulário pedindo informações sensíveis de saúde: o contato inicial é direcionado ao WhatsApp com mensagem neutra.

## Estrutura de componentes

```text
src/
├── app/
│   ├── layout.tsx       # Fontes, metadata e configurações globais
│   ├── page.tsx         # Montagem da landing page e JSON-LD
│   └── globals.css      # Tokens visuais, estilos e responsividade
├── components/
│   ├── SiteHeader.tsx   # Cabeçalho fixo e menu mobile acessível
│   ├── Hero.tsx         # Abertura editorial e faixa de temas
│   ├── About.tsx        # Apresentação profissional e foto
│   ├── FocusAreas.tsx   # Principais demandas atendidas
│   ├── Approach.tsx     # Etapas da terapia e modalidades
│   ├── Faq.tsx          # Perguntas frequentes (acessível com <details>)
│   ├── FinalCta.tsx     # Convite final ao contato
│   ├── SiteFooter.tsx   # Rodapé, contatos e aviso ético
│   └── Icons.tsx        # Ícones SVG locais
└── data/
    └── site.ts          # Conteúdo editável da página
```
