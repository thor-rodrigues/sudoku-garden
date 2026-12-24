"use client";

import { languageNames, type Language } from "@/lib/messages";
import { setLanguage, useLanguage, useMessages } from "@/lib/store";

export default function LanguageSelect() {
  const t = useMessages();
  return (
    <select
      aria-label={t.language}
      value={useLanguage()}
      onChange={(e) => setLanguage(e.target.value as Language)}
      className="press-md h-11 appearance-none rounded-full bg-surface-raised px-3.5 text-center text-body font-extrabold text-ink"
    >
      {Object.entries(languageNames).map(([code, name]) => (
        <option key={code} value={code} lang={code}>
          {name}
        </option>
      ))}
    </select>
  );
}
