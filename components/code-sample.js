"use client";

import { useEffect, useState } from "react";
import styles from "../styles/open-source-case-study.module.css";

const LABELS = { idle: "Copy", copied: "Copied", error: "Press ⌘/Ctrl+C" };

export default function CodeSample({ label, source }) {
  const [state, setState] = useState("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy(event) {
    const code = event.currentTarget.closest("[data-code-sample]").querySelector("code");
    try {
      await navigator.clipboard.writeText(source);
      setState("copied");
    } catch {
      // Clipboard access can be blocked, so select the code for a manual copy.
      window.getSelection().selectAllChildren(code);
      setState("error");
    }
  }

  return (
    <div className={styles.codeSample} data-code-sample>
      <div className={styles.codeHeader}>
        <p>{label}</p>
        <button type="button" onClick={copy} aria-label={`Copy code: ${label}`}>
          <span aria-live="polite">{LABELS[state]}</span>
        </button>
      </div>
      <pre><code>{source}</code></pre>
    </div>
  );
}
