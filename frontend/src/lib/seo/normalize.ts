const MOJIBAKE_REPLACEMENTS: Array<[from: RegExp, to: string]> = [
  [/â€”/g, "—"],
  [/â€“/g, "–"],
  [/â€˜/g, "‘"],
  [/â€™/g, "’"],
  [/â€œ/g, "“"],
  [/â€�/g, "”"],
  [/Ã—/g, "×"],
];

export function normalizeSeoText(input: string): string {
  let out = input;
  for (const [from, to] of MOJIBAKE_REPLACEMENTS) {
    out = out.replace(from, to);
  }
  return out;
}
