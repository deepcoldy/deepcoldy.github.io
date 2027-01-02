"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["x"],{HU(e,n,s){s.N(n);var t=s.r("A"),r=s.r("R");function i(e){let n={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(n.h1,{id:"macos-desktop-app",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#macos-desktop-app",children:"#"}),"macOS Desktop App"]}),`
`,(0,t.jsxs)(n.p,{children:["Botmux Desktop is a native Swift + WKWebView Mac app. It bundles the standalone ",(0,t.jsx)(n.code,{children:"botmux"})," binary, so you ",(0,t.jsxs)(n.strong,{children:["don't need Node or a pre-installed ",(0,t.jsx)(n.code,{children:"botmux"})," CLI"]}),". Double-click it to set up your first bot, manage the background service, browse the Dashboard, and read logs."]}),`
`,(0,t.jsx)(n.p,{children:"It's a good fit when:"}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:"You run botmux on a Mac and want a lightweight native window and menu-bar icon instead of memorizing CLI commands."}),`
`,(0,t.jsx)(n.li,{children:"You'd rather not manage Node versions or multiple global CLI installs."}),`
`,(0,t.jsx)(n.li,{children:"You want botmux to start silently when you log in to macOS and keep its runtime up to date automatically."}),`
`]}),`
`,(0,t.jsxs)(n.blockquote,{children:[`
`,(0,t.jsxs)(n.p,{children:["System requirement: ",(0,t.jsx)(n.strong,{children:"macOS 13.0 (Ventura) or later"})," (separate Apple Silicon ",(0,t.jsx)(n.code,{children:"arm64"})," and Intel ",(0,t.jsx)(n.code,{children:"x64"})," builds). For Linux servers or dev boxes, keep using the command-line install in ",(0,t.jsx)(n.a,{href:"/en/quickstart.html",children:"Quick Start"}),"."]}),`
`]}),`
`,(0,t.jsxs)(n.h2,{id:"how-it-relates-to-the-cli",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-it-relates-to-the-cli",children:"#"}),"How it relates to the CLI"]}),`






























`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{}),(0,t.jsxs)(n.th,{children:["Desktop app (native ",(0,t.jsx)(n.code,{children:"Botmux.app"}),")"]}),(0,t.jsx)(n.th,{children:"CLI (curl / npm install)"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Runtime"}),(0,t.jsxs)(n.td,{children:["Seeded from the app bundle into ",(0,t.jsx)(n.code,{children:"~/.botmux/app-runtime/botmux"})," (self-updatable in place)"]}),(0,t.jsxs)(n.td,{children:["The ",(0,t.jsx)(n.code,{children:"botmux"})," binary/package you installed"]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Config, sessions, logs"}),(0,t.jsxs)(n.td,{children:["All in ",(0,t.jsx)(n.code,{children:"~/.botmux"})]}),(0,t.jsxs)(n.td,{children:["All in ",(0,t.jsx)(n.code,{children:"~/.botmux"})," (",(0,t.jsx)(n.strong,{children:"the same directory"}),")"]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Terminal / Agent CLI"}),(0,t.jsxs)(n.td,{children:["Automatically maintains ",(0,t.jsx)(n.code,{children:"~/.botmux/bin/botmux"})," shim when missing or dangling (never overwrites a working CLI)"]}),(0,t.jsx)(n.td,{children:"Existing global command"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Bot processes"}),(0,t.jsx)(n.td,{children:"Managed by the app runtime, or coexists with an external CLI"}),(0,t.jsxs)(n.td,{children:["Started by ",(0,t.jsx)(n.code,{children:"botmux start"})]})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:["Both sides share ",(0,t.jsxs)(n.strong,{children:["the same ",(0,t.jsx)(n.code,{children:"~/.botmux"})]}),": bot configuration (",(0,t.jsx)(n.code,{children:"bots.json"}),"), sessions, logs, and fleet state are identical. Moving between the CLI and the desktop app requires no reconfiguration, and agents/terminals work out of the box with ",(0,t.jsx)(n.code,{children:"botmux"}),"."]}),`
`,(0,t.jsxs)(n.p,{children:["But ",(0,t.jsx)(n.strong,{children:"only one side can manage the bots at a time"}),". When the app opens it first identifies which install is running the fleet: an older locatable packaged CLI is aligned to the app runtime on first launch; a source checkout or a newer CLI is followed instead; a runtime whose launcher cannot be located requires a manual align/takeover. See ",(0,t.jsx)(n.a,{href:"#what-happens-when-the-app-opens-alignment--cli-coexistence",children:"What happens when the app opens"}),"."]}),`
`,(0,t.jsxs)(n.h2,{id:"install",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#install",children:"#"}),"Install"]}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:["Open ",(0,t.jsx)(n.a,{href:"https://github.com/deepcoldy/botmux/releases",rel:"noopener noreferrer",target:"_blank",children:"GitHub Releases"})," and find the latest stable release."]}),`
`,(0,t.jsxs)(n.li,{children:["Download the package matching your Mac's architecture (",(0,t.jsx)(n.code,{children:".dmg"})," or ",(0,t.jsx)(n.code,{children:".zip"}),`):
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Apple Silicon (M1 / M2 / M3 / M4, etc.)"}),": ",(0,t.jsx)(n.code,{children:"Botmux-<version>-mac-arm64.dmg"})]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Intel Mac"}),": ",(0,t.jsx)(n.code,{children:"Botmux-<version>-mac-x64.dmg"})]}),`
`,(0,t.jsxs)(n.li,{children:["Both the app bundle and its embedded CLI are signed with Apple Developer ID and notarized, so Gatekeeper opens them cleanly. The embedded CLI pins identifier ",(0,t.jsx)(n.code,{children:"com.botmux.cli"})," so macOS TCC permissions survive runtime self-updates."]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(n.li,{children:["Open the DMG and drag ",(0,t.jsx)(n.strong,{children:"Botmux"})," into the ",(0,t.jsx)(n.strong,{children:"Applications"})," folder."]}),`
`,(0,t.jsx)(n.li,{children:"Launch Botmux from Applications or Launchpad (single-instance lock prevents duplicate windows and brings the existing window forward on reopen)."}),`
`]}),`
`,(0,t.jsxs)(n.blockquote,{children:[`
`,(0,t.jsxs)(n.p,{children:["Only stable releases ship desktop packages. Preview tags (",(0,t.jsx)(n.code,{children:"-canary"}),", ",(0,t.jsx)(n.code,{children:"-beta"}),", ",(0,t.jsx)(n.code,{children:"-rc"}),") are CLI only. Desktop packages attach asynchronously after the release is published, so they may take a few minutes to appear."]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:"Before you start"}),": the AI CLIs you plan to use (such as ",(0,t.jsx)(n.code,{children:"claude"})," or ",(0,t.jsx)(n.code,{children:"codex"}),") still need to be installed and logged in from a terminal, and tmux is required by default. See ",(0,t.jsx)(n.a,{href:"/en/prerequisites.html",children:"Prerequisites"}),". The app probes your login shell PATH (zsh / bash / fish), so commands available in your terminal are available to bots started by the app."]}),`
`,(0,t.jsxs)(n.h2,{id:"first-run",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#first-run",children:"#"}),"First run"]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:"You've never configured a bot"}),": just double-click the app — no terminal or pre-installed CLI needed. The app automatically starts a local-only (",(0,t.jsx)(n.code,{children:"127.0.0.1"}),') onboarding dashboard and opens the "Add Bot" wizard:']}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Feishu QR scan"})," (recommended): scan once in Feishu to automatically create the app, configure permissions, and bring the bot online."]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Manual App ID / Secret"}),': if you already have a Feishu or Lark Open Platform app, switch to "Manual App ID / Secret" and enter credentials and administrator details.']}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Local only"}),": create a local bot without connecting to Feishu."]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:"Once the first bot is saved, the service starts it and transitions to Running automatically — no app restart needed. If you quit before configuring any bot, the local onboarding service is cleanly stopped too."}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:"You've used the CLI before"}),": just open the app. It reads the existing bots and run records in ",(0,t.jsx)(n.code,{children:"~/.botmux"})," and aligns to or follows them according to the version rules below."]}),`
`,(0,t.jsxs)(n.h2,{id:"everyday-use",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#everyday-use",children:"#"}),"Everyday use"]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"When running"}),": the window renders the full Web Dashboard directly (Overview, Sessions, Groups, Schedules, Bot Profiles, Settings, bundle/media export downloads, and 中 / EN switch), identical to the browser experience; see ",(0,t.jsx)(n.a,{href:"/en/dashboard.html",children:"Dashboard"}),"."]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"When stopped / unconfigured / degraded"}),": the window shows a lightweight native status page with Start / Restart / Align / Update Runtime / View Logs / Logs Folder / Launch at Login controls and a 中 / EN toggle. If a legacy CLI LaunchAgent (",(0,t.jsx)(n.code,{children:"~/Library/LaunchAgents/com.botmux.daemon.plist"}),") is detected, both the status page and the menu bar warn you to run ",(0,t.jsx)(n.code,{children:"botmux autostart disable"})," to avoid duplicate login launches."]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:"Common tasks:"}),`





























`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:"I want to…"}),(0,t.jsx)(n.th,{children:"Do this"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Start / stop / restart all bots"}),(0,t.jsxs)(n.td,{children:["Use ",(0,t.jsx)(n.strong,{children:"Start Botmux / Stop / Restart"})," in the menu bar icon, or the buttons on the status page"]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Read logs"}),(0,t.jsxs)(n.td,{children:["Click ",(0,t.jsx)(n.strong,{children:"Open Logs Folder"})," (",(0,t.jsx)(n.code,{children:"~/.botmux/logs"}),") in the menu bar, or ",(0,t.jsx)(n.strong,{children:"View Logs"})," on the status page"]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Run automatically at login"}),(0,t.jsxs)(n.td,{children:["Enable ",(0,t.jsx)(n.strong,{children:"Launch at Login"})," (native macOS ",(0,t.jsx)(n.code,{children:"SMAppService"}),"). The app launches silently in the menu bar and brings the service up"]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Close the window"}),(0,t.jsxs)(n.td,{children:["The red close button only ",(0,t.jsx)(n.strong,{children:"hides the window"}),"; bots keep running in the background. Click the menu bar icon or reopen the app to bring it back"]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Switch UI language"}),(0,t.jsxs)(n.td,{children:["Click ",(0,t.jsx)(n.strong,{children:"EN / 中文"})," in the status page header to switch both the status page and native menus (defaults to macOS system language)"]})]})]})]}),`
`,(0,t.jsx)(n.p,{children:"Menu bar icon menu (automatically localized in Chinese or English):"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,t.jsxs)(n.code,{children:[(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{children:"Botmux · Running (N/M online)"})}),`
`,(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{children:"App Runtime <version>"})}),`
`,(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{children:"──────────────────────────"})}),`
`,(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{children:"Check for Updates / Update Runtime to <ver> / Download Botmux.app <ver>…"})}),`
`,(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{children:"──────────────────────────"})}),`
`,(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{children:"Show Console"})}),`
`,(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{children:"Start Botmux / Stop / Restart"})}),`
`,(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{children:"──────────────────────────"})}),`
`,(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{children:"Launch at Login"})}),`
`,(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{children:"Open Logs Folder"})}),`
`,(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{children:"Open ~/.botmux"})}),`
`,(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{children:"──────────────────────────"})}),`
`,(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{children:"Quit Botmux (⌘Q)"})})]})})}),`
`,(0,t.jsxs)(n.blockquote,{children:[`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:"Quit Botmux"})," exits the desktop shell only; it ",(0,t.jsx)(n.strong,{children:"does not stop configured bots"})," (just like closing a terminal after ",(0,t.jsx)(n.code,{children:"botmux start"}),"). Click ",(0,t.jsx)(n.strong,{children:"Stop"})," first if you want the bots stopped too."]}),`
`]}),`
`,(0,t.jsxs)(n.h2,{id:"what-happens-when-the-app-opens-alignment--cli-coexistence",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#what-happens-when-the-app-opens-alignment--cli-coexistence",children:"#"}),"What happens when the app opens (alignment & CLI coexistence)"]}),`
`,(0,t.jsxs)(n.p,{children:["On launch, the app checks ",(0,t.jsx)(n.code,{children:"~/.botmux/app-runtime/botmux"})," and any running fleet, and keeps using whichever launcher it can locate:"]}),`





























`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:"Current state"}),(0,t.jsx)(n.th,{children:"What the app does"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Nothing running"}),(0,t.jsxs)(n.td,{children:["Starts with ",(0,t.jsx)(n.code,{children:"~/.botmux/app-runtime/botmux"})," (or local onboarding if 0 bots configured)"]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Already run by the app runtime"}),(0,t.jsxs)(n.td,{children:["Shows the Dashboard directly; if a newer ",(0,t.jsx)(n.code,{children:"Botmux.app"})," was just installed, smoothly restarts onto the new runtime"]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:["Run by an ",(0,t.jsx)(n.strong,{children:"older, locatable packaged CLI"})," (the standalone binary the curl installer puts at ",(0,t.jsx)(n.code,{children:"~/.botmux/bin/botmux"}),", or an npm/pnpm global install), with configured bots or an online daemon"]}),(0,t.jsx)(n.td,{children:"On first app launch it automatically aligns the fleet to the app runtime (a normal handover: sessions restore automatically, config is untouched); the app runtime manages the fleet afterwards"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:["Run by a ",(0,t.jsx)(n.strong,{children:"git source checkout"})," or a ",(0,t.jsx)(n.strong,{children:"newer CLI"})]}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.strong,{children:"Never silently hijacks or downgrades"}),"; it keeps following that install, routes start/stop/restart through its own program, and offers manual align / update actions in the menu bar and status page"]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"A botmux fleet is running but its launcher cannot be located (for example the launcher file was deleted)"}),(0,t.jsxs)(n.td,{children:["It does not take over automatically; the menu-bar menu shows a ",(0,t.jsx)(n.strong,{children:"Switch to App Runtime (Restart Fleet)"})," entry to recover with the bundled runtime manually (when bots are configured or a daemon is online). The status page's ",(0,t.jsx)(n.strong,{children:"Align"})," button covers the older locatable-CLI row above"]})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:["An alignment or takeover is a ",(0,t.jsx)(n.strong,{children:"normal handover"}),"; your CLI install isn't being broken:"]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:["It never deletes or changes the configuration in ",(0,t.jsx)(n.code,{children:"~/.botmux"}),"."]}),`
`,(0,t.jsxs)(n.li,{children:["In-progress sessions resume after the restart, just like with ",(0,t.jsx)(n.code,{children:"botmux restart"}),"."]}),`
`,(0,t.jsx)(n.li,{children:"Only botmux's own core processes are replaced; plugin services are unaffected."}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:["Automatic alignment only triggers when bots are configured or a daemon is online. The extreme 0-bot onboarding record (empty ",(0,t.jsx)(n.code,{children:"bots.json"}),", dashboard process only) does not meet the trigger condition: run ",(0,t.jsx)(n.code,{children:"botmux stop"})," in a terminal to clear the record, reopen the app, and use the Add Bot wizard."]}),`
`,(0,t.jsxs)(n.p,{children:["CLI shim (",(0,t.jsx)(n.code,{children:"~/.botmux/bin/botmux"}),"):"]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:["On an app-only machine, the app creates ",(0,t.jsx)(n.code,{children:"~/.botmux/bin/botmux"})," pointing to ",(0,t.jsx)(n.code,{children:"~/.botmux/app-runtime/botmux"}),", and adds ",(0,t.jsx)(n.code,{children:"~/.botmux/bin"})," to your shell profile at most once when no ",(0,t.jsx)(n.code,{children:"botmux"})," is already on PATH (it does not rewrite the entry if you remove it yourself)."]}),`
`,(0,t.jsxs)(n.li,{children:["If a working external CLI install already owns ",(0,t.jsx)(n.code,{children:"~/.botmux/bin/botmux"}),", the app leaves it untouched and only repairs missing or dangling launchers."]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:["Also, ",(0,t.jsx)(n.strong,{children:"while the app is open"}),", if you run ",(0,t.jsx)(n.code,{children:"botmux restart"})," / ",(0,t.jsx)(n.code,{children:"botmux start"})," in a terminal, a locatable install is re-detected within a few seconds: a source checkout or newer CLI keeps being followed; an older packaged CLI is handled by the alignment rules above. This keeps two versions from connecting to the same bots at once."]}),`
`,(0,t.jsxs)(n.h2,{id:"upgrading--runtime-self-updates",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#upgrading--runtime-self-updates",children:"#"}),"Upgrading & runtime self-updates"]}),`
`,(0,t.jsxs)(n.p,{children:["The ",(0,t.jsx)(n.strong,{children:"runtime"})," and the ",(0,t.jsx)(n.strong,{children:"native shell"})," update independently:"]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"In-app / automatic runtime updates"}),`:
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:["Shares the single ",(0,t.jsx)(n.code,{children:"maintenance.autoUpdate"})," setting (in Dashboard Settings or ",(0,t.jsx)(n.code,{children:"~/.botmux/config.json"}),"): when enabled, updates apply on the daemon schedule (or automatically by the app when the fleet is not app-managed); when disabled, the menu bar shows a ",(0,t.jsx)(n.code,{children:"●"})," badge and a macOS notification so you can click ",(0,t.jsx)(n.strong,{children:"Update Runtime"})," or ",(0,t.jsx)(n.strong,{children:"Check for Updates"})," to upgrade ",(0,t.jsx)(n.code,{children:"~/.botmux/app-runtime/botmux"})," in place ",(0,t.jsx)(n.strong,{children:"without re-downloading a DMG"}),"."]}),`
`,(0,t.jsxs)(n.li,{children:["Every runtime update enforces cryptographic verification (SHA-512 for registry packages, fail-closed ",(0,t.jsx)(n.code,{children:".sha256"})," for GitHub Releases — a missing checksum rejects the update), keeps a ",(0,t.jsx)(n.code,{children:"botmux.prev"})," backup before swapping, and automatically rolls back to the previous working runtime if post-swap probing or fleet restart fails."]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"App shell updates"}),`:
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:["When a newer ",(0,t.jsx)(n.code,{children:"Botmux.app"})," shell is published for your architecture (",(0,t.jsx)(n.code,{children:"arm64"})," or ",(0,t.jsx)(n.code,{children:"x64"}),"), the menu bar and notifications offer ",(0,t.jsxs)(n.strong,{children:["Download Botmux.app ",(0,t.jsx)(n.code,{children:"<version>"}),"…"]}),". Download the new DMG and drag it into Applications to replace the old bundle."]}),`
`,(0,t.jsxs)(n.li,{children:["After replacing the DMG and reopening the app: if the app runtime manages the fleet, the app seeds the new build into ",(0,t.jsx)(n.code,{children:"~/.botmux/app-runtime"})," and smoothly restarts onto it (in-progress sessions are restored automatically); if the app is following a CLI install, upgrading the shell does not touch that CLI — upgrade the CLI separately with ",(0,t.jsx)(n.code,{children:"botmux update"})," or by re-running the curl install script, and the two versions may differ."]}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(n.h2,{id:"switching-back-to-the-cli",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switching-back-to-the-cli",children:"#"}),"Switching back to the CLI"]}),`
`,(0,t.jsx)(n.p,{children:"To manage bots purely from the terminal again:"}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsxs)(n.li,{children:["Click ",(0,t.jsx)(n.strong,{children:"Stop"})," in the menu bar (optional, avoids an extra restart)."]}),`
`,(0,t.jsxs)(n.li,{children:["Turn off ",(0,t.jsx)(n.strong,{children:"Launch at Login"})," in the menu bar or status page."]}),`
`,(0,t.jsxs)(n.li,{children:["Choose ",(0,t.jsx)(n.strong,{children:"Quit Botmux"})," (or press ⌘Q)."]}),`
`,(0,t.jsxs)(n.li,{children:["In a terminal, run ",(0,t.jsx)(n.code,{children:"botmux start"})," (if you stopped first) or ",(0,t.jsx)(n.code,{children:"botmux restart"})," (if still running)."]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:"As long as the app isn't open, the CLI keeps managing the bots; if you open the app again later, it identifies the install and follows, aligns, or takes over using the rules above."}),`
`,(0,t.jsxs)(n.blockquote,{children:[`
`,(0,t.jsxs)(n.p,{children:["Keeping both ",(0,t.jsx)(n.strong,{children:"Launch at Login"})," and the CLI's ",(0,t.jsx)(n.code,{children:"botmux autostart enable"})," active brings the CLI up at login first; the current app recognizes locatable CLI installs (a source checkout or newer CLI is followed; an older packaged CLI is aligned by the rules) and usually avoids an extra restart. Keep just one autostart to avoid both shells staying resident: run ",(0,t.jsx)(n.code,{children:"botmux autostart disable"})," when using the desktop app, or turn off ",(0,t.jsx)(n.strong,{children:"Launch at Login"})," when using the CLI."]}),`
`]}),`
`,(0,t.jsxs)(n.h2,{id:"faq",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#faq",children:"#"}),"FAQ"]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:'The app stays on "Needs Attention" and the dashboard won\'t open?'}),`
Open `,(0,t.jsx)(n.strong,{children:"View Logs"})," on the status page or ",(0,t.jsx)(n.strong,{children:"Open Logs Folder"})," from the menu bar. Common causes include malformed ",(0,t.jsx)(n.code,{children:"~/.botmux/bots.json"})," or a port conflict; if the app is identifying an external fleet or running an alignment handover, wait a few seconds."]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsxs)(n.strong,{children:["Bots say they can't find ",(0,t.jsx)(n.code,{children:"claude"})," / ",(0,t.jsx)(n.code,{children:"codex"}),"?"]}),`
The app inherits PATH from your login shell config. Verify `,(0,t.jsx)(n.code,{children:"which claude"})," works in a new terminal; if you installed a CLI or edited your shell config after opening the app, quit (",(0,t.jsx)(n.code,{children:"⌘Q"}),"), reopen the app, and click ",(0,t.jsx)(n.strong,{children:"Restart"})," so the background service picks up the new PATH."]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:"Bots still reply after I quit the app?"}),`
Expected by design. Quitting the shell leaves the background service running; click `,(0,t.jsx)(n.strong,{children:"Stop"})," first to shut bots down."]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:"Can I use both the desktop app and the CLI?"}),`
Yes. Both share `,(0,t.jsx)(n.code,{children:"~/.botmux"}),", read-only commands (",(0,t.jsx)(n.code,{children:"botmux status"}),", ",(0,t.jsx)(n.code,{children:"botmux logs"}),") work anytime, and the app maintains ",(0,t.jsx)(n.code,{children:"~/.botmux/bin/botmux"})," for terminals and agents. When the app opens it identifies the running install: a locatable source checkout or newer CLI is followed (the start/stop/restart buttons actually invoke that CLI's program, and its core processes stay managed by the CLI); an older packaged CLI is aligned to the app runtime on first launch by the rules above; an unlocatable launcher can be aligned manually. After you quit the app, the CLI keeps managing the fleet."]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:n}={...r.R(),...e.components};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["en%2Fdesktop.md"]={toc:[{id:"how-it-relates-to-the-cli",text:"How it relates to the CLI",depth:2},{id:"install",text:"Install",depth:2},{id:"first-run",text:"First run",depth:2},{id:"everyday-use",text:"Everyday use",depth:2},{id:"what-happens-when-the-app-opens-alignment--cli-coexistence",text:"What happens when the app opens (alignment & CLI coexistence)",depth:2},{id:"upgrading--runtime-self-updates",text:"Upgrading & runtime self-updates",depth:2},{id:"switching-back-to-the-cli",text:"Switching back to the CLI",depth:2},{id:"faq",text:"FAQ",depth:2}],title:"macOS Desktop App",headingTitle:"macOS Desktop App",frontmatter:{}},s.d(n,{},{default:a})}}]);