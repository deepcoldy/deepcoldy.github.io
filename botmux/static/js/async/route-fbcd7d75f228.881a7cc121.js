"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["h9"],{Ge(e,d,r){r.N(d);var s=r.r("A"),h=r.r("R");function n(e){let d={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...h.R(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(d.h1,{id:"前置要求",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前置要求",children:"#"}),"前置要求"]}),`
`,(0,s.jsx)(d.p,{children:"装 botmux 之前，先花一分钟确认下面几样东西都准备好了。「装完连不上」「会话起不来」，大多是这里缺了东西：CLI 没登录、tmux 没装、PATH 里找不到命令。"}),`
`,(0,s.jsxs)(d.ul,{children:[`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsx)(d.strong,{children:"需要看这页"}),"：要在自己的机器（开发机 / devbox / 服务器）上跑 botmux daemon（后台常驻进程）的人。"]}),`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsx)(d.strong,{children:"不需要看"}),"：只是在别人搭好的群里 @ 机器人聊天。这种情况本机什么都不用装。"]}),`
`]}),`
`,(0,s.jsxs)(d.h2,{id:"一览表",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#一览表",children:"#"}),"一览表"]}),`



































`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"要准备的"}),(0,s.jsx)(d.th,{children:"是否必需"}),(0,s.jsx)(d.th,{children:"怎么确认"})]})}),(0,s.jsxs)(d.tbody,{children:[(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:"Linux 或 macOS（x64 / arm64）"}),(0,s.jsx)(d.td,{children:"必需"}),(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"uname -sm"})})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:"至少一种 AI 编程 CLI，已装好并登录"}),(0,s.jsx)(d.td,{children:"必需"}),(0,s.jsxs)(d.td,{children:["在终端直接运行它（如 ",(0,s.jsx)(d.code,{children:"claude"}),"），能正常对话"]})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:"tmux"}),(0,s.jsx)(d.td,{children:"默认必需"}),(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"tmux -V"})})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:"飞书 / Lark 账号"}),(0,s.jsx)(d.td,{children:"必需"}),(0,s.jsx)(d.td,{children:"用来扫码创建机器人"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:"Node ≥ 22"}),(0,s.jsx)(d.td,{children:"只有用 npm 安装时才需要"}),(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"node -v"})})]})]})]}),`
`,(0,s.jsxs)(d.h2,{id:"操作系统",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#操作系统",children:"#"}),"操作系统"]}),`
`,(0,s.jsxs)(d.ul,{children:[`
`,(0,s.jsxs)(d.li,{children:["支持 ",(0,s.jsx)(d.strong,{children:"Linux 和 macOS"}),"，x64 与 arm64 都行。Alpine 这类 musl 系统，安装脚本会自动选 musl 版。"]}),`
`,(0,s.jsxs)(d.li,{children:["在 Mac 上也可以用 ",(0,s.jsx)(d.a,{href:"/desktop.html",children:"macOS 桌面版"}),"：App 自带运行环境，双击就能启动。"]}),`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsx)(d.strong,{children:"Windows"}),"：daemon 只能跑在类 Unix 系统上，请在 ",(0,s.jsx)(d.strong,{children:"WSL2"})," 里安装。"]}),`
`]}),`
`,(0,s.jsxs)(d.h2,{id:"botmux-本身不需要-node",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#botmux-本身不需要-node",children:"#"}),"botmux 本身：不需要 Node"]}),`
`,(0,s.jsxs)(d.p,{children:["默认的 ",(0,s.jsx)(d.a,{href:"/quickstart.html",children:"curl 安装方式"})," 装的是一个自包含的单文件程序，运行环境已经打包在里面，装和跑都不需要 Node。"]}),`
`,(0,s.jsx)(d.p,{children:"只有两种情况会用到 Node（≥ 22）："}),`
`,(0,s.jsxs)(d.ul,{children:[`
`,(0,s.jsxs)(d.li,{children:["你选择用 ",(0,s.jsx)(d.code,{children:"npm i -g botmux"})," 安装。这是 npm 本身的要求，跑起来之后和 curl 版完全一样。"]}),`
`,(0,s.jsxs)(d.li,{children:["你要开发插件，",(0,s.jsx)(d.code,{children:"botmux plugin init"})," 这类命令会调用 npm。"]}),`
`]}),`
`,(0,s.jsxs)(d.h2,{id:"ai-编程-cli至少一种先自己跑通",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ai-编程-cli至少一种先自己跑通",children:"#"}),"AI 编程 CLI：至少一种，先自己跑通"]}),`
`,(0,s.jsxs)(d.p,{children:["botmux 只是「飞书 ↔ CLI」的桥，",(0,s.jsx)(d.strong,{children:"不负责帮你登录 CLI"}),"。所以："]}),`
`,(0,s.jsxs)(d.ol,{children:[`
`,(0,s.jsxs)(d.li,{children:["先装好你要用的 CLI，比如 ",(0,s.jsx)(d.code,{children:"claude"}),"（Claude Code）、",(0,s.jsx)(d.code,{children:"codex"}),"、",(0,s.jsx)(d.code,{children:"cursor-agent"}),"（Cursor）、",(0,s.jsx)(d.code,{children:"opencode"}),"、",(0,s.jsx)(d.code,{children:"traex"}),"（TRAE CLI 2.0）、",(0,s.jsx)(d.code,{children:"agy"}),"（Antigravity）、",(0,s.jsx)(d.code,{children:"hermes"})," 等。完整列表见 ",(0,s.jsx)(d.a,{href:"/adapters.html",children:"多 CLI 适配器"}),"。"]}),`
`,(0,s.jsxs)(d.li,{children:["确认它的命令在 ",(0,s.jsx)(d.code,{children:"PATH"})," 里（终端直接输名字能找到）。"]}),`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsx)(d.strong,{children:"在终端里手动运行一次，确认能正常对话"}),"，再接 botmux。"]}),`
`]}),`
`,(0,s.jsxs)(d.blockquote,{children:[`
`,(0,s.jsxs)(d.p,{children:["注意：「botmux 不需要 Node」说的是 botmux 自己。很多 CLI（比如 ",(0,s.jsx)(d.code,{children:"claude"}),"、",(0,s.jsx)(d.code,{children:"codex"}),"）是 npm 包，装它们还是要 Node，按各自的安装说明来。"]}),`
`]}),`
`,(0,s.jsxs)(d.h2,{id:"tmux默认的会话后端",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tmux默认的会话后端",children:"#"}),"tmux：默认的会话后端"]}),`
`,(0,s.jsxs)(d.p,{children:["「会话后端」是 botmux 用来托管 CLI 进程的方式。默认就是 tmux，它的好处是 CLI 会话常驻，daemon 重启后还能接回来（见 ",(0,s.jsx)(d.a,{href:"/tmux.html",children:"tmux 会话常驻"}),"）。"]}),`
`,(0,s.jsxs)(d.ul,{children:[`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsx)(d.strong,{children:"自动安装"}),"：运行 ",(0,s.jsx)(d.code,{children:"botmux start"})," / ",(0,s.jsx)(d.code,{children:"botmux restart"})," 时，如果没找到 tmux，botmux 会先试着帮你装（依次尝试 brew、conda、系统包管理器；需要 sudo 密码时只在有终端交互的情况下才会问）。装不上就会打印一条手动安装命令。"]}),`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsx)(d.strong,{children:"装不上会怎样"}),"：如果确实没有 tmux，而你的机器人又在用 tmux 后端，",(0,s.jsx)(d.code,{children:"botmux start"})," 会直接拒绝启动并提示安装；tmux 装了但用不了时，会话会被拦下并在飞书里发卡片提示。",(0,s.jsx)(d.strong,{children:"不会悄悄换成别的后端"}),"。"]}),`
`,(0,s.jsxs)(d.li,{children:[(0,s.jsx)(d.strong,{children:"版本"}),"：常见发行版自带的 tmux 3.x 即可。"]}),`
`]}),`
`,(0,s.jsxs)(d.p,{children:["不想用 tmux？可以显式换一个后端，全局用环境变量 ",(0,s.jsx)(d.code,{children:"BACKEND_TYPE"}),"，或给单个机器人在 bots.json 里设 ",(0,s.jsx)(d.code,{children:"backendType"}),"："]}),`





























`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"后端"}),(0,s.jsx)(d.th,{children:"说明"})]})}),(0,s.jsxs)(d.tbody,{children:[(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"pty"})}),(0,s.jsx)(d.td,{children:"不需要额外软件，但 daemon 重启后会话不保留"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"herdr"})}),(0,s.jsx)(d.td,{children:"需要 herdr，botmux 可以帮你装"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"zellij"})}),(0,s.jsx)(d.td,{children:"需要你自己装好 zellij"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"zmx"})}),(0,s.jsxs)(d.td,{children:["需要你自己装好 zmx（≥ 0.7.0），见 ",(0,s.jsx)(d.a,{href:"/zmx.html",children:"ZMX 会话后端"})]})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:(0,s.jsx)(d.code,{children:"hc"})}),(0,s.jsxs)(d.td,{children:["支持 Linux 和 macOS，需要你自己准备 herdr-core（≥ 0.1.19），botmux 不会自动安装，见 ",(0,s.jsx)(d.a,{href:"/hc.html",children:"hc 会话后端"})]})]})]})]}),`
`,(0,s.jsxs)(d.h2,{id:"推荐部署在哪",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#推荐部署在哪",children:"#"}),"推荐部署在哪"]}),`
`,(0,s.jsxs)(d.p,{children:["推荐部署在",(0,s.jsx)(d.strong,{children:"一直开着的开发机 / devbox"})," 上，而不是笔记本。这样 daemon 一直在线、会话一直在，用手机也能随时遥控。装好后再执行 ",(0,s.jsx)(d.code,{children:"botmux autostart enable"}),"，机器重启后 botmux 会自己起来。"]}),`
`,(0,s.jsxs)(d.h2,{id:"常见问题",children:[(0,s.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见问题",children:"#"}),"常见问题"]}),`





























`,(0,s.jsxs)(d.table,{children:[(0,s.jsx)(d.thead,{children:(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.th,{children:"现象"}),(0,s.jsx)(d.th,{children:"原因和解决"})]})}),(0,s.jsxs)(d.tbody,{children:[(0,s.jsxs)(d.tr,{children:[(0,s.jsxs)(d.td,{children:["装完提示 ",(0,s.jsx)(d.code,{children:"botmux: command not found"})]}),(0,s.jsxs)(d.td,{children:["安装脚本已经把 ",(0,s.jsx)(d.code,{children:"~/.botmux/bin"})," 写进了 shell 启动文件，但要",(0,s.jsx)(d.strong,{children:"开一个新终端"}),"才生效。还不行就看 ",(0,s.jsx)(d.a,{href:"/pitfalls.html",children:"常见踩坑"})]})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsxs)(d.td,{children:["npm 安装失败，",(0,s.jsx)(d.code,{children:"node -v"})," 小于 22"]}),(0,s.jsx)(d.td,{children:"用 nvm / fnm 升级到 Node 22+，或者直接改用 curl 安装，完全不碰 Node"})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:"会话起不来，或者第一条消息没反应"}),(0,s.jsxs)(d.td,{children:["多半是 CLI 不在 PATH 或没登录。先在终端手动跑通 CLI，再看 ",(0,s.jsx)(d.a,{href:"/faq.html",children:"FAQ"})]})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsx)(d.td,{children:"终端里 CLI 能用，botmux 却找不到"}),(0,s.jsxs)(d.td,{children:["botmux 会借你的登录 shell 去找命令，装在特殊位置时可能仍找不到。在 bots.json 里把 ",(0,s.jsx)(d.code,{children:"cliPathOverride"})," 设成 CLI 的绝对路径，见 ",(0,s.jsx)(d.a,{href:"/adapters.html",children:"多 CLI 适配器"})]})]}),(0,s.jsxs)(d.tr,{children:[(0,s.jsxs)(d.td,{children:[(0,s.jsx)(d.code,{children:"botmux start"})," 提示缺 tmux"]}),(0,s.jsx)(d.td,{children:"按提示的命令装好 tmux，或按上表换一个后端"})]})]})]}),`
`,(0,s.jsxs)(d.p,{children:[(0,s.jsx)(d.strong,{children:"下一步"}),"：都准备好了，去",(0,s.jsx)(d.a,{href:"/quickstart.html",children:"快速上手"}),"。"]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:d}={...h.R(),...e.components};return d?(0,s.jsx)(d,{...e,children:(0,s.jsx)(n,{...e})}):n(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["zh%2Fprerequisites.md"]={toc:[{id:"一览表",text:"一览表",depth:2},{id:"操作系统",text:"操作系统",depth:2},{id:"botmux-本身不需要-node",text:"botmux 本身：不需要 Node",depth:2},{id:"ai-编程-cli至少一种先自己跑通",text:"AI 编程 CLI：至少一种，先自己跑通",depth:2},{id:"tmux默认的会话后端",text:"tmux：默认的会话后端",depth:2},{id:"推荐部署在哪",text:"推荐部署在哪",depth:2},{id:"常见问题",text:"常见问题",depth:2}],title:"前置要求",headingTitle:"前置要求",frontmatter:{}},r.d(d,{},{default:c})}}]);