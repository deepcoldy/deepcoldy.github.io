"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["y"],{Ec(e,s,r){r.N(s);var n=r.r("A"),t=r.r("R"),i=r.r("DZ");function o(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"hc-session-backend-herdr-core",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hc-session-backend-herdr-core",children:"#"}),"hc Session Backend (herdr-core)"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://github.com/herdrdev/herdr-core",rel:"noopener noreferrer",target:"_blank",children:"herdr-core"})," (command ",(0,n.jsx)(s.code,{children:"herdr-core"})," / ",(0,n.jsx)(s.code,{children:"hc"}),") is a headless terminal server: a long-running core process hosts the terminals, and clients create, read and attach to them over a local socket. With ",(0,n.jsx)(s.code,{children:"hc"})," as the botmux session backend, the CLI runs in an hc terminal: it survives daemon restarts, the in-browser Web Terminal works as usual, and you can attach to the same session from a local terminal with ",(0,n.jsx)(s.code,{children:"botmux list"}),"."]}),`
`,(0,n.jsx)(s.p,{children:"First, check whether it fits:"}),`





























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"You want"}),(0,n.jsx)(s.th,{children:"Use hc?"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Many sessions on one machine, with the tmux server saturating a CPU core"}),(0,n.jsx)(s.td,{children:"Yes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"A long-lived CLI that survives daemon restarts, plus the Web Terminal"}),(0,n.jsx)(s.td,{children:"Yes, same as tmux"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:["A file sandbox (",(0,n.jsx)(s.code,{children:"sandbox"}),")"]}),(0,n.jsx)(s.td,{children:"Yes, same as tmux"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"/adopt"})," an existing terminal session"]}),(0,n.jsx)(s.td,{children:"No, use tmux / Herdr / Zellij"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"A daemon running on macOS"}),(0,n.jsx)(s.td,{children:"Yes, using the officially signed herdr-core archive"})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:["The default backend is still tmux, but ",(0,n.jsx)(s.strong,{children:"when tmux is missing, fails its probe, or is blocked by the runtime, botmux automatically prepares and falls back to hc"}),". hc is integrated out of the box and can also be selected explicitly. A session is refused only when both tmux and hc are unavailable."]}),`
`,(0,n.jsxs)(s.h2,{id:"why-switch",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#why-switch",children:"#"}),"Why switch"]}),`
`,(0,n.jsx)(s.p,{children:"With tmux, every session is handled by one single-threaded tmux server, and botmux also polls each screen to read it. With many sessions that server process becomes the bottleneck. In a load test with 200 terminals each redrawing 5 times a second, the tmux server used about 32% of a CPU core, and about 59% counting botmux's screen polling; under the same load hc used about 8% and 11%. At 20 redraws a second tmux capped out around 66%, while hc used about 33–36%."}),`
`,(0,n.jsx)(s.p,{children:"hc pushes output to botmux, which keeps a local screen mirror, so reading a screen no longer means polling every session. With only a few sessions there is no noticeable difference; staying on tmux is fine."}),`
`,(0,n.jsxs)(s.h2,{id:"1-get-herdr-core",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#1-get-herdr-core",children:"#"}),"1. Get herdr-core"]}),`
`,(0,n.jsxs)(s.p,{children:["The minimum supported version is ",(0,n.jsx)(s.strong,{children:"herdr-core 0.1.19"})," on ",(0,n.jsx)(s.strong,{children:"Linux or macOS"}),"; the integrated pinned release is ",(0,n.jsx)(s.strong,{children:"0.1.23"}),"."]}),`
`,(0,n.jsx)(s.p,{children:"botmux looks for the executable in this order and uses the first one it finds:"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["The absolute path in ",(0,n.jsx)(s.code,{children:"BOTMUX_HC_BIN"}),". When set, only that path is probed; a failure never falls through or triggers a download."]}),`
`,(0,n.jsxs)(s.li,{children:["The embedded/managed ",(0,n.jsx)(s.code,{children:"bin/herdr-core"})," under the botmux data root (default ",(0,n.jsx)(s.code,{children:"~/.botmux/bin/herdr-core"}),"; it moves with a custom data directory)."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"herdr-core"})," on ",(0,n.jsx)(s.code,{children:"PATH"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"hc"})," on ",(0,n.jsx)(s.code,{children:"PATH"}),"."]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["If none is usable, botmux releases the embedded 0.1.23 asset or downloads that exact platform archive. Both the archive and binary must match their pinned SHA256 digests, ",(0,n.jsx)(s.code,{children:"--version"})," must pass, and installation into location 2 is atomic. Linux binaries are fully static (one binary serves glibc and musl); macOS uses the officially signed archive. Unowned existing binaries are never overwritten, and your own ",(0,n.jsx)(s.code,{children:"~/.local/bin/hc"})," is never modified."]}),`
`,(0,n.jsxs)(s.p,{children:["To pin your own binary, set ",(0,n.jsx)(s.code,{children:"BOTMUX_HC_BIN"})," to its absolute path. As the ",(0,n.jsx)(s.strong,{children:"same system user"})," that runs the daemon, you can check:"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"/path/to/herdr-core"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --version"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # should print hc 0.1.19 or newer"})]})})})}),`
`,(0,n.jsx)(s.p,{children:"Checking the version starts no core; don't use this binary to run other subcommands by hand, for the reason given under \"botmux's private core\" below."}),`
`,(0,n.jsxs)(s.h2,{id:"2-turn-on-hc",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#2-turn-on-hc",children:"#"}),"2. Turn on hc"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"For a single bot (recommended)"}),", either way works:"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["Dashboard → ",(0,n.jsx)(s.strong,{children:"Bot config"})," → set the bot's ",(0,n.jsx)(s.strong,{children:"Backend type"})," to ",(0,n.jsx)(s.code,{children:"hc"}),". It applies to new sessions; running sessions keep their original backend."]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["Add ",(0,n.jsx)(s.code,{children:"backendType"})," to the bot in ",(0,n.jsx)(s.code,{children:"~/.botmux/bots.json"}),":"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "name"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "codex-hc"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "codex"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "backendType"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "hc"'})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:["Then run ",(0,n.jsx)(s.code,{children:"botmux restart"}),"."]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"As the default for the whole deployment"}),": set this in ",(0,n.jsx)(s.code,{children:"~/.botmux/.env"}),", then ",(0,n.jsx)(s.code,{children:"botmux restart"}),"."]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"BACKEND_TYPE"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"hc"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:["A per-bot ",(0,n.jsx)(s.code,{children:"backendType"})," takes priority over this global default."]}),`
`,(0,n.jsx)(s.p,{children:"Before every new hc session, botmux checks that herdr-core runs and is new enough. A default-tmux session checks tmux first and falls back to hc only when tmux is unavailable and there is no tmux session to reattach. It logs the fallback and freezes the effective backend and terminal address. If both are unavailable, startup is refused with both diagnoses."}),`
`,(0,n.jsx)(s.p,{children:"The daemon also prepares and checks hc at startup: when tmux is unavailable but hc works, startup continues with an automatic-fallback notice. It hard-fails only when tmux and hc are both unavailable, or when every bot and active session is explicitly pinned to an unusable hc."}),`
`,(0,n.jsxs)(s.p,{children:["Historical ",(0,n.jsx)(s.code,{children:'backendType: "pty"'})," / ",(0,n.jsx)(s.code,{children:"BACKEND_TYPE=pty"})," values are normalized to hc with a one-time warning. New and edited configurations no longer offer pty."]}),`
`,(0,n.jsx)(s.p,{children:"The Dashboard backend selector lists only valid backends in both light and dark themes:"}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.img,{src:"/img/hc-backend-dashboard-light.png",alt:"Session backend selector in the light theme"}),`
`,(0,n.jsx)(s.img,{src:"/img/hc-backend-dashboard-dark.png",alt:"Session backend selector in the dark theme"})]}),`
`,(0,n.jsx)(i.P,{type:"warning",title:"Check old sessions before switching",children:(0,n.jsxs)(s.p,{children:[`
Each session remembers the backend it was created with, so changing a bot's `,(0,n.jsx)(s.code,{children:"backendType"})," does not move existing sessions. The exception is sessions created by very early versions that never recorded a backend: they follow the bot's new setting, their original tmux session can no longer be reattached, and the next message cold-starts them."]})}),`
`,(0,n.jsxs)(s.h2,{id:"3-botmuxs-private-core",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#3-botmuxs-private-core",children:"#"}),"3. botmux's private core"]}),`
`,(0,n.jsx)(s.p,{children:"botmux uses only its own hc core, fully separate from any hc you use yourself:"}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"Item"}),(0,n.jsx)(s.th,{children:"botmux's core"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:["Core name (",(0,n.jsx)(s.code,{children:"HC_SESSION"}),")"]}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"botmux"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Socket"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"$XDG_RUNTIME_DIR/herdr-core/botmux.sock"})," when set. Otherwise ",(0,n.jsx)(s.code,{children:"/run/user/<uid>/herdr-core/botmux.sock"})," on Linux, or ",(0,n.jsx)(s.code,{children:"~/.botmux/hc/botmux.sock"})," under the botmux data root on macOS"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Config directory"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"~/.botmux/hc/config"}),"; botmux writes its ",(0,n.jsx)(s.code,{children:"herdr-core/config.toml"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"State directory"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"botmux.state"})," next to the socket"]})]})]})]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["botmux never reads, connects to or modifies your own core (usually ",(0,n.jsx)(s.code,{children:"default"}),") or the config in ",(0,n.jsx)(s.code,{children:"~/.config/herdr-core"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:["When botmux calls hc it drops inherited ",(0,n.jsx)(s.code,{children:"HC_*"})," variables and sets the items above explicitly, so ",(0,n.jsx)(s.code,{children:"HC_SESSION"})," or ",(0,n.jsx)(s.code,{children:"HC_SOCKET"})," in your shell cannot steer a session to another core."]}),`
`,(0,n.jsx)(s.li,{children:"All bot daemons of the same system user share this one core. Every terminal carries its session's full ID as a label, and botmux checks that label before reattaching or closing, so it never touches another session's terminal."}),`
`,(0,n.jsxs)(s.li,{children:["The CLI inside a terminal sees the daemon's own ",(0,n.jsx)(s.code,{children:"XDG_CONFIG_HOME"})," / ",(0,n.jsx)(s.code,{children:"XDG_STATE_HOME"}),", not the private directories botmux gives the core."]}),`
`,(0,n.jsxs)(s.li,{children:["The socket path is limited to 107 bytes. If ",(0,n.jsx)(s.code,{children:"XDG_RUNTIME_DIR"})," is too long, new sessions are refused with a hint to use a shorter directory."]}),`
`]}),`
`,(0,n.jsx)(i.P,{type:"warning",title:"Don't run hc commands against botmux's socket by hand",children:(0,n.jsxs)(s.p,{children:[`
Any hc command starts a core by itself when it cannot connect, and the new core passes the environment of the process that started it to every later terminal. Running hc by hand against botmux's socket can therefore start botmux's core with your shell's environment, including any `,(0,n.jsx)(s.code,{children:"HC_*"})," settings in it. Use ",(0,n.jsx)(s.code,{children:"botmux list"})," to look at or attach to sessions: it drops ",(0,n.jsx)(s.code,{children:"HC_*"})," variables and pins botmux's private config when it calls hc, and checks that a terminal belongs to the session before attaching."]})}),`
`,(0,n.jsxs)(s.h2,{id:"4-enter-the-same-session-locally",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#4-enter-the-same-session-locally",children:"#"}),"4. Enter the same session locally"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" list"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:["The list shows the actual backend of each session; hc sessions show as ",(0,n.jsx)(s.code,{children:"hc: bmx-xxxxxxxx"}),". Select one and press Enter to attach; press ",(0,n.jsx)(s.strong,{children:"Ctrl+\\"})," to detach (detaching leaves the session running). A suspended session is resumed first."]}),`
`,(0,n.jsx)(s.p,{children:"Before attaching, botmux asks the core directly whether the terminal is still live and labelled for this session, then attaches to that verified terminal address. It refuses, instead of opening an empty shell that pretends to be the original CLI, when:"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"botmux's core is not running;"}),`
`,(0,n.jsx)(s.li,{children:"the terminal has ended or no longer exists;"}),`
`,(0,n.jsx)(s.li,{children:"a terminal with the same name belongs to another session."}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["On macOS, the ",(0,n.jsx)(s.strong,{children:"💻 Open …"})," button on Feishu cards uses the same ownership check when attaching to an hc session."]}),`
`,(0,n.jsxs)(s.p,{children:["In the Dashboard, enable ",(0,n.jsx)(s.strong,{children:"Automatically create Herdr tabs"})," under ",(0,n.jsx)(s.strong,{children:"Bot Config → Advanced → Session backend"}),", or set ",(0,n.jsx)(s.code,{children:'"hcHerdrTabs": true'})," on that bot in ",(0,n.jsx)(s.code,{children:"bots.json"}),". The setting defaults to off and applies to hc sessions. When a session starts or a new worker reattaches, botmux registers one Tab per topic in a native Space grouped by working directory on its private core."]}),`
`,(0,n.jsxs)(s.p,{children:["New tabs use the Botmux session title, falling back to the hc session name (",(0,n.jsx)(s.code,{children:"bmx-<first eight characters of the session ID>"}),"). Registration works before Herdr App connects. Add the private core as a Machine in Herdr App to see the registered tabs. Turning it off applies when a session next starts or a new worker reattaches. Existing tabs can be managed in Herdr App, and a parked tab stays parked if the same worker reconnects. Botmux manages terminal recovery."]}),`
`,(0,n.jsxs)(s.h2,{id:"5-session-lifecycle",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#5-session-lifecycle",children:"#"}),"5. Session lifecycle"]}),`
`,(0,n.jsxs)(s.p,{children:["Each session maps to an hc terminal with a fixed name, ",(0,n.jsx)(s.code,{children:"bmx-<first 8 characters of the session ID>"}),", labelled with the full session ID."]}),`






























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"What happened"}),(0,n.jsx)(s.th,{children:"The CLI"}),(0,n.jsx)(s.th,{children:"What botmux does"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"botmux restart"})}),(0,n.jsx)(s.td,{children:"Keeps running"}),(0,n.jsx)(s.td,{children:"Reattaches without restarting the CLI"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"The hc core restarts or crashes"}),(0,n.jsx)(s.td,{children:"Keeps running"}),(0,n.jsx)(s.td,{children:"Reconnects, checks the terminal is still this session's, reattaches and refreshes the screen"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"The machine rebooted and the terminal is gone"}),(0,n.jsx)(s.td,{children:"Already exited"}),(0,n.jsx)(s.td,{children:"Keeps the session record; the next message resumes the previous conversation"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"/close"}),", the close button, or ",(0,n.jsx)(s.code,{children:"botmux delete"})]}),(0,n.jsx)(s.td,{children:"Ended"}),(0,n.jsx)(s.td,{children:"Ends and removes the terminal after checking its label; a terminal with a different label is left alone"})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:["If you run ",(0,n.jsx)(s.code,{children:"botmux delete"})," while the daemon is offline and the terminal's label does not match, herdr-core is unavailable, or the query gives no answer, the delete is refused and the session is kept, rather than marking it closed and leaving an unmanaged CLI behind."]}),`
`,(0,n.jsxs)(s.p,{children:["The core (socket) a terminal lives on is recorded when the session is first created. Even if the daemon's environment changes later (for example a different ",(0,n.jsx)(s.code,{children:"XDG_RUNTIME_DIR"}),"), botmux still looks for it on that original core."]}),`
`,(0,n.jsxs)(s.p,{children:["On Linux, hc runs the core and its terminals in systemd user units when ",(0,n.jsx)(s.code,{children:"XDG_RUNTIME_DIR"})," is ",(0,n.jsx)(s.code,{children:"/run/user/<uid>"}),". For local macOS sessions, hc starts the core through launchd."]}),`
`,(0,n.jsx)(i.P,{type:"warning",title:"Upgrading herdr-core",children:(0,n.jsx)(s.p,{children:`
Replacing the binary on disk does not replace a core that is already running. If the running botmux core is older than 0.1.19, new sessions are refused, and the error names that core's socket and pid. botmux does not restart it for you, because ending the core ends every terminal in it; once you have confirmed no session needs keeping, end that process and try again.`})}),`
`,(0,n.jsxs)(s.h2,{id:"6-differences-from-tmux-and-limitations",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#6-differences-from-tmux-and-limitations",children:"#"}),"6. Differences from tmux and limitations"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsxs)(s.strong,{children:["No ",(0,n.jsx)(s.code,{children:"/adopt"})]}),": botmux does not scan terminals in hc. To adopt an existing external session, use tmux / Herdr / Zellij."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"No tmux copy mode"}),": scrolling in the Web Terminal comes from the browser's own scrollback; when a worker reattaches it restores up to about 3000 lines of history."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Terminal size between workers"}),": while no worker is attached (for example during the few seconds of a daemon restart), the terminal stays at 160×50 instead of being resized."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsxs)(s.strong,{children:["Strict process environment, ",(0,n.jsx)(s.code,{children:"launchShell"}),", and removing session environment variables"]})," all take effect in the terminal's launch script, the same as with tmux."]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"7-pending-upstream-fixes",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#7-pending-upstream-fixes",children:"#"}),"7. Pending upstream fixes"]}),`
`,(0,n.jsx)(s.p,{children:"botmux works around the following; once they are fixed upstream the workarounds can go:"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["An observer attaching or detaching resets the terminal size to the core's default (",(0,n.jsx)(s.a,{href:"https://github.com/herdrdev/herdr-core/pull/199",rel:"noopener noreferrer",target:"_blank",children:"herdrdev/herdr-core#199"}),")."]}),`
`,(0,n.jsxs)(s.li,{children:["A core with a different state directory unconditionally removes an existing socket before binding, taking over from the core that is serving it (",(0,n.jsx)(s.a,{href:"https://github.com/herdrdev/herdr-core/pull/200",rel:"noopener noreferrer",target:"_blank",children:"herdrdev/herdr-core#200"}),"). botmux therefore pins the state directory next to the socket."]}),`
`,(0,n.jsx)(s.li,{children:"Attaching with history adds one extra blank line where the history meets the screen."}),`
`,(0,n.jsx)(s.li,{children:'Features still under discussion upstream: turning off "start a core when none answers", removing environment variables when creating a terminal, and an input client that does not take over the size.'}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"8-troubleshooting",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#8-troubleshooting",children:"#"}),"8. Troubleshooting"]}),`





























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"Symptom"}),(0,n.jsx)(s.th,{children:"Check first"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"New sessions fail with herdr-core unavailable"}),(0,n.jsxs)(s.td,{children:["As the daemon's user, run ",(0,n.jsx)(s.code,{children:"~/.botmux/bin/herdr-core --version"})," (or wherever you put it) and confirm it prints ",(0,n.jsx)(s.code,{children:"hc 0.1.19"})," or newer; when ",(0,n.jsx)(s.code,{children:"BOTMUX_HC_BIN"})," is set, only that path is used"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"The core is reported older than 0.1.19"}),(0,n.jsx)(s.td,{children:'See "Upgrading herdr-core" above'})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"The runtime directory is missing or the socket path is too long"}),(0,n.jsxs)(s.td,{children:["Check ",(0,n.jsx)(s.code,{children:"XDG_RUNTIME_DIR"})," in the daemon's environment: the directory must exist and the path must be short enough"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"botmux list"})," says the terminal has ended or no longer exists"]}),(0,n.jsx)(s.td,{children:"Send the session a message in Feishu; it resumes the previous conversation, and you can attach after that"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:["Your own ",(0,n.jsx)(s.code,{children:"hc ls"})," doesn't show ",(0,n.jsx)(s.code,{children:"bmx-*"})," terminals"]}),(0,n.jsxs)(s.td,{children:["Expected: they live in botmux's private core, not in your ",(0,n.jsx)(s.code,{children:"default"})," core"]})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"for-contributors",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#for-contributors",children:"#"}),"For contributors"]}),`
`,(0,n.jsxs)(s.p,{children:["The default unit tests don't need herdr-core. Cases that start a real hc need a 0.1.19+ binary in ",(0,n.jsx)(s.code,{children:"BOTMUX_HC_TEST_BIN"})," and are skipped without one; they all run in a private temporary ",(0,n.jsx)(s.code,{children:"XDG_RUNTIME_DIR"})," and never reach the real sockets under ",(0,n.jsx)(s.code,{children:"/run/user/<uid>"}),"."]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(o,{...e})}):o(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["en%2Fhc.md"]={toc:[{id:"why-switch",text:"Why switch",depth:2},{id:"1-get-herdr-core",text:"1. Get herdr-core",depth:2},{id:"2-turn-on-hc",text:"2. Turn on hc",depth:2},{id:"3-botmuxs-private-core",text:"3. botmux's private core",depth:2},{id:"4-enter-the-same-session-locally",text:"4. Enter the same session locally",depth:2},{id:"5-session-lifecycle",text:"5. Session lifecycle",depth:2},{id:"6-differences-from-tmux-and-limitations",text:"6. Differences from tmux and limitations",depth:2},{id:"7-pending-upstream-fixes",text:"7. Pending upstream fixes",depth:2},{id:"8-troubleshooting",text:"8. Troubleshooting",depth:2},{id:"for-contributors",text:"For contributors",depth:2}],title:"hc Session Backend (herdr-core)",headingTitle:"hc Session Backend (herdr-core)",frontmatter:{}},r.d(s,{},{default:a})}}]);