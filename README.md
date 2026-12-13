# Juliani Soares Advocacia

Site institucional de alto padrão para a **Juliani Soares Advocacia** — escritório especializado em Direito Imobiliário, Regularização de Imóveis, Usucapião, Tributos Imobiliários, Planejamento Patrimonial, Inventário e Direito de Família em **Porto Belo/SC e Litoral Catarinense**.

## Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **Framer Motion** + **Lucide React**

## Estrutura do Projeto

- `src/data/siteContent.ts` — Ponto único de configuração para dados do escritório (OAB/SC, telefone, WhatsApp, e-mail, endereço, horários, áreas de atuação, pareceres jurídicos, avaliações e FAQ).
- `src/components/` — Componentes modulares da identidade visual:
  - `Header.tsx` e `Monogram.tsx` — Cabeçalho arquitetônico simétrico com monograma `JS` centralizado e transição para barra fixa no scroll.
  - `Hero.tsx` — Abertura panorâmica da Costa Esmeralda / Porto Belo ao entardecer com hierarquia editorial e credenciais.
  - `AboutFounder.tsx` — Perfil editorial da Dra. Juliani Soares com retrato enquadrado.
  - `InstitutionalManifesto.tsx` — Princípios institucionais (Missão, Visão e Valores).
  - `PracticeAreas.tsx` e `PracticeModal.tsx` — Catálogo filtrável das 8 especialidades com dossiê detalhado e CTA contextual para o WhatsApp.
  - `ProcessMethod.tsx` — Fluxo de atendimento em 3 etapas com entregáveis claros.
  - `LegalContent.tsx` e `ArticleModal.tsx` — Publicações informativas jurídicas com leitor integrado (em conformidade com o Provimento nº 205/2021 da OAB).
  - `TestimonialsBand.tsx` — Reconhecimento dos clientes e avaliação 5.0 no Google.
  - `FaqSection.tsx` — Perguntas frequentes em acordeão interativo.
  - `ContactHospitality.tsx` — Faixa de contato com mapa interativo de Porto Belo, horários e rotas.
  - `Footer.tsx` e `PrivacyModal.tsx` — Rodapé institucional com Política de Privacidade & LGPD funcional.

## Como Rodar Localmente

```bash
npm install
npm run dev
```

Para gerar o build de produção:

```bash
npm run build
npm run preview
```

## Personalização Rápida

Edite `SITE_CONFIG` em `src/data/siteContent.ts` para atualizar:
- `oabLabel`: número completo de inscrição na OAB/SC
- `email`: e-mail institucional
- `instagramUrl`: link do Instagram do escritório
- `officeHours`: horários de atendimento presencial e online
