import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { Menu } from "lucide-react";
import { Show, SignInButton, UserButton } from "@clerk/react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Avise } from "@/components/Avise";
import { Logo } from "@/components/Brand";
import { nav } from "@/lib/site";

function Navbar() {
  const [open, setOpen] = useState(false);
  const link = "px-3 py-2 rounded-md text-[15px] text-muted-foreground transition-colors hover:text-foreground";
  return (
    <header className="nav">
      <Link to="/" aria-label="Nexus QG Mobile - início">
        <Logo />
      </Link>

      <nav aria-label="Principal">
        {nav.map((n) => (
          <a key={n.href} href={n.href}>{n.label}</a>
        ))}
      </nav>

      <div className="nav-end">
        <Show when="signed-out">
          <SignInButton mode="modal">
            <button type="button" className="sign-in">Entrar</button>
          </SignInButton>
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
        <Avise className="btn sm">Avise-me</Avise>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className="md:hidden p-2.5" aria-label="Abrir menu">
            <Menu className="h-6 w-6" aria-hidden="true" />
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>
                <Logo />
              </SheetTitle>
            </SheetHeader>
            <nav aria-label="Principal (celular)" className="mt-6 flex flex-col gap-1">
              {nav.map((n) => (
                <a key={n.href} href={n.href} onClick={() => setOpen(false)} className={link}>{n.label}</a>
              ))}
              <Show when="signed-out">
                <SignInButton mode="modal">
                  <button type="button" onClick={() => setOpen(false)} className={`${link} text-left`}>Entrar</button>
                </SignInButton>
              </Show>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer>
      <div className="cols">
        <div>
          <Logo />
          <p>Mobilador para Android: jogue no celular com teclado e mouse.</p>
        </div>
        <nav aria-label="Rodapé">
          <h2>Produto</h2>
          {nav.slice(0, 3).map((n) => (
            <a key={n.href} href={n.href}>{n.label}</a>
          ))}
        </nav>
        <div>
          <h2>Projeto</h2>
          <a href={nav[3].href}>{nav[3].label}</a>
          <a href="/terms">Termos de Uso</a>
          <a href="/privacy">Privacidade</a>
          <a href="https://github.com/Xtr126/XtMapper">XtMapper (GPL-3.0)</a>
        </div>
      </div>
      <p className="giant" aria-hidden="true">NEXUS QG</p>
      <p className="legal">© {new Date().getFullYear()} Nexus QG Mobile · Sem vínculo com as empresas dos jogos citados. As marcas pertencem aos respectivos donos.</p>
    </footer>
  );
}

export function Layout() {
  return (
    <div className="lp">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-primary focus:text-primary-foreground focus:px-3 focus:py-2 focus:rounded">
        Pular para o conteúdo
      </a>
      <Navbar />
      <main id="conteudo">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
