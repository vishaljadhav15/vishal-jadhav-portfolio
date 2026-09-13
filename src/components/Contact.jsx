import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";

const Contact = () => {
  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* =========================
          CONTACT SECTION
      ========================== */}

      <section
        id="contact"
        className="relative scroll-mt-24 overflow-hidden bg-slate-950 px-6 py-24 sm:py-32"
      >
        {/* Background Glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/[0.04] blur-3xl" />

        <div className="relative mx-auto max-w-7xl lg:px-8">

          {/* =========================
              SECTION HEADING
          ========================== */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Get In Touch
            </p>

            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Let's build something{" "}
              <span className="text-slate-500">
                meaningful.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400">
              I'm open to React.js and frontend development opportunities,
              interesting projects, and opportunities where I can contribute
              and continue growing as a developer.
            </p>
          </motion.div>

          {/* =========================
              CONTACT CARD
          ========================== */}

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]"
          >
            <div className="grid lg:grid-cols-[1.1fr_0.9fr]">

              {/* =========================
                  LEFT CONTENT
              ========================== */}

              <div className="relative overflow-hidden p-8 sm:p-10 lg:p-12">

                {/* Decorative Grid */}
                <div className="pointer-events-none absolute inset-0 opacity-[0.025]">
                  <div
                    className="h-full w-full"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                      backgroundSize: "35px 35px",
                    }}
                  />
                </div>

                <div className="relative">

                  {/* Icon */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-xl text-cyan-400">
                    <FiMail />
                  </div>

                  {/* Heading */}
                  <h3 className="mt-7 text-2xl font-bold text-white">
                    Have a project or opportunity?
                  </h3>

                  <p className="mt-4 max-w-lg leading-7 text-slate-500">
                    Whether you're looking for a React.js developer,
                    discussing a frontend project, or simply want to connect,
                    feel free to reach out.
                  </p>

                  {/* Email CTA */}
                  <a
                    href="mailto:vishaljadhav.vrj@gmail.com"
                    className="group mt-8 inline-flex items-center gap-3 rounded-xl bg-cyan-400 px-5 py-3.5 font-semibold text-slate-950 transition-all duration-300 hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/10"
                  >
                    Send me an email

                    <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>

              {/* =========================
                  RIGHT CONTENT
              ========================== */}

              <div className="border-t border-white/10 bg-slate-900/30 p-8 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">

                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                  Contact Details
                </p>

                <div className="mt-6 space-y-5">

                  {/* =========================
                      EMAIL
                  ========================== */}

                  <a
                    href="mailto:vishaljadhav.vrj@gmail.com"
                    className="group flex items-center gap-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-cyan-400 transition-colors group-hover:border-cyan-400/20">
                      <FiMail />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-slate-600">
                        Email
                      </p>

                      <p className="truncate text-sm text-slate-300 transition-colors group-hover:text-cyan-400">
                        vishaljadhav.vrj@gmail.com
                      </p>
                    </div>
                  </a>

                  {/* =========================
                      PHONE
                  ========================== */}

                  <a
                    href="tel:+918208545082"
                    className="group flex items-center gap-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-cyan-400 transition-colors group-hover:border-cyan-400/20">
                      <FiPhone />
                    </div>

                    <div>
                      <p className="text-xs text-slate-600">
                        Phone
                      </p>

                      <p className="text-sm text-slate-300 transition-colors group-hover:text-cyan-400">
                        +91 82085 45082
                      </p>
                    </div>
                  </a>

                  {/* =========================
                      LOCATION
                  ========================== */}

                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-cyan-400">
                      <FiMapPin />
                    </div>

                    <div>
                      <p className="text-xs text-slate-600">
                        Location
                      </p>

                      <p className="text-sm text-slate-300">
                        Pune, Maharashtra, India
                      </p>
                    </div>
                  </div>

                </div>

                {/* =========================
                    SOCIAL LINKS
                ========================== */}

                <div className="mt-8 border-t border-white/10 pt-7">

                  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                    Connect
                  </p>

                  <div className="flex gap-3">

                    {/* GitHub */}
                    <a
                      href="https://github.com/vishaljadhav15"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub"
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/20 hover:text-cyan-400"
                    >
                      <FiGithub className="text-lg" />
                    </a>

                    {/* LinkedIn */}
                    <a
                      href="https://linkedin.com/in/vishal-jadhav-11vrj"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/20 hover:text-cyan-400"
                    >
                      <FiLinkedin className="text-lg" />
                    </a>

                    {/* Email */}
                    <a
                      href="mailto:vishaljadhav.vrj@gmail.com"
                      aria-label="Email"
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/20 hover:text-cyan-400"
                    >
                      <FiMail className="text-lg" />
                    </a>

                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* =========================
              AVAILABILITY
          ========================== */}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-8 flex justify-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/10 bg-emerald-400/[0.04] px-4 py-2 text-xs text-slate-500">

              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>

              Open to React.js & Frontend Development Opportunities
            </div>
          </motion.div>

        </div>
      </section>

      {/* =========================
          FOOTER
      ========================== */}

      <footer className="border-t border-white/10 bg-slate-950 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row lg:px-8">

          {/* Brand */}
          <div>
            <p className="font-semibold text-white">
              Vishal Jadhav<span className="text-cyan-400">.</span>
            </p>

            <p className="mt-1 text-xs text-slate-600">
              React.js Developer
            </p>
          </div>

          {/* Copyright */}
          <p className="text-xs text-slate-600">
            © {currentYear} Vishal Jadhav. All rights reserved.
          </p>

          {/* Footer Social Links */}
          <div className="flex items-center gap-4">

            {/* GitHub */}
            <a
              href="https://github.com/vishaljadhav15"
              target="_blank"
              rel="noreferrer"
              className="text-slate-600 transition-colors hover:text-cyan-400"
              aria-label="GitHub"
            >
              <FiGithub />
            </a>

            {/* LinkedIn */}
            <a
              href="https://linkedin.com/in/vishal-jadhav-11vrj"
              target="_blank"
              rel="noreferrer"
              className="text-slate-600 transition-colors hover:text-cyan-400"
              aria-label="LinkedIn"
            >
              <FiLinkedin />
            </a>

            {/* Email */}
            <a
              href="mailto:vishaljadhav.vrj@gmail.com"
              className="text-slate-600 transition-colors hover:text-cyan-400"
              aria-label="Email"
            >
              <FiMail />
            </a>

          </div>
        </div>
      </footer>
    </>
  );
};

export default Contact;