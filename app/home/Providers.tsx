import Image from "next/image";
import s from "./Home.module.css";
const providers: {
  name: string;
  note: string;
  logo: string;
  badge?: string;
  strip?: boolean;
  stripLabel?: string;
}[] = [
  {
    name: "Claude",
    logo: "claude",
    strip: true,
    note: "Claude models, including Claude Code.",
  },
  {
    name: "Codex",
    logo: "openai",
    strip: true,
    stripLabel: "OpenAI Codex",
    note: "GPT models through Codex.",
  },
  {
    name: "Gemini",
    logo: "gemini",
    strip: true,
    note: "Through Antigravity. Sign in with a Google account, a Gemini API key or Vertex AI.",
  },
  {
    name: "Muse",
    logo: "muse",
    strip: true,
    stripLabel: "Meta Muse",
    note: "Meta’s Muse models through Muse Code, signed in with muse login.",
  },
  {
    name: "Grok",
    logo: "grok",
    strip: true,
    note: "Grok models through the Grok agent.",
  },
  {
    name: "Cursor",
    logo: "cursor",
    strip: true,
    note: "Models from your Cursor account.",
  },
  {
    name: "OpenCode",
    logo: "opencode",
    strip: true,
    note: "Point it at hosted models or models running on your machine.",
  },
  {
    name: "Pi",
    logo: "pi",
    note: "A lightweight coding agent you can enable.",
  },
  { name: "Kiro", logo: "kiro", note: "Kiro’s agent.", badge: "Early access" },
  {
    name: "Local models",
    logo: "local",
    note: "Run models locally through OpenCode, or any agent you add that speaks the Agent Client Protocol.",
  },
  {
    name: "Any ACP agent",
    logo: "acp",
    note: "Add an agent from the ACP Registry, or run your own with a local command.",
  },
];
export function Providers() {
  return (
    <section id="models" className={s.providers} aria-label="Supported agents">
      <ul>
        {providers
          .filter((p) => p.strip)
          .map((p) => (
            <li key={p.name}>
              <Image
                src={`/providers/${p.logo}.svg`}
                alt=""
                width={23}
                height={23}
                unoptimized
              />
              {p.stripLabel ?? p.name}
            </li>
          ))}
      </ul>
      <details>
        <summary>All providers &amp; local models</summary>
        <dl>
          {providers.map((p) => (
            <div key={p.name}>
              <dt>
                <Image
                  src={`/providers/${p.logo}.svg`}
                  alt=""
                  width={19}
                  height={19}
                  unoptimized
                />
                {p.name}
                {p.badge && <small>{p.badge}</small>}
              </dt>
              <dd>{p.note}</dd>
            </div>
          ))}
        </dl>
        <p>
          Sign in to each provider separately. Usage, billing and terms stay
          with the provider. Names and logos belong to their owners.
        </p>
      </details>
    </section>
  );
}
