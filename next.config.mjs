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
      ["/feed", "/"]
    ];
    return map.map(([source, destination]) => ({ source, destination, permanent: true }));
  }
};

export default nextConfig;
