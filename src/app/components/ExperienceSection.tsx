import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Briefcase, MapPin, CalendarDays } from "lucide-react";
import { useLang } from "../context/LanguageContext";

const expColors = ["purple", "blue", "violet", "cyan"];

const colorMap: Record<string, { dot: string; border: string; badge: string }> = {
  purple: {
    dot: "bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]",
    border: "border-purple-700/40 hover:border-purple-500/60",
    badge: "border-purple-700/40 text-purple-300 bg-purple-900/10",
  },
  blue: {
    dot: "bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]",
    border: "border-blue-700/40 hover:border-blue-500/60",
    badge: "border-blue-700/40 text-blue-300 bg-blue-900/10",
  },
  violet: {
    dot: "bg-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.8)]",
    border: "border-violet-700/40 hover:border-violet-500/60",
    badge: "border-violet-700/40 text-violet-300 bg-violet-900/10",
  },
  cyan: {
    dot: "bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]",
    border: "border-cyan-700/40 hover:border-cyan-500/60",
    badge: "border-cyan-700/40 text-cyan-300 bg-cyan-900/10",
  },
};

const expTech = [
  // Tecnologías para TXM Global Services [cite: 13]
  ["Java", "Spring Boot", "Spring Security", "Python", "Flask", "Fast API", "React", "Docker", "Kubernetes", "Grafana", "MQTT", "Git", "Flutter", "Linux", "PostgreSQL", "Oracle", "Elasticsearch"],
  // Tecnologías para SIGMIG [cite: 23]
  ["Java", "Python", "REST APIs", "Agile", "JavaScript", "Bootstrap", "PHP", "MySQL", "HTML/CSS", "Git"],
  ["JavaScript", "PHP", "MySQL", "HTML/CSS", "Git"],
];

export function ExperienceSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLang();
  const ex = t.experience;

  return (
    <section id="experience" className="relative py-24 bg-[#07071a] overflow-hidden">
      <div className="absolute top-0 left-0 w-80 h-80 bg-blue-900/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple-900/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-purple-400 text-xs tracking-[0.3em] uppercase mb-2" style={{ fontFamily: "'Fira Code', monospace" }}>
            {ex.tag}
          </p>
          <h2 style={{ fontFamily: "'Orbitron', monospace" }} className="text-3xl md:text-4xl text-white mb-4">
            {ex.title} <span className="text-purple-400">{ex.highlight}</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-purple-600 to-blue-600" />
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-purple-700/50 via-blue-700/30 to-transparent" />

          <div className="space-y-10">
            {ex.items.map((exp, i) => {
              const color = expColors[i] || "purple";
              const c = colorMap[color];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.15 * i }}
                  className="relative pl-12"
                >
                  <div className={`absolute left-2 top-5 w-4 h-4 rounded-full border-2 border-[#07071a] ${c.dot} -translate-x-1/2`} />

                  <div className={`group rounded-xl border ${c.border} bg-[#0a0a1f] p-6 transition-all duration-300 hover:bg-[#0d0d25] hover:shadow-[0_4px_30px_rgba(124,58,237,0.1)]`}>
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <h3 style={{ fontFamily: "'Orbitron', monospace" }} className="text-white text-sm md:text-base mb-1">
                          {exp.role}
                        </h3>
                        <div className="flex flex-wrap gap-3 text-xs text-gray-400">
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-3 h-3 text-purple-500" />
                            {exp.company}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-blue-500" />
                            {exp.location}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="flex items-center gap-1 text-xs text-gray-400" style={{ fontFamily: "'Fira Code', monospace" }}>
                          <CalendarDays className="w-3 h-3" />
                          {exp.period}
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded border ${c.badge}`} style={{ fontFamily: "'Fira Code', monospace" }}>
                          {exp.type}
                        </span>
                      </div>
                    </div>

                    <p className="text-gray-400 text-sm mb-4 leading-relaxed" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {exp.description}
                    </p>

                    <ul className="mb-4 space-y-1.5">
                      {exp.achievements.map((a, ai) => (
                        <li key={ai} className="flex items-start gap-2 text-xs text-gray-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                          <span className="text-purple-500 mt-0.5">▸</span>
                          {a}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {expTech[i]?.map((tech) => (
                        <span key={tech} className="text-xs px-2 py-0.5 rounded border border-gray-700/50 text-gray-500 bg-gray-800/30" style={{ fontFamily: "'Fira Code', monospace" }}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
