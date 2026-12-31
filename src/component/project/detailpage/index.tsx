import { useEffect, useMemo, useState } from "react";
import type { ReactNode, SyntheticEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Github,
  ImageOff,
  Info,
  Layers,
  Lightbulb,
  ListChecks,
  Presentation,
  Target,
  Users,
  Workflow,
  Wrench,
  X,
  ZoomIn,
} from "lucide-react";
import { getProjectByIdentifier, portfolioPresentation } from "../../../column";
import type { WorkflowStep } from "../../../column";
import { UserLayout } from "../../../layout";
import ProjectStatusBadge from "../status-badge";
import usePresentationAvailability from "../../../hooks/usePresentationAvailability";

const PROJECT_FALLBACK_IMAGE = "/images/project-placeholder.svg";

const handleImageError = (event: SyntheticEvent<HTMLImageElement>) => {
  const image = event.currentTarget;
  if (image.getAttribute("src") !== PROJECT_FALLBACK_IMAGE) {
    image.src = PROJECT_FALLBACK_IMAGE;
  }
};

interface CaseStudySectionProps {
  id: string;
  letter: string;
  title: string;
  icon: ReactNode;
  children: ReactNode;
}

const CaseStudySection = ({
  id,
  letter,
  title,
  icon,
  children,
}: CaseStudySectionProps) => (
  <section
    id={id}
    className="scroll-mt-24 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8"
  >
    <div className="flex items-center gap-3 mb-4 sm:mb-5">
      <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 text-xs font-extrabold flex items-center justify-center border border-blue-100 shrink-0 font-sans">
        {letter}
      </span>
      <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight font-sans flex items-center gap-2">
        <span className="text-blue-600 shrink-0">{icon}</span>
        <span>{title}</span>
      </h2>
    </div>
    {children}
  </section>
);

const WorkflowList = ({ steps }: { steps: WorkflowStep[] }) => (
  <ol>
    {steps.map((step, index) => (
      <li key={`${step.title}-${index}`} className="flex gap-3">
        <div className="flex flex-col items-center">
          <span className="w-7 h-7 rounded-full bg-blue-50 text-blue-600 text-[11px] font-bold flex items-center justify-center border border-blue-100 shrink-0 font-sans">
            {String(index + 1).padStart(2, "0")}
          </span>
          {index < steps.length - 1 && (
            <span
              className="w-px flex-1 bg-slate-200 my-1"
              aria-hidden="true"
            />
          )}
        </div>
        <div className={index < steps.length - 1 ? "pb-5 min-w-0" : "min-w-0"}>
          <p className="text-sm font-semibold text-slate-900 font-sans leading-snug">
            {step.title}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed mt-1">
            {step.description}
          </p>
        </div>
      </li>
    ))}
  </ol>
);

const EmptyNote = ({ children }: { children: ReactNode }) => (
  <div className="flex items-start gap-2.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-3.5">
    <Info size={16} className="text-slate-400 shrink-0 mt-0.5" />
    <p className="text-xs sm:text-sm text-slate-500 font-sans leading-relaxed">
      {children}
    </p>
  </div>
);

const ContributionList = ({
  title,
  items,
}: {
  title: string;
  items: string[];
}) => (
  <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4">
    <h3 className="text-xs uppercase tracking-widest font-bold text-slate-500 font-sans mb-2">
      {title}
    </h3>
    <ul className="space-y-2">
      {items.map((item, index) => (
        <li
          key={index}
          className="flex gap-2 text-sm text-slate-700 font-sans leading-relaxed"
        >
          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

const ProjectDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = useMemo(
    () => (id ? getProjectByIdentifier(id) : undefined),
    [id],
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const presentation = usePresentationAvailability();

  const screenshots = project?.screenshots ?? [];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const total = Math.max(screenshots.length, 1);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight") {
        setLightboxIndex((current) =>
          current === null ? null : (current + 1) % total,
        );
      }
      if (event.key === "ArrowLeft") {
        setLightboxIndex((current) =>
          current === null ? null : (current - 1 + total) % total,
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, screenshots.length]);

  if (!project) {
    return (
      <UserLayout>
        <section className="bg-slate-50 pt-28 md:pt-32 pb-20 md:pb-24 min-h-screen flex items-center">
          <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center">
              <Info size={26} />
            </div>
            <span className="inline-block mt-5 text-xs uppercase tracking-widest font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
              404
            </span>
            <h1 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-sans">
              Proyek tidak ditemukan
            </h1>
            <p className="mt-2 text-slate-600 text-sm sm:text-base font-sans">
              Proyek yang Anda cari tidak tersedia atau sudah dipindahkan.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/home"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold font-sans transition-colors"
              >
                <ArrowLeft size={14} /> Kembali ke Beranda
              </Link>
              <Link
                to="/home"
                state={{ scrollTo: "projects" }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 text-xs font-semibold font-sans transition-colors"
              >
                Lihat Semua Proyek
              </Link>
            </div>
          </div>
        </section>
      </UserLayout>
    );
  }

  const cover = project.screenshots[0];
  const hasBusinessWorkflow = project.businessWorkflow.length > 0;
  const hasTechnicalWorkflow = project.technicalWorkflow.length > 0;
  const hasTechStack = project.technologies.length > 0;
  const hasFeatures = project.features.length > 0;
  const hasChallenges = project.challenges.length > 0;
  const hasResultsContent =
    project.results.length > 0 || project.lessonsLearned.length > 0;
  const hasContributionData =
    Boolean(project.role) ||
    project.contributions.responsibilities.length > 0 ||
    project.contributions.featuresImplemented.length > 0 ||
    project.contributions.technicalDecisions.length > 0 ||
    Boolean(project.contributions.teamCollaboration);

  const repositories =
    project.repositories.length > 0
      ? project.repositories
      : project.githubUrl
        ? [{ label: "Repositori GitHub", url: project.githubUrl }]
        : [];

  const hasPresentationFiles =
    presentation.status === "available" &&
    (presentation.hasPptx || presentation.hasPdf);
  const hasPendingOrAvailablePresentation =
    presentation.status === "checking" || hasPresentationFiles;
  const hasProjectLinks =
    Boolean(project.demoUrl) ||
    Boolean(project.presentationUrl) ||
    repositories.length > 0 ||
    hasPendingOrAvailablePresentation;

  const scrollToSection = (sectionId: string) => {
    document
      .getElementById(sectionId)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const showPrevScreenshot = () => {
    if (screenshots.length === 0) return;
    setLightboxIndex((current) =>
      current === null
        ? null
        : (current - 1 + screenshots.length) % screenshots.length,
    );
  };

  const showNextScreenshot = () => {
    if (screenshots.length === 0) return;
    setLightboxIndex((current) =>
      current === null ? null : (current + 1) % screenshots.length,
    );
  };

  const tocItems = [
    { id: "overview", letter: "A", label: "Project Overview" },
    { id: "problem", letter: "B", label: "Business Problem" },
    { id: "solution", letter: "C", label: "Solution" },
    { id: "contribution", letter: "D", label: "My Contribution" },
    ...(hasBusinessWorkflow
      ? [{ id: "business-workflow", letter: "E", label: "Business Workflow" }]
      : []),
    ...(hasTechnicalWorkflow
      ? [
          {
            id: "technical-workflow",
            letter: "F",
            label: "Technical Workflow",
          },
        ]
      : []),
    ...(hasTechStack
      ? [{ id: "tech-stack", letter: "G", label: "Technology Stack" }]
      : []),
    ...(hasFeatures
      ? [{ id: "features", letter: "H", label: "Key Features" }]
      : []),
    { id: "screenshots", letter: "I", label: "Visual Proyek" },
    ...(hasChallenges
      ? [{ id: "challenges", letter: "J", label: "Challenges & Solutions" }]
      : []),
    { id: "results", letter: "K", label: "Results & Lessons" },
    { id: "links", letter: "L", label: "Project Links" },
  ];

  return (
    <UserLayout>
      <section className="bg-slate-50 pt-28 md:pt-32 pb-20 md:pb-24 border-b border-slate-100 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Link
            to="/home"
            state={{ scrollTo: "projects" }}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate-500 hover:text-blue-600 transition-colors mb-6 group font-sans font-semibold"
          >
            <ArrowLeft
              size={16}
              className="transition-transform group-hover:-translate-x-1"
            />
            Back to Projects
          </Link>

          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden"
          >
            <div className="grid lg:grid-cols-12">
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col gap-5">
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

                <div className="space-y-3">
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight font-sans">
                    {project.title}
                  </h1>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans max-w-2xl">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <ProjectStatusBadge status={project.status} size="md" />
                  {project.projectType && (
                    <span className="text-xs text-slate-500 font-sans">
                      {project.projectType}
                    </span>
                  )}
                </div>

                {(project.demoUrl || project.githubUrl) && (
                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold font-sans transition-colors"
                      >
                        <ExternalLink size={15} /> Live Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 text-xs font-semibold font-sans transition-colors"
                      >
                        <Github size={15} /> GitHub
                      </a>
                    )}
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 relative bg-slate-100 border-t lg:border-t-0 lg:border-l border-slate-100 min-h-[220px] lg:min-h-[320px]">
                {cover ? (
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(0)}
                    aria-label="Perbesar screenshot"
                    className="group absolute inset-0 w-full h-full block cursor-zoom-in"
                  >
                    <img
                      src={cover.src}
                      alt={cover.alt}
                      onError={handleImageError}
                      className="w-full h-full object-cover object-top"
                    />
                    <span className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-slate-900 text-xs font-semibold px-3 py-1.5 rounded-lg shadow flex items-center gap-1.5 font-sans">
                        <ZoomIn size={14} /> Perbesar
                      </span>
                    </span>
                  </button>
                ) : project.coverImage ? (
                  <div className="absolute inset-0 bg-slate-900">
                    <img src={project.coverImage.src} alt={project.coverImage.alt} className="w-full h-full object-contain" />
                  </div>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50 p-4">
                    <img
                      src={PROJECT_FALLBACK_IMAGE}
                      alt={`Screenshot ${project.title} belum tersedia`}
                      className="w-full max-w-sm rounded-xl border border-slate-200 bg-white"
                    />
                    <span className="mt-2 text-[11px] font-semibold text-slate-500 font-sans">
                      Screenshot belum tersedia
                    </span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Table of contents */}
          <nav
            aria-label="Daftar isi studi kasus"
            className="mt-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 sm:p-5"
          >
            <p className="text-[11px] uppercase tracking-widest font-bold text-slate-400 font-sans mb-3">
              Isi Studi Kasus
            </p>
            <div className="flex flex-wrap gap-2">
              {tocItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium font-sans text-slate-600 bg-slate-50 border border-slate-200/80 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-colors"
                >
                  <span className="font-bold text-blue-600">{item.letter}</span>
                  {item.label}
                </button>
              ))}
            </div>
          </nav>

          <div className="mt-6 space-y-6">
            {/* A. Project Overview */}
            <CaseStudySection
              id="overview"
              letter="A"
              title="Project Overview"
              icon={<Info size={18} />}
            >
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
                {project.overview}
              </p>
              <dl className="mt-5 grid sm:grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4">
                  <dt className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest font-bold text-slate-500 font-sans">
                    <Target size={13} className="text-blue-600 shrink-0" />{" "}
                    Tujuan Proyek
                  </dt>
                  <dd className="mt-1.5 text-sm text-slate-700 leading-relaxed font-sans">
                    {project.objective}
                  </dd>
                </div>
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4">
                  <dt className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest font-bold text-slate-500 font-sans">
                    <Layers size={13} className="text-blue-600 shrink-0" />{" "}
                    Jenis Proyek
                  </dt>
                  <dd className="mt-1.5 text-sm text-slate-700 leading-relaxed font-sans">
                    {project.projectType}
                  </dd>
                </div>
                {project.users && (
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4">
                    <dt className="flex items-center gap-1.5 text-[11px] uppercase tracking-widest font-bold text-slate-500 font-sans">
                      <Users size={13} className="text-blue-600 shrink-0" />{" "}
                      Pengguna
                    </dt>
                    <dd className="mt-1.5 text-sm text-slate-700 leading-relaxed font-sans">
                      {project.users}
                    </dd>
                  </div>
                )}
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4">
                  <dt className="text-[11px] uppercase tracking-widest font-bold text-slate-500 font-sans">
                    Status Proyek
                  </dt>
                  <dd className="mt-1.5 space-y-2">
                    <ProjectStatusBadge status={project.status} />
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                      {project.statusNote}
                    </p>
                  </dd>
                </div>
              </dl>
            </CaseStudySection>

            {/* B. Business Problem & C. Solution */}
            <div className="grid lg:grid-cols-2 gap-6">
              <CaseStudySection
                id="problem"
                letter="B"
                title="Business Problem"
                icon={<AlertTriangle size={18} />}
              >
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
                  {project.problem}
                </p>
              </CaseStudySection>
              <CaseStudySection
                id="solution"
                letter="C"
                title="Solution"
                icon={<CheckCircle2 size={18} />}
              >
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
                  {project.solution}
                </p>
              </CaseStudySection>
            </div>

            {/* D. My Contribution */}
            <CaseStudySection
              id="contribution"
              letter="D"
              title="My Contribution"
              icon={<Users size={18} />}
            >
              {!hasContributionData ? (
                <EmptyNote>
                  Detail kontribusi pribadi—peran, tanggung jawab, fitur yang
                  dikerjakan, keputusan teknis, dan kolaborasi tim—belum diisi
                  untuk proyek ini. Bagian ini sengaja tidak memuat klaim agar
                  informasi tetap akurat.
                </EmptyNote>
              ) : (
                <div className="space-y-4">
                  {project.role && (
                    <div className="rounded-xl border border-blue-100 bg-blue-50/60 px-4 py-3">
                      <p className="text-[11px] uppercase tracking-widest font-bold text-blue-600 font-sans">
                        Role
                      </p>
                      <p className="mt-1 text-sm text-slate-800 leading-relaxed font-sans">
                        {project.role}
                      </p>
                    </div>
                  )}
                  <div className="grid md:grid-cols-2 gap-4">
                    {project.contributions.responsibilities.length > 0 && (
                      <ContributionList
                        title="Responsibilities"
                        items={project.contributions.responsibilities}
                      />
                    )}
                    {project.contributions.featuresImplemented.length > 0 && (
                      <ContributionList
                        title="Features Implemented"
                        items={project.contributions.featuresImplemented}
                      />
                    )}
                    {project.contributions.technicalDecisions.length > 0 && (
                      <ContributionList
                        title="Technical Decisions"
                        items={project.contributions.technicalDecisions}
                      />
                    )}
                  </div>
                  {project.contributions.teamCollaboration && (
                    <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4">
                      <h3 className="text-xs uppercase tracking-widest font-bold text-slate-500 font-sans mb-2">
                        Team Collaboration
                      </h3>
                      <p className="text-sm text-slate-700 leading-relaxed font-sans whitespace-pre-line">
                        {project.contributions.teamCollaboration}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </CaseStudySection>

            {/* E. Business Workflow & F. Technical Workflow */}
            {(hasBusinessWorkflow || hasTechnicalWorkflow) && (
              <div
                className={
                  hasBusinessWorkflow && hasTechnicalWorkflow
                    ? "grid lg:grid-cols-2 gap-6"
                    : ""
                }
              >
                {hasBusinessWorkflow && (
                  <CaseStudySection
                    id="business-workflow"
                    letter="E"
                    title="Business Workflow"
                    icon={<Workflow size={18} />}
                  >
                    <WorkflowList steps={project.businessWorkflow} />
                  </CaseStudySection>
                )}
                {hasTechnicalWorkflow && (
                  <CaseStudySection
                    id="technical-workflow"
                    letter="F"
                    title="Technical Workflow"
                    icon={<Layers size={18} />}
                  >
                    <WorkflowList steps={project.technicalWorkflow} />
                  </CaseStudySection>
                )}
              </div>
            )}

            {/* G. Technology Stack */}
            {hasTechStack && (
              <CaseStudySection
                id="tech-stack"
                letter="G"
                title="Technology Stack"
                icon={<Wrench size={18} />}
              >
                <div className="grid sm:grid-cols-2 gap-3">
                  {project.technologies.map((tech) => (
                    <div
                      key={tech.name}
                      className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4"
                    >
                      <p className="text-sm font-bold text-slate-900 font-sans">
                        {tech.name}
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                        {tech.purpose}
                      </p>
                    </div>
                  ))}
                </div>
              </CaseStudySection>
            )}

            {/* H. Key Features */}
            {hasFeatures && (
              <CaseStudySection
                id="features"
                letter="H"
                title="Key Features"
                icon={<ListChecks size={18} />}
              >
                <div className="grid sm:grid-cols-2 gap-3">
                  {project.features.map((feature) => (
                    <div
                      key={feature.title}
                      className="flex gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/60 p-4"
                    >
                      <CheckCircle2
                        size={16}
                        className="text-blue-600 shrink-0 mt-0.5"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900 font-sans leading-snug">
                          {feature.title}
                        </p>
                        <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CaseStudySection>
            )}

            {/* I. Screenshots */}
            <CaseStudySection
              id="screenshots"
              letter="I"
              title="Visual Proyek"
              icon={<ZoomIn size={18} />}
            >
              {screenshots.length > 0 ? (
                <div className="grid sm:grid-cols-2 gap-4">
                  {screenshots.map((shot, index) => (
                    <figure
                      key={shot.src}
                      className={`rounded-xl border border-slate-200/80 overflow-hidden bg-white ${
                        screenshots.length === 1 ? "sm:col-span-2" : ""
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(index)}
                        aria-label={`Perbesar screenshot: ${shot.alt}`}
                        className={`group relative block w-full bg-slate-100 overflow-hidden ${
                          screenshots.length === 1
                            ? "aspect-[16/9]"
                            : "aspect-[4/3]"
                        }`}
                      >
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          loading="lazy"
                          onError={handleImageError}
                          className="w-full h-full object-contain bg-slate-50 p-1.5 sm:p-2 group-hover:scale-[1.02] transition-transform duration-300"
                        />
                        <span className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors" />
                        <span className="absolute top-2.5 right-2.5 bg-white/95 text-slate-700 text-[10px] font-semibold px-2 py-1 rounded-md shadow-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity font-sans">
                          <ZoomIn size={12} /> Perbesar
                        </span>
                      </button>
                      <figcaption className="border-t border-slate-100 px-3.5 py-2.5 text-xs text-slate-600 leading-relaxed font-sans">
                        {shot.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              ) : project.coverImage ? (
                <figure className="rounded-xl border border-slate-200 overflow-hidden bg-white">
                  <img src={project.coverImage.src} alt={project.coverImage.alt} loading="lazy" className="w-full max-h-[480px] object-contain bg-slate-900" />
                  <figcaption className="px-3.5 py-2.5 text-xs text-slate-600 font-sans">
                    Ilustrasi konsep proyek. Screenshot aplikasi asli belum tersedia.
                  </figcaption>
                </figure>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-5 py-8 text-center">
                  <img
                    src={PROJECT_FALLBACK_IMAGE}
                    alt={`Placeholder screenshot ${project.title}`}
                    className="mx-auto w-full max-w-sm rounded-xl border border-slate-200 bg-white"
                  />
                  <div className="mt-4 flex flex-col items-center gap-1">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-800 font-sans">
                      <ImageOff size={15} className="text-slate-500 shrink-0" />{" "}
                      Screenshot aplikasi belum tersedia
                    </span>
                    <p className="text-xs sm:text-sm text-slate-500 font-sans max-w-md">
                      Tangkapan layar asli untuk proyek ini belum diunggah,
                      sehingga ditampilkan placeholder.
                    </p>
                  </div>
                </div>
              )}
            </CaseStudySection>

            {/* J. Challenges & Solutions */}
            {hasChallenges && (
              <CaseStudySection
                id="challenges"
                letter="J"
                title="Challenges & Solutions"
                icon={<AlertTriangle size={18} />}
              >
                <div className="space-y-4">
                  {project.challenges.map((item, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-slate-200/80 overflow-hidden"
                    >
                      <div className="flex gap-2.5 bg-amber-50/70 px-4 py-3">
                        <AlertTriangle
                          size={16}
                          className="text-amber-600 shrink-0 mt-0.5"
                        />
                        <div className="min-w-0">
                          <p className="text-[11px] uppercase tracking-widest font-bold text-amber-700 font-sans">
                            Tantangan
                          </p>
                          <p className="mt-1 text-sm text-slate-700 leading-relaxed font-sans">
                            {item.challenge}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2.5 bg-white px-4 py-3">
                        <CheckCircle2
                          size={16}
                          className="text-emerald-600 shrink-0 mt-0.5"
                        />
                        <div className="min-w-0">
                          <p className="text-[11px] uppercase tracking-widest font-bold text-emerald-700 font-sans">
                            Solusi
                          </p>
                          <p className="mt-1 text-sm text-slate-700 leading-relaxed font-sans">
                            {item.solution}
                          </p>
                          {item.reason && (
                            <p className="mt-1.5 text-xs text-slate-500 leading-relaxed font-sans">
                              <span className="font-semibold text-slate-600">
                                Alasan teknis:
                              </span>{" "}
                              {item.reason}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CaseStudySection>
            )}

            {/* K. Results & Lessons Learned */}
            <CaseStudySection
              id="results"
              letter="K"
              title="Results & Lessons Learned"
              icon={<Lightbulb size={18} />}
            >
              {!hasResultsContent ? (
                <EmptyNote>
                  Hasil terukur dan pembelajaran untuk proyek ini belum diisi.
                </EmptyNote>
              ) : (
                <div className="space-y-5">
                  {project.results.length > 0 && (
                    <div className="grid sm:grid-cols-2 gap-3">
                      {project.results.map((result, index) => (
                        <div
                          key={`${result.label}-${index}`}
                          className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4"
                        >
                          {result.value && (
                            <p className="text-xl font-extrabold text-blue-600 tracking-tight font-sans leading-tight break-words">
                              {result.value}
                            </p>
                          )}
                          <p className="mt-1 text-sm font-bold text-slate-900 font-sans">
                            {result.label}
                          </p>
                          <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                            {result.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                  {project.lessonsLearned.length > 0 && (
                    <div>
                      <h3 className="text-xs uppercase tracking-widest font-bold text-slate-500 font-sans mb-2.5">
                        Lessons Learned
                      </h3>
                      <ul className="space-y-2.5">
                        {project.lessonsLearned.map((lesson, index) => (
                          <li
                            key={index}
                            className="flex gap-2.5 text-sm text-slate-700 leading-relaxed font-sans"
                          >
                            <Lightbulb
                              size={16}
                              className="text-amber-500 shrink-0 mt-0.5"
                            />
                            <span>{lesson}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </CaseStudySection>

            {/* L. Project Links */}
            <CaseStudySection
              id="links"
              letter="L"
              title="Project Links"
              icon={<ExternalLink size={18} />}
            >
              {!hasProjectLinks ? (
                <EmptyNote>
                  Tautan publik untuk proyek ini belum tersedia. Repositori,
                  demo, dan file presentasi tidak ditampilkan sampai
                  benar-benar dapat diakses.
                </EmptyNote>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2.5">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold font-sans transition-colors"
                      >
                        <ExternalLink size={15} /> Live Demo
                      </a>
                    )}
                    {project.presentationUrl && (
                      <a
                        href={project.presentationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 text-xs font-semibold font-sans transition-colors"
                      >
                        <Presentation size={15} /> Project Presentation
                      </a>
                    )}
                    {hasPresentationFiles && (
                      <>
                        <Link
                          to="/portfolio-ppt"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white border border-blue-100 hover:border-blue-600 text-xs font-semibold font-sans transition-colors"
                        >
                          <Presentation size={15} /> View Portfolio PPT
                        </Link>
                        {presentation.hasPptx && (
                          <a
                            href={portfolioPresentation.fileUrl}
                            download={portfolioPresentation.downloadFileName}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 text-xs font-semibold font-sans transition-colors"
                          >
                            <Download size={15} /> Download PPT
                          </a>
                        )}
                        {presentation.hasPdf &&
                          portfolioPresentation.pdfUrl && (
                            <a
                              href={portfolioPresentation.pdfUrl}
                              download={
                                portfolioPresentation.pdfDownloadFileName
                              }
                              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 text-xs font-semibold font-sans transition-colors"
                            >
                              <Download size={15} /> Download PDF
                            </a>
                          )}
                      </>
                    )}
                  </div>

                  {repositories.length > 0 && (
                    <div className="space-y-2.5">
                      <h3 className="text-xs uppercase tracking-widest font-bold text-slate-500 font-sans">
                        Repositories
                      </h3>
                      {repositories.map((repo) => (
                        <a
                          key={repo.url}
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5 hover:border-blue-200 hover:bg-blue-50/50 transition-colors"
                        >
                          <Github
                            size={18}
                            className="text-slate-700 shrink-0 mt-0.5"
                          />
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-slate-900 group-hover:text-blue-700 font-sans">
                              {repo.label}
                            </span>
                            {repo.note && (
                              <span className="block text-xs text-slate-500 mt-0.5 leading-relaxed font-sans">
                                {repo.note}
                              </span>
                            )}
                          </span>
                          <ExternalLink
                            size={14}
                            className="ml-auto shrink-0 text-slate-400 group-hover:text-blue-600 mt-1"
                          />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </CaseStudySection>

            {/* Bottom CTA */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6">
              <div>
                <p className="text-base font-bold text-slate-900 font-sans">
                  Ingin melihat proyek lainnya?
                </p>
                <p className="mt-1 text-sm text-slate-600 font-sans">
                  Kembali ke daftar proyek untuk menjelajahi studi kasus lain.
                </p>
              </div>
              <Link
                to="/home"
                state={{ scrollTo: "projects" }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold font-sans transition-colors shrink-0"
              >
                <ArrowLeft size={14} /> Lihat Semua Proyek
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox screenshot */}
      <AnimatePresence>
        {lightboxIndex !== null && screenshots[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-900/90 p-4 sm:p-8 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={screenshots[lightboxIndex].caption}
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setLightboxIndex(null);
              }}
              aria-label="Tutup preview screenshot"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <X size={22} />
            </button>

            {screenshots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    showPrevScreenshot();
                  }}
                  aria-label="Screenshot sebelumnya"
                  className="absolute left-3 sm:left-6 z-10 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    showNextScreenshot();
                  }}
                  aria-label="Screenshot berikutnya"
                  className="absolute right-3 sm:right-6 z-10 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}

            <motion.figure
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex max-h-full w-full max-w-5xl flex-col items-center gap-3"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={screenshots[lightboxIndex].src}
                alt={screenshots[lightboxIndex].alt}
                onError={handleImageError}
                className="max-h-[72vh] w-auto max-w-full rounded-xl bg-white object-contain shadow-2xl"
              />
              <figcaption className="max-w-2xl text-center text-xs sm:text-sm text-slate-200 font-sans leading-relaxed">
                {screenshots[lightboxIndex].caption}
                {screenshots.length > 1 && (
                  <span className="ml-1.5 text-slate-400">
                    ({lightboxIndex + 1}/{screenshots.length})
                  </span>
                )}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </UserLayout>
  );
};

export default ProjectDetailPage;
