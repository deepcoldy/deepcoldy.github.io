"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["gtv"],{Kb(e,s,n){n.N(s);var r=n.r("A"),t=n.r("R");function i(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"tmux-session-persistence",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tmux-session-persistence",children:"#"}),"Tmux Session Persistence"]}),`
`,(0,r.jsxs)(s.p,{children:['A "session backend" is how botmux hosts the CLI process. ',(0,r.jsx)(s.strong,{children:"The default backend is tmux"}),": each topic's CLI runs inside a tmux session, so when botmux itself restarts, the CLI keeps running."]}),`
`,(0,r.jsxs)(s.p,{children:['So the most common question, "will restarting botmux lose my context?", has a simple answer: ',(0,r.jsx)(s.strong,{children:"no"}),"."]}),`
`,(0,r.jsxs)(s.h2,{id:"what-happens-to-a-session-in-each-case",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#what-happens-to-a-session-in-each-case",children:"#"}),"What happens to a session in each case"]}),`
`,(0,r.jsx)(s.p,{children:"Two terms first:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Re-attach"}),": the CLI process stayed alive and botmux simply reconnects to it. Context is intact and no extra tokens are spent."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Cold resume"}),": the CLI process is gone. When the next message arrives, botmux starts a new process from the CLI's own saved conversation (for example Claude Code's ",(0,r.jsx)(s.code,{children:"--resume"}),"). The topic and context are kept; it just takes a few more seconds."]}),`
`]}),`



































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"What happened"}),(0,r.jsx)(s.th,{children:"tmux session"}),(0,r.jsx)(s.th,{children:"What you see"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"botmux restart"})," / daemon restart"]}),(0,r.jsx)(s.td,{children:"Kept"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"Re-attached"})," automatically. After a restart botmux reconnects to live sessions on its own (attach only; it does not start a new turn by itself)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"/close"})," in the topic, or the close button on the card"]}),(0,r.jsx)(s.td,{children:"Destroyed"}),(0,r.jsx)(s.td,{children:"The session ends and the CLI exits with it"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"The CLI exits or crashes on its own"}),(0,r.jsx)(s.td,{children:"Ends with it"}),(0,r.jsx)(s.td,{children:"The CLI is restarted automatically. More than 3 crashes in a row within 1 minute stops auto-restart; deterministic failures such as exit code 77 (identity/credential problem) or 127 (command not found) are retried only once. Once stopped, the Web terminal shows what went wrong, and sending another message tries again"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:'The session is "suspended" (over the resident limit, or idle too long)'}),(0,r.jsx)(s.td,{children:"Ends, memory freed"}),(0,r.jsxs)(s.td,{children:["The topic stays; the next message ",(0,r.jsx)(s.strong,{children:"cold-resumes"})," it. Rules and settings are in the ",(0,r.jsx)(s.a,{href:"/en/faq.html",children:"FAQ"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"The machine reboots"}),(0,r.jsx)(s.td,{children:"All of tmux is gone"}),(0,r.jsxs)(s.td,{children:["The topic stays; the next message ",(0,r.jsx)(s.strong,{children:"cold-resumes"})," it"]})]})]})]}),`
`,(0,r.jsxs)(s.h2,{id:"enter-a-session-from-your-local-terminal",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#enter-a-session-from-your-local-terminal",children:"#"}),"Enter a session from your local terminal"]}),`
`,(0,r.jsxs)(s.p,{children:["The easiest way is ",(0,r.jsx)(s.code,{children:"botmux list"}),":"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" list"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"           # interactive list"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" list"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --plain"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # plain-text table, good for scripts"})]})]})})}),`
`,(0,r.jsx)(s.p,{children:"Keys in the list:"}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Key"}),(0,r.jsx)(s.th,{children:"Action"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"↑"})," / ",(0,r.jsx)(s.code,{children:"↓"})]}),(0,r.jsx)(s.td,{children:"Select a session"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"Enter"})}),(0,r.jsx)(s.td,{children:"Connect to the session; a suspended session is resumed first, then connected"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"d"})}),(0,r.jsxs)(s.td,{children:["Delete (close) the session, confirmed with ",(0,r.jsx)(s.code,{children:"y"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"q"})}),(0,r.jsx)(s.td,{children:"Quit the list"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"You can also use tmux directly:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"tmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -L"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ls"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                               # list every session botmux manages"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"tmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -L"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" attach"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -t"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" bmx-"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"first"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 8"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" chars"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" of"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" session"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" I"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"D"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"  # enter a session"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["Press ",(0,r.jsx)(s.code,{children:"Ctrl+B"}),", then ",(0,r.jsx)(s.code,{children:"D"})," to leave; the CLI keeps running in the background."]}),`
`,(0,r.jsxs)(s.p,{children:["What you see inside is an ordinary terminal, exactly like running the CLI locally. The Lark topic, the ",(0,r.jsx)(s.a,{href:"/en/web-terminal.html",children:"Web terminal"})," and your local tmux all show ",(0,r.jsx)(s.strong,{children:"the same process"}),", and actions on any side stay in sync."]}),`
`,(0,r.jsxs)(s.h2,{id:"why-botmux-uses-its-own-tmux-server",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#why-botmux-uses-its-own-tmux-server",children:"#"}),"Why botmux uses its own tmux server"]}),`
`,(0,r.jsxs)(s.p,{children:["botmux sessions live on a dedicated tmux server (",(0,r.jsx)(s.code,{children:"tmux -L botmux"}),") instead of mixing with your own tmux. So whether you slip, or a bot runs ",(0,r.jsx)(s.code,{children:"tmux kill-server"})," inside its own terminal, only your own sessions on the default server are closed, not every bot session at once."]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Old sessions that were running before the upgrade"})," stay on the default server (",(0,r.jsx)(s.code,{children:"tmux attach -t bmx-…"})," still works) and move to the dedicated server the next time they have to be created again (for example a CLI restart or a cold resume). ",(0,r.jsx)(s.code,{children:"botmux list"}),", the Web terminal and the Dashboard terminal page find each session wherever it lives."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:[(0,r.jsx)(s.code,{children:"/adopt"})," is unaffected"]}),": it takes over terminals you opened on your default server; see ",(0,r.jsx)(s.a,{href:"/en/adopt.html",children:"Session Adoption (Adopt)"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"To get the old behaviour back"}),", set ",(0,r.jsx)(s.code,{children:"BOTMUX_TMUX_SOCKET=default"})," in ",(0,r.jsx)(s.code,{children:"~/.botmux/.env"}),"; new sessions then go back to the default server. You can also pick another name (letters, digits and ",(0,r.jsx)(s.code,{children:"_"})," ",(0,r.jsx)(s.code,{children:"."})," ",(0,r.jsx)(s.code,{children:"-"})," only); an invalid value falls back to ",(0,r.jsx)(s.code,{children:"botmux"}),", never silently to the default server."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"TMUX_TMPDIR"})," works as usual; the socket file is ",(0,r.jsx)(s.code,{children:"$TMUX_TMPDIR/tmux-<uid>/botmux"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"tmux-is-missing-or-doesnt-work",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tmux-is-missing-or-doesnt-work",children:"#"}),"tmux is missing or doesn't work"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Auto-install"}),": when ",(0,r.jsx)(s.code,{children:"botmux start"})," / ",(0,r.jsx)(s.code,{children:"botmux restart"})," can't find tmux, it first tries to install it for you, and if that fails it prints a manual install command and stops (unless you explicitly set ",(0,r.jsx)(s.code,{children:"BACKEND_TYPE=pty"}),"). See ",(0,r.jsx)(s.a,{href:"/en/prerequisites.html",children:"Prerequisites"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"No silent backend switch"}),": if tmux doesn't work when a new session starts, botmux refuses to start it and posts a card in Lark with the reason and the install command (",(0,r.jsx)(s.code,{children:"brew install tmux"})," on macOS, ",(0,r.jsx)(s.code,{children:"sudo apt-get install -y tmux"})," on Debian/Ubuntu)."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"tmux is installed but won't start"}),": this usually means a container's seccomp/sandbox policy blocks the ",(0,r.jsx)(s.code,{children:"clone3"})," / ",(0,r.jsx)(s.code,{children:"clone"})," system calls. In that case the card doesn't ask you to install tmux; it tells you to allow those two system calls."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Emergency workaround"}),": the card mentions ",(0,r.jsx)(s.code,{children:"BACKEND_TYPE=pty"})," as a temporary bypass, but pty sessions don't survive a botmux restart."]}),`
`,(0,r.jsx)(s.li,{children:"Sessions that are already running are not affected by a single failed probe and can still be re-attached."}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"switch-to-another-backend",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switch-to-another-backend",children:"#"}),"Switch to another backend"]}),`
`,(0,r.jsxs)(s.p,{children:["Day to day you only need tmux. If you really need to switch, use the ",(0,r.jsx)(s.code,{children:"BACKEND_TYPE"})," environment variable globally, or ",(0,r.jsx)(s.code,{children:"backendType"})," in bots.json for a single bot (see ",(0,r.jsx)(s.a,{href:"/en/bots-json.html",children:"bots.json configuration"}),"):"]}),`



































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Backend"}),(0,r.jsx)(s.th,{children:"When to use it"}),(0,r.jsx)(s.th,{children:"Re-attached after a restart?"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"tmux"})}),(0,r.jsx)(s.td,{children:"Default, recommended"}),(0,r.jsx)(s.td,{children:"Yes"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"pty"})}),(0,r.jsx)(s.td,{children:"Emergency: tmux really can't run on this machine"}),(0,r.jsx)(s.td,{children:"No, the next message cold-resumes"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"herdr"})," / ",(0,r.jsx)(s.code,{children:"zellij"})]}),(0,r.jsx)(s.td,{children:"You already use one of these terminal tools and want to see bot sessions inside it"}),(0,r.jsx)(s.td,{children:"Yes"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"zmx"})}),(0,r.jsxs)(s.td,{children:["You want the lightweight ZMX to host sessions; see ",(0,r.jsx)(s.a,{href:"/en/zmx.html",children:"ZMX session backend"})]}),(0,r.jsx)(s.td,{children:"Yes"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"hc"})}),(0,r.jsxs)(s.td,{children:["Many sessions and the tmux server has become the bottleneck (Linux or macOS, bring your own herdr-core ≥ 0.1.19); see ",(0,r.jsx)(s.a,{href:"/en/hc.html",children:"hc session backend"})]}),(0,r.jsx)(s.td,{children:"Yes"})]})]})]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example: temporarily run the whole machine on pty (emergency only)"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"BACKEND_TYPE"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"pty"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" start"})]})]})})}),`
`,(0,r.jsx)(s.p,{children:"A few things to keep in mind:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Only new sessions are affected"}),": each session remembers the backend it was created with, so existing sessions don't move when you change the setting."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Bots with the sandbox enabled"})," can only use ",(0,r.jsx)(s.code,{children:"tmux"}),", ",(0,r.jsx)(s.code,{children:"hc"})," or ",(0,r.jsx)(s.code,{children:"pty"}),". ",(0,r.jsx)(s.code,{children:"herdr"}),", ",(0,r.jsx)(s.code,{children:"zellij"})," and ",(0,r.jsx)(s.code,{children:"zmx"})," don't support the sandbox's file isolation and are blocked before launch; see ",(0,r.jsx)(s.a,{href:"/en/sandbox.html",children:"Sandbox"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Remote-style CLIs bring their own backend"}),": ",(0,r.jsx)(s.code,{children:"riff"}),", ",(0,r.jsx)(s.code,{children:"mojo"})," and ",(0,r.jsx)(s.code,{children:"remote-runner"})," don't run a process on this machine, so the backend automatically follows the CLI; you don't (and can't) set it separately. Conversely, if an ordinary CLI is configured with one of these backends, it automatically falls back to a local backend."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"herdr-where-sessions-are-placed",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#herdr-where-sessions-are-placed",children:"#"}),"herdr: where sessions are placed"]}),`
`,(0,r.jsxs)(s.p,{children:["With the ",(0,r.jsx)(s.code,{children:"herdr"})," backend, by default each topic gets a new workspace in the herdr session ",(0,r.jsx)(s.code,{children:"botmux"}),", which botmux manages itself. To have bot sessions show up in the herdr you are already using, change the placement."]}),`








































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Values"}),(0,r.jsx)(s.th,{children:"Notes"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"sessionName"})}),(0,r.jsxs)(s.td,{children:["Session name, default ",(0,r.jsx)(s.code,{children:"botmux"})]}),(0,r.jsx)(s.td,{children:"Which herdr session to use. When it points to another session, that session must already be running; botmux won't start it for you"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"placement"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"workspace"})," (default) / ",(0,r.jsx)(s.code,{children:"tab"})," / ",(0,r.jsx)(s.code,{children:"split"})]}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"workspace"}),": a new workspace per topic; ",(0,r.jsx)(s.code,{children:"tab"}),": a new tab in the target workspace; ",(0,r.jsx)(s.code,{children:"split"}),": a split pane in the target tab"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"workspace"})}),(0,r.jsx)(s.td,{children:"Workspace id or label"}),(0,r.jsxs)(s.td,{children:["Used by ",(0,r.jsx)(s.code,{children:"tab"})," / ",(0,r.jsx)(s.code,{children:"split"}),". If nothing matches, the focused workspace is used"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"tab"})}),(0,r.jsx)(s.td,{children:"Tab id or label"}),(0,r.jsxs)(s.td,{children:["For ",(0,r.jsx)(s.code,{children:"split"}),", the tab to split; if it isn't found, a tab with this name is created. For ",(0,r.jsx)(s.code,{children:"tab"}),", the label of the new tab"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"splitDirection"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"right"})," (default) / ",(0,r.jsx)(s.code,{children:"down"})]}),(0,r.jsxs)(s.td,{children:["Only used with ",(0,r.jsx)(s.code,{children:"split"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"chatTypes"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"group"}),", ",(0,r.jsx)(s.code,{children:"p2p"})]}),(0,r.jsxs)(s.td,{children:["Only new sessions of these chat types use the placement; other sessions still go to ",(0,r.jsx)(s.code,{children:"botmux"}),". Leave it out to apply to every session"]})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"There are two places to configure it. They are merged field by field, and bots.json wins:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Whole machine"}),": ",(0,r.jsx)(s.code,{children:"BOTMUX_HERDR_SESSION_NAME"}),", ",(0,r.jsx)(s.code,{children:"BOTMUX_HERDR_PLACEMENT"}),", ",(0,r.jsx)(s.code,{children:"BOTMUX_HERDR_WORKSPACE"}),", ",(0,r.jsx)(s.code,{children:"BOTMUX_HERDR_TAB"}),", ",(0,r.jsx)(s.code,{children:"BOTMUX_HERDR_SPLIT_DIRECTION"})," and ",(0,r.jsx)(s.code,{children:"BOTMUX_HERDR_CHAT_TYPES"})," (comma-separated, e.g. ",(0,r.jsx)(s.code,{children:"group,p2p"}),") in ",(0,r.jsx)(s.code,{children:"~/.botmux/.env"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Single bot"}),": the ",(0,r.jsx)(s.code,{children:"herdr"})," block in bots.json. Fields you set override the matching environment variable; fields you leave out keep the environment value."]}),`
`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "backendType"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "herdr"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "herdr"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sessionName"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "default"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "placement"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "split"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "tab"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "3"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "chatTypes"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"group"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"A few things to keep in mind:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:["You need at least ",(0,r.jsx)(s.code,{children:"sessionName"})," or ",(0,r.jsx)(s.code,{children:"placement"})]})," (after merging both places). Setting only sub-fields such as ",(0,r.jsx)(s.code,{children:"workspace"})," or ",(0,r.jsx)(s.code,{children:"tab"})," does nothing; sessions still get a new workspace in the default ",(0,r.jsx)(s.code,{children:"botmux"})," session."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Only new sessions are affected"}),"; existing sessions stay where they are."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"When sessions go into your own herdr session"}),", closing a topic only closes the bot's own pane, never your session."]}),`
`]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(i,{...e})}):i(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["en%2Ftmux.md"]={toc:[{id:"what-happens-to-a-session-in-each-case",text:"What happens to a session in each case",depth:2},{id:"enter-a-session-from-your-local-terminal",text:"Enter a session from your local terminal",depth:2},{id:"why-botmux-uses-its-own-tmux-server",text:"Why botmux uses its own tmux server",depth:2},{id:"tmux-is-missing-or-doesnt-work",text:"tmux is missing or doesn't work",depth:2},{id:"switch-to-another-backend",text:"Switch to another backend",depth:2},{id:"herdr-where-sessions-are-placed",text:"herdr: where sessions are placed",depth:2}],title:"Tmux Session Persistence",headingTitle:"Tmux Session Persistence",frontmatter:{}},n.d(s,{},{default:o})}}]);