import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { Code2, Cpu, Globe, Zap } from "lucide-react";
import { useLang } from "../context/LanguageContext";

const highlightIcons = [Code2, Cpu, Globe, Zap];

export function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLang();
  const ab = t.about;

  return (
    <section id="about" className="relative py-24 bg-[#07071a] overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-purple-400 text-xs tracking-[0.3em] uppercase mb-2" style={{ fontFamily: "'Fira Code', monospace" }}>
            {ab.tag}
          </p>
          <h2 style={{ fontFamily: "'Orbitron', monospace" }} className="text-3xl md:text-4xl text-white mb-4">
            {ab.title} <span className="text-purple-400">{ab.highlight}</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-purple-600 to-blue-600" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="text-gray-300 space-y-5 leading-relaxed" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              <p>
                {ab.p1}{" "}
                <span className="text-purple-400">{ab.p1Highlight}</span>{" "}
                {ab.p1Rest}
              </p>
              <p>
                {ab.p2}{" "}
                <span className="text-blue-400">{ab.p2Highlight}</span>{" "}
                {ab.p2Rest}
              </p>
              <p>
                {ab.p3}{" "}
                <span className="text-purple-400">{ab.p3Highlight}</span>{" "}
                {ab.p3Rest}
              </p>
            </div>

            {/* Terminal block */}
            <div className="mt-8 rounded-xl border border-purple-900/40 bg-[#0a0a1f] overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-purple-900/30 bg-[#0d0d25]">
                <span className="w-3 h-3 rounded-full bg-red-500/70" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <span className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="ml-2 text-xs text-gray-500" style={{ fontFamily: "'Fira Code', monospace" }}>
                  prisc@portfolio ~ %
                </span>
              </div>
              <div className="p-4" style={{ fontFamily: "'Fira Code', monospace" }}>
                <p className="text-gray-500 text-xs mb-1">$ whoami</p>
                <p className="text-green-400 text-xs">prisc_castro</p>
                <p className="text-gray-500 text-xs mt-3 mb-1">$ cat profile.json</p>
                <div className="text-xs space-y-0.5">
                  <p className="text-gray-300">{"{"}</p>
                  <p className="ml-4">
                    <span className="text-blue-400">"role"</span>
                    <span className="text-gray-300">: </span>
                    <span className="text-green-300">"{ab.terminal.role}"</span>
                    <span className="text-gray-300">,</span>
                  </p>
                  <p className="ml-4">
                    <span className="text-blue-400">"location"</span>
                    <span className="text-gray-300">: </span>
                    <span className="text-green-300">"{ab.terminal.location}"</span>
                    <span className="text-gray-300">,</span>
                  </p>
                  <p className="ml-4">
                    <span className="text-blue-400">"experience"</span>
                    <span className="text-gray-300">: </span>
                    <span className="text-purple-300">"{ab.terminal.experience}"</span>
                    <span className="text-gray-300">,</span>
                  </p>
                  <p className="ml-4">
                    <span className="text-blue-400">"open_to_work"</span>
                    <span className="text-gray-300">: </span>
                    <span className="text-yellow-300">{ab.terminal.openToWork}</span>
                  </p>
                  <p className="text-gray-300">{"}"}</p>
                </div>
                <p className="text-purple-400 text-xs mt-3 animate-pulse">█</p>
              </div>
            </div>
          </motion.div>

          {/* Highlights grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {ab.highlights.map((item, i) => {
              const Icon = highlightIcons[i];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="group p-5 rounded-xl border border-purple-900/30 bg-[#0a0a1f] hover:border-purple-600/50 hover:bg-purple-900/10 hover:shadow-[0_0_20px_rgba(124,58,237,0.15)] transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-700/30 to-blue-700/30 flex items-center justify-center mb-3 group-hover:shadow-[0_0_15px_rgba(124,58,237,0.4)] transition-all">
                    <Icon className="w-5 h-5 text-purple-400" />
                  </div>
                  <h3 className="text-white mb-1 text-sm" style={{ fontFamily: "'Orbitron', monospace" }}>
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-xs leading-relaxed" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}

            {/* Fun facts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9 }}
              className="col-span-2 p-5 rounded-xl border border-blue-900/30 bg-[#0a0a1f]"
            >
              <p className="text-xs text-blue-400 mb-3" style={{ fontFamily: "'Fira Code', monospace" }}>
                {ab.funFacts.tag}
              </p>
              <div className="grid grid-cols-3 gap-4">
                {ab.funFacts.items.map((f) => (
                  <div key={f.label} className="text-center">
                    <div className="text-lg text-purple-300" style={{ fontFamily: "'Orbitron', monospace" }}>
                      {f.value}
                    </div>
                    <div className="text-xs text-gray-500" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {f.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
