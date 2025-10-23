/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    // We use standard <img> tags, but this avoids any accidental Next Image optimization
    images: { unoptimized: true },
    output: 'standalone'
};

module.exports = nextConfig;

