import SectionTitle from "./SectionTitle";
import { profile } from "@/data/portfolio";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <Reveal>
    <section id="contact" className="py-28">
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          label="CONTACT"
          title="Let's Connect"
        />

        <div className="bg-white/5 border border-gray-800 rounded-3xl p-10">
          <p className="text-gray-300 text-lg mb-8">
            I am always open to discussing technology,
            software engineering opportunities, internships,
            collaborations, and innovative projects.
          </p>

          <div className="grid md:grid-cols-3 gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="bg-blue-500/10 border border-blue-500/30 rounded-2xl p-5 hover:bg-blue-500/20 transition-all"
            >
              <h3 className="font-semibold mb-2">
                Email
              </h3>

              <p className="text-gray-400 text-sm break-all">
                {profile.email}
              </p>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/5 border border-gray-800 rounded-2xl p-5 hover:border-blue-500 transition-all"
            >
              <h3 className="font-semibold mb-2">
                LinkedIn
              </h3>

              <p className="text-gray-400 text-sm">
                Connect with me
              </p>
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              className="bg-white/5 border border-gray-800 rounded-2xl p-5 hover:border-blue-500 transition-all"
            >
              <h3 className="font-semibold mb-2">
                Resume
              </h3>

              <p className="text-gray-400 text-sm">
                Download PDF
              </p>
            </a>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-800">
            <p className="text-gray-500 text-sm">
              Chennai, India
            </p>
          </div>
        </div>
      </div>
    </section>
    </Reveal>
  );
}