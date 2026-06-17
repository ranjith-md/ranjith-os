import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";

export default function Education() {
  return (
    <Reveal>
      <section id="education" className="py-28">
        <div className="max-w-5xl mx-auto">
          <SectionTitle
            label="EDUCATION"
            title="Academic Background"
          />

          <div className="space-y-6">
            <div className="bg-white/5 border border-gray-800 rounded-3xl p-8 hover:border-blue-500 transition-all">
              <div className="flex flex-col md:flex-row md:justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold">
                    B.E. Computer Science Engineering
                  </h3>

                  <p className="text-blue-400 mt-2">
                    Sri Sairam Engineering College
                  </p>
                </div>

                <div className="text-gray-400">
                  2025 - 2028
                </div>
              </div>

              <p className="text-gray-400 mt-4">
                Currently pursuing B.E. Computer Science Engineering through Lateral Entry.
              </p>
            </div>

            <div className="bg-white/5 border border-gray-800 rounded-3xl p-8 hover:border-blue-500 transition-all">
              <div className="flex flex-col md:flex-row md:justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold">
                    Diploma in Computer Science
                  </h3>

                  <p className="text-blue-400 mt-2">
                    Sri Sairam Polytechnic College
                  </p>
                </div>

                <div className="text-gray-400">
                  2022 - 2025
                </div>
              </div>

              <div className="mt-4">
                <span className="px-3 py-1 bg-green-500/20 rounded-full text-sm">
                  86%
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}