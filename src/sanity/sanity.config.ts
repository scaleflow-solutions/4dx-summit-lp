import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./lib/env";
import { schema } from "./schemas";

export default defineConfig({
  basePath: "/studio",
  projectId,
  dataset,
  schema,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            S.listItem()
              .title("Summit Settings")
              .child(
                S.document()
                  .schemaType("summit")
                  .documentId("summit")
                  .title("Summit Settings")
              ),
            S.divider(),
            S.listItem()
              .title("Speakers")
              .child(S.documentTypeList("speaker").title("Speakers")),
            S.listItem()
              .title("Agenda")
              .child(S.documentTypeList("agendaItem").title("Agenda Items")),
            S.listItem()
              .title("FAQ")
              .child(S.documentTypeList("faqEntry").title("FAQ Entries")),
            S.listItem()
              .title("Venue")
              .child(
                S.document()
                  .schemaType("venue")
                  .documentId("venue")
                  .title("Venue")
              ),
            S.divider(),
            S.listItem()
              .title("Pages")
              .child(S.documentTypeList("page").title("Pages")),
            S.divider(),
            S.listItem()
              .title("Navigation")
              .child(
                S.document()
                  .schemaType("navigation")
                  .documentId("navigation")
                  .title("Navigation")
              ),
            S.listItem()
              .title("Footer")
              .child(
                S.document()
                  .schemaType("footer")
                  .documentId("footer")
                  .title("Footer")
              ),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
});
