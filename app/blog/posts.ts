export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type BlogPost = {
  slug: string;
  title: string;
  dek: string;
  category: string;
  displayDate: string;
  readTime: string;
  tags: string[];
  sections: BlogSection[];
};

export type ChangelogEntry = {
  version: string;
  label: string;
  displayDate: string;
  summary: string;
  changes: string[];
};

export const blogPosts: BlogPost[] = [
{
  "slug": "blackcrab-0-4-12-subagents-and-voice",
  "title": "Blackcrab 0.4.12 gives your crabs some moves",
  "dek": "Coming in the next desktop update. Follow a dancing crab into a subagent’s conversation, dictate your next prompt and hear the answer while you keep working.",
  "category": "Feature preview",
  "displayDate": "January 2, 2027",
  "readTime": "2 min read",
  "tags": [
    "Desktop",
    "Subagents",
    "Voice"
  ],
  "sections": [
    {
      "heading": "See who’s running the tests",
      "paragraphs": [
        "Say you ask an agent on your laptop to fix a bug. It sends a subagent on your desktop to run the tests. Open Mission Control and you’ll see that subagent under the conversation that started the job. Click its crab to see the test output.",
        "Mission Control now opens on Subagents. Filter by the computer doing the work or search for a project, task or branch. A subagent leaves the list when it finishes. Open Inbox for your main conversations, questions and approvals."
      ]
    },
    {
      "heading": "Give the test runner a coral shell",
      "paragraphs": [
        "Each crab dances while it works, tilts while it waits, relaxes when it finishes and dozes off when idle. A crab that needs an answer holds still. The animations follow your system’s Reduce Motion setting.",
        "Click the crab beside a conversation title. Choose Project default and pick Mint for the whole project. Then open the test runner’s crab, choose This agent and pick Coral. Your choices stay on this device."
      ]
    },
    {
      "heading": "Ask for a summary out loud",
      "paragraphs": [
        "Click the microphone beside Send and choose which computer should transcribe your voice. Try asking “Which tests failed, and what do they have in common?” Review the draft before you send it.",
        "Hover over a reply and click its speaker to hear it once. To hear new answers as they arrive, turn on the speaker beside the microphone. Blackcrab uses a voice on your device and skips code blocks."
      ]
    },
    {
      "heading": "Talk through a window on Mac",
      "paragraphs": [
        "On macOS 14 or later, open Blackcrab Live from the menu bar waveform. Turn on Read aloud and Hands-free together. Live pauses the microphone while it answers, then listens again.",
        "Hands-free sends a direction after you pause. Each direction shares a snapshot of the selected window with OpenAI using your own API key. Charges may apply. You still approve each action before it runs."
      ]
    }
  ]
},
{
  "slug": "blackcrab-0-4-11-mission-control",
  "title": "Blackcrab 0.4.11 brings your agents into Mission Control",
  "dek": "See who needs an answer, compare changes across worktrees and give each agent a crab of its own.",
  "category": "Release notes",
  "displayDate": "December 31, 2026",
  "readTime": "2 min read",
  "tags": [
    "Release",
    "Mission Control",
    "Agents"
  ],
  "sections": [
    {
      "heading": "Start with the agents waiting on you",
      "paragraphs": [
        "Open Mission Control in the sidebar and choose Needs you. A question on your laptop and an approval request on a connected desktop show up together. Select either one to answer it in the original conversation.",
        "Use Working to check progress, Review to find finished runs and Sleeping to see when snoozed threads will return. The Resources tab shows what a machine is using and lets you inspect an idle session."
      ]
    },
    {
      "heading": "Compare two approaches to the same issue",
      "paragraphs": [
        "In Issues, pick a Git project and paste a GitHub, Linear or Jira Cloud link. Blackcrab puts the issue in a draft you can edit before you send it.",
        "To try the same prompt with different models, choose New comparison in Model Arena. In a new Git thread, Shift-click two or three models, choose a base branch and send the prompt. Each model gets its own worktree. Return to Arena to compare changed lines, test commands and overlapping edits before choosing where to continue."
      ]
    },
    {
      "heading": "Find a familiar face",
      "paragraphs": [
        "Click the crab beside a conversation title to pick an expression and shell color. Set a color for the project to group related threads, then give one agent another color if you want it to stand out. Your choices stay on that device.",
        "Prefer the standard icons? Turn off Crab icons in Mission Control. Blackcrab remembers your choices."
      ]
    },
    {
      "heading": "Try Blackcrab Live on Mac",
      "paragraphs": [
        "On macOS 14 or later, open Blackcrab Live from the menu bar to preview a window you choose. Giving directions sends a snapshot to OpenAI using your own API key. API charges may apply. You review each proposed action before it runs."
      ]
    }
  ]
},
{
  "slug": "blackcrab-0-4-10-subagent-panes",
  "title": "Blackcrab 0.4.10 lets you open subagents in panes",
  "dek": "Watch a child conversation beside its parent and follow incoming edits in IDE mode.",
  "category": "Release notes",
  "displayDate": "November 25, 2026",
  "readTime": "1 min read",
  "tags": [
    "Release",
    "Pane mode",
    "IDE mode"
  ],
  "sections": [
    {
      "heading": "Keep the parent chat in view",
      "paragraphs": [
        "Running subagents appear under their parent in the sidebar. Drag a subagent from the sidebar or its chat message into a pane. You can also right-click the message and choose Make a pane or Make a new window."
      ]
    },
    {
      "heading": "Follow changes across files and machines",
      "paragraphs": [
        "IDE mode follows batches of file changes and previews incoming generated code. The chat header now names the machine running the thread."
      ]
    }
  ]
},
{
  "slug": "blackcrab-0-4-9-resume-and-ide-folders",
  "title": "Blackcrab 0.4.9: /resume for every agent, and IDE mode that follows the folder",
  "dek": "Type /resume to reopen an earlier conversation with any provider, and IDE mode follows the agent into other folders.",
  "category": "Release notes",
  "displayDate": "November 18, 2026",
  "readTime": "1 min read",
  "tags": [
    "Release",
    "IDE mode"
  ],
  "sections": [
    {
      "heading": "/resume works everywhere",
      "paragraphs": [
        "At the start of a message, /resume, chosen from the menu or sent on its own, opens the conversation search. It lists your most recent threads and searches all of them. Opening one continues that thread with its own provider.",
        "The provider's own /resume, which answered “not available in this environment”, is hidden so there is one command that behaves the same for every provider."
      ]
    },
    {
      "heading": "IDE mode follows the agent",
      "paragraphs": [
        "When the agent's latest edits are to files outside the thread's folder, the panel moves to the folder those files share. A note says where the agent is working, with a button to go back to the thread's folder. Unsaved edits stay where they are."
      ]
    },
    {
      "heading": "Also fixed",
      "paragraphs": [
        "Try again and Refresh service status no longer fail with “Private native browser capability was refused” after macOS cleans its temporary folder. The missing marker is recreated, but only when the folder is still yours, private, and holds nothing else."
      ]
    },
    {
      "heading": "Updating",
      "paragraphs": [
        "Mac, and Windows and Linux on 0.4.5 or later, are offered this update inside the app. If a Mac still shows the capability error on 0.4.8, install 0.4.9 from the download page. Conversations, settings and sign-ins are kept."
      ]
    }
  ]
},
{
  "slug": "blackcrab-0-4-8-ide-changes",
  "title": "Blackcrab 0.4.8: watch the agent's edits land in IDE mode",
  "dek": "IDE mode now shows each change green and red as it is written, and moves from file to file with the agent.",
  "category": "Release notes",
  "displayDate": "November 18, 2026",
  "readTime": "1 min read",
  "tags": [
    "Release",
    "IDE mode"
  ],
  "sections": [
    {
      "heading": "Changes you can see",
      "paragraphs": [
        "When the agent writes to a file, IDE mode shows what changed for a couple of seconds: added lines in green, removed lines in red, with the changed words marked inside each line. It then settles back into the normal editable file.",
        "If several files change, they are shown one after another. With “Following agent” on, the panel moves to each file in turn, so you can watch the work move through the project."
      ]
    },
    {
      "heading": "What to expect",
      "paragraphs": [
        "A change appears once it is saved to disk, not while the agent is still producing it. The first edit to a file IDE mode has not opened yet is not highlighted; later edits are. After a highlight the view returns to the top of the file.",
        "If you would rather not see them, turn off “Highlight changes” in the IDE panel header."
      ]
    },
    {
      "heading": "Also fixed",
      "paragraphs": [
        "Automated test runs of the Linux and Windows builds no longer report usage events, so they stop showing up as real installs on our usage page."
      ]
    },
    {
      "heading": "Updating",
      "paragraphs": [
        "Mac, and Windows and Linux on 0.4.5 or later, are offered this update inside the app. The background service is unchanged from 0.4.6, so this update is not expected to restart it. Conversations, settings and sign-ins are kept."
      ]
    }
  ]
},
{
  "slug": "blackcrab-0-4-7-usage-reporting",
  "title": "Blackcrab 0.4.7: usage reporting is back, with an off switch",
  "dek": "Blackcrab again reports anonymous launches and update results, and you can turn it off in settings.",
  "category": "Release notes",
  "displayDate": "November 17, 2026",
  "readTime": "1 min read",
  "tags": [
    "Release",
    "Privacy"
  ],
  "sections": [
    {
      "heading": "What was wrong",
      "paragraphs": [
        "Since 0.4.2 the app has not reported when it starts or when an update succeeds or fails, so installs of 0.4.2 to 0.4.6 were not counted and update problems went unseen."
      ]
    },
    {
      "heading": "What Blackcrab sends now",
      "paragraphs": [
        "Blackcrab reports that it launched, that it checked for an update, and whether an update started, finished or failed. Each report carries the app version, your operating system and a random install id. It never includes prompts, files, project names or credentials. PRIVACY.md in the repository lists everything.",
        "To turn it off, clear “Share anonymous usage data” on the workspace settings screen, or set BLACKCRAB_ANALYTICS=off."
      ]
    },
    {
      "heading": "Updating",
      "paragraphs": [
        "Mac, and Windows and Linux on 0.4.5 or 0.4.6, are offered this update inside the app. The workspace and background service are unchanged from 0.4.6, so this update is not expected to restart the service. Conversations, settings and sign-ins are kept."
      ]
    }
  ]
},
{
  "slug": "blackcrab-0-4-6-fixes",
  "title": "Blackcrab 0.4.6: two fixes for 0.4.5",
  "dek": "The IDE mode button is no longer hidden, and the Mac background service finds Claude again after updating.",
  "category": "Release notes",
  "displayDate": "November 16, 2026",
  "readTime": "1 min read",
  "tags": [
    "Release",
    "Fixes",
    "macOS"
  ],
  "sections": [
    {
      "heading": "IDE mode button",
      "paragraphs": [
        "In a single-pane view the IDE mode button introduced in 0.4.5 sat underneath the window's panel buttons. It is now clear of them."
      ]
    },
    {
      "heading": "Mac: “Claude Agent CLI was not found”",
      "paragraphs": [
        "On a Mac, the background service looks for tools such as claude in a fixed list of folders. The 0.4.5 update rebuilt that list and could drop folders, and it never included ~/.local/bin, which is where Claude's own installer puts claude.",
        "The service now always looks in ~/.local/bin and keeps the folders it already searched when it is updated. If a tool in an unusual folder is still not found, add a link to it in /opt/homebrew/bin or /usr/local/bin."
      ]
    },
    {
      "heading": "Updating",
      "paragraphs": [
        "Mac, and Windows and Linux on 0.4.5, are offered this update inside the app. Updating restarts your background service once, so let running agents finish first. Conversations, settings and sign-ins are kept."
      ]
    }
  ]
},
{
  "slug": "blackcrab-0-4-5-collaboration-ide-mode",
  "title": "Blackcrab 0.4.5: two models on one task, and IDE mode",
  "dek": "Pair a second model to review the first, open your code beside the conversation, and let Windows and Linux update themselves.",
  "category": "Release notes",
  "displayDate": "November 16, 2026",
  "readTime": "3 min read",
  "tags": [
    "Release",
    "Models",
    "Windows",
    "Linux",
    "macOS"
  ],
  "sections": [
    {
      "heading": "Model collaboration",
      "paragraphs": [
        "Click the plus beside the model picker and choose a partner model. The lead model does the work, the partner reviews it, and the lead resolves what the review found. All three passes run in the same conversation.",
        "The reviewer is told not to edit. It runs under the same permission mode as the rest of the conversation, not in a separate read-only sandbox."
      ]
    },
    {
      "heading": "IDE mode",
      "paragraphs": [
        "A new IDE mode button in the chat header opens a code panel beside the conversation, with a file tree and editor. It follows the files your agent changes and refreshes them from disk.",
        "You can edit and save. A save is refused if the file changed on disk since you opened it, and the previous contents are kept in a recovery copy beside the file. Select lines to attach them to your next message."
      ]
    },
    {
      "heading": "Sign in from the sidebar",
      "paragraphs": [
        "Sign in to Blackcrab Connect is now in the main sidebar, not only at the bottom of Settings."
      ]
    },
    {
      "heading": "Windows and Linux update themselves",
      "paragraphs": [
        "From 0.4.5 on, Windows and Linux are offered new versions inside the app. A Linux .deb installation asks for your administrator password to update.",
        "Windows users on 0.4.4 need to download and run the 0.4.5 installer once; self-update starts with this version. The in-app browser now works on Windows too."
      ]
    },
    {
      "heading": "Your background service is updated on first launch",
      "paragraphs": [
        "This is the first release since 0.4.0 that changes the background service. The first time 0.4.5 opens, it stops the service, updates it and starts it again. Agents that are working at that moment are stopped. Conversations, settings and sign-ins are kept.",
        "If you have agents mid-task, let them finish before you update."
      ]
    },
    {
      "heading": "Good to know",
      "paragraphs": [
        "The Windows installer is still not code-signed. On first run Windows shows “Windows protected your PC”; choose More info, then Run anyway.",
        "Mac users on 0.4.2 or 0.4.3 install by hand: download the DMG, quit Blackcrab and replace it in Applications.",
        "The Windows and Linux builds were verified on automated test machines. Please report anything that misbehaves on your computer. No new iOS build is part of this release."
      ]
    }
  ]
},
{
  "slug": "blackcrab-0-4-4-windows-linux",
  "title": "Blackcrab 0.4.4: the full workspace on Windows and Linux",
  "dek": "Windows and Linux now get the same workspace and background service as the Mac app. Mac gets a working in-app update button.",
  "category": "Release notes",
  "displayDate": "November 15, 2026",
  "readTime": "2 min read",
  "tags": [
    "Release",
    "Windows",
    "Linux",
    "macOS"
  ],
  "sections": [
    {
      "heading": "Windows and Linux join the Mac",
      "paragraphs": [
        "Blackcrab 0.4.4 installs the full workspace on 64-bit Windows and 64-bit Linux, with the same per-user background service the Mac app uses. Agents keep running when you close the window.",
        "Windows has one installer. Linux has a .deb package and an AppImage."
      ]
    },
    {
      "heading": "Installing on Windows",
      "paragraphs": [
        "The Windows installer is not yet code-signed. On first run Windows shows “Windows protected your PC”. Choose More info, then Run anyway. Some company-managed PCs block unsigned software entirely.",
        "The in-app browser is not available on Windows yet."
      ]
    },
    {
      "heading": "Mac: the update button works",
      "paragraphs": [
        "The update control inside the workspace now checks, downloads and installs through the signed launcher, and shows real progress.",
        "If you are on 0.4.2 or 0.4.3, install this version by hand: the update button inside those versions does not work. Download the DMG, quit Blackcrab and replace it in Applications. Your conversations, settings and running background service are kept."
      ]
    },
    {
      "heading": "Good to know",
      "paragraphs": [
        "Windows and Linux builds do not update themselves yet. Install later versions from the download page.",
        "The Windows and Linux builds were verified on automated test machines. Please report anything that misbehaves on your computer. No new iOS TestFlight build is included."
      ]
    }
  ]
},
{
  "slug": "blackcrab-0-4-3-workspace-fixes",
  "title": "Blackcrab 0.4.3: clearer messages and reachable pane controls",
  "dek": "An Apple-silicon Mac update for permission attribution, imported monitor messages, and split-pane controls.",
  "category": "Release notes",
  "displayDate": "November 13, 2026",
  "readTime": "2 min read",
  "tags": [
    "Release",
    "macOS",
    "Fixes"
  ],
  "sections": [
    {
      "heading": "Keep pane controls within reach",
      "paragraphs": [
        "Move and close buttons now keep their own space alongside side-panel controls. Each pane positions its controls within that pane, including the rightmost pane and layouts with several rows."
      ]
    },
    {
      "heading": "Read imported monitor events without the XML",
      "paragraphs": [
        "Recognized monitor notifications in older imported Claude conversations appear as collapsible Background updates. Expand a row to read the event, or open Original notification to inspect the exact stored text. Conversation history is preserved.",
        "New pasted XML and messages that do not match the known imported format keep their existing presentation."
      ]
    },
    {
      "heading": "Attribute Mac permissions to Blackcrab",
      "paragraphs": [
        "The background service now identifies Blackcrab as its responsible application for macOS permission attribution. Existing service registrations update their metadata during an explicit service start or restart after the service has stopped.",
        "If Blackcrab says the service needs a restart for this change, wait for agents to finish and use Restart background service. Workspace history, settings and identity are retained."
      ]
    },
    {
      "heading": "Platform availability",
      "paragraphs": [
        "Apple-silicon Mac users can update through Blackcrab or download the 0.4.3 DMG. Keep existing app data when installing.",
        "Windows and Linux full-workspace packages are still in development. Their previous 0.3.0 downloads remain available; this Mac update does not replace them. No new iOS TestFlight build is included, and full remote parity remains under validation."
      ]
    }
  ]
},
{
  "slug": "blackcrab-0-4-2-one-workspace",
  "title": "Blackcrab 0.4.2: one workspace from launch",
  "dek": "The new workspace opens automatically, with Blackcrab branding and a repaired background-service helper.",
  "category": "Release notes",
  "displayDate": "November 13, 2026",
  "readTime": "2 min read",
  "tags": [
    "Release",
    "macOS",
    "Workspace"
  ],
  "sections": [
    {
      "heading": "Open straight into your workspace",
      "paragraphs": [
        "Blackcrab now opens directly into the new workspace for projects, agents, Git and terminals. The older Claude/Codex interface has been removed, so there is no separate Full desktop button to find.",
        "Startup prepares the background service and opens the workspace automatically. If startup fails, recovery controls show the error and offer a retry. Service controls and app updates remain available from the Blackcrab app menu."
      ]
    },
    {
      "heading": "Service startup and Blackcrab branding",
      "paragraphs": [
        "Version 0.4.1 could fail because macOS rejected a service helper copied out of the main app bundle. Version 0.4.2 packages a dedicated signed helper and updates an inactive service while retaining its configuration and identity.",
        "Onboarding, environment selection, account screens and settings now use Blackcrab names and artwork. The workspace displays the Blackcrab release version, and the pink Appearance theme is named Rose. Existing conversations and workspace data remain on disk."
      ]
    },
    {
      "heading": "Find drives and drop images into the right conversation",
      "paragraphs": [
        "The project folder picker now offers Home, External drives and Computer shortcuts on Macs. External drives opens the selected computer’s mounted volumes directly, including when that computer is remote, so you do not need to know or type the hidden mount path.",
        "In pane mode, images dropped into a conversation now go to that pane instead of the rightmost one. Keyboard commands continue to follow the focused conversation."
      ]
    },
    {
      "heading": "Updating your Mac",
      "paragraphs": [
        "Apple-silicon Mac users can update through Blackcrab or download the 0.4.2 DMG. Keep existing app data when installing. Older Intel Mac, Windows and Linux builds remain available on the releases page.",
        "Full desktop/mobile remote parity is still being validated. Some background-service diagnostics retain upstream terminology and will be cleaned up in a follow-up. This release does not include a new iOS TestFlight build."
      ]
    }
  ]
},
{
  "slug": "blackcrab-0-4-1-desktop-startup",
  "title": "Blackcrab 0.4.1: Full desktop startup detection and clearer errors",
  "dek": "An Apple-silicon Mac patch for an incorrect unavailable status, with more useful startup errors when a desktop cannot open.",
  "category": "Release notes",
  "displayDate": "November 12, 2026",
  "readTime": "2 min read",
  "tags": [
    "Release",
    "macOS",
    "Fixes"
  ],
  "sections": [
    {
      "heading": "Checking the installed desktop directly",
      "paragraphs": [
        "After the 0.4.0 release, owner testing found that Full desktop could remain unavailable even when both bundled packages were present. Version 0.4.1 asks the native app directly whether the desktop is available, removing a JavaScript runtime-marker check that could incorrectly report a missing package.",
        "Automated tests reproduce and cover that detection regression. Confirmation that this resolves the reported work-Mac failure still depends on testing the update on that Mac."
      ]
    },
    {
      "heading": "Useful details when startup fails",
      "paragraphs": [
        "Settings now retains specific package, storage and lock errors, including native command failures. If Full desktop is still unavailable after updating, copy the complete status and error text from Settings → Full desktop.",
        "Existing sessions, the app identity, the updater key and the bundled workspace and service payloads are preserved. This patch does not require deleting app data or changing cache permissions."
      ]
    },
    {
      "heading": "Updating and testing",
      "paragraphs": [
        "Apple-silicon Mac users can update through Blackcrab or download the new DMG. Open Settings → Full desktop → Open full desktop to try the workspace. Previous Intel Mac, Windows and Linux builds remain available on the releases page.",
        "This corrective release continues owner testing of the 0.4 Mac release. Manual service lifecycle and upgrade testing, and full desktop/mobile remote parity, remain unfinished. No new iOS TestFlight build is included."
      ]
    }
  ]
},
{
  "slug": "blackcrab-0-4-0-managed-mac-workspace",
  "title": "Blackcrab 0.4.0: a full workspace and background service for Mac",
  "dek": "An Apple-silicon release that packages the managed desktop and its background service alongside the existing local session interface.",
  "category": "Release notes",
  "displayDate": "November 12, 2026",
  "readTime": "3 min read",
  "tags": [
    "Release",
    "macOS",
    "Managed workspaces"
  ],
  "sections": [
    {
      "heading": "One Mac app, a fuller workspace",
      "paragraphs": [
        "Blackcrab 0.4.0 brings the full managed desktop workspace and background-service host into the Mac download. The existing local session interface remains available alongside managed projects and agent threads."
      ],
      "bullets": [
        "Packaged project, Git, terminal, approval and agent workflow interfaces.",
        "Background-service setup and controls, with desktop attachment and reconnection.",
        "Blackcrab-owned account, hosted-app and remote connection configuration."
      ]
    },
    {
      "heading": "Upgrading on Apple silicon",
      "paragraphs": [
        "This release targets Apple-silicon Macs (M-series). Use the Mac download button or the app updater when 0.4.0 appears. The app identity and updater key are preserved.",
        "Keep existing app data and saved sessions. Back up important work before testing the new managed workspace and service controls. Intel Mac, Windows and Linux users can still find the previous builds on the releases page."
      ]
    },
    {
      "heading": "What is still being tested",
      "paragraphs": [
        "Version 0.4.0 is being published for owner testing. Automated checks and signature/notarization verification do not replace the manual launch, service lifecycle and upgrade-retention tests that follow publication. Full remote and notification validation is still ongoing.",
        "Blackcrab Remote is in private iOS TestFlight testing. This Mac release does not publish a new mobile build or open public App Store access."
      ]
    }
  ]
},
  {
    slug: "blackcrab-0-3-0-mobile-companion",
    title: "Blackcrab 0.3.0: a calmer desktop, and your sessions in your pocket",
    dek: "The biggest release yet: a round of desktop features that make long days of Claude Code work easier to navigate, plus the host side of Blackcrab Remote — a companion mobile app coming soon to iPhone and Android.",
    category: "Release notes",
    displayDate: "June 2026",
    readTime: "6 min read",
    tags: ["Release", "Mobile", "Remote"],
    sections: [
      {
        heading: "A more capable desktop",
        paragraphs: [
          "Blackcrab 0.3.0 folds in a batch of desktop improvements aimed at the parts of the app you touch all day: finding conversations, reading long transcripts, and keeping local Claude Code sessions connected reliably.",
          "There are also quieter fixes that matter in daily use. Resuming an older conversation no longer fails when its original model has been retired, and scrolling through a long transcript is smooth instead of jumpy, including in smaller non-fullscreen windows.",
        ],
        bullets: [
          "Read-only session view with live tailing, so you can follow a running session without taking it over.",
          "A diagnostics console that records recent errors in one place.",
          "An expanded command palette with keyword search across your sessions and more actions.",
          "Saved grid layouts you can recall from the command palette.",
          "Backup and restore for local app data — settings, layouts, usage history, drafts, and per-session overrides; transcripts and secrets stay out.",
          "Clearer handling when a conversation is already open somewhere else, instead of two writers fighting over one file.",
        ],
      },
      {
        heading: "Coming soon: Blackcrab Remote for iPhone and Android",
        paragraphs: [
          "The headline of 0.3.0 isn't on the desktop at all. Blackcrab Remote, a companion mobile app, is coming soon to iPhone and Android — and the host side that makes it work ships in this desktop release.",
          "Your Claude Code sessions live on your computer, but you shouldn't have to be sitting at it to keep an eye on them or nudge them along. Blackcrab Remote connects your phone to your desktop so you can do exactly that. A conversation that's actively running in another window is flagged and left alone, so the phone never collides with a live session.",
          "Blackcrab Remote is heading to TestFlight first, with the App Store and Google Play to follow. We'll share links as soon as they're live.",
        ],
        bullets: [
          "Pair in seconds by scanning a QR code from the desktop (or pasting a short payload). Connections are end-to-end encrypted, work directly over local Wi-Fi, and fall back to an encrypted relay when you're away.",
          "See every session as a chat list, with unread indicators and recent activity first.",
          "Read transcripts beautifully: formatted text — headings, bold, lists, code blocks — with the model's tool calls shown as clean, terminal-style cards instead of raw text.",
          "Reply and steer from anywhere: send a follow-up, stop a runaway turn, or approve and deny permission prompts, with an instant 'thinking' indicator while the model works.",
          "Start a new session in any of your projects from the phone, or jump back into a past conversation — the desktop resumes it for you.",
          "Pick up where you left off on either device, with a synced read cursor and a 'new messages' divider showing exactly where you stopped.",
        ],
      },
      {
        heading: "Upgrade notes",
        paragraphs: [
          "There are no manual migration steps for 0.3.0. Existing users can update through the app or download a fresh installer from GitHub Releases. As with earlier builds, the release is macOS-first, with Windows and Linux artifacts produced by CI.",
        ],
      },
    ],
  },
  {
    slug: "blackcrab-0-2-0-power-user-interface",
    title: "Blackcrab 0.2.0: a sharper interface for power users",
    dek: "A design-focused release that makes the desktop workspace denser, more keyboard-friendly, and more predictable in smaller windows while keeping the local Claude Code workflow intact.",
    category: "Release notes",
    displayDate: "May 2026",
    readTime: "5 min read",
    tags: ["Release", "Interface", "Power users"],
    sections: [
      {
        heading: "A quieter shell for heavier work",
        paragraphs: [
          "Blackcrab 0.2.0 is mostly about the surface you live in while Claude Code is running. The app now uses a tighter, more minimal shell with less repeated chrome, a clearer command entry point, and a status bar that carries the details you need without turning the top of the app into a control panel.",
          "The direction is deliberately closer to a focused editor than a marketing dashboard: compact rows, predictable controls, useful status, and fewer visual interruptions between sessions.",
        ],
      },
      {
        heading: "Density modes are now first-class",
        paragraphs: [
          "This release adds three layout densities: comfortable, compact, and focus. Compact is the default for a denser power-user workspace. Comfortable gives the interface more air. Focus hides the sidebar and tightens the shell for working inside one active conversation.",
          "Density can be changed from Settings, the command palette, or the bottom status bar. The top-bar density control was removed so the setting is still available without being repeated in two places.",
        ],
        bullets: [
          "Comfortable mode for a roomier transcript and controls.",
          "Compact mode for everyday power-user density.",
          "Focus mode for a reduced single-session workspace.",
          "Command palette entries for cycling or selecting density directly.",
        ],
      },
      {
        heading: "Navigation is faster from the keyboard",
        paragraphs: [
          "The command palette is now easier to reach from the main shell, and it includes commands for opening the next or previous recent session. That makes session switching less dependent on the sidebar when you already know you are moving through recent work.",
          "Blackcrab also adds recent-session keyboard navigation with Command-Shift-[ and Command-Shift-] on macOS, with the equivalent Control modifier on other platforms.",
        ],
      },
      {
        heading: "Status moved where it belongs",
        paragraphs: [
          "The bottom status bar now carries the active session id, current project folder, branch state, selected model, permission mode, context tokens, estimated cost, tool count, attention queue, diagnostics, and layout density. The goal is to make the running state visible without competing with the transcript.",
          "This is especially useful when multiple sessions are active. The app can show what is connected, what is running, and what needs attention while leaving the main pane for the conversation and tool output.",
        ],
      },
      {
        heading: "Windowed mode behaves better",
        paragraphs: [
          "A smaller but important fix: the app should no longer clip off the right side of the UI when it is not fullscreen. The sidebar collapses at narrower widths, the preview pane has responsive width caps, and compact labels keep the status area from forcing horizontal overflow.",
          "That matters on laptops and split-screen desktops, where a power-user tool has to work in the actual window size people give it, not only in a perfect fullscreen layout.",
        ],
      },
      {
        heading: "Authentication startup is safer",
        paragraphs: [
          "This release also includes the Claude authentication fix from the 0.2.0 branch. When normal Claude Code CLI authentication is available, Blackcrab now avoids passing stale Anthropic credential override environment variables into spawned Claude processes.",
          "That should reduce the recurring 401 failure mode where an old token overrides a valid local CLI login when starting or continuing sessions.",
        ],
      },
      {
        heading: "Upgrade notes",
        paragraphs: [
          "Blackcrab 0.2.0 ships signed updater artifacts and fresh installers for macOS, Windows, and Linux through GitHub Releases. Existing users should be able to update through the app once the updater check sees the published release.",
          "There are no manual migration steps for this release. If the updater does not appear immediately, downloading a fresh installer from the releases page is still safe.",
        ],
      },
    ],
  },
  {
    slug: "blackcrab-0-1-3-steadier-sessions-cleaner-transcripts",
    title: "Blackcrab 0.1.3: steadier sessions and cleaner transcripts",
    dek: "A focused quality release for the workflows people touch every day: switching between conversations, reading long transcripts, and keeping local Claude Code sessions connected reliably.",
    category: "Release notes",
    displayDate: "May 2026",
    readTime: "4 min read",
    tags: ["Release", "Sessions", "Transcripts"],
    sections: [
      {
        heading: "A focused quality release",
        paragraphs: [
          "Blackcrab 0.1.3 is not a broad feature drop. It is the kind of update that makes the existing app feel calmer under real use.",
          "The release tightens conversation switching, makes transcripts easier to scan, cleans up Claude session startup, and adds anonymous update health events so future releases can be measured more clearly.",
        ],
      },
      {
        heading: "Conversations keep their place",
        paragraphs: [
          "The biggest fix is conversation continuity across mode switches. When you move from grid mode into a single conversation, then back to the grid, the app now keeps better track of which backend panel owns each conversation and which transcript should receive new events.",
          "That matters most when a response is still running. Earlier builds could leave the grid showing an older snapshot, or cause the next single-mode open to hit a warning that the session was already being used somewhere else. Blackcrab now tracks panel ownership and transcript state more deliberately so active sessions can continue without fighting over the same saved conversation file.",
        ],
      },
      {
        heading: "Transcripts are easier to scan",
        paragraphs: [
          "Long Claude Code sessions can get noisy fast. Tool calls, command output, thinking blocks, file reads, patches, and permission flow all compete with the actual conversation.",
          "In 0.1.3, transcript blocks use more compact drawers. Tool output folds by default when it is not an error, while failures stay visible. Summaries show useful context such as paths, command descriptions, line counts, task counts, and whether a background command is involved.",
          "The goal is simple: you should be able to skim a session, find the important parts, and expand the raw details only when you need them.",
        ],
      },
      {
        heading: "Claude session startup is cleaner",
        paragraphs: [
          "This release also tightens how Blackcrab prepares Claude Code sessions. The app refreshes Claude auth state before spawning a session, while avoiding direct injection of keychain access tokens into spawned processes.",
          "That keeps session startup aligned with the local Claude Code CLI and reduces the amount of credential handling Blackcrab needs to do itself.",
        ],
      },
      {
        heading: "Update health is now measurable",
        paragraphs: [
          "Blackcrab can now send anonymous app and updater events to the landing site's analytics endpoint. These events cover app launches, update checks, update starts, completed updates, and update failures.",
          "The setting is visible in Settings and can be turned off. The privacy docs and README were updated to explain what is sent and why: the data is meant to help understand whether releases are installing successfully, not to inspect local sessions or Claude traffic.",
        ],
      },
      {
        heading: "Upgrade notes",
        paragraphs: [
          "There are no manual migration steps for 0.1.3. Users on 0.1.2 should be able to install the update normally through the app or download a fresh installer from GitHub Releases.",
          "As usual for an early desktop build, the release is still macOS-first, with GitHub Actions also producing Windows and Linux artifacts for testing.",
        ],
      },
    ],
  },
  {
    slug: "what-changed-in-blackcrab-0-1-1-and-0-1-2",
    title: "What changed in Blackcrab 0.1.1 and 0.1.2",
    dek: "The first two updates after the initial preview focused on making Blackcrab more reliable as a daily Claude Code workspace: better attention signals, safer handoffs, usage dashboards, project reporting, faster search, and signed update artifacts.",
    category: "Release notes",
    displayDate: "May 2026",
    readTime: "6 min read",
    tags: ["Releases", "Usage", "Updater"],
    sections: [
      {
        heading: "0.1.1 tightened the live workflow",
        paragraphs: [
          "Blackcrab v0.1.1 was published on April 28, 2026. It was less about adding a large new surface and more about making the early desktop workflow hold together when real sessions are active.",
          "The biggest theme was attention and reliability. Sessions move through clearer activity states, the sidebar can promote work that needs a look, and stuck turns have a smarter watchdog so the app can tell when Claude Code has gone quiet for too long.",
        ],
        bullets: [
          "Smoother sidebar activity promotion and session attention management.",
          "Claude OAuth refresh through the app's token path, plus a smarter stuck-turn watchdog.",
          "Deferred grid handoff while a session is busy, so single-panel and grid transitions are less fragile.",
          "macOS TCC permission strings and stderr filtering for a cleaner packaged-app experience.",
          "A Claude token setup flow, title-edit focus fixes, and a fix for handing a single session into the grid.",
        ],
      },
      {
        heading: "0.1.2 made usage visible",
        paragraphs: [
          "Blackcrab v0.1.2 was published on May 2, 2026. This release moved the app from showing per-session usage hints to giving you a broader view of where tokens and estimated spend are going.",
          "The new usage dashboard summarizes saved Claude Code sessions over time, by project, by model, and by recent session. It also added usage history, export, and monthly budget warnings, which makes parallel agent work easier to manage before it gets expensive or noisy.",
        ],
        bullets: [
          "Usage dashboard, usage history, monthly token and dollar budgets, and CSV/JSON export.",
          "Project dashboard with session counts, attention counts, token totals, estimated cost, and recent activity.",
          "Expanded global session search across saved transcript content.",
          "Synchronized grid session titles and additional single-mode/grid handoff fixes.",
          "Centralized session metadata updates, refreshed roadmap content, native build commands, and startup/search performance work.",
        ],
      },
      {
        heading: "The release pipeline matters too",
        paragraphs: [
          "Both releases ship GitHub installers and Tauri updater artifacts for the desktop app. That includes platform assets, signatures, and latest.json so the app can check for updates from the published release channel instead of relying on manual rebuilds.",
          "That plumbing is easy to ignore until it is missing. For an early desktop app, predictable downloads and update checks are product features because they decide whether testers can stay current without being walked through a build process.",
        ],
      },
      {
        heading: "What this changes for the product",
        paragraphs: [
          "The product is becoming less of a nicer transcript viewer and more of an operating surface for agent work. You can see which sessions need attention, how much work each project is consuming, whether a session is stuck, and which update path you are on.",
          "That is the direction for the next stretch: keep the local-first Claude Code workflow intact, but make the surrounding desktop experience more observable, recoverable, and honest about what the agent is doing.",
        ],
      },
    ],
  },
  {
    slug: "why-blackcrab-is-a-desktop-app",
    title: "Why Blackcrab is a desktop app",
    dek: "The product is not trying to hide Claude Code. It gives the CLI a native workspace for parallel sessions, local context, and the parts of agent work that are easier to manage visually.",
    category: "Design note",
    displayDate: "Apr 2026",
    readTime: "4 min read",
    tags: ["Local-first", "Tauri", "Claude Code"],
    sections: [
      {
        heading: "Start with the workflow",
        paragraphs: [
          "Claude Code is strongest when it can stay close to a real repository, a real shell, and the developer who knows when to interrupt. The terminal is a good home for that, but it gets crowded fast once more than one thread of work is active.",
          "Blackcrab starts from that pressure point. A native app can keep several sessions visible at once, preserve the relationship between a prompt, a working directory, a branch, and a terminal, and still leave Claude Code as the engine doing the work.",
        ],
      },
      {
        heading: "Native boundaries matter",
        paragraphs: [
          "A desktop shell around an agent should be boring in the right ways. It should use local files, local auth, local git state, and OS conventions that people already trust. That is why Blackcrab avoids a hosted backend for the core workflow.",
          "The app reads the same local session data and project paths you would inspect yourself. It does not ask for Anthropic credentials, proxy prompts through a server, or turn a local coding tool into another account you have to manage.",
        ],
      },
      {
        heading: "What v0.1 is proving",
        paragraphs: [
          "The first useful version is about focus and coordination: a tileable grid, visible session status, token and cost signals, local preview, and a terminal that stays attached to the work.",
          "That is enough to test the central bet: the best GUI for an agent is not a chat app with more chrome. It is a workspace that keeps code, context, and verification close together.",
        ],
      },
    ],
  },
  {
    slug: "designing-the-tiled-session-grid",
    title: "Designing the tiled session grid",
    dek: "Running one agent at a time is simple, but it leaves a lot of attention unused. The grid is Blackcrab's attempt to make parallel agent work legible without turning it into a control room.",
    category: "Product devlog",
    displayDate: "Apr 2026",
    readTime: "5 min read",
    tags: ["Interface", "Sessions", "Keyboard"],
    sections: [
      {
        heading: "Each tile is a work unit",
        paragraphs: [
          "The grid works because each tile has a clear owner: one session, one transcript, one composer, and one working directory. That keeps parallel work from collapsing into one long feed.",
          "A tile should answer the practical questions immediately. What is this session doing? Which repo is it in? Is it still streaming? How much context is left? What changed since I last looked?",
        ],
      },
      {
        heading: "Density without dashboard noise",
        paragraphs: [
          "Developer tools can become decorative dashboards quickly. The grid tries to stay closer to a terminal multiplexer: dense, predictable, and built around repeated actions instead of one-off presentation.",
          "That means stable tile sizes, keyboard focus, compact status, and enough visual contrast to scan six sessions without needing a legend.",
        ],
        bullets: [
          "Command palette for cross-session navigation.",
          "Numbered shortcuts for direct tile focus.",
          "Per-session state instead of global mode switches.",
          "Compact status text that does not resize the layout.",
        ],
      },
      {
        heading: "The open question",
        paragraphs: [
          "The hard part is deciding how much automation belongs in the grid itself. Blackcrab should help notice stuck sessions and expensive runs, but it should not pretend to know which thread deserves your attention.",
          "For now, the product favors explicit control. The app makes many sessions visible, but the developer still chooses when to split work, when to merge it, and when to stop an agent before it wanders.",
        ],
      },
    ],
  },
  {
    slug: "what-local-first-means-for-blackcrab",
    title: "What local-first means for Blackcrab",
    dek: "Local-first is not a vibe for this product. It is a practical constraint around where transcripts live, how Claude Code runs, and what kind of trust the app should ask for.",
    category: "Engineering",
    displayDate: "Apr 2026",
    readTime: "4 min read",
    tags: ["Privacy", "Architecture", "Trust"],
    sections: [
      {
        heading: "The CLI stays in charge",
        paragraphs: [
          "Blackcrab does not replace Claude Code. It launches and coordinates the local CLI, then reflects the state that already exists on your machine. That is a smaller promise than a hosted agent platform, and that is the point.",
          "Keeping the CLI in charge means the same authentication, billing, tool permissions, and project files remain the source of truth. The GUI can make the workflow easier without taking ownership of the developer's account or code.",
        ],
      },
      {
        heading: "Data should be inspectable",
        paragraphs: [
          "Transcripts and session state are useful because they are durable. They are also sensitive. A local-first app should make that tradeoff visible instead of hiding it behind a sync layer.",
          "The goal is for exported markdown, session files, project paths, and git metadata to feel like normal local developer artifacts: easy to inspect, easy to back up, and easy to remove when needed.",
        ],
      },
      {
        heading: "Local does not mean risk-free",
        paragraphs: [
          "A local agent workspace still has serious power. It can coordinate shells, open URLs, read project files, attach screenshots, and help an agent run commands. Blackcrab should make those capabilities explicit instead of sanding them down in copy.",
          "The bar is simple: before someone installs Blackcrab, they should know what it can touch, what it stores, what it sends, and what still feels rough. If that information is buried after the download, I have already asked for too much trust.",
        ],
      },
    ],
  },
];

export const changelogEntries: ChangelogEntry[] = [
{
  "version": "Coming in v0.4.12",
  "label": "Animated crabs and spoken replies",
  "displayDate": "Preview",
  "summary": "Mission Control will open on active subagents across your connected computers.",
  "changes": [
    "See subagents grouped by parent conversation. Click a crab to open its thread.",
    "Watch crabs dance, think, relax and sleep as their work changes.",
    "Set up dictation from the microphone beside Send and review your draft before sending.",
    "Listen to one reply or turn on automatic reading for the open conversation.",
    "Use Hands-free and Read aloud together in Blackcrab Live on macOS 14 or later."
  ]
},
{
  "version": "v0.4.11",
  "label": "Mission Control and customizable agent crabs",
  "displayDate": "December 31, 2026",
  "summary": "Find waiting agents across machines and compare worktrees from one place.",
  "changes": [
    "Filter connected threads by status, machine or project.",
    "Compare up to three worktrees in Model Arena and check for overlapping edits.",
    "Inspect resource usage and turn GitHub, Linear or Jira Cloud issues into drafts.",
    "Choose from six crab expressions and eight shell colors, or keep the standard icons.",
    "Preview a selected window with Blackcrab Live on macOS 14 or later."
  ]
},
{
  "version": "v0.4.10",
  "label": "Open subagents in panes and follow live edits",
  "displayDate": "November 25, 2026",
  "summary": "Watch a child conversation beside its parent and follow incoming edits in IDE mode.",
  "changes": [
    "Drag subagents into panes from the sidebar or chat timeline.",
    "Follow file changes and preview incoming code in IDE mode.",
    "See the machine name in each chat header.",
    "Updated signing for managed Mac host executables."
  ]
},
{
  "version": "v0.4.9",
  "label": "/resume and IDE folders",
  "displayDate": "November 18, 2026",
  "summary": "/resume reopens earlier conversations for every provider, and IDE mode follows the agent into other folders.",
  "changes": [
    "/resume at the start of a message opens the conversation search for any provider.",
    "IDE mode moves to the folder the agent is editing, with a button to return to the thread's folder.",
    "Try again and Refresh service status work again after macOS cleans its temporary folder."
  ]
},
{
  "version": "v0.4.8",
  "label": "Watch edits land in IDE mode",
  "displayDate": "November 18, 2026",
  "summary": "IDE mode flashes the agent's additions green and deletions red, and follows it from file to file.",
  "changes": [
    "Each change the agent writes is shown for a moment, added lines green and removed lines red, then the editable file returns.",
    "With Following agent on, the panel moves to each changed file in turn. Turn the highlights off with “Highlight changes” in the IDE panel header.",
    "Test runs of the Linux and Windows builds no longer count as usage."
  ]
},
{
  "version": "v0.4.7",
  "label": "Usage reporting restored",
  "displayDate": "November 17, 2026",
  "summary": "Anonymous launch and update reports are sent again, with an off switch in settings.",
  "changes": [
    "Blackcrab reports app launches, update checks and update results again. Reports hold the version, platform and a random install id, never prompts or files.",
    "Turn it off with “Share anonymous usage data” in workspace settings, or BLACKCRAB_ANALYTICS=off.",
    "The workspace and background service are unchanged from 0.4.6."
  ]
},
{
  "version": "v0.4.6",
  "label": "Fixes for 0.4.5",
  "displayDate": "November 16, 2026",
  "summary": "Unhide the IDE mode button and make the Mac background service find Claude after updating.",
  "changes": [
    "The IDE mode button is no longer covered by the window's panel buttons.",
    "Mac: the background service always looks in ~/.local/bin and keeps its folders when updated.",
    "Updating restarts the background service once; data is kept."
  ]
},
{
  "version": "v0.4.5",
  "label": "Model collaboration and IDE mode",
  "displayDate": "November 16, 2026",
  "summary": "Pair two models on one task, open code beside the conversation, and self-update on Windows and Linux.",
  "changes": [
    "Model collaboration: a partner model reviews the lead model's work, and the lead resolves the review.",
    "IDE mode: a code panel with file tree and editor beside the conversation, with guarded saves.",
    "Sign in to Blackcrab Connect from the main sidebar.",
    "Windows and Linux are offered updates inside the app from this version on.",
    "The in-app browser works on Windows.",
    "The background service is updated in place on first launch; running agents are stopped once, data is kept.",
    "The Windows installer is still unsigned; choose More info, then Run anyway."
  ]
},
{
  "version": "v0.4.4",
  "label": "Windows and Linux workspace",
  "displayDate": "November 15, 2026",
  "summary": "Bring the full workspace and background service to Windows and Linux, and fix the Mac in-app update button.",
  "changes": [
    "Install the full workspace and per-user background service on 64-bit Windows and 64-bit Linux (.deb and AppImage).",
    "Mac: the workspace update control checks, downloads and installs through the signed launcher.",
    "Mac users on 0.4.2 or 0.4.3 install this version by hand from the DMG; app data is kept.",
    "The Windows installer is unsigned; choose More info, then Run anyway. Windows has no in-app browser yet.",
    "Windows and Linux builds do not update themselves yet. TestFlight is unchanged."
  ]
},
{
  "version": "v0.4.3",
  "label": "Mac workspace fixes",
  "displayDate": "November 13, 2026",
  "summary": "Improve permission attribution, imported monitor message presentation, and pane toolbar access.",
  "changes": [
    "Associate the Mac background service with Blackcrab for permission attribution; existing registrations update on an explicit stopped start/restart.",
    "Show recognized imported monitor events as collapsible Background updates with original text available.",
    "Keep each pane’s move and close buttons reachable alongside side-panel controls.",
    "Preserve existing workspace history, settings and identity.",
    "Apple-silicon Mac only; Windows/Linux full-workspace packages remain in development and TestFlight is unchanged."
  ]
},
{
  "version": "v0.4.2",
  "label": "One Mac workspace",
  "displayDate": "November 13, 2026",
  "summary": "Open directly into the new workspace, with automatic service setup, recovery controls and Blackcrab branding.",
  "changes": [
    "Remove the older Claude/Codex interface and launch the managed workspace automatically.",
    "Keep service controls and signed updates available from the app menu.",
    "Package a dedicated signed service helper and preserve existing workspace identity and data.",
    "Use Blackcrab product copy and the correct release version throughout workspace settings.",
    "Add Home, External drives and Computer shortcuts to the Mac project picker.",
    "Keep dropped images in their intended conversation pane, with keyboard commands following focus.",
    "Show actionable startup errors and a retry path.",
    "Apple-silicon Mac only; no new iOS, Windows or Linux build."
  ]
},
{
  "version": "v0.4.1",
  "label": "Apple-silicon Mac startup patch",
  "displayDate": "November 12, 2026",
  "summary": "Corrects a Full desktop availability check and preserves actionable startup errors. Work-Mac resolution remains subject to owner testing.",
  "changes": [
    "Query native desktop availability even when a JavaScript runtime marker is missing.",
    "Show specific package, storage, lock and native-command errors in Settings.",
    "Preserve existing app data, updater identity and bundled workspace/service payloads.",
    "Apple-silicon Mac patch; no new iOS TestFlight build. Manual lifecycle and upgrade testing continues."
  ]
},
{
  "version": "v0.4.0",
  "label": "Apple-silicon Mac release",
  "displayDate": "November 12, 2026",
  "summary": "Full managed desktop workspace and background service, packaged with the existing Mac app for owner testing.",
  "changes": [
    "Packaged managed projects, agent threads, Git, terminals and approval interfaces.",
    "Background-service setup, desktop attachment and reconnection controls.",
    "Blackcrab-owned account and remote connection configuration.",
    "Existing app identity and updater key retained; manual lifecycle and upgrade testing follows publication.",
    "Apple-silicon Mac only. Previous releases remain available for Intel Macs, Windows and Linux."
  ]
},
  {
    version: "v0.3.0",
    label: "Previous release",
    displayDate: "June 2026",
    summary:
      "The biggest release yet: read-only session views, a diagnostics console, an expanded command palette, saved layouts, backup and restore, plus the host side of Blackcrab Remote — a companion mobile app coming soon to iPhone and Android.",
    changes: [
      "Read-only session view with live tailing, and a diagnostics console that records recent errors.",
      "Expanded command palette with keyword search, saved grid layouts, and backup/restore for local app data.",
      "Clearer single-writer conflict handling; resuming no longer fails on retired model ids; smoother transcript scrolling.",
      "Blackcrab Remote (coming soon to iPhone and Android): encrypted pairing over LAN with relay fallback, live sessions, formatted transcripts with tool cards, and send/stop/approve from the phone.",
      "Start new sessions and continue past ones from the phone, with a synced 'where you left off' read cursor across devices.",
    ],
  },
  {
    version: "v0.2.0",
    label: "Interface update",
    displayDate: "May 2026",
    summary:
      "A design-focused release with a denser power-user shell, first-class density modes, faster recent-session navigation, safer Claude auth startup, and better behavior in smaller windows.",
    changes: [
      "Added comfortable, compact, and focus density modes, available from Settings, the command palette, and the status bar.",
      "Refreshed the app shell with a command chip, denser transcript layout, and a more informative bottom status bar.",
      "Added keyboard and command palette navigation for opening the next or previous recent session.",
      "Fixed right-side clipping in non-fullscreen windows with responsive sidebar, preview, and status layout behavior.",
      "Claude sessions now prefer normal CLI authentication over stale credential override environment variables.",
    ],
  },
  {
    version: "v0.1.3",
    label: "Quality update",
    displayDate: "May 2026",
    summary:
      "A focused quality release with steadier conversation switching, cleaner transcript reading, and published installers for macOS, Windows, and Linux.",
    changes: [
      "Conversation continuity is improved across grid and single-session mode switches.",
      "Transcript tool calls and thinking blocks use compact drawers, with noisy output folded by default.",
      "Claude session startup refreshes auth state without injecting keychain access tokens into spawned processes.",
      "Anonymous app and updater events can help measure release health and can be disabled in Settings.",
    ],
  },
  {
    version: "v0.1.2",
    label: "Usage update",
    displayDate: "May 2026",
    summary:
      "A usage and project visibility release for tracking token spend, session activity, and saved Claude Code work across projects.",
    changes: [
      "Usage dashboard with range filters, token and cost rollups, history, budgets, and CSV/JSON export.",
      "Project dashboard with active session counts, attention counts, usage totals, and direct session open actions.",
      "Expanded global search across session metadata and transcript content.",
      "Grid title synchronization and additional single-mode/grid handoff fixes.",
      "Native build commands, centralized session metadata updates, and startup/search performance improvements.",
    ],
  },
  {
    version: "v0.1.1",
    label: "Stability update",
    displayDate: "Apr 2026",
    summary:
      "A reliability pass for live sessions, attention management, Claude token setup, and packaged-app behavior.",
    changes: [
      "Smoother sidebar activity promotion and session attention management.",
      "Claude OAuth refresh support, token setup flow, and smarter stuck-turn detection.",
      "Deferred grid handoff while sessions are busy, plus fixes for single-session to grid handoff.",
      "macOS TCC strings, stderr filtering, and title edit focus fixes.",
      "Signed installer and updater artifacts published through GitHub Releases.",
    ],
  },
  {
    version: "v0.1.0",
    label: "Initial preview",
    displayDate: "Apr 2026",
    summary:
      "The first public shape of Blackcrab: a macOS-first desktop workspace for running Claude Code sessions side-by-side.",
    changes: [
      "Tileable session grid for parallel Claude Code work.",
      "Local session discovery from Claude Code project data.",
      "Token, context, and cost signals in the session surface.",
      "Integrated terminal drawer and in-app preview pane.",
      "Docs covering setup, requirements, privacy, security, and limitations.",
    ],
  },
  {
    version: "Next",
    label: "In progress",
    displayDate: "Planned",
    summary:
      "Blackcrab is on the App Store for iPhone and iPad. Android support and improvements to setup are planned.",
    changes: [
      "Blackcrab Remote for Android.",
      "Clearer setup checks for Claude Code installation and authentication.",
      "More practical devlog posts from building the desktop and mobile workflow.",
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
