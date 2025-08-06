"use client"
import { getVariables } from '@/utils/api';
import React, { useState } from 'react';

const SidebarForm = ({ onSubmit, error, loading }) => {
  const [fileName, setFileName] = useState('');
  const [variables, setVariables] = useState([]);
  const [selectedAlgo, setSelectedAlgo] = useState('');
  const [selectedVariable, setSelectedVariable] = useState('');

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);
    const vars = await getVariables(file);
    setVariables(vars || []);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!fileName || !selectedAlgo || !selectedVariable) {
      alert("Please complete all fields.");
      return;
    }

    // Pass values to parent handler
    onSubmit({ fileName, selectedAlgo, selectedVariable });
  };

  return (
    <aside className="bg-slate-800/50 backdrop-blur-lg border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-[0_0_40px_-10px_rgba(100,100,255,0.3)]">
      <form className="space-y-6" onSubmit={handleSubmit}>
        {/* File Upload */}
        <div className="group relative border border-white/10 rounded-xl bg-white/5 p-6 hover:border-cyan-500 transition duration-300">
          <label htmlFor="input-file" className="flex flex-col items-center justify-center text-center cursor-pointer">
            <div className="text-5xl">📁</div>
            <div className="mt-2 text-slate-200 text-sm font-medium tracking-wide">
              {fileName || "Click or Drop CSV File"}
            </div>
          </label>
          <input
            type="file"
            id="input-file"
            accept=".csv"
            hidden
            onChange={handleFileChange}
          />
          <div className="absolute inset-0 rounded-xl pointer-events-none ring-0 group-hover:ring-2 group-hover:ring-cyan-500 transition-all" />
        </div>

        {/* Algorithm Selection */}
        <div>
          <label htmlFor="dropdown_algo" className="text-slate-400 text-sm mb-1 block">Select Algorithm</label>
          <select
            id="dropdown_algo"
            value={selectedAlgo}
            onChange={(e) => setSelectedAlgo(e.target.value)}
            className="w-full p-3 bg-slate-800 border border-white/10 rounded-lg text-white shadow-inner outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          >
            <option value="" disabled>Choose Algorithm</option>
            <option value="Regression">Regression</option>
            <option value="Classification">Classification</option>
          </select>
        </div>

        {/* Variable Selection */}
        <div>
          <label htmlFor="variable" className="text-slate-400 text-sm mb-1 block">Select Target Feature</label>
          <select
            id="variable"
            value={selectedVariable}
            onChange={(e) => setSelectedVariable(e.target.value)}
            className={`w-full p-3 bg-slate-800 border border-white/10 rounded-lg text-white shadow-inner outline-none transition-all ${!variables.length ? "opacity-50 cursor-not-allowed" : "focus:ring-2 focus:ring-cyan-500"}`}
            disabled={!variables.length}
          >
            <option value="" disabled>Choose a variable</option>
            {variables.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full p-3 bg-gradient-to-r from-indigo-500 to-cyan-600 rounded-xl text-white font-semibold flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>Generate Model</span>
          <span>⚡</span>
        </button>

        {/* Error Message */}
        {error && (
          <div className="bg-red-600 text-white text-sm p-3 rounded-lg animate-fade-in shadow-md">
            {error}
          </div>
        )}
      </form>
    </aside>
  );
};

export default SidebarForm;
