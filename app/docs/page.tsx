import type { Metadata } from "next";
import Link from "next/link";
import {
  DISCUSSIONS_URL,
  Footer,
  IOS_APP_URL,
  ISSUES_URL,
  Nav,
  PRIVACY_POLICY_URL,
  PRIVACY_URL,
  SECURITY_URL,
} from "../site";

export const metadata: Metadata = {
  title: "Blackcrab Documentation",
  description:
    "Set up Blackcrab, customize your crabs, follow subagents, use voice controls and troubleshoot your workspace.",
};

export default function DocsPage() {
  return (
    <main className="flex-1 w-full">
      <Nav />
      <section id="content" className="mx-auto max-w-6xl px-6 pt-16 pb-20 sm:pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-10 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-20">
            <span className="text-xs font-mono uppercase tracking-wider text-accent">
              Documentation
            </span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight">
              Using Blackcrab
            </h1>
            <p className="mt-4 text-muted leading-relaxed">
              Start a conversation, find your agents and get help with the
              desktop workspace.
            </p>
            <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted lg:grid">
              {docLinks.map(([label, href]) => (
                <a key={href} href={href} className="hover:text-foreground transition">
                  {label}
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-6">
            <DocSection id="getting-started" number="01" title="Getting started">
              <ol className="space-y-4 text-muted leading-relaxed list-decimal pl-5">
                <li>
                  Download the installer for your computer and open Blackcrab.
                  On a Mac, move it to Applications first. Windows may show a
                  warning because the installer is unsigned.
                </li>
                <li>
                  Blackcrab prepares the background service and opens the new
                  workspace automatically. If startup fails, use the recovery
                  screen to inspect the error and retry.
                </li>
                <li>
                  Follow the workspace setup steps to connect an available agent
                  provider. Provider sign-in and usage billing remain separate
                  from the Blackcrab app.
                </li>
                <li>
                  Choose a project directory and create or open an agent thread.
                  Git, terminals and approvals are available in the workspace.
                </li>
                <li>
                  Use the Blackcrab app menu for background-service controls and
                  app updates. Keep existing app data when upgrading.
                </li>
              </ol>
            </DocSection>

            <DocSection id="requirements" number="02" title="Requirements">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border rounded-xl overflow-hidden">
                <RequirementCard
                  title="Released app"
                  body="Blackcrab 0.4.11 runs on Apple silicon Macs, Windows x64 and Linux x64. An older build is available for Intel Macs."
                />
                <RequirementCard
                  title="Local development"
                  body="Use the pinned toolchain and build instructions in the repository. The Mac release combines a native launcher, an Electron workspace and a background-service host."
                />
                <RequirementCard
                  title="Experience level"
                  body="The project is early and aimed at people comfortable with coding agents, local repositories, shells and developer tools."
                />
              </div>
            </DocSection>

            <DocSection id="crabs" number="03" title="Crabs and subagents">
              <div className="space-y-5">
                <div>
                  <h3 className="mb-2 font-medium">Change a crab’s color</h3>
                  <ol className="list-decimal space-y-2 pl-5 text-muted leading-relaxed">
                    <li>
                      Click the crab beside a conversation title, or right-click
                      a thread in the sidebar and choose <strong>Customize crab</strong>.
                    </li>
                    <li>
                      Under <strong>Shell color</strong>, choose <strong>This agent</strong>{" "}
                      for one thread or <strong>Project default</strong> for the
                      whole project. Threads with their own colors keep them.
                    </li>
                    <li>
                      Pick a color and an expression, then click <strong>Done</strong>.
                      The expression belongs to that thread. Your choices stay on this device.
                    </li>
                  </ol>
                </div>
                <p className="text-muted leading-relaxed">
                  To match the project again, select <strong>This agent</strong> and
                  click <strong>Use project color</strong>. For standard icons, turn
                  off <strong>Crab icons</strong> in Mission Control. Your choices
                  will be there when you turn them back on.
                </p>
                <div>
                  <h3 className="mb-2 font-medium">Follow delegated work · 0.4.12 preview</h3>
                  <p className="text-muted leading-relaxed">
                    Open <strong>Mission Control → Subagents</strong> in the sidebar.
                    Active subagents appear under their parent conversations.
                    Search for a project, branch or task, or filter by the computer
                    running the subagent. Click its crab to open the thread.
                  </p>
                  <p className="mt-3 text-muted leading-relaxed">
                    Only visible subagent threads on connected computers appear here.
                    Finished runs leave the list. Open <strong>Inbox</strong> to
                    find main conversations and requests for approval.
                  </p>
                </div>
                <p className="text-muted leading-relaxed">
                  Working crabs dance, waiting crabs tilt and idle crabs sleep.
                  If a crab needs your input, it holds still. To pause the
                  animations, turn on Reduce Motion in your system settings.
                </p>
              </div>
            </DocSection>

            <DocSection id="voice" number="04" title="Voice on desktop · 0.4.12 preview">
              <div className="space-y-5">
                <div>
                  <h3 className="mb-2 font-medium">Dictate a message</h3>
                  <ol className="list-decimal space-y-2 pl-5 text-muted leading-relaxed">
                    <li>
                      Open <strong>Settings → Voice → Send microphone audio to</strong>.
                      Choose the computer that should transcribe your audio. This
                      applies even when your conversation runs on another computer.
                      Select <strong>Off</strong> to stop sending audio there.
                    </li>
                    <li>
                      In a conversation, click the microphone beside Send. Allow
                      microphone access and download a transcription model on
                      the selected computer if prompted.
                    </li>
                    <li>Stop recording, edit the draft and click <strong>Send</strong>.</li>
                  </ol>
                  <p className="mt-3 text-muted leading-relaxed">
                    If you turn on <strong>Clean up transcripts with a provider</strong>,
                    Blackcrab sends the transcript and nearby draft text to the
                    selected provider for editing.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 font-medium">Listen to replies</h3>
                  <p className="text-muted leading-relaxed">
                    Hover over a finished reply and click its speaker to hear it once.
                    Use the speaker beside the microphone to read new replies aloud
                    in the open thread. The square stops playback. Switching threads
                    turns off automatic reading. Playback uses a local system voice.
                  </p>
                </div>
                <div>
                  <h3 className="mb-2 font-medium">Get help with a Mac window</h3>
                  <p className="text-muted leading-relaxed">
                    On macOS 14 or later, click the menu bar waveform and choose{" "}
                    <strong>Open Blackcrab Live</strong>. Select <strong>Find windows</strong>{" "}
                    and choose a window without sensitive content. Leave the API key
                    blank for preview only. For directions, enter your own OpenAI API
                    key before clicking <strong>Start Live</strong>.
                  </p>
                  <p className="mt-3 text-muted leading-relaxed">
                    Each direction sends a snapshot of the window to OpenAI and may
                    incur charges. Turn on <strong>Read aloud</strong>, clear any
                    draft, then enable <strong>Hands-free</strong> and confirm.
                    Live sends speech after a pause, so nearby voices can trigger
                    requests. The microphone pauses while Live answers. You approve
                    each action. Choose <strong>Stop Live</strong> to end sharing.
                  </p>
                </div>
              </div>
            </DocSection>

            <DocSection id="privacy-security" number="05" title="Privacy and security">
              <ul className="space-y-3 text-muted leading-relaxed list-disc pl-5">
                <li>
                  Local work runs through the host on your computer. Blackcrab
                  uses network connections for account services and remote access.
                </li>
                <li>
                  Agent providers, tools and commands can send data to external
                  services. Review your provider settings and approval requests
                  before granting access to sensitive repositories.
                </li>
                <li>
                  Conversations, project paths, attachments and command output
                  can contain sensitive information. Treat saved workspace data
                  and exported files accordingly.
                </li>
                <li>
                  Blackcrab is not a sandbox. Agents and terminals can use the
                  permissions of your local user account to work with files,
                  Git repositories and other developer tools.
                </li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={PRIVACY_POLICY_URL}
                  className="rounded-md border border-border px-4 py-2 text-sm font-medium hover:border-foreground/40 transition"
                >
                  Privacy policy
                </Link>
                <a
                  href={PRIVACY_URL}
                  className="rounded-md border border-border px-4 py-2 text-sm font-medium hover:border-foreground/40 transition"
                >
                  Desktop privacy notes
                </a>
                <a
                  href={SECURITY_URL}
                  className="rounded-md border border-border px-4 py-2 text-sm font-medium hover:border-foreground/40 transition"
                >
                  Security model
                </a>
              </div>
            </DocSection>

            <DocSection id="troubleshooting" number="06" title="Troubleshooting">
              <div className="grid grid-cols-1 gap-px bg-border rounded-xl overflow-hidden">
                <TroubleCard
                  title="Claude Code CLI was not found"
                  body={
                    <>
                      Run <InlineCode>claude --version</InlineCode> in your
                      terminal. If it fails, install Claude Code and make sure
                      the <InlineCode>claude</InlineCode> executable is available
                      from your shell path.
                    </>
                  }
                />
                <TroubleCard
                  title="Claude Code is installed but not authenticated"
                  body={
                    <>
                      Run <InlineCode>claude auth status</InlineCode>. If
                      needed, sign in with{" "}
                      <InlineCode>claude auth login --claudeai</InlineCode> or
                      use the Console billing login flow.
                    </>
                  }
                />
                <TroubleCard
                  title="Projects or threads are missing"
                  body={
                    <>
                      Select the environment and project where the thread was created.
                      Leave existing app data in place while diagnosing a
                      missing conversation.
                    </>
                  }
                />
                <TroubleCard
                  title="The workspace does not open"
                  body="Read the startup error, then use the retry or service controls. If it continues to fail, report the exact message and app version. Do not delete workspace data or change cache permissions as a first troubleshooting step."
                />
                <TroubleCard
                  title="Updater or download issues"
                  body="Installers and updater artifacts are published through GitHub Releases. If the in-app update fails, download the latest release manually."
                />
              </div>
              <p className="mt-5 text-sm text-muted leading-relaxed">
                Use Discussions for setup questions, ideas, and general help.
                Use Issues for reproducible bugs.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={DISCUSSIONS_URL}
                  className="rounded-md bg-accent text-white px-4 py-2 text-sm font-medium hover:bg-accent/90 transition"
                >
                  Ask in Discussions
                </a>
                <a
                  href={ISSUES_URL}
                  className="rounded-md border border-border px-4 py-2 text-sm font-medium hover:border-foreground/40 transition"
                >
                  Open a GitHub issue
                </a>
              </div>
            </DocSection>

            <DocSection id="mobile" number="07" title="Blackcrab Remote for iPhone and iPad">
              <p className="text-muted leading-relaxed">
                The Blackcrab iPhone and iPad app is available on the{" "}
                <a href={IOS_APP_URL} className="underline">App Store</a>.
                An Android app is coming soon.
              </p>
              <p className="mt-4 text-muted leading-relaxed">
                The mobile app connects to an authorized Blackcrab environment.
                Keep the host Mac running and use Settings → Sharing &amp; access
                in the desktop workspace to configure access. Some remote
                workflows and notifications are still being validated.
              </p>
            </DocSection>

            <DocSection id="known-limitations" number="08" title="Known limitations">
              <ul className="space-y-3 text-muted leading-relaxed list-disc pl-5">
                <li>
                  Blackcrab is pre-1.0 software. Expect behavior and packaging
                  details to change.
                </li>
                <li>
                  Windows and Linux update themselves from 0.4.5 on. Windows
                  users on 0.4.4 should install the current version manually. The
                  Windows installer is unsigned.
                </li>
                <li>
                  Finish active work before updating. A service upgrade can stop
                  running agents. Conversations and settings are kept.
                </li>
                <li>
                  The update button in Mac versions 0.4.2 and 0.4.3 does not work.
                  To install 0.4.11 manually, download
                  the DMG, quit Blackcrab and replace it in Applications. Your
                  conversations and settings are kept.
                </li>
                <li>
                  Desktop and mobile updates ship separately. Some features
                  may reach one platform before the other.
                </li>
                <li>
                  Agent providers have their own setup, authentication and usage
                  requirements. Blackcrab does not replace those accounts or
                  subscriptions.
                </li>
                <li>
                  Private one-on-one setup support is not part of the current
                  project scope.
                </li>
                <li>
                  Only run Blackcrab on machines and repositories where local
                  developer-tool access is acceptable.
                </li>
              </ul>
            </DocSection>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

const docLinks: Array<[string, string]> = [
  ["Getting started", "#getting-started"],
  ["Requirements", "#requirements"],
  ["Crabs and subagents", "#crabs"],
  ["Voice on desktop", "#voice"],
  ["Privacy and security", "#privacy-security"],
  ["Troubleshooting", "#troubleshooting"],
  ["Blackcrab Remote", "#mobile"],
  ["Known limitations", "#known-limitations"],
];

function DocSection({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-xl border border-border bg-white/[0.02] p-6 sm:p-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs text-accent">{number}</span>
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

function RequirementCard({ title, body }: { title: string; body: string }) {
  return (
    <article className="bg-background p-5">
      <h3 className="font-medium mb-2">{title}</h3>
      <p className="text-sm text-muted leading-relaxed">{body}</p>
    </article>
  );
}

function TroubleCard({
  title,
  body,
}: {
  title: string;
  body: React.ReactNode;
}) {
  return (
    <article className="bg-background p-5">
      <h3 className="font-medium mb-2">{title}</h3>
      <p className="text-sm text-muted leading-relaxed">{body}</p>
    </article>
  );
}

function InlineCode({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded border border-border bg-white/[0.04] px-1.5 py-0.5 font-mono text-[0.9em] text-foreground">
      {children}
    </code>
  );
}
