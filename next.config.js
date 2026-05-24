/** @type {import('next').NextConfig} */
const nextConfig = {
  // 转译 AMIS 相关包（amis 为 ESM 格式，需要转译）
  transpilePackages: ['amis', 'amis-core', 'amis-ui'],

  reactStrictMode: true,
};

module.exports = nextConfig;
