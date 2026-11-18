// Configuracao central do site. Valores podem ser trocados por variaveis de ambiente (veja .env.example).
import faqData from "./faq.json";

const env = import.meta.env;

const trim = (u: string) => u.replace(/\/+$/, "");
/** Onde o app, o instalador e a API do Sistema Nexus estao hospedados (servidor em casa: app.nexusqg.tech). */
const appUrl = trim(env.VITE_APP_URL || "https://app.nexusqg.tech");
/** URL publica deste site (canonical, sitemap, og:image). O site (Vercel) fica no dominio raiz; o app/servidor em app.nexusqg.tech. */
export const siteUrl = trim(env.VITE_SITE_URL || "https://nexusqg.tech");

export const site = {
  name: "Nexus QG",
  tagline: "CHAT • VOZ • COMUNIDADE • GAMERS BR",
  version: env.VITE_APP_VERSION || "1.3.0",
  sizeMb: Number(env.VITE_DOWNLOAD_SIZE_MB || 111),
  // instalador Windows (servido pelo Caddy em /downloads, veja publish-desktop.ps1)
  downloadUrl: env.VITE_DOWNLOAD_URL || `${appUrl}/downloads/Nexus-QG-Setup-${env.VITE_APP_VERSION || "1.3.0"}.exe`,
  webAppUrl: env.VITE_WEB_APP_URL || appUrl,
  // API do Sistema Nexus (so o endpoint publico de status e usado pelo site)
  statusUrl: env.VITE_STATUS_URL || `${appUrl}/nexus/admin/v1/public/status`,
  /** Vazio enquanto nao definido: a interface mostra "a definir" em vez de um e-mail falso. */
  contactEmail: env.VITE_CONTACT_EMAIL || "",
  legalName: env.VITE_LEGAL_NAME || "",
  repoUrl: env.VITE_REPO_URL || "",
};

export const nav = [
  { to: "/features", label: "Funcionalidades" },
  { to: "/download", label: "Download" },
  { to: "/faq", label: "FAQ" },
  { to: "/status", label: "Status" },
];

export type FeatureGroup = "base" | "comunidade" | "moderacao" | "engajamento";
export interface Feature {
  icon: string;
  title: string;
  text: string;
  group: FeatureGroup;
}

export const features: Feature[] = [
  { icon: "Mic", group: "base", title: "Voz de baixa latência", text: "Salas de voz com mute, ensurdecer, push-to-talk e overlay mostrando quem está falando, direto sobre o jogo." },
  { icon: "ScreenShare", group: "base", title: "Compartilhar tela", text: "Transmita a tela ou a janela do jogo para a sala. Qualidade 720p ou 1080p conforme o plano do servidor." },
  { icon: "MessagesSquare", group: "base", title: "Chat completo", text: "Servidores, canais, conversas diretas, respostas, reações, GIFs, anexos e menções, tudo em português." },
  { icon: "Gamepad2", group: "base", title: "Atividades de jogo", text: "Mostre o que você está jogando e por quanto tempo. Opcional, desligado por padrão, e você escolhe quem vê." },
  { icon: "CalendarDays", group: "comunidade", title: "Calendário de eventos", text: "Marque raids e campeonatos, com repetição, lembrete automático e confirmação de presença." },
  { icon: "Users", group: "comunidade", title: "Procurar grupo (LFG)", text: "Monte grupos por jogo, com vagas e uma sala de voz criada automaticamente para o time." },
  { icon: "AudioLines", group: "comunidade", title: "Salas de voz temporárias", text: "Entre em “Criar sala” e ganhe a sua, que some quando esvazia. Com comandos para o dono da sala." },
  { icon: "BookOpen", group: "comunidade", title: "Wiki e guias", text: "Documentação do servidor ao alcance de todos: regras, builds, guias e tutoriais." },
  { icon: "Ticket", group: "moderacao", title: "Tickets de atendimento", text: "Canal privado por pedido, formulário por categoria, transcrição e avaliação com estrelas." },
  { icon: "ShieldCheck", group: "moderacao", title: "AutoMod e anti-raid", text: "Filtros de spam, links e palavras, proteção contra raids e verificação de novos membros." },
  { icon: "ScrollText", group: "moderacao", title: "Logs e casos", text: "Registro de entradas, saídas, edições e punições, com histórico de casos por pessoa." },
  { icon: "BadgeCheck", group: "moderacao", title: "Cargos por reação", text: "Painéis com botões ou menu para as pessoas escolherem os próprios cargos." },
  { icon: "Trophy", group: "engajamento", title: "Níveis e ranking", text: "XP por mensagens e tempo em voz, cartão de rank e recompensas de cargo por nível." },
  { icon: "Coins", group: "engajamento", title: "Economia e loja virtual", text: "Moeda do servidor, recompensa diária e loja de cargos e itens. 100% virtual, sem dinheiro real." },
  { icon: "Gift", group: "engajamento", title: "Sorteios, enquetes e destaques", text: "Sorteios com requisitos, enquetes, sugestões e quadro de destaques das melhores mensagens." },
  { icon: "PartyPopper", group: "engajamento", title: "Boas-vindas e aniversários", text: "Mensagens de boas-vindas em cartão, onboarding por perguntas e parabéns automáticos." },
];

export const groups: Record<FeatureGroup, string> = {
  base: "Voz, chat e jogos",
  comunidade: "Comunidade",
  moderacao: "Moderação e atendimento",
  engajamento: "Engajamento",
};

export const faq: { q: string; a: string }[] = faqData;
