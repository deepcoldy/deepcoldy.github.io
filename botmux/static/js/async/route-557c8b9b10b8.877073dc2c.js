"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["xx"],{VB(e,s,r){r.N(s);var n=r.r("A"),i=r.r("R");function c(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"botsjson-配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#botsjson-配置",children:"#"}),"bots.json 配置"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"~/.botmux/bots.json"})," 是机器人的配置文件。文件是一个数组，每一项是一个 bot；每个 bot 由一个独立的 daemon 进程运行。"]}),`
`,(0,n.jsxs)(s.p,{children:["只填 ",(0,n.jsx)(s.code,{children:"larkAppId"})," 和 ",(0,n.jsx)(s.code,{children:"larkAppSecret"})," 就能跑起来，其余字段都是可选的，按需再加。"]}),`
`,(0,n.jsxs)(s.h2,{id:"怎么改配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#怎么改配置",children:"#"}),"怎么改配置"]}),`
`,(0,n.jsxs)(s.p,{children:["三种方式改的是同一份 ",(0,n.jsx)(s.code,{children:"bots.json"}),"，按顺手的来："]}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"方式"}),(0,n.jsx)(s.th,{children:"适合"}),(0,n.jsx)(s.th,{children:"生效"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Dashboard「Bot 配置」页"}),(0,n.jsx)(s.td,{children:"日常调整，推荐"}),(0,n.jsx)(s.td,{children:"多数设置保存即生效，个别项（如 CLI、环境变量）对新会话生效"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:["飞书里发 ",(0,n.jsx)(s.code,{children:"/botconfig set <字段> <值>"})]}),(0,n.jsx)(s.td,{children:"在群里顺手改一项"}),(0,n.jsxs)(s.td,{children:["同上；",(0,n.jsx)(s.code,{children:"/botconfig help"})," 列出能改的字段，",(0,n.jsx)(s.code,{children:"/botconfig get"})," 查看当前值"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"手动编辑文件"}),(0,n.jsx)(s.td,{children:"批量改、写高级字段"}),(0,n.jsxs)(s.td,{children:["改完执行 ",(0,n.jsx)(s.code,{children:"botmux restart"})]})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:["第一次创建 bot 可以用 ",(0,n.jsx)(s.code,{children:"botmux setup"}),"，它会交互式地帮你生成这份文件。"]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsxs)(s.p,{children:["配置文件位置：先看 ",(0,n.jsx)(s.code,{children:"BOTS_CONFIG"})," 环境变量指定的路径，没设置时用 ",(0,n.jsx)(s.code,{children:"~/.botmux/bots.json"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["本页只讲「每个 bot 自己的设置」。自动更新、空闲清理、会话环境变量的全局层这类整台机器共用的开关在 ",(0,n.jsx)(s.code,{children:"~/.botmux/config.json"}),"，见",(0,n.jsx)(s.a,{href:"/global-settings.html",children:"全局设置"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/img/codex-compatible-runtime-dashboard.png",alt:"Dashboard「Bot 配置」页：常用 / 会话 / 权限与安全 / 消息卡片 / 高级 五个分类"})}),`
`,(0,n.jsxs)(s.h2,{id:"示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsx)(s.p,{children:"最小配置："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"larkAppId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_xxx"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "larkAppSecret"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "xxx"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,n.jsx)(s.p,{children:"两个 bot，一个跑 Claude Code、一个跑 Codex："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  {"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "larkAppId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_xxx_bot1"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "larkAppSecret"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "secret_1"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "claude-main"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "cliId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "claude-code"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "model"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sonnet"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "lang"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "zh"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "workingDir"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "~/projects"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "allowedUsers"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"alice@company.com"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "allowedChatGroups"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"oc_xxx_team"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "p2pOpen"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "oncallChats"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [{ "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"chatId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oc_xxx_oncall"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "workingDir"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "~/projects/foo"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }]"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  {"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "larkAppId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_xxx_bot2"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "larkAppSecret"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "secret_2"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "cliId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "codex"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "model"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "gpt-5-codex"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "workingDir"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "~/work"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "autoStartOnNewTopic"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"想做-x--改哪个字段",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#想做-x--改哪个字段",children:"#"}),"想做 X → 改哪个字段"]}),`









































































































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"想做的事"}),(0,n.jsx)(s.th,{children:"字段"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"换 CLI / 模型"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"cliId"}),"、",(0,n.jsx)(s.code,{children:"model"}),"、",(0,n.jsx)(s.code,{children:"reasoningEffort"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"让 bot 走 GLM 或第三方模型服务商"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"env"}),"（见",(0,n.jsx)(s.a,{href:"#glm-provider",children:"接入 GLM / 第三方服务商"}),"）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"新话题直接进某个目录，不弹选仓库卡片"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"defaultWorkingDir"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"指定谁是管理员"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"allowedUsers"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"让整个群都能和 bot 对话"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"allowedChatGroups"})," 或 ",(0,n.jsx)(s.code,{children:"oncallChats"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"任何人都能私聊 bot"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"p2pOpen"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"拉黑某人"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"blockedUsers"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"限制 agent 能读写的文件"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"sandbox"}),"（见",(0,n.jsx)(s.a,{href:"/sandbox.html",children:"文件沙盒"}),"）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"嫌实时卡片吵"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"disableStreamingCard"}),"、",(0,n.jsx)(s.code,{children:"hiddenStreamingCardButtons"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"bot 给别人用，回复里不带开发机路径和本机地址"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"hideLocalAddresses"}),"（见",(0,n.jsx)(s.a,{href:"#hide-local-addresses",children:"隐藏开发机地址"}),"）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"让模型选择普通气泡、富文本或卡片"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"adaptiveReplies: true"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"一轮只用一张卡显示进度和答复"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:'replyCardMode: "unified"'})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"不 @ 也自动开工"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"autoStartOnNewTopic"}),"、",(0,n.jsx)(s.code,{children:"autoStartOnGroupJoin"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"机器人首次上线后私聊主人一句欢迎语"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"welcomeMessage"}),"（见",(0,n.jsx)(s.a,{href:"#welcome-message",children:"上线欢迎语"}),"）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"盯住告警群，有告警就自动处理"}),(0,n.jsxs)(s.td,{children:["群消息监听（见",(0,n.jsx)(s.a,{href:"#message-listener",children:"群消息监听"}),"）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"额度用完换一个 CLI / 模型接着做"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"quotaFallbackChain"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"额度用完自动交给另一个 bot"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"quotaFallbackBot"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"不让 botmux 往 prompt 里塞任何东西"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:'promptInjection: "none"'})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"控制会话占用的内存"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"maxLiveWorkers"}),"、",(0,n.jsx)(s.code,{children:"idleSuspendMinutes"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"统计花费、超预算提醒"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"pricing"}),"、",(0,n.jsx)(s.code,{children:"budget"}),"（见",(0,n.jsx)(s.a,{href:"#budget",children:"花费与预算"}),"）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"会话一直等人处理时提醒 owner"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"sessionOwnerReminder"}),"（见",(0,n.jsx)(s.a,{href:"#reminders",children:"等待提醒与无进展提醒"}),"）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"用国际版 Lark"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:'brand: "lark"'})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"只让当前 Bot 走自定义 OpenAPI 网关"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"openApiBaseUrl"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"暂时停用某个 Bot，但保留它在数组中的位置"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"disabled: true"}),"（见下方",(0,n.jsx)(s.a,{href:"#%E5%81%9C%E7%94%A8%E5%8D%95%E4%B8%AA-bot",children:"停用单个 Bot"}),"）"]})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"必填",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#必填",children:"#"}),"必填"]}),`

















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"larkAppId"})}),(0,n.jsx)(s.td,{children:"飞书应用的 App ID"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"larkAppSecret"})}),(0,n.jsxs)(s.td,{children:["飞书应用的 App Secret；如果配置了 ",(0,n.jsx)(s.code,{children:"clientAssertion"}),"，可以省略"]})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:["也可以使用 TSP / clientAssertion 替代 App Secret。详见 ",(0,n.jsx)(s.a,{href:"/lark-tsp-client-assertion.html",children:"Lark 机器人使用 TSP / clientAssertion 接入"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["可选的 ",(0,n.jsx)(s.code,{children:"brand"})," 说明这个应用属于哪个平台：",(0,n.jsx)(s.code,{children:"feishu"}),"（默认，中国版飞书）或 ",(0,n.jsx)(s.code,{children:"lark"}),"（国际版 Lark）。接口地址、授权链接都按它来。",(0,n.jsx)(s.code,{children:"botmux setup"})," 会自动识别并写入；一个 bot 绑定一个租户，要换平台就重新配一个 bot。"]}),`
`,(0,n.jsxs)(s.p,{children:["可选的 ",(0,n.jsx)(s.code,{children:"openApiBaseUrl"})," 只覆盖当前 Bot 的 OpenAPI 与 WS 长连握手基址，例如 ",(0,n.jsx)(s.code,{children:'"openApiBaseUrl": "https://open-api.example.com"'}),"。它优先于品牌环境变量、用户全局配置和平台下发默认值，不影响其它 Bot，也不改官方控制台域名。可通过 ",(0,n.jsx)(s.code,{children:"/botconfig set openApiBaseUrl https://open-api.example.com"})," 设置、",(0,n.jsx)(s.code,{children:"/botconfig unset openApiBaseUrl"})," 清除；保存后立即热切 Client/WSClient，无需重启或中断会话。手改 ",(0,n.jsx)(s.code,{children:"bots.json"})," 由 daemon 的 30 秒周期核对自动接入。完整优先级和 URL 校验规则见",(0,n.jsx)(s.a,{href:"/global-settings.html#%E8%87%AA%E5%AE%9A%E4%B9%89-openapi-%E5%9F%BA%E5%9D%80",children:"全局设置"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"停用单个-bot",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#停用单个-bot",children:"#"}),"停用单个 Bot"]}),`
`,(0,n.jsxs)(s.p,{children:["在要停用的条目里写 ",(0,n.jsx)(s.code,{children:'"disabled": true'}),"，然后执行 ",(0,n.jsx)(s.code,{children:"botmux restart"}),"。supervisor 的启动、重启和 watchdog 都不会拉起这个 Bot，",(0,n.jsx)(s.code,{children:"botmux start-bot"})," 也不能覆盖该状态；要恢复时删掉这个字段或改为 ",(0,n.jsx)(s.code,{children:"false"}),"，再重启。"]}),`
`,(0,n.jsxs)(s.p,{children:["停用只影响进程启动，不会删除条目或凭据。该条目仍占着原来的数组下标，因此后面 Bot 的 ",(0,n.jsx)(s.code,{children:"BOTMUX_BOT_INDEX"}),"、默认进程名（",(0,n.jsx)(s.code,{children:"botmux-<序号>"}),"）和日志文件名都不会前移。停用行即使缺少旧凭据或 CLI 已失效，也不会阻塞其它 Bot 的启动预检。"]}),`
`,(0,n.jsxs)(s.p,{children:["它和 ",(0,n.jsx)(s.code,{children:"apiOnly"})," 不同：",(0,n.jsx)(s.code,{children:"apiOnly: true"})," 仍会启动一个 core-only daemon，只是不连接飞书并提供 HTTP 控制 API；",(0,n.jsx)(s.code,{children:"disabled: true"})," 不启动任何 Bot daemon。"]}),`
`,(0,n.jsxs)(s.h2,{id:"cli-与模型",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cli-与模型",children:"#"}),"CLI 与模型"]}),`





















































































































































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"name"})}),(0,n.jsxs)(s.td,{children:["进程名后缀，",(0,n.jsx)(s.code,{children:"claude-main"})," 对应进程 ",(0,n.jsx)(s.code,{children:"botmux-claude-main"}),"；不填时是 ",(0,n.jsx)(s.code,{children:"botmux-<序号>"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"displayName"})}),(0,n.jsx)(s.td,{children:"Dashboard 里显示的备注名。只影响 Dashboard 展示，不改飞书里的应用名"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"cliId"})}),(0,n.jsxs)(s.td,{children:["用哪个 CLI，默认 ",(0,n.jsx)(s.code,{children:"claude-code"}),"。可选值见",(0,n.jsx)(s.a,{href:"/adapters.html",children:"多 CLI 适配器"}),"。",(0,n.jsx)(s.code,{children:"gemini"})," 已下线：还写着 ",(0,n.jsx)(s.code,{children:'"gemini"'})," 的 bot 会拒绝启动，并提示改成 ",(0,n.jsx)(s.code,{children:'"antigravity"'})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"model"})}),(0,n.jsxs)(s.td,{children:["启动 CLI 用的模型名（比如 ",(0,n.jsx)(s.code,{children:"claude --model opus"}),"）；不填就用 CLI 自己的默认值。同一种 CLI 的多个 bot 可以跑不同模型。每次启动或恢复会话时都按当前配置取值，所以改完后，没设群级模型的老会话下次恢复时也会用新模型"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"customModels"})}),(0,n.jsxs)(s.td,{children:["飞书模型选择器中的额外候选，最多 50 个，例如 ",(0,n.jsx)(s.code,{children:'["gateway/model-v2:1"]'}),"。按配置顺序置于目录前，适用于 ",(0,n.jsx)(s.code,{children:"/models"}),"、",(0,n.jsx)(s.code,{children:"/models default"}),"、",(0,n.jsx)(s.code,{children:"/botconfig"})," 和普通回复卡中的模型菜单。ID 区分大小写，最长 64 字符，以 ASCII 字母或数字开头，可包含 ",(0,n.jsx)(s.code,{children:"."}),"、",(0,n.jsx)(s.code,{children:"_"}),"、",(0,n.jsx)(s.code,{children:":"}),"、",(0,n.jsx)(s.code,{children:"/"}),"、",(0,n.jsx)(s.code,{children:"-"}),"。模型须受当前 CLI 或网关支持"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"customModelsOnly"})}),(0,n.jsxs)(s.td,{children:["设为 ",(0,n.jsx)(s.code,{children:"true"})," 后，上述飞书菜单只展示当前 Bot 运行时配置的 ",(0,n.jsx)(s.code,{children:"customModels"}),"。列表为空时没有具体模型可选。默认将 ",(0,n.jsx)(s.code,{children:"customModels"})," 添加到运行时目录。实际可调用的模型仍由 CLI 或网关校验"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"reasoningEffort"})}),(0,n.jsxs)(s.td,{children:["新会话默认的思考强度，取值 ",(0,n.jsx)(s.code,{children:"low"})," / ",(0,n.jsx)(s.code,{children:"medium"})," / ",(0,n.jsx)(s.code,{children:"high"})," / ",(0,n.jsx)(s.code,{children:"xhigh"})," / ",(0,n.jsx)(s.code,{children:"max"})," / ",(0,n.jsx)(s.code,{children:"ultra"}),"。支持的 CLI：Claude Code、Codex、Codex App、TraeX、Grok、Kimi、ZCode、Doubao、CodeBuddy Code、",(0,n.jsx)(s.code,{children:"remote-runner"}),"。会按 CLI 和模型的能力校验，不支持的组合会被忽略。例如 Kimi 只在模型是 ",(0,n.jsx)(s.code,{children:"kimi-code/k3"})," 或 ",(0,n.jsx)(s.code,{children:"kimi-code/k3-256k"})," 时生效，且只有 ",(0,n.jsx)(s.code,{children:"low"})," / ",(0,n.jsx)(s.code,{children:"high"})," / ",(0,n.jsx)(s.code,{children:"max"})," 三档；Claude 的 Haiku 模型不支持思考强度"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"groupDefaultModels"})}),(0,n.jsxs)(s.td,{children:["按群设置新话题的默认模型，目前支持 Codex 和 Claude Code。见下方",(0,n.jsx)(s.a,{href:"#group-default-models",children:"群级新话题默认模型"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"serviceTier"})}),(0,n.jsxs)(s.td,{children:["仅 Codex：新会话的速度档位 ",(0,n.jsx)(s.code,{children:"default"})," / ",(0,n.jsx)(s.code,{children:"priority"})," / ",(0,n.jsx)(s.code,{children:"ultrafast"}),"；不填沿用 Codex 自己的配置"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"codexProfile"})}),(0,n.jsx)(s.td,{children:"仅 Codex：使用的 Codex 配置 profile 名，可在 Dashboard 扫描选择"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"modelBackendVariant"})}),(0,n.jsxs)(s.td,{children:["仅 TraeX：后端变体 ",(0,n.jsx)(s.code,{children:"standard"})," / ",(0,n.jsx)(s.code,{children:"max"}),"；不填沿用 TraeX 全局配置"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"nativeSubagentRuntime"})}),(0,n.jsx)(s.td,{children:"仅 TraeX：TraeX 原生子代理用的模型和思考强度。见下方说明"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"wrapperCli"})}),(0,n.jsxs)(s.td,{children:["启动前缀，比如 ",(0,n.jsx)(s.code,{children:'"aiden x claude"'}),"。botmux 会把启动命令拼成 ",(0,n.jsx)(s.code,{children:"<wrapperCli> <CLI 参数>"}),"，适合企业网关、ccr 这类启动器。见",(0,n.jsx)(s.a,{href:"/adapters.html",children:"多 CLI 适配器"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"cliRuntime"})}),(0,n.jsxs)(s.td,{children:["Codex 兼容发行版的描述。见下方",(0,n.jsx)(s.a,{href:"#codex-runtime",children:"Codex 兼容发行版"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"cliPathOverride"})}),(0,n.jsxs)(s.td,{children:["旧版的 CLI 可执行文件覆盖，继续兼容。新接入的 Codex 兼容发行版请用 ",(0,n.jsx)(s.code,{children:"cliRuntime"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"cliConfigDir"})}),(0,n.jsxs)(s.td,{children:["仅 Claude Code：用 ",(0,n.jsx)(s.code,{children:"CLAUDE_CONFIG_DIR=<目录>"})," 启动，设置、登录态和会话记录都来自这个目录。只影响新会话"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"disableCliBypass"})}),(0,n.jsxs)(s.td,{children:["设为 ",(0,n.jsx)(s.code,{children:"true"})," 时不自动追加 ",(0,n.jsx)(s.code,{children:"--yolo"}),"、",(0,n.jsx)(s.code,{children:"--dangerously-*"})," 这类免审批参数"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"promptCache"})}),(0,n.jsxs)(s.td,{children:["仅 Claude Code：提示缓存的有效期和空闲保活，例如 ",(0,n.jsx)(s.code,{children:'{"ttl":"1h","keepalive":{"enabled":true}}'}),"。没写的字段沿用全局设置，默认关闭"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"claudeCode"})}),(0,n.jsxs)(s.td,{children:["仅 Claude Code：可选的 MCP 隔离，例如 ",(0,n.jsx)(s.code,{children:'{"isolation":{"strictMcpConfig":true,"allowedMcpServers":["my-server"]}}'}),"。严格模式传 ",(0,n.jsx)(s.code,{children:"--strict-mcp-config"}),"，并用具名服务器加上 botmux 网关服务器组成 ",(0,n.jsx)(s.code,{children:"--mcp-config"})," 白名单。具名服务器必须定义在 CLI 配置文件（",(0,n.jsx)(s.code,{children:"~/.claude.json"})," 或 ",(0,n.jsx)(s.code,{children:"<cliConfigDir>/.claude.json"}),"）顶层的用户级 ",(0,n.jsx)(s.code,{children:"mcpServers"})," 中；项目/本地作用域的服务器（",(0,n.jsx)(s.code,{children:"claude mcp add"})," 的默认作用域）不会被读取，会导致启动失败。默认关闭"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"providerRecovery"})}),(0,n.jsxs)(s.td,{children:["仅 Claude Code：模型服务暂时出错时自动续跑，例如 ",(0,n.jsx)(s.code,{children:'{"enabled":true,"maxWaitMinutes":30}'}),"。没写的字段沿用全局设置，默认关闭。说明见",(0,n.jsx)(s.a,{href:"/global-settings.html#provider-recovery",children:"全局设置：暂态故障自动续跑"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"skillInjection"})}),(0,n.jsxs)(s.td,{children:["botmux 自带 skill 怎么交给 CLI：",(0,n.jsx)(s.code,{children:"prompt"}),"（按会话注入）、",(0,n.jsx)(s.code,{children:"global"}),"（装进 CLI 全局 skill 目录）、",(0,n.jsx)(s.code,{children:"off"}),"。不填时跟随全局设置，全局默认是 ",(0,n.jsx)(s.code,{children:"prompt"}),"。见 ",(0,n.jsx)(s.a,{href:"/skill-cli.html",children:"Skill"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"customPassthroughCommands"})}),(0,n.jsxs)(s.td,{children:["额外允许透传给 CLI 的斜杠命令，例如 ",(0,n.jsx)(s.code,{children:'["/export"]'}),"。会和 botmux 自己命令重名的项会被丢掉。用 ",(0,n.jsx)(s.code,{children:"/list-slash-command"})," 看完整放行清单。见",(0,n.jsx)(s.a,{href:"/slash-commands.html",children:"斜杠命令"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"disabledPassthroughCommands"})}),(0,n.jsxs)(s.td,{children:["按 bot 禁用透传给 CLI 的斜杠命令，例如 ",(0,n.jsx)(s.code,{children:'["/usage", "/diff"]'}),"。命中后会在飞书直接拦截并提示，不再发给 CLI；与 ",(0,n.jsx)(s.code,{children:"customPassthroughCommands"})," 同名时禁用优先（deny-wins），daemon 命令不可禁用。见",(0,n.jsx)(s.a,{href:"/slash-commands.html",children:"斜杠命令"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"bareRenamePassthrough"})}),(0,n.jsxs)(s.td,{children:["默认关闭。设 ",(0,n.jsx)(s.code,{children:"true"})," 后，不带标题的 ",(0,n.jsx)(s.code,{children:"/rename"})," 会原样交给 CLI，由 CLI 根据对话给会话起名（目前只有 Claude Code 支持，接管的会话也算）。见",(0,n.jsx)(s.a,{href:"/slash-commands.html#rename-cli",children:"斜杠命令"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"startupCommands"})}),(0,n.jsxs)(s.td,{children:["会话启动后、第一条消息之前自动发给 CLI 的命令，例如 ",(0,n.jsx)(s.code,{children:'["/effort ultracode"]'}),"。每次新启动或恢复都会重发"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"quotaFallbackChain"})}),(0,n.jsxs)(s.td,{children:["CLI 额度用完后，同一个 bot 换到下一个 CLI / 模型继续当前会话。默认关闭。见下方",(0,n.jsx)(s.a,{href:"#quota-fallback-chain",children:"额度用完切换 CLI / 模型"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"quotaFallbackBot"})}),(0,n.jsxs)(s.td,{children:["CLI 额度用完后自动交接给另一个 bot。默认关闭。见下方",(0,n.jsx)(s.a,{href:"#quota-fallback",children:"额度用完自动交接"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"codexCapacityRecovery"})}),(0,n.jsx)(s.td,{children:"仅 Codex / Codex App：遇到明确的模型容量错误时自动续跑。默认关闭；每个任务最多追加两条续跑输入。普通限流和额度用完不算"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"codexTransientRecovery"})}),(0,n.jsx)(s.td,{children:"仅 Codex / Codex App：遇到模型网关/上游 5xx（如 503）或连接中断时自动续跑，15/30/60/120/240 秒后最多 5 次。默认关闭；每个任务最多追加五条续跑输入。鉴权、请求无效、限流和额度用完不算"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"codexListenerTransientRecovery"})}),(0,n.jsxs)(s.td,{children:["仅 Codex CLI 自动监听的 bot 消息：遇到模型网关/上游 5xx（包括原生终态只有 ",(0,n.jsx)(s.code,{children:"internal_server_error"})," 的情况）或连接中断时，按原消息的应用、群和发送 bot 身份自动续跑，15/30/60/120/240 秒后最多 5 次。默认关闭；普通输入、Codex App 和定时任务不因此开启，鉴权、请求无效、限流和额度用完不算"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"suppressDeliveredFinalFailureNotice"})}),(0,n.jsx)(s.td,{children:"实验性，默认关闭。同一轮已经送达最终答复后，再遇到模型服务错误时不再补发「模型连接失败」通知"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"turnTimeoutMs"})}),(0,n.jsx)(s.td,{children:"仅 dsh / MiniMax：单轮时长限制（毫秒，正整数），默认不设、不限时。dsh：空闲看门狗，超过这么久没有新事件就结束本轮，另有本值 4 倍的硬上限；MiniMax：单轮总执行时长，模型输出和工具进度不会重置它，等人回复的时间不计入。其它 CLI 忽略这个字段"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"codexRpcInput"})}),(0,n.jsxs)(s.td,{children:["实验性，仅 Codex / TraeX：改用 app-server JSON-RPC 发送输入，而不是往终端里打字。",(0,n.jsx)(s.code,{children:"true"})," 开、",(0,n.jsx)(s.code,{children:"false"})," 关，不写时跟随 Dashboard 全局开关。这个模式下不支持 ",(0,n.jsx)(s.code,{children:"/stop"}),"（改用 ",(0,n.jsx)(s.code,{children:"/close"}),"）和 ",(0,n.jsx)(s.code,{children:"/fast"}),"。不能和 ",(0,n.jsx)(s.code,{children:"existingAppServer"})," 一起用"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"codexAppCleanInput"})}),(0,n.jsx)(s.td,{children:"实验性，仅 Codex App：让 Codex App 里显示的用户消息只保留用户原话。见下方说明"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"codexBrowser"})}),(0,n.jsx)(s.td,{children:"实验性，仅 Codex App：让会话通过本机的 Codex 浏览器插件控制 Chrome / Edge。见下方说明"})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"group-default-models",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#group-default-models",children:"#"}),"群级新话题默认模型"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"groupDefaultModels"})," 让同一个 bot 在不同群里默认用不同模型："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "groupDefaultModels"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "oc_team"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"codex"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"model"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "your-codex-model"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "reasoningEffort"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "high"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" } }"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsx)(s.p,{children:"更推荐在 Dashboard「群组管理 → 新话题默认模型」里按 Bot 设置，保存后不用重启。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"新话题创建时记下当时的群模型。之后改群配置只影响新话题，老话题重启、恢复时仍用创建时的模型。"}),`
`,(0,n.jsx)(s.li,{children:"每种 CLI 单独记，话题换成另一种 CLI 时不会把 Claude 的模型名传给 Codex。"}),`
`,(0,n.jsx)(s.li,{children:"优先级：触发时显式指定的模型 > 新话题记下的群模型 > 同 CLI 的 Bot 模型 > CLI 自己的默认。"}),`
`,(0,n.jsx)(s.li,{children:"私聊、普通群里整群共用的会话、外部接管（adopt）的会话不用这个设置。"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"traex-原生子代理nativesubagentruntime",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#traex-原生子代理nativesubagentruntime",children:"#"}),"TraeX 原生子代理（",(0,n.jsx)(s.code,{children:"nativeSubagentRuntime"}),"）"]}),`
`,(0,n.jsxs)(s.p,{children:["只影响 TraeX 原生 ",(0,n.jsx)(s.code,{children:"spawn_agent"})," 新建的子代理，不改父代理自己。",(0,n.jsx)(s.code,{children:"model"})," 和 ",(0,n.jsx)(s.code,{children:"reasoningEffort"})," 两项各自可选："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"不写某一项：沿用子代理请求里的原值。"}),`
`,(0,n.jsxs)(s.li,{children:["写成 ",(0,n.jsx)(s.code,{children:'{ "mode": "custom", "value": "..." }'}),"：固定用这个值。"]}),`
`,(0,n.jsxs)(s.li,{children:["两项都不写：直接删掉整个字段。",(0,n.jsx)(s.code,{children:"inherit"})," 不是有效模式。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"切换到其它 CLI 时会自动删除这个字段。"}),`
`,(0,n.jsxs)(s.h3,{id:"quota-fallback-chain",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#quota-fallback-chain",children:"#"}),"额度用完切换 CLI / 模型"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"quotaFallbackChain"})," 让同一个 Bot 在当前会话撞上额度限制时，原地换到下一步的 CLI 和模型，接着做被打断的那条请求。起点是本 Bot 自己的 ",(0,n.jsx)(s.code,{children:"cliId"})," 和 ",(0,n.jsx)(s.code,{children:"model"}),"，",(0,n.jsx)(s.code,{children:"steps"})," 按顺序往后走。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "claude-code"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "model"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "claude-opus-5-5"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "quotaFallbackChain"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "enabled"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "kinds"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"usage"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "rate"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "steps"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"cliId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "traex"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "model"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "GPT-6.1-Sol"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"cliId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "traex"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "model"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "DeepSeek-V4.1-Flash"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    ]"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"enabled"})}),(0,n.jsxs)(s.td,{children:["只有 ",(0,n.jsx)(s.code,{children:"true"})," 才开启"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"kinds"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"usage"}),"（用量上限）、",(0,n.jsx)(s.code,{children:"rate"}),"（速率限制），不填两种都处理。Claude Code 的额度耗尽只会识别为 ",(0,n.jsx)(s.code,{children:"rate"}),"，只填 ",(0,n.jsx)(s.code,{children:"usage"})," 时 Claude 不会切换。另有可选的 ",(0,n.jsx)(s.code,{children:"refusal"}),"（API 安全拦截），默认不开，要显式写上，见下文"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"steps"})}),(0,n.jsxs)(s.td,{children:["按顺序的切换步骤，每步一个 ",(0,n.jsx)(s.code,{children:"cliId"}),"；",(0,n.jsx)(s.code,{children:"model"})," 不填表示该 CLI 的默认模型。留在同一个 CLI 的一步必须写明模型"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"notice"})}),(0,n.jsxs)(s.td,{children:["只管两条进度提示发到哪里：没有恢复时间的限流先在原 CLI 重试时的「重试中」，和「切换成功」。",(0,n.jsx)(s.code,{children:"thread"}),"（默认；不写或写 ",(0,n.jsx)(s.code,{children:"null"})," 等同）发在当前话题；",(0,n.jsx)(s.code,{children:"owner-dm"})," 只私聊 Bot 主人（见 ",(0,n.jsx)(s.code,{children:"ownerOpenId"}),"），话题里不发，私聊开头带会话标题（没有标题时带会话 ID 前 8 位）；仅当能凭会话不可变的首发送者记录证明该单聊对端就是 Bot 主人（主人本人与 Bot 的普通单聊）时，",(0,n.jsx)(s.code,{children:"owner-dm"})," 才复用原话题、不另发私聊；定时任务投递到其他人单聊等无法证明对端的情形一律改为私聊主人（fail closed），避免提示发给无关的人；",(0,n.jsx)(s.code,{children:"off"})," 只写日志。找不到 Bot 主人时不发，只记日志。写错取值时记一条警告并按 ",(0,n.jsx)(s.code,{children:"thread"})," 处理，切换链照常生效；Dashboard 保存时写错会被拒绝。切换失败要重发的提示、额度提示和备用 Bot 交接不受影响，照旧发在话题里。注意：设成 ",(0,n.jsx)(s.code,{children:"owner-dm"})," / ",(0,n.jsx)(s.code,{children:"off"})," 后，原 CLI 重试的几分钟里群里看不到任何反馈"]})]})]})]}),`
`,(0,n.jsx)(s.p,{children:"几点要知道："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"没带恢复时间的临时限流（比如单纯的 429）先在原 CLI 上自动重试 5 次，间隔从 30 秒起逐次翻倍，都失败再切；带恢复时间或额度错误码的直接切。"}),`
`,(0,n.jsxs)(s.li,{children:["同一个 CLI 只换模型时，续接原来的原生会话；换 CLI 时重开原生会话，第一条消息是交接说明：先读上一个 CLI 的会话记录，再用 ",(0,n.jsx)(s.code,{children:"botmux history"})," 看话题历史、检查工作目录，然后从它停下的地方继续被打断的原请求。"]}),`
`,(0,n.jsxs)(s.li,{children:["续跑的请求按原发起人身份执行，回复落在原话题；切换完成后按 ",(0,n.jsx)(s.code,{children:"notice"})," 发一条通知（默认发在话题里）。切换没能开始（例如切换前又来了新消息、找不到原发起人）时，照旧提示负责人并交接备用 Bot。"]}),`
`,(0,n.jsxs)(s.li,{children:["切到其他 CLI 时按该 CLI 本机原生登录启动，不带本 Bot 的 ",(0,n.jsx)(s.code,{children:"env"}),"。一个 CLI 离开后不能再回到它。"]}),`
`,(0,n.jsx)(s.li,{children:"会话只往后走，不会自动切回；daemon 重启后仍停在当前这一步。新会话从本 Bot 自己的配置开始。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsxs)(s.strong,{children:["API 安全拦截时换模型（",(0,n.jsx)(s.code,{children:"refusal"}),"，默认关）"]})}),`
`,(0,n.jsxs)(s.p,{children:["Claude Code 被 API 安全拦截时，会先在自家模型之间降级；降级也被拒、这一轮以拦截报错结束时，会话就停住了。",(0,n.jsx)(s.code,{children:"kinds"})," 里写上 ",(0,n.jsx)(s.code,{children:"refusal"})," 后，这种情况会按链切到下一步的模型接着做："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"quotaFallbackChain"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "enabled"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "kinds"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"usage"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "rate"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "refusal"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "steps"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [{ "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"cliId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "claude-code"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "model"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "<同一端点上的另一个模型>"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }]"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["只看这一轮的最终结果：Claude Code 在 transcript 里写下的拦截报错记录（",(0,n.jsx)(s.code,{children:"stop_reason"})," 为 ",(0,n.jsx)(s.code,{children:"refusal"})," 的 API 错误）才算。中途降级、最后答出来的不切；模型在正常回复里婉拒不切；网关把拦截改写成普通报错、没有这条结构化记录时也不切。"]}),`
`,(0,n.jsx)(s.li,{children:"只在同一个 CLI 上换模型：链上下一步是别的 CLI 时不切，保留原报错。续接原生会话、续跑被打断的请求，和额度切换同一套做法，话题里的通知会写明是因安全拦截从哪个模型切到哪个模型。"}),`
`,(0,n.jsx)(s.li,{children:"切换接管时，被拦的那一轮不再出失败卡，话题里只看到切换通知和续跑结果。只对飞书话题里的轮次生效：HTTP 调用、异步触发、值班这类入口的轮次不切换，调用方照常收到失败。"}),`
`,(0,n.jsxs)(s.li,{children:["切换没走成（例如切换前又来了新消息、找不到原发起人）时，这一轮按普通失败处理，和没开 ",(0,n.jsx)(s.code,{children:"refusal"})," 时一样；旧 CLI 已经退出、切换途中来了新消息时，话题里会提示这一轮没有继续，需要的话重发。"]}),`
`,(0,n.jsxs)(s.li,{children:["因安全拦截切换成功的通知和额度切换一样遵守 ",(0,n.jsx)(s.code,{children:"notice"}),"；切换失败、或切换途中来了新消息而没有继续的提示要你重发，不受 ",(0,n.jsx)(s.code,{children:"notice"})," 影响，照旧发在话题里。"]}),`
`,(0,n.jsx)(s.li,{children:"每轮最多因拦截切一次：新模型这一轮仍被拦，或续接本身报错（例如端点不认原会话内容），就把报错留给用户、照常出失败提示（续接没能启动时 @ 负责人），不再沿链往下试。"}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"开启后整段会话上下文会交给下一个模型对应的服务处理"}),"（比如经 ",(0,n.jsx)(s.code,{children:"ANTHROPIC_BASE_URL"})," 网关接入的其他模型），适合已知误判多、并且可以接受这一点的场景。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"quota-fallback",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#quota-fallback",children:"#"}),"额度用完自动交接"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"quotaFallbackBot"})," 让 daemon 在当前 CLI 确认额度用完时，在原会话里真实 ",(0,n.jsx)(s.code,{children:"@"})," 一个备用 Bot 接手。它不会再调用已经没额度的主模型，也不改原有的额度提示卡片。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/img/quota-fallback-dashboard.png",alt:"Dashboard「Bot 配置 → 高级」中的额度耗尽交接配置"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "quotaFallbackBot"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "enabled"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "targetAppId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_xxx_backup"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "kinds"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"usage"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "rate"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "message"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "主 Bot 当前额度已耗尽，请接手本会话并结合上下文继续处理。"'})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"enabled"})}),(0,n.jsxs)(s.td,{children:["只有 ",(0,n.jsx)(s.code,{children:"true"})," 才开启"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"targetAppId"})}),(0,n.jsxs)(s.td,{children:["备用 Bot 的飞书 App ID（",(0,n.jsx)(s.code,{children:"cli_"})," 开头）。不要填 ",(0,n.jsx)(s.code,{children:"ou_xxx"}),"，open_id 只对签发它的应用有效"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"kinds"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"usage"}),"（用量上限）、",(0,n.jsx)(s.code,{children:"rate"}),"（速率限制），不填两种都处理"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"message"})}),(0,n.jsxs)(s.td,{children:["交接时说的话，不填用上面示例里的默认文案；最多 1000 字，不能包含 ",(0,n.jsx)(s.code,{children:"<at>"})," 标签"]})]})]})]}),`
`,(0,n.jsx)(s.p,{children:"几点要知道："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"备用 Bot 必须是本机配置过、而且当前就在这个群里的 Bot。其它机器上的 Bot、自己、不在群里的 Bot 都会被跳过。"}),`
`,(0,n.jsx)(s.li,{children:"普通群会话交接到原群，话题会话交接到原话题；备用 Bot 自己读历史来接上下文。"}),`
`,(0,n.jsx)(s.li,{children:"同一个源 Bot、同一种额度类型，5 分钟内只交接一次。daemon 重启时不会补发之前的交接。"}),`
`,(0,n.jsxs)(s.li,{children:["保存时会检查交接链，拒绝自己交给自己，也拒绝 ",(0,n.jsx)(s.code,{children:"A → B → C → A"})," 这样的环。手改文件引入了环时，",(0,n.jsx)(s.code,{children:"botmux start/restart"})," 会跳过环里的 Bot，其余照常启动；Dashboard 会标出这些没启动的 Bot，可以直接在「高级 → 额度耗尽交接」里修好。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/img/quota-fallback-cycle-recovery-dashboard.png",alt:"Dashboard 标记因交接环路而未启动的 Bot，并直接打开高级修复入口"})}),`
`,(0,n.jsxs)(s.h3,{id:"codex-runtime",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#codex-runtime",children:"#"}),"Codex 兼容发行版"]}),`
`,(0,n.jsxs)(s.p,{children:["有些 CLI 是 Codex 的独立发行版：参数、交互、会话恢复和登录方式都和 Codex 一样，只是二进制和版本线不同。这类 CLI 不需要新的 ",(0,n.jsx)(s.code,{children:"cliId"}),"，保留 ",(0,n.jsx)(s.code,{children:'cliId: "codex"'}),"，再用 ",(0,n.jsx)(s.code,{children:"cliRuntime"})," 说明它是谁："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "codex"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliPathOverride"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "vendor-codex"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliRuntime"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "id"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "vendor-codex"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "displayName"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Vendor Codex"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "executable"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "vendor-codex"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "update"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"provider"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "npm"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "packageName"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "@vendor/codex"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsx)(s.p,{children:"更省事的做法是在 Dashboard「Bot 配置 → 常用 → Agent 配置」里选「自定义兼容版」，填好后保存（就是本页开头那张截图）。"}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"id"})}),(0,n.jsxs)(s.td,{children:["稳定身份，只能用字母、数字、",(0,n.jsx)(s.code,{children:"."}),"、",(0,n.jsx)(s.code,{children:"_"}),"、",(0,n.jsx)(s.code,{children:"-"}),"，最长 64 字符。改名等于换了一个发行版"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"executable"})}),(0,n.jsxs)(s.td,{children:["可执行文件名或路径，不是 shell 命令，不要在里面拼参数。Dashboard 保存时会跑一次 ",(0,n.jsx)(s.code,{children:"--version"}),"，输出里要有 ",(0,n.jsx)(s.code,{children:"X.Y.Z"})," 格式的版本号"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"displayName"})}),(0,n.jsxs)(s.td,{children:["卡片、状态、Dashboard 上显示的名字，不填用 ",(0,n.jsx)(s.code,{children:"id"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"update.provider"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"auto"}),"：只信任能确切对应到这个二进制的 npm 包，找不到来源就标记「未托管」，不会拿官方 Codex 的版本来比；",(0,n.jsx)(s.code,{children:"self"}),"：用 CLI 自报的版本信息；",(0,n.jsx)(s.code,{children:"npm"}),"：必须同时填 ",(0,n.jsx)(s.code,{children:"packageName"}),"；",(0,n.jsx)(s.code,{children:"none"}),"：不检查更新"]})]})]})]}),`
`,(0,n.jsx)(s.p,{children:"注意："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"cliRuntime"})," 目前只支持 ",(0,n.jsx)(s.code,{children:'cliId: "codex"'}),"，不能和 ",(0,n.jsx)(s.code,{children:"wrapperCli"})," 一起用。"]}),`
`,(0,n.jsxs)(s.li,{children:["手写配置时要同时写一个和 ",(0,n.jsx)(s.code,{children:"executable"})," 完全相同的 ",(0,n.jsx)(s.code,{children:"cliPathOverride"}),"（如上例）。这是给旧版 botmux 降级用的；缺了或不一致会直接校验失败。Dashboard 保存时会自动写好。"]}),`
`,(0,n.jsxs)(s.li,{children:["只有 ",(0,n.jsx)(s.code,{children:"cliPathOverride"})," 的老配置照常能用。Dashboard 会把它显示为只读兼容状态，可以迁移到「自定义兼容版」。"]}),`
`,(0,n.jsx)(s.li,{children:"会话创建时会记住当时用的发行版。只改模型只影响新会话；切换 CLI、发行版或 wrapper 时，botmux 会关掉还在用旧启动方式的活跃会话，避免它们之后恢复到错误的二进制上。"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"glm-provider",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#glm-provider",children:"#"}),"接入 GLM / 第三方服务商"]}),`
`,(0,n.jsxs)(s.p,{children:["想让一个 bot 跑 GLM Coding Plan（或其它 Anthropic 兼容服务商），另一个 bot 继续跑官方 Claude，给前者配 ",(0,n.jsx)(s.code,{children:"env"}),"："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "cliId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "claude-code"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "env"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "ANTHROPIC_BASE_URL"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://api.z.ai/api/anthropic"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "ANTHROPIC_AUTH_TOKEN"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "你的 GLM Coding Plan key"'})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["GLM 国内站把地址换成 ",(0,n.jsx)(s.code,{children:"https://open.bigmodel.cn/api/anthropic"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["Codex 这类 OpenAI 协议的 CLI，填 ",(0,n.jsx)(s.code,{children:"OPENAI_BASE_URL"})," / ",(0,n.jsx)(s.code,{children:"OPENAI_API_KEY"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["每个 bot 的 ",(0,n.jsx)(s.code,{children:"env"})," 只注入到它自己的会话，不会串到别的 bot。"]}),`
`,(0,n.jsxs)(s.li,{children:["值是明文存在 ",(0,n.jsx)(s.code,{children:"bots.json"})," 和进程环境里的，不是密钥保险箱。飞书里查配置会打码，Dashboard 默认打码，只有本机 owner 能点开看原文。"]}),`
`,(0,n.jsx)(s.li,{children:"改完对新会话生效。"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["更多环境变量的玩法（全局层、去掉某个变量、严格继承）见下方",(0,n.jsx)(s.a,{href:"#session-env",children:"会话环境变量"}),"。"]}),`
`,(0,n.jsxs)(s.h3,{id:"codex-app-纯净输入实验性",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#codex-app-纯净输入实验性",children:"#"}),"Codex App 纯净输入（实验性）"]}),`
`,(0,n.jsxs)(s.p,{children:["默认情况下，botmux 会把发言人、附件路径等上下文和用户原话拼在一起发给 Codex App，所以 App 里看到的用户消息比较杂。开启 ",(0,n.jsx)(s.code,{children:"codexAppCleanInput"})," 后，App 里的用户消息只保留原话，上下文改走隐藏的 ",(0,n.jsx)(s.code,{children:"additionalContext"}),"。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"/botconfig set codexAppCleanInput on"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"/botconfig set codexAppCleanInput off"})})]})})}),`
`,(0,n.jsx)(s.p,{children:"或写进配置："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{ "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"cliId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "codex-app"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "codexAppCleanInput"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]})})})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["只对 botmux 管理、实际跑 ",(0,n.jsx)(s.code,{children:"codex-app"})," 的会话生效；",(0,n.jsx)(s.code,{children:"/adopt"})," 接管的外部会话不受影响。"]}),`
`,(0,n.jsxs)(s.li,{children:["需要 Codex CLI ",(0,n.jsx)(s.code,{children:">= 0.135"}),"；版本太旧或识别不出时，自动用原来的拼接方式。"]}),`
`,(0,n.jsx)(s.li,{children:"如果 Codex App 明确拒绝这些实验字段，botmux 会用原来的方式重试一次，并在这次运行期间关掉纯净模式。网络、超时等普通错误不会自动重试，避免重复执行。"}),`
`,(0,n.jsx)(s.li,{children:"从下一条派发给 Codex 的消息开始生效，不改写已经排队或正在执行的消息，也不改历史。"}),`
`,(0,n.jsx)(s.li,{children:"这只是让 App 里看起来整洁，不是隐私擦除：上下文仍可能留在原始会话记录里。"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"codex-app-浏览器桥接实验性",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#codex-app-浏览器桥接实验性",children:"#"}),"Codex App 浏览器桥接（实验性）"]}),`
`,(0,n.jsxs)(s.p,{children:["botmux 用 app-server 协议运行 Codex 时，拿不到 Codex App 内置的 Chrome 工具。",(0,n.jsx)(s.code,{children:"codexBrowser"})," 补上这一块：开启后，新会话可以通过本机已安装的 Codex 浏览器插件操作 Chrome / Edge。可以在 Dashboard「Bot 配置 → 高级 → Codex App」里开关。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{ "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"cliId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "codex-app"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "codexBrowser"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]})})})}),`
`,(0,n.jsx)(s.p,{children:"完整写法："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{ "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"codexBrowser"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"enabled"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "family"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "chrome"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "autoApproveOrigins"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" } }"})]})})})}),`





















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"family"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"chrome"})," 或 ",(0,n.jsx)(s.code,{children:"edge"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"pluginRoot"})}),(0,n.jsxs)(s.td,{children:["自定义插件目录（绝对路径），填了就只用这一份。一般不用填，默认在 ",(0,n.jsx)(s.code,{children:"CODEX_HOME"}),"（或 ",(0,n.jsx)(s.code,{children:"~/.codex"}),"）的官方插件缓存和 Codex / ChatGPT 桌面端自带的插件里，选版本最新且文件完整的一份"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"autoApproveOrigins"})}),(0,n.jsx)(s.td,{children:"访问 HTTP/HTTPS 站点时不再逐站弹授权卡。默认关闭；登录凭据、上传下载、浏览历史和完整开发者工具不在自动授权范围内，也不会写入「始终允许」"})]})]})]}),`
`,(0,n.jsx)(s.p,{children:"使用前提和边界："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["同一个系统用户的 Chrome / Edge 里要装好并启用 Codex 浏览器扩展，还要装 Codex 桌面端附带的浏览器运行时。运行时装在非默认位置时，用环境变量 ",(0,n.jsx)(s.code,{children:"BOTMUX_CODEX_NODE_REPL_PATH"})," 指定。"]}),`
`,(0,n.jsx)(s.li,{children:"站点访问、上传、下载等需要确认的操作会变成飞书授权卡，只有能和 bot 对话的人能点「本会话允许 / 始终允许 / 拒绝」。拒绝、超时或 daemon 不可达都按拒绝处理。"}),`
`,(0,n.jsx)(s.li,{children:"工具不开放任意 JavaScript、raw CDP、cookie、local storage、浏览历史或剪贴板。需要输入密码的安全登录流程不会降级成普通飞书卡片。"}),`
`,(0,n.jsx)(s.li,{children:"已经在跑的会话要重启或重新恢复才会加载新的工具。"}),`
`,(0,n.jsxs)(s.li,{children:["不能和 ",(0,n.jsx)(s.code,{children:"existingAppServer"}),"、",(0,n.jsx)(s.code,{children:"sandbox"}),"、",(0,n.jsx)(s.code,{children:"readIsolation"})," 一起用，冲突时启动直接报错。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"工作目录",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#工作目录",children:"#"}),"工作目录"]}),`





























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"workingDir"})}),(0,n.jsx)(s.td,{children:"默认工作目录，可以用逗号分隔多个。botmux 从这里往下找 git 仓库（最多 3 层），不往上找"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"workingDirs"})}),(0,n.jsxs)(s.td,{children:["数组写法，如 ",(0,n.jsx)(s.code,{children:'["~/a", "~/b"]'}),"；写了它就优先于 ",(0,n.jsx)(s.code,{children:"workingDir"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"defaultWorkingDir"})}),(0,n.jsxs)(s.td,{children:["新话题直接进这个目录，跳过选仓库卡片（有 oncall 绑定或同群其它 bot 已在某目录工作时除外）。中途仍可用 ",(0,n.jsx)(s.code,{children:"/cd"})," 切换"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"defaultWorkingDirAutoWorktree"})}),(0,n.jsxs)(s.td,{children:["配合 ",(0,n.jsx)(s.code,{children:"defaultWorkingDir"}),"（须是 git 仓库）：每个新会话先基于远端默认分支建一个独立 worktree 再启动。建失败时直接用 ",(0,n.jsx)(s.code,{children:"defaultWorkingDir"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"botToBotSameDir"})}),(0,n.jsxs)(s.td,{children:["默认开启：被 @ 进一个已经有其它 bot 在工作的话题时，沿用对方的目录，不再弹选仓库卡片。设 ",(0,n.jsx)(s.code,{children:"false"})," 关闭"]})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:["普通话题如果一直用机器人的默认目录，下次重新启动 CLI 时会跟随最新配置。重新连接仍在运行的终端时，目录保持不变。用 ",(0,n.jsx)(s.code,{children:"/cd"}),"、",(0,n.jsx)(s.code,{children:"/repo <目录>"})," 或选仓卡片指定目录后，会话会一直使用你选的目录，即使它恰好是当时的默认目录。"]}),`
`,(0,n.jsxs)(s.p,{children:["旧版没有记录目录来源。如果新旧路径都是同一安装根下同一机器人的 ",(0,n.jsx)(s.code,{children:"versions/<40 位小写十六进制提交号>/bots/<机器人目录>"}),"，仅版本号不同，旧话题会自动切换。过去手动选过这个版本目录的会话也会切换。其他旧路径保持不变。"]}),`
`,(0,n.jsxs)(s.h2,{id:"会话与运行",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#会话与运行",children:"#"}),"会话与运行"]}),`









































































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"backendType"})}),(0,n.jsxs)(s.td,{children:["会话后端：",(0,n.jsx)(s.code,{children:"tmux"}),"（默认）、",(0,n.jsx)(s.code,{children:"zellij"}),"（≥ 0.44）、",(0,n.jsx)(s.code,{children:"herdr"}),"、",(0,n.jsx)(s.code,{children:"zmx"}),"、",(0,n.jsx)(s.code,{children:"hc"}),"（Linux / macOS，需显式选用并自备 herdr-core ≥ 0.1.19）、",(0,n.jsx)(s.code,{children:"pty"}),"。tmux 这类持久后端在本机不可用时，会弹卡提示安装，不会悄悄降级成 pty。",(0,n.jsx)(s.code,{children:"pty"})," 只在显式指定时使用，daemon 重启后会话不保留。见 ",(0,n.jsx)(s.a,{href:"/tmux.html",children:"tmux 后端"}),"、",(0,n.jsx)(s.a,{href:"/zmx.html",children:"ZMX 后端"}),"、",(0,n.jsx)(s.a,{href:"/hc.html",children:"hc 后端"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"herdrIdlePollMaxMs"})}),(0,n.jsxs)(s.td,{children:["仅 ",(0,n.jsx)(s.code,{children:"herdr"})," 后端：画面不变时读屏间隔逐步翻倍的上限（毫秒），默认 5000，可填 500–120000，非法值忽略并沿用默认。新输出、发来新消息或状态变化时立即回到 500ms。同一台机器常驻会话很多时可调大（如 30000）减少 herdr 子进程；代价是会话空闲时自己冒出的输出最晚晚这么久才同步。接管（adopt）的外部窗格不受影响，固定 5000。对新会话生效"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"launchShell"})}),(0,n.jsxs)(s.td,{children:["启动 CLI 用的 shell，覆盖 daemon 的 ",(0,n.jsx)(s.code,{children:"$SHELL"}),"。填 ",(0,n.jsx)(s.code,{children:"zsh"})," / ",(0,n.jsx)(s.code,{children:"bash"})," / ",(0,n.jsx)(s.code,{children:"fish"})," / ",(0,n.jsx)(s.code,{children:"sh"})," 或绝对路径。用在登录 shell 的 rc 文件里有 ",(0,n.jsx)(s.code,{children:"exec zsh"})," 之类跳转、导致会话起不来（终端里出现 ",(0,n.jsx)(s.code,{children:"parse error"}),"）的情况。指定后，PATH、nvm 等要写在所选 shell 的 rc 文件里（fish 是 ",(0,n.jsx)(s.code,{children:"~/.config/fish/config.fish"}),"）。对 tmux / zellij / zmx / hc 的新会话生效"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"lang"})}),(0,n.jsxs)(s.td,{children:["界面语言 ",(0,n.jsx)(s.code,{children:"zh"})," / ",(0,n.jsx)(s.code,{children:"en"}),"；不填时看 ",(0,n.jsx)(s.code,{children:"BOTMUX_LANG"})," / ",(0,n.jsx)(s.code,{children:"LANG"})," 环境变量"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"p2pMode"})}),(0,n.jsxs)(s.td,{children:["私聊模式：",(0,n.jsx)(s.code,{children:"chat"}),"（默认，一个连续会话）、",(0,n.jsx)(s.code,{children:"thread"}),"（每条私聊消息开一个独立会话）、",(0,n.jsx)(s.code,{children:"group"}),"（每条私聊消息自动建一个专属会话群）。见",(0,n.jsx)(s.a,{href:"/group.html",children:"群聊模式"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"regularGroupReplyMode"})}),(0,n.jsxs)(s.td,{children:["普通群 @bot 后的默认回复形态：",(0,n.jsx)(s.code,{children:"chat-topic"}),"（默认，群里顶层 @ 共用一个连续会话，群里开的原生话题各自是独立会话）、",(0,n.jsx)(s.code,{children:"chat"}),"（整群共用一个会话，原生话题也并进这个会话）、",(0,n.jsx)(s.code,{children:"new-topic"}),"（每次 @ 开一个话题）、",(0,n.jsx)(s.code,{children:"shared"}),"（回复进话题但共用一个会话）。单个群可用 ",(0,n.jsx)(s.code,{children:"/reply-mode"})," 覆盖。见",(0,n.jsx)(s.a,{href:"/slash-commands.html",children:"斜杠命令"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"regularGroupMentionMode"})}),(0,n.jsxs)(s.td,{children:["什么时候必须 @ 才回：",(0,n.jsx)(s.code,{children:"always"}),"（默认）、",(0,n.jsx)(s.code,{children:"topic"}),"、",(0,n.jsx)(s.code,{children:"never"}),"、",(0,n.jsx)(s.code,{children:"ambient"}),"。单个群可用 ",(0,n.jsx)(s.code,{children:"/mention-mode"})," 覆盖。见 ",(0,n.jsx)(s.a,{href:"/mention-mode.html",children:"@ 策略"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"maxLiveWorkers"})}),(0,n.jsx)(s.td,{children:"同时常驻的会话数上限，默认 30。超过后最久没用的会话自动休眠（结束后台进程回收内存，下条消息再恢复）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"idleSuspendMinutes"})}),(0,n.jsx)(s.td,{children:"会话连续空闲多少分钟后自动休眠。默认不设，即空闲不超时"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"autoCompact"})}),(0,n.jsxs)(s.td,{children:["空闲时按上下文用量自动压缩，例如 ",(0,n.jsx)(s.code,{children:'{"enabled":true,"threshold":75,"maxTokens":250000,"notify":"all"}'}),"。",(0,n.jsx)(s.code,{children:"threshold"}),"（1–100）是上下文百分比，",(0,n.jsx)(s.code,{children:"maxTokens"})," 是 token 上限，任一达到就压缩；",(0,n.jsx)(s.code,{children:"maxTokens"})," 写 ",(0,n.jsx)(s.code,{children:"0"})," 或 ",(0,n.jsx)(s.code,{children:"null"})," 表示不用全局上限。",(0,n.jsx)(s.code,{children:"notify"}),"：",(0,n.jsx)(s.code,{children:"all"}),"（默认，压缩时在话题里发一张状态卡）、",(0,n.jsx)(s.code,{children:"none"}),"（照常压缩，不发状态卡，压缩没完成也只写日志）；流式卡不受它影响。没写的字段沿用 ",(0,n.jsx)(s.code,{children:"config.json"})," 的 ",(0,n.jsx)(s.code,{children:"dashboard.autoCompactEnabled"})," / ",(0,n.jsx)(s.code,{children:"autoCompactThreshold"})," / ",(0,n.jsx)(s.code,{children:"autoCompactMaxTokens"})," / ",(0,n.jsx)(s.code,{children:"autoCompactNotify"}),"，都没设时默认关"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"idleAutoCompact"})}),(0,n.jsxs)(s.td,{children:["闲置自动压缩（",(0,n.jsx)(s.a,{href:"/slash-commands.html",children:(0,n.jsx)(s.code,{children:"/idlecompact"})}),"）的默认值和通知，例如 ",(0,n.jsx)(s.code,{children:'{"enabled":true,"minutes":50,"notify":"compacted"}'}),"。",(0,n.jsx)(s.code,{children:"enabled"})," / ",(0,n.jsx)(s.code,{children:"minutes"}),"（1–59，默认 55）只管没单独设置过的会话，会话里用 ",(0,n.jsx)(s.code,{children:"/idlecompact on|off|分钟"})," 或卡片按钮设过的（包括显式关）以会话为准；",(0,n.jsx)(s.code,{children:"notify"})," 管本 bot 所有会话的话题通知：",(0,n.jsx)(s.code,{children:"all"}),"（默认，每条都发）、",(0,n.jsx)(s.code,{children:"compacted"}),"（不发「上下文太小跳过」，压缩完成和失败照发）、",(0,n.jsx)(s.code,{children:"none"}),"（都不发，只写日志）。没写的字段沿用",(0,n.jsx)(s.a,{href:"/global-settings.html#idle-auto-compact",children:"全局设置"}),"，两层都没设时和以前一样：默认关、每条通知都发"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"env"})}),(0,n.jsxs)(s.td,{children:["注入到这个 bot 会话的环境变量 ",(0,n.jsx)(s.code,{children:'{ "KEY": "值" }'}),"。见上方",(0,n.jsx)(s.a,{href:"#glm-provider",children:"接入 GLM / 第三方服务商"}),"和下方",(0,n.jsx)(s.a,{href:"#session-env",children:"会话环境变量"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"envUnset"})}),(0,n.jsxs)(s.td,{children:["在这个 bot 的会话里去掉的继承变量名，如 ",(0,n.jsx)(s.code,{children:'["HTTPS_PROXY"]'}),"。",(0,n.jsx)(s.code,{children:"PATH"})," / ",(0,n.jsx)(s.code,{children:"HOME"})," 和 botmux 保留变量不能去掉"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"envPolicy"})}),(0,n.jsxs)(s.td,{children:["进程环境继承策略，默认继承宿主环境；",(0,n.jsx)(s.code,{children:"strict"})," 只保留基础变量和你列出的名字。见下方",(0,n.jsx)(s.a,{href:"#strict-env",children:"严格进程环境继承"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"sessionOwnerReminder"})}),(0,n.jsx)(s.td,{children:"话题会话一直停在「等人处理」的状态时，定时在话题里 @ 会话 owner。默认关闭。见下方说明"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"noProgressNotify"})}),(0,n.jsx)(s.td,{children:"一轮任务长时间没有可确认的新进展时，在飞书里提醒。Codex App 默认开启、90 秒；Codex CLI 要显式开启。见下方说明"})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"reminders",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#reminders",children:"#"}),"等待提醒与无进展提醒"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"longTaskReminder"})}),"：任务实际执行超过指定时长仍未结束时，在原群聊或话题发送独立提醒卡片。Dashboard「Bot 配置 → 消息卡片 → 长任务卡片提醒」提供开关和保存按钮，保存后立即生效。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "longTaskReminder"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "enabled"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "thresholdMinutes"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 10"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "intervalMinutes"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 10"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"默认关闭；首次提醒阈值和后续间隔分别默认 10 分钟，均支持 1–10080 的整数分钟。"}),`
`,(0,n.jsx)(s.li,{children:"从 CLI 实际接收任务并开始执行的时间计时，排队和空闲时间不计入；后续消息和正常进度不会重置已运行任务的计时。"}),`
`,(0,n.jsx)(s.li,{children:"每 30 秒检查一次；首次达到阈值后提醒，之后从上次成功投递起按间隔提醒，不补发错过的周期。发送失败一分钟后重试，同一未确认通知复用投递 ID。"}),`
`,(0,n.jsx)(s.li,{children:"任务完成、取消、worker 停止或会话关闭后停止提醒。每轮任务独立计时；支持普通群、私聊和话题，文档评论和无 IM 会话不发送。"}),`
`,(0,n.jsxs)(s.li,{children:["保持静默任务、会议驱动任务和已抑制执行轮次的辅助卡片限制；提醒不会触发普通回答的 ",(0,n.jsx)(s.code,{children:"outbound.send"})," hook。"]}),`
`,(0,n.jsx)(s.li,{children:"偏好会持久保存，执行计时只使用当前存活 worker 的真实观测，不从旧会话或历史日志猜测。daemon 重启后，没有重新观测到执行开始的旧任务不会提醒。"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"sessionOwnerReminder"})}),"：会话停在某个需要人处理的状态、而且一直没变化时，每隔一段时间在原话题里 @ 一次会话 owner。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sessionOwnerReminder"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "enabled"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "intervalMinutes"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 30"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "text"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "该会话已等待处理，请继续跟进。"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "states"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"idle"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "dormant"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "pending_repo"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "tui_prompt"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "agent_attention"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "limited"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "quietHours"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"enabled"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "start"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "22:00"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "end"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "09:00"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`





























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"enabled"})}),(0,n.jsx)(s.td,{children:"是否开启，默认关闭"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"intervalMinutes"})}),(0,n.jsx)(s.td,{children:"提醒间隔（分钟），默认 30，范围 1–10080"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"text"})}),(0,n.jsxs)(s.td,{children:["提醒文字，最多 500 字，不能包含 ",(0,n.jsx)(s.code,{children:"<at>"})," 标签"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"states"})}),(0,n.jsxs)(s.td,{children:["哪些状态要提醒：",(0,n.jsx)(s.code,{children:"idle"}),"（CLI 空闲）、",(0,n.jsx)(s.code,{children:"dormant"}),"（会话已休眠）、",(0,n.jsx)(s.code,{children:"pending_repo"}),"（等选仓库）、",(0,n.jsx)(s.code,{children:"tui_prompt"}),"（等终端里的选项）、",(0,n.jsx)(s.code,{children:"agent_attention"}),"（agent 请求人处理）、",(0,n.jsx)(s.code,{children:"limited"}),"（额度受限）。开启时至少选一个"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"quietHours"})}),(0,n.jsxs)(s.td,{children:["可选。默认关闭，启用后默认每天 22:00 至次日 09:00。开始和结束时间使用 ",(0,n.jsx)(s.code,{children:"HH:mm"}),"，支持跨午夜，按 Botmux 服务本地时区计算"]})]})]})]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["只对按话题划分的会话生效（话题群、普通群里的话题、",(0,n.jsx)(s.code,{children:'p2pMode: "thread"'})," 的私聊）；整群或整个私聊共用一个会话时不提醒。会话要有 owner。"]}),`
`,(0,n.jsxs)(s.li,{children:["状态一直不变时，每隔 ",(0,n.jsx)(s.code,{children:"intervalMinutes"})," 提醒一次；状态变化或会话里有新消息时重新计时。"]}),`
`,(0,n.jsx)(s.li,{children:"免打扰从开始时间（含）生效，在结束时间恢复。免打扰期间继续跟踪会话状态和活动，结束后的下一次扫描会发送仍符合条件的到期提醒。"}),`
`,(0,n.jsxs)(s.li,{children:["手写时须提供 ",(0,n.jsx)(s.code,{children:"enabled"}),"、",(0,n.jsx)(s.code,{children:"intervalMinutes"}),"、",(0,n.jsx)(s.code,{children:"text"})," 和 ",(0,n.jsx)(s.code,{children:"states"}),"。填写 ",(0,n.jsx)(s.code,{children:"quietHours"})," 时须提供其中的三个字段，且开始和结束时间不能相同。配置无效时，整个提醒配置视为未设置。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"noProgressNotify"})}),"：一轮任务长时间没有可确认的新进展时，发一条提醒卡片。它只是提醒，不会重启、中断或重试任务。"]}),`





















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"enabled"})}),(0,n.jsxs)(s.td,{children:["默认 ",(0,n.jsx)(s.code,{children:"true"}),"。设 ",(0,n.jsx)(s.code,{children:"false"})," 只关掉飞书提醒，Dashboard 上的卡住状态和 ",(0,n.jsx)(s.code,{children:"session.requires_attention"})," ",(0,n.jsx)(s.a,{href:"/hooks.html",children:"Hook"})," 照常有"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"cliEnabled"})}),(0,n.jsxs)(s.td,{children:["仅 Codex CLI：设 ",(0,n.jsx)(s.code,{children:"true"})," 才开启提醒，默认关闭。开启后先在 ",(0,n.jsx)(s.code,{children:"timeoutMs"}),"（默认 5 分钟）提醒一次，到 15 分钟（或 ",(0,n.jsx)(s.code,{children:"timeoutMs"})," 的 3 倍，取大的）再提醒一次"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"timeoutMs"})}),(0,n.jsx)(s.td,{children:"第一次提醒的阈值（毫秒），整数，范围 10000–3600000。Codex App 默认 90000（90 秒）"})]})]})]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["Codex App 不用配就默认开启；Codex CLI 要写 ",(0,n.jsx)(s.code,{children:'{"cliEnabled": true}'}),"。其它 CLI 不受影响。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"timeoutMs"})," 从下一个 worker 进程起生效。会话在等人回复（问答卡、终端选项、agent 请求处理）时，Codex CLI 的提醒会暂停计时。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"权限与授权",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#权限与授权",children:"#"}),"权限与授权"]}),`
`,(0,n.jsxs)(s.p,{children:["完整的权限模型见",(0,n.jsx)(s.a,{href:"/permissions.html",children:"权限与授权"}),"。"]}),`









































































































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"allowedUsers"})}),(0,n.jsxs)(s.td,{children:["管理员名单，能执行管理命令、点卡片按钮。推荐写完整邮箱、手机号或 ",(0,n.jsx)(s.code,{children:"on_xxx"}),"；",(0,n.jsx)(s.code,{children:"ou_xxx"})," 只对签发它的那个应用有效，不能从别的 bot 复制过来。配了 ",(0,n.jsx)(s.code,{children:"allowedChatGroups"})," 时至少要有一个管理员"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"ownerOpenId"})}),(0,n.jsxs)(s.td,{children:["显式指定主管理员 ",(0,n.jsx)(s.code,{children:"ou_xxx"}),"。只有它仍在 ",(0,n.jsx)(s.code,{children:"allowedUsers"})," 里时才算数；不填时取 ",(0,n.jsx)(s.code,{children:"allowedUsers"})," 里第一个人"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"ownerUnionId"})}),(0,n.jsxs)(s.td,{children:["用 ",(0,n.jsx)(s.code,{children:"on_xxx"})," 显式指定主管理员，可在同一人的多个 bot 间复制。这个 ",(0,n.jsx)(s.code,{children:"on_xxx"})," 必须同时写在 ",(0,n.jsx)(s.code,{children:"allowedUsers"})," 里并解析成功才算数；与 ",(0,n.jsx)(s.code,{children:"ownerOpenId"})," 同时填写时两者必须是同一个人，否则视为未指定主管理员"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"allowedChatGroups"})}),(0,n.jsxs)(s.td,{children:["可对话的群（",(0,n.jsx)(s.code,{children:"oc_xxx"}),"）。群里任何人都能和 bot 对话，管理操作仍只认 ",(0,n.jsx)(s.code,{children:"allowedUsers"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"groupChatPolicy"})}),(0,n.jsxs)(s.td,{children:["单个接收 Bot 的普通群/话题群默认策略：",(0,n.jsx)(s.code,{children:'{ "humans"?: "open" | "restricted", "bots"?: "open" | "restricted", "botRounds"?: { "mode": "unlimited" | "confirm" | "pause", "maxRounds"?: 1..1000 } }'}),"。仅开放普通对话，不影响私聊和会话群，不扩张管理权限，防失控 ",(0,n.jsx)(s.code,{children:"botLoopBreaker"})," 仍独立生效。配了自由对话时至少要有一个管理员。点过「继续 (+N)」后仅当 ",(0,n.jsx)(s.code,{children:"maxRounds"})," 不变时延续该窗口；调高 ",(0,n.jsx)(s.code,{children:"maxRounds"})," 立即按新上限放宽，调低 ",(0,n.jsx)(s.code,{children:"maxRounds"})," 或切到 ",(0,n.jsx)(s.code,{children:"pause"})," 立即按新上限收紧（不抹已完成轮数、不自动批准待确认消息）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"chatGroupChatPolicies"})}),(0,n.jsxs)(s.td,{children:["按群覆盖的策略映射：",(0,n.jsx)(s.code,{children:'{ "oc_xxx": { "humans"?, "bots"?, "botRounds"? } }'}),"。优先于 ",(0,n.jsx)(s.code,{children:"groupChatPolicy"}),"，支持按项继承或反向覆盖（如从 ",(0,n.jsx)(s.code,{children:"open"})," 改回 ",(0,n.jsx)(s.code,{children:"restricted"}),"），清除对应键即恢复继承"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"nativeOwnerSendEnabled"})}),(0,n.jsxs)(s.td,{children:["单 Bot 原生以本人身份发送（",(0,n.jsx)(s.code,{children:"im:message.send_as_user"}),"）三态开关。缺省不启用新增的会话历史原生代发（即使已授权也不自动开启），但兼容保留已显式配置的管家 / AI 分身原生通道；设为 ",(0,n.jsx)(s.code,{children:"true"})," 允许该 Bot 在本人预览确认后执行原生代发；显式设为 ",(0,n.jsx)(s.code,{children:"false"})," 在服务端强制阻止该 Bot 作用域内所有原生 ",(0,n.jsx)(s.code,{children:"send_as_user"})," 入口（会话历史、私有 Bot 直连、平台通道、管家与 AI 分身原生代发），不影响普通 Bot 回复、",(0,n.jsx)(s.code,{children:"imUserBridge"})," 插件或其它 Bot"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"p2pOpen"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"true"})," 时飞书应用可用范围内的任何人都能私聊 bot（只能对话）。群聊不受影响"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"oncallChats"})}),(0,n.jsxs)(s.td,{children:["oncall 绑定：",(0,n.jsx)(s.code,{children:'[{ "chatId": "oc_xxx", "workingDir": "~/projects/foo" }]'}),"。见 ",(0,n.jsx)(s.a,{href:"/oncall.html",children:"oncall"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"defaultOncall"})}),(0,n.jsxs)(s.td,{children:["新群里第一个新话题自动绑定 oncall：",(0,n.jsx)(s.code,{children:'{ "enabled": true, "workingDir": "~/foo", "since": <毫秒时间戳> }'}),"。",(0,n.jsx)(s.code,{children:"since"})," 之前就有的老群不受影响"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"blockedUsers"})}),(0,n.jsxs)(s.td,{children:["黑名单（写法同 ",(0,n.jsx)(s.code,{children:"allowedUsers"}),"）。群聊、私聊都拦，优先于所有放行规则；被拦的人不会触发授权申请卡。管理员不能被拉黑"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"globalGrants"})," / ",(0,n.jsx)(s.code,{children:"chatGrants"})]}),(0,n.jsxs)(s.td,{children:["单人对话授权（全局 / 按群）。一般由 ",(0,n.jsx)(s.code,{children:"/grant"})," 卡片写入，存在授权库里，见下方",(0,n.jsx)(s.a,{href:"#grant-store",children:"授权库"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"messageQuota"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:'{ "defaultLimit": N }'}),"：授权卡放进来的访客默认能发几条消息，不配时是 3 条。oncall 群不限额；",(0,n.jsx)(s.code,{children:"/grant @用户 N"})," 总是用 N"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"grantDefaultDurationMs"})}),(0,n.jsx)(s.td,{children:"新授权卡的默认有效期（毫秒），不配时是 1 小时"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"restrictGrantCommands"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"true"})," 时，只靠单人授权放进来的人不能用任何斜杠命令，只能普通对话"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"canTalkDaemonCommands"})}),(0,n.jsxs)(s.td,{children:["把列出的 botmux 命令（如 ",(0,n.jsx)(s.code,{children:"/status"}),"）放开给「能对话」的人用，默认这些命令只有管理员能用。见",(0,n.jsx)(s.a,{href:"/slash-commands.html",children:"斜杠命令"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"autoGrantRequestCards"})}),(0,n.jsxs)(s.td,{children:["默认开启：没权限的人 @ bot 时，自动给管理员发授权申请卡。设 ",(0,n.jsx)(s.code,{children:"false"})," 改为静默忽略"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"p2pDeniedReply"})}),(0,n.jsxs)(s.td,{children:["默认不回。没有对话权限的人私聊 bot 时回的一句话（最多 500 字符），比如告诉对方去哪个群 @ 它。只回话不放行，同一个人 24 小时最多一次；见",(0,n.jsx)(s.a,{href:"/permissions.html",children:"权限与授权"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"grantRequestToOwnerDm"})}),(0,n.jsxs)(s.td,{children:["默认关闭。设 ",(0,n.jsx)(s.code,{children:"true"})," 后，会话里没有能点申请卡的管理员时（比如管理员不在群里，或私聊被挡），申请卡改发到主管理员私聊"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"trustSameOwnerBots"})}),(0,n.jsxs)(s.td,{children:["默认开启：本机上管理员相同的其它 bot 可以执行管理命令，它 @ 本 bot 时点名的人自动获得本群对话授权。设 ",(0,n.jsx)(s.code,{children:"false"})," 后同机 bot 只能对话"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"grantDelegateBots"})}),(0,n.jsxs)(s.td,{children:["额外信任的外部 bot 名单（",(0,n.jsx)(s.code,{children:"ou_"})," 或 ",(0,n.jsx)(s.code,{children:"cli_"}),"）。名单里的 bot @ 本 bot 时，同一条消息里被点名的人自动获得本群对话授权（只能对话）。默认为空"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"acceptSlashFromBots"})}),(0,n.jsxs)(s.td,{children:["默认开启：接受其它 bot 通过 ",(0,n.jsx)(s.code,{children:"botmux send --slash"})," 发来的斜杠命令。设 ",(0,n.jsx)(s.code,{children:"false"})," 后这类消息当普通文字处理。不影响真人"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"allowArbitraryMention"})}),(0,n.jsxs)(s.td,{children:["默认关闭。开启后模型可以用 ",(0,n.jsx)(s.code,{children:"botmux send --mention"})," @ 群里任意成员（会核对对方确实在群里），而不只是本轮发消息的人"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"autoInviteOwnerOnGroupAdd"})}),(0,n.jsxs)(s.td,{children:["默认开启：bot 被拉进新群时，自动把主管理员也拉进来。告警平台批量拉群这类场景可以设 ",(0,n.jsx)(s.code,{children:"false"})]})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"文件沙盒与凭据",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#文件沙盒与凭据",children:"#"}),"文件沙盒与凭据"]}),`
`,(0,n.jsxs)(s.p,{children:["详细说明见",(0,n.jsx)(s.a,{href:"/sandbox.html",children:"文件沙盒"}),"。"]}),`

































































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"sandbox"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:'"oncall"'}),"（或 ",(0,n.jsx)(s.code,{children:"true"}),"）：白名单隔离，agent 只能读写项目目录和自己的家目录；",(0,n.jsx)(s.code,{children:'"scratch"'}),"：一次性草稿，能读整台机器，但所有写入都丢到临时层；",(0,n.jsx)(s.code,{children:"false"})," / ",(0,n.jsx)(s.code,{children:'"off"'}),"：不隔离"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"sandboxPaths"})}),(0,n.jsxs)(s.td,{children:["白名单隔离下额外放行的路径：",(0,n.jsx)(s.code,{children:'{ "readWrite": [...], "readOnly": [...], "deny": [...] }'}),"。旧字段 ",(0,n.jsx)(s.code,{children:"sandboxHidePaths"}),"、",(0,n.jsx)(s.code,{children:"sandboxReadonlyPaths"})," 仍能读，启动时自动迁移过来"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"scratchStorage"})}),(0,n.jsxs)(s.td,{children:["仅 ",(0,n.jsx)(s.code,{children:"scratch"}),"：",(0,n.jsx)(s.code,{children:'"tmpfs"'}),"（默认，放内存，重启即清空）或 ",(0,n.jsx)(s.code,{children:'"disk"'}),"（放磁盘，daemon 重启后能续跑）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"scratchTmpfsSizeMb"})}),(0,n.jsxs)(s.td,{children:["仅 ",(0,n.jsx)(s.code,{children:"scratch"})," + tmpfs：容量上限（MB），默认 ",(0,n.jsx)(s.code,{children:"0"})," 表示用内核默认值（约一半内存）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"scratchDenyPaths"})}),(0,n.jsxs)(s.td,{children:["仅 ",(0,n.jsx)(s.code,{children:"scratch"}),"：额外遮住的路径。botmux 自己的凭证总是遮住的"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"sandboxNetwork"})}),(0,n.jsxs)(s.td,{children:["默认 ",(0,n.jsx)(s.code,{children:"true"})," 保留网络；",(0,n.jsx)(s.code,{children:"false"})," 断开普通网络出口"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"sandboxNetworkPolicy"})}),(0,n.jsx)(s.td,{children:"按公网 / 内网分别过滤目标 IP 的高级网络策略"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"sandboxWithholdBotSecret"})}),(0,n.jsxs)(s.td,{children:["仅 ",(0,n.jsx)(s.code,{children:"oncall"}),"，默认关闭。开启后沙盒里读不到这个 Bot 的飞书 App Secret，",(0,n.jsx)(s.code,{children:"botmux send"})," / ",(0,n.jsx)(s.code,{children:"history"})," / ",(0,n.jsx)(s.code,{children:"quoted"})," 一律由沙盒外的 daemon 代为执行。见",(0,n.jsx)(s.a,{href:"/sandbox.html#withhold-bot-secret",children:"文件沙盒"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"credentialsSourceDir"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"claude-code"})," bot 每次冷启动时从这个目录复制登录凭证，而不是用本机共享的登录，白名单隔离（oncall）或关闭沙盒时可用，scratch 会拒绝启动。未开沙盒时会改用 bot 专属数据目录；适合一台机器多个账号"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"codexAuthSync"})}),(0,n.jsxs)(s.td,{children:["Codex 登录策略：",(0,n.jsx)(s.code,{children:"shared"}),"（默认）沿用全局登录；",(0,n.jsx)(s.code,{children:"isolated"})," 始终用这个 bot 自己的 ",(0,n.jsx)(s.code,{children:"CODEX_HOME"}),"，不读也不复制全局凭证"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"triggerUserAuth"})}),(0,n.jsxs)(s.td,{children:["默认关闭。开启后，会话里的 ",(0,n.jsx)(s.code,{children:"lark-cli"})," 等工具以「发这条消息的人」自己的授权调用；没授权的人会收到授权链接"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"larkToolBinding"})}),(0,n.jsxs)(s.td,{children:["默认开启：会话里的 ",(0,n.jsx)(s.code,{children:"lark-cli"})," 默认用当前 bot 的应用身份调用，可用 ",(0,n.jsx)(s.code,{children:"--as user"}),"、",(0,n.jsx)(s.code,{children:"--profile"})," 切换。设 ",(0,n.jsx)(s.code,{children:"false"})," 完全不注入 bot 凭据"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"docCommentEditPolicy"})}),(0,n.jsxs)(s.td,{children:["文档评论里 ",(0,n.jsx)(s.code,{children:"@bot"})," 时谁可直接修改文档正文：",(0,n.jsx)(s.code,{children:"owner"}),"（默认，仅主人）、",(0,n.jsx)(s.code,{children:"allowed-users"}),"（允许名单成员）、",(0,n.jsx)(s.code,{children:"doc-editors"}),"（核验具备文档编辑权限的评论人）、",(0,n.jsx)(s.code,{children:"always"}),"（始终允许）。即时生效"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"docCommentNotifyOwner"})}),(0,n.jsxs)(s.td,{children:["默认开启：非 bot owner 在云文档评论里 ",(0,n.jsx)(s.code,{children:"@bot"})," 时先私信通知 owner（通知失败则拒答）。设 ",(0,n.jsx)(s.code,{children:"false"})," 关闭通知，直接回复。即时生效"]})]})]})]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsxs)(s.p,{children:["ZMX 后端没法执行文件沙盒，开着沙盒的配置组合会直接拒绝启动，见 ",(0,n.jsx)(s.a,{href:"/zmx.html",children:"ZMX 后端"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"受保护的本地-mcp-能力",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#受保护的本地-mcp-能力",children:"#"}),"受保护的本地 MCP 能力"]}),`
`,(0,n.jsxs)(s.p,{children:["本地 stdio MCP 服务可以在插件私有的 ",(0,n.jsx)(s.code,{children:"mcp/index.json"})," 中申请一个可选受保护能力。能力 ID 对 Botmux 是不透明数据；通用说明使用非业务 fixture："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "transport"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "stdio"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "command"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"node"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "./mcp/server.js"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "protectedCapability"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "fixture.secret.v1"'})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:["Streamable HTTP MCP 服务不能申请 ",(0,n.jsx)(s.code,{children:"protectedCapability"}),"，同时声明两者的插件描述会被拒绝。插件描述不提供密钥来源、主体策略或隔离规则；这些绑定只来自机器级配置。"]}),`
`,(0,n.jsxs)(s.p,{children:["在 ",(0,n.jsx)(s.code,{children:"bots.json"})," 中，",(0,n.jsx)(s.code,{children:"plugins"})," 数组只负责为当前 Bot 启用已安装插件："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "plugins"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"fixture-plugin"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:["不要在 ",(0,n.jsx)(s.code,{children:"bots.json"})," 中保存受保护能力绑定、密钥来源、密钥值或灰度状态。运维人员在机器级 ",(0,n.jsx)(s.code,{children:"~/.botmux/config.json"})," 中绑定不透明能力 ID："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "protectedMcpCapabilities"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "fixture.secret.v1"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "enabled"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "allowedPluginIds"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"fixture-plugin"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "secret"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "source"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "file"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "path"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' ".botmux/secrets/fixture-protected-secret"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "principal"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "verified-human-email"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "containmentProfile"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "local-stdio-secret-v1"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "isolation"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "protectedHomePaths"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'".fixture-credential"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "redactEnv"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"FIXTURE_AUTH_TOKEN"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:["省略 ",(0,n.jsx)(s.code,{children:"enabled"})," 时默认关闭，JSON 布尔值 ",(0,n.jsx)(s.code,{children:"true"})," 启用绑定，布尔值 ",(0,n.jsx)(s.code,{children:"false"})," 关闭绑定。字符串 ",(0,n.jsx)(s.code,{children:'"true"'}),"、数字 ",(0,n.jsx)(s.code,{children:"1"})," 等非布尔值会使整条能力记录被拒绝。secret 只支持 ",(0,n.jsx)(s.code,{children:'{ "source": "file", "path": "<Home 相对路径>" }'}),"；路径以 daemon 账户的可信 Home 为根，不接受绝对路径、",(0,n.jsx)(s.code,{children:"."}),"、",(0,n.jsx)(s.code,{children:".."})," 或软链。运维人员预先创建当前用户拥有、精确权限为 ",(0,n.jsx)(s.code,{children:"0600"})," 的非空普通文件，文件大小最多 64 KiB。Botmux 不会修复不安全文件，也不会在 daemon 启动时捕获或缓存密钥；每次新 worker fork 前现读文件，并逐级固定目录 fd 后以 no-follow 打开，拒绝中间路径或叶子的软链及替换竞态重定向。"]}),`
`,(0,n.jsxs)(s.p,{children:["密钥只经一次性 fd 通道提供给获准 MCP，不进入 argv、通用环境或日志。文件轮换对下一次 worker fork 生效，已运行 MCP 保留本次启动获得的密钥，需重建该会话才能更新。每个有效配置的 secret 文件自动加入所有相关会话的沙箱 deny，即使 Bot 未启用匹配插件或能力关闭；额外 ",(0,n.jsx)(s.code,{children:"protectedHomePaths"})," 仍按匹配插件生效。",(0,n.jsx)(s.code,{children:"redactEnv"})," 以及无效旧 ",(0,n.jsx)(s.code,{children:'source: "env"'})," 记录中可辨识的合法变量名会按当前配置从 worker、模型和插件通用环境清除；旧环境来源不会授权写能力。修改机器配置沿用全局配置的短缓存刷新规则。"]}),`
`,(0,n.jsxs)(s.p,{children:["MCP 进程启动时，如果能力已关闭或未 provision、插件不在 ",(0,n.jsx)(s.code,{children:"allowedPluginIds"})," 中、配置的隔离前提不满足，或 daemon 无法提供一次性通道，Botmux 会改用不带受保护密钥文件描述符的普通 stdio transport 启动服务。服务仍可启动并提供只读工具；该连接上的 ",(0,n.jsx)(s.code,{children:"tools/call"})," 不会收到 ",(0,n.jsx)(s.code,{children:"botmuxTrustedPrincipal"})," 或 ",(0,n.jsx)(s.code,{children:"botmuxGrantedCapabilities"}),"，插件必须对受保护写入失败关闭。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"principal"})," 是每次 ",(0,n.jsx)(s.code,{children:"tools/call"})," 的授权条件，不是 MCP 进程启动条件。如果全局绑定、插件 allowlist、隔离前提和 daemon 通道在启动时均已成功，长驻 MCP 进程可能已持有一次性密钥，即使后续某次调用缺少所需的已验证真人主体或其它调用级授权条件。Botmux 会在该次调用中省略 ",(0,n.jsx)(s.code,{children:"botmuxTrustedPrincipal"})," 和 ",(0,n.jsx)(s.code,{children:"botmuxGrantedCapabilities"}),"，插件必须拒绝受保护写入。插件必须在",(0,n.jsx)(s.strong,{children:"每一次"}),"受保护写操作中重新校验 ",(0,n.jsx)(s.code,{children:"botmuxTrustedPrincipal"})," 以及 ",(0,n.jsx)(s.code,{children:"botmuxGrantedCapabilities"})," 是否包含当前能力 ID，不得把上一轮主体、能力或授权结果缓存到进程级状态后复用；任一字段缺失、不匹配或过期都必须失败关闭。只要匹配的插件已启用，即使能力本身关闭，配置的隔离路径和环境变量清理仍然生效。"]}),`
`,(0,n.jsxs)(s.p,{children:["迁移旧环境密钥时，先把密钥写入上述安全文件并将配置改为 ",(0,n.jsx)(s.code,{children:'source: "file"'}),"，再从 daemon 启动源移除旧变量并重启 daemon；仅 ",(0,n.jsx)(s.code,{children:"delete process.env"})," 不能擦除旧进程的 ",(0,n.jsx)(s.code,{children:"/proc/<pid>/environ"}),"。新增或改变密钥文件路径前，须先结束并重建旧 CLI 会话，使新的文件 deny 生效；不要仅靠热更新撤回旧进程访问。建议固定路径后以安全文件原子替换轮换。存在受保护文件或其它需隔离的身份配置时，裸宿主 one-shot 自动标题生成会跳过并保留占位标题，不影响会话正文的读取能力。"]}),`
`,(0,n.jsx)(s.p,{children:"同一个 stdio MCP 子进程重启后，一次性密钥通道目前不会再次交付，受保护工具会退回只读；需重建会话恢复。不同出站策略收集入口的用户错误提示尚待统一。"}),`
`,(0,n.jsxs)(s.h3,{id:"trigger-user-auth",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#trigger-user-auth",children:"#"}),"按触发人身份调用 CLI（",(0,n.jsx)(s.code,{children:"triggerUserAuth"}),"）"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"默认关闭。"})," 打开后，这个 Bot 会话里的 ",(0,n.jsx)(s.code,{children:"lark-cli"})," / ",(0,n.jsx)(s.code,{children:"bytedcli"})," 用「发这条消息的人」自己的授权调用，而不是本机的登录态。适合多人共用一个 Bot：谁发的消息，就以谁的身份读文档、查日程、调内部平台。"]}),`
`,(0,n.jsxs)(s.p,{children:["三种开法任选一种，",(0,n.jsx)(s.strong,{children:"新会话生效"}),"（已有会话 ",(0,n.jsx)(s.code,{children:"/restart"})," 后生效）："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Dashboard"}),"：「Bot 配置 → 权限与安全 → 按触发人鉴权」，打开「按触发人身份调用 CLI」，勾选要覆盖的工具。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"飞书里"}),"（管理员）：",(0,n.jsx)(s.code,{children:'/botconfig set triggerUserAuth {"enabled":true,"tools":["lark-cli","bytedcli"]}'}),"；关闭用 ",(0,n.jsx)(s.code,{children:"/botconfig unset triggerUserAuth"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"bots.json"}),"："]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"triggerUserAuth"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"enabled"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "tools"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"lark-cli"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "bytedcli"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"] }"})]})})})}),`
`,(0,n.jsx)(s.p,{children:"规则："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["只有 ",(0,n.jsx)(s.code,{children:"enabled"})," 写成 ",(0,n.jsx)(s.code,{children:"true"})," 才算开。",(0,n.jsx)(s.code,{children:"tools"})," 不写表示覆盖全部工具；写了不认识的工具名会直接报错，不会悄悄降级。"]}),`
`,(0,n.jsxs)(s.li,{children:["可选 ",(0,n.jsx)(s.code,{children:"capabilities"})," 按能力逐项开关：",(0,n.jsx)(s.code,{children:"lark-user"}),"（飞书用户身份，",(0,n.jsx)(s.code,{children:"lark-cli --as user"}),"）、",(0,n.jsx)(s.code,{children:"bytecloud"}),"（ByteCloud：bytedcli、codebase、git push、bitscli / bits-cli，同一个开关）、",(0,n.jsx)(s.code,{children:"meego"}),"（仅 ",(0,n.jsx)(s.code,{children:"bytedcli meego"}),"，独立的 ",(0,n.jsx)(s.code,{children:"meegle"})," 命令不受管）。写了不认识的值会直接报错。不写时由 ",(0,n.jsx)(s.code,{children:"tools"})," 推导（",(0,n.jsx)(s.code,{children:"lark-cli"})," → ",(0,n.jsx)(s.code,{children:"lark-user"}),"，",(0,n.jsx)(s.code,{children:"bytedcli"})," → ",(0,n.jsx)(s.code,{children:"bytecloud"})," + ",(0,n.jsx)(s.code,{children:"meego"}),"）。",(0,n.jsx)(s.code,{children:"bytecloud"})," / ",(0,n.jsx)(s.code,{children:"meego"})," 没开时对应命令保持原生：直接用这台机器自己的登录态，botmux 不做任何干预。",(0,n.jsx)(s.code,{children:"lark-user"})," 没开时要分两种：只写 ",(0,n.jsx)(s.code,{children:"tools"})," 的旧配置（不写 ",(0,n.jsx)(s.code,{children:"capabilities"}),"）行为与上游一致，",(0,n.jsx)(s.code,{children:"lark-cli --as user"})," 仍用当轮触发人自己的授权；只有",(0,n.jsxs)(s.strong,{children:["显式写了 ",(0,n.jsx)(s.code,{children:"capabilities"})," 且不含 ",(0,n.jsx)(s.code,{children:"lark-user"})]})," 时，",(0,n.jsx)(s.code,{children:"lark-cli --as user"})," 才原生执行——用这台机器自己的 lark-cli 配置和登录，botmux 不注入凭据、不发授权请求（",(0,n.jsx)(s.code,{children:"botmux auth request"})," 对 lark-cli 返回 ",(0,n.jsx)(s.code,{children:"lark_user_auth_disabled"}),"）。"]}),`
`,(0,n.jsxs)(s.li,{children:["没授权过的人调用时，命令会被拒绝，拒绝信息里附带授权链接。AI 也会自己用 ",(0,n.jsx)(s.code,{children:"botmux auth request"})," 把链接发给这个人（见 ",(0,n.jsx)(s.a,{href:"/cli-commands.html#agent-auth-request",children:"Agent 自助发起授权"}),"），或者让他在话题里发 ",(0,n.jsx)(s.code,{children:"/login"}),"。授权完成后重试即可。"]}),`
`,(0,n.jsxs)(s.li,{children:["绝不会退回到 Bot 或其他人的身份代跑，也没有「退回机器登录态」的选项。旧配置里的 ",(0,n.jsx)(s.code,{children:"fallback"})," 字段会被忽略。",(0,n.jsx)(s.code,{children:"bytedcli"})," 没有 Bot 身份，没授权就是失败。"]}),`
`,(0,n.jsxs)(s.li,{children:["可选字段：",(0,n.jsx)(s.code,{children:"credentialSource"}),"（",(0,n.jsx)(s.code,{children:"auto"})," 默认 / ",(0,n.jsx)(s.code,{children:"platform"})," 只用",(0,n.jsx)(s.a,{href:"/platform.html",children:"中心化平台"})," / ",(0,n.jsx)(s.code,{children:"local"})," 只用本机扫码）、",(0,n.jsx)(s.code,{children:"delegateOnMention"}),"（默认 ",(0,n.jsx)(s.code,{children:"true"}),"，见 ",(0,n.jsx)(s.a,{href:"/permissions.html#delegate-on-mention",children:"@ 交接带上发起人身份"}),"）、",(0,n.jsx)(s.code,{children:"allowSpeakerSwitch"}),"（默认 ",(0,n.jsx)(s.code,{children:"false"}),"：设为 ",(0,n.jsx)(s.code,{children:"true"})," 后，多人话题里才能在某一条命令前加 ",(0,n.jsx)(s.code,{children:"BOTMUX_AS=<open_id>"})," 用本轮另一位发言人的身份执行；默认关闭时 ",(0,n.jsx)(s.code,{children:"BOTMUX_AS"})," 一律被拒）、",(0,n.jsx)(s.code,{children:"allowTalkPrincipal"}),"（默认 ",(0,n.jsx)(s.code,{children:"false"}),"：后台任务、唤醒等没有发送人的调用，沿用会话里上一位发起人的身份；默认只认能操作机器人的人。设为 ",(0,n.jsx)(s.code,{children:"true"})," 后，只有对话权限的人也可以；其中靠群授权、oncall 或单群授权获得对话权限的，每次使用都会现查是否仍在该群，已退群或查不到就拒绝。托管接入的机器人本来就允许，不需要设）、",(0,n.jsx)(s.code,{children:"gitHost"}),"（让该代码平台的 git 推送也按当轮身份鉴权）。"]}),`
`,(0,n.jsxs)(s.li,{children:["共享 Linux 开发机可设置 ",(0,n.jsx)(s.code,{children:"triggerUserAuth.gitCommitIdentity: true"}),"。会话 PATH 中的 Git 包装器会在每次执行 ",(0,n.jsx)(s.code,{children:"commit"}),"、",(0,n.jsx)(s.code,{children:"commit-tree"}),"、",(0,n.jsx)(s.code,{children:"merge"}),"、",(0,n.jsx)(s.code,{children:"cherry-pick"}),"、",(0,n.jsx)(s.code,{children:"revert"}),"、",(0,n.jsx)(s.code,{children:"rebase"}),"、",(0,n.jsx)(s.code,{children:"am"})," 和 ",(0,n.jsx)(s.code,{children:"pull"})," 时核验本轮触发人，用其邮箱作为默认作者与提交者。核验失败会拒绝这些操作（包括快进 pull）。Git 保留重放提交的原作者，显式指定身份仍按 Git 规则生效；受管路径上会清理环境中的 ",(0,n.jsx)(s.code,{children:"GIT_AUTHOR_*"})," / ",(0,n.jsx)(s.code,{children:"GIT_COMMITTER_*"})," 身份变量，shell 配置里的导出不能覆盖已核验的触发人。绝对路径与 Git 别名不在覆盖范围内。受管命令暂不支持 ",(0,n.jsx)(s.code,{children:"BOTMUX_AS"}),"，会拒绝执行；oncall 禁网或 slirp 隔离 daemon loopback 时，该组合会在会话启动时被拒绝。此项默认关闭，启动会话时生效，也可在 Dashboard 该 Bot 设置的「安全」区开关。"]}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"legacy-user-token",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#legacy-user-token",children:"#"}),"升级注意：旧格式授权要重新 ",(0,n.jsx)(s.code,{children:"/login"})]}),`
`,(0,n.jsxs)(s.p,{children:["v3.20 起，botmux 自己保存的飞书用户授权按「应用 + 授权人」分文件存（",(0,n.jsx)(s.code,{children:"~/.botmux/data/user-token-<appId>-<openId>.json"}),"）。之前的旧文件（",(0,n.jsx)(s.code,{children:"user-token-<appId>.json"}),"、",(0,n.jsx)(s.code,{children:"user-token.json"}),"）看不出是谁授权的，凡是需要「以某个具体的人」调用飞书接口的地方都不再使用它。"]}),`
`,(0,n.jsxs)(s.p,{children:["只剩旧格式授权的 Bot，这些用户身份能力会失效。",(0,n.jsxs)(s.strong,{children:["由本人在话题里重新发一次 ",(0,n.jsx)(s.code,{children:"/login"})]})," 即可恢复。注意 ",(0,n.jsx)(s.code,{children:"/login"})," 只是补上授权文件，按触发人身份调用 CLI 仍要按上面的方法单独打开。"]}),`
`,(0,n.jsxs)(s.h2,{id:"卡片与终端",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#卡片与终端",children:"#"}),"卡片与终端"]}),`
`,(0,n.jsxs)(s.p,{children:["卡片长什么样、每个开关的效果见",(0,n.jsx)(s.a,{href:"/cards.html",children:"实时流式卡片"}),"。"]}),`





























































































































































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyCardMermaid"})}),(0,n.jsxs)(s.td,{children:["在飞书最终答复中渲染 Mermaid 图，默认关闭。需要 Linux 隔离渲染环境，见",(0,n.jsx)(s.a,{href:"/cards.html#reply-mermaid",children:"安装说明"}),"。"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyCardMermaidMaxDiagrams"})}),(0,n.jsx)(s.td,{children:"每次最终答复的不同图表上限，1–32，默认 4。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyCardMermaidTimeoutSeconds"})}),(0,n.jsx)(s.td,{children:"渲染及上传的总等待时间，1–60 秒，默认 10 秒。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyCardMermaidCacheHours"})}),(0,n.jsx)(s.td,{children:"图片键缓存有效期，0–720 小时，默认 168 小时，0 关闭缓存。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyCardMermaidMaxWidth"})}),(0,n.jsx)(s.td,{children:"默认 360 px。278–580 px，限制飞书卡片内的 Mermaid 图片宽度，0 恢复全宽。点击图片可预览，调整宽度不影响缓存。持久化主队列（durable primary）只保存一种版式，入队时始终使用全宽图片"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"adaptiveReplies"})}),(0,n.jsxs)(s.td,{children:["默认关闭。设为 ",(0,n.jsx)(s.code,{children:"true"})," 后，飞书默认模式下的普通答复优先用聊天气泡，模型可按需选择富文本或卡片。动态单卡模式不生效。"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyCardMode"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"legacy"}),"（默认）：进度和答复分开发；",(0,n.jsx)(s.code,{children:"unified"}),"：同一轮的进度、工具调用和最终答复都更新在一张卡里。支持未开沙盒的 Claude Code / Codex / Grok / TraeX / Pi / Kimi 普通会话，从下一轮生效"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyCardShowTools"})}),(0,n.jsxs)(s.td,{children:["仅 ",(0,n.jsx)(s.code,{children:"unified"}),"：设 ",(0,n.jsx)(s.code,{children:"false"})," 隐藏卡里的工具调用，思考摘要和进度照常显示"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyCardFinalAsNewMessageAfterMs"})}),(0,n.jsxs)(s.td,{children:["仅 ",(0,n.jsx)(s.code,{children:"unified"}),"，默认关闭：从提问到答完超过这个时长，最终答复就另发一条新消息，不再更新进已经发出的卡，因为飞书更新卡片不会提醒任何人。单位毫秒，范围 0 到 7 天，如 ",(0,n.jsx)(s.code,{children:"300000"}),"（5 分钟）；",(0,n.jsx)(s.code,{children:"0"})," 表示总是另发。没超过的，答复仍写进原卡。时间从每条提问各自算起，排队的追问也一样，守护进程重启不重新计时。另发后原卡收成一行状态加折叠的执行过程，不撤回（",(0,n.jsx)(s.code,{children:"settledReplyCardProcess"})," 设为 ",(0,n.jsx)(s.code,{children:"strip"})," 时，原卡到点仍会去掉执行过程；设为 ",(0,n.jsx)(s.code,{children:"recall"})," 时仍会撤回）；答复写进原卡时如果被飞书永久拒绝（如卡片已过可编辑时限），没到时长也会另发。失败提示仍更新在原卡里。模型调用 ",(0,n.jsx)(s.code,{children:"botmux send --response-kind final"})," 和 botmux 自动转发的答复都适用。也可用 ",(0,n.jsx)(s.code,{children:"/botconfig set replyCardFinalAsNewMessageAfterMs 300000"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"settledReplyCardProcess"})}),(0,n.jsxs)(s.td,{children:["仅 ",(0,n.jsx)(s.code,{children:"unified"}),"：一轮正常结束后，卡里的「📋 执行过程」区过一段时间自动怎么处理。",(0,n.jsx)(s.code,{children:"keep"}),"（默认）原样保留；",(0,n.jsx)(s.code,{children:"strip"})," 到点把卡改成不带执行过程区，只留答复和页脚；",(0,n.jsx)(s.code,{children:"recall"})," 到点撤回整张卡（飞书会留一条「撤回了一条消息」的灰条），",(0,n.jsx)(s.strong,{children:"仅当"}),"这一轮的答复已经作为独立消息发出（如 ",(0,n.jsx)(s.code,{children:"botmux send --response-kind final"}),"）、或 AI 判断无需回复（",(0,n.jsx)(s.code,{children:"BOTMUX_NOTHING_TO_SEND"}),"，卡上本来就没有答复）时才撤，否则退化为 ",(0,n.jsx)(s.code,{children:"strip"}),"。失败、已停止、等待输入、还有待回答的提问、oncall 群里的卡一律不动；进行中的卡不受影响。也可用 ",(0,n.jsx)(s.code,{children:"/botconfig set settledReplyCardProcess strip"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"settledReplyCardProcessDelayMs"})}),(0,n.jsxs)(s.td,{children:["上一项生效前等多久（要整张撤回的卡改用下面的 ",(0,n.jsx)(s.code,{children:"settledReplyCardRecallDelayMs"}),"），从轮次结束算起，单位毫秒，默认 ",(0,n.jsx)(s.code,{children:"600000"}),"（10 分钟），范围 0 到 7 天。延迟设得很短（几秒以内）时，晚到的下一步提示或答复可能赶上已撤回的卡，建议保持分钟级。守护进程重启后，还没到期的卡按剩余时间补上，已到期不超过 24 小时的立刻处理；到期更久的卡保持原样"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"settledReplyCardRecallDelayMs"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"recall"})," 要整张撤回的卡（AI 判断无需回复、或答复已作为独立消息发出）单独的延迟，单位毫秒，默认 ",(0,n.jsx)(s.code,{children:"10000"}),"（10 秒），范围同上。这类卡留在话题里最容易让人困惑，所以默认比上一项短得多；到点时如果卡里已经有了答复（答复晚到），不会提前收起，改按上一项的延迟处理。撤回走飞书公开的撤回消息接口，会话里会留一行「撤回了一条消息」"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"disableStreamingCard"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"true"})," 时不发实时终端状态卡。Web 终端照常运行，最终答复照常发送"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"silentTurnReceipt"})}),(0,n.jsxs)(s.td,{children:["默认开启：显式 @ 本 bot 的轮次以 ",(0,n.jsx)(s.code,{children:"BOTMUX_NOTHING_TO_SEND"})," 静默收尾时，聊天里会收到一条「已处理完毕」自动回执，帮发送者区分「判定静默」和「bot 无响应」。设 ",(0,n.jsx)(s.code,{children:"false"})," 后不再发该回执（同轮重放也不发）；必答缺失的警告回执不受影响、照常发出。适用于 bot 互 @ 且判静默频繁的车队，这类回执会堆积成噪音。可在 Dashboard「Bot 配置 → 任务卡片」关闭，或用 ",(0,n.jsx)(s.code,{children:"/botconfig set silentTurnReceipt off"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"silentTurnRecheck"})}),(0,n.jsxs)(s.td,{children:["默认关闭。设 ",(0,n.jsx)(s.code,{children:"true"})," 后，真人直接发给本 bot 的一轮（@ 或私聊；话题里没 @ 的话不算）以 ",(0,n.jsx)(s.code,{children:"BOTMUX_NOTHING_TO_SEND"})," 静默收尾、期间又没用 ",(0,n.jsx)(s.code,{children:"botmux send"})," 发过任何东西时，自动再起一轮，让模型重看那条消息：要回就现在回。每条消息只补一次，第二次仍判不用回就照常静默（回执也只在这时发）。已有新消息排着、被叫停、机器人发来的、替主人代答的、群监听收到的、必须回答的（漏答另有警告），以及定时 / 触发器 / HTTP 的轮次都不补。每次多花一轮用量，日志里搜 ",(0,n.jsx)(s.code,{children:"[silent-recheck]"}),"，补的那一轮的 turnId 以 ",(0,n.jsx)(s.code,{children:"bmx-silent-recheck:"})," 开头。也可用 ",(0,n.jsx)(s.code,{children:"/botconfig set silentTurnRecheck on"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"hiddenStreamingCardButtons"})}),(0,n.jsxs)(s.td,{children:["隐藏实时卡上的按钮，可选 ",(0,n.jsx)(s.code,{children:"output"}),"、",(0,n.jsx)(s.code,{children:"terminal"}),"、",(0,n.jsx)(s.code,{children:"writeLink"}),"、",(0,n.jsx)(s.code,{children:"compact"}),"、",(0,n.jsx)(s.code,{children:"stop"}),"、",(0,n.jsx)(s.code,{children:"close"}),"。例如 ",(0,n.jsx)(s.code,{children:'["terminal", "writeLink", "close"]'}),"。也可用 ",(0,n.jsx)(s.code,{children:"/botconfig set hiddenStreamingCardButtons terminal,close"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"streamingCardCommandButtons"})}),(0,n.jsxs)(s.td,{children:["仅 Claude Code 会话：实时卡上加最多 4 个命令按钮，每个点一下就在会话里输入一条固定的斜杠命令，例如 ",(0,n.jsx)(s.code,{children:'[{"label": "📊 上下文", "command": "/context"}]'}),"。",(0,n.jsx)(s.code,{children:"label"})," 最多 24 字，",(0,n.jsx)(s.code,{children:"command"})," 必须是单行斜杠命令。会话正忙时点击会排队，空闲后再发；排队期间换了对话、按钮配置变化或点击人失去操作权限时不发，并在会话里说明。默认不配置，卡片不变。见",(0,n.jsx)(s.a,{href:"/cards.html#%E5%91%BD%E4%BB%A4%E6%8C%89%E9%92%AE",children:"实时流式卡片"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"claudeEffortApplyNow"})}),(0,n.jsxs)(s.td,{children:["仅 Claude Code：实时卡上改思考强度后，空闲会话原地重载（",(0,n.jsx)(s.code,{children:"--resume"}),"，对话保留），新强度马上生效。默认关闭，此时只保存到本会话，下次启动时生效"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"claudeAdvisorButton"})}),(0,n.jsxs)(s.td,{children:["仅 Claude Code：实时卡上加 Advisor 下拉框（跟随默认 / 开 / 关），只对当前会话生效，不改 Claude Code 的全局设置；选完后原地重载会话（对话保留）。默认关闭。见",(0,n.jsx)(s.a,{href:"/cards.html#advisor-%E9%80%89%E9%A1%B9",children:"实时流式卡片"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"claudeAdvisorButtonModel"})}),(0,n.jsxs)(s.td,{children:["下拉框里「开」用的 Advisor 模型，比如 ",(0,n.jsx)(s.code,{children:"fable"}),"、",(0,n.jsx)(s.code,{children:"opus"}),"、",(0,n.jsx)(s.code,{children:"sonnet"})," 或完整模型 id，默认 ",(0,n.jsx)(s.code,{children:"opus"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"pinStreamingCard"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"true"})," 时自动置顶当前的实时状态卡，默认关闭。置顶失败不影响其它功能。单个群可以用 ",(0,n.jsx)(s.code,{children:"/card pin off"})," 关掉"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"streamingCardAutoTitle"})}),(0,n.jsxs)(s.td,{children:["实时卡片标题优先显示手动重命名标题或 CLI 原生自动总结标题（Antigravity、Claude Code / Aiden / Seed / Relay〔暂不含 Genius〕与 Codex），并随 CLI 最新总结动态更新；默认关闭。标题生成前回退为本轮用户输入，只读本地元数据、不产生额外模型调用。Codex adopt / 外部历史会话没有可重放的原生标题事件时继续显示回退标题，不补采既有标题。可在 Dashboard 卡片行为区、",(0,n.jsx)(s.code,{children:"/botconfig set streamingCardAutoTitle on"})," 或 ",(0,n.jsx)(s.code,{children:"botmux setup add/edit --streaming-card-auto-title true"})," 配置"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"cotEnabled"})}),(0,n.jsxs)(s.td,{children:["让模型选择回复格式时默认关闭，其他情况默认开启。显式设置优先。用飞书原生「思考过程」消息实时展示模型的思考和工具调用。单个群可用 ",(0,n.jsx)(s.code,{children:"/cot off"})," 关掉"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"usageDisplay"})}),(0,n.jsxs)(s.td,{children:["Context / Token 用量显示在哪：",(0,n.jsx)(s.code,{children:"streaming"}),"（默认，实时卡正文）、",(0,n.jsx)(s.code,{children:"footer"}),"（答复卡页脚）、",(0,n.jsx)(s.code,{children:"off"}),"（不显示）。只影响显示，不影响用量统计。旧字段 ",(0,n.jsx)(s.code,{children:"showUsageInCardFooter: false"})," 等同 ",(0,n.jsx)(s.code,{children:"off"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"showUsageQuota"})}),(0,n.jsxs)(s.td,{children:["是否在卡片用量行中显示 ",(0,n.jsx)(s.code,{children:"5h"})," / ",(0,n.jsx)(s.code,{children:"7d"})," 账号周期额度，默认开启；设 ",(0,n.jsx)(s.code,{children:"false"})," 仅隐藏 ",(0,n.jsx)(s.code,{children:"5h"})," / ",(0,n.jsx)(s.code,{children:"7d"}),"，仍保留上下文占用、token 统计、自定义扩展段与模型名。只影响显示，不影响后台额度检测"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"cardFooterExtension"})}),(0,n.jsxs)(s.td,{children:["在用量后面追加几段自定义文字，内容来自你配置的命令：",(0,n.jsx)(s.code,{children:'{"command": "<命令>", "refreshSeconds": 60}'}),"。命令交给 ",(0,n.jsx)(s.code,{children:"/bin/sh -c"})," 执行，每个 bot 跑一份；",(0,n.jsx)(s.code,{children:"refreshSeconds"})," 默认 60，范围 10–3600。输出按行（或 ",(0,n.jsx)(s.code,{children:'{"segments": [...]}'}),"）取最多 4 段，每段最多 40 字。命令超过 3 秒算失败，失败时沿用上次结果，连续 10 分钟没成功就不显示。见",(0,n.jsx)(s.a,{href:"/cards.html",children:"实时流式卡片"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"brandLabel"})}),(0,n.jsxs)(s.td,{children:["卡片底部签名。不填显示默认的 ",(0,n.jsx)(s.code,{children:"botmux"})," 链接；",(0,n.jsx)(s.code,{children:'""'})," 隐藏；其它文字原样显示（支持 markdown）。Dashboard「全局设置 → 飞书卡片」里的总开关关掉时，所有 bot 都不显示签名"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyCardActions"})}),(0,n.jsx)(s.td,{children:"普通答复卡上显示一个紧凑的操作菜单（打开终端 / 切换模型 / 关闭会话）。默认关闭"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"askOptionLayout"})}),(0,n.jsxs)(s.td,{children:["已不影响排版：提问卡现在每个选项一行勾选框。旧值 ",(0,n.jsx)(s.code,{children:"compact"})," / ",(0,n.jsx)(s.code,{children:"vertical"})," 仍可保留，不会报错"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"writableTerminalLinkInCard"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"true"})," 时卡片里直接放可写终端链接（看得到卡片的人都能操作终端）。默认藏在「获取写权限」按钮后面，只私发给点击的人"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"goalStatusCard"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"true"})," 时，Codex / TRAE 会话设定原生目标后发一张目标状态卡，原地更新状态和 CLI 累计时长；默认关闭。静默、私有回复、文档、会议等会话不显示"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"privateCard"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"true"})," 时 ",(0,n.jsx)(s.code,{children:"/card"})," 只发给管理员可见的私有卡片，只在普通群有效，且不会实时刷新"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"silentTurnReactions"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"true"})," 时，关了实时卡的会话不再给消息贴「冲!」/ ✅ 表情"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"suppressResumeSuccessNotice"})}),(0,n.jsxs)(s.td,{children:["设为 ",(0,n.jsx)(s.code,{children:"true"})," 后，飞书不再发送普通的「会话已恢复」成功回执。状态卡仍可更新，远端恢复进度、错误和历史缺失提醒仍会发送。默认 ",(0,n.jsx)(s.code,{children:"false"}),"。"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"receivedReactionEmoji"})," / ",(0,n.jsx)(s.code,{children:"doneReactionEmoji"})]}),(0,n.jsxs)(s.td,{children:["换掉「已收到」/「已完成」表情（飞书 emoji_type），默认 ",(0,n.jsx)(s.code,{children:"GoGoGo"})," / ",(0,n.jsx)(s.code,{children:"DONE"}),"。把两者设成一样，可以避免 CLI 提前判定空闲时过早出现 ✅"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"reactionEventTrigger"})}),(0,n.jsxs)(s.td,{children:["消费飞书消息表情回复事件（",(0,n.jsx)(s.code,{children:"im.message.reaction.created_v1"}),"），默认关闭。可设为 ",(0,n.jsx)(s.code,{children:"true"}),"（接收所有表情）或 ",(0,n.jsx)(s.code,{children:'{"enabled": true, "emojis": ["OK"]}'}),"（仅接收指定大小写敏感的飞书 ",(0,n.jsx)(s.code,{children:"emoji_type"}),"）。只对",(0,n.jsx)(s.strong,{children:"有权限的真人"}),"给",(0,n.jsx)(s.strong,{children:"本 bot 发出的消息"}),"贴表情生效，且仅路由到同一会话所在聊天（群聊或私聊）所属的活跃会话（不新建会话、不复活已关闭会话）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"feedback"})}),(0,n.jsxs)(s.td,{children:["在最终答复卡上收集「结论可用 / 有效推进 / 结论有误」反馈，默认关闭。见下方",(0,n.jsx)(s.a,{href:"#feedback",children:"最终答复反馈"})]})]})]})]}),`
`,(0,n.jsx)(s.p,{children:"Dashboard 的「Bot 配置 → 消息卡片 → 实时卡片按钮」可以直接勾选要显示的按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/img/streaming-card-button-settings.png",alt:"实时卡片按钮配置"})}),`
`,(0,n.jsxs)(s.h3,{id:"答复卡页脚",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#答复卡页脚",children:"#"}),"答复卡页脚"]}),`
`,(0,n.jsxs)(s.p,{children:["页脚是答复卡底部那一行小字：签名、模型、用量、发送给谁、语音按钮等。每一块都能单独开关，可以在 Dashboard「Bot 配置 → 消息卡片」里设置，也可以用 ",(0,n.jsx)(s.code,{children:"/botconfig set <字段> on|off"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/img/reply-footer-settings.png",alt:"Dashboard 中的回复卡片页脚设置"})}),`





















































































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"默认"}),(0,n.jsx)(s.th,{children:"控制什么"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyFooterEnabled"})}),(0,n.jsx)(s.td,{children:"开"}),(0,n.jsx)(s.td,{children:"整个页脚（含分隔线和语音按钮）的总开关"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyFooterBrand"})}),(0,n.jsx)(s.td,{children:"开"}),(0,n.jsxs)(s.td,{children:["品牌签名，仍受 ",(0,n.jsx)(s.code,{children:"brandLabel"})," 和全局签名开关约束"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyFooterConsole"})}),(0,n.jsx)(s.td,{children:"开"}),(0,n.jsx)(s.td,{children:"页脚的平台控制台入口；仅远程访问开启、绑定中心平台且品牌签名显示时出现，关闭不影响远程访问终端能力"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyFooterModel"})}),(0,n.jsx)(s.td,{children:"开"}),(0,n.jsx)(s.td,{children:"最终答复页脚和飞书动态单卡处理中摘要行的模型名、思考强度和后端规格"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyFooterUsage"})}),(0,n.jsx)(s.td,{children:"开"}),(0,n.jsxs)(s.td,{children:["页脚里的用量，只在 ",(0,n.jsx)(s.code,{children:'usageDisplay: "footer"'})," 时显示（或与 ",(0,n.jsx)(s.code,{children:"costDisplay"})," / ",(0,n.jsx)(s.code,{children:"replyFooterTokens"})," / ",(0,n.jsx)(s.code,{children:"replyFooterTemplate"})," 配合）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyFooterTokens"})}),(0,n.jsx)(s.td,{children:"关"}),(0,n.jsxs)(s.td,{children:["在回复页脚展示会话累计 Token 消耗（",(0,n.jsx)(s.code,{children:"累计 ↑… ↓…"}),"）与缓存命中率（",(0,n.jsx)(s.code,{children:"缓存命中 …%"}),"）；独立于 ",(0,n.jsx)(s.code,{children:"usageDisplay"}),"，不泄露上下文占用或账号额度，仍受 ",(0,n.jsx)(s.code,{children:"replyFooterEnabled"})," / ",(0,n.jsx)(s.code,{children:"replyFooterUsage"})," 约束"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyFooterQuotaRemaining"})}),(0,n.jsx)(s.td,{children:"关"}),(0,n.jsxs)(s.td,{children:["将回复页脚的 5h / 7d 账号额度切换为剩余百分比（如 ",(0,n.jsx)(s.code,{children:"5h 剩98% · 7d 剩17%"}),"），替代默认已用百分比"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyFooterQuotaReset"})}),(0,n.jsx)(s.td,{children:"关"}),(0,n.jsxs)(s.td,{children:["在回复页脚的 5h / 7d 账号额度后追加距离下次重置的紧凑倒计时（如 ",(0,n.jsx)(s.code,{children:"5h 2% (4h17m) · 7d 83% (2d)"}),"）；无有效未来重置时间时自动省略"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyFooterTemplate"})}),(0,n.jsx)(s.td,{children:"关（默认布局）"}),(0,n.jsxs)(s.td,{children:["自定义回复页脚模板（≤256 字符），支持 ",(0,n.jsx)(s.code,{children:"{model}"}),"、",(0,n.jsx)(s.code,{children:"{cost}"}),"、",(0,n.jsx)(s.code,{children:"{tokens}"}),"、",(0,n.jsx)(s.code,{children:"{tokensRaw}"}),"、",(0,n.jsx)(s.code,{children:"{inputTokens}"}),"、",(0,n.jsx)(s.code,{children:"{outputTokens}"}),"、",(0,n.jsx)(s.code,{children:"{cacheHit}"}),"、",(0,n.jsx)(s.code,{children:"{cacheHitPct}"}),"、",(0,n.jsx)(s.code,{children:"{context}"}),"、",(0,n.jsx)(s.code,{children:"{quota}"}),"、",(0,n.jsx)(s.code,{children:"{quotaRemaining}"}),"、",(0,n.jsx)(s.code,{children:"{quota5hPct}"}),"、",(0,n.jsx)(s.code,{children:"{quota5hRemainingPct}"}),"、",(0,n.jsx)(s.code,{children:"{quota5hReset}"}),"、",(0,n.jsx)(s.code,{children:"{quota7dPct}"}),"、",(0,n.jsx)(s.code,{children:"{quota7dRemainingPct}"}),"、",(0,n.jsx)(s.code,{children:"{quota7dReset}"}),"、",(0,n.jsx)(s.code,{children:"{credits}"}),"、",(0,n.jsx)(s.code,{children:"{extension}"}),"、",(0,n.jsx)(s.code,{children:"{waiting}"}),"、",(0,n.jsx)(s.code,{children:"{duration}"}),"、",(0,n.jsx)(s.code,{children:"{timing}"}),"、",(0,n.jsx)(s.code,{children:"{usage}"}),"、",(0,n.jsx)(s.code,{children:"{session}"}),"、",(0,n.jsx)(s.code,{children:"{contextSharing}"}),"、",(0,n.jsx)(s.code,{children:"{brand}"}),"、",(0,n.jsx)(s.code,{children:"{console}"}),"、",(0,n.jsx)(s.code,{children:"{extra}"}),"（对应 ",(0,n.jsx)(s.code,{children:"botmux send --footer-extra"}),"）；空值段与空括号自动折叠，收件人固定在末尾"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyFooterRecipients"})}),(0,n.jsx)(s.td,{children:"开"}),(0,n.jsx)(s.td,{children:"「发送给」以及对应的 @ 通知；正文里的 @ 不受影响"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyFooterSession"})}),(0,n.jsx)(s.td,{children:"关"}),(0,n.jsx)(s.td,{children:"会话名；本会话有名字时只显示名字，没有名字时显示会话 ID 前 8 位，发出本会话话题时换回短 ID；没有可用短 ID 时省略"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyFooterContextSharing"})}),(0,n.jsx)(s.td,{children:"开"}),(0,n.jsxs)(s.td,{children:["回复页脚和实时状态卡显示本机器人在本群的漏读提示与历史查阅状态；仅 ",(0,n.jsx)(s.code,{children:"/context-sharing"})," 为 on/strict 时渲染，off 自动隐藏；私聊不显示。该键只控制展示"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyFooterVoice"})}),(0,n.jsx)(s.td,{children:"开"}),(0,n.jsx)(s.td,{children:"配了语音服务时的「语音总结」按钮"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyFooterCompact"})}),(0,n.jsx)(s.td,{children:"关"}),(0,n.jsxs)(s.td,{children:["精简页脚：缩短品牌、耗时和推理强度（medium → med、minimal → min），等待时间改用 ⏳ 符号，会话名或短会话 ID（开启 ",(0,n.jsx)(s.code,{children:"replyFooterSession"})," 时）排在最前，保留 @ 提醒，常规完成不再重复状态；开启耗时显示后，等待超过 5 秒才展示等待时间。授权等待、静默和异常处理不受影响"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"showReplyTiming"})}),(0,n.jsx)(s.td,{children:"关"}),(0,n.jsx)(s.td,{children:"等待和执行耗时；缺少可靠计时时不显示"})]})]})]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"关掉总开关不会清空各项设置，重新打开后恢复原样。所有块都关了或没内容时，整个页脚和分隔线都会省略。"}),`
`,(0,n.jsxs)(s.li,{children:["修改对之后的新答复生效，已发出的卡片不变。手改 ",(0,n.jsx)(s.code,{children:"bots.json"})," 后要重启 daemon。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"feedback",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#feedback",children:"#"}),"最终答复反馈"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"feedback.enabled: true"})," 后，最终答复卡上会出现三个按钮（默认是「结论可用 / 有效推进 / 结论有误」），对应三种固定含义 ",(0,n.jsx)(s.code,{children:"positive / progress / negative"}),"。按钮文字、样式、顺序、点「有误」后的原因选项和说明框都能自定义。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "feedback"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "enabled"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "visibleSemantics"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"positive"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "progress"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "negative"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "buttons"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"key"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "conclusive_usable"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "label"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "结论可用"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "semantic"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "positive"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "style"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "primary"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"key"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "effective_progress"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "label"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "有效推进"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "semantic"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "progress"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "style"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "default"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"key"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "incorrect"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "label"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "结论有误"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "semantic"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "negative"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "style"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "danger"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    ]"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "negativeFollowup"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "reasons"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [{ "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"key"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "wrong_result"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "label"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "结论或结果错误"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }]"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "comment"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"enabled"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "required"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "maxLength"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1000"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:["想让按钮少占地方，可以加 ",(0,n.jsx)(s.code,{children:'"buttonPlacement": "footer"'}),"（和签名同一行）和 ",(0,n.jsx)(s.code,{children:'"buttonVariant": "plain"'}),"（无边框），再给每个按钮配 ",(0,n.jsx)(s.code,{children:"icon"}),"（飞书图标标识，如 ",(0,n.jsx)(s.code,{children:"thumbsup_outlined"}),"）和 ",(0,n.jsx)(s.code,{children:"color"}),"（如 ",(0,n.jsx)(s.code,{children:"green"}),"）。这样按钮只显示图标，手机上也和签名排在一行，选中的那个会带 ✓。"]}),`
`,(0,n.jsxs)(s.p,{children:["可以在 Dashboard「Bot 配置 → 消息卡片 → 最终回答反馈」里可视化编辑，或用 ",(0,n.jsx)(s.code,{children:"/botconfig set feedback '<json>'"}),"。反馈数据默认存在本机的 ",(0,n.jsx)(s.code,{children:"botmux-feedback.sqlite"}),"，Dashboard「反馈分析」页可以查看；想换成 PostgreSQL 或迁移数据，见",(0,n.jsx)(s.a,{href:"/feedback-storage.html",children:"反馈数据存储与迁移"}),"。实现细节见 ",(0,n.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/feedback-capability-current-implementation.md",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.code,{children:"docs/feedback-capability-current-implementation.md"})}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"回复投递与-prompt-注入",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#回复投递与-prompt-注入",children:"#"}),"回复投递与 Prompt 注入"]}),`





































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyDelivery"})}),(0,n.jsxs)(s.td,{children:["最终答复怎么送到飞书。",(0,n.jsx)(s.code,{children:"send"}),"（除 Doubao 外所有 CLI 的默认）：模型自己执行 ",(0,n.jsx)(s.code,{children:"botmux send"}),"；",(0,n.jsx)(s.code,{children:"transcript"}),"（自动转发最终回复，默认关闭，按需显式开启；Doubao 默认开启）：botmux 从 CLI 的会话记录里自动取本轮最后的回答发出去。见下方说明"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"senderTag"})}),(0,n.jsxs)(s.td,{children:["默认开启：每条转给 CLI 的消息都带一个 ",(0,n.jsx)(s.code,{children:"<sender ... />"})," 标签，告诉模型是谁在说话。只有写 ",(0,n.jsx)(s.code,{children:"false"})," 才关闭"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"senderTagHideEmail"})}),(0,n.jsxs)(s.td,{children:["默认关闭。开启后 ",(0,n.jsx)(s.code,{children:"<sender>"})," 标签里不带邮箱，姓名和 ID 保留"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"hideLocalAddresses"})}),(0,n.jsxs)(s.td,{children:["默认关闭：模型回复原样发到飞书。开启后把开发机路径和本机服务地址挡在回复外。见下方",(0,n.jsx)(s.a,{href:"#hide-local-addresses",children:"隐藏开发机地址"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"promptInjection"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:'"default"'}),"（默认）或 ",(0,n.jsx)(s.code,{children:'"none"'}),"。",(0,n.jsx)(s.code,{children:"none"})," 是零注入模式：botmux 不加任何系统提示和提醒，只传任务原文和附件，并自动回传最终答复。见下方说明"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"topicUnavailablePolicy"})}),(0,n.jsxs)(s.td,{children:["原话题被删除或不可用时怎么办。见",(0,n.jsx)(s.a,{href:"/topic-unavailable-policy.html",children:"原话题不可用策略"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"turnResults"})}),(0,n.jsxs)(s.td,{children:["提供每一轮的结构化结果，供外部系统读取。见",(0,n.jsx)(s.a,{href:"/turn-results.html",children:"单轮结果"})]})]})]})]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsxs)(s.p,{children:["Claude Code 在本地后端且已安装 ",(0,n.jsx)(s.code,{children:"UserPromptSubmit"})," hook 时，默认通过 hook 注入每轮上下文（输入框只保留消息本身；零注入、远端后端、非回环沙盒或未安装 hook 时自动回退内联）。旧配置中已有的 ",(0,n.jsx)(s.code,{children:"envelopeInjection"})," 字段会被兼容忽略，不会引起解析报错。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"codex-空答复补交",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#codex-空答复补交",children:"#"}),"Codex 空答复补交"]}),`
`,(0,n.jsx)(s.p,{children:"在需要试点的机器人条目中同时启用以下两个字段，然后重新加载该机器人。设置对新受理的消息生效。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "durableImReplies"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "imEmptyReplyRecovery"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"durableImReplies"})," 为应答消息保留投递回执。",(0,n.jsx)(s.code,{children:"imEmptyReplyRecovery"})," 默认关闭。开启后，如果 Codex 在真人私聊或群内明确 @ 机器人的回合以空正文结束，Botmux 会先检查原答复是否已送达或正在投递。原生记录里有完整、归属明确的最终文字时，Botmux 可以向原话题补交一次。只有进展时，消息会标明缺少完整答复，交付状态保持未完成。补交只处理已有结果，原任务的业务操作只执行原来那一次。用户进入下一轮、原投递结果未知或后台任务仍在运行时，Botmux 会跳过自动补发。"]}),`
`,(0,n.jsxs)(s.p,{children:["补交原文和列出已验证的进展都无需配置模型。需要模型为多条进展排序时，可使用该机器人专用的本地模型代理。配置放在 ",(0,n.jsx)(s.code,{children:"<dataDir>/im-delivery-model-proxy/<larkAppId>/"}),"。代理监听 ",(0,n.jsx)(s.code,{children:"127.0.0.1"}),"，",(0,n.jsx)(s.code,{children:"config.json"})," 只允许该客户端访问 ",(0,n.jsx)(s.code,{children:"im-delivery-<larkAppId>"}),"，指向原轮模型，",(0,n.jsx)(s.code,{children:"client-token"})," 存放对应的私有凭据。两个文件的权限设为 ",(0,n.jsx)(s.code,{children:"0600"}),"。"]}),`
`,(0,n.jsxs)(s.h3,{id:"自动转发最终回复replydelivery-transcript",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动转发最终回复replydelivery-transcript",children:"#"}),"自动转发最终回复（",(0,n.jsx)(s.code,{children:'replyDelivery: "transcript"'}),"）"]}),`
`,(0,n.jsxs)(s.p,{children:["除 Doubao 外，所有 CLI 默认都是 ",(0,n.jsx)(s.code,{children:"send"}),"（模型自己执行 ",(0,n.jsx)(s.code,{children:"botmux send"})," 把答复发到飞书）；Doubao 默认是 ",(0,n.jsx)(s.code,{children:"transcript"}),"（它的工具命令跑在账号级常驻进程里，模型自己 ",(0,n.jsx)(s.code,{children:"botmux send"})," 容易发错话题，详见",(0,n.jsx)(s.a,{href:"/adapters.html",children:"多 CLI 适配器"}),"）。"]}),`
`,(0,n.jsxs)(s.p,{children:["对支持读取会话记录的 CLI，你可以按需显式开启「自动转发最终回复」（",(0,n.jsx)(s.code,{children:'replyDelivery: "transcript"'}),"）：开启后，botmux 自动从 CLI 的会话记录里取本轮最后一段回答发到飞书，模型直接作答即可，不用自己执行 ",(0,n.jsx)(s.code,{children:"botmux send"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"开启后有三个变化："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["系统提示改成由 botmux 自动转发最终回复，不再把 ",(0,n.jsx)(s.code,{children:"botmux send"})," 当作必填回复通道，也不禁止发进度更新或确认消息。仅在多 bot 协作提示里保留如何用 ",(0,n.jsx)(s.code,{children:"botmux send --mention"})," / ",(0,n.jsx)(s.code,{children:"--mention-back"})," 回复和 @ 别的 bot；附件、卡片、跨群等用法留在内置 ",(0,n.jsx)(s.code,{children:"botmux-send"})," skill 按需查阅。"]}),`
`,(0,n.jsxs)(s.li,{children:["每轮不再附带 ",(0,n.jsx)(s.code,{children:"<botmux_reminder>"})," 提醒。"]}),`
`,(0,n.jsxs)(s.li,{children:["私聊，或只有管理员和这个 bot 的 1 对 1 群里，消息不再包 ",(0,n.jsx)(s.code,{children:"<user_message>"})," 壳和 ",(0,n.jsx)(s.code,{children:"<sender/>"})," 标签，模型看到的就是原文。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["支持的 CLI：Claude Code、Codex、TraeX、CoCo、Hermes、MTR、Pi、Oh My Pi、ebsd、Grok、Cursor、Doubao。其余 CLI（如 Antigravity、OpenCode、Relay、codex-app）不支持开启；Antigravity 只在零注入模式下采集回答，显式设置会被拒绝。如果写好 ",(0,n.jsx)(s.code,{children:"transcript"})," 后又把 CLI 换成不支持的，运行时自动回到 ",(0,n.jsx)(s.code,{children:"send"}),"，不会丢答复。",(0,n.jsx)(s.code,{children:'sandbox: "scratch"'})," 下只有 Claude Code、Codex、TraeX 的会话记录在宿主侧读得到，其余 CLI 在 scratch 下运行时回到 ",(0,n.jsx)(s.code,{children:"send"}),"（Cursor、Doubao 显式设置 ",(0,n.jsx)(s.code,{children:"transcript"})," 会被拒）；",(0,n.jsx)(s.code,{children:"oncall"})," 沙盒下 Hermes 例外：它的适配器没有把 ",(0,n.jsx)(s.code,{children:"~/.hermes/state.db"})," 挂载到宿主，运行时同样回落 ",(0,n.jsx)(s.code,{children:"send"}),"；其它 CLI 的 oncall 沙盒不受影响。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"开启方式"}),"："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Dashboard"}),"：进入「Bot 配置 → 高级 → 回复投递」，打开「自动转发最终回复」开关（开启会写入 ",(0,n.jsx)(s.code,{children:'replyDelivery: "transcript"'}),"，关闭会写入 ",(0,n.jsx)(s.code,{children:'replyDelivery: "send"'}),"；当前 CLI 或沙盒不支持时开关是灰的）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"bots.json"})}),"：在对应 bot 配置项里显式写："]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{ "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"replyDelivery"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "transcript"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]})})})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"飞书命令"}),"："]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"/botconfig set replyDelivery transcript   # 开启自动转发最终回复"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"/botconfig set replyDelivery send         # 显式使用 botmux send（Doubao 不推荐）"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"/botconfig unset replyDelivery            # 回到该 CLI 的默认（除 Doubao 外为 send）"})})]})})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["改了 ",(0,n.jsx)(s.code,{children:"replyDelivery"})," 后，每轮的提醒和外壳从下一轮起变化；系统提示和最终回复的转发方式跟着 CLI 进程走，",(0,n.jsx)(s.code,{children:"/restart"})," 或会话重新拉起 CLI 后才换。daemon 重启后接回仍在运行的 CLI（tmux 等持久后端）时，沿用这个 CLI 启动时的方式。"]}),`
`,(0,n.jsxs)(s.li,{children:["从 v3.59.25–v3.59.29 升级到默认改回 ",(0,n.jsx)(s.code,{children:"send"})," 的版本后：未显式配置 ",(0,n.jsx)(s.code,{children:"replyDelivery"})," 的 bot，新建会话或 ",(0,n.jsx)(s.code,{children:"/restart"})," 后回到 ",(0,n.jsx)(s.code,{children:"send"}),"；已在跑、未重新拉起的持久终端继续沿用启动时的模式，不丢回复。显式写了 ",(0,n.jsx)(s.code,{children:'"transcript"'})," 的 bot 照常保持开启。"]}),`
`,(0,n.jsxs)(s.li,{children:["旧版 pane 没有启动快照时，首次重连推断出的兼容值会冻结到会话记录；后续 daemon 重连不再跟随 live 配置变化，切换 CLI 时才重算。若在首次升级重连",(0,n.jsx)(s.strong,{children:"之前"}),"就已编辑 ",(0,n.jsx)(s.code,{children:"replyDelivery"}),"、但还没重启 CLI，历史配置没有证据可精确还原，请主动 ",(0,n.jsx)(s.code,{children:"/restart"})," 一次，让提示与转发门控统一到新配置。"]}),`
`,(0,n.jsxs)(s.li,{children:["bot 之间协作不变：要回复或 @ 别的 bot 协作、派活、回报，仍然用 ",(0,n.jsx)(s.code,{children:"botmux send --mention"}),"（或 ",(0,n.jsx)(s.code,{children:"--mention-back"}),"），最终回复卡不会自动 @ 对方 bot。"]}),`
`,(0,n.jsxs)(s.li,{children:["静默定时任务不变：它的最终回复从来不发到群里，满足通知条件时仍由模型 ",(0,n.jsx)(s.code,{children:"botmux send"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["代价：1 对 1 会话没有了 ",(0,n.jsx)(s.code,{children:"<user_message>"})," / ",(0,n.jsx)(s.code,{children:"<sender>"})," 结构，",(0,n.jsx)(s.code,{children:"/adopt"})," 不再按内容把它认作 botmux 自己的会话（按会话 ID 排除仍然生效）。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"关掉发言人标签sendertag-false",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关掉发言人标签sendertag-false",children:"#"}),"关掉发言人标签（",(0,n.jsx)(s.code,{children:"senderTag: false"}),"）"]}),`
`,(0,n.jsx)(s.p,{children:"关掉后模型就不知道是谁在说话了：多人会话里分不清发言人，也没法按人称呼。适合会把标签内容抄进回复的 CLI，或不想把每条消息的身份写进 CLI 记录的场景。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"/botconfig set senderTag off"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"/botconfig set senderTag on"})})]})})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"从下一轮生效，不改已排队的消息和历史。"}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"botmux send --mention-back"}),"（@ 回本轮发消息的人）不受影响，它用的是 daemon 自己记录的触发人。"]}),`
`,(0,n.jsxs)(s.li,{children:["代价：Dashboard 的会话洞察没法再从标签判断发言人类型，",(0,n.jsx)(s.code,{children:"/adopt"})," 识别 botmux 会话时少了一条线索。"]}),`
`,(0,n.jsx)(s.li,{children:"Dashboard 里「发言人标签」开关改的就是这个字段。"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"hide-local-addresses",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hide-local-addresses",children:"#"}),"隐藏开发机地址（",(0,n.jsx)(s.code,{children:"hideLocalAddresses"}),"）"]}),`
`,(0,n.jsx)(s.p,{children:"飞书用户在自己的客户端里看回复，打不开开发机上的文件和本机服务。bot 给别人用时可以打开这个开关；只给自己用、需要在回复里看到排障路径的保持默认关闭。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"/botconfig set hideLocalAddresses on"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"/botconfig set hideLocalAddresses off"})})]})})}),`
`,(0,n.jsx)(s.p,{children:"默认关闭时，回复和卡片原样发出，提示里也不加相关规则。开启后："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["模型的回复（",(0,n.jsx)(s.code,{children:"botmux send"}),"、自动转发的最终答复、动态单卡、思考过程消息、文档评论回复）发到飞书前，开发机上的绝对路径、",(0,n.jsx)(s.code,{children:"file://"})," 这类本地协议和本机服务地址会被替换：工作目录里的源码换成仓库相对路径，其它换成「【内部文件】」；技能链接只保留名称。",(0,n.jsx)(s.code,{children:"/dev/null"}),"、",(0,n.jsx)(s.code,{children:"/proc"})," 这类不指向用户文件的系统路径保留。"]}),`
`,(0,n.jsx)(s.li,{children:"系统提示里加一条完整规则（每个会话一次），每轮提醒里加一句，要求模型不放这类地址，文件改用附件或真实可访问的链接。"}),`
`,(0,n.jsxs)(s.li,{children:["卡片按钮或链接指向本机地址时整条拒发，模型会收到 ",(0,n.jsx)(s.code,{children:"LOCAL_ADDRESS_OUTBOUND_REJECTED"}),"；botmux 自己生成的 Web 终端、Dashboard 链接照常发送。"]}),`
`,(0,n.jsx)(s.li,{children:"回复处理和每轮提醒立即生效；系统提示里的完整规则从下一个新会话起生效。"}),`
`,(0,n.jsx)(s.li,{children:"Dashboard「Bot 配置 → 消息卡片 → 开发机地址」里的开关改的就是这个字段。"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"zero-prompt-injection",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zero-prompt-injection",children:"#"}),"零注入模式（",(0,n.jsx)(s.code,{children:'promptInjection: "none"'}),"）"]}),`
`,(0,n.jsx)(s.p,{children:"适合「主 bot 派活、子 bot 专心执行」的多 Agent 流水线，或者你就是不想让 botmux 往 prompt 里加任何东西。"}),`
`,(0,n.jsx)(s.p,{children:"开启方式："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"Dashboard：「Bot 配置 → 高级」里开启「零注入」。"}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"bots.json"}),"：在对应 bot 上写 ",(0,n.jsx)(s.code,{children:'"promptInjection": "none"'}),"；改回 ",(0,n.jsx)(s.code,{children:'"default"'})," 或删掉字段就恢复。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"存量会话有两种更新入口，目标模式都在提交前的确认窗里列出："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"单个 Bot"}),"：在「Bot 配置 → 高级 → 零注入」里点「应用到存量会话」，目标模式取该 Bot 已保存的模式。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Agent 范围"}),"：由 Agent 统一管理零注入时，在「Agent 配置 → 零注入」保存并同步后，点同一按钮一次性更新该 Agent 关联且已同步的所有 Bot。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"提交前有确认窗列出范围与目标模式。单个 Bot / Agent 入口由服务端按最新保存配置重新解析范围并与确认快照核对，模式或关联范围变化时要求重新确认。运行中的会话在任务和回复完成后冷更新并续接原生会话；休眠和关闭的会话保存新模式，人工暂停保持暂停。结果按 Bot 和会话展示，单个 Bot 离线或在更新期间被移除只标记该 Bot 失败、不影响其他 Bot 的进度；更新请求持久保存，daemon 重启后继续处理。切换影响后续输入，原生会话历史仍保留；新会话使用 Bot 默认配置。"}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"升级迁移"}),"：「Bot 配置」页顶部原有的全局 / 多选批量入口（可在操作时临时选择模式、不改新会话默认）及其 ",(0,n.jsx)(s.code,{children:"{mode}"})," / ",(0,n.jsx)(s.code,{children:"{mode,botIds}"})," 请求形态已移除，旧 Dashboard 标签页或自定义调用方发送这类请求会收到 400。需要批量更新存量会话时，先在各 Bot（或统一管理零注入的 Agent）上保存目标模式，再用上面的单个 Bot / Agent 入口「应用到存量会话」；该目标模式同时是这些 Bot 新会话的默认模式，不再支持只对存量会话生效的一次性临时模式。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"开启后："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"只传任务原文和附件"}),"：不加 botmux 的系统提示、每轮提醒、身份信息、角色、白板、记忆和技能目录。CLI 自己的系统提示和项目里的 ",(0,n.jsx)(s.code,{children:"AGENTS.md"})," 照常由 CLI 处理。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"自动回传答复"}),"：从 CLI 的会话记录里取最终答复发回飞书，默认 @ 本轮发任务的人；答复里点名群里其它 bot（如 ",(0,n.jsx)(s.code,{children:"@Reviewer"}),"）会自动换成真正的飞书 @。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"支持的 CLI"}),"：Claude Code、Codex、TraeX、CoCo、Hermes、MTR、Pi、Oh My Pi、ebsd、Grok、Cursor、Doubao、Antigravity。后端限本机的 tmux / pty / zellij / herdr / zmx / hc（Antigravity 不支持 zmx）；Cursor、Antigravity 不支持 ",(0,n.jsx)(s.code,{children:"scratch"})," 沙盒；Hermes 不支持 ",(0,n.jsx)(s.code,{children:"oncall"})," 沙盒（",(0,n.jsx)(s.code,{children:"~/.hermes/state.db"})," 未挂载到宿主）。暂不支持远端后端和 v3 工作流。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["技术细节见 ",(0,n.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/docs/zero-prompt-injection.md",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.code,{children:"docs/zero-prompt-injection.md"})}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"session-tag",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#session-tag",children:"#"}),"会话归属标签卡（",(0,n.jsx)(s.code,{children:"sessionTag"}),"）"]}),`
`,(0,n.jsxs)(s.p,{children:["默认关闭。只有显式写 ",(0,n.jsx)(s.code,{children:'"enabled": true'}),"，新会话首次启动 CLI 时才会执行 ",(0,n.jsx)(s.code,{children:"optionsCommand"}),"、发送归属标签卡；resume、daemon 重启恢复和 adopt 不会重新取选项。也可以在 Dashboard「Bot 配置 → 消息卡片 → 会话归属标签卡」里编辑开关、命令和超时。群聊 ",(0,n.jsx)(s.code,{children:"/config"})," 不能修改这些可执行命令路径或开关。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sessionTag"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "enabled"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "optionsCommand"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "python3 /opt/session_tag.py options"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "submitCommand"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "python3 /opt/session_tag.py submit"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "timeoutMs"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 5000"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "relatedTopicsHint"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:["两条命令的执行方式同 ",(0,n.jsx)(s.a,{href:"/hooks.html",children:"Hooks"}),"：不经 shell、只带最小环境变量、不含应用密钥，stdin 是 JSON，超时杀整个进程组。",(0,n.jsx)(s.code,{children:"timeoutMs"})," 默认 5000，上限 60000。关闭时会保留命令草稿；启用时两条命令都必填。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"optionsCommand"})," 的 stdin：",(0,n.jsx)(s.code,{children:'{ "event", "session_id", "lark_app_id", "chat_id", "root_message_id", "scope", "owner_open_id", "working_dir", "title" }'}),"；stdout 必须恰好是一个 JSON 对象。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"submitCommand"})," 另收 ",(0,n.jsx)(s.code,{children:'"selection": { "path": ["一级值", "二级值（可选）"], "toggles": { "<key>": true } }'})," 和递增的 ",(0,n.jsx)(s.code,{children:'"seq"'}),"。空 ",(0,n.jsx)(s.code,{children:"path"})," 表示清空；",(0,n.jsx)(s.code,{children:"submittedSeq"})," 用来记录已送达进度，失败会退避重试，daemon 重启后会补交未送达选择。"]}),`
`,(0,n.jsx)(s.li,{children:"卡片最多两级，另有开关按钮；一级推荐项置顶并标 ⭐，末尾固定「不选 / 清空」。最多 60 个一级项、每项 40 个子项、子项总计 400 个、6 个开关。"}),`
`,(0,n.jsx)(s.li,{children:"选项命令失败、超时或输出非法时只记录警告，不发卡，也不阻塞会话启动。提交按会话串行，只保留最新待提交状态。"}),`
`,(0,n.jsx)(s.li,{children:"只有会话发起人或对该群有操作权限的人能改。卡片带会话 id 和 nonce；旧卡或其他会话的回调会被拒绝。"}),`
`,(0,n.jsxs)(s.li,{children:["卡片 id、选项快照、选择和提交进度都存在会话记录里，回调不重新执行 ",(0,n.jsx)(s.code,{children:"optionsCommand"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["超过 14 天编辑窗口或原卡撤回后会标记 ",(0,n.jsx)(s.code,{children:"cardExpired"}),"。发送 ",(0,n.jsx)(s.code,{children:"/tag resend"})," 可用原快照重发新卡并轮换 nonce；",(0,n.jsx)(s.code,{children:"/tag"})," 或 ",(0,n.jsx)(s.code,{children:"/tag status"})," 查询，",(0,n.jsx)(s.code,{children:"/tag clear"})," 清空；有提交正在执行时 clear 会提示稍后再试。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"选项输出示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "title"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "选择会话归属"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "note"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "不选可留空"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "placeholder"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "选一项"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "options"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    {"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "value"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "proj-a"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "text"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "核心服务性能优化"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "recommended"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "children"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [{ "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"value"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "proj-a-cache"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "text"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "缓存路径"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }]"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  ]"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "toggles"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [{ "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"key"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "security"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "text"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "安全检查"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "default"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }]"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:["会话内可运行 ",(0,n.jsx)(s.code,{children:"botmux tag get"})," 查看实时只读结果，或 ",(0,n.jsx)(s.code,{children:"botmux tag get --json"})," 取 JSON。CLI 启动环境另有 ",(0,n.jsx)(s.code,{children:"BOTMUX_SESSION_TAG_PATH"}),"，值是选择路径的 JSON 数组，例如 ",(0,n.jsx)(s.code,{children:'["proj-a","proj-a-cache"]'}),"；它在下一次 CLI 启动时按快照更新，没有选择时不设置，",(0,n.jsx)(s.code,{children:'promptInjection: "none"'})," 时清空。"]}),`
`,(0,n.jsxs)(s.p,{children:["已建立的话题索引会同步这个选择路径。",(0,n.jsx)(s.code,{children:"botmux topic search --tag proj-a"})," 不带关键词时按最近活跃时间列出 ",(0,n.jsx)(s.code,{children:"proj-a"})," 及其子路径下的话题；加 ",(0,n.jsx)(s.code,{children:"--exact-tag"})," 只保留完整路径完全相同的话题，加 ",(0,n.jsx)(s.code,{children:"--exclude-anchor <anchor>"})," 排除当前话题。也可以同时提供正文关键词以及 ",(0,n.jsx)(s.code,{children:"--since"}),"、",(0,n.jsx)(s.code,{children:"--until"}),"、",(0,n.jsx)(s.code,{children:"--bot"}),"、",(0,n.jsx)(s.code,{children:"--limit"}),"、",(0,n.jsx)(s.code,{children:"--format"}),"。权限域过滤仍然先生效，标签不会扩大可见范围。"]}),`
`,(0,n.jsxs)(s.p,{children:["关联话题目录提示默认关闭。只有同时显式设置 ",(0,n.jsx)(s.code,{children:'"enabled": true'})," 和 ",(0,n.jsx)(s.code,{children:'"relatedTopicsHint": true'}),"，才会在新会话首轮或标签首次设置、变更后的下一轮尝试注入一次。目录最多 5 条、整块最多 1200 字，只含标题、anchor、open/closed 状态和最近活跃时间，不含历史正文；需要详情时再按提示运行 ",(0,n.jsx)(s.code,{children:"botmux topic show"})," 或 ",(0,n.jsx)(s.code,{children:"botmux topic search"}),"。它低于白板、发送者、提及等核心块的优先级，空间不足会先减条数再整块省略。",(0,n.jsx)(s.code,{children:'promptInjection: "none"'}),"、会议接收会话和不可见权限域一律跳过；无论是否开启个人助理模式，带 ",(0,n.jsx)(s.code,{children:"assistantOwnerOpenId"})," 的私有会话都只对相同 owner 的当前会话可见，个人助理模式还要求当前会话必须有 owner，并只查同一 ",(0,n.jsx)(s.code,{children:"assistantOwnerOpenId"})," 的话题。该开关在 Dashboard「Bot 配置 → 消息卡片 → 会话归属标签卡」Section 内（命令与超时下方的「关联话题目录提示」），需先启用上方的标签卡总开关；也可以直接在 ",(0,n.jsx)(s.code,{children:"bots.json"})," 配置。"]}),`
`,(0,n.jsxs)(s.h2,{id:"主动开工",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主动开工",children:"#"}),"主动开工"]}),`
`,(0,n.jsx)(s.p,{children:"默认 bot 只在被 @ 时才开工。下面这些字段让它主动一点，都可以在 Dashboard「Bot 配置 → 常用 → 默认工作目录」下的「主动开工」里设置。"}),`









































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"autoStartOnNewTopic"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"true"})," 时，话题群里每个新话题的第一条消息不用 @ 也自动开工（普通群无效）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"autoStartOnGroupJoin"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"true"})," 时，bot 被拉进一个有管理员在的新群就自动开工。需要在飞书开放平台给应用订阅 ",(0,n.jsx)(s.code,{children:"im.chat.member.bot.added_v1"})," 事件"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"autoStartOnGroupJoinPrompt"})}),(0,n.jsx)(s.td,{children:"入群自动开工时的第一轮任务。不填时，bot 会先看看群里的上下文；没人派活就报告自己已就绪"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"autoStartOnGroupJoinSeed"})}),(0,n.jsx)(s.td,{children:"入群时先发的那条开场消息的文字，不填用内置文案"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"autoStartOnGroupJoinGateRequired"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"true"})," 时，入群自动开工还必须有一条匹配的 ",(0,n.jsx)(s.code,{children:"chat.bot_added"})," 同步 ",(0,n.jsx)(s.a,{href:"/hooks.html",children:"Hook"})," 明确放行，否则静默不开工。适合只让特定的群自动开工"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"autoStartOnGroupJoinAnchor"})}),(0,n.jsxs)(s.td,{children:["普通群里入群会话挂在哪。默认 ",(0,n.jsx)(s.code,{children:'"reply-mode"'}),"，跟随群的回复模式；",(0,n.jsx)(s.code,{children:'"latest-message"'})," 时不发开场消息，直接在群里最新一条已有消息（跳过系统消息、已撤回消息和本 bot 自己的消息）的话题里开会话，适合外部平台先发一条上下文消息再拉 bot 的群。没有可用消息或读取失败时按默认处理。话题群和 ",(0,n.jsx)(s.code,{children:"new-topic"})," 模式不受影响。若要锚定其他机器人发的消息（如平台卡片），还需授权 ",(0,n.jsx)(s.code,{children:"im:message.group_msg.include_bot:read"}),"，否则列表里只有用户消息"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"autoStartExcludedChats"})}),(0,n.jsx)(s.td,{children:"这些群里不自动开工（入群和新话题都算），被 @ 时照常响应"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"groupJoinCommandEnabled"})," / ",(0,n.jsx)(s.code,{children:"groupJoinCommand"})]}),(0,n.jsxs)(s.td,{children:["被拉进任意群时，直接在本机执行一条命令，不起会话、不经过模型。和 ",(0,n.jsx)(s.code,{children:"autoStartOnGroupJoin"})," 互不影响，也不要求群里有管理员。同样需要订阅 ",(0,n.jsx)(s.code,{children:"im.chat.member.bot.added_v1"})]})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"groupJoinCommand"})," 的执行方式和 ",(0,n.jsx)(s.a,{href:"/hooks.html",children:"Hooks"})," 一样："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["不经过 shell，要用管道、重定向就写成 ",(0,n.jsx)(s.code,{children:"bash -c '…'"}),"；只带最少的环境变量（不含应用密钥）。"]}),`
`,(0,n.jsxs)(s.li,{children:["stdin 收到 JSON：",(0,n.jsx)(s.code,{children:'{event:"chat.bot_added", larkAppId, chatId, operatorOpenId, emittedAt}'}),"；也可以读环境变量 ",(0,n.jsx)(s.code,{children:"BOTMUX_JOIN_CHAT_ID"})," / ",(0,n.jsx)(s.code,{children:"BOTMUX_JOIN_LARK_APP_ID"})," / ",(0,n.jsx)(s.code,{children:"BOTMUX_JOIN_OPERATOR_OPEN_ID"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"10 分钟没结束会被强制结束。"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"welcome-message",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#welcome-message",children:"#"}),"上线欢迎语（",(0,n.jsx)(s.code,{children:"welcomeMessage"}),"）"]}),`
`,(0,n.jsxs)(s.p,{children:["填一段文字，机器人首次成功上线后会私聊主管理员（见 ",(0,n.jsx)(s.code,{children:"ownerOpenId"}),"）一次。用 ",(0,n.jsx)(s.code,{children:"botmux setup add"})," / ",(0,n.jsx)(s.code,{children:"botmux setup edit"})," 的 ",(0,n.jsx)(s.code,{children:'--welcome-message "…"'})," 或 ",(0,n.jsx)(s.code,{children:"--welcome-message-file <文件>"})," 设置，edit 传 ",(0,n.jsx)(s.code,{children:"--welcome-message -"})," 清空；Dashboard 里暂时不能改。",(0,n.jsx)(s.code,{children:"--welcome-message"})," 的值始终按原文发送，以 ",(0,n.jsx)(s.code,{children:"@"})," 开头也不会当成文件路径。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["发送记录在 daemon 数据目录的 ",(0,n.jsx)(s.code,{children:"welcome-sent/<AppID>.json"}),"，发过之后重启不再发，改欢迎语内容也不会重发。删掉这个文件可以让它重发，但距上次发送不到 1 小时的会被飞书去重。"]}),`
`,(0,n.jsx)(s.li,{children:"发送失败、还解析不到主管理员时不影响启动，下次启动重试。"}),`
`,(0,n.jsxs)(s.li,{children:["core-only（",(0,n.jsx)(s.code,{children:"apiOnly"}),"）bot 和多副本部署（",(0,n.jsx)(s.code,{children:"BOTMUX_COORDINATION_MODE=primary"}),"，各副本不共享发送记录）不发送，daemon 日志里会写明原因。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"message-listener",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#message-listener",children:"#"}),"群消息监听"]}),`
`,(0,n.jsxs)(s.p,{children:["让 bot 盯住群里的消息：符合条件的消息不用 @ 也会自动拉起一个会话去处理。典型用途是",(0,n.jsx)(s.strong,{children:"告警处理"}),"：监控系统本来就有自己的机器人往群里发告警，把 bot 拉进这个群、开启监听，每条告警都会自动开工排查，不用另外接 ",(0,n.jsx)(s.a,{href:"/webhook.html",children:"Webhook"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"推荐在 Dashboard「消息监听」页配置："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"全局监听设置"}),"：一套规则，默认应用到这个 bot 加入的所有群，以后新加入的群也自动生效。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"群聊监听设置"}),"：每个群可以选「使用全局设置」「关闭消息监听」或「自定义消息设置」。"]}),`
`,(0,n.jsxs)(s.li,{children:["可以",(0,n.jsx)(s.strong,{children:"预览"}),"最近 24 小时会命中哪些消息，也可以",(0,n.jsx)(s.strong,{children:"试运行"}),"（会在群里真实回复）。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["对应 ",(0,n.jsx)(s.code,{children:"bots.json"})," 里的两个字段："]}),`

















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"globalMessageListener"})}),(0,n.jsx)(s.td,{children:"全局规则，内容是下面的监听配置"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"groupMessageListenerOverrides"})}),(0,n.jsxs)(s.td,{children:["按群的例外，键是 ",(0,n.jsx)(s.code,{children:"chat_id"}),"。值为 ",(0,n.jsx)(s.code,{children:'{ "mode": "disabled" }'}),"（这个群不监听）或 ",(0,n.jsx)(s.code,{children:'{ "mode": "custom", "listener": { ...监听配置 } }'}),"（这个群用自己的规则）"]})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:["旧字段 ",(0,n.jsx)(s.code,{children:"messageListeners"}),"（键为 ",(0,n.jsx)(s.code,{children:"chat_id"}),"）仍能读，会被当作按群的自定义规则。"]}),`
`,(0,n.jsx)(s.p,{children:"一条监听配置包括："}),`

















































































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"enabled"})}),(0,n.jsxs)(s.td,{children:["是否启用。启用时 ",(0,n.jsx)(s.code,{children:"prompt"})," 必填"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"prompt"})}),(0,n.jsx)(s.td,{children:"告诉 bot 哪些消息要处理、怎么回复"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"name"})}),(0,n.jsx)(s.td,{children:"监听名称（可选），在 Dashboard 里显示"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyCardTitle"})}),(0,n.jsx)(s.td,{children:"回复卡片标题（可选）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"workingDir"})}),(0,n.jsx)(s.td,{children:"拉起的会话用哪个目录（可选），不填用 bot 默认目录"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replyPolicy.mode"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"thread"}),"（默认）：在命中消息下面开话题回复；",(0,n.jsx)(s.code,{children:"chat"}),"：直接回在群里"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"autoCloseAfterCompletion"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"true"})," 时任务成功完成后自动关闭这个会话"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"senderPolicy.mode"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"all_except_excluded"}),"（默认）：处理所有发送者，只排除指定的人；",(0,n.jsx)(s.code,{children:"include_only"}),"：只处理 ",(0,n.jsx)(s.code,{children:"includeSenderOpenIds"})," 里的人"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"senderPolicy.includeSenderTypes"})}),(0,n.jsxs)(s.td,{children:["监听哪类发送者：",(0,n.jsx)(s.code,{children:'["user"]'}),"、",(0,n.jsx)(s.code,{children:'["bot"]'})," 或两者都要。",(0,n.jsxs)(s.strong,{children:["监听告警机器人一定要包含 ",(0,n.jsx)(s.code,{children:'"bot"'})]})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"senderPolicy.includeSenderOpenIds"})," / ",(0,n.jsx)(s.code,{children:"excludeSenderOpenIds"})]}),(0,n.jsxs)(s.td,{children:["按 ",(0,n.jsx)(s.code,{children:"open_id"})," 精确指定要 / 不要的发送者"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"senderPolicy.excludeSelf"})}),(0,n.jsxs)(s.td,{children:["默认 ",(0,n.jsx)(s.code,{children:"true"}),"，总是忽略 bot 自己发的消息，防止自己触发自己"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"messagePolicy.includeMsgTypes"})}),(0,n.jsxs)(s.td,{children:["监听哪些消息类型，默认文本和富文本（",(0,n.jsx)(s.code,{children:"post"}),"）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"contentPolicy.includeKeywords"})}),(0,n.jsx)(s.td,{children:"关键词过滤，不区分大小写的子串匹配"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"contentPolicy.excludeKeywords"})}),(0,n.jsxs)(s.td,{children:["排除关键词硬过滤：命中任意词即跳过该消息，大小写不敏感子串匹配；优先于正向关键词和真实 @ 身份，不受 ",(0,n.jsx)(s.code,{children:"matchMode"})," 影响；缺省或空列表不排除"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"contentPolicy.includeMentionedOpenIds"})}),(0,n.jsxs)(s.td,{children:["按消息里真实 @ 了谁来匹配（",(0,n.jsx)(s.code,{children:"ou_xxx"}),"，本应用视角的 open_id）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"contentPolicy.matchMode"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"any"}),"（默认）任一条件命中即可；",(0,n.jsx)(s.code,{children:"all"})," 要求全部命中"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"contentPolicy.resolveDocumentTitles"})}),(0,n.jsxs)(s.td,{children:["默认 ",(0,n.jsx)(s.code,{children:"false"}),"。关键词没命中时，再用 bot 身份查一下消息里飞书文档链接的",(0,n.jsx)(s.strong,{children:"标题"}),"来匹配（不读正文）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"precheck"})}),(0,n.jsxs)(s.td,{children:["可选的本地入站预检钩子，只能直接写在 ",(0,n.jsx)(s.code,{children:"bots.json"}),"，Dashboard/IPC 不能新增、修改或清除；详见下文"]})]})]})]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "globalMessageListener"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "enabled"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "name"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "告警监听"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "prompt"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "群里每条告警都是线上事件。定位受影响服务、给出初步排查方向；确认是误报就说明理由。"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "senderPolicy"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"mode"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "all_except_excluded"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "includeSenderTypes"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"bot"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"] }"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "groupMessageListenerOverrides"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "oc_xxx_chat"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"mode"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "disabled"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsx)(s.p,{children:"要知道的几点："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"只看群里的顶层消息"}),"：已有话题里的回复不处理；直接 @ bot 的消息走普通 @ 流程，不会重复触发。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"每条命中的消息各拉起一个会话"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"最长约 30 秒延迟"}),"：飞书会实时推送一部分消息；其它机器人发的、以及没 @ bot 的消息，靠每 30 秒一次的历史轮询补上。所以监听第三方告警机器人时，用默认的 ",(0,n.jsx)(s.code,{children:"all_except_excluded"})," + 包含 ",(0,n.jsx)(s.code,{children:'"bot"'})," 最稳：历史接口里第三方机器人可能拿不到 ",(0,n.jsx)(s.code,{children:"open_id"}),"，按 ",(0,n.jsx)(s.code,{children:"open_id"})," 精确匹配会漏。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"按文档标题匹配"}),"：只支持 HTTPS 的 ",(0,n.jsx)(s.code,{children:"docx"})," / ",(0,n.jsx)(s.code,{children:"wiki"})," 链接。需要应用开通并发布 ",(0,n.jsx)(s.code,{children:"drive:drive.metadata:readonly"}),"（读文档标题）和 ",(0,n.jsx)(s.code,{children:"wiki:node:read"}),"（或 ",(0,n.jsx)(s.code,{children:"wiki:wiki:readonly"}),"）权限。没权限或 bot 看不到这篇文档时，只按消息原文判断。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"本地入站-precheck-钩子可选",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#本地入站-precheck-钩子可选",children:"#"}),"本地入站 precheck 钩子（可选）"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"precheck"})," 允许在监听消息即将创建新话题会话之前，先运行一个宿主机外部程序做快速判定。默认关闭；只有 ",(0,n.jsx)(s.code,{children:"enabled: true"})," 且 ",(0,n.jsx)(s.code,{children:"command"})," 为非空字符串数组时才执行。已有会话内的回复、直接 @ Bot 的消息、跨话题跟进以及 durable-primary 分发不会执行该钩子。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"安全边界"}),"：命令以 daemon 权限直接执行（",(0,n.jsx)(s.code,{children:"shell: false"}),"，不经过 shell），因此只能由能编辑本机 ",(0,n.jsx)(s.code,{children:"bots.json"})," 的可信操作者配置。Dashboard/IPC 的监听保存与预览接口会拒绝任何携带 ",(0,n.jsx)(s.code,{children:"precheck"})," 字段的请求（",(0,n.jsx)(s.code,{children:"403 precheck_local_config_only"}),"）；在 Dashboard 保存监听规则且请求未携带该字段时，已有 ",(0,n.jsx)(s.code,{children:"precheck"})," 会保留；群从「使用全局设置」首次切到自定义时也会继承全局规则里的 ",(0,n.jsx)(s.code,{children:"precheck"}),"，但切换为「关闭监听」或删除自定义规则仍按现有语义移除整条规则。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"cwd"})," 只接受本地 ",(0,n.jsx)(s.code,{children:"precheck.cwd"}),"；未配置时子进程继承 daemon 进程的工作目录。Dashboard 可编辑的监听 ",(0,n.jsx)(s.code,{children:"workingDir"}),"、Bot ",(0,n.jsx)(s.code,{children:"defaultWorkingDir"})," 和 ",(0,n.jsx)(s.code,{children:"defaultOncall.workingDir"})," 都不参与钩子执行目录，避免通过 Dashboard 改变相对路径脚本的实际执行位置。",(0,n.jsx)(s.code,{children:"~"})," 会按运行 daemon 的用户展开。若使用相对可执行文件或依赖特定文件，请显式配置可信的 ",(0,n.jsx)(s.code,{children:"precheck.cwd"}),"，或在 ",(0,n.jsx)(s.code,{children:"command"})," 中使用绝对路径（或以 ",(0,n.jsx)(s.code,{children:"~/"})," 开头的路径）。"]}),`

































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"enabled"})}),(0,n.jsxs)(s.td,{children:["默认 ",(0,n.jsx)(s.code,{children:"false"}),"；只有显式设为 ",(0,n.jsx)(s.code,{children:"true"})," 才运行"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"command"})}),(0,n.jsx)(s.td,{children:"非空 argv 数组，第一项是可执行文件；不经过 shell"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"cwd"})}),(0,n.jsx)(s.td,{children:"可选的本地工作目录；不要依赖相对路径的解析位置"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"timeoutMs"})}),(0,n.jsxs)(s.td,{children:["单次执行超时，默认 ",(0,n.jsx)(s.code,{children:"3000"}),"，上限 ",(0,n.jsx)(s.code,{children:"5000"}),"；非数字、",(0,n.jsx)(s.code,{children:"0"}),"、负数或其它非法值按默认值，正数向下取整且至少为 ",(0,n.jsx)(s.code,{children:"1"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"shadowOnly"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"true"})," 时只记录判定并始终继续启动会话，不回复、不跳过、不调用 ",(0,n.jsx)(s.code,{children:"releaseCommand"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"releaseCommand"})}),(0,n.jsxs)(s.td,{children:["可选的幂等回滚命令 argv；在回复投递失败、",(0,n.jsx)(s.code,{children:"allow"})," 未被正式接纳、或 precheck 结果不确定时尽力调用，默认超时 ",(0,n.jsx)(s.code,{children:"1500ms"})]})]})]})]}),`
`,(0,n.jsx)(s.p,{children:"程序从 stdin 读取一行 UTF-8 JSON："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "lark_app_id"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_example"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "chat_id"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oc_example_chat"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "root_message_id"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "om_session_anchor"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "thread_root_id"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "om_thread_root"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "message_id"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "om_inbound_message"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "listener_name"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "example-listener"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "title"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Card title"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "card_text"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Resolved card text"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "shadow_only"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"root_message_id"})," 与后续新会话使用的话题锚点一致；",(0,n.jsx)(s.code,{children:"thread_root_id"})," 是飞书原始话题根（不在话题内时等于 ",(0,n.jsx)(s.code,{children:"message_id"}),"）。程序向 stdout 输出一行 JSON："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:'{"action":"allow"}'}),"：继续现有流程启动会话。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:'{"action":"reply_and_skip","reply_text":"…"}'}),"：发送回复并跳过本次会话。可附带 ",(0,n.jsx)(s.code,{children:"kind"}),"、",(0,n.jsx)(s.code,{children:"reason"})," 用于日志；",(0,n.jsx)(s.code,{children:'"skip_reply": true'})," 表示不发回复、直接静默跳过。"]}),`
`,(0,n.jsxs)(s.li,{children:["其它字段会被忽略。空 stdout、非法 JSON、未知 action、缺少 ",(0,n.jsx)(s.code,{children:"reply_text"}),"、非零退出、超时、输出超限或 spawn 失败一律 ",(0,n.jsx)(s.strong,{children:"fail-open"}),"：记录原因并继续启动会话。stdout 上限为 128 KiB，stderr 上限为 16 KiB；超时或退出后会清理整个子进程组。超时/非零退出/协议错误等“可能已经产生副作用”的情况会额外触发 ",(0,n.jsx)(s.code,{children:"releaseCommand"}),"（spawn 失败除外），",(0,n.jsx)(s.code,{children:"shadowOnly"})," 下不触发。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"releaseCommand"})," 的 stdin 同样是一行 JSON，字段为 ",(0,n.jsx)(s.code,{children:"lark_app_id"}),"、",(0,n.jsx)(s.code,{children:"chat_id"}),"、",(0,n.jsx)(s.code,{children:"root_message_id"}),"、",(0,n.jsx)(s.code,{children:"thread_root_id"}),"、",(0,n.jsx)(s.code,{children:"message_id"}),"、",(0,n.jsx)(s.code,{children:"listener_name"})," 和 ",(0,n.jsx)(s.code,{children:"release_reason"}),"。原因包括 ",(0,n.jsx)(s.code,{children:"precheck_uncertain"}),"、",(0,n.jsx)(s.code,{children:"reply_error"}),"、",(0,n.jsx)(s.code,{children:"reply_uncertain"}),"、",(0,n.jsx)(s.code,{children:"not_admitted"}),"、",(0,n.jsx)(s.code,{children:"handle_new_topic_failed"}),"。回滚失败只记录日志，不阻塞入站消息。如果命令执行期间监听规则已被禁用/替换，或本轮历史轮询已中止，返回的判定不会再触发回复或新会话；此时 ",(0,n.jsx)(s.code,{children:"allow"})," 若尚未被接纳，仍会按 ",(0,n.jsx)(s.code,{children:"not_admitted"})," 尝试回滚。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"reply_and_skip"})," 的回复遵循监听的 ",(0,n.jsx)(s.code,{children:"replyPolicy.mode"}),"：",(0,n.jsx)(s.code,{children:"thread"})," 回复到原始话题，",(0,n.jsx)(s.code,{children:"chat"})," 直接回复消息，",(0,n.jsx)(s.code,{children:"none"})," 不发送。回复文本会渲染为 Card 2.0；序列化后的飞书请求超过 30KB 时自动降级为纯文本。相同 Bot 与消息使用确定性的回复 UUID，便于飞书侧幂等去重。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "groupMessageListenerOverrides"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "oc_example_chat"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "mode"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "custom"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "listener"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "enabled"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "prompt"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Analyze matched events and reply in the original thread."'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "replyPolicy"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"mode"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "thread"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "precheck"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "enabled"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "command"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"/usr/local/bin/listener-precheck"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "releaseCommand"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"/usr/local/bin/listener-precheck"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "--release"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "timeoutMs"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 3000"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "shadowOnly"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"总结命令",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#总结命令",children:"#"}),"总结命令"]}),`





















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"summaryRange"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"@机器人 /summary"})," 读多少历史。",(0,n.jsx)(s.code,{children:"limit"}),"：普通群最近 N 条，默认 50；",(0,n.jsx)(s.code,{children:"sinceHours"}),"：普通群最近 N 小时，默认 24。设 ",(0,n.jsx)(s.code,{children:"0"})," 表示这一项不限。话题群总是读当前话题"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"summaryMemory"})}),(0,n.jsxs)(s.td,{children:["默认关闭。开启后，",(0,n.jsx)(s.code,{children:"/summary"})," 会把总结整理成「问题解决记录」追加到记忆文件里；之后的会话遇到关键条件完全一致的问题时，可以直接复用之前的结论"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"summaryMemoryPath"})}),(0,n.jsxs)(s.td,{children:["记忆文件路径，默认 ",(0,n.jsx)(s.code,{children:"summary.md"}),"。相对路径按当前项目根目录算"]})]})]})]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "summaryRange"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"limit"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 50"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "sinceHours"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 24"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "summaryMemory"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "summaryMemoryPath"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "docs/summary.md"'})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["只有显式 ",(0,n.jsx)(s.code,{children:"@机器人 /summary"})," 才会总结，不会因为关键词自动触发。Dashboard 的「/summary 总结范围」改的就是这几个字段。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果之前有过一次 ",(0,n.jsx)(s.code,{children:"@同一机器人 /summary"}),"，这次只总结上次之后的消息。"]}),`
`,(0,n.jsxs)(s.li,{children:["开启 ",(0,n.jsx)(s.code,{children:"summaryMemory"})," 时，",(0,n.jsx)(s.code,{children:"/summary"})," 后面跟的文字会被当作起点：从最近一条包含这段文字的消息开始总结；找不到就报错，不会退回更大的范围。这种显式起点可以比 ",(0,n.jsx)(s.code,{children:"sinceHours"})," 更早，不想读到太旧的内容就别带起点文字。没开 ",(0,n.jsx)(s.code,{children:"summaryMemory"})," 时，后面的文字只是告诉模型总结的侧重点。"]}),`
`,(0,n.jsxs)(s.li,{children:["开着沙盒、而记忆文件又在工作目录外时，要把它",(0,n.jsx)(s.strong,{children:"已存在的父目录"}),"加进 ",(0,n.jsx)(s.code,{children:"sandboxPaths.readWrite"}),"，否则写入会被沙盒拦下。"]}),`
`]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"contentTriggers"}),"（旧版关键词 / 正则免 @ 触发）已经不再生效，只为兼容旧文件保留解析。新配置请用 ",(0,n.jsx)(s.code,{children:"summaryRange"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"budget",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#budget",children:"#"}),"花费与预算"]}),`
`,(0,n.jsx)(s.p,{children:"botmux 可以按 token 用量估算每个 bot 的花费（人民币），并在月度花费越过预算线时私信提醒。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "pricing"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "usdCny"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 7.2"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "models"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "my-gateway-model"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"input"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 3"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "output"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 15"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "cacheRead"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0.3"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "budget"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "monthlyCny"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 500"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "alertThresholdPercent"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"50"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 80"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 100"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsxs)(s.strong,{children:[(0,n.jsx)(s.code,{children:"pricing"}),"：怎么算钱"]})}),`

















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"usdCny"})}),(0,n.jsx)(s.td,{children:"美元兑人民币汇率，默认 7.2"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"models"})}),(0,n.jsxs)(s.td,{children:["自己补充或覆盖的模型单价，键是模型名或模型族前缀（如 ",(0,n.jsx)(s.code,{children:"claude-sonnet-4"}),"）。值的单位是",(0,n.jsx)(s.strong,{children:"美元 / 百万 token"}),"：",(0,n.jsx)(s.code,{children:"input"}),"、",(0,n.jsx)(s.code,{children:"output"})," 必填，",(0,n.jsx)(s.code,{children:"cacheRead"}),"、",(0,n.jsx)(s.code,{children:"cacheWrite"})," 可选，不填时按 ",(0,n.jsx)(s.code,{children:"input"})," 价算"]})]})]})]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["只有配了 ",(0,n.jsx)(s.code,{children:"pricing"})," 才会算钱，写 ",(0,n.jsx)(s.code,{children:'{ "usdCny": 7.2 }'})," 就能用内置价格表（Claude、GPT、Gemini 常见模型）。"]}),`
`,(0,n.jsxs)(s.li,{children:["内置表和 ",(0,n.jsx)(s.code,{children:"models"})," 里都找不到的模型不计价，不会猜一个价格。"]}),`
`,(0,n.jsx)(s.li,{children:"统计从开启后开始累加，不回溯以前的用量。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsxs)(s.strong,{children:[(0,n.jsx)(s.code,{children:"budget"}),"：月度预算"]})}),`





















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"monthlyCny"})}),(0,n.jsx)(s.td,{children:"每月预算（元），必须是正数，不填或填错时整个预算功能关闭"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"alertThresholdPercent"})}),(0,n.jsxs)(s.td,{children:["提醒线（百分比），默认 ",(0,n.jsx)(s.code,{children:"[80]"}),"。每条线每月最多提醒一次；一次越过多条线时只发一条，按最高的那条"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"hardStop"})}),(0,n.jsxs)(s.td,{children:["默认 ",(0,n.jsx)(s.code,{children:"false"}),"。设 ",(0,n.jsx)(s.code,{children:"true"})," 目前只是额外加一条 100% 提醒线，",(0,n.jsx)(s.strong,{children:"不会拦截新任务"}),"，超支后要自己暂停会话"]})]})]})]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["提醒私信发给 ",(0,n.jsx)(s.code,{children:"ownerOpenId"})," 指定的主管理员；没配 ",(0,n.jsx)(s.code,{children:"ownerOpenId"})," 时只写日志。"]}),`
`,(0,n.jsx)(s.li,{children:"按自然月（UTC）统计，每月 1 日重置。"}),`
`,(0,n.jsxs)(s.li,{children:["预算依赖 ",(0,n.jsx)(s.code,{children:"pricing"})," 算出的金额：没配 ",(0,n.jsx)(s.code,{children:"pricing"})," 时花费一直是 0，不会触发提醒。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"语音",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#语音",children:"#"}),"语音"]}),`













`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsx)(s.tbody,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"voice"})}),(0,n.jsxs)(s.td,{children:["这个 bot 的语音引擎配置，会按字段覆盖 ",(0,n.jsx)(s.code,{children:"~/.botmux/config.json"})," 里的全局 ",(0,n.jsx)(s.code,{children:"voice"}),"。有可用的语音凭据时，答复卡上会出现「🔊 语音总结」按钮。见",(0,n.jsx)(s.a,{href:"/voice.html",children:"语音总结"})]})]})})]}),`
`,(0,n.jsxs)(s.h2,{id:"vc-meeting-agent",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#vc-meeting-agent",children:"#"}),"飞书会议智能体"]}),`
`,(0,n.jsxs)(s.p,{children:["连着飞书的 Bot ",(0,n.jsx)(s.strong,{children:"默认就能被拉进视频会议"}),"（core-only 的 ",(0,n.jsx)(s.code,{children:"apiOnly"})," Bot 除外），旁听会议、同步转写，按会议角色在会中发文字或说话。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"准备"}),"：应用要开通 ",(0,n.jsx)(s.code,{children:"vc:meeting.bot.join:write"}),"（入会 / 离会）、",(0,n.jsx)(s.code,{children:"vc:meeting.meetingevent:read"}),"（读会中事件）、",(0,n.jsx)(s.code,{children:"vc:meeting.message:write"}),"（会中发文字），实时语音另需 ",(0,n.jsx)(s.code,{children:"vc:meeting.bot.realtime:write"}),"；事件订阅里要有 ",(0,n.jsx)(s.code,{children:"vc.bot.meeting_invited_v1"}),"、",(0,n.jsx)(s.code,{children:"vc.bot.meeting_activity_v1"}),"、",(0,n.jsx)(s.code,{children:"vc.bot.meeting_ended_v1"}),"、",(0,n.jsx)(s.code,{children:"vc.meeting.participant_meeting_joined_v1"}),"。权限缺了，daemon 启动时会在日志里报错并私聊通知管理员；事件订阅飞书没有接口可查，daemon 只会提醒你核对，缺事件时只是收不到会议推送、不会报错。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"怎么用"}),"："]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"在飞书视频会议里邀请这个 Bot 入会。"}),`
`,(0,n.jsxs)(s.li,{children:["Bot 私聊给 owner（配了 ",(0,n.jsx)(s.code,{children:"vcMeetingAgent.attentionTargetOpenId"})," 时发给这个人）发一张确认卡，默认 30 分钟内有效（",(0,n.jsx)(s.code,{children:"inviteTtlMs"})," 可调）。"]}),`
`,(0,n.jsxs)(s.li,{children:["确认后 Bot 入会，自动建一个会议监听群同步转写；想用现有群就配 ",(0,n.jsx)(s.code,{children:"vcMeetingAgent.listenerChatId"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["会中做什么由会议角色决定，见下一节。会议监听期间要临时让某人能给 Bot 下指令，用 ",(0,n.jsx)(s.code,{children:"/vc-auth @成员"}),"（",(0,n.jsx)(s.code,{children:"/vc-auth revoke @成员"})," 撤销，",(0,n.jsx)(s.code,{children:"/vc-auth list"})," 查看）。"]}),`
`,(0,n.jsxs)(s.li,{children:["想提前准备：在普通群发 ",(0,n.jsx)(s.code,{children:"/vc prepare <会议链接或会议号>"}),"，把这个群设成会议准备群，可以先补背景、预读文档，开会后复用同一个 Agent 会话（见",(0,n.jsx)(s.a,{href:"/slash-commands.html",children:"斜杠命令"}),"）。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"会中发言"}),"："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["文字和语音默认",(0,n.jsx)(s.strong,{children:"直接发出，不逐条审批"}),"。想逐条审批，在 ",(0,n.jsx)(s.code,{children:"vcMeetingAgent.meetingConsumer"})," 里把 ",(0,n.jsx)(s.code,{children:"textOutputPolicy"})," / ",(0,n.jsx)(s.code,{children:"voiceOutputPolicy"})," 设成 ",(0,n.jsx)(s.code,{children:"approval"}),"；设成 ",(0,n.jsx)(s.code,{children:"deny"})," 则禁止。"]}),`
`,(0,n.jsxs)(s.li,{children:["实时语音默认开着，但只在 Bot 真要说话时才建连；关掉用 ",(0,n.jsx)(s.code,{children:"vcMeetingAgent.realtimeVoice.enabled: false"}),"。说话还需要上面的实时权限和会中的 AI 发言权限，缺了会明确报错、不会发出声音。"]}),`
`,(0,n.jsxs)(s.li,{children:["语音用",(0,n.jsx)(s.a,{href:"/voice.html",children:"语音总结"}),"里配置的引擎合成（MiniMax、火山引擎 / 豆包等）。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"关闭"}),"："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["单个 Bot：",(0,n.jsx)(s.code,{children:"bots.json"})," 里写 ",(0,n.jsx)(s.code,{children:'"vcMeetingAgent": { "enabled": false }'}),"，或在「全局设置 → 会议 Agent → 会议监听 → 会议角色预设 → 按 Bot 的会议开关」里关掉这个 Bot 的「接收会议事件」。"]}),`
`,(0,n.jsxs)(s.li,{children:["整台机器：Dashboard「全局设置 → 会议 Agent → 会议监听」关掉「允许本机使用会议监听能力」（",(0,n.jsx)(s.code,{children:"config.json"})," 的 ",(0,n.jsx)(s.code,{children:"vcMeetingAgent.enabled: false"}),"）。已经在开的会通常会自然结束。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"会议角色",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#会议角色",children:"#"}),"会议角色"]}),`
`,(0,n.jsx)(s.p,{children:"bot 被拉进飞书视频会议后，可以按「会议角色」去做事，比如同步重要信息、记纪要、主持。推荐在 Dashboard「全局设置 → 会议角色预设」里管理："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"预设由所有 bot 共享：谁被拉进会议，就由谁执行选中的角色，预设里不用指定执行的 bot。"}),`
`,(0,n.jsx)(s.li,{children:"内置模板：会议重要信息同步、会议纪要与行动项、会议主持、方案评审与风险挑战、访谈与需求洞察。点「使用此模板」会复制一份可以随意修改的预设，之后模板更新不会改到你的副本。"}),`
`,(0,n.jsx)(s.li,{children:"「按 Bot 的会议开关」里可以给每个 bot 关掉会议事件、挑一个默认角色。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"角色里有两个独立的输出设置："}),`

















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"设置"}),(0,n.jsx)(s.th,{children:"取值"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"responseMode"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"silent"}),"：自动输出不发到群里；",(0,n.jsx)(s.code,{children:"listener_thread"}),"：可以发到会议监听群（需要 ",(0,n.jsx)(s.code,{children:"listener.output.request"})," 能力）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"listenerDelivery.placement"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"auto"}),"（默认）：沿用当前会话的群 / 话题；",(0,n.jsx)(s.code,{children:"chat"}),"：每次都发成群里的顶层消息；",(0,n.jsx)(s.code,{children:"topic"}),"：第一条发成固定话题，之后都回复在这个话题里"]})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"listener_thread"})," 模式下，由 Agent 自己判断现在有没有值得发的新内容，botmux 只把它决定发布的正文发到飞书；格式异常时不发。"]}),`
`,(0,n.jsxs)(s.p,{children:["也可以在单个 bot 的 ",(0,n.jsx)(s.code,{children:"vcMeetingAgent.meetingConsumer.consumerProfiles"})," 里手写角色，写了就不再用共享预设。手写时需要用 ",(0,n.jsx)(s.code,{children:"agentAppId"})," 指明由哪个 bot 执行："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "id"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "important-sync"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "agentAppId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_your_agent_app_id"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "label"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "会议重要信息同步"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "role"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "important-information-sync"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "instructions"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "持续监听会议，只发布对群内协作者有实际价值的新信息：已确认的结论或决定、状态变化、明确阻塞或风险、需要群内人员知晓或行动的事项。忽略讨论过程、重复表述和未经确认的猜测。每次只发布相对上次的新内容。"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "filter"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"activityTypes"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"transcript_received"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "chat_received"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"] }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "responseMode"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "listener_thread"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "listenerDelivery"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"placement"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "topic"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "capabilities"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"listener.output.request"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "meeting.read"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:["把角色 id 加进 ",(0,n.jsx)(s.code,{children:"defaultConsumerIds"}),"、",(0,n.jsx)(s.code,{children:"defaultMode"})," 设为 ",(0,n.jsx)(s.code,{children:"agents"}),"，开会时就默认启用；否则可以在会中弹出的选择卡片里手动启用。"]}),`
`,(0,n.jsxs)(s.h2,{id:"session-env",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#session-env",children:"#"}),"会话环境变量（全局 / Bot 两层）"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/img/session-env-dashboard.png",alt:"Dashboard 会话环境变量示意"})}),`
`,(0,n.jsx)(s.p,{children:"会话拿到的环境变量按这个顺序一层层叠上去，后面的覆盖前面的："}),`



































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"顺序"}),(0,n.jsx)(s.th,{children:"层"}),(0,n.jsx)(s.th,{children:"存在哪"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"1"}),(0,n.jsx)(s.td,{children:"继承基线"}),(0,n.jsx)(s.td,{children:"—"}),(0,n.jsxs)(s.td,{children:["daemon 自己的进程环境，先去掉敏感项（飞书应用凭证、",(0,n.jsx)(s.code,{children:"GITHUB_TOKEN"})," 等）并按 ",(0,n.jsx)(s.code,{children:"envPolicy"})," 过滤"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"2"}),(0,n.jsx)(s.td,{children:"全局层"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"~/.botmux/config.json"})," 的 ",(0,n.jsx)(s.code,{children:'sessionEnv: { "set": {…}, "unset": […] }'})]}),(0,n.jsx)(s.td,{children:"对所有 bot 生效"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"3"}),(0,n.jsx)(s.td,{children:"Bot 层"}),(0,n.jsxs)(s.td,{children:["本 bot 的 ",(0,n.jsx)(s.code,{children:"env"}),"（设置）和 ",(0,n.jsx)(s.code,{children:"envUnset"}),"（去掉）"]}),(0,n.jsx)(s.td,{children:"覆盖全局层"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"4"}),(0,n.jsx)(s.td,{children:"botmux 保留"}),(0,n.jsx)(s.td,{children:"固定名单"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"BOTMUX*"}),"、",(0,n.jsx)(s.code,{children:"LARK_APP_*"}),"、",(0,n.jsx)(s.code,{children:"SESSION_DATA_DIR"}),"、",(0,n.jsx)(s.code,{children:"TMPDIR"})," / ",(0,n.jsx)(s.code,{children:"TMP"})," / ",(0,n.jsx)(s.code,{children:"TEMP"})," 等，最后注入，哪一层都改不了"]})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"在 Dashboard 里管理"}),"：全局层在「全局设置 → 会话环境变量」，Bot 层在「Bot 配置 → 高级 → 启动环境 → 会话环境变量」。表格列出变量名、生效值和来源（宿主继承 / 全局 / 本 Bot），可以设置、覆盖、去掉、恢复继承，也能批量粘贴。默认只列本层改过的变量，继承来的收成一行「继承 N 条，展开」。凭据类的值默认打码，只有本机 owner 能点开看原文。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"生效时机"}),"：改完对新会话生效，不用重启 daemon。正在跑的会话保留启动时的环境，页面会列出「仍在使用旧环境」的会话，重启这些会话即可。想看某个运行中会话实际拿到的环境，在会话抽屉里点「更多 → 查看会话环境」（只读、打码，仅 Linux）。"]}),`
`,(0,n.jsx)(s.p,{children:"规则："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"每一层里，一个变量要么「设置」要么「去掉」。「恢复继承」就是删掉本层的条目，值回落到下一层。"}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"PATH"}),"、",(0,n.jsx)(s.code,{children:"HOME"})," 可以覆盖，不能去掉。"]}),`
`,(0,n.jsx)(s.li,{children:"每一层的「设置」和「去掉」加起来不超过 4 KB（tmux 单条命令有长度上限）。超出时保存会被拒绝；已经超出的老配置，往小了改总是允许的。"}),`
`,(0,n.jsx)(s.li,{children:"对 tmux / zellij / zmx / hc 会话，「去掉」在会话启动的最后一步执行，所以 tmux server 全局环境和 shell 启动文件带进来的同名变量也会被去掉。"}),`
`,(0,n.jsxs)(s.li,{children:["开着 lark-cli 应用绑定时，",(0,n.jsx)(s.code,{children:"ZDOTDIR"})," / ",(0,n.jsx)(s.code,{children:"BASH_ENV"})," 由 botmux 接管；开着按触发人鉴权时，",(0,n.jsx)(s.code,{children:"GIT_ASKPASS"})," / ",(0,n.jsx)(s.code,{children:"GIT_CONFIG_*"})," 也由它接管，这些变量在这个 bot 上不能设置或去掉。"]}),`
`,(0,n.jsxs)(s.li,{children:["老配置不用迁移：",(0,n.jsx)(s.code,{children:"env"})," 就是 Bot 层的「设置」；没写 ",(0,n.jsx)(s.code,{children:"envUnset"})," / ",(0,n.jsx)(s.code,{children:"sessionEnv"})," 时一切和以前一样。"]}),`
`,(0,n.jsxs)(s.li,{children:["riff / mojo 后端的会话不在本机运行，只会带上本 bot 的 ",(0,n.jsx)(s.code,{children:"env"}),"，全局层和「去掉」对它们不生效。"]}),`
`,(0,n.jsxs)(s.li,{children:["CLI 自己配置文件里的 env（例如 Claude 的 ",(0,n.jsx)(s.code,{children:"~/.claude/settings.json"}),"）由 CLI 启动后自己注入，不受「去掉」影响。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"tmux server 的全局环境"}),"：tmux server 启动时会冻结一份全局环境，之后新建的窗格都会继承它。「全局设置 → 会话环境变量」下方会列出默认 server 和托管会话专用的 ",(0,n.jsx)(s.code,{children:"tmux -L botmux"})," server。本机 owner 可以把某个变量从 server 全局环境里移除（要二次确认），只影响之后新建的窗格；想长期去掉，还是用上面的「去掉」。"]}),`
`,(0,n.jsxs)(s.h3,{id:"strict-env",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#strict-env",children:"#"}),"严格进程环境继承（需显式开启）"]}),`
`,(0,n.jsxs)(s.p,{children:["默认（不写 ",(0,n.jsx)(s.code,{children:"envPolicy"}),"，或写 ",(0,n.jsx)(s.code,{children:'{ "mode": "inherit" }'}),"）会继承宿主环境，只过滤掉已知的敏感项。严格模式只放行一份精确的变量名白名单："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "envPolicy"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "mode"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "strict"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "inherit"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"HTTPS_PROXY"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "NODE_EXTRA_CA_CERTS"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "TOOLCHAIN_ROOT"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "env"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"OPENAI_API_KEY"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "<本 bot 的模型凭证>"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"层"}),(0,n.jsx)(s.th,{children:"规则"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"系统基线"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"PATH"}),"、",(0,n.jsx)(s.code,{children:"HOME"}),"、",(0,n.jsx)(s.code,{children:"USER"}),"、",(0,n.jsx)(s.code,{children:"LOGNAME"}),"、",(0,n.jsx)(s.code,{children:"SHELL"}),"、临时目录、locale、终端和 XDG 路径等，完整列表见 ",(0,n.jsx)(s.code,{children:"src/core/env-policy.ts"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"额外继承"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"inherit"})," 里只能写精确的变量名，不支持通配符。代理、CA、工具链、模型认证要在这里列出，或写进本 bot 的 ",(0,n.jsx)(s.code,{children:"env"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"本 bot 注入"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"env"})," 覆盖同名的继承值，只进这个 bot 的会话"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"内部身份"}),(0,n.jsxs)(s.td,{children:["botmux 最后注入会话、owner 等内部变量；",(0,n.jsx)(s.code,{children:"BOTMUX*"}),"、",(0,n.jsx)(s.code,{children:"__OWNER_OPEN_ID"}),"、",(0,n.jsx)(s.code,{children:"CODEX_HOME"})," 等不能通过 ",(0,n.jsx)(s.code,{children:"env"})," 或 ",(0,n.jsx)(s.code,{children:"inherit"})," 伪造"]})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"TRAE_HOME"}),"、",(0,n.jsx)(s.code,{children:"CLI_EXTRA_ARGS"})," 这类适配器变量在严格模式下也不会自动继承，需要的话要在 ",(0,n.jsx)(s.code,{children:"inherit"})," 里列出或写进 ",(0,n.jsx)(s.code,{children:"env"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"怎么设置："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Dashboard：「Bot 配置 → 高级 → 启动环境 → 会话环境变量」上方的「继承宿主环境」。"}),`
`,(0,n.jsxs)(s.li,{children:["命令行：",(0,n.jsx)(s.code,{children:'botmux env-policy set \'{"mode":"strict","inherit":["HTTPS_PROXY"]}\''}),"（用 ",(0,n.jsx)(s.code,{children:"--bot"})," 选 bot），",(0,n.jsx)(s.code,{children:"unset"})," 恢复默认。"]}),`
`,(0,n.jsxs)(s.li,{children:["飞书：",(0,n.jsx)(s.code,{children:'/botconfig set envPolicy {"mode":"strict"}'}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"格式错误、未知字段、保留变量名都会直接拒绝，不会悄悄降级。"}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"什么时候生效"}),"：下次会话冷启动时生效；命令行离线修改只改文件，daemon 下次启动时读取。daemon 重启恢复会话时，如果旧会话的策略和现在不一致，会先关掉旧会话再重新启动，确认不了就拒绝启动。CLI 已经读到的环境没法热撤回。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"覆盖范围"}),"：严格模式覆盖 botmux 自己启动的 PTY、tmux、zellij、zmx、hc 会话，以及本机 Codex / TraeX App Server 和标题生成等子进程。tmux / zellij / hc 不再加载 ",(0,n.jsx)(s.code,{children:"launchShell"})," 的启动文件，而是用干净环境直接启动 CLI，所以 PATH、nvm、mise 等要靠基线或你显式配置提供。没有 ",(0,n.jsx)(s.code,{children:"TERM"})," 时默认用 ",(0,n.jsx)(s.code,{children:"xterm-256color"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"不支持的情况"}),"：Herdr、Riff、Mojo、Forge 启动模式、adopt 外部进程和外部 App Server 还做不到同样的隔离，开严格模式会拒绝这些路径。CLI 自己读取的配置和凭证文件、文件权限、云端账号也不在这个策略的隔离范围内。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"和网络策略一起用"}),"：如果同时配了 ",(0,n.jsx)(s.code,{children:"sandboxNetworkPolicy"}),"，代理变量（",(0,n.jsx)(s.code,{children:"HTTP_PROXY"})," / ",(0,n.jsx)(s.code,{children:"HTTPS_PROXY"})," / ",(0,n.jsx)(s.code,{children:"ALL_PROXY"})," 及小写同名）还要满足下表。严格继承只决定变量能不能传到 CLI，不等于网络放行。"]}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"网络配置"}),(0,n.jsx)(s.th,{children:"代理变量"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:["没配网络策略；或 ",(0,n.jsx)(s.code,{children:"proxyMode"})," 不填且公网、内网都是 ",(0,n.jsx)(s.code,{children:"allow"})]}),(0,n.jsxs)(s.td,{children:["不因网络策略拒绝；严格模式下仍要在 ",(0,n.jsx)(s.code,{children:"inherit"})," 或 ",(0,n.jsx)(s.code,{children:"env"})," 里写明"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"proxyMode"})," 不填，且任一区域是 ",(0,n.jsx)(s.code,{children:"block"})," / ",(0,n.jsx)(s.code,{children:"allowlist"})," / ",(0,n.jsx)(s.code,{children:"denylist"})]}),(0,n.jsx)(s.td,{children:"有非空代理值就拒绝启动"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:'proxyMode: "reject"'})}),(0,n.jsx)(s.td,{children:"有非空代理值就拒绝启动"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:'proxyMode: "trusted-egress"'})}),(0,n.jsx)(s.td,{children:"可以保留显式放行的代理；网络规则要允许连到代理的 IP 和端口，最终访问哪些目标由代理自己的 ACL 控制"})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:["上表的通用代理委托只适用于普通会话。插件已冻结受保护 HTTP 出站策略时，",(0,n.jsx)(s.code,{children:"trusted-egress"})," 与任务代理变量均会明确拒绝，不能反复添加该配置消除报错；模型连接使用受保护模型桥，目前仅支持 Codex。详见",(0,n.jsx)(s.a,{href:"/sandbox.html",children:"网络沙盒文档"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"trusted-egress"})," 不创建代理、不自动授权环境变量、不保证 CLI 会使用代理；允许代理出口不等于限制代理后的业务目标。若模型依赖代理，不能只删掉 ",(0,n.jsx)(s.code,{children:"inherit"})," 中的代理名称来让配置通过：应显式选择可信出口并配置出口规则与部署层 ACL，或先准备可直连的模型认证、获准目标 CIDR / 端口和 DNS，再移除代理授权。tmux 等持久后端、adopt 和外部 App Server 的拒绝门禁不会因 ",(0,n.jsx)(s.code,{children:"trusted-egress"})," 或 ",(0,n.jsx)(s.code,{children:"envPolicy"})," 放开。"]}),`
`,(0,n.jsxs)(s.p,{children:["网络策略本身要求 Linux、本地 PTY 后端和 ",(0,n.jsx)(s.code,{children:'sandbox: "oncall"'}),"，详见",(0,n.jsx)(s.a,{href:"/sandbox.html",children:"文件与网络沙盒"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"自动维护的字段不要手改",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动维护的字段不要手改",children:"#"}),"自动维护的字段（不要手改）"]}),`
`,(0,n.jsx)(s.p,{children:"下面这些字段由 botmux 自己写入，列出来只是方便你看懂文件："}),`





























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"defaultOncallAutoboundChats"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"defaultOncall"})," 已经自动绑过的群。记录过的群即使后来解绑，也不会再被自动绑"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"noCardChats"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"/card off"})," 写入的「这个群不发实时卡」名单"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"noPinStreamingCardChats"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"/card pin off"})," 写入的「这个群不置顶实时卡」名单"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"noCotChats"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"/cot off"})," 写入的「这个群不显示思考过程」名单"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"chatReplyModes"})," / ",(0,n.jsx)(s.code,{children:"chatMentionModes"})]}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"/reply-mode"}),"、",(0,n.jsx)(s.code,{children:"/mention-mode"})," 写入的按群设置"]})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"grant-store",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#grant-store",children:"#"}),"授权库（",(0,n.jsx)(s.code,{children:"grants.sqlite"}),"）"]}),`
`,(0,n.jsxs)(s.p,{children:["单人对话授权不放在 ",(0,n.jsx)(s.code,{children:"bots.json"})," 里，而是存在 ",(0,n.jsx)(s.code,{children:"<数据目录>/grants.sqlite"}),"（默认 ",(0,n.jsx)(s.code,{children:"~/.botmux/data/grants.sqlite"}),"）：包括 ",(0,n.jsx)(s.code,{children:"chatGrants"}),"、",(0,n.jsx)(s.code,{children:"globalGrants"}),"，以及它们的消息额度和有效期。这样多 bot 建群时 ",(0,n.jsx)(s.code,{children:"bots.json"})," 不会越写越大。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["daemon 启动时，如果 ",(0,n.jsx)(s.code,{children:"bots.json"})," 里还有这些字段（升级前留下的、或手工写的），会并入授权库后从 ",(0,n.jsx)(s.code,{children:"bots.json"})," 删掉；库里已有的同一条以库为准。第一次删除前，整份 ",(0,n.jsx)(s.code,{children:"bots.json"})," 会备份成 ",(0,n.jsx)(s.code,{children:"bots.json.bak-grants-v1"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["授权只在",(0,n.jsx)(s.strong,{children:"过期"}),"时自动回收：daemon 启动时和之后每小时清理一次。要提前撤销用 ",(0,n.jsx)(s.code,{children:"/revoke"})," 或授权卡。"]}),`
`,(0,n.jsxs)(s.li,{children:["多副本模式（",(0,n.jsx)(s.code,{children:"BOTMUX_COORDINATION_MODE=primary"}),"）下，授权仍保存在 ",(0,n.jsx)(s.code,{children:"bots.json"})," 里。不要在两种模式之间来回切换：切到 primary 后，授权库里的授权不会被读取。"]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(c,{...e})}):c(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["zh%2Fbots-json.md"]={toc:[{id:"怎么改配置",text:"怎么改配置",depth:2},{id:"示例",text:"示例",depth:2},{id:"想做-x--改哪个字段",text:"想做 X → 改哪个字段",depth:2},{id:"必填",text:"必填",depth:2},{id:"停用单个-bot",text:"停用单个 Bot",depth:2},{id:"cli-与模型",text:"CLI 与模型",depth:2},{id:"group-default-models",text:"群级新话题默认模型",depth:3},{id:"traex-原生子代理nativesubagentruntime",text:"TraeX 原生子代理（`nativeSubagentRuntime`）",depth:3},{id:"quota-fallback-chain",text:"额度用完切换 CLI / 模型",depth:3},{id:"quota-fallback",text:"额度用完自动交接",depth:3},{id:"codex-runtime",text:"Codex 兼容发行版",depth:3},{id:"glm-provider",text:"接入 GLM / 第三方服务商",depth:3},{id:"codex-app-纯净输入实验性",text:"Codex App 纯净输入（实验性）",depth:3},{id:"codex-app-浏览器桥接实验性",text:"Codex App 浏览器桥接（实验性）",depth:3},{id:"工作目录",text:"工作目录",depth:2},{id:"会话与运行",text:"会话与运行",depth:2},{id:"reminders",text:"等待提醒与无进展提醒",depth:3},{id:"权限与授权",text:"权限与授权",depth:2},{id:"文件沙盒与凭据",text:"文件沙盒与凭据",depth:2},{id:"受保护的本地-mcp-能力",text:"受保护的本地 MCP 能力",depth:3},{id:"trigger-user-auth",text:"按触发人身份调用 CLI（`triggerUserAuth`）",depth:3},{id:"legacy-user-token",text:"升级注意：旧格式授权要重新 `/login`",depth:4},{id:"卡片与终端",text:"卡片与终端",depth:2},{id:"答复卡页脚",text:"答复卡页脚",depth:3},{id:"feedback",text:"最终答复反馈",depth:3},{id:"回复投递与-prompt-注入",text:"回复投递与 Prompt 注入",depth:2},{id:"codex-空答复补交",text:"Codex 空答复补交",depth:3},{id:"自动转发最终回复replydelivery-transcript",text:'自动转发最终回复（`replyDelivery: "transcript"`）',depth:3},{id:"关掉发言人标签sendertag-false",text:"关掉发言人标签（`senderTag: false`）",depth:3},{id:"hide-local-addresses",text:"隐藏开发机地址（`hideLocalAddresses`）",depth:3},{id:"zero-prompt-injection",text:'零注入模式（`promptInjection: "none"`）',depth:3},{id:"session-tag",text:"会话归属标签卡（`sessionTag`）",depth:2},{id:"主动开工",text:"主动开工",depth:2},{id:"welcome-message",text:"上线欢迎语（`welcomeMessage`）",depth:3},{id:"message-listener",text:"群消息监听",depth:2},{id:"本地入站-precheck-钩子可选",text:"本地入站 precheck 钩子（可选）",depth:3},{id:"总结命令",text:"总结命令",depth:2},{id:"budget",text:"花费与预算",depth:2},{id:"语音",text:"语音",depth:2},{id:"vc-meeting-agent",text:"飞书会议智能体",depth:2},{id:"会议角色",text:"会议角色",depth:2},{id:"session-env",text:"会话环境变量（全局 / Bot 两层）",depth:2},{id:"strict-env",text:"严格进程环境继承（需显式开启）",depth:3},{id:"自动维护的字段不要手改",text:"自动维护的字段（不要手改）",depth:2},{id:"grant-store",text:"授权库（`grants.sqlite`）",depth:3}],title:"bots.json 配置",headingTitle:"bots.json 配置",frontmatter:{}},r.d(s,{},{default:l})}}]);