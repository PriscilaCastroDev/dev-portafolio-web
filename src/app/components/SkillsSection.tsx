import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { useLang } from "../context/LanguageContext";

const skillCategories = [
  {
    category: "Frontend",
    color: "purple",
    skills: [
      { name: "TypeScript / JavaScript", level: 90 },
      { name: "React", level: 88 },
      { name: "HTML & CSS / Bootstrap", level: 92 },
      { name: "Tailwind CSS", level: 70 },
    ],
  },
  {
    category: "Backend & Architecture",
    color: "blue",
    skills: [
      { name: "Java / Spring Boot", level: 95 },
      { name: "Node.js", level: 80 },
      { name: "REST APIs & Microservices", level: 92 },
      { name: "Python / Flask", level: 90 },
    ],
  },
  {
    category: "DevOps & Cloud",
    color: "cyan",
    skills: [
      { name: "Docker / Kubernetes", level: 85 },
      { name: "Linux / Bash", level: 88 },
      { name: "Git & GitHub", level: 90 },
      { name: "Cloud Fundamentals", level: 75 },
    ],
  },
  {
    category: "Databases",
    color: "violet",
    skills: [
      { name: "PostgreSQL", level: 92 },
      { name: "MySQL", level: 88 },
      { name: "Oracle", level: 80 },
      { name: "Elasticsearch", level: 70 },
    ],
  },
];

const techBadges = [
  // Ecosistema Python & IA
  "FastAPI",
  "SQLAlchemy",
  "Celery",
  "Pandas",
  "Scikit-learn",

  // Mobile & IoT
  "Flutter",
  "Dart",
  "MQTT",
  "Firebase",

  // Testing & Documentación de APIs
  "Postman",
  "Swagger / OpenAPI",
  "Insomnia",

  // Monitoreo y Observabilidad
  "Grafana",
  //"Prometheus", 

  // Mensajería y Asincronía (Clave en Microservicios)
  "RabbitMQ",
  //"Kafka", 

  // Bases de datos NoSQL y Caché (Complementarias)
  "MongoDB",
  "Redis",

  // Herramientas de Build y Testing (Ecosistema Java/JS)
  "Maven",
  "Gradle",
  "JUnit",
  "Mockito",

  // Cloud & Servidores
  "AWS",
  "Nginx",
  "GitHub Actions",

  // Explorando IA / ML
  "Jupyter",
  "Pandas",

  // Diseño
  "Figma"


];

const colorMap: Record<string, { bar: string; glow: string; text: string; badge: string }> = {
  purple: {
    bar: "from-purple-700 to-purple-400",
    glow: "shadow-[0_0_10px_rgba(124,58,237,0.4)]",
    text: "text-purple-400",
    badge: "border-purple-700/40 text-purple-300 bg-purple-900/20",
  },
  blue: {
    bar: "from-blue-700 to-blue-400",
    glow: "shadow-[0_0_10px_rgba(37,99,235,0.4)]",
    text: "text-blue-400",
    badge: "border-blue-700/40 text-blue-300 bg-blue-900/20",
  },
  cyan: {
    bar: "from-cyan-700 to-cyan-400",
    glow: "shadow-[0_0_10px_rgba(6,182,212,0.4)]",
    text: "text-cyan-400",
    badge: "border-cyan-700/40 text-cyan-300 bg-cyan-900/20",
  },
  violet: {
    bar: "from-violet-700 to-violet-400",
    glow: "shadow-[0_0_10px_rgba(124,58,237,0.4)]",
    text: "text-violet-400",
    badge: "border-violet-700/40 text-violet-300 bg-violet-900/20",
  },
};

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const c = colorMap[color];

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1.5">
        <span className="text-gray-300 text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          {name}
        </span>
        <span className={`text-xs ${c.text}`} style={{ fontFamily: "'Fira Code', monospace" }}>
          {level}%
        </span>
      </div>
      <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: "easeOut" }}
          className={`h-full rounded-full bg-gradient-to-r ${c.bar} ${c.glow}`}
        />
      </div>
    </div>
  );
}

export function SkillsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLang();
  const sk = t.skills;

  return (
    <section id="skills" className="relative py-24 bg-[#050510] overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-purple-400 text-xs tracking-[0.3em] uppercase mb-2" style={{ fontFamily: "'Fira Code', monospace" }}>
            {sk.tag}
          </p>
          <h2 style={{ fontFamily: "'Orbitron', monospace" }} className="text-3xl md:text-4xl text-white mb-4">
            {sk.title} <span className="text-purple-400">{sk.highlight}</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-purple-600 to-blue-600" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * ci }}
              className="p-6 rounded-xl border border-purple-900/30 bg-[#07071a] hover:border-purple-700/40 transition-colors"
            >
              <div className="flex items-center gap-2 mb-5">
                <span
                  className={`text-xs px-2 py-0.5 rounded border ${colorMap[cat.color].badge}`}
                  style={{ fontFamily: "'Fira Code', monospace" }}
                >
                  {cat.category}
                </span>
              </div>
              {cat.skills.map((skill, si) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  color={cat.color}
                  delay={0.2 + si * 0.1 + ci * 0.1}
                />
              ))}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <p className="text-center text-gray-500 text-xs mb-6 tracking-widest uppercase" style={{ fontFamily: "'Fira Code', monospace" }}>
            {sk.alsoWith}
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {techBadges.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.7 + i * 0.03 }}
                className="px-3 py-1.5 text-xs rounded-lg border border-gray-700/50 text-gray-400 bg-[#0a0a1f] hover:border-purple-600/50 hover:text-purple-300 hover:bg-purple-900/10 hover:shadow-[0_0_10px_rgba(124,58,237,0.2)] transition-all duration-200 cursor-default"
                style={{ fontFamily: "'Fira Code', monospace" }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
