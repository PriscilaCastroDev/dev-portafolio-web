import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Github, GitCommit, GitPullRequest, Star, Users, GitFork } from "lucide-react";
import { useLang } from "../context/LanguageContext";

const contributions = [
  ...Array.from({ length: 52 }, () =>
    Array.from({ length: 7 }, () => {
      const r = Math.random();
      if (r < 0.35) return 0;
      if (r < 0.55) return 1;
      if (r < 0.72) return 2;
      if (r < 0.87) return 3;
      return 4;
    })
  ),
];

const intensityColor = [
  "bg-gray-800",
  "bg-purple-900/60",
  "bg-purple-700/70",
  "bg-purple-600",
  "bg-purple-400",
];

const statIcons = [GitCommit, GitPullRequest, Star, Users, GitFork, Github];
const statValues = ["1,847", "234", "2.1K", "312", "523", "48"];

export function GithubStatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLang();
  const gh = t.github;

  return (
    <section className="relative py-24 bg-[#050510] overflow-hidden" ref={ref}>
      <div className="absolute top-0 right-0 w-80 h-80 bg-purple-900/6 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-purple-400 text-xs tracking-[0.3em] uppercase mb-2" style={{ fontFamily: "'Fira Code', monospace" }}>
            {gh.tag}
          </p>
          <h2 style={{ fontFamily: "'Orbitron', monospace" }} className="text-3xl md:text-4xl text-white mb-4">
            {gh.title} <span className="text-purple-400">{gh.highlight}</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-purple-600 to-blue-600" />
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-10"
        >
          {gh.statsLabels.map((label, i) => {
            const Icon = statIcons[i];
            return (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.2 + i * 0.07 }}
                className="p-3 rounded-xl border border-purple-900/30 bg-[#07071a] text-center hover:border-purple-700/50 hover:bg-purple-900/10 transition-all"
              >
                <Icon className="w-4 h-4 text-purple-400 mx-auto mb-1.5" />
                <div style={{ fontFamily: "'Orbitron', monospace" }} className="text-base text-white mb-0.5">
                  {statValues[i]}
                </div>
                <div className="text-xs text-gray-600" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {label}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contribution graph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 p-5 rounded-xl border border-purple-900/30 bg-[#07071a]"
          >
            <div className="mb-4">
              <h3 className="text-gray-400 text-xs" style={{ fontFamily: "'Fira Code', monospace" }}>
                {gh.contributionLabel}
              </h3>
            </div>
            <div className="overflow-x-auto">
              <div className="flex gap-1 min-w-max">
                {contributions.map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-1">
                    {week.map((day, di) => (
                      <div
                        key={di}
                        title={`${day} contributions`}
                        className={`w-2.5 h-2.5 rounded-sm ${intensityColor[day]} hover:ring-1 hover:ring-purple-400/50 transition-all cursor-default`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 mt-3 justify-end">
              <span className="text-xs text-gray-600" style={{ fontFamily: "'Fira Code', monospace" }}>{gh.less}</span>
              {intensityColor.map((c, i) => <div key={i} className={`w-2.5 h-2.5 rounded-sm ${c}`} />)}
              <span className="text-xs text-gray-600" style={{ fontFamily: "'Fira Code', monospace" }}>{gh.more}</span>
            </div>
          </motion.div>

          {/* Recent activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
            className="p-5 rounded-xl border border-purple-900/30 bg-[#07071a]"
          >
            <h3 className="text-gray-400 text-xs mb-4" style={{ fontFamily: "'Fira Code', monospace" }}>
              {gh.activityLabel}
            </h3>
            <div className="space-y-4">
              {gh.activity.map((a, i) => (
                <div key={i} className="flex items-start gap-2 text-xs group">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5 shrink-0 group-hover:shadow-[0_0_6px_rgba(168,85,247,0.8)] transition-all" />
                  <div>
                    <p style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      <span className="text-gray-500">{a.action} </span>
                      <span className="text-purple-300">{a.repo}</span>
                      {a.branch && (
                        <>
                          <span className="text-gray-500"> › </span>
                          <span className="text-blue-400">{a.branch}</span>
                        </>
                      )}
                    </p>
                    <p className="text-gray-700" style={{ fontFamily: "'Fira Code', monospace" }}>
                      {a.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
