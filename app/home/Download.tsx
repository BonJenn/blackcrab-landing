"use client";

import { useEffect, useRef } from "react";
import { ChevronDown, Monitor, Smartphone, Terminal } from "lucide-react";
import { DownloadLink } from "../DownloadLink";
import s from "./Home.module.css";

export function MacButton({
  mac,
  windows,
  linux,
  ios,
}: {
  mac: string;
  windows: string;
  linux: string;
  ios: string;
}) {
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const current = menu.current!;
    const close = (e: Event) => {
      if (!current.contains(e.target as Node)) current.open = false;
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, []);
  return (
    <div className={s.split}>
      <DownloadLink href={mac} platform="macos" className={s.mac}>
        <svg
          width="19"
          height="21"
          viewBox="0 0 24 26"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M17.1 1c.2 2-1.6 5.4-5.1 5.3C11.6 3.9 14.3 1.1 17.1 1Zm4.7 8c-1.2-1.7-3.1-2.5-5-2.5-2 0-3.6 1.2-4.8 1.2-1.1 0-2.8-1.1-4.6-1.1C4 6.6 1 9.6 1.8 15c.5 3.8 3.7 10 6.4 10 1.6 0 2.3-1 4.4-1s2.8 1 4.4 1c2 0 4.4-3.7 5.2-6.2-4.8-2-5.1-7.1-.4-9.8Z" />
        </svg>
        Download for Mac
      </DownloadLink>
      <details
        ref={menu}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }}
      >
        <summary aria-label="Other downloads">
          <ChevronDown size={17} />
        </summary>
        <div className={s.dropdown}>
          <DownloadLink platform="windows" href={windows}>
            <Monitor size={17} /> Windows <small>x64</small>
          </DownloadLink>
          <DownloadLink platform="linux" href={linux}>
            <Terminal size={17} /> Linux <small>x64</small>
          </DownloadLink>
          <a href={ios}>
            <Smartphone size={17} /> iPhone &amp; iPad
          </a>
        </div>
      </details>
    </div>
  );
}
