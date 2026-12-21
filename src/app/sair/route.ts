import { NextResponse, type NextRequest } from 'next/server';

/**
 * Logout. A CJM API ainda não tem /api/logout, então o site apaga os cookies do próprio domínio
 * (o cookie de sessão fica no domínio do site graças ao proxy de /api/*).
 * Quando a API ganhar um endpoint de logout, chame-o aqui também.
 */
export function POST(request: NextRequest) {
  const response = NextResponse.redirect(new URL('/entrar', request.url), 303);
  for (const { name } of request.cookies.getAll()) {
    response.cookies.set(name, '', { path: '/', maxAge: 0 });
  }
  return response;
}
