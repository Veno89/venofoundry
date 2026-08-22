export const siteName = "Veno Foundry";
export const siteDescription = "Independent Windows apps, developer tools, web products, and dark game projects built and continuously refined by Veno.";
export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://venofoundry.netlify.app");

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).toString();
}