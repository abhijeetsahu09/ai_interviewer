import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  Award,
  BookOpen,
  Download,
  RotateCcw,
  FileText,
  TrendingUp,
} from "lucide-react";

function extractScore(report) {
  if (!report || typeof report !== "string") return null;

  const patterns = [
    /overall score[\s\S]{0,100}?(\d{1,3})\s*\/\s*100/i,
    /overall score[\s\S]{0,100}?(\d{1,3})\s*out of\s*100/i,
    /score[\s\S]{0,60}?(\d{1,3})\s*\/\s*100/i,
  ];

  for (const pattern of patterns) {
    const match = report.match(pattern);

    if (match) {
      const score = Number(match[1]);
      if (score >= 0 && score <= 100) return score;
    }
  }

  return null;
}

function ReportDashboard({ report, onRetake }) {
  const score = extractScore(report);

  function handleDownload() {
  document.body.classList.add("printing-report");
  window.print();

  React.useEffect(() => {
  const handleAfterPrint = () => {
    document.body.classList.remove("printing-report");
  };

  window.addEventListener("afterprint", handleAfterPrint);

  return () => {
    window.removeEventListener("afterprint", handleAfterPrint);
    document.body.classList.remove("printing-report");
  };
}, []);

}

  if (!report) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
        <div className="mb-4 rounded-full bg-indigo-500/10 p-4">
          <FileText size={32} className="text-indigo-400" />
        </div>

        <h2 className="text-xl font-semibold">
          Preparing your interview report
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Your AI assessment is being generated. Please wait...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-0 flex-1 overflow-y-auto bg-slate-950">
      <div className="mx-auto max-w-5xl space-y-6 p-5 sm:p-8">

        {/* Dashboard heading */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between print:hidden">
          <div>
            <div className="mb-2 flex items-center gap-2 text-emerald-400">
              <Award size={18} />
              <span className="text-sm font-medium">
                Interview successfully completed
              </span>
            </div>

            <h2 className="text-3xl font-bold">
              Your Interview Results
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Review your performance and identify areas to improve.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-3 text-sm font-medium hover:bg-slate-800"
            >
              <Download size={17} />
              Save as PDF
            </button>

            <button
              onClick={onRetake}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-medium hover:bg-indigo-500"
            >
              <RotateCcw size={17} />
              Retake
            </button>
          </div>
        </div>

        {/* Score card */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <div className="mb-4 flex items-center gap-2 text-slate-400">
              <Award size={19} className="text-indigo-400" />
              <span className="text-sm">Overall Performance</span>
            </div>

            {score !== null ? (
              <>
                <div className="flex items-end gap-2">
                  <span className="text-5xl font-bold text-white">
                    {score}
                  </span>
                  <span className="mb-1 text-lg text-slate-500">
                    / 100
                  </span>
                </div>

                <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-indigo-500 transition-all"
                    style={{ width: `${score}%` }}
                  />
                </div>
              </>
            ) : (
              <div>
                <p className="text-xl font-semibold text-white">
                  Assessment available
                </p>
                <p className="mt-2 text-sm text-slate-400">
                  See the detailed evaluation below. A numeric score was
                  not detected in the report.
                </p>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <div className="mb-4 flex items-center gap-2 text-slate-400">
              <TrendingUp size={19} className="text-emerald-400" />
              <span className="text-sm">Next Step</span>
            </div>

            <h3 className="text-xl font-semibold text-white">
              Keep improving
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              Review your strengths, work on the identified technical gaps,
              and practise the suggested topics before your next interview.
            </p>
          </div>
        </div>

        {/* Full AI report */}
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-5 sm:p-8">
          <div className="mb-6 flex items-center gap-3 border-b border-slate-800 pb-5">
            <div className="rounded-xl bg-indigo-500/10 p-3">
              <BookOpen className="text-indigo-400" size={22} />
            </div>

            <div>
              <h3 className="text-xl font-bold">
                Detailed Assessment
              </h3>
              <p className="text-sm text-slate-400">
                AI-generated interview feedback and recommendations
              </p>
            </div>
          </div>

          <article className="report-content">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => (
                  <h1 className="mb-5 mt-8 text-2xl font-bold text-white first:mt-0">
                    {children}
                  </h1>
                ),
                h2: ({ children }) => (
                  <h2 className="mb-4 mt-8 border-b border-slate-800 pb-3 text-xl font-semibold text-indigo-300">
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="mb-3 mt-6 text-lg font-semibold text-white">
                    {children}
                  </h3>
                ),
                p: ({ children }) => (
                  <p className="mb-4 text-sm leading-7 text-slate-300">
                    {children}
                  </p>
                ),
                ul: ({ children }) => (
                  <ul className="mb-5 ml-6 list-disc space-y-2 text-sm leading-7 text-slate-300">
                    {children}
                  </ul>
                ),
                ol: ({ children }) => (
                  <ol className="mb-5 ml-6 list-decimal space-y-2 text-sm leading-7 text-slate-300">
                    {children}
                  </ol>
                ),
                li: ({ children }) => <li>{children}</li>,
                strong: ({ children }) => (
                  <strong className="font-semibold text-white">
                    {children}
                  </strong>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="my-5 border-l-4 border-indigo-500 bg-slate-950 p-4 text-sm text-slate-300">
                    {children}
                  </blockquote>
                ),
                code: ({ children }) => (
                  <code className="rounded bg-slate-950 px-2 py-1 text-indigo-300">
                    {children}
                  </code>
                ),
                pre: ({ children }) => (
                  <pre className="mb-5 overflow-x-auto rounded-xl bg-slate-950 p-4 text-sm leading-6 text-slate-300">
                    {children}
                  </pre>
                ),
                table: ({ children }) => (
                  <div className="mb-6 overflow-x-auto">
                    <table className="w-full border-collapse text-left text-sm">
                      {children}
                    </table>
                  </div>
                ),
                th: ({ children }) => (
                  <th className="border border-slate-700 bg-slate-950 p-3 font-semibold text-white">
                    {children}
                  </th>
                ),
                td: ({ children }) => (
                  <td className="border border-slate-800 p-3 text-slate-300">
                    {children}
                  </td>
                ),
                hr: () => (
                  <hr className="my-7 border-slate-800" />
                ),
              }}
            >
              {report}
            </ReactMarkdown>
          </article>
        </section>

        {/* Bottom action */}
        <div className="flex flex-col items-center gap-3 py-5 text-center print:hidden">
          <p className="text-sm text-slate-400">
            Your assessment is complete. Use this feedback to prepare for
            your next opportunity.
          </p>

          <button
            onClick={onRetake}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold hover:bg-indigo-500"
          >
            <RotateCcw size={18} />
            Start a New Interview
          </button>
        </div>

      </div>
    </div>
  );
}

export default ReportDashboard;
