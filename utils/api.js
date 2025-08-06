const BASE_URL = 'http://localhost:5003';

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