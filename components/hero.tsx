"use client";

import { Github, Linkedin, Mail, Phone, MapPin, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a192f] via-[#112240] to-[#0d1f3c]" />
      
      {/* Animated grid pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(rgba(100, 180, 255, 0.1) 1px, transparent 1px), 
                             linear-gradient(90deg, rgba(100, 180, 255, 0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="space-y-6 animate-fadeIn">
          <p className="text-cyan-400 font-mono text-sm tracking-widest uppercase">
            Desenvolvedor Full Stack
          </p>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
            <span className="text-balance">Efraim José</span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-blue-600 bg-clip-text text-transparent">
              Negreiros
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed text-pretty">
            Técnico em Desenvolvimento de Sistemas pelo IFPE Campus Jaboatão dos Guararapes. 
            Apaixonado por criar soluções inovadoras com React, React Native, Node.js e mais.
          </p>

          <div className="flex items-center justify-center gap-2 text-slate-400 text-sm">
            <MapPin size={16} className="text-cyan-400" />
            <span>Jaboatão dos Guararapes, PE</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button
              asChild
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white border-0"
            >
              <a href="mailto:efraimnegreiros2@gmail.com">
                <Mail size={18} className="mr-2" />
                Contato
              </a>
            </Button>
            
            <Button
              asChild
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white bg-transparent"
            >
              <a href="https://github.com/efraimjnegreiros" target="_blank" rel="noopener noreferrer">
                <Github size={18} className="mr-2" />
                GitHub
              </a>
            </Button>
            
            <Button
              asChild
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white bg-transparent"
            >
              <a href="https://linkedin.com/in/efraim-jose-negreiros-dos-santos" target="_blank" rel="noopener noreferrer">
                <Linkedin size={18} className="mr-2" />
                LinkedIn
              </a>
            </Button>
          </div>

          <div className="flex items-center justify-center gap-6 pt-2 text-slate-400 text-sm">
            <a href="tel:+5581984446381" className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
              <Phone size={14} />
              (81) 98444-6381
            </a>
            <a href="mailto:efraimnegreiros2@gmail.com" className="flex items-center gap-2 hover:text-cyan-400 transition-colors">
              <Mail size={14} />
              efraimnegreiros2@gmail.com
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown size={32} className="text-slate-500" />
        </div>
      </div>
    </section>
  );
}
