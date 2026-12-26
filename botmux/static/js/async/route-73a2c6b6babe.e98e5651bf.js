"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["pd"],{QP(d,e,s){s.N(e);var r=s.r("A"),c=s.r("R");function h(d){let e={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...c.R(),...d.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"环境变量与文件位置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#环境变量与文件位置",children:"#"}),"环境变量与文件位置"]}),`
`,(0,r.jsxs)(e.p,{children:["大部分配置都在 ",(0,r.jsx)(e.code,{children:"bots.json"})," 和 Dashboard 里改，",(0,r.jsx)(e.strong,{children:"一般不用碰环境变量"}),"。只有少数整机级别的开关（监听地址、端口、对外地址、后端类型等）写在 ",(0,r.jsx)(e.code,{children:"~/.botmux/.env"}),"。本页列出这些开关，以及 botmux 的关键文件放在哪，方便备份和排查。"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"什么时候看这页"}),"：Dashboard 或 Web 终端打不开、要改监听地址或端口、终端链接里的地址不对、要切 pty 后端、想知道配置 / 日志 / 数据在哪。"]}),`
`,(0,r.jsxs)(e.blockquote,{children:[`
`,(0,r.jsxs)(e.p,{children:["本页讲的是 ",(0,r.jsx)(e.strong,{children:"botmux 自己进程"}),"的环境变量。如果你想控制「会话里的 CLI 能拿到哪些变量」，请到 Dashboard「设置 → 会话环境变量」（全局）或「Bot 配置 → 高级 → 启动环境 → 会话环境变量」（单个 Bot）里改，详见 ",(0,r.jsx)(e.a,{href:"/bots-json.html#session-env",children:"bots.json 配置 → 会话环境变量"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"怎么改",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#怎么改",children:"#"}),"怎么改"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["编辑 ",(0,r.jsx)(e.code,{children:"~/.botmux/.env"}),"，一行一个，格式 ",(0,r.jsx)(e.code,{children:"KEY=value"}),"："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# ~/.botmux/.env"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"WEB_EXTERNAL_HOST"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"10.0.0.12"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"BOTMUX_DASHBOARD_PORT"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"7891"})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"重启生效："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" restart"})]})})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["建议",(0,r.jsxs)(e.strong,{children:["写进文件，而不是只在 shell 里 ",(0,r.jsx)(e.code,{children:"export"})]}),"。在飞书会话里让 Bot 执行的重启只认 ",(0,r.jsx)(e.code,{children:"~/.botmux/.env"})," 里的值，不会继承你当时 shell 的环境；只 ",(0,r.jsx)(e.code,{children:"export"})," 的话，下次从会话里重启就丢了。"]}),`
`,(0,r.jsxs)(e.h2,{id:"网络与访问地址",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网络与访问地址",children:"#"}),"网络与访问地址"]}),`
`,(0,r.jsx)(e.p,{children:"想让 Web 终端、Dashboard 链接能被别人打开，主要看这一组。"}),`

































































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"变量"}),(0,r.jsx)(e.th,{children:"默认"}),(0,r.jsx)(e.th,{children:"用途"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"WEB_HOST"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"0.0.0.0"})}),(0,r.jsx)(e.td,{children:"Web 终端服务监听的地址"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"WEB_EXTERNAL_HOST"})}),(0,r.jsx)(e.td,{children:"自动取本机局域网 IP"}),(0,r.jsxs)(e.td,{children:["卡片里终端链接用的主机名 / IP。机器有多张网卡、或要用域名访问时设它（见 ",(0,r.jsx)(e.a,{href:"/web-terminal.html",children:"Web 终端"}),"）"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_WEB_PROXY_BASE_PORT"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"8800"})}),(0,r.jsx)(e.td,{children:"每个 Bot 的终端入口端口 = 这个值 + Bot 序号（第 1 个 Bot 是 8800，第 2 个是 8801……）"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"WEB_EXTERNAL_PORT"})}),(0,r.jsx)(e.td,{children:"不设，用本机端口"}),(0,r.jsxs)(e.td,{children:["中转机对外暴露的端口和本机不一样时设它。同样按 Bot 序号递增：实际是 ",(0,r.jsx)(e.code,{children:"WEB_EXTERNAL_PORT + Bot 序号"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_WORKER_HTTP_HOST"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"0.0.0.0"})}),(0,r.jsxs)(e.td,{children:["每个会话的终端子服务监听地址（旧名 ",(0,r.jsx)(e.code,{children:"BOTMUX_WORKER_HOST"})," 仍可用）"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_DASHBOARD_HOST"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"0.0.0.0"})}),(0,r.jsx)(e.td,{children:"Dashboard 监听地址"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_DASHBOARD_PORT"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"7891"})}),(0,r.jsxs)(e.td,{children:["Dashboard 端口。被占用时会自动往后找空闲端口，实际端口写在 ",(0,r.jsx)(e.code,{children:"~/.botmux/.dashboard-port"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_DASHBOARD_EXTERNAL_HOST"})}),(0,r.jsxs)(e.td,{children:["依次取 ",(0,r.jsx)(e.code,{children:"WEB_EXTERNAL_HOST"}),"、非通配的监听地址、局域网 IP"]}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"botmux"})," 命令打印 Dashboard 链接时用的主机名"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_PUBLIC_URL"})}),(0,r.jsx)(e.td,{children:"不设"}),(0,r.jsxs)(e.td,{children:["你自己用 nginx 等把 Dashboard 反代到一个域名时设它，如 ",(0,r.jsx)(e.code,{children:"https://botmux.example.com"}),"。设了之后，Dashboard 和卡片里的终端链接都变成 ",(0,r.jsx)(e.code,{children:"<这个地址>/…"}),"、",(0,r.jsx)(e.code,{children:"<这个地址>/s/<会话 ID>"}),"，只需对外开放这一个入口，不用每个 Bot 一个端口"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_DEVBOX_AUTO_EXPORT"})}),(0,r.jsx)(e.td,{children:"开"}),(0,r.jsxs)(e.td,{children:["在 Merlin Devbox 上自动为 Dashboard 生成私有短链。已开中心平台远程访问或已设 ",(0,r.jsx)(e.code,{children:"BOTMUX_PUBLIC_URL"})," 时不会生成。设 ",(0,r.jsx)(e.code,{children:"0"})," 或 ",(0,r.jsx)(e.code,{children:"false"})," 关闭；生成失败会自动退回本机地址"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_DAEMON_IPC_BASE_PORT"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"7950"})}),(0,r.jsx)(e.td,{children:"各 Bot 后台进程之间内部通信用的端口 = 这个值 + Bot 序号，只监听本机。一般不用改，除非端口冲突"})]})]})]}),`
`,(0,r.jsxs)(e.blockquote,{children:[`
`,(0,r.jsxs)(e.p,{children:["Dashboard 链接用哪个地址：中心平台（开了远程访问时）> ",(0,r.jsx)(e.code,{children:"BOTMUX_PUBLIC_URL"})," > Devbox 短链 > 本机 ",(0,r.jsx)(e.code,{children:"主机:端口"}),"。终端链接同理，只是不走 Devbox 短链。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"dashboard-访问控制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dashboard-访问控制",children:"#"}),"Dashboard 访问控制"]}),`

























`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"变量"}),(0,r.jsx)(e.th,{children:"默认"}),(0,r.jsx)(e.th,{children:"用途"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_DASHBOARD_PUBLIC_READONLY"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"true"})}),(0,r.jsxs)(e.td,{children:["允许不带 token 只读浏览 Dashboard（会话、定时任务等），过期链接也能看，写操作仍要 token。设 ",(0,r.jsx)(e.code,{children:"false"})," 关闭。",(0,r.jsx)(e.strong,{children:"注意"}),"：在 Dashboard「设置」页改过这个开关后，以 ",(0,r.jsx)(e.code,{children:"~/.botmux/config.json"})," 里的值为准，再改环境变量不生效"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_DASHBOARD_TERMINAL_CONTROL_TTL_MS"})}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"300000"}),"（5 分钟）"]}),(0,r.jsx)(e.td,{children:"在 Dashboard 里「接管」终端后可输入的时长，范围 10 秒～15 分钟。到期、主动释放或断开连接后回到只读"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_DASHBOARD_CONTROL_AUDIT_PATH"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"~/.botmux/audit/dashboard-control.ndjson"})}),(0,r.jsx)(e.td,{children:"终端接管等操作的审计日志位置。只记时间、操作人、会话和动作，不记输入内容"})]})]})]}),`
`,(0,r.jsxs)(e.h3,{id:"飞书内免登录打开-dashboard可选",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#飞书内免登录打开-dashboard可选",children:"#"}),"飞书内免登录打开 Dashboard（可选）"]}),`
`,(0,r.jsx)(e.p,{children:"默认关闭。打开后，可以在飞书 H5 应用里直接进 Dashboard，不用在链接里带 token，只放行名单里的人。"}),`









































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"变量"}),(0,r.jsx)(e.th,{children:"说明"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_DASHBOARD_FEISHU_H5_ENABLED"})}),(0,r.jsxs)(e.td,{children:["设 ",(0,r.jsx)(e.code,{children:"true"})," 开启"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"BOTMUX_DASHBOARD_FEISHU_H5_APP_ID"})," / ",(0,r.jsx)(e.code,{children:"_APP_SECRET"})]}),(0,r.jsx)(e.td,{children:"用于免登的飞书应用凭证"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_DASHBOARD_FEISHU_H5_ALLOWED_OPEN_IDS"})}),(0,r.jsx)(e.td,{children:"允许登录的用户，逗号分隔（这个应用下的 open_id）"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_DASHBOARD_FEISHU_H5_BRAND"})}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"feishu"}),"（默认）或 ",(0,r.jsx)(e.code,{children:"lark"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_DASHBOARD_FEISHU_H5_ENTRY_PATH"})}),(0,r.jsxs)(e.td,{children:["免登入口路径，默认 ",(0,r.jsx)(e.code,{children:"/auth/feishu"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_DASHBOARD_FEISHU_H5_SESSION_TTL_MS"})}),(0,r.jsx)(e.td,{children:"登录有效期，默认 30 分钟，范围 1 分钟～24 小时"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_DASHBOARD_FEISHU_H5_SECURE_COOKIE"})}),(0,r.jsxs)(e.td,{children:["前面有 HTTPS 反代、但没把 ",(0,r.jsx)(e.code,{children:"BOTMUX_PUBLIC_URL"})," 设成 ",(0,r.jsx)(e.code,{children:"https://"})," 时，设 ",(0,r.jsx)(e.code,{children:"true"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_DASHBOARD_FEISHU_H5_TRUSTED_PROXY_HOPS"})}),(0,r.jsxs)(e.td,{children:["Dashboard 前面有几层反代（默认 ",(0,r.jsx)(e.code,{children:"0"}),"，范围 0～8），用于正确识别来访 IP 做限流"]})]})]})]}),`
`,(0,r.jsx)(e.p,{children:"这组变量（含应用密钥）只给 Dashboard 进程用，Bot 后台进程和会话里的 CLI 都拿不到。"}),`
`,(0,r.jsxs)(e.h2,{id:"会话与行为",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#会话与行为",children:"#"}),"会话与行为"]}),`





















































































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"变量"}),(0,r.jsx)(e.th,{children:"默认"}),(0,r.jsx)(e.th,{children:"用途"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BACKEND_TYPE"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"tmux"})}),(0,r.jsxs)(e.td,{children:["会话后端。默认始终用 tmux；tmux 不可用时会弹卡片提示，不会悄悄换成 pty。只有显式设 ",(0,r.jsx)(e.code,{children:"pty"})," 才用纯 pty 后端，但 pty 会话在 botmux 重启后不能保留（见 ",(0,r.jsx)(e.a,{href:"/tmux.html",children:"tmux 后端"}),"）"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_FORWARD_FOLLOWUP_WAIT_MS"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"1500"})}),(0,r.jsxs)(e.td,{children:["话题群里新话题发出后，等多久收同一个人紧跟着的补充说明，一起交给 CLI。",(0,r.jsx)(e.code,{children:"0"})," 关闭，最大 ",(0,r.jsx)(e.code,{children:"10000"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_SENDER_RESOLVE_TIMEOUT_MS"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"800"})}),(0,r.jsxs)(e.td,{children:["查发消息人姓名时每一步的超时（毫秒）。网络慢可设 ",(0,r.jsx)(e.code,{children:"3000"}),"（两步都超时时最多等 6 秒）。不影响 owner 身份校验（它有独立的 3 秒预算）"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_ASK_TIMEOUT_MS"})}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"86400000"}),"（24 小时）"]}),(0,r.jsx)(e.td,{children:"CLI 的提问转成飞书卡片后，最多等多久回答。超时后问题退回终端，飞书里就答不了了，所以默认放得很长，不建议调短"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_PERMISSION_TIMEOUT_MS"})}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"600000"}),"（10 分钟）"]}),(0,r.jsx)(e.td,{children:"工具权限确认卡最多等多久。超时按「拒绝」处理，会话继续往下跑。会被限制在 1 秒～14 分钟之间"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"STUCK_DETECTOR_ENABLED"})}),(0,r.jsx)(e.td,{children:"开"}),(0,r.jsxs)(e.td,{children:["输入发出后迟迟没完成一轮时，检查 CLI 是否停在 Codex 的 hook 审核界面，是的话提醒你。设 ",(0,r.jsx)(e.code,{children:"false"})," 关闭"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"STUCK_DETECTOR_TIMEOUT_MS"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"45000"})}),(0,r.jsx)(e.td,{children:"上面这项检查在输入发出后多久（毫秒）进行"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_SCHEDULE_TIMEZONE"})}),(0,r.jsx)(e.td,{children:"不设，用页面里选的时区，再没有就用主机时区"}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.a,{href:"/schedule.html",children:"定时任务"}),"用的时区，如 ",(0,r.jsx)(e.code,{children:"Asia/Shanghai"}),"。优先级高于「全局设置」页里选的时区；不合法的名字会被忽略"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_RECOVERY_FORK_BATCH"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"5"})}),(0,r.jsxs)(e.td,{children:["botmux 重启后恢复会话时，每批重新拉起几个，避免一下子全起来把机器压满。最小 ",(0,r.jsx)(e.code,{children:"1"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_RECOVERY_FORK_DELAY_MS"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"250"})}),(0,r.jsxs)(e.td,{children:["恢复会话时两批之间隔多久（毫秒）。最小 ",(0,r.jsx)(e.code,{children:"0"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_BOT_LOOP_LIMIT"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"100"})}),(0,r.jsxs)(e.td,{children:["防机器人互相循环的高阈值兜底：同一话题里，自上次真人发言起 30 分钟内，",(0,r.jsx)(e.strong,{children:"同一个发送方机器人"}),"点名本 Bot 的消息最多处理几条，超出的该发送方消息丢弃并在话题里提示一次。计数按发送方隔离，多个协作 Bot 不互相挤占。必须是 ",(0,r.jsx)(e.code,{children:"1"}),"～",(0,r.jsx)(e.code,{children:"10000"})," 的整数，非法值回退默认。开关与全局/单 Bot 上限在 Dashboard「全局设置 / Bot 设置」的 ",(0,r.jsx)(e.code,{children:"botLoopBreaker"}),"（",(0,r.jsx)(e.code,{children:"enabled"}),"、",(0,r.jsx)(e.code,{children:"limit"}),"）配置；本环境变量仅作兼容回退"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_WORKTREE_SLUG_AI_ENABLED"})}),(0,r.jsx)(e.td,{children:"关"}),(0,r.jsxs)(e.td,{children:["设 ",(0,r.jsx)(e.code,{children:"true"})," 后，用 AI 给新 worktree 起分支名，见下方「用 AI 给 worktree 起名」"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_WORKTREE_CREATE_TIMEOUT_MS"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"60000"})}),(0,r.jsxs)(e.td,{children:["每次 ",(0,r.jsx)(e.code,{children:"git worktree add"})," 的超时（毫秒），包含 checkout 和 ",(0,r.jsx)(e.code,{children:"post-checkout"})," hook；必须是 ",(0,r.jsx)(e.code,{children:"1"}),"～",(0,r.jsx)(e.code,{children:"2147483647"})," 的整数，非法值回退默认值"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_ALLOW_UNKNOWN_SCOPES"})}),(0,r.jsx)(e.td,{children:"不设"}),(0,r.jsxs)(e.td,{children:["设 ",(0,r.jsx)(e.code,{children:"1"})," 后，可以申请 botmux 权限清单里还没收录的飞书权限（只检查格式）。飞书新出权限、botmux 还没发版时临时用"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_CODEX_NODE_REPL_PATH"})}),(0,r.jsx)(e.td,{children:"不设"}),(0,r.jsxs)(e.td,{children:["显式启用浏览器相关功能、但没配好 MCP 运行时时，指定已安装的 Codex ",(0,r.jsx)(e.code,{children:"node_repl"})," 可执行文件的绝对路径"]})]})]})]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"BOTMUX_ASK_TIMEOUT_MS"})," 和 ",(0,r.jsx)(e.code,{children:"BOTMUX_PERMISSION_TIMEOUT_MS"})," 由会话里的 CLI 读取，默认继承 ",(0,r.jsx)(e.code,{children:"~/.botmux/.env"})," 里的值。它们以 ",(0,r.jsx)(e.code,{children:"BOTMUX"})," 开头，属于 botmux 保留变量，不能在会话环境变量里按 Bot 单独设置；Bot 开了",(0,r.jsx)(e.a,{href:"/bots-json.html#strict-env",children:"严格进程环境继承"}),"时，这两项传不进会话，按默认值生效。"]}),`
`,(0,r.jsxs)(e.p,{children:["在 ",(0,r.jsx)(e.code,{children:"~/.botmux/.env"})," 中设置 ",(0,r.jsx)(e.code,{children:"BOTMUX_WORKTREE_CREATE_TIMEOUT_MS=180000"})," 并重启 botmux，可给耗时的 checkout hook 留出 3 分钟预算。此项适用于自动会话 worktree、仓库选择卡、",(0,r.jsx)(e.code,{children:"/repo wt"}),"、",(0,r.jsx)(e.code,{children:"/tw"}),"、多仓库 worktree、独立成员 worktree 和已删除 worktree 的恢复等共用创建流程；只调整每次 ",(0,r.jsx)(e.code,{children:"git worktree add"}),"，不调整 fetch、push、清理或目标锁等待，也不是整个创建流程的总超时。既有 worktree 复用规则保持不变；创建抛错时，普通自动创建回退默认目录，本地 ",(0,r.jsx)(e.code,{children:"oncall"})," 沙盒拒绝启动，显式请求向调用方报错。"]}),`
`,(0,r.jsxs)(e.h3,{id:"用-ai-给-worktree-起名可选",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用-ai-给-worktree-起名可选",children:"#"}),"用 AI 给 worktree 起名（可选）"]}),`
`,(0,r.jsxs)(e.p,{children:["默认关闭。自动给新 worktree 起分支名时（如 ",(0,r.jsx)(e.code,{children:"/repo wt"}),"），默认用本地规则。打开后改为调用你配置的 OpenAI 兼容接口，",(0,r.jsx)(e.strong,{children:"会把话题标题 / 首条消息发给这个接口"}),"。没开、配置不全或请求失败时，仍用本地规则。"]}),`













































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"变量"}),(0,r.jsx)(e.th,{children:"默认"}),(0,r.jsx)(e.th,{children:"用途"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_WORKTREE_SLUG_AI_ENABLED"})}),(0,r.jsx)(e.td,{children:"关"}),(0,r.jsxs)(e.td,{children:["设 ",(0,r.jsx)(e.code,{children:"true"})," 开启"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_WORKTREE_SLUG_AI_BASE_URL"})}),(0,r.jsx)(e.td,{children:"不设"}),(0,r.jsxs)(e.td,{children:["接口地址，必填，如 ",(0,r.jsx)(e.code,{children:"https://api.example.com/v1"}),"。botmux 会在后面拼上 ",(0,r.jsx)(e.code,{children:"/chat/completions"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_WORKTREE_SLUG_AI_API_KEY"})}),(0,r.jsx)(e.td,{children:"不设"}),(0,r.jsx)(e.td,{children:"接口密钥，必填"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_WORKTREE_SLUG_AI_MODEL"})}),(0,r.jsx)(e.td,{children:"不设"}),(0,r.jsx)(e.td,{children:"模型名，必填"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_WORKTREE_SLUG_AI_TIMEOUT_MS"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"5000"})}),(0,r.jsx)(e.td,{children:"请求超时（毫秒）"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_WORKTREE_SLUG_AI_EXTRA_HEADERS"})}),(0,r.jsx)(e.td,{children:"不设"}),(0,r.jsxs)(e.td,{children:["额外请求头，JSON 字符串，如 ",(0,r.jsx)(e.code,{children:'{"X-Team":"dev"}'}),"。不是合法 JSON 时忽略"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_WORKTREE_SLUG_AI_EXTRA_BODY"})}),(0,r.jsx)(e.td,{children:"不设"}),(0,r.jsx)(e.td,{children:"额外请求体参数，JSON 字符串。不是合法 JSON 时忽略"})]})]})]}),`
`,(0,r.jsxs)(e.h3,{id:"主机过载提醒",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主机过载提醒",children:"#"}),"主机过载提醒"]}),`
`,(0,r.jsxs)(e.p,{children:["过载提醒在 Dashboard「全局设置」里打开并选通知 Bot（见 ",(0,r.jsx)(e.a,{href:"/global-settings.html",children:"全局设置"}),"）。下面的变量用来微调阈值，进入阈值优先级高于页面里填的值。"]}),`








































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"变量"}),(0,r.jsx)(e.th,{children:"默认"}),(0,r.jsx)(e.th,{children:"用途"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_OVERLOAD_ALERT"})}),(0,r.jsx)(e.td,{children:"不设"}),(0,r.jsxs)(e.td,{children:["设 ",(0,r.jsx)(e.code,{children:"0"})," 彻底关闭过载提醒，不管页面里怎么设"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_OVERLOAD_ENTER_LOAD_RATIO"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"1.5"})}),(0,r.jsx)(e.td,{children:"15 分钟平均负载超过「CPU 核数 × 这个值」时算过载"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_OVERLOAD_EXIT_LOAD_RATIO"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"1.0"})}),(0,r.jsx)(e.td,{children:"负载降到「CPU 核数 × 这个值」以下才算恢复"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_OVERLOAD_ENTER_MEM_FRAC"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"0.92"})}),(0,r.jsx)(e.td,{children:"内存使用比例（0～1）达到这个值时算过载"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_OVERLOAD_EXIT_MEM_FRAC"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"0.85"})}),(0,r.jsx)(e.td,{children:"内存使用比例降到这个值以下才算恢复"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_OVERLOAD_MIN_REALERT_MS"})}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"900000"}),"（15 分钟）"]}),(0,r.jsx)(e.td,{children:"两次「进入过载」提醒之间至少隔多久"})]})]})]}),`
`,(0,r.jsx)(e.p,{children:"恢复阈值要比进入阈值低。如果填得不低于进入阈值，botmux 会把它改成进入阈值的 95%，并在日志里告警。"}),`
`,(0,r.jsxs)(e.h2,{id:"路径日志与-github",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#路径日志与-github",children:"#"}),"路径、日志与 GitHub"]}),`








































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"变量"}),(0,r.jsx)(e.th,{children:"默认"}),(0,r.jsx)(e.th,{children:"用途"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTS_CONFIG"})}),(0,r.jsxs)(e.td,{children:["不设，用 ",(0,r.jsx)(e.code,{children:"~/.botmux/bots.json"})]}),(0,r.jsx)(e.td,{children:"指定另一个 bots.json 文件"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"SESSION_DATA_DIR"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"~/.botmux/data"})}),(0,r.jsxs)(e.td,{children:["会话、队列等数据存放目录。botmux 启动时会把实际位置记到 ",(0,r.jsx)(e.code,{children:"~/.botmux/.data-dir"}),"，命令行工具会跟着用"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_WORKFLOW_RUNS_DIR"})}),(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"~/.botmux/workflow-runs"})}),(0,r.jsx)(e.td,{children:"工作流运行记录目录"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"DEBUG"})}),(0,r.jsx)(e.td,{children:"不设"}),(0,r.jsxs)(e.td,{children:["设 ",(0,r.jsx)(e.code,{children:"1"})," 打开调试日志"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"GITHUB_TOKEN"})}),(0,r.jsx)(e.td,{children:"不设"}),(0,r.jsx)(e.td,{children:"botmux 访问 GitHub（Dashboard 更新日志、检查更新、重启报告）时用的 token，避免被限流"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"GH_TOKEN"})}),(0,r.jsx)(e.td,{children:"不设"}),(0,r.jsxs)(e.td,{children:["同上，仅在没设 ",(0,r.jsx)(e.code,{children:"GITHUB_TOKEN"})," 时使用"]})]})]})]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"GITHUB_TOKEN"})," / ",(0,r.jsx)(e.code,{children:"GH_TOKEN"})," 只用于 botmux 自己的 GitHub 请求，",(0,r.jsx)(e.strong,{children:"默认不会传给会话里的 CLI"}),"。想让某个 Bot 的会话也能用，请在该 Bot 的会话环境变量里单独配置。"]}),`
`,(0,r.jsxs)(e.h2,{id:"高级--特殊环境",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#高级--特殊环境",children:"#"}),"高级 / 特殊环境"]}),`

























`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"变量"}),(0,r.jsx)(e.th,{children:"默认"}),(0,r.jsx)(e.th,{children:"用途"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_COMPANION_SECRET_FILE"})}),(0,r.jsx)(e.td,{children:"不设"}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.a,{href:"/companion-api.html",children:"本地 Companion API"})," 专用的密钥文件路径，通常由 ",(0,r.jsx)(e.code,{children:"botmux start/restart --companion-secret-file"})," 设置。文件必须是当前用户拥有、权限 ",(0,r.jsx)(e.code,{children:"0600"}),"、非软链、非空的普通文件，且写绝对路径。它不会传给会话 CLI，也不会退回使用 ",(0,r.jsx)(e.code,{children:".dashboard-secret"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_COMPANION_BOT_APP_ID"})}),(0,r.jsx)(e.td,{children:"不设"}),(0,r.jsxs)(e.td,{children:["Companion API 绑定的那个测试 Bot，通常由 ",(0,r.jsx)(e.code,{children:"--companion-bot"})," 设置。调用方不能自选 Bot"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"BOTMUX_LOOPBACK_PEERS"})}),(0,r.jsx)(e.td,{children:"空"}),(0,r.jsxs)(e.td,{children:["只给特殊内核用：同一台机器上的本机连接被系统报成局域网 IP，导致 Dashboard 或内部调用被拒。填额外放行的来源地址，逗号分隔的 IP / CIDR，如 ",(0,r.jsx)(e.code,{children:"10.0.0.5,192.168.0.0/16"})]})]})]})]}),`
`,(0,r.jsxs)(e.p,{children:["关于 ",(0,r.jsx)(e.code,{children:"BOTMUX_LOOPBACK_PEERS"})," 的几点说明："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["默认空，只认 ",(0,r.jsx)(e.code,{children:"127.0.0.1"})," 和 ",(0,r.jsx)(e.code,{children:"::1"}),"，与旧版一致。"]}),`
`,(0,r.jsx)(e.li,{children:"它只放宽「请求必须来自本机」这一层，签名、时间戳、防重放校验照旧，签名不对的请求仍被拒。"}),`
`,(0,r.jsxs)(e.li,{children:["范围过大（",(0,r.jsx)(e.code,{children:"/0"}),"～",(0,r.jsx)(e.code,{children:"/7"}),"）或格式不对的条目会在启动时被忽略并告警。"]}),`
`,(0,r.jsxs)(e.li,{children:["尽量写单个地址（",(0,r.jsx)(e.code,{children:"/32"}),"）或最小的实际子网。IPv4 地址直接写 IPv4 形式即可，例如 ",(0,r.jsx)(e.code,{children:"10.0.0.0/8"})," 同时覆盖普通 IPv4 和双栈下的 ",(0,r.jsx)(e.code,{children:"::ffff:10.x"})," 形式。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"文件位置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#文件位置",children:"#"}),"文件位置"]}),`





















































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"路径"}),(0,r.jsx)(e.th,{children:"是什么"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"~/.botmux/bots.json"})}),(0,r.jsx)(e.td,{children:"机器人配置"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"~/.botmux/.env"})}),(0,r.jsx)(e.td,{children:"本页的环境变量"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"~/.botmux/config.json"})}),(0,r.jsxs)(e.td,{children:["Dashboard「设置」页保存的全局设置，见 ",(0,r.jsx)(e.a,{href:"/global-settings.html",children:"全局设置"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"~/.botmux/data/"})}),(0,r.jsxs)(e.td,{children:["会话数据、消息队列等（可用 ",(0,r.jsx)(e.code,{children:"SESSION_DATA_DIR"})," 改）"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"~/.botmux/logs/"})}),(0,r.jsxs)(e.td,{children:["后台进程日志，也可以用 ",(0,r.jsx)(e.code,{children:"botmux logs"})," 查看"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"~/.botmux/bin/botmux"})}),(0,r.jsxs)(e.td,{children:["全局 ",(0,r.jsx)(e.code,{children:"botmux"})," 命令的入口脚本（自动写入）"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"~/.botmux/lark-scopes.json"})}),(0,r.jsx)(e.td,{children:"推荐申请的飞书权限完整清单（setup 时写出，复制后到开放平台批量导入）"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"~/.botmux/lark-scopes.lark.json"})}),(0,r.jsx)(e.td,{children:"Lark 国际版可导入的权限清单（去掉 Lark 后台批量导入不接受的权限；Lark bot 的 setup 列出手动配置步骤时写出）"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"~/.botmux/.dashboard-port"})}),(0,r.jsx)(e.td,{children:"Dashboard 实际监听的端口"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"~/.botmux/.dashboard-secret"})}),(0,r.jsx)(e.td,{children:"Dashboard 签名密钥（权限 0600，不要外传）"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"~/.botmux/audit/"})}),(0,r.jsx)(e.td,{children:"Dashboard 终端接管审计日志"})]})]})]}),`
`,(0,r.jsxs)(e.p,{children:["备份时，至少保留 ",(0,r.jsx)(e.code,{children:"bots.json"}),"、",(0,r.jsx)(e.code,{children:".env"}),"、",(0,r.jsx)(e.code,{children:"config.json"})," 和 ",(0,r.jsx)(e.code,{children:"data/"}),"。"]})]})}function n(){let d=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...c.R(),...d.components};return e?(0,r.jsx)(e,{...d,children:(0,r.jsx)(h,{...d})}):h(d)}n.__RSPRESS_PAGE_META={},n.__RSPRESS_PAGE_META["zh%2Fenv.md"]={toc:[{id:"怎么改",text:"怎么改",depth:2},{id:"网络与访问地址",text:"网络与访问地址",depth:2},{id:"dashboard-访问控制",text:"Dashboard 访问控制",depth:2},{id:"飞书内免登录打开-dashboard可选",text:"飞书内免登录打开 Dashboard（可选）",depth:3},{id:"会话与行为",text:"会话与行为",depth:2},{id:"用-ai-给-worktree-起名可选",text:"用 AI 给 worktree 起名（可选）",depth:3},{id:"主机过载提醒",text:"主机过载提醒",depth:3},{id:"路径日志与-github",text:"路径、日志与 GitHub",depth:2},{id:"高级--特殊环境",text:"高级 / 特殊环境",depth:2},{id:"文件位置",text:"文件位置",depth:2}],title:"环境变量与文件位置",headingTitle:"环境变量与文件位置",frontmatter:{}},s.d(e,{},{default:n})}}]);