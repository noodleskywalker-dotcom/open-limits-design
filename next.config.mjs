/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co"
      }
    ]
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "50mb"
    }
  },
  // Baseline security headers on every response. (No Content-Security-Policy yet: the 3D showroom,
  // the AI assistant and the GoHighLevel handoff load third-party code that a CSP must list first.)
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" }
        ]
      }
    ];
  },
  // Permanent redirects for every URL the old WordPress site (openlimitsdesign.com) lists in its sitemaps,
  // so links and search results keep working after the domain moves to this site.
  async redirects() {
    const map = [
      ["/our-services", "/services"],
      ["/our-services/:path*", "/services"],
      ["/about-us", "/about"],
      ["/portfolio", "/projects"],
      ["/contact-us", "/contact"],
      ["/terms", "/privacy"],
      ["/shop", "/furniture"],
      ["/my-cart", "/furniture"],
      ["/checkout", "/furniture"],
      ["/my-account", "/"],
      ["/blog", "/"],
      ["/blog-2", "/"],
      ["/blog-post-title", "/"],
      ["/wp-admin/:path*", "/"],
      ["/wp-login.php", "/"],
      ["/feed", "/"],
      // Yoast sitemap addresses already submitted to search engines
      ["/sitemap_index.xml", "/sitemap.xml"],
      ["/page-sitemap.xml", "/sitemap.xml"],
      ["/post-sitemap.xml", "/sitemap.xml"]
    ];
    return map.map(([source, destination]) => ({ source, destination, permanent: true }));
  }
};

export default nextConfig;
