"use client";

import { Code2, GraduationCap, Trophy, Users } from "lucide-react";

const highlights = [
  {
    icon: GraduationCap,
    title: "Formação",
    description: "Técnico em Desenvolvimento de Sistemas - IFPE Campus Jaboatão dos Guararapes",
  },
  {
    icon: Code2,
    title: "Stack Principal",
    description: "React, React Native, Node.js, SQL, Python, PostgreSQL",
  },
  {
    icon: Trophy,
    title: "Conquistas",
    description: "Medalhista OPEI 2024 (Ouro) e 2025 (Prata)",
  },
  {
    icon: Users,
    title: "Colaboração",
    description: "Experiência em projetos colaborativos e liderança técnica",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[#0a192f]">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-cyan-400 font-mono">01.</span>
          <h2 className="text-3xl font-bold text-slate-200">Sobre Mim</h2>
          <div className="flex-1 h-px bg-slate-700" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <p className="text-slate-400 leading-relaxed">
              Sou um desenvolvedor Full Stack apaixonado por criar soluções eficientes e inovadoras. 
              Atualmente, estou concluindo minha formação técnica em Desenvolvimento de Sistemas pelo 
              <span className="text-cyan-400"> IFPE Campus Jaboatão dos Guararapes</span>.
            </p>
            
            <p className="text-slate-400 leading-relaxed">
              Minha jornada inclui desenvolvimento de sistemas completos, desde aplicativos mobile 
              até sistemas web complexos de gestão empresarial. Tenho experiência com metodologias 
              ágeis, testes automatizados e integração de APIs REST.
            </p>

            <p className="text-slate-400 leading-relaxed">
              Busco integrar uma equipe colaborativa onde possa continuar aprendendo, compartilhando 
              conhecimentos e agregando valor aos projetos.
            </p>

            <div className="pt-4">
              <p className="text-sm text-slate-500 mb-3">Principais tecnologias:</p>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {["React / React Native", "Node.js", "PostgreSQL / SQL", "Python / Flask", "HTML / CSS / JS", "Java / Spring", "Cypress", "Git"].map((tech) => (
                  <span key={tech} className="flex items-center gap-2 text-slate-300">
                    <span className="text-cyan-400">▸</span>
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="group p-5 rounded-lg bg-[#112240] border border-slate-700/50 hover:border-cyan-400/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-cyan-400/10 text-cyan-400 group-hover:bg-cyan-400/20 transition-colors">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-200 mb-1">{item.title}</h3>
                    <p className="text-sm text-slate-400">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
