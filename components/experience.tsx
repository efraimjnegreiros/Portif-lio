"use client";

import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    title: "Desenvolvedor Full Stack",
    company: "Sistema Inout - Gerens Partners",
    period: "Dezembro 2025 - Presente",
    description: [
      "Desenvolvimento do sistema Inout para gestão de múltiplas empresas do grupo",
      "Implementação de cadastros, relacionamentos e relatórios completos (incluindo DRE)",
      "Sistema de permissões customizável para controle de acesso por usuário",
      "Atualmente com 65% das funcionalidades entregues",
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "Railway"],
  },
  {
    title: "Desenvolvedor Full Stack",
    company: "IFPE Campus Jaboatão",
    period: "Fevereiro 2025 - Janeiro 2026",
    description: [
      "Sistema de gestão para farmácia do Abrigo Cristo Redentor",
      "Implementação de sistema completo de autorização e permissão",
      "Gestão de medicamentos, curativos, controle de saída e relatórios",
      "Desenvolvimento de testes manuais e automatizados com Cypress",
    ],
    technologies: ["React", "React Native", "Node.js", "SQL", "Supabase", "Cypress"],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-[#112240]">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-cyan-400 font-mono">02.</span>
          <h2 className="text-3xl font-bold text-slate-200">Experiência</h2>
          <div className="flex-1 h-px bg-slate-700" />
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative pl-8 pb-8 border-l-2 border-slate-700 last:pb-0"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-cyan-400 border-4 border-[#112240]" />

              <div className="bg-[#0a192f] rounded-lg p-6 border border-slate-700/50 hover:border-cyan-400/30 transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-200">{exp.title}</h3>
                    <p className="text-cyan-400 flex items-center gap-2">
                      <Briefcase size={14} />
                      {exp.company}
                    </p>
                  </div>
                  <span className="text-slate-500 text-sm flex items-center gap-2">
                    <Calendar size={14} />
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2 mb-4">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-slate-400 text-sm flex items-start gap-2">
                      <span className="text-cyan-400 mt-1">▸</span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-mono text-cyan-400 bg-cyan-400/10 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
