import { americanSigns, SOURCE_PAGE } from "@/data/americanSigns";

export type AslSign = { key: string; src: string; credit: string; sourcePage: string };

/** What /api/asl returns. `trialOnly` is always true: these are not Kuwaiti signs. */
export type AslReply = { language: "american"; trialOnly: true; signs: AslSign[] };

const REFRESH_SECONDS = 24 * 60 * 60;
const TIMEOUT_MS = 8000;
const FREE_LICENCE = /^(public domain|cc0|cc by(-sa)? \d)/i;
const IMAGE_HOST = "https://upload.wikimedia.org/";

type Page = {
  title: string;
  imageinfo?: { url: string; extmetadata?: { LicenseShortName?: { value: string } } }[];
};

/** Asks Wikimedia Commons for the pictures and their licences, at most once a day. Null when it does not answer. */
export async function fetchAslSigns(): Promise<AslSign[] | null> {
  const query = new URLSearchParams({
    action: "query",
    format: "json",
    formatversion: "2",
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiextmetadatafilter: "LicenseShortName",
    titles: [...americanSigns.values()].join("|"),
  });
  try {
    const response = await fetch(`https://commons.wikimedia.org/w/api.php?${query}`, {
      headers: { "User-Agent": "sign-learning-demo/1.0" },
      next: { revalidate: REFRESH_SECONDS },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) return null;
    const pages: Page[] = (await response.json()).query.pages;
    const byTitle = new Map(pages.map((page) => [page.title, page.imageinfo?.[0]]));

    return [...americanSigns].flatMap(([key, title]) => {
      const info = byTitle.get(title);
      const licence = info?.extmetadata?.LicenseShortName?.value ?? "";
      // A picture that was removed, or is no longer free to use, is left out.
      if (!info?.url.startsWith(IMAGE_HOST) || !FREE_LICENCE.test(licence)) return [];
      return [{ key, src: info.url, credit: `Wikimedia Commons, ${licence}`, sourcePage: SOURCE_PAGE }];
    });
  } catch {
    return null;
  }
}
