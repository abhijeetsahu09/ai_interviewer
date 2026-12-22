# AI Interviewer 🤖

An AI-powered interview platform that simulates technical interviews based on a given job description. It generates relevant interview questions, evaluates candidate responses, provides real-time feedback, and generates a comprehensive performance report with improvement suggestions.

**Live Demo:** https://ai-interviewer-zeta-lyart.vercel.app/

**Backend API:** https://ai-interviewer-api-047j.onrender.com

---

## ✨ Features

- **Job Description-Based Interviews:** Generates interview questions tailored to the provided job description.
- **AI-Powered Question Generation:** Uses Large Language Models (LLMs) to conduct interactive technical interviews.
- **Dynamic Follow-up Questions:** Maintains conversational context throughout the interview.
- **Answer Evaluation:** Evaluates responses and provides scores, strengths, and areas for improvement.
- **Real-Time Feedback:** Provides feedback after each submitted answer.
- **Performance Analytics:** Generates an overall interview score and detailed performance assessment.
- **Personalized Recommendations:** Identifies technical knowledge gaps and suggests topics to study.
- **Sample Improved Answers:** Provides better sample responses to selected interview questions.
- **PDF Export:** Allows users to save their final interview report as a PDF.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Python, FastAPI |
| AI / LLM | GEMINI API, Large Language Models |
| API Communication | REST API, Axios |
| UI Components | Lucide React, React Markdown |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |

## 🏗️ Architecture

```text
                 User
                  |
                  v
        React Frontend (Vercel)
                  |
                  | REST API
                  v
         FastAPI Backend (Render)
                  |
          +-------+--------+
          |                |
          v                v
    Interview Engine    LLM Integration
          |                |
          |                v
          |          GEMINI API
          |                |
          +-------+--------+
                  |
                  v
          Interview Evaluation
                  |
                  v
           Final Report
                  |
                  v
             PDF Export
```

## 🔄 How It Works

1. **Enter Job Description:** The user provides a job description and selects the number of interview questions.
2. **Interview Generation:** The AI analyzes the job description and creates a relevant interview plan.
3. **Interactive Interview:** The AI interviewer asks questions one at a time.
4. **Answer Submission:** The candidate submits an answer through the chat interface.
5. **Answer Evaluation:** The AI evaluates the response and provides feedback, including scores, strengths, and improvement areas.
6. **Final Assessment:** After the interview, the system generates a comprehensive report.
7. **Report Export:** The candidate can review and export the final assessment as a PDF.

## 📊 Interview Report

The final report includes:

- Overall score out of 100.
- Number of evaluated answers.
- Technical strengths mapped to job requirements.
- Identified weaknesses and knowledge gaps.
- Recommended topics to study.
- Practical exercises and project suggestions.
- Improved sample answers for selected questions.

## ⚙️ Local Setup

### Prerequisites

- Python 3.10+
- Node.js and npm
- GEMINI API key

### 1. Clone the repository

```bash
git clone https://github.com/abhijeetsahu09/ai_interviewer.git
cd "AI Interviewer Agent"
```

### 2. Set up the backend

Create and activate a virtual environment:

```bash
python -m venv .venv
```

Windows:

```powershell
.venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=your_api_key
```

Use the environment variable names and model configuration expected by your `llm.py`.

**Never commit your `.env` file or expose API keys in the frontend.**

### 4. Start the backend

```bash
uvicorn api.main:app --reload
```

Backend API:

```text
http://127.0.0.1:8000
```

Interactive API documentation:

```text
http://127.0.0.1:8000/docs
```

### 5. Set up the frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

Start the development server:

```bash
npm run dev
```

Frontend:

```text
http://localhost:5173
```

## 🚀 Deployment

The application is deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **LLM Provider:** GEMINI

Production URLs:

| Service | URL |
|---|---|
| Frontend | https://ai-interviewer-zeta-lyart.vercel.app/ |
| Backend | https://ai-interviewer-api-047j.onrender.com |
| API Documentation | https://ai-interviewer-api-047j.onrender.com/docs |

## 🔮 Future Improvements

- User authentication and authorization.
- Persistent interview history using PostgreSQL.
- Personalized candidate dashboards.
- Resume-based interview question generation.
- Voice-based interviews with speech recognition.
- Interview difficulty customization.
- Advanced analytics and skill-wise performance tracking.
- Agentic interview workflows with specialized AI agents.

## 🎯 Project Objective

The objective of this project is to explore practical applications of Large Language Models, prompt engineering, conversational AI, and backend development by building an interactive AI-driven interview assessment platform.

---

**Developed by Abhijeet Sahu**

[GitHub](https://github.com/abhijeetsahu09) · [LinkedIn](https://linkedin.com/in/abhijeet-s-551801228/)
