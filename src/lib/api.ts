import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

/** Dados genéricos devolvidos pela CJM API. */
export type Registro = Record<string, unknown>;

function apiBase(): string {
  const base = process.env.CJM_API_URL?.replace(/\/$/, '');
  if (!base) throw new Error('CJM_API_URL não está definida (veja .env.example).');
  return base;
}

/**
 * GET autenticado feito no servidor: repassa o cookie de sessão do cliente para a CJM API.
 * Se a sessão não for válida, manda o cliente para /entrar.
 */
async function apiGet<T>(path: string): Promise<T> {
  const cookieHeader = (await cookies()).toString();
  const res = await fetch(`${apiBase()}${path}`, {
    headers: { cookie: cookieHeader, accept: 'application/json' },
    cache: 'no-store',
  });

  if (res.status === 401 || res.status === 403) redirect('/entrar');
  if (!res.ok) throw new Error(`A CJM API respondeu ${res.status} em ${path}.`);
  return (await res.json()) as T;
}

/** Cadastro do cliente logado (memorizado por requisição: layout e página compartilham a mesma chamada). */
export const getMeuCadastro = cache(async (): Promise<Registro> => {
  const data = await apiGet<unknown>('/api/cliente/meu-cadastro');
  return desembrulhar(data);
});

/** Ordens de serviço (tbos) do cliente logado. */
export const getMinhasOs = cache(async (): Promise<Registro[]> => {
  const data = await apiGet<unknown>('/api/cliente/minhas-os');
  if (Array.isArray(data)) return data as Registro[];
  // Aceita respostas no formato { os: [...] } / { data: [...] }.
  if (data && typeof data === 'object') {
    const lista = Object.values(data).find(Array.isArray);
    if (lista) return lista as Registro[];
  }
  return [];
});

/** Aceita { ... } ou { cliente: { ... } } / { data: { ... } }. */
function desembrulhar(data: unknown): Registro {
  if (!data || typeof data !== 'object') return {};
  const obj = data as Registro;
  const chaves = Object.keys(obj);
  if (chaves.length === 1 && obj[chaves[0]] && typeof obj[chaves[0]] === 'object' && !Array.isArray(obj[chaves[0]])) {
    return obj[chaves[0]] as Registro;
  }
  return obj;
}
