import { useCallback, useEffect, useState } from "react";
import { fileSize, type Material } from "@/lib/influencer.mjs";
import { OFFLINE } from "@/lib/useApi";

/** Os endereços vencem em algumas horas: a lista é buscada de novo a cada vez que a aba abre. */
export function Materials({ load }: { load: () => Promise<Material[]> }) {
  const [items, setItems] = useState<Material[] | null>(null);
  const [failed, setFailed] = useState(false);
  const fetchAll = useCallback(() => {
    setFailed(false);
    load().then(setItems, () => setFailed(true));
  }, [load]);
  useEffect(fetchAll, [fetchAll]);

  if (failed) return <p role="alert">{OFFLINE} <button type="button" onClick={fetchAll}>Tentar de novo</button></p>;
  if (!items) return <p role="status">Carregando...</p>;
  const kinds = [...new Set(items.map((m) => m.kind))];
  return (
    <div className="mats">
      <h2>Materiais para criar conteúdo</h2>
      <p>{items.length ? "Baixe e use nos seus vídeos, nas lives e nas suas redes." : "Ainda não há materiais. Quando chegarem, você baixa por aqui."}</p>
      {kinds.map((kind) => (
        <section key={kind} aria-label={kind}>
          <h3>{kind}</h3>
          <ul>
            {items.filter((m) => m.kind === kind).map((m) => (
              <li key={m.id} className="card">
                {m.preview && <img src={m.preview} alt="" loading="lazy" />}
                <h4>{m.title}</h4>
                {m.notes && <p>{m.notes}</p>}
                <small>{m.file}, {fileSize(m.size)}</small>
                {m.url ? <a className="btn sm" href={m.url} aria-label={`Baixar ${m.title}`}>Baixar</a> : <p>Este arquivo está fora do ar.</p>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
