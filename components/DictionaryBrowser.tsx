"use client";
import { useState } from "react";
import { allSigns, topics } from "@/data/signs";
import { getMessages, num, type Locale } from "@/lib/i18n";
import { normalize } from "@/lib/search";
import { SignGrid } from "./SignGrid";

export function DictionaryBrowser({ lang }: { lang: Locale }) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("");
  const t = getMessages(lang).dictionary;

  const wanted = normalize(query);
  const results = allSigns.filter(
    (s) =>
      (!topic || s.topic === topic) &&
      (normalize(s.word.en).includes(wanted) || normalize(s.word.ar).includes(wanted)),
  );
  const clear = () => {
    setQuery("");
    setTopic("");
  };

  return (
    <>
      <div className="filters">
        <label>
          {t.label}
          <input
            type="search"
            dir="auto"
            value={query}
            placeholder={t.placeholder}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label>
          {t.filter}
          <select value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option value="">{t.all}</option>
            {topics.map(({ id, name }) => (
              <option key={id} value={id}>
                {name[lang]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="muted" role="status">
        {t.count(results.length, num(results.length, lang))}
      </p>
      {results.length > 0 ? (
        <SignGrid signs={results} lang={lang} />
      ) : (
        <div className="empty">
          <p>{t.empty}</p>
          <button type="button" className="btn btn-plain" onClick={clear}>
            {t.clear}
          </button>
        </div>
      )}
    </>
  );
}
