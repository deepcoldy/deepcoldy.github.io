"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["zx"],{x6(s,e,n){n.N(e);var r=n.r("A"),i=n.r("R");function l(s){let e={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"单轮结果turnresult",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#单轮结果turnresult",children:"#"}),"单轮结果（TurnResult）"]}),`
`,(0,r.jsxs)(e.p,{children:["机器人在飞书里回答完一个问题后，你的本机程序可以通过一个接口，拿到这一轮的",(0,r.jsx)(e.strong,{children:"结构化结果"}),"：执行结束了没有、最终回答是什么、有没有真的发到群里。"]}),`
`,(0,r.jsxs)(e.p,{children:["这个接口",(0,r.jsx)(e.strong,{children:"只读"}),"。它不会重新跑模型，不会发消息，也不会替你执行任何业务动作。"]}),`
`,(0,r.jsx)(e.p,{children:"适合这样的场景："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"同一台机器上的宿主程序想知道「刚才那条提问，机器人到底答了什么、送达没有」；"}),`
`,(0,r.jsx)(e.li,{children:"想把机器人的最终回答接进自己的后续流程（比如存档、二次处理），又不想去解析群消息。"}),`
`]}),`
`,(0,r.jsxs)(e.blockquote,{children:[`
`,(0,r.jsxs)(e.p,{children:["想从外部",(0,r.jsx)(e.strong,{children:"发起"}),"任务并拿结果，用 ",(0,r.jsx)(e.a,{href:"/webhook.html",children:"Webhook 接入"})," 或 ",(0,r.jsx)(e.a,{href:"/api-core-only.html",children:"Core-only API"})," 的触发接口。本页只负责读取普通飞书对话里已经产生的结果。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"三件事分开看",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#三件事分开看",children:"#"}),"三件事分开看"]}),`
`,(0,r.jsx)(e.p,{children:"一轮对话有三个互相独立的事实，结果里分开记录："}),`

























`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"字段"}),(0,r.jsx)(e.th,{children:"回答的问题"}),(0,r.jsx)(e.th,{children:"可能的值"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"execution.status"})}),(0,r.jsx)(e.td,{children:"CLI 这一轮跑完了吗？"}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"completed"})," 完成 / ",(0,r.jsx)(e.code,{children:"failed"})," 失败 / ",(0,r.jsx)(e.code,{children:"cancelled"})," 被取消 / ",(0,r.jsx)(e.code,{children:"ambiguous"})," 无法确定"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"output.status"})}),(0,r.jsx)(e.td,{children:"有没有最终回答？"}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"available"})," 有正文 / ",(0,r.jsx)(e.code,{children:"empty"})," 明确没有输出 / ",(0,r.jsx)(e.code,{children:"unavailable"})," 拿不到"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"deliveries[].status"})}),(0,r.jsx)(e.td,{children:"回答发到飞书了吗？"}),(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"delivered"})," 已送达 / ",(0,r.jsx)(e.code,{children:"partial"})," 部分送达 / ",(0,r.jsx)(e.code,{children:"failed"})," 失败 / ",(0,r.jsx)(e.code,{children:"unknown"})," 不确定 / ",(0,r.jsx)(e.code,{children:"suppressed"})," 被主动不发"]})]})]})]}),`
`,(0,r.jsx)(e.p,{children:"所以「模型答完了」不等于「消息送达了」，「接口返回 200」也不等于「任务成功」，要分别看这三个字段。"}),`
`,(0,r.jsxs)(e.h2,{id:"第-1-步给机器人打开开关",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-1-步给机器人打开开关",children:"#"}),"第 1 步：给机器人打开开关"]}),`
`,(0,r.jsxs)(e.p,{children:["在目标机器人的 ",(0,r.jsx)(e.code,{children:"bots.json"})," 条目里加上："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "turnResults"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"enabled"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["默认关闭，只有写成 ",(0,r.jsx)(e.code,{children:"true"})," 才算打开。"]}),`
`,(0,r.jsx)(e.li,{children:"只对之后的新轮次生效，打开前的历史轮次查不到。"}),`
`,(0,r.jsx)(e.li,{children:"关掉开关后，这个机器人已缓存的结果会被清空。"}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"apiOnly"}),"（",(0,r.jsx)(e.a,{href:"/api-core-only.html",children:"Core-only"}),"）机器人和开了读隔离（",(0,r.jsx)(e.code,{children:"readIsolation"}),"）的机器人不支持，查询会返回 ",(0,r.jsx)(e.code,{children:"unsupported_mode"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"第-2-步找到要查的那一轮",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-2-步找到要查的那一轮",children:"#"}),"第 2 步：找到要查的那一轮"]}),`
`,(0,r.jsx)(e.p,{children:"你需要两个 ID："}),`





















`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"参数"}),(0,r.jsx)(e.th,{children:"是什么"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"sessionId"})}),(0,r.jsx)(e.td,{children:"会话 ID（话题对应的 botmux 会话）"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"turnId"})}),(0,r.jsxs)(e.td,{children:["轮次 ID，是一条 ",(0,r.jsx)(e.code,{children:"om_"})," 开头的飞书消息 ID，通常就是触发这一轮的那条消息（新开话题时可能是话题的锚点消息）"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsxs)(e.td,{children:[(0,r.jsx)(e.code,{children:"dispatchAttempt"}),"（可选）"]}),(0,r.jsx)(e.td,{children:"同一条消息被重新派发时的尝试序号，非负整数"})]})]})]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"dispatchAttempt"})," 不传，表示「这一轮本来就没有尝试序号」，",(0,r.jsx)(e.strong,{children:"不是"}),"「取最新一次」。"]}),`
`,(0,r.jsxs)(e.h2,{id:"第-3-步发请求",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-3-步发请求",children:"#"}),"第 3 步：发请求"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"GET /api/sessions/<sessionId>/turns/<turnId>/result"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"GET /api/sessions/<sessionId>/turns/<turnId>/result?dispatchAttempt=1"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["请求要发给",(0,r.jsx)(e.strong,{children:"这个机器人自己的 daemon"}),"，并带上本机可信宿主签名："]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"找端口"}),"：每个在线 daemon 会在数据目录写一个描述文件，默认是 ",(0,r.jsx)(e.code,{children:"~/.botmux/data/dashboard-daemons/<机器人 App ID>.json"}),"，里面的 ",(0,r.jsx)(e.code,{children:"ipcPort"})," 就是端口。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"签名"}),"：和 Core-only API 的签名接口用同一套方法，三个请求头 ",(0,r.jsx)(e.code,{children:"X-Botmux-Cli-Ts"})," / ",(0,r.jsx)(e.code,{children:"X-Botmux-Cli-Nonce"})," / ",(0,r.jsx)(e.code,{children:"X-Botmux-Cli-Auth"}),"，密钥是 ",(0,r.jsx)(e.code,{children:"~/.botmux/.dashboard-secret"}),"。具体算法和参考代码见 ",(0,r.jsx)(e.a,{href:"/api-core-only.html",children:"Core-only API"})," 第 6 节「签名怎么算」。"]}),`
`,(0,r.jsxs)(e.li,{children:["请求地址是本机回环 ",(0,r.jsx)(e.code,{children:"http://127.0.0.1:<ipcPort>"}),"。回环只是能连上，权限仍然靠签名。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"查哪个机器人由收到请求的 daemon 决定，没有「跨机器人查询」的参数。知道某个结果的 ID 也不等于有权读它，签名才是权限。"}),`
`,(0,r.jsxs)(e.h2,{id:"读懂返回",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#读懂返回",children:"#"}),"读懂返回"]}),`
`,(0,r.jsxs)(e.p,{children:["HTTP 状态码只说明",(0,r.jsx)(e.strong,{children:"查询本身"}),"是否成功："]}),`

























`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"HTTP"}),(0,r.jsx)(e.th,{children:"什么时候"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"200"})}),(0,r.jsxs)(e.td,{children:["查询完成，具体情况看 body 里的 ",(0,r.jsx)(e.code,{children:"status"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"400"})}),(0,r.jsxs)(e.td,{children:["参数不对，比如 ",(0,r.jsx)(e.code,{children:"dispatchAttempt"})," 不是非负整数、带了别的查询参数（",(0,r.jsx)(e.code,{children:"reason: invalid_reference"}),"）"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"401"})}),(0,r.jsx)(e.td,{children:"没签名或签名不对"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"403"})}),(0,r.jsxs)(e.td,{children:["请求没通过可信宿主校验（",(0,r.jsx)(e.code,{children:"reason: trusted_host_required"}),"）"]})]})]})]}),`
`,(0,r.jsxs)(e.p,{children:["body 里的 ",(0,r.jsx)(e.code,{children:"status"}),"："]}),`






























`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:(0,r.jsx)(e.code,{children:"status"})}),(0,r.jsx)(e.th,{children:"含义"}),(0,r.jsx)(e.th,{children:"该怎么办"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"ready"})}),(0,r.jsxs)(e.td,{children:["结果齐了，带 ",(0,r.jsx)(e.code,{children:"result"})," 对象"]}),(0,r.jsx)(e.td,{children:"直接用"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"not_ready"})}),(0,r.jsx)(e.td,{children:"只看到一部分事实（比如跑完了但还没确认送达）"}),(0,r.jsx)(e.td,{children:"稍后再查"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"unavailable"})}),(0,r.jsxs)(e.td,{children:["拿不到，",(0,r.jsx)(e.code,{children:"reason"})," 说明原因"]}),(0,r.jsx)(e.td,{children:"看下表"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"not_found"})}),(0,r.jsx)(e.td,{children:"没有这一轮的记录，或已过期被清掉"}),(0,r.jsx)(e.td,{children:"不会从历史文件里恢复"})]})]})]}),`
`,(0,r.jsxs)(e.p,{children:["常见的 ",(0,r.jsx)(e.code,{children:"reason"}),"："]}),`

























`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:(0,r.jsx)(e.code,{children:"reason"})}),(0,r.jsx)(e.th,{children:"含义"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"disabled"})}),(0,r.jsxs)(e.td,{children:["这个机器人没开 ",(0,r.jsx)(e.code,{children:"turnResults"})]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"unsupported_mode"})}),(0,r.jsx)(e.td,{children:"机器人或这一轮属于不支持的模式（见下文「哪些轮次不收集」）"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"result_not_settled"})}),(0,r.jsx)(e.td,{children:"等了 5 分钟仍没凑齐结果，已放弃"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:(0,r.jsx)(e.code,{children:"result_too_large"})}),(0,r.jsxs)(e.td,{children:["出现在 ",(0,r.jsx)(e.code,{children:"output.reason"}),"：正文超过 1 MiB，不返回截断版"]})]})]})]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"ready"})," 时的完整示例："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "status"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ready"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "result"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "version"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "ref"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "botId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "example_app"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "sessionId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "example_session"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "turnId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "om_example"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "source"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "kind"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "im"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "platform"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "lark"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "chatId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oc_example"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "messageId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "om_example"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "execution"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"status"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "completed"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "output"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "status"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "available"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "format"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "markdown"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "source"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "transcript"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "content"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "本轮完整的最终正文"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "deliveries"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [{"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "channel"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "im"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "status"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "delivered"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "platform"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "lark"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "chatId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oc_example"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "messages"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        { "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"kind"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "primary"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "messageId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "om_reply"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        { "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"kind"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "attachment"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "messageId"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "om_full_answer"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      ]"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }]"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsx)(e.p,{children:"几个容易误解的点："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"output.content"})," 是这一轮",(0,r.jsx)(e.strong,{children:"最终采用的回答"}),"，不含思考过程和中间进度。"]}),`
`,(0,r.jsxs)(e.li,{children:["执行失败（",(0,r.jsx)(e.code,{children:"failed"}),"）时不会给出半截回答。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"messages"})," 只列",(0,r.jsx)(e.strong,{children:"确认发送成功"}),"的消息：",(0,r.jsx)(e.code,{children:"primary"})," 是主回复，",(0,r.jsx)(e.code,{children:"attachment"})," 是回答太长时另发的完整 Markdown 附件。卡片已经存在不代表最后一次更新成功。"]}),`
`,(0,r.jsx)(e.li,{children:"如果回答被平台内容审核拦下，这个接口也不会把正文给你，不能用它绕过审核。"}),`
`,(0,r.jsx)(e.li,{children:"拿不到的时间、耗时字段直接省略，不会填猜测值。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"哪些轮次会收集",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#哪些轮次会收集",children:"#"}),"哪些轮次会收集"]}),`
`,(0,r.jsxs)(e.p,{children:["支持：在飞书群/话题里由真实消息触发的",(0,r.jsx)(e.strong,{children:"普通轮次"}),"，回答以普通方式发回原群。"]}),`
`,(0,r.jsxs)(e.p,{children:["不收集（查询返回 ",(0,r.jsx)(e.code,{children:"unavailable"})," 或 ",(0,r.jsx)(e.code,{children:"not_found"}),"）："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["会议助手、",(0,r.jsx)(e.a,{href:"/doc-comment.html",children:"文档评论"}),"、私密回复、沙盒里不能直接发卡片的会话；"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.a,{href:"/schedule.html",children:"静默定时任务"}),"、",(0,r.jsx)(e.a,{href:"/adopt.html",children:"接管（adopt）"})," 的会话、headless / HTTP 触发的轮次；"]}),`
`,(0,r.jsx)(e.li,{children:"在已有会话里直接输入 CLI 原生命令（raw passthrough）的轮次，因为它没有可信的来源消息。冷启动时的首条 passthrough 如果带着真实来源消息，仍可能被收集；"}),`
`,(0,r.jsxs)(e.li,{children:["回复复用旧卡片、或者无法证明完整送达的发送方式，这类保持 ",(0,r.jsx)(e.code,{children:"not_ready"})," / ",(0,r.jsx)(e.code,{children:"unavailable"}),"，不会去猜。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/webhook.html",children:"Webhook"}),"、",(0,r.jsx)(e.a,{href:"/headless-session.html",children:"headless"}),"、",(0,r.jsx)(e.a,{href:"/workflow.html",children:"工作流"})," 各自的结果接口保持不变，本功能不替代它们。"]}),`
`,(0,r.jsx)(e.p,{children:"某个会话或某一轮变成不支持时，只清掉那一条结果，同一机器人的其它结果不受影响。"}),`
`,(0,r.jsxs)(e.h2,{id:"保留多久",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#保留多久",children:"#"}),"保留多久"]}),`
`,(0,r.jsx)(e.p,{children:"结果只放在 daemon 内存里："}),`





























`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"限制"}),(0,r.jsx)(e.th,{children:"数值"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"同时保留的轮次"}),(0,r.jsx)(e.td,{children:"最多 128 个（含未完成的）"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"总容量"}),(0,r.jsx)(e.td,{children:"16 MiB，超出时先淘汰最早的"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"单个结果"}),(0,r.jsx)(e.td,{children:"最多 1 MiB"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"已完成结果"}),(0,r.jsx)(e.td,{children:"保留 15 分钟"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"未完成结果"}),(0,r.jsx)(e.td,{children:"最多等 5 分钟"})]})]})]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"读取不会延长保留时间。"}),`
`,(0,r.jsx)(e.li,{children:"daemon 重启后全部清空。"}),`
`,(0,r.jsxs)(e.li,{children:["它",(0,r.jsx)(e.strong,{children:"不是"}),"去重或恢复账本：不保证重启后还能读到，不会自动重投，也不保证 exactly-once。"]}),`
`,(0,r.jsxs)(e.li,{children:["现有的 ",(0,r.jsx)(e.code,{children:"turn.completed"})," Webhook 和反馈数据库仍然只记元数据，不会因此多存全文。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"进阶嵌入宿主的完成回调",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#进阶嵌入宿主的完成回调",children:"#"}),"进阶：嵌入宿主的完成回调"]}),`
`,(0,r.jsxs)(e.p,{children:["如果你是把 botmux 当库嵌入的宿主，可以给 worker-pool 传一个可选回调 ",(0,r.jsx)(e.code,{children:"onTurnResult(result)"}),"。每一轮结果凑齐后，会把和接口里一样的只读快照推给它。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"默认没有回调，不会执行任何外部命令。"}),`
`,(0,r.jsx)(e.li,{children:"回调抛错或 10 秒内没结束，只会记一条日志，不会重发原回答、不会让模型重试。"}),`
`,(0,r.jsx)(e.li,{children:"超时不会中断你的回调代码，也不能说明你的业务动作没发生。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"拿到结果后要去做别的事（建群、邀请、部署、改配置、转发到别的群），请自己另外核验身份、目标范围和写权限。读到结果不代表拥有这些权限。"})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["zh%2Fturn-results.md"]={toc:[{id:"三件事分开看",text:"三件事分开看",depth:2},{id:"第-1-步给机器人打开开关",text:"第 1 步：给机器人打开开关",depth:2},{id:"第-2-步找到要查的那一轮",text:"第 2 步：找到要查的那一轮",depth:2},{id:"第-3-步发请求",text:"第 3 步：发请求",depth:2},{id:"读懂返回",text:"读懂返回",depth:2},{id:"哪些轮次会收集",text:"哪些轮次会收集",depth:2},{id:"保留多久",text:"保留多久",depth:2},{id:"进阶嵌入宿主的完成回调",text:"进阶：嵌入宿主的完成回调",depth:2}],title:"单轮结果（TurnResult）",headingTitle:"单轮结果（TurnResult）",frontmatter:{}},n.d(e,{},{default:c})}}]);