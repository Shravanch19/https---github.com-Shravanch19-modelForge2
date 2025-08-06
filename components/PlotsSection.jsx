export default function PlotsSection({ image, loading }) {
  return (
    <section className="col-span-2">
      <div className="bg-slate-800/70 backdrop-blur border border-white/10 rounded-xl p-6 transition">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-white text-lg">Model Performance Plot</h3>
          <div className="flex gap-2">
            <button className="text-slate-400 hover:text-white bg-none border-none p-2 rounded transition">📥</button>
            <button className="text-slate-400 hover:text-white bg-none border-none p-2 rounded transition">🔄</button>
          </div>
        </div>
        <div className="plot-content">
          <p className="text-slate-400">Plot will be generated after code generation</p>
          {!loading ? (
            <img src={image} alt="Model performance plot" />
          ) : null}
        </div>
      </div>
    </section>
  );
}
