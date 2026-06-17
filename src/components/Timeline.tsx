import Reveal from "./Reveal";
export default function Timeline() {
  return (
    <Reveal>
    <section className="py-24">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white/5 border border-gray-800 rounded-3xl p-8">
          <p className="text-green-400 mb-6">{">"} boot.log</p>

          <div className="space-y-4 text-lg">
            <p>2024 | Diploma in Computer Science</p>
            <p>2025 | B.E Computer Science</p>
            <p>2026 | Internship Experience</p>

            <p className="text-blue-400 font-semibold">
              NEXT | Cloud & DevOps Engineer
            </p>
          </div>
        </div>
      </div>
    </section>
    </Reveal>
  );
}