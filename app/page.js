"use client"
import { useRef, useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import SidebarForm from '@/components/SidebarForm';
import OutputSection from '@/components/OutputSection';
import PlotsSection from '@/components/PlotsSection';
import Footer from '@/components/Footer';
import {
  uploadCSV,
  getAlgorithms,
  getVariables,
  generateModel,
  getModels,
  getPlots
} from '@/utils/api';

export default function Home() {
  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState('');
  const [algorithm, setAlgorithm] = useState('');
  const [variable, setVariable] = useState('');
  const [variables, setVariables] = useState([]);
  const [models] = useState(['Regression', 'Classification']);
  const [selectedModel, setSelectedModel] = useState('');
  // Array of model results from backend
  const [modelResults, setModelResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // ...existing code...

  // Fetch variables when algorithm changes
  useEffect(() => {
    if (algorithm) {
      getVariables().then(setVariables).catch(() => setVariables([]));
    }
  }, [algorithm]);

  return (
    <>
      <div className="fixed inset-0 bg-gradient-radial from-indigo-500/10 to-transparent z-0" aria-hidden="true"></div>
      <header className="bg-slate-800/70 backdrop-blur border-b border-white/10 p-4 sticky top-0 z-10">
        <Navbar />
      </header>
      <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[300px_1fr] gap-8 p-8">
        <SidebarForm
          fileInputRef={fileInputRef}
          fileName={fileName}
          algorithm={algorithm}
          variable={variable}
          variables={variables}
          error={error}
          loading={loading}
          onFileChange={async file => {
            setLoading(true);
            setError('');
            try {
              const result = await uploadCSV(file);
              setFileName(file.name);
              setVariables(result.variables || []);
            } catch (err) {
              setError('Failed to upload CSV');
            }
            setLoading(false);
          }}
          onAlgorithmChange={setAlgorithm}
          onVariableChange={setVariable}
          onSubmit={async e => {
            e.preventDefault();
            setLoading(true);
            setError('');
            try {
              const results = await generateModel({
                algorithm,
                variable,
                fileName
              });
              setModelResults(Array.isArray(results) ? results : []);
            } catch (err) {
              setError('Failed to generate model');
            }
            setLoading(false);
          }}
        />
        <OutputSection
          loading={loading}
          modelResults={modelResults}
          models={models}
          selectedModel={selectedModel}
          setSelectedModel={setSelectedModel}
        />
        <PlotsSection />
      </main>
      <Footer />
    </>
  );
}
