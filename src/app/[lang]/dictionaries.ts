
const dictCache: Partial<Record<"en" | "az", any>> = {};

const dictionaries = {
  en: () => import("../dictionaries/en.json").then((m) => m.default),
  az: () => import("../dictionaries/az.json").then((m) => m.default),
};

export const getDictionary = async (locale: string) => {
  const cleanLocale = (locale?.toLowerCase() === "az" ? "az" : "en") as
    | "en"
    | "az";

  if (!dictCache[cleanLocale]) {
    dictCache[cleanLocale] = await dictionaries[cleanLocale]();
  }

  return dictCache[cleanLocale];
};