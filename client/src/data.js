// Conteúdo do portfólio centralizado: edite aqui para atualizar textos, projetos e contatos.
import {
  SiReact, SiJavascript, SiHtml5, SiCss, SiTailwindcss, SiBootstrap, SiVite,
  SiNodedotjs, SiExpress, SiSpringboot, SiPython, SiSelenium, SiPandas,
  SiPostgresql, SiMysql, SiMongodb,
  SiDocker, SiGit, SiGithub, SiGithubactions, SiPostman, SiFigma, SiLinux,
  SiGoogleappsscript, SiLooker, SiGrafana, SiMetabase,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

import ImgTaina from "./assets/trabalho-taina.webp";
import ImgIngressos from "./assets/ingressos-mock.svg";

export const contato = {
  email: "santiagocpereira10@gmail.com",
  whatsapp: "5541998487176",
  telefoneFormatado: "(41) 99848-7176",
  linkedin: "https://www.linkedin.com/in/santiago-chiniske-pereira-1402b5212/",
  github: "https://github.com/SantiagoChiniske",
  cidade: "Curitiba, PR",
};

export const tecnologias = [
  {
    grupo: "Front-end",
    itens: [
      { nome: "React", Icon: SiReact, cor: "#149ECA" },
      { nome: "JavaScript", Icon: SiJavascript, cor: "#D9B700" },
      { nome: "HTML", Icon: SiHtml5, cor: "#E34F26" },
      { nome: "CSS", Icon: SiCss, cor: "#663399" },
      { nome: "Tailwind CSS", Icon: SiTailwindcss, cor: "#06B6D4" },
      { nome: "Bootstrap", Icon: SiBootstrap, cor: "#7952B3" },
      { nome: "Vite", Icon: SiVite, cor: "#646CFF" },
    ],
  },
  {
    grupo: "Back-end",
    itens: [
      { nome: "Java", Icon: FaJava, cor: "#E76F00" },
      { nome: "Spring Boot", Icon: SiSpringboot, cor: "#6DB33F" },
      { nome: "Node.js", Icon: SiNodedotjs, cor: "#5FA04E" },
      { nome: "Express", Icon: SiExpress, cor: "#1B1D1F" },
      { nome: "Python", Icon: SiPython, cor: "#3776AB" },
    ],
  },
  {
    grupo: "Banco de dados",
    itens: [
      { nome: "PostgreSQL", Icon: SiPostgresql, cor: "#4169E1" },
      { nome: "MySQL", Icon: SiMysql, cor: "#4479A1" },
      { nome: "MongoDB", Icon: SiMongodb, cor: "#47A248" },
    ],
  },
  {
    grupo: "Automação & Dados",
    itens: [
      { nome: "Selenium", Icon: SiSelenium, cor: "#43B02A" },
      { nome: "Pandas", Icon: SiPandas, cor: "#150458" },
      { nome: "Apps Script", Icon: SiGoogleappsscript, cor: "#4285F4" },
      { nome: "Looker Studio", Icon: SiLooker, cor: "#4285F4" },
      { nome: "Grafana", Icon: SiGrafana, cor: "#F46800" },
      { nome: "Metabase", Icon: SiMetabase, cor: "#509EE3" },
    ],
  },
  {
    grupo: "Ferramentas & DevOps",
    itens: [
      { nome: "Docker", Icon: SiDocker, cor: "#2496ED" },
      { nome: "Git", Icon: SiGit, cor: "#F05032" },
      { nome: "GitHub", Icon: SiGithub, cor: "#1B1D1F" },
      { nome: "GitHub Actions", Icon: SiGithubactions, cor: "#2088FF" },
      { nome: "Postman", Icon: SiPostman, cor: "#FF6C37" },
      { nome: "Figma", Icon: SiFigma, cor: "#F24E1E" },
      { nome: "Linux", Icon: SiLinux, cor: "#1B1D1F" },
    ],
  },
];

export const projetos = [
  {
    titulo: "Ingressos PIB",
    destaque: true,
    imagem: ImgIngressos,
    alt: "Tela de login do sistema Ingressos PIB",
    descricao:
      "Plataforma full stack de inscrição e controle de acesso a eventos. Usuários se cadastram, recebem ingresso com QR Code por e-mail e a equipe faz o check-in lendo o código pela câmera do celular.",
    destaques: [
      "API REST em Spring Boot 4 / Java 21 com autenticação JWT e Spring Security",
      "Fila de envio de e-mails com templates, convites e lembretes",
      "Leitura de QR Code no navegador para check-in na entrada",
      "Deploy com Docker, Nginx e CI/CD no GitHub Actions; teste de carga com k6",
    ],
    techs: ["React", "Tailwind", "Spring Boot", "Java 21", "PostgreSQL", "Docker"],
    deploy: "https://ingressos.santiagochiniske.com.br/",
  },
  {
    titulo: "Portfólio Tainá",
    largo: true,
    imagem: ImgTaina,
    alt: "Página inicial do portfólio da designer Tainá",
    descricao:
      "Portfólio de uma designer de produto: transformei o layout criado no Figma em um site React responsivo, fiel ao design.",
    techs: ["React", "CSS", "Figma"],
    github: "https://github.com/Tainaa28/portfolio",
    deploy: "https://portfolio-git-main-rtaina-s-projects.vercel.app/",
  },
  {
    titulo: "Controle de Estoque",
    descricao:
      "Aplicação full stack para cadastro e movimentação de itens de estoque, com API em Node/Express e interface em React.",
    techs: ["React", "Node.js", "Express"],
    github: "https://github.com/SantiagoChiniske/controle_estoque",
  },
  {
    titulo: "Library API",
    descricao:
      "API REST de biblioteca em Spring Boot com JPA, validações e boas práticas de camadas (controller, service, repository).",
    techs: ["Java", "Spring Boot", "JPA"],
    github: "https://github.com/SantiagoChiniske/Library-API",
  },
];

// Projetos internos: sem código ou telas reais (confidenciais) — mostra problema, solução e impacto.
export const projetosEmpresa = [
  {
    titulo: "Automação de liberações com Python",
    texto:
      "Robôs com Selenium e Pandas que fazem inclusões e liberações em sistemas internos e na biblioteca digital. Basta informar os RAs dos alunos: o que era feito tela por tela agora roda sozinho.",
    techs: ["Python", "Selenium", "Pandas"],
  },
  {
    titulo: "Abertura automática de chamados no GLPI",
    texto:
      "Rotinas que identificam equipamentos sem sincronização e vencimentos de certificados digitais, domínios e contratos, abrindo chamados automaticamente antes que virem incidentes.",
    techs: ["Python", "API GLPI"],
  },
  {
    titulo: "Portal de solicitações da equipe de campo",
    texto:
      "Portal web integrado ao GLPI Forms que centraliza os pedidos da equipe de campo e padroniza os processos internos.",
    techs: ["JavaScript", "Apps Script", "GLPI"],
  },
  {
    titulo: "Integração IGA (CORPIA) e notificações",
    texto:
      "Desenvolvimento de APIs e documentação técnica na integração do sistema de identidade, além de webhooks que avisam as equipes no Google Chat.",
    techs: ["APIs REST", "Webhooks"],
  },
  {
    titulo: "Dashboards de SLA e inventário",
    texto:
      "Painéis no Looker Studio, Grafana e Metabase para acompanhar SLAs, inventário de ativos e disponibilidade de equipamentos.",
    techs: ["Looker Studio", "Grafana", "Metabase"],
  },
];

export const experiencias = [
  {
    cargo: "Analista de Gestão de Serviços de TI",
    empresa: "Grupo Educacional Bom Jesus",
    periodo: "mai. 2025 — atual",
    texto:
      "Automação de processos, integração de sistemas e dashboards, além da análise e resolução de chamados corporativos e acadêmicos.",
  },
  {
    cargo: "Suporte de TI Júnior",
    empresa: "Grupo Educacional Bom Jesus",
    periodo: "mar. 2024 — mai. 2025",
    texto:
      "Atendimento presencial e remoto, Active Directory, gestão de Chromebooks no Google for Education e primeiros sistemas em Google Apps Script.",
  },
  {
    cargo: "Auxiliar de Informática",
    empresa: "Colégio Martinus",
    periodo: "set. 2021 — fev. 2024",
    texto:
      "Manutenção de computadores e servidor, Windows Server e Active Directory, atualizações no site e suporte ao TOTVS.",
  },
];
