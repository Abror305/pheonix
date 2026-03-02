/** @type {import('next').NextConfig} */
const remotePatterns = [
  "donttakefake.com",
  "img.freepik.com",
  "www.shutterstock.com",
  "www.specodegda.ru",
  "encrypted-tbn0.gstatic.com",
  "example.com",
  "frankfurt.apollo.olxcdn.com",
  "black-phoenixx-backend.onrender.com",
].map((hostname) => ({ protocol: "https", hostname }));

const nextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns,
  },
};

export default nextConfig;
