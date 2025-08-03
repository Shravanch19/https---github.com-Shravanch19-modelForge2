export default function Footer() {
  return (
    <footer className="mt-auto bg-slate-800/70 backdrop-blur border-t border-white/10 p-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <p>Developed By: Shravan</p>
        <div className="flex gap-8">
          <a href="#" className="text-slate-400 hover:text-white">Privacy Policy</a>
          <a href="#" className="text-slate-400 hover:text-white">Terms of Service</a>
          <a href="#" className="text-slate-400 hover:text-white">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
