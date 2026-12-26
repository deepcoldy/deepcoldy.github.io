"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["dk"],{Fm(e,s,n){n.N(s);var r=n.r("A"),t=n.r("R"),i=n.r("DZ");function o(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"zmx-session-backend",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zmx-session-backend",children:"#"}),"ZMX Session Backend"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"https://github.com/neurosnap/zmx",rel:"noopener noreferrer",target:"_blank",children:"ZMX"})," is a lightweight terminal session manager. With ZMX as the botmux session backend, the CLI runs inside a ZMX session process: it survives daemon restarts, and you can ",(0,r.jsx)(s.code,{children:"zmx attach"})," from a local terminal at any time to keep working with the full terminal UI."]}),`
`,(0,r.jsx)(s.p,{children:"First, check whether it fits:"}),`





























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"You want"}),(0,r.jsx)(s.th,{children:"Use ZMX?"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"A long-lived CLI that survives daemon restarts, plus native local takeover"}),(0,r.jsx)(s.td,{children:"Yes"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"botmux's in-browser Web Terminal"}),(0,r.jsxs)(s.td,{children:["No, use ",(0,r.jsx)(s.a,{href:"/en/tmux.html",children:"tmux"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"/adopt"})," an existing terminal session"]}),(0,r.jsx)(s.td,{children:"No, use tmux / Herdr / Zellij"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["A file sandbox (",(0,r.jsx)(s.code,{children:"sandbox"}),")"]}),(0,r.jsx)(s.td,{children:"No, use tmux / PTY"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Run ",(0,r.jsx)(s.code,{children:"codex-app"}),", ",(0,r.jsx)(s.code,{children:"mira"}),", ",(0,r.jsx)(s.code,{children:"mir"}),", or ",(0,r.jsx)(s.code,{children:"dsh"})]}),(0,r.jsx)(s.td,{children:"No, use tmux / PTY"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["ZMX is ",(0,r.jsx)(s.strong,{children:"explicit opt-in"}),": botmux does not install it, and finding ",(0,r.jsx)(s.code,{children:"zmx"})," on ",(0,r.jsx)(s.code,{children:"PATH"})," never makes botmux pick it automatically."]}),`
`,(0,r.jsxs)(s.h2,{id:"1-install-zmx",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#1-install-zmx",children:"#"}),"1. Install ZMX"]}),`
`,(0,r.jsxs)(s.p,{children:["You need ",(0,r.jsx)(s.strong,{children:"zmx 0.7.0 or newer"}),". ZMX officially supports macOS and Linux."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Homebrew (macOS / Linuxbrew)"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"brew"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" neurosnap/tap/zmx"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# or mise"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"mise"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" use"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -g"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" github:neurosnap/zmx@latest"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["On other hosts, download the binary for your architecture from the ",(0,r.jsx)(s.a,{href:"https://github.com/neurosnap/zmx#install",rel:"noopener noreferrer",target:"_blank",children:"official ZMX install instructions"}),"."]}),`
`,(0,r.jsxs)(s.p,{children:["Then check it ",(0,r.jsx)(s.strong,{children:"as the same system user that runs the botmux daemon"}),":"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"zmx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" version"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # must be >= 0.7.0"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"zmx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" list"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"      # listing works (even if empty) = the control channel is usable"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["Why 0.7.0: from that release on, ",(0,r.jsx)(s.code,{children:"zmx send"}),' only queues input into the session. It no longer takes over the terminal\'s "leader" (the client that decides terminal size) or changes the terminal size. Older versions scramble the screen botmux reads. See upstream ',(0,r.jsx)(s.a,{href:"https://github.com/neurosnap/zmx/issues/201",rel:"noopener noreferrer",target:"_blank",children:"issue #201"}),"."]}),`
`,(0,r.jsxs)(i.P,{type:"warning",title:"Recreate old sessions after upgrading from 0.6",children:[(0,r.jsxs)(s.p,{children:[`
Replacing the `,(0,r.jsx)(s.code,{children:"zmx"})," binary on disk does not replace session processes that are already running. After upgrading to 0.7.0+, manually stop and recreate every session started under 0.6, then restart botmux. botmux does not migrate them for you, and ",(0,r.jsx)(s.code,{children:"botmux restart"})," alone is not enough."]}),(0,r.jsxs)(s.p,{children:["The typical symptom if you skip this: ",(0,r.jsx)(s.code,{children:"zmx send"})," reports success, but the CLI never receives the input (a 0.6 session process silently drops 0.7's new message type)."]})]}),`
`,(0,r.jsxs)(s.h2,{id:"2-enable-zmx",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#2-enable-zmx",children:"#"}),"2. Enable ZMX"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"For a single bot (recommended)"}),", pick either way:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["Dashboard → ",(0,r.jsx)(s.strong,{children:"Bot Config"})," → set that bot's ",(0,r.jsx)(s.strong,{children:"Backend type"})," to ",(0,r.jsx)(s.code,{children:"zmx"}),". It applies to new sessions; running sessions keep the backend they started with."]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["Add ",(0,r.jsx)(s.code,{children:"backendType"})," to that bot in ",(0,r.jsx)(s.code,{children:"~/.botmux/bots.json"}),":"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "name"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "codex-zmx"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "codex"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "backendType"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "zmx"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["Then run ",(0,r.jsx)(s.code,{children:"botmux restart"}),"."]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"As the default for the whole deployment"}),": set this in ",(0,r.jsx)(s.code,{children:"~/.botmux/.env"}),", then ",(0,r.jsx)(s.code,{children:"botmux restart"}),"."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"BACKEND_TYPE"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"zmx"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["A per-bot ",(0,r.jsx)(s.code,{children:"backendType"})," takes priority over this global default."]}),`
`,(0,r.jsxs)(s.p,{children:["Before every new ZMX session, botmux checks that ",(0,r.jsx)(s.code,{children:"zmx"})," runs, the version is high enough, and ",(0,r.jsx)(s.code,{children:"zmx list"})," works. If any check fails, it refuses to start and tells you why in the topic, with install commands. It ",(0,r.jsx)(s.strong,{children:"never silently switches to another backend"}),"."]}),`
`,(0,r.jsxs)(s.h2,{id:"3-enter-the-same-session-locally",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#3-enter-the-same-session-locally",children:"#"}),"3. Enter the same session locally"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" list"})]})})})}),`
`,(0,r.jsx)(s.p,{children:"The list shows the actual backend of each session. Select a ZMX session and press Enter to attach to its ZMX session. If that session no longer exists, the command refuses instead of opening an empty shell that pretends to be the original CLI."}),`
`,(0,r.jsxs)(s.p,{children:["When the daemon runs on ",(0,r.jsx)(s.strong,{children:"macOS"}),", you can also open it from the Lark card:"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["Dashboard → ",(0,r.jsx)(s.strong,{children:"Global Settings"})," → turn on ",(0,r.jsx)(s.strong,{children:"Enable native CLI opening"})," (off by default)."]}),`
`,(0,r.jsxs)(s.li,{children:["Keep ",(0,r.jsx)(s.strong,{children:"Native CLI open mode"})," on ",(0,r.jsx)(s.strong,{children:"Attach current session (recommended)"}),"."]}),`
`,(0,r.jsx)(s.li,{children:'Cards then show a "💻 Open …" button (for example "💻 Open Claude Code"). Clicking it attaches iTerm2 / Terminal to the same ZMX session instead of starting a second CLI. Only people with operate permission can use it.'}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"Once you attach locally, you are the session's leader: your terminal decides the size and the fullscreen UI. Messages you keep sending from Lark do not take that away."}),`
`,(0,r.jsxs)(s.h2,{id:"4-session-lifecycle",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#4-session-lifecycle",children:"#"}),"4. Session lifecycle"]}),`
`,(0,r.jsxs)(s.p,{children:["Each session maps to a ZMX session with a fixed name: ",(0,r.jsx)(s.code,{children:"bmx-<first 8 chars of the session ID>"}),"."]}),`






























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"What happens"}),(0,r.jsx)(s.th,{children:"The CLI"}),(0,r.jsx)(s.th,{children:"What botmux does"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux restart"})}),(0,r.jsx)(s.td,{children:"Keeps running"}),(0,r.jsx)(s.td,{children:"Reconnects in batches without restarting the CLI"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"ZMX session is gone at restore time (e.g. host reboot)"}),(0,r.jsx)(s.td,{children:"Has exited"}),(0,r.jsx)(s.td,{children:"Keeps the session record instead of cleaning it up; the next message starts it again, continuing the earlier conversation"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Worker or output watcher disconnects"}),(0,r.jsx)(s.td,{children:"Keeps running"}),(0,r.jsx)(s.td,{children:"Reconnects after confirming the ZMX session is still there"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"/close"})," or the close button"]}),(0,r.jsx)(s.td,{children:"Is stopped"}),(0,r.jsx)(s.td,{children:"Force-stops the ZMX session too, so no unmanaged process is left behind"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["The ZMX socket directory (the local directory ZMX uses to communicate) is recorded when the session is first created. Even if the daemon's environment changes later (for example a different ",(0,r.jsx)(s.code,{children:"XDG_RUNTIME_DIR"}),"), botmux still looks in the original directory and does not mistake a live session for a missing one."]}),`
`,(0,r.jsxs)(s.h2,{id:"5-limits-compared-with-tmux",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#5-limits-compared-with-tmux",children:"#"}),"5. Limits compared with tmux"]}),`
`,(0,r.jsxs)(s.p,{children:["The ZMX lifecycle is close to tmux, but what botmux gets from ZMX is a ",(0,r.jsx)(s.strong,{children:"plain-text screen"}),", not a full terminal picture:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"No color, cursor, or fullscreen UI"}),": botmux reads the current screen as plain text through ",(0,r.jsx)(s.code,{children:"zmx history"}),", and that text is what you see in Lark. For the raw colored UI, ",(0,r.jsx)(s.code,{children:"zmx attach"})," locally."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"No Web Terminal"}),": session cards do not offer botmux's browser terminal."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Fixed terminal size"}),": without a local attach, botmux-managed sessions run at a fixed ",(0,r.jsx)(s.strong,{children:"120×24"}),", the CLI wraps at 120 columns, and that is the width you see in Lark. botmux cannot change it; for a different size, ",(0,r.jsx)(s.code,{children:"zmx attach"})," locally and let your terminal decide."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"At most 64 KiB per input"}),": ZMX gives no delivery acknowledgement for input, so botmux sends small chunks and rejects any single input over 64 KiB before sending. When the result is uncertain, it does not resend automatically, so the same content is never submitted twice."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Limited history"}),": botmux can only read the scrollback ZMX still keeps; older output gets pushed out. It is not a full recording, and output from the instant before the CLI exits may be missed. That is why Workflow's raw terminal replay is less complete on ZMX than on tmux."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Slight screen delay"}),": botmux reads as soon as output changes. Even without a change signal (for example, pure Chinese output), it re-reads on a timer, at most about 1.5 seconds apart. It also forces one more read before each turn ends so the final reply is complete."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"6-unsupported-combinations",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#6-unsupported-combinations",children:"#"}),"6. Unsupported combinations"]}),`
`,(0,r.jsx)(s.p,{children:"For these combinations botmux refuses at startup and tells you in the topic what to change:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"/adopt"})}),": ZMX sessions cannot be scanned or adopted. To adopt an existing external session, use tmux / Herdr / Zellij."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:[(0,r.jsx)(s.code,{children:"codex-app"}),", ",(0,r.jsx)(s.code,{children:"mira"}),", ",(0,r.jsx)(s.code,{children:"mir"}),", ",(0,r.jsx)(s.code,{children:"dsh"})]}),': these CLIs tell botmux "this turn is done" through hidden terminal control sequences, which are lost in a plain-text screen. Use tmux / PTY for them.']}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"File sandbox"}),": the CLI inside a ZMX session is not started directly by botmux, so botmux cannot wrap it in its file sandbox. Any time ",(0,r.jsx)(s.code,{children:'backendType: "zmx"'})," meets ",(0,r.jsx)(s.code,{children:"sandbox: true"}),", global ",(0,r.jsx)(s.code,{children:"BOTMUX_SANDBOX=1"}),", or the legacy ",(0,r.jsx)(s.code,{children:"readIsolation: true"}),", startup is refused on every platform. If you need isolation, switch to tmux / PTY; otherwise turn the sandbox setting off. See ",(0,r.jsx)(s.a,{href:"/en/sandbox.html",children:"File sandbox"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Antigravity zero-injection mode"}),": Antigravity cannot use ",(0,r.jsx)(s.code,{children:'promptInjection: "none"'}),' on ZMX. See the "Zero prompt injection" section in ',(0,r.jsx)(s.a,{href:"/en/bots-json.html",children:"bots.json configuration"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"7-troubleshooting",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#7-troubleshooting",children:"#"}),"7. Troubleshooting"]}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Symptom"}),(0,r.jsx)(s.th,{children:"Check first"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"New sessions fail, saying zmx is unavailable"}),(0,r.jsxs)(s.td,{children:["As the daemon's user, run ",(0,r.jsx)(s.code,{children:"zmx version"})," and ",(0,r.jsx)(s.code,{children:"zmx list"}),": version ≥ 0.7.0, ",(0,r.jsx)(s.code,{children:"zmx"})," on ",(0,r.jsx)(s.code,{children:"PATH"}),", socket directory writable"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"zmx send"})," succeeds, but the CLI gets nothing"]}),(0,r.jsx)(s.td,{children:"Most likely an old 0.6 session is still running; stop and recreate it (see the upgrade note above)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Local ",(0,r.jsx)(s.code,{children:"zmx attach"})," cannot find a ",(0,r.jsx)(s.code,{children:"bmx-*"})," session"]}),(0,r.jsxs)(s.td,{children:["If you set ",(0,r.jsx)(s.code,{children:"ZMX_DIR"}),", make sure the daemon and your local shell use the same value; or just enter through ",(0,r.jsx)(s.code,{children:"botmux list"}),", which uses the directory recorded for the session"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"A session is stuck or won't start for no clear reason"}),(0,r.jsxs)(s.td,{children:["Check ",(0,r.jsx)(s.code,{children:"botmux logs"}),". When a probe is inconclusive, botmux would rather refuse than start a duplicate CLI or delete a session that is still alive"]})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"Two more notes:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["botmux keeps the ",(0,r.jsx)(s.code,{children:"ZMX_DIR"})," you set, but clears inherited ",(0,r.jsx)(s.code,{children:"ZMX_SESSION"})," / ",(0,r.jsx)(s.code,{children:"ZMX_SESSION_PREFIX"})," so sessions cannot nest inside ZMX and a name prefix cannot rewrite ",(0,r.jsx)(s.code,{children:"bmx-*"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["The Dashboard session query endpoints report the ZMX backend and session name, but that does not mean the session is alive. See ",(0,r.jsx)(s.a,{href:"/en/dashboard.html#read-only-query-endpoints",children:"Read-only query endpoints"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"for-contributors",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#for-contributors",children:"#"}),"For contributors"]}),`
`,(0,r.jsxs)(s.p,{children:["The default ",(0,r.jsx)(s.code,{children:"bun run test"})," runs only mocked and pure unit tests, so you ",(0,r.jsx)(s.strong,{children:"don't need ZMX installed"}),". Tests that launch a real ",(0,r.jsx)(s.code,{children:"zmx"})," live in ",(0,r.jsx)(s.code,{children:"*.e2e.ts"}),", run only when E2E is requested explicitly, and skip automatically when ZMX is missing, the same as the tmux / Herdr E2E suites."]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(o,{...e})}):o(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["en%2Fzmx.md"]={toc:[{id:"1-install-zmx",text:"1. Install ZMX",depth:2},{id:"2-enable-zmx",text:"2. Enable ZMX",depth:2},{id:"3-enter-the-same-session-locally",text:"3. Enter the same session locally",depth:2},{id:"4-session-lifecycle",text:"4. Session lifecycle",depth:2},{id:"5-limits-compared-with-tmux",text:"5. Limits compared with tmux",depth:2},{id:"6-unsupported-combinations",text:"6. Unsupported combinations",depth:2},{id:"7-troubleshooting",text:"7. Troubleshooting",depth:2},{id:"for-contributors",text:"For contributors",depth:2}],title:"ZMX Session Backend",headingTitle:"ZMX Session Backend",frontmatter:{}},n.d(s,{},{default:l})}}]);