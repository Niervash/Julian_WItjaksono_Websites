import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  PROJECT_CATEGORIES,
  ALL_PROJECTS_FILTER,
  featuredProjects,
  otherProjects,
  projects,
} from "../../../column";
import type { Project, ProjectFilter } from "../../../column";
import {
  ArrowRight,
  ExternalLink,
  Github,
  Presentation,
} from "lucide-react";
import ProjectStatusBadge from "../status-badge";
import usePresentationAvailability from "../../../hooks/usePresentationAvailability";

const PROJECT_FALLBACK_IMAGE = "/images/project-placeholder.svg";

const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>) => {
  const image = event.currentTarget;
  if (image.getAttribute("src") !== PROJECT_FALLBACK_IMAGE) {
    image.src = PROJECT_FALLBACK_IMAGE;
  }
};

interface ProjectCardProps {
  project: Project;
  compact?: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  compact = false,
}) => {
  const cover = project.screenshots[0];
  const coverSrc = cover?.src ?? project.coverImage?.src ?? PROJECT_FALLBACK_IMAGE;
  const coverAlt = cover?.alt ?? project.coverImage?.alt ?? `Screenshot ${project.title} belum tersedia`;
  const visibleTech = project.technologies.slice(0, compact ? 5 : 6);
  const remainingTech = project.technologies.length - visibleTech.length;
  const caseStudyUrl = `/projects/${project.slug}`;

  return (
    <article className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
      <div className="grow flex flex-col">
        {/* Cover */}
        <Link
          to={caseStudyUrl}
          aria-label={`Buka studi kasus ${project.title}`}
          className="relative block aspect-[16/9] bg-slate-100 overflow-hidden border-b border-slate-100"
        >
          <img
            src={coverSrc}
            alt={coverAlt}
            loading="lazy"
            onError={handleImageError}
            className={`w-full h-full transition-transform duration-300 ${
              cover || project.coverImage
                ? "object-cover object-top group-hover:scale-[1.02]"
                : "object-contain"
            }`}
          />
          <span className="absolute top-3 left-3 inline-flex rounded-full bg-white/95 backdrop-blur-sm p-0.5 shadow-sm">
            <ProjectStatusBadge status={project.status} />
          </span>
          {!cover && project.coverImage && (
            <span className="absolute bottom-3 left-3 bg-white/90 text-slate-600 text-[10px] font-semibold px-2.5 py-1 rounded-full">
              Ilustrasi proyek
            </span>
          )}
          {!cover && !project.coverImage && (
            <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm text-slate-600 text-[10px] font-semibold px-2.5 py-1 rounded-full border border-slate-200 font-sans">
              Screenshot belum tersedia
            </span>
          )}
        </Link>

        {/* Content */}
        <div className={compact ? "p-5 space-y-3" : "p-6 space-y-4"}>
          <div className="flex flex-wrap items-center gap-1.5">
            {project.category.map((cat) => (
              <span
                key={cat}
                className="text-[11px] font-semibold font-sans px-2.5 py-1 rounded-full bg-blue-50 text-blue-600"
              >
                {cat}
              </span>
            ))}
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-medium font-sans px-2.5 py-1 rounded-full bg-slate-100 text-slate-600"
              >
                {tag}
              </span>
            ))}
          </div>

          <h3
            className={`font-bold text-slate-900 font-sans tracking-tight leading-snug ${
              compact ? "text-lg" : "text-xl"
            }`}
          >
            <Link
              to={caseStudyUrl}
              className="hover:text-blue-600 transition-colors"
            >
              {project.title}
            </Link>
          </h3>

          <p
            className={`text-slate-600 text-sm leading-relaxed font-sans ${
              compact ? "line-clamp-2" : "line-clamp-3"
            }`}
          >
            {project.description}
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {visibleTech.map((tech) => (
              <span
                key={tech.name}
                className="text-[11px] font-medium font-sans px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200/60"
              >
                {tech.name}
              </span>
            ))}
            {remainingTech > 0 && (
              <span className="text-[11px] font-medium font-sans px-2.5 py-1 rounded-md bg-white text-slate-500 border border-dashed border-slate-300">
                +{remainingTech} lainnya
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Footer actions */}
      <div className="px-5 sm:px-6 py-4 bg-slate-50/70 border-t border-slate-100 flex flex-wrap items-center gap-2">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold font-sans bg-white border border-slate-200 text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors"
          >
            <Github size={14} /> GitHub
          </a>
        )}
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold font-sans bg-white border border-slate-200 text-blue-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors"
          >
            <ExternalLink size={14} /> Live Demo
          </a>
        )}
        <Link
          to={caseStudyUrl}
          className="ml-auto inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold font-sans bg-slate-900 text-white hover:bg-blue-600 transition-colors"
        >
          View Case Study <ArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
};

const ProjectsPage: React.FC = () => {
  const [filter, setFilter] = useState<ProjectFilter>(ALL_PROJECTS_FILTER);
  const presentation = usePresentationAvailability();

  const filters: ProjectFilter[] = [
    ALL_PROJECTS_FILTER,
    ...PROJECT_CATEGORIES,
  ];

  const matchesFilter = (project: Project) =>
    filter === ALL_PROJECTS_FILTER || project.category.includes(filter);

  const filteredFeatured = featuredProjects.filter(matchesFilter);
  const filteredOther = otherProjects.filter(matchesFilter);
  const totalVisible = filteredFeatured.length + filteredOther.length;

  return (
    <section
      id="projects"
      className="py-20 bg-slate-50 border-b border-slate-200/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-6">
          <div>
            <span className="text-xs uppercase tracking-widest font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans mt-3">
              Project &amp; Portfolio
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-sans mt-1 max-w-xl">
              Studi kasus proyek yang saya kerjakan—masalah yang diselesaikan,
              solusi, alur bisnis dan teknis, teknologi, serta status
              verifikasinya.
            </p>
          </div>

          <div className="flex flex-col sm:items-start lg:items-end gap-3">
            {presentation.status === "available" && (
              <Link
                to="/portfolio-ppt"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white border border-blue-100 hover:border-blue-600 text-xs font-semibold font-sans transition-colors"
              >
                <Presentation size={15} /> View Portfolio PPT
              </Link>
            )}

            <div
              role="group"
              aria-label="Filter kategori proyek"
              className="flex flex-wrap gap-2"
            >
              {filters.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  aria-pressed={filter === cat}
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
        </div>

        <p
          className="text-xs text-slate-500 font-sans mb-8"
          aria-live="polite"
        >
          Menampilkan {totalVisible} dari {projects.length} proyek
          {filter !== ALL_PROJECTS_FILTER ? ` · Kategori: ${filter}` : ""}.
        </p>

        {/* Projects */}
        {totalVisible === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 px-6 py-14 text-center">
            <h3 className="text-base font-bold text-slate-900 font-sans">
              Belum ada proyek untuk kategori ini
            </h3>
            <p className="text-slate-500 text-sm font-sans mt-1">
              {filter === ALL_PROJECTS_FILTER
                ? "Proyek akan segera dipublikasikan di halaman ini."
                : `Belum ada proyek dengan kategori ${filter}. Pilih "All Projects" untuk melihat semua proyek.`}
            </p>
          </div>
        ) : (
          <>
            {filteredFeatured.length > 0 && (
              <>
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-900 font-sans">
                  Proyek Unggulan
                </h3>
                <p className="text-sm text-slate-600 font-sans mt-1">
                  Machine learning, deep learning, dan penerapan data science.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredFeatured.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
              </>
            )}

            {filteredOther.length > 0 && (
              <div
                className={
                  filteredFeatured.length > 0
                    ? "mt-16 pt-12 border-t border-slate-200/70"
                    : ""
                }
              >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
                  <div>
                    <span className="text-xs uppercase tracking-widest font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                      Other Projects
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-sans mt-3">
                      Proyek Lainnya
                    </h3>
                    <p className="text-slate-600 text-sm sm:text-base font-sans mt-1 max-w-xl">
                      Proyek web dan eksperimen tambahan sebagai pendukung
                      portofolio.
                    </p>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 font-sans shrink-0">
                    {filteredOther.length} proyek
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredOther.map((project) => (
                    <ProjectCard key={project.id} project={project} compact />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default ProjectsPage;
