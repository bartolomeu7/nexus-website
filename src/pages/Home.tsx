import { Link } from "react-router-dom";
import { Download, ArrowRight, Check, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { FeatureCard } from "@/components/FeatureGrid";
import { Logo, Signature } from "@/components/Brand";
import { features, site } from "@/lib/site";

const shots = [
  { src: "/screens/canal-perfil.png", alt: "Canal de texto com a lista de membros e o perfil de uma pessoa aberto", title: "Chat e perfis" },
  { src: "/screens/inicio.png", alt: "Tela inicial do Nexus QG com servidores à esquerda", title: "Tela inicial" },
  { src: "/screens/menu-servidor.png", alt: "Menu do servidor com configurações, convites e denúncia", title: "Menu do servidor" },
];

const difs = [
  { t: "Personalização nativa", d: "Tickets, níveis, loja, logs, AutoMod e cargos por reação já vêm no servidor. Configure pela tela de configurações, no mesmo lugar de sempre." },
  { t: "Sem bots pagos", d: "Nada de convidar bot de terceiros nem assinar plano premium para ter o básico de uma comunidade organizada." },
  { t: "Feito para gamers BR", d: "Interface em português, atividades de jogo, salas temporárias, LFG e calendário de raids." },
  { t: "Privacidade no seu controle", d: "Atividades de jogo desligadas por padrão, chamadas não gravadas e opção de esconder o número do seu nome." },
];

export default function Home() {
  return (
    <>
      <section className="bg-hero relative overflow-hidden">
        <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container relative py-20 md:py-28 text-center flex flex-col items-center gap-8">
          <Logo className="logo-glow h-14 md:h-20 w-auto" />
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight max-w-3xl">
            Nexus QG, a alternativa ao Discord para <span className="text-gradient">gamers brasileiros</span>
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Chat para gamers com voz e screen share de baixa latência para jogar junto. Tickets, níveis, loja e moderação já vêm incluídos, sem precisar de bots.
          </p>
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-muted-foreground">
            Chat <span className="text-accent mx-1">•</span> Voz <span className="text-accent mx-1">•</span> Comunidade <span className="text-accent mx-1">•</span> <span className="text-accent">Gamers BR</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={site.downloadUrl} className={`${buttonVariants({ size: "lg" })} glow`}>
              <Download className="mr-2 h-5 w-5" aria-hidden="true" /> Baixar para Windows
            </a>
            <a href={site.webAppUrl} className={buttonVariants({ size: "lg", variant: "outline" })}>
              Abrir no navegador
            </a>
          </div>
          <p className="text-sm text-muted-foreground">Gratuito • Windows 10/11 • versão {site.version} • {site.sizeMb} MB</p>
        </div>
      </section>

      <section className="container py-16" aria-labelledby="h-features">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 id="h-features" className="text-3xl font-bold">Tudo que uma comunidade precisa</h2>
          <p className="mt-3 text-muted-foreground">Os principais recursos, prontos para usar.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.filter((_, i) => [0, 1, 8, 12, 13, 9, 4, 5].includes(i)).map((f) => (
            <FeatureCard key={f.title} f={f} />
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/features" className={buttonVariants({ variant: "ghost" })}>
            Ver todas as funcionalidades <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="container py-16" aria-labelledby="h-about">
        <div className="max-w-3xl mx-auto space-y-4 text-muted-foreground leading-relaxed">
          <h2 id="h-about" className="text-3xl font-bold text-foreground text-center mb-6">O que é o Nexus QG?</h2>
          <p>
            O <strong className="text-foreground">Nexus QG</strong> é uma plataforma de <strong className="text-foreground">chat para gamers</strong> criada para a{" "}
            <strong className="text-foreground">comunidade gamer brasileira</strong>. Se você procura uma <strong className="text-foreground">alternativa ao Discord</strong> em português,
            com <strong className="text-foreground">voz e screen share</strong> de baixa latência, o Nexus QG reúne tudo em um só app: servidores, canais de texto, conversas diretas e um{" "}
            <strong className="text-foreground">servidor de voz para jogos</strong> com push-to-talk e overlay.
          </p>
          <p>
            Diferente de montar uma comunidade com vários bots, aqui tickets de atendimento, níveis e ranking, economia virtual, AutoMod, logs, calendário de eventos e procura de grupo (LFG) já vêm nativos no servidor.
            É grátis para Windows 10 e 11, tem versão no navegador e respeita a sua privacidade: chamadas não são gravadas e as atividades de jogo ficam desligadas até você ativar.
          </p>
        </div>
      </section>

      <section className="container py-16" aria-labelledby="h-shots">
        <h2 id="h-shots" className="text-3xl font-bold text-center mb-10">Conheça o app</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {shots.map((s) => (
            <figure key={s.src} className="rounded-xl border border-border bg-card overflow-hidden">
              <picture>
                <source srcSet={s.src.replace(/\.png$/, ".webp")} type="image/webp" />
                <img src={s.src} alt={s.alt} width={1184} height={761} loading="lazy" decoding="async" className="w-full aspect-[16/10] object-cover object-top" />
              </picture>
              <figcaption className="p-3 text-sm text-muted-foreground">{s.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="container py-16" aria-labelledby="h-dif">
        <h2 id="h-dif" className="text-3xl font-bold text-center mb-10">Por que o Nexus QG</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {difs.map((d) => (
            <div key={d.t} className="flex gap-4 rounded-xl border border-border bg-card/60 p-6">
              <Check className="h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <h3 className="font-semibold text-lg">{d.t}</h3>
                <p className="text-muted-foreground mt-1 text-sm leading-relaxed">{d.d}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 grid md:grid-cols-2 gap-6 text-sm">
          <div className="rounded-xl border border-border p-6">
            <p className="font-semibold mb-3">Em outras plataformas</p>
            <ul className="space-y-2 text-muted-foreground">
              {["Bot de tickets (às vezes pago)", "Bot de níveis e economia", "Bot de logs e moderação", "Cada bot com seu painel e prefixo"].map((t) => (
                <li key={t} className="flex gap-2"><X className="h-4 w-4 mt-0.5 shrink-0 text-destructive" aria-hidden="true" />{t}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-primary/50 bg-primary/5 p-6">
            <p className="font-semibold mb-3">No Nexus QG</p>
            <ul className="space-y-2">
              {["Tickets, níveis, loja e logs nativos", "Tudo configurado no mesmo lugar", "Sem bots para convidar nem manter", "Grátis e em português"].map((t) => (
                <li key={t} className="flex gap-2"><Check className="h-4 w-4 mt-0.5 shrink-0 text-accent" aria-hidden="true" />{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="container py-16">
        <div className="rounded-2xl border border-primary/40 bg-hero px-6 py-14 text-center flex flex-col items-center gap-6">
          <h2 className="text-3xl md:text-4xl font-bold">Pronto para montar o seu QG?</h2>
          <p className="text-muted-foreground max-w-xl">Baixe o app, crie seu servidor e chame o time. Leva menos de um minuto.</p>
          <Link to="/download" className={`${buttonVariants({ size: "lg" })} glow`}>
            <Download className="mr-2 h-5 w-5" aria-hidden="true" /> Baixar agora
          </Link>
          <Signature className="mt-4" />
        </div>
      </section>
    </>
  );
}
