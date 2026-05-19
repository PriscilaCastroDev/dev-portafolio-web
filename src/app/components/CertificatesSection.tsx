import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Award, ExternalLink, ShieldCheck } from "lucide-react";
import { useLang } from "../context/LanguageContext";

const certsMeta = [
  {
    issuer: "Amazon Web Services",
    date: "Nov 2023",
    credentialId: "AWS-SAP-2023-AR",
    color: "orange",
    icon: "☁️",
    skills: ["EC2", "S3", "Lambda", "RDS", "CloudFormation", "VPC"],
  },
  {
    issuer: "Cloud Native Computing Foundation",
    date: "Ago 2023",
    credentialId: "CNCF-CKA-2023",
    color: "blue",
    icon: "⚙️",
    skills: ["Kubernetes", "Pods", "Services", "RBAC", "Networking"],
  },
  {
    issuer: "Google Cloud",
    date: "Mar 2023",
    credentialId: "GCP-DE-2023-X7",
    color: "green",
    icon: "📊",
    skills: ["BigQuery", "Dataflow", "Pub/Sub", "Cloud Composer"],
  },
  {
    issuer: "Meta / Coursera",
    date: "Ene 2023",
    credentialId: "META-FED-2023",
    color: "purple",
    icon: "⚛️",
    skills: ["React", "JavaScript", "Accessibility", "Figma"],
  },
  {
    issuer: "HashiCorp",
    date: "Oct 2022",
    credentialId: "HC-TA-2022-R4",
    color: "violet",
    icon: "🏗️",
    skills: ["Terraform", "IaC", "Modules", "State Management"],
  },
  {
    issuer: "MongoDB University",
    date: "Jul 2022",
    credentialId: "MDB-DEV-2022",
    color: "green",
    icon: "🍃",
    skills: ["MongoDB", "Aggregation", "Indexing", "Atlas"],
  },
];

const certTitles = [
  "AWS Solutions Architect Professional",
  "Certified Kubernetes Administrator (CKA)",
  "Google Professional Data Engineer",
  "Meta Front-End Developer Professional",
  "HashiCorp Terraform Associate",
  "MongoDB Associate Developer",
];

const colorMap: Record<string, { border: string; glow: string; badge: string }> = {
  orange: {
    border: "border-orange-700/40 hover:border-orange-500/60",
    glow: "hover:shadow-[0_4px_25px_rgba(234,88,12,0.15)]",
    badge: "border-orange-700/40 text-orange-300 bg-orange-900/10",
  },
  blue: {
    border: "border-blue-700/40 hover:border-blue-500/60",
    glow: "hover:shadow-[0_4px_25px_rgba(37,99,235,0.15)]",
    badge: "border-blue-700/40 text-blue-300 bg-blue-900/10",
  },
  green: {
    border: "border-green-700/40 hover:border-green-500/60",
    glow: "hover:shadow-[0_4px_25px_rgba(22,163,74,0.15)]",
    badge: "border-green-700/40 text-green-300 bg-green-900/10",
  },
  purple: {
    border: "border-purple-700/40 hover:border-purple-500/60",
    glow: "hover:shadow-[0_4px_25px_rgba(124,58,237,0.15)]",
    badge: "border-purple-700/40 text-purple-300 bg-purple-900/10",
  },
  violet: {
    border: "border-violet-700/40 hover:border-violet-500/60",
    glow: "hover:shadow-[0_4px_25px_rgba(139,92,246,0.15)]",
    badge: "border-violet-700/40 text-violet-300 bg-violet-900/10",
  },
};

export function CertificatesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLang();
  const ce = t.certificates;

  return (
    <section id="certificates" className="relative py-24 bg-[#07071a] overflow-hidden">
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-purple-900/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="text-purple-400 text-xs tracking-[0.3em] uppercase mb-2" style={{ fontFamily: "'Fira Code', monospace" }}>
            {ce.tag}
          </p>
          <h2 style={{ fontFamily: "'Orbitron', monospace" }} className="text-3xl md:text-4xl text-white mb-4">
            {ce.title} <span className="text-purple-400">{ce.highlight}</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-purple-600 to-blue-600" />
        </motion.div>

        {/* Stats banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-3 gap-4 mb-12 p-5 rounded-xl border border-purple-900/30 bg-[#0a0a1f]"
        >
          {ce.stats.map((stat, i) => (
            <div key={i} className="text-center">
              <Award className="w-5 h-5 text-purple-400 mx-auto mb-1" />
              <div style={{ fontFamily: "'Orbitron', monospace" }} className="text-xl text-white mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-gray-500" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certsMeta.map((cert, i) => {
            const c = colorMap[cert.color];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className={`group p-5 rounded-xl border ${c.border} ${c.glow} bg-[#0a0a1f] transition-all duration-300 cursor-pointer`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="text-3xl">{cert.icon}</div>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1 text-xs text-green-400">
                      <ShieldCheck className="w-3 h-3" />
                      {ce.verified}
                    </span>
                    <a href="#" className="w-6 h-6 rounded border border-gray-700/50 flex items-center justify-center text-gray-600 hover:text-purple-400 hover:border-purple-700/50 transition-colors">
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif" }} className="text-white text-sm mb-1 group-hover:text-purple-300 transition-colors leading-snug">
                  {certTitles[i]}
                </h3>

                <p className="text-gray-500 text-xs mb-3" style={{ fontFamily: "'Fira Code', monospace" }}>
                  {cert.issuer}
                </p>

                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs px-2 py-0.5 rounded border ${c.badge}`} style={{ fontFamily: "'Fira Code', monospace" }}>
                    {cert.date}
                  </span>
                  <span className="text-xs text-gray-600" style={{ fontFamily: "'Fira Code', monospace" }}>
                    #{cert.credentialId}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.map((s) => (
                    <span key={s} className="text-xs px-1.5 py-0.5 rounded border border-gray-800/70 text-gray-600" style={{ fontFamily: "'Fira Code', monospace" }}>
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
