import { Page } from "@/components/Page";
import { useInfluencers } from "@/lib/useAppData";

export default function Influencers() {
  const people = useInfluencers();
  return (
    <Page wide title="Influenciadores" lead="Quem joga com o Nexus QG Mobile e mostra como é na prática.">
      {people.length ? (
        <ul className="people">
          {people.map((p) => (
            <li key={p.name}>
              {p.photo
                ? <img src={`${p.photo}?width=160`} alt="" width="72" height="72" loading="lazy" />
                : <span className="initial" aria-hidden="true">{p.name[0].toUpperCase()}</span>}
              <h2>{p.name}</h2>
              {p.bio && <p>{p.bio}</p>}
              <div>
                {p.links.map((l) => (
                  <a key={l.name} href={l.url} target="_blank" rel="noopener sponsored" aria-label={`${l.name} de ${p.name}`}>{l.name}</a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground">Os primeiros perfis vão aparecer aqui.</p>
      )}
      <p className="mt-10 max-w-2xl text-sm text-muted-foreground">
        Os influenciadores recebem acesso gratuito ao aplicativo para criar conteúdo. A opinião é de cada um.
      </p>
    </Page>
  );
}
