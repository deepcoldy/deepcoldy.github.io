"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["us"],{q6(e,s,t){t.N(s);var r=t.r("A"),n=t.r("R");function d(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"architecture-overview",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#architecture-overview",children:"#"}),"Architecture overview"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.video,{src:"../img/video-v9-architecture-en.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,r.jsxs)(s.p,{children:["What botmux does fits in one sentence: ",(0,r.jsx)(s.strong,{children:"it turns Lark messages into input for an AI coding CLI, and turns the CLI's output back into Lark cards."})," This page covers which processes make up botmux, how a message flows through them, and what happens on restart. You don't need any of this for day-to-day use; come back when you're troubleshooting or contributing."]}),`
`,(0,r.jsxs)(s.h2,{id:"the-big-picture",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#the-big-picture",children:"#"}),"The big picture"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/img/arch-overview-en.png",alt:"botmux processes: the supervisor starts a daemon per bot, the Dashboard and plugin services; each daemon runs a worker per topic, which reaches the CLI through a session backend such as tmux"})}),`
`,(0,r.jsxs)(s.h2,{id:"cli-bridge-design",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cli-bridge-design",children:"#"}),"Design choice: bridge the complete CLI"]}),`
`,(0,r.jsxs)(s.p,{children:["botmux ",(0,r.jsx)(s.strong,{children:"does not reimplement"})," agent capabilities. Memory, context management, tool calls, permissions, plan mode, ",(0,r.jsx)(s.code,{children:"/"})," commands, and MCP stay with the CLI itself. Most native CLI capabilities need no duplicate implementation, and CLI upgrades usually benefit botmux directly; when interfaces, parameters, output formats, or resume semantics change, the matching adapter may still need an update."]}),`
`,(0,r.jsx)(s.p,{children:"Users keep writing in plain language. The daemon wraps the message and system instructions separately in a structured format (XML tags) before handing them to the CLI, so users never need to write any special format themselves."}),`
`,(0,r.jsxs)(s.p,{children:["The table below compares only ",(0,r.jsx)(s.strong,{children:"verifiable integration boundaries"})," with an Agent-SDK-based approach; it does not claim what other approaches necessarily lack:"]}),`








































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Integration boundary"}),(0,r.jsx)(s.th,{children:"botmux"}),(0,r.jsx)(s.th,{children:"Agent-SDK-based approach"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"What gets bridged"}),(0,r.jsxs)(s.td,{children:["The full CLI process, including its built-in hooks / memory / plan mode / MCP / ",(0,r.jsx)(s.code,{children:"/"})," commands"]}),(0,r.jsx)(s.td,{children:"Whatever the SDK exposes"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"CLI upgrades"}),(0,r.jsx)(s.td,{children:"Most capabilities benefit directly; the adapter catches up when interfaces / resume change"}),(0,r.jsx)(s.td,{children:"Depends on the SDK version and integration"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Memory / context"}),(0,r.jsx)(s.td,{children:"Reuses the CLI's built-in implementation"}),(0,r.jsx)(s.td,{children:"Depends on the SDK or a custom build"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Multiple CLIs / agents"}),(0,r.jsx)(s.td,{children:"30+ adapters, selected in configuration"}),(0,r.jsx)(s.td,{children:"Depends on SDK coverage"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Multiple bots"}),(0,r.jsx)(s.td,{children:"Several bots in one group, dispatched by @"}),(0,r.jsx)(s.td,{children:"Depends on the implementation"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Direct terminal access"}),(0,r.jsxs)(s.td,{children:["With the tmux backend, ",(0,r.jsx)(s.code,{children:"tmux attach"})," reaches the real CLI process"]}),(0,r.jsx)(s.td,{children:"Depends on the implementation"})]})]})]}),`
`,(0,r.jsxs)(s.h2,{id:"what-each-process-does",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#what-each-process-does",children:"#"}),"What each process does"]}),`



































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Process"}),(0,r.jsx)(s.th,{children:"How many"}),(0,r.jsx)(s.th,{children:"What it does"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"supervisor"}),(0,r.jsx)(s.td,{children:"1 per machine"}),(0,r.jsxs)(s.td,{children:["This is what ",(0,r.jsx)(s.code,{children:"botmux start"})," launches. It starts each bot's daemon, the Dashboard and plugin services, and restarts any of them that crash"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"daemon"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"1 per bot"})}),(0,r.jsx)(s.td,{children:"Holds the Lark long connection, decides whether a message should be handled and which session it belongs to, handles slash commands, and creates, restores and closes sessions"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"worker"}),(0,r.jsx)(s.td,{children:"1 per active topic"}),(0,r.jsxs)(s.td,{children:["Launches the CLI through an adapter, types Lark messages into it, and turns terminal output into streaming cards; also serves the session's ",(0,r.jsx)(s.a,{href:"/en/web-terminal.html",children:"web terminal"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"CLI process"}),(0,r.jsx)(s.td,{children:"1 per topic"}),(0,r.jsx)(s.td,{children:"The AI coding CLI doing the actual work, running inside tmux or another backend, exactly as if you used it in your own terminal"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"dashboard"}),(0,r.jsx)(s.td,{children:"1 per machine"}),(0,r.jsxs)(s.td,{children:["The ",(0,r.jsx)(s.a,{href:"/en/dashboard.html",children:"admin dashboard"}),", port 7891 by default"]})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"Key points:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"One daemon per bot, fully isolated."})," A problem in one bot won't take the others down. See ",(0,r.jsx)(s.a,{href:"/en/multi-bot.html",children:"Multi-bot"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:'A "session backend" sits between the worker and the CLI.'})," The default is tmux: the CLI lives inside tmux, so restarting the worker or daemon doesn't interrupt it."]}),`
`,(0,r.jsxs)(s.li,{children:["Want to drive a CLI over HTTP without Lark at all? Use the single-process ",(0,r.jsx)(s.a,{href:"/en/api-core-only.html",children:"Core-only mode"}),". It skips the supervisor and doesn't need ",(0,r.jsx)(s.code,{children:"bots.json"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"how-a-message-flows",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-a-message-flows",children:"#"}),"How a message flows"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/img/arch-message-flow-en.png",alt:"How a message flows: Lark push, daemon filtering, command classification, find or create the session, output to cards"})}),`
`,(0,r.jsx)(s.p,{children:'Take "@ the bot in a topic and say something" as an example:'}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Lark pushes the message to the daemon."})," The daemon first decides whether to handle it: was the bot @-mentioned, is this a topic it owns, does the sender have permission."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Slash commands are recognized."})," Messages starting with ",(0,r.jsx)(s.code,{children:"/"})," are classified against the command table (e.g. ",(0,r.jsx)(s.code,{children:"/close"}),", ",(0,r.jsx)(s.code,{children:"/restart"}),") and either handled by the daemon or passed to the CLI. Full list in ",(0,r.jsx)(s.a,{href:"/en/slash-commands.html",children:"Slash commands"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"The session is found or created."})," A new topic starts a new worker and CLI; an existing session is reused and the message is typed into the running CLI."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Output becomes cards."})," The worker keeps reading the CLI's output, converts it to Markdown, updates the streaming card in Lark in real time, and posts the final reply when the turn ends."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"The CLI can also send messages on its own."})," botmux injects a set of built-in Skills into the CLI (such as ",(0,r.jsx)(s.code,{children:"botmux-send"}),", ",(0,r.jsx)(s.code,{children:"botmux-schedule"}),", ",(0,r.jsx)(s.code,{children:"botmux-history"}),"), which it uses to post to the topic, create scheduled tasks, read chat history and more. See ",(0,r.jsx)(s.a,{href:"/en/skill-cli.html",children:"Skills and CLI commands"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"what-happens-on-restart",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#what-happens-on-restart",children:"#"}),"What happens on restart"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/img/arch-restart-en.png",alt:"What survives a restart per session backend: tmux and other persistent backends keep the CLI, pty restarts it"})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"botmux restart"})," restarts the daemon and workers. Whether the CLI restarts too depends on the session backend:"]}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Backend"}),(0,r.jsx)(s.th,{children:"How to enable"}),(0,r.jsx)(s.th,{children:"After a daemon restart"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"tmux"})," (default)"]}),(0,r.jsx)(s.td,{children:"Nothing to configure"}),(0,r.jsx)(s.td,{children:"The CLI keeps running; the next message reattaches automatically and context is kept"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"zmx / zellij / herdr / hc"}),(0,r.jsxs)(s.td,{children:["Set explicitly via ",(0,r.jsx)(s.code,{children:"backendType"})," or ",(0,r.jsx)(s.code,{children:"BACKEND_TYPE"})]}),(0,r.jsx)(s.td,{children:"Also persistent; requires the matching tool"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"pty"}),(0,r.jsxs)(s.td,{children:["Set explicitly via ",(0,r.jsx)(s.code,{children:"BACKEND_TYPE=pty"})," or ",(0,r.jsx)(s.code,{children:'backendType: "pty"'})]}),(0,r.jsx)(s.td,{children:"The CLI exits with the worker and is relaunched after restart"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["If tmux isn't available, botmux ",(0,r.jsx)(s.strong,{children:"does not silently fall back to pty"}),". It blocks new sessions and shows a card asking you to install tmux. Details in ",(0,r.jsx)(s.a,{href:"/en/tmux.html",children:"Persistent tmux sessions"})," and ",(0,r.jsx)(s.a,{href:"/en/zmx.html",children:"ZMX backend"}),"."]}),`
`,(0,r.jsx)(s.p,{children:"On startup the daemon automatically restores previously active sessions, so you can keep chatting in your Lark topics after a restart."}),`
`,(0,r.jsxs)(s.h2,{id:"where-files-live",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#where-files-live",children:"#"}),"Where files live"]}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Path"}),(0,r.jsx)(s.th,{children:"Contents"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"~/.botmux/bots.json"})}),(0,r.jsxs)(s.td,{children:["Bot configuration, see ",(0,r.jsx)(s.a,{href:"/en/bots-json.html",children:"bots.json"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"~/.botmux/.env"})}),(0,r.jsxs)(s.td,{children:["Global environment variables, see ",(0,r.jsx)(s.a,{href:"/en/env.html",children:"Environment variables"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"~/.botmux/data/"})}),(0,r.jsxs)(s.td,{children:["Session data, one SQLite database per bot (",(0,r.jsx)(s.code,{children:"session-stores/<appId>/sessions.db"}),")"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"~/.botmux/logs/"})}),(0,r.jsxs)(s.td,{children:["Logs: ",(0,r.jsx)(s.code,{children:"daemon-<index>-out.log"})," / ",(0,r.jsx)(s.code,{children:"-err.log"}),", ",(0,r.jsx)(s.code,{children:"dashboard-out.log"})," and so on; or just run ",(0,r.jsx)(s.code,{children:"botmux logs"})]})]})]})]}),`
`,(0,r.jsxs)(s.h2,{id:"source-map-for-contributors",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#source-map-for-contributors",children:"#"}),"Source map (for contributors)"]}),`
`,(0,r.jsx)(s.p,{children:"If you want to change the code, start here:"}),`

























































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Location"}),(0,r.jsx)(s.th,{children:"Responsibility"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"src/cli.ts"}),", ",(0,r.jsx)(s.code,{children:"src/cli/"})]}),(0,r.jsxs)(s.td,{children:["The ",(0,r.jsx)(s.code,{children:"botmux"})," command-line entry and its subcommands"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"src/index-supervisor.ts"}),", ",(0,r.jsx)(s.code,{children:"src/core/fleet-supervisor.ts"})]}),(0,r.jsx)(s.td,{children:"Supervisor: starts and watches daemons, the dashboard and plugin services"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"src/daemon.ts"})}),(0,r.jsx)(s.td,{children:"Daemon orchestration layer that wires the modules together"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"src/worker.ts"})}),(0,r.jsx)(s.td,{children:"Worker process: manages the CLI, renders cards, serves the web terminal"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"src/bot-registry.ts"}),", ",(0,r.jsx)(s.code,{children:"src/config.ts"})]}),(0,r.jsxs)(s.td,{children:["Loading ",(0,r.jsx)(s.code,{children:"bots.json"})," and global config"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"src/adapters/cli/"})}),(0,r.jsx)(s.td,{children:"CLI adapters, one file per CLI (launch args, input method, Skill directory, etc.)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"src/adapters/backend/"})}),(0,r.jsx)(s.td,{children:"Session backends: tmux, pty, zmx, hc, zellij, herdr and more"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"src/core/"})}),(0,r.jsxs)(s.td,{children:["Session management, command table and routing (",(0,r.jsx)(s.code,{children:"command-schema.ts"})," / ",(0,r.jsx)(s.code,{children:"command-router.ts"}),"), worker pool, scheduler, etc."]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"src/im/lark/"})}),(0,r.jsx)(s.td,{children:"Lark: event dispatch, card building and callbacks, API calls, message parsing"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"src/skills/"})}),(0,r.jsx)(s.td,{children:"Built-in Skills injected into the CLI"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"src/dashboard/"})}),(0,r.jsx)(s.td,{children:"Admin dashboard"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"src/utils/"})}),(0,r.jsx)(s.td,{children:"Idle detection, terminal screenshot rendering, logging and other utilities"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["For the full steps to add a new CLI, see ",(0,r.jsx)(s.code,{children:"src/adapters/cli/CLAUDE.md"})," in the repository."]})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["en%2Farchitecture.md"]={toc:[{id:"the-big-picture",text:"The big picture",depth:2},{id:"cli-bridge-design",text:"Design choice: bridge the complete CLI",depth:2},{id:"what-each-process-does",text:"What each process does",depth:2},{id:"how-a-message-flows",text:"How a message flows",depth:2},{id:"what-happens-on-restart",text:"What happens on restart",depth:2},{id:"where-files-live",text:"Where files live",depth:2},{id:"source-map-for-contributors",text:"Source map (for contributors)",depth:2}],title:"Architecture overview",headingTitle:"Architecture overview",frontmatter:{}},t.d(s,{},{default:i})}}]);