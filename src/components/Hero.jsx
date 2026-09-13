import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
} from "react-icons/fi";
import { TypeAnimation } from "react-type-animation";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen scroll-mt-24 items-center overflow-hidden bg-slate-950 px-6 pt-24"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="pointer-events-none absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />

      {/* Grid Background */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.035]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:px-8">
        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Availability */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-sm text-emerald-300"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Available for opportunities
          </motion.div>

          {/* Main Heading */}
          <h1 className="max-w-4xl text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Vishal Jadhav
            </span>
          </h1>

          {/* Animated Role */}
          <div className="mt-6 text-2xl font-semibold text-slate-200 sm:text-3xl">
            <TypeAnimation
              sequence={[
                "React.js Developer",
                2000,
                "Frontend Developer",
                2000,
                "MERN Stack Developer",
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>

          {/* Description */}
          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            I build responsive, component-based web applications using
            React.js, JavaScript, Tailwind CSS and the MERN stack, with
            experience in REST APIs, authentication, state management and
            real-world web projects.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-cyan-400 px-6 py-3.5 font-semibold text-slate-950 transition-all duration-300 hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/20"
            >
              View My Work
              <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>

            <a
              href="/Vishal_Jadhav_Resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3.5 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10"
            >
              <FiDownload />
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="mt-10 flex items-center gap-5">
            <a
              href="https://github.com/vishaljadhav15/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-500 transition-colors hover:text-white"
              aria-label="GitHub"
            >
              <FiGithub size={22} />
            </a>

            <a
              href="https://linkedin.com/in/vishal-jadhav-11vrj"
              target="_blank"
              rel="noreferrer"
              className="text-slate-500 transition-colors hover:text-cyan-400"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={22} />
            </a>

            <span className="h-px w-16 bg-white/10" />

            <span className="text-sm text-slate-500">
              Pune, Maharashtra
            </span>
          </div>
        </motion.div>

        {/* RIGHT — Developer Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md"
        >
          {/* Main Card */}
          <div className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-5 shadow-2xl shadow-cyan-500/5 backdrop-blur-xl">
            {/* Window Header */}
            <div className="mb-6 flex items-center justify-between">
              <div className="flex gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400/70" />
                <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
                <span className="h-3 w-3 rounded-full bg-green-400/70" />
              </div>

              <span className="text-xs text-slate-600">
                developer.jsx
              </span>
            </div>

            {/* Code */}
            <div className="space-y-3 font-mono text-sm">
              <p>
                <span className="text-purple-400">const</span>{" "}
                <span className="text-cyan-300">developer</span>{" "}
                <span className="text-white">=</span>{" "}
                <span className="text-white">{"{"}</span>
              </p>

              <p className="pl-5">
                <span className="text-blue-400">name:</span>{" "}
                <span className="text-emerald-300">
                  "Vishal Jadhav"
                </span>
                ,
              </p>

              <p className="pl-5">
                <span className="text-blue-400">role:</span>{" "}
                <span className="text-emerald-300">
                  "React.js Developer"
                </span>
                ,
              </p>

              <p className="pl-5">
                <span className="text-blue-400">focus:</span>{" "}
                <span className="text-emerald-300">
                  "Frontend Development"
                </span>
                ,
              </p>

              <p className="pl-5">
                <span className="text-blue-400">stack:</span>{" "}
                <span className="text-white">[</span>
              </p>

              <p className="pl-10 text-emerald-300">
                "React.js",
              </p>

              <p className="pl-10 text-emerald-300">
                "JavaScript",
              </p>

              <p className="pl-10 text-emerald-300">
                "Node.js",
              </p>

              <p className="pl-10 text-emerald-300">
                "MongoDB",
              </p>

              <p className="pl-10 text-emerald-300">
                "REST APIs"
              </p>

              <p className="pl-5">
                <span className="text-white">]</span>
              </p>

              <p>
                <span className="text-white">{"}"}</span>
              </p>
            </div>

            {/* Bottom Status */}
            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
              <span className="text-xs text-slate-500">
                Building digital experiences
              </span>

              <span className="flex items-center gap-2 text-xs text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Online
              </span>
            </div>
          </div>

          {/* Floating Card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-6 -left-8 rounded-2xl border border-white/10 bg-slate-900/90 px-5 py-4 shadow-xl backdrop-blur-xl"
          >
            <p className="text-xs text-slate-500">Currently building</p>

            <p className="mt-1 text-sm font-semibold text-white">
              React Applications
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;