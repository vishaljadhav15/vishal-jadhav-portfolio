import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiExternalLink,
  FiGithub,
  FiLayers,
  FiShoppingCart,
  FiMessageSquare,
  FiGlobe,
  FiCheckCircle,
  FiFileText,
  FiBarChart2,
} from "react-icons/fi";

// ============================================================
// ADMIN ANALYTICS DASHBOARD SCREENSHOTS
// ============================================================

import adminDashboard from "../assets/admin-dashboard.png";
import adminUsers from "../assets/admin-users.png";
import adminAnalytics from "../assets/admin-analytics.png";
import adminSettings from "../assets/admin-settings.png";

// ============================================================
// JOBTRACKR SCREENSHOTS
// ============================================================

import jobTrackrDashboard from "../assets/1.png";
import jobTrackrJobs from "../assets/2.png";
import jobTrackrApplications from "../assets/3.png";
import jobTrackrResumes from "../assets/4.png";
import jobTrackrProfile from "../assets/5.png";

// ============================================================
// RESUMEFORGE AI SCREENSHOT
// ============================================================

import resumeForgePreview from "../assets/ResumeForge AI.png";

// ============================================================
// OTHER PROJECTS
// ============================================================

const projects = [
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

// ============================================================
// ADMIN ANALYTICS DASHBOARD
// MAIN FEATURED PROJECT
// ============================================================

const adminDashboardProject = {
  title: "Admin Analytics Dashboard",
  category: "React Admin Dashboard",
  description:
    "A responsive admin analytics dashboard built to monitor business performance, manage users and visualize key metrics through interactive charts and reusable React components.",
  icon: <FiBarChart2 />,
  technologies: [
    "React.js",
    "Vite",
    "JavaScript",
    "Tailwind CSS",
    "React Router",
    "Axios",
    "Recharts",
    "Context API",
    "LocalStorage",
  ],
  features: [
    "Dashboard KPI cards",
    "Interactive analytics charts",
    "User management CRUD",
    "Search and filtering",
    "Sorting and pagination",
    "Dark and light mode",
    "REST API integration",
    "Responsive design",
  ],
  liveUrl: "https://adminanalytics-dashboard.netlify.app/",
  githubUrl:
    "https://github.com/vishaljadhav15/admin-analytics-dashboard",
};

// ============================================================
// ADMIN ANALYTICS DASHBOARD SCREEN DATA
// ============================================================

const adminDashboardScreens = [
  {
    image: adminDashboard,
    title: "Dashboard",
    description:
      "Monitor revenue, users, orders and overall business performance",
  },

  {
    image: adminUsers,
    title: "Users",
    description:
      "Manage users with search, filtering, sorting and pagination",
  },

  {
    image: adminAnalytics,
    title: "Analytics",
    description:
      "Visualize revenue, user growth and order distribution",
  },

  {
    image: adminSettings,
    title: "Settings",
    description:
      "Manage profile information, notifications and preferences",
  },
];

// ============================================================
// JOBTRACKR
// ============================================================

const jobTrackrProject = {
  title: "JobTrackr",
  category: "Full-Stack Web Application",
  description:
    "A career management platform that helps job seekers organize job opportunities, track applications, manage interviews, store resumes and maintain professional profile information in one place.",
  icon: <FiLayers />,
  technologies: [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
    "JWT Authentication",
    "Multer",
  ],
  features: [
    "Job opportunity tracking",
    "Application status management",
    "Interview and offer tracking",
    "Resume management",
    "Profile management",
    "Search and filtering",
  ],
  liveUrl:
    "https://job-trackr-vj.netlify.app/login",
  githubUrl:
    "https://github.com/vishaljadhav15/JobTrackr",
};

// ============================================================
// RESUMEFORGE AI
// ============================================================

const resumeForgeProject = {
  title: "ResumeForge AI",
  category: "Frontend Web Application",
  description:
    "An ATS-friendly resume builder designed to help users create professional resumes with live preview, real-time ATS scoring, auto-save, structured resume sections and print-optimized PDF generation.",
  icon: <FiFileText />,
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
  liveUrl:
    "https://vjresumeforgeai.netlify.app",
  githubUrl:
    "https://github.com/vishaljadhav15/ResumeForge-AI",
};

// ============================================================
// JOBTRACKR SCREENSHOTS
// ============================================================

const jobTrackrScreens = [
  {
    image: jobTrackrDashboard,
    title: "Dashboard",
    description:
      "Overview of job-search progress and application pipeline",
  },

  {
    image: jobTrackrJobs,
    title: "Jobs",
    description:
      "Manage and filter job opportunities",
  },

  {
    image: jobTrackrApplications,
    title: "Applications",
    description:
      "Track application status and progress",
  },

  {
    image: jobTrackrResumes,
    title: "Resumes",
    description:
      "Store and manage multiple resumes",
  },

  {
    image: jobTrackrProfile,
    title: "Profile",
    description:
      "Manage personal and professional information",
  },
];

// ============================================================
// PROJECT LINKS
// ============================================================

const ProjectLinks = ({
  liveUrl,
  githubUrl,
}) => {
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

// ============================================================
// PROJECT INFORMATION
// ============================================================

const ProjectInfo = ({ project }) => (
  <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">

    <div className="flex items-center gap-3">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-xl text-cyan-400">
        {project.icon}
      </div>

      <span className="text-sm font-medium text-cyan-400">
        {project.category}
      </span>
    </div>

    <h3 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">
      {project.title}
    </h3>

    <p className="mt-5 text-base leading-7 text-slate-400">
      {project.description}
    </p>

    {/* Features */}
    <div className="mt-7">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Key Features
      </p>

      <div className="grid gap-2 sm:grid-cols-2">
        {project.features.map((feature) => (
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

    {/* Tech Stack */}
    <div className="mt-7">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
        Tech Stack
      </p>

      <div className="flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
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
        liveUrl={project.liveUrl}
        githubUrl={project.githubUrl}
      />
    </div>
  </div>
);

// ============================================================
// FEATURED PROJECT SHELL
// ============================================================

const FeaturedShell = ({ children }) => (
  <motion.div
    initial={{
      opacity: 0,
      y: 30,
    }}
    whileInView={{
      opacity: 1,
      y: 0,
    }}
    viewport={{
      once: true,
    }}
    transition={{
      duration: 0.7,
    }}
    className="group relative mb-8 overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/[0.06] via-white/[0.02] to-transparent shadow-2xl shadow-cyan-500/[0.03]"
  >
    <div className="absolute right-6 top-6 z-30">
      <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-300 backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />

        Featured Project
      </span>
    </div>

    {children}
  </motion.div>
);

// ============================================================
// ADMIN ANALYTICS DASHBOARD PREVIEW
// ============================================================

const AdminDashboardPreview = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex(
      (current) =>
        (current + 1) %
        adminDashboardScreens.length
    );
  };

  const previousSlide = () => {
    setActiveIndex(
      (current) =>
        (current -
          1 +
          adminDashboardScreens.length) %
        adminDashboardScreens.length
    );
  };

  useEffect(() => {
    const timer = setInterval(
      nextSlide,
      5000
    );

    return () => clearInterval(timer);
  }, []);

  const activeScreen =
    adminDashboardScreens[activeIndex];

  return (
    <div className="relative min-h-[420px] overflow-hidden bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-transparent p-5 sm:p-8 lg:p-10">

      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-3xl" />

      {/* Grid Background */}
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

      <div className="relative z-10 mx-auto max-w-2xl">

        {/* Preview Header */}
        <div className="mb-3 flex items-center justify-between px-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Project Preview
          </p>

          <span className="text-xs text-slate-500">
            {activeIndex + 1} /{" "}
            {adminDashboardScreens.length}
          </span>
        </div>

        {/* Main Screenshot */}
        <motion.div
          key={activeScreen.title}
          initial={{
            opacity: 0.4,
            x: 12,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.35,
          }}
          className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl shadow-cyan-500/10"
        >
          <img
            src={activeScreen.image}
            alt={`Admin Analytics Dashboard ${activeScreen.title} screen`}
            className="h-auto w-full object-cover"
          />
        </motion.div>

        {/* Previous Button */}
        <button
          type="button"
          onClick={previousSlide}
          aria-label="Previous Admin Dashboard screenshot"
          className="absolute left-0 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-slate-950/90 text-white shadow-xl transition hover:border-cyan-400/40 hover:text-cyan-400"
        >
          <FiArrowLeft />
        </button>

        {/* Next Button */}
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next Admin Dashboard screenshot"
          className="absolute right-0 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-slate-950/90 text-white shadow-xl transition hover:border-cyan-400/40 hover:text-cyan-400"
        >
          <FiArrowRight />
        </button>

        {/* Thumbnails */}
        <div className="mt-4 grid grid-cols-4 gap-2">
          {adminDashboardScreens.map(
            (screen, index) => (
              <button
                key={screen.title}
                type="button"
                onClick={() =>
                  setActiveIndex(index)
                }
                aria-label={`Show ${screen.title} screenshot`}
                className={`overflow-hidden rounded-lg border transition ${
                  activeIndex === index
                    ? "border-cyan-400 shadow-lg shadow-cyan-500/10"
                    : "border-white/10 opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={screen.image}
                  alt=""
                  className="aspect-video w-full object-cover"
                />
              </button>
            )
          )}
        </div>

        {/* Active Screen Information */}
        <div className="mt-3 text-center">
          <p className="text-sm font-semibold text-white">
            {activeScreen.title}
          </p>

          <p className="mt-1 text-xs text-slate-500">
            {activeScreen.description}
          </p>
        </div>

      </div>
    </div>
  );
};

// ============================================================
// JOBTRACKR PREVIEW
// ============================================================

const JobTrackrPreview = () => {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const nextSlide = () => {
    setActiveIndex(
      (current) =>
        (current + 1) %
        jobTrackrScreens.length
    );
  };

  const previousSlide = () => {
    setActiveIndex(
      (current) =>
        (current -
          1 +
          jobTrackrScreens.length) %
        jobTrackrScreens.length
    );
  };

  useEffect(() => {
    const timer = setInterval(
      nextSlide,
      5000
    );

    return () => clearInterval(timer);
  }, []);

  const activeScreen =
    jobTrackrScreens[activeIndex];

  return (
    <div className="relative min-h-[420px] overflow-hidden bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-transparent p-5 sm:p-8 lg:p-10">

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

      <div className="relative z-10 mx-auto max-w-2xl">

        {/* Header */}
        <div className="mb-3 flex items-center justify-between px-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Project Preview
          </p>

          <span className="text-xs text-slate-500">
            {activeIndex + 1} /{" "}
            {jobTrackrScreens.length}
          </span>
        </div>

        {/* Screenshot */}
        <motion.div
          key={activeScreen.title}
          initial={{
            opacity: 0.4,
            x: 12,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.35,
          }}
          className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl shadow-cyan-500/10"
        >
          <img
            src={activeScreen.image}
            alt={`JobTrackr ${activeScreen.title} screen`}
            className="h-auto w-full object-cover"
          />
        </motion.div>

        {/* Previous */}
        <button
          type="button"
          onClick={previousSlide}
          aria-label="Previous JobTrackr screenshot"
          className="absolute left-0 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-slate-950/90 text-white shadow-xl transition hover:border-cyan-400/40 hover:text-cyan-400"
        >
          <FiArrowLeft />
        </button>

        {/* Next */}
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next JobTrackr screenshot"
          className="absolute right-0 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-slate-950/90 text-white shadow-xl transition hover:border-cyan-400/40 hover:text-cyan-400"
        >
          <FiArrowRight />
        </button>

        {/* Thumbnails */}
        <div className="mt-4 grid grid-cols-5 gap-2">
          {jobTrackrScreens.map(
            (screen, index) => (
              <button
                key={screen.title}
                type="button"
                onClick={() =>
                  setActiveIndex(index)
                }
                aria-label={`Show ${screen.title} screenshot`}
                className={`overflow-hidden rounded-lg border transition ${
                  activeIndex === index
                    ? "border-cyan-400 shadow-lg shadow-cyan-500/10"
                    : "border-white/10 opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={screen.image}
                  alt=""
                  className="aspect-video w-full object-cover"
                />
              </button>
            )
          )}
        </div>

        {/* Info */}
        <div className="mt-3 text-center">
          <p className="text-sm font-semibold text-white">
            {activeScreen.title}
          </p>

          <p className="mt-1 text-xs text-slate-500">
            {activeScreen.description}
          </p>
        </div>

      </div>
    </div>
  );
};

// ============================================================
// RESUMEFORGE AI PREVIEW
// ============================================================

const ResumeForgePreview = () => (
  <div className="relative min-h-[420px] overflow-hidden bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-transparent p-5 sm:p-8 lg:p-10">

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

    <motion.div
      whileHover={{
        y: -5,
        scale: 1.01,
      }}
      transition={{
        duration: 0.3,
      }}
      className="relative z-10 mx-auto mt-5 max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl shadow-cyan-500/10"
    >
      <img
        src={resumeForgePreview}
        alt="ResumeForge AI application interface"
        className="h-auto w-full object-cover"
      />
    </motion.div>
  </div>
);

// ============================================================
// PROJECTS SECTION
// ============================================================

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative scroll-mt-24 overflow-hidden bg-slate-950 px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl lg:px-8">

        {/* ====================================================
            SECTION HEADING
        ==================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
          }}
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

        {/* ====================================================
            01 — ADMIN ANALYTICS DASHBOARD
            MAIN PROJECT
        ==================================================== */}

        <FeaturedShell>
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">

            <AdminDashboardPreview />

            <ProjectInfo
              project={adminDashboardProject}
            />

          </div>
        </FeaturedShell>

        {/* ====================================================
            02 — JOBTRACKR
        ==================================================== */}

        <FeaturedShell>
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">

            <JobTrackrPreview />

            <ProjectInfo
              project={jobTrackrProject}
            />

          </div>
        </FeaturedShell>

        {/* ====================================================
            03 — RESUMEFORGE AI
        ==================================================== */}

        <FeaturedShell>
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">

            <ResumeForgePreview />

            <ProjectInfo
              project={resumeForgeProject}
            />

          </div>
        </FeaturedShell>

        {/* ====================================================
            OTHER PROJECTS
        ==================================================== */}

        <div className="grid gap-6 md:grid-cols-2">

          {projects.map(
            (project, index) => (
              <motion.article
                key={project.title}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/20 hover:bg-white/[0.05] sm:p-7"
              >

                {/* Icon */}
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

                  {project.features
                    .slice(0, 3)
                    .map((feature) => (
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

                  {project.technologies.map(
                    (tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-slate-900/70 px-3 py-1.5 text-xs text-slate-500"
                      >
                        {tech}
                      </span>
                    )
                  )}

                </div>

                {/* Links */}
                <div className="mt-7 border-t border-white/10 pt-5">

                  <ProjectLinks
                    liveUrl={project.liveUrl}
                    githubUrl={project.githubUrl}
                  />

                </div>

              </motion.article>
            )
          )}

        </div>

        {/* ====================================================
            BOTTOM STATEMENT
        ==================================================== */}

        <motion.div
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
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