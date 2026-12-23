import { cpSync } from "node:fs";

for (const slug of ["figurinhas", "fornecedores", "templates-canva", "cortes-virais"]) {
  const source = slug === "fornecedores" ? "fornecedores/out" : slug;
  cpSync("ofertas/" + source, "out/" + slug, { recursive: true });
}
