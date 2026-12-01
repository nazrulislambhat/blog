"use client";
import { useEffect } from "react";

/** Adds an accessible "Copy" button to every code block inside the article. */
export default function CopyCode({ selector = "#article-body" }: { selector?: string }) {
  useEffect(() => {
    const root = document.querySelector(selector);
    if (!root) return;
    const buttons: HTMLButtonElement[] = [];
    root.querySelectorAll("pre").forEach((pre) => {
      let host = pre.closest("figure") as HTMLElement | null;
      if (!host) {
        // plain <pre> without a figure: wrap it so the button sits on the block, not on the article
        host = document.createElement("div");
        pre.replaceWith(host);
        host.appendChild(pre);
      }
      host.style.position = "relative";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "Copy";
      btn.setAttribute("aria-label", "Copy code to clipboard");
      btn.className =
        "absolute right-2 top-2 border border-brand-lblue/60 bg-terminal-bar px-2 py-1 font-mono text-xs text-terminal-text hover:border-brand-lblue hover:text-white";
      btn.addEventListener("click", async () => {
        const text = pre.querySelector("code")?.innerText ?? pre.innerText;
        try {
          await navigator.clipboard.writeText(text.replace(/\n$/, ""));
          btn.textContent = "Copied!";
        } catch {
          btn.textContent = "Press Ctrl+C";
        }
        setTimeout(() => (btn.textContent = "Copy"), 1800);
      });
      host.appendChild(btn);
      buttons.push(btn);
    });
    return () => buttons.forEach((b) => b.remove());
  }, [selector]);
  return <p className="sr-only" aria-live="polite" />;
}
