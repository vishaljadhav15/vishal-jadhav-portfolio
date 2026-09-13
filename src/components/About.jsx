import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiCode,
  FiLayers,
  FiZap,
} from "react-icons/fi";

const About = () => {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden bg-slate-950 px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            About Me
          </p>

          <h2 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Turning ideas into{" "}
            <span className="text-slate-500">
              modern web experiences.
            </span>
          </h2>
        </motion.div>

        {/* Main Content */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/10 via-blue-500/5 to-transparent p-1">
              <div className="flex h-full w-full items-center justify-center rounded-[22px] bg-slate-900">
                {/* Developer Initial */}
                <div className="relative flex h-52 w-52 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/5">
                  <div className="absolute inset-4 rounded-full border border-blue-400/10" />

                  <span className="bg-gradient-to-br from-cyan-300 to-blue-500 bg-clip-text text-8xl font-bold text-transparent">
                    VJ
                  </span>
                </div>
              </div>

              {/* Floating Label */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute bottom-6 left-6 rounded-2xl border border-white/10 bg-slate-950/90 px-5 py-4 shadow-xl backdrop-blur-xl"
              >
                <p className="text-xs text-slate-500">
                  Based in
                </p>

                <p className="mt-1 font-semibold text-white">
                  Pune, Maharashtra
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p className="text-lg leading-8 text-slate-400">
              I'm a{" "}
              <span className="font-medium text-white">
                React.js Developer
              </span>{" "}
              with professional and project experience building responsive,
              component-based web applications using React.js, JavaScript and
              the MERN stack.
            </p>

            <p className="mt-5 text-base leading-7 text-slate-500">
              My experience includes working on EdTech interfaces,
              responsive landing pages, lead-generation systems and REST API
              integrations. I also work with authentication, state management,
              responsive UI development and Git-based development workflows.
            </p>

            {/* Highlights */}
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {/* Card 1 */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-cyan-400/20 hover:bg-white/[0.05]">
                <FiCode className="text-2xl text-cyan-400" />

                <h3 className="mt-4 font-semibold text-white">
                  Frontend
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  React.js, JavaScript & responsive UI
                </p>
              </div>

              {/* Card 2 */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-cyan-400/20 hover:bg-white/[0.05]">
                <FiLayers className="text-2xl text-cyan-400" />

                <h3 className="mt-4 font-semibold text-white">
                  Full-Stack
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Node.js, Express.js & MongoDB
                </p>
              </div>

              {/* Card 3 */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:border-cyan-400/20 hover:bg-white/[0.05]">
                <FiZap className="text-2xl text-cyan-400" />

                <h3 className="mt-4 font-semibold text-white">
                  API & Integration
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  REST APIs & Google Sheets API
                </p>
              </div>
            </div>

            {/* Resume Link */}
            <div className="mt-8">
              <a
                href="/Vishal_Jadhav_Resume.pdf"
                download
                className="group inline-flex items-center gap-2 font-semibold text-cyan-400 transition-colors hover:text-cyan-300"
              >
                More about my experience
                <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;