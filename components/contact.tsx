"use client";

import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactInfo = [
  {
    icon: Mail,
    label: "E-mail",
    value: "efraimnegreiros2@gmail.com",
    href: "mailto:efraimnegreiros2@gmail.com",
  },
  {
    icon: Phone,
    label: "Telefone",
    value: "(81) 98444-6381",
    href: "tel:+5581984446381",
  },
  {
    icon: MapPin,
    label: "Localização",
    value: "Jaboatão dos Guararapes, PE",
    href: null,
  },
];

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/efraimjnegreiros",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/in/efraim-jose-negreiros-dos-santos",
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-[#112240]">
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex items-center justify-center gap-4 mb-6">
          <span className="text-cyan-400 font-mono">06.</span>
          <h2 className="text-3xl font-bold text-slate-200">Vamos Conversar?</h2>
        </div>

        <p className="text-slate-400 text-lg mb-12 max-w-xl mx-auto text-pretty">
          Estou sempre aberto a novas oportunidades e parcerias. Se você tem um projeto 
          interessante ou quer apenas trocar uma ideia, entre em contato!
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {contactInfo.map((item, index) => (
            <div
              key={index}
              className="p-6 bg-[#0a192f] rounded-lg border border-slate-700/50 hover:border-cyan-400/30 transition-colors"
            >
              <div className="inline-flex p-3 rounded-lg bg-cyan-400/10 text-cyan-400 mb-4">
                <item.icon size={24} />
              </div>
              <p className="text-slate-500 text-sm mb-1">{item.label}</p>
              {item.href ? (
                <a
                  href={item.href}
                  className="text-slate-200 hover:text-cyan-400 transition-colors text-sm break-all"
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-slate-200 text-sm">{item.value}</p>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-4 mb-8">
          {socialLinks.map((link, index) => (
            <Button
              key={index}
              asChild
              variant="outline"
              size="lg"
              className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-cyan-400 hover:border-cyan-400/50 bg-transparent"
            >
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                <link.icon size={20} className="mr-2" />
                {link.label}
              </a>
            </Button>
          ))}
        </div>

        <Button
          asChild
          size="lg"
          className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white border-0"
        >
          <a href="mailto:efraimnegreiros2@gmail.com">
            <Send size={18} className="mr-2" />
            Enviar E-mail
          </a>
        </Button>
      </div>
    </section>
  );
}
