import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { ClerkProvider } from "@clerk/react";
import { ptBR } from "@clerk/localizations";
import { Referral } from "@/components/Referral";
import { RouteSeo } from "@/components/RouteSeo";
import { Layout } from "@/components/Layout";
import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";
import Account from "@/pages/Account";
import Checkout from "@/pages/Checkout";
import Features from "@/pages/Features";
import { Blog, Post } from "@/pages/Blog";
import Help from "@/pages/Help";
import Influencers from "@/pages/Influencers";
import Apply from "@/pages/Apply";
import { InfluencerTerms, Privacy, Terms } from "@/pages/Legal";
import "./App.css";
import "./landing.css";

// Telas com dados inventados, só no computador: o build publicado não leva este arquivo.
const Demo = import.meta.env.DEV ? lazy(() => import("@/pages/Demo")) : null;
const clerkKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

export default function App() {
  return (
    <ClerkProvider publishableKey={clerkKey} localization={ptBR} telemetry={false}>
      <RouteSeo />
      <Referral />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="recursos" element={<Features />} />
          <Route path="comprar" element={<Checkout />} />
          <Route path="influenciadores" element={<Influencers />} />
          <Route path="influenciadores/inscricao" element={<Apply />} />
          <Route path="influenciadores/termos" element={<InfluencerTerms />} />
          {Demo && <Route path="demo/:tela" element={<Suspense><Demo /></Suspense>} />}
          <Route path="ajuda" element={<Help />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<Post />} />
          <Route path="conta" element={<Account />} />
          <Route path="terms" element={<Terms />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ClerkProvider>
  );
}
