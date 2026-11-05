import React, { useState } from "react";
import {
  Send,
  Mail,
  MapPin,
  Linkedin,
  Github,
  CheckCircle2,
  Phone,
} from "lucide-react";

const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs uppercase tracking-widest font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans mt-3">
            Hubungi Saya
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-sans mt-2">
            Apakah Anda memiliki pertanyaan, penawaran proyek, atau sekadar
            ingin berdiskusi? Silakan tinggalkan pesan.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200/80 space-y-6">
              <h3 className="text-lg font-bold text-slate-900 font-sans">
                Informasi Kontak
              </h3>

              <div className="space-y-4">
                <a
                  href="mailto:julian.witjaksono@example.com"
                  className="flex items-start gap-4 p-3 rounded-xl bg-white border border-slate-200/60 hover:border-blue-500 transition-colors group"
                >
                  <div className="p-2.5 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400 font-sans">
                      Email
                    </p>
                    <p className="text-sm font-bold text-slate-800 font-sans group-hover:text-blue-600 transition-colors">
                      boiwicak@gmail.com
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-3 rounded-xl bg-white border border-slate-200/60">
                  <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-600">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400 font-sans">
                      Lokasi
                    </p>
                    <p className="text-sm font-bold text-slate-800 font-sans">
                      Palu, Central Celebest, Indonesia
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-3 rounded-xl bg-white border border-slate-200/60">
                  <div className="p-2.5 rounded-lg bg-purple-50 text-purple-600">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400 font-sans">
                      Status Keahlian
                    </p>
                    <p className="text-sm font-bold text-slate-800 font-sans">
                      Open to work
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-2 border-t border-slate-200/80">
                <p className="text-xs font-semibold text-slate-400 font-sans mb-3">
                  Media Sosial & Repository
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/Niervash"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3 rounded-xl bg-white border border-slate-200/80 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors text-xs font-bold text-slate-700 font-sans flex items-center justify-center gap-2"
                  >
                    <Github size={16} /> GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/julian-witjaksono/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 px-3 rounded-xl bg-white border border-slate-200/80 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-colors text-xs font-bold text-slate-700 font-sans flex items-center justify-center gap-2"
                  >
                    <Linkedin size={16} /> LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200/80">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 font-sans">
                    Pesan Terkirim!
                  </h3>
                  <p className="text-slate-600 text-sm font-sans max-w-sm mx-auto">
                    Terima kasih telah menghubungi. Saya akan membalas pesan
                    Anda secepatnya.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        subject: "",
                        message: "",
                      });
                    }}
                    className="mt-4 px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold font-sans hover:bg-blue-600 transition-colors"
                  >
                    Kirim Pesan Lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 font-sans">
                        Nama Lengkap <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Masukkan nama Anda"
                        className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 font-sans transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-700 font-sans">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="nama@email.com"
                        className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 font-sans transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 font-sans">
                      Subjek
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      placeholder="Contoh: Penawaran Project Web"
                      className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 font-sans transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700 font-sans">
                      Pesan <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Tuliskan detail pesan atau pertanyaan Anda..."
                      className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 font-sans transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-slate-900 hover:bg-blue-600 text-white font-bold text-sm rounded-lg transition-colors shadow-sm font-sans flex items-center justify-center gap-2"
                  >
                    Kirim Pesan <Send size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
