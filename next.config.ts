import type { NextConfig } from 'next';

const apiUrl = process.env.CJM_API_URL?.replace(/\/$/, '');

if (!apiUrl) {
  console.warn('[next.config] CJM_API_URL não definida: as chamadas para /api/* não serão encaminhadas.');
}

const nextConfig: NextConfig = {
  // O navegador chama /api/* no próprio domínio do site e o Next encaminha para a CJM API.
  // Assim o cookie HttpOnly da sessão fica no domínio do site (sem CORS nem cookie de terceiros).
  async rewrites() {
    if (!apiUrl) return [];
    return [{ source: '/api/:path*', destination: `${apiUrl}/api/:path*` }];
  },
};

export default nextConfig;
