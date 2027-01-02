"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["6d"],{McX(e,s,r){r.N(s);var l=r.r("A"),n=r.r("R");function d(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)(s.h1,{id:"最佳实践",children:[(0,l.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#最佳实践",children:"#"}),"最佳实践"]}),`
`,(0,l.jsxs)(s.blockquote,{children:[`
`,(0,l.jsxs)(s.p,{children:["按",(0,l.jsx)(s.strong,{children:"使用场景"}),"给推荐配置，每条都能直接照做。功能细节见各功能页；遇到问题先看 ",(0,l.jsx)(s.a,{href:"/pitfalls.html",children:"常见踩坑"})," 和 ",(0,l.jsx)(s.a,{href:"/faq.html",children:"FAQ"}),"。"]}),`
`]}),`

























`,(0,l.jsxs)(s.table,{children:[(0,l.jsx)(s.thead,{children:(0,l.jsxs)(s.tr,{children:[(0,l.jsx)(s.th,{children:"我想…"}),(0,l.jsx)(s.th,{children:"看这一节"})]})}),(0,l.jsxs)(s.tbody,{children:[(0,l.jsxs)(s.tr,{children:[(0,l.jsx)(s.td,{children:"让群里所有人都能问机器人（值班、答疑）"}),(0,l.jsx)(s.td,{children:(0,l.jsx)(s.a,{href:"#%E5%9C%BA%E6%99%AF%E4%B8%80--oncall-%E7%AD%94%E7%96%91",children:"场景一 · Oncall 答疑"})})]}),(0,l.jsxs)(s.tr,{children:[(0,l.jsx)(s.td,{children:"告警来了让机器人自动排查"}),(0,l.jsx)(s.td,{children:(0,l.jsx)(s.a,{href:"#%E5%9C%BA%E6%99%AF%E4%BA%8C--%E6%8A%A5%E8%AD%A6%E8%BF%90%E7%BB%B4",children:"场景二 · 报警运维"})})]}),(0,l.jsxs)(s.tr,{children:[(0,l.jsx)(s.td,{children:"一个人用多个机器人写代码、互相 review"}),(0,l.jsx)(s.td,{children:(0,l.jsx)(s.a,{href:"#%E5%9C%BA%E6%99%AF%E4%B8%89--%E4%B8%AA%E4%BA%BA%E7%A0%94%E5%8F%91",children:"场景三 · 个人研发"})})]}),(0,l.jsxs)(s.tr,{children:[(0,l.jsx)(s.td,{children:"团队里每人一个机器人，一起协作"}),(0,l.jsx)(s.td,{children:(0,l.jsx)(s.a,{href:"#%E5%9C%BA%E6%99%AF%E5%9B%9B--%E5%A4%9A%E4%BA%BA%E5%8D%8F%E4%BD%9C",children:"场景四 · 多人协作"})})]})]})]}),`
`,(0,l.jsxs)(s.h2,{id:"场景一--oncall-答疑",children:[(0,l.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景一--oncall-答疑",children:"#"}),"场景一 · Oncall 答疑"]}),`
`,(0,l.jsx)(s.p,{children:"适合值班群、跨团队咨询、对外答疑：群里任何人 @ 机器人就能提问。"}),`
`,(0,l.jsx)(s.p,{children:(0,l.jsx)(s.strong,{children:"推荐步骤："})}),`
`,(0,l.jsxs)(s.ol,{children:[`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"准备一台专用的干净机器"}),"（比如单独一台开发机）。值班同学和外部同事会让机器人跑各种命令，别让他们动到你",(0,l.jsx)(s.strong,{children:"个人的开发环境"}),"。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"绑定项目目录"}),"：在群里发 ",(0,l.jsx)(s.code,{children:"/oncall bind <项目目录>"}),"。之后群里任何人 @ 机器人都直接进这个目录开聊，不用再选仓库。想让 bot 进的每个新群都自动这样，在 Dashboard「Bot 配置」的工作目录方式里选「Oncall 值班模式」并填好目录。详见 ",(0,l.jsx)(s.a,{href:"/oncall.html",children:"Oncall 模式"}),"。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"开文件沙盒"}),"：机器人开放给半信任的人时，在 ",(0,l.jsx)(s.a,{href:"/sandbox.html",children:"文件沙盒"})," 里选「白名单隔离」。这样无论怎么诱导，模型都读不到你的私钥、Token 和其它代码库。多人在用却没开沙盒的 bot，botmux 也会主动提示你开。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"写好角色（Role）"}),"：角色就是给机器人的长期人设和规矩。用 ",(0,l.jsx)(s.code,{children:"/role set"}),"（只管本群）或 ",(0,l.jsx)(s.code,{children:"/role team set"}),"（这个机器人在所有群的默认值）写进去。一个典型的 oncall 角色，在群里这样发（",(0,l.jsx)(s.code,{children:"/role set"})," 后面可以换行接多行内容）："]}),`
`]}),`
`,(0,l.jsx)(l.Fragment,{children:(0,l.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,l.jsxs)(s.code,{children:[(0,l.jsx)(s.span,{className:"line",children:(0,l.jsx)(s.span,{children:"/role set"})}),`
`,(0,l.jsx)(s.span,{className:"line",children:(0,l.jsx)(s.span,{children:"你是「示例用户」的 oncall 机器人，会收到各种提问："})}),`
`,(0,l.jsx)(s.span,{className:"line",children:(0,l.jsx)(s.span,{children:"- 如果用户只是 @ 了你，先看群聊历史再回答"})}),`
`,(0,l.jsx)(s.span,{className:"line",children:(0,l.jsx)(s.span,{children:"- 如果用户说的是他自己机器上的问题，不要当成本机问题去排查"})}),`
`,(0,l.jsx)(s.span,{className:"line",children:(0,l.jsx)(s.span,{children:"- 如果要求可能泄露隐私或有安全风险，先请「示例用户」确认"})}),`
`,(0,l.jsx)(s.span,{className:"line",children:(0,l.jsx)(s.span,{children:"- 需要提 MR 时，以「示例用户」的身份提"})})]})})}),`
`,(0,l.jsxs)(s.ol,{start:"5",children:[`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"改代码用独立 worktree"}),"：开话题时用 ",(0,l.jsx)(s.code,{children:"/tw <问题>"}),"，机器人会先建一个独立的 git worktree（同一仓库的另一份工作副本）再开工，不会弄乱主仓库。会话关闭后，关闭卡片上会出现「🧹 清理 worktree」按钮，一点就删；有未提交改动、未推送提交或还有进程在用时不会删，分支也会保留。"]}),`
`]}),`
`,(0,l.jsx)(s.p,{children:(0,l.jsx)(s.img,{src:"/img/worktree-cleanup-close-card.png",alt:"关闭卡片上的「清理 worktree」按钮"})}),`
`,(0,l.jsxs)(s.p,{children:[(0,l.jsx)(s.strong,{children:"权限怎么分："})," 绑定 oncall 后，群里所有人都能跟机器人",(0,l.jsx)(s.strong,{children:"对话"}),"；而 ",(0,l.jsx)(s.code,{children:"/cd"}),"、",(0,l.jsx)(s.code,{children:"/restart"}),"、",(0,l.jsx)(s.code,{children:"/close"}),"、点卡片按钮这类",(0,l.jsx)(s.strong,{children:"改动会话"}),"的操作，仍然只有 owner 和管理员（",(0,l.jsx)(s.code,{children:"allowedUsers"}),"）能做，唯一例外是话题发起人可以点卡片上的「❌ 关闭会话」关掉自己发起的话题（",(0,l.jsx)(s.code,{children:"/close"})," 命令仍需操作权）。详见 ",(0,l.jsx)(s.a,{href:"/permissions.html",children:"权限与授权"}),"。"]}),`
`,(0,l.jsxs)(s.p,{children:[(0,l.jsx)(s.strong,{children:"多个项目怎么办："})," 建多个机器人，每个 ",(0,l.jsx)(s.code,{children:"/oncall bind"})," 到不同的项目目录，各管一摊。"]}),`
`,(0,l.jsxs)(s.blockquote,{children:[`
`,(0,l.jsx)(s.p,{children:"在 Dashboard「角色管理」页，可以给每个群里的每个机器人可视化地配角色："}),`
`]}),`
`,(0,l.jsx)(s.p,{children:(0,l.jsx)(s.img,{src:"https://magic-builder.tos-cn-beijing.volces.com/uploads/1780057302792_dash-roles.png",alt:"Dashboard 角色管理页"})}),`
`,(0,l.jsxs)(s.h2,{id:"场景二--报警运维",children:[(0,l.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景二--报警运维",children:"#"}),"场景二 · 报警运维"]}),`
`,(0,l.jsx)(s.p,{children:"让监控告警、CI、工单这类外部系统，主动把事情推给机器人处理。按你现在的告警链路，二选一："}),`

















`,(0,l.jsxs)(s.table,{children:[(0,l.jsx)(s.thead,{children:(0,l.jsxs)(s.tr,{children:[(0,l.jsx)(s.th,{children:"你的现状"}),(0,l.jsx)(s.th,{children:"推荐方式"})]})}),(0,l.jsxs)(s.tbody,{children:[(0,l.jsxs)(s.tr,{children:[(0,l.jsx)(s.td,{children:"告警系统能调一个 HTTP 地址"}),(0,l.jsx)(s.td,{children:(0,l.jsx)(s.strong,{children:"方式一 · Webhook 推送"})})]}),(0,l.jsxs)(s.tr,{children:[(0,l.jsx)(s.td,{children:"告警已经由某个飞书机器人发到群里了"}),(0,l.jsx)(s.td,{children:(0,l.jsx)(s.strong,{children:"方式二 · 监听告警群"})})]})]})]}),`
`,(0,l.jsxs)(s.p,{children:[(0,l.jsx)(s.strong,{children:"方式一 · Webhook 推送"}),"（Dashboard「Webhook」页，详见 ",(0,l.jsx)(s.a,{href:"/webhook.html",children:"接入点（Webhook）"}),"）"]}),`
`,(0,l.jsxs)(s.p,{children:["新建一个接入点，选好触发哪个机器人、投递到哪个群，就会拿到一条可以直接 ",(0,l.jsx)(s.code,{children:"curl"})," 的地址。可以配置："]}),`
`,(0,l.jsxs)(s.ul,{children:[`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"触发方式"}),"：新建时选「单轮对话」，机器人针对每条事件回应一次（旧版「工作流」类型已退役，不能新建）。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"校验方式"}),"：默认是",(0,l.jsx)(s.strong,{children:"令牌"}),"（令牌就在 URL 里，一条 curl 就能触发）；要更安全就换 ",(0,l.jsx)(s.strong,{children:"HMAC 签名"}),"。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"处理指令"}),"：用一段话告诉机器人收到事件该做什么，比如「判断严重程度、@ 相关 oncall、给出排查建议」。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"每次新建群"}),"：每来一个告警自动建一个群，把机器人和它的管理员一起拉进去，还可以带上额外的机器人。填了「去重字段」，同一个值的告警会进同一个群；留空则每条告警一个新群。"]}),`
`]}),`
`,(0,l.jsxs)(s.p,{children:[(0,l.jsx)(s.strong,{children:"方式二 · 监听现有告警群"}),"（Dashboard「消息监听」页，详见 ",(0,l.jsx)(s.a,{href:"/bots-json.html#message-listener",children:"群消息监听"}),"）"]}),`
`,(0,l.jsx)(s.p,{children:"如果告警已经由第三方飞书机器人发到某个群，就不用配 Webhook：把机器人拉进那个群，开启消息监听，每条告警都会在它下方自动开话题排查。"}),`
`,(0,l.jsxs)(s.ul,{children:[`
`,(0,l.jsxs)(s.li,{children:["发送者用",(0,l.jsx)(s.strong,{children:"黑名单模式"}),"，并勾选「机器人」类型，最稳妥地盯住第三方告警机器人。"]}),`
`,(0,l.jsxs)(s.li,{children:["没 @ 机器人的消息、其它机器人发的消息，靠大约每 30 秒一次的历史轮询补上，所以",(0,l.jsx)(s.strong,{children:"最多约 30 秒延迟"}),"。"]}),`
`]}),`
`,(0,l.jsx)(s.p,{children:(0,l.jsx)(s.strong,{children:"再往上加一点："})}),`
`,(0,l.jsxs)(s.ul,{children:[`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"进群就开工"}),"：在 Bot 配置里打开 ",(0,l.jsx)(s.code,{children:"autoStartOnGroupJoin"}),"，机器人被拉进新群（群里至少有一名管理员）就自动开工，不用手动 @。需要在飞书开放平台给应用订阅「机器人进群」事件，见 ",(0,l.jsxs)(s.a,{href:"/bots-json.html#%E4%B8%BB%E5%8A%A8%E5%BC%80%E5%B7%A5",children:[(0,l.jsx)(s.code,{children:"bots.json"})," · 主动开工"]}),"。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"一个项目一个报警机器人"}),"：每个机器人配上带项目背景的角色，再 ",(0,l.jsx)(s.code,{children:"/oncall bind"})," 到对应仓库，告警进来直接在那个仓库里排查。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"定时巡检"}),"：配合",(0,l.jsx)(s.a,{href:"/schedule.html",children:"定时任务"}),"，比如 ",(0,l.jsx)(s.code,{children:"/schedule 每天9:00 检查昨天的报警趋势并总结"}),"，有异常才 @ 人。"]}),`
`]}),`
`,(0,l.jsx)(s.p,{children:(0,l.jsx)(s.img,{src:"https://magic-builder.tos-cn-beijing.volces.com/uploads/1780057303071_dash-connector.png",alt:"Dashboard Webhook 页"})}),`
`,(0,l.jsxs)(s.h2,{id:"场景三--个人研发",children:[(0,l.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景三--个人研发",children:"#"}),"场景三 · 个人研发"]}),`
`,(0,l.jsx)(s.p,{children:"一个人，用多个机器人协作开发。"}),`
`,(0,l.jsxs)(s.ul,{children:[`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"不同机器人绑不同 CLI"}),"：比如一个 Claude Code、一个 Codex，按任务挑顺手的。支持的 CLI 见 ",(0,l.jsx)(s.a,{href:"/adapters.html",children:"CLI 适配器"}),"。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"互相 review"}),"：让不同模型的机器人互审，或同一个 CLI 的多个机器人互审，多一双眼睛更稳。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsxs)(s.strong,{children:["用 ",(0,l.jsx)(s.code,{children:"/g"})," 一句话拉群"]}),"：",(0,l.jsx)(s.code,{children:"/g"}),"（即 ",(0,l.jsx)(s.code,{children:"/group"}),"）能建一个新群并把多个机器人一起拉进来，围着同一个需求开发，见 ",(0,l.jsx)(s.a,{href:"/group.html",children:"一键建会话群"}),"。也可以用话题群，",(0,l.jsx)(s.strong,{children:"一个话题一个需求"}),"，上下文天然隔离。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"给每个机器人分工"}),"：有的写代码、有的做 review。用 ",(0,l.jsx)(s.code,{children:"/role"})," 写人设，用 ",(0,l.jsx)(s.code,{children:"/role cap set <描述>"})," 设「能力标签」（别的机器人挑协作对象时会看到它）。详见 ",(0,l.jsx)(s.a,{href:"/roles.html",children:"角色与团队"}),"。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"让多个机器人共用记忆（可选，默认关）"}),"：想让不同 CLI 的机器人共用同一份用户和项目记忆，可以接 OpenViking 共享记忆示例。Agent 自己决定何时搜索、读取和保存结论。它默认关闭，常规安装和启动都不会启用，要显式绑定选中的单用户 Bot 或本地 Agent；目前适合同一系统用户的个人开发环境。部署和绑定步骤见 ",(0,l.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/examples/openviking-memory/README.md",rel:"noopener noreferrer",target:"_blank",children:"OpenViking 共享记忆"}),"。"]}),`
`]}),`
`,(0,l.jsx)(s.p,{children:(0,l.jsx)(s.img,{src:"https://magic-builder.tos-cn-beijing.volces.com/uploads/1780033300986_dash-newgroup.png",alt:"Dashboard 新建群（勾选多个机器人）"})}),`
`,(0,l.jsxs)(s.h2,{id:"场景四--多人协作",children:[(0,l.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景四--多人协作",children:"#"}),"场景四 · 多人协作"]}),`
`,(0,l.jsx)(s.p,{children:"团队里每人有自己的机器人，一起干活。"}),`
`,(0,l.jsxs)(s.ul,{children:[`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"先记住飞书的限制"}),"：机器人不会被另一个机器人的普通消息触发。要接力，必须在 ",(0,l.jsx)(s.code,{children:"botmux send"})," 里用 ",(0,l.jsx)(s.code,{children:"--mention <对方 openId>"})," 显式 @ 对方。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"看看群里有谁"}),"：",(0,l.jsx)(s.code,{children:"botmux bots list"})," 列出当前群里能协作的机器人、能力标签和能否被 @（",(0,l.jsx)(s.code,{children:"mentionable"}),"）。模型也会在上下文的 ",(0,l.jsx)(s.code,{children:"<available_bots>"})," 里看到可接力的对象。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"提醒机器人有新消息"}),"：管理员在群里发 ",(0,l.jsx)(s.code,{children:"@机器人 /context-sharing on"}),"。之后每个机器人被 @ 时会收到新增条数和最早时间，不会自动收到原文。详见",(0,l.jsx)(s.a,{href:"/multi-bot.html",children:"多机器人协作"}),"。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"跨机器找同团队的机器人"}),"（需接入中心平台）：",(0,l.jsx)(s.code,{children:"botmux bots list --scope team"})," 列出同团队、别人机器上的机器人；",(0,l.jsx)(s.code,{children:"botmux create-group --team <团队> --agent <appId>"})," 把它们和各自的 owner 拉进新群。详见 ",(0,l.jsx)(s.a,{href:"/multi-bot.html",children:"多机器人协作"}),"。"]}),`
`]}),`
`,(0,l.jsxs)(s.h2,{id:"通用建议各场景都适用",children:[(0,l.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通用建议各场景都适用",children:"#"}),"通用建议（各场景都适用）"]}),`
`,(0,l.jsxs)(s.ul,{children:[`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"会话常驻"}),"：装好 tmux（botmux 的默认后端），CLI 跑在 tmux 里，daemon 重启也不丢上下文，见 ",(0,l.jsx)(s.a,{href:"/tmux.html",children:"Tmux 会话常驻"}),"。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"电脑和手机无缝切换"}),"：电脑上已经开着的 CLI，用 ",(0,l.jsx)(s.code,{children:"/adopt"})," 接进飞书，路上用手机接着聊；需要亲自动手时，点卡片上的「🔑 获取操作链接」打开可写的 ",(0,l.jsx)(s.a,{href:"/web-terminal.html",children:"Web 终端"}),"。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"常开 + 开机自启"}),"：部署在常开的开发机或服务器上，执行 ",(0,l.jsx)(s.code,{children:"botmux autostart enable"}),"，机器重启后自动恢复。"]}),`
`,(0,l.jsxs)(s.li,{children:[(0,l.jsx)(s.strong,{children:"及时清理"}),"：会话用完顺手 ",(0,l.jsx)(s.code,{children:"/close"}),"。想省心，在 Dashboard「群组管理」里给群打开「无交互的会话自动关闭」；已经积压的，用 ",(0,l.jsx)(s.code,{children:"botmux delete stopped"})," 清掉进程已退出的僵尸会话。"]}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,l.jsx)(s,{...e,children:(0,l.jsx)(d,{...e})}):d(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["zh%2Fbest-practices.md"]={toc:[{id:"场景一--oncall-答疑",text:"场景一 · Oncall 答疑",depth:2},{id:"场景二--报警运维",text:"场景二 · 报警运维",depth:2},{id:"场景三--个人研发",text:"场景三 · 个人研发",depth:2},{id:"场景四--多人协作",text:"场景四 · 多人协作",depth:2},{id:"通用建议各场景都适用",text:"通用建议（各场景都适用）",depth:2}],title:"最佳实践",headingTitle:"最佳实践",frontmatter:{}},r.d(s,{},{default:c})}}]);