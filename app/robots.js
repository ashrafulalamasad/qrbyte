const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://qrbyte.vercel.app"
).replace(/\/$/, "");

export const dynamic = "force-static";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/admin/", "/api/admin", "/private", "/private/"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
