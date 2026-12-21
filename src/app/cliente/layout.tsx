import Link from 'next/link';
import { getMeuCadastro } from '@/lib/api';
import { campo } from '@/lib/formatar';

export const dynamic = 'force-dynamic';

export default async function ClienteLayout({ children }: { children: React.ReactNode }) {
  // Se a sessão for inválida, getMeuCadastro redireciona para /entrar.
  const cadastro = await getMeuCadastro();
  const nome = String(campo(cadastro, 'nome', 'name', 'razaoSocial', 'email') ?? 'cliente');
  const primeiroNome = nome.split(' ')[0];

  return (
    <main className="area-cliente">
      <aside className="menu-cliente">
        <p className="saudacao">Olá, {primeiroNome}!</p>
        <nav>
          <Link href="/cliente">Minhas ordens de serviço</Link>
          <Link href="/cliente/cadastro">Meu cadastro</Link>
          <Link href="/cliente/senha">Trocar senha</Link>
        </nav>
        <form action="/sair" method="post">
          <button type="submit" className="btn-sair">Sair</button>
        </form>
      </aside>
      <div className="conteudo-cliente">{children}</div>
    </main>
  );
}
