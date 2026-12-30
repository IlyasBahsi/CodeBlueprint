"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CodeExample({ code }: { code: string }) {
  const [status, setStatus] = useState("");
  const copied = status === "Code copié dans le presse-papiers.";

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("Code copié dans le presse-papiers.");
    } catch {
      setStatus(
        "Copie indisponible. Sélectionnez le code pour le copier manuellement.",
      );
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl bg-slate-950 shadow-lg ring-1 ring-slate-800">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-rose-400" />
          <span aria-hidden="true" className="size-2.5 rounded-full bg-amber-400" />
          <span aria-hidden="true" className="size-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 font-mono text-xs text-slate-400">
            example.ts
          </span>
        </div>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={copyCode}
          aria-label={copied ? "Code copié" : "Copier le code TypeScript"}
        >
          {copied ? (
            <Check aria-hidden="true" size={16} />
          ) : (
            <Copy aria-hidden="true" size={16} />
          )}
          {copied ? "Copié" : "Copier le code"}
        </Button>
      </div>
      <pre
        tabIndex={0}
        aria-label="Exemple de code TypeScript"
        className="max-h-[36rem] overflow-auto p-4 font-mono text-sm leading-6 text-slate-100 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-400 sm:p-6"
      >
        <code>{code}</code>
      </pre>
      <p
        className="min-h-6 px-4 pb-3 text-xs text-slate-400 sm:px-6"
        aria-live="polite"
      >
        {status}
      </p>
    </div>
  );
}
