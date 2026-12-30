import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Github, Linkedin, Mail, Code2 } from "lucide-react";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === "/home";

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const id = href.replace("#", "");
      if (isHomePage) {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      } else {
        navigate("/home", { state: { scrollTo: id } });
      }
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800">
          
          {/* Brand */}
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-blue-600 text-white rounded-lg">
              <Code2 size={18} />
            </div>
            <span className="text-lg font-bold text-white tracking-tight font-sans">
              Julian{" "}
              <span className="text-blue-400">Witjaksono</span>
            </span>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold font-sans text-slate-400">
            <a href="#about" onClick={(e) => handleNavClick(e, "#about")} className="hover:text-white transition-colors">Tentang</a>
            <a href="#skills" onClick={(e) => handleNavClick(e, "#skills")} className="hover:text-white transition-colors">Keahlian</a>
            <a href="#certificates" onClick={(e) => handleNavClick(e, "#certificates")} className="hover:text-white transition-colors">Sertifikat</a>
            <a href="#projects" onClick={(e) => handleNavClick(e, "#projects")} className="hover:text-white transition-colors">Proyek</a>
            <a href="#contact" onClick={(e) => handleNavClick(e, "#contact")} className="hover:text-white transition-colors">Kontak</a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors">
              <Github size={18} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors">
              <Linkedin size={18} />
            </a>
            <a href="mailto:julian.witjaksono@example.com" className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors">
              <Mail size={18} />
            </a>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-sans gap-3">
          <p>© {currentYear} Julian Witjaksono. All rights reserved.</p>
          <p>Portfolio Programmer Simple & Clean • Built with React & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
