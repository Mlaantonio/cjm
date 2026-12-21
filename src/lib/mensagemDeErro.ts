/** Extrai a mensagem de erro de uma resposta da API ({ erro }, { error } ou { message }). */
export async function mensagemDeErro(res: Response, padrao: string): Promise<string> {
  try {
    const corpo = (await res.json()) as Record<string, unknown>;
    const msg = corpo.erro ?? corpo.error ?? corpo.message ?? corpo.mensagem;
    if (typeof msg === 'string' && msg.trim()) return msg;
  } catch {
    // corpo não é JSON
  }
  return padrao;
}
