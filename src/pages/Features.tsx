import { Page } from "@/components/Page";
import { features } from "@/lib/site";

export default function Features() {
  return (
    <Page wide title="Recursos" lead="Tudo o que o Nexus QG Mobile faz, com os mesmos nomes que aparecem no aplicativo.">
      <div className="feats">
        {features.map((group) => (
          <section key={group.title}>
            <h2>{group.title}</h2>
            <dl>{group.items.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
          </section>
        ))}
      </div>
      <div className="acts"><a className="btn" href="/#baixar">Baixar grátis</a><a className="btn line" href="/ajuda">Aprender a usar</a></div>
    </Page>
  );
}
