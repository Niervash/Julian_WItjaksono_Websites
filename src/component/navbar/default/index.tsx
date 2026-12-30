import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Code2 } from "lucide-react";

const SECTION_IDS = ["about", "skills", "certificates", "projects", "contact"];

const NavbarMain: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 20);
  const [activeSection, setActiveSection] = useState("about");
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === "/home";
  const displayedActiveSection = isHomePage ? activeSection : "";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      if (!isHomePage) return;

      const scrollPosition = window.scrollY + 150;

      for (const section of SECTION_IDS) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);

  // Scroll ke section yang diminta setelah navigasi dari halaman lain
  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    if (!isHomePage || !state?.scrollTo) return;

    const target = state.scrollTo;
    const timer = window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth" });
      setActiveSection(target);
      navigate("/home", { replace: true, state: null });
    }, 80);

    return () => window.clearTimeout(timer);
  }, [isHomePage, location.state, navigate]);

  const navLinks = [
    { href: "#about", label: "Tentang" },
    { href: "#skills", label: "Keahlian" },
    { href: "#certificates", label: "Sertifikat" },
    { href: "#projects", label: "Proyek" },
    { href: "#contact", label: "Kontak" },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const id = href.replace("#", "");
      if (isHomePage) {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
          setActiveSection(id);
        }
      } else {
        navigate("/home", { state: { scrollTo: id } });
      }
      setIsMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md py-3 shadow-sm border-b border-slate-200/60"
          : "bg-white py-5 border-b border-slate-100"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#about"
          onClick={(e) => handleNavClick(e, "#about")}
          className="flex items-center gap-2 group"
        >
          <div className="p-1.5 bg-slate-900 text-white rounded-lg group-hover:bg-blue-600 transition-colors">
            <Code2 size={18} />
          </div>
          <span className="whitespace-nowrap text-sm lg:text-base font-bold text-slate-900 tracking-tight font-sans">
            Julian{" "}
            <span className="text-blue-600">Witjaksono</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-1">
          {navLinks.map((link) => {
            const isActive = displayedActiveSection === link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`px-3 lg:px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-slate-100 text-blue-600 font-semibold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="px-4 py-2 text-xs uppercase tracking-wider font-semibold text-white bg-slate-900 rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap"
          >
            Hubungi Saya
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
          aria-label="Toggle Navigation"
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-5 space-y-2 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:text-blue-600 hover:bg-slate-50 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-slate-100">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="block text-center w-full py-2.5 text-xs uppercase tracking-wider font-bold text-white bg-slate-900 rounded-lg hover:bg-blue-600 transition-colors"
            >
              Hubungi Saya
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavbarMain;
