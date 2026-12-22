import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Requerido para desplegar en Cloudflare Workers sin plan de Image Resizing de pago
    unoptimized: true,
  },
};

export default nextConfig;
