import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import { visit } from "unist-util-visit";
import type { Root, Element } from "hast";
import { versioned, withBase } from "./asset";
import codeTheme from "./code-theme.json";

/** Lazy-load images, open external links safely, wrap tables for horizontal scroll. */
function rehypeEnhance() {
  return (tree: Root) => {
    visit(tree, "element", (node: Element, index, parent) => {
      if (node.tagName === "img") {
        node.properties = { ...node.properties, src: withBase(versioned(String(node.properties?.src ?? ""))), loading: "lazy", decoding: "async" };
      }
      if (node.tagName === "a") {
        const href = String(node.properties?.href ?? "");
        if (/^https?:\/\//.test(href) && !/(^|\.)stacknothing\.com/.test(new URL(href).hostname)) {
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

/**
 * Compiles a post's MDX at build time. Markdown, GFM tables and code blocks work as usual; JSX components come from
 * components/mdx (Callout, Metric, Metrics, Figure). Posts are our own files, so compiling them is safe.
 */
export async function renderMdx(source: string) {
  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [
        rehypeAutolinkHeadings,
        {
          behavior: "append",
          properties: { className: ["heading-anchor"], ariaHidden: "true", tabIndex: -1 },
          content: { type: "text", value: "#" },
        },
      ],
      // palette-only theme: keywords brand-blue tint, strings green, comments grey, the rest white on near-black
      [rehypePrettyCode, { theme: codeTheme as never, keepBackground: true }],
      rehypeEnhance,
    ],
  });
  return Content;
}
