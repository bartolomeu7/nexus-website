import { Link } from "react-router-dom";
import { Page } from "@/components/Page";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Page title="Página não encontrada" lead="O endereço não existe ou mudou de lugar.">
      <Link to="/" className={buttonVariants()}>Voltar ao início</Link>
    </Page>
  );
}
