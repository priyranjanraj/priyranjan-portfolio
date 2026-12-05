const projects = [
  {
    title: "MLflow Experiment Tracker + Model Registry",
    desc: "End-to-end ML lifecycle — 15+ tracked runs, model versioning, FastAPI serving, Dockerized, deployed on GCP Cloud Run with retraining trigger.",
    tags: ["MLflow", "FastAPI", "Docker", "GCP"],
    metrics: ["15+ runs", "Cloud Run", "auto-retrain"],
    repo: "https://github.com/priyranjanraj",
  },
  {
    title: "RAG Chatbot with Vector Search",
    desc: "LangChain + FAISS RAG pipeline with sub-100ms retrieval, Redis caching, Celery async ingestion, FastAPI endpoints, fully Dockerized.",
    tags: ["LangChain", "FAISS", "Redis", "FastAPI"],
    metrics: ["<100ms retrieval", "RAG", "cached"],
    repo: "https://github.com/priyranjanraj",
  },
  {
    title: "SoilX — Edge AI + IoT Crop Monitoring",
    desc: "ESP32 + MQTT telemetry into a FastAPI inference backend; PyTorch crop-disease classifier served async; GitHub Actions CI/CD + Docker Compose.",
    tags: ["PyTorch", "ESP32", "MQTT", "CI/CD"],
    metrics: ["edge AI", "async inference", "CI/CD"],
    repo: "https://github.com/priyranjanraj",
  },
  {
    title: "Indian Railways Route Optimizer",
    desc: "Dijkstra + BFS shortest-path and multi-hop routing across a simulated rail graph, exposed via a clean Python REST API. Open source (MIT).",
    tags: ["Graph Algo", "REST API", "Python"],
    metrics: ["Dijkstra", "BFS", "MIT"],
    repo: "https://github.com/priyranjanraj",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="max-w-5xl mx-auto px-6 py-24">
      <div className="mono text-cyan-400 text-sm mb-2">$ ls projects/</div>
      <h2 className="text-3xl font-bold mb-10 text-white">Projects</h2>
      <div className="grid sm:grid-cols-2 gap-5">
        {projects.map((p) => (
          <div key={p.title} className="card p-6 flex flex-col">
            <h3 className="font-semibold text-lg leading-snug text-white">{p.title}</h3>
            <p className="text-sm text-[#8b8b9e] mt-2 flex-1">{p.desc}</p>
            <div className="flex flex-wrap gap-1.5 mt-4">
              {p.metrics.map((m) => (
                <span key={m} className="badge !text-cyan-400 !border-cyan-400/30">
                  {m}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {p.tags.map((t) => (
                <span key={t} className="badge">{t}</span>
              ))}
            </div>
            <div className="mt-5 flex gap-4 text-sm mono">
              <a href={p.repo} target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline">
                code →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}