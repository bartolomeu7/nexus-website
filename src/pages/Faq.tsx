import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Page } from "@/components/Page";
import { faq, site } from "@/lib/site";

export default function Faq() {
  return (
    <Page title="Perguntas frequentes" lead="As dúvidas mais comuns sobre o Nexus QG, a alternativa ao Discord para a comunidade gamer brasileira.">
      <Accordion type="single" collapsible className="w-full">
        {faq.map((f, i) => (
          <AccordionItem key={f.q} value={`q${i}`}>
            <AccordionTrigger className="text-left text-base">{f.q}</AccordionTrigger>
            <AccordionContent forceMount className="text-muted-foreground leading-relaxed">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <p className="mt-10 text-sm text-muted-foreground">
        Não achou o que procurava?{" "}
        {site.contactEmail ? (
          <>
            Escreva para <a className="text-[#8f84ff] underline underline-offset-4" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
          </>
        ) : (
          <>Use a opção Denunciar ou Ajuda dentro do app. O e-mail de contato será divulgado aqui.</>
        )}
      </p>
    </Page>
  );
}
