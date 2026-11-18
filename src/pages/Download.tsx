import { Download as DownloadIcon, Monitor, Cpu, HardDrive, Wifi } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { site } from "@/lib/site";
import { Page } from "@/components/Page";

const reqs = [
  { icon: Monitor, t: "Sistema", d: "Windows 10 ou 11, 64 bits" },
  { icon: Cpu, t: "Processador e memória", d: "Dois núcleos ou mais, 4 GB de RAM (8 GB recomendado)" },
  { icon: HardDrive, t: "Espaço em disco", d: "Cerca de 500 MB livres" },
  { icon: Wifi, t: "Internet", d: "Conexão estável. Para compartilhar tela em 1080p, 10 Mbps de envio" },
];

const steps = [
  "Baixe o instalador e dê dois cliques no arquivo.",
  "Siga o instalador. Ele instala só para o seu usuário, sem pedir administrador.",
  "Abra o Nexus QG, crie sua conta (ou entre) e crie ou entre em um servidor com um convite.",
  "Para jogar com voz, entre em uma sala de voz e permita o microfone quando o Windows perguntar.",
];

export default function Download() {
  return (
    <Page title="Baixar o Nexus QG" lead="Baixe grátis o chat e servidor de voz para jogos: em português, para Windows 10 e 11, com atualização automática.">
      <div className="rounded-2xl border border-primary/40 bg-hero p-8 text-center flex flex-col items-center gap-4">
        <a href={site.downloadUrl} className={`${buttonVariants({ size: "lg" })} glow text-base`} download>
          <DownloadIcon className="mr-2 h-5 w-5" aria-hidden="true" /> Baixar para Windows
        </a>
        <p className="text-sm text-muted-foreground">
          Nexus QG {site.version} • instalador .exe • {site.sizeMb} MB
        </p>
        <p className="text-sm text-muted-foreground">
          Prefere não instalar?{" "}
          <a href={site.webAppUrl} className="text-[#8f84ff] underline underline-offset-4">Use pelo navegador</a>.
        </p>
      </div>

      <section aria-labelledby="h-req" className="mt-12">
        <h2 id="h-req" className="text-2xl font-bold mb-4">Requisitos mínimos</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {reqs.map(({ icon: Icon, t, d }) => (
            <li key={t} className="flex gap-3 rounded-xl border border-border bg-card/60 p-4">
              <Icon className="h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="font-semibold">{t}</p>
                <p className="text-sm text-muted-foreground">{d}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="h-steps" className="mt-12">
        <h2 id="h-steps" className="text-2xl font-bold mb-4">Como instalar</h2>
        <ol className="space-y-3">
          {steps.map((s, i) => (
            <li key={s} className="flex gap-4 items-start">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground font-bold" aria-hidden="true">{i + 1}</span>
              <p className="pt-1">{s}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="h-warn" className="mt-12 rounded-xl border border-border bg-card/60 p-5 text-sm text-muted-foreground">
        <h2 id="h-warn" className="text-base font-semibold text-foreground mb-1">O Windows mostrou um aviso?</h2>
        <p>
          Enquanto o instalador ainda não tem assinatura digital de um fornecedor pago, o SmartScreen pode exibir “O Windows protegeu o seu computador”. Clique em <strong>Mais informações</strong> e depois em <strong>Executar assim mesmo</strong>. Baixe sempre só deste site.
        </p>
      </section>

      <p className="mt-10 text-sm text-muted-foreground">
        Dúvidas? Veja o <Link to="/faq" className="text-[#8f84ff] underline underline-offset-4">FAQ</Link> ou o <Link to="/status" className="text-[#8f84ff] underline underline-offset-4">status do serviço</Link>.
      </p>
    </Page>
  );
}
