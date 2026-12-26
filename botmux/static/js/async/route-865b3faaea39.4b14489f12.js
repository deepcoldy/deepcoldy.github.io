"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["ul"],{ad(e,s,d){d.N(s);var n=d.r("A"),r=d.r("R");function t(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"environment-variables-and-file-locations",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#environment-variables-and-file-locations",children:"#"}),"Environment Variables and File Locations"]}),`
`,(0,n.jsxs)(s.p,{children:["Most settings live in ",(0,n.jsx)(s.code,{children:"bots.json"})," and the Dashboard, so ",(0,n.jsx)(s.strong,{children:"you usually don't need environment variables"}),". Only a few machine-wide switches (bind address, ports, external address, backend type, and so on) go in ",(0,n.jsx)(s.code,{children:"~/.botmux/.env"}),". This page lists those switches and where botmux keeps its key files, for backup and troubleshooting."]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"When to read this page"}),": the Dashboard or web terminal won't open, you need to change a bind address or port, terminal links show the wrong address, you want the pty backend, or you're looking for config / logs / data."]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsxs)(s.p,{children:["This page covers ",(0,n.jsx)(s.strong,{children:"botmux's own processes"}),'. To control which variables the CLI inside a session receives, use the Dashboard: "Settings → Session environment" (global) or "Bot settings → Advanced → Startup environment → Session environment" (per bot). See ',(0,n.jsx)(s.a,{href:"/en/bots-json.html#session-env",children:"bots.json → Session environment"}),"."]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"how-to-change-a-setting",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-to-change-a-setting",children:"#"}),"How to change a setting"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["Edit ",(0,n.jsx)(s.code,{children:"~/.botmux/.env"}),", one ",(0,n.jsx)(s.code,{children:"KEY=value"})," per line:"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# ~/.botmux/.env"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"WEB_EXTERNAL_HOST"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"10.0.0.12"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"BOTMUX_DASHBOARD_PORT"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"7891"})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"Restart to apply:"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" restart"})]})})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsxs)(s.strong,{children:["Put values in the file instead of only ",(0,n.jsx)(s.code,{children:"export"}),"ing them in a shell."]})," A restart that a bot runs from inside a Feishu session reads only ",(0,n.jsx)(s.code,{children:"~/.botmux/.env"})," and does not inherit your shell. A value you only exported is lost on the next in-session restart."]}),`
`,(0,n.jsxs)(s.h2,{id:"network-and-access-addresses",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#network-and-access-addresses",children:"#"}),"Network and access addresses"]}),`
`,(0,n.jsx)(s.p,{children:"These decide whether other people can open web terminal and Dashboard links."}),`

































































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"Variable"}),(0,n.jsx)(s.th,{children:"Default"}),(0,n.jsx)(s.th,{children:"Purpose"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"WEB_HOST"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"0.0.0.0"})}),(0,n.jsx)(s.td,{children:"Address the web terminal service listens on"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"WEB_EXTERNAL_HOST"})}),(0,n.jsx)(s.td,{children:"Local LAN IP, auto-detected"}),(0,n.jsxs)(s.td,{children:["Hostname / IP used in terminal links on cards. Set it when the machine has several NICs or you access it by domain (see ",(0,n.jsx)(s.a,{href:"/en/web-terminal.html",children:"Web Terminal"}),")"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_WEB_PROXY_BASE_PORT"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"8800"})}),(0,n.jsx)(s.td,{children:"Each bot's terminal entry port = this value + bot index (bot 1 is 8800, bot 2 is 8801, …)"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"WEB_EXTERNAL_PORT"})}),(0,n.jsx)(s.td,{children:"Unset, uses the local port"}),(0,n.jsxs)(s.td,{children:["Set when a relay host exposes a different port than the local one. Also offset per bot: the real port is ",(0,n.jsx)(s.code,{children:"WEB_EXTERNAL_PORT + bot index"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_WORKER_HTTP_HOST"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"0.0.0.0"})}),(0,n.jsxs)(s.td,{children:["Listen address of each session's terminal sub-service (the old name ",(0,n.jsx)(s.code,{children:"BOTMUX_WORKER_HOST"})," still works)"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_DASHBOARD_HOST"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"0.0.0.0"})}),(0,n.jsx)(s.td,{children:"Dashboard listen address"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_DASHBOARD_PORT"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"7891"})}),(0,n.jsxs)(s.td,{children:["Dashboard port. If it's taken, botmux tries the next free port; the actual port is written to ",(0,n.jsx)(s.code,{children:"~/.botmux/.dashboard-port"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_DASHBOARD_EXTERNAL_HOST"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"WEB_EXTERNAL_HOST"}),", then a non-wildcard listen address, then the LAN IP"]}),(0,n.jsxs)(s.td,{children:["Hostname used when ",(0,n.jsx)(s.code,{children:"botmux"})," commands print Dashboard links"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_PUBLIC_URL"})}),(0,n.jsx)(s.td,{children:"Unset"}),(0,n.jsxs)(s.td,{children:["Set it when you put the Dashboard behind your own nginx (or similar) on one domain, e.g. ",(0,n.jsx)(s.code,{children:"https://botmux.example.com"}),". Dashboard and card terminal links then become ",(0,n.jsx)(s.code,{children:"<this URL>/…"})," and ",(0,n.jsx)(s.code,{children:"<this URL>/s/<session ID>"}),", so you expose a single entry point instead of one port per bot"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_DEVBOX_AUTO_EXPORT"})}),(0,n.jsx)(s.td,{children:"On"}),(0,n.jsxs)(s.td,{children:["On a Merlin Devbox, automatically creates a private short link for the Dashboard. Skipped when central-platform remote access or ",(0,n.jsx)(s.code,{children:"BOTMUX_PUBLIC_URL"})," is configured. Set ",(0,n.jsx)(s.code,{children:"0"})," or ",(0,n.jsx)(s.code,{children:"false"})," to turn it off; on failure botmux falls back to the local address"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_DAEMON_IPC_BASE_PORT"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"7950"})}),(0,n.jsx)(s.td,{children:"Internal port used between bot background processes = this value + bot index, local-only. Rarely needs changing unless ports collide"})]})]})]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsxs)(s.p,{children:["Which address Dashboard links use: central platform (when remote access is on) > ",(0,n.jsx)(s.code,{children:"BOTMUX_PUBLIC_URL"})," > Devbox short link > local ",(0,n.jsx)(s.code,{children:"host:port"}),". Terminal links follow the same order, minus the Devbox short link."]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"dashboard-access-control",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dashboard-access-control",children:"#"}),"Dashboard access control"]}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"Variable"}),(0,n.jsx)(s.th,{children:"Default"}),(0,n.jsx)(s.th,{children:"Purpose"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_DASHBOARD_PUBLIC_READONLY"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"true"})}),(0,n.jsxs)(s.td,{children:["Allows read-only browsing of the Dashboard (sessions, schedules, …) without a token, so stale links still work; writes still need a token. Set ",(0,n.jsx)(s.code,{children:"false"})," to disable. ",(0,n.jsx)(s.strong,{children:"Note"}),': once you change this switch on the Dashboard "Settings" page, the value in ',(0,n.jsx)(s.code,{children:"~/.botmux/config.json"})," wins and the environment variable no longer applies"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_DASHBOARD_TERMINAL_CONTROL_TTL_MS"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"300000"})," (5 minutes)"]}),(0,n.jsx)(s.td,{children:'How long you can type after "taking over" a terminal in the Dashboard, between 10 seconds and 15 minutes. It returns to read-only on expiry, release, or disconnect'})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_DASHBOARD_CONTROL_AUDIT_PATH"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"~/.botmux/audit/dashboard-control.ndjson"})}),(0,n.jsx)(s.td,{children:"Audit log for terminal takeover and similar actions. Records only time, user, session, and action, never typed input"})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"open-the-dashboard-from-feishu-without-logging-in-optional",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#open-the-dashboard-from-feishu-without-logging-in-optional",children:"#"}),"Open the Dashboard from Feishu without logging in (optional)"]}),`
`,(0,n.jsx)(s.p,{children:"Off by default. When on, you can open the Dashboard straight from a Feishu H5 app without a token in the link; only users on the allow list get in."}),`









































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"Variable"}),(0,n.jsx)(s.th,{children:"Description"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_DASHBOARD_FEISHU_H5_ENABLED"})}),(0,n.jsxs)(s.td,{children:["Set ",(0,n.jsx)(s.code,{children:"true"})," to enable"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"BOTMUX_DASHBOARD_FEISHU_H5_APP_ID"})," / ",(0,n.jsx)(s.code,{children:"_APP_SECRET"})]}),(0,n.jsx)(s.td,{children:"Credentials of the Feishu app used for login"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_DASHBOARD_FEISHU_H5_ALLOWED_OPEN_IDS"})}),(0,n.jsx)(s.td,{children:"Users allowed to sign in, comma-separated (open_ids under that app)"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_DASHBOARD_FEISHU_H5_BRAND"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"feishu"})," (default) or ",(0,n.jsx)(s.code,{children:"lark"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_DASHBOARD_FEISHU_H5_ENTRY_PATH"})}),(0,n.jsxs)(s.td,{children:["Login entry path, default ",(0,n.jsx)(s.code,{children:"/auth/feishu"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_DASHBOARD_FEISHU_H5_SESSION_TTL_MS"})}),(0,n.jsx)(s.td,{children:"Login lifetime, default 30 minutes, range 1 minute to 24 hours"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_DASHBOARD_FEISHU_H5_SECURE_COOKIE"})}),(0,n.jsxs)(s.td,{children:["Set ",(0,n.jsx)(s.code,{children:"true"})," when TLS terminates at an upstream proxy but ",(0,n.jsx)(s.code,{children:"BOTMUX_PUBLIC_URL"})," isn't an ",(0,n.jsx)(s.code,{children:"https://"})," URL"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_DASHBOARD_FEISHU_H5_TRUSTED_PROXY_HOPS"})}),(0,n.jsxs)(s.td,{children:["Number of reverse proxies in front of the Dashboard (default ",(0,n.jsx)(s.code,{children:"0"}),", range 0–8), so rate limiting sees the real client IP"]})]})]})]}),`
`,(0,n.jsx)(s.p,{children:"These variables (including the app secret) are used only by the Dashboard process. Bot background processes and session CLIs never receive them."}),`
`,(0,n.jsxs)(s.h2,{id:"sessions-and-behavior",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sessions-and-behavior",children:"#"}),"Sessions and behavior"]}),`





















































































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"Variable"}),(0,n.jsx)(s.th,{children:"Default"}),(0,n.jsx)(s.th,{children:"Purpose"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BACKEND_TYPE"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"tmux"})}),(0,n.jsxs)(s.td,{children:["Session backend. tmux is always the default; if tmux is unavailable you get a card telling you so, and botmux does not silently switch to pty. Only an explicit ",(0,n.jsx)(s.code,{children:"pty"})," selects the plain pty backend, and pty sessions don't survive a botmux restart (see ",(0,n.jsx)(s.a,{href:"/en/tmux.html",children:"tmux backend"}),")"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_FORWARD_FOLLOWUP_WAIT_MS"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"1500"})}),(0,n.jsxs)(s.td,{children:["After a new topic is posted in a topic group, how long to wait for the same person's immediate follow-up so both go to the CLI together. ",(0,n.jsx)(s.code,{children:"0"})," disables, max ",(0,n.jsx)(s.code,{children:"10000"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_SENDER_RESOLVE_TIMEOUT_MS"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"800"})}),(0,n.jsxs)(s.td,{children:["Per-step timeout (ms) for looking up the sender's display name. Try ",(0,n.jsx)(s.code,{children:"3000"})," on slow networks (at most 6 seconds if both steps time out). Owner identity checks keep their own 3-second budget"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_ASK_TIMEOUT_MS"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"86400000"})," (24 hours)"]}),(0,n.jsx)(s.td,{children:"How long a CLI question turned into a Feishu card waits for an answer. After a timeout the question falls back to the terminal and can no longer be answered from Feishu, so the default is long on purpose. Shortening it is not recommended"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_PERMISSION_TIMEOUT_MS"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"600000"})," (10 minutes)"]}),(0,n.jsx)(s.td,{children:"How long a tool-permission card waits. On timeout the request is denied and the session keeps going. Clamped to 1 second–14 minutes"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"STUCK_DETECTOR_ENABLED"})}),(0,n.jsx)(s.td,{children:"On"}),(0,n.jsxs)(s.td,{children:["When an input hasn't finished a turn for a while, checks whether the CLI is stuck on a Codex hook-review screen and warns you if so. Set ",(0,n.jsx)(s.code,{children:"false"})," to disable"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"STUCK_DETECTOR_TIMEOUT_MS"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"45000"})}),(0,n.jsx)(s.td,{children:"How long (ms) after an input the check above runs"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_SCHEDULE_TIMEZONE"})}),(0,n.jsx)(s.td,{children:"Unset: the timezone chosen on the page, else the host timezone"}),(0,n.jsxs)(s.td,{children:["Timezone for ",(0,n.jsx)(s.a,{href:"/en/schedule.html",children:"scheduled tasks"}),", e.g. ",(0,n.jsx)(s.code,{children:"Asia/Shanghai"}),". Takes priority over the timezone chosen on the Global Settings page; invalid names are ignored"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_RECOVERY_FORK_BATCH"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"5"})}),(0,n.jsxs)(s.td,{children:["When botmux restarts and recovers sessions, how many it relaunches per batch, so they don't all start at once and swamp the machine. Minimum ",(0,n.jsx)(s.code,{children:"1"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_RECOVERY_FORK_DELAY_MS"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"250"})}),(0,n.jsxs)(s.td,{children:["Pause (ms) between recovery batches. Minimum ",(0,n.jsx)(s.code,{children:"0"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_BOT_LOOP_LIMIT"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"100"})}),(0,n.jsxs)(s.td,{children:["High-threshold backstop against bot-to-bot loops: within one topic, since the last human message, how many messages from the ",(0,n.jsx)(s.strong,{children:"same sender bot"})," mentioning this bot are handled in 30 minutes before that sender's further messages are dropped and one notice is posted in the topic. Counts are isolated per sender so collaborating bots do not share quota. Integer ",(0,n.jsx)(s.code,{children:"1"}),"–",(0,n.jsx)(s.code,{children:"10000"}),"; invalid values use the default. The switch and global/per-bot limits are configured in Dashboard under ",(0,n.jsx)(s.code,{children:"botLoopBreaker"})," (",(0,n.jsx)(s.code,{children:"enabled"}),", ",(0,n.jsx)(s.code,{children:"limit"}),"); this env var remains as a compatible fallback"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_WORKTREE_SLUG_AI_ENABLED"})}),(0,n.jsx)(s.td,{children:"Off"}),(0,n.jsxs)(s.td,{children:["Set ",(0,n.jsx)(s.code,{children:"true"}),' to name new worktree branches with AI. See "Name worktrees with AI" below']})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_WORKTREE_CREATE_TIMEOUT_MS"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"60000"})}),(0,n.jsxs)(s.td,{children:["Timeout (ms) for each ",(0,n.jsx)(s.code,{children:"git worktree add"}),", including checkout and ",(0,n.jsx)(s.code,{children:"post-checkout"})," hooks. Must be an integer from ",(0,n.jsx)(s.code,{children:"1"})," to ",(0,n.jsx)(s.code,{children:"2147483647"}),"; invalid values use the default"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_ALLOW_UNKNOWN_SCOPES"})}),(0,n.jsx)(s.td,{children:"Unset"}),(0,n.jsxs)(s.td,{children:["Set ",(0,n.jsx)(s.code,{children:"1"})," to request Feishu scopes not yet in botmux's scope list (syntax check only). A stopgap when Feishu ships a new scope before a botmux release"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_CODEX_NODE_REPL_PATH"})}),(0,n.jsx)(s.td,{children:"Unset"}),(0,n.jsxs)(s.td,{children:["Absolute path to an installed Codex ",(0,n.jsx)(s.code,{children:"node_repl"})," executable, for opt-in browser features when no MCP runtime is configured"]})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"BOTMUX_ASK_TIMEOUT_MS"})," and ",(0,n.jsx)(s.code,{children:"BOTMUX_PERMISSION_TIMEOUT_MS"})," are read by the CLI inside the session, which inherits them from ",(0,n.jsx)(s.code,{children:"~/.botmux/.env"})," by default. Because they start with ",(0,n.jsx)(s.code,{children:"BOTMUX"}),", they are botmux-reserved and can't be set per bot in the session environment. When a bot uses ",(0,n.jsx)(s.a,{href:"/en/bots-json.html#strict-env",children:"strict process environment"}),", they don't reach the session and the defaults apply."]}),`
`,(0,n.jsxs)(s.p,{children:["Set ",(0,n.jsx)(s.code,{children:"BOTMUX_WORKTREE_CREATE_TIMEOUT_MS=180000"})," in ",(0,n.jsx)(s.code,{children:"~/.botmux/.env"})," and restart botmux to give slow checkout hooks a 3-minute budget. This applies to shared creation flows: automatic session worktrees, the repository picker, ",(0,n.jsx)(s.code,{children:"/repo wt"}),", ",(0,n.jsx)(s.code,{children:"/tw"}),", multi-repository worktrees, isolated member worktrees, and restoration of deleted worktrees. It only changes each ",(0,n.jsx)(s.code,{children:"git worktree add"})," budget, not fetch, push, cleanup, target lock waits, or the total creation time. Existing worktree reuse rules remain unchanged. When creation throws, ordinary automatic creation falls back to the default directory, the local ",(0,n.jsx)(s.code,{children:"oncall"})," sandbox refuses to start, and explicit requests report the error to the caller."]}),`
`,(0,n.jsxs)(s.h3,{id:"name-worktrees-with-ai-optional",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#name-worktrees-with-ai-optional",children:"#"}),"Name worktrees with AI (optional)"]}),`
`,(0,n.jsxs)(s.p,{children:["Off by default. When botmux auto-names a new worktree branch (e.g. ",(0,n.jsx)(s.code,{children:"/repo wt"}),"), it uses a local naming rule. When on, it calls an OpenAI-compatible API you configure instead, and ",(0,n.jsx)(s.strong,{children:"sends the topic title / first message to that API"}),". When off, incomplete, or the request fails, the local rule is used."]}),`













































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"Variable"}),(0,n.jsx)(s.th,{children:"Default"}),(0,n.jsx)(s.th,{children:"Purpose"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_WORKTREE_SLUG_AI_ENABLED"})}),(0,n.jsx)(s.td,{children:"Off"}),(0,n.jsxs)(s.td,{children:["Set ",(0,n.jsx)(s.code,{children:"true"})," to enable"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_WORKTREE_SLUG_AI_BASE_URL"})}),(0,n.jsx)(s.td,{children:"Unset"}),(0,n.jsxs)(s.td,{children:["API base URL, required, e.g. ",(0,n.jsx)(s.code,{children:"https://api.example.com/v1"}),". botmux appends ",(0,n.jsx)(s.code,{children:"/chat/completions"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_WORKTREE_SLUG_AI_API_KEY"})}),(0,n.jsx)(s.td,{children:"Unset"}),(0,n.jsx)(s.td,{children:"API key, required"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_WORKTREE_SLUG_AI_MODEL"})}),(0,n.jsx)(s.td,{children:"Unset"}),(0,n.jsx)(s.td,{children:"Model name, required"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_WORKTREE_SLUG_AI_TIMEOUT_MS"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"5000"})}),(0,n.jsx)(s.td,{children:"Request timeout (ms)"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_WORKTREE_SLUG_AI_EXTRA_HEADERS"})}),(0,n.jsx)(s.td,{children:"Unset"}),(0,n.jsxs)(s.td,{children:["Extra request headers as a JSON string, e.g. ",(0,n.jsx)(s.code,{children:'{"X-Team":"dev"}'}),". Ignored if not valid JSON"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_WORKTREE_SLUG_AI_EXTRA_BODY"})}),(0,n.jsx)(s.td,{children:"Unset"}),(0,n.jsx)(s.td,{children:"Extra request body fields as a JSON string. Ignored if not valid JSON"})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"host-overload-alert",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#host-overload-alert",children:"#"}),"Host overload alert"]}),`
`,(0,n.jsxs)(s.p,{children:['Turn the overload alert on and pick the notification bot on the Dashboard "Global Settings" page (see ',(0,n.jsx)(s.a,{href:"/en/global-settings.html",children:"Global Settings"}),"). The variables below fine-tune the thresholds; the enter thresholds take priority over the values on the page."]}),`








































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"Variable"}),(0,n.jsx)(s.th,{children:"Default"}),(0,n.jsx)(s.th,{children:"Purpose"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_OVERLOAD_ALERT"})}),(0,n.jsx)(s.td,{children:"Unset"}),(0,n.jsxs)(s.td,{children:["Set ",(0,n.jsx)(s.code,{children:"0"})," to turn the overload alert off completely, whatever the page says"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_OVERLOAD_ENTER_LOAD_RATIO"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"1.5"})}),(0,n.jsx)(s.td,{children:"Overloaded when the 15-minute load average exceeds CPU count × this value"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_OVERLOAD_EXIT_LOAD_RATIO"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"1.0"})}),(0,n.jsx)(s.td,{children:"Recovered only once load drops to CPU count × this value or below"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_OVERLOAD_ENTER_MEM_FRAC"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"0.92"})}),(0,n.jsx)(s.td,{children:"Overloaded when the used-memory fraction (0–1) reaches this value"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_OVERLOAD_EXIT_MEM_FRAC"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"0.85"})}),(0,n.jsx)(s.td,{children:"Recovered only once the used-memory fraction drops to this value or below"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_OVERLOAD_MIN_REALERT_MS"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"900000"})," (15 minutes)"]}),(0,n.jsx)(s.td,{children:'Minimum gap between two "entered overload" alerts'})]})]})]}),`
`,(0,n.jsx)(s.p,{children:"Exit thresholds must be lower than enter thresholds. If one isn't, botmux sets it to 95% of the enter threshold and logs a warning."}),`
`,(0,n.jsxs)(s.h2,{id:"paths-logs-and-github",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#paths-logs-and-github",children:"#"}),"Paths, logs, and GitHub"]}),`








































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"Variable"}),(0,n.jsx)(s.th,{children:"Default"}),(0,n.jsx)(s.th,{children:"Purpose"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTS_CONFIG"})}),(0,n.jsxs)(s.td,{children:["Unset, uses ",(0,n.jsx)(s.code,{children:"~/.botmux/bots.json"})]}),(0,n.jsx)(s.td,{children:"Use a different bots.json file"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"SESSION_DATA_DIR"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"~/.botmux/data"})}),(0,n.jsxs)(s.td,{children:["Where sessions, queues, and other data are stored. On startup botmux records the actual location in ",(0,n.jsx)(s.code,{children:"~/.botmux/.data-dir"})," so command-line tools follow it"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_WORKFLOW_RUNS_DIR"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"~/.botmux/workflow-runs"})}),(0,n.jsx)(s.td,{children:"Workflow run records"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"DEBUG"})}),(0,n.jsx)(s.td,{children:"Unset"}),(0,n.jsxs)(s.td,{children:["Set ",(0,n.jsx)(s.code,{children:"1"})," to enable debug logs"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"GITHUB_TOKEN"})}),(0,n.jsx)(s.td,{children:"Unset"}),(0,n.jsx)(s.td,{children:"Token botmux uses for its own GitHub requests (Dashboard changelog, update checks, restart report) to avoid rate limits"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"GH_TOKEN"})}),(0,n.jsx)(s.td,{children:"Unset"}),(0,n.jsxs)(s.td,{children:["Same, used only when ",(0,n.jsx)(s.code,{children:"GITHUB_TOKEN"})," is unset"]})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"GITHUB_TOKEN"})," / ",(0,n.jsx)(s.code,{children:"GH_TOKEN"})," are used only for botmux's own GitHub requests and ",(0,n.jsx)(s.strong,{children:"are not passed to session CLIs by default"}),". If a bot's sessions need one, add it to that bot's session environment."]}),`
`,(0,n.jsxs)(s.h2,{id:"advanced--special-environments",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#advanced--special-environments",children:"#"}),"Advanced / special environments"]}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"Variable"}),(0,n.jsx)(s.th,{children:"Default"}),(0,n.jsx)(s.th,{children:"Purpose"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_COMPANION_SECRET_FILE"})}),(0,n.jsx)(s.td,{children:"Unset"}),(0,n.jsxs)(s.td,{children:["Secret-file path for the ",(0,n.jsx)(s.a,{href:"/en/companion-api.html",children:"Local Companion API"}),", usually set by ",(0,n.jsx)(s.code,{children:"botmux start/restart --companion-secret-file"}),". Must be an absolute path to a non-empty regular file owned by the current user, mode ",(0,n.jsx)(s.code,{children:"0600"}),", not a symlink. Never passed to session CLIs and never falls back to ",(0,n.jsx)(s.code,{children:".dashboard-secret"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_COMPANION_BOT_APP_ID"})}),(0,n.jsx)(s.td,{children:"Unset"}),(0,n.jsxs)(s.td,{children:["The single test bot bound to the Companion API, usually set by ",(0,n.jsx)(s.code,{children:"--companion-bot"}),". Callers can't pick another bot"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"BOTMUX_LOOPBACK_PEERS"})}),(0,n.jsx)(s.td,{children:"Empty"}),(0,n.jsxs)(s.td,{children:["Only for unusual kernels that report same-machine connections as a LAN IP, causing Dashboard or internal calls to be rejected. Extra allowed source addresses, comma-separated IPs / CIDRs, e.g. ",(0,n.jsx)(s.code,{children:"10.0.0.5,192.168.0.0/16"})]})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:["Notes on ",(0,n.jsx)(s.code,{children:"BOTMUX_LOOPBACK_PEERS"}),":"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["Empty by default: only ",(0,n.jsx)(s.code,{children:"127.0.0.1"})," and ",(0,n.jsx)(s.code,{children:"::1"})," are accepted, same as older versions."]}),`
`,(0,n.jsx)(s.li,{children:'It relaxes only the "request must come from this machine" check. Signature, timestamp, and replay checks still apply, so a badly signed request is still rejected.'}),`
`,(0,n.jsxs)(s.li,{children:["Entries that are too broad (",(0,n.jsx)(s.code,{children:"/0"}),"–",(0,n.jsx)(s.code,{children:"/7"}),") or malformed are ignored with a startup warning."]}),`
`,(0,n.jsxs)(s.li,{children:["Prefer a single address (",(0,n.jsx)(s.code,{children:"/32"}),") or the smallest real subnet. Write IPv4 addresses in IPv4 form: ",(0,n.jsx)(s.code,{children:"10.0.0.0/8"})," covers both plain IPv4 and the dual-stack ",(0,n.jsx)(s.code,{children:"::ffff:10.x"})," form."]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"file-locations",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#file-locations",children:"#"}),"File locations"]}),`





















































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"Path"}),(0,n.jsx)(s.th,{children:"What it is"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"~/.botmux/bots.json"})}),(0,n.jsx)(s.td,{children:"Bot configuration"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"~/.botmux/.env"})}),(0,n.jsx)(s.td,{children:"The environment variables on this page"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"~/.botmux/config.json"})}),(0,n.jsxs)(s.td,{children:['Global settings saved from the Dashboard "Settings" page; see ',(0,n.jsx)(s.a,{href:"/en/global-settings.html",children:"Global Settings"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"~/.botmux/data/"})}),(0,n.jsxs)(s.td,{children:["Session data, message queues, etc. (change with ",(0,n.jsx)(s.code,{children:"SESSION_DATA_DIR"}),")"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"~/.botmux/logs/"})}),(0,n.jsxs)(s.td,{children:["Background process logs; also viewable with ",(0,n.jsx)(s.code,{children:"botmux logs"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"~/.botmux/bin/botmux"})}),(0,n.jsxs)(s.td,{children:["Entry script for the global ",(0,n.jsx)(s.code,{children:"botmux"})," command (written automatically)"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"~/.botmux/lark-scopes.json"})}),(0,n.jsx)(s.td,{children:"Full list of recommended Feishu scopes (written during setup; copy it into the open platform's bulk import)"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"~/.botmux/lark-scopes.lark.json"})}),(0,n.jsx)(s.td,{children:"Scope list Lark (international) can import, without the scopes the Lark console's bulk import rejects (written when setup of a Lark bot prints the manual configuration steps)"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"~/.botmux/.dashboard-port"})}),(0,n.jsx)(s.td,{children:"The port the Dashboard actually listens on"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"~/.botmux/.dashboard-secret"})}),(0,n.jsx)(s.td,{children:"Dashboard signing secret (mode 0600, keep it private)"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"~/.botmux/audit/"})}),(0,n.jsx)(s.td,{children:"Dashboard terminal-takeover audit log"})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:["For backups, keep at least ",(0,n.jsx)(s.code,{children:"bots.json"}),", ",(0,n.jsx)(s.code,{children:".env"}),", ",(0,n.jsx)(s.code,{children:"config.json"}),", and ",(0,n.jsx)(s.code,{children:"data/"}),"."]})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["en%2Fenv.md"]={toc:[{id:"how-to-change-a-setting",text:"How to change a setting",depth:2},{id:"network-and-access-addresses",text:"Network and access addresses",depth:2},{id:"dashboard-access-control",text:"Dashboard access control",depth:2},{id:"open-the-dashboard-from-feishu-without-logging-in-optional",text:"Open the Dashboard from Feishu without logging in (optional)",depth:3},{id:"sessions-and-behavior",text:"Sessions and behavior",depth:2},{id:"name-worktrees-with-ai-optional",text:"Name worktrees with AI (optional)",depth:3},{id:"host-overload-alert",text:"Host overload alert",depth:3},{id:"paths-logs-and-github",text:"Paths, logs, and GitHub",depth:2},{id:"advanced--special-environments",text:"Advanced / special environments",depth:2},{id:"file-locations",text:"File locations",depth:2}],title:"Environment Variables and File Locations",headingTitle:"Environment Variables and File Locations",frontmatter:{}},d.d(s,{},{default:i})}}]);