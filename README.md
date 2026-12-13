# Juliani Soares Advocacia

Site institucional de alto padrão e alta conversão para a **Juliani Soares Advocacia** — escritório boutique especializado em Direito Imobiliário, Regularização de Imóveis, Usucapião, Tributos Imobiliários, Planejamento Patrimonial, Inventário e Direito de Família em **Porto Belo/SC e Costa Esmeralda**.

## Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **Framer Motion** + **Lucide React**

## Identidade & Diferenciais

- **Paleta Autoral Costa Esmeralda:** Verde-Esmeralda Obsidiana (`#0F1E1C`), Pedra Travertino (`#F4EFE6`) e Bronze Champanhe (`#B8925A` / `#DEC292`), combinada a fotografias editoriais autorais da costa catarinense, arquitetura litorânea contemporânea, detalhamento topográfico e lounge boutique de atendimento.
- **Hero Cinematográfico com Presença Titular:** Abertura panorâmica da baía de Porto Belo ao entardecer integrada ao retrato editorial da Dra. Juliani Soares e barra de autoridade (5.0 ★ Google, Cartórios de SC, Costa Esmeralda).
- **Especialidades em Painel Interativo Dividido:** Índice romano interativo com dossiê vivo ao lado no desktop e *bottom sheets* nativos no mobile, com situações solucionadas e CTA direto por assunto.
- **Triagem Guiada em 30 Segundos (`CaseTriage.tsx`):** Seleciona situação, localidade e documentação atual para abrir o WhatsApp já preenchido com o resumo estruturado.
- **Otimização Mobile-First & Botão Flutuante Verde WhatsApp:** Layout pensado para telas de 360–430px, carrossel horizontal de avaliações, abas roláveis, alvos de toque de 48px+ e botão oficial verde `#25D366` no canto inferior direito.
- **Conformidade OAB & LGPD:** Conteúdo informativo sob o Provimento nº 205/2021 da OAB e modal funcional de Política de Privacidade & LGPD.

## Como Rodar Localmente

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

## Deploy com Docker (Coolify / EasyPanel / VPS)

```bash
docker compose up -d --build
```

Ou construindo a imagem diretamente:

```bash
docker build -t juliani-soares-advocacia .
docker run -d -p 8080:80 juliani-soares-advocacia
```

O container expõe a porta `80` via Nginx Alpine com compressão Gzip, cache imutável para `/assets/`, cabeçalhos de segurança e endpoint de healthcheck em `/healthz`.

## Personalização Rápida

Edite `SITE_CONFIG` em `src/data/siteContent.ts` para atualizar:
- `oabLabel`: número completo da inscrição na OAB/SC
- `email`: e-mail institucional
- `instagramUrl`: link do Instagram
- `officeHours`: horários de atendimento

## Checklist Pós-Publicação (SEO)

1. Substitua `https://julianisoares.adv.br` pelo domínio final em `index.html`, `public/robots.txt` e `public/sitemap.xml`.
2. Cadastre o domínio no **Google Search Console** e envie `/sitemap.xml`.
3. Mantenha o perfil do **Google Meu Negócio** com área de atendimento configurada para Porto Belo, Bombinhas, Itapema e Litoral Catarinense apontando para o site.

