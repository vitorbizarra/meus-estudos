// Every lesson is an HTML fragment in src/lessons/<topic>/<lesson>.html.
// Its <h1> is the title and its .promise paragraph is the description.

export interface Topic {
  slug: string;
  title: string;
  intro?: string;
}

export interface Lesson {
  topic: Topic;
  slug: string;
  url: string;
  title: string;
  description: string;
  html: string;
}

// The folder name sets the order; this list sets the display name.
const TOPIC_TITLES: Record<string, { title: string; intro?: string }> = {
  "01-fundamentos-de-llm": { title: "Fundamentos de LLM" },
  "02-retrieval-engineering": { title: "Retrieval Engineering" },
  "03-agent-engineering": { title: "Agent Engineering" },
  "04-context-engineering": { title: "Context Engineering" },
  "05-evals-e-observabilidade": { title: "Evals e Observabilidade" },
  "06-harness-engineering": { title: "Harness Engineering" },
  "07-engenharia-de-software": { title: "Engenharia de Software" },
  "08-mcp-advanced-topics": {
    title: "MCP: tópicos avançados",
    intro:
      'Acompanha o curso <a href="https://academy.claude.com/courses/model-context-protocol-advanced-topics">Model Context Protocol: Advanced topics</a>, da Claude Academy. O curso descreve o MCP de antes da revisão 2026-07-28 da especificação; cada lição explica o que mudou.',
  },
};

const files = import.meta.glob<string>("../lessons/*/*.html", {
  query: "?raw",
  import: "default",
  eager: true,
});

function text(html: string): string {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function topicOf(slug: string): Topic {
  const known = TOPIC_TITLES[slug];
  if (!known) throw new Error(`Tópico sem título em src/lib/lessons.ts: ${slug}`);
  return { slug, ...known };
}

export const lessons: Lesson[] = Object.entries(files)
  .map(([path, html]) => {
    const [, topicSlug, file] = path.match(/lessons\/([^/]+)\/([^/]+)\.html$/)!;
    const h1 = html.match(/<h1>([\s\S]*?)<\/h1>/);
    const promise = html.match(/<p class="promise">([\s\S]*?)<\/p>/);
    if (!h1) throw new Error(`Lição sem <h1>: ${path}`);
    return {
      topic: topicOf(topicSlug),
      slug: file,
      url: `/${topicSlug}/${file}/`,
      title: text(h1[1]),
      description: promise ? text(promise[1]) : "",
      html,
    };
  })
  .sort((a, b) => a.url.localeCompare(b.url));

export const topics: (Topic & { lessons: Lesson[] })[] = [
  ...new Set(lessons.map((l) => l.topic.slug)),
].map((slug) => ({
  ...topicOf(slug),
  lessons: lessons.filter((l) => l.topic.slug === slug),
}));
