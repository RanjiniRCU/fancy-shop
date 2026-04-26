/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/shop",
        destination: "/products",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/photo-*",
      },
      // Vecteezy (and their static CDN) — allow product images from admin-added URLs
      { protocol: "https", hostname: "www.vecteezy.com", pathname: "/**" },
      { protocol: "https", hostname: "vecteezy.com", pathname: "/**" },
      { protocol: "https", hostname: "static.vecteezy.com", pathname: "/**" },
      { protocol: "https", hostname: "images.vecteezy.com", pathname: "/**" },
    ],
  },
};

export default nextConfig;
