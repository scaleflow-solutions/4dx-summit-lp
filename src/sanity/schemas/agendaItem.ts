import { defineField, defineType } from "sanity";

export const agendaItem = defineType({
  name: "agendaItem",
  title: "Agenda Item",
  type: "document",
  icon: () => "📅",
  fields: [
    defineField({
      name: "title",
      title: "Session Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "day",
      title: "Day",
      type: "date",
      description: "Which summit day this session belongs to",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "startTime",
      title: "Start Time",
      type: "string",
      description: "HH:MM format (e.g., 09:00)",
      validation: (Rule) =>
        Rule.required().regex(/^\d{2}:\d{2}$/, "HH:MM"),
    }),
    defineField({
      name: "endTime",
      title: "End Time",
      type: "string",
      description: "HH:MM format (e.g., 10:00)",
      validation: (Rule) =>
        Rule.required().regex(/^\d{2}:\d{2}$/, "HH:MM"),
    }),
    defineField({
      name: "speaker",
      title: "Speaker",
      type: "reference",
      to: [{ type: "speaker" }],
      description: "Leave empty for breaks, meals, and networking sessions",
    }),
    defineField({
      name: "sessionType",
      title: "Session Type",
      type: "string",
      options: {
        list: [
          { title: "Talk", value: "talk" },
          { title: "Panel", value: "panel" },
          { title: "Workshop", value: "workshop" },
          { title: "Break", value: "break" },
          { title: "Networking", value: "networking" },
        ],
        layout: "radio",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "order",
      title: "Sort Order",
      type: "number",
      description: "Display order within the day (lower = earlier)",
      validation: (Rule) => Rule.required().integer().min(0),
    }),
  ],
  orderings: [
    {
      title: "By Day then Order",
      name: "dayOrder",
      by: [
        { field: "day", direction: "asc" },
        { field: "order", direction: "asc" },
      ],
    },
  ],
  preview: {
    select: {
      title: "title",
      day: "day",
      startTime: "startTime",
      sessionType: "sessionType",
    },
    prepare({ title, day, startTime, sessionType }) {
      return {
        title,
        subtitle: `${day} · ${startTime} · ${sessionType}`,
      };
    },
  },
});
