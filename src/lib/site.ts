// Textos da pagina do Nexus QG Mobile. So entra aqui o que o app (G:\mobbilador) ja faz.
import faqData from "./faq.json";

/** URL publica deste site (canonical, sitemap, og:image). */
export const siteUrl = (import.meta.env.VITE_SITE_URL || "https://nexusqg.tech").replace(/\/+$/, "");

export const site = {
  name: "Nexus QG Mobile",
  tagline: "TECLADO • MOUSE • CELULAR • GAMERS BR",
};

// Publicados nos Termos e na Privacidade. Preencha o e-mail antes de publicar o site.
export const owner = "NEXORA GROUP";
export const contact: string = "";

export const nav = [
  { href: "/#como", label: "Como funciona" },
  { href: "/#recursos", label: "Recursos" },
  { href: "/#ativar", label: "Ativar" },
  { href: "/#duvidas", label: "Dúvidas" },
];

// Icones oficiais da Google Play (marcas dos respectivos donos).
export const games = [
  { id: "ff", name: "Free Fire", icon: "/games/free-fire.png" },
  { id: "pubg", name: "PUBG Mobile", icon: "/games/pubg-mobile.png" },
  { id: "cod", name: "Call of Duty Mobile", icon: "/games/cod-mobile.jpg" },
];

export const steps = [
  { title: "Ligue a Depuração sem fio", text: "Conecte no Wi-Fi e ative a opção nas configurações de desenvolvedor do Android." },
  { title: "Pareie uma vez", text: "Toque em Parear e digite o código de 6 números na notificação do app." },
  { title: "Ative e jogue", text: "Depois de reiniciar o celular, é só ativar de novo." },
];

export const faq: { q: string; a: string }[] = faqData;
