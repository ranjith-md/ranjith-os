
import SectionTitle from "./SectionTitle";
import { skills } from "@/data/portfolio";
import Reveal from "./Reveal";

export default function Skills() {
  const categories = [
    {
      title: "Programming",
      items: skills.programming,
    },
    {
      title: "Frontend",
      items: skills.frontend,
    },
    {
      title: "Mobile Development",
      items: skills.mobile,
    },
    {
      title: "Systems & Tools",
      items: skills.systems,
    },
    {
      title: "Professional Skills",
      items: skills.professional,
    },
  ];

  return (
    <Reveal>
    <section id="skills" className="py-28">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          label="SKILLS"
          title="Technical & Professional Skills"
        />

        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((category) => (
            <div
              key={category.title}
              className="bg-white/5 border border-gray-800 rounded-3xl p-6 hover:border-blue-500 hover:-translate-y-1 transition-all duration-300"
            >
              <h3 className="text-xl font-semibold mb-4">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-blue-500/20 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </Reveal>
  );
}