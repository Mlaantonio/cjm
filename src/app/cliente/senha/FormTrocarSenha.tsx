'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { mensagemDeErro } from '@/lib/mensagemDeErro';

const TAMANHO_MINIMO = 8;

export default function FormTrocarSenha() {
  const router = useRouter();
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState(false);
  const [enviando, setEnviando] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    const senhaAntiga = String(form.get('senhaAntiga'));
    const senhaNova = String(form.get('senhaNova'));
    setErro('');
    setSucesso(false);

    if (senhaNova.length < TAMANHO_MINIMO) return setErro(`A nova senha precisa ter pelo menos ${TAMANHO_MINIMO} caracteres.`);
    if (senhaNova !== form.get('confirmacao')) return setErro('A confirmação não confere com a nova senha.');
    if (senhaNova === senhaAntiga) return setErro('A nova senha precisa ser diferente da atual.');

    setEnviando(true);
    try {
      const res = await fetch('/api/cliente/trocar-senha', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ senhaAntiga, senhaNova }),
      });
      if (res.status === 401) {
        router.replace('/entrar');
        return;
      }
      if (!res.ok) {
        setErro(await mensagemDeErro(res, 'Não foi possível trocar a senha. Confira a senha atual.'));
        return;
      }
      formEl.reset();
      setSucesso(true);
    } catch {
      setErro('Não foi possível conectar. Tente novamente em instantes.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="form form-estreito">
      <label>
        Senha atual
        <input name="senhaAntiga" type="password" autoComplete="current-password" required />
      </label>
      <label>
        Nova senha
        <input name="senhaNova" type="password" autoComplete="new-password" minLength={TAMANHO_MINIMO} required />
      </label>
      <label>
        Confirme a nova senha
        <input name="confirmacao" type="password" autoComplete="new-password" required />
      </label>
      {erro && <p className="erro" role="alert">{erro}</p>}
      {sucesso && <p className="sucesso" role="status">Senha alterada com sucesso.</p>}
      <button type="submit" className="btn-secondary" disabled={enviando}>
        {enviando ? 'Salvando…' : 'Salvar nova senha'}
      </button>
    </form>
  );
}
