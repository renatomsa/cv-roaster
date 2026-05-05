# CV Roaster 🔥

**Análise de currículo com IA — brutalmente honesta, genuinamente útil.**

Envie seu currículo em PDF, cole o link de uma vaga no LinkedIn e receba feedback acionável em segundos: pontuação ATS, reescrita de bullets no Método XYZ do Google, correções gramaticais, detecção de repetições e análise de lacunas de habilidades.

---

## O que faz

- **Pontuação ATS** — avalia a compatibilidade do seu currículo com sistemas como Gupy, Kenoby e Vagas.com.br
- **Método XYZ do Google** — reescreve seus bullets fracos no formato "Realizei [X] medido por [Y], fazendo [Z]"
- **Correções gramaticais** — identifica problemas reais de escrita em português, voz passiva e verbos fracos
- **Detecção de repetições** — aponta palavras usadas em excesso e sugere alternativas
- **Análise de habilidades** — cruza seu currículo com a descrição da vaga e mostra o que você tem, o que falta e o que seria diferencial
- **Tom ácido, resultado útil** — críticas diretas com soluções concretas

---

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Framework | Next.js 14 (App Router) |
| Linguagem | TypeScript |
| Estilo | Tailwind CSS v3 |
| IA | Anthropic Claude (`claude-sonnet-4-6`) |
| Parsing de PDF | `pdf-parse` |
| Upload | `react-dropzone` |
| Validação | Zod |
| Deploy | Vercel |

Sem banco de dados. Sem autenticação. Arquitetura stateless pura: o usuário envia o PDF, a API processa, o resultado volta na mesma requisição.

---

## Como rodar localmente

### Pré-requisitos

- Node.js 18+
- Chave de API da Anthropic ([console.anthropic.com](https://console.anthropic.com))

### Instalação

```bash
# Clone o repositório
git clone <url-do-repo>
cd cv-roaster

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env.local
# Edite .env.local e adicione sua ANTHROPIC_API_KEY

# Rode o servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:3000`.

### Variáveis de ambiente

```env
ANTHROPIC_API_KEY=sk-ant-...
```

---

## Deploy no Vercel

```bash
# Deploy direto pela CLI
npx vercel --yes
```

Depois adicione a variável `ANTHROPIC_API_KEY` em:
**Vercel Dashboard → Project → Settings → Environment Variables**

> **Atenção:** o `vercel.json` configura `maxDuration: 60` para a rota da API, pois a análise pelo Claude pode levar 15–30 segundos. Isso requer o plano **Vercel Pro**. No plano Hobby (limite de 10s), análises detalhadas podem expirar.

---

## Estrutura do projeto

```
src/
├── app/
│   ├── page.tsx                # Página principal (formulário ↔ resultados)
│   ├── layout.tsx              # Layout raiz
│   └── api/analyze/route.ts   # Endpoint POST: PDF + LinkedIn → análise
├── components/
│   ├── UploadForm.tsx          # Formulário com drag-and-drop
│   ├── ResultsDashboard.tsx    # Painel de resultados
│   ├── ScoreRing.tsx           # Anel SVG de pontuação ATS
│   ├── RoastCard.tsx           # Card do veredicto
│   ├── SkillsMatchGrid.tsx     # Grade de compatibilidade de habilidades
│   ├── XYZImprovementItem.tsx  # Antes/depois no Método XYZ
│   ├── GrammarIssueItem.tsx    # Correção gramatical
│   └── LoadingOverlay.tsx      # Overlay de carregamento
├── lib/
│   ├── anthropic.ts            # Chamada à API com prompt caching
│   ├── prompts.ts              # System prompt + user prompt em pt-BR
│   ├── pdf.ts                  # Extração de texto do PDF
│   ├── linkedin.ts             # Scraping da vaga (com fallback manual)
│   └── schemas.ts              # Validação Zod do JSON retornado pela IA
└── types/
    └── analysis.ts             # Interfaces TypeScript
```

---

## Decisões técnicas

### Prompt Caching
O system prompt (instrução de como analisar currículos) é marcado com `cache_control: ephemeral` na API da Anthropic. Isso reduz a latência e o custo em chamadas repetidas dentro da janela de 5 minutos — relevante em produção com múltiplos usuários simultâneos.

### LinkedIn
O LinkedIn bloqueia scrapers agressivamente. A estratégia é: tentar um `fetch` com headers de navegador (timeout de 4s) e, se falhar, exibir um textarea para o usuário colar a descrição manualmente. Funciona sem dependência de serviços externos.

### Saída estruturada
O Claude retorna JSON puro (sem markdown). A resposta é validada com Zod antes de chegar ao frontend — se o schema não bater, o erro é capturado e reportado claramente em vez de quebrar silenciosamente.

---

## Este projeto e o Ciclo de Hype da IA

O [Ciclo de Hype da Gartner](https://www.gartner.com/en/research/methodologies/gartner-hype-cycle) descreve como tecnologias emergentes são adotadas ao longo do tempo em cinco fases:

```
Expectativa
    │          ⬆ Pico das Expectativas Infladas
    │         ╱ ╲
    │        ╱   ╲
    │       ╱     ╲  Vale do Desencantamento
    │      ╱       ╲      ╱‾‾‾‾‾‾ Planalto de Produtividade
    │     ╱         ╲    ╱
    │────╱            ╲╱  Rampa da Iluminação
    │ Gatilho de
    │ Inovação
    └─────────────────────────────────────────── Tempo
```

**Onde a IA generativa está hoje (2025):** descendo do Pico das Expectativas Infladas em direção ao Vale do Desencantamento — o momento em que a narrativa de "IA vai fazer tudo" dá lugar à pergunta mais honesta: *"Para o que ela é genuinamente útil?"*

**Onde o CV Roaster se encaixa:** na **Rampa da Iluminação** — a fase em que as aplicações práticas e específicas começam a demonstrar valor real. Este projeto é deliberadamente estreito em escopo:

- **Não tenta substituir recrutadores** — tenta ajudar candidatos a não serem eliminados por sistemas automatizados antes que um humano os veja
- **Usa LLMs para o que fazem bem** — análise de padrões textuais, transformação de linguagem, comparação de vocabulário — não para o que ainda fazem mal (raciocínio causal profundo, julgamento contextual de carreira)
- **É stateless por design** — sem banco de dados, sem perfis, sem "coach de carreira persistente". Uma tarefa, um resultado. Menos ambicioso, mais confiável
- **O tom ácido é intencional** — durante o hype, ferramentas de IA tendem a ser excessivamente otimistas ("seu currículo está ótimo!"). Aqui, o modelo é instruído a ser honesto mesmo que doa, porque feedback genérico e positivo não ajuda ninguém

### O que isso ensina sobre construir com IA

| Hype | Realidade |
|------|-----------|
| "IA vai automatizar RH" | IA pode ajudar candidatos a passar pelo filtro do ATS |
| "Resultados perfeitos sempre" | Resultados úteis na maioria das vezes, com validação Zod para os casos ruins |
| "Basta conectar a API" | O trabalho real está no prompt: contexto brasileiro, exemplos XYZ, buzzwords locais |
| "Substitui o julgamento humano" | Aumenta o julgamento humano — o candidato ainda decide o que aceitar |

A lição prática: ferramentas de IA bem-sucedidas nesta fase do ciclo são **específicas** (um problema claro), **honestas sobre limitações** (LinkedIn pode não funcionar, PDFs escaneados falham) e **auditáveis** (o usuário vê exatamente o que a IA disse e por quê).

---

## Limitações conhecidas

- PDFs escaneados (imagem) não funcionam — o texto precisa ser selecionável
- LinkedIn bloqueia scraping na maioria dos casos; use o textarea manual como fallback
- A análise leva 15–30 segundos (latência da API do Claude)
- O modelo pode ocasionalmente ser genérico em CVs muito curtos ou sem experiência

---

## Licença

MIT
