import { Route, Routes } from "react-router-dom";
import { ClerkProvider } from "@clerk/react";
import { ptBR } from "@clerk/localizations";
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
import { Privacy, Terms } from "@/pages/Legal";
import "./App.css";
import "./landing.css";

const clerkKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

export default function App() {
  return (
    <ClerkProvider publishableKey={clerkKey} localization={ptBR} telemetry={false}>
      <RouteSeo />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="recursos" element={<Features />} />
          <Route path="comprar" element={<Checkout />} />
          <Route path="influenciadores" element={<Influencers />} />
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
