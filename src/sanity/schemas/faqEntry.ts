import { defineField, defineType } from "sanity";

export const faqEntry = defineType({
  name: "faqEntry",
  title: "FAQ Entry",
  type: "document",
  icon: () => "❓",
  fields: [
    defineField({
      name: "question",
      title: "Question",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "answer",
      title: "Answer",
      type: "array",
      of: [{ type: "block" }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Lower numbers appear first",
      validation: (Rule) => Rule.required().integer().min(0),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      description: "Optional grouping (e.g., Travel, General, Registration)",
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "question",
      subtitle: "category",
    },
  },
});
