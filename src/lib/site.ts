// Textos da pagina do Nexus QG Mobile. So entra aqui o que o app (G:\mobbilador) ja faz.
import faqData from "./faq.json";

/** URL publica deste site (canonical, sitemap, og:image). */
export const siteUrl = (import.meta.env.VITE_SITE_URL || "https://www.nexusqg.tech").replace(/\/+$/, "");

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
  { href: "/#precos", label: "Preços" },
  { href: "/#duvidas", label: "Dúvidas" },
  { href: "/ajuda", label: "Ajuda" },
  { href: "/blog", label: "Blog" },
  { href: "/influenciadores", label: "Influenciadores" },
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

// Nomes iguais aos do app, para a pessoa achar a função na tela.
export const features = [
  {
    title: "Montar a HUD",
    items: [
      ["Mapear a tela", "Toque nos botões do jogo, um por um, e o app monta o perfil. Para Free Fire, PUBG e Call of Duty."],
      ["Ajustar à minha tela", "Arraste 2 alvos e a HUD inteira se encaixa no seu celular."],
      ["Código da HUD", "Envie a sua por mensagem. Ela se adapta à tela de quem recebe."],
      ["Tamanho de cada tecla", "Puxe a setinha no canto da tecla, com o dedo ou o mouse."],
      ["Espalhar os botões", "Cria uma cópia da HUD com mais distância entre eles. Depois, mova os botões do jogo para os mesmos lugares."],
    ],
  },
  {
    title: "Mira e mouse",
    items: [
      ["Sensibilidade da mira", "Valores separados para X e Y."],
      ["Taxa do mouse", "De 50 a 1000 Hz, com ajuste fino de 5 em 5."],
      ["Área do mouse", "O toque da mira fica só na região que você escolher."],
      ["Toque natural do mouse", "Quando o mouse para, o toque da mira solta."],
    ],
  },
  {
    title: "Na partida",
    items: [
      ["Macros", "Grave toques e dispare uma vez, várias vezes ou enquanto segura a tecla."],
      ["Ctrl + P", "Pausa o mapeador e solta todos os toques."],
      ["Ctrl + End", "Solta ou prende o mouse."],
      ["Ctrl + H", "Mostra ou esconde o botão flutuante."],
      ["Ctrl + Delete", "Encerra o mapeador."],
    ],
  },
  {
    title: "Antes de jogar",
    items: [
      ["HUD e Sense", "HUDs e sensibilidades por jogo, direto no app."],
      ["Testar teclado e mouse", "Mostra na hora cada tecla e movimento que o app recebe."],
      ["Jogar com segurança", "Cuidados para diminuir o risco e os bugs, sem promessa."],
    ],
  },
] as const;

export const faq: { q: string; a: string }[] = faqData;
