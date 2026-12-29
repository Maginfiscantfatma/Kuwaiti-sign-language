"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { SignStage } from "./SignStage";

export type Preview = { clipKey: string; label: string };

const PreviewContext = createContext<(preview: Preview | null) => void>(() => {});
export const useSignPreview = () => useContext(PreviewContext);

/** A list with the signer beside it. Hand buttons in the list choose what the signer explains. */
export function SignPreview({ lang, children }: { lang: Locale; children: ReactNode }) {
  const [preview, setPreview] = useState<Preview | null>(null);
  const t = getPortalText(lang).sign;
  return (
    <PreviewContext value={setPreview}>
      <div className="with-preview">
        <div>
          <p className="preview-hint muted">{t.idle}</p>
          {children}
        </div>
        <aside className={`preview${preview ? " is-open" : ""}`} aria-label={t.region} aria-live="polite">
          {preview ? (
            <>
              <p className="preview-title">{preview.label}</p>
              <SignStage clipKey={preview.clipKey} label={preview.label} lang={lang} />
              <button type="button" className="btn btn-plain preview-close" onClick={() => setPreview(null)}>
                {t.hide}
              </button>
            </>
          ) : (
            <p className="preview-idle">{t.idle}</p>
          )}
        </aside>
      </div>
    </PreviewContext>
  );
}
