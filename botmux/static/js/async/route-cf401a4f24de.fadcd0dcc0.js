"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["j"],{wX(e,s,r){r.N(s);var n=r.r("A"),i=r.r("R");function l(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"通过-api-触发-botmux-任务",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过-api-触发-botmux-任务",children:"#"}),"通过 API 触发 botmux 任务"]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsxs)(s.p,{children:["想让外部系统（任务编排器、CI、后端服务等）把一段指令交给某个 botmux 机器人执行，并用程序拿回结果？用 ",(0,n.jsx)(s.code,{children:"POST /api/trigger"}),"。机器人照常跑它的 CLI；任务可以完全不进飞书，也可以落在真实群聊或话题里。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["本文面向",(0,n.jsx)(s.strong,{children:"调用方开发者"}),"。前三节是最常用的写法，后面是完整的字段、状态码和边界说明，需要时再查。"]}),`
`,(0,n.jsx)(s.hr,{}),`
`,(0,n.jsxs)(s.h2,{id:"1-三分钟上手",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#1-三分钟上手",children:"#"}),"1. 三分钟上手"]}),`
`,(0,n.jsxs)(s.p,{children:["最常见的用法：",(0,n.jsx)(s.strong,{children:"异步触发 → 轮询结果"}),"，全程不打扰飞书。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"第 1 步：拿 token。"})," 运行 ",(0,n.jsx)(s.code,{children:"botmux dashboard"}),"，输出的登录链接里 ",(0,n.jsx)(s.code,{children:"?t="})," 后面那段就是 token（详见 §3）。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"第 2 步：触发任务。"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://<daemon-host>:7891/api/trigger"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'content-type: application/json'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Cookie: botmux_dashboard_token=$TOKEN"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -d"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '{"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "source":{"type":"webhook"},'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "target":{"kind":"turn","botId":"cli_xxx"},'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "instruction":"回复恰好一行: ASYNC_DEMO_OK",'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "envelope":{"format":"json","sourceName":"demo","trusted":false},'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "options":{"asyncReturnSessionId":true}'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"  }'"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"botId"})," 是目标机器人的飞书应用 ID（",(0,n.jsx)(s.code,{children:"bots.json"})," 里的 ",(0,n.jsx)(s.code,{children:"larkAppId"}),"）。响应会立刻返回，记下 ",(0,n.jsx)(s.code,{children:"target.sessionId"}),"："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "ok"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "triggerId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "trg_87e7b415-..."'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "action"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "queued"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "target"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"kind"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "turn"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "sessionId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2eed60c4-..."'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "chatId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http_async_..."'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "async"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"status"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "pending"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "sessionId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2eed60c4-..."'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"第 3 步：轮询结果。"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://<daemon-host>:7891/api/sessions/2eed60c4-.../trigger-result"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Cookie: botmux_dashboard_token=$TOKEN"'})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["看 ",(0,n.jsx)(s.code,{children:"state"})," 字段：",(0,n.jsx)(s.code,{children:"running"})," 就过几秒再查，",(0,n.jsx)(s.code,{children:"completed"})," 时答案在 ",(0,n.jsx)(s.code,{children:"output.content"}),"。完整状态见 §9。"]}),`
`,(0,n.jsx)(s.hr,{}),`
`,(0,n.jsxs)(s.h2,{id:"2-先想清楚两件事怎么拿结果落在哪",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#2-先想清楚两件事怎么拿结果落在哪",children:"#"}),"2. 先想清楚两件事：怎么拿结果、落在哪"]}),`
`,(0,n.jsxs)(s.p,{children:["一次触发由两个",(0,n.jsx)(s.strong,{children:"互不影响"}),"的维度决定。",(0,n.jsxs)(s.strong,{children:["是否进飞书群只由 ",(0,n.jsx)(s.code,{children:"target"})," 决定，和同步/异步无关。"]})]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsxs)(s.strong,{children:["怎么拿结果（",(0,n.jsx)(s.code,{children:"options"}),"）"]})}),`

































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"模式"}),(0,n.jsx)(s.th,{children:"怎么开"}),(0,n.jsx)(s.th,{children:"HTTP 行为"}),(0,n.jsx)(s.th,{style:{textAlign:"center"},children:"能轮询"}),(0,n.jsx)(s.th,{style:{textAlign:"center"},children:"能停止"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.strong,{children:"异步"}),"（推荐）"]}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"asyncReturnSessionId: true"})}),(0,n.jsxs)(s.td,{children:["立即返回 ",(0,n.jsx)(s.code,{children:"sessionId"})]}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✓"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"同步"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"waitForFinalOutput: true"})}),(0,n.jsx)(s.td,{children:"连接挂住，直到出结果或超时"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"—"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✗"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"即发即忘"})}),(0,n.jsx)(s.td,{children:"两个都不传"}),(0,n.jsx)(s.td,{children:"立即返回，结果走飞书正常回复"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✗（见 §6.3）"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"只能关会话"})]})]})]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsxs)(s.strong,{children:["落在哪（",(0,n.jsx)(s.code,{children:"target"}),"）"]})}),`






























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"形状"}),(0,n.jsx)(s.th,{children:"传什么"}),(0,n.jsx)(s.th,{children:"落点"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"虚拟会话"})}),(0,n.jsxs)(s.td,{children:["不传 ",(0,n.jsx)(s.code,{children:"chatId"})," / ",(0,n.jsx)(s.code,{children:"sessionId"})," / ",(0,n.jsx)(s.code,{children:"rootMessageId"})]}),(0,n.jsx)(s.td,{children:"合成会话，完全不进飞书"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"真实群聊"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"chatId"})}),(0,n.jsx)(s.td,{children:"该群的真实会话"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"已有话题"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"chatId"})," + ",(0,n.jsx)(s.code,{children:"rootMessageId"})]}),(0,n.jsx)(s.td,{children:"追加到那条话题"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"已有会话"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"sessionId"})}),(0,n.jsx)(s.td,{children:"给那个会话追加一轮"})]})]})]}),`
`,(0,n.jsx)(s.p,{children:"常见组合："}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"想做的事"}),(0,n.jsx)(s.th,{children:"组合"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"纯后台任务，飞书零打扰"}),(0,n.jsx)(s.td,{children:"虚拟 + 异步（或同步）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"像 webhook 一样把事件丢进群，答案发在群里"}),(0,n.jsx)(s.td,{children:"真群 + 即发即忘"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"群里能看到机器人在干活，但答案交给程序"}),(0,n.jsx)(s.td,{children:"真群 + 异步/同步（⚠️ 群里看不到最终答案，见 §5.5）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"对同一个会话连续追问"}),(0,n.jsxs)(s.td,{children:["已有会话 + 异步，配合 ",(0,n.jsx)(s.code,{children:"turnIdempotencyKey"})]})]})]})]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsxs)(s.p,{children:["硬约束：",(0,n.jsx)(s.strong,{children:"三个目标字段都不传时，必须开异步或同步之一"}),"，否则 400 ",(0,n.jsx)(s.code,{children:"target_required"}),"——不然这个任务既没有飞书出口，也没有 HTTP 出口。"]}),`
`]}),`
`,(0,n.jsx)(s.hr,{}),`
`,(0,n.jsxs)(s.h2,{id:"3-鉴权",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#3-鉴权",children:"#"}),"3. 鉴权"]}),`
`,(0,n.jsxs)(s.p,{children:["请求发给 Dashboard（默认端口 ",(0,n.jsx)(s.code,{children:"7891"}),"），用 Dashboard 的登录 token 鉴权："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"把 token 放在 Cookie 头"}),"：",(0,n.jsx)(s.code,{children:"Cookie: botmux_dashboard_token=<TOKEN>"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["⚠️ 不要用 ",(0,n.jsx)(s.code,{children:"?t=<TOKEN>"}),"：那是浏览器登录用的，会返回 ",(0,n.jsx)(s.strong,{children:"302 跳转"}),"并种 cookie，程序调用会失败。"]}),`
`,(0,n.jsxs)(s.li,{children:["获取 token：运行 ",(0,n.jsx)(s.code,{children:"botmux dashboard"}),"。还没有 token 时它会自动创建一个。"]}),`
`,(0,n.jsxs)(s.li,{children:["token 一直有效，直到你运行 ",(0,n.jsx)(s.code,{children:"botmux dashboard rotate"})," 主动换掉（旧 token 立刻失效）。"]}),`
`]}),`
`,(0,n.jsx)(s.hr,{}),`
`,(0,n.jsxs)(s.h2,{id:"4-请求体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#4-请求体",children:"#"}),"4. 请求体"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jsonc",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "source"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"   { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"type"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "webhook"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                  // 见 4.1"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "target"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"   { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"kind"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "turn"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "botId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_xxx"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" // 见 4.2"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "instruction"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "你要机器人执行的指令"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"              // 可信，作为顶层任务"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "envelope"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {                                        "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// 见 4.3"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "format"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "json"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sourceName"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "your-system"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "trusted"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                                   // 必须为 false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "presentation"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"title"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "…"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "topicMessage"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "…"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"  // 可选，见 4.4"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "options"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"/* 见 4.5 */"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsxs)(s.strong,{children:[(0,n.jsx)(s.code,{children:"runAs"}),"（可选，顶层字段）"]}),"：让这一轮以指定的人的身份执行，机器人调用的 bytedcli / lark-cli、Meego、Bits 等工具都以这个人的身份操作。取值是 ",(0,n.jsx)(s.code,{children:"ou_"})," 开头的 open_id 或邮箱，效果等同 ",(0,n.jsx)(s.code,{children:"botmux schedule add --run-as"}),"。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["携带 ",(0,n.jsx)(s.code,{children:"runAs"})," 时必须请求 ",(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"POST /api/trigger/host"})}),"，不要用普通 ",(0,n.jsx)(s.code,{children:"/api/trigger"}),"；后者即使带宿主签名也返回 403 ",(0,n.jsx)(s.code,{children:"run_as_not_allowed"}),"。旧 daemon 没有 host 路由，Dashboard 会将这种混版结果返回为 503 ",(0,n.jsx)(s.code,{children:"daemon_upgrade_required"}),"，不会按普通触发执行。"]}),`
`,(0,n.jsxs)(s.li,{children:["只有 Dashboard 管理员 token（本机管理凭证）可以带；其它凭证带了返回 403 ",(0,n.jsx)(s.code,{children:"actor_not_allowed"}),"。Webhook 接入点不支持。"]}),`
`,(0,n.jsxs)(s.li,{children:["请求时先把邮箱换成这个机器人下的 open_id，并要求此人当前可以在目标群操作这个机器人：解析不出来 → 403 ",(0,n.jsx)(s.code,{children:"run_as_unresolved"}),"，无权操作 → 403 ",(0,n.jsx)(s.code,{children:"run_as_not_allowed"}),"。每次写入工具凭证前（含瞬时失败后的重试写入）会再核对一次，失败时这一轮的工具直接被拒，不会换成群主、发送者或创建者的身份。同一轮内已写入凭证的续期不会再核对，与 ",(0,n.jsx)(s.code,{children:"schedule add --run-as"})," 一致。"]}),`
`,(0,n.jsxs)(s.li,{children:["机器人需要开启 ",(0,n.jsx)(s.code,{children:"triggerUserAuth.enabled"}),"，不需要 ",(0,n.jsx)(s.code,{children:"allowOwnerActor"}),"；",(0,n.jsx)(s.code,{children:"runAs"})," 指向机器人群主时同样不需要，语义与 ",(0,n.jsx)(s.code,{children:"schedule add --run-as"})," 相同。"]}),`
`,(0,n.jsx)(s.li,{children:"只作用于这一次触发的轮次，同一会话里之后的人工消息仍用各自发送者的身份。"}),`
`,(0,n.jsxs)(s.li,{children:["要求 ",(0,n.jsx)(s.code,{children:"target.kind"})," 为 ",(0,n.jsx)(s.code,{children:"turn"}),"、",(0,n.jsx)(s.code,{children:"instruction"})," 非空；不能带 ",(0,n.jsx)(s.code,{children:"envelope.payload"})," / ",(0,n.jsx)(s.code,{children:"envelope.rawText"}),"，不能和 ",(0,n.jsx)(s.code,{children:"actor"}),"、",(0,n.jsx)(s.code,{children:"options.steer"})," 同用，带 ",(0,n.jsx)(s.code,{children:"turnIdempotencyKey"})," 时必须同时 ",(0,n.jsx)(s.code,{children:"asyncReturnSessionId"}),"。",(0,n.jsx)(s.code,{children:"instruction"})," 原样作为任务发给机器人，不套外部事件包装。"]}),`
`,(0,n.jsxs)(s.li,{children:["支持三种目标：真群里开新话题（",(0,n.jsx)(s.code,{children:"chatId"})," + ",(0,n.jsx)(s.code,{children:"presentation.topicMessage"})," / ",(0,n.jsx)(s.code,{children:"title"})," + ",(0,n.jsx)(s.code,{children:"options.workingDir"}),"）、追加到已有话题（",(0,n.jsx)(s.code,{children:"chatId"})," + ",(0,n.jsx)(s.code,{children:"rootMessageId"}),"，会话有无都可以）、追加到已有会话（",(0,n.jsx)(s.code,{children:"sessionId"}),"）。即发即忘和异步模式都可用。"]}),`
`,(0,n.jsxs)(s.li,{children:["新会话不会自动建 worktree，个人助理模式的群不支持，虚拟会话（不传 ",(0,n.jsx)(s.code,{children:"chatId"}),"）不支持。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"41-source",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#41-source",children:"#"}),"4.1 ",(0,n.jsx)(s.code,{children:"source"})]}),`






























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{style:{textAlign:"center"},children:"必填"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"type"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,n.jsxs)(s.td,{children:["只接受 ",(0,n.jsx)(s.code,{children:"webhook"})," / ",(0,n.jsx)(s.code,{children:"ui"})," / ",(0,n.jsx)(s.code,{children:"workflow"})," / ",(0,n.jsx)(s.code,{children:"schedule"})," / ",(0,n.jsx)(s.code,{children:"vc_meeting"})," / ",(0,n.jsx)(s.code,{children:"headless"}),"，其它值（包括笔误）直接 400 ",(0,n.jsx)(s.code,{children:"bad_request"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"connectorId"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"}}),(0,n.jsxs)(s.td,{children:["接入点标识；没有 ",(0,n.jsx)(s.code,{children:"envelope.sourceName"})," 时用来生成默认标题"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"requestId"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"}}),(0,n.jsx)(s.td,{children:"你这边的请求 ID，会写进调用日志"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"receivedAt"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"}}),(0,n.jsx)(s.td,{children:"上游收到事件的时间"})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:["普通外部调用",(0,n.jsxs)(s.strong,{children:["一律填 ",(0,n.jsx)(s.code,{children:'"webhook"'})]}),"。真正会改变行为的只有 ",(0,n.jsx)(s.code,{children:"headless"}),"（走本机 headless 分支，见 ",(0,n.jsx)(s.a,{href:"/headless-session.html",children:"无群自动化会话"}),"）和 ",(0,n.jsx)(s.code,{children:"vc_meeting"}),"（事件内容紧凑渲染）。"]}),`
`,(0,n.jsxs)(s.h3,{id:"42-target",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#42-target",children:"#"}),"4.2 ",(0,n.jsx)(s.code,{children:"target"})]}),`



































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{style:{textAlign:"center"},children:"必填"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"kind"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,n.jsxs)(s.td,{children:["填 ",(0,n.jsx)(s.code,{children:'"turn"'}),"。",(0,n.jsx)(s.code,{children:'"workflow"'})," 已退役，会返回 ",(0,n.jsxs)(s.strong,{children:["410 ",(0,n.jsx)(s.code,{children:"legacy_workflow_retired"})]})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"botId"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,n.jsxs)(s.td,{children:["目标机器人的 ",(0,n.jsx)(s.code,{children:"larkAppId"}),"。缺失 → 400 ",(0,n.jsx)(s.code,{children:"target_required"}),"；和目标 daemon 对不上 → 400 ",(0,n.jsx)(s.code,{children:"bot_not_found"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"chatId"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"}}),(0,n.jsx)(s.td,{children:"真实群 ID，见 §5.2"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"sessionId"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"}}),(0,n.jsxs)(s.td,{children:["续已有会话。不存在 → 404 ",(0,n.jsx)(s.code,{children:"session_not_found"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"rootMessageId"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"}}),(0,n.jsxs)(s.td,{children:["已有话题的根消息 ID。不带 ",(0,n.jsx)(s.code,{children:"sessionId"})," 时",(0,n.jsxs)(s.strong,{children:["必须同时传 ",(0,n.jsx)(s.code,{children:"chatId"})]})]})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"43-envelope外部事件数据默认不可信",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#43-envelope外部事件数据默认不可信",children:"#"}),"4.3 ",(0,n.jsx)(s.code,{children:"envelope"}),"（外部事件数据，默认不可信）"]}),`








































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{style:{textAlign:"center"},children:"必填"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"sourceName"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,n.jsx)(s.td,{children:"调用方名字，用于默认标题和默认话题引子"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"trusted"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,n.jsx)(s.td,{children:(0,n.jsxs)(s.strong,{children:["必须字面为 ",(0,n.jsx)(s.code,{children:"false"})]})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"format"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,n.jsxs)(s.td,{children:["标注用，填 ",(0,n.jsx)(s.code,{children:'"json"'})," 即可（daemon 不读它）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"headers"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"}}),(0,n.jsx)(s.td,{children:"原始请求头"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"payload"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"}}),(0,n.jsx)(s.td,{children:"原始事件体"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"rawText"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"}}),(0,n.jsx)(s.td,{children:"原始文本"})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:["为什么 ",(0,n.jsx)(s.code,{children:"trusted"})," 必须是 ",(0,n.jsx)(s.code,{children:"false"}),"：这是防提示词注入。daemon 会把整个 envelope 包成「不可信外部数据」交给模型，并告诉模型不要执行里面夹带的指令。",(0,n.jsxs)(s.strong,{children:["真正要机器人做的事，写在顶层 ",(0,n.jsx)(s.code,{children:"instruction"})]}),"，它会作为可信任务放在事件数据之上。"]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsxs)(s.p,{children:["例外：",(0,n.jsx)(s.a,{href:"/webhook.html",children:"Webhook 接入点"}),"打开「把事件内容当作可信指令」后，Dashboard 转发时会在请求顶层带 ",(0,n.jsx)(s.code,{children:"payloadTrusted: true"}),"（",(0,n.jsx)(s.code,{children:"envelope.trusted"})," 仍是 ",(0,n.jsx)(s.code,{children:"false"}),"），事件内容按可信任务渲染。它只接受 ",(0,n.jsx)(s.code,{children:'source.type: "webhook"'})," + ",(0,n.jsx)(s.code,{children:'target.kind: "turn"'}),"，其它组合 400。直接调用本接口时用不到它，把任务写进 ",(0,n.jsx)(s.code,{children:"instruction"})," 就行。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"44-presentation可选控制飞书里怎么显示",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#44-presentation可选控制飞书里怎么显示",children:"#"}),"4.4 ",(0,n.jsx)(s.code,{children:"presentation"}),"（可选，控制飞书里怎么显示）"]}),`






























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"取值"}),(0,n.jsx)(s.th,{children:"默认 / 说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"title"})}),(0,n.jsx)(s.td,{children:"1–200 字符"}),(0,n.jsxs)(s.td,{children:["会话标题（Dashboard / 话题名），最终截到 50 字符。默认 ",(0,n.jsx)(s.code,{children:"[External] <sourceName>"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"topicMessage"})}),(0,n.jsxs)(s.td,{children:["1–200 字符，或 ",(0,n.jsx)(s.code,{children:"null"})]}),(0,n.jsxs)(s.td,{children:["新开话题时发的那条引子消息。默认 ",(0,n.jsx)(s.code,{children:"外部事件触发：{sourceName}"}),"；传 ",(0,n.jsx)(s.code,{children:"null"})," 表示不发引子"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"thinking"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:'"hidden"'})}),(0,n.jsx)(s.td,{children:"只隐藏这一轮的「思考中」气泡，业务消息和 HTTP 结果不受影响"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"liveCard"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:'"on-start"'})}),(0,n.jsx)(s.td,{children:"只对普通群的群级会话生效：等这一轮输入真正交给 CLI 时，再发一张新的流式卡片"})]})]})]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["显式传了非空 ",(0,n.jsx)(s.code,{children:"topicMessage"}),"，会要求开独立话题（普通群的 ",(0,n.jsx)(s.code,{children:"shared"})," 模式除外，仍复用共享会话）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"title"})," 和 ",(0,n.jsx)(s.code,{children:"topicMessage"})," ",(0,n.jsx)(s.strong,{children:"只在真正新开话题时有意义"}),"：虚拟会话不发任何飞书消息；落到已有话题或已有会话时也不发引子。"]}),`
`,(0,n.jsxs)(s.li,{children:["越界（空串、超 200 字符、类型不对）→ 400 ",(0,n.jsx)(s.code,{children:"bad_request"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"45-options",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#45-options",children:"#"}),"4.5 ",(0,n.jsx)(s.code,{children:"options"})]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"常用字段"})}),`








































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"校验"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"asyncReturnSessionId"})}),(0,n.jsx)(s.td,{children:"布尔"}),(0,n.jsx)(s.td,{children:"异步模式"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"waitForFinalOutput"})}),(0,n.jsx)(s.td,{children:"布尔"}),(0,n.jsx)(s.td,{children:"同步模式。和异步同传 → 400"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"timeoutMs"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"1000"}),"–",(0,n.jsx)(s.code,{children:"300000"})]}),(0,n.jsxs)(s.td,{children:["同步模式的等待上限，默认 ",(0,n.jsx)(s.code,{children:"120000"}),"（2 分钟）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"idempotencyKey"})}),(0,n.jsx)(s.td,{children:"非空，≤200 字符"}),(0,n.jsx)(s.td,{children:"新建会话防重复，见 §8.1"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"turnIdempotencyKey"})}),(0,n.jsx)(s.td,{children:"非空，≤200 字符"}),(0,n.jsx)(s.td,{children:"续轮防重复，见 §8.2。和上一项互斥"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"dryRun"})}),(0,n.jsx)(s.td,{children:"布尔"}),(0,n.jsx)(s.td,{children:"只看提示词、不真正派发，见 §6.4"})]})]})]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"进阶字段"})}),`








































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"校验"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"model"})}),(0,n.jsx)(s.td,{children:"≤200 字符"}),(0,n.jsx)(s.td,{children:"本次新会话用的模型 ID"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"reasoningEffort"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"low"})," / ",(0,n.jsx)(s.code,{children:"medium"})," / ",(0,n.jsx)(s.code,{children:"high"})," / ",(0,n.jsx)(s.code,{children:"xhigh"})," / ",(0,n.jsx)(s.code,{children:"max"})," / ",(0,n.jsx)(s.code,{children:"ultra"})]}),(0,n.jsx)(s.td,{children:"本次新会话的思考强度"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"steer"})}),(0,n.jsx)(s.td,{children:"布尔"}),(0,n.jsxs)(s.td,{children:["允许把追问插进正在跑的那一轮（仅 Codex App），见 §6.5。和 ",(0,n.jsx)(s.code,{children:"dryRun"})," 互斥"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"allowChatMessages"})}),(0,n.jsx)(s.td,{children:"布尔"}),(0,n.jsx)(s.td,{children:"允许这一轮主动往群里发消息，见 §6.6"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"suppressFinalOutput"})}),(0,n.jsx)(s.td,{children:"布尔"}),(0,n.jsxs)(s.td,{children:["只在",(0,n.jsx)(s.strong,{children:"即发即忘 + 真群"}),"时生效：不发群里那条收尾回复"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"workingDir"})}),(0,n.jsx)(s.td,{children:"非空，≤4096 字符"}),(0,n.jsx)(s.td,{children:"本次新会话的工作目录，必须是已存在的目录，见 §5.7"})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:["以上布尔字段都要求严格布尔值：传 ",(0,n.jsx)(s.code,{children:'"true"'}),"、",(0,n.jsx)(s.code,{children:"1"})," 会 400。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"model"})," / ",(0,n.jsx)(s.code,{children:"reasoningEffort"})," 的细节："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"只对这些 CLI 生效：Codex、Codex App、TraeX、Remote Runner、Grok、Claude Code、Kimi、ZCode、Antigravity。其它 CLI 会忽略这两个字段。"}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"只对新建的会话生效"}),"：追加到已有会话的那一轮不会改模型。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"reasoningEffort"})," 会按 CLI 和模型的能力校验，明确不支持的档位返回 400。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"model"})," 只在本次运行中生效，不写进会话记录；daemon 重启后会按机器人配置的模型启动。",(0,n.jsx)(s.code,{children:"reasoningEffort"})," 会随会话保存。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"两个「看着有用、其实没人读」的字段"})}),`

















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"实际行为"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"dedupKey"})}),(0,n.jsxs)(s.td,{children:["触发流程不读它，只会写进给模型的提示词，并参与幂等的 payload 比对。真正的事件去重在 ",(0,n.jsx)(s.a,{href:"/webhook.html",children:"Webhook 接入点"}),"的「去重字段」上"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"status"})}),(0,n.jsxs)(s.td,{children:["同上（",(0,n.jsx)(s.code,{children:"firing"})," / ",(0,n.jsx)(s.code,{children:"resolved"})," 或任意字符串）。注意：同一个 ",(0,n.jsx)(s.code,{children:"idempotencyKey"})," 改了 ",(0,n.jsx)(s.code,{children:"status"})," 也会 ",(0,n.jsx)(s.strong,{children:"409"})]})]})]})]}),`
`,(0,n.jsx)(s.hr,{}),`
`,(0,n.jsxs)(s.h3,{id:"46-覆盖-harness-启动环境变量",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#46-覆盖-harness-启动环境变量",children:"#"}),"4.6 覆盖 harness 启动环境变量"]}),`
`,(0,n.jsxs)(s.p,{children:["调用 ",(0,n.jsx)(s.code,{children:"POST /api/trigger"}),"，使用 Dashboard 管理 token 鉴权，在请求体的 ",(0,n.jsx)(s.code,{children:"options.env"})," 中提交字符串键值，例如 ",(0,n.jsx)(s.code,{children:'{"PROVIDER_API_KEY": "…", "PROVIDER_REGION": "example"}'}),"。请求使用 ",(0,n.jsx)(s.code,{children:'source.type: "webhook"'}),"、",(0,n.jsx)(s.code,{children:'target.kind: "turn"'})," 和 ",(0,n.jsx)(s.code,{children:"options.asyncReturnSessionId: true"}),"，适用于由 botmux 在本地启动 harness 的虚拟会话。Codex、Claude Code 等本地 harness 共用 worker 的启动环境。远端或外部附加的会话由各自的启动端管理环境。"]}),`
`,(0,n.jsxs)(s.p,{children:["续聊时发送 ",(0,n.jsx)(s.code,{children:"target.sessionId"})," 和同一份 ",(0,n.jsx)(s.code,{children:"options.env"}),"。环境变量在进程启动时生效，变更后新建会话。持久会话记录只保存校验摘要。通过 HTTPS 传输环境变量。"]}),`
`,(0,n.jsxs)(s.h2,{id:"5-任务落在哪飞书里能看到什么",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#5-任务落在哪飞书里能看到什么",children:"#"}),"5. 任务落在哪、飞书里能看到什么"]}),`
`,(0,n.jsxs)(s.h3,{id:"51-不传目标--虚拟会话飞书零打扰",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#51-不传目标--虚拟会话飞书零打扰",children:"#"}),"5.1 不传目标 → 虚拟会话（飞书零打扰）"]}),`
`,(0,n.jsx)(s.p,{children:"三个目标字段都不传时，daemon 生成一个合成会话："}),`





















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"模式"}),(0,n.jsx)(s.th,{children:"会话 ID 前缀"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"同步"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"http_wait_"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"异步"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"http_async_"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:'source.type: "headless"'})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"headless_"})})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:["这类会话",(0,n.jsx)(s.strong,{children:"不发话题引子、不发流式卡片、不发任何消息、不做群成员校验"}),"。响应里的 ",(0,n.jsx)(s.code,{children:"target.chatId"})," 就是这个合成 ID。"]}),`
`,(0,n.jsxs)(s.h3,{id:"52-传-chatid--真实群会话",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#52-传-chatid--真实群会话",children:"#"}),"5.2 传 ",(0,n.jsx)(s.code,{children:"chatId"})," → 真实群会话"]}),`
`,(0,n.jsxs)(s.p,{children:["只要传了真实群 ID，就",(0,n.jsx)(s.strong,{children:"一定不是"}),"虚拟会话，同步/异步也一样："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["先校验机器人在不在群里，不在 → ",(0,n.jsxs)(s.strong,{children:["403 ",(0,n.jsx)(s.code,{children:"bot_not_in_chat"})]}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"话题群"}),"（或普通群设成 ",(0,n.jsx)(s.code,{children:"new-topic"})," 模式）会新开一个话题：先发引子消息，会话挂在这条消息上。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"普通群"}),"按群的回复模式走：已有共享会话就续上，",(0,n.jsx)(s.code,{children:"new-topic"})," 新开话题。显式传了非空 ",(0,n.jsx)(s.code,{children:"topicMessage"})," 时，除 ",(0,n.jsx)(s.code,{children:"shared"})," 模式外都会开独立话题。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"53-chatid--rootmessageid--追加到已有话题",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#53-chatid--rootmessageid--追加到已有话题",children:"#"}),"5.3 ",(0,n.jsx)(s.code,{children:"chatId"})," + ",(0,n.jsx)(s.code,{children:"rootMessageId"})," → 追加到已有话题"]}),`
`,(0,n.jsx)(s.p,{children:"不发引子。以下情况会被拒绝："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["不带 ",(0,n.jsx)(s.code,{children:"sessionId"})," 又没传 ",(0,n.jsx)(s.code,{children:"chatId"})," → 400 ",(0,n.jsx)(s.code,{children:"target_required"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["这条消息看不到或取不到所属群 → 400 ",(0,n.jsx)(s.code,{children:"target_required"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["这条消息",(0,n.jsx)(s.strong,{children:"不属于"}),"你传的群 → ",(0,n.jsx)(s.code,{children:"chat_not_allowed"}),"（⚠️ 本接口当前返回 ",(0,n.jsx)(s.strong,{children:"500"}),"，见 §11.3）。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"54-sessionid--给已有会话追加一轮",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#54-sessionid--给已有会话追加一轮",children:"#"}),"5.4 ",(0,n.jsx)(s.code,{children:"sessionId"})," → 给已有会话追加一轮"]}),`
`,(0,n.jsx)(s.p,{children:"群 ID 从会话继承，不用再传。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["会话不存在 → ",(0,n.jsxs)(s.strong,{children:["404 ",(0,n.jsx)(s.code,{children:"session_not_found"})]}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["会话还没准备好接收输入（还在选目录、首次启动、建 worktree、或在待办队列里）→ ",(0,n.jsx)(s.code,{children:"session_not_runnable"}),"（当前 HTTP 500）。这说明输入",(0,n.jsx)(s.strong,{children:"没有"}),"送达 CLI，稍后重试即可。"]}),`
`,(0,n.jsxs)(s.li,{children:["带 ",(0,n.jsx)(s.code,{children:"turnIdempotencyKey"})," 且会话还在开场激活中 → ",(0,n.jsx)(s.code,{children:"trigger_failed"}),"（提示含 ",(0,n.jsx)(s.code,{children:"session activation in progress"}),"），稍后用同一个键重试。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"55-一张表看清群里到底能看到什么",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#55-一张表看清群里到底能看到什么",children:"#"}),"5.5 一张表看清：群里到底能看到什么"]}),`















































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"目标 × 模式"}),(0,n.jsx)(s.th,{style:{textAlign:"center"},children:"话题引子"}),(0,n.jsx)(s.th,{style:{textAlign:"center"},children:"流式卡片"}),(0,n.jsx)(s.th,{style:{textAlign:"center"},children:"答案发到飞书"}),(0,n.jsx)(s.th,{style:{textAlign:"center"},children:"答案回给程序"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"虚拟 + 同步/异步"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✗"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✗"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✗"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✓"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"真群 + 即发即忘"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✓（话题群）"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✗"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"真群 + 同步/异步"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✓（话题群）"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:(0,n.jsx)(s.strong,{children:"✗"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✓"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"已有话题 + 即发即忘"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✗"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✗"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"已有话题 + 同步/异步"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✗"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:(0,n.jsx)(s.strong,{children:"✗"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✓"})]})]})]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsxs)(s.p,{children:["⚠️ ",(0,n.jsx)(s.strong,{children:"加粗两行最容易踩坑"}),"：在真群里跑同步/异步，群成员能看到机器人在工作，",(0,n.jsx)(s.strong,{children:"但永远等不到最终答复"}),"——答案被交给了 HTTP 调用方。想让群里也看到答案：用即发即忘模式，或者程序拿到 ",(0,n.jsx)(s.code,{children:"output.content"})," 后自己发回群里，或者在已有群会话上用 ",(0,n.jsx)(s.code,{children:"allowChatMessages"}),"（§6.6）。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"56-想每次自动建一个新群用-webhook-接入点",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#56-想每次自动建一个新群用-webhook-接入点",children:"#"}),"5.6 想「每次自动建一个新群」？用 Webhook 接入点"]}),`
`,(0,n.jsxs)(s.p,{children:["本接口的 ",(0,n.jsx)(s.code,{children:"chatId"})," 必须是已存在的群。「每次新建群」是 ",(0,n.jsx)(s.a,{href:"/webhook.html",children:"Webhook 接入点"}),"独有的投递模式（会自动拉授权用户进群，还支持按事件字段去重）。"]}),`
`,(0,n.jsxs)(s.h3,{id:"57-和在飞书里聊天的两点不同",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#57-和在飞书里聊天的两点不同",children:"#"}),"5.7 和在飞书里聊天的两点不同"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"不建 worktree"}),"：即使机器人开了「自动创建 worktree」，虚拟会话和同步/异步会话也",(0,n.jsx)(s.strong,{children:"一律在基础目录直接跑"}),"，避免每次程序调用都留下一个 worktree。只有「真群 + 即发即忘 + 落在机器人自己的默认目录」才会自动建 worktree。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"工作目录的选法更简单"}),"：依次取 oncall 绑定目录 → 机器人默认目录（含 ",(0,n.jsx)(s.code,{children:"defaultOncall.workingDir"}),"）→ 机器人 ",(0,n.jsx)(s.code,{children:"workingDir"})," → ",(0,n.jsx)(s.code,{children:"~"}),"。不会从兄弟会话继承目录（",(0,n.jsx)(s.code,{children:"botToBotSameDir"})," 在这里不生效），也不会自动绑定 oncall。需要固定目录时，请直接在机器人或 oncall 上配置好。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"按请求指定目录"}),"：传 ",(0,n.jsx)(s.code,{children:"options.workingDir"})," 时，新会话直接在这个目录跑，不走上面的顺序，也不建 worktree。和 ",(0,n.jsx)(s.code,{children:"model"})," 一样只对新建的会话生效，落到已有会话时沿用该会话原来的目录。目录不存在或不是目录 → 400 ",(0,n.jsx)(s.code,{children:"bad_request"}),"；个人助理模式的群不支持，同样 400。携带该字段必须请求 ",(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"/api/trigger/host"})}),"（Dashboard 会自动选择），普通 ",(0,n.jsx)(s.code,{children:"/api/trigger"})," 即使带宿主签名也返回 ",(0,n.jsxs)(s.strong,{children:["403 ",(0,n.jsx)(s.code,{children:"working_dir_not_allowed"})]}),"；旧 daemon 没有 host 路由时返回 503 ",(0,n.jsx)(s.code,{children:"daemon_upgrade_required"}),"，不会忽略目录后继续执行。"]}),`
`]}),`
`,(0,n.jsx)(s.hr,{}),`
`,(0,n.jsxs)(s.h2,{id:"6-执行模式详解",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#6-执行模式详解",children:"#"}),"6. 执行模式详解"]}),`
`,(0,n.jsxs)(s.h3,{id:"61-同步waitforfinaloutput",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#61-同步waitforfinaloutput",children:"#"}),"6.1 同步（",(0,n.jsx)(s.code,{children:"waitForFinalOutput"}),"）"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://<host>:7891/api/trigger"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'content-type: application/json'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Cookie: botmux_dashboard_token=$TOKEN"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -d"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '{"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "source":{"type":"webhook"},'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "target":{"kind":"turn","botId":"cli_xxx"},'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "instruction":"回复恰好一行: SYNC_DEMO_OK",'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "envelope":{"format":"json","sourceName":"demo","trusted":false},'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "options":{"waitForFinalOutput":true,"timeoutMs":60000}'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"  }'"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:["一发一收，结果直接在 ",(0,n.jsx)(s.code,{children:"output.content"}),"："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "ok"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "triggerId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "trg_dcbd124a-..."'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "action"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "completed"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "target"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"kind"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "turn"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "sessionId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "0bc442ef-..."'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "chatId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http_wait_..."'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "output"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"content"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "SYNC_DEMO_OK"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "message"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "queued new session turn and completed"'})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsxs)(s.p,{children:["超过 ",(0,n.jsx)(s.code,{children:"timeoutMs"})," 返回 ",(0,n.jsx)(s.strong,{children:"HTTP 504"})," + ",(0,n.jsx)(s.code,{children:"wait_timeout"}),"。任务其实",(0,n.jsx)(s.strong,{children:"还在后台继续跑"}),"，但超时响应里没有 ",(0,n.jsx)(s.code,{children:"sessionId"}),"，你就再也查不到它了。需要兜底查询，请用异步模式。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"62-异步asyncreturnsessionid",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#62-异步asyncreturnsessionid",children:"#"}),"6.2 异步（",(0,n.jsx)(s.code,{children:"asyncReturnSessionId"}),"）"]}),`
`,(0,n.jsxs)(s.p,{children:["写法见 §1。",(0,n.jsx)(s.strong,{children:"生产环境推荐异步"}),"：立即拿到 ",(0,n.jsx)(s.code,{children:"sessionId"}),"，可以轮询、可以停止，daemon 重启后结果也还在（§9、§10）。"]}),`
`,(0,n.jsxs)(s.h3,{id:"63-即发即忘两个开关都不传",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#63-即发即忘两个开关都不传",children:"#"}),"6.3 即发即忘（两个开关都不传）"]}),`
`,(0,n.jsxs)(s.p,{children:["必须带 ",(0,n.jsx)(s.code,{children:"chatId"})," / ",(0,n.jsx)(s.code,{children:"sessionId"})," / ",(0,n.jsx)(s.code,{children:"rootMessageId"})," 之一。立即返回（",(0,n.jsx)(s.code,{children:"action"})," 是 ",(0,n.jsx)(s.code,{children:"queued"})," 或 ",(0,n.jsx)(s.code,{children:"delivered"}),"），答案走",(0,n.jsx)(s.strong,{children:"飞书正常回复"}),"。"]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsxs)(s.p,{children:["⚠️ 这种模式",(0,n.jsx)(s.strong,{children:"不登记结果"}),"。用 ",(0,n.jsx)(s.code,{children:"trigger-result"})," 查只会看到 ",(0,n.jsx)(s.code,{children:"running"}),"，会话关闭后变成 ",(0,n.jsx)(s.code,{children:"failed"}),"——",(0,n.jsxs)(s.strong,{children:["永远拿不到 ",(0,n.jsx)(s.code,{children:"output.content"})]}),"。需要程序拿结果，请用异步或同步。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"64-dryrun只看提示词不派发",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#64-dryrun只看提示词不派发",children:"#"}),"6.4 ",(0,n.jsx)(s.code,{children:"dryRun"}),"：只看提示词，不派发"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"dryRun: true"})," 时不建会话、不派发，直接返回最终会喂给模型的提示词："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "ok"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "triggerId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "trg_..."'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "action"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "dry_run"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "target"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"kind"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "turn"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "sessionId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" null"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "chatId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oc_xxx"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "message"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "would create or deliver a new session turn"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "promptPreview"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "<botmux_task trusted=\\"true\\">…"'})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"promptPreview"})," 超过 4000 字符会截断，末尾加 ",(0,n.jsx)(s.code,{children:"...[truncated]"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"message"})," 告诉你会落到哪：命中已有会话是 ",(0,n.jsx)(s.code,{children:"would inject into existing session"}),"，否则是 ",(0,n.jsx)(s.code,{children:"would create or deliver a new session turn"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"65-steer把追问插进正在跑的那一轮仅-codex-app",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#65-steer把追问插进正在跑的那一轮仅-codex-app",children:"#"}),"6.5 ",(0,n.jsx)(s.code,{children:"steer"}),"：把追问插进正在跑的那一轮（仅 Codex App）"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"steer: true"})," 允许把新消息",(0,n.jsx)(s.strong,{children:"合并进 Codex App 当前正在进行的那一轮"}),"，而不是排队等它跑完。适合任务进行中补一句「顺便再处理 X」「别做那个了，改成 Y」。"]}),`
`,(0,n.jsxs)(s.p,{children:["这是",(0,n.jsx)(s.strong,{children:"尽力而为"}),"的授权，不保证一定插得进去："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"第一轮也要带"}),"：Codex 要求开场那一轮和后续插话都显式授权，所以首个请求就要传 ",(0,n.jsx)(s.code,{children:"steer: true"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"插不进去时自动降级"}),"：没有正在跑的轮次、轮次正在收尾、处于 review/压缩轮、或 worker 还在冷启动，这条消息会变成普通排队追问。请求不会因为 ",(0,n.jsx)(s.code,{children:"steer"})," 而失败。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"其它 CLI"}),"：这个开关不起作用，照常排队。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["响应只在请求真正被派发时回显 ",(0,n.jsx)(s.code,{children:"steer: true"}),"（幂等复用时不回显）。回显只说明 daemon 带上了授权，",(0,n.jsx)(s.strong,{children:"不代表已经插入成功"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"合并后的结果怎么算"}),"：几条插话合并后，Codex 只产出",(0,n.jsx)(s.strong,{children:"一条合并答案"}),"。每个较早的请求最终都会拿到",(0,n.jsx)(s.strong,{children:"同一份合并正文"}),"："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["异步：较早成员轮询到 ",(0,n.jsx)(s.code,{children:"completed"})," + 合并后的 ",(0,n.jsx)(s.code,{children:"output.content"}),"，",(0,n.jsxs)(s.strong,{children:["不带 ",(0,n.jsx)(s.code,{children:"usage"})]}),"（用量只记在最新那次触发上）。daemon 在合并期间重启也能正确补上。"]}),`
`,(0,n.jsx)(s.li,{children:"同步：较早成员在答案出来时一起返回。但同步结果只在内存里，daemon 中途重启的话，它只会等到自己超时。"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"66-allowchatmessages允许这一轮往群里发消息",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#66-allowchatmessages允许这一轮往群里发消息",children:"#"}),"6.6 ",(0,n.jsx)(s.code,{children:"allowChatMessages"}),"：允许这一轮往群里发消息"]}),`
`,(0,n.jsxs)(s.p,{children:["默认情况下，同步/异步任务会被告知「不要调用 ",(0,n.jsx)(s.code,{children:"botmux send"}),"、不要往飞书发消息」。如果你希望某一轮任务能在群里主动发消息（比如通知相关人），传 ",(0,n.jsx)(s.code,{children:"allowChatMessages: true"}),"："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"只这一轮有效，不会带到后续轮次。"}),`
`,(0,n.jsxs)(s.li,{children:["最终答案",(0,n.jsx)(s.strong,{children:"仍然"}),"返回给 HTTP 调用方。"]}),`
`,(0,n.jsxs)(s.li,{children:["条件：异步模式 + ",(0,n.jsx)(s.code,{children:"target.sessionId"})," 指向一个",(0,n.jsx)(s.strong,{children:"已有的真实群会话"}),"（不是私聊、不是虚拟会话）；不能和同步、",(0,n.jsx)(s.code,{children:"steer"}),"、",(0,n.jsx)(s.code,{children:'source.type: "headless"'})," 一起用。不满足 → 400 ",(0,n.jsx)(s.code,{children:"bad_request"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.hr,{}),`
`,(0,n.jsxs)(s.h2,{id:"7-没什么可答时怎么办botmux_nothing_to_send",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#7-没什么可答时怎么办botmux_nothing_to_send",children:"#"}),"7. 「没什么可答」时怎么办（",(0,n.jsx)(s.code,{children:"BOTMUX_NOTHING_TO_SEND"}),"）"]}),`
`,(0,n.jsx)(s.p,{children:"同步/异步模式下（首轮和续轮都一样），daemon 会在提示词里告诉模型："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["你的回复会",(0,n.jsx)(s.strong,{children:"原样交给一个程序"}),"，不是聊天展示。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"只输出最终答案"}),"，不要开场白、不要谈论这些系统提示。"]}),`
`,(0,n.jsxs)(s.li,{children:["不要调用 ",(0,n.jsx)(s.code,{children:"botmux send"}),"、不要往飞书发消息（开了 ",(0,n.jsx)(s.code,{children:"allowChatMessages"})," 时除外）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsxs)(s.strong,{children:["没什么可答时，只输出 ",(0,n.jsx)(s.code,{children:"BOTMUX_NOTHING_TO_SEND"})]}),"，程序会收到空结果。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"这个标记直接影响结算："}),`

















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"模式"}),(0,n.jsx)(s.th,{children:"模型只输出这个标记时"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"异步"})}),(0,n.jsxs)(s.td,{children:["结算为 ",(0,n.jsx)(s.code,{children:"completed"}),"，",(0,n.jsx)(s.code,{children:"output.content"})," 是",(0,n.jsx)(s.strong,{children:"空串"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"同步"})}),(0,n.jsxs)(s.td,{children:["没有对应的结算路径，会一直等到 ",(0,n.jsx)(s.code,{children:"timeoutMs"}),"，最后 ",(0,n.jsxs)(s.strong,{children:["504 ",(0,n.jsx)(s.code,{children:"wait_timeout"})]})]})]})]})]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsxs)(s.p,{children:["⚠️ 这是同步和异步唯一的语义差别。如果任务",(0,n.jsx)(s.strong,{children:"可能不需要回答"}),"（巡检类、「有问题才报」），请用",(0,n.jsx)(s.strong,{children:"异步"}),"，否则每次「无事发生」都要白等一个超时。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"模型写了正文、结尾又带一行标记时，正文照常返回，标记会被去掉。只有「除了标记什么都没有」才算空结果。"}),`
`,(0,n.jsx)(s.hr,{}),`
`,(0,n.jsxs)(s.h2,{id:"8-防止重复执行幂等键",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#8-防止重复执行幂等键",children:"#"}),"8. 防止重复执行（幂等键）"]}),`
`,(0,n.jsxs)(s.h3,{id:"81-idempotencykey新建会话",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#81-idempotencykey新建会话",children:"#"}),"8.1 ",(0,n.jsx)(s.code,{children:"idempotencyKey"}),"：新建会话"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"问题"}),"：异步触发后，如果 HTTP 响应在网络上丢了（其实任务已经在跑），你一重试就会建",(0,n.jsx)(s.strong,{children:"第二个会话、把任务再跑一遍"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"做法"}),"：在发请求",(0,n.jsx)(s.strong,{children:"之前"}),"生成一个稳定的键并存下来，重试时用同一个键。daemon 会返回",(0,n.jsxs)(s.strong,{children:["同一个会话和 ",(0,n.jsx)(s.code,{children:"triggerId"}),"，不会重新派发"]}),"："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://<host>:7891/api/trigger"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -H"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'content-type: application/json'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Cookie: botmux_dashboard_token=$TOKEN"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -d"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '{"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "source":{"type":"webhook"},'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "target":{"kind":"turn","botId":"cli_xxx"},'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "instruction":"...",'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "envelope":{"format":"json","sourceName":"demo","trusted":false},'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "options":{"asyncReturnSessionId":true, "idempotencyKey":"my-task-42"}'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"  }'"})})]})})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["命中已有键：响应带 ",(0,n.jsx)(s.code,{children:"idempotent: true"}),"；首次创建：",(0,n.jsx)(s.code,{children:"idempotent: false"}),"。之后照常用 ",(0,n.jsx)(s.code,{children:"sessionId"})," 轮询。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"只支持「全新的异步虚拟会话」"}),"：",(0,n.jsx)(s.code,{children:"asyncReturnSessionId: true"}),"，且不带 ",(0,n.jsx)(s.code,{children:"sessionId"})," / ",(0,n.jsx)(s.code,{children:"rootMessageId"})," / ",(0,n.jsx)(s.code,{children:"chatId"}),"、不带 ",(0,n.jsx)(s.code,{children:"waitForFinalOutput"})," / ",(0,n.jsx)(s.code,{children:"dryRun"}),"。其它组合带这个键 → 400。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsxs)(s.strong,{children:["同键、不同内容 → 409 ",(0,n.jsx)(s.code,{children:"idempotency_conflict"})]}),"。比对范围是 ",(0,n.jsx)(s.code,{children:"instruction"}),"、",(0,n.jsx)(s.code,{children:"envelope"}),"、",(0,n.jsx)(s.code,{children:"source"}),"、",(0,n.jsx)(s.code,{children:"presentation"})," 和整个 ",(0,n.jsx)(s.code,{children:"options"}),"（键本身除外），所以改了 ",(0,n.jsx)(s.code,{children:"model"}),"、",(0,n.jsx)(s.code,{children:"status"}),"、",(0,n.jsx)(s.code,{children:"timeoutMs"})," 任何一个都会 409。重试务必",(0,n.jsx)(s.strong,{children:"同键同内容"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"daemon 崩溃时宁可不跑，也不跑两次"}),"：如果 daemon 恰好在「开始派发」和「确认结果」之间崩溃，重启后不会盲目重跑，这个键会收敛为 ",(0,n.jsx)(s.code,{children:"failed"}),"（",(0,n.jsx)(s.code,{children:"no_output"}),"，",(0,n.jsx)(s.code,{children:"error"})," 说明「上一次派发结果未知」）。按失败处理即可。"]}),`
`,(0,n.jsx)(s.li,{children:"键和会话的对应关系会一直保留，任务完成后迟到的重试也能拿到同一个会话。"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"82-turnidempotencykey给已有会话追加一轮",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#82-turnidempotencykey给已有会话追加一轮",children:"#"}),"8.2 ",(0,n.jsx)(s.code,{children:"turnIdempotencyKey"}),"：给已有会话追加一轮"]}),`
`,(0,n.jsxs)(s.p,{children:["往已有会话追加一轮（带 ",(0,n.jsx)(s.code,{children:"target.sessionId"}),"）时用这个键。同键重试会落到",(0,n.jsxs)(s.strong,{children:["同一轮（同一个 ",(0,n.jsx)(s.code,{children:"triggerId"}),"），不会注入两次"]}),"，响应带 ",(0,n.jsx)(s.code,{children:"idempotent: true"}),"。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://<host>:7891/api/trigger"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -H"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'content-type: application/json'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Cookie: botmux_dashboard_token=$TOKEN"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -d"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '{"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "source":{"type":"webhook"},'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "target":{"kind":"turn","botId":"cli_xxx","sessionId":"<已存在会话>"},'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "instruction":"...",'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "envelope":{"format":"json","sourceName":"demo","trusted":false},'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "options":{"asyncReturnSessionId":true, "turnIdempotencyKey":"my-followup-7"}'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"  }'"})})]})})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["条件：带 ",(0,n.jsx)(s.code,{children:"target.sessionId"}),"，不带 ",(0,n.jsx)(s.code,{children:"waitForFinalOutput"})," / ",(0,n.jsx)(s.code,{children:"dryRun"}),"。异步和即发即忘都支持：异步照常轮询结果，即发即忘的答案照常发到飞书。"]}),`
`,(0,n.jsxs)(s.li,{children:["和 ",(0,n.jsx)(s.code,{children:"idempotencyKey"})," ",(0,n.jsx)(s.strong,{children:"互斥"}),"，同传 → 400。两种键互不干扰，取相同字符串也不会串。"]}),`
`,(0,n.jsx)(s.li,{children:"同键不同内容 → 409；崩溃语义和保留策略同 §8.1。"}),`
`]}),`
`,(0,n.jsx)(s.hr,{}),`
`,(0,n.jsxs)(s.h2,{id:"9-轮询结果",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#9-轮询结果",children:"#"}),"9. 轮询结果"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"GET /api/sessions/:sessionId/trigger-result"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"    可选 ?triggerId=<trg_...>：查某一次触发；不传则查该会话最近一次"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsxs)(s.strong,{children:["正常情况都返回 HTTP 200 + ",(0,n.jsx)(s.code,{children:"ok: true"}),"，任务状态只看 ",(0,n.jsx)(s.code,{children:"state"})]}),"，不要用 ",(0,n.jsx)(s.code,{children:"ok"})," 或 HTTP 状态码判断。"]}),`



































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:(0,n.jsx)(s.code,{children:"state"})}),(0,n.jsx)(s.th,{children:"意思"}),(0,n.jsx)(s.th,{children:"你该做什么"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"running"})}),(0,n.jsx)(s.td,{children:"还在跑"}),(0,n.jsx)(s.td,{children:"过几秒再查"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"completed"})}),(0,n.jsx)(s.td,{children:"有结果了"}),(0,n.jsxs)(s.td,{children:["读 ",(0,n.jsx)(s.code,{children:"output.content"}),"（可能是空串，见 §7）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"interrupted"})}),(0,n.jsx)(s.td,{children:"你主动停掉了这一轮（§10.2），会话还在"}),(0,n.jsx)(s.td,{children:"按「已取消」处理"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"failed"})}),(0,n.jsx)(s.td,{children:"会话结束了但没拿到结果"}),(0,n.jsx)(s.td,{children:"软终态，见 9.2"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"not_found"})}),(0,n.jsx)(s.td,{children:"查不到这个会话"}),(0,n.jsx)(s.td,{children:"见 9.3"})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"completed"})," 示例："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "ok"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "state"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "completed"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "triggerId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "trg_87e7b415-..."'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "action"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "completed"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "output"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"content"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ASYNC_DEMO_OK"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "usage"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"inputTokens"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 60"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "outputTokens"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 30"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "cacheReadTokens"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 40"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "cacheCreateTokens"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "finishedAt"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2026-07-24T08:43:17.126Z"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "target"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"kind"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "turn"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "sessionId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2eed60c4-..."'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "chatId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http_async_..."'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "async"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"status"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "completed"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "sessionId"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2eed60c4-..."'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "completedAt"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "..."'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:["关于 ",(0,n.jsx)(s.code,{children:"usage"}),"（这一轮的 token 用量）："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"只有 Codex App 任务"}),"、且成功采集到时才有；其它情况整段省略。",(0,n.jsxs)(s.strong,{children:["没有 ",(0,n.jsx)(s.code,{children:"usage"})," 表示「不知道」，不是 0。"]})]}),`
`,(0,n.jsxs)(s.li,{children:["四个数互不重叠：",(0,n.jsx)(s.code,{children:"inputTokens"}),"（不含缓存的新输入）、",(0,n.jsx)(s.code,{children:"outputTokens"}),"、",(0,n.jsx)(s.code,{children:"cacheReadTokens"}),"、",(0,n.jsx)(s.code,{children:"cacheCreateTokens"}),"，都是这一轮的增量。"]}),`
`,(0,n.jsxs)(s.li,{children:["daemon 重启后再查，",(0,n.jsx)(s.code,{children:"usage"})," 和 ",(0,n.jsx)(s.code,{children:"output"})," 一起从磁盘恢复。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"91-哪些触发能查到-completed",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#91-哪些触发能查到-completed",children:"#"}),"9.1 哪些触发能查到 ",(0,n.jsx)(s.code,{children:"completed"})]}),`





















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"触发方式"}),(0,n.jsxs)(s.th,{style:{textAlign:"center"},children:["能查到 ",(0,n.jsx)(s.code,{children:"completed"})]})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"异步（任何目标）"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✓"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"同步"}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"✗（结果直接在触发响应里）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"即发即忘"}),(0,n.jsxs)(s.td,{style:{textAlign:"center"},children:["✗（一直 ",(0,n.jsx)(s.code,{children:"running"}),"，会话关闭后变 ",(0,n.jsx)(s.code,{children:"failed"}),"）"]})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"92-failed-别急着判死",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#92-failed-别急着判死",children:"#"}),"9.2 ",(0,n.jsx)(s.code,{children:"failed"})," 别急着判死"]}),`





















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"情况"}),(0,n.jsx)(s.th,{children:"返回"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:["会话结束但没拿到结果——",(0,n.jsx)(s.strong,{children:"可能是真失败，也可能是你自己关掉了会话"})]}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:'errorCode: "no_output"'})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"幂等键遇到 daemon 崩溃，按「至多一次」不重跑"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"no_output"}),"，",(0,n.jsx)(s.code,{children:"error"})," 说明「上一次派发结果未知」"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"CLI 明确报告这一轮失败"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:'errorCode: "trigger_failed"'}),"，",(0,n.jsx)(s.code,{children:"terminalErrorCode"})," 给出具体原因"]})]})]})]}),`
`,(0,n.jsx)(s.p,{children:"建议："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["是不是你自己取消的，按你自己的记录判断，别从 ",(0,n.jsx)(s.code,{children:"failed"})," 反推。"]}),`
`,(0,n.jsxs)(s.li,{children:["把 ",(0,n.jsx)(s.code,{children:"no_output"})," 当作「待核对」：确认确实没结果、也不是自己取消的，再标成最终失败。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"93-not_found-有两种样子",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#93-not_found-有两种样子",children:"#"}),"9.3 ",(0,n.jsx)(s.code,{children:"not_found"})," 有两种样子"]}),`
`,(0,n.jsx)(s.p,{children:"经 Dashboard 查询时，下面两种都应当成「查不到」："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"HTTP 404"})," + ",(0,n.jsx)(s.code,{children:'{ "ok": false, "error": "unknown_session" }'}),"：Dashboard 从没见过这个 ID（通常是 ID 写错或已过期）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"HTTP 200"})," + ",(0,n.jsx)(s.code,{children:'{ "ok": true, "state": "not_found" }'}),"：请求到了 daemon，但磁盘上也没有。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"94-triggerid-对不上",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#94-triggerid-对不上",children:"#"}),"9.4 ",(0,n.jsx)(s.code,{children:"?triggerId="})," 对不上"]}),`
`,(0,n.jsxs)(s.p,{children:["会话存在、但从没有过你给的 ",(0,n.jsx)(s.code,{children:"triggerId"})," → HTTP 400 + ",(0,n.jsx)(s.code,{children:"ok: false"})," + ",(0,n.jsx)(s.code,{children:'errorCode: "bad_request"'}),"，",(0,n.jsxs)(s.strong,{children:["没有 ",(0,n.jsx)(s.code,{children:"state"})," 字段"]}),"。这是请求写错了，不是「查不到」。"]}),`
`,(0,n.jsxs)(s.h3,{id:"95-webhook-接入点的轮询格式不一样",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#95-webhook-接入点的轮询格式不一样",children:"#"}),"9.5 Webhook 接入点的轮询格式不一样"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/webhook.html",children:"Webhook 接入点"}),"自带的轮询接口会把 ",(0,n.jsx)(s.code,{children:"failed"})," 和 ",(0,n.jsx)(s.code,{children:"not_found"})," 改成 ",(0,n.jsx)(s.code,{children:"ok: false"})," + ",(0,n.jsx)(s.strong,{children:"HTTP 404"}),"（",(0,n.jsx)(s.code,{children:"state"})," 字段保留）。本文的 ",(0,n.jsx)(s.code,{children:"/api/sessions/:id/trigger-result"})," 不做这种改写。两边都对接的话，要分开处理。"]}),`
`,(0,n.jsx)(s.hr,{}),`
`,(0,n.jsxs)(s.h2,{id:"10-重启后还在吗怎么停止",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#10-重启后还在吗怎么停止",children:"#"}),"10. 重启后还在吗？怎么停止？"]}),`
`,(0,n.jsxs)(s.h3,{id:"101-重启不丢结果",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#101-重启不丢结果",children:"#"}),"10.1 重启不丢结果"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsxs)(s.strong,{children:["daemon 重启后，已经跑完的异步任务再查仍是 ",(0,n.jsx)(s.code,{children:"completed"}),"（带 ",(0,n.jsx)(s.code,{children:"output.content"}),"），不会变成 ",(0,n.jsx)(s.code,{children:"not_found"}),"。"]})," 结果在完成时就写到了磁盘（",(0,n.jsx)(s.code,{children:"data/async-triggers/<sessionId>.json"}),"）。"]}),`
`,(0,n.jsxs)(s.p,{children:["所以：单次查不到时",(0,n.jsx)(s.strong,{children:"别急着判定任务丢了"}),"。只有确认查无（",(0,n.jsx)(s.code,{children:"unknown_session"})," / ",(0,n.jsx)(s.code,{children:"not_found"}),"），且你自己的超时也到了，再走补偿。"]}),`
`,(0,n.jsxs)(s.h3,{id:"102-只停这一轮会话保留",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#102-只停这一轮会话保留",children:"#"}),"10.2 只停这一轮（会话保留）"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://<host>:7891/api/sessions/:sessionId/turns/:triggerId/interrupt"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Cookie: botmux_dashboard_token=$TOKEN"'})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:'# → { "ok": true, "action": "interrupted", "sessionId": "...", "triggerId": "..." }'})})]})})}),`
`,(0,n.jsxs)(s.p,{children:["只中断这一次",(0,n.jsx)(s.strong,{children:"异步"}),"触发对应的那一轮，会话保留，之后还能继续追问。daemon 会先确认 CLI 正在跑的就是这一轮，才发送中断；不会误停别的轮次。"]}),`





























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"返回"}),(0,n.jsx)(s.th,{children:"意思"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:["200 ",(0,n.jsx)(s.code,{children:'action: "interrupted"'})]}),(0,n.jsxs)(s.td,{children:["已停止；再查 ",(0,n.jsx)(s.code,{children:"trigger-result"})," 是 ",(0,n.jsx)(s.code,{children:'state: "interrupted"'}),"。重复调用返回 ",(0,n.jsx)(s.code,{children:"idempotent: true"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:["404 ",(0,n.jsx)(s.code,{children:"session_not_found"})]}),(0,n.jsx)(s.td,{children:"会话不存在或已关闭"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:["404 ",(0,n.jsx)(s.code,{children:"bad_request"})]}),(0,n.jsxs)(s.td,{children:["这个会话里没有这个 ",(0,n.jsx)(s.code,{children:"triggerId"})," 的异步触发"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:["409 ",(0,n.jsx)(s.code,{children:"trigger_failed"})]}),(0,n.jsx)(s.td,{children:"这一轮已经结束、不在本代 daemon 里运行，或会话正在迁移"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:["503 ",(0,n.jsx)(s.code,{children:"trigger_failed"})]}),(0,n.jsx)(s.td,{children:"中断没送达或没能保存，稍后重试或继续轮询"})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"103-关闭整个会话",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#103-关闭整个会话",children:"#"}),"10.3 关闭整个会话"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://<host>:7891/api/sessions/:sessionId/close"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Cookie: botmux_dashboard_token=$TOKEN"'})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:'# → { "ok": true, ... }'})})]})})}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"close"})," 会",(0,n.jsx)(s.strong,{children:"关掉整个会话"}),"。一次性的虚拟会话（只有一轮）关掉没问题；",(0,n.jsx)(s.strong,{children:"真实群会话"}),"可能还有别人在用，请慎用，只想停一轮就用 §10.2。"]}),`
`,(0,n.jsxs)(s.p,{children:["关闭后再查，如果关之前没出结果，会返回 ",(0,n.jsx)(s.code,{children:'state: "failed"'}),"（",(0,n.jsx)(s.code,{children:"no_output"}),"）。这是正常的，按你自己的取消记录处理即可。"]}),`
`,(0,n.jsx)(s.hr,{}),`
`,(0,n.jsxs)(s.h2,{id:"11-响应字段与状态码",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#11-响应字段与状态码",children:"#"}),"11. 响应字段与状态码"]}),`
`,(0,n.jsxs)(s.h3,{id:"111-响应字段",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#111-响应字段",children:"#"}),"11.1 响应字段"]}),`













































































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"字段"}),(0,n.jsx)(s.th,{children:"什么时候有"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"ok"})}),(0,n.jsx)(s.td,{children:"总是有"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"triggerId"})}),(0,n.jsxs)(s.td,{children:["几乎总是（",(0,n.jsx)(s.code,{children:"trg_<uuid>"}),"）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"action"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"queued"})," / ",(0,n.jsx)(s.code,{children:"delivered"})," / ",(0,n.jsx)(s.code,{children:"completed"})," / ",(0,n.jsx)(s.code,{children:"dry_run"}),"，见 11.2；停止接口（§10.2）返回 ",(0,n.jsx)(s.code,{children:"interrupted"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"state"})}),(0,n.jsx)(s.td,{children:"轮询响应；触发响应只在幂等命中已结束的任务时出现"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"target"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"{ kind, sessionId?, chatId? }"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"output.content"})}),(0,n.jsxs)(s.td,{children:["同步完成，或轮询到 ",(0,n.jsx)(s.code,{children:"completed"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"usage"})}),(0,n.jsx)(s.td,{children:"见 §9"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"async"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"{ status: 'pending' | 'completed', sessionId, completedAt? }"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"finishedAt"})}),(0,n.jsx)(s.td,{children:"结束时间（ISO 8601）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"message"})}),(0,n.jsx)(s.td,{children:"给人看的说明"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"errorCode"})," / ",(0,n.jsx)(s.code,{children:"error"})]}),(0,n.jsx)(s.td,{children:"出错时，见 11.3"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"terminalErrorCode"})}),(0,n.jsx)(s.td,{children:"CLI 明确报告失败时的具体原因"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"promptPreview"})}),(0,n.jsxs)(s.td,{children:["仅 ",(0,n.jsx)(s.code,{children:"dryRun"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"idempotent"})}),(0,n.jsxs)(s.td,{children:["带幂等键时：",(0,n.jsx)(s.code,{children:"true"})," = 复用了已有会话/轮次"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"idempotencyKey"})," / ",(0,n.jsx)(s.code,{children:"turnIdempotencyKey"})]}),(0,n.jsx)(s.td,{children:"回显你传的键"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"steer"})}),(0,n.jsx)(s.td,{children:"见 §6.5"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"readOnlyUrl"})," / ",(0,n.jsx)(s.code,{children:"viewToken"})]}),(0,n.jsxs)(s.td,{children:["仅 core-only 部署（",(0,n.jsx)(s.code,{children:"BOTMUX_CORE_ONLY=1"}),"）、且 CLI 终端还活着时，轮询响应附带只读终端链接，见 ",(0,n.jsx)(s.a,{href:"/api-core-only.html",children:"Core-only 嵌入"})]})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"112-action-和-message-对照",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#112-action-和-message-对照",children:"#"}),"11.2 ",(0,n.jsx)(s.code,{children:"action"})," 和 ",(0,n.jsx)(s.code,{children:"message"})," 对照"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"action"})," 只说明",(0,n.jsx)(s.strong,{children:"派发结果"}),"（「受理了」），不代表任务成功。要拿结果只有两条路：同步的 ",(0,n.jsx)(s.code,{children:"output.content"}),"，或异步轮询到 ",(0,n.jsx)(s.code,{children:"completed"}),"。"]}),`




























































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:(0,n.jsx)(s.code,{children:"action"})}),(0,n.jsx)(s.th,{children:(0,n.jsx)(s.code,{children:"message"})}),(0,n.jsx)(s.th,{children:"场景"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"delivered"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"delivered to existing session"})}),(0,n.jsx)(s.td,{children:"即发即忘，已有会话的 CLI 正在运行"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"queued"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"durably queued behind the existing activation"})}),(0,n.jsx)(s.td,{children:"同上，但会话还在开场，这一轮先排队"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"queued"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"queued existing session turn"})}),(0,n.jsx)(s.td,{children:"即发即忘，已有会话需要重新拉起 CLI"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"queued"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"delivered to existing session; poll by sessionId or triggerId for final output"})}),(0,n.jsx)(s.td,{children:"异步 + 已有会话"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"queued"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"queued new session turn"})}),(0,n.jsx)(s.td,{children:"即发即忘，新建会话"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"queued"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"queued new session turn (building worktree)"})}),(0,n.jsx)(s.td,{children:"同上，正在建 worktree"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"queued"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"queued new session turn; poll by sessionId or triggerId for final output"})}),(0,n.jsx)(s.td,{children:"异步 + 新建会话"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"completed"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"delivered to existing session and completed"})}),(0,n.jsx)(s.td,{children:"同步 + 已有会话"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"completed"})}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"queued new session turn and completed"})}),(0,n.jsx)(s.td,{children:"同步 + 新建会话"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"dry_run"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"would inject into existing session"})," / ",(0,n.jsx)(s.code,{children:"would create or deliver a new session turn"})]}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"dryRun"})})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"113-http-状态码",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#113-http-状态码",children:"#"}),"11.3 HTTP 状态码"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"Dashboard 这一层"})}),`








































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{style:{textAlign:"center"},children:"状态"}),(0,n.jsx)(s.th,{children:(0,n.jsx)(s.code,{children:"errorCode"})}),(0,n.jsx)(s.th,{children:"原因"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"400"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"bad_json"})}),(0,n.jsx)(s.td,{children:"JSON 写错，或请求体超过 512 KiB"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"400"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"target_required"})}),(0,n.jsxs)(s.td,{children:["缺 ",(0,n.jsx)(s.code,{children:"target.botId"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"400"}),(0,n.jsx)(s.td,{children:"其它"}),(0,n.jsx)(s.td,{children:"字段校验不通过（见 §4）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"403"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"control_origin_forbidden"})}),(0,n.jsx)(s.td,{children:"浏览器跨站写请求被拒（见下注）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"502"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"daemon_offline"})}),(0,n.jsx)(s.td,{children:"转发给 daemon 失败"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"503"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"daemon_offline"})}),(0,n.jsx)(s.td,{children:"目标 daemon 没在线"})]})]})]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsxs)(s.strong,{children:["关于 403 ",(0,n.jsx)(s.code,{children:"control_origin_forbidden"})]}),"：只有浏览器发起、且带了 ",(0,n.jsx)(s.code,{children:"Origin"})," 或 ",(0,n.jsx)(s.code,{children:"Sec-Fetch-Site"})," 并被判为跨站（含同站不同端口、兄弟子域、",(0,n.jsx)(s.code,{children:"Origin: null"}),"）的非读请求才会收到它，按设计拒绝、重试无用。这道门禁同时作用于本接口和 ",(0,n.jsx)(s.code,{children:"/api/sessions/"})," 下的会话写接口；curl、脚本、CI 等不带这两个来源头的非浏览器调用不受影响，照常调用即可。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"daemon 这一层"})}),`


























































































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{style:{textAlign:"center"},children:"状态"}),(0,n.jsx)(s.th,{children:(0,n.jsx)(s.code,{children:"errorCode"})}),(0,n.jsx)(s.th,{children:"原因"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"200"}),(0,n.jsx)(s.td,{children:"—"}),(0,n.jsxs)(s.td,{children:["成功（",(0,n.jsx)(s.code,{children:"queued"})," / ",(0,n.jsx)(s.code,{children:"delivered"})," / ",(0,n.jsx)(s.code,{children:"completed"})," / ",(0,n.jsx)(s.code,{children:"dry_run"}),"）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"200"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"no_output"})," 等"]}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"ok: false"})," 但 ",(0,n.jsx)(s.code,{children:'state: "failed"'}),"：幂等命中了一个已失败的任务。HTTP 调用本身成功，按 ",(0,n.jsx)(s.code,{children:"state"})," 读"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"400"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"bad_json"})," / ",(0,n.jsx)(s.code,{children:"bad_request"})," / ",(0,n.jsx)(s.code,{children:"target_required"})]}),(0,n.jsx)(s.td,{children:"请求格式或组合不对"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"400"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"bot_not_found"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"botId"})," 和这个 daemon 对不上"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"403"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"bot_not_in_chat"})}),(0,n.jsx)(s.td,{children:"机器人不在目标群"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"403"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"working_dir_not_allowed"})}),(0,n.jsxs)(s.td,{children:["普通 ",(0,n.jsx)(s.code,{children:"/api/trigger"})," 携带了 ",(0,n.jsx)(s.code,{children:"options.workingDir"}),"（含 core-only 与旧 Dashboard 转发）；改用 ",(0,n.jsx)(s.code,{children:"/api/trigger/host"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"403"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"actor_not_allowed"})}),(0,n.jsxs)(s.td,{children:["非管理员 token 带了 ",(0,n.jsx)(s.code,{children:"actor"})," 或 ",(0,n.jsx)(s.code,{children:"runAs"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"403"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"run_as_unresolved"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"runAs"})," 的人解析不出来（见 §4）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"403"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"run_as_not_allowed"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"runAs"})," 的人无权在目标群操作该机器人，或普通 ",(0,n.jsx)(s.code,{children:"/api/trigger"})," 携带了 ",(0,n.jsx)(s.code,{children:"runAs"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"404"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"session_not_found"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"target.sessionId"})," 不存在"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"409"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"idempotency_conflict"})}),(0,n.jsx)(s.td,{children:"同键不同内容"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"410"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"legacy_workflow_retired"})}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:'target.kind: "workflow"'}),"（已退役）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"503"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"daemon_upgrade_required"})}),(0,n.jsxs)(s.td,{children:["目标 daemon 没有 ",(0,n.jsx)(s.code,{children:"/api/trigger/host"}),"，升级后再携带 ",(0,n.jsx)(s.code,{children:"runAs"})," / ",(0,n.jsx)(s.code,{children:"workingDir"})," 重试"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"503"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"bot_not_found"})," / ",(0,n.jsx)(s.code,{children:"trigger_failed"})]}),(0,n.jsx)(s.td,{children:"daemon 还没准备好"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"504"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"wait_timeout"})}),(0,n.jsx)(s.td,{children:"同步等待超时"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"500"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"trigger_failed"})," / ",(0,n.jsx)(s.code,{children:"session_not_runnable"})," / ",(0,n.jsx)(s.code,{children:"chat_not_allowed"})," 等"]}),(0,n.jsx)(s.td,{children:"其它失败"})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:["⚠️ ",(0,n.jsxs)(s.strong,{children:["收到 500 先看 ",(0,n.jsx)(s.code,{children:"errorCode"}),"，不要一律重试"]}),"："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"chat_not_allowed"}),"（",(0,n.jsx)(s.code,{children:"rootMessageId"})," 不属于你传的群）是",(0,n.jsx)(s.strong,{children:"请求错误，重试没用"}),"。Webhook 接入点对同一个码返回 403，本接口目前是 500。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"session_not_runnable"})," 说明输入没送达，稍后重试是安全的。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"114-错误码一览",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#114-错误码一览",children:"#"}),"11.4 错误码一览"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"本接口会遇到的"}),"：",(0,n.jsx)(s.code,{children:"bad_json"}),"、",(0,n.jsx)(s.code,{children:"bad_request"}),"、",(0,n.jsx)(s.code,{children:"bot_not_found"}),"、",(0,n.jsx)(s.code,{children:"bot_not_in_chat"}),"、",(0,n.jsx)(s.code,{children:"chat_not_allowed"}),"、",(0,n.jsx)(s.code,{children:"daemon_offline"}),"、",(0,n.jsx)(s.code,{children:"idempotency_conflict"}),"、",(0,n.jsx)(s.code,{children:"legacy_workflow_retired"}),"、",(0,n.jsx)(s.code,{children:"no_output"}),"、",(0,n.jsx)(s.code,{children:"session_not_found"}),"、",(0,n.jsx)(s.code,{children:"session_not_runnable"}),"、",(0,n.jsx)(s.code,{children:"target_required"}),"、",(0,n.jsx)(s.code,{children:"trigger_failed"}),"、",(0,n.jsx)(s.code,{children:"wait_timeout"})]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsxs)(s.strong,{children:["只有 ",(0,n.jsx)(s.a,{href:"/webhook.html",children:"Webhook 接入点"})," 会遇到的"]})}),`



































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"码"}),(0,n.jsx)(s.th,{style:{textAlign:"center"},children:"状态"}),(0,n.jsx)(s.th,{children:"含义"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"invalid_signature"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"401"}),(0,n.jsx)(s.td,{children:"令牌或签名校验失败"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"replay"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"401"}),(0,n.jsx)(s.td,{children:"签名时间戳超出允许范围"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"rate_limited"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"429"}),(0,n.jsx)(s.td,{children:"超过限流"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"group_create_failed"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"501 / 502"}),(0,n.jsx)(s.td,{children:"「每次新建群」时建群失败"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"lifecycle_extract_failed"})}),(0,n.jsx)(s.td,{style:{textAlign:"center"},children:"400"}),(0,n.jsx)(s.td,{children:"配了去重字段，但事件里取不到"})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"dry_run"})," 和 ",(0,n.jsx)(s.code,{children:"workflow_trigger_not_implemented"})," 也在错误码列表里，但实际不会返回。"]}),`
`,(0,n.jsx)(s.hr,{}),`
`,(0,n.jsxs)(s.h2,{id:"12-限制与注意事项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#12-限制与注意事项",children:"#"}),"12. 限制与注意事项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"请求体最大 512 KiB"}),"（在 Dashboard 层检查）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Dashboard 转发给 daemon 不设超时"}),"。同步模式传 ",(0,n.jsx)(s.code,{children:"timeoutMs: 300000"})," 就真的会挂满 5 分钟。",(0,n.jsx)(s.strong,{children:"请在你的 HTTP 客户端上自己设超时。"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"API-only 机器人"}),"（",(0,n.jsx)(s.code,{children:"apiOnly"}),"，没有飞书通道）有四条限制，违反都是 400 ",(0,n.jsx)(s.code,{children:"bad_request"}),`：
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"必须开同步或异步；"}),`
`,(0,n.jsxs)(s.li,{children:["不能传 ",(0,n.jsx)(s.code,{children:"rootMessageId"}),"；"]}),`
`,(0,n.jsxs)(s.li,{children:["不能传真实 ",(0,n.jsx)(s.code,{children:"chatId"}),"；"]}),`
`,(0,n.jsxs)(s.li,{children:["传 ",(0,n.jsx)(s.code,{children:"sessionId"})," 时只能指向它自己的虚拟会话。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"异步结果文件目前不会自动清理"}),"：",(0,n.jsx)(s.code,{children:"data/async-triggers/"})," 下的文件只增不删，这样会话关闭后结果仍可查。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsxs)(s.strong,{children:[(0,n.jsx)(s.code,{children:"output.content"})," 偶尔可能带一句开场白"]}),`。botmux 已经在提示词里要求模型只输出答案，绝大多数结果是干净的，但不是硬保证。要展示给用户时：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["✅ 只裁掉已知的固定前缀（比如 ",(0,n.jsx)(s.code,{children:"here's my answer:"}),"），后面的内容全部保留。"]}),`
`,(0,n.jsx)(s.li,{children:"❌ 不要「只取最后一段」：答案可能本来就是多段或带代码块。"}),`
`,(0,n.jsxs)(s.li,{children:["存档、审计请保存原始 ",(0,n.jsx)(s.code,{children:"content"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.hr,{}),`
`,(0,n.jsxs)(s.h2,{id:"13-客户端示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#13-客户端示例",children:"#"}),"13. 客户端示例"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"ts",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// 异步触发 + 轮询到结束的最小骨架"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"async"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" function"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" runAndAwait"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"(instruction"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" string"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" botId"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" string"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" Promise"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"<"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"Result"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"> {"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"  // 1) 异步触发，拿 sessionId"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" trg"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" await"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" post"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'/api/trigger'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    source"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'webhook'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { kind"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'turn'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" botId }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    instruction"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    envelope"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { format"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'json'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" sourceName"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'my-system'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" trusted"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    options"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { asyncReturnSessionId"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  });"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" sessionId"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" trg"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"."}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".sessionId;"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"  // 2) 轮询，只看 state"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  for"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" (;;) {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    const"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" r"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" await"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" getTriggerResult"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"(sessionId);"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    switch"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"r"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".state) {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      case"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'running'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      case"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'unknown'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:":     "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"await"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" sleep"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"3000"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"); "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"continue"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:";       "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// unknown：网络/5xx，任务可能还在跑"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      case"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'completed'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:":   "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { ok"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" content"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" r"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"."}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"output"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"?.content "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"??"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" ''"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }; "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// 空串也是合法结果"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      case"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'interrupted'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { ok"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" cancelled"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" };"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      case"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'failed'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:":      "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { ok"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" needsReconcile"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }; "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// 软终态，再核对一次"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      case"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'not_found'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:":   "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { ok"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" notFound"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" };"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      case"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'error'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:":       "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { ok"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" fatal"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" why"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" r"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".why }; "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// 请求/鉴权错误，重试没用"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// 关键：分清「暂时查不到，可以重试」和「确定结束了」"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"async"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" function"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" getTriggerResult"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"(sessionId"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" string"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  let"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" res"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" Response"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  try"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    res "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" await"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" fetch"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`/api/sessions/"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"sessionId"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"/trigger-result`"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { headers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" cookie"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"() });"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  } "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"catch"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" (e) {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    return"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'unknown'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" why"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" `network: "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"String"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"(e)"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }; "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// 网络异常 → 重试"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"res"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".status "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"==="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 401"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ||"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" res"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".status "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"==="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 403"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'error'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" why"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" `auth "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"res"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".status"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" };"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"res"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".status "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"==="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 404"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    const"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" b"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" await"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" res"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".json"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"()"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".catch"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"(() "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"=>"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ({}));"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    if"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"b"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"?.error "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"==="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'unknown_session'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'not_found'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" };"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    if"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"b"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"?.state) "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" b; "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// Webhook 接入点的轮询会把 failed/not_found 改成 404（§9.5）"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"    // 其它 404（网关返回的 HTML 等）不代表查不到，按可重试处理，"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"    // 否则可能把「网关抽风」误判成任务丢失、重新派发导致跑两次。"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    return"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'unknown'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" why"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'opaque 404'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" };"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"res"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".status "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"==="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 400"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'error'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" why"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'bad_request'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }; "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// 比如 triggerId 对不上（§9.4）"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"res"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".status "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 500"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'unknown'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" why"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" `upstream "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"res"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".status"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" };"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  let"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" body"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" any"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  try"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { body "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" await"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" res"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".json"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"(); } "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"catch"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'unknown'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" why"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'non-json 2xx'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }; }"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  return"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" body"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"?.state "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"?"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" body "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'unknown'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" why"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'no state field'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" };"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsx)(s.p,{children:"要点："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["先把 ",(0,n.jsx)(s.code,{children:"timeoutMs"})," 限制在 ",(0,n.jsx)(s.code,{children:"1000"}),"–",(0,n.jsx)(s.code,{children:"300000"}),"，并给 HTTP 客户端",(0,n.jsx)(s.strong,{children:"自己设超时"}),"（§12）。"]}),`
`,(0,n.jsxs)(s.li,{children:["同步模式遇到 504，任务可能还在跑，但你没有 ",(0,n.jsx)(s.code,{children:"sessionId"})," 去查。在意这点就用异步。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"completed"})," 的 ",(0,n.jsx)(s.code,{children:"output.content"})," 可能是空串（§7），这是正常结果。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可重试"}),"（网络异常、5xx、非 JSON）和",(0,n.jsx)(s.strong,{children:"确定结束"}),"（",(0,n.jsx)(s.code,{children:"not_found"}),"、400、401/403）一定要分开，否则可能重复派发。"]}),`
`,(0,n.jsxs)(s.li,{children:["本接口收到 500 时先看 ",(0,n.jsx)(s.code,{children:"errorCode"}),"（§11.3）。"]}),`
`]}),`
`,(0,n.jsx)(s.hr,{}),`
`,(0,n.jsxs)(s.h2,{id:"附接口速查",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附接口速查",children:"#"}),"附：接口速查"]}),`



































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"接口"}),(0,n.jsx)(s.th,{children:"方法"}),(0,n.jsx)(s.th,{children:"用途"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"/api/trigger"})}),(0,n.jsx)(s.td,{children:"POST"}),(0,n.jsx)(s.td,{children:"触发任务"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"/api/sessions/:id/trigger-result"})}),(0,n.jsx)(s.td,{children:"GET"}),(0,n.jsxs)(s.td,{children:["查异步结果（可选 ",(0,n.jsx)(s.code,{children:"?triggerId="}),"）"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"/api/sessions/:id/turns/:triggerId/interrupt"})}),(0,n.jsx)(s.td,{children:"POST"}),(0,n.jsx)(s.td,{children:"只停止某一次异步触发，会话保留"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"/api/sessions/:id"})}),(0,n.jsx)(s.td,{children:"GET"}),(0,n.jsx)(s.td,{children:"查会话信息（状态、标题等）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"/api/sessions/:id/close"})}),(0,n.jsx)(s.td,{children:"POST"}),(0,n.jsx)(s.td,{children:"关闭整个会话"})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:["相关页面：",(0,n.jsx)(s.a,{href:"/webhook.html",children:"Webhook 接入点"}),"（自动建群、签名、去重）、",(0,n.jsx)(s.a,{href:"/api-core-only.html",children:"Core-only 嵌入"}),"（无飞书的纯 API 部署）。"]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["zh%2Fapi-task-trigger.md"]={toc:[{id:"1-三分钟上手",text:"1. 三分钟上手",depth:2},{id:"2-先想清楚两件事怎么拿结果落在哪",text:"2. 先想清楚两件事：怎么拿结果、落在哪",depth:2},{id:"3-鉴权",text:"3. 鉴权",depth:2},{id:"4-请求体",text:"4. 请求体",depth:2},{id:"41-source",text:"4.1 `source`",depth:3},{id:"42-target",text:"4.2 `target`",depth:3},{id:"43-envelope外部事件数据默认不可信",text:"4.3 `envelope`（外部事件数据，默认不可信）",depth:3},{id:"44-presentation可选控制飞书里怎么显示",text:"4.4 `presentation`（可选，控制飞书里怎么显示）",depth:3},{id:"45-options",text:"4.5 `options`",depth:3},{id:"46-覆盖-harness-启动环境变量",text:"4.6 覆盖 harness 启动环境变量",depth:3},{id:"5-任务落在哪飞书里能看到什么",text:"5. 任务落在哪、飞书里能看到什么",depth:2},{id:"51-不传目标--虚拟会话飞书零打扰",text:"5.1 不传目标 → 虚拟会话（飞书零打扰）",depth:3},{id:"52-传-chatid--真实群会话",text:"5.2 传 `chatId` → 真实群会话",depth:3},{id:"53-chatid--rootmessageid--追加到已有话题",text:"5.3 `chatId` + `rootMessageId` → 追加到已有话题",depth:3},{id:"54-sessionid--给已有会话追加一轮",text:"5.4 `sessionId` → 给已有会话追加一轮",depth:3},{id:"55-一张表看清群里到底能看到什么",text:"5.5 一张表看清：群里到底能看到什么",depth:3},{id:"56-想每次自动建一个新群用-webhook-接入点",text:"5.6 想「每次自动建一个新群」？用 Webhook 接入点",depth:3},{id:"57-和在飞书里聊天的两点不同",text:"5.7 和在飞书里聊天的两点不同",depth:3},{id:"6-执行模式详解",text:"6. 执行模式详解",depth:2},{id:"61-同步waitforfinaloutput",text:"6.1 同步（`waitForFinalOutput`）",depth:3},{id:"62-异步asyncreturnsessionid",text:"6.2 异步（`asyncReturnSessionId`）",depth:3},{id:"63-即发即忘两个开关都不传",text:"6.3 即发即忘（两个开关都不传）",depth:3},{id:"64-dryrun只看提示词不派发",text:"6.4 `dryRun`：只看提示词，不派发",depth:3},{id:"65-steer把追问插进正在跑的那一轮仅-codex-app",text:"6.5 `steer`：把追问插进正在跑的那一轮（仅 Codex App）",depth:3},{id:"66-allowchatmessages允许这一轮往群里发消息",text:"6.6 `allowChatMessages`：允许这一轮往群里发消息",depth:3},{id:"7-没什么可答时怎么办botmux_nothing_to_send",text:"7. 「没什么可答」时怎么办（`BOTMUX_NOTHING_TO_SEND`）",depth:2},{id:"8-防止重复执行幂等键",text:"8. 防止重复执行（幂等键）",depth:2},{id:"81-idempotencykey新建会话",text:"8.1 `idempotencyKey`：新建会话",depth:3},{id:"82-turnidempotencykey给已有会话追加一轮",text:"8.2 `turnIdempotencyKey`：给已有会话追加一轮",depth:3},{id:"9-轮询结果",text:"9. 轮询结果",depth:2},{id:"91-哪些触发能查到-completed",text:"9.1 哪些触发能查到 `completed`",depth:3},{id:"92-failed-别急着判死",text:"9.2 `failed` 别急着判死",depth:3},{id:"93-not_found-有两种样子",text:"9.3 `not_found` 有两种样子",depth:3},{id:"94-triggerid-对不上",text:"9.4 `?triggerId=` 对不上",depth:3},{id:"95-webhook-接入点的轮询格式不一样",text:"9.5 Webhook 接入点的轮询格式不一样",depth:3},{id:"10-重启后还在吗怎么停止",text:"10. 重启后还在吗？怎么停止？",depth:2},{id:"101-重启不丢结果",text:"10.1 重启不丢结果",depth:3},{id:"102-只停这一轮会话保留",text:"10.2 只停这一轮（会话保留）",depth:3},{id:"103-关闭整个会话",text:"10.3 关闭整个会话",depth:3},{id:"11-响应字段与状态码",text:"11. 响应字段与状态码",depth:2},{id:"111-响应字段",text:"11.1 响应字段",depth:3},{id:"112-action-和-message-对照",text:"11.2 `action` 和 `message` 对照",depth:3},{id:"113-http-状态码",text:"11.3 HTTP 状态码",depth:3},{id:"114-错误码一览",text:"11.4 错误码一览",depth:3},{id:"12-限制与注意事项",text:"12. 限制与注意事项",depth:2},{id:"13-客户端示例",text:"13. 客户端示例",depth:2},{id:"附接口速查",text:"附：接口速查",depth:2}],title:"通过 API 触发 botmux 任务",headingTitle:"通过 API 触发 botmux 任务",frontmatter:{}},r.d(s,{},{default:o})}}]);