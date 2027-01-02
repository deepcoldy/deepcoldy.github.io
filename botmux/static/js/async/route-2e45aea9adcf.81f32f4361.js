"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["0w"],{Yc(s,e,r){r.N(e);var d=r.r("A"),n=r.r("R"),i=r.r("DZ");function l(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...n.R(),...s.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(e.h1,{id:"dashboard-管控面",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dashboard-管控面",children:"#"}),"Dashboard 管控面"]}),`
`,(0,d.jsx)(e.p,{children:(0,d.jsx)(e.video,{src:"img/video-v7-dashboard.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,d.jsxs)(e.p,{children:["Dashboard 是 botmux 自带的网页管理后台。一个页面就能管这台机器上",(0,d.jsx)(e.strong,{children:"所有机器人"}),"的会话、群、定时任务、工作流和配置，不用逐个进飞书群敲命令。"]}),`
`,(0,d.jsxs)(e.h2,{id:"打开-dashboard",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#打开-dashboard",children:"#"}),"打开 Dashboard"]}),`
`,(0,d.jsx)(e.p,{children:"在运行 botmux 的机器上执行："}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,d.jsxs)(e.code,{children:[(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" dashboard"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"          # 打印登录链接（第一次运行会自动生成 token）"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" dashboard"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" rotate"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"   # 换一个新 token，旧链接立刻失效"})]})]})})}),`
`,(0,d.jsxs)(e.p,{children:[(0,d.jsx)(e.code,{children:"botmux dashboard current"})," 和裸命令完全一样，只是写法更明确。"]}),`
`,(0,d.jsxs)(e.p,{children:["输出的",(0,d.jsx)(e.strong,{children:"第一行永远只是那条链接"}),"，脚本里可以直接 ",(0,d.jsx)(e.code,{children:"botmux dashboard | head -1"})," 取用。后面几行是："]}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.code,{children:"工作台: …"}),"：直接打开「驾驶舱」的链接，适合收藏成书签。"]}),`
`,(0,d.jsx)(e.li,{children:"一段安全提示（见下文）。"}),`
`]}),`
`,(0,d.jsxs)(e.p,{children:["默认端口是 ",(0,d.jsx)(e.code,{children:"7891"}),"，可以用环境变量 ",(0,d.jsx)(e.code,{children:"BOTMUX_DASHBOARD_PORT"})," 改。"]}),`
`,(0,d.jsxs)(e.p,{children:["用 ",(0,d.jsx)(e.a,{href:"/desktop.html",children:"macOS 桌面版"})," 的话，App 窗口里就能直接打开 Dashboard。"]}),`
`,(0,d.jsxs)(e.h3,{id:"链接里的-token-是什么",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#链接里的-token-是什么",children:"#"}),"链接里的 token 是什么"]}),`
`,(0,d.jsx)(e.p,{children:"token 是登录凭证，像一把长期有效的钥匙："}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:["同一条链接可以反复登录，",(0,d.jsx)(e.code,{children:"botmux restart"})," 之后也还能用。"]}),`
`,(0,d.jsxs)(e.li,{children:["只有执行 ",(0,d.jsx)(e.code,{children:"botmux dashboard rotate"})," 才会换钥匙，旧链接随之作废。"]}),`
`,(0,d.jsxs)(e.li,{children:["第一次用 ",(0,d.jsx)(e.code,{children:"?t=<token>"})," 打开后，浏览器会记住登录状态，地址栏里的 token 会被去掉。"]}),`
`]}),`
`,(0,d.jsxs)(e.h3,{id:"什么时候链接里不带-token",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#什么时候链接里不带-token",children:"#"}),"什么时候链接里不带 token"]}),`

























`,(0,d.jsxs)(e.table,{children:[(0,d.jsx)(e.thead,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.th,{children:"你的部署方式"}),(0,d.jsx)(e.th,{children:"链接长什么样"}),(0,d.jsx)(e.th,{children:"原因"})]})}),(0,d.jsxs)(e.tbody,{children:[(0,d.jsxs)(e.tr,{children:[(0,d.jsxs)(e.td,{children:["已绑定",(0,d.jsx)(e.a,{href:"/platform.html",children:"中心化平台"}),"（开了远程访问并完成绑定）"]}),(0,d.jsxs)(e.td,{children:[(0,d.jsx)(e.code,{children:"https://m-<machineId>.<平台域名>/"}),"，",(0,d.jsx)(e.strong,{children:"不带 token"})]}),(0,d.jsx)(e.td,{children:"平台会先让你走单点登录，认出你是谁。这时 token 不起作用，带着反而有泄漏风险"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsxs)(e.td,{children:["自建反向代理（",(0,d.jsx)(e.code,{children:"BOTMUX_PUBLIC_URL"}),"）或 Devbox 短链"]}),(0,d.jsxs)(e.td,{children:[(0,d.jsx)(e.code,{children:"https://<你的域名>/?t=<token>"}),"，",(0,d.jsx)(e.strong,{children:"带 token"})]}),(0,d.jsx)(e.td,{children:"代理只是转发请求，不会帮你认身份，token 是唯一的门票"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"只在局域网用"}),(0,d.jsxs)(e.td,{children:[(0,d.jsx)(e.code,{children:"http://<局域网 IP>:7891/?t=<token>"}),"，",(0,d.jsx)(e.strong,{children:"带 token"})]}),(0,d.jsx)(e.td,{children:"同上"})]})]})]}),`
`,(0,d.jsx)(e.p,{children:"是否去掉 token 由 Dashboard 自己判断（它知道链接用的是哪个地址）。判断不了时一律保留 token：多带一个 token 只是麻烦一点，少带了可能就进不去了。"}),`
`,(0,d.jsxs)(e.p,{children:["绑定平台后，那条「本机 IP + token」的直连链接默认隐藏，它只在平台出问题时兜底用。确实需要时，按命令输出里提示的参数重新运行即可取回。这个参数故意不写进 ",(0,d.jsx)(e.code,{children:"--help"}),"，避免 AI 在自动化里顺手带上，把 token 写进对话记录。"]}),`
`,(0,d.jsxs)(i.P,{type:"warning",title:"链接等于管理员密码",children:[(0,d.jsxs)(e.p,{children:[`
带 `,(0,d.jsx)(e.code,{children:"?t="})," 的链接只发给你自己，",(0,d.jsx)(e.strong,{children:"不要贴进多人群"}),"：聊天记录会长期保存，也可能被转发或截图。别人问怎么进后台时，让对方在服务器上自己运行 ",(0,d.jsx)(e.code,{children:"botmux dashboard"}),"。"]}),(0,d.jsxs)(e.p,{children:["怀疑链接泄漏了，马上执行 ",(0,d.jsx)(e.code,{children:"botmux dashboard rotate"}),"，所有旧链接当场失效。"]})]}),`
`,(0,d.jsxs)(e.h3,{id:"不登录也能看只读模式",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不登录也能看只读模式",children:"#"}),"不登录也能看：只读模式"]}),`
`,(0,d.jsxs)(e.p,{children:["不带 token 打开 Dashboard，默认会进入",(0,d.jsx)(e.strong,{children:"只读模式"}),"：能看会话、定时任务、群列表这类「看进度」的页面，但不能做任何修改，Bot 配置、Skill、Webhook、终端等管理页也看不到。"]}),`
`,(0,d.jsxs)(e.p,{children:["不想让局域网里的人看到这些信息，可以在「全局设置 → 通用设置 → 访问权限」里关掉「允许无 token 只读访问 dashboard」。详细边界见下文",(0,d.jsx)(e.a,{href:"#%E5%85%AC%E5%BC%80%E5%8F%AA%E8%AF%BB%E4%B8%8E-token-%E7%9A%84%E8%BE%B9%E7%95%8C",children:"公开只读与 token 的边界"}),"。"]}),`
`,(0,d.jsxs)(e.h2,{id:"页面一览",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#页面一览",children:"#"}),"页面一览"]}),`
`,(0,d.jsx)(e.p,{children:"左侧导航按用途分成五组。带 🔒 的页面需要用 token 登录后才出现。"}),`
























































































































`,(0,d.jsxs)(e.table,{children:[(0,d.jsx)(e.thead,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.th,{children:"分组"}),(0,d.jsx)(e.th,{children:"页面"}),(0,d.jsx)(e.th,{children:"用来做什么"})]})}),(0,d.jsxs)(e.tbody,{children:[(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"概览"}),(0,d.jsx)(e.td,{children:"工作台"}),(0,d.jsx)(e.td,{children:"首页：在线 Bot 数、待你处理的事项、正在工作的会话"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"协作"}),(0,d.jsx)(e.td,{children:"会话控制"}),(0,d.jsx)(e.td,{children:"看和管所有会话（看板 / 表格两种视图），详见下文"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{}),(0,d.jsx)(e.td,{children:"决策看板"}),(0,d.jsxs)(e.td,{children:["在网页上集中拍板，见",(0,d.jsx)(e.a,{href:"/decision-board.html",children:"决策看板与管家"}),"。至少有一个 Bot 设为管家时才出现"]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{}),(0,d.jsx)(e.td,{children:"驾驶舱"}),(0,d.jsxs)(e.td,{children:["多会话并排工作的界面，可以直接和会话对话、看终端，见",(0,d.jsx)(e.a,{href:"/workbench.html",children:"驾驶舱"})]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{}),(0,d.jsx)(e.td,{children:"群组管理"}),(0,d.jsx)(e.td,{children:"建群、拉 Bot 进群、按群调设置和成员授权，详见下文"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{}),(0,d.jsx)(e.td,{children:"定时任务"}),(0,d.jsxs)(e.td,{children:["新建、编辑、暂停、立即运行定时任务，见",(0,d.jsx)(e.a,{href:"/schedule.html",children:"定时任务"})]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{}),(0,d.jsx)(e.td,{children:"工作流"}),(0,d.jsxs)(e.td,{children:["查看工作流运行情况、取消运行，见",(0,d.jsx)(e.a,{href:"/workflow.html",children:"工作流"})]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"数字员工"}),(0,d.jsx)(e.td,{children:"角色管理 🔒"}),(0,d.jsxs)(e.td,{children:["给每个 Bot 按群设人设，见",(0,d.jsx)(e.a,{href:"/roles.html",children:"角色与团队"})]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{}),(0,d.jsx)(e.td,{children:"Skill 管理 🔒"}),(0,d.jsx)(e.td,{children:"从 GitHub / Git 地址或本机目录安装 Skill"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{}),(0,d.jsx)(e.td,{children:"自定义 🔒"}),(0,d.jsx)(e.td,{children:"改写内置提示词和 Skill，支持导出 / 导入、回滚"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{}),(0,d.jsx)(e.td,{children:"消息监听 🔒"}),(0,d.jsx)(e.td,{children:"让 Bot 不用 @ 也能按规则响应群消息，可按群单独设置"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{}),(0,d.jsx)(e.td,{children:"文档监听 🔒"}),(0,d.jsxs)(e.td,{children:["管理飞书文档评论的监听，见",(0,d.jsx)(e.a,{href:"/doc-comment.html",children:"文档评论"})]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{}),(0,d.jsx)(e.td,{children:"Bot 配置 🔒"}),(0,d.jsx)(e.td,{children:"每个 Bot 的默认行为，详见下文"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{}),(0,d.jsx)(e.td,{children:"Agent 🔒"}),(0,d.jsx)(e.td,{children:"可复用的执行配置（CLI、模型、目录、沙盒），多个 Bot 可共用一份"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"分析"}),(0,d.jsx)(e.td,{children:"监控看板"}),(0,d.jsx)(e.td,{children:"机器的运行健康、内存和会话压力"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{}),(0,d.jsx)(e.td,{children:"数据洞察 🔒"}),(0,d.jsx)(e.td,{children:"会话和工具调用的统计分析，详见下文"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{}),(0,d.jsx)(e.td,{children:"反馈分析 🔒"}),(0,d.jsxs)(e.td,{children:["最终回答的评价覆盖率、最新评价和失败明细；换存储（SQLite / PostgreSQL）见",(0,d.jsx)(e.a,{href:"/feedback-storage.html",children:"反馈数据存储与迁移"})]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"管理"}),(0,d.jsx)(e.td,{children:"终端 🔒"}),(0,d.jsx)(e.td,{children:"本机 shell / tmux / herdr 的网页终端，只对本机 owner 显示"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{}),(0,d.jsx)(e.td,{children:"Webhook 🔒"}),(0,d.jsxs)(e.td,{children:["接入点和调用日志，见",(0,d.jsx)(e.a,{href:"/webhook.html",children:"接入点"})]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{}),(0,d.jsx)(e.td,{children:"插件 🔒"}),(0,d.jsxs)(e.td,{children:["管理插件，见",(0,d.jsx)(e.a,{href:"/plugins.html",children:"插件"})]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{}),(0,d.jsx)(e.td,{children:"白板 🔒"}),(0,d.jsxs)(e.td,{children:["本地白板，见",(0,d.jsx)(e.a,{href:"/whiteboard.html",children:"白板"})]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{}),(0,d.jsx)(e.td,{children:"全局设置"}),(0,d.jsxs)(e.td,{children:["访问权限、飞书卡片、定时任务、自动更新、开机自启等全局开关，见",(0,d.jsx)(e.a,{href:"/global-settings.html",children:"全局设置"})]})]})]})]}),`
`,(0,d.jsx)(e.p,{children:"侧边栏顶部还有「创建会话」和「创建机器人」两个快捷按钮。"}),`
`,(0,d.jsxs)(e.h2,{id:"全局搜索k",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#全局搜索k",children:"#"}),"全局搜索（⌘K）"]}),`
`,(0,d.jsxs)(e.p,{children:["想快速找到某个会话、某项配置 → 在任意页面按 ",(0,d.jsx)(e.code,{children:"⌘K"}),"（macOS）或 ",(0,d.jsx)(e.code,{children:"Ctrl+K"}),"（其它系统），也可以点顶栏的搜索框。"]}),`
`,(0,d.jsx)(e.p,{children:(0,d.jsx)(e.img,{src:"/img/dashboard-command-palette.png",alt:"⌘K 全局搜索"})}),`
`,(0,d.jsx)(e.p,{children:"能搜到的内容："}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"会话"}),"：包括已关闭的会话。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"设置项"}),"：全局设置和 Bot 配置里的具体某一项（例如「普通群会话模式」），选中后直接跳过去并定位到那一行。当前 Bot 没有这一项时，会停在所属分类并提示原因。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"机器人"}),"：按名字或 app id 搜，直达该 Bot 的配置。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"Skill / Agent"}),"。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"页面"}),"：包括不在侧边栏里的子页面，如会话监控室、Webhook 调用日志、角色 Profiles、数据洞察的各个标签页。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"快捷操作"}),"：例如切换主题。"]}),`
`]}),`
`,(0,d.jsx)(e.p,{children:"中文、英文叫法都能搜。Skill、Agent、机器人这几类只对登录后的管理员显示。"}),`





























`,(0,d.jsxs)(e.table,{children:[(0,d.jsx)(e.thead,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.th,{children:"按键"}),(0,d.jsx)(e.th,{children:"作用"})]})}),(0,d.jsxs)(e.tbody,{children:[(0,d.jsxs)(e.tr,{children:[(0,d.jsxs)(e.td,{children:[(0,d.jsx)(e.code,{children:"↑"})," ",(0,d.jsx)(e.code,{children:"↓"})]}),(0,d.jsx)(e.td,{children:"上下选择"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"↵"})}),(0,d.jsx)(e.td,{children:"打开"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsxs)(e.td,{children:[(0,d.jsx)(e.code,{children:"⌘↵"})," / ",(0,d.jsx)(e.code,{children:"Ctrl+↵"})]}),(0,d.jsx)(e.td,{children:"次要动作：登录后，活跃会话在驾驶舱打开；其它情况跳到飞书话题"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"Tab"})}),(0,d.jsx)(e.td,{children:"切换分类"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"Esc"})}),(0,d.jsx)(e.td,{children:"关闭"})]})]})]}),`
`,(0,d.jsx)(e.p,{children:"不输入内容时，列表里显示最近用过的条目。"}),`
`,(0,d.jsxs)(e.h2,{id:"会话控制",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#会话控制",children:"#"}),"会话控制"]}),`
`,(0,d.jsx)(e.p,{children:"这里列出所有 Bot 的会话，有两种视图，在页面顶部切换："}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"看板"}),"：按「待办池 / 待办 / 进行中 / 需要你 / 已完成」分列。会话会按状态自动归列（比如等你选仓库、等你确认的会话进「需要你」），也可以手动拖到别的列。「待办池」不会自动归入：要么手动拖进去，要么在「创建会话」时直接选「待办池」（先建群、拉 Bot，暂不启动 CLI）。休眠的会话默认不上看板，可以到表格视图里看。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"表格"}),"：适合批量操作，可以自选显示哪些列。"]}),`
`]}),`
`,(0,d.jsxs)(e.p,{children:["两种视图都能按状态、机器人、所在聊天、CLI、来源（飞书原生 / 外部接入 ",(0,d.jsx)(e.code,{children:"/adopt"}),"）筛选，也能搜群名、工作目录、标题或 ID。"]}),`
`,(0,d.jsx)(e.p,{children:"常用操作："}),`





















































`,(0,d.jsxs)(e.table,{children:[(0,d.jsx)(e.thead,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.th,{children:"想做什么"}),(0,d.jsx)(e.th,{children:"怎么做"})]})}),(0,d.jsxs)(e.tbody,{children:[(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"回到飞书里的那个话题"}),(0,d.jsx)(e.td,{children:"点「定位话题」：Bot 会在原话题里发一条只 @ 会话 owner 的消息，点通知就能跳回去"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"打开所在群"}),(0,d.jsx)(e.td,{children:"点「打开群聊」"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"看终端"}),(0,d.jsx)(e.td,{children:"「打开只读终端」只看不动；「接管终端」可以直接操作"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"CLI 卡住了"}),(0,d.jsx)(e.td,{children:"「重启 CLI」。如果会话还有没处理完的任务，为防丢失会暂时拒绝重启"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"关掉会话"}),(0,d.jsx)(e.td,{children:"「关闭会话」，或多选后「关闭选中」"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"恢复已关闭的会话"}),(0,d.jsx)(e.td,{children:"「恢复会话」"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"批量清理空闲会话"}),(0,d.jsx)(e.td,{children:"「清理空闲」，可选空闲超过 24 小时、72 小时、7 天、14 天或 30 天。等你处理的会话和锁定的会话不会被清掉"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"不想被「清理空闲」关掉"}),(0,d.jsx)(e.td,{children:"「锁定会话」"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"同时盯几个会话"}),(0,d.jsx)(e.td,{children:"多选后「添加到监控室」，在会话监控室里一屏看多个终端"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"看这个会话做了哪些事"}),(0,d.jsx)(e.td,{children:"「洞察」：统计工具调用次数、失败、耗时，并给出建议"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"复现 CLI 启动参数"}),(0,d.jsx)(e.td,{children:"「复制复现命令」。命令里含 token 等凭证，注意保密"})]})]})]}),`
`,(0,d.jsxs)(e.h3,{id:"session-status-todo",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#session-status-todo",children:"#"}),"运行状态、任务状态与 TODO"]}),`
`,(0,d.jsx)(e.p,{children:"自动的，不用配置。会话卡片上的状态分成两层："}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"运行状态"}),"：CLI 这会儿是空闲还是在工作（工作中、启动中、正在分析等）。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"任务状态"}),"：活有没有干完。Claude Code / Codex 的会话记录里还有没完成的 TODO 时，卡片上会挂一个「TODO 已完成数/总数」徽标。鼠标悬停预览清单，点一下固定住，可以选中复制。"]}),`
`]}),`
`,(0,d.jsx)(e.p,{children:"所以 CLI 已经空闲、但还有 TODO 没做完的会话，会被归到看板的「待办」列，而不是混在空闲里。读不到 TODO 的 CLI 不受影响，按运行状态归列。不登录的只读模式下看不到 TODO 内容。"}),`
`,(0,d.jsxs)(e.h2,{id:"群组管理",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#群组管理",children:"#"}),"群组管理"]}),`
`,(0,d.jsx)(e.p,{children:(0,d.jsx)(e.img,{src:"/img/dashboard-groups-list.png",alt:"群组管理：普通群列表"})}),`
`,(0,d.jsx)(e.p,{children:"页面顶部可以在两类群之间切换："}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"普通群"}),"：你自己建的或拉 Bot 进去的群。每行显示群里有哪些 Bot，右侧有「添加 bot」「复制为新群」「管理」。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"会话群"}),"：私聊里由 Bot 自动创建的群，一个会话一个群，可按最近活跃或创建时间排序。"]}),`
`]}),`
`,(0,d.jsx)(e.p,{children:"常用操作："}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"新建群聊"}),"：选要拉的 Bot，可以绑定一个工作目录（新话题直接在这个目录启动，不再让你选仓库）。建群后会把你拉进群，并尝试把群主转给你。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"复制为新群"}),"：用现有群的 Bot、绑定目录和群角色，一键再建一个群。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"管理"}),"：打开群设置抽屉，分六个标签页："]}),`
`]}),`

































`,(0,d.jsxs)(e.table,{children:[(0,d.jsx)(e.thead,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.th,{children:"标签页"}),(0,d.jsx)(e.th,{children:"内容"})]})}),(0,d.jsxs)(e.tbody,{children:[(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"概览"}),(0,d.jsx)(e.td,{children:"本群每个 Bot 的设置一览：群角色、回复模式、Oncall 目录、默认模型、串行处理、空闲关闭、过程卡片、卡片置顶。点一行进入该 Bot 的设置"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"机器人设置"}),(0,d.jsx)(e.td,{children:"按 Bot 调本群的回复模式、Oncall、新话题默认模型、多人消息串行处理、空闲自动关闭、运行过程卡片、实时卡片置顶"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"协作模式"}),(0,d.jsx)(e.td,{children:"普通群（Bot 各自响应）或项目群（一个主控 Bot 统筹，子任务各开话题）"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"成员权限"}),(0,d.jsxs)(e.td,{children:["按 Bot 视角管理：多选成员",(0,d.jsx)(e.strong,{children:"批量授权"}),"（一次最多 50 人，可设消息额度和有效期，写入前会再确认对方还在群里）、",(0,d.jsx)(e.strong,{children:"整群授权"}),"（相当于在群里发不带参数的 ",(0,d.jsx)(e.code,{children:"/grant"}),"）、对单个成员",(0,d.jsx)(e.strong,{children:"封禁 / 解封"})]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"撤回消息"}),(0,d.jsxs)(e.td,{children:["选择一个在群内的 Bot，分页查看该群消息（可进入话题查看回复），只勾选并撤回该 Bot ",(0,d.jsx)(e.strong,{children:"自己发出"}),"的消息，每次最多 50 条，逐条返回成功或失败结果；可撤回期限以飞书为准"]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"退群 / 解散"}),(0,d.jsx)(e.td,{children:"让选中的 Bot 退群，或解散群聊（只有 Bot 是群主时才能解散）。相关会话会自动清理"})]})]})]}),`
`,(0,d.jsxs)(e.h3,{id:"串行处理与空闲关闭",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#串行处理与空闲关闭",children:"#"}),"串行处理与空闲关闭"]}),`
`,(0,d.jsx)(e.p,{children:"「机器人设置」里这两项都按「群 × Bot」单独设置，默认都是关的，保存后不用重启。"}),`

















`,(0,d.jsxs)(e.table,{children:[(0,d.jsx)(e.thead,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.th,{children:"设置"}),(0,d.jsx)(e.th,{children:"打开后的效果"})]})}),(0,d.jsxs)(e.tbody,{children:[(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"群内多人消息串行处理"}),(0,d.jsxs)(e.td,{children:["可选择「关闭」「只排别人的」「全部排队」。「全部排队」时，Bot 正在处理一轮期间，群里新来的消息（包括当前发起人自己发的）先排队，等这一轮做完再按到达顺序逐条处理；「只排别人的」时，当前发起人自己的补充仍按原有忙时输入规则处理；若前面已有其他人的消息排队，发起人补充按到达顺序排在后面。其他人的消息排队并收到提示，轮到时以本人身份执行。只影响保存之后收到的消息，和 Oncall 无关；",(0,d.jsx)(e.code,{children:"/adopt"})," 接管的会话不受影响"]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"无交互的会话自动关闭"}),(0,d.jsx)(e.td,{children:"本群的会话（已有的和新建的都算）超过设定时长没收到新消息，就会被自动关闭。时长是正整数，单位选「天」或「小时」，默认 1 天"})]})]})]}),`
`,(0,d.jsx)(e.p,{children:"自动关闭只会关「空闲」或「休眠」的会话。下面这些会被跳过："}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsx)(e.li,{children:"正在执行、等你确认或选仓库、提示需要你处理（包括额度受限）、还有排队消息的会话。"}),`
`,(0,d.jsx)(e.li,{children:"已锁定的会话。"}),`
`,(0,d.jsxs)(e.li,{children:["通过 ",(0,d.jsx)(e.code,{children:"/adopt"})," 接管的会话。"]}),`
`]}),`
`,(0,d.jsx)(e.p,{children:"没设置过空闲关闭的群，会话不会因为空闲被自动关掉。"}),`
`,(0,d.jsxs)(e.h2,{id:"bot-配置",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bot-配置",children:"#"}),"Bot 配置"]}),`
`,(0,d.jsx)(e.p,{children:"每个 Bot 的默认行为都在这里，分为「常用 / 会话 / 权限与安全 / 消息卡片 / 高级」五类。切换分类不会丢掉还没保存的输入。"}),`
`,(0,d.jsx)(e.p,{children:"「管理 → 授权人员」可按 Bot 查看本机 bytedcli、lark-cli 与个人飞书 token 状态，支持姓名 / open_id 搜索和 bytedcli 状态筛选。bytedcli 已授权人数来自实时查询；飞书「有登录记录」只表示凭据文件存在。每人一行的「撤销本机授权」会先确认人员和影响范围，再清除该 open_id 的本机触发者凭据；中心平台授权需在平台个人凭据页管理。名单与撤销仅供 Dashboard 管理身份使用，原「CLI 执行身份」区块也提供直达入口。"}),`
`,(0,d.jsx)(e.p,{children:"几项常用的："}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"默认角色"}),"：该 Bot 在所有会话里的默认人设；单个群可以在「角色管理」里覆盖。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsxs)(e.strong,{children:["黑名单 ",(0,d.jsx)(e.code,{children:"blockedUsers"})]}),"：名单里的人无法触发这个 Bot。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"静默模式预设"}),"：一键同时「关思考卡、开静默表情回应、关流式卡片」。这是一次性写入，之后单独改这三个开关不受影响。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"卡片签名"}),"：最终回答卡片页脚的个性签名。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"长任务卡片提醒"}),"：在「消息卡片」里开启并保存。分别配置首次提醒阈值和后续间隔，默认均为 10 分钟；实际执行超时且任务未结束时，在原群聊或话题定期发卡片，完成或取消后停止。详见",(0,d.jsx)(e.a,{href:"/bots-json.html#reminders",children:"提醒配置"}),"。"]}),`
`]}),`
`,(0,d.jsx)(e.p,{children:"长任务提醒配置示例（首次 12 分钟、后续每 3 分钟；初始默认值均为 10 分钟）："}),`
`,(0,d.jsx)(e.p,{children:(0,d.jsx)(e.img,{src:"/img/long-task-reminder-desktop.png",alt:"长任务卡片提醒配置"})}),`
`,(0,d.jsxs)(e.h3,{id:"改名称头像和名片描述",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#改名称头像和名片描述",children:"#"}),"改名称、头像和名片描述"]}),`
`,(0,d.jsx)(e.p,{children:"Bot 配置页顶部可以直接改 Bot 的名称、头像和飞书名片描述。保存时会同步到飞书开放平台并发布新版本，大约 10 秒，之后群里看到的就是新名字和新头像。"}),`
`,(0,d.jsx)(e.p,{children:"这一步要用到服务器上缓存的飞书网页登录态。登录态缺失或过期时，页面会提示并出现「扫码登录飞书」按钮："}),`
`,(0,d.jsxs)(e.ol,{children:[`
`,(0,d.jsx)(e.li,{children:"点「扫码登录飞书」，弹出二维码。"}),`
`,(0,d.jsx)(e.li,{children:"用飞书 App 扫码并确认登录。"}),`
`,(0,d.jsx)(e.li,{children:"登录成功后，改名和换头像会自动重试；名片描述会重新加载，草稿需要你再点一次「发布描述」。"}),`
`]}),`
`,(0,d.jsxs)(e.p,{children:["登录态只存在本机，和 ",(0,d.jsx)(e.code,{children:"botmux setup"})," 用的是同一份。扫码的账号必须是这个应用的协作者，否则会提示没有权限。改名在飞书侧失败时，只会更新 Dashboard 里的展示名。国际版 Lark 租户暂不支持自动改名称、头像和描述。"]}),`
`,(0,d.jsxs)(e.h2,{id:"数据洞察",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据洞察",children:"#"}),"数据洞察"]}),`
`,(0,d.jsx)(e.p,{children:"数据洞察分析会话里的工具调用（span），帮你找出哪里慢、哪里总出错。顶部可以按项目、时间（全部、近 1 / 7 / 30 天）、CLI 筛选，也能只看「值得复盘」「有失败」「有慢 span」的会话。"}),`





























`,(0,d.jsxs)(e.table,{children:[(0,d.jsx)(e.thead,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.th,{children:"标签页"}),(0,d.jsx)(e.th,{children:"回答什么问题"})]})}),(0,d.jsxs)(e.tbody,{children:[(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"总览"}),(0,d.jsx)(e.td,{children:"整体情况怎么样：会话数、span 数、失败 span、慢 span、读改比，以及优先级最高的优化建议和失败最多的工具"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"会话"}),(0,d.jsx)(e.td,{children:"某个会话具体做了什么：按最近、回看分、失败、耗时等排序，点进去看动作 span、子代理和建议"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"行为流"}),(0,d.jsx)(e.td,{children:"时间花在哪：研究、修改、运行、委派、讨论各阶段的动作数和耗时占比，以及各会话的节奏"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"分布"}),(0,d.jsx)(e.td,{children:"典型值在哪：每会话 span 数、失败数、慢 span、工作时长、读改比、改动行数的分布，以及近 4 周每天的会话数"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"热点"}),(0,d.jsx)(e.td,{children:"哪些问题反复出现：跨会话复发的文件、命令和报错，项目分布，以及最慢的会话"})]})]})]}),`
`,(0,d.jsx)(e.p,{children:"耗时只算工具执行时间，不含等你回复的时间，所以不等于实际经过的时间。不同 CLI 的统计口径有差异（例如 Codex 的读文件多走 shell，读改比会偏低），跨 CLI 对比仅供参考。"}),`
`,(0,d.jsxs)(e.h2,{id:"工作流",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#工作流",children:"#"}),"工作流"]}),`
`,(0,d.jsx)(e.p,{children:"工作流功能默认关闭。要用的话，先在「全局设置 → 通用设置 → 工作流」打开「启用工作流功能」。"}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"运行列表"}),"：所有工作流运行及其状态。还没有运行时，可以在飞书里用 ",(0,d.jsx)(e.code,{children:"/workflow new"})," 发起。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"运行详情"}),"：节点图上能看到每个节点由哪个 Bot 负责、当前状态和耗时；点节点看依赖、落点、实例终端等详情。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"取消运行"}),"：已完成的节点会保留，运行中的节点会被中断。"]}),`
`]}),`
`,(0,d.jsx)(e.p,{children:"有两件事不在 Dashboard 里做："}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:["工作流的人工审批（humanGate 批准 / 拒绝）在",(0,d.jsx)(e.strong,{children:"飞书审批卡"}),"上点。"]}),`
`,(0,d.jsxs)(e.li,{children:["带参数触发工作流走",(0,d.jsx)(e.a,{href:"/webhook.html",children:"接入点（Webhook）"}),"。"]}),`
`]}),`
`,(0,d.jsxs)(e.h2,{id:"monitoring",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#monitoring",children:"#"}),"监控看板与会话监控室"]}),`
`,(0,d.jsxs)(e.p,{children:["默认就有，只读模式也能看：左侧「分析 → 监控看板」（",(0,d.jsx)(e.code,{children:"#/monitoring"}),"），实时看这台机器上 botmux 的运行健康（数据新不新、daemon 在不在线、会话有没有堆积）、内存占用和会话压力。内存按 PSS 统计（macOS 用 ",(0,d.jsx)(e.code,{children:"phys_footprint"}),"），分成 botmux 本体和外部 CLI 两部分，多个进程相加不会重复计算共享内存。"]}),`
`,(0,d.jsxs)(e.p,{children:["要同时盯几个会话的终端：到「会话控制」里多选会话，点「添加到监控室」，就会在「会话监控室」（",(0,d.jsx)(e.code,{children:"#/monitor-room"}),"）里一屏并排看多个终端。"]}),`
`,(0,d.jsxs)(e.h2,{id:"agents",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#agents",children:"#"}),"Agent 与关联图"]}),`
`,(0,d.jsxs)(e.p,{children:["默认就有，需要登录：左侧「数字员工 → Agent」（",(0,d.jsx)(e.code,{children:"#/agents"}),"）。Agent 是一份可复用的执行配置（CLI、模型、工作目录、沙盒），一个 Agent 可以给多个 Bot 共用，改一次就同步到所有关联 Bot 的新会话。"]}),`
`,(0,d.jsxs)(e.ol,{children:[`
`,(0,d.jsx)(e.li,{children:"点「新建 Agent」，选「从 Bot 复制」（配置和那个 Bot 完全一样，可以勾「同时关联这个 Bot」）或「空白」。"}),`
`,(0,d.jsx)(e.li,{children:"页面顶部在「配置」和「关联图」之间切换。在「关联图」里，从 Agent 右侧的圆点拖到 Bot 上就能关联。"}),`
`,(0,d.jsx)(e.li,{children:"关联后，这个 Bot 的执行配置由 Agent 统一管理；要单独改，先在关联图里解除关联。"}),`
`]}),`
`,(0,d.jsx)(e.p,{children:"不想用 Agent 也没关系，单个 Bot 照样可以在「Bot 配置 → 常用 → Agent 配置」里直接选 CLI 和模型。"}),`
`,(0,d.jsxs)(e.h2,{id:"customization",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#customization",children:"#"}),"自定义提示词与 Skill"]}),`
`,(0,d.jsxs)(e.p,{children:["默认就有，需要登录：左侧「数字员工 → 自定义」（",(0,d.jsx)(e.code,{children:"#/customization"}),"），调整 botmux 内置的框架提示词片段和内置 Skill。"]}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:["每一项都能直接改写；改动",(0,d.jsx)(e.strong,{children:"下一个会话生效，不用重启 daemon"}),"。"]}),`
`,(0,d.jsx)(e.li,{children:"每项可以单独「恢复出厂」，也可以「全部恢复出厂」。每次改动都会存快照，「历史 / 回滚」里能回到任意快照，回滚本身也会存快照。"}),`
`,(0,d.jsx)(e.li,{children:"「导出 bundle」把你的改动打包下载，发给同事后，对方用「导入 bundle」导入（导入前会先存快照）。"}),`
`,(0,d.jsxs)(e.li,{children:["能删掉关键指令（比如 ",(0,d.jsx)(e.code,{children:"botmux send"}),"），但这样 Bot 可能没法把回复发回飞书，拿不准就恢复出厂。"]}),`
`]}),`
`,(0,d.jsxs)(e.h2,{id:"host-terminal",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#host-terminal",children:"#"}),"宿主网页终端"]}),`
`,(0,d.jsxs)(e.p,{children:["默认就有，",(0,d.jsx)(e.strong,{children:"只对能管理这台机器的人开放"}),"：用本机管理链接登录 Dashboard，或从中心平台打开这台机器的 Dashboard，左侧会出现「管理 → 终端」（",(0,d.jsx)(e.code,{children:"#/terminal"}),"）。"]}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsx)(e.li,{children:"「新建 Shell」打开这台机器的登录 shell；也可以从列表里连接本机已有的 tmux / herdr 会话，包括 botmux 托管的会话。"}),`
`,(0,d.jsx)(e.li,{children:"支持多个标签页、全屏和调字号。"}),`
`,(0,d.jsx)(e.li,{children:"前台网页会按终端面板的行列调整托管 tmux 的活动窗口。同一窗口有多个浏览器时，最新发出尺寸请求的前台页面决定大小，其他页面按 tmux 的实际网格显示。"}),`
`,(0,d.jsx)(e.li,{children:"关闭 Shell 标签会结束这个 shell 和里面还在跑的程序；关闭 tmux / herdr 标签只是断开连接，不影响会话。"}),`
`]}),`
`,(0,d.jsxs)(e.p,{children:["它拿到的是这台机器的 shell，权限很大，管理链接别外传。这里的终端和会话卡片上的 ",(0,d.jsx)(e.a,{href:"/web-terminal.html",children:"Web 终端"}),"不是一回事：后者只能看和操作某个会话的 CLI。"]}),`
`,(0,d.jsxs)(e.h2,{id:"开机自启",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开机自启",children:"#"}),"开机自启"]}),`
`,(0,d.jsx)(e.p,{children:"在「全局设置 → 系统与维护 → 开机自启」打开「自动启动 botmux 后台服务」，机器重启或重新登录后 botmux 会自己起来。需要登录后才能看到和修改。"}),`
`,(0,d.jsxs)(e.p,{children:["这个开关和 ",(0,d.jsx)(e.code,{children:"botmux autostart"})," 命令是同一套机制，只影响",(0,d.jsx)(e.strong,{children:"下次开机"}),"，不会启动、停止或重启当前正在运行的服务。"]}),`
`,(0,d.jsxs)(e.h2,{id:"给集成方用的接口",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#给集成方用的接口",children:"#"}),"给集成方用的接口"]}),`
`,(0,d.jsx)(e.p,{children:"下面这部分面向写监控、状态页或自动化脚本的开发者，普通使用可以跳过。"}),`
`,(0,d.jsxs)(e.h3,{id:"修改群名",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#修改群名",children:"#"}),"修改群名"]}),`
`,(0,d.jsx)(e.p,{children:"已认证的集成可以指定某个 Bot 的身份来改飞书群名："}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"http",children:(0,d.jsxs)(e.code,{children:[(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"PUT"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" /api/groups/{chatId}/name/{larkAppId}"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"Content-Type"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" application/json"})]}),`
`,(0,d.jsx)(e.span,{className:"line"}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"name"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"新的群名称"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})]})]})})}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsx)(e.li,{children:"两个路径参数都要做 URL 编码。"}),`
`,(0,d.jsxs)(e.li,{children:["指定的 Bot 必须当前就在群里；失败时",(0,d.jsx)(e.strong,{children:"不会"}),"换别的 Bot 重试。"]}),`
`,(0,d.jsx)(e.li,{children:"群名最多 100 个字符（按 Unicode 码点算），不能有控制字符和不可见格式字符。"}),`
`,(0,d.jsxs)(e.li,{children:["请求体最大 4 KiB，只接受 ",(0,d.jsx)(e.code,{children:"name"})," 字段。"]}),`
`,(0,d.jsx)(e.li,{children:"需要 Dashboard 管理权限；就算开了公开只读，这个写操作也不能匿名调用。"}),`
`]}),`
`,(0,d.jsxs)(e.h3,{id:"只读查询接口",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#只读查询接口",children:"#"}),"只读查询接口"]}),`





















`,(0,d.jsxs)(e.table,{children:[(0,d.jsx)(e.thead,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.th,{children:"接口"}),(0,d.jsx)(e.th,{children:"内容"})]})}),(0,d.jsxs)(e.tbody,{children:[(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"GET /api/dashboard/v1/summary"})}),(0,d.jsx)(e.td,{children:"带版本号、强脱敏的整体运行摘要"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"GET /api/sessions"})}),(0,d.jsx)(e.td,{children:"当前所有活跃 + 已关闭会话"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"GET /events"})}),(0,d.jsxs)(e.td,{children:["Dashboard 对外的 SSE 事件流。",(0,d.jsx)(e.code,{children:"session.spawned"})," 的 ",(0,d.jsx)(e.code,{children:"body.session"})," 带完整会话，",(0,d.jsx)(e.code,{children:"session.update"})," 的 ",(0,d.jsx)(e.code,{children:"body.patch"})," 带变更字段"]})]})]})]}),`
`,(0,d.jsxs)(e.p,{children:["每个 daemon 内部还有一个只监听本机回环地址的 ",(0,d.jsx)(e.code,{children:"/api/events"}),"，那是 Dashboard 汇总数据用的内部通道，不是对外地址。"]}),`
`,(0,d.jsxs)(e.h3,{id:"运行摘要-get-apidashboardv1summary",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#运行摘要-get-apidashboardv1summary",children:"#"}),"运行摘要 ",(0,d.jsx)(e.code,{children:"GET /api/dashboard/v1/summary"})]}),`
`,(0,d.jsxs)(e.p,{children:["适合把 botmux 接进外部状态页、监控或编排系统。它汇总在线 daemon 的会话和定时任务，只返回白名单里的状态和计数，",(0,d.jsx)(e.strong,{children:"不会"}),"返回 Bot / 会话 ID、标题、群名、工作目录、提示词、定时任务内容或诊断日志。200、429、503 响应都带 ",(0,d.jsx)(e.code,{children:"Cache-Control: no-store"}),"。"]}),`
`,(0,d.jsx)(i.P,{type:"tip",title:"Tip",children:(0,d.jsxs)(e.p,{children:[`
这个接口由 `,(0,d.jsx)(e.code,{children:"botmux start"})," 一起启动的 ",(0,d.jsx)(e.code,{children:"botmux-dashboard"})," 进程提供。",(0,d.jsx)(e.code,{children:"botmux serve --api-only"})," 模式不启动 Dashboard，所以没有这个接口，它的健康检查见 ",(0,d.jsx)(e.a,{href:"/api-core-only.html",children:"Core-only API 控制"}),"。"]})}),`
`,(0,d.jsxs)(e.p,{children:["成功时返回 HTTP 200。注意 200 只代表快照生成成功：有 Bot 配置了但不在线时，",(0,d.jsx)(e.code,{children:"service.status"})," 仍是 ",(0,d.jsx)(e.code,{children:"degraded"}),"。"]}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,d.jsxs)(e.code,{children:[(0,d.jsx)(e.span,{className:"line",children:(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "schemaVersion"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "generatedAt"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2026-08-09T02:30:00.000Z"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "service"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"status"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "healthy"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "bots"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"online"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 3"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sessions"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"active"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 7"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "attention"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "schedules"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "enabled"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "nextRunAt"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2026-08-09T04:00:00.000Z"'})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "dashboard"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"href"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,d.jsx)(e.span,{className:"line",children:(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`













































`,(0,d.jsxs)(e.table,{children:[(0,d.jsx)(e.thead,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.th,{children:"字段"}),(0,d.jsx)(e.th,{children:"含义"})]})}),(0,d.jsxs)(e.tbody,{children:[(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"schemaVersion"})}),(0,d.jsxs)(e.td,{children:["返回格式的版本，当前是 ",(0,d.jsx)(e.code,{children:"1"})]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"generatedAt"})}),(0,d.jsx)(e.td,{children:"生成这份快照的时间（ISO-8601）"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"service.status"})}),(0,d.jsxs)(e.td,{children:["在线 Bot 数等于配置的 Bot 数时是 ",(0,d.jsx)(e.code,{children:"healthy"}),"，否则是 ",(0,d.jsx)(e.code,{children:"degraded"})]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"bots.online"})}),(0,d.jsx)(e.td,{children:"当前在线的 daemon / Bot 数"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"sessions.active"})}),(0,d.jsxs)(e.td,{children:["在线 daemon 里状态不是 ",(0,d.jsx)(e.code,{children:"closed"})," 的会话数"]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"sessions.attention"})}),(0,d.jsxs)(e.td,{children:["活跃会话中需要人处理的数量：等选仓库、TUI 弹出提示、Agent 请求关注，以及 ",(0,d.jsx)(e.code,{children:"limited"})," / ",(0,d.jsx)(e.code,{children:"stalled"})," 状态"]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"schedules.enabled"})}),(0,d.jsx)(e.td,{children:"在线 daemon 里已启用的定时任务数"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"schedules.nextRunAt"})}),(0,d.jsxs)(e.td,{children:["已启用定时任务中最早的下次运行时间（ISO-8601），没有时为 ",(0,d.jsx)(e.code,{children:"null"})]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"dashboard.href"})}),(0,d.jsx)(e.td,{children:"Dashboard 首页的相对路径，按当前 Dashboard 地址解析"})]})]})]}),`
`,(0,d.jsxs)(e.p,{children:["只要有一个在线 daemon 的数据超时、出错或格式不对，就返回 HTTP 503，并且",(0,d.jsx)(e.strong,{children:"故意不给计数字段"}),"，免得把「拿不到」误当成「是 0」："]}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,d.jsxs)(e.code,{children:[(0,d.jsx)(e.span,{className:"line",children:(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "schemaVersion"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "generatedAt"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2026-08-09T02:30:00.000Z"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "service"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"status"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "degraded"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,d.jsx)(e.span,{className:"line",children:(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,d.jsxs)(e.p,{children:[(0,d.jsx)(e.strong,{children:"匿名限流"}),"：没带有效 token 的请求共用一份配额，任意 10 秒内最多 5 次，第 6 次返回 HTTP 429："]}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,d.jsxs)(e.code,{children:[(0,d.jsx)(e.span,{className:"line",children:(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "error"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "rate_limited"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "retryAfterSeconds"'}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 7"})]}),`
`,(0,d.jsx)(e.span,{className:"line",children:(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,d.jsxs)(e.p,{children:["响应头 ",(0,d.jsx)(e.code,{children:"Retry-After"})," 是同样的秒数（至少 ",(0,d.jsx)(e.code,{children:"1"}),"，通常 ",(0,d.jsx)(e.code,{children:"1"}),"–",(0,d.jsx)(e.code,{children:"10"}),"），等这么久再重试。"]}),`
`,(0,d.jsxs)(e.p,{children:["带当前 token 的请求不受限流。认证方式和浏览器登录一样：用 ",(0,d.jsx)(e.code,{children:"?t=<token>"})," 访问会先返回 302、写入 ",(0,d.jsx)(e.code,{children:"botmux_dashboard_token"})," cookie，再跳到不带参数的地址。纯 API 客户端想免限流，需要保存这个 cookie 并在之后的请求里带上。这里",(0,d.jsx)(e.strong,{children:"不支持"})," ",(0,d.jsx)(e.code,{children:"Authorization: Bearer"}),"。"]}),`
`,(0,d.jsxs)(e.h3,{id:"会话数据里的可选字段",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#会话数据里的可选字段",children:"#"}),"会话数据里的可选字段"]}),`
`,(0,d.jsxs)(e.p,{children:["下面这些字段只出现在 ",(0,d.jsx)(e.code,{children:"/api/sessions"})," 和 ",(0,d.jsx)(e.code,{children:"/events"})," 的会话数据里，摘要接口不会返回。它们都是",(0,d.jsx)(e.strong,{children:"可选的"}),"，旧会话或旧版本可能没有，使用时要做兼容："]}),`

























`,(0,d.jsxs)(e.table,{children:[(0,d.jsx)(e.thead,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.th,{children:"字段"}),(0,d.jsx)(e.th,{children:"含义"})]})}),(0,d.jsxs)(e.tbody,{children:[(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"backendType"})}),(0,d.jsxs)(e.td,{children:["最近一次启动时用的后端（",(0,d.jsx)(e.code,{children:"pty"})," / ",(0,d.jsx)(e.code,{children:"tmux"})," / ",(0,d.jsx)(e.code,{children:"herdr"})," / ",(0,d.jsx)(e.code,{children:"zellij"})," / ",(0,d.jsx)(e.code,{children:"zmx"})," / ",(0,d.jsx)(e.code,{children:"hc"}),"），可用于筛选和展示；冷恢复后可能随配置变化"]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"backendSessionName"})}),(0,d.jsxs)(e.td,{children:["只有受管的持久后端会话才有，目前规则是 ",(0,d.jsx)(e.code,{children:"bmx-<sessionId 前 8 位>"}),"。PTY 会话、adopt 会话和部分老数据没有。它只是定位信息，",(0,d.jsx)(e.strong,{children:"不代表进程或 socket 还活着"})]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"titleUpdatedAt"})}),(0,d.jsx)(e.td,{children:"标题最后更新时间（ISO-8601）"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"titleSource"})}),(0,d.jsxs)(e.td,{children:["标题来源：",(0,d.jsx)(e.code,{children:"initial"})," / ",(0,d.jsx)(e.code,{children:"user"})," / ",(0,d.jsx)(e.code,{children:"agent"})," / ",(0,d.jsx)(e.code,{children:"cli"})," / ",(0,d.jsx)(e.code,{children:"dashboard"})," / ",(0,d.jsx)(e.code,{children:"system"}),"。只用于展示和调试，",(0,d.jsx)(e.strong,{children:"不能当作身份或审计依据"})]})]})]})]}),`
`,(0,d.jsxs)(e.h3,{id:"公开只读与-token-的边界",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#公开只读与-token-的边界",children:"#"}),"公开只读与 token 的边界"]}),`
`,(0,d.jsxs)(e.p,{children:["公开只读（",(0,d.jsx)(e.code,{children:"publicReadOnly"}),"）默认开启。开启时，下面这些只读接口在 Dashboard 监听地址上",(0,d.jsx)(e.strong,{children:"不需要 token"})," 就能访问："]}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.code,{children:"GET /api/dashboard/v1/summary"}),"（强脱敏摘要）"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.code,{children:"GET /api/sessions"}),"（会话列表）"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.code,{children:"GET /api/schedules"}),"（定时任务，匿名访问时提示词会被隐去）"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.code,{children:"GET /api/settings"}),"（只读设置）"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.code,{children:"GET /api/groups"}),"（Bot 名称和群名）"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.code,{children:"GET /events"}),"（事件流，匿名访问时定时任务提示词会被隐去）"]}),`
`]}),`
`,(0,d.jsx)(e.p,{children:"所以会话名称、标题、后端类型等会话元数据，要按「对这个网络公开」来看待。"}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsx)(e.li,{children:"所有写操作（POST / PUT / PATCH / DELETE）、不在上面名单里的读接口，以及原始终端输出和诊断日志，始终需要当前 token。名单是「默认不公开」的：以后新增的读接口不会因为开了公开只读就自动暴露。"}),`
`,(0,d.jsx)(e.li,{children:"关掉公开只读后，不带 token 请求摘要会返回 401；带当前 token 的请求照常可用，也不受匿名限流。开着公开只读时，错误的或已轮换的旧 token 按匿名处理。"}),`
`,(0,d.jsx)(e.li,{children:"token 只管 Dashboard 应用层的访问，不能代替主机防火墙、VPN 或反向代理的鉴权。"}),`
`,(0,d.jsxs)(e.li,{children:["不需要匿名查看时，在「全局设置 → 通用设置 → 访问权限」关掉「允许无 token 只读访问 dashboard」。也可以在启动前设 ",(0,d.jsx)(e.code,{children:"BOTMUX_DASHBOARD_PUBLIC_READONLY=false"}),"；但只要在设置页保存过这个开关，",(0,d.jsx)(e.code,{children:"~/.botmux/config.json"})," 里的值就会优先于环境变量。"]}),`
`]}),`
`,(0,d.jsxs)(e.h2,{id:"部署细节",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#部署细节",children:"#"}),"部署细节"]}),`
`,(0,d.jsxs)(e.p,{children:["Dashboard 是独立进程 ",(0,d.jsx)(e.code,{children:"botmux-dashboard"}),"，由内置 supervisor 托管，和 daemon 一起启动、一起停止。"]}),`
`,(0,d.jsxs)(e.p,{children:["每个 daemon 只在 ",(0,d.jsx)(e.code,{children:"127.0.0.1"})," 上开放内部接口，Dashboard 进程负责转发请求并做签名校验。签名密钥存在 ",(0,d.jsx)(e.code,{children:"~/.botmux/.dashboard-secret"}),"（权限 0600），只在 daemon 和 Dashboard 之间使用，",(0,d.jsx)(e.strong,{children:"不会发给浏览器"}),"；浏览器那边用的是上文的登录 token。"]}),`
`,(0,d.jsxs)(e.h2,{id:"任务等待原因",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#任务等待原因",children:"#"}),"任务等待原因"]}),`
`,(0,d.jsx)(e.p,{children:"会话表格和看板会显示已经观察到的等待原因，例如等待主机资源、上一轮结束、CLI 启动、工具完成或你的选择。飞书流式卡片同时提供下一步提示，隐藏终端输出时也能看到。"}),`
`,(0,d.jsxs)(e.p,{children:["「上一轮结束」等待会进一步区分三种投递状态：",(0,d.jsx)(e.strong,{children:"待发送（Pending）"})," 表示尚未取得实际写入完成回执，请求可能仍在 Botmux 缓冲或正在预检/写入；",(0,d.jsx)(e.strong,{children:"已送达 CLI（Steer）"})," 表示已完成写入且当次通道支持原生忙时 Steer（如 Codex / Codex App、实际 RPC steer 的 TraeX、Claude Code 家族），可能在当前 Turn 间隙介入或顺序执行；",(0,d.jsx)(e.strong,{children:"已送达 CLI（Queued）"})," 表示已完成写入并进入串行轮次（如 Antigravity、豆包、实际终端写入的 TraeX、串行 RPC turn），当前 Turn 结束后执行。仅有写入前的队列观察不会提前显示为已送达。三端（飞书卡片、Dashboard、",(0,d.jsx)(e.code,{children:"botmux observe"}),"）共用同一投影。"]}),`
`,(0,d.jsx)(e.p,{children:"「已等待 N 秒」从本轮首次观察到当前原因开始计算；原因切换或任务恢复后重新计时，首拍 0 秒不显示计时前缀。待激活与资源等待分别显示，缺少可靠信号时不会推断模型阶段或故障。"})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,d.jsx)(e,{...s,children:(0,d.jsx)(l,{...s})}):l(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["zh%2Fdashboard.md"]={toc:[{id:"打开-dashboard",text:"打开 Dashboard",depth:2},{id:"链接里的-token-是什么",text:"链接里的 token 是什么",depth:3},{id:"什么时候链接里不带-token",text:"什么时候链接里不带 token",depth:3},{id:"不登录也能看只读模式",text:"不登录也能看：只读模式",depth:3},{id:"页面一览",text:"页面一览",depth:2},{id:"全局搜索k",text:"全局搜索（⌘K）",depth:2},{id:"会话控制",text:"会话控制",depth:2},{id:"session-status-todo",text:"运行状态、任务状态与 TODO",depth:3},{id:"群组管理",text:"群组管理",depth:2},{id:"串行处理与空闲关闭",text:"串行处理与空闲关闭",depth:3},{id:"bot-配置",text:"Bot 配置",depth:2},{id:"改名称头像和名片描述",text:"改名称、头像和名片描述",depth:3},{id:"数据洞察",text:"数据洞察",depth:2},{id:"工作流",text:"工作流",depth:2},{id:"monitoring",text:"监控看板与会话监控室",depth:2},{id:"agents",text:"Agent 与关联图",depth:2},{id:"customization",text:"自定义提示词与 Skill",depth:2},{id:"host-terminal",text:"宿主网页终端",depth:2},{id:"开机自启",text:"开机自启",depth:2},{id:"给集成方用的接口",text:"给集成方用的接口",depth:2},{id:"修改群名",text:"修改群名",depth:3},{id:"只读查询接口",text:"只读查询接口",depth:3},{id:"运行摘要-get-apidashboardv1summary",text:"运行摘要 `GET /api/dashboard/v1/summary`",depth:3},{id:"会话数据里的可选字段",text:"会话数据里的可选字段",depth:3},{id:"公开只读与-token-的边界",text:"公开只读与 token 的边界",depth:3},{id:"部署细节",text:"部署细节",depth:2},{id:"任务等待原因",text:"任务等待原因",depth:2}],title:"Dashboard 管控面",headingTitle:"Dashboard 管控面",frontmatter:{}},r.d(e,{},{default:h})}}]);