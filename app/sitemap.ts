import type { MetadataRoute } from "next";

// Necessário com `output: export` para gerar /sitemap.xml estaticamente no build.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://lojalabs.com.br/",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...["figurinhas", "cortes-virais", "templates-canva", "fornecedores", "comparar-atacado", "posts-para-loja", "escolher-produto-digital"].map((slug) => ({
      url: `https://lojalabs.com.br/${slug}/`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
