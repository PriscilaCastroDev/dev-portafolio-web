import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { ExternalLink, Github, Star, GitFork } from "lucide-react";
import { useLang } from "../context/LanguageContext";


const projectsMeta = [
  {
    category: "Fullstack",
    image: "/CV-Tools.png",
    tech: ["React", "IA", "Java", "Spring Boot", "PostgreSQL", "IA",],
    stars: 342, forks: 87, color: "purple", featured: true,
  },
  {
    category: "Backend & APIs",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
    tech: ["Python", "MQTT", "Flutter", "Grafana", "Docker", "Elasticsearch", "Git"],
    stars: 218, forks: 54, color: "blue", featured: true,
  },
  {
    category: "Data & Telecom",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80",
    tech: ["Java", "API", "Oracle", "Linux", "Docker", "Nginx"],
    stars: 156, forks: 32, color: "violet", featured: true,
  },
  {
    category: "Data & Telecom",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&q=80",
    tech: ["Java", "Oracle", "Linux", "Nginx", "Git"],
    stars: 890, forks: 210, color: "cyan", featured: true,
  },
  {
    category: "Backend & APIs",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    tech: ["API REST", "Python", "FastAPI", "MQTT", "Bootstrap"],
    stars: 445, forks: 98, color: "purple", featured: false,
  },
  {
    category: "Fullstack",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&q=80",
    tech: ["Flutter", "Java", "Grafana", "Bootstrap", "", ""],
    stars: 567, forks: 143, color: "blue", featured: false,
  },
  {
    category: "Fullstack",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&q=80",
    tech: ["Python", "WhatsApp API", "React", "Docker", "MySQL", "Fast API"],
    stars: 567, forks: 143, color: "blue", featured: true,
  },
];

const colorMap: Record<string, { border: string; badge: string; shadow: string }> = {
  purple: {
    border: "border-purple-700/40 hover:border-purple-500/60",
    badge: "border-purple-700/40 text-purple-300 bg-purple-900/10",
    shadow: "hover:shadow-[0_8px_30px_rgba(124,58,237,0.2)]",
  },
  blue: {
    border: "border-blue-700/40 hover:border-blue-500/60",
    badge: "border-blue-700/40 text-blue-300 bg-blue-900/10",
    shadow: "hover:shadow-[0_8px_30px_rgba(37,99,235,0.2)]",
  },
  violet: {
    border: "border-violet-700/40 hover:border-violet-500/60",
    badge: "border-violet-700/40 text-violet-300 bg-violet-900/10",
    shadow: "hover:shadow-[0_8px_30px_rgba(139,92,246,0.2)]",
  },
  cyan: {
    border: "border-cyan-700/40 hover:border-cyan-500/60",
    badge: "border-cyan-700/40 text-cyan-300 bg-cyan-900/10",
    shadow: "hover:shadow-[0_8px_30px_rgba(6,182,212,0.2)]",
  },
};

export function ProjectsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLang();
  const pr = t.projects;

  const [activeCategory, setActiveCategory] = useState(pr.categories[0]);

  // Sync category when language changes (reset to "All"/"Todos")
  const allLabel = pr.categories[0];

  const projects = projectsMeta.map((meta, i) => ({
    ...meta,
    title: pr.items[i].title,
    description: pr.items[i].description,
  }));

  const filtered = projects.filter(
    (p) => activeCategory === allLabel || p.category === activeCategory
  );

  return (
    <section id="projects" className="relative py-24 bg-[#050510] overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-900/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <p className="text-purple-400 text-xs tracking-[0.3em] uppercase mb-2" style={{ fontFamily: "'Fira Code', monospace" }}>
            {pr.tag}
          </p>
          <h2 style={{ fontFamily: "'Orbitron', monospace" }} className="text-3xl md:text-4xl text-white mb-4">
            {pr.title} <span className="text-purple-400">{pr.highlight}</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-purple-600 to-blue-600" />
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {pr.categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 text-xs rounded-lg border transition-all duration-200 ${activeCategory === cat
                ? "border-purple-600 bg-purple-900/30 text-purple-300"
                : "border-gray-700/50 text-gray-500 hover:border-purple-700/50 hover:text-gray-300"
                }`}
              style={{ fontFamily: "'Fira Code', monospace" }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => {
            const c = colorMap[project.color];
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                layout
                className={`group rounded-xl border ${c.border} ${c.shadow} bg-[#07071a] overflow-hidden transition-all duration-300`}
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07071a] via-transparent to-transparent" />
                  {project.featured && (
                    <div className="absolute top-3 right-3 px-2 py-0.5 text-xs rounded border border-yellow-600/40 text-yellow-400 bg-yellow-900/20" style={{ fontFamily: "'Fira Code', monospace" }}>
                      ⭐ Featured
                    </div>
                  )}
                  <span className={`absolute top-3 left-3 text-xs px-2 py-0.5 rounded border ${c.badge}`} style={{ fontFamily: "'Fira Code', monospace" }}>
                    {project.category}
                  </span>
                </div>

                <div className="p-5">
                  <h3 style={{ fontFamily: "'Orbitron', monospace" }} className="text-white text-sm mb-2 group-hover:text-purple-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-500 text-xs mb-4 leading-relaxed line-clamp-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tech.slice(0, 4).map((tech) => (
                      <span key={tech} className="text-xs px-1.5 py-0.5 rounded border border-gray-800 text-gray-600 bg-gray-900/50" style={{ fontFamily: "'Fira Code', monospace" }}>
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="text-xs px-1.5 py-0.5 rounded border border-gray-800 text-gray-600" style={{ fontFamily: "'Fira Code', monospace" }}>
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-gray-600">
                      <span className="flex items-center gap-1"><Star className="w-3 h-3" />{project.stars}</span>
                      <span className="flex items-center gap-1"><GitFork className="w-3 h-3" />{project.forks}</span>
                    </div>
                    <div className="flex gap-2">
                      <a href="#" className="w-7 h-7 rounded-lg border border-gray-700/50 flex items-center justify-center text-gray-500 hover:text-purple-400 hover:border-purple-700/50 transition-colors">
                        <Github className="w-3.5 h-3.5" />
                      </a>
                      <a href="#" className="w-7 h-7 rounded-lg border border-gray-700/50 flex items-center justify-center text-gray-500 hover:text-blue-400 hover:border-blue-700/50 transition-colors">
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-10"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-purple-700/40 text-purple-300 text-sm hover:bg-purple-900/20 hover:border-purple-500 transition-all duration-300"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <Github className="w-4 h-4" />
            {pr.viewAll}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
