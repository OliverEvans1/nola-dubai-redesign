/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static.wixstatic.com",
        pathname: "/media/**"
      }
    ]
  },
  async redirects() {
    return [
      { source: "/citywalk", destination: "/city-walk", permanent: true },
      { source: "/menu", destination: "/menus?venue=city-walk", permanent: true },
      { source: "/reservation", destination: "/reservations", permanent: true },
      { source: "/booknow", destination: "/reservations", permanent: true },
      { source: "/festiveseason", destination: "/festive-season", permanent: true }
    ];
  }
};

export default nextConfig;
