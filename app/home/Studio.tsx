"use client";

import { useShowcase } from "./Showcase";
import { Check } from "lucide-react";
import { Crab, faces, shells, type Shell } from "./Crab";
import s from "./Home.module.css";

export function Studio() {
  const { example, choose } = useShowcase();
  const { color, face, pose } = example;
  return (
    <div className={s.studio} aria-label="Try the crab editor" role="group">
      <div
        className={s.stage}
        style={{ backgroundColor: shells[color][0] + "20" }}
      >
        <span>
          <Crab color={color} face={face} pose={pose} />
        </span>
        <strong aria-live="polite">
          {color} · {pose === "Sleeping" ? "Sleeping" : face}
        </strong>
      </div>
      <div className={s.switches}>
        <fieldset>
          <legend>Shell color</legend>
          <div className={s.swatches}>
            {(Object.keys(shells) as Shell[]).map((tone) => (
              <button
                type="button"
                key={tone}
                aria-label={tone}
                title={tone}
                aria-pressed={color === tone}
                onClick={() => choose({ ...example, color: tone })}
              >
                <span style={{ backgroundColor: shells[tone][0] }}>
                  {color === tone && <Check size={15} strokeWidth={3} />}
                </span>
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Expression</legend>
          <div className={s.faces}>
            {faces.map((mood) => (
              <button
                type="button"
                key={mood}
                aria-pressed={face === mood}
                aria-label={mood}
                title={mood}
                onClick={() =>
                  choose({
                    ...example,
                    face: mood,
                    pose: pose === "Sleeping" ? "Working" : pose,
                  })
                }
              >
                <Crab color={color} face={mood} />
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Preview activity</legend>
          <div className={s.poses}>
            {(["Working", "Thinking", "Done", "Sleeping"] as const).map(
              (action) => (
                <button
                  type="button"
                  key={action}
                  aria-pressed={pose === action}
                  onClick={() => choose({ ...example, pose: action })}
                >
                  {action}
                </button>
              ),
            )}
          </div>
        </fieldset>
      </div>
    </div>
  );
}
