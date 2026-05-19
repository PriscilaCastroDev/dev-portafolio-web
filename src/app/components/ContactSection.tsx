import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Mail, MapPin, Phone, Send, Github, Linkedin, Twitter } from "lucide-react";
import { useLang } from "../context/LanguageContext";

export function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const { t } = useLang();
  const co = t.contact;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  const inputClass =
    "w-full bg-[#0a0a1f] border border-gray-700/50 rounded-xl px-4 py-3 text-gray-300 text-sm placeholder-gray-600 focus:outline-none focus:border-purple-600/70 focus:shadow-[0_0_15px_rgba(124,58,237,0.15)] transition-all";

  const contactInfo = [
    { icon: Mail, label: co.labels.email, value: "alex.rodriguez@dev.io", color: "text-purple-400" },
    { icon: Phone, label: co.labels.phone, value: "+52 55 1234 5678", color: "text-blue-400" },
    { icon: MapPin, label: co.labels.location, value: "Ciudad de México, México", color: "text-cyan-400" },
  ];

  return (
    <section id="contact" className="relative py-24 bg-[#07071a] overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-purple-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="text-purple-400 text-xs tracking-[0.3em] uppercase mb-2" style={{ fontFamily: "'Fira Code', monospace" }}>
            {co.tag}
          </p>
          <h2 style={{ fontFamily: "'Orbitron', monospace" }} className="text-3xl md:text-4xl text-white mb-4">
            {co.title} <span className="text-purple-400">{co.highlight}</span>
          </h2>
          <div className="w-16 h-0.5 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mb-4" />
          <p className="text-gray-400 max-w-md mx-auto text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            {co.subtitle}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <div className="space-y-5 mb-10">
              {contactInfo.map((contact) => (
                <div
                  key={contact.label}
                  className="flex items-center gap-4 p-4 rounded-xl border border-gray-800/50 bg-[#0a0a1f] hover:border-purple-700/30 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-purple-900/20 flex items-center justify-center group-hover:bg-purple-900/30 transition-colors">
                    <contact.icon className={`w-4 h-4 ${contact.color}`} />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs mb-0.5" style={{ fontFamily: "'Fira Code', monospace" }}>
                      {contact.label}
                    </p>
                    <p className="text-gray-300 text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      {contact.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <p className="text-gray-500 text-xs mb-4 tracking-widest" style={{ fontFamily: "'Fira Code', monospace" }}>
                {co.socialTag}
              </p>
              <div className="flex gap-3">
                {[
                  { icon: Github, label: "GitHub", href: "#", color: "hover:text-white hover:border-gray-500" },
                  { icon: Linkedin, label: "LinkedIn", href: "#", color: "hover:text-blue-400 hover:border-blue-600/50" },
                  { icon: Twitter, label: "Twitter", href: "#", color: "hover:text-sky-400 hover:border-sky-600/50" },
                  { icon: Mail, label: "Email", href: "#", color: "hover:text-purple-400 hover:border-purple-600/50" },
                ].map(({ icon: Icon, label, href, color }) => (
                  <a
                    key={label}
                    href={href}
                    title={label}
                    className={`w-10 h-10 rounded-xl border border-gray-700/50 flex items-center justify-center text-gray-500 ${color} transition-all duration-200 hover:shadow-[0_0_15px_rgba(124,58,237,0.3)]`}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="mt-8 p-5 rounded-xl border border-green-700/30 bg-green-900/10"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-sm" style={{ fontFamily: "'Orbitron', monospace" }}>
                  {co.availableTitle}
                </span>
              </div>
              <p className="text-gray-400 text-xs" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                {co.availableText}
              </p>
            </motion.div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="p-6 rounded-xl border border-purple-900/30 bg-[#0a0a1f] space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5" style={{ fontFamily: "'Fira Code', monospace" }}>
                    {co.form.name}
                  </label>
                  <input
                    required type="text" value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={co.form.namePlaceholder}
                    className={inputClass}
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1.5" style={{ fontFamily: "'Fira Code', monospace" }}>
                    {co.form.email}
                  </label>
                  <input
                    required type="email" value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder={co.form.emailPlaceholder}
                    className={inputClass}
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1.5" style={{ fontFamily: "'Fira Code', monospace" }}>
                  {co.form.subject}
                </label>
                <input
                  required type="text" value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder={co.form.subjectPlaceholder}
                  className={inputClass}
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1.5" style={{ fontFamily: "'Fira Code', monospace" }}>
                  {co.form.message}
                </label>
                <textarea
                  required rows={5} value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={co.form.messagePlaceholder}
                  className={`${inputClass} resize-none`}
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                />
              </div>

              <button
                type="submit"
                className={`w-full py-3 rounded-xl flex items-center justify-center gap-2 text-sm transition-all duration-300 ${
                  sent
                    ? "bg-green-600/30 border border-green-600/50 text-green-300"
                    : "bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-[0_0_30px_rgba(124,58,237,0.4)] hover:scale-[1.01]"
                }`}
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                {sent ? (
                  <>✅ {co.form.sent}</>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    {co.form.send}
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
