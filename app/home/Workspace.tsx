"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Columns2, CodeXml, Copy, Users } from "lucide-react";
import s from "./Home.module.css";

const modes = [
  {
    id: "panes",
    icon: Columns2,
    title: "Side by side",
    description:
      "Run a migration in one pane while you review the UI in another. Each conversation has its own model, history and composer.",
  },
  {
    id: "ide",
    icon: CodeXml,
    title: "IDE mode",
    description:
      "Watch the editor follow your agent from file to file. Save an edit or select a few lines to include in your next prompt.",
  },
  {
    id: "collaboration",
    icon: Users,
    title: "Model pairing",
    description:
      "Pick a second model to review the first model’s work. The lead gets the feedback and resolves it in the same conversation.",
  },
  {
    id: "windows",
    icon: Copy,
    title: "Multi-window",
    description:
      "Spread your work across displays. Every window stays connected to the same workspace, so changes follow you.",
  },
];

export function Workspace({ scenes }: { scenes: ReactNode[] }) {
  const [selected, select] = useState(0);
  useEffect(() => {
    function sync() {
      const index = modes.findIndex((mode) => "#" + mode.id === location.hash);
      if (index >= 0) select(index);
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return (
    <section className={s.workspace} aria-labelledby="modes-heading">
      <h2 id="modes-heading">See the work as it happens.</h2>
      <div className={s.tabs} role="group" aria-label="Workspace examples">
        {modes.map(({ id, icon: Icon, title }, index) => (
          <button
            type="button"
            key={id}
            id={id}
            aria-pressed={selected === index}
            onClick={() => select(index)}
          >
            <Icon size={17} />
            {title}
          </button>
        ))}
      </div>
      <p aria-live="polite">{modes[selected].description}</p>
      <div className={s.shot}>{scenes[selected]}</div>
      <noscript>
        {modes.slice(1).map(({ id, title, description }) => (
          <p key={id}>
            <b>{title}</b> · {description}
          </p>
        ))}
      </noscript>
    </section>
  );
}
