
function ProgressBar({ progress }) {
  if (!progress) return null;

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">

      <div className="mb-3 flex justify-between">
        <span className="text-sm text-slate-400">
          Interview Progress
        </span>

        <span className="text-sm font-semibold text-indigo-400">
          {progress.percentage}%
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-slate-700">
        <div
          className="h-full rounded-full bg-indigo-500 transition-all duration-500"
          style={{
            width: `${progress.percentage}%`
          }}
        />
      </div>

      <div className="mt-3 flex justify-between text-xs text-slate-500">
        <span>
          Question {progress.current_question}
        </span>

        <span>
          Total {progress.total_questions}
        </span>
      </div>

    </div>
  );
}

export default ProgressBar;
