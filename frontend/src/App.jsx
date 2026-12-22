
import { useEffect, useRef, useState } from "react";

import {
  Bot,
  Send,
  RotateCcw,
  Sparkles,
  FileText,
  LoaderCircle,
} from "lucide-react";

import {
  startInterview,
  submitAnswer,
  getInterviewReport,
} from "./api/interviewApi";

import ChatMessage from "./components/ChatMessage";
import TypingIndicator from "./components/TypingIndicator";
import ProgressBar from "./components/ProgressBar";
import ReportDashboard from "./components/ReportDashboard";

function App() {
  const [jdText, setJdText] = useState("");
  const [maxQuestions, setMaxQuestions] = useState(5);

  const [sessionId, setSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [answer, setAnswer] = useState("");

  const [progress, setProgress] = useState(null);
  const [report, setReport] = useState(null);

  const [status, setStatus] = useState("idle");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const messagesEndRef = useRef(null);

  // Automatically scroll only the chat message container
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading]);

  // Add a message to conversation history
  function addMessage(message) {
    setMessages((previous) => [
      ...previous,
      {
        id: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
        ...message,
      },
    ]);
  }

  // Start interview
  async function handleStartInterview(e) {
    e.preventDefault();

    if (!jdText.trim()) {
      setError("Please enter a job description.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const data = await startInterview(jdText, maxQuestions);

      setSessionId(data.session_id);
      setProgress(data.progress);

      setMessages([
        {
          id: crypto.randomUUID(),
          role: "assistant",
          type: "message",
          content: data.question.question,
          timestamp: new Date().toISOString(),
        },
      ]);

      setStatus("active");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Submit candidate answer
  async function handleSubmitAnswer(e) {
    e.preventDefault();

    const submittedAnswer = answer.trim();

    if (!submittedAnswer || loading) return;

    setError("");
    setLoading(true);

    try {
      const data = await submitAnswer(sessionId, submittedAnswer);

      // Add candidate answer to chat
      addMessage({
        role: "user",
        type: "message",
        content: submittedAnswer,
      });

      // Add evaluation card
      if (data.feedback) {
        addMessage({
          type: "feedback",
          score: data.feedback.score,
          strengths: data.feedback.strengths,
          gaps: data.feedback.gaps,
        });
      }

      setProgress(data.progress);
      setAnswer("");

      // Interview completed
      if (data.status === "completed") {
        setStatus("completed");

        addMessage({
          role: "assistant",
          type: "message",
          content: "The interview is complete! Your final report is ready.",
        });

        try {
          const reportData = await getInterviewReport(sessionId);
          setReport(reportData.report);
        } catch (reportError) {
          setError(`Interview completed, but report could not be loaded: ${reportError.message}`);
        }
      } else if (data.next_question) {
        // Display next AI question
        addMessage({
          role: "assistant",
          type: "message",
          content: data.next_question.question,
        });
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Reset application
  function handleReset() {
    setJdText("");
    setMaxQuestions(5);
    setSessionId(null);
    setMessages([]);
    setAnswer("");
    setProgress(null);
    setReport(null);
    setStatus("idle");
    setLoading(false);
    setError("");
  }

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-slate-950 text-white">

      {/* Header - Fixed at top */}
      <header className="z-20 h-20 shrink-0 border-b border-slate-800 bg-slate-950 px-5 py-3">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-600 p-2">
              <Bot size={24} />
            </div>

            <div>
              <h1 className="text-xl font-bold">
                AI Interviewer
              </h1>

              <p className="text-xs text-slate-400">
                Your personal AI interview coach
              </p>
            </div>
          </div>

          {status === "active" && (
            <button
              onClick={handleReset}
              className="flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800"
            >
              <RotateCcw size={16} />
              End Session
            </button>
          )}
        </div>
      </header>

      {/* Main application - Never scroll the entire page */}
      <main className="mx-auto flex min-h-0 w-full max-w-7xl flex-1 gap-6 overflow-hidden p-5">

        {/* Sidebar - Stays stationary */}
        {status !== "idle" && (
          <aside className="hidden w-72 shrink-0 space-y-5 overflow-y-auto lg:block">

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">

              <div className="mb-4 flex items-center gap-2">
                <Sparkles className="text-indigo-400" />
                <h2 className="font-semibold">
                  Interview Overview
                </h2>
              </div>

              <ProgressBar progress={progress} />

              <div className="mt-5 space-y-3 text-sm">
                <div>
                  <p className="text-slate-500">Session ID</p>
                  <p className="break-all text-xs text-slate-300">
                    {sessionId}
                  </p>
                </div>

                <div>
                  <p className="text-slate-500">Status</p>
                  <p className={
                    status === "completed"
                      ? "text-emerald-400"
                      : "text-indigo-400"
                  }>
                    {status === "completed" ? "Completed" : "In Progress"}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">

              <div className="mb-3 flex items-center gap-2">
                <FileText className="text-indigo-400" />
                <h3 className="font-semibold">
                  Interview Tips
                </h3>
              </div>

              <ul className="space-y-3 text-sm text-slate-400">
                <li>• Explain your reasoning clearly.</li>
                <li>• Give practical examples.</li>
                <li>• Be specific with technical concepts.</li>
                <li>• Take your time before answering.</li>
              </ul>
            </div>
          </aside>
        )}

        {/* Main Content */}
        <section className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">

          {/* Error */}
          {error && (
            <div className="mb-3 shrink-0 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
              {error}
            </div>
          )}

          {/* Start Interview */}
          {status === "idle" && (
            <div className="my-auto w-full min-h-0 flex-1 overflow-y-auto">
              <div className="mx-auto w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8">

              <div className="mb-6 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600/20">
                  <Bot size={34} className="text-indigo-400" />
                </div>

                <h2 className="text-3xl font-bold">
                  Prepare for your next interview
                </h2>

                <p className="mt-3 text-slate-400">
                  Get a personalized technical interview based on your job description.
                </p>
              </div>

              <form onSubmit={handleStartInterview}>

                <label className="mb-2 block text-sm font-medium">
                  Job Description
                </label>

                <textarea
                  value={jdText}
                  onChange={(e) => setJdText(e.target.value)}
                  placeholder="Paste your job description here..."
                  rows={8}
                  maxLength={20000}
                  className="mb-5 w-full resize-y rounded-xl border border-slate-700 bg-slate-950 p-4 outline-none focus:border-indigo-500"
                  required
                />

                <label className="mb-2 block text-sm font-medium">
                  Number of Questions
                </label>

                <select
                  value={maxQuestions}
                  onChange={(e) => setMaxQuestions(Number(e.target.value))}
                  className="mb-6 w-full rounded-xl border border-slate-700 bg-slate-950 p-3"
                >
                  <option value={3}>3 Questions</option>
                  <option value={5}>5 Questions</option>
                  <option value={8}>8 Questions</option>
                  <option value={10}>10 Questions</option>
                </select>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 p-4 font-semibold hover:bg-indigo-500 disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <LoaderCircle className="animate-spin" />
                      Preparing Interview...
                    </>
                  ) : (
                    <>
                      <Sparkles size={18} />
                      Start Interview
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        )}

          {/* Chat Interface */}
          {/* Interview Interface */}
        {status !== "idle" && (
          <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">

    {status === "completed" ? (
      <ReportDashboard
        report={report}
        onRetake={handleReset}
      />
    ) : (
      <>
        {/* Chat Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-slate-800 p-4">

          <div className="flex items-center gap-3">
            <div className="rounded-full bg-indigo-600 p-2">
              <Bot size={20} />
            </div>

            <div>
              <h2 className="font-semibold">
                AI Interviewer
              </h2>

              <p className="text-xs text-slate-400">
                Ask me anything during your interview
              </p>
            </div>
          </div>

          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
            Active
          </span>
        </div>

        {/* Chat Messages */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 sm:p-7">
          <div className="mx-auto max-w-3xl space-y-6">

            <div className="text-center">
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-400">
                Interview started
              </span>
            </div>

            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                message={message}
              />
            ))}

            {loading && <TypingIndicator />}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Answer Composer */}
        <form
          onSubmit={handleSubmitAnswer}
          className="shrink-0 border-t border-slate-800 bg-slate-950/60 p-4"
        >
          <div className="mx-auto flex max-w-3xl items-end gap-3">

            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (
                  e.key === "Enter" &&
                  !e.shiftKey &&
                  !e.nativeEvent.isComposing
                ) {
                  e.preventDefault();

                  if (!loading && answer.trim()) {
                    e.currentTarget.form.requestSubmit();
                  }
                }
              }}
              placeholder="Type your answer here... (Enter to send, Shift + Enter for new line)"
              rows={2}
              maxLength={10000}
              disabled={loading}
              className="min-h-14 max-h-40 flex-1 resize-y rounded-xl border border-slate-700 bg-slate-900 p-4 text-sm outline-none focus:border-indigo-500 disabled:opacity-50"
            />

            <button
              type="submit"
              disabled={loading || !answer.trim()}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {loading ? (
                <LoaderCircle className="animate-spin" />
              ) : (
                <Send size={20} />
              )}
            </button>
          </div>

          <p className="mx-auto mt-2 max-w-3xl text-xs text-slate-500">
            Your responses are evaluated by AI. Please provide clear and specific answers.
          </p>
        </form>
      </>
    )}

  </div>
)}
        </section>
      </main>
    </div>
  );
}

export default App;
