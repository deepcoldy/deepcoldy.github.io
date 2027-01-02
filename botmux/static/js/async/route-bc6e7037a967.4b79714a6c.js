"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([[4],{hT(s,e,d){d.N(e);var n=d.r("A"),r=d.r("R");function i(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"个人助理模式assistantmode",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#个人助理模式assistantmode",children:"#"}),"个人助理模式（assistantMode）"]}),`
`,(0,n.jsxs)(e.p,{children:["一个对全员开放私聊的 bot，默认所有人的会话共用同一个工作目录、同一份 CLI 记忆、同一个沙盒可写面——A 在私聊里说的事，B 的会话里模型能翻到。",(0,n.jsx)(e.strong,{children:"个人助理模式"}),"把这个 bot 变成「每个人自己的助理」：每个会话有且只有一个主人（owner），目录、CLI 数据目录（记忆 / 项目历史）、沙盒授权、宿主侧读接口全部按主人收窄。"]}),`
`,(0,n.jsxs)(e.h2,{id:"开启",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开启",children:"#"}),"开启"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"bots.json"})," 里给这个 bot 加："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "assistantMode"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sandbox"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "assistantTemplateDir"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "~/assistant-template"'})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"assistantMode"}),"：开关。",(0,n.jsxs)(e.strong,{children:["必须同时开 ",(0,n.jsx)(e.code,{children:"sandbox: true"}),"（oncall 白名单沙盒）"]}),"，否则会话一律拒绝启动——没有沙盒就没有隔离，退回共享目录正是这个模式要堵的洞。也可用 ",(0,n.jsx)(e.code,{children:"/botconfig assistantMode on"})," 即时切换。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"assistantTemplateDir"}),"：模板目录（可选，缺省用 bot 的默认工作目录）。每次会话启动前把模板里的文件",(0,n.jsx)(e.strong,{children:"覆盖"}),"同步进主人的工作目录（模板没有的文件不删，主人自己的产物保留；不跟符号链接）。管理员维护共享知识 / CLAUDE.md 就放这里。"]}),`
`,(0,n.jsxs)(e.li,{children:["助理模式会话里的 ",(0,n.jsx)(e.code,{children:"lark-cli"})," 不能使用 ",(0,n.jsx)(e.strong,{children:"bot 身份"}),"调飞书接口——bot 身份能读它所在的任何群和私聊，等于绕过隔离；只留 ",(0,n.jsx)(e.code,{children:"--as user"}),"（主人自己的授权）。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["开启前请把 bot 级 ",(0,n.jsx)(e.code,{children:"~/.botmux/bots/<appId>/claude/projects/"})," 里旧的共享记忆归档（它们对助理会话不可见，但仍是明文留在宿主上）。"]}),`
`,(0,n.jsxs)(e.h2,{id:"谁是主人",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#谁是主人",children:"#"}),"谁是主人"]}),`

























`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"会话在哪"}),(0,n.jsx)(e.th,{children:"主人"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"私聊"}),(0,n.jsx)(e.td,{children:"发消息的人"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"/group"})," 生成的会话群"]}),(0,n.jsx)(e.td,{children:"建群的人（固定，不可改）"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"普通群"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"把 bot 拉进群的人"}),"（入群事件自动记录）"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"bot 早于开启模式就在的群 / 记录丢失"}),(0,n.jsxs)(e.td,{children:["无主：bot 不工作，提示用 ",(0,n.jsx)(e.code,{children:"/assistant claim"})," 认领"]})]})]})]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"/assistant"}),"：查看本群主人。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"/assistant claim"}),"：本群还没有主人（或主人已退群）时，发命令的人成为主人。已有主人的群不能被别人抢。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"/assistant owner @某人"}),"：bot 管理员（",(0,n.jsx)(e.code,{children:"allowedUsers"}),"）指定或更换主人。更换后原主人名下的会话立刻停止，新主人重新发消息开始。"]}),`
`,(0,n.jsx)(e.li,{children:"主人退群：该群所有会话挂起，群回到「无主」状态。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"同一个人在多个群 / 私聊里的会话共用一套记忆和目录（按人分，不按群分）。"}),`
`,(0,n.jsxs)(e.h2,{id:"主人拿到什么",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主人拿到什么",children:"#"}),"主人拿到什么"]}),`
`,(0,n.jsxs)(e.p,{children:["每个主人一个 ",(0,n.jsx)(e.code,{children:"USER_HOME = ~/.botmux/bots/<appId>/users/<open_id>/"}),"："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"work/"}),"：所有会话的工作目录（",(0,n.jsx)(e.code,{children:"/cd"})," ",(0,n.jsx)(e.code,{children:"/repo"})," 在此模式下禁用）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"claude/"}),"：这个人专属的 CLI 数据目录（记忆、项目历史、设置），",(0,n.jsx)(e.strong,{children:"凭证副本里的 refreshToken 被替换成无效串"}),"——只带访问令牌干活，永远刷不了共享账号的凭证；中央刷新脚本把新凭证分发到 ",(0,n.jsx)(e.code,{children:"bots/*/users/*/claude/.credentials.json"})," 即可（见 ",(0,n.jsx)(e.code,{children:"docs/file-sandbox.md"}),"）。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["沙盒里：真正的 ",(0,n.jsx)(e.code,{children:"BOT_HOME"}),"、其他主人的目录、角色库、整 bot 的附件桶都不可见；附件落 ",(0,n.jsx)(e.code,{children:"attachments/<appId>/u/<open_id>/"}),"。宿主侧 ",(0,n.jsx)(e.code,{children:"botmux history --session-id"})," / ",(0,n.jsx)(e.code,{children:"botmux quoted"})," / ",(0,n.jsx)(e.code,{children:"botmux list"})," 只能触及同一主人的会话和本群消息。"]}),`
`,(0,n.jsxs)(e.h2,{id:"不支持的东西",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的东西",children:"#"}),"不支持的东西"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["角色系统（",(0,n.jsx)(e.code,{children:"/role"}),"、角色切换、按角色目录的定时任务）在此模式下关闭。"]}),`
`,(0,n.jsxs)(e.li,{children:["会话库与 bot 凭证都不进沙盒（助理模式自动打开 ",(0,n.jsx)(e.a,{href:"/sandbox.html#withhold-bot-secret",children:(0,n.jsx)(e.code,{children:"sandboxWithholdBotSecret"})}),"）。",(0,n.jsx)(e.code,{children:"botmux send"})," / ",(0,n.jsx)(e.code,{children:"history"})," / ",(0,n.jsx)(e.code,{children:"quoted"})," 由 daemon 在沙盒外代为执行：",(0,n.jsx)(e.code,{children:"history"})," 只读本会话，",(0,n.jsx)(e.code,{children:"quoted"})," 只读本会话所在群的消息；",(0,n.jsx)(e.code,{children:"botmux list"})," 在助理会话里不可用。"]}),`
`,(0,n.jsx)(e.li,{children:"一个群只能有一个主人；多人共用的群请不要开此模式的 bot。"}),`
`]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(i,{...s})}):i(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["zh%2Fassistant-mode.md"]={toc:[{id:"开启",text:"开启",depth:2},{id:"谁是主人",text:"谁是主人",depth:2},{id:"主人拿到什么",text:"主人拿到什么",depth:2},{id:"不支持的东西",text:"不支持的东西",depth:2}],title:"个人助理模式（assistantMode）",headingTitle:"个人助理模式（assistantMode）",frontmatter:{}},d.d(e,{},{default:c})}}]);