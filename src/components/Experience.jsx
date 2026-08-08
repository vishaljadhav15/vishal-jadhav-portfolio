import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiBriefcase,
  FiCode,
  FiDatabase,
  FiExternalLink,
  FiGitBranch,
  FiMonitor,
  FiZap,
} from "react-icons/fi";

const experiences = [
  {
    company: "Niyogi EdTech LLP",
    role: "Frontend Developer",
    period: "Nov 2025 — Apr 2026",
    type: "Professional Experience",
    description:
      "Worked on frontend development and redesign initiatives for EdTech platforms, focusing on responsive interfaces, landing pages, lead generation and API integrations.",
    icon: <FiBriefcase />,

    projects: [
      {
        name: "Niyogi IAS",
        description:
          "Frontend development and redesign work for an education platform focused on UPSC and competitive examination preparation.",
        url: "https://niyogiias.com/",
      },
      {
        name: "Preparation Easy",
        description:
          "Frontend development work for an Olympiad preparation platform with course content, learning resources and student-focused interfaces.",
        url: "https://preparationeasy.com/",
      },
    ],

    highlights: [
      {
        icon: <FiMonitor />,
        title: "EdTech Platform Redesign",
        text: "Redesigned major user-facing sections and improved responsive layouts.",
      },
      {
        icon: <FiZap />,
        title: "Lead Generation",
        text: "Built responsive landing pages for marketing campaigns and student acquisition funnels.",
      },
      {
        icon: <FiCode />,
        title: "Lead Generation Chatbot",
        text: "Developed a standalone chatbot using JavaScript and Tailwind CSS with typing animations and quick-action workflows.",
      },
      {
        icon: <FiDatabase />,
        title: "API Integration",
        text: "Integrated Google Sheets API for automated lead collection and data synchronization.",
      },
      {
        icon: <FiGitBranch />,
        title: "Git & Deployment",
        text: "Collaborated with developers using Git-based workflows and participated in production deployments.",
      },
    ],
  },

  {
    company: "Freelance Projects",
    role: "Freelance Frontend Developer",
    period: "3 Months",
    type: "Freelance",

    description:
      "Designed and developed responsive frontend interfaces for multiple client websites while working directly with clients to translate requirements into production-ready web experiences.",

    icon: <FiCode />,

    projects: [
      {
        name: "Rohit Tilak",
        description:
          "Responsive client website developed as part of freelance frontend work.",
        url: "https://rohittilak.com/",
      },
      {
        name: "Sanjay Developers",
        description:
          "Real-estate focused client website developed as part of freelance frontend work.",
        url: "https://sanjaydevelopers.in/",
      },
      {
        name: "CasaRon",
        description:
          "Client website developed as part of freelance frontend work.",
        url: "https://casaron.in/",
      },
    ],

    highlights: [
      {
        icon: <FiMonitor />,
        title: "Responsive Interfaces",
        text: "Built user-friendly interfaces optimized for desktop and mobile devices.",
      },
      {
        icon: <FiBriefcase />,
        title: "Client Projects",
        text: "Worked directly with clients to convert requirements into production-ready frontend experiences.",
      },
      {
        icon: <FiZap />,
        title: "Performance",
        text: "Focused on cross-browser compatibility and frontend performance.",
      },
      {
        icon: <FiCode />,
        title: "Production Delivery",
        text: "Delivered clean, maintainable and user-friendly frontend implementations.",
      },
    ],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-slate-950 px-6 py-24 sm:py-32"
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
          className="mb-16"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            Experience
          </p>

          <h2 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Where I've{" "}
            <span className="text-slate-500">
              built and learned.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">
            My experience across professional frontend development and
            freelance projects, with a focus on practical web development.
          </p>
        </motion.div>

        {/* =========================
            TIMELINE
        ========================== */}

        <div className="relative">

          {/* Timeline Line */}
          <div className="absolute left-[15px] top-0 hidden h-full w-px bg-gradient-to-b from-cyan-400/50 via-white/10 to-transparent md:block" />

          <div className="space-y-20">

            {experiences.map((experience, index) => (
              <motion.div
                key={experience.company}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                className="relative md:pl-16"
              >

                {/* Timeline Dot */}
                <div className="absolute left-0 top-1 hidden h-8 w-8 items-center justify-center rounded-full border border-cyan-400/30 bg-slate-950 text-cyan-400 md:flex">
                  <div className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/40" />
                </div>

                {/* Experience Header */}
                <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

                  <div>
                    <p className="text-sm font-medium text-cyan-400">
                      {experience.type}
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                      {experience.role}
                    </h3>

                    <p className="mt-1 text-lg font-medium text-slate-400">
                      {experience.company}
                    </p>
                  </div>

                  <div className="w-fit rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-slate-400">
                    {experience.period}
                  </div>
                </div>

                {/* Main Experience Card */}
                <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:border-cyan-400/20 hover:bg-white/[0.045] sm:p-8">

                  {/* Description */}
                  <p className="max-w-4xl text-base leading-7 text-slate-400">
                    {experience.description}
                  </p>

                  {/* =========================
                      PROJECT WEBSITES
                  ========================== */}

                  <div className="mt-8">

                    <div className="mb-5 flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                          Selected Websites
                        </p>

                        <p className="mt-1 text-sm text-slate-600">
                          Websites I worked on during this experience
                        </p>
                      </div>
                    </div>

                    <div
                      className={`grid gap-4 ${
                        experience.projects.length === 2
                          ? "md:grid-cols-2"
                          : "md:grid-cols-3"
                      }`}
                    >
                      {experience.projects.map((project) => (
                        <a
                          key={project.name}
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-950/60 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-slate-950"
                        >
                          {/* Browser Preview */}
                          <div className="relative h-32 overflow-hidden border-b border-white/10 bg-gradient-to-br from-cyan-400/[0.08] via-blue-500/[0.04] to-transparent">

                            {/* Grid */}
                            <div className="absolute inset-0 opacity-[0.05]">
                              <div
                                className="h-full w-full"
                                style={{
                                  backgroundImage:
                                    "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                                  backgroundSize: "25px 25px",
                                }}
                              />
                            </div>

                            {/* Browser Window */}
                            <div className="absolute left-4 right-4 top-5 overflow-hidden rounded-lg border border-white/10 bg-slate-900 shadow-xl transition-transform duration-300 group-hover:scale-[1.02]">

                              {/* Browser Header */}
                              <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
                                <span className="h-1.5 w-1.5 rounded-full bg-red-400/60" />
                                <span className="h-1.5 w-1.5 rounded-full bg-yellow-400/60" />
                                <span className="h-1.5 w-1.5 rounded-full bg-green-400/60" />

                                <div className="ml-2 h-3 flex-1 rounded bg-white/5" />
                              </div>

                              {/* Website Preview */}
                              <div className="space-y-2 p-3">
                                <div className="h-2 w-1/3 rounded bg-cyan-400/20" />
                                <div className="h-2 w-4/5 rounded bg-white/10" />
                                <div className="h-2 w-2/3 rounded bg-white/5" />

                                <div className="mt-3 grid grid-cols-3 gap-1.5">
                                  <div className="h-7 rounded bg-white/[0.04]" />
                                  <div className="h-7 rounded bg-white/[0.04]" />
                                  <div className="h-7 rounded bg-cyan-400/[0.06]" />
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Project Info */}
                          <div className="p-5">

                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <h4 className="font-semibold text-white transition-colors group-hover:text-cyan-400">
                                  {project.name}
                                </h4>

                                <p className="mt-2 text-xs leading-5 text-slate-500">
                                  {project.description}
                                </p>
                              </div>

                              <FiArrowUpRight className="shrink-0 text-lg text-slate-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-400" />
                            </div>

                            <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-cyan-400">
                              <FiExternalLink />
                              View Website
                            </div>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* =========================
                      HIGHLIGHTS
                  ========================== */}

                  <div className="mt-10">

                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                      Responsibilities
                    </p>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

                      {experience.highlights.map((item) => (
                        <div
                          key={item.title}
                          className="rounded-2xl border border-white/10 bg-slate-950/50 p-5 transition-all duration-300 hover:border-cyan-400/20"
                        >
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-lg text-cyan-400">
                            {item.icon}
                          </div>

                          <h4 className="mt-4 font-semibold text-white">
                            {item.title}
                          </h4>

                          <p className="mt-2 text-sm leading-6 text-slate-500">
                            {item.text}
                          </p>
                        </div>
                      ))}

                    </div>
                  </div>

                  {/* =========================
                      TECH STACK
                  ========================== */}

                  <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-white/10 pt-6">

                    <span className="mr-2 text-sm font-medium text-slate-500">
                      Technologies:
                    </span>

                    {(index === 0
                      ? [
                          "React.js",
                          "JavaScript",
                          "Tailwind CSS",
                          "Google Sheets API",
                          "Git",
                        ]
                      : [
                          "JavaScript",
                          "HTML5",
                          "CSS3",
                          "Responsive Design",
                          "Git",
                        ]
                    ).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}

                  </div>
                </div>
              </motion.div>
            ))}

          </div>
        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-16 rounded-2xl border border-cyan-400/10 bg-cyan-400/[0.03] p-6"
        >
          <p className="text-center text-sm leading-6 text-slate-500">
            Focused on building practical products with clean interfaces,
            responsive design and maintainable frontend code.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Experience;