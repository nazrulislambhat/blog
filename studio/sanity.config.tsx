import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { markdownSchema } from "sanity-plugin-markdown";
import { schemaTypes } from "./schemaTypes";

/** The flat brand mark: green square, black return arrow (brand/tools/kit.py). */
const Mark = () => (
  <svg viewBox="0 0 120 120" width="1em" height="1em" aria-hidden="true">
    <rect width="120" height="120" fill="#16A34A" />
    <path d="M84 28.8V72H39" fill="none" stroke="#000" strokeWidth="11" />
    <path d="M51.6 52.8L32.4 72L51.6 91.2" fill="none" stroke="#000" strokeWidth="11" strokeLinecap="square" />
  </svg>
);

export default defineConfig({
  name: "fossnoobs",
  title: "fossnoobs",
  icon: Mark,
  projectId: process.env.SANITY_STUDIO_PROJECT_ID!,
  dataset: process.env.SANITY_STUDIO_DATASET || "production",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.listItem().title("How-tos").schemaType("post").child(S.documentTypeList("post").title("How-tos").defaultOrdering([{ field: "date", direction: "desc" }])),
          ]),
    }),
    markdownSchema(),
    visionTool(),
  ],
  schema: { types: schemaTypes },
});
