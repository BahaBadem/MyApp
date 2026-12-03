/** Capitalize display titles using the UI language, preserving names and acronyms. */
export function titleCase(value: string, language: "tr" | "en") {
  const locale = language === "tr" ? "tr-TR" : "en-GB";
  return value.replace(
    /\p{L}[\p{L}\p{M}\p{N}'’]*/gu,
    (word) => word[0].toLocaleUpperCase(locale) + word.slice(1),
  );
}
