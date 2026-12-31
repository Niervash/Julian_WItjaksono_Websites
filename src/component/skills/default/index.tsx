import React from "react";
import {
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiGit,
  SiDocker,
  SiPython,
  SiTensorflow,
  SiPytorch,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiPostgresql,
  SiNodedotjs,
  SiJavascript,
  SiMysql,
  SiFlask,
  SiFastapi,
} from "react-icons/si";

const skillCategories = [
  {
    title: "Bahasa Pemrograman",
    description: "Bahasa utama yang digunakan untuk pengolahan data & web",
    skills: [
      { name: "Python", icon: SiPython, level: "Advanced" },
      { name: "TypeScript", icon: SiTypescript, level: "intermediate" },
      { name: "JavaScript", icon: SiJavascript, level: "intermediate" },
    ],
  },
  {
    title: "Frontend & UI",
    description: "Framework & tools pembuatan antarmuka web responsif",
    skills: [
      { name: "React", icon: SiReact, level: "intermediate" },
      { name: "Tailwind CSS", icon: SiTailwindcss, level: "intermediate" },
    ],
  },
  {
    title: "Backend ",
    description: "Pengembangan server, API, dan pengelolaan data",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, level: "Intermediate" },
      { name: "Flask", icon: SiFlask, level: "Intermediate" },
      { name: "FastAPI", icon: SiFastapi, level: "Intermediate" },
    ],
  },
  {
    title: "Database",
    description: "Pengembangan server, API, dan pengelolaan data",
    skills: [
      { name: "MySql", icon: SiMysql, level: "Intermediate" },
      { name: "PostgreSQL", icon: SiPostgresql, level: "Intermediate" },
    ],
  },
  {
    title: "Machine Learning & Deep Learning",
    description: "Library untuk pemodelan, pelatihan, dan analisis data.",
    skills: [
      { name: "TensorFlow", icon: SiTensorflow, level: "Intermediate" },
      { name: "PyTorch", icon: SiPytorch, level: "Intermediate" },
      { name: "Scikit-learn", icon: SiScikitlearn, level: "Advanced" },
      { name: "Pandas", icon: SiPandas, level: "Advanced" },
      { name: "NumPy", icon: SiNumpy, level: "Advanced" },
    ],
  },
  {
    title: "DevOps & Tools",
    description: "Kontainerisasi, kontrol versi, dan lingkungan kerja",
    skills: [
      { name: "Docker", icon: SiDocker, level: "Intermediate" },
      { name: "Git", icon: SiGit, level: "Advanced" },
    ],
  },
];

const orderedSkillCategories = [
  ...skillCategories.filter((category) => category.title === "Machine Learning & Deep Learning"),
  ...skillCategories.filter((category) => category.title !== "Machine Learning & Deep Learning"),
];

const ToolsCarousel: React.FC = () => {
  return (
    <section
      id="skills"
      className="py-20 bg-slate-50 border-b border-slate-200/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-widest font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            Technical Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans mt-3">
            Keahlian & Teknologi
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-sans mt-2">
            Teknologi dan tools yang saya kuasai dan gunakan dalam membangun
            aplikasi.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {orderedSkillCategories.map((cat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-bold text-slate-900 font-sans mb-1">
                {cat.title}
              </h3>
              <p className="text-xs text-slate-500 font-sans mb-4">
                {cat.description}
              </p>

              <div className="space-y-3">
                {cat.skills.map((skill, sIdx) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={sIdx}
                      className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5 text-slate-700" />
                        <span className="text-sm font-semibold text-slate-800 font-sans">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-[11px] font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                        {skill.level}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolsCarousel;
