// An option that names a side: where a task asks whether something can be, each of its options says
// that it can or that it cannot, and goes on with the reason. How such an option opens, by language,
// stands here alone, for the gates, the translation and what the solver is asked.

/** The sides an option may name. */
export type Side = "can" | "cannot";

/** How an option that names a side opens, by the language of its text. */
export const SIDES: Readonly<Record<string, Readonly<Record<Side, string>>>> = {
  en: { can: "Possible:", cannot: "Impossible:" },
  ru: { can: "Можно:", cannot: "Нельзя:" },
};

/** The side a text in lang names by how it opens, or none. */
export function sideOf(text: string, lang = "en"): Side | undefined {
  const of = SIDES[lang];
  if (!of) return undefined;
  if (text.startsWith(of.can)) return "can";
  return text.startsWith(of.cannot) ? "cannot" : undefined;
}

/** The reason an option in lang gives after the side it opens with; none where it names no side. */
export function reasonOf(text: string, lang = "en"): string | undefined {
  const side = sideOf(text, lang);
  return side && text.slice(SIDES[lang]![side].length).trim();
}
