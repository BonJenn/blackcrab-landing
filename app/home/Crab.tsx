// The palette and drawing follow the desktop and iOS thread icons in
// BonJenn/blackcrab, managed-desktop/patches/crabs/crab.ts.
import styles from "./Crab.module.css";

export const shells = {
  Coral: ["#ff7467", "#db3f50", "#ffb198"],
  Tangerine: ["#ff9945", "#e55b2e", "#ffd28a"],
  Honey: ["#ffd357", "#ed9525", "#fff29a"],
  Mint: ["#55dbb2", "#159e8b", "#aeffdc"],
  Sky: ["#64c6ff", "#3878de", "#b6edff"],
  Violet: ["#b899ff", "#8156da", "#e2cfff"],
  Rose: ["#ff94cb", "#dc4891", "#ffd0e6"],
  Pebble: ["#a5b5c9", "#63718b", "#dee9f6"],
} as const;
export const faces = [
  "Sunny",
  "Wink",
  "Dreamy",
  "Curious",
  "Starry",
  "Scout",
] as const;
export type Shell = keyof typeof shells;
export type Face = (typeof faces)[number];
export type Pose = "Working" | "Thinking" | "Done" | "Sleeping" | "Still";

export function Crab({
  color,
  face = "Sunny",
  pose = "Still",
}: {
  color: Shell;
  face?: Face;
  pose?: Pose;
}) {
  const [base, shade, light] = shells[color];
  const asleep = pose === "Sleeping";
  const ink = "#201c30";
  const legs = "M19 34Q9 32 4 40M22 40Q10 40 9 47M26 43Q16 46 17 51";
  const side = (
    <>
      <g transform={asleep || pose === "Done" ? "translate(0 7)" : undefined}>
        <g className={styles.claw}>
          <path d="M17 33Q7 34 9 23" strokeWidth="7" />
          <path d="M17 33Q7 34 9 23" stroke={base} strokeWidth="3" />
          <path
            fill={base}
            d="M9 26C-1 24 0 12 5 9Q7 8 8 11L11 16 14 10Q15 8 17 10C23 16 19 27 9 26Z"
          />
          <path
            fill={shade}
            stroke="none"
            d="M4 19Q10 26 18 18C17 26 6 27 4 19Z"
          />
          <path stroke={light} d="M5 14L5 16" />
        </g>
      </g>
      <path d={legs} strokeWidth="6" />
      <path d={legs} stroke={base} strokeWidth="2.5" />
    </>
  );
  function eye(left: boolean) {
    const closed = asleep || face === "Dreamy";
    const pupil =
      face === "Curious" ? 2 : face === "Scout" ? (left ? 1 : -1) : 0;
    return (
      <g
        transform={`translate(${left ? 22 : 42} ${face === "Curious" && left ? 18 : 20})`}
      >
        <circle r="10" fill={base} />
        <circle r="7.6" fill="#fffdf6" stroke="none" />
        {closed || (face === "Wink" && !left) ? (
          <path
            d={closed ? "M-4 0Q0 5 4 0" : "M-4 2Q0 -4 4 2"}
            strokeWidth="2.6"
          />
        ) : (
          <g transform={`translate(${pupil} 0)`} stroke="none">
            <ellipse rx="5.3" ry="6.3" fill={ink} />
            {face === "Starry" ? (
              <path
                fill="#fff4a6"
                d="M0 -5L1.6 -1.6 5 0 1.6 1.6 0 5 -1.6 1.6 -5 0 -1.6 -1.6Z"
              />
            ) : (
              <circle cx="-1.6" cy="-2.3" r="1.8" fill="white" />
            )}
          </g>
        )}
        {!asleep && face === "Scout" && (
          <path d={left ? "M-5 -7L5 -4" : "M5 -7L-5 -4"} strokeWidth="3.5" />
        )}
      </g>
    );
  }

  return (
    <svg
      aria-hidden="true"
      className={styles.crab}
      data-pose={pose}
      viewBox="0 0 64 56"
      fill="none"
      stroke={ink}
      strokeWidth="2.2"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {side}
      <g transform="translate(64 0) scale(-1 1)">{side}</g>
      <path
        fill={base}
        d="M11 34C11 24 18 19 32 19S53 24 53 34C53 45 45 48 32 48S11 45 11 34Z"
      />
      <path
        fill={shade}
        stroke="none"
        d="M13 36Q15 43 32 43T51 36Q50 47 32 47T13 36Z"
      />
      {eye(true)}
      {eye(false)}
      <path d="M17 34H21M43 34H47" stroke={light} strokeWidth="3.3" />
      {asleep || face === "Curious" ? (
        <ellipse cx="32" cy="36" rx="2.8" ry="3.4" fill={ink} stroke="none" />
      ) : face === "Sunny" || face === "Starry" ? (
        <>
          <path fill="#58263a" d="M26 33Q32 35 38 33C37 43 27 43 26 33Z" />
          <path stroke="#ff9392" d="M30 38Q32 37 34 38" />
        </>
      ) : (
        <path strokeWidth="2.6" d="M27 34Q32 40 37 34" />
      )}
      {asleep && (
        <>
          <path strokeWidth="4.5" d="M47 4H55L47 12H55" />
          <path stroke={light} strokeWidth="2" d="M47 4H55L47 12H55" />
        </>
      )}
    </svg>
  );
}
