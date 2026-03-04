/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Görseller /public/images/ klasöründen sunulacak (yerel)
    // Harici kaynak eklenmesi gerekirse buraya domain ekleyin
    unoptimized: false,
  },
}

module.exports = nextConfig
