/** What the page wants explained. `key` finds a recording when there is one. */
export type Said = { element: Element; label: string; pieces: string[]; key?: string };

const SILENT = "input, select, textarea, option, video, .sign-box, [hidden]";
const WHOLE = "a, button, summary, legend";

/** The pieces of text a person can see in an element. */
function piecesOf(element: Element) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const pieces: string[] = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.nodeValue?.trim() && !node.parentElement?.closest("select, textarea, svg, [hidden]")) pieces.push(node.nodeValue);
  }
  return pieces;
}

const hasOwnText = (element: Element) => [...element.childNodes].some((n) => n.nodeType === Node.TEXT_NODE && n.nodeValue?.trim());

/** The link, button or paragraph around a point on the page. */
function blockAt(target: Element) {
  if (target.closest(SILENT)) return null;
  if (target instanceof SVGTextElement) return target;
  const whole = target.closest("[data-sign]") ?? target.closest(WHOLE);
  if (whole) return whole;
  if (!hasOwnText(target)) return null;
  let block = target;
  while (block.parentElement && getComputedStyle(block).display === "inline") block = block.parentElement;
  return block;
}

export function textUnder(target: EventTarget | null): Said | null {
  if (!(target instanceof Element)) return null;
  const element = blockAt(target);
  if (!element) return null;
  const pieces = element instanceof SVGTextElement ? [element.textContent ?? ""] : piecesOf(element);
  const label = pieces.map((p) => p.trim()).join(" ");
  // Emails, and phone numbers or other long numbers, stay private.
  if (!label || label.includes("@") || /^[\d\u0660-\u0669\s+-]{4,}$/.test(label)) return null;
  return { element, label, pieces, key: element.closest<HTMLElement>("[data-sign]")?.dataset.sign };
}
