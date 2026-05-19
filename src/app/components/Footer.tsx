import { Terminal, Heart, Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { useLang } from "../context/LanguageContext";

export function Footer() {
  const { t } = useLang();
  const fo = t.footer;
  const nav = t.nav;

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const sections = [
    { id: "about", label: nav.about },
    { id: "skills", label: nav.skills },
    { id: "experience", label: nav.experience },
    { id: "projects", label: nav.projects },
    { id: "certificates", label: nav.certificates },
    { id: "contact", label: nav.contact },
  ];

  return (
    <footer className="relative bg-[#030310] border-t border-purple-900/20 py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-[0_0_12px_rgba(124,58,237,0.5)]">
              <Terminal className="w-3.5 h-3.5 text-white" />
            </div>
            <span style={{ fontFamily: "'Orbitron', monospace" }} className="text-gray-400 text-xs tracking-widest">
              ALEX RODRIGUEZ
            </span>
          </div>

          <div className="flex flex-wrap gap-5">
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" })}
                className="text-xs text-gray-600 hover:text-purple-400 transition-colors"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            {[Github, Linkedin, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-8 h-8 rounded-lg border border-gray-800 flex items-center justify-center text-gray-600 hover:text-purple-400 hover:border-purple-700/50 transition-colors"
              >
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-gray-800/50">
          <p className="text-gray-600 text-xs flex items-center gap-1.5" style={{ fontFamily: "'Fira Code', monospace" }}>
            © 2025 Alex Rodriguez. {fo.builtWith}{" "}
            <Heart className="w-3 h-3 text-purple-500 fill-purple-500 inline" />{" "}
            {fo.using}
          </p>
          <p className="text-gray-700 text-xs" style={{ fontFamily: "'Fira Code', monospace" }}>
            {fo.designedWith}
          </p>
        </div>
      </div>

      <button
        onClick={scrollTop}
        className="absolute bottom-6 right-6 w-9 h-9 rounded-xl border border-purple-700/40 bg-purple-900/20 flex items-center justify-center text-purple-400 hover:bg-purple-900/40 hover:shadow-[0_0_15px_rgba(124,58,237,0.4)] transition-all"
      >
        <ArrowUp className="w-4 h-4" />
      </button>
    </footer>
  );
}
