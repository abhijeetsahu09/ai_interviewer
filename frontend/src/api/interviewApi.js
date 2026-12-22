const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail || "Something went wrong."
    );
  }

  return data;
}

export function startInterview(jdText, maxQuestions) {
  return apiRequest("/sessions", {
    method: "POST",
    body: JSON.stringify({
      jd_text: jdText,
      max_questions: maxQuestions,
    }),
  });
}

export function submitAnswer(sessionId, answer) {
  return apiRequest(`/sessions/${sessionId}/answer`, {
    method: "POST",
    body: JSON.stringify({ answer }),
  });
}

export function getInterviewReport(sessionId) {
  return apiRequest(`/sessions/${sessionId}/report`);
}

export function getTranscript(sessionId) {
  return apiRequest(`/sessions/${sessionId}/transcript`);
}
