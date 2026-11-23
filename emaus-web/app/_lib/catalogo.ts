// Catálogo do Emaús. Hardcoded aqui (não no banco do NIA, que é compartilhado com
// o front de tecnologia). Quando um curso "em breve" sair do papel, ele vira um
// curso real no NIA e o card passa a apontar pro /curso/{id}.

export type TomCurso = "trigo" | "oliveira" | "vinho" | "indigo" | "terracota" | "pedra" | "latao";

// Categoria fixa de 2 valores (2026-09-21) — só pra separar as prateleiras da home
// (/inicio). Não é uma taxonomia N:N de verdade, é metadado do catálogo hardcoded.
export type CategoriaCurso = "Formação bíblica" | "Estudos pessoais";

export type CursoCatalogo = {
  slug: string;
  titulo: string;
  subtitulo: string;
  descricao: string;
  tom: TomCurso;
  categoria: CategoriaCurso;
  /** courseId real no NIA — só quando `disponivel` */
  courseId?: number;
  disponivel: boolean;
};

// Degradê de fundo da capa quando ainda não há imagem (e véu sobre a foto quando há).
export const GRADIENTE_TOM: Record<TomCurso, string> = {
  trigo: "linear-gradient(135deg, #8a5a2b 0%, #d9a441 100%)",
  oliveira: "linear-gradient(135deg, #3f4a24 0%, #7d8a4a 100%)",
  vinho: "linear-gradient(135deg, #5c1f28 0%, #a3505c 100%)",
  indigo: "linear-gradient(135deg, #2c3350 0%, #5b6a97 100%)",
  terracota: "linear-gradient(135deg, #7a3520 0%, #c9743f 100%)",
  pedra: "linear-gradient(135deg, #4a423a 0%, #8f8377 100%)",
  latao: "linear-gradient(135deg, #6b551f 0%, #c9973f 100%)",
};

export const CATALOGO: CursoCatalogo[] = [
  {
    slug: "ingles",
    titulo: "Inglês",
    subtitulo: "Estudo pessoal, do zero à prática com prompts e tecnologia",
    descricao:
      "Ciclos de 30 dias combinando música, vídeos de conversação e inglês para ler e escrever prompts técnicos — conteúdo gerado e revisado tópico a tópico.",
    tom: "latao",
    categoria: "Estudos pessoais",
    courseId: 9,
    disponivel: true,
  },
  {
    slug: "engenharia-agentes-llm",
    titulo: "Engenharia de Agentes LLM",
    subtitulo: "Estudo pessoal — do token ao agente de produção",
    descricao:
      "Como um LLM funciona por dentro (tokens, Transformers, embeddings, attention) até a arquitetura completa de um agente de vendas via WhatsApp para um Garden Center: Context Engineering, RAG, memória, tools, orchestrator, avaliação e sistemas multi-agente. Trabalhado tópico a tópico.",
    tom: "pedra",
    categoria: "Estudos pessoais",
    courseId: 5,
    disponivel: true,
  },
  {
    slug: "formacao-novo-obreiro",
    titulo: "Formação do Obreiro: Do Chamado ao Serviço I",
    subtitulo: "Firmados na Palavra",
    descricao:
      "O chamado do obreiro, a Bíblia como autoridade e como lê-la, a doutrina básica da fé cristã e as disciplinas espirituais que sustentam quem serve.",
    tom: "trigo",
    categoria: "Formação bíblica",
    courseId: 8,
    disponivel: true,
  },
  // Curso 8 dividido em I e II (2026-09-22) — o II continua de onde o I para.
  {
    slug: "formacao-obreiro-servico",
    titulo: "Formação do Obreiro: Do Chamado ao Serviço II",
    subtitulo: "Enviados para Servir",
    descricao:
      "Caráter e ética, vida pessoal e familiar, as áreas práticas de serviço na igreja e um plano pessoal de serviço com mentoria e crescimento contínuo.",
    tom: "oliveira",
    categoria: "Formação bíblica",
    courseId: 12,
    disponivel: true,
  },
  // Curso da ACP – A Casa da Palavra (2026-11-10). Privado até o 1º tópico ficar pronto.
  {
    slug: "obreiro-acp",
    titulo: "Obreiro ACP — Servir na Casa da Palavra",
    subtitulo: "Formação do obreiro da ACP – A Casa da Palavra",
    descricao:
      "A Bíblia como base de cada aula: a fé que a ACP crê, o chamado e o perfil do diácono, o governo e o Estatuto, o culto e o serviço no templo, a oração e o cuidado com as pessoas, a família e a vida do obreiro.",
    tom: "latao",
    categoria: "Formação bíblica",
    courseId: 15,
    disponivel: true,
  },
  // Curso privado (liberado por pessoa), courseId de produção = 16.
  {
    slug: "engenharia-software-ia",
    titulo: "Engenharia de Software com IA",
    subtitulo: "Estudo pessoal — de quem usa IA a quem revisa o que a IA faz",
    descricao:
      "Fundamentos do dia a dia do engenheiro com IA: Git, branch, pull request, revisão de diff e testes, tratando a IA como colega cujo trabalho se confere antes de aceitar.",
    tom: "pedra",
    categoria: "Estudos pessoais",
    courseId: 16,
    disponivel: true,
  },
  {
    slug: "redes-cameras",
    titulo: "Redes e Câmeras — Do IP ao Streaming",
    subtitulo: "Estudo pessoal — de endereçamento IP a media server em produção",
    descricao:
      "Redes aplicadas a sistemas de câmera IP/CFTV: endereçamento, NAT, port forwarding, VPN e P2P, protocolos de vídeo (RTSP/RTMP/HLS/WebRTC), ONVIF, media servers, nuvens de câmera, armazenamento e segurança de streams — cada tópico ancorado num exemplo real de monitoramento.",
    tom: "indigo",
    categoria: "Estudos pessoais",
    courseId: 11,
    disponivel: true,
  },
  {
    slug: "vendas-internet",
    titulo: "Vendas na Internet: do post ao primeiro cliente",
    subtitulo: "Estudo pessoal — do orgânico aos anúncios, rumo à gestão de tráfego",
    descricao:
      "Como se ganha dinheiro na internet e como trabalhar com isso: modelos de negócio, assinatura, funil, oferta e copy, página de vendas, Instagram orgânico e WhatsApp, criativos no Canva e CapCut, Meta Ads e TikTok Ads passo a passo, métricas, e a carreira em gestão de tráfego — com o Emaús como caso real em cada tarefa.",
    tom: "oliveira",
    categoria: "Estudos pessoais",
    courseId: 13,
    disponivel: true,
  },
  {
    slug: "panorama-da-biblia",
    titulo: "Panorama da Bíblia",
    subtitulo: "A história que une os 66 livros",
    descricao:
      "Uma visão de conjunto das Escrituras — criação, queda, redenção e restauração — para nunca mais se perder entre um livro e outro.",
    tom: "indigo",
    categoria: "Formação bíblica",
    disponivel: false,
  },
  {
    slug: "como-estudar-a-biblia",
    titulo: "Como Estudar a Bíblia",
    subtitulo: "Ferramentas para ler com cuidado",
    descricao:
      "Contexto, gênero literário e a regra de ouro da interpretação: aprender a ouvir o texto antes de aplicá-lo.",
    tom: "oliveira",
    categoria: "Formação bíblica",
    disponivel: false,
  },
  {
    slug: "evangelho-de-joao",
    titulo: "O Evangelho de João",
    subtitulo: "“Para que creiais”",
    descricao:
      "Um estudo capítulo a capítulo do Evangelho que mais se demora em quem Jesus é e no que significa crer nele.",
    tom: "vinho",
    categoria: "Formação bíblica",
    disponivel: false,
  },
  {
    slug: "romanos",
    titulo: "Romanos",
    subtitulo: "O coração do evangelho, carta a carta",
    descricao:
      "Pecado, graça, fé, justificação e vida no Espírito — a exposição mais completa do evangelho no Novo Testamento.",
    tom: "terracota",
    categoria: "Formação bíblica",
    disponivel: false,
  },
  {
    slug: "antigo-testamento-panorama",
    titulo: "O Antigo Testamento em Panorama",
    subtitulo: "Da criação ao exílio",
    descricao:
      "Lei, história, poesia e profetas: como as promessas de Deus atravessam séculos e apontam para Cristo.",
    tom: "pedra",
    categoria: "Formação bíblica",
    disponivel: false,
  },
  {
    slug: "vida-de-oracao",
    titulo: "Vida de Oração",
    subtitulo: "Aprendendo a falar com Deus",
    descricao:
      "Oração pessoal, intercessão e o Pai Nosso como modelo — construir um hábito que sustenta a caminhada.",
    tom: "oliveira",
    categoria: "Formação bíblica",
    disponivel: false,
  },
  {
    slug: "doutrinas-essenciais",
    titulo: "Doutrinas Essenciais da Fé Cristã",
    subtitulo: "O que todo cristão precisa entender",
    descricao:
      "Autoridade da Bíblia, a Trindade, a obra de Cristo, salvação pela graça e a igreja — sem jargão, com base no texto.",
    tom: "indigo",
    categoria: "Formação bíblica",
    disponivel: false,
  },
  {
    slug: "discipulado-primeiros-passos",
    titulo: "Discipulado — Os Primeiros Passos",
    subtitulo: "Para quem acabou de crer",
    descricao:
      "Batismo, comunhão, leitura da Bíblia e as primeiras decisões de uma vida seguindo Jesus.",
    tom: "trigo",
    categoria: "Formação bíblica",
    disponivel: false,
  },
  {
    slug: "salmos",
    titulo: "Salmos",
    subtitulo: "Orações para toda emoção",
    descricao:
      "Alegria, medo, arrependimento, gratidão e lamento: aprender a orar com as palavras que Deus mesmo inspirou.",
    tom: "vinho",
    categoria: "Formação bíblica",
    disponivel: false,
  },
  {
    slug: "carater-cristao",
    titulo: "Caráter Cristão",
    subtitulo: "Ética e integridade no dia a dia",
    descricao:
      "Verdade, respeito, justiça e pureza — coerência entre a vida pública e a privada, no trabalho e em casa.",
    tom: "terracota",
    categoria: "Formação bíblica",
    disponivel: false,
  },
  {
    slug: "missoes-e-evangelismo",
    titulo: "Missões e Evangelismo",
    subtitulo: "A igreja enviada",
    descricao:
      "A Grande Comissão, o testemunho pessoal e como compartilhar o evangelho no cotidiano, sem fórmula pronta.",
    tom: "pedra",
    categoria: "Formação bíblica",
    disponivel: false,
  },
];

/** Slug → caminho da capa em /public, se o arquivo existir (checagem em runtime no server). */
export function caminhoCapa(slug: string): string {
  return `/capas/${slug}.jpg`;
}

// Título curto pra quando o completo não cabe (cartões, frases).
const TITULO_CURTO: Record<string, string> = {
  "formacao-novo-obreiro": "Formação do Obreiro I",
  "formacao-obreiro-servico": "Formação do Obreiro II",
  "obreiro-acp": "Obreiro ACP",
};
export function tituloCurto(c: CursoCatalogo): string {
  return TITULO_CURTO[c.slug] ?? c.titulo;
}
