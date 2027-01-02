"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["l"],{yf(e,s,n){n.N(s);var r=n.r("A"),i=n.r("R");function t(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"core-only-apionly-api-control",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#core-only-apionly-api-control",children:"#"}),"Core-only (apiOnly) API Control"]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsx)(s.p,{children:"Want to embed botmux in your own system and drive a CLI over HTTP, without touching Feishu? Use core-only."}),`
`,(0,r.jsxs)(s.p,{children:["It is botmux as ",(0,r.jsxs)(s.strong,{children:["one process, on a fixed port, listening only on ",(0,r.jsx)(s.code,{children:"127.0.0.1"})]}),": no Feishu credentials, no ",(0,r.jsx)(s.code,{children:"bots.json"}),", no supervisor or dashboard. Your orchestrator (task runner, CI, backend service, sandbox) asks it over HTTP to run a CLI (codex / claude-code / …), polls the result, and opens a web terminal when it needs to see what's happening."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["This page is for integrators ",(0,r.jsx)(s.strong,{children:"embedding botmux into their own product"}),", for example a botmux inside a sandbox running codex."]}),`
`,(0,r.jsxs)(s.p,{children:["If you only want an external system to trigger a ",(0,r.jsx)(s.strong,{children:"normal bot already running in a Feishu group"}),", see ",(0,r.jsx)(s.a,{href:"/en/api-task-trigger.html",children:"Triggering Tasks via API"}),". The two pages complement each other: the request body, idempotency and polling states work exactly the same under core-only. This page only covers what's specific to core-only: startup, readiness, interrupting a turn, the web terminal, auth, and the security boundary."]}),`
`,(0,r.jsxs)(s.p,{children:["Two related entry points: to start sessions and fetch results from a local script or CI, use ",(0,r.jsx)(s.a,{href:"/en/headless-session.html",children:"Headless Automation Sessions"}),"; to let OpenAI-protocol tools reuse a CLI's model login, use ",(0,r.jsx)(s.a,{href:"/en/model-proxy.html",children:"Model Proxy"})," (it runs a core-only instance underneath)."]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"at-a-glance",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#at-a-glance",children:"#"}),"At a glance"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"Your orchestrator                         botmux serve --api-only (127.0.0.1:8930)"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"─────────────────                         ─────────────────────────────────────────"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"1. Start the process, wait for       ──▶  bind port → restore old sessions → print ready line"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"   GET /healthz → 200"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"2. POST /api/trigger (async)         ──▶  start the CLI (codex / claude-code …) on the task"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"                                     ◀──  { sessionId, triggerId }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"3. GET  …/trigger-result (poll)      ──▶  running → completed / failed / interrupted"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"   (optional) POST …/turns/<triggerId>/interrupt  stop only this turn, keep the session"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"4. (optional) GET …/write-link       ──▶  returns an interactive web terminal URL"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"   (signed)"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"A typical integration only needs steps 1–3, and none of them require signing."}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"1-how-it-differs-from-normal-botmux",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#1-how-it-differs-from-normal-botmux",children:"#"}),"1. How it differs from normal botmux"]}),`








































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{}),(0,r.jsxs)(s.th,{children:[(0,r.jsx)(s.code,{children:"botmux start"})," (fleet)"]}),(0,r.jsxs)(s.th,{children:[(0,r.jsx)(s.code,{children:"botmux serve --api-only"})," (core-only)"]})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Processes"}),(0,r.jsx)(s.td,{children:"supervisor + dashboard + one daemon per bot"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"one process"}),", in the foreground; the service lives as long as the process"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Feishu credentials"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"larkAppSecret"})," required"]}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"not needed at all"}),"; never connects to Feishu"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Bot config"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"~/.botmux/bots.json"})," / ",(0,r.jsx)(s.code,{children:"BOTS_CONFIG"})]}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"ignores both"}),"; generates exactly one apiOnly bot (still reads the global ",(0,r.jsx)(s.code,{children:"~/.botmux/.env"})," and global config)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Where results go"}),(0,r.jsx)(s.td,{children:"replies posted to a Feishu topic"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"nothing is sent to Feishu"}),"; results are only available over HTTP"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Port"}),(0,r.jsx)(s.td,{children:"probes upward if taken"}),(0,r.jsxs)(s.td,{children:["fixed port, ",(0,r.jsx)(s.code,{children:"127.0.0.1"})," only, ",(0,r.jsx)(s.strong,{children:"exits if it can't bind"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Data directory"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"~/.botmux/data"})}),(0,r.jsxs)(s.td,{children:["its own ",(0,r.jsx)(s.code,{children:"~/.botmux/core-only/<botId>/data"})]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["In one line: core-only is a ",(0,r.jsx)(s.strong,{children:"headless, single-tenant, loopback-only"})," botmux. It keeps the full daemon HTTP interface and just drops the Feishu side."]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"2-startup",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#2-startup",children:"#"}),"2. Startup"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Recommended: the CLI subcommand. Runs in the foreground and inherits stdout,"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# so your launcher can watch for the ready line"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"BOTMUX_API_PORT"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"8930"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" serve"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --api-only"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Same thing with flags"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" serve"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --api-only"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --port"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 8930"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --cli"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" codex"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --working-dir"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /path/to/repo"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# With an npm install you can also run the entry file directly (for embedded spawn;"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# the single-file binary has no dist/, so use the subcommand above)"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"BOTMUX_API_PORT"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"8930"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" node"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"pk"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"g"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"/dist/index-core-only.js"})]})]})})}),`
`,(0,r.jsx)(s.p,{children:"Flags and env vars (a flag wins when both are given):"}),`



























































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Flag"}),(0,r.jsx)(s.th,{children:"Env var"}),(0,r.jsx)(s.th,{children:"Default"}),(0,r.jsx)(s.th,{children:"Meaning"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--port"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"BOTMUX_API_PORT"})}),(0,r.jsxs)(s.td,{children:["none, ",(0,r.jsx)(s.strong,{children:"required"})]}),(0,r.jsx)(s.td,{children:"Listen port; exits if it can't bind"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--bot"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"BOTMUX_API_ONLY_BOT"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"local_riff"})}),(0,r.jsxs)(s.td,{children:["Bot id; must look like ",(0,r.jsx)(s.code,{children:"local_<name>"})," (letters, digits, ",(0,r.jsx)(s.code,{children:"."}),", ",(0,r.jsx)(s.code,{children:"_"}),", ",(0,r.jsx)(s.code,{children:"-"}),")"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--cli"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"BOTMUX_CORE_CLI"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codex-app"})}),(0,r.jsxs)(s.td,{children:["Which CLI to run, e.g. ",(0,r.jsx)(s.code,{children:"codex"}),", ",(0,r.jsx)(s.code,{children:"claude-code"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--working-dir"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"BOTMUX_CORE_WORKING_DIR"})}),(0,r.jsx)(s.td,{children:"current directory"}),(0,r.jsx)(s.td,{children:"The CLI's working directory"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--state-dir"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"BOTMUX_CORE_STATE_DIR"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"~/.botmux/core-only/<botId>/data"})}),(0,r.jsx)(s.td,{children:"Where session data lives"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--backend"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"BOTMUX_CORE_BACKEND"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"tmux"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"tmux"})," or ",(0,r.jsx)(s.code,{children:"pty"}),". Pick ",(0,r.jsx)(s.code,{children:"pty"})," only if the host can't run a reliable tmux server; with ",(0,r.jsx)(s.code,{children:"pty"})," the terminal can't be reattached after a daemon restart"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"none"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"BOTMUX_CORE_MODEL"})}),(0,r.jsx)(s.td,{children:"unset"}),(0,r.jsx)(s.td,{children:"Override the default model"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"none"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"BOTMUX_CORE_CODEX_AUTH_SYNC"})}),(0,r.jsx)(s.td,{children:"unset (shared)"}),(0,r.jsxs)(s.td,{children:["Set to ",(0,r.jsx)(s.code,{children:"isolated"})," to make Codex use only this bot's own ",(0,r.jsx)(s.code,{children:"CODEX_HOME"}),", never reading or copying the machine's global login"]})]})]})]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"Which CLI?"})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"codex-app"})," (default): runs through the app-server, returns structured results, ",(0,r.jsx)(s.strong,{children:"no visible terminal"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"codex"}),", ",(0,r.jsx)(s.code,{children:"claude-code"}),", etc.: run the real TUI in tmux, which you can watch or take over through the web terminal (see section 4)."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"when-is-it-up",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#when-is-it-up",children:"#"}),'When is it "up"?']}),`
`,(0,r.jsxs)(s.p,{children:["The daemon ",(0,r.jsx)(s.strong,{children:"binds the port first, then restores old sessions"}),". A port that accepts connections isn't ready for tasks yet — wait for readiness:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"The stdout ready line"})," (fixed format; match with the regex ",(0,r.jsx)(s.code,{children:"^\\[core-only\\] listening on "}),`), printed only after restore completes:
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,r.jsx)(s.code,{children:(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"[core-only] listening on 127.0.0.1:8930 (bot local_riff, cli codex-app)"})})})})}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"GET /healthz"})}),` (no signing):
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["not ready → ",(0,r.jsx)(s.code,{children:'503 {"ok":false,"status":"starting"}'})]}),`
`,(0,r.jsxs)(s.li,{children:["ready → ",(0,r.jsx)(s.code,{children:'200 {"ok":true}'})]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["While not ready, ",(0,r.jsx)(s.code,{children:"/api/trigger"}),", ",(0,r.jsx)(s.code,{children:"trigger-result"}),", ",(0,r.jsx)(s.code,{children:"insight"}),", ",(0,r.jsx)(s.code,{children:"host-facts"})," and the interrupt route also return ",(0,r.jsx)(s.code,{children:"503 starting"})," right away, so even if you skip the probe you can't send a task into a session that is still being restored. Still, the recommended flow is: ",(0,r.jsxs)(s.strong,{children:["poll ",(0,r.jsx)(s.code,{children:"/healthz"})," until 200, then send the first task"]}),"."]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"/__health"})," is public too, but it ",(0,r.jsx)(s.strong,{children:"always returns 200"}),". It only tells you the process is alive, not whether it can take tasks."]}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"3-running-tasks-trigger-poll-interrupt",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#3-running-tasks-trigger-poll-interrupt",children:"#"}),"3. Running tasks: trigger, poll, interrupt"]}),`
`,(0,r.jsxs)(s.p,{children:["For the full request body, idempotency keys and polling states, see ",(0,r.jsx)(s.a,{href:"/en/api-task-trigger.html",children:"Triggering Tasks via API"}),". Core-only adds a few rules:"]}),`

































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Rule"}),(0,r.jsx)(s.th,{children:"Details"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"An HTTP response mode is required"}),(0,r.jsxs)(s.td,{children:["Set ",(0,r.jsx)(s.code,{children:"options.waitForFinalOutput"})," (wait for the result) or ",(0,r.jsx)(s.code,{children:"options.asyncReturnSessionId"})," (get a sessionId back). With neither → ",(0,r.jsx)(s.code,{children:"400 bad_request"}),", since there's no Feishu group to reply into"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"No Feishu targets"}),(0,r.jsxs)(s.td,{children:["A real Feishu ",(0,r.jsx)(s.code,{children:"chatId"})," or ",(0,r.jsx)(s.code,{children:"rootMessageId"})," → ",(0,r.jsx)(s.code,{children:"400"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"You can continue your own session"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"target.sessionId"})," must be one of this service's own sessions; use it to add another turn to the same session"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["The instruction goes in top-level ",(0,r.jsx)(s.code,{children:"instruction"})]}),(0,r.jsxs)(s.td,{children:["Not ",(0,r.jsx)(s.code,{children:"prompt"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Poll with the full sessionId"}),(0,r.jsxs)(s.td,{children:["It's a UUID, not the ",(0,r.jsx)(s.code,{children:"[worker:xxxxxxxx]"})," short tag in the logs; the short tag gives ",(0,r.jsx)(s.code,{children:"session_not_found"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"options.model"})," / ",(0,r.jsx)(s.code,{children:"options.reasoningEffort"})]}),(0,r.jsx)(s.td,{children:"Only apply to CLIs that support switching model / reasoning effort, and only for new sessions; see the trigger docs"})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"trigger-and-poll",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#trigger-and-poll",children:"#"}),"Trigger and poll"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Trigger (async): no signing"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -s"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" http://127.0.0.1:8930/api/trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -H"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'content-type: application/json'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '{"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'  "source": {"type": "webhook"},'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'  "target": {"kind": "turn", "botId": "local_riff"},'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'  "envelope": {"format": "text", "sourceName": "my-runner", "trusted": false},'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'  "instruction": "Run the tests and report results",'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'  "options": {"asyncReturnSessionId": true}'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"}'"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:'# → {"ok":true, "triggerId":"trg_...", "async":{"sessionId":"<uuid>", ...}}'})}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Poll: no signing"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -s"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://127.0.0.1:8930/api/sessions/<uuid>/trigger-result"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# → state: running / completed / failed / not_found; an interrupted turn is interrupted"})})]})})}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["Use ",(0,r.jsx)(s.strong,{children:"v3.9.0 or later"}),". On older versions, a core-only claude-code first turn could stay ",(0,r.jsx)(s.code,{children:"running"})," forever."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"stop-just-this-turn-keep-the-session",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#stop-just-this-turn-keep-the-session",children:"#"}),"Stop just this turn (keep the session)"]}),`
`,(0,r.jsx)(s.p,{children:"If a task goes off track and you want to stop it but keep the session for more turns, use the interrupt route (no signing):"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -s"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://127.0.0.1:8930/api/sessions/<uuid>/turns/<triggerId>/interrupt"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:'# → {"ok":true, "action":"interrupted", "sessionId":"<uuid>", "triggerId":"trg_..."}'})})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["It only stops ",(0,r.jsx)(s.strong,{children:"the turn you name"}),". botmux first confirms the CLI is really running that turn before sending the interrupt; if it can't confirm, it refuses rather than stopping some other turn."]}),`
`,(0,r.jsxs)(s.li,{children:["Polling that turn afterwards returns ",(0,r.jsx)(s.code,{children:'state: "interrupted"'}),". The session stays open, so you can send the next turn with ",(0,r.jsx)(s.code,{children:"target.sessionId"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["Interrupting the same turn again just returns success (with ",(0,r.jsx)(s.code,{children:"idempotent: true"}),")."]}),`
`,(0,r.jsxs)(s.li,{children:["Possible failures: ",(0,r.jsx)(s.code,{children:"404"})," (session doesn't exist or is closed, or this session has no such turn), ",(0,r.jsx)(s.code,{children:"409"})," (the turn already finished, isn't running in the current daemon process, or the CLI has already moved past it), ",(0,r.jsx)(s.code,{children:"503"})," (the interrupt wasn't delivered; retry later)."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["To ",(0,r.jsx)(s.strong,{children:"close the whole session"}),", use ",(0,r.jsx)(s.code,{children:"POST /api/sessions/:id/close"}),'. It needs signing; see "Close the whole session" in ',(0,r.jsx)(s.a,{href:"/en/api-task-trigger.html",children:"Triggering Tasks via API"}),"."]}),`
`,(0,r.jsxs)(s.h3,{id:"reading-session-host-facts",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#reading-session-host-facts",children:"#"}),"Reading session-host facts"]}),`
`,(0,r.jsx)(s.p,{children:'If you use botmux as a host for CLI sessions and need to know "is this session still there?", read:'}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -s"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://127.0.0.1:8930/api/sessions/<uuid>/host-facts"'})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["It returns ",(0,r.jsx)(s.code,{children:"{ ok: true, facts: {...} }"})," with:"]}),`





























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Meaning"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"sessionId"})," / ",(0,r.jsx)(s.code,{children:"cli"})," / ",(0,r.jsx)(s.code,{children:"backend"})," / ",(0,r.jsx)(s.code,{children:"sessionStatus"})]}),(0,r.jsxs)(s.td,{children:["Session id, CLI, backend (tmux/pty), and whether the session is ",(0,r.jsx)(s.code,{children:"active"})," or ",(0,r.jsx)(s.code,{children:"closed"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"liveness"})}),(0,r.jsxs)(s.td,{children:["One of ",(0,r.jsx)(s.code,{children:"exists"})," / ",(0,r.jsx)(s.code,{children:"missing"})," / ",(0,r.jsx)(s.code,{children:"unknown"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"worker.present"})," / ",(0,r.jsx)(s.code,{children:"ready"})," / ",(0,r.jsx)(s.code,{children:"generation"})]}),(0,r.jsx)(s.td,{children:"Whether a worker exists, whether it's ready, and which generation it is"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"native.sessionId"})}),(0,r.jsx)(s.td,{children:"The CLI's own session/thread id"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"native.activeTurnId"})}),(0,r.jsx)(s.td,{children:"botmux's id for the current turn (not the CLI's internal turn id)"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["It ",(0,r.jsx)(s.strong,{children:"never"})," returns a tmux socket, PID, worker token, environment variables, or terminal write access."]}),`
`,(0,r.jsx)(s.p,{children:"Two things to keep in mind:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"unknown"})," is not ",(0,r.jsx)(s.code,{children:"missing"}),". Don't start a replacement session because of it."]}),`
`,(0,r.jsx)(s.li,{children:"A CLI turn ending doesn't mean your business task is done. Your orchestrator should still validate the result and save its own evidence before moving its state forward."}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"4-web-terminal",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#4-web-terminal",children:"#"}),"4. Web terminal"]}),`
`,(0,r.jsxs)(s.p,{children:["With a visible CLI (",(0,r.jsx)(s.code,{children:"--cli codex"}),", ",(0,r.jsx)(s.code,{children:"claude-code"}),", etc.) you can watch the CLI live in a browser, or even type into it."]}),`
`,(0,r.jsxs)(s.h3,{id:"read-only-already-in-the-poll-result",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#read-only-already-in-the-poll-result",children:"#"}),"Read-only: already in the poll result"]}),`
`,(0,r.jsxs)(s.p,{children:["As long as the session's worker is alive, the ",(0,r.jsx)(s.code,{children:"trigger-result"})," response also carries ",(0,r.jsx)(s.code,{children:"readOnlyUrl"})," and ",(0,r.jsx)(s.code,{children:"viewToken"}),". Open ",(0,r.jsx)(s.code,{children:"readOnlyUrl"})," to watch; you can't type."]}),`
`,(0,r.jsx)(s.p,{children:"Once the session is closed, or after a restart before a live worker exists, these fields are left out, so any link you get can actually connect. This is core-only only; a normal fleet's poll response never carries them."}),`
`,(0,r.jsxs)(s.p,{children:["The ",(0,r.jsx)(s.code,{children:"viewToken"})," belongs to the current worker: when the worker restarts it gets a new one and the old link stops working. Use the read-only link from your latest poll; don't cache it long-term."]}),`
`,(0,r.jsxs)(s.h3,{id:"interactive-call-write-link-signed",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#interactive-call-write-link-signed",children:"#"}),"Interactive: call ",(0,r.jsx)(s.code,{children:"write-link"})," (signed)"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# write-link needs the section 6 signature headers"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -s"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://127.0.0.1:8930/api/sessions/<sid>/write-link"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "X-Botmux-Cli-Ts: ..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -H"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "X-Botmux-Cli-Nonce: ..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -H"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "X-Botmux-Cli-Auth: ..."'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:'# → {"ok":true, "url":"http://127.0.0.1:<proxyPort>/s/<sid>?token=<write-token>"}'})})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["The URL carries a write token; opening it gives you a terminal you can type into. The write token is ",(0,r.jsx)(s.strong,{children:"only"})," available here and never appears in poll results."]}),`
`,(0,r.jsxs)(s.li,{children:["Common errors: ",(0,r.jsx)(s.code,{children:"401"})," (bad signature), ",(0,r.jsx)(s.code,{children:"404 session_not_active"})," (session not running), ",(0,r.jsx)(s.code,{children:"409 terminal_unavailable"})," (the worker terminal isn't available right now)."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:'Fetch the URL each time you "open the terminal", and store only the sessionId.'})," A session's write token stays the same across worker cycles and daemon restarts, but the port, host and whether the worker is online can change. Fetching is cheap (a local request plus a signature) and always gives you an address that connects."]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsx)(s.p,{children:"A single core-only session isn't reclaimed for being idle (up to 30 live workers by default, and no idle timeout by default), so the terminal normally stays available."}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"5-which-routes-need-signing",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#5-which-routes-need-signing",children:"#"}),"5. Which routes need signing"]}),`
`,(0,r.jsxs)(s.p,{children:["Core-only routes come in three layers. ",(0,r.jsx)(s.strong,{children:"Integrators only need the first"}),"; the other two help you understand the security boundary."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Layer 1: public routes (no signing)"})," — only these:"]}),`








































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Route"}),(0,r.jsx)(s.th,{children:"Method"}),(0,r.jsx)(s.th,{children:"Purpose"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/healthz"})}),(0,r.jsx)(s.td,{children:"GET"}),(0,r.jsx)(s.td,{children:"Readiness probe"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/api/trigger"})}),(0,r.jsx)(s.td,{children:"POST"}),(0,r.jsx)(s.td,{children:"Start a turn"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/api/sessions/:id/trigger-result"})}),(0,r.jsx)(s.td,{children:"GET"}),(0,r.jsx)(s.td,{children:"Poll the result"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/api/sessions/:id/insight"})}),(0,r.jsx)(s.td,{children:"GET"}),(0,r.jsx)(s.td,{children:"Poll conversation and progress"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/api/sessions/:id/host-facts"})}),(0,r.jsx)(s.td,{children:"GET"}),(0,r.jsx)(s.td,{children:"Read session-host facts"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/api/sessions/:id/turns/:triggerId/interrupt"})}),(0,r.jsx)(s.td,{children:"POST"}),(0,r.jsx)(s.td,{children:"Interrupt only the named turn"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"/__health"})," is also public in every mode, but it only means the process is alive."]}),`
`,(0,r.jsxs)(s.p,{children:["This list is deliberately narrow: other processes on the same machine (including commands the model itself runs) can reach ",(0,r.jsx)(s.code,{children:"127.0.0.1"}),' too, so only "drive your own task, read your own result" is open. For example ',(0,r.jsx)(s.code,{children:"/api/asks/answer"}),", which answers an AskUserQuestion, is ",(0,r.jsx)(s.strong,{children:"not"})," on the list: it isn't tied to a session, so opening it would let another process answer on your behalf."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Layer 2: in-session routes (the CLI proves who it is)"}),". For example ",(0,r.jsx)(s.code,{children:"POST /api/session-ready"}),", ",(0,r.jsx)(s.code,{children:"POST /api/asks"}),", ",(0,r.jsx)(s.code,{children:"POST /api/sessions/:id/{slash,cd,close,…}"}),", ",(0,r.jsx)(s.code,{children:"POST /api/hooks/emit"}),". The caller is the CLI inside the session, using a per-turn rotating credential bound to its session, so it can only act on its own session. Integrators normally don't call these."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Layer 3: host / operator routes (need the section 6 signature)"}),". Everything not in the first two layers, e.g. ",(0,r.jsx)(s.code,{children:"GET /api/sessions/:id/write-link"}),", ",(0,r.jsx)(s.code,{children:"GET /api/sessions/:id"})," (session details), ",(0,r.jsx)(s.code,{children:"POST /api/sessions/:id/close"}),"."]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"close"})," is a special case: external callers must sign, and the in-session CLI can also close itself with its layer-2 credential."]}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"6-how-to-sign-the-usual-mistake-is-the-bind",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#6-how-to-sign-the-usual-mistake-is-the-bind",children:"#"}),"6. How to sign (the usual mistake is the bind)"]}),`
`,(0,r.jsx)(s.p,{children:"Signed requests carry three headers:"}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Header"}),(0,r.jsx)(s.th,{children:"Value"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"X-Botmux-Cli-Ts"})}),(0,r.jsxs)(s.td,{children:["Unix timestamp in ",(0,r.jsx)(s.strong,{children:"seconds"}),"; allowed skew ±30 seconds"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"X-Botmux-Cli-Nonce"})}),(0,r.jsx)(s.td,{children:"Random hex string; must not repeat within 60 seconds"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"X-Botmux-Cli-Auth"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"HMAC_SHA256(secret, msg)"}),", encoded as ",(0,r.jsx)(s.strong,{children:"base64url"})]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"secret"})," is the 43-character base64url text in ",(0,r.jsx)(s.code,{children:"~/.botmux/.dashboard-secret"}),". ",(0,r.jsx)(s.strong,{children:"Use it as-is as the key; don't base64-decode it first."})," The request must come from a loopback address."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"msg"}),' must include the bind, which ties the signature to "method + path + port" so it can\'t be replayed against another route:']}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:'bind = `${METHOD} ${pathname} ${port}`     // e.g. "GET /api/sessions/<sid>/write-link 8930"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"msg  = `${ts}:${nonce}:${bind}`"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"Three common mistakes:"}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"port"})," is the port the service ",(0,r.jsx)(s.strong,{children:"actually listens on"})," (e.g. ",(0,r.jsx)(s.code,{children:"8930"}),"), not the value in the Host header."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"pathname"})," ",(0,r.jsx)(s.strong,{children:"has no query string"})," (use ",(0,r.jsx)(s.code,{children:"new URL(...).pathname"}),")."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"secret"})," is the raw string; don't decode it."]}),`
`]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["If you sign only ",(0,r.jsx)(s.code,{children:"ts:nonce"})," and forget the bind, you get ",(0,r.jsx)(s.code,{children:'401 {"reason":"sig_mismatch"}'}),". Because public routes don't check signatures, this usually shows up ",(0,r.jsx)(s.strong,{children:"the first time you call write-link"}),", and it's easy to mistake for a wrong secret or clock. Other ",(0,r.jsx)(s.code,{children:"reason"})," values: ",(0,r.jsx)(s.code,{children:"ts_window"})," (clock off by more than 30 seconds), ",(0,r.jsx)(s.code,{children:"replay"})," (repeated nonce), ",(0,r.jsx)(s.code,{children:"missing_headers"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["Reference implementation (same logic as ",(0,r.jsx)(s.code,{children:"daemonIpcAuthHeaders()"})," in ",(0,r.jsx)(s.code,{children:"src/core/daemon-ipc-auth.ts"}),"):"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"js",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"import"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { createHmac"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" randomBytes } "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"from"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'node:crypto'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"function"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" coreOnlyAuthHeaders"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"(secret"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" method"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" path"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" port) {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" pathname"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" new"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" URL"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"(path"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" `http://127.0.0.1:"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"port"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:").pathname; "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// strip the query string"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" ts"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" Math"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".floor"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"Date"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".now"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"() "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"/"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1000"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".toString"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"();"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" nonce"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" randomBytes"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"8"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".toString"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'hex'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" bind"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" `"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"method"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".toUpperCase"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"()"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ${"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"pathname"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ${"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"port"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" sig"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" createHmac"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'sha256'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" secret)          "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// secret = raw base64url string"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"    .update"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"ts"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"nonce"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"bind"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"    .digest"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'base64url'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  return"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"    'X-Botmux-Cli-Ts'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ts"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"    'X-Botmux-Cli-Nonce'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" nonce"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"    'X-Botmux-Cli-Auth'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" sig"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  };"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"7-security-boundary",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#7-security-boundary",children:"#"}),"7. Security boundary"]}),`
`,(0,r.jsx)(s.p,{children:"Core-only doesn't talk to Feishu, serves a single tenant, and only uses loopback. Around that, it isolates itself by default:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"No Feishu"}),": never creates a Feishu client, and never hands ",(0,r.jsx)(s.code,{children:"larkAppSecret"})," to CLI child processes."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"No real bot config"}),": ignores ",(0,r.jsx)(s.code,{children:"~/.botmux/bots.json"})," and removes ",(0,r.jsx)(s.code,{children:"BOTS_CONFIG"})," from the environment, so the CLI can't read other bots' credentials on the same machine."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Separate data directory"}),": session data always lives in ",(0,r.jsx)(s.code,{children:"~/.botmux/core-only/<botId>/data"})," (or your ",(0,r.jsx)(s.code,{children:"--state-dir"}),"). An inherited ",(0,r.jsx)(s.code,{children:"SESSION_DATA_DIR"})," from a parent process can't point it at the real fleet's data. The internal signing key used for task reports also lives separately in this directory and is never shared with a fleet on the same machine. (The ",(0,r.jsx)(s.code,{children:"~/.botmux/.dashboard-secret"})," used for section 6 signatures is a different thing.)"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Local only"}),": the worker's web server and the advertised terminal address are both fixed to ",(0,r.jsx)(s.code,{children:"127.0.0.1"}),", never exposed on other interfaces."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Leaves the host install alone"}),": no auto-update, auto-restart or ",(0,r.jsx)(s.code,{children:"botmux restart"}),". The ",(0,r.jsx)(s.code,{children:"botmux"})," command wrapper for the CLI goes into ",(0,r.jsx)(s.code,{children:"bin/"})," under its own data directory and never overwrites the machine's ",(0,r.jsx)(s.code,{children:"~/.botmux/bin"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Loopback isn't trust"}),": other processes on the machine (including sandboxes that share the network by default) can also reach ",(0,r.jsx)(s.code,{children:"127.0.0.1"}),", so every route outside layer 1 requires auth."]}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"appendix-route-cheat-sheet",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#appendix-route-cheat-sheet",children:"#"}),"Appendix: route cheat-sheet"]}),`

































































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Route"}),(0,r.jsx)(s.th,{children:"Method"}),(0,r.jsx)(s.th,{children:"Auth"}),(0,r.jsx)(s.th,{children:"Purpose"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/healthz"})}),(0,r.jsx)(s.td,{children:"GET"}),(0,r.jsx)(s.td,{children:"public"}),(0,r.jsx)(s.td,{children:"Readiness probe (503 starting / 200 ok)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/api/trigger"})}),(0,r.jsx)(s.td,{children:"POST"}),(0,r.jsx)(s.td,{children:"public"}),(0,r.jsx)(s.td,{children:"Start a turn (an HTTP response mode is required)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/api/sessions/:id/trigger-result"})}),(0,r.jsx)(s.td,{children:"GET"}),(0,r.jsx)(s.td,{children:"public"}),(0,r.jsxs)(s.td,{children:["Poll the result; carries ",(0,r.jsx)(s.code,{children:"readOnlyUrl"})," + ",(0,r.jsx)(s.code,{children:"viewToken"})," while the worker is alive"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/api/sessions/:id/insight"})}),(0,r.jsx)(s.td,{children:"GET"}),(0,r.jsx)(s.td,{children:"public"}),(0,r.jsx)(s.td,{children:"Poll conversation and progress"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/api/sessions/:id/host-facts"})}),(0,r.jsx)(s.td,{children:"GET"}),(0,r.jsx)(s.td,{children:"public"}),(0,r.jsx)(s.td,{children:"Session, CLI, backend and liveness"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/api/sessions/:id/turns/:triggerId/interrupt"})}),(0,r.jsx)(s.td,{children:"POST"}),(0,r.jsx)(s.td,{children:"public"}),(0,r.jsx)(s.td,{children:"Interrupt only the named turn; the session stays open"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/api/sessions/:id/write-link"})}),(0,r.jsx)(s.td,{children:"GET"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"signed"})}),(0,r.jsx)(s.td,{children:"Interactive web terminal URL (fetch when opening)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/api/sessions/:id"})}),(0,r.jsx)(s.td,{children:"GET"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"signed"})}),(0,r.jsx)(s.td,{children:"Session details"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/api/sessions/:id/close"})}),(0,r.jsx)(s.td,{children:"POST"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"signed"}),", or the in-session CLI's own credential"]}),(0,r.jsx)(s.td,{children:"Close the session"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["For request fields, error codes, what each polling state means and restart behavior, see ",(0,r.jsx)(s.a,{href:"/en/api-task-trigger.html",children:"Triggering Tasks via API"}),"."]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["en%2Fapi-core-only.md"]={toc:[{id:"at-a-glance",text:"At a glance",depth:2},{id:"1-how-it-differs-from-normal-botmux",text:"1. How it differs from normal botmux",depth:2},{id:"2-startup",text:"2. Startup",depth:2},{id:"when-is-it-up",text:'When is it "up"?',depth:3},{id:"3-running-tasks-trigger-poll-interrupt",text:"3. Running tasks: trigger, poll, interrupt",depth:2},{id:"trigger-and-poll",text:"Trigger and poll",depth:3},{id:"stop-just-this-turn-keep-the-session",text:"Stop just this turn (keep the session)",depth:3},{id:"reading-session-host-facts",text:"Reading session-host facts",depth:3},{id:"4-web-terminal",text:"4. Web terminal",depth:2},{id:"read-only-already-in-the-poll-result",text:"Read-only: already in the poll result",depth:3},{id:"interactive-call-write-link-signed",text:"Interactive: call `write-link` (signed)",depth:3},{id:"5-which-routes-need-signing",text:"5. Which routes need signing",depth:2},{id:"6-how-to-sign-the-usual-mistake-is-the-bind",text:"6. How to sign (the usual mistake is the bind)",depth:2},{id:"7-security-boundary",text:"7. Security boundary",depth:2},{id:"appendix-route-cheat-sheet",text:"Appendix: route cheat-sheet",depth:2}],title:"Core-only (apiOnly) API Control",headingTitle:"Core-only (apiOnly) API Control",frontmatter:{}},n.d(s,{},{default:o})}}]);