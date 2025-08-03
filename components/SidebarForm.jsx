import handleCSVFile from "@/utils/handleCsv";
export default function SidebarForm({
    fileInputRef,
    fileName,
    algorithm,
    variable,
    variables,
    error,
    loading,
    onFileChange,
    onAlgorithmChange,
    onVariableChange,
    onSubmit,
}) {
    return (
        <aside className="bg-slate-800/70 backdrop-blur border border-white/10 rounded-xl p-6 h-fit">
            <form className="space-y-6" onSubmit={onSubmit}>
                {/* File Upload */}
                <div>
                    <label
                        htmlFor="input-file"
                        className={`flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-lg cursor-pointer transition ${fileName ? 'border-green-500' : 'border-white/10 hover:border-indigo-500 bg-indigo-500/10'}`}>
                        <span className="text-3xl mb-2">📁</span>
                        <span>{fileName || 'Drop CSV File'}</span>
                    </label>
                    <input
                        type="file"
                        id="input-file"
                        accept=".csv"
                        hidden
                        ref={fileInputRef}
                        onChange={e => onFileChange(e.target.files[0])}
                    />
                </div>
                {/* Algorithm Selection */}
                <div>
                    <label htmlFor="dropdown_algo" className="text-slate-400 mb-2 block">Algorithm</label>
                    <select
                        id="dropdown_algo"
                        className="w-full p-3 bg-slate-700 border border-white/10 rounded-lg text-white"
                        value={algorithm}
                        onChange={e => onAlgorithmChange(e.target.value)}
                    >
                        <option value="" disabled>Select an Algorithm</option>
                        <option value="Regression">Regression</option>
                        <option value="Classification">Classification</option>
                    </select>
                </div>
                {/* Variable Selection */}
                <div>
                    <label htmlFor="variable" className="text-slate-400 mb-2 block">Feature Selection</label>
                    <select
                        id="variable"
                        className="w-full p-3 bg-slate-700 border border-white/10 rounded-lg text-white"
                        value={variable}
                        onChange={e => onVariableChange(e.target.value)}
                        disabled={!algorithm}
                    >
                        <option value="" disabled>Select a variable</option>
                        {variables.map(v => <option key={v} value={v}>{v}</option>)}
                    </select>
                </div>
                <button
                    type="submit"
                    className="w-full p-3 bg-gradient-to-r from-indigo-500 to-indigo-700 rounded-lg text-white font-semibold flex items-center justify-center gap-2 transition hover:-translate-y-1 hover:shadow-lg"
                    disabled={loading}
                >
                    <span>Generate Model</span>
                    <span>⚡</span>
                </button>
                {error && <div className="bg-red-500 text-white p-3 rounded-lg mb-2 animate-slideIn">{error}</div>}
            </form>
        </aside>
    );
}
