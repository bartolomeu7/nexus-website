import { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { Menu } from "lucide-react";
import { Show, SignInButton, UserButton } from "@clerk/react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "@/components/Brand";
import { nav } from "@/lib/site";

const link = "px-3 py-2 rounded-md text-[15px] text-muted-foreground transition-colors hover:text-foreground";

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" aria-label="Nexus QG Mobile - início" className="flex items-center">
          <Logo className="h-9 w-auto" />
        </Link>

        <nav aria-label="Principal" className="ml-auto hidden md:flex items-center gap-1">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className={link}>{n.label}</a>
          ))}
        </nav>

        <div className="ml-auto mr-2 flex items-center md:ml-4 md:mr-0">
          <Show when="signed-out">
            <SignInButton mode="modal">
              <Button size="sm">Entrar</Button>
            </SignInButton>
          </Show>
          <Show when="signed-in">
            <UserButton />
          </Show>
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
                <a key={n.href} href={n.href} onClick={() => setOpen(false)} className={link}>{n.label}</a>
              ))}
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
      <div className="container py-10 space-y-3 text-center text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Nexus QG. Baseado no <a className="underline underline-offset-4" href="https://github.com/Xtr126/XtMapper">XtMapper</a> (GPL-3.0).</p>
        <p>Sem vínculo com as empresas dos jogos citados. As marcas pertencem aos respectivos donos.</p>
      </div>
    </footer>
  );
}

export function Layout() {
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
