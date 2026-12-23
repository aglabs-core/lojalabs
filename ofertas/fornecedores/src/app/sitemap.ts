import type { MetadataRoute } from "next";
import { SLUGS_COM_PAGINA } from "@/data/paginas";
import { url } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const agora = new Date();
  return [
    { url: url("/"), lastModified: agora, changeFrequency: "monthly", priority: 1 },
    ...SLUGS_COM_PAGINA.map((s) => ({
      url: url(`/${s}`),
      lastModified: agora,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
