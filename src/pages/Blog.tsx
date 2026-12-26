import { Link, useLocation } from "react-router-dom";
import { Page } from "@/components/Page";
import { day } from "@/lib/account.mjs";
import seo from "@/lib/seo-data.json";
import NotFound from "@/pages/NotFound";
import { posts } from "@/posts";

type Meta = { title: string; description: string; lastmod?: string; published?: string };
const list = Object.entries(seo.routes as Record<string, Meta>).filter(([, m]) => m.published);
// Meio-dia: só a data, à meia-noite UTC, cairia no dia anterior no Brasil.
const Day = ({ iso }: { iso: string }) => <time dateTime={iso}>{day(`${iso}T12:00:00Z`)}</time>;

const Cards = ({ items }: { items: typeof list }) => (
  <ul className="posts">
    {items.map(([path, m]) => (
      <li key={path}>
        <h2><Link to={path}>{m.title}</Link></h2>
        <p>{m.description}</p>
      </li>
    ))}
  </ul>
);

export function Blog() {
  return (
    <Page title="Blog" lead="Guias para jogar com teclado e mouse no celular.">
      <Cards items={list} />
    </Page>
  );
}

export function Post() {
  const path = useLocation().pathname.replace(/\/+$/, "");
  const entry = list.find(([p]) => p === path);
  if (!entry) return <NotFound />;
  const [, m] = entry;
  return (
    <Page title={m.title}>
      <article className="post">
        <p className="source">
          Equipe Nexus QG, <Day iso={m.published!} />{m.lastmod !== m.published && <>. Atualizado em <Day iso={m.lastmod!} /></>}
        </p>
        {posts[path]}
        <aside>
          <p>O Nexus QG Mobile é gratuito por 15 dias, para a primeira conta usada no aparelho.</p>
          <a className="btn" href="/#baixar">Baixar o app</a>
        </aside>
      </article>
      <section className="more" aria-label="Leia também">
        <p>Leia também</p>
        <Cards items={list.filter(([p]) => p !== path)} />
      </section>
    </Page>
  );
}
