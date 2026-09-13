import { motion } from "framer-motion";
import {
  FiCode,
  FiDatabase,
  FiLayers,
  FiTool,
  FiServer,
  FiLock,
  FiGitBranch,
  FiGithub,
  FiMonitor,
  FiCloud,
  FiGlobe,
  FiSettings,
} from "react-icons/fi";

const skillGroups = [
  {
    title: "Frontend",
    description:
      "Building responsive and component-based web applications.",
    icon: <FiCode />,
    skills: [
      {
        name: "React.js",
        icon: <FiCode />,
      },
      {
        name: "JavaScript ES6+",
        icon: <FiCode />,
      },
      {
        name: "HTML5",
        icon: <FiCode />,
      },
      {
        name: "CSS3",
        icon: <FiCode />,
      },
      {
        name: "Vite",
        icon: <FiSettings />,
      },
      {
        name: "React Router",
        icon: <FiGlobe />,
      },
    ],
  },

  {
    title: "Styling & UI",
    description:
      "Creating clean, responsive and user-focused interfaces.",
    icon: <FiLayers />,
    skills: [
      {
        name: "Tailwind CSS",
        icon: <FiLayers />,
      },
      {
        name: "Bootstrap",
        icon: <FiLayers />,
      },
      {
        name: "Responsive Design",
        icon: <FiMonitor />,
      },
      {
        name: "Cross-Browser Compatibility",
        icon: <FiGlobe />,
      },
    ],
  },

  {
    title: "Backend & Database",
    description:
      "Working with server-side technologies, APIs and databases.",
    icon: <FiServer />,
    skills: [
      {
        name: "Node.js",
        icon: <FiServer />,
      },
      {
        name: "Express.js",
        icon: <FiServer />,
      },
      {
        name: "REST APIs",
        icon: <FiGlobe />,
      },
      {
        name: "MongoDB",
        icon: <FiDatabase />,
      },
      {
        name: "Mongoose",
        icon: <FiDatabase />,
      },
    ],
  },

  {
    title: "Tools & Deployment",
    description:
      "Managing source code, development workflows and deployments.",
    icon: <FiTool />,
    skills: [
      {
        name: "Git",
        icon: <FiGitBranch />,
      },
      {
        name: "GitHub",
        icon: <FiGithub />,
      },
      {
        name: "VS Code",
        icon: <FiCode />,
      },
      {
        name: "Vercel",
        icon: <FiCloud />,
      },
      {
        name: "Netlify",
        icon: <FiCloud />,
      },
      {
        name: "Render",
        icon: <FiCloud />,
      },
      {
        name: "Cloudinary",
        icon: <FiCloud />,
      },
    ],
  },

  {
    title: "APIs & Integration",
    description:
      "Connecting applications with external services and data sources.",
    icon: <FiDatabase />,
    skills: [
      {
        name: "Google Sheets API",
        icon: <FiDatabase />,
      },
      {
        name: "API Data Handling",
        icon: <FiDatabase />,
      },
      {
        name: "Lead Capture",
        icon: <FiLayers />,
      },
    ],
  },

  {
    title: "Development Concepts",
    description:
      "Applying reusable architecture, state management and secure workflows.",
    icon: <FiSettings />,
    skills: [
      {
        name: "Component-Based Architecture",
        icon: <FiCode />,
      },
      {
        name: "Context API",
        icon: <FiLayers />,
      },
      {
        name: "State Management",
        icon: <FiLayers />,
      },
      {
        name: "Form Handling",
        icon: <FiCode />,
      },
      {
        name: "Authentication",
        icon: <FiLock />,
      },
      {
        name: "JWT",
        icon: <FiLock />,
      },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative scroll-mt-24 overflow-hidden bg-slate-950 px-6 py-24 sm:py-32"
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
            Technical Skills
          </p>

          <h2 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Tools I use to build{" "}
            <span className="text-slate-500">
              modern applications.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">
            A practical development stack covering frontend development,
            responsive UI, backend technologies, APIs, databases and modern
            deployment workflows.
          </p>
        </motion.div>

        {/* =========================
            SKILL GROUPS
        ========================== */}

        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:border-cyan-400/20 hover:bg-white/[0.05] sm:p-7"
            >

              {/* =========================
                  CARD HEADER
              ========================== */}

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-xl text-cyan-400">
                  {group.icon}
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {group.title}
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    {group.description}
                  </p>
                </div>
              </div>

              {/* =========================
                  SKILLS
              ========================== */}

              <div className="mt-6 flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/70 px-3.5 py-2.5 text-sm text-slate-300 transition-all duration-300 hover:border-cyan-400/30 hover:bg-slate-900 hover:text-white"
                  >
                    <span className="text-base text-cyan-400">
                      {skill.icon}
                    </span>

                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* =========================
            BOTTOM STATEMENT
        ========================== */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-12 border-t border-white/10 pt-8"
        >
          <p className="text-sm text-slate-500">
            Focused on building{" "}
            <span className="text-slate-300">
              responsive, maintainable and user-focused
            </span>{" "}
            web experiences with modern frontend and full-stack technologies.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;