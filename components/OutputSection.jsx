export default function OutputSection({ loading, modelResults, models, selectedModel, setSelectedModel }) {
  // Find selected model result
  const selectedResult = modelResults.find(m => m.model_name === selectedModel);

  return (
    <section className="bg-slate-800/70 backdrop-blur border border-white/10 rounded-xl p-6">
      <div className="relative bg-slate-900 rounded-lg p-4 h-[400px] flex flex-col border border-indigo-500 shadow-lg">
        {loading && (
          <div className="flex flex-col items-center justify-center gap-4 absolute inset-0 bg-slate-900/80 z-10">
            <div className="w-48 h-1 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 animate-pulse"></div>
            </div>
            <span className="text-slate-400">Generating model...</span>
          </div>
        )}
        <div className="mb-4">
          <label htmlFor="model" className="text-white">Select Model Type</label>
          <select
            id="model"
            className="w-full p-3 bg-slate-700 border border-white/10 rounded-lg text-white"
            value={selectedModel}
            onChange={e => setSelectedModel(e.target.value)}
          >
            <option value="" disabled>Choose a model</option>
            {modelResults.map(m => (
              <option key={m.model_name} value={m.model_name}>
                {m.model_name} ({m.metric_value})
              </option>
            ))}
          </select>
        </div>
        {selectedResult ? (
          <div className="flex-1 overflow-y-auto">
            <div className="mb-2 text-indigo-300 font-semibold">Metric: {selectedResult.metric_value}</div>
            <pre className="text-green-400 bg-gradient-to-br from-slate-900 to-slate-800 p-2 rounded mb-2">
              {selectedResult.code_snippets}
            </pre>
            {selectedResult.image && (
              <img src={selectedResult.image} alt="Model Plot" className="max-h-40 rounded border border-indigo-500" />
            )}
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-400">No model selected or no results yet.</div>
        )}
      </div>
    </section>
  );
}
