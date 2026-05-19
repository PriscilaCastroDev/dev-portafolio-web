import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { GraduationCap, BookOpen } from "lucide-react";
import { useLang } from "../context/LanguageContext";

const courses = [
  { name: "CS50x — Harvard (edX)", year: "2018", platform: "edX" },
  { name: "Advanced React Patterns", year: "2021", platform: "Frontend Masters" },
  { name: "Distributed Systems", year: "2022", platform: "MIT OpenCourseWare" },
  { name: "Machine Learning Specialization", year: "2023", platform: "Coursera / DeepLearning.AI" },
  { name: "System Design Interview", year: "2023", platform: "Udemy" },
  { name: "Rust Programming Language", year: "2024", platform: "The Book (Official)" },
];

const eduGpa = ["9.2 / 10", "10 / 10"];

const colorMap: Record<string, { border: string; glow: string; text: string }> = {
  purple: {
    border: "border-purple-700/40",
    glow: "shadow-[0_0_15px_rgba(124,58,237,0.2)]",
    text: "text-purple-400",
  },
  blue: {
    border: "border-blue-700/40",
    glow: "shadow-[0_0_15px_rgba(37,99,235,0.2)]",
    text: "text-blue-400",
  },
};
const eduColors = ["purple", "blue"];

export function EducationSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLang();
  const ed = t.education;

  return (
    <section id="education" className="relative py-24 bg-[#050510] overflow-hidden">
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-900/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-purple-400 text-xs tracking-[0.3em] uppercase mb-2" style={{ fontFamily: "'Fira Code', monospace" }}>
            {ed.tag}
          </p>
          <h2 style={{ fontFamily: "'Orbitron', monospace" }} className="text-3xl md:text-4xl text-white mb-4">
            {ed.title} <span className="text-purple-400">{ed.highlight}</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-purple-600 to-blue-600" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Formal education */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <GraduationCap className="w-4 h-4 text-purple-400" />
              <h3 className="text-gray-400 text-xs tracking-widest uppercase" style={{ fontFamily: "'Fira Code', monospace" }}>
                {ed.formalLabel}
              </h3>
            </div>
            <div className="space-y-6">
              {ed.items.map((edu, i) => {
                const color = eduColors[i] || "purple";
                const c = colorMap[color];
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -30 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + i * 0.15 }}
                    className={`p-5 rounded-xl border ${c.border} bg-[#07071a] ${c.glow}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 style={{ fontFamily: "'Space Grotesk', sans-serif" }} className="text-white text-sm mb-1">
                          {edu.degree}
                        </h4>
                        <p className={`text-sm ${c.text}`} style={{ fontFamily: "'Fira Code', monospace" }}>
                          {edu.institution}
                        </p>
                      </div>
                      <div className="text-right shrink-0 ml-2">
                        <div className="text-xs text-gray-500 mb-1" style={{ fontFamily: "'Fira Code', monospace" }}>
                          {edu.period}
                        </div>
                        <div className="text-xs text-yellow-400" style={{ fontFamily: "'Fira Code', monospace" }}>
                          GPA: {eduGpa[i]}
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 mb-3" style={{ fontFamily: "'Fira Code', monospace" }}>
                      📍 {edu.location}
                    </p>
                    <ul className="space-y-1.5">
                      {edu.highlights.map((h, hi) => (
                        <li key={hi} className="flex items-start gap-2 text-xs text-gray-400" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                          <span className="text-purple-500 shrink-0 mt-0.5">▸</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Self-learning */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <BookOpen className="w-4 h-4 text-blue-400" />
              <h3 className="text-gray-400 text-xs tracking-widest uppercase" style={{ fontFamily: "'Fira Code', monospace" }}>
                {ed.selfLearnLabel}
              </h3>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="p-5 rounded-xl border border-purple-900/30 bg-[#07071a] mb-6"
            >
              <p className="text-gray-400 text-sm leading-relaxed" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {ed.selfLearnText.replace(ed.selfLearnHighlight, "").trim()}
                {" "}
                <span className="text-purple-400">{ed.selfLearnHighlight}</span>
                {"."}
              </p>
            </motion.div>

            <div className="space-y-3">
              {courses.map((course, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  className="flex items-center justify-between p-3 rounded-lg border border-gray-800/50 bg-[#0a0a1f] hover:border-purple-700/30 hover:bg-[#0d0d25] transition-all group"
                >
                  <div>
                    <p className="text-gray-300 text-xs group-hover:text-white transition-colors" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {course.name}
                    </p>
                    <p className="text-gray-600 text-xs" style={{ fontFamily: "'Fira Code', monospace" }}>
                      {course.platform}
                    </p>
                  </div>
                  <span className="text-xs text-gray-600 shrink-0" style={{ fontFamily: "'Fira Code', monospace" }}>
                    {course.year}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
