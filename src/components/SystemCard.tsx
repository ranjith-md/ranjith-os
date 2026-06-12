import { profile } from "@/data/portfolio";

export default function SystemCard() {
  return (
    <div className="w-full max-w-sm bg-white/5 backdrop-blur-lg border border-gray-800 rounded-3xl p-6">
      <h3 className="text-lg font-semibold mb-4">
        SYSTEM STATUS
      </h3>

      <div className="space-y-3 text-gray-300">
        <div className="flex justify-between">
          <span>Education</span>
          <span className="text-green-400">ONLINE</span>
        </div>

        <div className="flex justify-between">
          <span>Projects</span>
          <span className="text-green-400">ACTIVE</span>
        </div>

        <div className="flex justify-between">
          <span>Internship</span>
          <span className="text-green-400">COMPLETE</span>
        </div>

        <div className="flex justify-between">
          <span>Learning</span>
          <span className="text-green-400">ONGOING</span>
        </div>
      </div>

      <hr className="my-5 border-gray-800" />

      <p className="text-sm text-gray-400">
        Current Focus
      </p>

      <div className="flex flex-wrap gap-2 mt-3">
        <span className="px-3 py-1 bg-blue-500/20 rounded-full text-sm">
          Software
        </span>

        <span className="px-3 py-1 bg-blue-500/20 rounded-full text-sm">
          AI
        </span>

        <span className="px-3 py-1 bg-blue-500/20 rounded-full text-sm">
          Cloud
        </span>

        <span className="px-3 py-1 bg-blue-500/20 rounded-full text-sm">
          Flutter
        </span>
      </div>
    </div>
  );
}