import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";
import { internships } from "@/data/portfolio";

export default function Experience() {
  return (
    <Reveal>
    <section id="experience" className="py-28">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          label="EXPERIENCE"
          title="Internships & Industry Exposure"
        />

        <div className="space-y-8">
          {internships.map((internship) => (
            <div
              key={internship.company}
              className="bg-white/5 border border-gray-800 rounded-3xl p-8 hover:border-blue-500 transition-all"
            >
              <div className="flex flex-col md:flex-row md:justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-semibold">
                    {internship.company}
                  </h3>

                  <p className="text-blue-400 mt-2">
                    {internship.role}
                  </p>
                </div>

                <div className="text-gray-400">
                  {internship.duration}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-medium mb-3">
                  Tools & Technologies
                </h4>

                <div className="flex flex-wrap gap-2">
                  {internship.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1 bg-blue-500/20 rounded-full text-sm"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-3">
                  Key Highlights
                </h4>

                <ul className="space-y-2 text-gray-300">
                  {internship.highlights.map((item) => (
                    <li key={item}>
                      ✓ {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </Reveal>
  );
}