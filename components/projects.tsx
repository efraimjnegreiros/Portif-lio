"use client";

import { ExternalLink, Github, Smartphone, Globe, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Sistema Inout",
    category: "Web",
    icon: Globe,
    description:
      "Sistema de gestão empresarial para o grupo Gerens Partners. Permite gestão de múltiplas empresas com cadastros de produtos, clientes, contas a pagar/receber, pedidos e relatório DRE completo. Sistema de permissões customizável.",
    technologies: ["React", "Node.js", "PostgreSQL", "Railway"],
    collaborators: "Solo",
    status: "Em desenvolvimento (65%)",
  },
  {
    title: "Sistema Farmácia - Abrigo Cristo Redentor",
    category: "Web",
    icon: Globe,
    description:
      "Sistema completo de gestão de farmácia com autorização, permissão, gestão de medicamentos e curativos, controle de saída dos idosos e relatórios. Inclui testes manuais e automatizados com Cypress.",
    technologies: ["React", "Node.js", "Supabase", "Cypress"],
    collaborators: "Equipe de 6 pessoas",
  },
  {
    title: "App Coro Jovem Alpha",
    category: "Mobile PWA",
    icon: Smartphone,
    description:
      "Aplicativo PWA para gestão do coro com cadastro de ensaios e membros, controle de presença, justificativas, visualização de aniversariantes e estatísticas de frequência em percentual.",
    technologies: ["React Native", "Node.js", "Supabase"],
    collaborators: "Solo",
    link: "https://beautiful-basbousa-98e1b3.netlify.app/",
  },
  {
    title: "App Unijovem",
    category: "Mobile PWA",
    icon: Smartphone,
    description:
      "Aplicativo PWA para gestão de grupo de estudos com cadastro de estudos e membros, visualização de aniversariantes, filtros e registro de presença nos encontros.",
    technologies: ["React Native", "Node.js", "Supabase"],
    collaborators: "Solo",
    link: "https://friendly-empanada-d048cf.netlify.app/",
  },
  {
    title: "App OnMarket",
    category: "Mobile",
    icon: Smartphone,
    description:
      "Aplicativo de e-commerce que permite navegar por produtos, adicionar itens ao carrinho e finalizar compras de forma intuitiva.",
    technologies: ["React Native", "Node.js", "Supabase"],
    collaborators: "Equipe de 3 pessoas",
  },
  {
    title: "Dashboard Coro Alpha",
    category: "Análise de Dados",
    icon: BarChart3,
    description:
      "Dashboard dinâmico desenvolvido com Python e bibliotecas de análise de dados para visualização de estatísticas e sequências de presenças e ausências nos ensaios.",
    technologies: ["Python", "Streamlit", "Pandas"],
    collaborators: "Solo",
    link: "https://coroalpha.streamlit.app/",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-[#0a192f]">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-cyan-400 font-mono">03.</span>
          <h2 className="text-3xl font-bold text-slate-200">Projetos</h2>
          <div className="flex-1 h-px bg-slate-700" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-[#112240] rounded-lg p-6 border border-slate-700/50 hover:border-cyan-400/50 transition-all duration-300 hover:-translate-y-2 flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-lg bg-cyan-400/10 text-cyan-400">
                  <project.icon size={24} />
                </div>
                <span className="text-xs font-mono text-slate-500 px-2 py-1 bg-slate-800 rounded">
                  {project.category}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-slate-200 mb-2 group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>

              <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">
                {project.description}
              </p>

              {project.status && (
                <p className="text-xs text-cyan-400 mb-3">
                  {project.status}
                </p>
              )}

              <p className="text-xs text-slate-500 mb-4">
                👥 {project.collaborators}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 text-xs font-mono text-slate-400 bg-slate-800 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.link && (
                <Button
                  asChild
                  variant="ghost"
                  size="sm"
                  className="w-fit text-slate-400 hover:text-cyan-400 p-0"
                >
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={16} className="mr-2" />
                    Ver projeto
                  </a>
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
