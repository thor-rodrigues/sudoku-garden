"use client";

import { useEffect } from "react";
import { useLanguage } from "@/lib/store";

export default function HtmlLang() {
  const language = useLanguage();
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  return null;
}
