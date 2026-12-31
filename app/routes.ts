import { type RouteConfig, index, route } from "@react-router/dev/routes";

// Kısıt: her sayfa tek tek yazılır. Her adresi yakalayan rota /404'ü de
// yakalar, 404.html yanlış sayfayı çizer; bilinmeyen adres "*"a düşmelidir.
export default [index("routes/home.tsx"), route("*", "routes/not_found.tsx")] satisfies RouteConfig;
