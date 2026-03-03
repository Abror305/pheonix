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
  "i.scdn.co",            // Spotify image
  "via.placeholder.com",  // placeholder
  "localhost",            // local image
  "res.cloudinary.com",
  "www.gazeta.uz",
  "yt3.googleusercontent.com", // YouTube profil rasm host
].map((hostname) => ({ protocol: "https", hostname }));

const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns,
  },
  experimental: {
    appDir: true,
  },
};

module.exports = nextConfig;