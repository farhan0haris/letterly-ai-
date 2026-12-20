import { generatePrompt } from '../src/utils/constants.js';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = process.env.GROQ_MODEL?.trim() || '';
const PREFERRED_MODELS = ['openai/gpt-oss-120b', 'openai/gpt-oss-20b', 'llama-3.1-8b-instant', 'llama-3.3-70b-versatile'];
let cachedModel = null;

async function activeModels(apiKey) {
  const res = await fetch('https://api.groq.com/openai/v1/models', {
    headers: { Authorization: 'Bearer ' + apiKey },
    signal: AbortSignal.timeout(5000)
  });
  if (!res.ok) throw await providerError(res);
  const data = await res.json();
  const active = new Set((data.data || []).filter(m => m.active !== false).map(m => m.id));
  return [...new Set([GROQ_MODEL, ...PREFERRED_MODELS])].filter(id => id && active.has(id));
}

async function chatCompletion(apiKey, options) {
  const candidates = cachedModel ? [cachedModel] : await activeModels(apiKey);
  if (!candidates.length) throw new GroqRequestError('Configured Groq model is unavailable. Set GROQ_MODEL to an active chat model.');
  const attempt = model => fetch(GROQ_API_URL, {
    ...options,
    signal: AbortSignal.timeout(15000),
    body: JSON.stringify({ ...JSON.parse(options.body), model })
  });
  let response = await attempt(candidates[0]);
  if (response.ok) { cachedModel = candidates[0]; return response; }
  const payload = await response.clone().json().catch(() => ({}));
  if (response.status !== 404 && !/model_not_found|model_decommissioned/i.test(String(payload?.error?.code || ''))) return response;
  cachedModel = null;
  const alternatives = (await activeModels(apiKey)).filter(id => id !== candidates[0]);
  if (!alternatives.length) return response;
  response = await attempt(alternatives[0]);
  if (response.ok) cachedModel = alternatives[0];
  return response;
}

class GroqRequestError extends Error {}

async function providerError(response) {
  const status = response.status;
  const payload = await response.json().catch(() => ({}));
  const code = String(payload?.error?.code || '');
  // Never log provider response bodies, prompts, or API credentials.
  console.warn('Groq request rejected', { status, model: GROQ_MODEL });
  if (status === 401) return new GroqRequestError('Groq rejected the configured API key (401). Check GROQ_API_KEY in Vercel.');
  if (status === 403) return new GroqRequestError('Groq denied access (403). Check key permissions.');
  if (status === 429) return new GroqRequestError('Groq rate limit or quota reached (429).');
  if (status === 404 || /model_not_found|model_decommissioned/i.test(code)) return new GroqRequestError('Configured Groq model is unavailable. Set GROQ_MODEL to an active chat model.');
  if (status === 400) return new GroqRequestError('Groq rejected the request (400). Check model compatibility and input size.');
  return new GroqRequestError('Groq request failed (' + status + ').');
}

/**
 * Parses Groq API errors into clean, user-friendly messages.
 */
const getCleanErrorMessage = (error) => {
  const msg = error?.message || String(error);
  if (error instanceof GroqRequestError) return msg;
  if (error?.name === 'TimeoutError' || error?.name === 'AbortError') return 'AI provider request timed out.';
  if (error instanceof SyntaxError) return 'AI provider returned invalid JSON.';

  if (msg.includes('rate_limit') || msg.includes('429') || msg.includes('quota')) {
    return 'You have exceeded the free API rate limit. Please wait 1-2 minutes and try again.';
  }
  if (msg.includes('invalid_api_key') || msg.includes('401') || msg.includes('Unauthorized')) {
    return 'The AI service credentials are invalid. Contact the site administrator.';
  }
  if (msg.includes('403') || msg.includes('permission')) {
    return 'The AI service is not authorized. Contact the site administrator.';
  }
  if (msg.includes('safety') || msg.includes('blocked') || msg.includes('content_filter')) {
    return 'The AI flagged the content. Please adjust your resume or job description and try again.';
  }
  if (msg.includes('fetch') || msg.includes('network') || msg.includes('Failed to fetch')) {
    return 'Network error. Please check your internet connection and try again.';
  }
  if (msg.includes('model') && msg.includes('not found')) {
    return 'AI model is temporarily unavailable. Please try again in a few minutes.';
  }

  return 'Unable to generate cover letter. Please try again in a moment.';
};

/**
 * Legacy generator (backward compatible)
 */
export const generateCoverLetter = async (apiKey, resumeText, jobDescription, companyName, position, tone) => {
  if (!apiKey) throw new Error('API key is required. Please add your Groq API key.');
  if (!resumeText) throw new Error('Please upload your resume.');
  if (!jobDescription) throw new Error('Please enter the job description.');
  if (!companyName) throw new Error('Please enter the company name.');

  try {
    const prompt = generatePrompt(resumeText, jobDescription, companyName, position, tone);

    const response = await chatCompletion(apiKey, {
      method: 'POST',
      signal: AbortSignal.timeout(25000),
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          {
            role: 'system',
            content: 'You are an experienced HR recruiter and career consultant. Output your response strictly in the requested JSON format.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1024,
        response_format: { type: 'json_object' }
      }),
    });

    if (!response.ok) {
      throw await providerError(response);
    }

    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content;

    if (!text) throw new Error('Empty response from AI.');
    
    try {
      const parsed = JSON.parse(text);
      return parsed;
    } catch (e) {
      console.error('Failed to parse AI response as JSON.');
      return {
        coverLetter: text.trim(),
        interviewQuestions: [],
        matchedKeywords: []
      };
    }
  } catch (error) {
    throw new Error(getCleanErrorMessage(error));
  }
};

/**
 * Extracts candidate details from raw resume text
 */
export const extractResumeDetails = async (apiKey, resumeText) => {
  if (!apiKey) throw new Error('API key is required.');
  if (!resumeText) throw new Error('Resume text is required.');

  try {
    const prompt = `You are an expert ATS resume parser. Analyze the following raw resume text and organize it into a structured JSON object.
Do not invent any details. Extract only information present in the text.

Resume Text:
---
${resumeText}
---

Your response must be strictly a valid JSON object with the following structure:
{
  "name": "Candidate's Full Name (if found, otherwise empty string)",
  "skills": ["Skill 1", "Skill 2", ...],
  "education": [
    {
      "degree": "Degree name (e.g. B.S. Computer Science)",
      "school": "University/School Name",
      "year": "Year of graduation or range (e.g. 2020 - 2024)"
    }
  ],
  "experience": [
    {
      "role": "Job Title",
      "company": "Company Name",
      "duration": "Duration (e.g. 2021 - Present)",
      "description": "Short description of duties and achievements"
    }
  ],
  "projects": [
    {
      "title": "Project Name",
      "description": "Short description of the project and technologies used"
    }
  ],
  "certifications": ["Certification 1", "Certification 2", ...]
}
Return ONLY valid JSON. Do not include markdown formatting like \`\`\`json or any other text before or after the JSON.`;

    const response = await chatCompletion(apiKey, {
      method: 'POST',
      signal: AbortSignal.timeout(25000),
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          { role: 'system', content: 'You parse resumes into structured JSON.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.2,
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) {
      throw await providerError(response);
    }

    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content;
    return JSON.parse(text);
  } catch (error) {
    throw new Error(getCleanErrorMessage(error));
  }
};

/**
 * Analyzes job description text and extracts requirements
 */
export const extractJobRequirements = async (apiKey, jobDescription) => {
  if (!apiKey) throw new Error('API key is required.');
  if (!jobDescription) throw new Error('Job description is required.');

  try {
    const prompt = `You are an expert HR assistant. Analyze the following job description and extract key requirements and details.

Job Description:
---
${jobDescription}
---

Your response must be strictly a valid JSON object with the following structure:
{
  "requiredSkills": ["Skill 1", "Skill 2", ...],
  "preferredSkills": ["Skill 1", "Skill 2", ...],
  "keywords": ["Important Keyword 1", "Important Keyword 2", ...],
  "responsibilities": ["Responsibility 1", "Responsibility 2", ...],
  "requirements": ["Requirement 1", "Requirement 2", ...],
  "tools": ["Tool/Technology 1", "Tool/Technology 2", ...]
}
Return ONLY valid JSON. Do not include markdown formatting like \`\`\`json or any other text before or after the JSON.`;

    const response = await chatCompletion(apiKey, {
      method: 'POST',
      signal: AbortSignal.timeout(25000),
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          { role: 'system', content: 'You extract job description details into structured JSON.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.3,
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) {
      throw await providerError(response);
    }

    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content;
    return JSON.parse(text);
  } catch (error) {
    throw new Error(getCleanErrorMessage(error));
  }
};

/**
 * Calculates match score and gives improvement recommendations
 */
export const analyzeAtsMatch = async (apiKey, resumeData, jobData) => {
  if (!apiKey) throw new Error('API key is required.');
  if (!resumeData || !jobData) throw new Error('Resume data and Job data are required.');

  try {
    const prompt = `You are an ATS (Applicant Tracking System) matching scanner. Compare the candidate's resume profile with the job requirements and calculate a match score.

Candidate Resume Profile (JSON):
---
${JSON.stringify(resumeData)}
---

Job Requirements (JSON):
---
${JSON.stringify(jobData)}
---

Your response must be strictly a valid JSON object with the following structure:
{
  "matchScore": 82,
  "matchedSkills": ["Skill 1", "Skill 2", ...],
  "missingSkills": ["Skill 1", "Skill 2", ...],
  "suggestions": ["Suggestion 1", "Suggestion 2", ...]
}
Return ONLY valid JSON. Do not include markdown formatting like \`\`\`json or any other text before or after the JSON.`;

    const response = await chatCompletion(apiKey, {
      method: 'POST',
      signal: AbortSignal.timeout(25000),
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          { role: 'system', content: 'You calculate ATS match scores and suggestions in JSON.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.3,
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) {
      throw await providerError(response);
    }

    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content;
    return JSON.parse(text);
  } catch (error) {
    throw new Error(getCleanErrorMessage(error));
  }
};

/**
 * Generates an application document package (6 documents)
 */
export const generateAppPackage = async (apiKey, resumeData, jobData, companyName, position, tone, experienceLevel = 'Mid Level', length = 'standard') => {
  if (!apiKey) throw new Error('API key is required.');
  if (!resumeData) throw new Error('Resume profile is required.');
  if (!jobData) throw new Error('Job description is required.');

  try {
    const prompt = `You are a professional career consultant and expert copywriter.
Generate a tailored job application document package for the candidate based on their parsed resume and the job details.

Candidate Resume:
---
${JSON.stringify(resumeData)}
---

Job Details:
---
${JSON.stringify(jobData)}
---

Company Name: ${companyName}
Target Position: ${position}
Writing Tone: ${tone}
Experience Level: ${experienceLevel}
Length Setting: ${length}

Instructions:
- Base all documents strictly on the facts in the resume. Do not invent any work history.
- Tailor the experience directly to the job requirements.
- Tone should be: ${tone}.
- Generate the following 6 documents:
  1. Cover Letter (standard tailored letter, ~250-350 words)
  2. Short Cover Letter (a concise 1-2 paragraph pitch, ~100-150 words)
  3. Recruiter Email (an email to send directly to a recruiter, ~150 words)
  4. Job Application Email (an email to submit with a job application, ~150 words)
  5. LinkedIn Connection Note (a short request under 300 characters, suitable for a connection note)
  6. LinkedIn Follow-up Message (a follow-up message to a hiring manager, ~150 words)

Your response must be strictly a valid JSON object with the following structure:
{
  "coverLetter": "...",
  "shortCoverLetter": "...",
  "recruiterEmail": "...",
  "applicationEmail": "...",
  "linkedinConnection": "...",
  "linkedinFollowUp": "..."
}
Return ONLY valid JSON. Do not include markdown formatting like \`\`\`json or any other text before or after the JSON.`;

    const response = await chatCompletion(apiKey, {
      method: 'POST',
      signal: AbortSignal.timeout(25000),
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          { role: 'system', content: 'You are an HR copywriter. You write application documents and return them in structured JSON.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 2500,
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) {
      throw await providerError(response);
    }

    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content;
    return JSON.parse(text);
  } catch (error) {
    throw new Error(getCleanErrorMessage(error));
  }
};

/**
 * Refines a single document based on an instruction
 */
export const refineAppDocument = async (apiKey, documentText, instruction) => {
  if (!apiKey) throw new Error('API key is required.');
  if (!documentText) throw new Error('Document content is required.');
  if (!instruction) throw new Error('Instruction is required.');

  try {
    const prompt = `You are an expert HR copywriter and professional editor.
Rewrite the following job application text according to this instruction: "${instruction}".

Original Text:
---
${documentText}
---

Instruction: ${instruction} (e.g. "make it shorter", "more professional", "more confident", "make more natural")

Return ONLY the refined document text. Do not include any explanations, markdown code fences, or intro/outro text. Just output the raw rewritten text.`;

    const response = await chatCompletion(apiKey, {
      method: 'POST',
      signal: AbortSignal.timeout(25000),
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: GROQ_MODEL,
        messages: [
          { role: 'system', content: 'You are an editor. You rewrite text according to instructions and output only the refined text.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 1500
      })
    });

    if (!response.ok) {
      throw await providerError(response);
    }

    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content;
    if (!text) throw new Error('Empty response from AI.');
    return text.trim();
  } catch (error) {
    throw new Error(getCleanErrorMessage(error));
  }
};
