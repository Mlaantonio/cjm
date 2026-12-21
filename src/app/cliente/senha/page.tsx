import type { Metadata } from 'next';
import FormTrocarSenha from './FormTrocarSenha';

export const metadata: Metadata = { title: 'Trocar senha' };

export default function TrocarSenhaPage() {
  return (
    <>
      <h1>Trocar senha</h1>
      <FormTrocarSenha />
    </>
  );
}
