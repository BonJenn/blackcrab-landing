"use client";

import { useShowcase } from "./Showcase";
import { Crab } from "./Crab";
import s from "./Home.module.css";

export function HeroArt() {
  const { choose } = useShowcase();
  return (
    <div className={s.art}>
      <svg
        aria-hidden="true"
        className={s.trails}
        viewBox="0 0 1440 540"
        preserveAspectRatio="none"
        fill="none"
      >
        <g
          stroke="#b8b6bf"
          strokeWidth="1.8"
          strokeDasharray="5 8"
          strokeLinecap="round"
        >
          <path d="M-20 320C25 266 107 310 119 247C129 198 55 209 84 249C112 295 172 235 180 200" />
          <path d="M1464 94C1400 60 1338 61 1331 106C1326 142 1383 136 1364 99C1344 58 1266 93 1254 126" />
          <path d="M-12 463C74 510 147 407 203 444C244 471 185 503 186 456C186 422 221 410 256 416" />
          <path d="M1460 341C1392 309 1339 363 1348 406C1358 457 1423 422 1383 393C1346 367 1284 408 1243 418" />
        </g>
      </svg>
      <a
        href="#crabs"
        title="Customize the coral crab"
        onClick={() =>
          choose({ color: "Coral", face: "Sunny", pose: "Working" })
        }
        className={s.coral}
      >
        <svg
          aria-hidden="true"
          className={s.lines}
          viewBox="0 0 52 44"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
        >
          <path d="M32 34 12 27M39 23 24 6M47 17 45 4" />
        </svg>
        <Crab color="Coral" pose="Working" />
      </a>
      <a
        href="#crabs"
        title="Customize the violet crab"
        onClick={() =>
          choose({ color: "Violet", face: "Curious", pose: "Thinking" })
        }
        className={s.violet}
      >
        <svg
          aria-hidden="true"
          className={s.bubble}
          viewBox="0 0 66 49"
          fill="white"
        >
          <path
            d="M14 33C-11 12 14 1 32 2C66 0 76 32 44 37Q32 40 24 37L10 46Z"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {[21, 32, 43].map((x) => (
            <circle key={x} cx={x} cy="20" r="3" fill="currentColor" />
          ))}
        </svg>
        <Crab color="Violet" face="Curious" pose="Thinking" />
      </a>
      <a
        href="#crabs"
        title="Customize the mint crab"
        onClick={() =>
          choose({ color: "Mint", face: "Wink", pose: "Thinking" })
        }
        className={s.mint}
      >
        <Crab color="Mint" face="Wink" pose="Thinking" />
      </a>
      <a
        href="#crabs"
        title="Customize the honey crab"
        onClick={() =>
          choose({ color: "Honey", face: "Sunny", pose: "Sleeping" })
        }
        className={s.honey}
      >
        <Crab color="Honey" pose="Sleeping" />
      </a>
      <svg aria-hidden="true" className={s.sparkles} viewBox="0 0 1440 540">
        <g stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
          <path
            fill="#ffda5b"
            d="M320 61q1 17 16 19-15 2-16 20-2-18-18-20 16-2 18-19Z"
          />
          <path
            fill="#ffda5b"
            d="M1083 324q2 21 20 23-18 2-20 25-3-23-21-25 18-2 21-23Z"
          />
          <path
            fill="#fff"
            d="M1111 315q2 10 11 11-10 1-11 11-1-10-10-11 9-1 10-11Z"
          />
          <path
            fill="#fff"
            d="M164 370q1 13 13 14-12 1-13 14-1-13-13-14 12-1 13-14Z"
          />
        </g>
      </svg>
    </div>
  );
}
