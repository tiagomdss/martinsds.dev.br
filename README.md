<div align="center">

<img src="public/portfolio/cinema/hero.webp" alt="Tiago Martins — retrato editorial com iluminação cinematográfica âmbar" width="100%" />

# Tiago Martins

### Tecnologia e imaginação

**Operações de TI · Engenharia frontend · Criação digital**

Da infraestrutura à experiência de uso. Construindo sistemas para pessoas reais.

[**Portfólio**](https://martinsds.dev.br/) · [LinkedIn](https://www.linkedin.com/in/tiago-martins-041b48156/) · [GitHub](https://github.com/tiagomdss) · [O Imagineiro](https://www.instagram.com/oimagineiro/)

![Nuxt](https://img.shields.io/badge/Nuxt-4-00DC82?style=for-the-badge&logo=nuxt&logoColor=white)
![Vue](https://img.shields.io/badge/Vue-3-42B883?style=for-the-badge&logo=vuedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

</div>

## Sobre

Este é meu espaço digital: um portfólio que conecta gestão de operações de TI, engenharia de software, interfaces modernas e criatividade. A proposta do portfólio cinematográfico é transformar a navegação em uma narrativa visual, sem esconder o conteúdo atrás dos efeitos.

A carreira vem primeiro. No final, o cenário muda para **O Imagineiro**, meu projeto pessoal de histórias brasileiras de mistério, folclore e terror.

## A experiência

| Capítulo | O que você encontra |
| --- | --- |
| **01 · Perspectiva** | Abertura cinematográfica, retrato com enquadramento específico para desktop e celular, tipografia animada e parallax. |
| **02 · Trabalho** | Projetos selecionados, filtros por categoria, estudos de caso em diálogos acessíveis e links para aplicações públicas. |
| **03 · Sobre** | Trajetória, frentes de atuação, tecnologias, formação e certificados. |
| **04 · O Imagineiro** | Mudança de atmosfera, fotografia de estúdio, espiral animada pela rolagem e acesso aos canais. |
| **05 · Contato** | Links diretos e formulário real de contato do projeto. |

<div align="center">
<img src="public/portfolio/cinema/criativo.webp" alt="Retrato de Tiago em um estúdio criativo, com iluminação azul e âmbar" width="75%" />

*Um outro lado da tecnologia: histórias, som, animação e imaginação.*

</div>

### Explore o portfólio completo

- [Projetos](https://martinsds.dev.br/projetos): catálogo com filtros e links das aplicações públicas.
- [Certificados](https://martinsds.dev.br/certificados): arquivo de 26 formações por plataforma.
- [Sobre](https://martinsds.dev.br/sobre): retratos, atuação profissional e formação acadêmica.

## Projetos selecionados

- **Escola do CBPF** — portal de inscrições, cursos e confirmação de participação.
- **Hub NTL** — espaço de trabalho que reúne Correio, Calendário e outras ferramentas. A ilustração do portfólio não apresenta dados internos reais.
- **Rubin Transients** — visualização de dados astronômicos.
- **Treinamento NTL** — escola de tecnologia com programação, projetos práticos e Pontos de Função.
- **EAFExp 2025** — gestão de evento científico.
- **Wagner Calazans** — portfólio web profissional.
- **Convite 75 anos do CBPF** — página comemorativa interativa.

## Identidade de compartilhamento

<img src="public/portfolio/cinema/social-card-v2.jpg" alt="Cartão de compartilhamento do portfólio, com Tiago Martins em retrato editorial" width="85%" />

O cartão de 1200 × 630 pixels usa a fotografia aprovada e metadados Open Graph e Twitter estáticos; o favicon e o ícone de dispositivos Apple seguem a marca cinematográfica.

## Engenharia do projeto

A aplicação mantém a base **Nuxt 4 + Vue 3 + TypeScript**. As quatro páginas são renderizadas pelo Nuxt e compartilham navegação, rodapé, paleta e tipografia. Os efeitos são progressivos, com CSS, `IntersectionObserver` e animações ligadas à rolagem na página inicial. A preferência `prefers-reduced-motion` desativa os movimentos de entrada e os efeitos contínuos.

As fotos editoriais foram criadas com IA a partir de referências pessoais e otimizadas em WebP. Os enquadramentos para celular são próprios, não dependem de serviços externos de geração de imagens. Os conteúdos permanecem nas rotas originais, com catálogo filtrável, arquivo de certificados e perfil editorial.

### Estrutura

```text
app/
├── assets/
│   ├── css/cinema.css          # Sistema visual cinematográfico
│   ├── css/cinema-inner.css    # Extensão para páginas internas
│   └── main.css                # Tema base
├── components/
│   ├── CinemaNavigation.vue   # Menu compartilhado
│   ├── CinemaFooter.vue       # Rodapé compartilhado
│   └── ContactSection.vue    # Formulário de contato existente
├── composables/useProjects.ts   # Catálogo de projetos
├── pages/
│   ├── index.vue               # Experiência cinematográfica
│   ├── projetos.vue            # Catálogo
│   ├── sobre.vue               # Perfil profissional
│   └── certificados.vue        # Certificados
└── utils/                      # Motion da home e das páginas internas
public/portfolio/cinema/         # Retratos e miniaturas otimizados
server/api/contact.post.ts       # Endpoint de contato
tests/                          # Verificações da integração
```

### Rodar localmente

Pré-requisitos: Node.js 22+ e pnpm.

```bash
git clone https://github.com/tiagomdss/martinsds.dev.br.git
cd martinsds.dev.br
pnpm install --frozen-lockfile
pnpm dev
```

Abra [http://localhost:3000](http://localhost:3000).

### Comandos

```bash
pnpm lint                            # Qualidade de código
node --test tests/portfolio*.test.mjs
pnpm build                           # Build Nuxt de produção
pnpm preview                         # Prévia da build
```

O formulário de contato utiliza o endpoint existente com Resend. Para experimentar envios reais em um ambiente autorizado, configure `RESEND_API_KEY` e `CONTACT_EMAIL` nas variáveis de ambiente. Não commit credenciais. A navegação, o portfólio e os efeitos visuais não dependem dessas chaves.

### Acessibilidade e desempenho

- Navegação por teclado, foco visível e fechamento de diálogos.
- Layout responsivo, imagens locais e carregamento tardio de conteúdo abaixo da dobra.
- Respeito à redução de movimento do sistema operacional.
- Sem alteração da API de contato, das configurações de segurança ou das rotas existentes.

## Contato

Para conversar sobre operações de TI, engenharia, liderança técnica e experiências digitais:

- [LinkedIn](https://www.linkedin.com/in/tiago-martins-041b48156/)
- [E-mail](mailto:tiago.mds@live.com)
- [GitHub](https://github.com/tiagomdss)

---

<div align="center">

**Tiago Martins · Rio de Janeiro, Brasil**

Código e conteúdo deste portfólio são de autoria de seus respectivos titulares. Os retratos pessoais e materiais de projetos não são licenciados para reutilização indiscriminada.

</div>
