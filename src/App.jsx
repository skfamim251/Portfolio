import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Code2, Bot, Rocket, Globe, Github, Linkedin, Mail, Phone, ArrowRight, ChevronRight } from "lucide-react";

// --- Reusable UI Components (to avoid external dependencies) ---
const Card = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={`rounded-lg border bg-card text-card-foreground shadow-sm ${className}`} {...props} />
));
const CardContent = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={`p-6 ${className}`} {...props} />
));
const Button = React.forwardRef(({ className, variant = 'default', ...props }, ref) => {
  const baseStyles = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:opacity-50";
  const variants = {
    default: "bg-indigo-600 text-white hover:bg-indigo-700",
    outline: "border bg-white hover:bg-gray-50",
  };
  return <button className={`${baseStyles} ${variants[variant]} ${className}`} ref={ref} {...props} />;
});
const Badge = React.forwardRef(({ className, variant = 'default', ...props }, ref) => {
  const variants = {
    secondary: "border-transparent bg-gray-100 text-gray-800",
    outline: "text-foreground border",
  };
  return <div className={`inline-flex items-center border rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors ${variants[variant]} ${className}`} ref={ref} {...props} />;
});
// --- End UI Components ---

// --- Animation Variants ---
const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
// --- End Animation Variants ---

const Section = ({ id, title, subtitle, children }) => (
  <section id={id} className="py-20 md:py-28 relative">
    <div className="max-w-6xl mx-auto px-4">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="mb-10 md:mb-14 text-center"
      >
        <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900">
          {title}
        </motion.h2>
        {subtitle && (
          <motion.p variants={fadeUp} className="mt-3 text-gray-600 max-w-3xl mx-auto">
            {subtitle}
          </motion.p>
        )}
      </motion.div>
      {children}
    </div>
  </section>
);

export default function Portfolio() {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    fetch('https://api.github.com/users/skfamim251/repos')
      .then(res => res.json())
      .then(data => {
        const filtered = data
          .filter(repo => !repo.fork)
          .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
          .slice(0, 3);
        setRepos(filtered);
      });
  }, []);

  return (
    <div className="min-h-screen text-gray-900 gradient-background">
      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/50 border-b border-white/20">
        <motion.nav
          initial="hidden"
          animate="show"
          variants={staggerContainer}
          className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between"
        >
          <motion.a href="#home" variants={fadeUp} className="flex items-center gap-2 font-semibold">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-blue-500 grid place-items-center text-white">
              <Rocket size={16} />
            </div>
            <span>Shaik Famim</span>
          </motion.a>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <motion.a variants={fadeUp} href="#services" className="hover:text-indigo-600 transition">Services</motion.a>
            <motion.a variants={fadeUp} href="#projects" className="hover:text-indigo-600 transition">Projects</motion.a>
            <motion.a variants={fadeUp} href="#about" className="hover:text-indigo-600 transition">About</motion.a>
            <motion.a variants={fadeUp} href="#contact" className="hover:text-indigo-600 transition">Contact</motion.a>
            <motion.a variants={fadeUp} href="https://github.com/skfamim251" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border bg-white/50 hover:bg-white/80">
              <Github size={16} /> GitHub
            </motion.a>
          </div>
        </motion.nav>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <motion.div variants={staggerContainer} initial="hidden" animate="show">
            <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl font-extrabold leading-tight">
              Web Developer & AI Agent Builder
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-4 text-lg text-gray-600">
              I design and ship fast, scalable **React** frontends with clean **Python** (Flask/Django) APIs. I also build GPT‑powered chatbots & workflow **AI agents** that save teams hours every week.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-6 flex flex-wrap gap-3">
              <a href="#contact">
                <Button className="rounded-2xl px-5 h-11">Start a Project <ArrowRight className="ml-2" size={18} /></Button>
              </a>
              <a href="#projects">
                <Button variant="outline" className="rounded-2xl h-11 px-5">View Work</Button>
              </a>
            </motion.div>
            <motion.div variants={fadeUp} className="mt-6 flex flex-wrap gap-2">
              {["React", "Python", "Flask", "Django", "Tailwind", "PostgreSQL", "OpenAI", "LangChain"].map((t) => (
                <Badge key={t} variant="secondary" className="rounded-xl" >{t}</Badge>
              ))}
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative">
            <div className="aspect-[4/3] rounded-3xl bg-gradient-to-tr from-indigo-500 via-blue-500 to-cyan-400 p-1 shadow-xl">
              <div className="w-full h-full rounded-[22px] bg-white/80 backdrop-blur-sm grid grid-rows-[auto,1fr]">
                <div className="h-10 bg-gray-50/80 rounded-t-[22px] flex items-center gap-2 px-4">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-yellow-400" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />
                  <span className="ml-3 text-xs text-gray-500">demo.app</span>
                </div>
                <div className="p-6 grid md:grid-cols-2 gap-6">
                  <Card className="rounded-2xl border-dashed bg-white/50">
                    <CardContent className="p-5">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-indigo-50 grid place-items-center text-indigo-600">
                          <Code2 size={18} />
                        </div>
                        <h4 className="font-semibold">Full‑Stack MVPs</h4>
                      </div>
                      <p className="mt-2 text-sm text-gray-600">React UI + Python APIs, auth, DB, and deploy.</p>
                    </CardContent>
                  </Card>
                  <Card className="rounded-2xl border-dashed bg-white/50">
                    <CardContent className="p-5">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-indigo-50 grid place-items-center text-indigo-600">
                          <Bot size={18} />
                        </div>
                        <h4 className="font-semibold">AI Agents</h4>
                      </div>
                      <p className="mt-2 text-sm text-gray-600">GPT chatbots, RAG over docs, automated workflows.</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <Section
        id="services"
        title="Services"
        subtitle="Productized offerings with clear outcomes and timelines. Fixed‑scope packages available."
      >
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-3 gap-6"
        >
          {[{
            icon: <Code2 className="text-indigo-600" />, title: "React Frontends", desc: "Pixel‑perfect, responsive UI with Tailwind, forms, charts, and state management.", chips: ["React", "Tailwind", "Vite"],
          }, {
            icon: <Globe className="text-indigo-600" />, title: "Python APIs", desc: "Flask/Django REST APIs, auth, PostgreSQL, Redis, Docker, and CI.", chips: ["Flask", "Django", "PostgreSQL"],
          }, {
            icon: <Bot className="text-indigo-600" />, title: "AI Agents", desc: "GPT chatbots, RAG over your docs, lead gen & support automations.", chips: ["OpenAI", "LangChain", "RAG"],
          }].map((s) => (
            <motion.div
              key={s.title}
              variants={fadeUp}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
            >
              <Card className="rounded-2xl h-full transition-shadow bg-white/60 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="h-11 w-11 rounded-xl bg-indigo-50 grid place-items-center mb-4">{s.icon}</div>
                  <h3 className="text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-gray-600 text-sm">{s.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {s.chips.map((c) => (
                      <Badge key={c} variant="secondary" className="rounded-xl">{c}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Featured Projects" subtitle="A few recent builds. More on my GitHub.">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-3 gap-6"
        >
          {repos.map((p) => (
            <motion.a
              key={p.id}
              variants={fadeUp}
              whileHover={{ scale: 1.05, y: -5, transition: { duration: 0.2 } }}
              href={p.html_url}
              target="_blank"
              rel="noreferrer"
              className="group block"
            >
              <Card className="rounded-2xl overflow-hidden h-full bg-white/60 backdrop-blur-sm">
                <CardContent className="p-0">
                  <div className="aspect-video bg-gradient-to-tr from-indigo-200 via-blue-100 to-white" />
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-lg font-semibold group-hover:text-indigo-600 transition">{p.name}</h3>
                      <ChevronRight className="opacity-0 group-hover:opacity-100 transition" />
                    </div>
                    <p className="mt-1 text-sm text-gray-600">{p.description || "No description provided."}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                       <Badge variant="outline" className="rounded-xl bg-white/50">⭐ {p.stargazers_count}</Badge>
                       {p.language && <Badge variant="outline" className="rounded-xl bg-white/50">{p.language}</Badge>}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.a>
          ))}
        </motion.div>
      </Section>

      {/* About */}
      <Section id="about" title="About" subtitle="3rd‑year CS student building fast UIs, clean APIs, and practical AI tools.">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-2 gap-8 items-center"
        >
          <motion.div variants={fadeUp} className="p-6 rounded-2xl bg-white/60 backdrop-blur-sm">
            <p className="text-gray-700 leading-relaxed">
              I focus on developer experience and business outcomes: ship fast, keep it simple, and automate what can be automated.
              Comfortable across the stack: React/Tailwind on the front; Flask/Django with PostgreSQL on the back; deployments on
              Render, Vercel, or OCI. Recently, I’ve been building **AI chatbots and agents** using OpenAI + LangChain with RAG over docs.
            </p>
            <ul className="mt-6 space-y-2 text-gray-700">
              <li>• Based in Bapatla, India (remote‑friendly, IST).</li>
              <li>• Open to freelance, part‑time internship, and contract work.</li>
              <li>• Fast communication and clear deliverables.</li>
            </ul>
          </motion.div>
          <motion.div variants={fadeUp} className="rounded-3xl p-1 bg-gradient-to-tr from-indigo-500 via-blue-500 to-cyan-400 shadow-xl">
            <div className="rounded-[22px] bg-white/80 backdrop-blur-sm p-6">
              <h4 className="font-semibold mb-3">Capabilities</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {[
                  "React + Tailwind UI", "Flask/Django APIs", "JWT Auth", "PostgreSQL / SQLite",
                  "RAG over Docs", "OpenAI Integration", "Docker + CI", "Vercel / Render / OCI",
                ].map((c) => (
                  <div key={c} className="px-3 py-2 rounded-xl bg-gray-50">{c}</div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Let’s work together" subtitle="Tell me about your idea, or ask for a quick demo.">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-3 gap-6"
        >
          <motion.div variants={fadeUp} className="md:col-span-2 rounded-3xl p-6 border bg-white/60 backdrop-blur-sm">
            <form action="mailto:skfamim@gmail.com" method="post" encType="text/plain" className="grid gap-4">
              <div className="grid md:grid-cols-2 gap-4">
                <input required name="name" placeholder="Your name" className="h-11 px-4 rounded-xl border bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                <input required type="email" name="email" placeholder="Email" className="h-11 px-4 rounded-xl border bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <input name="company" placeholder="Company / Website (optional)" className="h-11 px-4 rounded-xl border bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              <textarea required name="message" rows={5} placeholder="Tell me about your project…" className="p-4 rounded-xl border bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              <Button type="submit" className="h-11 rounded-2xl">Send Message</Button>
            </form>
          </motion.div>
          <motion.div variants={fadeUp} className="rounded-3xl p-6 border bg-white/60 backdrop-blur-sm">
            <h4 className="font-semibold">Contact</h4>
            <div className="mt-4 space-y-3 text-sm">
              <a href="mailto:skfamim@gmail.com" className="flex items-center gap-3 hover:underline"><Mail size={16}/> skfamim@gmail.com</a>
              <a href="tel:+919346600130" className="flex items-center gap-3 hover:underline"><Phone size={16}/> +91 93466 00130</a>
              <a href="https://github.com/skfamim251" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:underline"><Github size={16}/> github.com/skfamim251</a>
              <a href="https://www.linkedin.com/in/shaik-famim-251a24281" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:underline"><Linkedin size={16}/> LinkedIn</a>
            </div>
            <div className="mt-6">
              <p className="text-gray-600 text-sm">Prefer WhatsApp or a quick call? I’m flexible. I can also record a short Loom demo for your idea.</p>
            </div>
          </motion.div>
        </motion.div>
      </Section>

      {/* Footer */}
      <motion.footer
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={fadeUp}
        className="border-t border-white/20"
      >
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between text-sm">
          <p>© {new Date().getFullYear()} Shaik Famim. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#services" className="hover:text-indigo-600">Services</a>
            <a href="#projects" className="hover:text-indigo-600">Projects</a>
            <a href="#contact" className="hover:text-indigo-600">Contact</a>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}