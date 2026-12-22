
import { Bot } from "lucide-react";

function TypingIndicator() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600">
        <Bot size={19} />
      </div>

      <div className="flex items-center gap-1 rounded-2xl bg-slate-800 px-5 py-4">
        <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-400" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-400 [animation-delay:150ms]" />
        <span className="h-2 w-2 animate-bounce rounded-full bg-indigo-400 [animation-delay:300ms]" />
      </div>

      <span className="text-xs text-slate-400">
        AI is thinking...
      </span>
    </div>
  );
}

export default TypingIndicator;
