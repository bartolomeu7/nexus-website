import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FeatureCard } from "@/components/FeatureGrid";
import { Signature } from "@/components/Brand";
import { faq, features, steps } from "@/lib/site";

export default function Home() {
  return (
    <>
      <section className="bg-hero relative overflow-hidden">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container relative py-20 md:py-28 text-center flex flex-col items-center gap-7">
          <img src="/brand/mobile.svg" alt="" aria-hidden="true" width={108} height={108} className="logo-glow h-28 w-28" />
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight max-w-3xl">
            Nexus QG <span className="text-accent">Mobile</span>
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Mobilador para Android: jogue no celular com teclado e mouse, com controles prontos para Free Fire, PUBG Mobile e Call of Duty Mobile.
          </p>
          <p className="rounded-full border border-accent/50 px-5 py-2 text-sm font-semibold text-accent">Download em breve</p>
        </div>
      </section>

      <section id="recursos" className="container py-16 scroll-mt-16" aria-labelledby="h-recursos">
        <h2 id="h-recursos" className="text-3xl font-bold text-center mb-10">Recursos</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <FeatureCard key={f.title} f={f} />
          ))}
        </div>
      </section>

      <section id="ativar" className="container py-16 scroll-mt-16" aria-labelledby="h-ativar">
        <h2 id="h-ativar" className="text-3xl font-bold text-center mb-10">Como ativar sem root</h2>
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
        <h2 id="h-duvidas" className="text-3xl font-bold text-center mb-8">Dúvidas</h2>
        <Accordion type="single" collapsible className="w-full">
          {faq.map((f, i) => (
            <AccordionItem key={f.q} value={`q${i}`}>
              <AccordionTrigger className="text-left text-base">{f.q}</AccordionTrigger>
              <AccordionContent forceMount className="text-muted-foreground leading-relaxed">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <Signature className="mt-14" />
      </section>
    </>
  );
}
