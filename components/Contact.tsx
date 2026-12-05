export default function Contact() {
  return (
    <section id="contact" className="max-w-5xl mx-auto px-6 py-24 text-center">
      <div className="mono text-cyan-400 text-sm mb-2">$ ping me</div>
      <h2 className="text-3xl font-bold mb-4 text-white">Let's build something</h2>
      <p className="text-[#8b8b9e] mb-8 max-w-md mx-auto">
        Open to AI/ML engineering, MLOps, and backend AI systems roles.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <a href="mailto:priyranjanraj108@gmail.com" className="px-5 py-2.5 rounded-lg bg-cyan-400 text-black font-semibold hover:bg-cyan-300 transition glow">
          email me
        </a>
        <a href="https://linkedin.com/in/priyranjanraj" target="_blank" rel="noreferrer" className="px-5 py-2.5 rounded-lg border border-[#1f1f2e] hover:border-cyan-400/50 transition mono text-sm text-white">linkedin →</a>
        <a href="https://github.com/priyranjanraj" target="_blank" rel="noreferrer" className="px-5 py-2.5 rounded-lg border border-[#1f1f2e] hover:border-cyan-400/50 transition mono text-sm text-white">github →</a>
      </div>
      <p className="mono text-xs text-[#8b8b9e] mt-16">© 2026 Priyranjan Raj · built with Next.js</p>
    </section>
  );
}