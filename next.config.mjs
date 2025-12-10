import createNextIntlPlugin from "next-intl/plugin";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/webp'], // Включаем WebP
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
    dangerouslyAllowSVG: true,
  },
  // Оптимизации для сборки с низким объемом памяти
  experimental: {
    // Уменьшаем количество воркеров для сборки
    workerThreads: false,
    cpus: 1,
  },
  // Отключаем минификацию SWC для экономии памяти (можно включить после успешной сборки)
  swcMinify: false,
  // Оптимизация webpack для низкого потребления памяти
  webpack: (config, { isServer }) => {
    // Уменьшаем параллелизм
    config.parallelism = 1;
    
    // Оптимизация для production сборки
    if (!isServer) {
      config.optimization = {
        ...config.optimization,
        minimize: false, // Временно отключаем минификацию
      };
    }
    
    return config;
  },
};

export default createNextIntlPlugin()(nextConfig);
