// Textos da pagina do Nexus QG Mobile. So entra aqui o que o app (G:\mobbilador) ja faz.
import faqData from "./faq.json";

/** URL publica deste site (canonical, sitemap, og:image). */
export const siteUrl = (import.meta.env.VITE_SITE_URL || "https://nexusqg.tech").replace(/\/+$/, "");

export const site = {
  name: "Nexus QG Mobile",
  tagline: "TECLADO • MOUSE • CELULAR • GAMERS BR",
};

export const nav = [
  { href: "/#recursos", label: "Recursos" },
  { href: "/#ativar", label: "Como ativar" },
  { href: "/#duvidas", label: "Dúvidas" },
];

// Icones oficiais da Google Play (marcas dos respectivos donos).
export const games = [
  { name: "Free Fire", icon: "/games/free-fire.png" },
  { name: "PUBG Mobile", icon: "/games/pubg-mobile.png" },
  { name: "Call of Duty Mobile", icon: "/games/cod-mobile.jpg" },
];

export interface Feature {
  icon: string;
  title: string;
  text: string;
}

export const features: Feature[] = [
  { icon: "Keyboard", title: "Teclado vira toque", text: "Mapeie as teclas sobre os botões do jogo, com direcional em WASD e tecla de deslizar." },
  { icon: "Mouse", title: "Mira no mouse", text: "Sensibilidade separada para X e Y e limite da área de mira." },
  { icon: "Gamepad2", title: "Controles prontos", text: "Free Fire, PUBG Mobile e Call of Duty Mobile já vêm configurados para o HUD padrão." },
  { icon: "Layers", title: "Um perfil por jogo", text: "Cada jogo guarda o próprio mapeamento. Dá para exportar e importar em texto." },
  { icon: "Zap", title: "Macros", text: "Grave uma ação e dispare com uma tecla." },
  { icon: "Smartphone", title: "Sem root", text: "Ativação no próprio aparelho no Android 11 ou mais novo. Quem tem root também pode usar." },
];

export const steps = [
  { title: "Ligue a Depuração sem fio", text: "Conecte no Wi-Fi e ative a opção nas configurações de desenvolvedor do Android." },
  { title: "Pareie uma vez", text: "Toque em Parear e digite o código de 6 números na notificação do app." },
  { title: "Ative e jogue", text: "Depois de reiniciar o celular, é só ativar de novo." },
];

export const faq: { q: string; a: string }[] = faqData;
