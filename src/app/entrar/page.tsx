import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import FormLogin from './FormLogin';

export const metadata: Metadata = { title: 'Entrar' };

export default function EntrarPage() {
  return (
    <main className="pagina-form">
      <div className="caixa caixa-login">
        <div className="caixa-marca">
          <Image src="/logo.png" alt="" width={110} height={60} />
        </div>
        <h1>Área do Cliente</h1>
        <p className="subtitulo">Acompanhe suas ordens de serviço e seus dados.</p>

        <FormLogin />

        <div className="acoes-secundarias">
          <Link href="/esqueci-senha" className="btn-link">Esqueci a senha</Link>
          <div className="divisor"><span>Ainda não é cliente?</span></div>
          <Link href="/cadastro" className="btn-contorno">Cadastrar-se</Link>
        </div>
      </div>
    </main>
  );
}
