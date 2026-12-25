import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FeatureCard } from "@/components/FeatureGrid";
import { PlayableHero } from "@/components/PlayableHero";
import { faq, features, steps } from "@/lib/site";

export default function Home() {
  return (
    <>
      <PlayableHero />

      <section id="recursos" className="container py-16 scroll-mt-16" aria-labelledby="h-recursos">
        <h2 id="h-recursos" className="font-display text-3xl font-bold text-center mb-10">Recursos</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <FeatureCard key={f.title} f={f} />
          ))}
        </div>
      </section>

      <section id="ativar" className="container py-16 scroll-mt-16" aria-labelledby="h-ativar">
        <h2 id="h-ativar" className="font-display text-3xl font-bold text-center mb-10">Como ativar sem root</h2>
        <ol className="grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-border bg-card/60 p-6">
              <span className="text-sm font-bold text-accent">Passo {i + 1}</span>
              <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="duvidas" className="container py-16 max-w-3xl scroll-mt-16" aria-labelledby="h-duvidas">
        <h2 id="h-duvidas" className="font-display text-3xl font-bold text-center mb-8">Dúvidas</h2>
        <Accordion type="single" collapsible className="w-full">
          {faq.map((f, i) => (
            <AccordionItem key={f.q} value={`q${i}`}>
              <AccordionTrigger className="text-left text-base">{f.q}</AccordionTrigger>
              <AccordionContent forceMount className="text-muted-foreground leading-relaxed">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </>
  );
}
