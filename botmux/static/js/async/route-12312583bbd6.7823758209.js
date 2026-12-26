"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["pdt"],{f9(e,s,n){n.N(s);var i=n.r("A"),r=n.r("R");function d(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"multi-cli-adapters",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#multi-cli-adapters",children:"#"}),"Multi-CLI Adapters"]}),`
`,(0,i.jsxs)(s.p,{children:["botmux is not tied to one AI coding tool. Each bot picks the CLI / agent it runs with ",(0,i.jsx)(s.code,{children:"cliId"}),", and the adapter delivers Lark messages to it and brings the replies back. Switching CLIs means changing one field."]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Local CLIs"}),": every session is a real process on this machine. Under the default tmux backend you can ",(0,i.jsx)(s.code,{children:"tmux attach"})," and watch it directly (pty / zellij / herdr backends differ)."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"API / remote agents"}),": a few adapters (e.g. Mira App, riff, Remote Runner) don't start a local CLI process; they call a remote service. For minimal configs see ",(0,i.jsx)(s.a,{href:"#remote-agents",children:"API / remote adapters"}),"."]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Use this page when"}),`: you want to switch the underlying CLI, wire up a new tool, or check whether a CLI accepts a model.
`,(0,i.jsx)(s.strong,{children:"No new adapter needed"}),": for gateways / launchers (aiden, ttadk, ccr, …) see ",(0,i.jsx)(s.a,{href:"#wrapper--gateway-integration",children:"Wrapper / gateway integration"}),"; for strictly Codex-compatible distributions see ",(0,i.jsx)(s.a,{href:"#codex-compatible-distributions",children:"Codex-compatible distributions"}),"."]}),`
`,(0,i.jsxs)(s.h2,{id:"switching-a-bots-cli",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#switching-a-bots-cli",children:"#"}),"Switching a bot's CLI"]}),`
`,(0,i.jsxs)(s.p,{children:["First install the target CLI ",(0,i.jsx)(s.strong,{children:"as the same system user that runs the botmux daemon"}),", run it once in a terminal and finish its own sign-in. botmux will not sign in for you. Then pick one way:"]}),`

























`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"Way"}),(0,i.jsx)(s.th,{children:"How"}),(0,i.jsx)(s.th,{children:"Takes effect"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux setup"})}),(0,i.jsx)(s.td,{children:"Pick from the CLI menu when creating or editing a bot (related CLIs are grouped into sub-menus, e.g. Codex / Codex App, TRAE 2.0 / legacy Coco)"}),(0,i.jsxs)(s.td,{children:["after ",(0,i.jsx)(s.code,{children:"botmux restart"})]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Dashboard"}),(0,i.jsx)(s.td,{children:'"Bot Config → Common → Agent Config": choose CLI and model, then "Save Agent Config"'}),(0,i.jsx)(s.td,{children:"new sessions"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"bots.json"})}),(0,i.jsxs)(s.td,{children:["Edit ",(0,i.jsx)(s.code,{children:"cliId"})," in the entry, see ",(0,i.jsx)(s.a,{href:"/en/bots-json.html",children:"bots.json"})]}),(0,i.jsxs)(s.td,{children:["new sessions after ",(0,i.jsx)(s.code,{children:"botmux restart"})]})]})]})]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/img/adapters-dashboard-cli-picker.png",alt:"Dashboard Agent Config: choose CLI and model"})}),`
`,(0,i.jsxs)(s.p,{children:["Running sessions never switch CLI mid-way: ",(0,i.jsx)(s.code,{children:"cliId"}),", ",(0,i.jsx)(s.code,{children:"wrapperCli"})," and ",(0,i.jsx)(s.code,{children:"cliRuntime"})," are fixed when the session is created, so a change only affects new sessions."]}),`
`,(0,i.jsxs)(s.p,{children:["The Dashboard checks whether the selected CLI can be found. It looks the command up through your login shell (Zsh / Bash rc files), so a CLI that is only on the PATH set in ",(0,i.jsx)(s.code,{children:".zshrc"})," is still detected. When it really is missing you get a warning:"]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/img/adapters-dashboard-cli-missing.png",alt:"Warning when the selected CLI is unavailable"})}),`
`,(0,i.jsxs)(s.p,{children:["On macOS, when Codex / Codex App can't find ",(0,i.jsx)(s.code,{children:"codex"})," on PATH, botmux also looks for the ",(0,i.jsx)(s.code,{children:"codex"})," bundled with ChatGPT.app or Codex.app, in this order:"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"/Applications/ChatGPT.app/Contents/Resources/codex"}),", ",(0,i.jsx)(s.code,{children:"~/Applications/ChatGPT.app/Contents/Resources/codex"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"/Applications/Codex.app/Contents/Resources/codex"}),", ",(0,i.jsx)(s.code,{children:"~/Applications/Codex.app/Contents/Resources/codex"})]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["So having only the desktop app installed is enough. A ",(0,i.jsx)(s.code,{children:"codex"})," on PATH always wins; to pin a specific one, set ",(0,i.jsx)(s.code,{children:"cliPathOverride"})," to its absolute path. Linux has no such fallback."]}),`
`,(0,i.jsxs)(s.h2,{id:"supported-clis--agents",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#supported-clis--agents",children:"#"}),"Supported CLIs / agents"]}),`
`,(0,i.jsxs)(s.p,{children:['The table lists the built-in adapters. "Default command" is the executable botmux looks for on PATH; override it with an absolute path in ',(0,i.jsx)(s.code,{children:"cliPathOverride"}),". The authoritative list is ",(0,i.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/src/adapters/cli/registry.ts",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.code,{children:"src/adapters/cli/registry.ts"})}),"."]}),`





























































































































































































































































































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:(0,i.jsx)(s.code,{children:"cliId"})}),(0,i.jsx)(s.th,{children:"CLI / agent"}),(0,i.jsx)(s.th,{children:"Default command"}),(0,i.jsx)(s.th,{children:"Integration"}),(0,i.jsx)(s.th,{style:{textAlign:"center"},children:(0,i.jsx)(s.code,{children:"model"})})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"claude-code"})}),(0,i.jsx)(s.td,{children:"Claude Code (default)"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"claude"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"codex"})}),(0,i.jsx)(s.td,{children:"Codex CLI"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"codex"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"codex-app"})}),(0,i.jsx)(s.td,{children:"Codex App"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"codex"})}),(0,i.jsx)(s.td,{children:"local process (app-server protocol)"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"cursor"})}),(0,i.jsx)(s.td,{children:"Cursor (cursor-agent)"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"cursor-agent"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"opencode"})}),(0,i.jsx)(s.td,{children:"OpenCode"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"opencode"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"opencode2"})}),(0,i.jsx)(s.td,{children:"OpenCode 2 (beta)"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"opencode2"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"}})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"mimocode"})}),(0,i.jsx)(s.td,{children:"MiMoCode"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"mimo"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"antigravity"})}),(0,i.jsx)(s.td,{children:"Antigravity"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"agy"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"copilot"})}),(0,i.jsx)(s.td,{children:"GitHub Copilot"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"copilot"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"grok"})}),(0,i.jsx)(s.td,{children:"Grok Build"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"grok"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"kimi"})}),(0,i.jsx)(s.td,{children:"Kimi Code"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"kimi"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"kiro-cli"})}),(0,i.jsx)(s.td,{children:"Kiro"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"kiro-cli"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"}})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"reasonix"})}),(0,i.jsx)(s.td,{children:"Reasonix"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"reasonix"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"zcode"})}),(0,i.jsx)(s.td,{children:"ZCode"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"zcode"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"doubao"})}),(0,i.jsxs)(s.td,{children:["Doubao CLI (see ",(0,i.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/doubao.en.md",rel:"noopener noreferrer",target:"_blank",children:"Doubao guide"}),")"]}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"doubao"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"nca"})}),(0,i.jsx)(s.td,{children:"NCA"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"nca"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"atomcode"})}),(0,i.jsxs)(s.td,{children:["AtomCode (via long-lived ",(0,i.jsx)(s.code,{children:"atomcode acp"})," runner)"]}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"atomcode"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"codebuddy"})}),(0,i.jsxs)(s.td,{children:["CodeBuddy Code (npm ",(0,i.jsx)(s.code,{children:"@tencent-ai/codebuddy-code"}),")"]}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"codebuddy"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"onlyloops"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.a,{href:"https://github.com/onlyloops/onlyloops",rel:"noopener noreferrer",target:"_blank",children:"OnlyLoops"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"onlyloops"})}),(0,i.jsx)(s.td,{children:"local process (ACP v1)"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"pi"})}),(0,i.jsx)(s.td,{children:"Pi"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"pi"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"oh-my-pi"})}),(0,i.jsx)(s.td,{children:"Oh My Pi (Pi fork)"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"omp"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"aiden"})}),(0,i.jsx)(s.td,{children:"Aiden (native agent)"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"aiden"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"}})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"traex"})}),(0,i.jsx)(s.td,{children:"TRAE CLI 2.0 (traex)"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"traex"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"coco"})}),(0,i.jsx)(s.td,{children:"TRAE CLI 1.0 / CoCo (legacy, no longer maintained; requires ≥ 0.120.32)"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"coco"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"mtr"})}),(0,i.jsx)(s.td,{children:"MTR"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"mtr"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"}})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"hermes"})}),(0,i.jsx)(s.td,{children:"Hermes"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"hermes"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"}})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"ebsd"})}),(0,i.jsxs)(s.td,{children:["EBSD (requires credential files, see ",(0,i.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/ebsd.md",rel:"noopener noreferrer",target:"_blank",children:"guide"}),")"]}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"ebsd"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"}})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"codem"})}),(0,i.jsxs)(s.td,{children:["CodeM (see ",(0,i.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/codem.md",rel:"noopener noreferrer",target:"_blank",children:"CodeM guide"}),")"]}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"codem"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"minimax"})}),(0,i.jsxs)(s.td,{children:["MiniMax Code / mcode (see ",(0,i.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/minimax-code.md",rel:"noopener noreferrer",target:"_blank",children:"MiniMax guide"}),")"]}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"mcode"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"genius"})}),(0,i.jsx)(s.td,{children:"Genius"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"genius"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"seed"})}),(0,i.jsx)(s.td,{children:"Seed (Claude Code fork)"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"seed"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"relay"})}),(0,i.jsx)(s.td,{children:"Relay (new release of Seed)"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"relay"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"dsh"})}),(0,i.jsxs)(s.td,{children:["DeepSeek Harness (see ",(0,i.jsx)(s.a,{href:"#deepseek-harness-dsh",children:"below"}),")"]}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"dsh"})}),(0,i.jsx)(s.td,{children:"local process (SDK JSON-RPC)"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"dsh-web"})}),(0,i.jsxs)(s.td,{children:["DeepSeek Harness Web (see ",(0,i.jsx)(s.a,{href:"#deepseek-harness-web-dsh-web",children:"below"}),")"]}),(0,i.jsx)(s.td,{children:"DSH Web Host"}),(0,i.jsx)(s.td,{children:"Official API Gateway (shared session)"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"mir"})}),(0,i.jsxs)(s.td,{children:["Mir CLI (local mircli, see ",(0,i.jsx)(s.a,{href:"#mir-cli-and-the-mcp-bridge",children:"below"}),")"]}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"mircli"})}),(0,i.jsx)(s.td,{children:"local process"}),(0,i.jsx)(s.td,{style:{textAlign:"center"}})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"mira"})}),(0,i.jsx)(s.td,{children:"Mira App"}),(0,i.jsx)(s.td,{children:"none"}),(0,i.jsx)(s.td,{children:"API / remote"}),(0,i.jsx)(s.td,{style:{textAlign:"center"}})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"riff"})}),(0,i.jsx)(s.td,{children:"riff"}),(0,i.jsx)(s.td,{children:"none"}),(0,i.jsx)(s.td,{children:"cloud agent (API)"}),(0,i.jsx)(s.td,{style:{textAlign:"center"}})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"mojo"})}),(0,i.jsx)(s.td,{children:"Mojo"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"mojo"})}),(0,i.jsx)(s.td,{children:"API-driven (host execution / cloud sandbox)"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"remote-runner"})}),(0,i.jsxs)(s.td,{children:["Generic Remote Runner (see ",(0,i.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/remote-runner.md",rel:"noopener noreferrer",target:"_blank",children:"protocol"}),")"]}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux-remote-runner"})}),(0,i.jsx)(s.td,{children:"remote protocol"}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]})]})]}),`
`,(0,i.jsxs)(s.h3,{id:"about-the-model-column",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#about-the-model-column",children:"#"}),"About the ",(0,i.jsx)(s.code,{children:"model"})," column"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["✅ means the model really is passed to the CLI at launch. You can set a default model for the bot in ",(0,i.jsx)(s.code,{children:"bots.json"})," / the Dashboard, or pick one for a single new topic with ",(0,i.jsx)(s.code,{children:"/t … /model <model>"})," in its first message (see ",(0,i.jsx)(s.a,{href:"/en/slash-commands.html",children:"Slash commands"}),")."]}),`
`,(0,i.jsxs)(s.li,{children:["For CLIs without ✅, the model is decided by the CLI's own config or UI. The ",(0,i.jsx)(s.code,{children:"model"})," field is ignored, and ",(0,i.jsx)(s.code,{children:"/model"})," in a topic header is rejected outright rather than silently dropped."]}),`
`,(0,i.jsxs)(s.li,{children:["riff is the exception: its model only comes from the bot's ",(0,i.jsx)(s.code,{children:"riff"})," config block, not from ",(0,i.jsx)(s.code,{children:"model"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:["Some CLIs accept a model but ship no built-in candidate list (e.g. Seed, Relay, Pi). Setup won't prompt for a model; type one in if needed, or switch with the CLI's native ",(0,i.jsx)(s.code,{children:"/model"}),"."]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"relay-custom-models",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#relay-custom-models",children:"#"}),"Relay (new Seed release): model candidates and ",(0,i.jsx)(s.code,{children:"/modelpin"})]}),`
`,(0,i.jsxs)(s.p,{children:["Relay (",(0,i.jsx)(s.code,{children:'cliId: "relay"'}),") is the new Seed release, a Claude Code fork whose models are published by the gateway you connect to. The adapter ships no built-in candidate list, so ",(0,i.jsx)(s.code,{children:"botmux setup"})," shows no model dropdown for it, and opening ",(0,i.jsx)(s.code,{children:"/models"})," in a normal managed Relay topic can render an empty card when no candidates are configured. This is not a switching bug: the Relay launch path does pass ",(0,i.jsx)(s.code,{children:"model"})," to the CLI (see the ✅ in the table above); botmux simply has no way to know which model IDs the gateway publishes."]}),`
`,(0,i.jsxs)(s.p,{children:["To make the Feishu ",(0,i.jsx)(s.code,{children:"/models"})," dropdown selectable, set both the default ",(0,i.jsx)(s.code,{children:"model"})," and a ",(0,i.jsx)(s.code,{children:"customModels"})," candidate list in the bot config:"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "relay"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "model"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "model_api/your-default-model"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "customModels"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "model_api/your-default-model"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "model_api/your-other-model"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  ]"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsx)(s.p,{children:"The two fields serve different purposes:"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"model"})," is the bot's ",(0,i.jsx)(s.strong,{children:"default launch model"}),", passed to Relay when it starts; ",(0,i.jsx)(s.code,{children:"/model <ID>"})," in a new topic's header overrides this launch model for that topic."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"customModels"})," is only the ",(0,i.jsx)(s.strong,{children:"candidate list"})," for the Feishu model menu, prepended to the catalog in config order. It does not change the default model. It holds at most 50 IDs; IDs are case-sensitive, up to 64 characters, start with an ASCII letter or digit, and may contain ",(0,i.jsx)(s.code,{children:"."}),", ",(0,i.jsx)(s.code,{children:"_"}),", ",(0,i.jsx)(s.code,{children:":"}),", ",(0,i.jsx)(s.code,{children:"/"}),", ",(0,i.jsx)(s.code,{children:"-"}),". See ",(0,i.jsx)(s.a,{href:"/en/bots-json.html",children:"bots.json"})," for the full rules. Whether an ID is actually callable is still validated by Relay and the gateway; botmux never hardcodes gateway models."]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["To pin a model for one topic without changing the bot config, send ",(0,i.jsx)(s.code,{children:"/modelpin <model ID>"})," in that topic (an optional reasoning effort can follow). Use the full ID published by the gateway, including forms that contain ",(0,i.jsx)(s.code,{children:"/"})," (e.g. ",(0,i.jsx)(s.code,{children:"model_api/seed-serving-..."}),"). The pin is stored on the topic: when the session is idle the CLI restarts with conversation history preserved; while a turn is running it takes effect at the next launch. See ",(0,i.jsx)(s.a,{href:"/en/slash-commands.html",children:"Slash commands"})," for the full semantics. With ",(0,i.jsx)(s.code,{children:"customModelsOnly: true"}),", ",(0,i.jsx)(s.code,{children:"/modelpin"})," can only pin IDs from the ",(0,i.jsx)(s.code,{children:"customModels"})," list."]}),`
`,(0,i.jsx)(s.p,{children:"The empty-card hint depends on the session shape:"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Normal managed Relay topics"})," (the frozen session shape matches the bot config): the empty card points to ",(0,i.jsx)(s.code,{children:"/modelpin <model ID>"})," in the topic; once ",(0,i.jsx)(s.code,{children:"customModels"})," is configured, the card dropdown lists those candidates (reproduced behavior: with no config the card has no options; after adding two ",(0,i.jsx)(s.code,{children:"customModels"})," entries the dropdown shows two items)."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Adopted topics"})," (an existing local CLI session attached with ",(0,i.jsx)(s.code,{children:"/adopt"}),") or Relay launched from an independent config / launcher: the bot's ",(0,i.jsx)(s.code,{children:"customModels"})," is not inherited by such sessions, so the empty card still points to the native terminal ",(0,i.jsx)(s.code,{children:"/model"}),". The switching logic is unchanged."]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["After editing ",(0,i.jsx)(s.code,{children:"bots.json"}),", the daemon's periodic reconciliation picks up manual edits within about 30 seconds; run ",(0,i.jsx)(s.code,{children:"botmux restart"})," to apply immediately. New candidates apply to ",(0,i.jsx)(s.code,{children:"/models"})," cards opened afterwards; cards already sent are not refreshed."]}),`
`,(0,i.jsxs)(s.h3,{id:"gemini-cli-has-been-removed",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#gemini-cli-has-been-removed",children:"#"}),"Gemini CLI has been removed"]}),`
`,(0,i.jsxs)(s.p,{children:["Gemini CLI is no longer maintained upstream, so botmux removed the ",(0,i.jsx)(s.code,{children:"gemini"})," adapter, and the Dashboard and ",(0,i.jsx)(s.code,{children:"botmux setup"})," no longer offer it. The replacement is ",(0,i.jsx)(s.code,{children:"antigravity"})," (Antigravity, command ",(0,i.jsx)(s.code,{children:"agy"}),")."]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["A bot whose ",(0,i.jsx)(s.code,{children:"bots.json"})," entry still says ",(0,i.jsx)(s.code,{children:'cliId: "gemini"'})," ",(0,i.jsx)(s.strong,{children:"refuses to start"}),", with a hint to change it to ",(0,i.jsx)(s.code,{children:'"antigravity"'}),". Other bots keep running."]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["In scripted setup, the old Gemini number ",(0,i.jsx)(s.code,{children:"6"})," now reports an error instead of selecting another CLI."]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"To migrate:"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["Install ",(0,i.jsx)(s.code,{children:"agy"})," and sign in with a Google account; or skip the sign-in and use a Gemini API key: set ",(0,i.jsx)(s.code,{children:'"modelProvider": "gemini"'})," in ",(0,i.jsx)(s.code,{children:"~/.gemini/antigravity-cli/settings.json"})," and provide ",(0,i.jsx)(s.code,{children:"GEMINI_API_KEY"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:["Change ",(0,i.jsx)(s.code,{children:"cliId"})," to ",(0,i.jsx)(s.code,{children:'"antigravity"'})," (edit ",(0,i.jsx)(s.code,{children:"bots.json"}),", or change the bot's CLI with ",(0,i.jsx)(s.code,{children:"botmux setup"}),")."]}),`
`,(0,i.jsxs)(s.li,{children:["Remove or reconfigure Gemini-only settings: ",(0,i.jsx)(s.code,{children:"cliPathOverride"})," / ",(0,i.jsx)(s.code,{children:"wrapperCli"})," (e.g. ",(0,i.jsx)(s.code,{children:"ttadk gemini"}),"), Gemini ",(0,i.jsx)(s.code,{children:"model"})," names, ",(0,i.jsx)(s.code,{children:"GEMINI_CLI_HOME"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:["Run ",(0,i.jsx)(s.code,{children:"botmux restart"}),"."]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"While the bot is not started, the Dashboard can only show the reason; it cannot save that bot's settings."}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"wrapper--gateway-integration",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#wrapper--gateway-integration",children:"#"}),"Wrapper / gateway integration"]}),`
`,(0,i.jsxs)(s.p,{children:["Often you don't run the native CLI directly but through a gateway or launcher (intranet proxy + SSO, model routing, …). ",(0,i.jsx)(s.strong,{children:"No new adapter is needed"}),": keep ",(0,i.jsx)(s.code,{children:"cliId"})," set to the real underlying CLI (",(0,i.jsx)(s.code,{children:"claude-code"}),", ",(0,i.jsx)(s.code,{children:"codex"}),", …) and only change how it is launched. Reply capture, session resume, hooks and the rest keep working."]}),`
`,(0,i.jsxs)(s.h3,{id:"option-1-a-wrappercli-launch-prefix-recommended",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#option-1-a-wrappercli-launch-prefix-recommended",children:"#"}),"Option 1: a ",(0,i.jsx)(s.code,{children:"wrapperCli"})," launch prefix (recommended)"]}),`
`,(0,i.jsxs)(s.p,{children:["Set ",(0,i.jsx)(s.code,{children:"wrapperCli"})," on the bot, and botmux launches ",(0,i.jsx)(s.code,{children:"<wrapperCli> <CLI args>"}),". No script needed, works on every OS."]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "claude-code"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "wrapperCli"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "aiden x claude"'})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(s.p,{children:["The ",(0,i.jsx)(s.code,{children:"botmux setup"})," and Dashboard CLI menus already include common combinations and fill this in for you:"]}),`

























`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"Menu item"}),(0,i.jsx)(s.th,{children:(0,i.jsx)(s.code,{children:"cliId"})}),(0,i.jsx)(s.th,{children:(0,i.jsx)(s.code,{children:"wrapperCli"})})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Aiden × Claude / Aiden × Codex"}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"claude-code"})," / ",(0,i.jsx)(s.code,{children:"codex"})]}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"aiden x claude"})," / ",(0,i.jsx)(s.code,{children:"aiden x codex"})]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"CJADK × Claude / CJADK × Codex"}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"claude-code"})," / ",(0,i.jsx)(s.code,{children:"codex"})]}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"cjadk claude"})," / ",(0,i.jsx)(s.code,{children:"cjadk codex"})]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"TTADK × Claude / Codex / OpenCode / CoCo / Cursor"}),(0,i.jsx)(s.td,{children:"matching CLI"}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"ttadk claude"}),", etc."]})]})]})]}),`
`,(0,i.jsx)(s.p,{children:"Notes:"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["The first word is looked up on PATH and replaces the CLI's default command; with ",(0,i.jsx)(s.code,{children:"wrapperCli"})," set, ",(0,i.jsx)(s.code,{children:"cliPathOverride"})," no longer applies."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"aiden x claude"})," rejects the ",(0,i.jsx)(s.code,{children:"--settings"})," botmux injects, so botmux strips it automatically; other launchers get the args unchanged."]}),`
`,(0,i.jsxs)(s.li,{children:["For TTADK combinations, the bot's ",(0,i.jsx)(s.code,{children:"model"})," field is passed as ",(0,i.jsx)(s.code,{children:"ttadk -m <model>"})," (defaults to ",(0,i.jsx)(s.code,{children:"glm-5.1"})," when empty; TTADK × CoCo takes no model)."]}),`
`,(0,i.jsxs)(s.li,{children:["Any other launcher such as ",(0,i.jsx)(s.code,{children:"ccr"})," works too."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"wrapperCli"})," cannot be combined with ",(0,i.jsx)(s.code,{children:"cliRuntime"}),"."]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"option-2-your-own-wrapper-script--clipathoverride",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#option-2-your-own-wrapper-script--clipathoverride",children:"#"}),"Option 2: your own wrapper script + ",(0,i.jsx)(s.code,{children:"cliPathOverride"})]}),`
`,(0,i.jsx)(s.p,{children:"When launching is more involved (changing env vars, stripping args, forcing a PTY, …), write a script:"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Sign in to the gateway first"})," (once), as the same system user that runs the daemon. An expired token pops an interactive login that blocks the terminal, so keep the session alive."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Write the script"})," in ",(0,i.jsx)(s.code,{children:"~/.botmux/bin/"})," and forward botmux's arguments to the real CLI. Some gateways reject ",(0,i.jsx)(s.code,{children:"--settings"}),"; strip it in the script."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"chmod +x"})})," (the most commonly missed step). Without the executable bit you get ",(0,i.jsx)(s.code,{children:"EACCES"}),", the CLI exits right away and the bot keeps restarting."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Run the script directly to verify"}),": ",(0,i.jsx)(s.code,{children:"~/.botmux/bin/xxx --version"}),". Don't test with ",(0,i.jsx)(s.code,{children:"bash xxx"}),"; that doesn't need the executable bit and hides the problem in step 3."]}),`
`,(0,i.jsxs)(s.li,{children:["Set ",(0,i.jsx)(s.code,{children:"cliPathOverride"})," in ",(0,i.jsx)(s.code,{children:"bots.json"})," to the script's ",(0,i.jsx)(s.strong,{children:"absolute path"})," (not ",(0,i.jsx)(s.code,{children:"~"}),"), then ",(0,i.jsx)(s.code,{children:"botmux restart"}),"."]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["Follow each gateway team's published docs for the actual script. MTR is community-contributed; install with ",(0,i.jsx)(s.code,{children:"npm i -g @metamove-code/mtr-cli@latest"}),"."]}),`
`,(0,i.jsxs)(s.blockquote,{children:[`
`,(0,i.jsxs)(s.p,{children:["Debugging a wrapper: find the ",(0,i.jsx)(s.code,{children:"Spawning fresh CLI:"})," line in ",(0,i.jsx)(s.code,{children:"botmux logs"}),", copy the full command and run it by hand in a terminal. That usually shows whether it's permissions, arguments or sign-in."]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"cursor-agent-local-with-a-custom-model-api",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cursor-agent-local-with-a-custom-model-api",children:"#"}),"Cursor Agent Local with a custom model API"]}),`
`,(0,i.jsxs)(s.p,{children:["If you have access to Cursor Agent Local, use ",(0,i.jsx)(s.code,{children:'cliId: "cursor"'})," and point ",(0,i.jsx)(s.code,{children:"cliPathOverride"})," at an executable launcher. This example targets a local OpenAI-compatible gateway and was verified with ",(0,i.jsx)(s.code,{children:"cursor-agent-local"})," version ",(0,i.jsx)(s.code,{children:"2026.11.22-e9042b2"}),". It requires the separate Agent Local executable."]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"sh",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"#!/bin/sh"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -eu"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" CURSOR_LOCAL_AGENT_BASE_URL"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"http://127.0.0.1:8080/v1"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "${CURSOR_LOCAL_AGENT_API_KEY'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":?"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'Set a scoped local gateway token in the launcher environment}"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" CURSOR_LOCAL_AGENT_API_KEY"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" CURSOR_CONFIG_DIR"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"$HOME/.cursor"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" CURSOR_DATA_DIR"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"$HOME/.cursor"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"exec"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /path/to/cursor-agent-local"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --authless"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --disable-auto-update"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$@"'})]})]})})}),`
`,(0,i.jsxs)(s.p,{children:["Keep upstream provider keys in the gateway. Pass only a scoped local gateway token to the launcher through your service's secret configuration. If a ",(0,i.jsx)(s.a,{href:"/en/bots-json.html#strict-env",children:"strict process environment"})," filters that environment, allow ",(0,i.jsx)(s.code,{children:"CURSOR_LOCAL_AGENT_API_KEY"}),". For Chat Completions, the gateway must serve ",(0,i.jsx)(s.code,{children:"GET /v1/models"})," and streaming ",(0,i.jsx)(s.code,{children:"POST /v1/chat/completions"}),". Workspace tools require streaming tool calls."]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cursor"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliPathOverride"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/path/to/cursor-local-launcher"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "model"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "gateway-model"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "customModels"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"gateway-model"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(s.p,{children:["Set ",(0,i.jsx)(s.code,{children:"model"})," to an ID the gateway advertises. Use ",(0,i.jsx)(s.code,{children:"customModels"})," to add gateway IDs to the Feishu picker. The gateway decides which models are accepted."]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Image attachments."})," Botmux passes the local file path to Cursor. With Agent Local ",(0,i.jsx)(s.code,{children:"2026.11.22-e9042b2"})," using Chat Completions, a successful ",(0,i.jsx)(s.code,{children:"Read"})," of a PNG can appear in the next request as the text-only tool result ",(0,i.jsx)(s.code,{children:"Read image file: <path>"}),". If that path is the only representation of the attachment, the request gives even a vision-capable model no pixels to read."]}),`
`,(0,i.jsxs)(s.p,{children:["To check your setup, attach a PNG with a random test code visible only in the image to the first message of a new session. Ask the bot to use ",(0,i.jsx)(s.code,{children:"Read"})," and transcribe the code. If you inspect Chat Completions traffic, check the request immediately after ",(0,i.jsx)(s.code,{children:"Read"})," for an ",(0,i.jsx)(s.code,{children:"image_url"})," part carrying that image."]}),`
`,(0,i.jsxs)(s.p,{children:["If your gateway receives only the path, you can attach the image directly in Cursor from an existing tmux session. In the Cursor composer, type your request followed by a space, paste the quoted absolute path to a PNG on the machine running Cursor (for example, ",(0,i.jsx)(s.code,{children:'"/path/to/screenshot.png"'}),"), then press Enter. With the tested build, this sends an ",(0,i.jsx)(s.code,{children:"image_url"})," in the user message. If you only have access to Feishu, paste the relevant text or describe the visual details there."]}),`
`,(0,i.jsxs)(s.p,{children:["If your gateway and model support images in Anthropic Messages tool results, the tested build can also send PNG data over that protocol. Use a base URL ending in ",(0,i.jsx)(s.code,{children:"/v1"})," and serve streaming ",(0,i.jsx)(s.code,{children:"POST /v1/messages"}),". In ",(0,i.jsx)(s.code,{children:"GET /v1/models"}),", advertise ",(0,i.jsx)(s.code,{children:'api_types: ["anthropic_messages"]'})," for the model set in ",(0,i.jsx)(s.code,{children:"bots.json"}),". Agent Local sends the configured gateway token as a bearer token for model discovery and in ",(0,i.jsx)(s.code,{children:"x-api-key"})," for Messages. In a new session, repeat the test with a different code and check for an ",(0,i.jsx)(s.code,{children:"image"})," block in ",(0,i.jsx)(s.code,{children:"tool_result.content"}),"."]}),`
`,(0,i.jsxs)(s.p,{children:["Botmux reads Cursor transcripts from the daemon user's ",(0,i.jsx)(s.code,{children:"~/.cursor"}),". Run the launcher as the same service account and keep the data directory there. If Linux process protection prevents Botmux from discovering the transcript, the tested build supports ",(0,i.jsx)(s.code,{children:"CURSOR_AGENT_ALLOW_PROCESS_INSPECTION=1"})," in the launcher. This permits same-user process inspection. Enable it only if needed and use a dedicated service account."]}),`
`,(0,i.jsxs)(s.h2,{id:"codex-compatible-distributions",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#codex-compatible-distributions",children:"#"}),"Codex-compatible distributions"]}),`
`,(0,i.jsxs)(s.p,{children:["If you run a separately released distribution that is ",(0,i.jsx)(s.strong,{children:"strictly compatible with Codex"}),", use ",(0,i.jsx)(s.code,{children:'cliId: "codex"'})," plus ",(0,i.jsx)(s.code,{children:"cliRuntime"}),": ",(0,i.jsx)(s.code,{children:"cliId"})," selects the Codex protocol adapter and ",(0,i.jsx)(s.code,{children:"cliRuntime"})," names the binary that actually runs. It reuses model args, session resume, idle detection and Codex RPC, without being version-checked as official Codex."]}),`
`,(0,i.jsx)(s.p,{children:'"Strictly compatible" means it accepts the arguments botmux passes to Codex, keeps the same interactive states and rollout / resume semantics, and uses a compatible auth / home layout. If it changes arguments, the UI state machine, session storage or the protocol, contribute a real adapter instead.'}),`
`,(0,i.jsx)(s.p,{children:'In the Dashboard, switch "Codex Runtime" to "Custom Compatible" and fill in the executable and update source:'}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/img/codex-compatible-runtime-dashboard.png",alt:"Configuring a Codex-compatible distribution in the Dashboard"})}),`
`,(0,i.jsxs)(s.p,{children:["For all fields and update sources see ",(0,i.jsxs)(s.a,{href:"/en/bots-json.html#codex-runtime",children:["the Codex-compatible distributions section of ",(0,i.jsx)(s.code,{children:"bots.json"})]}),". The older ",(0,i.jsx)(s.code,{children:"cliPathOverride"})," setup keeps working, but it does not turn on Codex RPC features that require an explicit compatibility declaration."]}),`
`,(0,i.jsxs)(s.h3,{id:"codex-instances",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#codex-instances",children:"#"}),"Codex multi-account instance pools"]}),`
`,(0,i.jsxs)(s.p,{children:["One bot can use ",(0,i.jsx)(s.code,{children:"codexInstancePool"})," to configure multiple Codex login homes and assign them to ordinary new sessions with static weights. Follow-up messages, retries, and cold restores keep the saved instance instead of drawing again. See ",(0,i.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/codex-instances.md",rel:"noopener noreferrer",target:"_blank",children:"Session-level Codex instances"})," (Chinese) for configuration limits, initialization and login commands, and recovery semantics."]}),`
`,(0,i.jsxs)(s.h2,{id:"remote-agents",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#remote-agents",children:"#"}),"API / remote adapters"]}),`
`,(0,i.jsxs)(s.p,{children:["The agents behind these four adapters don't run in a local terminal. ",(0,i.jsx)(s.code,{children:"riff"}),", ",(0,i.jsx)(s.code,{children:"mojo"})," and ",(0,i.jsx)(s.code,{children:"remote-runner"})," are paired with the session backend of the same name automatically, so you don't need to set ",(0,i.jsx)(s.code,{children:"backendType"}),"."]}),`






























`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:(0,i.jsx)(s.code,{children:"cliId"})}),(0,i.jsx)(s.th,{children:"Minimal config"}),(0,i.jsx)(s.th,{children:"Sign-in"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"mira"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"cliId"})," only"]}),(0,i.jsx)(s.td,{children:"reads the local Mira.app login cookie"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"riff"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"cliId"})," + ",(0,i.jsx)(s.code,{children:"riff.baseUrl"})]}),(0,i.jsx)(s.td,{children:"a JWT, or the local ByteCloud sign-in"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"mojo"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"cliId"})," only, with ",(0,i.jsx)(s.code,{children:"mojo"})," on PATH"]}),(0,i.jsxs)(s.td,{children:["local ",(0,i.jsx)(s.code,{children:"mojo auth login"}),", or an injected JWT"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"remote-runner"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"cliId"}),", plus ",(0,i.jsx)(s.code,{children:"cliPathOverride"})," when the provider isn't called ",(0,i.jsx)(s.code,{children:"botmux-remote-runner"})]}),(0,i.jsx)(s.td,{children:"handled by the provider"})]})]})]}),`
`,(0,i.jsxs)(s.h3,{id:"mira-app",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mira-app",children:"#"}),"Mira App"]}),`
`,(0,i.jsxs)(s.p,{children:["In ",(0,i.jsx)(s.code,{children:"botmux setup"}),", choose ",(0,i.jsx)(s.strong,{children:"Mira → Mira App (Web API)"}),"; this writes ",(0,i.jsx)(s.code,{children:'cliId: "mira"'}),". botmux calls Mira's Web API through a built-in runner, so no CLI is needed."]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{ "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"cliId"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "mira"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]})})})}),`
`,(0,i.jsx)(s.p,{children:"Sign-in:"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["By default, open Mira.app on macOS and sign in. botmux uses the ",(0,i.jsx)(s.code,{children:"sqlite3"})," command to read ",(0,i.jsx)(s.code,{children:"mira_session"})," from ",(0,i.jsx)(s.code,{children:"~/Library/Application Support/mira/Cookies"}),", so ",(0,i.jsx)(s.code,{children:"sqlite3"})," must be installed."]}),`
`,(0,i.jsxs)(s.li,{children:["Not on macOS, or the cookies live elsewhere: set ",(0,i.jsx)(s.code,{children:"MIRA_COOKIE_HEADER"})," (a full Cookie header) or ",(0,i.jsx)(s.code,{children:"MIRA_SESSION"})," (just the ",(0,i.jsx)(s.code,{children:"mira_session"})," value) in the daemon environment or the bot's ",(0,i.jsx)(s.code,{children:"env"}),", or point ",(0,i.jsx)(s.code,{children:"MIRA_COOKIE_DB"})," at the cookie database. These are credentials; never post them in chat."]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:['Without a cookie you get "Open Mira.app and sign in". The model ignores the ',(0,i.jsx)(s.code,{children:"model"})," field and follows Mira's own settings. The local Mir CLI is a separate adapter; see ",(0,i.jsx)(s.a,{href:"#mir-cli-and-the-mcp-bridge",children:"Mir CLI and the MCP Bridge"}),"."]}),`
`,(0,i.jsxs)(s.h3,{id:"riff",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#riff",children:"#"}),"riff"]}),`
`,(0,i.jsxs)(s.p,{children:["riff runs the agent in a cloud sandbox, so nothing is installed locally. ",(0,i.jsx)(s.code,{children:"riff.baseUrl"})," is required; use the riff service address for your environment:"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "riff"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "riff"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"baseUrl"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://riff.example.internal"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsx)(s.p,{children:'You can also pick Riff as the CLI under "Agent Config" in the Dashboard and fill in the "Riff backend config" panel that appears. Common optional fields:'}),`





















`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"Field"}),(0,i.jsx)(s.th,{children:"Description"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"model"})}),(0,i.jsxs)(s.td,{children:["Model used in the sandbox; empty means riff's default. The bot's top-level ",(0,i.jsx)(s.code,{children:"model"})," has no effect on riff"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"reasoningEffort"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"low"})," / ",(0,i.jsx)(s.code,{children:"medium"})," / ",(0,i.jsx)(s.code,{children:"high"})," / ",(0,i.jsx)(s.code,{children:"xhigh"}),"; empty means the default"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"sandboxCluster"})}),(0,i.jsxs)(s.td,{children:["Sandbox pool for new tasks: ",(0,i.jsx)(s.code,{children:"boe"})," or ",(0,i.jsx)(s.code,{children:"cn"})]})]})]})]}),`
`,(0,i.jsx)(s.p,{children:"Sign-in (the JWT is looked up in this order on every riff call):"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"riff.jwt"})," holds the token directly. Not recommended: it's stored in plain text and expires quickly."]}),`
`,(0,i.jsxs)(s.li,{children:["The environment variable named by ",(0,i.jsx)(s.code,{children:"riff.jwtEnv"}),", ",(0,i.jsx)(s.code,{children:"RIFF_JWT"})," by default. Set it in the daemon's environment and renew it yourself."]}),`
`,(0,i.jsx)(s.li,{children:"Neither set (recommended): on the daemon machine, sign in once to a ByteCloud CLI as the same system user, and botmux reads the sign-in it stores locally, skipping expired tokens."}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["On a 401, sign in again on the daemon machine; no restart needed. riff can only be configured per bot; you can't switch a topic to it with ",(0,i.jsx)(s.code,{children:"/t"}),"."]}),`
`,(0,i.jsxs)(s.h3,{id:"mojo",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mojo",children:"#"}),"Mojo"]}),`
`,(0,i.jsxs)(s.p,{children:["With ",(0,i.jsx)(s.code,{children:"mojo"})," on PATH and signed in on this machine, ",(0,i.jsx)(s.code,{children:"cliId"})," alone is enough:"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{ "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"cliId"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "mojo"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]})})})}),`
`,(0,i.jsx)(s.p,{children:"Sign in one of two ways:"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Run ",(0,i.jsx)(s.code,{children:"mojo auth login"})," as the same system user that runs the daemon."]}),`
`,(0,i.jsxs)(s.li,{children:["Inject a JWT: put the token in ",(0,i.jsx)(s.code,{children:"mojo.jwt"}),", or name the environment variable to read with ",(0,i.jsx)(s.code,{children:"mojo.jwtEnv"})," (default ",(0,i.jsx)(s.code,{children:"X_JWT_TOKEN"}),"). An injected JWT takes priority over the local sign-in."]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["Tools run on this host by default; set ",(0,i.jsx)(s.code,{children:"mojo.cloud: true"})," to run them in the cloud sandbox instead. Put the model in the bot's top-level ",(0,i.jsx)(s.code,{children:"model"}),". Fields such as ",(0,i.jsx)(s.code,{children:"bin"}),", ",(0,i.jsx)(s.code,{children:"cwd"}),", ",(0,i.jsx)(s.code,{children:"model"})," and ",(0,i.jsx)(s.code,{children:"wrapperCli"})," are rejected inside the ",(0,i.jsx)(s.code,{children:"mojo"})," block; use the top-level ",(0,i.jsx)(s.code,{children:"cliPathOverride"}),", ",(0,i.jsx)(s.code,{children:"workingDir"}),", ",(0,i.jsx)(s.code,{children:"model"})," and ",(0,i.jsx)(s.code,{children:"wrapperCli"}),"."]}),`
`,(0,i.jsxs)(s.h3,{id:"remote-runner",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#remote-runner",children:"#"}),"Remote Runner"]}),`
`,(0,i.jsx)(s.p,{children:"Remote Runner connects any remote agent platform over a JSONL protocol. botmux starts a provider subprocess, and the provider owns the remote resources and the sign-in:"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "remote-runner"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliPathOverride"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/opt/example/bin/my-remote-runner"'})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Without ",(0,i.jsx)(s.code,{children:"cliPathOverride"}),", botmux looks for ",(0,i.jsx)(s.code,{children:"botmux-remote-runner"})," on PATH."]}),`
`,(0,i.jsxs)(s.li,{children:["The provider reads its own credentials, injected via a permission-restricted file or the deployment environment, e.g. a token file path in the bot's ",(0,i.jsx)(s.code,{children:"env"}),". The ",(0,i.jsx)(s.code,{children:"remoteRunner"})," block holds no credentials, and unknown fields in it are rejected."]}),`
`,(0,i.jsxs)(s.li,{children:["The ",(0,i.jsx)(s.code,{children:"remoteRunner"})," block is optional and describes protocol expectations:"]}),`
`]}),`

























`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"Field"}),(0,i.jsx)(s.th,{children:"Description"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"expectedProvider"})}),(0,i.jsx)(s.td,{children:"Provider name checked during the handshake"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"requiredCapabilities"})}),(0,i.jsx)(s.td,{children:"Capabilities the provider must declare; it won't start without them"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"handshakeTimeoutMs"})}),(0,i.jsx)(s.td,{children:"Limit for the handshake and for start / resume to reach ready; integer, 100–300000 ms"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"operationTimeoutMs"})}),(0,i.jsx)(s.td,{children:"Limit for status / cancel / detach; integer, 100–300000 ms"})]})]})]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:'envPolicy.mode: "strict"'})," is not supported for Remote Runner and fails at startup. For protocol details see the ",(0,i.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/remote-runner.md",rel:"noopener noreferrer",target:"_blank",children:"Remote Runner protocol"}),"."]}),`
`,(0,i.jsxs)(s.h2,{id:"notes-for-specific-clis",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#notes-for-specific-clis",children:"#"}),"Notes for specific CLIs"]}),`
`,(0,i.jsxs)(s.h3,{id:"new-clis",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#new-clis",children:"#"}),"Using the newly added CLIs"]}),`
`,(0,i.jsxs)(s.p,{children:["Grok Build, Reasonix, OpenCode 2, DeepSeek Harness (dsh / dsh-tui), MiniMax Code (mcode), MiMoCode, CodeM, ZCode, Doubao, NCA, AtomCode and CodeBuddy Code are all built-in adapters with no extra switch. Turning one on works like switching to any other CLI (see ",(0,i.jsx)(s.a,{href:"#switching-a-bots-cli",children:"Switching a bot's CLI"})," above): install the command and log in under the daemon's system user, then set the bot's ",(0,i.jsx)(s.code,{children:"cliId"})," to the value below."]}),`











































































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"CLI"}),(0,i.jsx)(s.th,{children:(0,i.jsx)(s.code,{children:"cliId"})}),(0,i.jsx)(s.th,{children:"Default command"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Grok Build"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"grok"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"grok"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Reasonix"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"reasonix"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"reasonix"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"OpenCode 2 (beta)"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"opencode2"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"opencode2"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"DeepSeek Harness"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"dsh"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"dsh"})," (for the full-screen TUI also set ",(0,i.jsx)(s.code,{children:'dshRuntime: "tui"'}),", which launches ",(0,i.jsx)(s.code,{children:"dsh-tui"}),"; see below)"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"MiniMax Code"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"minimax"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"mcode"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"MiMoCode"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"mimocode"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"mimo"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"CodeM"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"codem"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"codem"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"ZCode"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"zcode"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"zcode"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Doubao"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"doubao"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"doubao"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"NCA"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"nca"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"nca"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"AtomCode"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"atomcode"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"atomcode"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"CodeBuddy Code"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"codebuddy"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"codebuddy"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"OnlyLoops"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"onlyloops"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"onlyloops"})})]})]})]}),`
`,(0,i.jsxs)(s.p,{children:["Install OnlyLoops with ",(0,i.jsx)(s.code,{children:"npm install -g onlyloops"}),". Run ",(0,i.jsx)(s.code,{children:"onlyloops init"})," before starting a session."]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Grok Build"}),": the Dashboard reads visible models from the local ",(0,i.jsx)(s.code,{children:"models_cache.json"})," under the probe environment's ",(0,i.jsx)(s.code,{children:"GROK_HOME"})," (default ",(0,i.jsx)(s.code,{children:"~/.grok"}),"). If the ",(0,i.jsx)(s.code,{children:"grok"})," executable cannot be found or the cache is unavailable, the picker falls back to built-in choices, including ",(0,i.jsx)(s.code,{children:"grok-4.7"})," and ",(0,i.jsx)(s.code,{children:"grok-4.7-build-fast"}),"."]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"OpenCode 2"})," uses ",(0,i.jsx)(s.code,{children:"OPENCODE_CLI_CONFIG_CONTENT"})," in Botmux to hide release highlights by default. This overrides the local ",(0,i.jsx)(s.code,{children:"cli.json"})," setting without editing the file. To show highlights, set ",(0,i.jsx)(s.code,{children:'"OPENCODE_CLI_CONFIG_CONTENT": "{\\"highlights\\":true}"'})," in the bot's ",(0,i.jsx)(s.code,{children:"env"}),". The first message stays queued until you dismiss the dialog in the web terminal."]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Forge × TraeX"}),": to start TraeX through Forge, pick ",(0,i.jsx)(s.strong,{children:"Forge x TraeX"})," in the CLI menu of ",(0,i.jsx)(s.code,{children:"botmux setup"})," or the Dashboard, or write ",(0,i.jsx)(s.code,{children:'"cliId": "traex", "cliLaunchMode": "forge-traex"'})," in ",(0,i.jsx)(s.code,{children:"bots.json"}),". botmux then launches ",(0,i.jsx)(s.code,{children:"forge run --agent traex --agent-args ..."}),", so ",(0,i.jsx)(s.code,{children:"forge"})," must be on PATH. This launch mode only works with ",(0,i.jsx)(s.code,{children:'cliId: "traex"'})," and can't be combined with ",(0,i.jsx)(s.code,{children:"wrapperCli"}),", ",(0,i.jsx)(s.code,{children:"cliRuntime"}),", ",(0,i.jsx)(s.code,{children:"cliPathOverride"}),", the file sandbox or ",(0,i.jsx)(s.code,{children:"readIsolation"}),"; such configs are rejected."]}),`
`,(0,i.jsxs)(s.h3,{id:"traex-auto-model",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#traex-auto-model",children:"#"}),"TraeX automatic model switching (experimental)"]}),`
`,(0,i.jsxs)(s.p,{children:["A TraeX bot can set ",(0,i.jsx)(s.code,{children:"model"})," to ",(0,i.jsx)(s.code,{children:"auto"})," and provide an ordered model pool. A session starts on the first model and moves on to later models in the pool when it queues or runs out of quota. Switching restarts TraeX and resumes the same session; inputs already sent are not replayed."]}),`
`,(0,i.jsx)(s.p,{children:'In the Dashboard, choose TraeX under "Agent Config", tick "Experimental: automatic model switching" and order the models; each model can have its own reasoning effort and context:'}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/img/traex-auto-model-config.png",alt:"TraeX automatic model switching in the Dashboard"})}),`
`,(0,i.jsxs)(s.p,{children:["The matching ",(0,i.jsx)(s.code,{children:"bots.json"}),":"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "traex"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "model"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "auto"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "traexAutoModel"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "enabled"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "models"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"model-a"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "model-b"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "queueTimeoutMs"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 30000"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`

















































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"Field"}),(0,i.jsx)(s.th,{children:"Description"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"enabled"})}),(0,i.jsxs)(s.td,{children:["Must be ",(0,i.jsx)(s.code,{children:"true"})]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"models"})}),(0,i.jsxs)(s.td,{children:["The pool, in order. The first is preferred, the rest are fallbacks. Only these models are used; no duplicates, and ",(0,i.jsx)(s.code,{children:"auto"})," is not allowed"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"trigger"})}),(0,i.jsxs)(s.td,{children:["When to switch: ",(0,i.jsx)(s.code,{children:"capacity"})," (model queueing, default) or ",(0,i.jsx)(s.code,{children:"quota"})," (explicit quota exhaustion)"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"queueTimeoutMs"})}),(0,i.jsx)(s.td,{children:"How long sustained queueing lasts before switching; 5000–300000 ms, default 30000"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"switchCooldownMs"})}),(0,i.jsx)(s.td,{children:"Minimum time since the last switch before a new queue episode can switch again; 5000–300000 ms, default 60000"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"reselectPerTurn"})}),(0,i.jsxs)(s.td,{children:["Default ",(0,i.jsx)(s.code,{children:"false"}),": later inputs in a topic keep the selected model. With ",(0,i.jsx)(s.code,{children:"true"}),", every new input starts again from the preferred model"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"preflightLoadCheck"})}),(0,i.jsxs)(s.td,{children:["Default ",(0,i.jsx)(s.code,{children:"false"}),". With ",(0,i.jsx)(s.code,{children:"true"}),", load is checked before each independent new turn and an overloaded model is switched out. ",(0,i.jsx)(s.code,{children:"capacity"})," mode only"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"overloadThresholdPercent"})}),(0,i.jsx)(s.td,{children:"Overload threshold for the preflight check, default 100; only load above it counts as overloaded"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"preflightTimeoutMs"})}),(0,i.jsx)(s.td,{children:"Timeout for the preflight check; 100–30000 ms, default 8000"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"modelSettings"})}),(0,i.jsxs)(s.td,{children:["Per-model settings, e.g. ",(0,i.jsx)(s.code,{children:'{"model-a": {"reasoningEffort": "xhigh", "modelBackendVariant": "max"}}'})]})]})]})]}),`
`,(0,i.jsx)(s.p,{children:"The two triggers:"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsxs)(s.strong,{children:["Capacity queue (",(0,i.jsx)(s.code,{children:"capacity"}),")"]}),": after queueing for ",(0,i.jsx)(s.code,{children:"queueTimeoutMs"}),", switch to the first later model with load at or below 100% (or unknown load). When all later models are above 100%, pick the lowest-load model in the pool (ties go by pool order) and wait there without further switching; when loads are incomplete, try each model in order and finally pick the one with the best queue position."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsxs)(s.strong,{children:["Quota exhausted (",(0,i.jsx)(s.code,{children:"quota"}),")"]}),": only structured quota-exhaustion errors count; ordinary 429s, queueing, network or auth failures never trigger it. Models known to be out of quota are skipped; when all are exhausted, automatic retries stop and the next independent input checks again."]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"Things to know:"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Only applies to ",(0,i.jsx)(s.code,{children:'cliId: "traex"'}),". If ",(0,i.jsx)(s.code,{children:"model"})," is ",(0,i.jsx)(s.code,{children:"auto"})," but ",(0,i.jsx)(s.code,{children:"traexAutoModel"})," is missing or invalid, botmux logs a warning and passes no model to TraeX, so TraeX's own default is used."]}),`
`,(0,i.jsxs)(s.li,{children:["New topics start on the preferred model. In ",(0,i.jsx)(s.code,{children:"quota"})," mode, every new independent input starts on the first model that still has quota, regardless of ",(0,i.jsx)(s.code,{children:"reselectPerTurn"}),"."]}),`
`,(0,i.jsx)(s.li,{children:"Changes apply to newly started or restarted sessions."}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"pi-execution-progress",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pi-execution-progress",children:"#"}),"Pi execution progress"]}),`
`,(0,i.jsxs)(s.p,{children:["Bots with ",(0,i.jsx)(s.code,{children:'cliId: "pi"'})," show Pi's persisted thinking, narration, tool calls and results in the Lark progress bubble. Tool nodes show commands or file paths and finish with the current turn; the final answer is still sent as a reply."]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["On by default; respects ",(0,i.jsx)(s.code,{children:"cotEnabled"})," and the chat's ",(0,i.jsx)(s.code,{children:"/cot on"})," / ",(0,i.jsx)(s.code,{children:"/cot off"}),". ",(0,i.jsx)(s.code,{children:"/cot show"})," displays what the current turn has accumulated."]}),`
`,(0,i.jsx)(s.li,{children:"Updates follow complete messages written by Pi: tool calls appear before they run, results after they finish, not token by token."}),`
`,(0,i.jsx)(s.li,{children:"History is not replayed into a new turn's bubble."}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"deepseek-harness-dsh",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#deepseek-harness-dsh",children:"#"}),"DeepSeek Harness (dsh)"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:'cliId: "dsh"'})," drives the local ",(0,i.jsx)(s.code,{children:"dsh"})," CLI (",(0,i.jsx)(s.a,{href:"https://github.com/deepseek-ai/deepseek-harness",rel:"noopener noreferrer",target:"_blank",children:"deepseek-harness"}),") through a built-in runner, using the SDK JSON-RPC protocol of ",(0,i.jsx)(s.code,{children:"dsh --profile <name>"}),". Reasoning and tool activity show up in the card's thinking section."]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Prerequisites:"})}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"dsh"})," is on PATH (or set via ",(0,i.jsx)(s.code,{children:"cliPathOverride"}),"). It must be the ",(0,i.jsx)(s.code,{children:"dsh"})," command from the npm package ",(0,i.jsx)(s.code,{children:"@deepseek-ai/dsh"}),"; early versions used ",(0,i.jsx)(s.code,{children:"dsh-jsonrpc-agent"}),' from a Python package, and having only that old command on PATH gives "command not found".']}),`
`,(0,i.jsxs)(s.li,{children:["Configure and sign in with native ",(0,i.jsx)(s.code,{children:"dsh"})," first. The data dir is ",(0,i.jsx)(s.code,{children:"$DSH_HOME"}),", or ",(0,i.jsx)(s.code,{children:"~/.dsh"})," when unset."]}),`
`,(0,i.jsxs)(s.li,{children:["The profile is ",(0,i.jsx)(s.code,{children:"botmux"})," by default (override per bot with ",(0,i.jsx)(s.code,{children:"dshProfile"}),") and lives in ",(0,i.jsx)(s.code,{children:"$DSH_HOME/profiles/<name>/"}),"."]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"No need to create the profile by hand"}),": if it's missing, botmux writes a minimal skeleton (",(0,i.jsx)(s.code,{children:"package.json"}),", empty ",(0,i.jsx)(s.code,{children:"cordis.yml"}),", ",(0,i.jsx)(s.code,{children:"cordis.patch.yml"}),") and runs ",(0,i.jsx)(s.code,{children:"dsh plugin add"})," to install dependencies. The default patch disables the web plugins that would block startup in headless mode and inserts the SDK JSON-RPC server; the default ",(0,i.jsx)(s.code,{children:"botmux"})," profile also gets the ",(0,i.jsx)(s.code,{children:"ask_user_question"})," tool. Everything else comes from ",(0,i.jsx)(s.code,{children:"dsh-base"}),"."]}),`
`,(0,i.jsxs)(s.p,{children:["To add community plugins or switch model providers, edit that profile's ",(0,i.jsx)(s.code,{children:"cordis.patch.yml"}),"; botmux only creates the file when it's missing and never overwrites it. When editing:"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"- insert: [...]"})," ",(0,i.jsx)(s.strong,{children:"adds"})," plugins;"]}),`
`,(0,i.jsxs)(s.li,{children:["a bare ",(0,i.jsx)(s.code,{children:"- id: X"})," (no ",(0,i.jsx)(s.code,{children:"insert"}),") overrides the config of an ",(0,i.jsx)(s.strong,{children:"existing"})," plugin and is silently skipped if the id doesn't exist."]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"How the model is chosen"}),": botmux takes ",(0,i.jsx)(s.code,{children:"agent-default-model"})," from the composed profile; explicit values in the legacy ",(0,i.jsx)(s.code,{children:"$DSH_HOME/settings.yaml"})," win while that file exists; with neither, it uses ",(0,i.jsx)(s.code,{children:"deepseek-official"})," / ",(0,i.jsx)(s.code,{children:"deepseek-v4-flash"}),". A bot ",(0,i.jsx)(s.code,{children:"model"})," only overrides the model name; the provider still comes from the config above."]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Other points:"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"DSH_HOME"})," can only be set in the daemon's environment; a per-bot ",(0,i.jsx)(s.code,{children:"env.DSH_HOME"})," is rejected to avoid split profile paths."]}),`
`,(0,i.jsxs)(s.li,{children:["Cold recovery requires native SDK ",(0,i.jsx)(s.code,{children:"session/resume"})," (verified with DSH ",(0,i.jsx)(s.code,{children:"0.2.1-rc.2"}),"). Run ",(0,i.jsx)(s.code,{children:"dsh sdk --dump-default-config"})," to initialize the official SDK profile, then set the bot's ",(0,i.jsx)(s.code,{children:"dshProfile"})," to ",(0,i.jsx)(s.code,{children:'"sdk"'}),". Model routing and authentication remain native DSH configuration. Botmux recognizes the ",(0,i.jsx)(s.code,{children:"@deepseek-ai/dsh-sdk-app"})," bundle without installing legacy SDK plugins or rewriting the profile."]}),`
`,(0,i.jsxs)(s.li,{children:["Each Botmux session has a stable native DSH identity: a persisted ",(0,i.jsx)(s.code,{children:"cliSessionId"})," takes precedence, otherwise the initial identity derives from the Botmux session UUID. A cold start restores exactly that conversation before accepting input and does not replay old replies. Native storage follows ",(0,i.jsx)(s.code,{children:"session-persistence-jsonl.root"}),": the official SDK defaults to ",(0,i.jsx)(s.code,{children:"$DSH_HOME/sessions/"}),"; older profiles may use the injected ",(0,i.jsx)(s.code,{children:"DSH_SESSION_ROOT"}),"."]}),`
`,(0,i.jsx)(s.li,{children:"Recovery applies Botmux's currently selected workspace through the native working-directory API, including when DSH previously changed its directory internally. Failed verification or synchronization prevents new input from executing in the old project."}),`
`,(0,i.jsx)(s.li,{children:"If the first process exits before submitting its first prompt, a retry can start the conversation under its original derived ID. Botmux requires a local marker proving no prompt was attempted and an exact SDK “not found” response. Existing histories that are missing, corrupt, or occupied, and SDKs that lack recovery support, fail explicitly. Older histories with unrecorded random IDs need a new Topic. Keep the native records for reference."}),`
`,(0,i.jsxs)(s.li,{children:["For the full-screen TUI instead of the runner: keep ",(0,i.jsx)(s.code,{children:'cliId: "dsh"'})," and set ",(0,i.jsx)(s.code,{children:'dshRuntime: "tui"'})," (also switchable in the Dashboard). It then launches the ",(0,i.jsx)(s.code,{children:"dsh-tui"})," command; the model comes from the TUI's own config and ",(0,i.jsx)(s.code,{children:"/model"}),", and the TUI's state lives in ",(0,i.jsx)(s.code,{children:"~/.dsh-tui"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:["When the model calls ",(0,i.jsx)(s.code,{children:"ask_user_question"}),", a Lark question card pops up. In TUI mode Lark is tried first, and questions a card can't represent fall back to the native TUI. To turn the bridge off, set ",(0,i.jsx)(s.code,{children:"BOTMUX_DSH_ASK_BRIDGE=0"})," and restart the session."]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"deepseek-harness-web-dsh-web",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#deepseek-harness-web-dsh-web",children:"#"}),"DeepSeek Harness Web (dsh-web)"]}),`
`,(0,i.jsxs)(s.p,{children:["Select ",(0,i.jsx)(s.strong,{children:"DeepSeek Harness Web"})," (",(0,i.jsx)(s.code,{children:'cliId: "dsh-web"'}),") to connect BotMux and the browser to the same DSH Web Host. ",(0,i.jsx)(s.strong,{children:"Take over terminal"})," opens the current session in the native DSH Web UI, where you can continue the conversation. Lark replies follow the turns submitted by BotMux."]}),`
`,(0,i.jsxs)(s.p,{children:["Set ",(0,i.jsx)(s.code,{children:"BOTMUX_DSH_WEB_URL"})," and ",(0,i.jsx)(s.code,{children:"BOTMUX_DSH_WEB_TOKEN_FILE"})," for the BotMux daemon. BotMux submits prompts and follows events through the official DSH Gateway. Install the ",(0,i.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/tree/master/examples/dsh-web",rel:"noopener noreferrer",target:"_blank",children:"navigation plugin"})," for the takeover link and sign in to DSH Web. The Host supplies the model, tools, and credentials and must be able to access the session working directory. BotMux worker file sandboxing and read isolation are unavailable with this runtime."]}),`
`,(0,i.jsxs)(s.h3,{id:"mir-cli-and-the-mcp-bridge",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mir-cli-and-the-mcp-bridge",children:"#"}),"Mir CLI and the MCP Bridge"]}),`
`,(0,i.jsxs)(s.p,{children:["In ",(0,i.jsx)(s.code,{children:"botmux setup"}),", choosing ",(0,i.jsx)(s.strong,{children:"Mira → Mir CLI (local mircli)"})," writes ",(0,i.jsx)(s.code,{children:'cliId: "mir"'}),' (the other item, "Mira App (Web API)", is ',(0,i.jsx)(s.code,{children:'cliId: "mira"'}),"). It runs ",(0,i.jsx)(s.code,{children:"mircli -p --lean"})," locally, so the system user that runs the daemon must have finished Mir CLI sign-in and initialization. The rules are the same on DevBox, macOS and other Linux machines:"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["botmux can find ",(0,i.jsx)(s.code,{children:"mircli"}),", or ",(0,i.jsx)(s.code,{children:"cliPathOverride"})," points to its absolute path."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"~/.mira/config.json"})," already has a ",(0,i.jsx)(s.code,{children:"device_id"})," (usually written by ",(0,i.jsx)(s.code,{children:"mircli mcp --device-id <id>"})," or Mir CLI's own setup)."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"miramcp"})," is in Mir CLI's standard location (e.g. ",(0,i.jsx)(s.code,{children:"~/.local/bin/miramcp"}),"), or ",(0,i.jsx)(s.code,{children:"MIRAMCP_BIN"})," points to it."]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["Before calling ",(0,i.jsx)(s.code,{children:"mircli"})," for a message, botmux tries to start the MCP Bridge:"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"miramcp"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" run"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --device-id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"device_i"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]})})})}),`
`,(0,i.jsxs)(s.p,{children:["If it's already running (checked via ",(0,i.jsx)(s.code,{children:"~/.mira/miramcp/miramcp.pid"})," and local port ",(0,i.jsx)(s.code,{children:"9801"}),"), it isn't started again. To check its status:"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"mircli"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" mcp"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" status"})]})})})}),`
`,(0,i.jsxs)(s.p,{children:["To stop the auto-start, either put this in ",(0,i.jsx)(s.code,{children:"~/.mira/config.json"}),":"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"auto_start_bridge"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})]})})})}),`
`,(0,i.jsx)(s.p,{children:"or disable it for the botmux process only:"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"MIRCLI_AUTO_START_MIRAMCP"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"0"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" botmux"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" start"})]})})})}),`
`,(0,i.jsxs)(s.h3,{id:"atomcode",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#atomcode",children:"#"}),"AtomCode"]}),`
`,(0,i.jsxs)(s.p,{children:["Install and configure the local ",(0,i.jsx)(s.code,{children:"atomcode"})," CLI under the account running the BotMux daemon (for example via ",(0,i.jsx)(s.code,{children:"atomcode login"})," or ",(0,i.jsx)(s.code,{children:"~/.atomcode/config.toml"}),"). Then choose AtomCode in Setup (option ",(0,i.jsx)(s.code,{children:"37"}),") or set ",(0,i.jsx)(s.code,{children:'cliId: "atomcode"'}),"."]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Protocol and resume"}),": BotMux drives ",(0,i.jsx)(s.code,{children:"atomcode --no-telemetry acp"})," through the long-lived ",(0,i.jsx)(s.code,{children:"atomcode-runner"}),", persists the native ACP session ID after ",(0,i.jsx)(s.code,{children:"session/new"}),", and restores subsequent turns via ",(0,i.jsx)(s.code,{children:"session/resume"}),". Local terminal handoff runs ",(0,i.jsx)(s.code,{children:"atomcode resume <id>"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Models and reasoning effort"}),": Model choices are detected dynamically from ",(0,i.jsx)(s.code,{children:"[models.*]"})," and ",(0,i.jsx)(s.code,{children:"[providers.*]"})," in ",(0,i.jsx)(s.code,{children:"~/.atomcode/config.toml"})," (or ",(0,i.jsx)(s.code,{children:"$ATOMCODE_HOME/config.toml"}),"). Reasoning effort supports AtomCode ACP's ",(0,i.jsx)(s.code,{children:"high"})," and ",(0,i.jsx)(s.code,{children:"max"})," tiers (leave unset for AtomCode's default)."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Permissions and interactive forms"}),": When ",(0,i.jsx)(s.code,{children:"disableCliBypass: true"}),", ACP ",(0,i.jsx)(s.code,{children:"session/request_permission"})," and ",(0,i.jsx)(s.code,{children:"elicitation/create"})," requests bridge to interactive Lark cards, and any configured turn execution budget pauses while waiting for a human answer."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Compaction and workflows"}),": Supports the Lark card ",(0,i.jsx)(s.code,{children:"/compact"})," button and ",(0,i.jsx)(s.code,{children:"workflows/v3"})," execution nodes."]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"codebuddy",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#codebuddy",children:"#"}),"CodeBuddy Code"]}),`
`,(0,i.jsxs)(s.p,{children:["Install CodeBuddy Code under the account running the BotMux daemon (",(0,i.jsx)(s.code,{children:"npm i -g @tencent-ai/codebuddy-code"}),"), run ",(0,i.jsx)(s.code,{children:"codebuddy"})," once in a terminal to sign in (or give the daemon environment a ",(0,i.jsx)(s.code,{children:"CODEBUDDY_API_KEY"})," as described in the CodeBuddy docs), then choose CodeBuddy in Setup (option ",(0,i.jsx)(s.code,{children:"38"}),") or set ",(0,i.jsx)(s.code,{children:'cliId: "codebuddy"'}),". In Lark, ",(0,i.jsx)(s.code,{children:"/cli codebuddy"})," or ",(0,i.jsx)(s.code,{children:"/cli cbc"})," switches a session that has not started yet. PTY and tmux sessions have been tested with CodeBuddy Code 2.188.0."]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Sessions and resume"}),": a new session pins CodeBuddy's session ID to the BotMux session ID with ",(0,i.jsx)(s.code,{children:"--session-id"}),", and resume uses ",(0,i.jsx)(s.code,{children:"--resume"})," on that exact session. The local-terminal resume command is ",(0,i.jsx)(s.code,{children:"codebuddy --resume <id>"}),". Transcripts live under ",(0,i.jsx)(s.code,{children:"~/.codebuddy/projects/"})," (or under ",(0,i.jsx)(s.code,{children:"CODEBUDDY_CONFIG_DIR"})," when set)."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Launch flags"}),": ",(0,i.jsx)(s.code,{children:"--dangerously-skip-permissions"})," is passed by default; with ",(0,i.jsx)(s.code,{children:"disableCliBypass: true"})," approvals stay on and only ",(0,i.jsx)(s.code,{children:"botmux send"})," is pre-allowed. BotMux also passes a process-scoped ",(0,i.jsx)(s.code,{children:"--settings"}),' that trusts the working directory (skipping the "trust this folder" dialog without touching your user settings), turns off the composer\'s next-prompt suggestion, and turns on turn-duration records (',(0,i.jsx)(s.code,{children:"showTurnDuration"}),", which BotMux uses to see a turn end)."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Models and reasoning effort"}),": set ",(0,i.jsx)(s.code,{children:"model"})," to an ID listed by ",(0,i.jsx)(s.code,{children:"codebuddy --help"}),", or to a tier alias such as ",(0,i.jsx)(s.code,{children:"default-model"})," / ",(0,i.jsx)(s.code,{children:"deep-model"}),". ",(0,i.jsx)(s.code,{children:"reasoningEffort"})," supports ",(0,i.jsx)(s.code,{children:"low"})," / ",(0,i.jsx)(s.code,{children:"medium"})," / ",(0,i.jsx)(s.code,{children:"high"})," / ",(0,i.jsx)(s.code,{children:"xhigh"})," / ",(0,i.jsx)(s.code,{children:"max"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Replies and interrupting"}),": BotMux reads the final answer from CodeBuddy's session transcript. By default the model still replies with ",(0,i.jsx)(s.code,{children:"botmux send"}),", and the transcript answer is posted if it forgets; auto-forwarding the final reply (",(0,i.jsx)(s.code,{children:'replyDelivery: "transcript"'}),") is supported too, and sessions with no Lark channel (WeCom, the HTTP API) get their answer from the transcript as well. The card's stop button sends Esc to interrupt the current turn (Ctrl+C does not interrupt a CodeBuddy turn). Messages that arrive while the CLI is busy are queued by BotMux and written after the current turn ends."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Skills and file sandbox"}),": BotMux's built-in skills can be installed into ",(0,i.jsx)(s.code,{children:"~/.codebuddy/skills"})," per ",(0,i.jsx)(s.code,{children:"skillInjection"}),". With the file sandbox on, the whole CodeBuddy data directory is bound to the host so sign-in state and transcripts persist."]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"nca",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nca",children:"#"}),"NCA"]}),`
`,(0,i.jsxs)(s.p,{children:["Install and configure the local ",(0,i.jsx)(s.code,{children:"nca"})," CLI under the account running the BotMux daemon and confirm it can answer a prompt. Then choose NCA in Setup or set ",(0,i.jsx)(s.code,{children:'cliId: "nca"'}),". PTY and tmux sessions have been tested with NCA 3.0.20."]}),`
`,(0,i.jsxs)(s.p,{children:["Set ",(0,i.jsx)(s.code,{children:"model"})," to an ID accepted by NCA's native ",(0,i.jsx)(s.code,{children:"/model"})," command. To customize the session directory, set ",(0,i.jsx)(s.code,{children:"NCA_DATA_HOME"})," in the BotMux daemon environment or pass an absolute path such as ",(0,i.jsx)(s.code,{children:"--home /path/to/harness"})," in ",(0,i.jsx)(s.code,{children:"CLI_EXTRA_ARGS"}),". Directory semantics match native NCA: ",(0,i.jsx)(s.code,{children:"NCA_DATA_HOME=X"})," uses ",(0,i.jsx)(s.code,{children:"X/harness"}),", while ",(0,i.jsx)(s.code,{children:"--home X"})," uses ",(0,i.jsx)(s.code,{children:"X"})," directly. The file sandbox binds the native user-data root (",(0,i.jsx)(s.code,{children:"~/.nca"})," by default, or the directory selected by ",(0,i.jsx)(s.code,{children:"NCA_DATA_HOME"}),") plus any additional ",(0,i.jsx)(s.code,{children:"--home"})," harness directory to the host, preserving login state and history while keeping transcripts visible to the bridge. BotMux binds the native thread by matching its submitted messages. After running ",(0,i.jsx)(s.code,{children:"/new"})," in the writable terminal, send a message from Lark to bind the new thread before closing or resuming the session."]}),`
`,(0,i.jsxs)(s.h3,{id:"doubao-cli",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#doubao-cli",children:"#"}),"Doubao CLI"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:'cliId: "doubao"'})," bridges the interactive UI of the local Doubao CLI. Install it and sign in as the same system user first:"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"npm"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -g"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '@bytedance/doubao-cli'"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --registry=https://registry.npmjs.org"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"doubao"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"          # sign in, wait for the input box, then /exit"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" setup"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"    # choose Doubao as the CLI, then the project directory"})]})]})})}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"model"})," is optional; when set, use the name shown in the native ",(0,i.jsx)(s.code,{children:"/model"})," menu. Press ",(0,i.jsx)(s.strong,{children:"Esc"})," in the web terminal to interrupt the current turn. botmux launches it with ",(0,i.jsx)(s.code,{children:"--permission-mode always_allow"})," by default, so keep it to trusted users and projects. See the ",(0,i.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/doubao.en.md",rel:"noopener noreferrer",target:"_blank",children:"Doubao guide"})," for intranet installs and limitations."]}),`
`,(0,i.jsxs)(s.h3,{id:"codex-app-native-questions",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#codex-app-native-questions",children:"#"}),"Codex App native questions"]}),`
`,(0,i.jsxs)(s.p,{children:["In ",(0,i.jsx)(s.code,{children:"codex-app"})," sessions (and ",(0,i.jsx)(s.code,{children:"codex"})," sessions with app-server RPC enabled), when the model calls native ",(0,i.jsx)(s.code,{children:"request_user_input"}),", botmux turns the question into a Lark question card. Pick on the card, or reply with text in the session, and the answer goes back to ",(0,i.jsx)(s.strong,{children:"the same native turn"}),"; no new prompt needed. TRAE RPC uses the same bridge."]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/img/codex-native-user-input-preview.png",alt:"Codex native question card preview"})}),`
`,(0,i.jsx)(s.p,{children:"(Rendered locally from real card JSON; for illustration only.)"}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Answering:"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"All questions in one request share a card, with option descriptions shown per question; a recommended option is never auto-selected, you have to submit it."}),`
`,(0,i.jsx)(s.li,{children:"If the batch contains a free-text question, the whole batch is answered with one text reply in the session."}),`
`,(0,i.jsx)(s.li,{children:"Choice questions need at least two options; secret-input questions and malformed questions fail outright, with no partial answers. Never type passwords or other secrets in chat."}),`
`,(0,i.jsx)(s.li,{children:"Who may answer follows the existing Ask routing and reply permissions."}),`
`]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"Waiting and cancellation:"})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Waits up to one hour. A failed card, timeout, expired card or unrepresentable question interrupts the original turn, so the agent never continues on an empty answer."}),`
`,(0,i.jsx)(s.li,{children:"Waiting is cancelled when the turn ends, the process exits or the session closes; late answers are not delivered."}),`
`,(0,i.jsx)(s.li,{children:"After a daemon restart these requests are not retried or restored."}),`
`]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsxs)(s.strong,{children:["Async questions (",(0,i.jsx)(s.code,{children:"request_user_input_async"}),", ",(0,i.jsx)(s.code,{children:"codex-app"})," and Codex TUI):"]})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"The model can keep working after asking; the card can still be answered after the original turn ends normally. Answers keep the original call ID and question indexes."}),`
`,(0,i.jsxs)(s.li,{children:["With ",(0,i.jsx)(s.code,{children:"codexAppCleanInput"})," on, the original turn still running and steered input supported, the asker's answer joins the original turn directly; otherwise a new turn starts in the same thread. Late answers never join a different task."]}),`
`,(0,i.jsxs)(s.li,{children:["Codex TUI discovers async questions from its rollout and delivers the native ",(0,i.jsx)(s.code,{children:"<send_user_message_question_reply>"})," envelope as a new turn; it does not use the ",(0,i.jsx)(s.code,{children:"codexAppCleanInput"})," steering path."]}),`
`,(0,i.jsx)(s.li,{children:'A card showing "Ended" means the answers were collected, not that the model has read them.'}),`
`,(0,i.jsx)(s.li,{children:"Reply permissions: for human-started turns, the single answerer is locked when the card is registered; scheduled / autonomous turns let members with talk permission (canTalk) answer, while the schedule creator still needs operate permission (canOperate), and silent schedules don't show a card; for doc-comment turns only the original commenter can answer, in a private chat."}),`
`,(0,i.jsxs)(s.li,{children:["With several pending cards, a text answer must ",(0,i.jsx)(s.strong,{children:"quote the target card"}),"; unquoted messages are treated as normal input and you get a hint to disambiguate."]}),`
`,(0,i.jsx)(s.li,{children:"Pending cards are not restored across daemon / runner restarts, and past questions are not resent."}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Not covered by this bridge"}),": Workflow sub-tasks (use ",(0,i.jsx)(s.code,{children:"humanGate"})," / decision nodes), API-only sessions without a Lark channel, plain terminal-paste mode, and the App history viewer. Whether the native tool is available ultimately depends on the Codex version and mode."]}),`
`,(0,i.jsxs)(s.p,{children:["To test: in a normal Codex App session, ask the model to use ",(0,i.jsx)(s.code,{children:"request_user_input"})," for a choice question, check that the card arrives in Lark, then submit and confirm the same turn continues and can repeat your choice."]}),`
`,(0,i.jsxs)(s.h3,{id:"codex-app-steer",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#codex-app-steer",children:"#"}),"Steering a running Codex App turn"]}),`
`,(0,i.jsxs)(s.p,{children:["Only for ",(0,i.jsx)(s.code,{children:'cliId: "codex-app"'})," sessions; on by default with nothing to configure on the Lark side. While Codex App is running a turn, a new message you send in the topic is injected into ",(0,i.jsx)(s.strong,{children:"the current turn"}),' (Codex turn/steer) instead of waiting in the queue. When it lands, the bot replies "Got it — guidance accepted". Handy for "also handle X" or "stop that, do Y instead" mid-task.']}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Only messages sent directly by people steer. Messages from other bots queue until the turn ends (other CLIs do the same) unless ",(0,i.jsx)(s.code,{children:"@steer"})," is the first semantic line of the body (it may follow the recipient @mention, on the same line or the next)."]}),`
`,(0,i.jsx)(s.li,{children:"If it can't be injected (for example, the turn is wrapping up), the message is queued like a normal one; nothing is lost."}),`
`,(0,i.jsxs)(s.li,{children:["Tasks triggered through the HTTP API must pass ",(0,i.jsx)(s.code,{children:"steer: true"})," in ",(0,i.jsx)(s.code,{children:"options"})," explicitly, starting with the first turn; see ",(0,i.jsx)(s.a,{href:"/en/api-task-trigger.html",children:"API task trigger"}),"."]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"claude-osc-7501",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#claude-osc-7501",children:"#"}),"Claude Code busy/idle detection (OSC 7501)"]}),`
`,(0,i.jsx)(s.p,{children:'Automatic, nothing to configure. The Claude Code adapter supports the OSC 7501 program status protocol: as soon as the CLI reports its first valid status, "working / idle" follows that report instead of guessing from the terminal screen, so card status and "turn ended" are more accurate. Until a status arrives, the screen is still used. The Pi and Kimi adapters use the same protocol.'}),`
`,(0,i.jsxs)(s.h2,{id:"adding-a-new-adapter-contributors",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#adding-a-new-adapter-contributors",children:"#"}),"Adding a new adapter (contributors)"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["Create a file under ",(0,i.jsx)(s.code,{children:"src/adapters/cli/"})," implementing the ",(0,i.jsx)(s.code,{children:"CliAdapter"})," interface."]}),`
`,(0,i.jsxs)(s.li,{children:["Add the new ID to the ",(0,i.jsx)(s.code,{children:"CliId"})," union in ",(0,i.jsx)(s.code,{children:"src/adapters/cli/types.ts"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:["Add the import, switch case and export in ",(0,i.jsx)(s.code,{children:"src/adapters/cli/registry.ts"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:["Add a display name to ",(0,i.jsx)(s.code,{children:"CLI_DISPLAY_NAMES"})," in ",(0,i.jsx)(s.code,{children:"src/adapters/cli/display-names.ts"})," (shared by cards, setup and the Dashboard; missing it fails compilation)."]}),`
`,(0,i.jsxs)(s.li,{children:["Add a number to ",(0,i.jsx)(s.code,{children:"CLI_ID_CHOICES"})," in ",(0,i.jsx)(s.code,{children:"src/setup/bot-config-editor.ts"}),", ",(0,i.jsx)(s.strong,{children:"always appended at the end"}),": the numbers are a stable interface for scripted setup, and inserting in the middle makes old scripts silently pick the wrong CLI. The setup menu and Dashboard dropdown follow automatically."]}),`
`,(0,i.jsxs)(s.li,{children:["Update the CLI list in ",(0,i.jsx)(s.code,{children:"README.md"})," and ",(0,i.jsx)(s.code,{children:"README.en.md"}),"."]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["File-sandbox support also needs the CLI's state directories declared correctly; see ",(0,i.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/src/adapters/cli/CLAUDE.md",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.code,{children:"src/adapters/cli/CLAUDE.md"})})," and ",(0,i.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/CONTRIBUTING.md",rel:"noopener noreferrer",target:"_blank",children:"CONTRIBUTING.md"}),"."]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(d,{...e})}):d(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["en%2Fadapters.md"]={toc:[{id:"switching-a-bots-cli",text:"Switching a bot's CLI",depth:2},{id:"supported-clis--agents",text:"Supported CLIs / agents",depth:2},{id:"about-the-model-column",text:"About the `model` column",depth:3},{id:"relay-custom-models",text:"Relay (new Seed release): model candidates and `/modelpin`",depth:3},{id:"gemini-cli-has-been-removed",text:"Gemini CLI has been removed",depth:3},{id:"wrapper--gateway-integration",text:"Wrapper / gateway integration",depth:2},{id:"option-1-a-wrappercli-launch-prefix-recommended",text:"Option 1: a `wrapperCli` launch prefix (recommended)",depth:3},{id:"option-2-your-own-wrapper-script--clipathoverride",text:"Option 2: your own wrapper script + `cliPathOverride`",depth:3},{id:"cursor-agent-local-with-a-custom-model-api",text:"Cursor Agent Local with a custom model API",depth:3},{id:"codex-compatible-distributions",text:"Codex-compatible distributions",depth:2},{id:"codex-instances",text:"Codex multi-account instance pools",depth:3},{id:"remote-agents",text:"API / remote adapters",depth:2},{id:"mira-app",text:"Mira App",depth:3},{id:"riff",text:"riff",depth:3},{id:"mojo",text:"Mojo",depth:3},{id:"remote-runner",text:"Remote Runner",depth:3},{id:"notes-for-specific-clis",text:"Notes for specific CLIs",depth:2},{id:"new-clis",text:"Using the newly added CLIs",depth:3},{id:"traex-auto-model",text:"TraeX automatic model switching (experimental)",depth:3},{id:"pi-execution-progress",text:"Pi execution progress",depth:3},{id:"deepseek-harness-dsh",text:"DeepSeek Harness (dsh)",depth:3},{id:"deepseek-harness-web-dsh-web",text:"DeepSeek Harness Web (dsh-web)",depth:3},{id:"mir-cli-and-the-mcp-bridge",text:"Mir CLI and the MCP Bridge",depth:3},{id:"atomcode",text:"AtomCode",depth:3},{id:"codebuddy",text:"CodeBuddy Code",depth:3},{id:"nca",text:"NCA",depth:3},{id:"doubao-cli",text:"Doubao CLI",depth:3},{id:"codex-app-native-questions",text:"Codex App native questions",depth:3},{id:"codex-app-steer",text:"Steering a running Codex App turn",depth:3},{id:"claude-osc-7501",text:"Claude Code busy/idle detection (OSC 7501)",depth:3},{id:"adding-a-new-adapter-contributors",text:"Adding a new adapter (contributors)",depth:2}],title:"Multi-CLI Adapters",headingTitle:"Multi-CLI Adapters",frontmatter:{}},n.d(s,{},{default:t})}}]);