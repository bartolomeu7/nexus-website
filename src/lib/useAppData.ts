import { useEffect, useState } from "react";
import saved from "@/lib/app-data.json";
import { readInfluencers, readPlans, readRelease, type Influencer, type Plan, type Release } from "@/lib/appData.mjs";

const get = async (name: string) => {
  const r = await fetch(`/api/app/${name}`);
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
};

/** Começa com o que saiu no build e confere no servidor: publicar no painel já troca o botão, sem novo build. */
export function useAppData() {
  const [release, setRelease] = useState<Release | null>(saved.release);
  const [plans, setPlans] = useState<Plan[]>(saved.plans);
  useEffect(() => {
    get("mobile").then((r) => setRelease(readRelease(r))).catch(() => {});
    get("plans").then((p) => { const list = readPlans(p); if (list.length) setPlans(list); }).catch(() => {});
  }, []);
  return { release, plans };
}

export function useInfluencers() {
  const [influencers, setInfluencers] = useState<Influencer[]>(saved.influencers);
  useEffect(() => {
    get("influencers").then((r) => setInfluencers(readInfluencers(r))).catch(() => {});
  }, []);
  return influencers;
}
