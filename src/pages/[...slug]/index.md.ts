import type { APIRoute } from "astro";
import { markdownRoute } from "@cloudflare/nimbus-docs/agent-endpoints";
import { guideAdditions, guideChangelog } from "../../lib/guide-additions";

const markdown = markdownRoute();
export const getStaticPaths = markdown.getStaticPaths;
export const GET: APIRoute = async (context) => {
  const response = await markdown.GET(context);
  const isHomepage = !context.params.slug || context.params.slug === "index";
  if ((!isHomepage && context.params.slug !== "changelog") || !response.ok) return response;

  const additions = (await guideAdditions()).slice(0, isHomepage ? 3 : undefined);
  const body = await response.text();
  const days = isHomepage ? [] : await guideChangelog();
  const timeline = days.map(({ date, additions, updates }) => `## ${date}\n\n${[
    ...additions.map((page) => `- [${page.title}](${page.href}) — ${page.category}`),
    ...updates.map((page) => `- [${page.title}](${page.href}). ${page.note}`),
  ].join("\n")}`).join("\n\n");
  const source = body.indexOf("\nSource: ");
  const content = isHomepage
    ? body.replace(/(## Recently added\n)/, `$1\n${additions.map((page) => `- [${page.title}](${page.href})`).join("\n")}\n`)
    : source < 0
    ? `${body}\n\n${timeline}\n`
    : `${body.slice(0, source)}\n${timeline}\n${body.slice(source)}`;
  const headers = new Headers(response.headers);
  headers.delete("etag");
  headers.delete("content-length");
  return new Response(content, { status: response.status, headers });
};
