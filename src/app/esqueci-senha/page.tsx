import type { Metadata } from 'next';
import Link from 'next/link';
import FormWhatsApp from '@/components/FormWhatsApp';

export const metadata: Metadata = { title: 'Esqueci a senha' };

export default function EsqueciSenhaPage() {
  return (
    <main className="pagina-form">
      <div className="caixa">
        <h1>Esqueci a senha</h1>
        <p className="subtitulo">
          Informe o e-mail da sua conta. Vamos confirmar seus dados pelo WhatsApp e enviar uma nova senha.
        </p>
        <FormWhatsApp
          titulo="Olá! Esqueci a senha da Área do Cliente da CJM Infocell."
          textoBotao="Solicitar nova senha"
          campos={[
            { nome: 'email', rotulo: 'E-mail cadastrado', tipo: 'email', autoComplete: 'email', obrigatorio: true },
            { nome: 'nome', rotulo: 'Nome completo', autoComplete: 'name', obrigatorio: true },
          ]}
        />
        <div className="acoes-secundarias">
          <Link href="/entrar" className="btn-link">← Voltar para o login</Link>
        </div>
      </div>
    </main>
  );
}
