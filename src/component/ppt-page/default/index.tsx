import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Download,
  ExternalLink,
  FileText,
  Presentation,
} from "lucide-react";
import { UserLayout } from "../../../layout";
import { portfolioPresentation } from "../../../column";
import usePresentationAvailability from "../../../hooks/usePresentationAvailability";

type ViewerTab = "pptx" | "pdf";

const PPTPage: React.FC = () => {
  const { status, hasPptx, hasPdf } = usePresentationAvailability();
  const [activeTab, setActiveTab] = useState<ViewerTab>("pptx");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const officeViewerUrl = useMemo(() => {
    const absoluteFileUrl = new URL(
      portfolioPresentation.fileUrl,
      window.location.origin,
    ).toString();
    return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(
      absoluteFileUrl,
    )}`;
  }, []);

  const hasAnyFile = hasPptx || hasPdf;
  // Jika pilihan tab tidak tersedia, arahkan ke format yang tersedia.
  const effectiveTab: ViewerTab =
    activeTab === "pptx" && !hasPptx && hasPdf
      ? "pdf"
      : activeTab === "pdf" && !hasPdf && hasPptx
        ? "pptx"
        : activeTab;

  const showTabs = hasPptx && hasPdf;

  return (
    <UserLayout>
      <section className="bg-slate-50 pt-28 md:pt-32 pb-20 md:pb-24 min-h-screen border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Link
            to="/home"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate-500 hover:text-blue-600 transition-colors mb-8 group font-sans font-semibold"
          >
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
            />
            Back to Home
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 sm:p-8 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div>
                <span className="text-xs uppercase tracking-widest font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  Presentation
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-sans mt-3">
                  {portfolioPresentation.title}
                </h1>
                <p className="text-slate-600 text-sm sm:text-base font-sans mt-1 max-w-2xl">
                  {portfolioPresentation.description}
                </p>
              </div>

              {status === "available" && hasAnyFile && (
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {hasPptx && (
                    <a
                      href={portfolioPresentation.fileUrl}
                      download={portfolioPresentation.downloadFileName}
                      className="px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold font-sans inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
                    >
                      <Download size={15} /> Download PPT
                    </a>
                  )}
                  {hasPdf && portfolioPresentation.pdfUrl && (
                    <a
                      href={portfolioPresentation.pdfUrl}
                      download={portfolioPresentation.pdfDownloadFileName}
                      className={
                        hasPptx
                          ? "px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold font-sans inline-flex items-center justify-center gap-2 transition-colors"
                          : "px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-blue-600 text-white text-xs font-semibold font-sans inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
                      }
                    >
                      <Download size={15} /> Download PDF
                    </a>
                  )}
                  {effectiveTab === "pptx" && hasPptx && (
                    <a
                      href={officeViewerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold font-sans inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <ExternalLink size={15} /> Buka di Tab Baru
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Viewer */}
            <div className="p-4 sm:p-6">
              {status === "checking" && (
                <div className="w-full aspect-video rounded-xl bg-slate-50 border border-slate-100 flex flex-col items-center justify-center gap-3 text-slate-500">
                  <div className="w-9 h-9 border-2 border-slate-200 border-t-blue-600 rounded-full animate-spin" />
                  <p className="text-sm font-sans">Memuat presentasi...</p>
                </div>
              )}

              {status === "unavailable" && (
                <div className="w-full min-h-[320px] sm:aspect-video rounded-xl bg-slate-50 border border-dashed border-slate-300 flex flex-col items-center justify-center text-center px-6 py-12 gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Presentation size={24} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 font-sans">
                      Presentasi belum tersedia
                    </h2>
                    <p className="text-sm text-slate-500 font-sans mt-1 max-w-md mx-auto">
                      File presentasi portfolio belum diunggah. Silakan kembali
                      lagi nanti.
                    </p>
                  </div>
                  <Link
                    to="/home"
                    className="px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold font-sans inline-flex items-center gap-2 transition-colors"
                  >
                    <ArrowLeft size={14} /> Kembali ke Portfolio
                  </Link>
                </div>
              )}

              {status === "available" && hasAnyFile && (
                <>
                  {showTabs && (
                    <div
                      role="tablist"
                      aria-label="Pilih format presentasi"
                      className="mb-4 inline-flex items-center gap-1 rounded-xl bg-slate-100 p-1"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={effectiveTab === "pptx"}
                        onClick={() => setActiveTab("pptx")}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold font-sans transition-colors ${
                          effectiveTab === "pptx"
                            ? "bg-white text-slate-900 shadow-sm"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        <Presentation size={14} /> Slide PPT
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={effectiveTab === "pdf"}
                        onClick={() => setActiveTab("pdf")}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold font-sans transition-colors ${
                          effectiveTab === "pdf"
                            ? "bg-white text-slate-900 shadow-sm"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        <FileText size={14} /> PDF
                      </button>
                    </div>
                  )}

                  {effectiveTab === "pptx" && hasPptx && (
                    <>
                      <div className="w-full aspect-video rounded-xl overflow-hidden bg-slate-100 border border-slate-100">
                        <iframe
                          title={portfolioPresentation.title}
                          src={officeViewerUrl}
                          className="w-full h-full border-0"
                          allowFullScreen
                        />
                      </div>
                      <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500 font-sans">
                        <p className="flex items-center gap-1.5">
                          <Presentation
                            size={14}
                            className="text-blue-600 shrink-0"
                          />
                          Gunakan tombol navigasi di dalam viewer untuk
                          berpindah slide.
                        </p>
                        <p className="shrink-0">Format: PPTX</p>
                      </div>
                    </>
                  )}

                  {effectiveTab === "pdf" &&
                    hasPdf &&
                    portfolioPresentation.pdfUrl && (
                      <>
                        <div className="w-full aspect-video rounded-xl overflow-hidden bg-slate-100 border border-slate-100">
                          <iframe
                            title={`${portfolioPresentation.title} (PDF)`}
                            src={portfolioPresentation.pdfUrl}
                            className="w-full h-full border-0"
                          />
                        </div>
                        <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500 font-sans">
                          <p className="flex items-center gap-1.5">
                            <FileText
                              size={14}
                              className="text-blue-600 shrink-0"
                            />
                            Gunakan kontrol PDF di dalam viewer untuk
                            berpindah halaman.
                          </p>
                          <p className="shrink-0">Format: PDF</p>
                        </div>
                      </>
                    )}
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </UserLayout>
  );
};

export default PPTPage;
