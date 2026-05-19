import { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";
import { ChevronDown, Github, Linkedin, Mail, Download } from "lucide-react";
import { useLang } from "../context/LanguageContext";

const rolesEs = [
  "Software Engineer",
  "Backend Developer",
  "Full Stack Developer",
  "REST API Designer",
  "Java & Spring Boot Specialist",
  "DevOps Enthusiast",
  "Problem Solver",
  "AI & Machine Learning Foundations",
  "Data Science Basics",
];

const rolesEn = [
  "Software Engineer",
  "Backend Developer",
  "Full Stack Developer",
  "REST API Designer",
  "Java & Spring Boot Specialist",
  "DevOps Enthusiast",
  "Problem Solver",
  "Data Science Basics",
];

function useTypingEffect(words: string[], speed = 80, pause = 1800) {
  const [displayed, setDisplayed] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setCharIdx(0);
    setDeleting(false);
    setDisplayed("");
  }, [words]);

  useEffect(() => {
    const current = words[wordIdx % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), speed);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), speed / 2);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setWordIdx((w) => (w + 1) % words.length);
    }

    setDisplayed(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return displayed;
}

function ParticleGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    const particles: Array<{
      x: number; y: number; vx: number; vy: number; size: number; opacity: number;
    }> = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "rgba(124, 58, 237, 0.06)";
      ctx.lineWidth = 1;
      const gridSize = 60;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
      }

      particles.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        particles.slice(i + 1).forEach((p2) => {
          const dx = p2.x - p.x, dy = p2.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(139, 92, 246, ${0.15 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
          }
        });

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(167, 139, 250, ${p.opacity})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}

export function HeroSection() {
  const { lang, t } = useLang();
  const roles = lang === "es" ? rolesEs : rolesEn;
  const typedText = useTypingEffect(roles);

  const handleScroll = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050510]"
    >
      <ParticleGrid />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(124,58,237,0.25),transparent)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_80%,rgba(37,99,235,0.12),transparent)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-700/40 bg-purple-900/20 text-purple-300 text-xs mb-8"
          style={{ fontFamily: "'Fira Code', monospace" }}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          {t.hero.badge}
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <p
            className="text-gray-400 text-sm tracking-[0.3em] uppercase mb-3"
            style={{ fontFamily: "'Fira Code', monospace" }}
          >
            &lt; {t.hero.greeting} /&gt;
          </p>
          <h1
            style={{ fontFamily: "'Orbitron', monospace" }}
            className="text-5xl md:text-7xl text-white tracking-tight mb-2"
          >
            Pris
            <span className="block bg-gradient-to-r from-purple-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
              Castro
            </span>
          </h1>
        </motion.div>

        {/* Typing role */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="h-10 flex items-center justify-center mt-4 mb-8"
        >
          <span
            className="text-xl md:text-2xl text-purple-300"
            style={{ fontFamily: "'Fira Code', monospace" }}
          >
            {typedText}
            <span className="inline-block w-0.5 h-6 bg-purple-400 ml-1 animate-pulse" />
          </span>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-gray-400 max-w-xl mx-auto mb-10 leading-relaxed"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          {t.hero.description}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-wrap gap-4 justify-center mb-12"
        >
          <button
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] transition-all duration-300 hover:scale-105"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {t.hero.viewProjects}
          </button>
          <button
            className="px-8 py-3 rounded-xl border border-purple-700/50 text-purple-300 hover:bg-purple-900/20 hover:border-purple-500 transition-all duration-300 flex items-center gap-2"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <Download className="w-4 h-4" />
            {t.hero.downloadCV}
          </button>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex gap-4 justify-center mb-16"
        >
          {[
            { icon: Github, label: "GitHub", href: "https://gitlab.com/priscilacastroDEV" },
            { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/priscila-castro-dev/" },
            { icon: Mail, label: "Email", href: "#contact" },
          ].map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              className="w-10 h-10 rounded-full border border-purple-800/50 flex items-center justify-center text-gray-400 hover:text-purple-400 hover:border-purple-500 hover:bg-purple-900/20 hover:shadow-[0_0_15px_rgba(124,58,237,0.3)] transition-all duration-300"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="grid grid-cols-3 gap-6 max-w-md mx-auto"
        >
          {[
            { value: "4+", label: t.hero.stats.years },
            { value: "30+", label: t.hero.stats.projects },
            { value: "15+", label: t.hero.stats.technologies },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                style={{ fontFamily: "'Orbitron', monospace" }}
                className="text-2xl text-purple-300 mb-1"
              >
                {stat.value}
              </div>
              <div
                className="text-xs text-gray-500 uppercase tracking-widest"
                style={{ fontFamily: "'Fira Code', monospace" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <button
        onClick={handleScroll}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-purple-500 hover:text-purple-300 transition-colors animate-bounce"
      >
        <ChevronDown className="w-6 h-6" />
      </button>
    </section>
  );
}
