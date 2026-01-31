"use client";

const skillCategories = [
  {
    title: "Front-end",
    skills: [
      { name: "React", level: 90 },
      { name: "React Native", level: 85 },
      { name: "HTML5 / CSS3", level: 90 },
      { name: "JavaScript", level: 88 },
      { name: "Bootstrap", level: 80 },
    ],
  },
  {
    title: "Back-end",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Python / Flask", level: 70 },
      { name: "Java / Spring", level: 60 },
      { name: "APIs REST", level: 85 },
    ],
  },
  {
    title: "Banco de Dados",
    skills: [
      { name: "SQL", level: 85 },
      { name: "PostgreSQL", level: 80 },
      { name: "Supabase", level: 85 },
    ],
  },
  {
    title: "Ferramentas & Outros",
    skills: [
      { name: "Git", level: 85 },
      { name: "Cypress", level: 75 },
      { name: "Pandas", level: 70 },
      { name: "C++ (Arduino)", level: 65 },
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-[#112240]">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-cyan-400 font-mono">04.</span>
          <h2 className="text-3xl font-bold text-slate-200">Habilidades</h2>
          <div className="flex-1 h-px bg-slate-700" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="space-y-4">
              <h3 className="text-lg font-semibold text-cyan-400 mb-4">
                {category.title}
              </h3>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-1">
                      <span className="text-slate-300 text-sm">{skill.name}</span>
                      <span className="text-slate-500 text-sm">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
