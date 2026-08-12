import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiExternalLink,
  FiGithub,
  FiLayers,
  FiShoppingCart,
  FiMessageSquare,
  FiGlobe,
  FiCheckCircle,
  FiFileText,
} from "react-icons/fi";

const projects = [
  {
    title: "ResumeForge AI",
    category: "Featured Project",
    description:
      "An ATS-friendly resume builder designed to help users create professional resumes with live preview, real-time ATS scoring, auto-save, structured resume sections and print-optimized PDF generation.",
    icon: <FiFileText />,
    featured: true,
    technologies: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Context API",
      "JavaScript",
      "React-to-Print",
      "LocalStorage",
    ],
    features: [
      "Live resume preview",
      "Real-time ATS score",
      "PDF export",
      "LocalStorage auto-save",
      "Multi-section resume management",
      "Responsive UI",
    ],
    liveUrl: "https://vjresumeforgeai.netlify.app",
    githubUrl: "",
  },

  {
    title: "Lead Generation Chatbot",
    category: "Automation",
    description:
      "A standalone lead-generation chatbot built for capturing user enquiries through interactive conversations, quick actions and automated data collection.",
    icon: <FiMessageSquare />,
    technologies: [
      "JavaScript",
      "Tailwind CSS",
      "Google Sheets API",
    ],
    features: [
      "Interactive chatbot flow",
      "Typing animations",
      "Quick-action workflows",
      "Lead capture",
      "Google Sheets integration",
    ],
    liveUrl: "https://lead-generation-chatbot.netlify.app/",
    githubUrl: "",
  },

  {
    title: "E-commerce Platform",
    category: "React Application",
    description:
      "A responsive e-commerce interface featuring product listings, shopping cart functionality and reusable React components.",
    icon: <FiShoppingCart />,
    technologies: [
      "React.js",
      "JavaScript",
      "CSS3",
    ],
    features: [
      "Product listing",
      "Shopping cart",
      "Reusable components",
      "Responsive layouts",
    ],
    liveUrl: "",
    githubUrl: "",
  },

  {
    title: "EdTech Platform Redesign",
    category: "Frontend Development",
    description:
      "Redesigned user-facing sections of EdTech platforms with responsive landing pages focused on usability, visual consistency and student acquisition.",
    icon: <FiGlobe />,
    technologies: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "Responsive Design",
    ],
    features: [
      "Responsive landing pages",
      "Improved visual consistency",
      "Mobile-friendly layouts",
      "Student acquisition focused UI",
    ],
    liveUrl: "https://niyogiias.com/",
    githubUrl: "",
  },

  {
    title: "Developer Portfolio",
    category: "Web Development",
    description:
      "A responsive personal portfolio designed to showcase frontend development experience, technical skills and selected projects.",
    icon: <FiLayers />,
    technologies: [
      "React",
      "Tailwind CSS",
      "Framer Motion",
    ],
    features: [
      "Responsive design",
      "Modern UI",
      "Smooth animations",
      "Project showcase",
    ],
    liveUrl: "",
    githubUrl: "",
  },
];

const ProjectLinks = ({ liveUrl, githubUrl }) => {
  const hasLive = Boolean(liveUrl);
  const hasGithub = Boolean(githubUrl);

  if (!hasLive && !hasGithub) {
    return (
      <span className="text-xs text-slate-600">
        Project links coming soon
      </span>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-5">
      {hasLive && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 transition-colors hover:text-cyan-300"
        >
          Live Demo
          <FiExternalLink className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      )}

      {hasGithub && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition-colors hover:text-white"
        >
          <FiGithub />
          GitHub
          <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      )}
    </div>
  );
};

const Projects = () => {
  const featuredProject = projects.find(
    (project) => project.featured
  );

  const otherProjects = projects.filter(
    (project) => !project.featured
  );

  return (
    <section
      id="projects"
      className=" scroll-mt-24 relative overflow-hidden bg-slate-950 px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl lg:px-8">

        {/* =========================
            SECTION HEADING
        ========================== */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Selected Projects
          </p>

          <h2 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Things I've{" "}
            <span className="text-slate-500">
              built.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">
            A selection of projects demonstrating frontend development,
            responsive UI, API integrations and practical problem solving.
          </p>
        </motion.div>

        {/* =========================
            FEATURED PROJECT
        ========================== */}

        {featuredProject && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group relative mb-8 overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/[0.06] via-white/[0.02] to-transparent shadow-2xl shadow-cyan-500/[0.03]"
          >
            {/* Featured Label */}
            <div className="absolute right-6 top-6 z-20">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-300 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                Featured Project
              </span>
            </div>

            <div className="grid lg:grid-cols-[1.1fr_0.9fr]">

              {/* =========================
                  PROJECT PREVIEW
              ========================== */}

              <div className="relative min-h-[420px] overflow-hidden bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-transparent p-6 sm:p-10 lg:p-12">

                {/* Glow */}
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-3xl" />

                {/* Grid */}
                <div className="pointer-events-none absolute inset-0 opacity-[0.035]">
                  <div
                    className="h-full w-full"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                      backgroundSize: "40px 40px",
                    }}
                  />
                </div>

                {/* Browser Window */}
                <motion.div
                  whileHover={{ y: -5, scale: 1.015 }}
                  transition={{ duration: 0.3 }}
                  className="relative z-10 mx-auto mt-8 max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl shadow-cyan-500/10"
                >

                  {/* Browser Header */}
                  <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />

                    <div className="ml-4 flex h-6 flex-1 items-center rounded-md bg-white/5 px-3">
                      <span className="truncate text-[9px] text-slate-600">
                        vjresumeforgeai.netlify.app
                      </span>
                    </div>
                  </div>

                  {/* Dashboard Mockup */}
                  <div className="p-5 sm:p-6">

                    {/* Top */}
                    <div className="mb-5 flex items-center justify-between">
                      <div>
                        <div className="h-3 w-28 rounded bg-white/10" />
                        <div className="mt-2 h-2 w-20 rounded bg-white/5" />
                      </div>

                      <div className="h-8 w-20 rounded-lg bg-cyan-400/10" />
                    </div>

                    {/* Content */}
                    <div className="grid gap-3 sm:grid-cols-[0.8fr_1.2fr]">

                      {/* Sidebar */}
                      <div className="space-y-2 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                        <div className="h-2 w-full rounded bg-cyan-400/30" />
                        <div className="h-2 w-4/5 rounded bg-white/10" />
                        <div className="h-2 w-3/4 rounded bg-white/10" />
                        <div className="h-2 w-5/6 rounded bg-white/10" />
                        <div className="h-2 w-2/3 rounded bg-white/10" />
                      </div>

                      {/* Resume */}
                      <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                        <div className="mb-4 flex items-center justify-between">
                          <div>
                            <div className="h-3 w-20 rounded bg-white/20" />
                            <div className="mt-2 h-2 w-28 rounded bg-white/5" />
                          </div>

                          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/10">
                            <span className="text-xs font-bold text-cyan-400">
                              92
                            </span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="h-2 w-full rounded bg-white/10" />
                          <div className="h-2 w-11/12 rounded bg-white/10" />
                          <div className="h-2 w-4/5 rounded bg-white/10" />
                          <div className="mt-4 h-2 w-2/3 rounded bg-cyan-400/20" />
                          <div className="h-2 w-full rounded bg-white/10" />
                        </div>
                      </div>
                    </div>

                    {/* Bottom */}
                    <div className="mt-4 flex gap-3">
                      <div className="h-8 flex-1 rounded-lg bg-white/[0.03]" />
                      <div className="h-8 w-24 rounded-lg bg-cyan-400/10" />
                    </div>
                  </div>
                </motion.div>

                {/* Floating Feature */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-7 left-5 z-20 rounded-2xl border border-white/10 bg-slate-950/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:left-8"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-400">
                      <FiCheckCircle />
                    </div>

                    <div>
                      <p className="text-[10px] text-slate-500">
                        Resume Status
                      </p>

                      <p className="text-xs font-semibold text-white">
                        ATS Optimized
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* =========================
                  PROJECT INFO
              ========================== */}

              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">

                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-xl text-cyan-400">
                    {featuredProject.icon}
                  </div>

                  <span className="text-sm font-medium text-cyan-400">
                    {featuredProject.category}
                  </span>
                </div>

                <h3 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {featuredProject.title}
                </h3>

                <p className="mt-5 text-base leading-7 text-slate-400">
                  {featuredProject.description}
                </p>

                {/* Features */}
                <div className="mt-7">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Key Features
                  </p>

                  <div className="grid gap-2 sm:grid-cols-2">
                    {featuredProject.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2 text-sm text-slate-400"
                      >
                        <FiCheckCircle className="shrink-0 text-cyan-400" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="mt-7">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Tech Stack
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {featuredProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="mt-8">
                  <ProjectLinks
                    liveUrl={featuredProject.liveUrl}
                    githubUrl={featuredProject.githubUrl}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* =========================
            OTHER PROJECTS
        ========================== */}

        <div className="grid gap-6 md:grid-cols-2">
          {otherProjects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/20 hover:bg-white/[0.05] sm:p-7"
            >
              {/* Top */}
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-xl text-cyan-400">
                  {project.icon}
                </div>

                <FiArrowUpRight className="text-xl text-slate-700 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-400" />
              </div>

              {/* Category */}
              <p className="mt-7 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                {project.category}
              </p>

              {/* Title */}
              <h3 className="mt-2 text-2xl font-bold text-white">
                {project.title}
              </h3>

              {/* Description */}
              <p className="mt-4 text-sm leading-7 text-slate-500">
                {project.description}
              </p>

              {/* Features */}
              <div className="mt-5 space-y-2">
                {project.features.slice(0, 3).map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2 text-xs text-slate-500"
                  >
                    <FiCheckCircle className="text-cyan-400" />
                    {feature}
                  </div>
                ))}
              </div>

              {/* Technologies */}
              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-slate-900/70 px-3 py-1.5 text-xs text-slate-500"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="mt-7 border-t border-white/10 pt-5">
                <ProjectLinks
                  liveUrl={project.liveUrl}
                  githubUrl={project.githubUrl}
                />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-slate-500">
            Building practical products with clean interfaces,
            responsive design and maintainable frontend code.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;