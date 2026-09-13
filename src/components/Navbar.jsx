import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <nav
      className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl"
      aria-label="Main navigation"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">

        {/* =========================
            LOGO
        ========================== */}

        <a
          href="#home"
          onClick={handleNavClick}
          className="text-xl font-bold tracking-tight text-white transition-colors hover:text-cyan-400"
          aria-label="Vishal Jadhav - Home"
        >
          Vishal<span className="text-cyan-400">.</span>
        </a>

        {/* =========================
            DESKTOP NAVIGATION
        ========================== */}

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-sm font-medium text-slate-300 transition-colors duration-300 hover:text-cyan-400"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* =========================
            CONTACT CTA
        ========================== */}

        <a
          href="#contact"
          className="hidden rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2 text-sm font-medium text-cyan-300 transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-400/20 hover:text-cyan-200 md:block"
        >
          Let's Talk
        </a>

        {/* =========================
            MOBILE MENU BUTTON
        ========================== */}

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-xl text-white transition-colors hover:border-cyan-400/30 hover:text-cyan-400 md:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* =========================
          MOBILE NAVIGATION
      ========================== */}

      {isOpen && (
        <div className="border-t border-white/10 bg-slate-950 px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={handleNavClick}
                className="text-sm font-medium text-slate-300 transition-colors hover:text-cyan-400"
              >
                {link.name}
              </a>
            ))}

            {/* Mobile CTA */}
            <a
              href="#contact"
              onClick={handleNavClick}
              className="mt-1 rounded-lg bg-cyan-400 px-5 py-2.5 text-center text-sm font-semibold text-slate-950 transition-all duration-300 hover:bg-cyan-300"
            >
              Let's Talk
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;