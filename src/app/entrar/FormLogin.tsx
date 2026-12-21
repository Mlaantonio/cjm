'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { mensagemDeErro } from '@/lib/mensagemDeErro';

export default function FormLogin() {
  const router = useRouter();
  const [erro, setErro] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro('');
    setEnviando(true);
    const form = new FormData(e.currentTarget);

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ email: form.get('email'), senha: form.get('senha') }),
      });
      if (!res.ok) {
        setErro(await mensagemDeErro(res, 'E-mail ou senha inválidos.'));
        return;
      }
      router.replace('/cliente');
      router.refresh();
    } catch {
      setErro('Não foi possível conectar. Tente novamente em instantes.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="form">
      <label>
        E-mail
        <input name="email" type="email" autoComplete="email" placeholder="seu@email.com" required />
      </label>
      <label>
        Senha
        <span className="campo-senha">
          <input name="senha" type={mostrarSenha ? 'text' : 'password'} autoComplete="current-password" required />
          <button
            type="button"
            className="btn-mostrar"
            onClick={() => setMostrarSenha((v) => !v)}
            aria-label={mostrarSenha ? 'Ocultar senha' : 'Mostrar senha'}
          >
            {mostrarSenha ? 'Ocultar' : 'Mostrar'}
          </button>
        </span>
      </label>
      {erro && <p className="erro" role="alert">{erro}</p>}
      <button type="submit" className="btn-secondary btn-largo" disabled={enviando}>
        {enviando ? 'Entrando…' : 'Entrar'}
      </button>
    </form>
  );
}
