"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([[0],{qyN(e,r,s){s.N(r);var h=s.r("A"),l=s.r("R");function d(e){let r={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...l.R(),...e.components};return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)(r.h1,{id:"botmux",children:[(0,h.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#botmux",children:"#"}),"botmux"]}),`
`,(0,h.jsx)(r.p,{children:(0,h.jsx)(r.video,{src:"img/video-v0-overview.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,h.jsx)(r.p,{className:"lead",children:"在飞书里像拉同事一样，把 AI 编程工具拉进群干活。"}),`
`,(0,h.jsx)(r.p,{children:"让它们写代码、查问题、做评审，或定时汇报进展。手机上随时看进度、追问和打断，回到电脑还能接着处理同一个任务。"}),`
`,(0,h.jsxs)(r.h2,{id:"3-步上手",children:[(0,h.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#3-步上手",children:"#"}),"3 步上手"]}),`
`,(0,h.jsxs)(r.h3,{id:"1-安装",children:[(0,h.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#1-安装",children:"#"}),"1. 安装"]}),`
`,(0,h.jsx)(h.Fragment,{children:(0,h.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,h.jsx)(r.code,{children:(0,h.jsxs)(r.span,{className:"line",children:[(0,h.jsx)(r.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,h.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:" -fsSL"}),(0,h.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:" https://raw.githubusercontent.com/deepcoldy/botmux/master/install.sh"}),(0,h.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,h.jsx)(r.span,{style:{color:"var(--shiki-token-function)"},children:" sh"})]})})})}),`
`,(0,h.jsx)(r.p,{children:"支持 Linux / macOS（x64 / arm64），运行不需要 Node；Windows 请在 WSL2 中使用。"}),`
`,(0,h.jsxs)(r.h3,{id:"2-扫码配置第一个机器人",children:[(0,h.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#2-扫码配置第一个机器人",children:"#"}),"2. 扫码配置第一个机器人"]}),`
`,(0,h.jsx)(h.Fragment,{children:(0,h.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,h.jsx)(r.code,{children:(0,h.jsxs)(r.span,{className:"line",children:[(0,h.jsx)(r.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,h.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:" setup"})]})})})}),`
`,(0,h.jsx)(r.p,{children:"按向导用飞书扫码，选择已安装并登录的 CLI，再选一个默认工作目录。应用创建、权限配置和发布会自动完成。"}),`
`,(0,h.jsxs)(r.h3,{id:"3-启动拉进群开干",children:[(0,h.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#3-启动拉进群开干",children:"#"}),"3. 启动，拉进群开干"]}),`
`,(0,h.jsx)(h.Fragment,{children:(0,h.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,h.jsx)(r.code,{children:(0,h.jsxs)(r.span,{className:"line",children:[(0,h.jsx)(r.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,h.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:" start"})]})})})}),`
`,(0,h.jsx)(r.p,{children:"把机器人拉进飞书群，@ 它说「看看这个项目怎么构建」，或「帮我修复这个报错」。不想建群，直接私聊机器人也可以。"}),`
`,(0,h.jsxs)(r.p,{children:["➡️ 第一次安装请看",(0,h.jsx)(r.a,{href:"/quickstart.html",children:"快速上手"}),"；先确认 CLI、tmux 等准备项见",(0,h.jsx)(r.a,{href:"/prerequisites.html",children:"前置要求"}),"。"]}),`
`,(0,h.jsxs)(r.blockquote,{children:[`
`,(0,h.jsxs)(r.p,{children:["Mac 也可以直接安装已签名、公证的原生 Swift ",(0,h.jsx)(r.a,{href:"/desktop.html",children:"Botmux Desktop"}),"（支持 Apple Silicon ",(0,h.jsx)(r.code,{children:"arm64"})," 与 Intel ",(0,h.jsx)(r.code,{children:"x64"}),"，macOS 13.0+）：双击即可在本地完成扫码配置，无需先在终端初始化，并支持运行时自动更新与 ",(0,h.jsx)(r.code,{children:"~/.botmux/bin/botmux"})," CLI shim。"]}),`
`]}),`
`,(0,h.jsxs)(r.h2,{id:"日常能怎么用",children:[(0,h.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日常能怎么用",children:"#"}),"日常能怎么用"]}),`

































`,(0,h.jsxs)(r.table,{children:[(0,h.jsx)(r.thead,{children:(0,h.jsxs)(r.tr,{children:[(0,h.jsx)(r.th,{children:"想做什么"}),(0,h.jsx)(r.th,{children:"可以直接这样说 / 看这里"})]})}),(0,h.jsxs)(r.tbody,{children:[(0,h.jsxs)(r.tr,{children:[(0,h.jsx)(r.td,{children:"写代码、修问题"}),(0,h.jsxs)(r.td,{children:["「@机器人 修复这个报错，并补上测试。」 · ",(0,h.jsx)(r.a,{href:"/cards.html",children:"实时卡片"})]})]}),(0,h.jsxs)(r.tr,{children:[(0,h.jsx)(r.td,{children:"排查故障、值班答疑"}),(0,h.jsxs)(r.td,{children:["「@机器人 看看这段日志，最可能是什么原因？」 · ",(0,h.jsx)(r.a,{href:"/oncall.html",children:"Oncall 模式"})]})]}),(0,h.jsxs)(r.tr,{children:[(0,h.jsx)(r.td,{children:"多个 AI 一起评审"}),(0,h.jsxs)(r.td,{children:["让不同机器人独立检查同一个改动 · ",(0,h.jsx)(r.a,{href:"/multi-bot.html",children:"多机器人协作"})]})]}),(0,h.jsxs)(r.tr,{children:[(0,h.jsx)(r.td,{children:"定时汇报"}),(0,h.jsxs)(r.td,{children:["「每个工作日早上总结昨天的进展和今天的风险。」 · ",(0,h.jsx)(r.a,{href:"/schedule.html",children:"定时任务"})]})]}),(0,h.jsxs)(r.tr,{children:[(0,h.jsx)(r.td,{children:"在手机上继续跟进"}),(0,h.jsxs)(r.td,{children:["随时追问、打断，需要时直接操作 · ",(0,h.jsx)(r.a,{href:"/web-terminal.html",children:"Web 终端"})]})]}),(0,h.jsxs)(r.tr,{children:[(0,h.jsx)(r.td,{children:"接续电脑上已有的任务"}),(0,h.jsxs)(r.td,{children:["接入正在运行的会话，或搬到另一个群 · ",(0,h.jsx)(r.a,{href:"/adopt.html",children:"会话接入"})," · ",(0,h.jsx)(r.a,{href:"/relay.html",children:"会话接力"})]})]})]})]}),`
`,(0,h.jsxs)(r.h2,{id:"按需探索更多能力",children:[(0,h.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按需探索更多能力",children:"#"}),"按需探索更多能力"]}),`
`,(0,h.jsxs)(r.ul,{children:[`
`,(0,h.jsxs)(r.li,{children:[(0,h.jsx)(r.strong,{children:"并行与编排"}),"：",(0,h.jsx)(r.a,{href:"/multi-topic.html",children:"多话题协作"})," · ",(0,h.jsx)(r.a,{href:"/project-card.html",children:"项目进度卡"})," · ",(0,h.jsx)(r.a,{href:"/decision-board.html",children:"决策看板与管家"})]}),`
`,(0,h.jsxs)(r.li,{children:[(0,h.jsx)(r.strong,{children:"团队与自动化"}),"：",(0,h.jsx)(r.a,{href:"/roles.html",children:"角色与团队"})," · ",(0,h.jsx)(r.a,{href:"/webhook.html",children:"Webhook"})," · ",(0,h.jsx)(r.a,{href:"/headless-session.html",children:"无群自动化会话"})]}),`
`,(0,h.jsxs)(r.li,{children:[(0,h.jsx)(r.strong,{children:"管理与个性化"}),"：",(0,h.jsx)(r.a,{href:"/dashboard.html",children:"Dashboard"})," · ",(0,h.jsx)(r.a,{href:"/voice.html",children:"语音总结"})," · ",(0,h.jsx)(r.a,{href:"/sandbox.html",children:"文件沙盒"})]}),`
`,(0,h.jsxs)(r.li,{children:[(0,h.jsx)(r.strong,{children:"多机器协作"}),"：",(0,h.jsx)(r.a,{href:"/platform.html",children:"中心化平台（开源）"}),"，单机使用不需要部署它"]}),`
`]}),`
`,(0,h.jsxs)(r.p,{children:[(0,h.jsx)(r.a,{href:"/adapters.html",children:"查看支持的 30+ CLI / Agent"}),"，或浏览左侧功能目录找到完整说明。"]}),`
`,(0,h.jsxs)(r.h2,{id:"需要进阶信息时",children:[(0,h.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要进阶信息时",children:"#"}),"需要进阶信息时"]}),`
`,(0,h.jsxs)(r.ul,{children:[`
`,(0,h.jsxs)(r.li,{children:[(0,h.jsx)(r.strong,{children:"配置与命令"}),"：",(0,h.jsx)(r.a,{href:"/cli-commands.html",children:"CLI 命令"})," · ",(0,h.jsx)(r.a,{href:"/slash-commands.html",children:"斜杠命令"})," · ",(0,h.jsx)(r.a,{href:"/bots-json.html",children:"bots.json"})," · ",(0,h.jsx)(r.a,{href:"/global-settings.html",children:"全局设置"})," · ",(0,h.jsx)(r.a,{href:"/best-practices.html",children:"最佳实践"})]}),`
`,(0,h.jsxs)(r.li,{children:[(0,h.jsx)(r.strong,{children:"深入原理"}),"：",(0,h.jsx)(r.a,{href:"/architecture.html",children:"架构总览"})," · ",(0,h.jsx)(r.a,{href:"/session-model.html",children:"会话与话题模型"})]}),`
`,(0,h.jsxs)(r.li,{children:[(0,h.jsx)(r.strong,{children:"遇到问题"}),"：",(0,h.jsx)(r.a,{href:"/faq.html",children:"FAQ / 排错"})," · ",(0,h.jsx)(r.a,{href:"/pitfalls.html",children:"常见踩坑"})]}),`
`]}),`
`,(0,h.jsxs)(r.blockquote,{children:[`
`,(0,h.jsxs)(r.p,{children:["项目地址：",(0,h.jsx)(r.a,{href:"https://github.com/deepcoldy/botmux",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/deepcoldy/botmux"})]}),`
`]})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...l.R(),...e.components};return r?(0,h.jsx)(r,{...e,children:(0,h.jsx)(d,{...e})}):d(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["zh%2Findex.md"]={toc:[{id:"3-步上手",text:"3 步上手",depth:2},{id:"1-安装",text:"1. 安装",depth:3},{id:"2-扫码配置第一个机器人",text:"2. 扫码配置第一个机器人",depth:3},{id:"3-启动拉进群开干",text:"3. 启动，拉进群开干",depth:3},{id:"日常能怎么用",text:"日常能怎么用",depth:2},{id:"按需探索更多能力",text:"按需探索更多能力",depth:2},{id:"需要进阶信息时",text:"需要进阶信息时",depth:2}],title:"botmux",headingTitle:"botmux",frontmatter:{}},s.d(r,{},{default:i})}}]);