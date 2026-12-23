const nextConfig = {
  output: "export",
  basePath: "/fornecedores",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: process.cwd() },
};

export default nextConfig;
