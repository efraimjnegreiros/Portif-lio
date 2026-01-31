"use client";

import { Trophy, Award, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const achievements = [
  {
    title: "Medalha de Ouro - OPEI 2024",
    description: "Olimpíada Pernambucana de Informática - Categoria Júnior",
    organization: "Centro de Informática (CIN) - UFPE",
    icon: Trophy,
    color: "from-yellow-400 to-amber-500",
  },
  {
    title: "Medalha de Prata - OPEI 2025",
    description: "Olimpíada Pernambucana de Informática - Categoria Júnior",
    organization: "Centro de Informática (CIN) - UFPE",
    icon: Trophy,
    color: "from-slate-300 to-slate-400",
  },
];

const certificates = [
  "Data Analytics Essentials",
  "Introduction to Data Science",
  "Introduction to IoT",
  "Networking Essentials",
  "Fundamentos do Python 1",
];

export function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6 bg-[#0a192f]">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-cyan-400 font-mono">05.</span>
          <h2 className="text-3xl font-bold text-slate-200">Conquistas & Certificados</h2>
          <div className="flex-1 h-px bg-slate-700" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-lg bg-[#112240] p-6 border border-slate-700/50 hover:border-cyan-400/30 transition-all duration-300 group"
            >
              <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${achievement.color} opacity-10 blur-2xl group-hover:opacity-20 transition-opacity`} />
              
              <div className="relative z-10">
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${achievement.color} mb-4`}>
                  <achievement.icon size={28} className="text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-slate-200 mb-2">
                  {achievement.title}
                </h3>
                
                <p className="text-slate-400 text-sm mb-1">
                  {achievement.description}
                </p>
                
                <p className="text-cyan-400 text-xs">
                  {achievement.organization}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#112240] rounded-lg p-6 border border-slate-700/50">
          <div className="flex items-center gap-3 mb-6">
            <Award size={24} className="text-cyan-400" />
            <h3 className="text-xl font-semibold text-slate-200">
              Certificados - Cisco Networking Academy
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
            {certificates.map((cert, index) => (
              <div
                key={index}
                className="flex items-center gap-2 p-3 bg-slate-800/50 rounded-lg"
              >
                <span className="text-cyan-400">▸</span>
                <span className="text-slate-300 text-sm">{cert}</span>
              </div>
            ))}
          </div>

          <Button
            asChild
            variant="outline"
            size="sm"
            className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-cyan-400 bg-transparent"
          >
            <a
              href="https://drive.google.com/drive/folders/1CLDeQduCo6BLY2eFJGm29-DlA6CYiqo6?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={14} className="mr-2" />
              Ver todos os certificados
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
