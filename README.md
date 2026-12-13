# Juliani Soares Advocacia

Site institucional de alto padrão e alta conversão para a **Juliani Soares Advocacia** — escritório especializado em Direito Imobiliário, Regularização de Imóveis, Usucapião, Tributos Imobiliários, Planejamento Patrimonial, Inventário e Direito de Família em **Porto Belo/SC e Litoral Catarinense**.

## Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4**
- **Framer Motion** + **Lucide React**

## Principais Diferenciais

- **Identidade Própria Costeira (Porto Belo / Costa Esmeralda):** paleta azul-marinho profundo (`#0B1926`), champanhe dourado (`#C8A96E`) e pedra/creme quente (`#F5F1EA`), unindo a presença pessoal da Dra. Juliani já no Hero ao rigor editorial institucional.
- **Otimização Mobile-First:** retrato enquadrado na primeira dobra em celulares, carrossel horizontal de avaliações com *snap*, abas roláveis de especialidades, modais em formato *bottom sheet* e botão flutuante verde oficial do WhatsApp (`#25D366`) no canto inferior direito.
- **Triagem Guiada em 30 Segundos (`CaseTriage.tsx`):** permite ao cliente selecionar sua situação imobiliária, cidade e documentação atual para abrir o WhatsApp com o resumo pronto.
- **Dossiês Detalhados por Especialidade (`PracticeModal.tsx`) e Notas Técnicas (`ArticleModal.tsx`):** aprofundamento real sobre usucapião extrajudicial, regularização, ITBI/ITCMD e inventário em cartório.
- **Conformidade OAB & LGPD:** conteúdo informativo sob o Provimento nº 205/2021 da OAB e modal completo de Política de Privacidade & LGPD (`PrivacyModal.tsx`).

## Estrutura do Projeto

- `src/data/siteContent.ts` — Ponto único de configuração (OAB/SC, telefone, WhatsApp, e-mail, endereço, horários, áreas de atuação, notas jurídicas, avaliações e FAQ).
- `src/components/` — Componentes modulares (`Header`, `Hero`, `TestimonialsBand`, `PracticeAreas`, `CaseTriage`, `AboutFounder`, `ProcessMethod`, `LegalContent`, `ContactHospitality`, `FaqSection`, `Footer`, `FloatingConcierge` e modais).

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

## Personalização Rápida

Edite `SITE_CONFIG` em `src/data/siteContent.ts` para atualizar:
- `oabLabel`: número completo da OAB/SC
- `email`: e-mail institucional
- `instagramUrl`: perfil do Instagram
- `officeHours`: horários de atendimento
