export default function Footer() {
  return (
    <footer className="py-20 border-t border-gray-800 mt-20">
      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold tracking-widest">
              RANJITH OS
            </h2>

            <p className="text-gray-400 mt-4">
              Software Engineer
            </p>

            <p className="text-blue-400 mt-2">
              AI • Cloud • DevOps
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">
              Navigation
            </h3>

            <div className="space-y-2 text-gray-400">
              <a href="#about" className="block hover:text-white">
                About
              </a>

              <a href="#experience" className="block hover:text-white">
                Experience
              </a>

              <a href="#projects" className="block hover:text-white">
                Projects
              </a>

              <a href="#contact" className="block hover:text-white">
                Contact
              </a>
            </div>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-semibold mb-4">
              Connect
            </h3>

            <div className="space-y-2 text-gray-400">

              <a
                href="mailto:Ranjithb.inbox@gmail.com"
                className="block hover:text-white"
              >
                Email
              </a>

              <a
                href="https://linkedin.com/in/branjith"
                target="_blank"
                className="block hover:text-white"
              >
                LinkedIn
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                className="block hover:text-white"
              >
                Resume
              </a>

            </div>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500">
          © 2026 Ranjith B. All rights reserved.
        </div>

      </div>
    </footer>
  );
}