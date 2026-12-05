const exp = [
  {
    role: "Applied AI Engineer Intern",
    org: "GudSky Research Foundation · Remote",
    period: "Jun 2025 – Jan 2026",
    points: [
      "Agriculture AI: supervised ML pipeline for soil moisture & crop health prediction; logged 10+ reproducible training runs.",
      "Indian Railways rerouting engine using DDQN + PPO with graph backtracking — cut simulated rerouting decision time.",
      "Pan-India satellite land suitability analysis; CV + geospatial features → region-specific remediation flags.",
    ],
  },
  {
    role: "Cybersecurity Intern",
    org: "Cisco · Remote",
    period: "Jun – Sep 2024",
    points: [
      "Analyzed network attack vectors via MITRE ATT&CK; studied secure-by-design patterns for hardening REST/ML endpoints.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="max-w-5xl mx-auto px-6 py-24">
      <div className="mono text-cyan-400 text-sm mb-2">$ cat experience.log</div>
      <h2 className="text-3xl font-bold mb-10 text-white">Experience</h2>
      <div className="space-y-5">
        {exp.map((e) => (
          <div key={e.role} className="card p-6">
            <div className="flex flex-wrap justify-between gap-2">
              <h3 className="font-semibold text-white">{e.role}</h3>
              <span className="mono text-xs text-[#8b8b9e]">{e.period}</span>
            </div>
            <div className="text-sm text-purple-400 mono mt-1">{e.org}</div>
            <ul className="mt-3 space-y-1.5 text-sm text-[#8b8b9e] list-disc list-inside">
              {e.points.map((p, i) => <li key={i}>{p}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}