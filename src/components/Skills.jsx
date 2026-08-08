import { motion } from "framer-motion";
import {
  SiReact,
  SiJavascript,
  SiHtml5,
  SiTailwindcss,
  SiBootstrap,
  SiGit,
  SiGithub,
  SiVercel,
  SiNetlify,
} from "react-icons/si";
import { FiCode, FiDatabase, FiLayers, FiTool } from "react-icons/fi";

const skillGroups = [
  {
    title: "Frontend",
    description: "Building responsive and component-based interfaces.",
    icon: <FiCode />,
    skills: [
      { name: "React.js", icon: <SiReact /> },
      { name: "JavaScript", icon: <SiJavascript /> },
      { name: "HTML5", icon: <SiHtml5 /> },
      { name: "CSS3", icon: <FiCode /> },
    ],
  },
  {
    title: "Styling",
    description: "Creating clean, responsive and consistent UI.",
    icon: <FiLayers />,
    skills: [
      { name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { name: "Bootstrap", icon: <SiBootstrap /> },
    ],
  },
  {
    title: "Tools & Deployment",
    description: "Managing code and deploying web applications.",
    icon: <FiTool />,
    skills: [
      { name: "Git", icon: <SiGit /> },
      { name: "GitHub", icon: <SiGithub /> },
      { name: "Vercel", icon: <SiVercel /> },
      { name: "Netlify", icon: <SiNetlify /> },
    ],
  },
  {
    title: "APIs & Concepts",
    description: "Connecting applications with real-world services.",
    icon: <FiDatabase />,
    skills: [
      { name: "REST APIs", icon: <FiDatabase /> },
      { name: "Google Sheets API", icon: <FiDatabase /> },
      { name: "Responsive Design", icon: <FiLayers /> },
      { name: "Component Architecture", icon: <FiCode /> },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className=" scroll-mt-24relative overflow-hidden bg-slate-950 px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl lg:px-8">

        {/* Heading */}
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
            A practical stack focused on frontend development,
            responsive interfaces, APIs and modern deployment workflows.
          </p>
        </motion.div>

        {/* Skill Groups */}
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
              {/* Card Header */}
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

              {/* Skills */}
              <div className="mt-6 flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900/70 px-3.5 py-2.5 text-sm text-slate-300 transition-all duration-300 hover:border-cyan-400/30 hover:text-white"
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

        {/* Bottom Statement */}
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
            web experiences.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;