import type { ReactNode } from "react";
import { useAuth, useClerk } from "@clerk/react";

/** "Avise-me": abre o cadastro do Clerk (botao proprio para aparecer ja no HTML estatico). Quem tem conta ve `done`. */
export function Avise({ className, children, done = null }: { className: string; children: ReactNode; done?: ReactNode }) {
  const clerk = useClerk();
  const { isSignedIn } = useAuth();
  if (isSignedIn) return <>{done}</>;
  return (
    <button type="button" className={className} onClick={() => clerk.openSignUp()}>
      {children}
    </button>
  );
}
