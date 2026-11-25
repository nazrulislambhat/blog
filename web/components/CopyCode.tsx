"use client";
import { useEffect } from "react";

/** Adds an accessible "Copy" button to every code block inside the article. */
export default function CopyCode({ selector = "#article-body" }: { selector?: string }) {
  useEffect(() => {
    const root = document.querySelector(selector);
    if (!root) return;
    const buttons: HTMLButtonElement[] = [];
    root.querySelectorAll("pre").forEach((pre) => {
      const host = (pre.closest("figure") ?? pre.parentElement) as HTMLElement;
      host.style.position = "relative";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "Copy";
      btn.setAttribute("aria-label", "Copy code to clipboard");
      btn.className =
        "absolute right-2 top-2 rounded-md border border-[#334155] bg-terminal-bar px-2 py-1 font-mono text-xs text-terminal-text hover:border-enter hover:text-[#4ADE80]";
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
