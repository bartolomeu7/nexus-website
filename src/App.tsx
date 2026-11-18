import { Route, Routes } from "react-router-dom";
import { RouteSeo } from "@/components/RouteSeo";
import { Layout } from "@/components/Layout";
import Home from "@/pages/Home";
import Download from "@/pages/Download";
import Features from "@/pages/Features";
import Faq from "@/pages/Faq";
import Status from "@/pages/Status";
import NotFound from "@/pages/NotFound";
import { Terms, Privacy } from "@/pages/Legal";
import "./App.css";

export default function App() {
  return (
    <>
    <RouteSeo />
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="download" element={<Download />} />
        <Route path="features" element={<Features />} />
        <Route path="faq" element={<Faq />} />
        <Route path="status" element={<Status />} />
        <Route path="terms" element={<Terms />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
    </>
  );
}
