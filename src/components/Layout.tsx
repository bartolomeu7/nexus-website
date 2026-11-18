import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, Download } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { buttonVariants } from "@/components/ui/button";
import { Logo, Signature } from "@/components/Brand";
import { nav, site } from "@/lib/site";

function Navbar() {
  const [open, setOpen] = useState(false);
  const link = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-md text-[15px] transition-colors ${isActive ? "text-foreground bg-secondary" : "text-muted-foreground hover:text-foreground"}`;
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" aria-label="Nexus QG - início" className="flex items-center">
          <Logo className="h-9 w-auto" />
        </Link>

        <nav aria-label="Principal" className="hidden md:flex items-center gap-1">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} className={link}>
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex">
          <Link to="/download" className={buttonVariants({ variant: "default" })}>
            <Download className="mr-2 h-4 w-4" aria-hidden="true" /> Baixar para Windows
          </Link>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className="md:hidden p-2" aria-label="Abrir menu">
            <Menu className="h-6 w-6" aria-hidden="true" />
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>
                <Logo className="h-8 w-auto" />
              </SheetTitle>
            </SheetHeader>
            <nav aria-label="Principal (celular)" className="mt-6 flex flex-col gap-1">
              {nav.map((n) => (
                <NavLink key={n.to} to={n.to} onClick={() => setOpen(false)} className={link}>
                  {n.label}
                </NavLink>
              ))}
              <Link to="/download" onClick={() => setOpen(false)} className={`${buttonVariants()} mt-3`}>
                Baixar para Windows
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-black/40">
      <div className="container py-12 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2 space-y-4">
          <Logo className="h-9 w-auto" />
          <p className="text-sm text-muted-foreground max-w-sm">
            Chat e voz para comunidades de jogos brasileiras. Tudo nativo: tickets, níveis, loja e moderação, sem bots pagos.
          </p>
        </div>
        <nav aria-label="Produto" className="text-sm space-y-2">
          <p className="font-semibold">Produto</p>
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="block text-muted-foreground hover:text-foreground">
              {n.label}
            </Link>
          ))}
          <a href={site.webAppUrl} className="block text-muted-foreground hover:text-foreground">
            Abrir no navegador
          </a>
        </nav>
        <nav aria-label="Legal" className="text-sm space-y-2">
          <p className="font-semibold">Legal</p>
          <Link to="/terms" className="block text-muted-foreground hover:text-foreground">Termos de uso</Link>
          <Link to="/privacy" className="block text-muted-foreground hover:text-foreground">Política de privacidade</Link>
          {site.contactEmail && <a href={`mailto:${site.contactEmail}`} className="block text-muted-foreground hover:text-foreground">Contato</a>}
        </nav>
      </div>
      <div className="container pb-10 flex flex-col items-center gap-6">
        <Signature />
        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Nexus QG. Baseado no Stoat (AGPL-3.0).</p>
      </div>
    </footer>
  );
}

export function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-primary focus:text-primary-foreground focus:px-3 focus:py-2 focus:rounded">
        Pular para o conteúdo
      </a>
      <Navbar />
      <main id="conteudo">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
