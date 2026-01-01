"use client";
import React, { createContext, useContext, useState, useEffect } from "react";
import { SupportedLocales } from "@/types/globals";
import loading from "@/app/[lang]/loading";
import Loading from "@/app/[lang]/loading";

interface LocaleContextValue {
  lang: SupportedLocales;
  dict: any;
  setLang: (l: SupportedLocales) => void;
}

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined);

const dictionaries: Record<SupportedLocales, () => Promise<any>> = {
  en: () => import("@/dictionaries/en.json").then((m) => m.default),
  ar: () => import("@/dictionaries/ar.json").then((m) => m.default),
};

export const LocaleProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [lang, setLang] = useState<SupportedLocales | undefined>(undefined);
  const [dict, setDict] = useState<any>(null);

  useEffect(() => {
    const path = window.location.pathname;
    const segments = path.split("/").filter(Boolean);
    const firstSegment = segments[0] as SupportedLocales;
    if (firstSegment === "ar" || firstSegment === "en") {
      setLang(firstSegment);
    } else {
      setLang("en");
    }
    const loadDict = async () => {
      if (!lang) return;
      const data = await dictionaries[lang]();
      setDict(data);
    };
    loadDict();
  }, [lang]);

  if (!dict) return <Loading />;

  return (
    <>
      {lang && (
        <LocaleContext.Provider value={{ lang, dict, setLang }}>
          {children}
        </LocaleContext.Provider>
      )}
    </>
  );
};

export const useLocale = () => {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside LocaleProvider");
  return ctx;
};
