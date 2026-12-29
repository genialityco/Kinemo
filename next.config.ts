import type { NextConfig } from "next";

// Un deploy con emuladores renderiza el sitio contra 127.0.0.1 (vacío): mejor fallar el build.
if (process.env.NETLIFY === "true" && process.env.NEXT_PUBLIC_USE_EMULATORS === "true") {
  throw new Error("NEXT_PUBLIC_USE_EMULATORS=true en Netlify: debe ser false en producción.");
}

// La vista previa de la rama `stage` muestra los textos 2027 desde el código, sin tocar la base de datos.
// En producción queda vacío y todo sale de lo publicado en el panel.
const muestra2027 = process.env.MUESTRA_2027 === "1" || (process.env.NETLIFY === "true" && process.env.CONTEXT !== "production" && process.env.HEAD === "stage");

const nextConfig: NextConfig = {
  env: { MUESTRA_2027: muestra2027 ? "1" : "" },
  cacheComponents: true,
  partialPrefetching: true,
  // La lista de inscritos solo se consulta en el panel, con sesión. Las direcciones públicas
  // anteriores (/inscritos y /inscritos/excel) llevan allá; temporal para que no quede en caché.
  async redirects() {
    return [
      { source: "/inscritos/:path*", destination: "/admin/inscritos", permanent: false },
      // La producción de eventos ahora la lleva Gen.Lab, en el sitio de Geniality.
      { source: "/eventos", destination: "https://geniality.com.co/gen-lab/", permanent: false },
    ];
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
