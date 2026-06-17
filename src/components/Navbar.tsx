export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-black/50 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
        <h1 className="text-xl font-bold tracking-widest">
          RANJITH OS
        </h1>

        <div className="hidden md:flex gap-8 text-gray-400">
          <a
            href="#about"
            className="hover:text-blue-400 transition-all duration-300"
          >
            About
          </a>

          <a
            href="#experience"
            className="hover:text-blue-400 transition-all duration-300"
          >
            Experience
          </a>

          <a
            href="#skills"
            className="hover:text-blue-400 transition-all duration-300"
          >
            Skills
          </a>

          <a
            href="#projects"
            className="hover:text-blue-400 transition-all duration-300"
          >
            Projects
          </a>

          <a
            href="#education"
            className="hover:text-blue-400 transition-all duration-300"
          >
            Education
          </a>

          <a
            href="#contact"
            className="hover:text-blue-400 transition-all duration-300"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}