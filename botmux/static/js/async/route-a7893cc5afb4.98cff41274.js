"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["q"],{eD(s,e,r){r.N(e);var i=r.r("A"),n=r.r("R");function d(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"原话题不可用时停止发送",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#原话题不可用时停止发送",children:"#"}),"原话题不可用时停止发送"]}),`
`,(0,i.jsx)(e.p,{children:"AI 在话题里干活时，原话题可能会被人撤回。默认情况下，Botmux 沿用原来的发送规则：比如引用的消息被撤回了，回复会改发到群顶层。"}),`
`,(0,i.jsxs)(e.p,{children:["如果你不希望这种「换个地方发」的行为，可以给机器人打开",(0,i.jsx)(e.strong,{children:"停止发送"}),"策略：发送前先确认原话题还在，不在或确认不了就不发，也不改发到别处。"]}),`
`,(0,i.jsxs)(e.h2,{id:"怎么开",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#怎么开",children:"#"}),"怎么开"]}),`
`,(0,i.jsx)(e.p,{children:"二选一："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Dashboard"}),"：进入「Bot 配置」，选中机器人，在「回复投递」区块把「原话题不可用时」改成「停止发送」。保存后立即生效。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"斜杠命令"}),"：在飞书里对机器人发送"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"sh",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"/botconfig"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" topicUnavailablePolicy"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" stop"})]})})})}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"想恢复默认，执行下面任意一条："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"sh",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"/botconfig"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" topicUnavailablePolicy"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" legacy"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"/botconfig"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" unset"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" topicUnavailablePolicy"})]})]})})}),`
`,(0,i.jsxs)(e.p,{children:["这个配置按机器人单独生效，写在 ",(0,i.jsx)(e.code,{children:"bots.json"})," 对应机器人的 ",(0,i.jsx)(e.code,{children:"topicUnavailablePolicy"})," 字段里。"]}),`
`,(0,i.jsxs)(e.h2,{id:"两种策略的区别",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#两种策略的区别",children:"#"}),"两种策略的区别"]}),`




















`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"策略"}),(0,i.jsx)(e.th,{children:"Dashboard 显示"}),(0,i.jsx)(e.th,{children:"行为"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsxs)(e.td,{children:[(0,i.jsx)(e.code,{children:"legacy"}),"（默认）"]}),(0,i.jsx)(e.td,{children:"默认"}),(0,i.jsx)(e.td,{children:"沿用原有发送规则，不额外查询话题状态。引用消息被撤回等原有兜底场景，仍会改发群顶层。"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"stop"})}),(0,i.jsx)(e.td,{children:"停止发送"}),(0,i.jsx)(e.td,{children:"发送前先查原话题状态。话题已撤回或状态确认不了，就停止发送，不改发顶层、跨群或新建话题。"})]})]})]}),`
`,(0,i.jsxs)(e.h2,{id:"开启后会检查哪些发送",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开启后会检查哪些发送",children:"#"}),"开启后会检查哪些发送"]}),`
`,(0,i.jsxs)(e.p,{children:["开启 ",(0,i.jsx)(e.code,{children:"stop"})," 后，下面这些发送都会先确认原话题："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["AI 在会话里执行的 ",(0,i.jsx)(e.code,{children:"botmux send"}),"，以及每轮结束时自动发出的最终回复"]}),`
`,(0,i.jsxs)(e.li,{children:["用 ",(0,i.jsx)(e.code,{children:"--into"})," 显式指定的目标话题，也会一并检查"]}),`
`,(0,i.jsxs)(e.li,{children:["显式改发到群顶层或其他话题时，",(0,i.jsx)(e.strong,{children:"仍然要先检查原话题"}),"，不能借此绕开"]}),`
`,(0,i.jsx)(e.li,{children:"更新已发出的卡片、消息（比如流式卡片刷新）前，也会检查它所在的话题"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"不会额外查询的情况："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"没有来源话题的广播，没东西可查"}),`
`,(0,i.jsx)(e.li,{children:"已经发送成功的消息被重放时，直接复用之前的回执，不会再查询、也不会重发"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"被拦下时会看到什么",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#被拦下时会看到什么",children:"#"}),"被拦下时会看到什么"]}),`




















`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"错误码"}),(0,i.jsx)(e.th,{children:"含义"}),(0,i.jsx)(e.th,{children:"该怎么办"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"TOPIC_SEND_BLOCKED"})}),(0,i.jsxs)(e.td,{children:["原话题已撤回（包括飞书返回错误码 ",(0,i.jsx)(e.code,{children:"230011"}),"）"]}),(0,i.jsx)(e.td,{children:"不要重试，也不要换个地方发"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:(0,i.jsx)(e.code,{children:"TOPIC_SEND_CHECK_FAILED"})}),(0,i.jsx)(e.td,{children:"查询失败，或者消息状态确认不了"}),(0,i.jsx)(e.td,{children:"可以稍后重试原话题的查询；这不代表话题已失效，也不能据此改发别处"})]})]})]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["命令行里会输出 ",(0,i.jsx)(e.code,{children:"botmux send refused: …"}),"，退出码为 ",(0,i.jsx)(e.code,{children:"2"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["自动最终回复遇到 ",(0,i.jsx)(e.code,{children:"TOPIC_SEND_BLOCKED"})," 会立即停止重试，这条回复保持「未投递」。原话题收不到通知，所以 Botmux 会把这个会话放进 Dashboard「需要你」一栏，显示阻塞原因；不会往其他会话补发提醒。"]}),`
`,(0,i.jsxs)(e.li,{children:["同时会触发 ",(0,i.jsx)(e.code,{children:"session.requires_attention"})," 事件（原因 ",(0,i.jsx)(e.code,{children:"topic_send_blocked"}),"），可以用 ",(0,i.jsx)(e.a,{href:"/hooks.html",children:"Hooks"})," 接到你自己的通知渠道。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"注意事项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#注意事项",children:"#"}),"注意事项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"这个策略只管「发不发」。它不会取消正在执行的任务，也不代表原任务的内容应该被删除。"}),`
`,(0,i.jsx)(e.li,{children:"查询结果有短暂缓存：同一次发送里，确认可用的结果最多复用 1 秒；查询失败或状态不明的结果从不缓存。"}),`
`,(0,i.jsxs)(e.li,{children:["即使发送前检查通过，如果飞书在真正发送时返回「引用已撤回」，",(0,i.jsx)(e.code,{children:"stop"})," 模式下也会停下来，而不是走原来的改发顶层兜底。"]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(d,{...s})}):d(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["zh%2Ftopic-unavailable-policy.md"]={toc:[{id:"怎么开",text:"怎么开",depth:2},{id:"两种策略的区别",text:"两种策略的区别",depth:2},{id:"开启后会检查哪些发送",text:"开启后会检查哪些发送",depth:2},{id:"被拦下时会看到什么",text:"被拦下时会看到什么",depth:2},{id:"注意事项",text:"注意事项",depth:2}],title:"原话题不可用时停止发送",headingTitle:"原话题不可用时停止发送",frontmatter:{}},r.d(e,{},{default:l})}}]);