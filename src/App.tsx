import { Route, Routes } from "react-router-dom";
import { RouteSeo } from "@/components/RouteSeo";
import { Layout } from "@/components/Layout";
import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";
import "./App.css";

export default function App() {
  return (
    <>
      <RouteSeo />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
