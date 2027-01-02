"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["cx"],{RA(e,s,r){r.N(s);var n=r.r("A"),i=r.r("R");function l(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"快速上手",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#快速上手",children:"#"}),"快速上手"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.video,{src:"img/video-v1-quickstart.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,n.jsx)(s.p,{children:"跟着下面 3 步，把第一个 AI 机器人拉进飞书。只是在别人已经搭好的群里使用机器人，则不需要安装任何东西。"}),`
`,(0,n.jsxs)(s.h2,{id:"开始前",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开始前",children:"#"}),"开始前"]}),`
`,(0,n.jsxs)(s.p,{children:["准备一台 Linux / macOS 机器、一个飞书账号，以及一种",(0,n.jsx)(s.strong,{children:"已安装、登录并能在终端正常对话的 AI CLI"}),"（如 Claude Code、Codex）。tmux 等准备项见",(0,n.jsx)(s.a,{href:"/prerequisites.html",children:"前置要求"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"第-1-步--安装",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-1-步--安装",children:"#"}),"第 1 步 · 安装"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -fsSL"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" https://raw.githubusercontent.com/deepcoldy/botmux/master/install.sh"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" sh"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:["装完",(0,n.jsx)(s.strong,{children:"开一个新终端"}),"，让 ",(0,n.jsx)(s.code,{children:"botmux"})," 命令生效。安装的是自包含程序，运行不需要 Node；Windows 请在 WSL2 中使用。"]}),`
`,(0,n.jsxs)(s.p,{children:["也可以执行 ",(0,n.jsx)(s.code,{children:"npm install -g botmux"}),"（安装本身需要 Node ≥ 22），两种安装方式得到的是同一个程序。"]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Mac 桌面版"}),"：",(0,n.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/releases",rel:"noopener noreferrer",target:"_blank",children:"GitHub Releases"})," 提供已签名、公证的 DMG。当前版本完全没配过机器人时，仍需先按本页第 1、2 步用命令行完成一次初始化，再回 App 点「启动」；已有 ",(0,n.jsx)(s.code,{children:"~/.botmux"})," 配置可以直接打开。详见 ",(0,n.jsx)(s.a,{href:"/desktop.html",children:"macOS 桌面版"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"第-2-步--扫码配置机器人",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-2-步--扫码配置机器人",children:"#"}),"第 2 步 · 扫码配置机器人"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" setup"})]})})})}),`
`,(0,n.jsx)(s.p,{children:"用方向键选择、回车确认，依次完成："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"创建飞书应用"}),"：选择「一次扫码创建新应用」，给机器人起名字，再用飞书扫码。botmux 会自动配置权限并发布应用，扫码人自动成为管理员。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"选择 CLI"}),"：选这个机器人要使用的 AI CLI，可以输入文字搜索。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"选择工作目录"}),"：第一次建议选「固定默认目录」，填一个已存在的项目目录，例如 ",(0,n.jsx)(s.code,{children:"~/projects/my-app"}),"。之后新话题会直接在这里启动。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["已经有飞书应用，也可以选择已有应用或手动输入凭证。自动配置未完成时，按向导提示处理，详见 ",(0,n.jsx)(s.a,{href:"/faq.html#manual-open-platform-setup",children:"FAQ · 手动补全开放平台配置"}),"。"]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsxs)(s.p,{children:["按 ",(0,n.jsx)(s.code,{children:"Esc"})," 会取消本次 setup，不写入配置。扫码登录状态会留在本机，下次添加机器人通常只需确认账号。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"第-3-步--启动并开聊",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-3-步--启动并开聊",children:"#"}),"第 3 步 · 启动并开聊"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" start"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:["第一次启动若询问「反馈存储」，",(0,n.jsx)(s.strong,{children:"直接回车使用默认的 SQLite"}),"。然后在飞书里："]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"建一个话题群（普通群也可以），在「群设置 → 群机器人」中添加刚配置的机器人。"}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"@ 机器人"}),"发一条消息，例如「@机器人 看看这个项目怎么构建，并跑一下测试」。"]}),`
`,(0,n.jsx)(s.li,{children:"等它返回一张实时更新的卡片；完成后，在同一会话里继续追问即可。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/img/unified-reply-card-preview.png",alt:"回复卡片：处理中与完成后"})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"每次都要 @ 吗？"})," 群里默认需要 @；已开始的话题里，满足条件时可以接着聊。详见 ",(0,n.jsx)(s.a,{href:"/mention-mode.html",children:"@ 策略"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"不想建群？"})," 直接私聊机器人。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"想让机器重启后自动运行？"})," 跑通后再执行 ",(0,n.jsx)(s.code,{children:"botmux autostart enable"}),"；细节见",(0,n.jsx)(s.a,{href:"/cli-commands.html#autostart",children:"开机自启"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"跑通之后",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#跑通之后",children:"#"}),"跑通之后"]}),`
`,(0,n.jsx)(s.p,{children:"试着把这些日常任务交给它："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"「帮我修复这个报错，并补上测试。」"}),`
`,(0,n.jsx)(s.li,{children:"「总结一下这个项目最近一周的改动。」"}),`
`,(0,n.jsxs)(s.li,{children:["「每个工作日早上汇报这个群的待办和风险。」（",(0,n.jsx)(s.a,{href:"/schedule.html",children:"定时任务"}),"）"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["更多玩法见",(0,n.jsx)(s.a,{href:"/index.html#%E6%97%A5%E5%B8%B8%E8%83%BD%E6%80%8E%E4%B9%88%E7%94%A8",children:"文档首页的日常场景"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"没反应先看这两项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#没反应先看这两项",children:"#"}),"没反应？先看这两项"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" status"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # 服务是否在运行"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" logs"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"     # 查看连接、权限和 CLI 启动错误"})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["群里发消息要 @ 机器人；改过配置后执行 ",(0,n.jsx)(s.code,{children:"botmux restart"}),"。完整排查见 ",(0,n.jsx)(s.a,{href:"/faq.html#%E6%9C%BA%E5%99%A8%E4%BA%BA%E4%B8%8D%E5%9B%9E%E5%A4%8D%E6%80%8E%E4%B9%88%E6%8E%92%E6%9F%A5",children:"FAQ · 机器人不回复"}),"和",(0,n.jsx)(s.a,{href:"/pitfalls.html",children:"常见踩坑"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"需要时再查进阶配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要时再查进阶配置",children:"#"}),"需要时再查：进阶配置"]}),`

































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"需求"}),(0,n.jsx)(s.th,{children:"参考页"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"脚本化添加机器人、仅本地使用"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"/cli-commands.html#scripted-setup",children:"CLI 命令 · 脚本化配置"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"添加内置清单之外的权限"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"/cli-commands.html#extra-scopes",children:"CLI 命令 · 额外权限"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"设置首次上线欢迎语"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"/bots-json.html#welcome-message",children:"bots.json · 上线欢迎语"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"手动补全应用配置、可选事件"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.a,{href:"/faq.html#manual-open-platform-setup",children:"FAQ · 手动配置"})," · ",(0,n.jsx)(s.a,{href:"/faq.html#optional-events",children:"可选事件"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"升级、安装指定版本、源码更新"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"/cli-commands.html#upgrade",children:"CLI 命令 · 升级"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"更换反馈存储"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"/feedback-storage.html",children:"反馈数据存储与迁移"})})]})]})]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["zh%2Fquickstart.md"]={toc:[{id:"开始前",text:"开始前",depth:2},{id:"第-1-步--安装",text:"第 1 步 · 安装",depth:2},{id:"第-2-步--扫码配置机器人",text:"第 2 步 · 扫码配置机器人",depth:2},{id:"第-3-步--启动并开聊",text:"第 3 步 · 启动并开聊",depth:2},{id:"跑通之后",text:"跑通之后",depth:2},{id:"没反应先看这两项",text:"没反应？先看这两项",depth:2},{id:"需要时再查进阶配置",text:"需要时再查：进阶配置",depth:2}],title:"快速上手",headingTitle:"快速上手",frontmatter:{}},r.d(s,{},{default:d})}}]);