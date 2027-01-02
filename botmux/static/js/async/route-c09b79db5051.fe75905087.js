"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["9f"],{mf(e,s,t){t.N(s);var n=t.r("A"),i=t.r("R");function d(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"prerequisites",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#prerequisites",children:"#"}),"Prerequisites"]}),`
`,(0,n.jsx)(s.p,{children:"Before installing botmux, take a minute to check the items below. Most \"installed but won't connect\" or \"sessions won't start\" problems come from something missing here: the CLI isn't logged in, tmux isn't installed, or a command isn't on PATH."}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Read this if"}),": you'll run the botmux daemon (the background process) on your own machine (dev machine / devbox / server)."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Skip this if"}),": you only @ a bot in a group someone else already set up. You don't need to install anything locally."]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"checklist",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#checklist",children:"#"}),"Checklist"]}),`



































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"What you need"}),(0,n.jsx)(s.th,{children:"Required?"}),(0,n.jsx)(s.th,{children:"How to check"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Linux or macOS (x64 / arm64)"}),(0,n.jsx)(s.td,{children:"Yes"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"uname -sm"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"At least one AI coding CLI, installed and logged in"}),(0,n.jsx)(s.td,{children:"Yes"}),(0,n.jsxs)(s.td,{children:["Run it in a terminal (e.g. ",(0,n.jsx)(s.code,{children:"claude"}),") and confirm you can chat"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"tmux"}),(0,n.jsx)(s.td,{children:"Yes, by default"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"tmux -V"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"A Feishu / Lark account"}),(0,n.jsx)(s.td,{children:"Yes"}),(0,n.jsx)(s.td,{children:"Used to scan the QR code that creates your bot"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Node ≥ 22"}),(0,n.jsx)(s.td,{children:"Only for npm installs"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"node -v"})})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"operating-system",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#operating-system",children:"#"}),"Operating system"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Linux and macOS"})," are supported, on both x64 and arm64. On musl systems such as Alpine, the installer picks the musl build automatically."]}),`
`,(0,n.jsxs)(s.li,{children:["On a Mac you can also use the ",(0,n.jsx)(s.a,{href:"/en/desktop.html",children:"macOS desktop app"}),". It bundles its own runtime and starts with a double-click."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Windows"}),": the daemon only runs on Unix-like systems. Install it inside ",(0,n.jsx)(s.strong,{children:"WSL2"}),"."]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"botmux-itself-no-node-needed",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#botmux-itself-no-node-needed",children:"#"}),"botmux itself: no Node needed"]}),`
`,(0,n.jsxs)(s.p,{children:["The default ",(0,n.jsx)(s.a,{href:"/en/quickstart.html",children:"curl install"})," gives you a self-contained single-file program with its runtime bundled in. Installing and running it don't need Node."]}),`
`,(0,n.jsx)(s.p,{children:"You only need Node (≥ 22) in two cases:"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["You install with ",(0,n.jsx)(s.code,{children:"npm i -g botmux"}),". That's npm's own requirement; once running, it behaves exactly like the curl install."]}),`
`,(0,n.jsxs)(s.li,{children:["You develop plugins. Commands like ",(0,n.jsx)(s.code,{children:"botmux plugin init"})," call npm."]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"ai-coding-cli-at-least-one-working-on-its-own-first",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ai-coding-cli-at-least-one-working-on-its-own-first",children:"#"}),"AI coding CLI: at least one, working on its own first"]}),`
`,(0,n.jsxs)(s.p,{children:["botmux is just a bridge between Feishu and the CLI. ",(0,n.jsx)(s.strong,{children:"It doesn't log in to the CLI for you."})," So:"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["Install the CLI you want, such as ",(0,n.jsx)(s.code,{children:"claude"})," (Claude Code), ",(0,n.jsx)(s.code,{children:"codex"}),", ",(0,n.jsx)(s.code,{children:"cursor-agent"})," (Cursor), ",(0,n.jsx)(s.code,{children:"opencode"}),", ",(0,n.jsx)(s.code,{children:"traex"})," (TRAE CLI 2.0), ",(0,n.jsx)(s.code,{children:"agy"})," (Antigravity), ",(0,n.jsx)(s.code,{children:"hermes"}),", and so on. The full list is in ",(0,n.jsx)(s.a,{href:"/en/adapters.html",children:"CLI Adapters"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:["Make sure its command is on ",(0,n.jsx)(s.code,{children:"PATH"})," (typing its name in a terminal finds it)."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Run it once by hand in a terminal and confirm it can chat"}),", then connect it to botmux."]}),`
`]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsxs)(s.p,{children:['Note: "botmux needs no Node" is about botmux itself. Many CLIs (like ',(0,n.jsx)(s.code,{children:"claude"})," and ",(0,n.jsx)(s.code,{children:"codex"}),") are npm packages and still need Node to install. Follow each CLI's own install guide."]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"tmux-the-default-session-backend",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tmux-the-default-session-backend",children:"#"}),"tmux: the default session backend"]}),`
`,(0,n.jsxs)(s.p,{children:['A "session backend" is how botmux hosts the CLI process. The default is tmux. Its benefit is that CLI sessions stay alive and botmux can reattach to them after a daemon restart (see ',(0,n.jsx)(s.a,{href:"/en/tmux.html",children:"tmux Session Persistence"}),")."]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Automatic install"}),": when you run ",(0,n.jsx)(s.code,{children:"botmux start"})," / ",(0,n.jsx)(s.code,{children:"botmux restart"})," and tmux is missing, botmux first tries to install it for you (trying brew, conda, then the system package manager; it only asks for a sudo password when there's an interactive terminal). If that fails, it prints a manual install command."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"If it can't be installed"}),": when tmux is truly missing and your bots use the tmux backend, ",(0,n.jsx)(s.code,{children:"botmux start"})," refuses to start and tells you to install it. When tmux is installed but doesn't work, the session is blocked and a card in Feishu tells you why. ",(0,n.jsx)(s.strong,{children:"botmux never silently switches to another backend."})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Version"}),": the tmux 3.x shipped with common distros is fine."]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["Don't want tmux? Pick another backend explicitly: globally with the ",(0,n.jsx)(s.code,{children:"BACKEND_TYPE"})," environment variable, or per bot with ",(0,n.jsx)(s.code,{children:"backendType"})," in bots.json:"]}),`





























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"Backend"}),(0,n.jsx)(s.th,{children:"Notes"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"pty"})}),(0,n.jsx)(s.td,{children:"No extra software, but sessions don't survive a daemon restart"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"herdr"})}),(0,n.jsx)(s.td,{children:"Needs herdr; botmux can install it for you"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"zellij"})}),(0,n.jsx)(s.td,{children:"You install zellij yourself"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"zmx"})}),(0,n.jsxs)(s.td,{children:["You install zmx (≥ 0.7.0) yourself, see ",(0,n.jsx)(s.a,{href:"/en/zmx.html",children:"ZMX Session Backend"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"hc"})}),(0,n.jsxs)(s.td,{children:["On Linux and macOS, you provide herdr-core (≥ 0.1.19) yourself, botmux does not install it, see ",(0,n.jsx)(s.a,{href:"/en/hc.html",children:"hc Session Backend"})]})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"where-to-deploy",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#where-to-deploy",children:"#"}),"Where to deploy"]}),`
`,(0,n.jsxs)(s.p,{children:["We recommend an ",(0,n.jsx)(s.strong,{children:"always-on dev machine / devbox"})," rather than a laptop. The daemon stays online, sessions stay alive, and you can control things from your phone anytime. After installing, run ",(0,n.jsx)(s.code,{children:"botmux autostart enable"})," so botmux comes back up on its own after the machine reboots."]}),`
`,(0,n.jsxs)(s.h2,{id:"common-problems",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#common-problems",children:"#"}),"Common problems"]}),`





























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"Symptom"}),(0,n.jsx)(s.th,{children:"Cause and fix"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"botmux: command not found"})," right after installing"]}),(0,n.jsxs)(s.td,{children:["The installer already added ",(0,n.jsx)(s.code,{children:"~/.botmux/bin"})," to your shell startup file, but you need to ",(0,n.jsx)(s.strong,{children:"open a new terminal"})," for it to take effect. Still missing? See ",(0,n.jsx)(s.a,{href:"/en/pitfalls.html",children:"Common Pitfalls"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:["npm install fails and ",(0,n.jsx)(s.code,{children:"node -v"})," is below 22"]}),(0,n.jsx)(s.td,{children:"Upgrade to Node 22+ with nvm / fnm, or switch to the curl install and skip Node entirely"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Sessions won't start, or the first message gets no reply"}),(0,n.jsxs)(s.td,{children:["Usually the CLI isn't on PATH or isn't logged in. Get the CLI working by hand first, then see the ",(0,n.jsx)(s.a,{href:"/en/faq.html",children:"FAQ"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"The CLI works in your terminal but botmux can't find it"}),(0,n.jsxs)(s.td,{children:["botmux looks the command up through your login shell, but a CLI installed somewhere unusual can still be missed. Set ",(0,n.jsx)(s.code,{children:"cliPathOverride"})," in bots.json to the CLI's absolute path, see ",(0,n.jsx)(s.a,{href:"/en/adapters.html",children:"CLI Adapters"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"botmux start"})," says tmux is missing"]}),(0,n.jsx)(s.td,{children:"Install tmux with the suggested command, or switch to another backend from the table above"})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Next"}),": once everything is ready, go to the ",(0,n.jsx)(s.a,{href:"/en/quickstart.html",children:"Quickstart"}),"."]})]})}function r(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(d,{...e})}):d(e)}r.__RSPRESS_PAGE_META={},r.__RSPRESS_PAGE_META["en%2Fprerequisites.md"]={toc:[{id:"checklist",text:"Checklist",depth:2},{id:"operating-system",text:"Operating system",depth:2},{id:"botmux-itself-no-node-needed",text:"botmux itself: no Node needed",depth:2},{id:"ai-coding-cli-at-least-one-working-on-its-own-first",text:"AI coding CLI: at least one, working on its own first",depth:2},{id:"tmux-the-default-session-backend",text:"tmux: the default session backend",depth:2},{id:"where-to-deploy",text:"Where to deploy",depth:2},{id:"common-problems",text:"Common problems",depth:2}],title:"Prerequisites",headingTitle:"Prerequisites",frontmatter:{}},t.d(s,{},{default:r})}}]);