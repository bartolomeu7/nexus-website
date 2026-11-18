import { Page } from "@/components/Page";
import { legal } from "@/content/legal";

/** Textos jurídicos vêm de nexus-qg/legal/*.html (conteúdo próprio, estático e confiável), via scripts/sync-legal.mjs. */
function Doc({ kind, title }: { kind: "terms" | "privacy"; title: string }) {
  const d = legal[kind];
  return (
    <Page title={title} lead={d.updated}>
      <article
        className="space-y-3 leading-relaxed text-[#c9cdd8] [&_h2]:text-foreground [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:mt-8 [&_h2]:mb-1 [&_a]:text-[#8f84ff] [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_li]:my-1 [&_.aviso]:rounded-lg [&_.aviso]:border [&_.aviso]:border-border [&_.aviso]:bg-card [&_.aviso]:p-3 [&_.aviso]:text-sm"
        dangerouslySetInnerHTML={{ __html: d.html }}
      />
    </Page>
  );
}

export const Terms = () => <Doc kind="terms" title="Termos de uso" />;
export const Privacy = () => <Doc kind="privacy" title="Política de privacidade" />;
