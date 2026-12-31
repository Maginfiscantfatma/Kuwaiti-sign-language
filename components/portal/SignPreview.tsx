"use client";
import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import type { Locale } from "@/lib/i18n";
import { getPortalText } from "@/lib/portalText";
import { SignStage } from "./SignStage";

export type Preview = { clipKey: string; label: string };
/** On smaller screens the signer is above the list, so a click also scrolls up to it. */
export const SIGNER_ABOVE = "(max-width: 960px)";

const PreviewContext = createContext<((preview: Preview) => void) | null>(null);
/** Null outside the reference, where the sign box explains instead. */
export const useSignPreview = () => useContext(PreviewContext);

/** `first` is explained from the start. */
type Props = { first: Preview; lang: Locale; children: ReactNode };

/** The Deaf reference: a list with a signer that always stays beside it. The mouse or a hand button chooses what the signer explains. */
export function SignPreview({ first, lang, children }: Props) {
  const [preview, setPreview] = useState(first);
  const signer = useRef<HTMLElement>(null);
  const t = getPortalText(lang).sign;
  const show = (next: Preview) => {
    // Drawn first, so the page scrolls to where the new sign really is.
    flushSync(() => setPreview(next));
    if (window.matchMedia(SIGNER_ABOVE).matches) signer.current?.scrollIntoView({ block: "start" });
  };
  return (
    <PreviewContext value={show}>
      <div className="with-preview">
        <div>
          <p className="preview-hint muted">{t.hint}</p>
          {children}
        </div>
        <aside ref={signer} className="preview" aria-label={t.region} aria-live="polite">
          <p className="preview-title">{preview.label}</p>
          <SignStage clipKey={preview.clipKey} label={preview.label} lang={lang} />
        </aside>
      </div>
    </PreviewContext>
  );
}
