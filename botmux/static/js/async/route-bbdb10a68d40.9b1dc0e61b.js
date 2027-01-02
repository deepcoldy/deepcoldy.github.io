"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["6k"],{KO(e,d,s){s.N(d);var r=s.r("A"),c=s.r("R");function h(e){let d={a:"a",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...c.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(d.h1,{id:"架构总览",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#架构总览",children:"#"}),"架构总览"]}),`
`,(0,r.jsx)(d.p,{children:(0,r.jsx)(d.video,{src:"img/video-v9-architecture.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,r.jsxs)(d.p,{children:["botmux 做的事情一句话就能说清：",(0,r.jsx)(d.strong,{children:"把飞书里的消息，变成 AI 编程 CLI 的输入；再把 CLI 的输出，变回飞书里的卡片。"})," 这一页讲它由哪些进程组成、一条消息怎么走、重启时会发生什么。日常使用不需要读懂这些，排查问题或参与开发时再来看就行。"]}),`
`,(0,r.jsxs)(d.h2,{id:"一张图看懂",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#一张图看懂",children:"#"}),"一张图看懂"]}),`
`,(0,r.jsx)(d.p,{children:(0,r.jsx)(d.img,{src:"/img/arch-overview-zh.png",alt:"botmux 进程结构：supervisor 拉起每个 bot 的 daemon、Dashboard 和插件服务；daemon 为每个话题起一个 worker，worker 通过 tmux 等会话后端连接 CLI 进程"})}),`
`,(0,r.jsxs)(d.h2,{id:"cli-bridge-design",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cli-bridge-design",children:"#"}),"设计取舍：桥接完整 CLI"]}),`
`,(0,r.jsxs)(d.p,{children:["botmux ",(0,r.jsx)(d.strong,{children:"不重新实现"})," Agent 能力。记忆、上下文管理、工具调用、权限、plan mode、",(0,r.jsx)(d.code,{children:"/"})," 命令、MCP 这些交给 CLI 自己做。多数 CLI 原生能力无需 botmux 重造，CLI 升级通常直接受益；接口、参数、输出格式或 resume 语义有变时，对应适配器仍可能要跟进。"]}),`
`,(0,r.jsx)(d.p,{children:"用户照常发自然语言。daemon 在后台把消息和系统指令用结构化格式（XML 标签）分开包好，再交给 CLI，用户不需要自己写任何格式。"}),`
`,(0,r.jsxs)(d.p,{children:["和「基于 Agent SDK 重新搭建」的方案相比，下表只对比",(0,r.jsx)(d.strong,{children:"可核验的集成边界"}),"，不对其它方案下「必然缺失」的结论："]}),`








































`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"集成边界"}),(0,r.jsx)(d.th,{children:"botmux"}),(0,r.jsx)(d.th,{children:"基于 Agent SDK 的方案"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"桥接对象"}),(0,r.jsxs)(d.td,{children:["完整 CLI 进程（含 hooks / memory / plan mode / MCP / ",(0,r.jsx)(d.code,{children:"/"})," 命令等 CLI 自带运行时）"]}),(0,r.jsx)(d.td,{children:"SDK 暴露的接口面"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"CLI 升级"}),(0,r.jsx)(d.td,{children:"多数直接受益；接口 / resume 有变时适配器跟进"}),(0,r.jsx)(d.td,{children:"取决于 SDK 版本与集成实现"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"记忆 / 上下文"}),(0,r.jsx)(d.td,{children:"直接复用 CLI 内建"}),(0,r.jsx)(d.td,{children:"取决于 SDK / 自建"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"多 CLI / Agent"}),(0,r.jsx)(d.td,{children:"30+ 适配器，在配置里切换"}),(0,r.jsx)(d.td,{children:"取决于 SDK 覆盖面"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"多机器人"}),(0,r.jsx)(d.td,{children:"同群多 bot，按 @ 分派"}),(0,r.jsx)(d.td,{children:"取决于实现"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"终端直连"}),(0,r.jsxs)(d.td,{children:["用 tmux 后端时，可 ",(0,r.jsx)(d.code,{children:"tmux attach"})," 进真实 CLI 进程"]}),(0,r.jsx)(d.td,{children:"取决于实现"})]})]})]}),`
`,(0,r.jsxs)(d.h2,{id:"各进程分别做什么",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#各进程分别做什么",children:"#"}),"各进程分别做什么"]}),`



































`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"进程"}),(0,r.jsx)(d.th,{children:"有几个"}),(0,r.jsx)(d.th,{children:"做什么"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"supervisor"}),(0,r.jsx)(d.td,{children:"每台机器 1 个"}),(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"botmux start"})," 起来的就是它。负责启动每个 bot 的 daemon、Dashboard 和插件服务，谁崩了就把谁拉起来"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"daemon"}),(0,r.jsx)(d.td,{children:(0,r.jsx)(d.strong,{children:"每个 bot 1 个"})}),(0,r.jsx)(d.td,{children:"连飞书长连接收消息，判断消息该不该处理、归哪个会话，处理斜杠命令，管理会话的创建、恢复和关闭"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"worker"}),(0,r.jsx)(d.td,{children:"每个活跃话题 1 个"}),(0,r.jsxs)(d.td,{children:["通过适配器启动 CLI，把飞书消息输入进去，把终端输出整理成流式卡片发回飞书；同时提供该会话的 ",(0,r.jsx)(d.a,{href:"/web-terminal.html",children:"Web 终端"})]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"CLI 进程"}),(0,r.jsx)(d.td,{children:"每个话题 1 个"}),(0,r.jsx)(d.td,{children:"真正干活的 AI 编程 CLI，跑在 tmux 等后端里，和你在终端里直接用它一样"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"dashboard"}),(0,r.jsx)(d.td,{children:"每台机器 1 个"}),(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.a,{href:"/dashboard.html",children:"管理后台"}),"，默认端口 7891"]})]})]})]}),`
`,(0,r.jsx)(d.p,{children:"几个要点："}),`
`,(0,r.jsxs)(d.ul,{children:[`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.strong,{children:"一个 bot 一个 daemon，进程彼此隔离。"})," 一个 bot 出问题不会拖垮其它 bot。多机器人见 ",(0,r.jsx)(d.a,{href:"/multi-bot.html",children:"多机器人"}),"。"]}),`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.strong,{children:"worker 和 CLI 之间隔着一层「会话后端」。"})," 默认是 tmux：CLI 常驻在 tmux 里，worker 或 daemon 重启都不会打断它。"]}),`
`,(0,r.jsxs)(d.li,{children:["不想接飞书、只想用 HTTP API 驱动 CLI？可以用单进程的 ",(0,r.jsx)(d.a,{href:"/api-core-only.html",children:"Core-only 模式"}),"，它不走 supervisor，也不需要 ",(0,r.jsx)(d.code,{children:"bots.json"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(d.h2,{id:"一条消息是怎么走的",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#一条消息是怎么走的",children:"#"}),"一条消息是怎么走的"]}),`
`,(0,r.jsx)(d.p,{children:(0,r.jsx)(d.img,{src:"/img/arch-message-flow-zh.png",alt:"一条消息的流程：飞书推送、daemon 过滤、命令分类、找到或创建会话、输出变成卡片"})}),`
`,(0,r.jsx)(d.p,{children:"以「在话题里 @bot 说一句话」为例："}),`
`,(0,r.jsxs)(d.ol,{children:[`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.strong,{children:"飞书推送消息给 daemon。"})," daemon 先判断这条消息要不要处理：是不是 @ 了自己、在不在自己负责的话题里、发消息的人有没有权限。"]}),`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.strong,{children:"识别斜杠命令。"})," 以 ",(0,r.jsx)(d.code,{children:"/"})," 开头的消息先按命令表分类（如 ",(0,r.jsx)(d.code,{children:"/close"}),"、",(0,r.jsx)(d.code,{children:"/restart"}),"），由 daemon 直接处理，或转交给 CLI。完整列表见 ",(0,r.jsx)(d.a,{href:"/slash-commands.html",children:"斜杠命令"}),"。"]}),`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.strong,{children:"找到或创建会话。"})," 新话题会启动一个新的 worker 和 CLI；已有会话就直接复用，把消息输入给正在运行的 CLI。"]}),`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.strong,{children:"把输出变成卡片。"})," worker 持续读取 CLI 的输出，转成 Markdown，实时更新飞书里的流式卡片，回合结束时给出最终回复。"]}),`
`,(0,r.jsxs)(d.li,{children:[(0,r.jsx)(d.strong,{children:"CLI 也能主动发消息。"})," botmux 会给 CLI 注入一组内置 Skill（如 ",(0,r.jsx)(d.code,{children:"botmux-send"}),"、",(0,r.jsx)(d.code,{children:"botmux-schedule"}),"、",(0,r.jsx)(d.code,{children:"botmux-history"}),"），CLI 用它们往话题里发消息、建定时任务、读群聊记录等。详见 ",(0,r.jsx)(d.a,{href:"/skill-cli.html",children:"Skill 与 CLI 命令"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(d.h2,{id:"重启时会发生什么",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重启时会发生什么",children:"#"}),"重启时会发生什么"]}),`
`,(0,r.jsx)(d.p,{children:(0,r.jsx)(d.img,{src:"/img/arch-restart-zh.png",alt:"重启时各会话后端的表现：tmux 等常驻后端保留 CLI，pty 后端会重新拉起"})}),`
`,(0,r.jsxs)(d.p,{children:[(0,r.jsx)(d.code,{children:"botmux restart"})," 会重启 daemon 和 worker，CLI 进程是否跟着重启，取决于会话后端："]}),`

























`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"后端"}),(0,r.jsx)(d.th,{children:"怎么开启"}),(0,r.jsx)(d.th,{children:"daemon 重启后"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.strong,{children:"tmux"}),"（默认）"]}),(0,r.jsx)(d.td,{children:"什么都不用配"}),(0,r.jsx)(d.td,{children:"CLI 一直活着，下次消息自动重新接上，上下文不丢"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"zmx / zellij / herdr / hc"}),(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"backendType"})," 或 ",(0,r.jsx)(d.code,{children:"BACKEND_TYPE"})," 显式指定"]}),(0,r.jsx)(d.td,{children:"同样常驻，需要装对应工具"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:"pty"}),(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"BACKEND_TYPE=pty"})," 或 ",(0,r.jsx)(d.code,{children:'backendType: "pty"'})," 显式指定"]}),(0,r.jsx)(d.td,{children:"CLI 跟着退出，重启后重新拉起"})]})]})]}),`
`,(0,r.jsxs)(d.p,{children:["tmux 不可用时，botmux ",(0,r.jsx)(d.strong,{children:"不会悄悄降级到 pty"}),"，而是拦下新会话并弹卡提示安装。细节见 ",(0,r.jsx)(d.a,{href:"/tmux.html",children:"tmux 会话常驻"})," 和 ",(0,r.jsx)(d.a,{href:"/zmx.html",children:"ZMX 后端"}),"。"]}),`
`,(0,r.jsx)(d.p,{children:"daemon 启动时会自动恢复之前活跃的会话，所以飞书里的话题重启后可以接着聊。"}),`
`,(0,r.jsxs)(d.h2,{id:"文件放在哪",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#文件放在哪",children:"#"}),"文件放在哪"]}),`

























`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"路径"}),(0,r.jsx)(d.th,{children:"内容"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"~/.botmux/bots.json"})}),(0,r.jsxs)(d.td,{children:["机器人配置，见 ",(0,r.jsx)(d.a,{href:"/bots-json.html",children:"bots.json"})]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"~/.botmux/.env"})}),(0,r.jsxs)(d.td,{children:["全局环境变量，见 ",(0,r.jsx)(d.a,{href:"/env.html",children:"环境变量"})]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"~/.botmux/data/"})}),(0,r.jsxs)(d.td,{children:["会话数据，每个 bot 一个 SQLite 库（",(0,r.jsx)(d.code,{children:"session-stores/<appId>/sessions.db"}),"）"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"~/.botmux/logs/"})}),(0,r.jsxs)(d.td,{children:["日志：",(0,r.jsx)(d.code,{children:"daemon-<序号>-out.log"})," / ",(0,r.jsx)(d.code,{children:"-err.log"}),"、",(0,r.jsx)(d.code,{children:"dashboard-out.log"})," 等，也可以直接 ",(0,r.jsx)(d.code,{children:"botmux logs"})]})]})]})]}),`
`,(0,r.jsxs)(d.h2,{id:"源码地图给贡献者",children:[(0,r.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#源码地图给贡献者",children:"#"}),"源码地图（给贡献者）"]}),`
`,(0,r.jsx)(d.p,{children:"想改代码时，从这几个目录入手："}),`

























































`,(0,r.jsxs)(d.table,{children:[(0,r.jsx)(d.thead,{children:(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.th,{children:"位置"}),(0,r.jsx)(d.th,{children:"职责"})]})}),(0,r.jsxs)(d.tbody,{children:[(0,r.jsxs)(d.tr,{children:[(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"src/cli.ts"}),"、",(0,r.jsx)(d.code,{children:"src/cli/"})]}),(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"botmux"})," 命令行入口和各子命令"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"src/index-supervisor.ts"}),"、",(0,r.jsx)(d.code,{children:"src/core/fleet-supervisor.ts"})]}),(0,r.jsx)(d.td,{children:"supervisor：拉起并看护 daemon、dashboard、插件服务"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"src/daemon.ts"})}),(0,r.jsx)(d.td,{children:"daemon 的编排层，把各模块组装起来"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"src/worker.ts"})}),(0,r.jsx)(d.td,{children:"worker 进程：管理 CLI、渲染卡片、提供 Web 终端"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsxs)(d.td,{children:[(0,r.jsx)(d.code,{children:"src/bot-registry.ts"}),"、",(0,r.jsx)(d.code,{children:"src/config.ts"})]}),(0,r.jsxs)(d.td,{children:["读取 ",(0,r.jsx)(d.code,{children:"bots.json"})," 与全局配置"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"src/adapters/cli/"})}),(0,r.jsx)(d.td,{children:"CLI 适配器，每种 CLI 一个文件（启动参数、输入方式、Skill 目录等）"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"src/adapters/backend/"})}),(0,r.jsx)(d.td,{children:"会话后端：tmux、pty、zmx、hc、zellij、herdr 等"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"src/core/"})}),(0,r.jsxs)(d.td,{children:["会话管理、命令表与路由（",(0,r.jsx)(d.code,{children:"command-schema.ts"})," / ",(0,r.jsx)(d.code,{children:"command-router.ts"}),"）、worker 池、定时任务等"]})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"src/im/lark/"})}),(0,r.jsx)(d.td,{children:"飞书相关：事件分发、卡片构建与回调、API 调用、消息解析"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"src/skills/"})}),(0,r.jsx)(d.td,{children:"注入给 CLI 的内置 Skill"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"src/dashboard/"})}),(0,r.jsx)(d.td,{children:"管理后台"})]}),(0,r.jsxs)(d.tr,{children:[(0,r.jsx)(d.td,{children:(0,r.jsx)(d.code,{children:"src/utils/"})}),(0,r.jsx)(d.td,{children:"空闲检测、终端截屏渲染、日志等工具"})]})]})]}),`
`,(0,r.jsxs)(d.p,{children:["新增一种 CLI 的完整步骤见仓库里的 ",(0,r.jsx)(d.code,{children:"src/adapters/cli/CLAUDE.md"}),"。"]})]})}function n(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:d}={...c.R(),...e.components};return d?(0,r.jsx)(d,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}n.__RSPRESS_PAGE_META={},n.__RSPRESS_PAGE_META["zh%2Farchitecture.md"]={toc:[{id:"一张图看懂",text:"一张图看懂",depth:2},{id:"cli-bridge-design",text:"设计取舍：桥接完整 CLI",depth:2},{id:"各进程分别做什么",text:"各进程分别做什么",depth:2},{id:"一条消息是怎么走的",text:"一条消息是怎么走的",depth:2},{id:"重启时会发生什么",text:"重启时会发生什么",depth:2},{id:"文件放在哪",text:"文件放在哪",depth:2},{id:"源码地图给贡献者",text:"源码地图（给贡献者）",depth:2}],title:"架构总览",headingTitle:"架构总览",frontmatter:{}},s.d(d,{},{default:n})}}]);