"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyAccountButtonProps {
  accountNumber: string;
}

export function CopyAccountButton({ accountNumber }: CopyAccountButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const digitsOnly = accountNumber.replace(/\D/g, "");
    try {
      await navigator.clipboard.writeText(digitsOnly);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked on non-HTTPS or restricted contexts; user can still select-all
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Salin nomor rekening ${accountNumber}`}
      className="min-h-11 inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary hover:bg-primary-container text-white px-3.5 py-2 text-xs sm:text-sm font-bold transition shrink-0 cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span aria-live="polite">Tersalin</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Salin</span>
        </>
      )}
    </button>
  );
}
