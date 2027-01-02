import Link from "next/link";
import Image from "next/image";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  AudioLines,
  Download,
  Monitor,
  Smartphone,
  Terminal,
} from "lucide-react";
import { CollabIllustration } from "./CollabIllustration";
import { DownloadLink } from "./DownloadLink";
import { PhoneCarousel } from "./PhoneCarousel";
import { IdeScene, PaneScene, WindowsScene } from "./Scenes";
import {
  APP_REPO_URL,
  Footer,
  IOS_APP_URL,
  LINUX_DOWNLOAD_URL,
  MAC_DOWNLOAD_URL,
  WINDOWS_DOWNLOAD_URL,
} from "./site";
import { Crab } from "./home/Crab";
import { MacButton } from "./home/Download";
import { HeroArt } from "./home/HeroArt";
import { Mission } from "./home/Mission";
import { Providers } from "./home/Providers";
import { Showcase } from "./home/Showcase";
import { Studio } from "./home/Studio";
import { Voice } from "./home/Voice";
import { Workspace } from "./home/Workspace";
import s from "./home/Home.module.css";

const platforms = [
  {
    name: "macOS",
    platform: "macos",
    type: "Apple silicon",
    icon: Monitor,
    href: MAC_DOWNLOAD_URL,
  },
  {
    name: "Windows",
    platform: "windows",
    type: "x64",
    icon: Monitor,
    href: WINDOWS_DOWNLOAD_URL,
  },
  {
    name: "Linux",
    platform: "linux",
    type: "x64 · AppImage",
    icon: Terminal,
    href: LINUX_DOWNLOAD_URL,
  },
];

export default function Home() {
  return (
    <div className={s.home}>
      <header className={s.nav}>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <Link href="/" aria-label="Blackcrab home" className={s.brand}>
          <Image src="/blackcrab_logo.png" width={35} height={32} alt="" />
          blackcrab
        </Link>
        <nav aria-label="Main navigation">
          <a href="#features">Features</a>
          <a href="#ios">Mobile</a>
          <Link href="/docs">Docs</Link>
          <Link href="/changelog">Changelog</Link>
        </nav>
        <a href="#download" className={s.navDownload}>
          Download <ArrowDownToLine size={16} strokeWidth={2.3} />
        </a>
      </header>
      <Showcase>
        <main id="content">
          <section className={s.hero} aria-labelledby="intro">
            <HeroArt />
            <Link
              className={s.news}
              href="/blog/blackcrab-0-4-12-subagents-and-voice"
            >
              <span>Preview</span> Crabs &amp; voice in 0.4.12{" "}
              <ArrowRight size={14} />
            </Link>
            <h1 id="intro">
              Your coding agents,
              <br />
              all in{" "}
              <span>
                one place.
                <svg
                  viewBox="0 0 400 24"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 19C82 2 256-2 396 14C399 14 400 19 395 19C268 10 136 9 6 24C0 25-1 20 4 19Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
            </h1>
            <p>
              Run Claude, Codex, and Gemini side by side. Give each agent a
              crab, talk through changes, and review code from your phone.
            </p>
            <div className={s.actions}>
              <MacButton
                mac={MAC_DOWNLOAD_URL}
                windows={WINDOWS_DOWNLOAD_URL}
                linux={LINUX_DOWNLOAD_URL}
                ios={IOS_APP_URL}
              />
              <a className={s.github} href={APP_REPO_URL}>
                <svg
                  viewBox="0 0 16 16"
                  width="20"
                  height="20"
                  aria-hidden="true"
                  fill="currentColor"
                >
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82A7.5 7.5 0 0 1 8 3.86c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
                </svg>
                View on GitHub
              </a>
            </div>
            <small>
              Free &amp; open source <i>·</i> macOS, Windows &amp; Linux
            </small>
          </section>

          <Mission />
          <Providers />
          <section id="crabs" tabIndex={-1} className={s.feature}>
            <div className={s.copy}>
              <span className={s.label}>
                <span className={s.mascot}>
                  <Crab color="Coral" face="Wink" />
                </span>{" "}
                Agent crabs · 0.4.12 preview
              </span>
              <h2>Who’s doing what?</h2>
              <p>
                Give a project its own color or pick a face for each agent. A
                working crab dances, a thinking one tilts, and an idle one
                drifts off to sleep.
              </p>
              <p>
                Mission Control groups active subagents under the conversation
                that started them, even across computers. Click a crab to follow
                its work.
              </p>
              <Link href="/docs#crabs">
                Customize your crabs <ArrowRight size={16} />
              </Link>
            </div>
            <Studio />
          </section>
          <section id="voice" className={s.feature}>
            <div className={s.copy}>
              <span className={s.label}>
                <AudioLines size={19} /> Desktop voice · 0.4.12 preview
              </span>
              <h2>Talk it through.</h2>
              <p>
                Dictate a prompt, check the draft and send it. Have Blackcrab
                read the answer aloud while you stay focused on the code.
              </p>
              <p>
                On Mac, Blackcrab Live can guide you through a window you share.
                You approve each action. Window guidance requires your own
                OpenAI key and may incur charges.
              </p>
              <Link href="/docs#voice">
                Explore voice <ArrowRight size={16} />
              </Link>
            </div>
            <Voice />
          </section>
          <Workspace
            scenes={[
              <PaneScene key="panes" />,
              <IdeScene key="ide" />,
              <CollabIllustration key="pairing" />,
              <WindowsScene key="windows" />,
            ]}
          />
          <section id="ios" className={s.feature}>
            <div className={s.copy}>
              <span className={s.label}>
                <Smartphone size={18} /> iPhone &amp; iPad
              </span>
              <h2>Step away from your desk.</h2>
              <p>
                Check a diff, answer a question or approve the next command from
                your phone. Your code and provider accounts stay on your
                computer.
              </p>
              <a
                href={IOS_APP_URL}
                aria-label="Download Blackcrab on the App Store"
              >
                <Image
                  src="/badges/download-on-the-app-store.svg"
                  alt="Download on the App Store"
                  width={147}
                  height={49}
                  unoptimized
                />
              </a>
              <small>
                Android coming soon.{" "}
                <Link href="/docs#mobile">
                  How remote access works <ArrowUpRight size={13} />
                </Link>
              </small>
            </div>
            <div className={s.phones}>
              <PhoneCarousel />
            </div>
          </section>
          <section id="download" className={s.download}>
            <span>
              <Crab color="Violet" face="Starry" pose="Working" />
            </span>
            <h2>Get Blackcrab.</h2>
            <p>Free and open source. Bring your own provider accounts.</p>
            <div>
              {platforms.map(({ name, platform, type, href, icon: Icon }) => (
                <DownloadLink key={platform} href={href} platform={platform}>
                  <Icon size={23} />
                  <span>
                    {name}
                    <small>v0.4.11 · {type}</small>
                  </span>
                  <Download size={18} />
                </DownloadLink>
              ))}
            </div>
            <a href={IOS_APP_URL}>
              iPhone &amp; iPad <ArrowUpRight size={15} />
            </a>
            <Link href="/releases">
              All releases <ArrowRight size={15} />
            </Link>
          </section>
        </main>
      </Showcase>
      <Footer />
    </div>
  );
}
