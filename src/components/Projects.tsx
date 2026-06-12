import SectionTitle from "./SectionTitle";

const projects = [
  {
    title: "Portfolio Website",
    description:
      "Personal portfolio built using Next.js, Tailwind CSS and Framer Motion.",
    tech: "Next.js • Tailwind • TypeScript",
  },
  {
    title: "Database Management Project",
    description:
      "Designed and managed relational database systems with SQL.",
    tech: "MySQL • SQL",
  },
  {
    title: "Linux Administration Lab",
    description:
      "Worked with Linux commands, user management and system configuration.",
    tech: "Linux • Shell",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          label="PROJECTS"
          title="Things I've Built & Explored"
        />

        <div className="grid lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white/5 border border-gray-800 rounded-3xl p-6 hover:border-blue-500 transition-all"
            >
              <h3 className="text-xl font-semibold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-6">
                {project.description}
              </p>

              <span className="text-blue-400 text-sm">
                {project.tech}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}