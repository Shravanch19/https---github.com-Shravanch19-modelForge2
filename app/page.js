"use client"
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import SidebarForm from '@/components/SidebarForm';
import OutputSection from '@/components/OutputSection';
import PlotsSection from '@/components/PlotsSection';
import Footer from '@/components/Footer';
import { generateModel } from '@/utils/api';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [modelName, setModelName] = useState('');
  const [modelImage, setModelImage] = useState('');
  const [modelCodeSnippets, setModelCodeSnippets] = useState([]);
  const [modelMetrics, setModelMetrics] = useState([]);
  const [index, setSelectedModelIndex] = useState(0);
  const handleModelChange = (index) => {
    setSelectedModelIndex(index);
  };

  const handleFormSubmit = async ({ fileName, selectedAlgo, selectedVariable }) => {
    try {
      setLoading(true);
      setError('');

      const results = await generateModel({
        selectedAlgo,
        selectedVariable,
        fileName
      });
      results.map((result) => {
        setModelName(result.model_name);
        setModelImage(result.image);
        setModelCodeSnippets(result.code_snippets);
        setModelMetrics(result.metric_value);
      });
    } catch (err) {
      setError('Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-gradient-radial from-indigo-500/10 to-transparent z-0" aria-hidden="true" />
      <Navbar />
      <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[300px_1fr] gap-8 p-8">
        <SidebarForm
          loading={loading}
          error={error}
          onSubmit={handleFormSubmit}
        />
        <OutputSection
          loading={loading}
          modelsName={modelName}
          modelCodeSnippets={modelCodeSnippets}
          modelMetrics={modelMetrics}
          OnModelChange={handleModelChange}
        />
        <PlotsSection image={modelImage[index]} />
      </main>
      <Footer />
    </>
  );
}