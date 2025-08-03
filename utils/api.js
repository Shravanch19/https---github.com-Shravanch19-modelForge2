// utils/api.js
// Centralized API calls for backend at localhost:5003

const BASE_URL = 'http://localhost:5003';

export async function uploadCSV(file) {
  const formData = new FormData();
  formData.append('file', file);
  const response = await fetch(`${BASE_URL}/upload`, {
    method: 'POST',
    body: formData,
  });
  return response.json();
}

export async function getAlgorithms() {
  const response = await fetch(`${BASE_URL}/algorithms`);
  return response.json();
}

export async function getVariables() {
  const response = await fetch(`${BASE_URL}/variables`);
  return response.json();
}

export async function generateModel(data) {
  // Returns: Array of objects [{ model_name, metric_value, code_snippets, image }]
  const response = await fetch(`${BASE_URL}/generate-model`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return response.json();
}