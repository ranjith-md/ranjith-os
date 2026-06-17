import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import { projects } from "@/data/portfolio";

export default function Projects() {
  const featuredProjects = projects.filter(
    (project) => project.featured
  );

  const otherProjects = projects.filter(
    (project) => !project.featured
  );

  return (
    <Reveal>
      <section id="projects" className="py-28">
        <div className="max-w-7xl mx-auto">
          <SectionTitle
            label="PROJECTS"
            title="Featured Work & Technical Projects"
          />

          {/* Featured Projects */}
          <div className="mb-16">
            <h3 className="text-sm tracking-[0.3em] text-blue-400 mb-6">
              SIGNATURE PROJECTS
            </h3>

            <div className="grid lg:grid-cols-2 gap-8">
              {featuredProjects.map((project, index) => (
                <div
                  key={project.title}
                  className="relative bg-white/5 backdrop-blur-xl border border-blue-500/30 rounded-3xl p-8 min-h-[320px] hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-blue-500/5 rounded-3xl blur-3xl" />
                  <div className="relative z-10">
                  <div className="absolute top-5 right-5 text-blue-400 text-lg font-bold">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <span className="text-blue-400 text-sm">
                    {project.category}
                  </span>

                  <h3 className="text-3xl font-bold mt-3 mb-4">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-blue-500/20 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 text-green-400 text-sm">
                    ★ Signature Project
                  </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Other Projects */}
          <div>
            <h3 className="text-sm tracking-[0.3em] text-gray-400 mb-6">
              ADDITIONAL PROJECTS
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              {otherProjects.map((project) => (
                <div
                  key={project.title}
                  className="bg-white/5 border border-gray-800 rounded-3xl p-6 hover:border-blue-500 hover:-translate-y-1 transition-all duration-300"
                >
                  <span className="text-blue-400 text-sm">
                    {project.category}
                  </span>

                  <h3 className="text-xl font-semibold mt-3 mb-4">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 mb-5">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-blue-500/20 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}