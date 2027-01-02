"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([[9],{GP(e,s,n){n.N(s);var r=n.r("A"),t=n.r("R"),i=n.r("DZ");function o(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...t.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"dashboard-control-panel",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dashboard-control-panel",children:"#"}),"Dashboard Control Panel"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.video,{src:"../img/video-v7-dashboard-en.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,r.jsxs)(s.p,{children:["The Dashboard is botmux's built-in web admin console. One page lets you manage sessions, groups, scheduled tasks, workflows, and configuration for ",(0,r.jsx)(s.strong,{children:"every bot"})," on this machine, without typing commands into each Lark group."]}),`
`,(0,r.jsxs)(s.h2,{id:"open-the-dashboard",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#open-the-dashboard",children:"#"}),"Open the Dashboard"]}),`
`,(0,r.jsx)(s.p,{children:"On the machine running botmux:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" dashboard"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"          # Print the login link (creates a token on first run)"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" dashboard"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" rotate"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # Switch to a new token; old links stop working immediately"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"botmux dashboard current"})," does exactly the same as the bare command; it is just the explicit form."]}),`
`,(0,r.jsxs)(s.p,{children:["The ",(0,r.jsx)(s.strong,{children:"first line of output is always the link and nothing else"}),", so scripts can use ",(0,r.jsx)(s.code,{children:"botmux dashboard | head -1"}),". The following lines are:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"工作台: …"}),": a link straight to the ",(0,r.jsx)(s.strong,{children:"Cockpit"}),", handy as a bookmark."]}),`
`,(0,r.jsx)(s.li,{children:"A safety notice (see below)."}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["The default port is ",(0,r.jsx)(s.code,{children:"7891"}),"; change it with the ",(0,r.jsx)(s.code,{children:"BOTMUX_DASHBOARD_PORT"})," environment variable."]}),`
`,(0,r.jsxs)(s.p,{children:["If you use the ",(0,r.jsx)(s.a,{href:"/en/desktop.html",children:"macOS Desktop App"}),", you can open the Dashboard right from the App window."]}),`
`,(0,r.jsxs)(s.h3,{id:"what-the-token-in-the-link-is",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#what-the-token-in-the-link-is",children:"#"}),"What the token in the link is"]}),`
`,(0,r.jsx)(s.p,{children:"The token is a login credential, like a long-lived key:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["The same link logs you in again and again, and keeps working after ",(0,r.jsx)(s.code,{children:"botmux restart"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["Only ",(0,r.jsx)(s.code,{children:"botmux dashboard rotate"})," changes the key, and the old link stops working."]}),`
`,(0,r.jsxs)(s.li,{children:["After you first open a ",(0,r.jsx)(s.code,{children:"?t=<token>"})," link, the browser remembers the login and the token is removed from the address bar."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"when-the-link-has-no-token",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#when-the-link-has-no-token",children:"#"}),"When the link has no token"]}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"How you deploy"}),(0,r.jsx)(s.th,{children:"What the link looks like"}),(0,r.jsx)(s.th,{children:"Why"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Bound to the ",(0,r.jsx)(s.a,{href:"/en/platform.html",children:"central platform"})," (remote access on and bound)"]}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"https://m-<machineId>.<platform-domain>/"}),", ",(0,r.jsx)(s.strong,{children:"no token"})]}),(0,r.jsx)(s.td,{children:"The platform sends you through single sign-on first and knows who you are. The token does nothing here and would only be a leak risk"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Your own reverse proxy (",(0,r.jsx)(s.code,{children:"BOTMUX_PUBLIC_URL"}),") or a Devbox short link"]}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"https://<your-domain>/?t=<token>"}),", ",(0,r.jsx)(s.strong,{children:"with token"})]}),(0,r.jsx)(s.td,{children:"The proxy only forwards requests and does not identify you, so the token is the only ticket in"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"LAN only"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"http://<lan-ip>:7891/?t=<token>"}),", ",(0,r.jsx)(s.strong,{children:"with token"})]}),(0,r.jsx)(s.td,{children:"Same as above"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"The Dashboard itself decides whether to drop the token (it knows which address the link uses). When it cannot tell, it keeps the token: an extra token is a minor nuisance, a missing one can lock you out."}),`
`,(0,r.jsxs)(s.p,{children:['Once bound to the platform, the "local IP + token" direct link is hidden by default; it is only a fallback for when the platform has problems. If you really need it, rerun the command with the flag named in its output. That flag is deliberately left out of ',(0,r.jsx)(s.code,{children:"--help"})," so an AI running automation does not add it by habit and write the token into a chat transcript."]}),`
`,(0,r.jsxs)(i.P,{type:"warning",title:"The link is an admin password",children:[(0,r.jsxs)(s.p,{children:[`
Send a `,(0,r.jsx)(s.code,{children:"?t="})," link only to yourself. ",(0,r.jsx)(s.strong,{children:"Never paste it into a group chat"}),": chat history is kept for a long time and can be forwarded or screenshotted. When someone asks how to get in, tell them to run ",(0,r.jsx)(s.code,{children:"botmux dashboard"})," on the server themselves."]}),(0,r.jsxs)(s.p,{children:["If you suspect a leak, run ",(0,r.jsx)(s.code,{children:"botmux dashboard rotate"})," right away; every old link stops working on the spot."]})]}),`
`,(0,r.jsxs)(s.h3,{id:"browsing-without-logging-in-read-only-mode",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#browsing-without-logging-in-read-only-mode",children:"#"}),"Browsing without logging in: read-only mode"]}),`
`,(0,r.jsxs)(s.p,{children:["Opening the Dashboard without a token puts you in ",(0,r.jsx)(s.strong,{children:"read-only mode"}),' by default: you can see "watch the work" pages such as sessions, scheduled tasks, and the group list, but you cannot change anything, and admin pages like Bot Config, Skills, Webhook, and Terminal are hidden.']}),`
`,(0,r.jsxs)(s.p,{children:["If you do not want people on your network to see this, turn off ",(0,r.jsx)(s.strong,{children:"Allow tokenless read-only dashboard access"})," under ",(0,r.jsx)(s.strong,{children:"Global Settings → General → Access"}),". The exact boundary is described in ",(0,r.jsx)(s.a,{href:"#public-read-only-and-the-token-boundary",children:"Public read-only and the token boundary"}),"."]}),`
`,(0,r.jsxs)(s.h2,{id:"pages-at-a-glance",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pages-at-a-glance",children:"#"}),"Pages at a glance"]}),`
`,(0,r.jsx)(s.p,{children:"The left navigation has five groups. Pages marked 🔒 only appear after you log in with the token."}),`
























































































































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Group"}),(0,r.jsx)(s.th,{children:"Page"}),(0,r.jsx)(s.th,{children:"What it is for"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Overview"}),(0,r.jsx)(s.td,{children:"Workbench"}),(0,r.jsx)(s.td,{children:"Home: online bots, items waiting for you, sessions at work"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Collaboration"}),(0,r.jsx)(s.td,{children:"Session Control"}),(0,r.jsx)(s.td,{children:"View and manage every session (Kanban / Table views); details below"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{}),(0,r.jsx)(s.td,{children:"Decision board"}),(0,r.jsxs)(s.td,{children:["Make decisions in one place on the web; see ",(0,r.jsx)(s.a,{href:"/en/decision-board.html",children:"Decision Board & Steward"}),". Appears only once at least one bot is a steward"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{}),(0,r.jsx)(s.td,{children:"Cockpit"}),(0,r.jsxs)(s.td,{children:["Work with several sessions side by side, chat with them and watch their terminals; see ",(0,r.jsx)(s.a,{href:"/en/workbench.html",children:"Agent Workbench"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{}),(0,r.jsx)(s.td,{children:"Group Management"}),(0,r.jsx)(s.td,{children:"Create groups, add bots, tune per-group settings and member access; details below"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{}),(0,r.jsx)(s.td,{children:"Scheduled Tasks"}),(0,r.jsxs)(s.td,{children:["Create, edit, pause, and run scheduled tasks now; see ",(0,r.jsx)(s.a,{href:"/en/schedule.html",children:"Scheduled Tasks"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{}),(0,r.jsx)(s.td,{children:"Workflows"}),(0,r.jsxs)(s.td,{children:["Watch workflow runs and cancel them; see ",(0,r.jsx)(s.a,{href:"/en/workflow.html",children:"Workflow"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Digital Workforce"}),(0,r.jsx)(s.td,{children:"Role Management 🔒"}),(0,r.jsxs)(s.td,{children:["Give each bot a per-group persona; see ",(0,r.jsx)(s.a,{href:"/en/roles.html",children:"Roles & Team"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{}),(0,r.jsx)(s.td,{children:"Skill Management 🔒"}),(0,r.jsx)(s.td,{children:"Install skills from a GitHub / Git address or a local directory"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{}),(0,r.jsx)(s.td,{children:"Customization 🔒"}),(0,r.jsx)(s.td,{children:"Override built-in prompts and skills, with export / import and rollback"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{}),(0,r.jsx)(s.td,{children:"Message Listener 🔒"}),(0,r.jsx)(s.td,{children:"Let bots respond to group messages by rule without an @, configurable per group"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{}),(0,r.jsx)(s.td,{children:"Doc watches 🔒"}),(0,r.jsxs)(s.td,{children:["Manage Lark doc-comment watches; see ",(0,r.jsx)(s.a,{href:"/en/doc-comment.html",children:"Doc Comments"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{}),(0,r.jsx)(s.td,{children:"Bot Config 🔒"}),(0,r.jsx)(s.td,{children:"Each bot's default behavior; details below"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{}),(0,r.jsx)(s.td,{children:"Agents 🔒"}),(0,r.jsx)(s.td,{children:"Reusable execution profiles (CLI, model, directory, sandbox) that several bots can share"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Analytics"}),(0,r.jsx)(s.td,{children:"Monitoring Board"}),(0,r.jsx)(s.td,{children:"Machine health, memory, and session pressure"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{}),(0,r.jsx)(s.td,{children:"Data Insights 🔒"}),(0,r.jsx)(s.td,{children:"Statistics on sessions and tool calls; details below"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{}),(0,r.jsx)(s.td,{children:"Feedback 🔒"}),(0,r.jsxs)(s.td,{children:["Rating coverage, latest ratings, and failures for final answers; to switch storage (SQLite / PostgreSQL), see ",(0,r.jsx)(s.a,{href:"/en/feedback-storage.html",children:"Feedback Storage & Migration"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Management"}),(0,r.jsx)(s.td,{children:"Terminal 🔒"}),(0,r.jsx)(s.td,{children:"Web terminal for the local shell / tmux / herdr, shown only to the local owner"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{}),(0,r.jsx)(s.td,{children:"Webhook 🔒"}),(0,r.jsxs)(s.td,{children:["Connectors and invocation logs; see ",(0,r.jsx)(s.a,{href:"/en/webhook.html",children:"Connectors"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{}),(0,r.jsx)(s.td,{children:"Plugins 🔒"}),(0,r.jsxs)(s.td,{children:["Manage plugins; see ",(0,r.jsx)(s.a,{href:"/en/plugins.html",children:"Plugins"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{}),(0,r.jsx)(s.td,{children:"Whiteboards 🔒"}),(0,r.jsxs)(s.td,{children:["Local whiteboards; see ",(0,r.jsx)(s.a,{href:"/en/whiteboard.html",children:"Whiteboard"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{}),(0,r.jsx)(s.td,{children:"Global Settings"}),(0,r.jsxs)(s.td,{children:["Global switches for access, Lark cards, scheduled tasks, auto-update, auto-start, and more; see ",(0,r.jsx)(s.a,{href:"/en/global-settings.html",children:"Global Settings"})]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["The top of the sidebar also has ",(0,r.jsx)(s.strong,{children:"Create session"})," and ",(0,r.jsx)(s.strong,{children:"Create bot"})," shortcut buttons."]}),`
`,(0,r.jsxs)(s.h2,{id:"global-search-k",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#global-search-k",children:"#"}),"Global search (⌘K)"]}),`
`,(0,r.jsxs)(s.p,{children:["Want to jump to a session or a setting quickly → press ",(0,r.jsx)(s.code,{children:"⌘K"})," (macOS) or ",(0,r.jsx)(s.code,{children:"Ctrl+K"})," (other systems) on any page, or click the search box in the top bar."]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/img/dashboard-command-palette.png",alt:"⌘K global search"})}),`
`,(0,r.jsx)(s.p,{children:"What you can find:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Sessions"}),", including closed ones."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Settings"}),": individual options in Global Settings and Bot Config (for example the session mode for standard groups). Picking one jumps there and highlights the row. If the current bot does not have that option, it stops at the category and tells you why."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Bots"}),": by name or app id, straight to that bot's config."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Skills / Agents"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Pages"}),", including sub-pages not in the sidebar such as the Session Monitor Room, Webhook invocation logs, role Profiles, and each Data Insights tab."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Quick actions"}),", such as switching the theme."]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"Both Chinese and English names work. Skills, agents, and bots only show up for logged-in administrators."}),`





























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Key"}),(0,r.jsx)(s.th,{children:"Action"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"↑"})," ",(0,r.jsx)(s.code,{children:"↓"})]}),(0,r.jsx)(s.td,{children:"Move the selection"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"↵"})}),(0,r.jsx)(s.td,{children:"Open"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"⌘↵"})," / ",(0,r.jsx)(s.code,{children:"Ctrl+↵"})]}),(0,r.jsx)(s.td,{children:"Secondary action: when logged in, open an active session in the Cockpit; otherwise jump to its Lark thread"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"Tab"})}),(0,r.jsx)(s.td,{children:"Switch category"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"Esc"})}),(0,r.jsx)(s.td,{children:"Close"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"With an empty query, the list shows recently used items."}),`
`,(0,r.jsxs)(s.h2,{id:"session-control",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#session-control",children:"#"}),"Session Control"]}),`
`,(0,r.jsx)(s.p,{children:"This page lists the sessions of every bot, in two views you switch at the top:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Kanban"}),": columns for Backlog / Todo / In Progress / Needs You / Done. Sessions land in a column automatically by status (for example a session waiting for you to pick a repo or confirm something goes to Needs You), and you can drag them to another column. Nothing lands in Backlog automatically: drag a session there, or pick Backlog when you ",(0,r.jsx)(s.strong,{children:"Create session"})," (the group and bots are set up, but the CLI does not start yet). Dormant sessions stay off the board by default; see them in the Table view."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Table"}),": good for bulk actions, with columns you can choose."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["Both views filter by status, bot, chat, CLI, and source (Feishu-native / External ",(0,r.jsx)(s.code,{children:"/adopt"}),"), and you can search by chat name, working directory, title, or ID."]}),`
`,(0,r.jsx)(s.p,{children:"Common actions:"}),`





















































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"What you want"}),(0,r.jsx)(s.th,{children:"How"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Go back to the Lark thread"}),(0,r.jsxs)(s.td,{children:["Click ",(0,r.jsx)(s.strong,{children:"Locate Topic"}),": the bot posts a message in the original thread that only @-mentions the session owner; tap the notification to jump back"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Open the chat"}),(0,r.jsxs)(s.td,{children:["Click ",(0,r.jsx)(s.strong,{children:"Open chat"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Look at the terminal"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"Open read-only terminal"})," to watch; ",(0,r.jsx)(s.strong,{children:"Take over terminal"})," to type"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"The CLI is stuck"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"Restart CLI"}),". If the session still has unfinished work, the restart is refused for now so nothing is lost"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Close sessions"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"Close Session"}),", or multi-select and ",(0,r.jsx)(s.strong,{children:"Close selected"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Bring back a closed session"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"Resume Session"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Clean up idle sessions in bulk"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"Clean idle"}),", choosing idle for more than 24 hours, 72 hours, 7 days, 14 days, or 30 days. Sessions waiting for you and locked sessions are left alone"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Keep a session safe from Clean idle"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"Lock session"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Watch several sessions at once"}),(0,r.jsxs)(s.td,{children:["Multi-select and ",(0,r.jsx)(s.strong,{children:"Add to monitor room"})," to see several terminals on one screen in the Session Monitor Room"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"See what a session did"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"Insight"}),": counts tool calls, failures, and time spent, with suggestions"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Reproduce how the CLI was launched"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"Copy reproduce command"}),". It contains credentials such as tokens, so keep it private"]})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"session-status-todo",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#session-status-todo",children:"#"}),"Run status, task status and TODOs"]}),`
`,(0,r.jsx)(s.p,{children:"Automatic, nothing to configure. Session cards show status in two layers:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Run status"}),": whether the CLI is idle or working right now (working, starting, analyzing, and so on)."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Task status"}),': whether the work is finished. When a Claude Code / Codex session record still has open TODOs, the card carries a "TODO done/total" badge. Hover to preview the list, click to pin it so you can select and copy.']}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["So a session whose CLI is already idle but still has unfinished TODOs lands in the board's ",(0,r.jsx)(s.strong,{children:"Todo"})," column instead of blending in with idle ones. CLIs whose TODOs can't be read are unaffected and are placed by run status. TODO contents are hidden in read-only mode without a login."]}),`
`,(0,r.jsxs)(s.h2,{id:"group-management",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#group-management",children:"#"}),"Group Management"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/img/dashboard-groups-list.png",alt:"Group Management: standard group list"})}),`
`,(0,r.jsx)(s.p,{children:"At the top you switch between two kinds of chats:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Groups"}),": groups you created or added bots to. Each row shows which bots are in it, with ",(0,r.jsx)(s.strong,{children:"Add Bots"}),", ",(0,r.jsx)(s.strong,{children:"Duplicate"}),", and ",(0,r.jsx)(s.strong,{children:"Manage"})," on the right."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Session chats"}),": groups a bot created automatically from a private chat, one per session, sortable by Recently active or Created."]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"Common actions:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"New Chat"}),": pick the bots to add, and optionally bind a working directory (new threads start right there instead of asking you to pick a repo). After creating the group botmux adds you and tries to transfer group ownership to you."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Duplicate"}),": create another group with the same bots, bound directory, and chat roles in one click."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Manage"}),": opens the group settings drawer with six tabs:"]}),`
`]}),`

































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Tab"}),(0,r.jsx)(s.th,{children:"Contents"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Overview"}),(0,r.jsx)(s.td,{children:"Every bot's settings in this group at a glance: chat role, reply mode, Oncall dir, default model, serial input, idle close, run card, pin card. Click a row to open that bot's settings"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Bot settings"}),(0,r.jsx)(s.td,{children:"Per bot for this group: reply mode, Oncall, default model for new threads, serial handling of multi-person messages, idle auto-close, run cards, pinning the live card"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Collaboration"}),(0,r.jsx)(s.td,{children:"Standard group (bots respond independently) or Project group (one coordinator bot orchestrates, each subtask gets its own thread)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Member access"}),(0,r.jsxs)(s.td,{children:["Managed from one bot's point of view: multi-select members for a ",(0,r.jsx)(s.strong,{children:"batch grant"})," (up to 50 at a time, optional message quota and duration, membership re-checked before writing), a ",(0,r.jsx)(s.strong,{children:"whole-chat grant"})," (same as sending a bare ",(0,r.jsx)(s.code,{children:"/grant"})," in the group), and ",(0,r.jsx)(s.strong,{children:"Block / Unblock"})," for a single member"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Recall messages"}),(0,r.jsxs)(s.td,{children:["Pick one of the bots in the chat and page through the group's messages (or open a topic to read replies). You can only select messages sent by that bot ",(0,r.jsx)(s.strong,{children:"itself"}),", up to 50 per batch, with a success or failure result for each message. Lark's recall time limit applies"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Leave / Disband"}),(0,r.jsx)(s.td,{children:"Have selected bots leave, or disband the group (only works when a bot is the owner). Related sessions are cleaned up automatically"})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"serial-input-and-idle-close",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#serial-input-and-idle-close",children:"#"}),"Serial input and idle close"]}),`
`,(0,r.jsxs)(s.p,{children:["Both options in ",(0,r.jsx)(s.strong,{children:"Bot settings"})," are set per group × bot. Both are off by default and take effect after saving, with no restart."]}),`

















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Setting"}),(0,r.jsx)(s.th,{children:"Modes and behavior"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Process group messages in order"}),(0,r.jsxs)(s.td,{children:["Choose ",(0,r.jsx)(s.strong,{children:"Off"}),", ",(0,r.jsx)(s.strong,{children:"Other people only"}),", or ",(0,r.jsx)(s.strong,{children:"Everyone"}),". With ",(0,r.jsx)(s.strong,{children:"Everyone"}),", new messages in the group (including the current sender's) wait for the running turn and are handled one by one in arrival order. With ",(0,r.jsx)(s.strong,{children:"Other people only"}),", follow-ups from the current sender keep the ordinary busy-input behavior while nobody else is queued; if other people are already queued, those follow-ups wait behind them in arrival order. Other people's messages are queued, acknowledged, and run automatically under their own identity. Applies only to messages received after saving, and is independent of Oncall. Sessions taken over with ",(0,r.jsx)(s.code,{children:"/adopt"})," are not affected"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Automatically close inactive sessions"}),(0,r.jsxs)(s.td,{children:["Sessions in this group (existing and new) are closed automatically once no new message has arrived for the chosen duration. The duration is a positive whole number in ",(0,r.jsx)(s.strong,{children:"Days"})," or ",(0,r.jsx)(s.strong,{children:"Hours"}),", 1 day by default"]})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"Auto-close only closes sessions that are idle or dormant. These are skipped:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Sessions that are running, waiting for you to confirm or pick a repo, flagged as needing you (including usage limits), or still have queued messages."}),`
`,(0,r.jsx)(s.li,{children:"Locked sessions."}),`
`,(0,r.jsxs)(s.li,{children:["Sessions taken over with ",(0,r.jsx)(s.code,{children:"/adopt"}),"."]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"In a group where idle close was never set, sessions are not closed for being idle."}),`
`,(0,r.jsxs)(s.h2,{id:"bot-config",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bot-config",children:"#"}),"Bot Config"]}),`
`,(0,r.jsx)(s.p,{children:"Each bot's default behavior lives here, in five categories: Common / Sessions / Security / Message cards / Advanced. Switching categories keeps unsaved input."}),`
`,(0,r.jsx)(s.p,{children:"A few frequently used items:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Default Role"}),": the bot's default persona in every session; a single group can override it in Role Management."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:["Blocked users (",(0,r.jsx)(s.code,{children:"blockedUsers"}),")"]}),": people on this list cannot trigger the bot."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Quiet mode preset"}),": one click turns off thinking cards, turns on silent emoji reactions, and turns off streaming cards. It is a one-time write; changing those three switches later is not affected."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Card Signature"}),": a personal signature in the footer of final-answer cards."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"rename-avatar-and-profile-description",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rename-avatar-and-profile-description",children:"#"}),"Rename, avatar, and profile description"]}),`
`,(0,r.jsx)(s.p,{children:"At the top of the Bot Config page you can change the bot's name, avatar, and Feishu profile description. Saving syncs to the Feishu Open Platform and publishes a new app version, which takes about 10 seconds. After that the group shows the new name and avatar."}),`
`,(0,r.jsxs)(s.p,{children:["This step uses the Feishu web login cached on the server. When that login is missing or expired, the page says so and shows a ",(0,r.jsx)(s.strong,{children:"Scan to log in to Feishu"})," button:"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["Click ",(0,r.jsx)(s.strong,{children:"Scan to log in to Feishu"})," to show a QR code."]}),`
`,(0,r.jsx)(s.li,{children:"Scan it with the Feishu app and confirm the login."}),`
`,(0,r.jsxs)(s.li,{children:["After a successful login, the rename or avatar change is retried automatically. The profile description is reloaded, and you need to click ",(0,r.jsx)(s.strong,{children:"Publish descriptions"})," again for your draft."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["The login is stored only on this machine and is shared with ",(0,r.jsx)(s.code,{children:"botmux setup"}),". The account you scan with must be a collaborator on the app, or you get a no-access warning. If the rename fails on the Feishu side, only the Dashboard display name is updated. International Lark tenants do not support automatic changes to the name, avatar, or description yet."]}),`
`,(0,r.jsxs)(s.h2,{id:"data-insights",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#data-insights",children:"#"}),"Data Insights"]}),`
`,(0,r.jsxs)(s.p,{children:["Data Insights analyzes the tool calls (spans) in your sessions to show what is slow and what keeps failing. At the top you can filter by project, time (all time, or the last 1 / 7 / 30 days), and CLI, or narrow to sessions that are ",(0,r.jsx)(s.strong,{children:"Worth review"}),", ",(0,r.jsx)(s.strong,{children:"Has failures"}),", or ",(0,r.jsx)(s.strong,{children:"Has slow spans"}),"."]}),`





























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Tab"}),(0,r.jsx)(s.th,{children:"Question it answers"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Overview"}),(0,r.jsx)(s.td,{children:"How are things overall: sessions, spans, failed spans, slow spans, read/write ratio, plus the top suggestions and the tools that fail most"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Sessions"}),(0,r.jsx)(s.td,{children:"What did one session do: sort by recent, review score, failures, duration, and more; open one to see its action spans, subagents, and suggestions"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Flow"}),(0,r.jsx)(s.td,{children:"Where does the time go: action count and time share for the research, edit, run, delegate, and discuss phases, plus each session's rhythm"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Distribution"}),(0,r.jsx)(s.td,{children:"What is typical: per-session distributions of spans, failures, slow spans, agent time, read/write ratio, and lines changed, plus daily session counts for the last 4 weeks"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Hotspots"}),(0,r.jsx)(s.td,{children:"What keeps coming back: files, commands, and errors that recur across sessions, the project breakdown, and the slowest sessions"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"Durations count only tool execution time and leave out time spent waiting for your reply, so they are not wall-clock time. CLIs are measured differently (for example Codex reads files mostly through the shell, so its read/write ratio runs low), so cross-CLI comparisons are only a rough guide."}),`
`,(0,r.jsxs)(s.h2,{id:"workflows",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#workflows",children:"#"}),"Workflows"]}),`
`,(0,r.jsxs)(s.p,{children:["The workflow feature is off by default. To use it, first turn on ",(0,r.jsx)(s.strong,{children:"Enable the workflow feature"})," under ",(0,r.jsx)(s.strong,{children:"Global Settings → General → Workflow"}),"."]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Run list"}),": every workflow run and its status. With no runs yet, start one in Lark with ",(0,r.jsx)(s.code,{children:"/workflow new"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Run detail"}),": the node graph shows which bot owns each node, its current status, and how long it took; click a node for dependencies, placement, its instance terminal, and more."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Cancel run"}),": finished nodes are kept; running nodes are interrupted."]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"Two things are not done in the Dashboard:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Human approval in a workflow (humanGate approve / reject) happens on a ",(0,r.jsx)(s.strong,{children:"Lark approval card"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["Triggering a workflow with parameters goes through ",(0,r.jsx)(s.a,{href:"/en/webhook.html",children:"Connectors (Webhook)"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"monitoring",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#monitoring",children:"#"}),"Monitoring Board and Session Monitor Room"]}),`
`,(0,r.jsxs)(s.p,{children:["There by default, and visible in read-only mode too: ",(0,r.jsx)(s.strong,{children:"Analytics → Monitoring Board"})," in the sidebar (",(0,r.jsx)(s.code,{children:"#/monitoring"}),") shows botmux's runtime health on this machine (is the data fresh, is the daemon online, are sessions piling up), memory use and session pressure in real time. Memory is counted as PSS (",(0,r.jsx)(s.code,{children:"phys_footprint"})," on macOS) and split into botmux itself and external CLIs, so adding up processes doesn't double-count shared memory."]}),`
`,(0,r.jsxs)(s.p,{children:["To watch several sessions' terminals at once: select them in ",(0,r.jsx)(s.strong,{children:"Session Control"}),", click ",(0,r.jsx)(s.strong,{children:"Add to monitor room"}),", and they appear side by side in the ",(0,r.jsx)(s.strong,{children:"Session Monitor Room"})," (",(0,r.jsx)(s.code,{children:"#/monitor-room"}),")."]}),`
`,(0,r.jsxs)(s.h2,{id:"agents",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#agents",children:"#"}),"Agents and the links graph"]}),`
`,(0,r.jsxs)(s.p,{children:["There by default, login required: ",(0,r.jsx)(s.strong,{children:"Digital Workforce → Agents"})," in the sidebar (",(0,r.jsx)(s.code,{children:"#/agents"}),"). An Agent is a reusable run config (CLI, model, working directory, sandbox). One Agent can back many bots, and an edit syncs to new sessions of every linked bot."]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["Click ",(0,r.jsx)(s.strong,{children:"New Agent"})," and start from ",(0,r.jsx)(s.strong,{children:"Copy from a Bot"})," (identical to that bot's config; you can tick ",(0,r.jsx)(s.strong,{children:"Also link this Bot"}),") or ",(0,r.jsx)(s.strong,{children:"Blank"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["Switch between ",(0,r.jsx)(s.strong,{children:"Configure"})," and ",(0,r.jsx)(s.strong,{children:"Links"})," at the top of the page. In ",(0,r.jsx)(s.strong,{children:"Links"}),", drag from the dot on an Agent onto a bot to link them."]}),`
`,(0,r.jsx)(s.li,{children:"Once linked, the bot's run config is managed by the Agent; to change it on its own, unlink it in the links graph first."}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["Agents are optional: a single bot can still pick its CLI and model directly under ",(0,r.jsx)(s.strong,{children:"Bot Config → Common → Agent Config"}),"."]}),`
`,(0,r.jsxs)(s.h2,{id:"customization",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#customization",children:"#"}),"Customizing built-in prompts and skills"]}),`
`,(0,r.jsxs)(s.p,{children:["There by default, login required: ",(0,r.jsx)(s.strong,{children:"Digital Workforce → Customization"})," in the sidebar (",(0,r.jsx)(s.code,{children:"#/customization"}),") lets you tune botmux's built-in framework prompt fragments and built-in skills. The page itself is in Chinese."]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Every entry can be rewritten; changes ",(0,r.jsx)(s.strong,{children:"apply from the next session, with no daemon restart"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["Each entry can be reset on its own with ",(0,r.jsx)(s.strong,{children:"恢复出厂"})," (reset to factory), or all at once with ",(0,r.jsx)(s.strong,{children:"全部恢复出厂"}),". Every change stores a snapshot; ",(0,r.jsx)(s.strong,{children:"历史 / 回滚"})," (history / rollback) takes you back to any snapshot, and a rollback stores a snapshot too."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"导出 bundle"})," (export) downloads your changes as a bundle; a teammate brings them in with ",(0,r.jsx)(s.strong,{children:"导入 bundle"})," (import; a snapshot is taken before importing)."]}),`
`,(0,r.jsxs)(s.li,{children:["You can delete critical instructions (such as ",(0,r.jsx)(s.code,{children:"botmux send"}),"), but then the bot may be unable to post replies back to Lark; reset to factory if unsure."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"host-terminal",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#host-terminal",children:"#"}),"Host web terminal"]}),`
`,(0,r.jsxs)(s.p,{children:["There by default, ",(0,r.jsx)(s.strong,{children:"only for people who can manage this machine"}),": log in to the Dashboard with this machine's admin link, or open this machine's Dashboard from the central platform, and ",(0,r.jsx)(s.strong,{children:"Management → Terminal"})," (",(0,r.jsx)(s.code,{children:"#/terminal"}),") appears in the sidebar."]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"New shell"})," opens a login shell on this machine; you can also connect to existing tmux / herdr sessions on it from the list, including sessions botmux manages."]}),`
`,(0,r.jsx)(s.li,{children:"Multiple tabs, full screen and font size are supported."}),`
`,(0,r.jsx)(s.li,{children:"The active browser tab fits the active managed tmux window to the terminal panel. If several browsers share that window, the most recent foreground resize request determines the size and the other viewers display tmux's actual grid."}),`
`,(0,r.jsx)(s.li,{children:"Closing a shell tab ends that shell and anything still running in it; closing a tmux / herdr tab only disconnects and leaves the session alone."}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["It hands out a shell on this machine, which is a lot of power; don't share the admin link. This is not the same as the ",(0,r.jsx)(s.a,{href:"/en/web-terminal.html",children:"web terminal"})," on session cards, which only views and drives one session's CLI."]}),`
`,(0,r.jsxs)(s.h2,{id:"auto-start-at-boot",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#auto-start-at-boot",children:"#"}),"Auto-start at boot"]}),`
`,(0,r.jsxs)(s.p,{children:["Under ",(0,r.jsx)(s.strong,{children:"Global Settings → System & Maintenance → Auto-start"}),", turn on ",(0,r.jsx)(s.strong,{children:"Start the botmux background service automatically"})," and botmux will come back by itself after a reboot or re-login. You must be logged in to see or change it."]}),`
`,(0,r.jsxs)(s.p,{children:["The switch uses the same mechanism as the ",(0,r.jsx)(s.code,{children:"botmux autostart"})," command. It only affects ",(0,r.jsx)(s.strong,{children:"the next boot"})," and does not start, stop, or restart the service that is running now."]}),`
`,(0,r.jsxs)(s.h2,{id:"apis-for-integrations",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#apis-for-integrations",children:"#"}),"APIs for integrations"]}),`
`,(0,r.jsx)(s.p,{children:"This part is for developers building monitors, status pages, or automation scripts. Everyday users can skip it."}),`
`,(0,r.jsxs)(s.h3,{id:"rename-a-group",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rename-a-group",children:"#"}),"Rename a group"]}),`
`,(0,r.jsx)(s.p,{children:"An authenticated integration can rename a Lark group as a specific bot:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"http",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"PUT"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" /api/groups/{chatId}/name/{larkAppId}"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"Content-Type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" application/json"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"name"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"New group name"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})]})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"URL-encode both path segments."}),`
`,(0,r.jsxs)(s.li,{children:["The chosen bot must currently be in the group; on failure botmux does ",(0,r.jsx)(s.strong,{children:"not"})," retry with another bot."]}),`
`,(0,r.jsx)(s.li,{children:"The name is at most 100 characters (Unicode code points) and may not contain control or invisible formatting characters."}),`
`,(0,r.jsxs)(s.li,{children:["The request body is at most 4 KiB and accepts only ",(0,r.jsx)(s.code,{children:"name"}),"."]}),`
`,(0,r.jsx)(s.li,{children:"Dashboard management rights are required; even with public read-only on, this write can never be anonymous."}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"read-only-query-endpoints",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#read-only-query-endpoints",children:"#"}),"Read-only query endpoints"]}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Endpoint"}),(0,r.jsx)(s.th,{children:"Contents"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"GET /api/dashboard/v1/summary"})}),(0,r.jsx)(s.td,{children:"A versioned, strongly redacted overall summary"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"GET /api/sessions"})}),(0,r.jsx)(s.td,{children:"All current active + closed sessions"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"GET /events"})}),(0,r.jsxs)(s.td,{children:["The Dashboard's external SSE stream. ",(0,r.jsx)(s.code,{children:"session.spawned"})," carries the full session in ",(0,r.jsx)(s.code,{children:"body.session"}),"; ",(0,r.jsx)(s.code,{children:"session.update"})," carries changed fields in ",(0,r.jsx)(s.code,{children:"body.patch"})]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["Each daemon also has a ",(0,r.jsx)(s.code,{children:"/api/events"})," endpoint that listens only on loopback. It is the internal channel the Dashboard uses to aggregate data, not an external address."]}),`
`,(0,r.jsxs)(s.h3,{id:"summary-get-apidashboardv1summary",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#summary-get-apidashboardv1summary",children:"#"}),"Summary ",(0,r.jsx)(s.code,{children:"GET /api/dashboard/v1/summary"})]}),`
`,(0,r.jsxs)(s.p,{children:["Use it to plug botmux into an external status page, monitor, or orchestrator. It aggregates sessions and scheduled tasks from online daemons and returns only allow-listed statuses and counts. It ",(0,r.jsx)(s.strong,{children:"never"})," returns bot / session IDs, titles, group names, working directories, prompts, scheduled-task contents, or diagnostic logs. The 200, 429, and 503 responses all carry ",(0,r.jsx)(s.code,{children:"Cache-Control: no-store"}),"."]}),`
`,(0,r.jsx)(i.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(s.p,{children:[`
This endpoint is served by the `,(0,r.jsx)(s.code,{children:"botmux-dashboard"})," process that ",(0,r.jsx)(s.code,{children:"botmux start"})," launches. ",(0,r.jsx)(s.code,{children:"botmux serve --api-only"})," does not start the Dashboard, so the endpoint does not exist there; see ",(0,r.jsx)(s.a,{href:"/en/api-core-only.html",children:"Core-only API Control"})," for that mode's health check."]})}),`
`,(0,r.jsxs)(s.p,{children:["Success returns HTTP 200. Note that 200 only means the snapshot was generated: when a configured bot is offline, ",(0,r.jsx)(s.code,{children:"service.status"})," is still ",(0,r.jsx)(s.code,{children:"degraded"}),"."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "schemaVersion"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "generatedAt"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2026-08-09T02:30:00.000Z"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "service"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"status"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "healthy"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "bots"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"online"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 3"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sessions"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"active"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 7"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "attention"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "schedules"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "nextRunAt"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2026-08-09T04:00:00.000Z"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "dashboard"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"href"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`













































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Meaning"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"schemaVersion"})}),(0,r.jsxs)(s.td,{children:["Version of the response format; currently ",(0,r.jsx)(s.code,{children:"1"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"generatedAt"})}),(0,r.jsx)(s.td,{children:"When this snapshot was generated (ISO-8601)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"service.status"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"healthy"})," when the online bot count equals the configured bot count, otherwise ",(0,r.jsx)(s.code,{children:"degraded"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"bots.online"})}),(0,r.jsx)(s.td,{children:"Number of daemons / bots online now"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"sessions.active"})}),(0,r.jsxs)(s.td,{children:["Sessions on online daemons whose status is not ",(0,r.jsx)(s.code,{children:"closed"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"sessions.attention"})}),(0,r.jsxs)(s.td,{children:["Active sessions that need a person: waiting for a repo choice, a TUI prompt, an agent asking for attention, or the ",(0,r.jsx)(s.code,{children:"limited"})," / ",(0,r.jsx)(s.code,{children:"stalled"})," states"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"schedules.enabled"})}),(0,r.jsx)(s.td,{children:"Enabled scheduled tasks on online daemons"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"schedules.nextRunAt"})}),(0,r.jsxs)(s.td,{children:["Earliest next-run time among enabled scheduled tasks (ISO-8601), or ",(0,r.jsx)(s.code,{children:"null"})," if none"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"dashboard.href"})}),(0,r.jsx)(s.td,{children:"Relative path to the Dashboard home; resolve it against the current Dashboard address"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["If any online daemon's data times out, errors, or is malformed, the endpoint returns HTTP 503 and ",(0,r.jsx)(s.strong,{children:"deliberately leaves out the counts"}),', so "could not read" is never mistaken for "zero":']}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "schemaVersion"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "generatedAt"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2026-08-09T02:30:00.000Z"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "service"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"status"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "degraded"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Anonymous rate limit"}),": requests without a valid token share one quota, at most 5 in any 10 seconds. The sixth returns HTTP 429:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "error"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "rate_limited"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "retryAfterSeconds"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 7"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["The ",(0,r.jsx)(s.code,{children:"Retry-After"})," header carries the same number of seconds (at least ",(0,r.jsx)(s.code,{children:"1"}),", normally ",(0,r.jsx)(s.code,{children:"1"}),"–",(0,r.jsx)(s.code,{children:"10"}),"); wait that long before retrying."]}),`
`,(0,r.jsxs)(s.p,{children:["Requests with the current token are not rate limited. Authentication works like the browser login: visiting with ",(0,r.jsx)(s.code,{children:"?t=<token>"})," first returns a 302, sets the ",(0,r.jsx)(s.code,{children:"botmux_dashboard_token"})," cookie, and redirects to the address without the query. A pure API client that wants to skip the limit must keep this cookie and send it on later requests. ",(0,r.jsx)(s.code,{children:"Authorization: Bearer"})," is ",(0,r.jsx)(s.strong,{children:"not"})," supported here."]}),`
`,(0,r.jsxs)(s.h3,{id:"optional-fields-in-session-data",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#optional-fields-in-session-data",children:"#"}),"Optional fields in session data"]}),`
`,(0,r.jsxs)(s.p,{children:["These fields only appear in session data from ",(0,r.jsx)(s.code,{children:"/api/sessions"})," and ",(0,r.jsx)(s.code,{children:"/events"}),"; the summary endpoint never returns them. They are all ",(0,r.jsx)(s.strong,{children:"optional"}),": older sessions or versions may omit them, so handle their absence:"]}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Meaning"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"backendType"})}),(0,r.jsxs)(s.td,{children:["The backend used at the latest launch (",(0,r.jsx)(s.code,{children:"pty"})," / ",(0,r.jsx)(s.code,{children:"tmux"})," / ",(0,r.jsx)(s.code,{children:"herdr"})," / ",(0,r.jsx)(s.code,{children:"zellij"})," / ",(0,r.jsx)(s.code,{children:"zmx"})," / ",(0,r.jsx)(s.code,{children:"hc"}),"), for filtering and display; it may change after a cold resume if the config changed"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"backendSessionName"})}),(0,r.jsxs)(s.td,{children:["Present only for managed persistent-backend sessions; currently ",(0,r.jsx)(s.code,{children:"bmx-<first 8 chars of sessionId>"}),". PTY sessions, adopted sessions, and some old rows lack it. It is locator information only and ",(0,r.jsx)(s.strong,{children:"does not mean the process or socket is still alive"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"titleUpdatedAt"})}),(0,r.jsx)(s.td,{children:"When the title was last updated (ISO-8601)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"titleSource"})}),(0,r.jsxs)(s.td,{children:["Where the title came from: ",(0,r.jsx)(s.code,{children:"initial"})," / ",(0,r.jsx)(s.code,{children:"user"})," / ",(0,r.jsx)(s.code,{children:"agent"})," / ",(0,r.jsx)(s.code,{children:"cli"})," / ",(0,r.jsx)(s.code,{children:"dashboard"})," / ",(0,r.jsx)(s.code,{children:"system"}),". For display and debugging only, ",(0,r.jsx)(s.strong,{children:"not usable as identity or audit evidence"})]})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"public-read-only-and-the-token-boundary",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#public-read-only-and-the-token-boundary",children:"#"}),"Public read-only and the token boundary"]}),`
`,(0,r.jsxs)(s.p,{children:["Public read-only (",(0,r.jsx)(s.code,{children:"publicReadOnly"}),") is on by default. While it is on, these read endpoints are reachable on the Dashboard listener ",(0,r.jsx)(s.strong,{children:"without a token"}),":"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"GET /api/dashboard/v1/summary"})," (strongly redacted summary)"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"GET /api/sessions"})," (session list)"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"GET /api/schedules"})," (scheduled tasks; prompts are hidden for anonymous callers)"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"GET /api/settings"})," (read-only settings)"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"GET /api/groups"})," (bot names and group names)"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"GET /events"})," (event stream; scheduled-task prompts are hidden for anonymous callers)"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:'So treat session names, titles, backend types, and other session metadata as "public to this network".'}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:'All writes (POST / PUT / PATCH / DELETE), read endpoints not on the list above, and raw terminal output and diagnostic logs always need the current token. The list is "private by default": a read endpoint added later does not become public just because public read-only is on.'}),`
`,(0,r.jsx)(s.li,{children:"With public read-only off, a tokenless summary request returns 401; a request with the current token still works and is not rate limited. With public read-only on, a wrong or rotated old token is treated as anonymous."}),`
`,(0,r.jsx)(s.li,{children:"The token only controls access at the Dashboard application layer; it does not replace a host firewall, VPN, or reverse-proxy authentication."}),`
`,(0,r.jsxs)(s.li,{children:["If you do not need anonymous viewing, turn off ",(0,r.jsx)(s.strong,{children:"Allow tokenless read-only dashboard access"})," under ",(0,r.jsx)(s.strong,{children:"Global Settings → General → Access"}),". You can also set ",(0,r.jsx)(s.code,{children:"BOTMUX_DASHBOARD_PUBLIC_READONLY=false"})," before starting; but once the switch has been saved on the settings page, the value in ",(0,r.jsx)(s.code,{children:"~/.botmux/config.json"})," wins over the environment variable."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"deployment-details",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#deployment-details",children:"#"}),"Deployment details"]}),`
`,(0,r.jsxs)(s.p,{children:["The Dashboard is a separate process, ",(0,r.jsx)(s.code,{children:"botmux-dashboard"}),", managed by the built-in supervisor; it starts and stops together with the daemon."]}),`
`,(0,r.jsxs)(s.p,{children:["Each daemon exposes its internal API only on ",(0,r.jsx)(s.code,{children:"127.0.0.1"}),". The Dashboard process forwards requests and checks signatures. The signing key lives in ",(0,r.jsx)(s.code,{children:"~/.botmux/.dashboard-secret"})," (mode 0600), is used only between the daemon and the Dashboard, and is ",(0,r.jsx)(s.strong,{children:"never sent to the browser"}),"; the browser uses the login token described above."]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(o,{...e})}):o(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["en%2Fdashboard.md"]={toc:[{id:"open-the-dashboard",text:"Open the Dashboard",depth:2},{id:"what-the-token-in-the-link-is",text:"What the token in the link is",depth:3},{id:"when-the-link-has-no-token",text:"When the link has no token",depth:3},{id:"browsing-without-logging-in-read-only-mode",text:"Browsing without logging in: read-only mode",depth:3},{id:"pages-at-a-glance",text:"Pages at a glance",depth:2},{id:"global-search-k",text:"Global search (⌘K)",depth:2},{id:"session-control",text:"Session Control",depth:2},{id:"session-status-todo",text:"Run status, task status and TODOs",depth:3},{id:"group-management",text:"Group Management",depth:2},{id:"serial-input-and-idle-close",text:"Serial input and idle close",depth:3},{id:"bot-config",text:"Bot Config",depth:2},{id:"rename-avatar-and-profile-description",text:"Rename, avatar, and profile description",depth:3},{id:"data-insights",text:"Data Insights",depth:2},{id:"workflows",text:"Workflows",depth:2},{id:"monitoring",text:"Monitoring Board and Session Monitor Room",depth:2},{id:"agents",text:"Agents and the links graph",depth:2},{id:"customization",text:"Customizing built-in prompts and skills",depth:2},{id:"host-terminal",text:"Host web terminal",depth:2},{id:"auto-start-at-boot",text:"Auto-start at boot",depth:2},{id:"apis-for-integrations",text:"APIs for integrations",depth:2},{id:"rename-a-group",text:"Rename a group",depth:3},{id:"read-only-query-endpoints",text:"Read-only query endpoints",depth:3},{id:"summary-get-apidashboardv1summary",text:"Summary `GET /api/dashboard/v1/summary`",depth:3},{id:"optional-fields-in-session-data",text:"Optional fields in session data",depth:3},{id:"public-read-only-and-the-token-boundary",text:"Public read-only and the token boundary",depth:3},{id:"deployment-details",text:"Deployment details",depth:2}],title:"Dashboard Control Panel",headingTitle:"Dashboard Control Panel",frontmatter:{}},n.d(s,{},{default:a})}}]);