import { Page } from "@/components/Page";
import { FeatureCard } from "@/components/FeatureGrid";
import { features, groups, type FeatureGroup } from "@/lib/site";

export default function Features() {
  return (
    <Page wide title="Funcionalidades" lead="Voz e screen share, chat para gamers, tickets, níveis e moderação: tudo já vem no servidor, sem bots e sem plano premium.">
      <div className="space-y-14">
        {(Object.keys(groups) as FeatureGroup[]).map((g) => (
          <section key={g} aria-labelledby={`g-${g}`}>
            <h2 id={`g-${g}`} className="text-2xl font-bold mb-5">{groups[g]}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {features.filter((f) => f.group === g).map((f) => (
                <FeatureCard key={f.title} f={f} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </Page>
  );
}
