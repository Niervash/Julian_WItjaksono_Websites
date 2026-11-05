import React, { useState } from "react";
import { Link } from "react-router-dom";
import { projects } from "../../../column";
import { ExternalLink, Github, ArrowRight } from "lucide-react";

const ProjectsPage: React.FC = () => {
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "React", "Next.js", "Python", "Full-Stack"];

  const filteredProjects = projects.filter((project) => {
    if (filter === "All") return true;
    return project.technologies.some((tech) =>
      tech.toLowerCase().includes(filter.toLowerCase()),
    );
  });

  return (
    <section
      id="projects"
      className="py-20 bg-slate-50 border-b border-slate-200/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs uppercase tracking-widest font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans mt-3">
              Project & Portfolio
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-sans mt-1 max-w-xl">
              Dokumentasi Project profesional maupun personal yang telah di
              buat.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-sans transition-colors ${
                  filter === cat
                    ? "bg-slate-900 text-white shadow-sm"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                {/* Project Image Header */}
                <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden border-b border-slate-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "https://via.placeholder.com/600x400?text=Project+Preview";
                    }}
                  />
                  <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full font-sans">
                    {project.date}
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-slate-900 font-sans tracking-tight">
                    {project.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed font-sans line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-medium font-sans px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Action Links */}
              <div className="px-6 py-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1.5 font-sans"
                    >
                      <ExternalLink size={14} /> Demo Live
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 font-sans"
                    >
                      <Github size={14} /> Source Code
                    </a>
                  )}
                </div>

                <Link
                  to={`/projects/${project.id}`}
                  className="text-xs font-bold text-slate-800 hover:text-blue-600 flex items-center gap-1 font-sans transition-colors"
                >
                  Detail <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsPage;
