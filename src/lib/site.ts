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
  { href: "/recursos", label: "Recursos" },
  { href: "/#planos", label: "Planos" },
  { href: "/ajuda", label: "Ajuda" },
  { href: "/blog", label: "Blog" },
];

// Icones oficiais da Google Play (marcas dos respectivos donos).
export const games = [
  { id: "ff", name: "Free Fire", icon: "/games/free-fire.png" },
  { id: "pubg", name: "PUBG Mobile", icon: "/games/pubg-mobile.png" },
  { id: "cod", name: "Call of Duty Mobile", icon: "/games/cod-mobile.jpg" },
];

export const steps = [
  { title: "Ligue a Depuração sem fio", text: "A opção fica nas configurações de desenvolvedor. O app mostra o caminho." },
  { title: "Pareie uma vez", text: "Digite o código de 6 números na notificação do aplicativo." },
  { title: "Abra o jogo", text: "Reiniciou o celular? É só ativar de novo." },
];

// Nomes iguais aos do app, para a pessoa achar a função na tela.
export const features = [
  {
    title: "Montar a HUD",
    items: [
      ["Mapear a tela", "Toque nos botões do jogo, um por um, e o app monta o perfil. Para Free Fire, PUBG e Call of Duty."],
      ["Ajustar à minha tela", "Arraste 2 alvos e a HUD inteira se encaixa no seu celular."],
      ["Compartilhar HUD com um amigo", "Um código curto leva a HUD, os macros e o veículo, e se adapta à tela de quem recebe."],
      ["HUD salva na sua conta", "Trocou de celular ou reinstalou? Entre na mesma conta e as HUDs e os macros voltam."],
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
      ["Macros", "Grave um gesto ou posicione os toques, dê um nome e escolha a tecla e quantas vezes repetir."],
      ["Teclas de veículo", "Entre, dirija e saia sem trocar de HUD. O direcional do personagem também dirige."],
      ["Segurar e escolher", "Segure a tecla para abrir a roda de granadas do jogo, escolha com o mouse e solte."],
      ["Tempo segurando a tecla", "A mesma tecla em vários botões: um toca no aperto rápido, o outro quando você segura."],
      ["Soltar o mouse na mochila", "Marque a tecla da mochila ou do mapa e o mouse solta sozinho ao apertar."],
      ["Ctrl + P", "Pausa o mapeador e solta todos os toques."],
      ["Ctrl + End", "Solta ou prende o mouse."],
      ["Ctrl + H", "Mostra ou esconde o botão flutuante."],
      ["Ctrl + Delete", "Encerra o mapeador."],
    ],
  },
  {
    title: "Só no Free Fire",
    items: [
      ["Gelo", "Uma tecla pega o gelo. Se quiser, ela também agacha, joga ao soltar e volta para a arma."],
      ["Kit e Granada", "Segure a tecla, escolha na roda com o mouse e solte."],
      ["Pegar itens", "A mesma tecla em várias linhas da lista de itens."],
      ["Olhar livre", "Segure a tecla e olhe em volta com o mouse."],
      ["Compra rápida", "Na loja, pare a seta no item e aperte a tecla."],
      ["Recentralizar a mira", "Uma tecla para quando a mira travar ou puxar para o lado."],
      ["Outra sensibilidade ao atirar", "Valores para os lados e a altura que só valem com o tiro apertado."],
      ["Toque rápido", "Um toque curto, mesmo segurando a tecla. Em uma tecla ou em todas."],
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
