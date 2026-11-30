import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeStringify from "rehype-stringify";
import { visit } from "unist-util-visit";
import type { Root, Element } from "hast";
import { versioned } from "./asset";
import codeTheme from "./code-theme.json";

/** Lazy-load images, open external links safely, wrap tables for horizontal scroll. */
function rehypeEnhance() {
  return (tree: Root) => {
    visit(tree, "element", (node: Element, index, parent) => {
      if (node.tagName === "img") {
        node.properties = { ...node.properties, src: versioned(String(node.properties?.src ?? "")), loading: "lazy", decoding: "async" };
      }
      if (node.tagName === "a") {
        const href = String(node.properties?.href ?? "");
        if (/^https?:\/\//.test(href) && !href.includes("fossnoobs.com")) {
          node.properties = { ...node.properties, target: "_blank", rel: ["noopener", "noreferrer"] };
        }
      }
      if (node.tagName === "table" && parent && typeof index === "number") {
        parent.children[index] = {
          type: "element",
          tagName: "div",
          properties: { className: ["table-wrap"], tabIndex: 0, role: "region", ariaLabel: "Table" },
          children: [node],
        };
        return "skip";
      }
    });
  };
}

export async function renderMarkdown(md: string) {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, {
      behavior: "append",
      properties: { className: ["heading-anchor"], ariaHidden: "true", tabIndex: -1 },
      content: { type: "text", value: "#" } as const,
    })
    // palette-only theme: comments/strings light blue, commands/keywords orange, the rest white on black
    .use(rehypePrettyCode, { theme: codeTheme as never, keepBackground: true })
    .use(rehypeEnhance)
    .use(rehypeStringify)
    .process(md);
  return String(file);
}
