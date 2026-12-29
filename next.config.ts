import type { NextConfig } from "next";

// Un deploy con emuladores renderiza el sitio contra 127.0.0.1 (vacío): mejor fallar el build.
if (process.env.NETLIFY === "true" && process.env.NEXT_PUBLIC_USE_EMULATORS === "true") {
  throw new Error("NEXT_PUBLIC_USE_EMULATORS=true en Netlify: debe ser false en producción.");
}

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // La lista de inscritos solo se consulta en el panel, con sesión. Las direcciones públicas
  // anteriores (/inscritos y /inscritos/excel) llevan allá; temporal para que no quede en caché.
  async redirects() {
    return [{ source: "/inscritos/:path*", destination: "/admin/inscritos", permanent: false }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
