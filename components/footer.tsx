"use client";

import { Github, Linkedin, Mail, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-8 px-6 bg-[#0a192f] border-t border-slate-800">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm flex items-center gap-2">
            Feito com <Heart size={14} className="text-cyan-400" /> por Efraim Negreiros
          </p>

          <div className="flex items-center gap-4">
            <a
              href="https://github.com/efraimjnegreiros"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-cyan-400 transition-colors"
              aria-label="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com/in/efraim-jose-negreiros-dos-santos"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-cyan-400 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:efraimnegreiros2@gmail.com"
              className="text-slate-500 hover:text-cyan-400 transition-colors"
              aria-label="E-mail"
            >
              <Mail size={20} />
            </a>
          </div>

          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Todos os direitos reservados
          </p>
        </div>
      </div>
    </footer>
  );
}
