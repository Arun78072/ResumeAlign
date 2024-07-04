/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['img.freepik.com', 'www.freepik.com'],
  },
  // async rewrites() {
  //   return [
  //     {
  //       source: "/api/:path*",
  //       destination: "https://spark.sdnaprod.com/:path*",
  //     },
  //   ];
  // },
};

export default nextConfig;
