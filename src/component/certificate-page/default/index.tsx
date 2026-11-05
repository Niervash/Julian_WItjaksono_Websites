import React, { useState, useEffect } from "react";
import { X, ExternalLink, Award, Calendar } from "lucide-react";

interface Certificate {
  id: string;
  title: string;
  year: string;
  issuer?: string;
  imageUrl: string;
}

const fallbackCertificates: Certificate[] = [
  {
    id: "cert-fallback-1",
    title: "Full-Stack Web Development Specialization",
    year: "2024",
    issuer: "Dicoding / Coursera",
    imageUrl: "https://via.placeholder.com/800x600?text=Sertifikat+Web+Development",
  },
  {
    id: "cert-fallback-2",
    title: "Machine Learning & AI Engineering",
    year: "2023",
    issuer: "Google / Kaggle",
    imageUrl: "https://via.placeholder.com/800x600?text=Sertifikat+Machine+Learning",
  },
  {
    id: "cert-fallback-3",
    title: "Frontend Development with React & TypeScript",
    year: "2023",
    issuer: "FreeCodeCamp",
    imageUrl: "https://via.placeholder.com/800x600?text=Sertifikat+React+TypeScript",
  },
];

const CertificatesPage: React.FC = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedTitle, setSelectedTitle] = useState<string>("");

  useEffect(() => {
    const fetchCertificates = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://api.sheetbest.com/sheets/1699b264-1048-4cea-a075-ae49a038bf3d"
        );
        if (!response.ok) throw new Error("Connection failed");
        const data = await response.json();
        
        if (Array.isArray(data) && data.length > 0) {
          const formattedData = data.map((item: any, index: number) => ({
            id: item.id || `cert-${index}`,
            title: item.title || "Untitled Certificate",
            year: item.year || "-",
            issuer: item.issuer || "Penyelenggara Sertifikasi",
            imageUrl: item.imageId?.trim()
              ? `https://drive.google.com/thumbnail?id=${item.imageId.trim()}&sz=w1000`
              : "https://via.placeholder.com/800x600?text=Certificate+Preview",
          }));
          setCertificates(formattedData);
        } else {
          setCertificates(fallbackCertificates);
        }
      } catch (err) {
        console.warn("Using fallback certificates due to network/API error");
        setCertificates(fallbackCertificates);
      } finally {
        setLoading(false);
      }
    };
    fetchCertificates();
  }, []);

  const openModal = (image: string, title: string) => {
    setSelectedImage(image);
    setSelectedTitle(title);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setSelectedImage(null);
    setSelectedTitle("");
    document.body.style.overflow = "auto";
  };

  return (
    <section id="certificates" className="py-20 bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-widest font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            Credentials & Achievements
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans mt-3">
            Sertifikat & Lisensi
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-sans mt-2">
            Dokumentasi sertifikasi akademik & profesional yang telah saya raih.
          </p>
        </div>

        {/* Certificates Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-slate-50 border border-slate-200 rounded-xl aspect-[4/3] animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                onClick={() => openModal(cert.imageUrl, cert.title)}
                className="group bg-white rounded-xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
              >
                {/* Image Preview Box */}
                <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden border-b border-slate-100">
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "https://via.placeholder.com/800x600?text=Sertifikat+Preview";
                    }}
                  />
                  <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 text-slate-900 text-xs font-semibold px-3 py-1.5 rounded-lg shadow flex items-center gap-1.5 font-sans">
                      <ExternalLink size={14} /> Lihat Detail
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500 font-sans">
                    <span className="flex items-center gap-1.5 text-blue-600 font-semibold bg-blue-50 px-2 py-0.5 rounded">
                      <Award size={13} /> {cert.issuer || "Verified"}
                    </span>
                    <span className="flex items-center gap-1 text-slate-400">
                      <Calendar size={13} /> {cert.year}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 font-sans group-hover:text-blue-600 transition-colors line-clamp-2">
                    {cert.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal Image Viewer */}
      {selectedImage && (
        <div
          onClick={closeModal}
          className="fixed inset-0 bg-slate-900/80 z-50 flex items-center justify-center p-4 sm:p-8 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white rounded-2xl p-4 sm:p-6 max-w-4xl w-full shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base sm:text-lg font-bold text-slate-900 font-sans line-clamp-1 pr-4">
                {selectedTitle}
              </h3>
              <button
                onClick={closeModal}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-auto flex justify-center bg-slate-50 rounded-xl p-2 border border-slate-100">
              <img
                src={selectedImage}
                alt={selectedTitle}
                className="max-h-[65vh] w-auto object-contain rounded-lg shadow-sm"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={closeModal}
                className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors font-sans"
              >
                Tutup Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CertificatesPage;

