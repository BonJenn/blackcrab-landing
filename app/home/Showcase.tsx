"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Face, Pose, Shell } from "./Crab";

type Example = { color: Shell; face: Face; pose: Pose };
const ShowcaseContext = createContext<{
  example: Example;
  choose: (crab: Example) => void;
  paused: boolean;
  pause: (paused: boolean) => void;
} | null>(null);

export function Showcase({ children }: { children: ReactNode }) {
  const [example, choose] = useState<Example>({
    color: "Coral",
    face: "Sunny",
    pose: "Working",
  });
  const [paused, pause] = useState(false);
  return (
    <ShowcaseContext.Provider value={{ example, choose, paused, pause }}>
      {children}
    </ShowcaseContext.Provider>
  );
}

export function useShowcase() {
  const state = useContext(ShowcaseContext);
  if (!state) throw new Error("Showcase controls require a Showcase parent");
  return state;
}
