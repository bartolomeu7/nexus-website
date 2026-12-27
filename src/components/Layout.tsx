import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { Menu } from "lucide-react";
import { Show, SignInButton, UserButton } from "@clerk/react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "@/components/Brand";
import { nav } from "@/lib/site";
import { useInfluencers } from "@/lib/useAppData";

/** Influenciadores só entra no menu quando existe algum perfil publicado. */
function useNav() {
  const people = useInfluencers();
  return people.length ? [...nav, { href: "/influenciadores", label: "Influenciadores" }] : nav;
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const items = useNav();
  const link = "px-3 py-3 rounded-md text-lg text-muted-foreground transition-colors hover:text-foreground";
  return (
    <header className="top">
      <div className="wrap">
        <Link to="/" aria-label="Nexus QG Mobile - início">
          <Logo />
        </Link>

        <nav aria-label="Principal">
          {items.map((n) => (
            <a key={n.href} href={n.href}>{n.label}</a>
          ))}
        </nav>

        <div className="end">
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button type="button" className="enter">Entrar</button>
            </SignInButton>
          </Show>
          <Show when="signed-in">
            <a href="/conta" className="enter">Minha conta</a>
            <UserButton />
          </Show>
          <a className="btn sm" href="/#baixar">Baixar grátis</a>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="burger" aria-label="Abrir menu">
              <Menu className="h-6 w-6" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle>
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Principal (celular)" className="mt-6 flex flex-col gap-1">
                {[...items, { href: "/conta", label: "Minha conta" }, { href: "/#baixar", label: "Baixar grátis" }].map((n) => (
                  <a key={n.href} href={n.href} onClick={() => setOpen(false)} className={link}>{n.label}</a>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Logo />
        <nav aria-label="Rodapé">
          {useNav().map((n) => (
            <a key={n.href} href={n.href}>{n.label}</a>
          ))}
          <a href="/conta">Minha conta</a>
          <a href="/terms">Termos de Uso</a>
          <a href="/privacy">Privacidade</a>
        </nav>
        <small>© {new Date().getFullYear()} Nexus QG Mobile. Sem vínculo com as empresas dos jogos citados. As marcas pertencem aos respectivos donos.</small>
      </div>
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
