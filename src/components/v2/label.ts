// The content files hold their labels in capitals (the current design sets them that way).
// This version sets labels in sentence case: turned here, so the copy stays in one place.
export const label = (s: string) =>
  s.toLowerCase().replace(/(^|[\s-])(\p{L})/gu, (_, a, b) => a + b.toUpperCase()).replace(/ (Und|And|The|For|Of) /g, (m) => m.toLowerCase()).replace(/^Ai-/, "AI-");
