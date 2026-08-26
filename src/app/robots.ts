import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/login", "/register", "/forgot-password"],
        disallow: [
          "/dashboard",
          "/courses",
          "/achievements",
          "/students",
          "/verify-email",
          "/reset-password",
        ],
      },
      {
        userAgent: ["GPTBot", "CCBot", "ClaudeBot", "Google-Extended", "Bytespider", "PerplexityBot"],
        disallow: "/",
      },
    ],
  };
}
