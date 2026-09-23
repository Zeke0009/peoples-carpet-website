/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Static export: the site has no server-side features left (the enquiry form was
  // replaced with direct WhatsApp/email links), so it builds to plain HTML/CSS/JS in
  // `out/` and can be hosted on Cloudflare Pages, Netlify, GitHub Pages, or any static host.
  output: "export",
  images: {
    // No image-optimization server exists on static hosting, so images are served as-is.
    // Export photographs already sized/compressed for the web (see public/images/README.md).
    unoptimized: true,
  },
};

export default nextConfig;
