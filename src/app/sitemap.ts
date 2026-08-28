import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://thepadelrange.com";

  const routes = [
    "",
    "/matches/create",
    "/matches",
    "/ladder",
    "/rankings",
    "/standings",
    "/coaching",
    "/events",
    "/facilities",
    "/membership",
    "/shop",
    "/about",
    "/gallery",
    "/news",
    "/faq",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "daily" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  return routes;
}
