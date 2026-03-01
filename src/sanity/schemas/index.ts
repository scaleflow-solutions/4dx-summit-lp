import type { SchemaTypeDefinition } from "sanity";
import { agendaItem } from "./agendaItem";
import { faqEntry } from "./faqEntry";
import { footer } from "./footer";
import { navigation } from "./navigation";
import { page } from "./page";
import { speaker } from "./speaker";
import { summit } from "./summit";
import { venue } from "./venue";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [summit, speaker, agendaItem, faqEntry, venue, page, navigation, footer],
};
