"use client";

import { useEffect, useRef, useState } from "react";
import { Mic, Volume2, Square } from "lucide-react";
import { Crab } from "./Crab";
import s from "./Home.module.css";

const reply =
  "All 12 cart tests passed. The cart now keeps your items when you refresh.";
const bars = [
  3, 5, 8, 4, 6, 15, 23, 13, 7, 11, 18, 26, 35, 20, 18, 6, 9, 5, 7, 12, 18, 22,
  13, 6, 4, 10, 24, 32, 19, 7, 4, 12, 22, 15, 10, 4, 8, 5, 3,
];

export function Voice() {
  const speaking = useRef<SpeechSynthesisUtterance | null>(null);
  const [state, setState] = useState<"ready" | "playing" | "error">("ready");
  useEffect(
    () => () => {
      if (speaking.current) window.speechSynthesis.cancel();
    },
    [],
  );
  function listen() {
    if (speaking.current) {
      speaking.current = null;
      window.speechSynthesis.cancel();
      setState("ready");
      return;
    }
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      setState("error");
      return;
    }
    const sample = new SpeechSynthesisUtterance(reply);
    sample.lang = "en-US";
    sample.onend = sample.onerror = (event: SpeechSynthesisEvent) => {
      if (speaking.current === sample) {
        speaking.current = null;
        setState(event.type === "error" ? "error" : "ready");
      }
    };
    speaking.current = sample;
    setState("playing");
    window.speechSynthesis.speak(sample);
  }
  return (
    <div className={s.voice} data-speaking={state === "playing"}>
      <div className={s.prompt}>
        <div aria-hidden="true">
          <Mic size={17} />
          {bars.map((height, i) => (
            <i key={i} style={{ height }} />
          ))}
        </div>
        How did the cart tests go?
      </div>
      <div className={s.answer}>
        <span>
          <Crab color="Mint" face="Wink" />
        </span>
        <p>{reply}</p>
        <button type="button" onClick={listen}>
          {state === "playing" ? (
            <>
              <Square size={13} fill="currentColor" /> Stop
            </>
          ) : (
            <>
              <Volume2 size={16} /> Hear example
            </>
          )}
        </button>
        {state === "error" && (
          <small role="status">Your browser couldn’t play this reply.</small>
        )}
      </div>
    </div>
  );
}
