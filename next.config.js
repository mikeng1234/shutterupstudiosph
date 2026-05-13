/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Tree-shakes large icon packs & UI libs into per-icon imports automatically.
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
  async headers() {
    const securityHeaders = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
      },
      // CSP allows next/image optimization, inline styles for Tailwind/CSS-in-JS,
      // and the Facebook external link. Tighten further once a real backend lands.
      {
        key: "Content-Security-Policy",
        value: [
          "default-src 'self'",
          "img-src 'self' data: blob: https://images.unsplash.com https://*.supabase.co https://res.cloudinary.com",
          "media-src 'self'",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "font-src 'self' https://fonts.gstatic.com data:",
          "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
          "frame-ancestors 'self'",
          "form-action 'self' mailto:",
          "base-uri 'self'",
          "object-src 'none'",
        ].join("; "),
      },
    ];
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  images: {
    // Serve AVIF first, then WebP, then fall back. Browsers without modern
    // format support get the original JPEG.
    formats: ["image/avif", "image/webp"],
    // Smaller `sizes` buckets the optimizer renders into. Defaults are fine,
    // but pruning unused ones reduces build time + cache footprint.
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920],
    imageSizes: [64, 96, 128, 256, 384, 512],
    // Cache optimized images on the edge for a full year (immutable URLs).
    minimumCacheTTL: 60 * 60 * 24 * 365,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "*.supabase.co" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
  // Strip `console.log` from production bundles (keeps warn/error).
  compiler: {
    removeConsole: process.env.NODE_ENV === "production"
      ? { exclude: ["error", "warn"] }
      : false,
  },
};

module.exports = nextConfig;
