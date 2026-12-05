const groups = [
  { title: "AI / ML", items: ["PyTorch", "TensorFlow", "scikit-learn", "Whisper", "RL (DDQN, PPO)", "NLP"] },
  { title: "MLOps & Infra", items: ["MLflow", "Docker", "GitHub Actions", "FastAPI", "Model Registry", "Model Serving"] },
  { title: "GenAI & Vector DB", items: ["LangChain", "FAISS", "RAG", "OpenAI API", "Embeddings", "ChromaDB"] },
  { title: "Backend", items: ["Python", "Node.js", "Django", "Redis", "Celery", "SQL"] },
  { title: "Cloud & IoT", items: ["GCP Cloud Run", "ESP32", "MQTT", "Streamlit", "Pandas", "NumPy"] },
];

export default function Skills() {
  return (
    <section id="skills" className="max-w-5xl mx-auto px-6 py-24">
      <div className="mono text-cyan-400 text-sm mb-2">$ cat stack.json</div>
      <h2 className="text-3xl font-bold mb-10 text-white">Technical Stack</h2>
      <div className="grid sm:grid-cols-2 gap-5">
        {groups.map((g) => (
          <div key={g.title} className="card p-5">
            <h3 className="mono text-sm text-purple-400 mb-3">{g.title}</h3>
            <div className="flex flex-wrap gap-2">
              {g.items.map((i) => (
                <span key={i} className="badge">{i}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}