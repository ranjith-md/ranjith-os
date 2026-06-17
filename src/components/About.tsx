import Reveal from "./Reveal";
export default function About() {
  return (
    <Reveal>
    <section
      id="about"
      className="py-28"
    >
      <div className="max-w-5xl mx-auto">
        <p className="text-blue-400 tracking-[0.3em] mb-4">
          ABOUT ME
        </p>

        <h2 className="text-4xl font-bold mb-8">
          Building Systems, Learning Continuously
        </h2>

        <div className="bg-white/5 border border-gray-800 rounded-3xl p-8">
          <p className="text-lg text-gray-300 leading-relaxed">
            I am a Computer Science Engineering student with a
            Diploma in Computer Science and currently pursuing
            B.E Computer Science through Lateral Entry.

            My interests include Linux administration,
            Cloud Computing, DevOps practices, Databases,
            Networking and Infrastructure Management.

            I enjoy understanding how systems work behind
            the scenes and continuously explore technologies
            that improve reliability, automation and scalability.
          </p>
        </div>
      </div>
    </section>
    </Reveal>
  );
}