"use client";

import { useState } from "react";

/** Decorative motion stays separate from wallet and authorization state. */
export function LiquidBackdrop() {
  const [paused, setPaused] = useState(false);
  return (
    <>
      <div className={`liquid-stage${paused ? " is-paused" : ""}`} aria-hidden="true">
        <div className="liquid-blobs">{Array.from({ length: 7 }, (_, i) => <span key={i} className={`liquid-blob blob-${i}`} />)}</div>
        <div className="liquid-frost" />
        <div className="liquid-sheen" />
      </div>
      <div className="liquid-control">
        <button type="button" aria-label={paused ? "Resume liquid animation" : "Pause liquid animation"} aria-pressed={paused} onClick={() => setPaused(!paused)}>
          {paused ? <span aria-hidden="true">▶</span> : <span aria-hidden="true">Ⅱ</span>}
        </button>
        <span>Liquid motion</span>
      </div>
    </>
  );
}
