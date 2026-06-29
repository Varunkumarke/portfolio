import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Download,
  ChevronDown,
  Menu,
  X,
  MapPin,
  Code2,
  Brain,
  Database,
  Wrench,
  Globe,
  Server,
} from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const NAV_LINKS = ["Home", "About", "Experience", "Projects", "Skills", "Education", "Contact"];

const TYPING_TEXTS = [
  "AI Engineer",
  "Machine Learning Developer",
  "Research Intern",
  "Full Stack Developer",
  "NLP Enthusiast",
];

const STATS = [
  { label: "Research Internship", value: 1, display: "01", suffix: "" },
  { label: "Projects Completed", value: 6, display: "06", suffix: "+" },
  { label: "CGPA", value: null, display: "8.01", suffix: "" },
  { label: "Certifications", value: 5, display: "05", suffix: "+" },
];

const PROJECTS = [
  {
    title: "Educational Linguistic Learning Platform",
    desc: "AI-powered adaptive language learning system leveraging NLP and transformer models to deliver personalized linguistic feedback in real time.",
    tech: ["Python", "React", "FastAPI", "NLP", "Transformers"],
    initials: "EL",
    hue: "from-orange-500/20 to-rose-500/5",
  },
  {
    title: "USR to NLG Converter",
    desc: "Converts Universal Semantic Representation into fluent natural language using seq2seq transformer architectures and custom post-processing pipelines.",
    tech: ["Python", "PyTorch", "Hugging Face", "FastAPI"],
    initials: "UN",
    hue: "from-violet-500/15 to-orange-500/5",
  },
  {
    title: "AI Powered Paraphrasing Tool",
    desc: "Intelligent rewriting system that preserves semantic meaning while varying syntactic structure, backed by fine-tuned large language models.",
    tech: ["Python", "Flask", "Transformers", "React"],
    initials: "AP",
    hue: "from-blue-500/15 to-orange-500/5",
  },
  {
    title: "PDF Intelligent Quiz Generator",
    desc: "Automatically extracts knowledge from PDF documents and generates contextual quiz questions using NLP-based knowledge extraction techniques.",
    tech: ["Python", "FastAPI", "NLP", "scikit-learn"],
    initials: "PQ",
    hue: "from-emerald-500/15 to-orange-500/5",
  },
  {
    title: "Finance Dashboard API",
    desc: "RESTful API powering real-time financial data aggregation, analytics, and reporting with performant PostgreSQL-backed endpoints.",
    tech: ["Python", "FastAPI", "PostgreSQL", "React"],
    initials: "FD",
    hue: "from-cyan-500/15 to-orange-500/5",
  },
  {
    title: "Movie Discovery Mobile App",
    desc: "Mobile-first discovery platform with AI-powered recommendation engine that learns from user preferences and viewing habits.",
    tech: ["React", "JavaScript", "REST APIs", "MongoDB"],
    initials: "MD",
    hue: "from-pink-500/15 to-orange-500/5",
  },
];

const SKILL_CATEGORIES = [
  {
    name: "Languages",
    icon: <Code2 size={16} />,
    skills: ["Python", "JavaScript", "C++", "SQL"],
  },
  {
    name: "Frontend",
    icon: <Globe size={16} />,
    skills: ["React", "HTML", "CSS"],
  },
  {
    name: "Backend",
    icon: <Server size={16} />,
    skills: ["Flask", "FastAPI", "REST APIs"],
  },
  {
    name: "AI & ML",
    icon: <Brain size={16} />,
    skills: ["PyTorch", "TensorFlow", "Transformers", "Hugging Face", "scikit-learn", "NLP"],
  },
  {
    name: "Database",
    icon: <Database size={16} />,
    skills: ["MongoDB", "PostgreSQL", "SQLite"],
  },
  {
    name: "Tools",
    icon: <Wrench size={16} />,
    skills: ["Git", "Docker", "VS Code", "Jupyter"],
  },
];

const CERTS = [
  { org: "ISRO", title: "Remote Sensing & GIS", emoji: "🛰️" },
  { org: "TCS iON", title: "Career Edge — Young Professional", emoji: "💼" },
  { org: "Indian Statistical Institute", title: "Data Science Foundations", emoji: "📊" },
  { org: "APSSDC", title: "AI & Machine Learning", emoji: "🤖" },
];

// ─── Hooks ───────────────────────────────────────────────────────────────────

function useCounter(target: number, duration = 1800, active = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let startTs: number | null = null;
    const step = (ts: number) => {
      if (!startTs) startTs = ts;
      const progress = Math.min((ts - startTs) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(ease * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target, duration]);
  return count;
}

// ─── Shared UI ───────────────────────────────────────────────────────────────

function SectionLabel({ label }: { label: string }) {
  return (
    <span className="inline-block text-xs font-mono text-orange-500 tracking-[0.2em] uppercase mb-3">
      {label}
    </span>
  );
}

function SectionHeading({ label, title }: { label: string; title: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55 }}
      className="mb-14"
    >
      <SectionLabel label={label} />
      <h2
        className="text-4xl md:text-5xl font-bold text-white leading-tight"
        style={{ fontFamily: "Urbanist, sans-serif" }}
      >
        {title}
      </h2>
      <div className="mt-4 flex items-center gap-3">
        <div className="w-12 h-[3px] bg-orange-500 rounded-full" />
        <div className="w-3 h-[3px] bg-orange-500/40 rounded-full" />
      </div>
    </motion.div>
  );
}

// ─── Navbar ──────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? "bg-[#111111]/90 backdrop-blur-xl border-b border-white/[0.07]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <button
          onClick={() => scrollTo("home")}
          className="text-xl font-bold tracking-tight"
          style={{ fontFamily: "Urbanist, sans-serif" }}
        >
          <span className="text-orange-500">V</span>
          <span className="text-white">K</span>
        </button>

        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-[13px] text-white/55 hover:text-orange-400 transition-colors duration-200 tracking-wide"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              {link}
            </button>
          ))}
          <button className="px-5 py-2 bg-orange-500 text-white text-[13px] font-semibold rounded-full hover:bg-orange-400 transition-all duration-200 hover:scale-105">
            Resume
          </button>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden text-white/80 hover:text-white">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[#141414]/98 backdrop-blur-xl border-b border-white/10 px-6 py-5 flex flex-col gap-4"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-white/60 hover:text-orange-400 transition-colors text-left text-sm py-1"
            >
              {link}
            </button>
          ))}
          <button className="px-5 py-2.5 bg-orange-500 text-white text-sm font-semibold rounded-full w-fit mt-1">
            Resume
          </button>
        </motion.div>
      )}
    </nav>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────

function HeroSection() {
  const [typingIdx, setTypingIdx] = useState(0);
  const [display, setDisplay] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = TYPING_TEXTS[typingIdx];
    const delay = deleting ? 45 : 110;
    const t = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, display.length + 1);
        setDisplay(next);
        if (next === current) setTimeout(() => setDeleting(true), 1600);
      } else {
        const next = current.slice(0, display.length - 1);
        setDisplay(next);
        if (next === "") {
          setDeleting(false);
          setTypingIdx((i) => (i + 1) % TYPING_TEXTS.length);
        }
      }
    }, delay);
    return () => clearTimeout(t);
  }, [display, deleting, typingIdx]);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden px-6 md:px-10 lg:px-24 pt-16"
    >
      {/* Ambient bg */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[20%] right-[15%] w-[500px] h-[500px] bg-orange-500/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] right-[30%] w-[300px] h-[300px] bg-orange-600/5 rounded-full blur-[80px]" />
        <div className="absolute top-[60%] left-[5%] w-[200px] h-[200px] bg-orange-500/4 rounded-full blur-[60px]" />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        {/* Noise grain feel */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#111111] to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1fr_420px] gap-16 items-center py-20">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="flex items-center gap-2.5 mb-7">
            <div className="w-2 h-2 bg-emerald-400 rounded-full shadow-[0_0_8px_2px_rgba(52,211,153,0.5)] animate-pulse" />
            <span
              className="text-emerald-400/80 text-sm tracking-wide"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              Available for research & internship roles
            </span>
          </div>

          <p
            className="text-white/50 text-lg mb-1"
            style={{ fontFamily: "DM Sans, sans-serif" }}
          >
            Hello, I&apos;m
          </p>
          <h1
            className="text-5xl sm:text-6xl lg:text-[70px] font-black text-white leading-[1.05] mb-4 tracking-tight"
            style={{ fontFamily: "Urbanist, sans-serif" }}
          >
            Varun Kumar
            <br />
            <span className="text-orange-500">Kethireddi</span>
          </h1>

          <p
            className="text-white/40 text-base mb-5"
            style={{ fontFamily: "DM Sans, sans-serif" }}
          >
            Research Intern @ IIIT Hyderabad
          </p>

          <div className="flex items-center gap-2 h-9 mb-4">
            <span className="text-orange-500 font-mono text-lg select-none">&gt;</span>
            <span
              className="text-white text-lg font-semibold min-w-[4px]"
              style={{ fontFamily: "Urbanist, sans-serif" }}
            >
              {display}
            </span>
            <span className="text-orange-500 font-mono text-xl leading-none animate-[blink_0.9s_step-end_infinite]">
              ▮
            </span>
          </div>

          <p
            className="text-white/40 text-[15px] max-w-[440px] leading-relaxed mb-10"
            style={{ fontFamily: "DM Sans, sans-serif" }}
          >
            Building Intelligent Systems with AI, NLP, and Full Stack Development.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            {/* <button className="flex items-center gap-2 px-6 py-3 bg-orange-500 text-white font-semibold rounded-full text-sm hover:bg-orange-400 transition-all duration-200 hover:scale-[1.04] active:scale-[0.97] shadow-[0_4px_20px_rgba(255,122,0,0.3)]">
              <Download size={16} />
              Download Resume
            </button> */}
            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 px-6 py-3 bg-orange-500 text-white font-semibold rounded-full text-sm hover:bg-orange-400 transition-all duration-200 hover:scale-[1.04] active:scale-[0.97] shadow-[0_4px_20px_rgba(255,122,0,0.3)]"
            >
                <Download size={16} />
                Download Resume
            </a>
            <button
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-2 px-6 py-3 border border-white/15 text-white/75 font-semibold rounded-full text-sm hover:border-orange-500/60 hover:text-orange-400 transition-all duration-200"
            >
              View Projects
              <ChevronDown size={16} />
            </button>
          </div>

          {/* <div className="flex gap-4">
            {[
              { icon: <Github size={18} />, label: "GitHub" },
              { icon: <Linkedin size={18} />, label: "LinkedIn" },
              { icon: <Mail size={18} />, label: "Email" },
            ].map((s) => (
              <button
                key={s.label}
                aria-label={s.label}
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-orange-500 hover:border-orange-500/50 hover:bg-orange-500/5 transition-all duration-200"
              >
                {s.icon}
              </button>
            ))}
          </div> */}
          <div className="flex gap-4">
            {[
              {
                icon: <Github size={18} />,
                label: "GitHub",
                href: "https://github.com/Varunkumarke",
              },
              {
                icon: <Linkedin size={18} />,
                label: "LinkedIn",
                href: "https://www.linkedin.com/in/varun-kumar-kethireddi-b39336291",
              },
              {
                icon: <Mail size={18} />,
                label: "Email",
                href: "mailto:kethireddivarun@gmail.com",
              },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.label !== "Email" ? "_blank" : undefined}
                rel={s.label !== "Email" ? "noopener noreferrer" : undefined}
                aria-label={s.label}
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-orange-500 hover:border-orange-500/50 hover:bg-orange-500/5 transition-all duration-200"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right column — portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="hidden lg:flex items-center justify-center relative"
        >
          {/* Spinning rings */}
          <div
            className="absolute w-[340px] h-[340px] rounded-full border border-orange-500/15"
            style={{ animation: "spin 22s linear infinite" }}
          />
          <div
            className="absolute w-[400px] h-[400px] rounded-full border border-orange-500/8"
            style={{ animation: "spin 32s linear infinite reverse" }}
          />
          <div className="absolute w-72 h-72 bg-orange-500/8 rounded-full blur-3xl" />

          {/* Portrait circle */}
          <div className="relative w-72 h-72 rounded-full bg-gradient-to-br from-[#1e1e1e] via-[#191919] to-[#222] border-2 border-orange-500/25 flex items-center justify-center overflow-hidden shadow-[0_0_60px_rgba(255,122,0,0.12)]">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/8 to-transparent" />
            <span
              className="text-8xl font-black text-orange-500/20 relative z-10 select-none"
              style={{ fontFamily: "Urbanist, sans-serif" }}
            >
              VK
            </span>
          </div>

          {/* Floating tech chips */}
          {(
            [
              { label: "NLP", pos: "top-[12%] left-[2%]" },
              { label: "PyTorch", pos: "top-[18%] right-[2%]" },
              { label: "FastAPI", pos: "bottom-[18%] right-[2%]" },
              { label: "React", pos: "bottom-[12%] left-[2%]" },
            ] as { label: string; pos: string }[]
          ).map(({ label, pos }, i) => (
            <motion.div
              key={label}
              className={`absolute ${pos} px-3 py-1.5 bg-[#1c1c1c]/90 backdrop-blur-sm border border-white/10 rounded-full text-[11px] text-white/60 font-mono`}
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 3.2 + i * 0.4, repeat: Infinity, delay: i * 0.6, ease: "easeInOut" }}
            >
              {label}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll nudge */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-white/25 cursor-default"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
      >
        <span className="text-[10px] font-mono tracking-[0.2em] uppercase">scroll</span>
        <ChevronDown size={14} />
      </motion.div>

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      `}</style>
    </section>
  );
}

// ─── Stats ───────────────────────────────────────────────────────────────────

function StatItem({ stat, active }: { stat: (typeof STATS)[0]; delay: number; active: boolean }) {
  const count = useCounter(stat.value ?? 0, 1800, active && stat.value !== null);

  return (
    <div className="text-center py-2">
      <div
        className="text-4xl md:text-5xl font-black text-orange-500 tabular-nums mb-1"
        style={{ fontFamily: "Urbanist, sans-serif" }}
      >
        {stat.value !== null ? count : stat.display}
        {stat.suffix}
      </div>
      <div
        className="text-white/40 text-xs uppercase tracking-widest"
        style={{ fontFamily: "DM Sans, sans-serif" }}
      >
        {stat.label}
      </div>
    </div>
  );
}

function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div ref={ref} className="border-y border-white/[0.07] py-14 px-6 md:px-10 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/[0.07]">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: i * 0.08 }}
          >
            <StatItem stat={stat} delay={i * 0.1} active={inView} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── About ───────────────────────────────────────────────────────────────────

function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 px-6 md:px-10 lg:px-24">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <SectionHeading label="/ about me" title="Who I Am" />
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <p
              className="text-white/65 text-[17px] leading-relaxed mb-5"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              Research-focused Computer Science undergraduate with practical experience in{" "}
              <span className="text-orange-400 font-medium">NLP</span>,{" "}
              <span className="text-orange-400 font-medium">Machine Learning</span>,{" "}
              <span className="text-orange-400 font-medium">AI systems</span>, Flask, FastAPI, React, and transformer
              models.
            </p>
            <p
              className="text-white/50 leading-relaxed mb-10"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              Currently completing my Final Year B.Tech in Computer Science (AI & ML) at KIET, alongside a research
              internship at the prestigious{" "}
              <span className="text-white font-semibold">Language Technologies Research Centre, IIIT Hyderabad</span>{" "}
              — one of India&apos;s leading NLP research groups.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Degree", value: "B.Tech CS (AI & ML)" },
                { label: "Institution", value: "KIET" },
                { label: "Research Lab", value: "LTRC, IIIT-H" },
                { label: "CGPA", value: "8.01 / 10.0" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-xl border border-white/[0.07] bg-white/[0.02] hover:border-orange-500/25 transition-colors duration-200"
                >
                  <div className="text-orange-500/60 text-[10px] font-mono uppercase tracking-widest mb-1.5">
                    {item.label}
                  </div>
                  <div className="text-white/80 text-sm font-medium" style={{ fontFamily: "DM Sans, sans-serif" }}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="p-8 rounded-2xl border border-white/[0.07] bg-white/[0.02] relative overflow-hidden">
              <div className="absolute -top-8 -right-8 w-40 h-40 bg-orange-500/5 rounded-full blur-2xl pointer-events-none" />
              <div className="text-orange-500 font-mono text-[11px] uppercase tracking-[0.2em] mb-6">
                Research Focus
              </div>
              {[
                "Natural Language Processing",
                "Text Evaluation & Scoring",
                "Natural Language Generation",
                "Transformer-based Architectures",
                "ML System Deployment",
                "Full Stack AI Applications",
              ].map((item, i) => (
                <div
                  key={item}
                  className="flex items-center gap-3.5 py-3 border-b border-white/[0.05] last:border-0"
                >
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full flex-shrink-0" />
                  <span
                    className="text-white/60 text-sm"
                    style={{ fontFamily: "DM Sans, sans-serif" }}
                  >
                    {item}
                  </span>
                  <span className="ml-auto text-white/15 font-mono text-xs tabular-nums">
                    0{i + 1}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Experience ───────────────────────────────────────────────────────────────

function ExperienceSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="py-24 px-6 md:px-10 lg:px-24 bg-white/[0.015]">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <SectionHeading label="/ experience" title="Work History" />
        <div className="relative max-w-3xl">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-orange-500 via-orange-500/30 to-transparent" />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="ml-10 relative"
          >
            <div className="absolute -left-[42px] top-7 w-3 h-3 rounded-full bg-orange-500 ring-[5px] ring-orange-500/15" />

            <div className="p-8 rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:border-orange-500/25 transition-all duration-300 group">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div>
                  <h3
                    className="text-xl font-bold text-white mb-1"
                    style={{ fontFamily: "Urbanist, sans-serif" }}
                  >
                    Research Intern
                  </h3>
                  <p className="text-orange-400 font-medium text-sm">Language Technologies Research Centre</p>
                  <p className="text-white/40 text-sm mt-0.5">IIIT Hyderabad</p>
                </div>
                <span className="px-4 py-1.5 bg-emerald-500/10 text-emerald-400 text-xs font-mono rounded-full border border-emerald-500/20">
                  Current
                </span>
              </div>

              <p
                className="text-white/55 leading-relaxed mb-6 text-sm"
                style={{ fontFamily: "DM Sans, sans-serif" }}
              >
                Conducting cutting-edge research in natural language processing and text evaluation at one of India&apos;s
                most prestigious AI research institutions. Building transformer-based NLG systems with automated
                evaluation pipelines.
              </p>

              <div className="flex flex-wrap gap-2">
                {[
                  "Natural Language Processing",
                  "Text Evaluation",
                  "NLG",
                  "Automation",
                  "FastAPI",
                  "Python",
                  "Transformer Models",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-white/[0.04] text-white/50 text-xs font-mono rounded-full border border-white/[0.07] group-hover:border-orange-500/20 group-hover:text-white/60 transition-all duration-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Projects ────────────────────────────────────────────────────────────────

function ProjectCard({
  project,
  delay,
  inView,
}: {
  project: (typeof PROJECTS)[0];
  delay: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="group flex flex-col p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:border-orange-500/30 hover:bg-white/[0.04] transition-all duration-300 cursor-default"
    >
      <div
        className={`h-32 rounded-xl bg-gradient-to-br ${project.hue} mb-5 flex items-center justify-center overflow-hidden`}
      >
        <span
          className="text-5xl font-black text-white/10 group-hover:text-white/15 transition-colors duration-300 select-none"
          style={{ fontFamily: "Urbanist, sans-serif" }}
        >
          {project.initials}
        </span>
      </div>

      <h3
        className="text-white font-bold text-[15px] mb-2 group-hover:text-orange-400 transition-colors duration-200 leading-snug"
        style={{ fontFamily: "Urbanist, sans-serif" }}
      >
        {project.title}
      </h3>
      <p
        className="text-white/45 text-[13px] leading-relaxed flex-1 mb-4"
        style={{ fontFamily: "DM Sans, sans-serif" }}
      >
        {project.desc}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tech.map((t) => (
          <span
            key={t}
            className="px-2.5 py-0.5 bg-orange-500/8 text-orange-500/70 text-[11px] font-mono rounded-full border border-orange-500/15"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="flex gap-5 pt-1 border-t border-white/[0.05]">
        <button className="flex items-center gap-1.5 text-xs text-white/40 hover:text-orange-400 transition-colors duration-200">
          <Github size={13} />
          GitHub
        </button>
        <button className="flex items-center gap-1.5 text-xs text-white/40 hover:text-orange-400 transition-colors duration-200">
          <ExternalLink size={13} />
          Live Demo
        </button>
      </div>
    </motion.div>
  );
}

function ProjectsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="projects" className="py-24 px-6 md:px-10 lg:px-24">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <SectionHeading label="/ projects" title="What I've Built" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} delay={i * 0.08} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Skills ──────────────────────────────────────────────────────────────────

function SkillsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="py-24 px-6 md:px-10 lg:px-24 bg-white/[0.015]">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <SectionHeading label="/ skills" title="Technical Arsenal" />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:border-orange-500/25 transition-all duration-300"
            >
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-7 h-7 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500">
                  {cat.icon}
                </div>
                <span
                  className="text-white/80 text-sm font-semibold"
                  style={{ fontFamily: "Urbanist, sans-serif" }}
                >
                  {cat.name}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 bg-white/[0.04] text-white/60 text-[13px] rounded-lg border border-white/[0.07] hover:bg-orange-500/8 hover:text-orange-400 hover:border-orange-500/20 transition-all duration-200 cursor-default"
                    style={{ fontFamily: "DM Sans, sans-serif" }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Education ───────────────────────────────────────────────────────────────

function EducationSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const items = [
    {
      degree: "B.Tech — Computer Science (AI & ML)",
      institution: "KIET Group of Institutions",
      detail: "CGPA: 8.01 / 10.0",
      badge: "Final Year",
      type: "Undergraduate",
      badgeColor: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    },
    {
      degree: "Research Internship",
      institution: "IIIT Hyderabad",
      detail: "Language Technologies Research Centre",
      badge: "Ongoing",
      type: "Research",
      badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    },
  ];

  return (
    <section id="education" className="py-24 px-6 md:px-10 lg:px-24">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <SectionHeading label="/ education" title="Academic Journey" />
        <div className="grid md:grid-cols-2 gap-5 max-w-3xl">
          {items.map((item, i) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="p-8 rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:border-orange-500/25 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 px-3 py-1 text-[10px] font-mono text-orange-500/60 bg-orange-500/5 rounded-bl-xl border-l border-b border-orange-500/10">
                {item.type}
              </div>
              <span
                className={`inline-block px-3 py-1 text-xs font-mono rounded-full border mb-5 ${item.badgeColor}`}
              >
                {item.badge}
              </span>
              <h3
                className="text-[17px] font-bold text-white mb-2 leading-snug"
                style={{ fontFamily: "Urbanist, sans-serif" }}
              >
                {item.degree}
              </h3>
              <p className="text-orange-400 font-medium text-sm mb-1">{item.institution}</p>
              <p className="text-white/40 text-sm">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Certifications ───────────────────────────────────────────────────────────

function CertificationsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="certifications" className="py-24 px-6 md:px-10 lg:px-24 bg-white/[0.015]">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <SectionHeading label="/ certifications" title="Credentials" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CERTS.map((cert, i) => (
            <motion.div
              key={cert.org}
              initial={{ opacity: 0, scale: 0.93 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="p-6 rounded-2xl border border-white/[0.07] bg-white/[0.02] hover:border-orange-500/30 hover:bg-orange-500/[0.03] transition-all duration-300 text-center group"
            >
              <div className="text-3xl mb-3">{cert.emoji}</div>
              <h3
                className="text-white/80 font-semibold text-sm mb-1.5 leading-snug"
                style={{ fontFamily: "Urbanist, sans-serif" }}
              >
                {cert.title}
              </h3>
              <p className="text-orange-500/60 text-[11px] font-mono uppercase tracking-wider">{cert.org}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ─────────────────────────────────────────────────────────────────

function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-10 lg:px-24">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <SectionHeading label="/ contact" title="Get In Touch" />
        <div className="grid lg:grid-cols-[1fr_480px] gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.15 }}
          >
            <p
              className="text-white/55 text-[17px] leading-relaxed mb-10 max-w-md"
              style={{ fontFamily: "DM Sans, sans-serif" }}
            >
              Whether you have a research collaboration, internship opportunity, or just want to talk
              AI — my inbox is always open.
            </p>
{/* 
            <div className="space-y-3">
              {[
                { icon: <Mail size={17} />, label: "Email", value: "varunkethireddi@gmail.com" },
                { icon: <Github size={17} />, label: "GitHub", value: "github.com/varun-kethireddi" },
                { icon: <Linkedin size={17} />, label: "LinkedIn", value: "linkedin.com/in/varun-kethireddi" },
                { icon: <MapPin size={17} />, label: "Location", value: "Hyderabad, India" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 p-4 rounded-xl border border-white/[0.07] bg-white/[0.02] hover:border-orange-500/25 transition-all duration-200"
                >
                  <div className="w-9 h-9 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-white/30 text-[10px] font-mono uppercase tracking-widest mb-0.5">
                      {item.label}
                    </div>
                    <div
                      className="text-white/70 text-sm"
                      style={{ fontFamily: "DM Sans, sans-serif" }}
                    >
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div> */}
            <div className="space-y-3">
  {[
    {
      icon: <Mail size={17} />,
      label: "Email",
      value: "kethireddivarun@gmail.com",
      href: "mailto:kethireddivarun@gmail.com",
    },
    {
      icon: <Github size={17} />,
      label: "GitHub",
      value: "github.com/Varunkumarke",
      href: "https://github.com/Varunkumarke",
    },
    {
      icon: <Linkedin size={17} />,
      label: "LinkedIn",
      value: "linkedin.com/in/varun-kumar-kethireddi-b39336291",
      href: "https://www.linkedin.com/in/varun-kumar-kethireddi-b39336291",
    },
    {
      icon: <MapPin size={17} />,
      label: "Location",
      value: "Parvathipuram, Andhra Pradesh, India",
      href: "https://maps.google.com/?q=Parvathipuram,Andhra+Pradesh,India",
    },
  ].map((item) => (
    <div
      key={item.label}
      className="flex items-center gap-4 p-4 rounded-xl border border-white/[0.07] bg-white/[0.02] hover:border-orange-500/25 transition-all duration-200"
    >
      <div className="w-9 h-9 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 flex-shrink-0">
        {item.icon}
      </div>

      <div>
        <div className="text-white/30 text-[10px] font-mono uppercase tracking-widest mb-0.5">
          {item.label}
        </div>

        <a
          href={item.href}
          target={item.label === "Email" ? "_self" : "_blank"}
          rel="noopener noreferrer"
          className="text-white/70 text-sm hover:text-orange-400 transition-colors duration-200"
          style={{ fontFamily: "DM Sans, sans-serif" }}
        >
          {item.value}
        </a>
      </div>
    </div>
  ))}
</div>

            {/* <button className="mt-8 flex items-center gap-2 px-6 py-3 bg-orange-500 text-white font-semibold rounded-full text-sm hover:bg-orange-400 transition-all duration-200 hover:scale-[1.04] shadow-[0_4px_20px_rgba(255,122,0,0.25)]">
              <Download size={16} />
              Download Resume
            </button> */}

            <a
  href="/resume.pdf"
  download
  className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-orange-500 text-white font-semibold rounded-full text-sm hover:bg-orange-400 transition-all duration-200 hover:scale-[1.04] shadow-[0_4px_20px_rgba(255,122,0,0.25)]"
>
  <Download size={16} />
  Download Resume
</a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.3 }}
          >
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl border border-white/[0.07] bg-white/[0.02] space-y-5"
            >
              {[
                { key: "name", label: "Name", type: "text", placeholder: "Your Name" },
                { key: "email", label: "Email", type: "email", placeholder: "your@email.com" },
              ].map((field) => (
                <div key={field.key}>
                  <label
                    className="block text-white/35 text-[10px] font-mono uppercase tracking-widest mb-2"
                  >
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={form[field.key as keyof typeof form]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.07] rounded-xl text-white text-sm placeholder-white/20 focus:outline-none focus:border-orange-500/40 focus:bg-white/[0.06] transition-all duration-200"
                    style={{ fontFamily: "DM Sans, sans-serif" }}
                  />
                </div>
              ))}
              <div>
                <label className="block text-white/35 text-[10px] font-mono uppercase tracking-widest mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  placeholder="Tell me about your project or opportunity..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 bg-white/[0.04] border border-white/[0.07] rounded-xl text-white text-sm placeholder-white/20 focus:outline-none focus:border-orange-500/40 focus:bg-white/[0.06] transition-all duration-200 resize-none"
                  style={{ fontFamily: "DM Sans, sans-serif" }}
                />
              </div>
              <button
                type="submit"
                className={`w-full py-3.5 font-bold rounded-xl text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${
                  sent
                    ? "bg-emerald-500 text-white"
                    : "bg-orange-500 hover:bg-orange-400 text-white shadow-[0_4px_20px_rgba(255,122,0,0.2)]"
                }`}
                style={{ fontFamily: "Urbanist, sans-serif" }}
              >
                {sent ? "Message Sent ✓" : "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="py-8 border-t border-white/[0.06] px-6 md:px-10 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        <p
          className="text-white/30 text-sm"
          style={{ fontFamily: "DM Sans, sans-serif" }}
        >
          © 2026 Varun Kumar Kethireddi
        </p>
        <p
          className="text-white/20 text-sm"
          style={{ fontFamily: "DM Sans, sans-serif" }}
        >
          Building Intelligent AI Systems.
        </p>
      </div>
    </footer>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div
      className="min-h-screen bg-[#111111] text-white overflow-x-hidden"
      style={{ fontFamily: "DM Sans, sans-serif" }}
    >
      <Navbar />
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <EducationSection />
      <CertificationsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
