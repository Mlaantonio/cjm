import type { Metadata } from 'next';
import { getMeuCadastro } from '@/lib/api';
import { linkWhatsApp } from '@/lib/contato';
import TabelaDados from '@/components/TabelaDados';

export const metadata: Metadata = { title: 'Meu cadastro' };

export default async function MeuCadastroPage() {
  const cadastro = await getMeuCadastro();

  return (
    <>
      <h1>Meu cadastro</h1>
      <TabelaDados dados={cadastro} />
      <p className="nota">
        Algum dado errado?{' '}
        <a href={linkWhatsApp('Olá! Preciso atualizar meus dados cadastrais na CJM Infocell.')} target="_blank" rel="noopener noreferrer">
          Peça a atualização pelo WhatsApp
        </a>
        .
      </p>
    </>
  );
}
