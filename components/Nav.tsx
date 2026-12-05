export default function Nav() {
  const links = ["projects", "skills", "experience", "contact"];
  return (
    <nav className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-[#0a0a0f]/70 border-b border-[#1f1f2e]">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <a href="#" className="mono text-cyan-400 font-semibold">~/priyranjan</a>
        <div className="hidden sm:flex gap-6 text-sm text-[#8b8b9e]">
          {links.map((l) => (
            <a key={l} href={`#${l}`} className="hover:text-cyan-400 transition">
              {l}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}