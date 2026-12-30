export const siteUrl = new URL("https://codeblueprint.vercel.app");

export function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).toString();
}
