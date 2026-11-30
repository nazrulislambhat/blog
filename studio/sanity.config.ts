import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { markdownSchema } from "sanity-plugin-markdown";
import { schemaTypes } from "./schemaTypes";

export default defineConfig({
  name: "fossnoobs",
  title: "fossnoobs",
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
