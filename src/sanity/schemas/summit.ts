import { defineField, defineType } from "sanity";

export const summit = defineType({
  name: "summit",
  title: "Summit",
  type: "document",
  icon: () => "🏔️",
  fields: [
    defineField({
      name: "name",
      title: "Summit Name",
      type: "string",
      validation: (Rule) => Rule.required().max(100),
      description: "The public name of the summit (displayed in hero and navbar)",
    }),
    defineField({
      name: "tagline",
      title: "Tagline",
      type: "string",
      description: "Short subtitle displayed under the summit name",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "array",
      of: [{ type: "block" }],
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "startDate",
      title: "Start Date",
      type: "date",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "endDate",
      title: "End Date",
      type: "date",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      description: "City/venue name displayed in the hero section",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heroImage",
      title: "Hero Image",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          description: "Required for accessibility",
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: "logo",
      title: "Summit Logo",
      type: "image",
      description: "Replace this to rebrand the summit without code changes",
      validation: (Rule) => Rule.required(),
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          validation: (Rule) => Rule.required(),
        }),
      ],
    }),
    defineField({
      name: "registrationOpen",
      title: "Registration Open",
      type: "boolean",
      initialValue: true,
      description:
        "Toggle this off to close the application form and show a 'Registration Closed' message",
    }),
    defineField({
      name: "ogImage",
      title: "Social Sharing Image",
      type: "image",
      description:
        "Used when the site is shared on social media (recommended: 1200×630px)",
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "location",
      media: "heroImage",
    },
  },
});
