export default function Navbar() {
  return (
    <nav className="max-w-6xl mx-auto flex justify-between items-center">
      <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-cyan-400 bg-clip-text text-transparent">Model Forge</h1>
      <ul className="flex gap-8 text-slate-400">
        <li><a href="#" className="text-white border-b-2 border-indigo-500">Home</a></li>
        <li><a href="#">Documentation</a></li>
        <li><a href="#">About</a></li>
      </ul>
    </nav>
  );
}
