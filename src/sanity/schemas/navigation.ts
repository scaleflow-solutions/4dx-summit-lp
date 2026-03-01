import { defineField, defineType } from "sanity";

export const navigation = defineType({
  name: "navigation",
  title: "Navigation",
  type: "document",
  icon: () => "🧭",
  fields: [
    defineField({
      name: "items",
      title: "Navigation Links",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "href",
              title: "URL",
              type: "string",
              description:
                "Relative path (e.g., /speakers) or absolute URL for external links",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "order",
              title: "Order",
              type: "number",
              validation: (Rule) => Rule.required().integer().min(0),
            }),
          ],
          preview: {
            select: { title: "label", subtitle: "href" },
          },
        },
      ],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "ctaLabel",
      title: "CTA Button Label",
      type: "string",
      description: 'Text for the primary CTA button (e.g., "Apply Now")',
    }),
    defineField({
      name: "ctaHref",
      title: "CTA Button Link",
      type: "string",
      description: "URL for the CTA button (e.g., /apply)",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Navigation" };
    },
  },
});
