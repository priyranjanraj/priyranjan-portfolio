import EmbeddingBackground from "./EmbeddingBackground";

const metrics = [
  { label: "Models Deployed", value: "6+" },
  { label: "Avg Inference", value: "45ms" },
  { label: "Runs Tracked", value: "15+" },
  { label: "Projects Shipped", value: "5" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-14">
      <EmbeddingBackground />
      <div className="relative max-w-5xl mx-auto px-6 w-full">
        <div className="mono text-cyan-400 text-sm mb-4">
          <span className="text-[#8b8b9e]">$</span> whoami
        </div>
        <h1 className="text-5xl sm:text-7xl font-bold tracking-tight leading-none text-white">
          Priyranjan Raj
        </h1>
        <p className="mt-4 text-lg sm:text-xl text-[#8b8b9e] max-w-2xl">
          Building production-grade AI systems — from data ingestion & training to deployment & monitoring.
          <span className="text-cyan-400"> MLOps · Data Engineering · GenAI · Edge AI</span>
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="px-5 py-2.5 rounded-lg bg-cyan-400 text-black font-semibold hover:bg-cyan-300 transition glow">
            View Projects
          </a>
          <a href="https://github.com/priyranjanraj" target="_blank" rel="noreferrer" className="px-5 py-2.5 rounded-lg border border-[#1f1f2e] hover:border-cyan-400/50 transition mono text-sm text-white">
            github →
          </a>
          <a href="mailto:priyranjanraj108@gmail.com" className="px-5 py-2.5 rounded-lg border border-[#1f1f2e] hover:border-cyan-400/50 transition mono text-sm text-white">
            email →
          </a>
        </div>

        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {metrics.map((m) => (
            <div key={m.label} className="card p-4">
              <div className="mono text-2xl font-bold text-cyan-400">{m.value}</div>
              <div className="text-xs text-[#8b8b9e] mt-1">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}