// Configuracao central do site. Valores podem ser trocados por variaveis de ambiente (veja .env.example).
const env = import.meta.env;

export const site = {
  name: "Nexus QG",
  tagline: "CHAT • VOZ • COMUNIDADE • GAMERS BR",
  version: env.VITE_APP_VERSION || "1.3.0",
  sizeMb: Number(env.VITE_DOWNLOAD_SIZE_MB || 111),
  // instalador Windows (servido pelo Caddy em /downloads, veja publish-desktop.ps1)
  downloadUrl: env.VITE_DOWNLOAD_URL || "https://nexusqg.duckdns.org/downloads/Nexus-QG-Setup-1.3.0.exe",
  webAppUrl: env.VITE_WEB_APP_URL || "https://nexusqg.duckdns.org",
  // API do Sistema Nexus (so o endpoint publico de status e usado pelo site)
  statusUrl: env.VITE_STATUS_URL || "https://nexusqg.duckdns.org/nexus/admin/v1/public/status",
  contactEmail: env.VITE_CONTACT_EMAIL || "contato@nexusqg.example",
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

export const faq = [
  { q: "O Nexus QG é gratuito?", a: "Sim. O app, a voz, o chat e todos os recursos de personalização de servidor são gratuitos. Servidores podem ter planos com limites de qualidade (por exemplo, o plano gratuito limita a qualidade do compartilhamento de tela)." },
  { q: "Preciso de bots para ter tickets, níveis, loja e moderação?", a: "Não. Tudo isso é nativo: vem pronto no servidor e é configurado pela própria tela de configurações, sem convidar bots externos nem pagar por recursos premium." },
  { q: "Em quais sistemas funciona?", a: "O app desktop está disponível para Windows 10 e 11 (64 bits). Você também pode usar pelo navegador. Versões para outros sistemas ainda não têm data." },
  { q: "A economia usa dinheiro de verdade?", a: "Não. A moeda do servidor é virtual: você ganha participando (mensagens, voz, recompensa diária) e gasta na loja do próprio servidor. Não há compra nem venda por dinheiro real." },
  { q: "Vocês leem minhas conversas ou gravam minhas chamadas?", a: "As chamadas não são gravadas. As mensagens ficam visíveis só para quem participa do servidor ou da conversa. Detalhes na Política de privacidade." },
  { q: "O que é a opção de atividades de jogo?", a: "Um recurso opcional, desligado por padrão. Se você ligar, o app reconhece o jogo em execução e mostra no seu perfil, para quem você escolher (só você, amigos ou público). Só enviamos o nome do jogo." },
  { q: "Como me diferencio de alguém com o mesmo nome?", a: "Cada nome tem um número depois do # (ex.: Nome#1234). Nas configurações de Aparência você pode esconder esse número nos perfis." },
  { q: "Posso hospedar meu próprio Nexus QG?", a: "O Nexus QG é baseado no Stoat e distribuído sob a licença AGPL-3.0, então o código-fonte é aberto. Veja os Termos de uso para o link do repositório." },
  { q: "O instalador pede permissão de administrador?", a: "Não. A instalação é por usuário e o app se atualiza sozinho quando sai uma versão nova." },
  { q: "Encontrei um problema ou quero denunciar alguém. E agora?", a: "Dentro do app, use Denunciar no menu da mensagem, pessoa ou servidor. Para outros assuntos, fale com a gente pelo e-mail de contato." },
];
