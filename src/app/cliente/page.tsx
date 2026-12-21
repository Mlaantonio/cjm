import type { Metadata } from 'next';
import { getMinhasOs } from '@/lib/api';
import { campo, valor } from '@/lib/formatar';
import { linkWhatsApp } from '@/lib/contato';
import TabelaDados from '@/components/TabelaDados';

export const metadata: Metadata = { title: 'Minhas ordens de serviço' };

export default async function MinhasOsPage() {
  const ordens = await getMinhasOs();

  return (
    <>
      <div className="cabecalho-pagina">
        <h1>Minhas ordens de serviço</h1>
        <a
          className="btn-primary"
          href={linkWhatsApp('Olá! Sou cliente da CJM Infocell e gostaria de solicitar um orçamento/serviço.')}
          target="_blank"
          rel="noopener noreferrer"
        >
          Solicitar orçamento
        </a>
      </div>

      {ordens.length === 0 ? (
        <p className="vazio">Você ainda não tem ordens de serviço.</p>
      ) : (
        <ul className="lista-os">
          {ordens.map((os, i) => {
            const numero = campo(os, 'numero', 'numeroOs', 'codigo', 'id');
            const status = campo(os, 'status', 'situacao');
            return (
              <li key={String(numero ?? i)} className="card-os">
                <div className="card-os-topo">
                  <h2>OS {numero !== undefined ? `nº ${valor(numero)}` : i + 1}</h2>
                  {status !== undefined && <span className="status">{valor(status)}</span>}
                </div>
                <TabelaDados dados={os} />
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
