import React from "react";
import { Link } from "react-router-dom";
import { IlovemySelf } from "../../../assets";
import {
  ArrowRight,
  Download,
  Mail,
  MapPin,
  Terminal,
  Award,
  Code,
  CheckCircle,
  Presentation,
} from "lucide-react";
import usePresentationAvailability from "../../../hooks/usePresentationAvailability";

const AboutMe: React.FC = () => {
  const presentation = usePresentationAvailability();

  return (
    <section
      id="about"
      className="pt-28 pb-16 md:pt-36 md:pb-24 bg-white border-b border-slate-100"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Text Info */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight font-sans">
                Julian Witjaksono
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-blue-600 font-sans">
                Machine Learning &amp; Deep Learning Developer
              </p>
            </div>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-sans max-w-2xl">
              Halo! Saya adalah lulusan Ilmu Komputer yang berfokus pada
              machine learning, deep learning, dan analisis data, dengan
              pengembangan web sebagai kemampuan pendukung.{" "}
              <b>
                Saya memiliki motivasi dan mimpi serta semangat juang yang
                tinggi pada idealisme saya sebagai apa yang ingin saya tekuni.
              </b>
            </p>

            {/* Quick highlights / badges */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center gap-2.5">
                <Terminal size={18} className="text-blue-600 shrink-0" />
                <div className="text-xs font-sans">
                  <p className="font-bold text-slate-900">Computer Vision</p>
                  <p className="text-slate-500">
                    Image Recognition, Image Classifcation
                  </p>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center gap-2.5">
                <Code size={18} className="text-blue-600 shrink-0" />
                <div className="text-xs font-sans">
                  <p className="font-bold text-slate-900">
                    Data Science & Machine Learning
                  </p>
                  <p className="text-slate-500">Specialization</p>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center gap-2.5 col-span-2 sm:col-span-1">
                <Award size={18} className="text-blue-600 shrink-0" />
                <div className="text-xs font-sans">
                  <p className="font-bold text-slate-900">
                    Informatics Engginering
                  </p>
                  <p className="text-slate-500">Graduate</p>
                </div>
              </div>
            </div>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#projects"
                className="px-5 py-3 rounded-lg bg-slate-900 hover:bg-blue-600 text-white font-medium text-sm transition-colors flex items-center gap-2 shadow-sm font-sans"
              >
                Lihat Proyek <ArrowRight size={16} />
              </a>
              <a
                href="/cv"
                className="px-5 py-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium text-sm transition-colors flex items-center gap-2 font-sans"
              >
                <Download size={16} /> Resume / CV
              </a>
              {presentation.status === "available" && (
                <Link
                  to="/portfolio-ppt"
                  className="px-5 py-3 rounded-lg bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white border border-blue-100 hover:border-blue-600 font-medium text-sm transition-colors flex items-center gap-2 font-sans"
                >
                  <Presentation size={16} /> Lihat Portfolio PPT
                </Link>
              )}
              <a
                href="#contact"
                className="px-4 py-3 rounded-lg border border-slate-300 text-slate-700 hover:text-slate-900 hover:border-slate-400 font-medium text-sm transition-colors flex items-center gap-2 font-sans"
              >
                <Mail size={16} /> Kontak
              </a>
            </div>

            {/* Location & Info */}
            <div className="flex items-center gap-2 text-xs text-slate-500 pt-2 font-sans">
              <MapPin size={14} className="text-slate-400" />
              <span>Palu, Central Celebest, Indonesia</span>
              <span className="text-slate-300">•</span>
              <CheckCircle size={14} className="text-emerald-500" />
              <span>Selalu terbuka untuk kerja sama atau freelance</span>
            </div>
          </div>

          {/* Right Column: Profile Image */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm">
              <div className="relative z-10 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-md">
                <img
                  src={IlovemySelf}
                  alt="Julian Witjaksono"
                  className="w-full h-auto object-cover object-center max-h-[420px]"
                />
              </div>

              {/* Minimal Accent Backdrop Box */}
              <div className="absolute -bottom-3 -right-3 w-full h-full rounded-2xl bg-blue-50 border border-blue-100 -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
