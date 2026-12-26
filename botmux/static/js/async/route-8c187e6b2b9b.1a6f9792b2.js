"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["2h"],{jT(e,s,d){d.N(s);var r=d.r("A"),i=d.r("R");function c(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"多-cli-适配器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多-cli-适配器",children:"#"}),"多 CLI 适配器"]}),`
`,(0,r.jsxs)(s.p,{children:["botmux 不绑定某一个 AI 编程工具。每个机器人用 ",(0,r.jsx)(s.code,{children:"cliId"})," 指定底层跑哪个 CLI / Agent，适配器负责把飞书消息送进去、把回复带回来。换 CLI 只是改一个字段。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"本地 CLI"}),"：每个会话都是本机上一个真实进程。默认 tmux 后端下可以 ",(0,r.jsx)(s.code,{children:"tmux attach"})," 进去直接看（pty / zellij / herdr 后端另说）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"API / 远端 Agent"}),"：少数适配器（如 Mira App、riff、Remote Runner）不在本机起 CLI 进程，而是调用远端服务。最小配置见 ",(0,r.jsx)(s.a,{href:"#remote-agents",children:"API / 远端适配器"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"这页适合"}),`：想换底层 CLI、接一个新工具，或者想知道某个 CLI 能不能指定模型。
`,(0,r.jsx)(s.strong,{children:"不需要新适配器的情况"}),"：套一层网关 / 启动器（aiden、ttadk、ccr 等）见 ",(0,r.jsx)(s.a,{href:"#%E5%A5%97-wrapper--%E7%BD%91%E5%85%B3%E6%8E%A5%E5%85%A5",children:"套 wrapper / 网关接入"}),"；严格兼容 Codex 的独立发行版见 ",(0,r.jsx)(s.a,{href:"#codex-%E5%85%BC%E5%AE%B9%E5%8F%91%E8%A1%8C%E7%89%88",children:"Codex 兼容发行版"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"怎么给机器人换-cli",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#怎么给机器人换-cli",children:"#"}),"怎么给机器人换 CLI"]}),`
`,(0,r.jsxs)(s.p,{children:["先在",(0,r.jsx)(s.strong,{children:"跑 botmux daemon 的同一个系统用户"}),"下装好目标 CLI，并在终端里手动跑一次、完成它自己的登录。botmux 不会替你登录。然后任选一种方式："]}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"方式"}),(0,r.jsx)(s.th,{children:"怎么做"}),(0,r.jsx)(s.th,{children:"什么时候生效"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux setup"})}),(0,r.jsx)(s.td,{children:"新建或编辑机器人时，在 CLI 菜单里选（同类 CLI 会折成二级菜单，如 Codex / Codex App、TRAE 2.0 / 旧版 Coco）"}),(0,r.jsxs)(s.td,{children:["保存后 ",(0,r.jsx)(s.code,{children:"botmux restart"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Dashboard"}),(0,r.jsx)(s.td,{children:"「Bot 配置 → 常用 → Agent 配置」里选 CLI 和模型，点「保存 Agent 配置」"}),(0,r.jsx)(s.td,{children:"新会话"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"bots.json"})}),(0,r.jsxs)(s.td,{children:["直接改条目里的 ",(0,r.jsx)(s.code,{children:"cliId"}),"，见 ",(0,r.jsx)(s.a,{href:"/bots-json.html",children:"bots.json 配置"})]}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"botmux restart"})," 后的新会话"]})]})]})]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/img/adapters-dashboard-cli-picker.png",alt:"Dashboard 的 Agent 配置：选 CLI 与模型"})}),`
`,(0,r.jsxs)(s.p,{children:["已经在跑的会话不会被中途换掉 CLI：",(0,r.jsx)(s.code,{children:"cliId"}),"、",(0,r.jsx)(s.code,{children:"wrapperCli"}),"、",(0,r.jsx)(s.code,{children:"cliRuntime"})," 在会话创建时就固定了，改完只影响新会话。"]}),`
`,(0,r.jsxs)(s.p,{children:["Dashboard 会检测所选 CLI 能不能找到。它会按你的登录 Shell（Zsh / Bash 的 rc 文件）去找命令，所以只在 ",(0,r.jsx)(s.code,{children:".zshrc"})," 里加了 PATH 的 CLI 也能识别。真的找不到时会给出提示："]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/img/adapters-dashboard-cli-missing.png",alt:"所选 CLI 不可用时的提示"})}),`
`,(0,r.jsxs)(s.p,{children:["macOS 上用 Codex / Codex App 时，如果 PATH 里找不到 ",(0,r.jsx)(s.code,{children:"codex"}),"，botmux 会再找 ChatGPT.app、Codex.app 自带的 ",(0,r.jsx)(s.code,{children:"codex"}),"，依次查看："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"/Applications/ChatGPT.app/Contents/Resources/codex"}),"、",(0,r.jsx)(s.code,{children:"~/Applications/ChatGPT.app/Contents/Resources/codex"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"/Applications/Codex.app/Contents/Resources/codex"}),"、",(0,r.jsx)(s.code,{children:"~/Applications/Codex.app/Contents/Resources/codex"})]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["所以只装了桌面 App 也能直接用。PATH 里有 ",(0,r.jsx)(s.code,{children:"codex"})," 时优先用 PATH 里的；想固定用某一个，就把 ",(0,r.jsx)(s.code,{children:"cliPathOverride"})," 设成它的绝对路径。Linux 上没有这个回退。"]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的-cli--agent",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的-cli--agent",children:"#"}),"支持的 CLI / Agent"]}),`
`,(0,r.jsxs)(s.p,{children:["下表是当前内置的适配器。「默认命令」是 botmux 默认要在 PATH 上找的可执行文件，可以用 ",(0,r.jsx)(s.code,{children:"cliPathOverride"})," 换成绝对路径。权威列表以 ",(0,r.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/src/adapters/cli/registry.ts",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.code,{children:"src/adapters/cli/registry.ts"})})," 为准。"]}),`





























































































































































































































































































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:(0,r.jsx)(s.code,{children:"cliId"})}),(0,r.jsx)(s.th,{children:"CLI / Agent"}),(0,r.jsx)(s.th,{children:"默认命令"}),(0,r.jsx)(s.th,{children:"接入方式"}),(0,r.jsxs)(s.th,{style:{textAlign:"center"},children:["可指定 ",(0,r.jsx)(s.code,{children:"model"})]})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"claude-code"})}),(0,r.jsx)(s.td,{children:"Claude Code（默认）"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"claude"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codex"})}),(0,r.jsx)(s.td,{children:"Codex CLI"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codex"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codex-app"})}),(0,r.jsx)(s.td,{children:"Codex App"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codex"})}),(0,r.jsx)(s.td,{children:"本地进程（app-server 协议）"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"cursor"})}),(0,r.jsx)(s.td,{children:"Cursor（cursor-agent）"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"cursor-agent"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"opencode"})}),(0,r.jsx)(s.td,{children:"OpenCode"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"opencode"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"opencode2"})}),(0,r.jsx)(s.td,{children:"OpenCode 2（beta）"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"opencode2"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"}})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"mimocode"})}),(0,r.jsx)(s.td,{children:"MiMoCode"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"mimo"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"antigravity"})}),(0,r.jsx)(s.td,{children:"Antigravity"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"agy"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"copilot"})}),(0,r.jsx)(s.td,{children:"GitHub Copilot"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"copilot"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"grok"})}),(0,r.jsx)(s.td,{children:"Grok Build"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"grok"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"kimi"})}),(0,r.jsx)(s.td,{children:"Kimi Code"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"kimi"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"kiro-cli"})}),(0,r.jsx)(s.td,{children:"Kiro"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"kiro-cli"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"}})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"reasonix"})}),(0,r.jsx)(s.td,{children:"Reasonix"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"reasonix"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"zcode"})}),(0,r.jsx)(s.td,{children:"ZCode"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"zcode"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"doubao"})}),(0,r.jsxs)(s.td,{children:["Doubao CLI（见 ",(0,r.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/doubao.md",rel:"noopener noreferrer",target:"_blank",children:"Doubao 使用指南"}),"）"]}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"doubao"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"nca"})}),(0,r.jsx)(s.td,{children:"NCA"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"nca"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"atomcode"})}),(0,r.jsxs)(s.td,{children:["AtomCode（通过 ",(0,r.jsx)(s.code,{children:"atomcode acp"})," 常驻 runner 接入）"]}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"atomcode"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codebuddy"})}),(0,r.jsxs)(s.td,{children:["CodeBuddy Code（npm ",(0,r.jsx)(s.code,{children:"@tencent-ai/codebuddy-code"}),"）"]}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codebuddy"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"onlyloops"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"https://github.com/onlyloops/onlyloops",rel:"noopener noreferrer",target:"_blank",children:"OnlyLoops"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"onlyloops"})}),(0,r.jsx)(s.td,{children:"本地进程（ACP v1）"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"pi"})}),(0,r.jsx)(s.td,{children:"Pi"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"pi"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"oh-my-pi"})}),(0,r.jsx)(s.td,{children:"Oh My Pi（Pi 的分支）"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"omp"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"aiden"})}),(0,r.jsx)(s.td,{children:"Aiden（原生 agent）"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"aiden"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"}})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"traex"})}),(0,r.jsx)(s.td,{children:"TRAE CLI 2.0（traex）"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"traex"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"coco"})}),(0,r.jsx)(s.td,{children:"TRAE CLI 1.0 / CoCo（旧版，已停止维护；需 ≥ 0.120.32）"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"coco"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"mtr"})}),(0,r.jsx)(s.td,{children:"MTR"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"mtr"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"}})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"hermes"})}),(0,r.jsx)(s.td,{children:"Hermes"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"hermes"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"}})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"ebsd"})}),(0,r.jsxs)(s.td,{children:["EBSD（需配置文件凭证，见 ",(0,r.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/ebsd.md",rel:"noopener noreferrer",target:"_blank",children:"配置说明"}),"）"]}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"ebsd"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"}})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codem"})}),(0,r.jsxs)(s.td,{children:["CodeM（见 ",(0,r.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/codem.md",rel:"noopener noreferrer",target:"_blank",children:"CodeM 说明"}),"）"]}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codem"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"minimax"})}),(0,r.jsxs)(s.td,{children:["MiniMax Code / mcode（见 ",(0,r.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/minimax-code.md",rel:"noopener noreferrer",target:"_blank",children:"MiniMax Code 说明"}),"）"]}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"mcode"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"genius"})}),(0,r.jsx)(s.td,{children:"Genius"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"genius"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"seed"})}),(0,r.jsx)(s.td,{children:"Seed（Claude Code 分支）"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"seed"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"relay"})}),(0,r.jsx)(s.td,{children:"Relay（Seed 新版）"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"relay"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"dsh"})}),(0,r.jsxs)(s.td,{children:["DeepSeek Harness（见 ",(0,r.jsx)(s.a,{href:"#deepseek-harnessdsh",children:"下文"}),"）"]}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"dsh"})}),(0,r.jsx)(s.td,{children:"本地进程（SDK JSON-RPC）"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"dsh-web"})}),(0,r.jsxs)(s.td,{children:["DeepSeek Harness Web（见 ",(0,r.jsx)(s.a,{href:"#deepseek-harness-webdsh-web",children:"下文"}),"）"]}),(0,r.jsx)(s.td,{children:"DSH Web Host"}),(0,r.jsx)(s.td,{children:"官方 API Gateway（共享会话）"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"mir"})}),(0,r.jsxs)(s.td,{children:["Mir CLI（本地 mircli，见 ",(0,r.jsx)(s.a,{href:"#mir-cli-%E4%B8%8E-mcp-bridge",children:"下文"}),"）"]}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"mircli"})}),(0,r.jsx)(s.td,{children:"本地进程"}),(0,r.jsx)(s.td,{style:{textAlign:"center"}})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"mira"})}),(0,r.jsx)(s.td,{children:"Mira App"}),(0,r.jsx)(s.td,{children:"无"}),(0,r.jsx)(s.td,{children:"API / 远端"}),(0,r.jsx)(s.td,{style:{textAlign:"center"}})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"riff"})}),(0,r.jsx)(s.td,{children:"riff"}),(0,r.jsx)(s.td,{children:"无"}),(0,r.jsx)(s.td,{children:"云 Agent（API）"}),(0,r.jsx)(s.td,{style:{textAlign:"center"}})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"mojo"})}),(0,r.jsx)(s.td,{children:"Mojo"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"mojo"})}),(0,r.jsx)(s.td,{children:"API 驱动（宿主机执行 / 云沙箱）"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"remote-runner"})}),(0,r.jsxs)(s.td,{children:["通用远端 Runner（见 ",(0,r.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/remote-runner.md",rel:"noopener noreferrer",target:"_blank",children:"协议说明"}),"）"]}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux-remote-runner"})}),(0,r.jsx)(s.td,{children:"远端协议"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"关于-model-这一列",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于-model-这一列",children:"#"}),"关于 ",(0,r.jsx)(s.code,{children:"model"})," 这一列"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["✅ 表示启动时真的会把模型带给 CLI。这样你可以在 ",(0,r.jsx)(s.code,{children:"bots.json"})," / Dashboard 里给机器人设默认模型，或者在新话题第一条消息里用 ",(0,r.jsx)(s.code,{children:"/t … /model <模型>"})," 临时指定（见 ",(0,r.jsx)(s.a,{href:"/slash-commands.html",children:"斜杠命令"}),"）。"]}),`
`,(0,r.jsxs)(s.li,{children:["没有 ✅ 的 CLI，模型由 CLI 自己的配置或界面决定。这时 ",(0,r.jsx)(s.code,{children:"model"})," 字段会被忽略，话题指令头里的 ",(0,r.jsx)(s.code,{children:"/model"})," 会被直接拒绝，不会悄悄失效。"]}),`
`,(0,r.jsxs)(s.li,{children:["riff 例外：它的模型只从机器人的 ",(0,r.jsx)(s.code,{children:"riff"})," 配置块读取，不看 ",(0,r.jsx)(s.code,{children:"model"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["有些 CLI 支持指定模型，但没有内置候选列表（如 Seed、Relay、Pi），setup 不会弹模型选择，需要时手填，或在 CLI 里用原生 ",(0,r.jsx)(s.code,{children:"/model"})," 切。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"relay-custom-models",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#relay-custom-models",children:"#"}),"Relay（Seed 新版）的模型候选与 ",(0,r.jsx)(s.code,{children:"/modelpin"})]}),`
`,(0,r.jsxs)(s.p,{children:["Relay（",(0,r.jsx)(s.code,{children:'cliId: "relay"'}),"）是 Seed 的新版 Claude Code 分支，模型由你接入的网关公布，适配器本身不内置候选列表。因此 ",(0,r.jsx)(s.code,{children:"botmux setup"})," 不会为它弹模型下拉；普通受管 Relay 话题里打开 ",(0,r.jsx)(s.code,{children:"/models"}),"，在没有配置候选时也可能只看到一张空卡。这不是切换逻辑故障：Relay 的启动路径确实会把 ",(0,r.jsx)(s.code,{children:"model"})," 带给 CLI（见上表 ✅），只是 botmux 无从得知网关公布了哪些模型 ID。"]}),`
`,(0,r.jsxs)(s.p,{children:["想让飞书里的 ",(0,r.jsx)(s.code,{children:"/models"})," 下拉直接可选，在机器人配置里同时写默认 ",(0,r.jsx)(s.code,{children:"model"})," 和候选列表 ",(0,r.jsx)(s.code,{children:"customModels"}),"："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "relay"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "model_api/your-default-model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "customModels"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "model_api/your-default-model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "model_api/your-other-model"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  ]"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"两个字段职责不同，不要混为一谈："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"model"})," 是这个 Bot 的",(0,r.jsx)(s.strong,{children:"默认启动模型"}),"，启动 Relay 时作为模型参数传入；新话题首轮指令头里的 ",(0,r.jsx)(s.code,{children:"/model <ID>"})," 也是覆盖这条启动模型。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"customModels"})," 只是飞书模型菜单的",(0,r.jsx)(s.strong,{children:"候选列表"}),"，按配置顺序排在目录前面，不会改变默认模型。它最多 50 项，ID 区分大小写、最长 64 字符，以 ASCII 字母或数字开头，可包含 ",(0,r.jsx)(s.code,{children:"."}),"、",(0,r.jsx)(s.code,{children:"_"}),"、",(0,r.jsx)(s.code,{children:":"}),"、",(0,r.jsx)(s.code,{children:"/"}),"、",(0,r.jsx)(s.code,{children:"-"}),"；完整规则见 ",(0,r.jsx)(s.a,{href:"/bots-json.html",children:"bots.json"}),"。列表里的 ID 是否真的可调用，仍由 Relay 和网关校验，botmux 不硬编码任何网关模型。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["只想在某个话题里临时固定模型、不改 Bot 配置时，直接在该话题内发送 ",(0,r.jsx)(s.code,{children:"/modelpin <模型 ID>"}),"（可再附推理强度）。ID 填网关公布的完整 ID，支持含 ",(0,r.jsx)(s.code,{children:"/"})," 的形式（例如 ",(0,r.jsx)(s.code,{children:"model_api/seed-serving-..."}),"）。固定写入话题 pin：会话空闲时会重启 CLI 并保留对话上下文，忙碌时保存为下次启动设置；命令完整语义见 ",(0,r.jsx)(s.a,{href:"/slash-commands.html",children:"斜杠命令"}),"。若同时设置了 ",(0,r.jsx)(s.code,{children:"customModelsOnly: true"}),"，",(0,r.jsx)(s.code,{children:"/modelpin"})," 也只能固定 ",(0,r.jsx)(s.code,{children:"customModels"})," 名单内的 ID。"]}),`
`,(0,r.jsx)(s.p,{children:"空卡上的指引按会话形态区分："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"普通受管 Relay 话题"}),"（会话冻结形态与 Bot 配置一致）：空卡提示在话题内用 ",(0,r.jsx)(s.code,{children:"/modelpin <模型 ID>"})," 固定；配置了 ",(0,r.jsx)(s.code,{children:"customModels"})," 后，卡片下拉会列出这些候选（复现验证：空配置时卡片无选项，加入两项 ",(0,r.jsx)(s.code,{children:"customModels"})," 后下拉出现两项）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"接管话题"}),"（用 ",(0,r.jsx)(s.code,{children:"/adopt"})," 接入本机已有的 CLI 会话）或由独立配置 / 启动器拉起的 Relay：Bot 的 ",(0,r.jsx)(s.code,{children:"customModels"})," 不继承到这类会话，空卡仍提示在终端内使用原生 ",(0,r.jsx)(s.code,{children:"/model"}),"，切换逻辑不变。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["手改 ",(0,r.jsx)(s.code,{children:"bots.json"})," 后，daemon 的周期核对会自动接入（约 30 秒内）；想立即生效可执行 ",(0,r.jsx)(s.code,{children:"botmux restart"}),"。新候选对之后打开的 ",(0,r.jsx)(s.code,{children:"/models"})," 卡片生效，已发出的旧卡片不会刷新。"]}),`
`,(0,r.jsxs)(s.h3,{id:"gemini-cli-已下线",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#gemini-cli-已下线",children:"#"}),"Gemini CLI 已下线"]}),`
`,(0,r.jsxs)(s.p,{children:["上游已停止维护 Gemini CLI，botmux 移除了 ",(0,r.jsx)(s.code,{children:"gemini"})," 适配器，Dashboard 和 ",(0,r.jsx)(s.code,{children:"botmux setup"})," 不再提供它。替代品是 ",(0,r.jsx)(s.code,{children:"antigravity"}),"（Antigravity，命令 ",(0,r.jsx)(s.code,{children:"agy"}),"）。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"bots.json"})," 里还写着 ",(0,r.jsx)(s.code,{children:'cliId: "gemini"'})," 的机器人会",(0,r.jsx)(s.strong,{children:"拒绝启动"}),"，并提示改成 ",(0,r.jsx)(s.code,{children:'"antigravity"'}),"。其它机器人照常运行。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["脚本化 setup 里原来代表 Gemini 的序号 ",(0,r.jsx)(s.code,{children:"6"})," 现在会报错，不会改选成别的 CLI。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"迁移步骤："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["装好 ",(0,r.jsx)(s.code,{children:"agy"}),"，用 Google 账号登录；或者不登录，改用 Gemini API key：在 ",(0,r.jsx)(s.code,{children:"~/.gemini/antigravity-cli/settings.json"})," 里写 ",(0,r.jsx)(s.code,{children:'"modelProvider": "gemini"'}),"，并设置 ",(0,r.jsx)(s.code,{children:"GEMINI_API_KEY"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["把 ",(0,r.jsx)(s.code,{children:"cliId"})," 改成 ",(0,r.jsx)(s.code,{children:'"antigravity"'}),"（直接改 ",(0,r.jsx)(s.code,{children:"bots.json"}),"，或用 ",(0,r.jsx)(s.code,{children:"botmux setup"})," 改这个机器人的 CLI）。"]}),`
`,(0,r.jsxs)(s.li,{children:["删掉或重配 Gemini 专属设置：",(0,r.jsx)(s.code,{children:"cliPathOverride"})," / ",(0,r.jsx)(s.code,{children:"wrapperCli"}),"（如 ",(0,r.jsx)(s.code,{children:"ttadk gemini"}),"）、Gemini 的 ",(0,r.jsx)(s.code,{children:"model"})," 名、",(0,r.jsx)(s.code,{children:"GEMINI_CLI_HOME"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"botmux restart"}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"这个机器人没启动时，Dashboard 只能显示原因，不能在那里保存它的配置。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"套-wrapper--网关接入",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#套-wrapper--网关接入",children:"#"}),"套 wrapper / 网关接入"]}),`
`,(0,r.jsxs)(s.p,{children:["很多时候你不是直接跑原生 CLI，而是套一层网关或启动器（内网代理 + SSO、模型路由等）。这时",(0,r.jsx)(s.strong,{children:"不需要新适配器"}),"：",(0,r.jsx)(s.code,{children:"cliId"})," 仍填底层真实的 CLI（",(0,r.jsx)(s.code,{children:"claude-code"}),"、",(0,r.jsx)(s.code,{children:"codex"})," …），只改启动入口。适配器的回复回收、恢复会话、hook 等机制照常工作。"]}),`
`,(0,r.jsxs)(s.h3,{id:"方式一wrappercli-启动前缀推荐",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#方式一wrappercli-启动前缀推荐",children:"#"}),"方式一：",(0,r.jsx)(s.code,{children:"wrapperCli"})," 启动前缀（推荐）"]}),`
`,(0,r.jsxs)(s.p,{children:["在机器人配置里写 ",(0,r.jsx)(s.code,{children:"wrapperCli"}),"，botmux 启动时会把命令拼成 ",(0,r.jsx)(s.code,{children:"<wrapperCli> <CLI 参数>"}),"。不用写脚本，跨系统都能用。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "claude-code"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "wrapperCli"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "aiden x claude"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"botmux setup"})," 和 Dashboard 的 CLI 菜单已经内置了常见组合，选中即自动填好："]}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"菜单项"}),(0,r.jsx)(s.th,{children:(0,r.jsx)(s.code,{children:"cliId"})}),(0,r.jsx)(s.th,{children:(0,r.jsx)(s.code,{children:"wrapperCli"})})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Aiden × Claude / Aiden × Codex"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"claude-code"})," / ",(0,r.jsx)(s.code,{children:"codex"})]}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"aiden x claude"})," / ",(0,r.jsx)(s.code,{children:"aiden x codex"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"CJADK × Claude / CJADK × Codex"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"claude-code"})," / ",(0,r.jsx)(s.code,{children:"codex"})]}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"cjadk claude"})," / ",(0,r.jsx)(s.code,{children:"cjadk codex"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"TTADK × Claude / Codex / OpenCode / CoCo / Cursor"}),(0,r.jsx)(s.td,{children:"对应 CLI"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"ttadk claude"})," 等"]})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"几点说明："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["第一个词按 PATH 查找，并取代该 CLI 的默认命令；设了 ",(0,r.jsx)(s.code,{children:"wrapperCli"})," 后 ",(0,r.jsx)(s.code,{children:"cliPathOverride"})," 不再生效。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"aiden x claude"})," 不接受 botmux 注入的 ",(0,r.jsx)(s.code,{children:"--settings"}),"，botmux 会自动去掉；其它启动器原样透传。"]}),`
`,(0,r.jsxs)(s.li,{children:["TTADK 组合的模型取机器人的 ",(0,r.jsx)(s.code,{children:"model"})," 字段，由 botmux 作为 ",(0,r.jsx)(s.code,{children:"ttadk -m <模型>"})," 传入，不填时默认 ",(0,r.jsx)(s.code,{children:"glm-5.1"}),"（TTADK × CoCo 不接受模型）。"]}),`
`,(0,r.jsxs)(s.li,{children:["也能承载 ",(0,r.jsx)(s.code,{children:"ccr"})," 等任意启动器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"wrapperCli"})," 不能和 ",(0,r.jsx)(s.code,{children:"cliRuntime"})," 同时用。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"方式二自写-wrapper-脚本--clipathoverride",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#方式二自写-wrapper-脚本--clipathoverride",children:"#"}),"方式二：自写 wrapper 脚本 + ",(0,r.jsx)(s.code,{children:"cliPathOverride"})]}),`
`,(0,r.jsx)(s.p,{children:"启动逻辑比较复杂（要改环境变量、剥参数、强套 PTY 等）时，写一个脚本："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"先登录网关"}),"（一次性）：用跑 daemon 的同一系统用户完成 SSO 登录。token 过期会弹交互登录卡住终端，注意保持登录态。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"写脚本"}),"放到 ",(0,r.jsx)(s.code,{children:"~/.botmux/bin/"}),"，把 botmux 传来的参数透传给真实 CLI。有的网关拒收 ",(0,r.jsx)(s.code,{children:"--settings"}),"，要在脚本里剥掉。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"chmod +x"})}),"（最容易漏）。没有可执行位会 ",(0,r.jsx)(s.code,{children:"EACCES"}),"，CLI 一起来就退出，机器人反复重启。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"直接执行脚本验证"}),"：",(0,r.jsx)(s.code,{children:"~/.botmux/bin/xxx --version"}),"。别用 ",(0,r.jsx)(s.code,{children:"bash xxx"})," 测，那样不需要可执行位，会掩盖第 3 步的问题。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.code,{children:"bots.json"})," 里把 ",(0,r.jsx)(s.code,{children:"cliPathOverride"})," 设成脚本的",(0,r.jsx)(s.strong,{children:"绝对路径"}),"（别用 ",(0,r.jsx)(s.code,{children:"~"}),"），然后 ",(0,r.jsx)(s.code,{children:"botmux restart"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["各网关的具体脚本以对应团队发布的文档为准。MTR 是社区贡献，安装命令 ",(0,r.jsx)(s.code,{children:"npm i -g @metamove-code/mtr-cli@latest"}),"。"]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["排查 wrapper 问题：",(0,r.jsx)(s.code,{children:"botmux logs"})," 里找 ",(0,r.jsx)(s.code,{children:"Spawning fresh CLI:"})," 那一行，把完整命令复制出来在终端手动跑一遍，基本能定位是权限、参数还是登录态的问题。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"cursor-agent-local-接入自定义模型-api",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cursor-agent-local-接入自定义模型-api",children:"#"}),"Cursor Agent Local 接入自定义模型 API"]}),`
`,(0,r.jsxs)(s.p,{children:["如果你能获取 Cursor Agent Local，保留 ",(0,r.jsx)(s.code,{children:'cliId: "cursor"'}),"，把 ",(0,r.jsx)(s.code,{children:"cliPathOverride"})," 指向可执行启动脚本。下面以本地 OpenAI 兼容网关为例，已用 ",(0,r.jsx)(s.code,{children:"cursor-agent-local"})," 版本 ",(0,r.jsx)(s.code,{children:"2026.11.22-e9042b2"})," 验证。此配置需要单独的 Agent Local 可执行文件。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"sh",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"#!/bin/sh"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -eu"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" CURSOR_LOCAL_AGENT_BASE_URL"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"http://127.0.0.1:8080/v1"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "${CURSOR_LOCAL_AGENT_API_KEY'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":?"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'请通过启动环境注入限权的本地网关令牌}"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" CURSOR_LOCAL_AGENT_API_KEY"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" CURSOR_CONFIG_DIR"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"$HOME/.cursor"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" CURSOR_DATA_DIR"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"$HOME/.cursor"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"exec"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /path/to/cursor-agent-local"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --authless"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --disable-auto-update"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$@"'})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["将上游模型密钥保存在网关内。通过服务的密钥配置给启动脚本传入限权的本地网关令牌。如果机器人使用",(0,r.jsx)(s.a,{href:"/bots-json.html#strict-env",children:"严格环境变量模式"}),"过滤该环境，在允许列表加入 ",(0,r.jsx)(s.code,{children:"CURSOR_LOCAL_AGENT_API_KEY"}),"。使用 Chat Completions 时，网关需提供 ",(0,r.jsx)(s.code,{children:"GET /v1/models"})," 和流式 ",(0,r.jsx)(s.code,{children:"POST /v1/chat/completions"}),"。使用工作区工具时，网关还需支持流式工具调用。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cursor"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliPathOverride"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/path/to/cursor-local-launcher"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "gateway-model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "customModels"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"gateway-model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"model"})," 填写网关公布的模型 ID。",(0,r.jsx)(s.code,{children:"customModels"})," 可以把网关模型加入飞书选择器。网关负责校验允许使用的模型。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"图片附件。"})," Botmux 将本地文件路径传给 Cursor。Agent Local ",(0,r.jsx)(s.code,{children:"2026.11.22-e9042b2"})," 使用 Chat Completions 时，",(0,r.jsx)(s.code,{children:"Read"})," 成功读取 PNG 后，下一次请求中的工具结果可能是纯文本 ",(0,r.jsx)(s.code,{children:"Read image file: <path>"}),"。如果请求仅以路径表示这张附件，即使模型支持视觉，也收不到附件的像素。"]}),`
`,(0,r.jsxs)(s.p,{children:["可以在新会话的首条消息附上一张只在画面中写有随机测试码的 PNG，请机器人使用 ",(0,r.jsx)(s.code,{children:"Read"})," 逐字转录。如果查看 Chat Completions 流量，请检查紧跟 ",(0,r.jsx)(s.code,{children:"Read"})," 的那条请求是否含有承载这张图片的 ",(0,r.jsx)(s.code,{children:"image_url"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["如果网关只收到附件路径，可以在已有的 tmux 会话中直接给 Cursor 附上图片。在 Cursor 输入框键入问题和一个空格，再粘贴 Cursor 所在机器上带引号的 PNG 绝对路径（例如 ",(0,r.jsx)(s.code,{children:'"/path/to/screenshot.png"'}),"），然后按回车。实测版本会在用户消息中发送 ",(0,r.jsx)(s.code,{children:"image_url"}),"。如果只能使用飞书，可在消息中贴出相关文字或描述需要分析的画面细节。"]}),`
`,(0,r.jsxs)(s.p,{children:["如果网关和模型支持 Anthropic Messages 的工具结果携带图片，实测版本也可以通过该协议发送 PNG 数据。将网关基地址设为以 ",(0,r.jsx)(s.code,{children:"/v1"})," 结尾，并提供流式 ",(0,r.jsx)(s.code,{children:"POST /v1/messages"}),"。在 ",(0,r.jsx)(s.code,{children:"GET /v1/models"})," 中为 ",(0,r.jsx)(s.code,{children:"bots.json"})," 配置的模型公布 ",(0,r.jsx)(s.code,{children:'api_types: ["anthropic_messages"]'}),"。Agent Local 发现模型时使用 bearer token，请求 Messages 时把同一网关令牌放在 ",(0,r.jsx)(s.code,{children:"x-api-key"})," 中。换一个测试码在新会话中复测，并检查 ",(0,r.jsx)(s.code,{children:"tool_result.content"})," 中是否有 ",(0,r.jsx)(s.code,{children:"image"})," 数据块。"]}),`
`,(0,r.jsxs)(s.p,{children:["Botmux 从守护进程用户的 ",(0,r.jsx)(s.code,{children:"~/.cursor"})," 读取会话记录。启动脚本使用同一服务账号，并将数据目录设到这里。如果 Linux 进程保护导致 Botmux 无法发现会话记录，已验证的版本支持在启动脚本中设置 ",(0,r.jsx)(s.code,{children:"CURSOR_AGENT_ALLOW_PROCESS_INSPECTION=1"}),"。这会允许同一用户下的进程检查，仅在需要时启用，并使用专用服务账号。"]}),`
`,(0,r.jsxs)(s.h2,{id:"codex-兼容发行版",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#codex-兼容发行版",children:"#"}),"Codex 兼容发行版"]}),`
`,(0,r.jsxs)(s.p,{children:["如果你用的是",(0,r.jsx)(s.strong,{children:"严格兼容 Codex"})," 的独立发行版，用 ",(0,r.jsx)(s.code,{children:'cliId: "codex"'})," + ",(0,r.jsx)(s.code,{children:"cliRuntime"}),"：",(0,r.jsx)(s.code,{children:"cliId"})," 选 Codex 协议适配器，",(0,r.jsx)(s.code,{children:"cliRuntime"})," 指定真正运行、独立发版的二进制。这样它能复用模型参数、恢复会话、空闲检测和 Codex RPC，又不会被当成官方 Codex 去检查版本。"]}),`
`,(0,r.jsx)(s.p,{children:"「严格兼容」指：接受 botmux 传给 Codex 的参数，交互状态和 rollout / resume 语义相同，认证和 home 目录布局也兼容。如果它改了参数、界面状态机、会话存储或协议，就应该贡献一个真正的适配器。"}),`
`,(0,r.jsx)(s.p,{children:"Dashboard 的「Codex 运行时」可以直接切到「自定义兼容版」，填可执行文件和更新来源："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/img/codex-compatible-runtime-dashboard.png",alt:"Dashboard 配置 Codex 兼容发行版"})}),`
`,(0,r.jsxs)(s.p,{children:["完整字段与更新来源见 ",(0,r.jsx)(s.a,{href:"/bots-json.html#codex-runtime",children:"bots.json 的 Codex 兼容发行版章节"}),"。旧的 ",(0,r.jsx)(s.code,{children:"cliPathOverride"})," 写法继续可用，但不会自动开启需要明确兼容声明的 Codex RPC 能力。"]}),`
`,(0,r.jsxs)(s.h3,{id:"codex-instances",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#codex-instances",children:"#"}),"Codex 多账号与实例池"]}),`
`,(0,r.jsxs)(s.p,{children:["同一个 Bot 可以通过 ",(0,r.jsx)(s.code,{children:"codexInstancePool"})," 配置多个 Codex 登录目录，并按静态权重分配给普通新会话；后续消息、失败重试和冷恢复沿用已保存的实例，不重新抽签。配置约束、初始化与登录命令、恢复语义见",(0,r.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/codex-instances.md",rel:"noopener noreferrer",target:"_blank",children:"会话级 Codex 实例"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"remote-agents",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#remote-agents",children:"#"}),"API / 远端适配器"]}),`
`,(0,r.jsxs)(s.p,{children:["下面四种适配器的 Agent 不跑在本机终端里。",(0,r.jsx)(s.code,{children:"riff"}),"、",(0,r.jsx)(s.code,{children:"mojo"}),"、",(0,r.jsx)(s.code,{children:"remote-runner"})," 会自动配上同名的会话后端，不用再写 ",(0,r.jsx)(s.code,{children:"backendType"}),"。"]}),`






























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:(0,r.jsx)(s.code,{children:"cliId"})}),(0,r.jsx)(s.th,{children:"最小配置"}),(0,r.jsx)(s.th,{children:"登录方式"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"mira"})}),(0,r.jsxs)(s.td,{children:["只写 ",(0,r.jsx)(s.code,{children:"cliId"})]}),(0,r.jsx)(s.td,{children:"读本机 Mira.app 的登录 Cookie"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"riff"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"cliId"})," + ",(0,r.jsx)(s.code,{children:"riff.baseUrl"})]}),(0,r.jsx)(s.td,{children:"JWT，或本机 ByteCloud 登录态"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"mojo"})}),(0,r.jsxs)(s.td,{children:["只写 ",(0,r.jsx)(s.code,{children:"cliId"}),"，",(0,r.jsx)(s.code,{children:"mojo"})," 在 PATH 上"]}),(0,r.jsxs)(s.td,{children:["本机 ",(0,r.jsx)(s.code,{children:"mojo auth login"}),"，或注入 JWT"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"remote-runner"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"cliId"}),"，provider 不叫 ",(0,r.jsx)(s.code,{children:"botmux-remote-runner"})," 时加 ",(0,r.jsx)(s.code,{children:"cliPathOverride"})]}),(0,r.jsx)(s.td,{children:"由 provider 自己负责"})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"mira-app",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mira-app",children:"#"}),"Mira App"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"botmux setup"})," 里选 ",(0,r.jsx)(s.strong,{children:"Mira → Mira App（Web API）"}),"，写成 ",(0,r.jsx)(s.code,{children:'cliId: "mira"'}),"。botmux 用内置 runner 调 Mira 的 Web API，不需要装 CLI。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{ "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"cliId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "mira"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]})})})}),`
`,(0,r.jsx)(s.p,{children:"登录："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["默认在 macOS 上打开 Mira.app 并登录。botmux 用 ",(0,r.jsx)(s.code,{children:"sqlite3"})," 命令读 ",(0,r.jsx)(s.code,{children:"~/Library/Application Support/mira/Cookies"})," 里的 ",(0,r.jsx)(s.code,{children:"mira_session"}),"，所以本机要有 ",(0,r.jsx)(s.code,{children:"sqlite3"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["不在 macOS 上，或 Cookie 在别的位置：在 daemon 环境或机器人的 ",(0,r.jsx)(s.code,{children:"env"})," 里设置 ",(0,r.jsx)(s.code,{children:"MIRA_COOKIE_HEADER"}),"（完整 Cookie 头）或 ",(0,r.jsx)(s.code,{children:"MIRA_SESSION"}),"（只填 ",(0,r.jsx)(s.code,{children:"mira_session"})," 的值），也可以用 ",(0,r.jsx)(s.code,{children:"MIRA_COOKIE_DB"})," 指向 Cookie 库。这些是登录凭据，别发到群里。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["找不到 Cookie 时会报「Open Mira.app and sign in」。模型不看 ",(0,r.jsx)(s.code,{children:"model"})," 字段，跟随 Mira 自己的设置。本地 Mir CLI 是另一个适配器，见 ",(0,r.jsx)(s.a,{href:"#mir-cli-%E4%B8%8E-mcp-bridge",children:"Mir CLI 与 MCP Bridge"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"riff",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#riff",children:"#"}),"riff"]}),`
`,(0,r.jsxs)(s.p,{children:["riff 在云端沙箱里跑 Agent，本机不用装 CLI。",(0,r.jsx)(s.code,{children:"riff.baseUrl"})," 必填，填你所在环境的 riff 服务地址："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "riff"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "riff"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"baseUrl"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://riff.example.internal"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"也可以在 Dashboard 的「Agent 配置」里把 CLI 选成 Riff，在出现的「Riff 后端配置」面板里填。常用的可选字段："}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"字段"}),(0,r.jsx)(s.th,{children:"说明"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"model"})}),(0,r.jsxs)(s.td,{children:["沙箱里用的模型；留空走 riff 默认。机器人顶层的 ",(0,r.jsx)(s.code,{children:"model"})," 对 riff 无效"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"reasoningEffort"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"low"})," / ",(0,r.jsx)(s.code,{children:"medium"})," / ",(0,r.jsx)(s.code,{children:"high"})," / ",(0,r.jsx)(s.code,{children:"xhigh"}),"，留空走默认"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"sandboxCluster"})}),(0,r.jsxs)(s.td,{children:["新任务用的沙箱资源池：",(0,r.jsx)(s.code,{children:"boe"})," 或 ",(0,r.jsx)(s.code,{children:"cn"})]})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"登录（每次调用 riff 时按顺序取 JWT）："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"riff.jwt"})," 直接写 token。不推荐：明文保存，而且时效短。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"riff.jwtEnv"})," 指定的环境变量，默认 ",(0,r.jsx)(s.code,{children:"RIFF_JWT"}),"。要在 daemon 的启动环境里设置并自己续期。"]}),`
`,(0,r.jsx)(s.li,{children:"都不填（推荐）：在跑 daemon 的机器上用同一系统用户登录一次 ByteCloud 系 CLI，botmux 自动读它写在本机的登录态，过期的会跳过。"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["报 401 时，在 daemon 机器上重新登录一次就行，不用重启。riff 只能在机器人级配置，不能在话题里用 ",(0,r.jsx)(s.code,{children:"/t"})," 临时切过去。"]}),`
`,(0,r.jsxs)(s.h3,{id:"mojo",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mojo",children:"#"}),"Mojo"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"mojo"})," 在 PATH 上、并且在本机登录过时，只写 ",(0,r.jsx)(s.code,{children:"cliId"})," 就能用："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{ "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"cliId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "mojo"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]})})})}),`
`,(0,r.jsx)(s.p,{children:"登录二选一："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["用跑 daemon 的同一系统用户执行 ",(0,r.jsx)(s.code,{children:"mojo auth login"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["注入 JWT：",(0,r.jsx)(s.code,{children:"mojo.jwt"})," 直接写 token，或用 ",(0,r.jsx)(s.code,{children:"mojo.jwtEnv"})," 指定读哪个环境变量（默认 ",(0,r.jsx)(s.code,{children:"X_JWT_TOKEN"}),"）。注入的 JWT 优先于本机登录态。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["工具默认在本机执行；设 ",(0,r.jsx)(s.code,{children:"mojo.cloud: true"})," 改为在云沙箱里执行。模型写在机器人顶层的 ",(0,r.jsx)(s.code,{children:"model"}),"。",(0,r.jsx)(s.code,{children:"mojo"})," 块里不能写 ",(0,r.jsx)(s.code,{children:"bin"}),"、",(0,r.jsx)(s.code,{children:"cwd"}),"、",(0,r.jsx)(s.code,{children:"model"}),"、",(0,r.jsx)(s.code,{children:"wrapperCli"})," 这类字段，会直接报错，要用顶层对应的 ",(0,r.jsx)(s.code,{children:"cliPathOverride"}),"、",(0,r.jsx)(s.code,{children:"workingDir"}),"、",(0,r.jsx)(s.code,{children:"model"}),"、",(0,r.jsx)(s.code,{children:"wrapperCli"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"remote-runner",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#remote-runner",children:"#"}),"Remote Runner"]}),`
`,(0,r.jsx)(s.p,{children:"Remote Runner 通过 JSONL 协议接任意远端 Agent 平台。botmux 起一个 provider 子进程，provider 负责远端资源和登录："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "remote-runner"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliPathOverride"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/opt/example/bin/my-remote-runner"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["不写 ",(0,r.jsx)(s.code,{children:"cliPathOverride"})," 时，从 PATH 找 ",(0,r.jsx)(s.code,{children:"botmux-remote-runner"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["登录凭据由 provider 自己读，用受限权限的文件或部署环境注入，比如在机器人 ",(0,r.jsx)(s.code,{children:"env"})," 里写 token 文件路径。",(0,r.jsx)(s.code,{children:"remoteRunner"})," 块里不放凭据，写了不认识的字段会被拒绝。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"remoteRunner"})," 块是可选的协议预期："]}),`
`]}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"字段"}),(0,r.jsx)(s.th,{children:"说明"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"expectedProvider"})}),(0,r.jsx)(s.td,{children:"握手时核对 provider 名字"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"requiredCapabilities"})}),(0,r.jsx)(s.td,{children:"provider 必须声明的能力，缺了就不启动"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"handshakeTimeoutMs"})}),(0,r.jsx)(s.td,{children:"握手和 start / resume 等到 ready 的上限，整数，100–300000 毫秒"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"operationTimeoutMs"})}),(0,r.jsx)(s.td,{children:"status / cancel / detach 的上限，整数，100–300000 毫秒"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:'envPolicy.mode: "strict"'})," 不支持 Remote Runner，启动会失败。协议细节见 ",(0,r.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/remote-runner.md",rel:"noopener noreferrer",target:"_blank",children:"Remote Runner 协议说明"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"各-cli-的补充说明",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#各-cli-的补充说明",children:"#"}),"各 CLI 的补充说明"]}),`
`,(0,r.jsxs)(s.h3,{id:"new-clis",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#new-clis",children:"#"}),"新接入的 CLI 怎么用"]}),`
`,(0,r.jsxs)(s.p,{children:["Grok Build、Reasonix、OpenCode 2、DeepSeek Harness（dsh / dsh-tui）、MiniMax Code（mcode）、MiMoCode、CodeM、ZCode、Doubao、NCA、AtomCode、CodeBuddy Code 都是内置适配器，不用额外开关。启用步骤和换别的 CLI 一样（见上文",(0,r.jsx)(s.a,{href:"#%E6%80%8E%E4%B9%88%E7%BB%99%E6%9C%BA%E5%99%A8%E4%BA%BA%E6%8D%A2-cli",children:"怎么给机器人换 CLI"}),"）：先在 daemon 的系统用户下装好对应命令并登录，然后把 Bot 的 ",(0,r.jsx)(s.code,{children:"cliId"})," 设成下表的值。"]}),`











































































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"CLI"}),(0,r.jsx)(s.th,{children:(0,r.jsx)(s.code,{children:"cliId"})}),(0,r.jsx)(s.th,{children:"默认命令"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Grok Build"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"grok"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"grok"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Reasonix"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"reasonix"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"reasonix"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"OpenCode 2（beta）"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"opencode2"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"opencode2"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"DeepSeek Harness"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"dsh"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"dsh"}),"（全屏 TUI 版另设 ",(0,r.jsx)(s.code,{children:'dshRuntime: "tui"'}),"，启动 ",(0,r.jsx)(s.code,{children:"dsh-tui"}),"，见下文）"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"MiniMax Code"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"minimax"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"mcode"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"MiMoCode"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"mimocode"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"mimo"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"CodeM"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codem"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codem"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"ZCode"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"zcode"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"zcode"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Doubao"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"doubao"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"doubao"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"NCA"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"nca"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"nca"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"AtomCode"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"atomcode"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"atomcode"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"CodeBuddy Code"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codebuddy"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"codebuddy"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"OnlyLoops"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"onlyloops"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"onlyloops"})})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["用 ",(0,r.jsx)(s.code,{children:"npm install -g onlyloops"})," 安装 OnlyLoops，首次启动会话前请运行 ",(0,r.jsx)(s.code,{children:"onlyloops init"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Grok Build"}),"：Dashboard 从探测环境的 ",(0,r.jsx)(s.code,{children:"GROK_HOME"}),"（默认 ",(0,r.jsx)(s.code,{children:"~/.grok"}),"）下的 ",(0,r.jsx)(s.code,{children:"models_cache.json"})," 读取可见模型。找不到 ",(0,r.jsx)(s.code,{children:"grok"})," 可执行文件或缓存不可用时，模型选择器回退到内置候选，包括 ",(0,r.jsx)(s.code,{children:"grok-4.7"})," 和 ",(0,r.jsx)(s.code,{children:"grok-4.7-build-fast"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"OpenCode 2"}),"：Botmux 默认通过 ",(0,r.jsx)(s.code,{children:"OPENCODE_CLI_CONFIG_CONTENT"})," 关闭升级说明弹窗，优先于本地 ",(0,r.jsx)(s.code,{children:"cli.json"}),"，不修改文件。若要显示弹窗，在该 Bot 的 ",(0,r.jsx)(s.code,{children:"env"})," 中设置 ",(0,r.jsx)(s.code,{children:'"OPENCODE_CLI_CONFIG_CONTENT": "{\\"highlights\\":true}"'}),"。出现弹窗时，首条消息会留在队列中，直到你在 Web 终端关闭弹窗。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Forge × TraeX"}),"：想经 Forge 启动 TraeX，在 ",(0,r.jsx)(s.code,{children:"botmux setup"})," 或 Dashboard 的 CLI 菜单里选「Forge x TraeX」，或在 ",(0,r.jsx)(s.code,{children:"bots.json"})," 写 ",(0,r.jsx)(s.code,{children:'"cliId": "traex", "cliLaunchMode": "forge-traex"'}),"。botmux 会改用 ",(0,r.jsx)(s.code,{children:"forge run --agent traex --agent-args ..."})," 启动，所以 ",(0,r.jsx)(s.code,{children:"forge"})," 要在 PATH 上。这种启动方式只能配 ",(0,r.jsx)(s.code,{children:'cliId: "traex"'}),"，而且不能和 ",(0,r.jsx)(s.code,{children:"wrapperCli"}),"、",(0,r.jsx)(s.code,{children:"cliRuntime"}),"、",(0,r.jsx)(s.code,{children:"cliPathOverride"}),"、文件沙盒或 ",(0,r.jsx)(s.code,{children:"readIsolation"})," 一起用，否则配置会被拒绝。"]}),`
`,(0,r.jsxs)(s.h3,{id:"traex-auto-model",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#traex-auto-model",children:"#"}),"TraeX 自动模型切换（实验性）"]}),`
`,(0,r.jsxs)(s.p,{children:["TraeX 机器人可以把 ",(0,r.jsx)(s.code,{children:"model"})," 设成 ",(0,r.jsx)(s.code,{children:"auto"}),"，再给一个有序的模型池。会话从第一个模型开始，遇到排队或额度用完时按顺序换到池里后面的模型。换模型会重启 TraeX 并恢复原会话，不重放已发的输入。"]}),`
`,(0,r.jsx)(s.p,{children:"在 Dashboard「Agent 配置」里选 TraeX、勾选「实验功能：自动模型切换」，再排好模型顺序，每个模型可以单独设思考强度和上下文："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/img/traex-auto-model-config.png",alt:"Dashboard 的 TraeX 自动模型切换配置"})}),`
`,(0,r.jsxs)(s.p,{children:["对应的 ",(0,r.jsx)(s.code,{children:"bots.json"}),"："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "traex"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "model"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "auto"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "traexAutoModel"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "models"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"model-a"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "model-b"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "queueTimeoutMs"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 30000"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`

















































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"字段"}),(0,r.jsx)(s.th,{children:"说明"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"enabled"})}),(0,r.jsxs)(s.td,{children:["必须是 ",(0,r.jsx)(s.code,{children:"true"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"models"})}),(0,r.jsxs)(s.td,{children:["模型池，按顺序。第一个是首选，后面的是备选。只会用这里列出的模型，不能重复，也不能写 ",(0,r.jsx)(s.code,{children:"auto"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"trigger"})}),(0,r.jsxs)(s.td,{children:["什么时候换：",(0,r.jsx)(s.code,{children:"capacity"}),"（模型排队，默认）或 ",(0,r.jsx)(s.code,{children:"quota"}),"（明确报告额度用完）"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"queueTimeoutMs"})}),(0,r.jsx)(s.td,{children:"持续排队多久才换，5000–300000 毫秒，默认 30000"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"switchCooldownMs"})}),(0,r.jsx)(s.td,{children:"距上次切换至少隔多久，才会因新的一次排队再换，5000–300000 毫秒，默认 60000"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"reselectPerTurn"})}),(0,r.jsxs)(s.td,{children:["默认 ",(0,r.jsx)(s.code,{children:"false"}),"：同一话题后续输入沿用已选模型。设 ",(0,r.jsx)(s.code,{children:"true"})," 时，每条新输入都从首选模型重新开始"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"preflightLoadCheck"})}),(0,r.jsxs)(s.td,{children:["默认 ",(0,r.jsx)(s.code,{children:"false"}),"。设 ",(0,r.jsx)(s.code,{children:"true"})," 时，独立的新一轮开始前先查负载，超载就换。只在 ",(0,r.jsx)(s.code,{children:"capacity"})," 模式下可用"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"overloadThresholdPercent"})}),(0,r.jsx)(s.td,{children:"负载预检的超载阈值，默认 100，负载高于它才算超载"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"preflightTimeoutMs"})}),(0,r.jsx)(s.td,{children:"负载预检的超时，100–30000 毫秒，默认 8000"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"modelSettings"})}),(0,r.jsxs)(s.td,{children:["按模型单独设置，例如 ",(0,r.jsx)(s.code,{children:'{"model-a": {"reasoningEffort": "xhigh", "modelBackendVariant": "max"}}'})]})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"两种切换条件："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:["容量排队（",(0,r.jsx)(s.code,{children:"capacity"}),"）"]}),"：持续排队到 ",(0,r.jsx)(s.code,{children:"queueTimeoutMs"})," 后，换到后面第一个负载不超过 100%（或负载未知）的模型。后面的都超过 100% 时，选池里负载最低的一个（同值按池顺序）继续等，不再切换；负载拿不全时依次试到最后，再选排队位置最靠前的那个。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:["额度用完（",(0,r.jsx)(s.code,{children:"quota"}),"）"]}),"：只认结构化的额度用完错误，普通 429、排队、网络或认证失败都不会触发。会跳过已知额度用完的模型；全部用完后停止自动重试，下一条独立输入再重新检查。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"几点要知道："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["只对 ",(0,r.jsx)(s.code,{children:'cliId: "traex"'})," 生效。",(0,r.jsx)(s.code,{children:"model"})," 是 ",(0,r.jsx)(s.code,{children:"auto"})," 但 ",(0,r.jsx)(s.code,{children:"traexAutoModel"})," 缺失或不合法时，botmux 会在日志里告警，并且不给 TraeX 传模型，相当于用 TraeX 自己的默认模型。"]}),`
`,(0,r.jsxs)(s.li,{children:["新话题从首选模型开始。",(0,r.jsx)(s.code,{children:"quota"})," 模式下，每条新的独立输入都从第一个没用完额度的模型开始，与 ",(0,r.jsx)(s.code,{children:"reselectPerTurn"})," 无关。"]}),`
`,(0,r.jsx)(s.li,{children:"配置对新启动或重启的会话生效。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"pi-执行过程气泡",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pi-执行过程气泡",children:"#"}),"Pi 执行过程气泡"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:'cliId: "pi"'})," 的机器人会把 Pi 已写入会话记录的思考、执行说明、工具调用和结果显示在飞书的执行过程气泡里。工具节点显示命令或文件路径，随当前回合收尾；最终答复仍作为回复消息发出。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["默认开启，沿用 ",(0,r.jsx)(s.code,{children:"cotEnabled"})," 和群里的 ",(0,r.jsx)(s.code,{children:"/cot on"}),"、",(0,r.jsx)(s.code,{children:"/cot off"}),"；",(0,r.jsx)(s.code,{children:"/cot show"})," 显示当前回合已累计的过程。"]}),`
`,(0,r.jsx)(s.li,{children:"按 Pi 写完整条消息为单位更新：工具调用在执行前出现，结果在工具结束后出现，不逐字显示。"}),`
`,(0,r.jsx)(s.li,{children:"历史记录不会重放到新回合的气泡里。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"deepseek-harnessdsh",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#deepseek-harnessdsh",children:"#"}),"DeepSeek Harness（dsh）"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:'cliId: "dsh"'})," 通过内置 runner 驱动本机的 ",(0,r.jsx)(s.code,{children:"dsh"})," CLI（",(0,r.jsx)(s.a,{href:"https://github.com/deepseek-ai/deepseek-harness",rel:"noopener noreferrer",target:"_blank",children:"deepseek-harness"}),"），走 ",(0,r.jsx)(s.code,{children:"dsh --profile <name>"})," 的 SDK JSON-RPC 协议。推理和工具过程会显示在卡片的思考过程里。"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"准备工作："})}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"dsh"})," 在 PATH 上（或用 ",(0,r.jsx)(s.code,{children:"cliPathOverride"})," 指定）。需要的是 npm 包 ",(0,r.jsx)(s.code,{children:"@deepseek-ai/dsh"})," 提供的 ",(0,r.jsx)(s.code,{children:"dsh"})," 命令；早期版本用的是 Python 包里的 ",(0,r.jsx)(s.code,{children:"dsh-jsonrpc-agent"}),"，PATH 上只有旧命令时会报「找不到命令」。"]}),`
`,(0,r.jsxs)(s.li,{children:["先用原生 ",(0,r.jsx)(s.code,{children:"dsh"})," 完成配置和登录。数据目录是 ",(0,r.jsx)(s.code,{children:"$DSH_HOME"}),"，没设时为 ",(0,r.jsx)(s.code,{children:"~/.dsh"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["profile 默认叫 ",(0,r.jsx)(s.code,{children:"botmux"}),"，可用机器人的 ",(0,r.jsx)(s.code,{children:"dshProfile"})," 改，位置是 ",(0,r.jsx)(s.code,{children:"$DSH_HOME/profiles/<name>/"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"profile 不用手工建"}),"：不存在时 botmux 会生成一份最小骨架（",(0,r.jsx)(s.code,{children:"package.json"}),"、空 ",(0,r.jsx)(s.code,{children:"cordis.yml"}),"、",(0,r.jsx)(s.code,{children:"cordis.patch.yml"}),"），并调用 ",(0,r.jsx)(s.code,{children:"dsh plugin add"})," 装依赖。默认 patch 会关掉无界面模式下会卡住启动的 Web 相关插件，插入 SDK JSON-RPC 服务；默认的 ",(0,r.jsx)(s.code,{children:"botmux"})," profile 还会装上 ",(0,r.jsx)(s.code,{children:"ask_user_question"})," 提问工具。其余能力沿用 ",(0,r.jsx)(s.code,{children:"dsh-base"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["想加社区插件或换模型提供方，直接编辑该 profile 的 ",(0,r.jsx)(s.code,{children:"cordis.patch.yml"}),"，botmux 只在文件缺失时创建，不会覆盖。编辑时注意："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"- insert: [...]"})," 是",(0,r.jsx)(s.strong,{children:"新增"}),"插件；"]}),`
`,(0,r.jsxs)(s.li,{children:["裸的 ",(0,r.jsx)(s.code,{children:"- id: X"}),"（没有 ",(0,r.jsx)(s.code,{children:"insert"}),"）是覆盖",(0,r.jsx)(s.strong,{children:"已存在"}),"插件的配置，id 不存在时会被静默跳过。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"模型怎么选"}),"：先取 profile 组合后的 ",(0,r.jsx)(s.code,{children:"agent-default-model"}),"，旧的 ",(0,r.jsx)(s.code,{children:"$DSH_HOME/settings.yaml"})," 里有显式设置时以它为准，都没有时用 ",(0,r.jsx)(s.code,{children:"deepseek-official"})," / ",(0,r.jsx)(s.code,{children:"deepseek-v4-flash"}),"。机器人设了 ",(0,r.jsx)(s.code,{children:"model"})," 时只覆盖模型名，提供方仍来自上面的配置。"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"其它要点："})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"DSH_HOME"})," 只能在 daemon 进程环境里设置；机器人级 ",(0,r.jsx)(s.code,{children:"env.DSH_HOME"})," 会被拒绝，避免 profile 路径分裂。"]}),`
`,(0,r.jsxs)(s.li,{children:["冷启动恢复需要原生 SDK 的 ",(0,r.jsx)(s.code,{children:"session/resume"}),"（已验证 DSH ",(0,r.jsx)(s.code,{children:"0.2.1-rc.2"}),"）。先执行 ",(0,r.jsx)(s.code,{children:"dsh sdk --dump-default-config"})," 初始化官方 SDK profile，再设置机器人 ",(0,r.jsx)(s.code,{children:'dshProfile: "sdk"'}),"；模型提供方和认证仍使用 DSH 原生配置。Botmux 识别 ",(0,r.jsx)(s.code,{children:"@deepseek-ai/dsh-sdk-app"})," bundle，不会给它安装旧版 SDK 插件或改写 profile。"]}),`
`,(0,r.jsxs)(s.li,{children:["每个 Botmux 会话具有固定的 DSH 原生 ID；已有的 ",(0,r.jsx)(s.code,{children:"cliSessionId"})," 优先，首次创建的 ID 从 Botmux 会话 UUID 派生。重启后先精确恢复，再接收新消息，不会回放历史回复。原生记录由 DSH 的 ",(0,r.jsx)(s.code,{children:"session-persistence-jsonl.root"})," 决定：官方 SDK 默认在 ",(0,r.jsx)(s.code,{children:"$DSH_HOME/sessions/"}),"；旧 profile 可使用 Botmux 注入的 ",(0,r.jsx)(s.code,{children:"DSH_SESSION_ROOT"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"恢复后以 Botmux 当前选定的工作目录为准，通过原生 working-directory API 同步；包括 DSH 内部曾切换目录的情况。目录核验或同步失败时不接收新任务，避免在旧项目执行。"}),`
`,(0,r.jsx)(s.li,{children:"首次进程在提交第一条消息前退出时，重试可以用原先派生的 ID 启动会话。Botmux 需要本地标记证明从未尝试提交，并要求 SDK 明确返回该 ID 不存在。已有记录缺失、损坏或被占用，以及 SDK 不支持恢复时，启动会明确失败。旧版随机 ID 未保存的会话请保留原生记录并新建 Topic。"}),`
`,(0,r.jsxs)(s.li,{children:["想用全屏 TUI 而不是 runner：保持 ",(0,r.jsx)(s.code,{children:'cliId: "dsh"'}),"，设 ",(0,r.jsx)(s.code,{children:'dshRuntime: "tui"'}),"（Dashboard 里也能切）。这时启动的是 ",(0,r.jsx)(s.code,{children:"dsh-tui"})," 命令，模型由 TUI 自己的配置和 ",(0,r.jsx)(s.code,{children:"/model"})," 决定，TUI 自身状态在 ",(0,r.jsx)(s.code,{children:"~/.dsh-tui"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["模型调用 ",(0,r.jsx)(s.code,{children:"ask_user_question"})," 时会弹飞书问答卡片。TUI 模式下优先用飞书作答，卡片表示不了的问题回退到原生 TUI。要关掉这个桥接，设 ",(0,r.jsx)(s.code,{children:"BOTMUX_DSH_ASK_BRIDGE=0"})," 后重启会话。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"deepseek-harness-webdsh-web",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#deepseek-harness-webdsh-web",children:"#"}),"DeepSeek Harness Web（dsh-web）"]}),`
`,(0,r.jsxs)(s.p,{children:["给 Bot 选 ",(0,r.jsx)(s.strong,{children:"DeepSeek Harness Web"}),"（",(0,r.jsx)(s.code,{children:'cliId: "dsh-web"'}),"）后，BotMux 和浏览器都使用同一个 DSH Web Host。「接管终端」打开该会话的 DSH 原生页面，可以在 Web 里继续输入；飞书回复按 BotMux 提交的轮次归属投递。"]}),`
`,(0,r.jsxs)(s.p,{children:["在 BotMux daemon 环境设置 ",(0,r.jsx)(s.code,{children:"BOTMUX_DSH_WEB_URL"})," 与 ",(0,r.jsx)(s.code,{children:"BOTMUX_DSH_WEB_TOKEN_FILE"}),"。BotMux 通过 DSH 官方 Gateway 提交消息、订阅事件。安装",(0,r.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/tree/master/examples/dsh-web",rel:"noopener noreferrer",target:"_blank",children:"会话导航插件"}),"并登录 DSH Web 后，即可通过接管按钮打开原会话。模型、工具和凭据由 DSH Host 提供；Host 须能访问会话工作目录。BotMux worker 文件沙盒与读取隔离不适用于这一运行时。"]}),`
`,(0,r.jsxs)(s.h3,{id:"mir-cli-与-mcp-bridge",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mir-cli-与-mcp-bridge",children:"#"}),"Mir CLI 与 MCP Bridge"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"botmux setup"})," 里选 ",(0,r.jsx)(s.strong,{children:"Mira → Mir CLI（本地 mircli）"}),"，配置会写成 ",(0,r.jsx)(s.code,{children:'cliId: "mir"'}),"（另一项「Mira App（Web API）」是 ",(0,r.jsx)(s.code,{children:'cliId: "mira"'}),"）。它在本机执行 ",(0,r.jsx)(s.code,{children:"mircli -p --lean"}),"，所以跑 daemon 的同一系统用户要先完成 Mir CLI 的登录和初始化。DevBox、macOS、其它 Linux 规则一样："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["botmux 能找到 ",(0,r.jsx)(s.code,{children:"mircli"}),"，或用 ",(0,r.jsx)(s.code,{children:"cliPathOverride"})," 指向它的绝对路径。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"~/.mira/config.json"})," 里已有 ",(0,r.jsx)(s.code,{children:"device_id"}),"（通常由 ",(0,r.jsx)(s.code,{children:"mircli mcp --device-id <id>"})," 或 Mir CLI 初始化流程写入）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"miramcp"})," 装在 Mir CLI 的标准位置（如 ",(0,r.jsx)(s.code,{children:"~/.local/bin/miramcp"}),"），或用 ",(0,r.jsx)(s.code,{children:"MIRAMCP_BIN"})," 指过去。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["会话收到消息、调用 ",(0,r.jsx)(s.code,{children:"mircli"})," 之前，botmux 会尽量先拉起 MCP Bridge："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"miramcp"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" run"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --device-id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"device_i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["已经在跑（看 ",(0,r.jsx)(s.code,{children:"~/.mira/miramcp/miramcp.pid"})," 和本机 ",(0,r.jsx)(s.code,{children:"9801"})," 端口）就不会重复启动。查看状态："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"mircli"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" mcp"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" status"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["不想自动拉起，二选一：在 ",(0,r.jsx)(s.code,{children:"~/.mira/config.json"})," 里写"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"auto_start_bridge"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})]})})})}),`
`,(0,r.jsx)(s.p,{children:"或只对 botmux 进程关闭："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"MIRCLI_AUTO_START_MIRAMCP"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"0"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" start"})]})})})}),`
`,(0,r.jsxs)(s.h3,{id:"atomcode",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#atomcode",children:"#"}),"AtomCode"]}),`
`,(0,r.jsxs)(s.p,{children:["先用运行 BotMux daemon 的同一账号安装并登录本地 ",(0,r.jsx)(s.code,{children:"atomcode"}),"（例如 ",(0,r.jsx)(s.code,{children:"atomcode login"})," 或在 ",(0,r.jsx)(s.code,{children:"~/.atomcode/config.toml"})," 配置模型），再在 Setup 选择 AtomCode（序号 ",(0,r.jsx)(s.code,{children:"37"}),"）或设置 ",(0,r.jsx)(s.code,{children:'cliId: "atomcode"'}),"。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"协议与会话续期"}),"：BotMux 通过常驻 ",(0,r.jsx)(s.code,{children:"atomcode-runner"})," 驱动原生 ",(0,r.jsx)(s.code,{children:"atomcode --no-telemetry acp"}),"，首轮 ",(0,r.jsx)(s.code,{children:"session/new"})," 后保存原生会话 ID，后续轮次自动 ",(0,r.jsx)(s.code,{children:"session/resume"}),"；本地终端恢复使用 ",(0,r.jsx)(s.code,{children:"atomcode resume <id>"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"模型与思考强度"}),"：自动从 ",(0,r.jsx)(s.code,{children:"~/.atomcode/config.toml"}),"（或 ",(0,r.jsx)(s.code,{children:"ATOMCODE_HOME/config.toml"}),"）探测 ",(0,r.jsx)(s.code,{children:"[models.*]"})," / ",(0,r.jsx)(s.code,{children:"[providers.*]"})," 逻辑模型；思考强度支持 ACP 的 ",(0,r.jsx)(s.code,{children:"high"})," / ",(0,r.jsx)(s.code,{children:"max"}),"（留空则沿用 AtomCode 默认）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"权限审批与表单提问"}),"：关闭自动放行（",(0,r.jsx)(s.code,{children:"disableCliBypass: true"}),"）时，工具审批（",(0,r.jsx)(s.code,{children:"session/request_permission"}),"）与结构化提问（",(0,r.jsx)(s.code,{children:"elicitation/create"}),"）自动桥接至飞书交互卡片；真人等待期间单轮总预算暂停计时。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"卡片压缩与工作流"}),"：支持飞书卡片 ",(0,r.jsx)(s.code,{children:"/compact"})," 上下文压缩按钮，并已接入 ",(0,r.jsx)(s.code,{children:"workflows/v3"})," 节点执行。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"codebuddy",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#codebuddy",children:"#"}),"CodeBuddy Code"]}),`
`,(0,r.jsxs)(s.p,{children:["先用运行 BotMux daemon 的同一账号安装 CodeBuddy Code（",(0,r.jsx)(s.code,{children:"npm i -g @tencent-ai/codebuddy-code"}),"），在终端里运行一次 ",(0,r.jsx)(s.code,{children:"codebuddy"})," 完成登录（或按 CodeBuddy 文档给 daemon 环境配置 ",(0,r.jsx)(s.code,{children:"CODEBUDDY_API_KEY"}),"），再在 Setup 选择 CodeBuddy（序号 ",(0,r.jsx)(s.code,{children:"38"}),"）或设置 ",(0,r.jsx)(s.code,{children:'cliId: "codebuddy"'}),"。飞书里也可以用 ",(0,r.jsx)(s.code,{children:"/cli codebuddy"})," 或 ",(0,r.jsx)(s.code,{children:"/cli cbc"})," 给还没启动的会话切换。已验证 CodeBuddy Code 2.188.0 的 PTY 和 tmux 会话。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"会话与恢复"}),"：新会话用 ",(0,r.jsx)(s.code,{children:"--session-id"})," 把 CodeBuddy 的会话 ID 固定成 botmux 会话 ID，恢复时用 ",(0,r.jsx)(s.code,{children:"--resume"})," 精确恢复同一条会话；本地终端恢复命令是 ",(0,r.jsx)(s.code,{children:"codebuddy --resume <id>"}),"。会话记录在 ",(0,r.jsx)(s.code,{children:"~/.codebuddy/projects/"})," 下（设置了 ",(0,r.jsx)(s.code,{children:"CODEBUDDY_CONFIG_DIR"})," 时在该目录下）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"启动参数"}),"：默认带 ",(0,r.jsx)(s.code,{children:"--dangerously-skip-permissions"})," 免审批；",(0,r.jsx)(s.code,{children:"disableCliBypass: true"})," 时改为保留审批，只预先放行 ",(0,r.jsx)(s.code,{children:"botmux send"}),"。botmux 还会通过进程级 ",(0,r.jsx)(s.code,{children:"--settings"})," 信任当前工作目录（跳过「是否信任此目录」对话框，不改你的用户设置）、关闭输入框里的「下一句建议」，并打开回合耗时记录（",(0,r.jsx)(s.code,{children:"showTurnDuration"}),"，botmux 靠它判断回合结束）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"模型与思考强度"}),"：",(0,r.jsx)(s.code,{children:"model"})," 填 ",(0,r.jsx)(s.code,{children:"codebuddy --help"})," 里列出的模型 ID，或 ",(0,r.jsx)(s.code,{children:"default-model"})," / ",(0,r.jsx)(s.code,{children:"deep-model"})," 等档位别名；",(0,r.jsx)(s.code,{children:"reasoningEffort"})," 支持 ",(0,r.jsx)(s.code,{children:"low"})," / ",(0,r.jsx)(s.code,{children:"medium"})," / ",(0,r.jsx)(s.code,{children:"high"})," / ",(0,r.jsx)(s.code,{children:"xhigh"})," / ",(0,r.jsx)(s.code,{children:"max"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"回复与打断"}),"：botmux 读取 CodeBuddy 的会话记录取最终回答。默认仍由模型执行 ",(0,r.jsx)(s.code,{children:"botmux send"})," 回复，忘记发送时用会话记录里的最终回答补发；也支持「自动转发最终回复」（",(0,r.jsx)(s.code,{children:'replyDelivery: "transcript"'}),"），企业微信、HTTP 接口这类没有飞书通道的会话同样从会话记录取回答。卡片上的停止按钮发送 Esc 打断当前回合（CodeBuddy 里 Ctrl+C 不会中断回合）。CLI 忙碌时收到的新消息由 botmux 排队，等当前回合结束再写入。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Skill 与文件沙盒"}),"：botmux 内置 skill 可按 ",(0,r.jsx)(s.code,{children:"skillInjection"})," 装进 ",(0,r.jsx)(s.code,{children:"~/.codebuddy/skills"}),"；开启文件沙盒时会把整个 CodeBuddy 数据目录绑定到宿主，登录态和会话记录都能保留。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"nca",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nca",children:"#"}),"NCA"]}),`
`,(0,r.jsxs)(s.p,{children:["先用运行 BotMux daemon 的同一账号安装和配置本地 ",(0,r.jsx)(s.code,{children:"nca"}),"，并确认它能正常回复，再在 Setup 选择 NCA 或设置 ",(0,r.jsx)(s.code,{children:'cliId: "nca"'}),"。已验证 NCA 3.0.20 的 PTY 和 tmux 会话。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"model"})," 可填 NCA 原生 ",(0,r.jsx)(s.code,{children:"/model"})," 可用的模型 ID。自定义会话目录时，将 ",(0,r.jsx)(s.code,{children:"NCA_DATA_HOME"})," 配到 BotMux daemon 的环境，或在 ",(0,r.jsx)(s.code,{children:"CLI_EXTRA_ARGS"})," 中传绝对路径 ",(0,r.jsx)(s.code,{children:"--home /path/to/harness"}),"。目录语义与原生 NCA 一致：",(0,r.jsx)(s.code,{children:"NCA_DATA_HOME=X"})," 使用 ",(0,r.jsx)(s.code,{children:"X/harness"}),"，而 ",(0,r.jsx)(s.code,{children:"--home X"})," 直接使用 ",(0,r.jsx)(s.code,{children:"X"}),"。文件沙盒会把原生用户数据根（默认 ",(0,r.jsx)(s.code,{children:"~/.nca"}),"，或 ",(0,r.jsx)(s.code,{children:"NCA_DATA_HOME"})," 指定目录）以及额外的 ",(0,r.jsx)(s.code,{children:"--home"})," harness 目录绑定到宿主，保证登录态和历史持久化，且桥接能读取会话记录。BotMux 会匹配它发送的消息和 NCA 会话记录。在可操作终端执行 ",(0,r.jsx)(s.code,{children:"/new"})," 后，从飞书发一条消息来绑定新线程，再关闭或恢复该会话。"]}),`
`,(0,r.jsxs)(s.h3,{id:"doubao-cli",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#doubao-cli",children:"#"}),"Doubao CLI"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:'cliId: "doubao"'})," 桥接本机 Doubao CLI 的交互界面。先在同一系统用户下装好并登录："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"npm"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -g"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '@bytedance/doubao-cli'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --registry=https://registry.npmjs.org"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"doubao"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"          # 完成登录，看到输入框后 /exit"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" setup"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"    # CLI 选 Doubao，再选项目目录"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"model"})," 可省略；要指定时填原生 ",(0,r.jsx)(s.code,{children:"/model"})," 里显示的名字。Web 终端里按 ",(0,r.jsx)(s.strong,{children:"Esc"})," 可打断当前回合。botmux 默认以 ",(0,r.jsx)(s.code,{children:"--permission-mode always_allow"})," 启动，只给可信用户和项目用。内网安装、限制说明见 ",(0,r.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/doubao.md",rel:"noopener noreferrer",target:"_blank",children:"Doubao 使用指南"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"codex-app-原生提问",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#codex-app-原生提问",children:"#"}),"Codex App 原生提问"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"codex-app"})," 会话（以及开启了 app-server RPC 的 ",(0,r.jsx)(s.code,{children:"codex"})," 会话）里，模型调用原生 ",(0,r.jsx)(s.code,{children:"request_user_input"})," 时，botmux 会把问题转成飞书问答卡片。你在卡片上选，或在会话里直接文字回复，答案会回到",(0,r.jsx)(s.strong,{children:"同一个原生轮次"}),"，不用再发一轮提示。TRAE RPC 也走同一套桥接。"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/img/codex-native-user-input-preview.png",alt:"Codex 原生提问卡片示意"})}),`
`,(0,r.jsx)(s.p,{children:"（卡片由真实卡片 JSON 本地渲染，仅作示意。）"}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"作答规则："})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"一次请求里的多个问题放在同一张卡里，选项说明随题显示；推荐选项不会自动当答案，要你主动提交。"}),`
`,(0,r.jsx)(s.li,{children:"含纯文本题时，整批问题通过会话里的文字回复一次作答。"}),`
`,(0,r.jsx)(s.li,{children:"选择题至少要有两个选项；密码类秘密输入题和格式不对的问题会直接失败，不做部分回答。不要在聊天里输入密码等秘密。"}),`
`,(0,r.jsx)(s.li,{children:"谁能答沿用现有 Ask 的会话路由和答复权限。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"等待与取消："})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"最多等一小时。发卡失败、超时、卡片失效或问题表示不了时，会中断原轮次，避免 Agent 拿空答案继续跑。"}),`
`,(0,r.jsx)(s.li,{children:"原轮次结束、进程退出或会话关闭后取消等待，迟到的答复不再回传。"}),`
`,(0,r.jsx)(s.li,{children:"daemon 重启后，这类请求不会自动重试或恢复。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsxs)(s.strong,{children:["异步提问（",(0,r.jsx)(s.code,{children:"request_user_input_async"}),"，",(0,r.jsx)(s.code,{children:"codex-app"})," 与 Codex TUI）："]})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"模型提问后可以继续做别的事；原轮次正常结束后，卡片仍可作答。答案保留原调用 ID 和题号。"}),`
`,(0,r.jsxs)(s.li,{children:["开启 ",(0,r.jsx)(s.code,{children:"codexAppCleanInput"}),"、原轮仍在执行、且支持定向输入时，原提问对象的答复会直接并入原轮；否则在同一线程开新一轮。迟到答案不会并入别的任务。"]}),`
`,(0,r.jsxs)(s.li,{children:["Codex TUI 从 rollout 识别异步问题，答复以原生 ",(0,r.jsx)(s.code,{children:"<send_user_message_question_reply>"})," 信封开新一轮投递；不参与 ",(0,r.jsx)(s.code,{children:"codexAppCleanInput"})," 的并入逻辑。"]}),`
`,(0,r.jsx)(s.li,{children:"卡片显示「已结束」表示问答已收集完，不代表模型已经读到答案。"}),`
`,(0,r.jsx)(s.li,{children:"答复权限：真人发起的轮次，注册时锁定唯一答复人；定时 / 自治轮次允许有发言权限（canTalk）的成员代答，定时任务创建者仍需操作权限（canOperate），静默定时任务不弹卡；文档评论轮次只有原评论人能在私信里答。"}),`
`,(0,r.jsxs)(s.li,{children:["多张待答卡同时存在时，文字答案要",(0,r.jsx)(s.strong,{children:"引用目标卡片"}),"；没引用的消息按普通输入处理，并提示你消歧。"]}),`
`,(0,r.jsx)(s.li,{children:"待答卡不跨 daemon / runner 重启恢复，也不补发历史提问。"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"不走这套桥接的场景"}),"：Workflow 子任务（用 ",(0,r.jsx)(s.code,{children:"humanGate"})," / decision 节点）、没有飞书通道的 API-only 会话、普通终端粘贴模式、App 历史查看服务。原生工具能不能用，最终取决于 Codex 的版本和运行模式。"]}),`
`,(0,r.jsxs)(s.p,{children:["自测方法：在普通 Codex App 会话里让模型用 ",(0,r.jsx)(s.code,{children:"request_user_input"})," 问一道选择题，确认飞书收到卡片，提交后同一轮继续，并能复述你选的答案。"]}),`
`,(0,r.jsxs)(s.h3,{id:"codex-app-steer",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#codex-app-steer",children:"#"}),"Codex App 运行中插话"]}),`
`,(0,r.jsxs)(s.p,{children:["只对 ",(0,r.jsx)(s.code,{children:'cliId: "codex-app"'})," 会话有效，默认可用、飞书侧不用配置：Codex App 正在跑一轮时，你在话题里再发一条消息，它会直接注入",(0,r.jsx)(s.strong,{children:"当前这一轮"}),"（Codex 的 turn/steer），而不是排队等这轮做完。插入成功时 Bot 会回一句「收到，引导成功」。适合中途补一句「顺便处理 X」或「别做那个了，改成 Y」。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["只对真人直接发的消息生效。其它 Bot 发来的消息默认排队，等这一轮结束再输入（其它 CLI 也是这样）；要插话得把 ",(0,r.jsx)(s.code,{children:"@steer"})," 写在正文的第一个语义行（可以跟在 @ 收件人后面，同一行或下一行都行）。"]}),`
`,(0,r.jsx)(s.li,{children:"插不进去时（比如这一轮刚好在收尾）按普通消息排队，消息不会丢。"}),`
`,(0,r.jsxs)(s.li,{children:["通过 HTTP API 触发的任务要在 ",(0,r.jsx)(s.code,{children:"options"})," 里显式传 ",(0,r.jsx)(s.code,{children:"steer: true"}),"，而且第一轮就要带，见 ",(0,r.jsx)(s.a,{href:"/api-task-trigger.html",children:"API 任务触发"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"claude-osc-7501",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#claude-osc-7501",children:"#"}),"Claude Code 忙闲判定（OSC 7501）"]}),`
`,(0,r.jsx)(s.p,{children:"自动生效，不用配置。Claude Code 适配器支持 OSC 7501 程序状态协议：CLI 一旦报来第一条合法的状态，「工作中 / 空闲」就以它为准，不再只靠猜终端屏幕内容，卡片状态和「本轮已结束」的判断更准。还没收到状态时仍按屏幕内容判断。Pi、Kimi 适配器也用同一套协议。"}),`
`,(0,r.jsxs)(s.h2,{id:"添加新适配器贡献者",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加新适配器贡献者",children:"#"}),"添加新适配器（贡献者）"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.code,{children:"src/adapters/cli/"})," 下新建文件，实现 ",(0,r.jsx)(s.code,{children:"CliAdapter"})," 接口。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.code,{children:"src/adapters/cli/types.ts"})," 的 ",(0,r.jsx)(s.code,{children:"CliId"})," 联合类型里加新 ID。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.code,{children:"src/adapters/cli/registry.ts"})," 加 import、switch case 和 export。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.code,{children:"src/adapters/cli/display-names.ts"})," 的 ",(0,r.jsx)(s.code,{children:"CLI_DISPLAY_NAMES"})," 加显示名（卡片、setup、Dashboard 共用，漏加会编译失败）。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.code,{children:"src/setup/bot-config-editor.ts"})," 的 ",(0,r.jsx)(s.code,{children:"CLI_ID_CHOICES"})," 加序号，",(0,r.jsx)(s.strong,{children:"一律追加到末尾"}),"：序号是脚本化 setup 的稳定接口，插队会让老脚本静默选错 CLI。setup 菜单和 Dashboard 下拉会自动跟上。"]}),`
`,(0,r.jsxs)(s.li,{children:["更新 ",(0,r.jsx)(s.code,{children:"README.md"})," 和 ",(0,r.jsx)(s.code,{children:"README.en.md"})," 的 CLI 列表。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["要支持文件沙盒，还要核对 CLI 的状态目录是否正确声明，详见 ",(0,r.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/src/adapters/cli/CLAUDE.md",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.code,{children:"src/adapters/cli/CLAUDE.md"})})," 和 ",(0,r.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/CONTRIBUTING.md",rel:"noopener noreferrer",target:"_blank",children:"CONTRIBUTING.md"}),"。"]})]})}function n(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(c,{...e})}):c(e)}n.__RSPRESS_PAGE_META={},n.__RSPRESS_PAGE_META["zh%2Fadapters.md"]={toc:[{id:"怎么给机器人换-cli",text:"怎么给机器人换 CLI",depth:2},{id:"支持的-cli--agent",text:"支持的 CLI / Agent",depth:2},{id:"关于-model-这一列",text:"关于 `model` 这一列",depth:3},{id:"relay-custom-models",text:"Relay（Seed 新版）的模型候选与 `/modelpin`",depth:3},{id:"gemini-cli-已下线",text:"Gemini CLI 已下线",depth:3},{id:"套-wrapper--网关接入",text:"套 wrapper / 网关接入",depth:2},{id:"方式一wrappercli-启动前缀推荐",text:"方式一：`wrapperCli` 启动前缀（推荐）",depth:3},{id:"方式二自写-wrapper-脚本--clipathoverride",text:"方式二：自写 wrapper 脚本 + `cliPathOverride`",depth:3},{id:"cursor-agent-local-接入自定义模型-api",text:"Cursor Agent Local 接入自定义模型 API",depth:3},{id:"codex-兼容发行版",text:"Codex 兼容发行版",depth:2},{id:"codex-instances",text:"Codex 多账号与实例池",depth:3},{id:"remote-agents",text:"API / 远端适配器",depth:2},{id:"mira-app",text:"Mira App",depth:3},{id:"riff",text:"riff",depth:3},{id:"mojo",text:"Mojo",depth:3},{id:"remote-runner",text:"Remote Runner",depth:3},{id:"各-cli-的补充说明",text:"各 CLI 的补充说明",depth:2},{id:"new-clis",text:"新接入的 CLI 怎么用",depth:3},{id:"traex-auto-model",text:"TraeX 自动模型切换（实验性）",depth:3},{id:"pi-执行过程气泡",text:"Pi 执行过程气泡",depth:3},{id:"deepseek-harnessdsh",text:"DeepSeek Harness（dsh）",depth:3},{id:"deepseek-harness-webdsh-web",text:"DeepSeek Harness Web（dsh-web）",depth:3},{id:"mir-cli-与-mcp-bridge",text:"Mir CLI 与 MCP Bridge",depth:3},{id:"atomcode",text:"AtomCode",depth:3},{id:"codebuddy",text:"CodeBuddy Code",depth:3},{id:"nca",text:"NCA",depth:3},{id:"doubao-cli",text:"Doubao CLI",depth:3},{id:"codex-app-原生提问",text:"Codex App 原生提问",depth:3},{id:"codex-app-steer",text:"Codex App 运行中插话",depth:3},{id:"claude-osc-7501",text:"Claude Code 忙闲判定（OSC 7501）",depth:3},{id:"添加新适配器贡献者",text:"添加新适配器（贡献者）",depth:2}],title:"多 CLI 适配器",headingTitle:"多 CLI 适配器",frontmatter:{}},d.d(s,{},{default:n})}}]);