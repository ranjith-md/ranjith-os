export default function Navbar() {
  return (
    <nav className="flex justify-between items-center py-6">
      <h1 className="text-xl font-bold tracking-widest">
        RANJITH OS
      </h1>

      <div className="hidden md:flex gap-8 text-gray-400">
        <a
          href="#about"
          className="hover:text-white transition-colors"
        >
          About
        </a>

        <a
          href="#projects"
          className="hover:text-white transition-colors"
        >
          Projects
        </a>

        <a
          href="#skills"
          className="hover:text-white transition-colors"
        >
          Skills
        </a>

        <a
          href="#contact"
          className="hover:text-white transition-colors"
        >
          Contact
        </a>
      </div>
    </nav>
  );
}