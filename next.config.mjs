/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ['bcryptjs', 'jsonwebtoken', 'better-sqlite3'],
};

export default nextConfig;
