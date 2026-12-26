"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["t"],{KG(e,s,n){n.N(s);var r=n.r("A"),i=n.r("R");function t(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",hr:"hr",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"file--network-sandbox",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#file--network-sandbox",children:"#"}),"File & Network Sandbox"]}),`
`,(0,r.jsxs)(s.p,{children:["The sandbox limits what the CLI behind a bot can touch on your host: it keeps secrets out of reach and stops the CLI from wrecking your environment. It is configured per bot and ",(0,r.jsx)(s.strong,{children:"works on both Linux and macOS"}),"."]}),`
`,(0,r.jsxs)(s.h2,{id:"pick-a-mode",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pick-a-mode",children:"#"}),"Pick a mode"]}),`
`,(0,r.jsx)(s.p,{children:"The file sandbox is one switch with three positions:"}),`

































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Mode (config value)"}),(0,r.jsx)(s.th,{children:"In one line"}),(0,r.jsx)(s.th,{children:"What it can read"}),(0,r.jsx)(s.th,{children:"Where writes go"}),(0,r.jsx)(s.th,{children:"Who it suits"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Off (",(0,r.jsx)(s.code,{children:"off"}),", the default)"]}),(0,r.jsx)(s.td,{children:"No isolation"}),(0,r.jsx)(s.td,{children:"Every host file"}),(0,r.jsx)(s.td,{children:"Straight to the host"}),(0,r.jsx)(s.td,{children:"Only you, in a fully trusted environment"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Allowlist isolation (",(0,r.jsx)(s.code,{children:"oncall"}),")"]}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"Keep secrets in"})}),(0,r.jsx)(s.td,{children:"Only allowlisted paths; everything else does not exist inside the sandbox"}),(0,r.jsx)(s.td,{children:"Writable allowlisted paths, written straight to the host"}),(0,r.jsx)(s.td,{children:"Sharing the bot with group members or outside collaborators"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["scratch (",(0,r.jsx)(s.code,{children:"scratch"}),")"]}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"Keep the machine clean"})}),(0,r.jsx)(s.td,{children:"The whole real filesystem (only botmux's own credentials are hidden)"}),(0,r.jsx)(s.td,{children:"A throwaway copy, discarded when the session ends; the host is untouched"}),(0,r.jsx)(s.td,{children:"Your own risky commands, experimental refactors, building untrusted code"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"How to choose:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Other people will use this bot"})," (group members, Oncall, several authorized users) → choose ",(0,r.jsx)(s.strong,{children:"Allowlist isolation"}),". Private keys, tokens, other repositories and other bots' data are invisible by default."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Only you use it, but you worry a command will mess up the machine"})," → choose ",(0,r.jsx)(s.strong,{children:"scratch"}),". No allowlist to configure, every tool just works, and anything that breaks is simply thrown away."]}),`
`,(0,r.jsxs)(s.li,{children:["⚠️ ",(0,r.jsx)(s.strong,{children:"scratch isolates writes, not credentials"}),": the agent can still read the secrets on this machine, including other people's tokens and login state (such as ",(0,r.jsx)(s.code,{children:"user-token-*"})," and ",(0,r.jsx)(s.code,{children:"lark-cli-home/"})," under ",(0,r.jsx)(s.code,{children:"~/.botmux/data/"}),"). Do not use scratch for a bot several people share."]}),`
`]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["The sandbox governs which files the CLI can access, not who can talk to the bot. Who can talk is decided by ",(0,r.jsx)(s.a,{href:"/en/oncall.html",children:"On-Call Mode"})," and ",(0,r.jsx)(s.a,{href:"/en/permissions.html",children:"Permissions"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"turning-it-on",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#turning-it-on",children:"#"}),"Turning it on"]}),`
`,(0,r.jsxs)(s.h3,{id:"in-the-dashboard-recommended",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#in-the-dashboard-recommended",children:"#"}),"In the Dashboard (recommended)"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["Open the Dashboard → ",(0,r.jsx)(s.strong,{children:"Bot Config"})," → select the bot."]}),`
`,(0,r.jsxs)(s.li,{children:["Under ",(0,r.jsx)(s.strong,{children:"File sandbox"}),", pick ",(0,r.jsx)(s.strong,{children:"Off / Allowlist isolation / scratch (throwaway)"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["When switching to Allowlist isolation or scratch, a confirmation dialog explains what the mode does; click ",(0,r.jsx)(s.strong,{children:"Switch"}),". Switching back to Off has no dialog."]}),`
`,(0,r.jsx)(s.li,{children:"For scratch you can also pick the storage: in-memory or disk."}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"The Dashboard also checks a few things for you:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["When the bot is used by more than its owner (Oncall, whole-group access, several ",(0,r.jsx)(s.code,{children:"allowedUsers"}),", or per-sender auth) but allowlist isolation is off, it suggests turning it on and says whether the current CLI is verified to work."]}),`
`,(0,r.jsx)(s.li,{children:"When you pick scratch, it warns up front if this machine cannot run scratch or can only use disk storage, and lists the missing dependencies and how to install them."}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"in-botsjson",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#in-botsjson",children:"#"}),"In ",(0,r.jsx)(s.code,{children:"bots.json"})]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  {"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "public-oncall"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "cliId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "codex"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sandbox"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oncall"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sandboxPaths"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"deny"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"~/.kube"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"] }"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  {"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "my-scratch"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "cliId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "claude-code"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sandbox"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "scratch"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "scratchStorage"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "tmpfs"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Leaving out ",(0,r.jsx)(s.code,{children:"sandbox"}),", or setting it to ",(0,r.jsx)(s.code,{children:"false"}),", means off; ",(0,r.jsx)(s.code,{children:"true"})," is the same as ",(0,r.jsx)(s.code,{children:'"oncall"'}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["The legacy field ",(0,r.jsx)(s.code,{children:"readIsolation: true"})," is treated as allowlist isolation and migrated automatically at daemon startup."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"when-changes-take-effect",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#when-changes-take-effect",children:"#"}),"When changes take effect"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"New sessions only."})," A session records its sandbox mode the first time it starts and keeps using that record. Running sessions keep the mode they started with, even across ",(0,r.jsx)(s.code,{children:"/restart"})," or a daemon restart. To use the new mode right away, start a new topic."]}),`
`,(0,r.jsx)(s.p,{children:"To check whether a session is sandboxed:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:'The session card in Lark shows a small line "🛡️ Sandbox: Allowlist isolation" or "🛡️ Sandbox: scratch (throwaway)". No line means no sandbox.'}),`
`,(0,r.jsx)(s.li,{children:'In the Dashboard session list and kanban, a session whose recorded sandbox mode differs from the bot\'s current config is tagged "Sandbox ≠ config". Hover to see both values (for example "session uses Off, config is now Allowlist isolation").'}),`
`]}),`
`,(0,r.jsx)(s.p,{children:'"Sandbox ≠ config" is not an error. It means you changed this bot\'s sandbox mode after the session started, and the session still runs with the old mode.'}),`

















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"You want"}),(0,r.jsx)(s.th,{children:"Do this"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"This session to use the new mode"}),(0,r.jsxs)(s.td,{children:["Start a new topic. ",(0,r.jsx)(s.code,{children:"/restart"})," does not switch the mode, and the tag stays"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"To keep the old mode"}),(0,r.jsx)(s.td,{children:"Nothing. The session keeps working as before"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"Sessions that have not started yet (for example, still picking a repo) don't show this tag."}),`
`,(0,r.jsxs)(s.h3,{id:"forcing-it-on-machine-wide",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#forcing-it-on-machine-wide",children:"#"}),"Forcing it on machine-wide"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"BOTMUX_SANDBOX"})," is handy for testing or blanket hardening and applies to every bot on the machine:"]}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Value"}),(0,r.jsx)(s.th,{children:"Effect"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"1"})," or ",(0,r.jsx)(s.code,{children:"oncall"})]}),(0,r.jsx)(s.td,{children:"Every bot is forced into allowlist isolation"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"scratch"})}),(0,r.jsx)(s.td,{children:"Every bot is forced into scratch"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Unset, empty, ",(0,r.jsx)(s.code,{children:"0"}),", ",(0,r.jsx)(s.code,{children:"false"})]}),(0,r.jsxs)(s.td,{children:["No force; each bot follows its own ",(0,r.jsx)(s.code,{children:"sandbox"})," setting"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Anything else"}),(0,r.jsx)(s.td,{children:"Rejected at startup"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["The variable ",(0,r.jsx)(s.strong,{children:"can only force the sandbox on, never off"}),": setting it to ",(0,r.jsx)(s.code,{children:"0"})," does not turn off a sandbox the bot enables itself."]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"allowlist-isolation-oncall",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#allowlist-isolation-oncall",children:"#"}),"Allowlist isolation (",(0,r.jsx)(s.code,{children:"oncall"}),")"]}),`
`,(0,r.jsxs)(s.p,{children:["The CLI is confined to a per-session file allowlist that governs both reads and writes. However group members try to steer the model, it cannot reach your private keys, other repositories, or Lark app secrets. It is often paired with ",(0,r.jsx)(s.a,{href:"/en/oncall.html",children:"On-Call Mode"}),"."]}),`
`,(0,r.jsxs)(s.h3,{id:"what-the-sandbox-can-see",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#what-the-sandbox-can-see",children:"#"}),"What the sandbox can see"]}),`









































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Path"}),(0,r.jsx)(s.th,{children:"Inside the sandbox"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Working directory (",(0,r.jsx)(s.code,{children:"workingDir"}),")"]}),(0,r.jsx)(s.td,{children:"Read-write; changes land on the host directly"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"System tools, shared libraries, the CLI itself"}),(0,r.jsx)(s.td,{children:"Read-only"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"/tmp"}),", ",(0,r.jsx)(s.code,{children:"/run"}),", ",(0,r.jsx)(s.code,{children:"/var/tmp"}),", ",(0,r.jsx)(s.code,{children:"/dev/shm"})]}),(0,r.jsx)(s.td,{children:"Session-private empty directories, separate from the host"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"~/.ssh"}),", ",(0,r.jsx)(s.code,{children:"~/.aws"}),", shared ",(0,r.jsx)(s.code,{children:"~/.lark-cli"})]}),(0,r.jsx)(s.td,{children:"Hidden"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"~/.botmux"})," (botmux data directory)"]}),(0,r.jsxs)(s.td,{children:["Only what this session needs (the bot's own ",(0,r.jsx)(s.code,{children:"bots/<appId>/"}),", the ",(0,r.jsx)(s.code,{children:"botmux"})," command and plugins, this session's records); ",(0,r.jsx)(s.code,{children:"bots.json"}),", the Dashboard secret and other bots' directories can be neither read nor written"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"botmux install directory"}),(0,r.jsxs)(s.td,{children:["Read-only, so the ",(0,r.jsx)(s.code,{children:"botmux"})," command runs; if it is a git checkout, files git does not track (",(0,r.jsx)(s.code,{children:".env"}),", login state, ",(0,r.jsx)(s.code,{children:"data/"}),", …) and ",(0,r.jsx)(s.code,{children:".git"})," are hidden"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Rest of your home directory"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"Not mounted as a whole"}),", unless it is inside the working directory"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Network"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"Not restricted"})," by default, same as the host; see ",(0,r.jsx)(s.a,{href:"#network-sandbox",children:"Network sandbox"})]})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"Things to watch:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Point the working directory at a specific project"})," (e.g. ",(0,r.jsx)(s.code,{children:"~/proj"}),"). ",(0,r.jsx)(s.code,{children:"workingDir"})," defaults to ",(0,r.jsx)(s.code,{children:"~"}),", which puts every unhidden file in your home directory on the allowlist, writable."]}),`
`,(0,r.jsxs)(s.li,{children:["The working directory cannot be inside the botmux data directory (except the bot's own ",(0,r.jsx)(s.code,{children:"bots/<appId>/"}),"); such a session refuses to start."]}),`
`,(0,r.jsxs)(s.li,{children:["On Linux, the private ",(0,r.jsx)(s.code,{children:"/run"})," also holds a few read-only mounts the session needs: the command relay directory ",(0,r.jsx)(s.code,{children:"/run/sbxbin"}),", the MCP plugin gateway socket directory (when the gateway is on), ",(0,r.jsx)(s.code,{children:"/etc/resolv.conf"})," when it links into ",(0,r.jsx)(s.code,{children:"/run"}),", and CLI / interpreter directories living under ",(0,r.jsx)(s.code,{children:"/run"})," (such as fnm or nvm multishell directories)."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"adding-paths-or-masks-sandboxpaths",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#adding-paths-or-masks-sandboxpaths",children:"#"}),"Adding paths or masks (",(0,r.jsx)(s.code,{children:"sandboxPaths"}),")"]}),`
`,(0,r.jsx)(s.p,{children:"To let the sandbox see more directories, or hide more sensitive paths:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jsonc",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sandbox"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oncall"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sandboxPaths"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Extra read-write directories"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "readWrite"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"~/shared-output"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Extra read-only directories (shared sources, docs, …)"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "readOnly"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"/srv/shared-libs"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "~/docs/runbooks"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Extra sensitive paths to hide"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "deny"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"~/.kube"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/opt/confidential"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"Rules:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Use absolute paths"})," (starting with ",(0,r.jsx)(s.code,{children:"/"})," or ",(0,r.jsx)(s.code,{children:"~/"}),"). A relative path is resolved against the session working directory, where ",(0,r.jsx)(s.code,{children:".."})," may already be your home directory, so none of the three lists accepts one."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:[(0,r.jsx)(s.code,{children:"readWrite"})," cannot contain ",(0,r.jsx)(s.code,{children:"/"}),", your home directory, the botmux data directory, or any parent of them"]}),": that would hand the whole disk or every credential to the sandbox. A specific directory such as ",(0,r.jsx)(s.code,{children:"~/projects/foo"})," is fine."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:["On Linux, ",(0,r.jsx)(s.code,{children:"readOnly"})," cannot contain ",(0,r.jsx)(s.code,{children:"/"})," or ",(0,r.jsx)(s.code,{children:"/run"})]}),": the mount points the sandbox needs could not be created and the session would exit at launch. Use specific directories such as ",(0,r.jsx)(s.code,{children:"/usr"}),", ",(0,r.jsx)(s.code,{children:"/opt/<tool dir>"}),", ",(0,r.jsx)(s.code,{children:"/run/lock"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["The Dashboard rejects these on save and explains why. Older entries hand-written into ",(0,r.jsx)(s.code,{children:"bots.json"})," are downgraded at spawn: home / data directory move from read-write to read-only, ",(0,r.jsx)(s.code,{children:"/"})," and relative paths in ",(0,r.jsx)(s.code,{children:"readWrite"})," are dropped, and on Linux ",(0,r.jsx)(s.code,{children:"/"})," and ",(0,r.jsx)(s.code,{children:"/run"})," in ",(0,r.jsx)(s.code,{children:"readOnly"})," are dropped too."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"readWrite"})," / ",(0,r.jsx)(s.code,{children:"readOnly"})," paths that do not exist yet are skipped at spawn; to allow a file that has not been created, allow its existing parent directory."]}),`
`,(0,r.jsxs)(s.li,{children:["The legacy fields ",(0,r.jsx)(s.code,{children:"sandboxHidePaths"})," and ",(0,r.jsx)(s.code,{children:"sandboxReadonlyPaths"})," are still read and are migrated to ",(0,r.jsx)(s.code,{children:"deny"})," / ",(0,r.jsx)(s.code,{children:"readOnly"})," at daemon startup."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"where-each-cli-keeps-its-data",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#where-each-cli-keeps-its-data",children:"#"}),"Where each CLI keeps its data"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Claude Code (including Seed, built on it) and Codex"}),": config, transcripts and memory live in the bot's own directory ",(0,r.jsx)(s.code,{children:"<BOTMUX_HOME>/bots/<appId>/"})," (",(0,r.jsx)(s.code,{children:".../claude"}),", ",(0,r.jsx)(s.code,{children:".../codex"}),") instead of your global ",(0,r.jsx)(s.code,{children:"~/.claude"})," / ",(0,r.jsx)(s.code,{children:"~/.codex"}),'. The Dashboard shows "Enhanced CLI data isolation".']}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Other CLIs"})," (Cursor, Antigravity, Grok, Kimi, …): keep using their global data directory on the host, mounted into the sandbox as each adapter declares (some writable as a whole directory, some only their credential files)."]}),`
`,(0,r.jsxs)(s.li,{children:["With ",(0,r.jsx)(s.code,{children:"wrapperCli"})," configured, this redirect is skipped and the CLI uses its usual data directory."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"which-clis-are-verified",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#which-clis-are-verified",children:"#"}),"Which CLIs are verified"]}),`
`,(0,r.jsxs)(s.p,{children:["These CLIs were tested under allowlist isolation on Linux (start, first turn, shell tool, working directory read/write, network, ",(0,r.jsx)(s.code,{children:"botmux send"})," and credential isolation, on both tmux and pty backends):"]}),`
`,(0,r.jsx)(s.p,{children:"Claude Code, Codex, Antigravity, OpenCode, Pi, oh-my-pi, Grok, Kimi."}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Codex App"})," does not support allowlist isolation on Linux and refuses to start; use Codex instead."]}),`
`,(0,r.jsx)(s.li,{children:"Other CLIs have not been verified one by one; try one in a test session first."}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"using-it-with-wrappercli",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#using-it-with-wrappercli",children:"#"}),"Using it with ",(0,r.jsx)(s.code,{children:"wrapperCli"})]}),`
`,(0,r.jsxs)(s.p,{children:["A bot with a launch prefix (",(0,r.jsx)(s.code,{children:"wrapperCli"}),") can also be sandboxed (pty / tmux backends). The wrapper itself runs inside the sandbox, under the same allowlist:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"botmux only lets in the wrapper's own executable file and the CLI it calls."}),`
`,(0,r.jsxs)(s.li,{children:["Anything else the wrapper needs (its install tree, interpreter, config) must be added to ",(0,r.jsx)(s.code,{children:"sandboxPaths"}),": ",(0,r.jsx)(s.code,{children:"readOnly"})," for reading, ",(0,r.jsx)(s.code,{children:"readWrite"})," if it writes."]}),`
`,(0,r.jsxs)(s.li,{children:["When a path is missing, the session names it before starting; if the wrapper exits right after launch, the topic also suggests adding the paths to ",(0,r.jsx)(s.code,{children:"sandboxPaths"}),". Under scratch it suggests checking ",(0,r.jsx)(s.code,{children:"scratchDenyPaths"})," instead."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"multiple-accounts--credentials",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#multiple-accounts--credentials",children:"#"}),"Multiple accounts & credentials"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:["Codex isolated login (",(0,r.jsx)(s.code,{children:'codexAuthSync: "isolated"'}),")"]}),": points ",(0,r.jsx)(s.code,{children:"CODEX_HOME"})," at ",(0,r.jsx)(s.code,{children:"<BOTMUX_HOME>/bots/<appId>/codex"})," and never reads or touches the global ",(0,r.jsx)(s.code,{children:"~/.codex"}),". Works with the sandbox off or in allowlist isolation; it ",(0,r.jsxs)(s.strong,{children:["cannot be combined with ",(0,r.jsx)(s.code,{children:"scratch"})," or ",(0,r.jsx)(s.code,{children:"wrapperCli"})]})," (the session refuses to start). When a session is bound to a non-legacy Codex instance, the instance's own auth mode applies."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:["Codex ",(0,r.jsx)(s.code,{children:"config.toml"})]}),": when Codex uses the bot's own directory (allowlist isolation, or ",(0,r.jsx)(s.code,{children:'codexAuthSync: "isolated"'}),"; not under scratch or with ",(0,r.jsx)(s.code,{children:"wrapperCli"}),"), the ",(0,r.jsx)(s.code,{children:"config.toml"})," in it is copied once from the host's ",(0,r.jsx)(s.code,{children:"~/.codex/config.toml"}),' when the first new session starts; later host edits are not synced. The Dashboard (next to "Codex login credentials") shows the path and offers ',(0,r.jsx)(s.strong,{children:"Re-sync from host"})," (the current file is backed up as ",(0,r.jsx)(s.code,{children:"config.toml.bak-<time>"})," first), effective for the next new session."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Codex global instructions"}),": a new isolated home also receives the host’s ",(0,r.jsx)(s.code,{children:"AGENTS.md"})," and ",(0,r.jsx)(s.code,{children:"AGENTS.override.md"}),", when present. The files stay separate so Codex keeps its native override precedence. Existing bots and later cold starts keep their own instructions. To update them, use ",(0,r.jsx)(s.strong,{children:"Re-sync from host"}),": the confirmation lists the instruction files being replaced, and each existing file is backed up as ",(0,r.jsx)(s.code,{children:"<name>.bak-<time>"})," with private permissions. A file missing on the host leaves the bot’s copy unchanged. New sessions read the updated files."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:["Claude per-bot accounts (",(0,r.jsx)(s.code,{children:"credentialsSourceDir"}),")"]}),": a ",(0,r.jsx)(s.code,{children:"claude-code"})," bot takes its OAuth credentials from this directory on every cold start, with allowlist isolation (",(0,r.jsx)(s.code,{children:"oncall"}),") or the sandbox off. An unsandboxed bot therefore switches to its own CLI data directory, without adding file access restrictions. Cannot be combined with ",(0,r.jsx)(s.code,{children:'codexAuthSync: "isolated"'})," or ",(0,r.jsx)(s.code,{children:"scratch"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"lark-cli"}),": the sandbox hides the shared ",(0,r.jsx)(s.code,{children:"~/.lark-cli"}),". To use lark-cli inside the sandbox, the machine must first split lark-cli config per bot; see ",(0,r.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/lark-cli-per-bot.md",rel:"noopener noreferrer",target:"_blank",children:"lark-cli per-bot config"})," (Chinese)."]}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"credentials-source-dir",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#credentials-source-dir",children:"#"}),"Several accounts on one machine: a separate account for a Claude bot"]}),`
`,(0,r.jsxs)(s.p,{children:["By default every sandboxed bot on a machine takes its credentials from the shared login (",(0,r.jsx)(s.code,{children:"~/.claude/.credentials.json"})," or the keychain), so they all run as one Claude account. To give one bot a different account:"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"Prepare an account directory with one sub-directory per CLI, for example:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"~/accounts/acct-b/"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"└── claude/"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"    └── .credentials.json"})})]})})}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["Set ",(0,r.jsx)(s.code,{children:"credentialsSourceDir"})," for the bot: ",(0,r.jsx)(s.code,{children:'"credentialsSourceDir": "~/accounts/acct-b"'})," in ",(0,r.jsx)(s.code,{children:"bots.json"}),", or send ",(0,r.jsx)(s.code,{children:"/botconfig set credentialsSourceDir ~/accounts/acct-b"})," in Lark."]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["It takes effect for new sessions (",(0,r.jsx)(s.code,{children:"/restart"})," an existing one). From then on, every cold start copies the credentials from that directory into the bot's own data directory."]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"Limits:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:["Only ",(0,r.jsx)(s.code,{children:"claude-code"})," is supported for now"]}),", with allowlist isolation (",(0,r.jsx)(s.code,{children:"oncall"}),") or the sandbox off; ",(0,r.jsx)(s.code,{children:"scratch"})," refuses to start. With the sandbox off, the CLI data directory moves to ",(0,r.jsx)(s.code,{children:"<BOTMUX_HOME>/bots/<appId>/claude"}),", without adding file access restrictions. Existing transcripts and memory do not move; global ",(0,r.jsx)(s.code,{children:"settings.json"})," contributes only ",(0,r.jsx)(s.code,{children:"env"}),", while ",(0,r.jsx)(s.code,{children:"CLAUDE.md"}),", skills and plugins are not carried over. If the data directory cannot be redirected (for example with ",(0,r.jsx)(s.code,{children:"wrapperCli"}),"), the session also refuses to start."]}),`
`,(0,r.jsxs)(s.li,{children:["If the source directory is missing, unreadable or holds invalid credentials, the session ",(0,r.jsx)(s.strong,{children:"refuses to start"})," instead of quietly falling back to the shared login."]}),`
`,(0,r.jsxs)(s.li,{children:["Cannot be combined with ",(0,r.jsx)(s.code,{children:'codexAuthSync: "isolated"'}),". For separate Codex accounts use ",(0,r.jsx)(s.code,{children:'codexAuthSync: "isolated"'}),", see the item above."]}),`
`,(0,r.jsxs)(s.li,{children:["botmux only copies on cold start and ",(0,r.jsx)(s.strong,{children:"does not refresh"})," the tokens in the source directory; keeping them valid is up to you (or an external script)."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"/botconfig unset credentialsSourceDir"})," goes back to the shared login."]}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"scratch-throwaway-sandbox",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#scratch-throwaway-sandbox",children:"#"}),"scratch (throwaway sandbox)"]}),`
`,(0,r.jsx)(s.p,{children:"A disposable environment for your own use."}),`
`,(0,r.jsxs)(s.h3,{id:"how-it-works",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-it-works",children:"#"}),"How it works"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Reads: zero setup"}),". The bot sees the full real filesystem; compilers, global npm / pip packages, ",(0,r.jsx)(s.code,{children:"~/.gitconfig"})," and project configs just work."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Writes: all go to a copy"}),". Editing ",(0,r.jsx)(s.code,{children:"/etc"}),", installing global packages, changing your home directory or project files: every write lands in a separate copy-on-write layer that is discarded when the session ends."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Linux"}),": based on overlayfs, with ",(0,r.jsx)(s.strong,{children:"zero writes to the host disk"}),". A root daemon uses kernel overlayfs; a non-root daemon falls back to ",(0,r.jsx)(s.code,{children:"fuse-overlayfs"})," automatically. Separately mounted data disks (such as ",(0,r.jsx)(s.code,{children:"/data00"}),"): under root each gets its own copy layer; under non-root they are read-only inside the sandbox, so ",(0,r.jsx)(s.strong,{children:"keep the working directory on the root filesystem"}),", otherwise the session refuses to start."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"macOS"}),": uses APFS clones of your home directory and project (only changed blocks take space), with system paths read-only. But ",(0,r.jsx)(s.code,{children:"~/Library/{Caches,Application Support,Logs}"})," and system temp dirs such as ",(0,r.jsx)(s.code,{children:"/private/tmp"})," and ",(0,r.jsx)(s.code,{children:"/private/var/folders"})," ",(0,r.jsx)(s.strong,{children:"still write to the real disk"})," and are outside the throwaway guarantee."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"storage-and-options",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#storage-and-options",children:"#"}),"Storage and options"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jsonc",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sandbox"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "scratch"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"  // tmpfs (default, in memory) or disk"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "scratchStorage"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "tmpfs"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"  // tmpfs size limit in MB; 0 = kernel default, roughly half of RAM"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "scratchTmpfsSizeMb"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 4096"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"  // Extra paths to hide (botmux's own credentials are hidden by default)"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "scratchDenyPaths"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"~/.ssh"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`




















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Storage"}),(0,r.jsx)(s.th,{children:"Behavior"}),(0,r.jsx)(s.th,{children:"Requirement"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"tmpfs"})," in-memory (default)"]}),(0,r.jsx)(s.td,{children:"Kept in RAM, wiped when the session closes or the machine reboots"}),(0,r.jsxs)(s.td,{children:["On Linux, ",(0,r.jsx)(s.strong,{children:"the daemon must run as root"}),"; use ",(0,r.jsx)(s.code,{children:"disk"})," otherwise"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"disk"})}),(0,r.jsx)(s.td,{children:"Kept on disk, survives daemon restarts; cleaned up when the session closes normally"}),(0,r.jsx)(s.td,{children:"None"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"macOS always uses APFS clones; there is no memory / disk choice."}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"network-sandbox",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#network-sandbox",children:"#"}),"Network sandbox"]}),`
`,(0,r.jsxs)(s.p,{children:["The file sandbox ",(0,r.jsx)(s.strong,{children:"does not restrict networking by default"}),": network and proxy access inside the sandbox are the same as on the host. To restrict it, add one of the following."]}),`
`,(0,r.jsxs)(s.h3,{id:"block-all-network-sandboxnetwork-false",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#block-all-network-sandboxnetwork-false",children:"#"}),"Block all network (",(0,r.jsx)(s.code,{children:"sandboxNetwork: false"}),")"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jsonc",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sandboxNetwork"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"false"})]})})})}),`
`,(0,r.jsx)(s.p,{children:"The CLI runs in a network namespace with no outside access. Good for purely local, offline tasks."}),`
`,(0,r.jsxs)(s.h3,{id:"allow-by-destination-ip-sandboxnetworkpolicy",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#allow-by-destination-ip-sandboxnetworkpolicy",children:"#"}),"Allow by destination IP (",(0,r.jsx)(s.code,{children:"sandboxNetworkPolicy"}),")"]}),`
`,(0,r.jsxs)(s.p,{children:["Use this when the sandbox should reach only certain internal APIs or a proxy. ",(0,r.jsx)(s.strong,{children:"Linux + pty backend + allowlist isolation only."})]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sandbox"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oncall"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "backendType"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "pty"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sandboxNetworkPolicy"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "version"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "public"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"mode"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "allow"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "private"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "mode"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "allowlist"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "rules"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [{ "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"cidr"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "10.20.0.0/16"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "protocol"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "tcp"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "ports"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"443"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"] }]"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "dnsServers"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"1.1.1.1"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Public (",(0,r.jsx)(s.code,{children:"public"}),") and private (",(0,r.jsx)(s.code,{children:"private"}),") ranges are set separately; each can be ",(0,r.jsx)(s.code,{children:"allow"})," (everything), ",(0,r.jsx)(s.code,{children:"block"})," (nothing), ",(0,r.jsx)(s.code,{children:"allowlist"})," (only matching rules) or ",(0,r.jsx)(s.code,{children:"denylist"})," (everything except matching rules)."]}),`
`,(0,r.jsx)(s.li,{children:"Rules use IP / CIDR only and can be limited to TCP / UDP ports; domain names are not supported."}),`
`,(0,r.jsx)(s.li,{children:"Filtering happens in the kernel (nftables + slirp4netns) on the real destination IP of each packet."}),`
`,(0,r.jsxs)(s.li,{children:["In the Dashboard: ",(0,r.jsx)(s.strong,{children:"Bot Config"})," → ",(0,r.jsx)(s.strong,{children:"Destination IP network policy"}),"; edit and click ",(0,r.jsx)(s.strong,{children:"Save policy"}),", or ",(0,r.jsx)(s.strong,{children:"Clear network policy"})," to remove it."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:["Trusted Proxy Egress (",(0,r.jsx)(s.code,{children:'proxyMode: "trusted-egress"'}),")"]}),": Ordinary sessions may explicitly delegate proxied business destinations to a trusted exit; the proxy socket itself remains subject to destination IP and port rules."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Check two things first"}),", otherwise sessions either start without network access or do not start at all:"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:["Set ",(0,r.jsx)(s.code,{children:"dnsServers"})," explicitly."]})," With a policy, the sandbox's ",(0,r.jsx)(s.code,{children:"/etc/resolv.conf"})," contains only the ",(0,r.jsx)(s.code,{children:"dnsServers"})," addresses and slirp4netns' built-in DNS forwarder is disabled. Without them there is no DNS and every lookup fails (",(0,r.jsx)(s.code,{children:"getaddrinfo EAI_AGAIN"}),") — an allow-all policy included. Use the nameservers from the host's ",(0,r.jsx)(s.code,{children:"/etc/resolv.conf"})," (with systemd-resolved that file says ",(0,r.jsx)(s.code,{children:"127.0.0.53"}),", which the sandbox cannot reach; use the upstream servers in ",(0,r.jsx)(s.code,{children:"/run/systemd/resolve/resolv.conf"}),"). Only port 53 is opened to them, even inside a blocked ",(0,r.jsx)(s.code,{children:"private"})," zone. The Dashboard's starting template fills in the host's current nameservers."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Choose a trusted exit explicitly for ordinary proxy sessions."})," If the daemon or the bot's ",(0,r.jsx)(s.code,{children:"env"})," sets ",(0,r.jsx)(s.code,{children:"HTTP_PROXY"})," / ",(0,r.jsx)(s.code,{children:"HTTPS_PROXY"})," / ",(0,r.jsx)(s.code,{children:"ALL_PROXY"})," (any case), a policy that is not allow-all refuses to start sessions: the proxy resolves and forwards destinations, so the kernel rules only see the proxy. Once the exit is trusted, add ",(0,r.jsx)(s.code,{children:'"proxyMode": "trusted-egress"'})," and permit the proxy's TCP addresses and ports, or remove the proxy variables. Launch validation resolves every proxy endpoint's complete A/AAAA list and refuses any address rejected by zone rules or ordered drops, any port or protocol mismatch, missing or invalid DNS answers, and invalid URLs. Loopback and network gateway aliases cannot be proxy exits. Validation neither rewrites environment variables nor widens kernel rules; the proxy's ACL remains responsible for destinations behind it."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["When a plugin freezes a ",(0,r.jsx)(s.strong,{children:"protected HTTP egress policy"})," into a session, only the ",(0,r.jsx)(s.code,{children:"codex"})," CLI currently supports the protected model bridge; other CLIs are rejected before launch. This mode cannot be combined with general ",(0,r.jsx)(s.code,{children:'proxyMode: "trusted-egress"'})," delegation or task proxy variables. Conflicts fail explicitly: remove task proxies, clear general proxy delegation, and use the protected model bridge for model connections. The bridge forwards authorized model service connections only; it is not a general HTTP/CONNECT proxy. Direct connections to protected destinations are denied by their frozen IPs and ports within the existing policy; other destinations continue following their existing rules."]}),`
`,(0,r.jsxs)(s.p,{children:["Authentication tokens live in the separate ",(0,r.jsx)(s.code,{children:"egress-private"})," subtree of the socket directory (0700 directory, 0600 file). The task's file sandbox masks both ",(0,r.jsx)(s.code,{children:"/run/botmux-mcp/egress-private"})," and its canonical host path. Model and declared local-service bridges read tokens outside the file sandbox; tasks only see the sockets. The runner must install nft rules successfully before readiness, bridges, or task execution. Failure exits instead of using a policy-presence boolean or unused environment flag as proof. Decision logs and unregistered-mutating-candidate warnings omit queries, request headers and bodies."]}),`
`,(0,r.jsxs)(s.p,{children:["Shared business reads use ",(0,r.jsx)(s.code,{children:"BOTMUX_PROTECTED_EGRESS_PROTOCOL=shared-read-v1"}),", injected by the sandbox alongside the socket. A supporting CLI keeps the host's existing business login credentials without reading the guard token. The ",(0,r.jsx)(s.code,{children:"x-botmux-egress-client: shared-read-v1"})," marker selects a shared exit, not a user identity or write authorization. The guard must explicitly enable this protocol, still validates the frozen policy and target, and blocks writes registered in ",(0,r.jsx)(s.code,{children:"denyRoutes"}),". POST queries work without a separate read-operation registry. Internal Botmux headers are stripped from business requests; shared requests carrying an authentication token or any ",(0,r.jsx)(s.code,{children:"x-botmux-loopback-*"})," header are rejected and cannot reach host identity services through this exit. Existing model and controlled Lark identity bridges retain private token authentication. Protected writes must still go through the plugin's per-call checks of the current human principal and capability, never the shared business identity."]}),`
`,(0,r.jsx)(s.p,{children:"Deploy the protocol to both Botmux and the calling CLI. Persistent older CLIs may retain their original startup environment; start a new topic after installation and restart. Unknown protocols or missing required sockets must fail without falling back to a direct protected-target connection. Non-Botmux use and requests to other targets keep their original behavior."}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"denyRoutes"})," also denies case-equivalent protected paths. Pathnames reject percent encoding, matrix semicolons, whitespace, duplicate separators and dot paths; no safe encoding allowlist currently exists. Valid pathnames and queries are forwarded unchanged, so legitimate reads need no per-operation registry. Unregistered mutating candidates are still allowed with a warning; the write-route registry must remain complete."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Residual boundary risk:"})," Only the finite frozen IPs/ports are denied directly; other private troubleshooting destinations remain direct, without default-block egress. Other A/AAAA answers, CDN edges and unfrozen alternative addresses can still bypass the guard. This is not complete hostname isolation or proof that every write bypass is eliminated. For absolute bypass prevention, do NOT use default block today (block accepts no exception rules, and the protected model bridge exists only when the model host itself is a protected target, so a separate model gateway would become unreachable). Configure the public zone as an allowlist with a sole exit: list required addresses such as the model host explicitly, or rely on a provably complete service/network authorization boundary. Upstreams currently use only ",(0,r.jsx)(s.code,{children:"frozenAddresses[0]"})," without multi-address failover; never blindly retry a possibly executed write."]}),`
`,(0,r.jsx)(s.p,{children:"Close cleans its own authentication file and preserves a stable-path token already rotated by a successor. Cross-process rotation between comparison and unlink still has an availability race, without atomic conditional deletion. Serialize overlapping cross-process startup/teardown for the same session; further protocol hardening remains a follow-up."}),`
`,(0,r.jsx)(s.p,{children:"Other limits:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["The host ",(0,r.jsx)(s.code,{children:"PATH"})," needs ",(0,r.jsx)(s.code,{children:"slirp4netns"})," (with ",(0,r.jsx)(s.code,{children:"--disable-host-loopback"})," and ",(0,r.jsx)(s.code,{children:"--disable-dns"}),"), ",(0,r.jsx)(s.code,{children:"nft"}),", ",(0,r.jsx)(s.code,{children:"ip"})," and ",(0,r.jsx)(s.code,{children:"unshare"})," (with ",(0,r.jsx)(s.code,{children:"--kill-child"})," and ",(0,r.jsx)(s.code,{children:"--mount-proc"}),"), and bwrap must support ",(0,r.jsx)(s.code,{children:"--add-seccomp-fd"})," and ",(0,r.jsx)(s.code,{children:"--disable-userns"}),". Nothing is installed automatically; if any piece is missing, the session refuses to start."]}),`
`,(0,r.jsx)(s.li,{children:'A bot without its own backend setting uses the daemon default (tmux); switch it to pty under "Session backend" in the Dashboard.'}),`
`,(0,r.jsx)(s.li,{children:"With a policy configured, changing the sandbox mode or backend is rejected until you clear the policy."}),`
`,(0,r.jsx)(s.li,{children:"The policy is fixed when a topic is created. After clearing or changing it, existing topics (including ones restored after a daemon restart) keep the old policy; start a new topic."}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"what-works-inside-the-sandbox-and-what-does-not",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#what-works-inside-the-sandbox-and-what-does-not",children:"#"}),"What works inside the sandbox, and what does not"]}),`
`,(0,r.jsxs)(s.h3,{id:"botmux-send-still-works",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#botmux-send-still-works",children:"#"}),(0,r.jsx)(s.code,{children:"botmux send"})," still works"]}),`
`,(0,r.jsxs)(s.p,{children:["On Linux, when the CLI inside the sandbox calls ",(0,r.jsx)(s.code,{children:"botmux send"})," to post text, cards, images or files, the request is written to a session-private relay directory and the daemon outside the sandbox sends it. On macOS the allowlist sandbox by default calls Lark itself, after the daemon confirms this turn's origin."]}),`
`,(0,r.jsxs)(s.p,{children:["Note: by default the allowlist sandbox ",(0,r.jsx)(s.strong,{children:"can read"})," this bot's own Lark App Secret (",(0,r.jsx)(s.code,{children:"<BOT_HOME>/send-cred.json"}),"); ",(0,r.jsx)(s.code,{children:"botmux history"}),", ",(0,r.jsx)(s.code,{children:"botmux quoted"})," and similar commands use it to call Lark directly. Anyone who can steer the agent can therefore have it trade the secret for an app-identity token and skip every daemon-side check. Turn on ",(0,r.jsx)(s.code,{children:"sandboxWithholdBotSecret"})," below if that is not acceptable."]}),`
`,(0,r.jsxs)(s.p,{children:["Sending somewhere other than the current topic (",(0,r.jsx)(s.code,{children:"--top-level"})," for the group's top level, ",(0,r.jsx)(s.code,{children:"--chat-id"})," for another group, ",(0,r.jsx)(s.code,{children:"--into"})," for another message's thread) also works, but the daemon re-checks the destination:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"The session's own chat is always allowed;"}),`
`,(0,r.jsx)(s.li,{children:"Any other chat must be a regular group (not a DM, not an external chat) that the bot is in, and the person who sent this turn's message (or the session owner when there is none) must be a member there and allowed to talk to the bot;"}),`
`,(0,r.jsx)(s.li,{children:"If any of this cannot be confirmed, the send is refused."}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"withhold-bot-secret",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#withhold-bot-secret",children:"#"}),"Keep the bot secret out of the sandbox (",(0,r.jsx)(s.code,{children:"sandboxWithholdBotSecret"}),")"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sandbox"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"oncall"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sandboxWithholdBotSecret"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"true"})]})]})})}),`
`,(0,r.jsx)(s.p,{children:"When on:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["The sandbox cannot read ",(0,r.jsx)(s.code,{children:"send-cred.json"}),", so the agent never sees this bot's App Secret and cannot mint an app-identity token;"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"botmux send"}),", ",(0,r.jsx)(s.code,{children:"botmux dispatch"}),", ",(0,r.jsx)(s.code,{children:"botmux history"})," and ",(0,r.jsx)(s.code,{children:"botmux quoted"})," are written to the session relay directory and executed by the daemon outside the sandbox. This also gives macOS the same relay Linux has;"]}),`
`,(0,r.jsxs)(s.li,{children:["For ",(0,r.jsx)(s.code,{children:"history"})," the daemon always reads the current session; for ",(0,r.jsx)(s.code,{children:"quoted"})," the message must be in this session's chat or it is refused. Images and files from a quoted message are downloaded by the daemon and handed back inside the session relay directory;"]}),`
`,(0,r.jsxs)(s.li,{children:["Relayed ",(0,r.jsx)(s.code,{children:"history"})," supports only ",(0,r.jsx)(s.code,{children:"--limit"})," (at most 100), ",(0,r.jsx)(s.code,{children:"--scope"})," and ",(0,r.jsx)(s.code,{children:"--with-card-json"}),"; ",(0,r.jsx)(s.code,{children:"quoted"})," reads one message per call and supports ",(0,r.jsx)(s.code,{children:"--raw"}),". Other options are refused;"]}),`
`,(0,r.jsxs)(s.li,{children:["Other host processes' arguments and environment are hidden from the sandbox (on macOS, process-info on other processes and ",(0,r.jsx)(s.code,{children:"kern.procargs"})," sysctls are denied);"]}),`
`,(0,r.jsxs)(s.li,{children:["This bot's attachment directory ",(0,r.jsx)(s.code,{children:"attachments/<appId>"})," becomes read-only inside the sandbox (incoming attachments stay readable; all writes are done by the daemon);"]}),`
`,(0,r.jsxs)(s.li,{children:["The session's ",(0,r.jsx)(s.code,{children:"lark-cli"})," bot identity (the default and ",(0,r.jsx)(s.code,{children:"--as bot"}),") is unavailable; ",(0,r.jsx)(s.code,{children:"--as user"})," keeps working. Other commands that need to call Lark directly from the sandbox (for example ",(0,r.jsx)(s.code,{children:"botmux bots list"}),") fail."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["Applies to the allowlist sandbox (",(0,r.jsx)(s.code,{children:"oncall"}),") only; scratch is unaffected. Like the other sandbox options it is fixed when a session is created, so a change applies to new sessions."]}),`
`,(0,r.jsxs)(s.h3,{id:"fleet-commands-belong-on-the-host",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fleet-commands-belong-on-the-host",children:"#"}),"Fleet commands belong on the host"]}),`
`,(0,r.jsxs)(s.p,{children:["The sandbox cannot see the supervisor / daemon processes on the host. Running ",(0,r.jsx)(s.code,{children:"botmux status / logs / start / stop / restart / start-bot / stop-bot"})," inside it prints a notice that you are inside a botmux sandbox and asks you to run the command in a host terminal. ",(0,r.jsx)(s.strong,{children:"The fleet is most likely fine; do not restart it because of this."})]}),`
`,(0,r.jsxs)(s.h3,{id:"common-limits-both-sandbox-modes",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#common-limits-both-sandbox-modes",children:"#"}),"Common limits (both sandbox modes)"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"No adopt"}),": a sandbox can only wrap a CLI started from scratch, so ",(0,r.jsx)(s.code,{children:"/adopt"})," is refused. Start a new session instead."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"No Codex RPC input"}),": under a sandbox, Codex uses normal terminal input instead of ",(0,r.jsx)(s.code,{children:"codexRpcInput"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"No dynamic single card"}),": sandboxed sessions always use the default card mode; see ",(0,r.jsx)(s.a,{href:"/en/cards.html",children:"Cards"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Skills are a snapshot taken at spawn"}),": the enabled managed skills are copied for the session when it starts; after updating a skill, use ",(0,r.jsx)(s.code,{children:"/restart"})," or start a new session. Skills installed as links (",(0,r.jsx)(s.code,{children:"local-link"}),") or living in a CLI's native skill directory are unavailable under allowlist isolation; ",(0,r.jsx)(s.code,{children:"botmux skill show"})," suggests a copy install instead."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Installs inside the sandbox do not reach the host"}),": if the CLI installs a global skill or package or edits global config, under allowlist isolation it either cannot write or writes to the bot's own directory; under scratch it lands in the throwaway copy. Do installs that should apply globally on the host (Dashboard or a host shell)."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Sub-agents are sandboxed too"}),": sub-agents and child processes the CLI spawns inherit the same file and network limits."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:["Zero prompt injection (",(0,r.jsx)(s.code,{children:'promptInjection: "none"'}),")"]}),": fully supported under allowlist isolation; under scratch, Cursor and Antigravity are not supported (their transcript lands in the throwaway copy and cannot be captured); other CLIs work."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"supported-session-backends",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#supported-session-backends",children:"#"}),"Supported session backends"]}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Backend"}),(0,r.jsx)(s.th,{children:"With a sandbox"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"pty, tmux, hc"}),(0,r.jsx)(s.td,{children:"Supported"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"zellij, herdr, zmx and other local persistent backends"}),(0,r.jsxs)(s.td,{children:["Cannot set up the same file boundary, so the session ",(0,r.jsx)(s.strong,{children:"refuses to start"}),"; switch to pty or tmux"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Riff, remote-runner and other remote backends"}),(0,r.jsxs)(s.td,{children:["The CLI runs remotely, so the local sandbox ",(0,r.jsx)(s.strong,{children:"has no effect"})," (the session starts normally and isolation is up to the remote side); combined with ",(0,r.jsx)(s.code,{children:"sandboxNetworkPolicy"}),", though, the session refuses to start"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"mojo"}),(0,r.jsx)(s.td,{children:"Same as remote backends when it provably runs entirely remote; same as local backends (refuses to start) when it runs on this machine"})]})]})]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"linux-namespace",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#linux-namespace",children:"#"}),"Prerequisites in containers / restricted hosts"]}),`
`,(0,r.jsx)(s.p,{children:"The Linux sandbox relies on kernel namespaces, which Docker-style containers and hardened hosts often block by default. Check per mode:"}),`



































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Required capability"}),(0,r.jsx)(s.th,{children:"Allowlist isolation"}),(0,r.jsx)(s.th,{children:"scratch"}),(0,r.jsx)(s.th,{children:"Network policy"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"bwrap + unprivileged user namespaces + mount / PID namespaces"}),(0,r.jsx)(s.td,{children:"✅"}),(0,r.jsx)(s.td,{children:"✅"}),(0,r.jsx)(s.td,{children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["root: kernel overlayfs; non-root: ",(0,r.jsx)(s.code,{children:"fuse-overlayfs"})," + ",(0,r.jsx)(s.code,{children:"/dev/fuse"})]}),(0,r.jsx)(s.td,{}),(0,r.jsx)(s.td,{children:"✅"}),(0,r.jsx)(s.td,{})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["root (for ",(0,r.jsx)(s.code,{children:'scratchStorage: "tmpfs"'}),"; use ",(0,r.jsx)(s.code,{children:'"disk"'})," when non-root)"]}),(0,r.jsx)(s.td,{}),(0,r.jsx)(s.td,{children:"✅"}),(0,r.jsx)(s.td,{})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["bwrap with ",(0,r.jsx)(s.code,{children:"--add-seccomp-fd"})," and ",(0,r.jsx)(s.code,{children:"--disable-userns"}),", plus the network tools above"]}),(0,r.jsx)(s.td,{}),(0,r.jsx)(s.td,{}),(0,r.jsx)(s.td,{children:"✅"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"Notes:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Which bwrap"}),": the distro binary at ",(0,r.jsx)(s.code,{children:"/usr/bin/bwrap"})," or ",(0,r.jsx)(s.code,{children:"/bin/bwrap"})," is preferred; only when neither exists is a bwrap from ",(0,r.jsx)(s.code,{children:"PATH"})," used, with a one-time warning in the log. Codex installs its own build at ",(0,r.jsx)(s.code,{children:"~/.local/bin/bwrap"}),"; when that comes first, sandboxed sessions exit right after launch. Install the distro ",(0,r.jsx)(s.code,{children:"bubblewrap"})," package to fix it."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"A setuid system bwrap"})," (such as Debian 10's ",(0,r.jsx)(s.code,{children:"/usr/bin/bwrap"})," 0.3.1) creates the sandbox's user namespace as root. When botmux runs as an ordinary user, the kernel then refuses it the sandboxed CLI process's ",(0,r.jsx)(s.code,{children:"/proc/<pid>/fd"}),", even under the same uid. TRAE (",(0,r.jsx)(s.code,{children:"traex"}),") identifies its session from the kernel lock table ",(0,r.jsx)(s.code,{children:"/proc/locks"}),' instead, so replies are still collected; other CLIs that locate their transcript through the files their process has open may not get their replies collected on such a host — the notice in the thread then says "permission denied", and the worker log names the process and the cause. There is no need to remove the setuid bit or loosen kernel settings for this, and you should not.']}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Symlinked system directories"}),": when ",(0,r.jsx)(s.code,{children:"/opt"}),", ",(0,r.jsx)(s.code,{children:"/usr"})," or ",(0,r.jsx)(s.code,{children:"/etc"})," is itself a symlink, the sandbox recreates the same symlink inside. If the real path is a directory of the same name (",(0,r.jsx)(s.code,{children:"/opt -> /data00/opt"}),"), it is mounted read-only as before; if it points anywhere else (such as the root of a data disk, ",(0,r.jsx)(s.code,{children:"/opt -> /data00"}),"), only the link is recreated and the target is not granted — just the working directory, the CLI runtime and whatever ",(0,r.jsx)(s.code,{children:"sandboxPaths"})," grants explicitly are visible under it, so the baseline ",(0,r.jsx)(s.code,{children:"/opt"})," grant never exposes a whole disk. Add the toolchain subdirectories a session needs from ",(0,r.jsx)(s.code,{children:"/opt"})," to ",(0,r.jsx)(s.code,{children:"sandboxPaths.readOnly"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"No downgrade by dropping PID isolation"}),": other bots' processes on the same host hold plaintext credentials in their environment, which a sandbox without PID isolation could read through ",(0,r.jsx)(s.code,{children:"/proc"}),". So a normal deployment refuses to start when procfs cannot be mounted (only the core-only deployment ",(0,r.jsx)(s.code,{children:"BOTMUX_CORE_ONLY=1"})," allows it)."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["botmux ",(0,r.jsx)(s.strong,{children:"never"})," falls back to running the CLI unsandboxed; it refuses to start the session instead. Common messages:"]}),`

































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Message"}),(0,r.jsx)(s.th,{children:"Meaning"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"sandbox requested but could not be established (bwrap missing or setup failed)"})}),(0,r.jsx)(s.td,{children:"Allowlist isolation could not start"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"scratch 沙箱没能建立：<reason>。<fix>"})," (scratch sandbox could not be established)"]}),(0,r.jsxs)(s.td,{children:["scratch could not start; the topic names the reason and the fix (missing dependencies, in-memory storage on a non-root daemon, ",(0,r.jsx)(s.code,{children:"/dev/fuse"})," unavailable, a storage setting that no longer matches the session, …). Only in-memory storage lost in a machine reboot needs a new session"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'[scratch-sandbox] tmpfs upper slot mount failed (non-root host? use scratchStorage "disk")'})}),(0,r.jsx)(s.td,{children:"In-memory storage on a non-root host"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"[scratch-sandbox] missing deps (...)"})}),(0,r.jsx)(s.td,{children:"bubblewrap or fuse-overlayfs is missing and could not be installed automatically (only attempted as root or with passwordless sudo)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"bubblewrap cannot establish the required user/mount/PID namespaces"})}),(0,r.jsx)(s.td,{children:"The host probe failed, typically inside a container"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"[device-credential-isolation] ... credential-only bubblewrap could not be established"})}),(0,r.jsx)(s.td,{children:"Machines enrolled with a managed platform and holding a device credential hide credentials with bwrap whether or not the bot has a sandbox; this means bwrap is not usable on that machine"})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"troubleshooting",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#troubleshooting",children:"#"}),"Troubleshooting"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"Try bwrap directly:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"bwrap"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --unshare-user"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --unshare-pid"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bind"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --proc"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /proc"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:" &&"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" echo"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ok"})]})})})}),`
`,(0,r.jsx)(s.p,{children:"If it fails, namespaces are blocked; fix that first, nothing on the botmux side needs to change."}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"Check whether unprivileged user namespaces are disabled:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"cat /proc/sys/user/max_user_namespaces"}),"; ",(0,r.jsx)(s.code,{children:"0"})," means disabled;"]}),`
`,(0,r.jsxs)(s.li,{children:["some distributions also have ",(0,r.jsx)(s.code,{children:"/proc/sys/kernel/unprivileged_userns_clone"}),"; ",(0,r.jsx)(s.code,{children:"0"})," means disabled;"]}),`
`,(0,r.jsxs)(s.li,{children:["newer Ubuntu releases may restrict them through AppArmor (",(0,r.jsx)(s.code,{children:"kernel.apparmor_restrict_unprivileged_userns"}),")."]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["Inside a container: the default seccomp profile may block ",(0,r.jsx)(s.code,{children:"clone"})," / ",(0,r.jsx)(s.code,{children:"unshare"}),", and AppArmor / SELinux may block ",(0,r.jsx)(s.code,{children:"mount"}),". Relax this through your container runtime, e.g. ",(0,r.jsx)(s.code,{children:"--security-opt seccomp=..."}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["scratch as non-root: make sure ",(0,r.jsx)(s.code,{children:"ls -l /dev/fuse"})," shows the device and ",(0,r.jsx)(s.code,{children:"fuse-overlayfs"})," is installed; containers need the device passed through (e.g. ",(0,r.jsx)(s.code,{children:"--device /dev/fuse"}),"). scratch as root also needs mount capability in a container (e.g. ",(0,r.jsx)(s.code,{children:"--cap-add SYS_ADMIN"}),")."]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["Network policy: ",(0,r.jsx)(s.code,{children:"bwrap --help"})," must list ",(0,r.jsx)(s.code,{children:"--add-seccomp-fd"})," and ",(0,r.jsx)(s.code,{children:"--disable-userns"}),"; upgrade bubblewrap if it is too old."]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"Relaxing container isolation weakens the container's own security boundary, so weigh it for your environment."}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"three-things-that-are-easy-to-mix-up",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#three-things-that-are-easy-to-mix-up",children:"#"}),"Three things that are easy to mix up"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"An Oncall directory is not a sandbox"}),": ",(0,r.jsx)(s.code,{children:"/oncall bind <dir>"})," anchors the bot to a working directory in this group and lets members talk to it directly; it ",(0,r.jsx)(s.strong,{children:"does not restrict"})," which files the CLI can read or write. Enable allowlist isolation for that."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:'CLI auto-approval is not "sandbox off"'}),": the auto-approval flags botmux adds by default (",(0,r.jsx)(s.code,{children:"--dangerously-*"}),", ",(0,r.jsx)(s.code,{children:"--yolo"}),", etc.; turn them off with ",(0,r.jsx)(s.code,{children:"disableCliBypass"}),") only disable the CLI's ",(0,r.jsx)(s.strong,{children:"own"})," approvals / sandbox. The botmux file sandbox wraps the CLI from outside and still applies."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:[(0,r.jsx)(s.code,{children:"/grant"})," only grants talk access"]}),": it lets members talk to the bot, but gives no operate rights such as ",(0,r.jsx)(s.code,{children:"/cd"})," or ",(0,r.jsx)(s.code,{children:"/restart"}),", and does not change the sandbox or credentials. See ",(0,r.jsx)(s.a,{href:"/en/permissions.html",children:"Permissions"}),"."]}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"several-people-on-one-bot-isolation-is-stacked",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#several-people-on-one-bot-isolation-is-stacked",children:"#"}),"Several people on one bot: isolation is stacked"]}),`
`,(0,r.jsx)(s.p,{children:"No single layer covers everything; combine them as needed:"}),`



























































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Layer"}),(0,r.jsx)(s.th,{children:"Isolates"}),(0,r.jsx)(s.th,{children:"Does not isolate"}),(0,r.jsx)(s.th,{children:"Where to configure"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Session"}),(0,r.jsx)(s.td,{children:"One CLI process per topic, with its own context and transcript"}),(0,r.jsx)(s.td,{children:"Files: all sessions see the same host files, and sessions in the same directory see each other's changes; accounts: they share the bot's model account and credentials"}),(0,r.jsx)(s.td,{children:"Automatic (one session per new topic)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Worktree"}),(0,r.jsx)(s.td,{children:"Each topic edits code in its own git worktree / branch, so topics do not overwrite each other"}),(0,r.jsx)(s.td,{children:"File access is unchanged; host files outside the worktree are still readable and writable"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"/tw"}),", ",(0,r.jsx)(s.code,{children:"/repo wt <repo> [branch]"}),"; see ",(0,r.jsx)(s.a,{href:"/en/slash-commands.html",children:"Slash Commands"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"File sandbox: off"}),(0,r.jsx)(s.td,{children:"Nothing"}),(0,r.jsx)(s.td,{children:"Everything"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"sandbox"})," unset / ",(0,r.jsx)(s.code,{children:"false"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"File sandbox: allowlist isolation"}),(0,r.jsx)(s.td,{children:"Reads and writes outside the allowlist; credentials, other repositories, other bots' data; the Claude family's and Codex's data directories are split per bot"}),(0,r.jsxs)(s.td,{children:["Writes to allowlisted paths (including the working directory) reach the host directly, and with ",(0,r.jsx)(s.code,{children:"workingDir"})," at its default ",(0,r.jsx)(s.code,{children:"~"})," the whole home directory is allowlisted; other CLIs keep their global host data directory; network is not restricted by default; sessions of the same bot share its model account and CLI data directory"]}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:'sandbox: "oncall"'})," + ",(0,r.jsx)(s.code,{children:"sandboxPaths"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"File sandbox: scratch"}),(0,r.jsx)(s.td,{children:"Writes (kept in a throwaway copy); botmux's own credentials"}),(0,r.jsx)(s.td,{children:"Reads: most host files are readable, including other people's tokens; on macOS, cache / preference and system temp dirs still write to the real disk; network is not restricted by default"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:'sandbox: "scratch"'})," + ",(0,r.jsx)(s.code,{children:"scratchStorage"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Per-person tool credentials"}),(0,r.jsxs)(s.td,{children:["lark-cli and other managed tools run with the ",(0,r.jsx)(s.strong,{children:"current message sender's"})," own authorization and are refused when that person has not authorized, never borrowing the owner's or anyone else's login"]}),(0,r.jsx)(s.td,{children:"Model account, file access and other unmanaged tools still use the machine / bot identity"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"triggerUserAuth"}),"; personal Lark authorization via ",(0,r.jsx)(s.code,{children:"/login"}),", other managed tools reply with an authorization link when needed"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Model account"}),(0,r.jsxs)(s.td,{children:["Different bots use different model accounts (Claude: ",(0,r.jsx)(s.code,{children:"credentialsSourceDir"}),", with ",(0,r.jsx)(s.code,{children:"oncall"})," or the sandbox off; Codex: ",(0,r.jsx)(s.code,{children:'codexAuthSync: "isolated"'}),")"]}),(0,r.jsx)(s.td,{children:"Split per bot, not per person: everyone using the same bot shares one model account"}),(0,r.jsxs)(s.td,{children:["The corresponding ",(0,r.jsx)(s.code,{children:"bots.json"})," fields"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"OS user"}),(0,r.jsx)(s.td,{children:"System-level file permissions, processes and home directories are fully separate"}),(0,r.jsx)(s.td,{children:"botmux does not provide this layer: every bot and session under one daemon runs as the same system user"}),(0,r.jsxs)(s.td,{children:["Deploy a separate botmux per system user (each with its own ",(0,r.jsx)(s.code,{children:"~/.botmux"}),")"]})]})]})]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["en%2Fsandbox.md"]={toc:[{id:"pick-a-mode",text:"Pick a mode",depth:2},{id:"turning-it-on",text:"Turning it on",depth:2},{id:"in-the-dashboard-recommended",text:"In the Dashboard (recommended)",depth:3},{id:"in-botsjson",text:"In `bots.json`",depth:3},{id:"when-changes-take-effect",text:"When changes take effect",depth:3},{id:"forcing-it-on-machine-wide",text:"Forcing it on machine-wide",depth:3},{id:"allowlist-isolation-oncall",text:"Allowlist isolation (`oncall`)",depth:2},{id:"what-the-sandbox-can-see",text:"What the sandbox can see",depth:3},{id:"adding-paths-or-masks-sandboxpaths",text:"Adding paths or masks (`sandboxPaths`)",depth:3},{id:"where-each-cli-keeps-its-data",text:"Where each CLI keeps its data",depth:3},{id:"which-clis-are-verified",text:"Which CLIs are verified",depth:3},{id:"using-it-with-wrappercli",text:"Using it with `wrapperCli`",depth:3},{id:"multiple-accounts--credentials",text:"Multiple accounts & credentials",depth:3},{id:"credentials-source-dir",text:"Several accounts on one machine: a separate account for a Claude bot",depth:4},{id:"scratch-throwaway-sandbox",text:"scratch (throwaway sandbox)",depth:2},{id:"how-it-works",text:"How it works",depth:3},{id:"storage-and-options",text:"Storage and options",depth:3},{id:"network-sandbox",text:"Network sandbox",depth:2},{id:"block-all-network-sandboxnetwork-false",text:"Block all network (`sandboxNetwork: false`)",depth:3},{id:"allow-by-destination-ip-sandboxnetworkpolicy",text:"Allow by destination IP (`sandboxNetworkPolicy`)",depth:3},{id:"what-works-inside-the-sandbox-and-what-does-not",text:"What works inside the sandbox, and what does not",depth:2},{id:"botmux-send-still-works",text:"`botmux send` still works",depth:3},{id:"withhold-bot-secret",text:"Keep the bot secret out of the sandbox (`sandboxWithholdBotSecret`)",depth:3},{id:"fleet-commands-belong-on-the-host",text:"Fleet commands belong on the host",depth:3},{id:"common-limits-both-sandbox-modes",text:"Common limits (both sandbox modes)",depth:3},{id:"supported-session-backends",text:"Supported session backends",depth:3},{id:"linux-namespace",text:"Prerequisites in containers / restricted hosts",depth:2},{id:"troubleshooting",text:"Troubleshooting",depth:3},{id:"three-things-that-are-easy-to-mix-up",text:"Three things that are easy to mix up",depth:2},{id:"several-people-on-one-bot-isolation-is-stacked",text:"Several people on one bot: isolation is stacked",depth:2}],title:"File & Network Sandbox",headingTitle:"File & Network Sandbox",frontmatter:{}},n.d(s,{},{default:o})}}]);