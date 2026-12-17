# AI Studies

Lições curtas, em português, sobre o que um AI Engineer precisa saber. Cada lição ensina um conceito a partir do problema que o torna necessário.

## Como ler

O GitHub mostra o código dos arquivos HTML, não a página. Clone o repositório e abra as lições no navegador:

```bash
git clone https://github.com/vitorbizarra/ai-studies.git
```

Cada lição é um único arquivo `lesson.html`, sem nada para instalar. As pastas estão numeradas na ordem sugerida de leitura.

## Lições

### 1. Fundamentos de LLM

- [Tokens e inferência](lessons/01-fundamentos-de-llm/01-tokens-e-inferencia/lesson.html): como um modelo lê e gera texto.
- [Fundamentos de LLM](lessons/01-fundamentos-de-llm/02-fundamentos-de-llm/lesson.html): por que um modelo inventa dados e o que a saída estruturada garante.

### 2. Retrieval Engineering

- [Embeddings e busca semântica](lessons/02-retrieval-engineering/01-embeddings-e-busca-semantica/lesson.html): como buscar pelo sentido, e não só pelas palavras.
- [Retrieval Engineering](lessons/02-retrieval-engineering/02-retrieval-engineering/lesson.html): chunking, busca híbrida e reranking para entregar o trecho certo.

### 3. Agent Engineering

- [Agent Engineering](lessons/03-agent-engineering/01-agent-engineering/lesson.html): ferramentas, ciclo do agente e limites no código.
- [MCP](lessons/03-agent-engineering/02-mcp/lesson.html): um protocolo comum para conectar agentes a sistemas.
- [Memória de agentes](lessons/03-agent-engineering/03-memoria-de-agentes/lesson.html): o que guardar, corrigir, ler e esquecer.

### 4. Context Engineering

- [Context Engineering](lessons/04-context-engineering/01-context-engineering/lesson.html): o que entra no contexto e o que sai dele.

### 5. Evals e Observabilidade

- [Evals e observabilidade](lessons/05-evals-e-observabilidade/01-evals-e-observabilidade/lesson.html): como saber se uma mudança melhorou o sistema.

### 6. Harness Engineering

- [Harness Engineering](lessons/06-harness-engineering/01-harness-engineering/lesson.html): um ambiente em que agentes trabalham com segurança.

### 7. Engenharia de Software

- [Engenharia de software](lessons/07-engenharia-de-software/01-engenharia-de-software/lesson.html): como revisar o que o código gerado por IA supõe.
- [System design](lessons/07-engenharia-de-software/02-system-design/lesson.html): capacidade, filas e sobrecarga.

### 8. MCP: tópicos avançados

Acompanha o curso [Model Context Protocol: Advanced topics](https://academy.claude.com/courses/model-context-protocol-advanced-topics), da Claude Academy.

- [Sampling](lessons/08-mcp-advanced-topics/01-sampling/lesson.html): o servidor pede ao cliente que use o modelo dele.
- [Notificações de log e de progresso](lessons/08-mcp-advanced-topics/02-notificacoes/lesson.html): a ferramenta lenta que avisa o que está fazendo.
- [Roots](lessons/08-mcp-advanced-topics/03-roots/lesson.html): as pastas que o servidor pode tocar.
- [Mensagens JSON e STDIO](lessons/08-mcp-advanced-topics/04-mensagens-e-stdio/lesson.html): tipos de mensagem, o handshake e o transporte local.
- [StreamableHTTP](lessons/08-mcp-advanced-topics/05-streamable-http/lesson.html): sessões e streams SSE para o servidor falar por HTTP.
- [Estado e HTTP stateless](lessons/08-mcp-advanced-topics/06-estado-e-http-stateless/lesson.html): o que o servidor perde para escalar.

O curso descreve o MCP de antes da revisão 2026-07-28 da especificação. Cada lição explica o que mudou nessa revisão.

## Como cada lição funciona

1. Um **mapa** mostra onde o conceito se encaixa.
2. Um **cenário** simples quebra, e a lição explica por quê.
3. Só então aparecem o **nome técnico** e as **soluções**, com o que cada uma resolve.
4. No fim há um glossário, um teste com respostas explicadas e as fontes.

## Sobre os números

Várias lições trazem medições pequenas, feitas com modelos abertos ou simulações. Elas ilustram um efeito e não servem de benchmark. Cada lição diz o que foi medido e o que é só ilustrativo.

Preços, APIs e especificações são de dezembro de 2026 e podem mudar.
