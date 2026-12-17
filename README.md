# Meus estudos

Lições curtas, em português, sobre o que eu estou estudando. Cada lição ensina um conceito a partir do problema que o torna necessário.

O site é feito com [Astro](https://astro.build): as lições são fragmentos HTML, e o layout, o CSS, as fontes e o script do teste são compartilhados.

## Rodar localmente

Requer Node.js 22.23.4 ou mais recente, o mínimo do Astro 7.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera o site estático em dist/
npm run preview  # serve o dist/ gerado
```

## Estrutura

```
src/
  lessons/<tópico>/<lição>.html   o conteúdo de cada lição, sem <head> nem <style>
  lib/lessons.ts                  lê as lições e define o nome de cada tópico
  layouts/Base.astro              <head>, fontes e CSS de todas as páginas
  layouts/Lesson.astro            navegação, conteúdo e script do teste
  pages/index.astro               a lista de lições
  pages/[topic]/[lesson].astro    uma página por arquivo em src/lessons
  styles/main.css                 tokens de cor e todos os estilos
  scripts/quiz.js                 respostas do teste
```

A URL de uma lição é o caminho dela sem `src/lessons` e sem `.html`: `src/lessons/03-agent-engineering/02-mcp.html` vira `/03-agent-engineering/02-mcp/`.

## Adicionar uma lição

1. Crie `src/lessons/<tópico>/<NN-nome>.html` só com o conteúdo do `<main>`. O `<h1>` vira o título da página, e o `<p class="promise">` vira a descrição na lista.
2. Se o tópico for novo, dê um nome a ele em `TOPIC_TITLES`, em `src/lib/lessons.ts`. O build falha se faltar.
3. Use as classes de `src/styles/main.css`. Um estilo novo vai para esse arquivo, para valer em todas as lições.
4. Para ligar uma lição a outra, use o caminho absoluto, como `href="/03-agent-engineering/02-mcp/"`.

As pastas e os arquivos são numerados na ordem sugerida de leitura, e o site segue essa ordem.

## Publicar na Vercel

Importe o repositório na Vercel. Ela detecta o Astro sozinha: o comando de build é `npm run build`, e a saída fica em `dist/`. Cada push na `main` publica uma nova versão.

## Lições

### 1. Fundamentos de LLM

- [Tokens e inferência](src/lessons/01-fundamentos-de-llm/01-tokens-e-inferencia.html): como um modelo lê e gera texto.
- [Fundamentos de LLM](src/lessons/01-fundamentos-de-llm/02-fundamentos-de-llm.html): por que um modelo inventa dados e o que a saída estruturada garante.

### 2. Retrieval Engineering

- [Embeddings e busca semântica](src/lessons/02-retrieval-engineering/01-embeddings-e-busca-semantica.html): como buscar pelo sentido, e não só pelas palavras.
- [Retrieval Engineering](src/lessons/02-retrieval-engineering/02-retrieval-engineering.html): chunking, busca híbrida e reranking para entregar o trecho certo.

### 3. Agent Engineering

- [Agent Engineering](src/lessons/03-agent-engineering/01-agent-engineering.html): ferramentas, ciclo do agente e limites no código.
- [MCP](src/lessons/03-agent-engineering/02-mcp.html): um protocolo comum para conectar agentes a sistemas.
- [Memória de agentes](src/lessons/03-agent-engineering/03-memoria-de-agentes.html): o que guardar, corrigir, ler e esquecer.

### 4. Context Engineering

- [Context Engineering](src/lessons/04-context-engineering/01-context-engineering.html): o que entra no contexto e o que sai dele.

### 5. Evals e Observabilidade

- [Evals e observabilidade](src/lessons/05-evals-e-observabilidade/01-evals-e-observabilidade.html): como saber se uma mudança melhorou o sistema.

### 6. Harness Engineering

- [Harness Engineering](src/lessons/06-harness-engineering/01-harness-engineering.html): um ambiente em que agentes trabalham com segurança.

### 7. Engenharia de Software

- [Engenharia de software](src/lessons/07-engenharia-de-software/01-engenharia-de-software.html): como revisar o que o código gerado por IA supõe.
- [System design](src/lessons/07-engenharia-de-software/02-system-design.html): capacidade, filas e sobrecarga.

### 8. MCP: tópicos avançados

Acompanha o curso [Model Context Protocol: Advanced topics](https://academy.claude.com/courses/model-context-protocol-advanced-topics), da Claude Academy.

- [Sampling](src/lessons/08-mcp-advanced-topics/01-sampling.html): o servidor pede ao cliente que use o modelo dele.
- [Notificações de log e de progresso](src/lessons/08-mcp-advanced-topics/02-notificacoes.html): a ferramenta lenta que avisa o que está fazendo.
- [Roots](src/lessons/08-mcp-advanced-topics/03-roots.html): as pastas que o servidor pode tocar.
- [Mensagens JSON e STDIO](src/lessons/08-mcp-advanced-topics/04-mensagens-e-stdio.html): tipos de mensagem, o handshake e o transporte local.
- [StreamableHTTP](src/lessons/08-mcp-advanced-topics/05-streamable-http.html): sessões e streams SSE para o servidor falar por HTTP.
- [Estado e HTTP stateless](src/lessons/08-mcp-advanced-topics/06-estado-e-http-stateless.html): o que o servidor perde para escalar.

O curso descreve o MCP de antes da revisão 2026-07-28 da especificação. Cada lição explica o que mudou nessa revisão.

## Como cada lição funciona

1. Um **mapa** mostra onde o conceito se encaixa.
2. Um **cenário** simples quebra, e a lição explica por quê.
3. Só então aparecem o **nome técnico** e as **soluções**, com o que cada uma resolve.
4. No fim há um glossário, um teste com respostas explicadas e as fontes.

## Créditos

As lições foram escritas com a skill [`/lesson`](https://ganeko.dev/skills), do [Yudi Ganeko](https://yudiganeko.com). Ela define o formato de cada lição (mapa, cenário que quebra, nome técnico, soluções, termos, teste e fontes) e o estilo visual. A skill faz parte do [ganeko-skills](https://github.com/YudiG12/ganeko-skills), distribuído sob a licença MIT.

## Sobre os números

Várias lições trazem medições pequenas, feitas com modelos abertos ou simulações. Elas ilustram um efeito e não servem de benchmark. Cada lição diz o que foi medido e o que é só ilustrativo.

Preços, APIs e especificações são de dezembro de 2026 e podem mudar.
