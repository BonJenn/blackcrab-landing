"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  FolderClosed,
  Laptop,
  LayoutDashboard,
  Monitor,
  PanelLeft,
  Pause,
  Play,
  Radio,
  SquareTerminal,
} from "lucide-react";
import { useShowcase } from "./Showcase";
import { Crab } from "./Crab";
import s from "./Mission.module.css";

const machines = ["MacBook Pro", "Mac mini"];
const agents = [
  {
    title: "Build the cart",
    color: "Coral",
    face: "Sunny",
    model: "Claude",
    logo: "claude",
    machine: 0,
    state: "Running",
    prompt: "Keep the cart in sync when a shopper changes the quantity.",
    reply:
      "The total updates as soon as you change a quantity. I’m checking that the cart survives a page refresh.",
    command: "npm test -- cart",
    result: "✓ 12 cart tests passed",
  },
  {
    title: "Review checkout",
    color: "Violet",
    face: "Curious",
    model: "Codex",
    logo: "openai",
    machine: 1,
    state: "Waiting",
    prompt: "Review the checkout flow for edge cases.",
    reply:
      "A second click can place a duplicate order. I’m waiting for the payment tests before I finish the review.",
    command: "npm test -- checkout",
    result: "Waiting for the payment service",
  },
  {
    title: "Test payments",
    color: "Mint",
    face: "Wink",
    model: "Gemini",
    logo: "gemini",
    machine: 1,
    state: "Running",
    prompt: "Cover declined payments and retries in the test suite.",
    reply:
      "Declined cards now keep the cart intact. I’m testing the retry path with a new card.",
    command: "npm test -- payments",
    result: "✓ 8 payment tests passed",
  },
  {
    title: "Update the docs",
    color: "Honey",
    face: "Starry",
    model: "Claude",
    logo: "claude",
    machine: 0,
    state: "Running",
    prompt: "Write a quick start guide for the new checkout.",
    reply:
      "I added a test order walkthrough and a note on sandbox keys. I’m checking each example against the local app.",
    command: "npm run docs:check",
    result: "✓ 26 links checked",
  },
] as const;

type Agent = (typeof agents)[number];

export function Mission() {
  const [active, open] = useState<Agent | null>(null);
  const [machine, filter] = useState("");
  const { paused, pause } = useShowcase();
  const back = useRef<HTMLButtonElement>(null);
  const group = useRef<HTMLDivElement>(null);
  const shown = agents.filter(
    (agent) => !machine || machines[agent.machine] === machine,
  );
  function select(agent: Agent | null) {
    open(agent);
    requestAnimationFrame(() => {
      if (agent) back.current?.focus({ preventScroll: true });
      else
        group.current
          ?.querySelector<HTMLButtonElement>(
            '[data-name="' + active?.title + '"]',
          )
          ?.focus({ preventScroll: true });
    });
  }
  return (
    <figure
      id="features"
      className={s.preview}
      data-paused={paused || undefined}
    >
      <div className={s.canvas}>
        <div
          className={s.window}
          onKeyDown={(e) => {
            if (active && e.key === "Escape") select(null);
          }}
        >
          <div className={s.sidebar}>
            <div className={s.chrome} aria-hidden="true">
              <i />
              <i />
              <i />
              <PanelLeft size={16} />
            </div>
            <button
              type="button"
              className={s.home}
              aria-pressed={!active}
              onClick={() => select(null)}
            >
              <LayoutDashboard size={17} /> Mission Control
            </button>
            <div className={s.label}>Projects</div>
            <div className={s.folder}>
              <FolderClosed size={16} /> Storefront
            </div>
            {agents.map((agent) => (
              <button
                type="button"
                className={s.link}
                key={agent.title}
                aria-pressed={active === agent}
                onClick={() => {
                  filter("");
                  select(agent);
                }}
              >
                <span>
                  <Crab color={agent.color} face={agent.face} />
                </span>
                {agent.title}
              </button>
            ))}
          </div>
          <div className={s.workspace}>
            <div className={s.topbar}>
              <h2>
                {active ? (
                  <button type="button" ref={back} onClick={() => select(null)}>
                    <ArrowLeft size={18} /> Mission Control
                  </button>
                ) : (
                  <>
                    <LayoutDashboard size={21} /> Mission Control
                  </>
                )}
              </h2>
              <label className={s.machine}>
                <Monitor size={15} />
                <span>{machine || "All computers"}</span>
                <ChevronDown size={14} />
                <select
                  value={machine}
                  aria-label="Filter by computer"
                  onChange={(e) => {
                    filter(e.target.value);
                    open(null);
                  }}
                >
                  <option value="">All computers</option>
                  {machines.map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </label>
            </div>
            {active ? (
              <div className={s.thread}>
                <div>
                  <span>
                    <Crab color={active.color} face={active.face} />
                  </span>
                  <h3>{active.title}</h3>
                  <small>
                    {active.model} · {machines[active.machine]}
                  </small>
                </div>
                <p>{active.prompt}</p>
                <p>{active.reply}</p>
                <code>
                  <SquareTerminal size={16} />
                  {active.command}
                  <span>{active.result}</span>
                </code>
              </div>
            ) : (
              <div className={s.board}>
                <div className={s.parent}>
                  <span>
                    <Radio size={16} /> Subagents <b>{shown.length}</b>
                  </span>
                  <span>
                    Storefront <i>/</i> Ship checkout
                  </span>
                </div>
                <div className={s.cards} ref={group}>
                  {shown.map((agent) => (
                    <button
                      type="button"
                      className={s.card}
                      key={agent.title}
                      data-name={agent.title}
                      onClick={() => select(agent)}
                      aria-label={`Open ${agent.title} with ${agent.model}, ${agent.state}`}
                    >
                      <span
                        className={s.status}
                        data-waiting={agent.state === "Waiting"}
                      >
                        <i />
                        {agent.state}
                        <ArrowUpRight size={15} />
                      </span>
                      <span className={s.avatar}>
                        <Crab
                          color={agent.color}
                          face={agent.face}
                          pose={
                            agent.state === "Waiting" ? "Thinking" : "Working"
                          }
                        />
                      </span>
                      <strong>{agent.title}</strong>
                      <span className={s.model}>
                        <Image
                          src={`/providers/${agent.logo}.svg`}
                          alt=""
                          width={15}
                          height={15}
                          unoptimized
                        />
                        {agent.model}
                      </span>
                      <span className={s.computer}>
                        {agent.machine ? (
                          <Monitor size={14} />
                        ) : (
                          <Laptop size={14} />
                        )}
                        {machines[agent.machine]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <figcaption>
        <span>
          <strong>Mission Control preview</strong> ·{" "}
          {active
            ? "Go back to see the other agents."
            : "Pick a crab to open its thread."}
        </span>
        <button
          type="button"
          onClick={() => pause(!paused)}
          aria-label={paused ? "Play animations" : "Pause animations"}
        >
          {paused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      </figcaption>
    </figure>
  );
}
