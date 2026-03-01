import { defineField, defineType } from "sanity";

export const venue = defineType({
  name: "venue",
  title: "Venue",
  type: "document",
  icon: () => "📍",
  fields: [
    defineField({
      name: "name",
      title: "Venue Name",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "address",
      title: "Full Address",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "About the Venue",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "mapEmbedUrl",
      title: "Google Maps Embed URL",
      type: "url",
      description:
        "Paste the embed URL from Google Maps (share → embed a map → copy HTML, extract the src)",
    }),
    defineField({
      name: "directions",
      title: "Directions",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "photos",
      title: "Venue Photos",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alt Text",
              type: "string",
            }),
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "address",
      media: "photos.0",
    },
  },
});
