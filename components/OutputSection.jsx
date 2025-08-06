"use client";
import { useState } from "react";

export default function OutputSection({
  loading,
  modelName = [],
  modelCodeSnippets = [],
  modelMetrics = [],
  OnModelChange
}) {
  const [selectedIndex, setSelectedIndex] = useState(-1);

  const handleChange = (e) => {
    const index = e.target.selectedIndex - 1;
    setSelectedIndex(index);
    OnModelChange(modelName[index]);
  };

  const hasSelection = selectedIndex >= 0;

  return (
    <section className="bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-[0_0_30px_-10px_rgba(99,102,241,0.4)]">
      <div className="relative bg-slate-900/80 rounded-xl p-6 h-[400px] flex flex-col border border-indigo-500/30 shadow-xl overflow-hidden">

        {/* Loading Overlay */}
        {loading && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-900/80 backdrop-blur-md rounded-xl">
            <div className="w-52 h-2 rounded-full bg-slate-800 overflow-hidden shadow-inner">
              <div className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 animate-pulse rounded-full"></div>
            </div>
            <p className="mt-4 text-sm text-slate-300 tracking-wider">
              Generating model...
            </p>
          </div>
        )}

        {/* Model Selector */}
        <div className="mb-4 z-0">
          <label htmlFor="model" className="block text-sm text-slate-300 mb-2">
            Select Model Type
          </label>
          <select
            id="model"
            className="w-full p-3 bg-slate-800 border border-white/10 rounded-lg text-white focus:ring-2 focus:ring-cyan-500 transition"
            onChange={handleChange}
            defaultValue=""
          >
            <option value="" disabled>
              Choose a model
            </option>
            {modelName.map((m, idx) => (
              <option key={idx} value={m}>
                {m} ({modelMetrics[idx] ?? "N/A"})
              </option>
            ))}
          </select>
        </div>

        {/* Output */}
        <div className="flex-1 overflow-y-auto pr-1">
          {hasSelection ? (
            <>
              <div className="text-sm text-cyan-300 font-medium mb-2">
                Accuracy/Metric:{" "}
                <span className="text-indigo-400">
                  {modelMetrics[selectedIndex] ?? "N/A"}
                </span>
              </div>

              <pre className="text-green-400 text-sm bg-gradient-to-br from-slate-900 to-slate-800 p-3 rounded-lg shadow-inner border border-slate-700 mb-4 overflow-auto whitespace-pre-wrap">
                {modelCodeSnippets[selectedIndex] ?? "// No code snippet available"}
              </pre>
            </>
          ) : (
            <div className="flex h-full items-center justify-center text-slate-400 text-sm tracking-wide">
              No model selected or no results yet.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
