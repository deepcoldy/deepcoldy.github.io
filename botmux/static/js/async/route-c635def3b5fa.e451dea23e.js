"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["s"],{v(s,e,r){r.N(e);var n=r.r("A"),i=r.r("R");function d(s){let e={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"无群自动化会话session--headless",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无群自动化会话session--headless",children:"#"}),"无群自动化会话（session / headless）"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"botmux session"})," 让脚本、CI 或定时任务",(0,n.jsx)(e.strong,{children:"不进飞书群"}),"也能起一个 AI 会话：发 prompt、等它做完、把结果取回来。需要给人看时，再一条命令把会话发布到新群，或绑定到已有的群 / 话题，大家接着在飞书里聊。"]}),`
`,(0,n.jsx)(e.p,{children:"适合这些场景："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"CI 里让 AI 先做一轮代码检查，有问题才拉群通知人；"}),`
`,(0,n.jsx)(e.li,{children:"脚本批量跑分析任务，只要文本结果，不想刷屏；"}),`
`,(0,n.jsx)(e.li,{children:"先在后台把调查做完，再把「已有上下文 + 总结」一次性交给团队。"}),`
`]}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsxs)(e.p,{children:["两套命令的关系：",(0,n.jsx)(e.code,{children:"botmux session"})," 是",(0,n.jsx)(e.strong,{children:"面向自动化的稳定入口"}),"，",(0,n.jsx)(e.code,{children:"botmux headless"})," 是它底下的实现层。写脚本优先用 ",(0,n.jsx)(e.code,{children:"session"}),"；需要更细的控制（比如只发某一轮结果、不搬会话）时再用 ",(0,n.jsx)(e.code,{children:"headless"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"三步上手",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#三步上手",children:"#"}),"三步上手"]}),`
`,(0,n.jsxs)(e.p,{children:["前提：本机 botmux daemon 已经在跑（",(0,n.jsx)(e.code,{children:"botmux start"}),"）。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 1. 起会话并跑第一轮，等它做完"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" session"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" start"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --headless"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"机器人"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"名"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --working-dir"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ~/repo"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --prompt-file"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" task.md"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --json"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" start.json"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"SID"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"$("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"jq"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -r"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" .sessionId"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" start.json"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")       "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# hl_ 开头的会话 ID"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"jq"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -r"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '.output.content'"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" start.json"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"       # 第一轮的回复"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 2. 需要的话，继续追问，或者再取一次结果"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" session"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" send"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$SID"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --prompt-file"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" followup.md"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --wait"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --json"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" session"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" result"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$SID"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --json"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 3. 想让人看：建个新群，把会话发布过去"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" session"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" publish"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$SID"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --create-group"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "依赖升级排查"'})]})]})})}),`
`,(0,n.jsx)(e.p,{children:"第 3 步会做三件事："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["用这个机器人新建一个飞书群（",(0,n.jsx)(e.code,{children:"--chat-id"})," 则直接用已有群）；"]}),`
`,(0,n.jsxs)(e.li,{children:["在群里开一个话题，把会话",(0,n.jsx)(e.strong,{children:"搬进"}),"这个话题；"]}),`
`,(0,n.jsxs)(e.li,{children:["让 AI ",(0,n.jsx)(e.strong,{children:"先总结到目前为止的上下文"}),"（做了什么、关键结论和证据、还没解决的问题、建议下一步），再把总结发到话题里。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["之后在这个话题里回复，就是在和",(0,n.jsx)(e.strong,{children:"同一个会话、同一份记忆"}),"继续对话。"]}),`
`,(0,n.jsxs)(e.h2,{id:"会话-id",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#会话-id",children:"#"}),"会话 ID"]}),`
`,(0,n.jsx)(e.p,{children:"起会话后会拿到两个 ID，命令里都能用："}),`




















`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"ID"}),(0,n.jsx)(e.th,{children:"样子"}),(0,n.jsx)(e.th,{children:"说明"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:["会话 ID（",(0,n.jsx)(e.code,{children:"sessionId"})," / ",(0,n.jsx)(e.code,{children:"headlessId"}),"）"]}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"hl_"})," 开头"]}),(0,n.jsx)(e.td,{children:"推荐在脚本里保存它"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:["botmux 会话 ID（",(0,n.jsx)(e.code,{children:"botmuxSessionId"}),"）"]}),(0,n.jsx)(e.td,{children:"UUID"}),(0,n.jsxs)(e.td,{children:["和 ",(0,n.jsx)(e.code,{children:"botmux ls"})," 等其它命令里看到的一致"]})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"botmux headless"})," 的子命令还接受 ID 前缀（要能唯一匹配）；",(0,n.jsx)(e.code,{children:"session publish"})," 需要完整 ID。"]}),`
`,(0,n.jsxs)(e.h2,{id:"session-命令一览",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#session-命令一览",children:"#"}),(0,n.jsx)(e.code,{children:"session"})," 命令一览"]}),`













































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"我想…"}),(0,n.jsx)(e.th,{children:"命令"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"起会话并跑第一轮"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux session start --headless --bot <bot> [--working-dir <dir>] --prompt-file <path>"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"在已有会话里再发一轮"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux session send <id> --prompt-file <path> [--wait]"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"等当前这一轮跑完"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux session wait <id> [--trigger-id <triggerId>]"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"立刻查结果（不等）"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux session result <id> [--trigger-id <triggerId>]"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"列出本机的 headless 会话"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux session list [--bot <larkAppId>]"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"绑定到已有群 / 话题"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"botmux session bind <id> --chat-id <oc_xxx> [--into <om_xxx>]"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"总结后发布到新群"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:'botmux session publish <id> --create-group --name "任务名"'})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"总结后发布到已有群"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:'botmux session publish <id> --chat-id <oc_xxx> [--name "话题标题"]'})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"纯模型结构化调用"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"botmux session invoke <start|result|cancel|capabilities> --bot <larkAppId>"}),"，见下文"]})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:["所有命令都支持 ",(0,n.jsx)(e.code,{children:"--json"}),"，输出一段 JSON，方便 ",(0,n.jsx)(e.code,{children:"jq"})," 解析。不加时输出精简文本："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"start"}),"：第一行是会话 ID，后面是回复内容；"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"send --wait"})," / ",(0,n.jsx)(e.code,{children:"wait"})," / ",(0,n.jsx)(e.code,{children:"result"}),"：完成时输出回复内容，否则输出状态（如 ",(0,n.jsx)(e.code,{children:"running"}),"）；"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"publish"}),"：第一行是群 ID，第二行是总结那一轮的 ",(0,n.jsx)(e.code,{children:"triggerId"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"send"})," / ",(0,n.jsx)(e.code,{children:"wait"})," / ",(0,n.jsx)(e.code,{children:"result"})," / ",(0,n.jsx)(e.code,{children:"list"})," / ",(0,n.jsx)(e.code,{children:"bind"}),"（以及 ",(0,n.jsx)(e.code,{children:"create"})," / ",(0,n.jsx)(e.code,{children:"run"}),"）会原样转给对应的 ",(0,n.jsx)(e.code,{children:"botmux headless"})," 子命令，参数一致。"]}),`
`,(0,n.jsxs)(e.p,{children:["本机 headless 目录无法读取时，列表退出码为 1，",(0,n.jsx)(e.code,{children:"--json"})," 返回 ",(0,n.jsx)(e.code,{children:"headless_inventory_unavailable"}),"。存在损坏的会话记录时返回 ",(0,n.jsx)(e.code,{children:"headless_inventory_partial"}),"，可读取的会话仍保留在结果中。使用 ",(0,n.jsx)(e.code,{children:"--bot"})," 时，仅能明确归属该 Bot 的损坏记录会影响结果。新安装尚未生成 headless 目录时仍会成功返回空列表。"]}),`
`,(0,n.jsxs)(e.h2,{id:"常用参数",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常用参数",children:"#"}),"常用参数"]}),`























































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"参数"}),(0,n.jsx)(e.th,{children:"用在"}),(0,n.jsx)(e.th,{children:"说明"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--bot"})}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"start"})}),(0,n.jsx)(e.td,{children:"机器人名或 larkAppId。本机只有一个 daemon 在线时可以省略；多个时必须写"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--working-dir"})}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"start"})}),(0,n.jsx)(e.td,{children:"会话的工作目录。不写时用机器人的默认目录，再没有就用 daemon 的当前目录"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"--prompt-file"})," / ",(0,n.jsx)(e.code,{children:"--prompt"})]}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"start"})," / ",(0,n.jsx)(e.code,{children:"send"})]}),(0,n.jsxs)(e.td,{children:["提示词来源，二选一；都不写时从 stdin 读。",(0,n.jsx)(e.code,{children:"--prompt-file -"})," 也表示 stdin"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--model"})}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"start"})}),(0,n.jsx)(e.td,{children:"这个会话用的模型"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--reasoning-effort"})}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"start"})}),(0,n.jsxs)(e.td,{children:["思考强度：",(0,n.jsx)(e.code,{children:"low"})," / ",(0,n.jsx)(e.code,{children:"medium"})," / ",(0,n.jsx)(e.code,{children:"high"})," / ",(0,n.jsx)(e.code,{children:"xhigh"})," / ",(0,n.jsx)(e.code,{children:"max"})," / ",(0,n.jsx)(e.code,{children:"ultra"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--timeout"})}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"start"})," / ",(0,n.jsx)(e.code,{children:"send"})," / ",(0,n.jsx)(e.code,{children:"wait"})]}),(0,n.jsxs)(e.td,{children:["命令",(0,n.jsx)(e.strong,{children:"最多等多少秒"}),"，范围 1–86400，默认 300"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--name"})}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"start"})," / ",(0,n.jsx)(e.code,{children:"publish"})]}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"start"})," 里是会话标题；",(0,n.jsx)(e.code,{children:"publish --create-group"})," 里是群名（必填），也作为话题标题"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--trigger-id"})}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"wait"})," / ",(0,n.jsx)(e.code,{children:"result"})]}),(0,n.jsx)(e.td,{children:"指定某一轮；不写时取最近一轮"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--json"})}),(0,n.jsx)(e.td,{children:"全部"}),(0,n.jsx)(e.td,{children:"输出 JSON"})]})]})]}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"--timeout"})," 只管命令等多久，是一个总期限：每次查结果的请求（含响应头、响应体）和查询间隔都算在内，某次请求卡住也会按时结束。超时后命令以",(0,n.jsx)(e.strong,{children:"退出码 1"})," 结束，AI 那边",(0,n.jsx)(e.strong,{children:"还在继续跑"}),"，之后用 ",(0,n.jsx)(e.code,{children:"session wait"})," 或 ",(0,n.jsx)(e.code,{children:"session result"})," 再取，不要重新提交。用 ",(0,n.jsx)(e.code,{children:"--json"})," 时，超时的结果里 ",(0,n.jsx)(e.code,{children:"ok"})," 为 ",(0,n.jsx)(e.code,{children:"false"}),"、带 ",(0,n.jsx)(e.code,{children:'"timedOut": true'}),"，最后看到的状态可能是 ",(0,n.jsx)(e.code,{children:"running"}),"，也可能因为一直没收到响应而没有状态。",(0,n.jsx)(e.code,{children:"run"}),"/",(0,n.jsx)(e.code,{children:"send --wait"})," 的等待从提交成功后开始计时。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["结果状态（",(0,n.jsx)(e.code,{children:"state"}),"）："]}),`





























`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"状态"}),(0,n.jsx)(e.th,{children:"含义"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"running"})}),(0,n.jsx)(e.td,{children:"还在跑"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"completed"})}),(0,n.jsxs)(e.td,{children:["完成，回复在 ",(0,n.jsx)(e.code,{children:"output.content"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"failed"})}),(0,n.jsx)(e.td,{children:"失败"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"interrupted"})}),(0,n.jsx)(e.td,{children:"被中断"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"not_found"})}),(0,n.jsx)(e.td,{children:"找不到这个会话或这一轮"})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:["回合被中断（",(0,n.jsx)(e.code,{children:"interrupted"}),"）、失败（",(0,n.jsx)(e.code,{children:"failed"}),"）、找不到（",(0,n.jsx)(e.code,{children:"not_found"}),"）、结果查询失败或等待超时，命令都以 1 退出；参数错误以 2 退出。",(0,n.jsx)(e.code,{children:"result"})," 只查询一次，读到 ",(0,n.jsx)(e.code,{children:"running"})," 时退出码为 0，自动化应检查 ",(0,n.jsx)(e.code,{children:"state"})," 是否为所需终态。结果回执必须回显所查询的 trigger ID；ID 缺失或与请求不一致时按查询失败处理（退出 1，且不输出无法归属到本轮的内容）。"]}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"session start"})," 等待结束但轮次失败或超时（退出码非 0、输出中带 ",(0,n.jsx)(e.code,{children:"result"}),"）时，仍输出上面那种精简格式并沿用退出码，其中 ",(0,n.jsx)(e.code,{children:"sessionId"})," 即底层的 ",(0,n.jsx)(e.code,{children:"created.headlessId"}),"，完整原始响应在 ",(0,n.jsx)(e.code,{children:"raw"})," 字段里；只有提交被拒、参数错误等没有等待结果的非零退出，才原样输出底层 ",(0,n.jsx)(e.code,{children:"headless run"})," 的 JSON。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"发布和绑定让人接手",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发布和绑定让人接手",children:"#"}),"发布和绑定：让人接手"]}),`



































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"我想…"}),(0,n.jsx)(e.th,{children:"用"}),(0,n.jsx)(e.th,{children:"会话去哪"}),(0,n.jsx)(e.th,{children:"群里会看到"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"交给团队，并先给一份总结"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"session publish"})}),(0,n.jsx)(e.td,{children:"搬进新话题"}),(0,n.jsx)(e.td,{children:"话题标题 + AI 现写的总结"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"搬进某个已有话题"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"session bind --into <om_xxx>"})}),(0,n.jsx)(e.td,{children:"搬进该话题"}),(0,n.jsx)(e.td,{children:"最近一轮的回复"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"搬进已有群，新开一个话题"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"session bind --chat-id <oc_xxx>"})}),(0,n.jsx)(e.td,{children:"搬进新话题（标题是会话标题）"}),(0,n.jsx)(e.td,{children:"最近一轮的回复"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"只把某一轮结果贴到群里，不搬会话"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"headless publish"})}),(0,n.jsx)(e.td,{children:"留在后台"}),(0,n.jsx)(e.td,{children:"那一轮的回复"})]})]})]}),`
`,(0,n.jsx)(e.p,{children:"几点说明："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"机器人要在目标群里"}),"，否则发不进去。用 ",(0,n.jsx)(e.code,{children:"--create-group"})," 时，群由这个机器人新建，并把这个机器人 ",(0,n.jsx)(e.code,{children:"allowedUsers"})," 里的第一个用户拉进群。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--create-group"})," 建的群会自动绑定到会话的工作目录，之后在群里开新话题也直接用这个目录。"]}),`
`,(0,n.jsxs)(e.li,{children:["换一份总结要求：",(0,n.jsx)(e.code,{children:"publish"})," 支持 ",(0,n.jsx)(e.code,{children:'--summary-prompt "<文本>"'})," 或 ",(0,n.jsx)(e.code,{children:"--summary-prompt-file <路径>"})," 覆盖默认的总结提示词。"]}),`
`,(0,n.jsxs)(e.li,{children:["搬会话要求它",(0,n.jsx)(e.strong,{children:"当前空闲"}),"。AI 正在跑某一轮时会被拒绝，等这一轮结束再试。"]}),`
`,(0,n.jsxs)(e.li,{children:["搬走的是同一个 CLI 进程和同一份记忆，和 ",(0,n.jsx)(e.a,{href:"/relay.html",children:"会话接力（Relay）"})," 是同一套机制。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"bind"})," 默认把最近一轮的回复补发到群里，这时最近一轮必须已经完成、并且有回复内容，否则会被拒绝；不想补发加 ",(0,n.jsx)(e.code,{children:"--replay none"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"botmux-headless底层命令",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#botmux-headless底层命令",children:"#"}),(0,n.jsx)(e.code,{children:"botmux headless"}),"：底层命令"]}),`
`,(0,n.jsx)(e.p,{children:"需要更细的控制时直接用它。"}),`









































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"子命令"}),(0,n.jsx)(e.th,{children:"作用"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"create"})}),(0,n.jsxs)(e.td,{children:["只建会话，不发 prompt。可带 ",(0,n.jsx)(e.code,{children:"--bot"})," ",(0,n.jsx)(e.code,{children:"--title"})," ",(0,n.jsx)(e.code,{children:"--working-dir"})," ",(0,n.jsx)(e.code,{children:"--model"})," ",(0,n.jsx)(e.code,{children:"--reasoning-effort"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"run"})}),(0,n.jsxs)(e.td,{children:["发一轮 prompt。不带 ",(0,n.jsx)(e.code,{children:"--session"})," 时先新建会话；加 ",(0,n.jsx)(e.code,{children:"--wait"})," 才会等结果"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"send --session <id>"})}),(0,n.jsx)(e.td,{children:"往已有会话发一轮（也可以把 ID 写在第一个参数）"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"wait <id>"})}),(0,n.jsx)(e.td,{children:"等某一轮结束，默认最多 300 秒"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"result <id>"})}),(0,n.jsx)(e.td,{children:"立刻查某一轮结果"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"list"})," / ",(0,n.jsx)(e.code,{children:"ls"})]}),(0,n.jsxs)(e.td,{children:["列出会话，可用 ",(0,n.jsx)(e.code,{children:"--bot <larkAppId>"})," 过滤"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"publish <id>"})}),(0,n.jsxs)(e.td,{children:["把某一轮结果作为文本发到群：",(0,n.jsx)(e.code,{children:"--chat-id"})," 指定群（不写就用已绑定的群），",(0,n.jsx)(e.code,{children:"--into <om_xxx>"})," 回复到某话题"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"bind <id> --chat-id <oc_xxx>"})}),(0,n.jsx)(e.td,{children:"把会话搬到群里，见下"})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"bind"})," 的参数："]}),`






























`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"参数"}),(0,n.jsx)(e.th,{children:"默认"}),(0,n.jsx)(e.th,{children:"说明"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--scope thread|chat"})}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"thread"})}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"thread"}),"：话题会话；",(0,n.jsx)(e.code,{children:"chat"}),"：整个群作为会话"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--into <om_xxx>"})}),(0,n.jsx)(e.td,{children:"无"}),(0,n.jsxs)(e.td,{children:["绑定到这条消息所在的话题。不写时自动发一条标题消息作为新话题。",(0,n.jsx)(e.code,{children:"--scope chat"})," 时必须带它（作为定位用的锚点消息）"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--title"})}),(0,n.jsx)(e.td,{children:"会话标题"}),(0,n.jsx)(e.td,{children:"新话题的标题"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--replay latest|none"})}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"latest"})}),(0,n.jsxs)(e.td,{children:["是否把最近一轮（或 ",(0,n.jsx)(e.code,{children:"--trigger-id"})," 指定的那轮）回复发进群"]})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"session start"})," 等价于 ",(0,n.jsx)(e.code,{children:"headless run --wait --json"}),"，只是把输出整理成更短的 JSON（",(0,n.jsx)(e.code,{children:"sessionId"}),"、",(0,n.jsx)(e.code,{children:"triggerId"}),"、",(0,n.jsx)(e.code,{children:"state"}),"、",(0,n.jsx)(e.code,{children:"output"}),"，完整原始响应在 ",(0,n.jsx)(e.code,{children:"raw"})," 里）；超时时同样输出这个结构，并以退出码 1 结束。"]}),`
`,(0,n.jsxs)(e.p,{children:["退出码（",(0,n.jsx)(e.code,{children:"wait"}),"、",(0,n.jsx)(e.code,{children:"run/send --wait"}),"、",(0,n.jsx)(e.code,{children:"result"}),"）："]}),`





















`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"情况"}),(0,n.jsx)(e.th,{children:"退出码"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:["等到 ",(0,n.jsx)(e.code,{children:"completed"})]}),(0,n.jsx)(e.td,{children:"0"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"failed"}),"、",(0,n.jsx)(e.code,{children:"not_found"}),"、请求失败或等待超时"]}),(0,n.jsx)(e.td,{children:"1"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"参数错误"}),(0,n.jsx)(e.td,{children:"2"})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"result"})," 只查一次，读到 ",(0,n.jsx)(e.code,{children:"running"})," 也是退出 0；自动化应检查 ",(0,n.jsx)(e.code,{children:"state"})," 是否为所需的终态，不能把提交成功或查询成功当作任务完成。"]}),`
`,(0,n.jsxs)(e.h2,{id:"session-invoke纯模型结构化调用",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#session-invoke纯模型结构化调用",children:"#"}),(0,n.jsx)(e.code,{children:"session invoke"}),"：纯模型结构化调用"]}),`
`,(0,n.jsxs)(e.p,{children:["这是另一种用法：",(0,n.jsx)(e.strong,{children:"不跑 Agent、不调用任何工具"}),"，只让模型按你给的 JSON Schema 返回结构化结果。适合做分类、抽取这类「问一次、拿 JSON」的任务。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" session"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" invoke"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" capabilities"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"larkAppI"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"      # 先看这个机器人支不支持"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" session"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" invoke"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" start"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --bot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"larkAppI"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --request-file"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" req.json"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --wait-ms"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 60000"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" session"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" invoke"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" result"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"larkAppI"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --request-id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" job-001"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --wait-ms"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 30000"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" session"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" invoke"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" cancel"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"larkAppI"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --request-id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" job-001"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"req.json"})," 示例："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "requestId"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "job-001"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "prompt"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "判断这段日志是否是网络超时：..."'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "model"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "<模型名>"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "deadlineMs"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 60000"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "outputSchema"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "type"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "object"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "properties"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"timeout"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"type"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "boolean"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "reason"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"type"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "string"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" } }"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "required"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"timeout"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "reason"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "additionalProperties"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsx)(e.p,{children:"要点："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--bot"})," 这里要写 ",(0,n.jsx)(e.strong,{children:"larkAppId"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["要求比较严：机器人得是 ",(0,n.jsx)(e.a,{href:"/api-core-only.html",children:"Core-only 模式"}),"的专用机器人，不开沙盒、不配额外环境变量等；目前只有部分 CLI 支持（Claude Code、Codex、OpenCode、Pi 等）。是否可用以 ",(0,n.jsx)(e.code,{children:"capabilities"})," 返回的 ",(0,n.jsx)(e.code,{children:"supported"})," 为准。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"deadlineMs"}),"（100–300000）到了会真正停止推理；",(0,n.jsx)(e.code,{children:"--wait-ms"}),"（最多 300000）只控制命令等多久。正数等待时间也覆盖结果读取。到期时若已确认本次请求仍在运行，命令返回最近的 ",(0,n.jsx)(e.code,{children:"running"})," 结果；若未收到有效结果，退出码为 1。",(0,n.jsx)(e.code,{children:"start"})," 从提交被接受后开始等待。如需再次查询，使用同一请求 ID 执行 ",(0,n.jsx)(e.code,{children:"result"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["Schema 只支持常用关键字（",(0,n.jsx)(e.code,{children:"type"})," ",(0,n.jsx)(e.code,{children:"properties"})," ",(0,n.jsx)(e.code,{children:"required"})," ",(0,n.jsx)(e.code,{children:"additionalProperties"})," ",(0,n.jsx)(e.code,{children:"items"})," ",(0,n.jsx)(e.code,{children:"enum"})," ",(0,n.jsx)(e.code,{children:"description"}),"），对象必须写全 ",(0,n.jsx)(e.code,{children:"required"})," 且 ",(0,n.jsx)(e.code,{children:"additionalProperties: false"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["输出始终是一行 JSON。状态为 ",(0,n.jsx)(e.code,{children:"running"})," 或 ",(0,n.jsx)(e.code,{children:"completed"})," 时退出码 0，其它为 1。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"常见问题",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见问题",children:"#"}),"常见问题"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsxs)(e.strong,{children:["报 ",(0,n.jsx)(e.code,{children:"no online botmux daemon"})," 或 ",(0,n.jsx)(e.code,{children:"daemon not online for bot ..."}),"？"]}),`
对应机器人的 daemon 没在跑。先 `,(0,n.jsx)(e.code,{children:"botmux start"}),"，再用 ",(0,n.jsx)(e.code,{children:"botmux status"})," 确认。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsxs)(e.strong,{children:["报 ",(0,n.jsx)(e.code,{children:"multiple daemons online; pass --bot"}),"？"]}),`
本机跑着多个机器人，`,(0,n.jsx)(e.code,{children:"start"})," 时用 ",(0,n.jsx)(e.code,{children:"--bot"})," 指定一个。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"会话会在飞书里发消息吗？"}),`
不会。发布或绑定之前，会话没有对应的群，不发卡片、不发消息，结果只能通过命令取。这类轮次也不在`,(0,n.jsx)(e.a,{href:"/turn-results.html",children:"轮次结果"}),"接口的收集范围内。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"和 HTTP 触发有什么关系？"}),`
`,(0,n.jsx)(e.code,{children:"botmux headless"})," 底层就是向本机 daemon 发一个 ",(0,n.jsx)(e.code,{children:"source.type"})," 为 ",(0,n.jsx)(e.code,{children:"headless"})," 的任务请求。想直接调 HTTP 接口，看",(0,n.jsx)(e.a,{href:"/api-task-trigger.html",children:"通过 API 触发任务"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"publish 失败了，会话还在吗？"}),`
在。`,(0,n.jsx)(e.code,{children:"publish"})," 是「建群 → 绑定 → 总结 → 发总结」依次执行，哪一步失败就停在哪一步并报错。如果已经绑定成功，会话就已经在群里的话题中了，直接去话题里继续即可。"]}),`
`,(0,n.jsxs)(e.h2,{id:"相关",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关",children:"#"}),"相关"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/relay.html",children:"会话接力（Relay）"}),"：在群、话题、单聊之间搬会话"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/api-task-trigger.html",children:"通过 API 触发任务"}),"：用 HTTP 发起任务、查结果"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/api-core-only.html",children:"Core-only 模式"}),"：不接飞书、只开 HTTP 接口的 botmux"]}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"/cli-commands.html",children:"CLI 命令"})}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(d,{...s})}):d(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["zh%2Fheadless-session.md"]={toc:[{id:"三步上手",text:"三步上手",depth:2},{id:"会话-id",text:"会话 ID",depth:2},{id:"session-命令一览",text:"`session` 命令一览",depth:2},{id:"常用参数",text:"常用参数",depth:2},{id:"发布和绑定让人接手",text:"发布和绑定：让人接手",depth:2},{id:"botmux-headless底层命令",text:"`botmux headless`：底层命令",depth:2},{id:"session-invoke纯模型结构化调用",text:"`session invoke`：纯模型结构化调用",depth:2},{id:"常见问题",text:"常见问题",depth:2},{id:"相关",text:"相关",depth:2}],title:"无群自动化会话（session / headless）",headingTitle:"无群自动化会话（session / headless）",frontmatter:{}},r.d(e,{},{default:l})}}]);