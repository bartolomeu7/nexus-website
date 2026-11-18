import { Page } from "@/components/Page";
import { legal } from "@/content/legal";
import { site } from "@/lib/site";

const tbd = (t: string) => `<em>${t} (a definir)</em>`;
/** Preenche os campos [entre colchetes] do texto-base com a configuracao do site; o que faltar vira "(a definir)" visivel, sem colchetes. */
function fill(html: string) {
  const mail = site.contactEmail ? `<a href="mailto:${site.contactEmail}">${site.contactEmail}</a>` : tbd("e-mail de contato");
  const repo = site.repoUrl ? `<a href="${site.repoUrl}" rel="noopener">${site.repoUrl}</a>` : tbd("link do repositório");
  return html
    .replace(/<p class='aviso'>[\s\S]*?<\/p>/, "<p class='aviso'>Este documento pode ser atualizado. A data da última revisão está no topo da página.</p>")
    .replace(/\[E-MAIL DE CONTATO\]/g, () => mail)
    .replace(/\[NOME DO RESPONSÁVEL\]/g, () => site.legalName || tbd("responsável pelo Nexus QG"))
    .replace(/\[LINK DO REPOSITÓRIO\]/g, () => repo)
    .replace(/\[PRAZO[^\]]*\]/, "30 dias");
}

/** Textos jurídicos vêm de nexus-qg/legal/*.html (conteúdo próprio, estático e confiável), via scripts/sync-legal.mjs. */
function Doc({ kind, title }: { kind: "terms" | "privacy"; title: string }) {
  const d = legal[kind];
  return (
    <Page title={title} lead={d.updated}>
      <article
        className="space-y-3 leading-relaxed text-[#c9cdd8] [&_h2]:text-foreground [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:mt-8 [&_h2]:mb-1 [&_a]:text-[#8f84ff] [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_li]:my-1 [&_.aviso]:rounded-lg [&_.aviso]:border [&_.aviso]:border-border [&_.aviso]:bg-card [&_.aviso]:p-3 [&_.aviso]:text-sm"
        dangerouslySetInnerHTML={{ __html: fill(d.html) }}
      />
    </Page>
  );
}

export const Terms = () => <Doc kind="terms" title="Termos de uso" />;
export const Privacy = () => <Doc kind="privacy" title="Política de privacidade" />;
