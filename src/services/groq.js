async function callAI(action, args) {
  const response = await fetch('/api/ai', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action, args })
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'AI service unavailable. Please try again.');
  return data.result;
}

export const generateCoverLetter = (...args) => callAI('generateCoverLetter', args);
export const extractResumeDetails = (...args) => callAI('extractResumeDetails', args);
export const extractJobRequirements = (...args) => callAI('extractJobRequirements', args);
export const analyzeAtsMatch = (...args) => callAI('analyzeAtsMatch', args);
export const generateAppPackage = (...args) => callAI('generateAppPackage', args);
export const refineAppDocument = (...args) => callAI('refineAppDocument', args);
