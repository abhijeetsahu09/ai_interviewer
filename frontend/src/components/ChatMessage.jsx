
import {
  Bot,
  User,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

function ChatMessage({ message }) {
  const time = new Date(message.timestamp).toLocaleTimeString(
    [],
    { hour: "2-digit", minute: "2-digit" }
  );

  if (message.type === "feedback") {
    return (
      <div className="flex justify-center py-3">
        <div className="w-full max-w-xl rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">

          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-emerald-400" />
            <h3 className="font-semibold text-emerald-300">
              AI Answer Evaluation
            </h3>
          </div>

          {message.score != null && (
            <div className="mb-4">
              <p className="text-sm text-slate-400">
                Answer Score
              </p>
              <p className="text-3xl font-bold text-emerald-400">
                {message.score}/10
              </p>
            </div>
          )}

          <div className="mb-4">
            <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-emerald-400">
              <CheckCircle2 size={16} />
              Strengths
            </p>

            {message.strengths?.length ? (
              <ul className="list-inside list-disc space-y-1 text-sm text-slate-300">
                {message.strengths.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-400">
                No strengths provided.
              </p>
            )}
          </div>

          <div>
            <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-amber-400">
              <AlertCircle size={16} />
              Areas to Improve
            </p>

            {message.gaps?.length ? (
              <ul className="list-inside list-disc space-y-1 text-sm text-slate-300">
                {message.gaps.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-400">
                No improvement areas provided.
              </p>
            )}
          </div>

          <p className="mt-4 text-right text-xs text-slate-500">
            {time}
          </p>
        </div>
      </div>
    );
  }

  const isAI = message.role === "assistant";

  return (
    <div className={`flex gap-3 ${isAI ? "justify-start" : "justify-end"}`}>

      {isAI && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-600">
          <Bot size={19} className="text-white" />
        </div>
      )}

      <div className={`max-w-[85%] ${isAI ? "" : "items-end"}`}>

        <p className={`mb-1 text-xs font-semibold ${
          isAI ? "text-indigo-400" : "text-slate-400 text-right"
        }`}>
          {isAI ? "AI INTERVIEWER" : "YOU"}
        </p>

        <div className={`rounded-2xl px-4 py-3 ${
          isAI
            ? "rounded-tl-sm bg-slate-800 text-slate-100"
            : "rounded-tr-sm bg-indigo-600 text-white"
        }`}>
          <p className="whitespace-pre-wrap break-words leading-relaxed">
            {message.content}
          </p>
        </div>

        <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
          <Clock size={11} />
          {time}
        </p>
      </div>

      {!isAI && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-700">
          <User size={18} className="text-white" />
        </div>
      )}

    </div>
  );
}

export default ChatMessage;
