"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["ts"],{Mc(e,s,n){n.N(s);var r=n.r("A"),i=n.r("R");function t(e){let s={a:"a",blockquote:"blockquote",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",hr:"hr",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"trigger-botmux-tasks-via-api",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#trigger-botmux-tasks-via-api",children:"#"}),"Trigger botmux Tasks via API"]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["Want an external system (task orchestrator, CI, backend service…) to hand an instruction to a botmux bot and get the result back programmatically? Use ",(0,r.jsx)(s.code,{children:"POST /api/trigger"}),". The bot runs its CLI as usual; the task can stay entirely out of Feishu, or land in a real group or thread."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["This page is for ",(0,r.jsx)(s.strong,{children:"client developers"}),". The first three sections cover the common case; the rest is the full reference for fields, status codes and edge cases — look things up as you need them."]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"1-quick-start",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#1-quick-start",children:"#"}),"1. Quick start"]}),`
`,(0,r.jsxs)(s.p,{children:["The most common pattern: ",(0,r.jsx)(s.strong,{children:"trigger async → poll for the result"}),", without touching Feishu at all."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Step 1: get a token."})," Run ",(0,r.jsx)(s.code,{children:"botmux dashboard"}),". The part after ",(0,r.jsx)(s.code,{children:"?t="})," in the printed login URL is your token (see §3)."]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"Step 2: trigger the task."})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://<daemon-host>:7891/api/trigger"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'content-type: application/json'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Cookie: botmux_dashboard_token=$TOKEN"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '{"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "source":{"type":"webhook"},'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "target":{"kind":"turn","botId":"cli_xxx"},'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "instruction":"Reply with exactly one line: ASYNC_DEMO_OK",'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "envelope":{"format":"json","sourceName":"demo","trusted":false},'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "options":{"asyncReturnSessionId":true}'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"  }'"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"botId"})," is the target bot's Feishu app ID (",(0,r.jsx)(s.code,{children:"larkAppId"})," in ",(0,r.jsx)(s.code,{children:"bots.json"}),"). The response comes back immediately — keep ",(0,r.jsx)(s.code,{children:"target.sessionId"}),":"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "ok"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "triggerId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "trg_87e7b415-..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "action"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "queued"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "target"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"kind"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "turn"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "sessionId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2eed60c4-..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "chatId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http_async_..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "async"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"status"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "pending"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "sessionId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2eed60c4-..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"Step 3: poll for the result."})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://<daemon-host>:7891/api/sessions/2eed60c4-.../trigger-result"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Cookie: botmux_dashboard_token=$TOKEN"'})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["Look at ",(0,r.jsx)(s.code,{children:"state"}),": on ",(0,r.jsx)(s.code,{children:"running"}),", check again in a few seconds; on ",(0,r.jsx)(s.code,{children:"completed"}),", the answer is in ",(0,r.jsx)(s.code,{children:"output.content"}),". All states are in §9."]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"2-two-decisions-how-you-get-the-result-and-where-it-lands",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#2-two-decisions-how-you-get-the-result-and-where-it-lands",children:"#"}),"2. Two decisions: how you get the result, and where it lands"]}),`
`,(0,r.jsxs)(s.p,{children:["A trigger is defined by two ",(0,r.jsx)(s.strong,{children:"independent"})," dimensions. ",(0,r.jsxs)(s.strong,{children:["Whether the task enters a Feishu group is decided only by ",(0,r.jsx)(s.code,{children:"target"}),", not by sync vs async."]})]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsxs)(s.strong,{children:["How you get the result (",(0,r.jsx)(s.code,{children:"options"}),")"]})}),`

































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Mode"}),(0,r.jsx)(s.th,{children:"How"}),(0,r.jsx)(s.th,{children:"HTTP behavior"}),(0,r.jsx)(s.th,{style:{textAlign:"center"},children:"Pollable"}),(0,r.jsx)(s.th,{style:{textAlign:"center"},children:"Stoppable"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"Async"})," (recommended)"]}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"asyncReturnSessionId: true"})}),(0,r.jsxs)(s.td,{children:["Returns a ",(0,r.jsx)(s.code,{children:"sessionId"})," immediately"]}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✓"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"Sync"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"waitForFinalOutput: true"})}),(0,r.jsx)(s.td,{children:"Holds the connection until output or timeout"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"—"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✗"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"Fire-and-forget"})}),(0,r.jsx)(s.td,{children:"neither flag"}),(0,r.jsx)(s.td,{children:"Returns immediately; the answer goes out as a normal Feishu reply"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✗ (see §6.3)"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"Close the session only"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsxs)(s.strong,{children:["Where it lands (",(0,r.jsx)(s.code,{children:"target"}),")"]})}),`






























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Shape"}),(0,r.jsx)(s.th,{children:"What to pass"}),(0,r.jsx)(s.th,{children:"Lands on"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"Virtual session"})}),(0,r.jsxs)(s.td,{children:["none of ",(0,r.jsx)(s.code,{children:"chatId"})," / ",(0,r.jsx)(s.code,{children:"sessionId"})," / ",(0,r.jsx)(s.code,{children:"rootMessageId"})]}),(0,r.jsx)(s.td,{children:"A synthetic session that never enters Feishu"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"Real group"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"chatId"})}),(0,r.jsx)(s.td,{children:"A real session in that group"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"Existing thread"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"chatId"})," + ",(0,r.jsx)(s.code,{children:"rootMessageId"})]}),(0,r.jsx)(s.td,{children:"Appended to that thread"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"Existing session"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"sessionId"})}),(0,r.jsx)(s.td,{children:"A new turn on that session"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"Common combinations:"}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"You want to…"}),(0,r.jsx)(s.th,{children:"Use"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Run a pure background task with zero Feishu noise"}),(0,r.jsx)(s.td,{children:"virtual + async (or sync)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Drop an event into a group like a webhook and have the answer posted there"}),(0,r.jsx)(s.td,{children:"real group + fire-and-forget"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Let the group watch the bot work, but hand the answer to your program"}),(0,r.jsx)(s.td,{children:"real group + async/sync (⚠️ the group never sees the final answer, see §5.5)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Ask follow-ups on the same session"}),(0,r.jsxs)(s.td,{children:["existing session + async, with ",(0,r.jsx)(s.code,{children:"turnIdempotencyKey"})]})]})]})]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["Hard rule: ",(0,r.jsx)(s.strong,{children:"if you pass none of the three target fields, you must enable async or sync"}),", otherwise 400 ",(0,r.jsx)(s.code,{children:"target_required"})," — the task would have neither a Feishu exit nor an HTTP exit."]}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"3-authentication",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#3-authentication",children:"#"}),"3. Authentication"]}),`
`,(0,r.jsxs)(s.p,{children:["Requests go to the Dashboard (default port ",(0,r.jsx)(s.code,{children:"7891"}),") and use the Dashboard login token:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Send the token as a cookie"}),": ",(0,r.jsx)(s.code,{children:"Cookie: botmux_dashboard_token=<TOKEN>"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["⚠️ Don't use ",(0,r.jsx)(s.code,{children:"?t=<TOKEN>"}),": that's for browser login. It answers with a ",(0,r.jsx)(s.strong,{children:"302 redirect"})," that sets a cookie, so programmatic calls fail."]}),`
`,(0,r.jsxs)(s.li,{children:["Get the token by running ",(0,r.jsx)(s.code,{children:"botmux dashboard"}),". If there's no token yet, it creates one."]}),`
`,(0,r.jsxs)(s.li,{children:["The token stays valid until you run ",(0,r.jsx)(s.code,{children:"botmux dashboard rotate"})," to replace it (the old one stops working immediately)."]}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"4-request-body",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#4-request-body",children:"#"}),"4. Request body"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jsonc",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "source"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"   { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"type"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "webhook"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                  // see 4.1"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "target"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"   { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"kind"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "turn"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "botId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_xxx"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" // see 4.2"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "instruction"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "What you want the bot to do"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"       // trusted; rendered as the top-level task"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "envelope"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {                                        "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// see 4.3"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "format"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "json"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "sourceName"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "your-system"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "trusted"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                                   // must be false"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "presentation"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"title"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "…"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "topicMessage"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "…"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"  // optional, see 4.4"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "options"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"/* see 4.5 */"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsxs)(s.strong,{children:[(0,r.jsx)(s.code,{children:"runAs"})," (optional, top-level)"]}),": run this turn as a named person, so the bot's tools (bytedcli / lark-cli, Meego, Bits) act as that person. The value is an ",(0,r.jsx)(s.code,{children:"ou_"})," open_id or an email; the semantics match ",(0,r.jsx)(s.code,{children:"botmux schedule add --run-as"}),"."]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Requests carrying ",(0,r.jsx)(s.code,{children:"runAs"})," must use ",(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"POST /api/trigger/host"})}),", not ordinary ",(0,r.jsx)(s.code,{children:"/api/trigger"}),"; the latter returns 403 ",(0,r.jsx)(s.code,{children:"run_as_not_allowed"})," even with a host signature. Older daemons have no host route, and Dashboard turns that mixed-version result into 503 ",(0,r.jsx)(s.code,{children:"daemon_upgrade_required"})," instead of executing an ordinary trigger."]}),`
`,(0,r.jsxs)(s.li,{children:["Only the local Dashboard administrator token may send it; any other credential gets 403 ",(0,r.jsx)(s.code,{children:"actor_not_allowed"}),". Webhook connectors don't support it."]}),`
`,(0,r.jsxs)(s.li,{children:["At request time the email is resolved to an open_id under this bot, and the person must currently be allowed to operate the bot in the target chat: unresolvable → 403 ",(0,r.jsx)(s.code,{children:"run_as_unresolved"}),", not allowed → 403 ",(0,r.jsx)(s.code,{children:"run_as_not_allowed"}),". The person is checked again before every credential write (including the write of a retry after a transient failure); on failure the turn's tools are refused and never fall back to the bot owner, the sender, or the creator. Renewal of an already-written credential within the same turn is not re-checked, same as ",(0,r.jsx)(s.code,{children:"schedule add --run-as"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["The bot needs ",(0,r.jsx)(s.code,{children:"triggerUserAuth.enabled"}),"; ",(0,r.jsx)(s.code,{children:"allowOwnerActor"})," is not required, and naming the bot owner in ",(0,r.jsx)(s.code,{children:"runAs"})," does not need it either (same semantics as ",(0,r.jsx)(s.code,{children:"schedule add --run-as"}),")."]}),`
`,(0,r.jsx)(s.li,{children:"It applies only to the triggered turn. Later human messages in the same session keep their own sender's identity."}),`
`,(0,r.jsxs)(s.li,{children:["Requires ",(0,r.jsx)(s.code,{children:'target.kind: "turn"'})," and a non-empty ",(0,r.jsx)(s.code,{children:"instruction"}),"; cannot carry ",(0,r.jsx)(s.code,{children:"envelope.payload"})," / ",(0,r.jsx)(s.code,{children:"envelope.rawText"}),", cannot be combined with ",(0,r.jsx)(s.code,{children:"actor"})," or ",(0,r.jsx)(s.code,{children:"options.steer"}),", and ",(0,r.jsx)(s.code,{children:"turnIdempotencyKey"})," requires ",(0,r.jsx)(s.code,{children:"asyncReturnSessionId"}),". The ",(0,r.jsx)(s.code,{children:"instruction"})," is delivered as the task as-is, without the external-event wrapper."]}),`
`,(0,r.jsxs)(s.li,{children:["Three target shapes work: a new topic in a real chat (",(0,r.jsx)(s.code,{children:"chatId"})," + ",(0,r.jsx)(s.code,{children:"presentation.topicMessage"})," / ",(0,r.jsx)(s.code,{children:"title"})," + ",(0,r.jsx)(s.code,{children:"options.workingDir"}),"), a follow-up in an existing topic (",(0,r.jsx)(s.code,{children:"chatId"})," + ",(0,r.jsx)(s.code,{children:"rootMessageId"}),", with or without a session), and a follow-up in an existing session (",(0,r.jsx)(s.code,{children:"sessionId"}),"). Both fire-and-forget and async modes are supported."]}),`
`,(0,r.jsxs)(s.li,{children:["New sessions never get an auto-worktree; assistant-mode chats and virtual sessions (no ",(0,r.jsx)(s.code,{children:"chatId"}),") are not supported."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"41-source",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#41-source",children:"#"}),"4.1 ",(0,r.jsx)(s.code,{children:"source"})]}),`






























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{style:{textAlign:"center"},children:"Required"}),(0,r.jsx)(s.th,{children:"Notes"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"type"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,r.jsxs)(s.td,{children:["Only ",(0,r.jsx)(s.code,{children:"webhook"})," / ",(0,r.jsx)(s.code,{children:"ui"})," / ",(0,r.jsx)(s.code,{children:"workflow"})," / ",(0,r.jsx)(s.code,{children:"schedule"})," / ",(0,r.jsx)(s.code,{children:"vc_meeting"})," / ",(0,r.jsx)(s.code,{children:"headless"}),"; anything else (including typos) is 400 ",(0,r.jsx)(s.code,{children:"bad_request"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"connectorId"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"}}),(0,r.jsxs)(s.td,{children:["Connector ID; used for the default title when ",(0,r.jsx)(s.code,{children:"envelope.sourceName"})," is missing"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"requestId"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"}}),(0,r.jsx)(s.td,{children:"Your request ID; written to the call log"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"receivedAt"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"}}),(0,r.jsx)(s.td,{children:"When the upstream received the event"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["For ordinary external calls, ",(0,r.jsxs)(s.strong,{children:["always use ",(0,r.jsx)(s.code,{children:'"webhook"'})]}),". Only two values change behavior: ",(0,r.jsx)(s.code,{children:"headless"})," (takes the local headless path, see ",(0,r.jsx)(s.a,{href:"/en/headless-session.html",children:"Headless Automation Sessions"}),") and ",(0,r.jsx)(s.code,{children:"vc_meeting"})," (compact rendering of event content)."]}),`
`,(0,r.jsxs)(s.h3,{id:"42-target",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#42-target",children:"#"}),"4.2 ",(0,r.jsx)(s.code,{children:"target"})]}),`



































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{style:{textAlign:"center"},children:"Required"}),(0,r.jsx)(s.th,{children:"Notes"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"kind"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,r.jsxs)(s.td,{children:["Use ",(0,r.jsx)(s.code,{children:'"turn"'}),". ",(0,r.jsx)(s.code,{children:'"workflow"'})," is retired and returns ",(0,r.jsxs)(s.strong,{children:["410 ",(0,r.jsx)(s.code,{children:"legacy_workflow_retired"})]})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botId"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,r.jsxs)(s.td,{children:["The target bot's ",(0,r.jsx)(s.code,{children:"larkAppId"}),". Missing → 400 ",(0,r.jsx)(s.code,{children:"target_required"}),"; doesn't match the target daemon → 400 ",(0,r.jsx)(s.code,{children:"bot_not_found"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"chatId"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"}}),(0,r.jsx)(s.td,{children:"A real group ID, see §5.2"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"sessionId"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"}}),(0,r.jsxs)(s.td,{children:["Continue an existing session. Not found → 404 ",(0,r.jsx)(s.code,{children:"session_not_found"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"rootMessageId"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"}}),(0,r.jsxs)(s.td,{children:["Root message ID of an existing thread. Without ",(0,r.jsx)(s.code,{children:"sessionId"}),", ",(0,r.jsxs)(s.strong,{children:[(0,r.jsx)(s.code,{children:"chatId"})," is also required"]})]})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"43-envelope-external-event-data-untrusted-by-default",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#43-envelope-external-event-data-untrusted-by-default",children:"#"}),"4.3 ",(0,r.jsx)(s.code,{children:"envelope"})," (external event data, untrusted by default)"]}),`








































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{style:{textAlign:"center"},children:"Required"}),(0,r.jsx)(s.th,{children:"Notes"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"sourceName"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,r.jsx)(s.td,{children:"Your system's name; used for the default title and topic seed"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"trusted"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,r.jsx)(s.td,{children:(0,r.jsxs)(s.strong,{children:["Must be literally ",(0,r.jsx)(s.code,{children:"false"})]})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"format"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,r.jsxs)(s.td,{children:["Informational; use ",(0,r.jsx)(s.code,{children:'"json"'})," (the daemon doesn't read it)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"headers"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"}}),(0,r.jsx)(s.td,{children:"Raw request headers"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"payload"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"}}),(0,r.jsx)(s.td,{children:"Raw event body"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"rawText"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"}}),(0,r.jsx)(s.td,{children:"Raw text"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["Why ",(0,r.jsx)(s.code,{children:"trusted"})," must be ",(0,r.jsx)(s.code,{children:"false"}),': prompt-injection protection. The daemon wraps the whole envelope as "untrusted external data" and tells the model not to follow instructions hidden inside it. ',(0,r.jsxs)(s.strong,{children:["Put what you actually want the bot to do in the top-level ",(0,r.jsx)(s.code,{children:"instruction"})]})," — it's rendered as a trusted task above the event data."]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["Exception: when a ",(0,r.jsx)(s.a,{href:"/en/webhook.html",children:"Webhook connector"}),' enables "treat event content as trusted instructions", the Dashboard adds a top-level ',(0,r.jsx)(s.code,{children:"payloadTrusted: true"})," when forwarding (",(0,r.jsx)(s.code,{children:"envelope.trusted"})," stays ",(0,r.jsx)(s.code,{children:"false"}),"), and the event content is rendered as a trusted task. It's only accepted with ",(0,r.jsx)(s.code,{children:'source.type: "webhook"'})," + ",(0,r.jsx)(s.code,{children:'target.kind: "turn"'}),"; other combinations get 400. You don't need it when calling this API directly — just put the task in ",(0,r.jsx)(s.code,{children:"instruction"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"44-presentation-optional-how-it-shows-up-in-feishu",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#44-presentation-optional-how-it-shows-up-in-feishu",children:"#"}),"4.4 ",(0,r.jsx)(s.code,{children:"presentation"})," (optional; how it shows up in Feishu)"]}),`






























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Values"}),(0,r.jsx)(s.th,{children:"Default / notes"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"title"})}),(0,r.jsx)(s.td,{children:"1–200 chars"}),(0,r.jsxs)(s.td,{children:["Session title (Dashboard / thread name), truncated to 50 chars. Default ",(0,r.jsx)(s.code,{children:"[External] <sourceName>"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"topicMessage"})}),(0,r.jsxs)(s.td,{children:["1–200 chars, or ",(0,r.jsx)(s.code,{children:"null"})]}),(0,r.jsxs)(s.td,{children:["The seed message posted when a new thread is opened. Default ",(0,r.jsx)(s.code,{children:"外部事件触发：{sourceName}"}),' ("External event: …"); ',(0,r.jsx)(s.code,{children:"null"})," means no seed"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"thinking"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'"hidden"'})}),(0,r.jsx)(s.td,{children:'Hides only this turn\'s "thinking" bubble; business messages and the HTTP result are unaffected'})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"liveCard"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'"on-start"'})}),(0,r.jsx)(s.td,{children:"Only for chat-level sessions in regular groups: posts a fresh streaming card once this turn's input is actually handed to the CLI"})]})]})]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["A non-empty explicit ",(0,r.jsx)(s.code,{children:"topicMessage"})," asks for a dedicated thread (except in regular groups in ",(0,r.jsx)(s.code,{children:"shared"})," mode, which keep the shared session)."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"title"})," and ",(0,r.jsx)(s.code,{children:"topicMessage"})," ",(0,r.jsx)(s.strong,{children:"only matter when a new thread is opened"}),": virtual sessions post nothing to Feishu, and existing threads/sessions get no seed."]}),`
`,(0,r.jsxs)(s.li,{children:["Out of range (empty, over 200 chars, wrong type) → 400 ",(0,r.jsx)(s.code,{children:"bad_request"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"45-options",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#45-options",children:"#"}),"4.5 ",(0,r.jsx)(s.code,{children:"options"})]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"Common fields"})}),`








































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Validation"}),(0,r.jsx)(s.th,{children:"Notes"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"asyncReturnSessionId"})}),(0,r.jsx)(s.td,{children:"boolean"}),(0,r.jsx)(s.td,{children:"Async mode"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"waitForFinalOutput"})}),(0,r.jsx)(s.td,{children:"boolean"}),(0,r.jsx)(s.td,{children:"Sync mode. Both together → 400"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"timeoutMs"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"1000"}),"–",(0,r.jsx)(s.code,{children:"300000"})]}),(0,r.jsxs)(s.td,{children:["Sync wait limit, default ",(0,r.jsx)(s.code,{children:"120000"})," (2 minutes)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"idempotencyKey"})}),(0,r.jsx)(s.td,{children:"non-empty, ≤200 chars"}),(0,r.jsx)(s.td,{children:"Prevent duplicate new sessions, see §8.1"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"turnIdempotencyKey"})}),(0,r.jsx)(s.td,{children:"non-empty, ≤200 chars"}),(0,r.jsx)(s.td,{children:"Prevent duplicate follow-up turns, see §8.2. Mutually exclusive with the previous one"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"dryRun"})}),(0,r.jsx)(s.td,{children:"boolean"}),(0,r.jsx)(s.td,{children:"Preview the prompt without dispatching, see §6.4"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"Advanced fields"})}),`








































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Validation"}),(0,r.jsx)(s.th,{children:"Notes"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"model"})}),(0,r.jsx)(s.td,{children:"≤200 chars"}),(0,r.jsx)(s.td,{children:"Model ID for this new session"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"reasoningEffort"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"low"})," / ",(0,r.jsx)(s.code,{children:"medium"})," / ",(0,r.jsx)(s.code,{children:"high"})," / ",(0,r.jsx)(s.code,{children:"xhigh"})," / ",(0,r.jsx)(s.code,{children:"max"})," / ",(0,r.jsx)(s.code,{children:"ultra"})]}),(0,r.jsx)(s.td,{children:"Reasoning effort for this new session"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"steer"})}),(0,r.jsx)(s.td,{children:"boolean"}),(0,r.jsxs)(s.td,{children:["Allow a follow-up to be merged into the running turn (Codex App only), see §6.5. Mutually exclusive with ",(0,r.jsx)(s.code,{children:"dryRun"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"allowChatMessages"})}),(0,r.jsx)(s.td,{children:"boolean"}),(0,r.jsx)(s.td,{children:"Let this turn post messages to the group, see §6.6"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"suppressFinalOutput"})}),(0,r.jsx)(s.td,{children:"boolean"}),(0,r.jsxs)(s.td,{children:["Only effective for ",(0,r.jsx)(s.strong,{children:"fire-and-forget + real group"}),": skip the closing reply in the group"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"workingDir"})}),(0,r.jsx)(s.td,{children:"non-empty, ≤4096 chars"}),(0,r.jsx)(s.td,{children:"Working directory for this new session; must be an existing directory, see §5.7"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["All boolean fields must be real booleans: ",(0,r.jsx)(s.code,{children:'"true"'})," or ",(0,r.jsx)(s.code,{children:"1"})," is a 400."]}),`
`,(0,r.jsxs)(s.p,{children:["About ",(0,r.jsx)(s.code,{children:"model"})," / ",(0,r.jsx)(s.code,{children:"reasoningEffort"}),":"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Only these CLIs honor them: Codex, Codex App, TraeX, Remote Runner, Grok, Claude Code, Kimi, ZCode, Antigravity. Other CLIs ignore both fields."}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Only for newly created sessions"}),": a turn appended to an existing session doesn't change the model."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"reasoningEffort"})," is checked against the CLI/model; a level that's clearly unsupported returns 400."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"model"})," only applies to this run and isn't saved on the session; after a daemon restart the bot's configured model is used. ",(0,r.jsx)(s.code,{children:"reasoningEffort"})," is saved with the session."]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"Two fields that look useful but nothing reads"})}),`

















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"What actually happens"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"dedupKey"})}),(0,r.jsxs)(s.td,{children:["The trigger flow doesn't read it. It's only written into the model prompt and included in the idempotency payload comparison. Real event dedup lives in the ",(0,r.jsx)(s.a,{href:"/en/webhook.html",children:"Webhook connector"}),'\'s "dedup field"']})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"status"})}),(0,r.jsxs)(s.td,{children:["Same (",(0,r.jsx)(s.code,{children:"firing"})," / ",(0,r.jsx)(s.code,{children:"resolved"})," or any string). Note: changing ",(0,r.jsx)(s.code,{children:"status"})," under the same ",(0,r.jsx)(s.code,{children:"idempotencyKey"})," also yields ",(0,r.jsx)(s.strong,{children:"409"})]})]})]})]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"46-override-the-harness-launch-environment",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#46-override-the-harness-launch-environment",children:"#"}),"4.6 Override the harness launch environment"]}),`
`,(0,r.jsxs)(s.p,{children:["Send ",(0,r.jsx)(s.code,{children:"POST /api/trigger"})," with the Dashboard administrator token. Provide a string-to-string map in ",(0,r.jsx)(s.code,{children:"options.env"}),", for example ",(0,r.jsx)(s.code,{children:'{"PROVIDER_API_KEY": "…", "PROVIDER_REGION": "example"}'}),". Use ",(0,r.jsx)(s.code,{children:'source.type: "webhook"'}),", ",(0,r.jsx)(s.code,{children:'target.kind: "turn"'}),", and ",(0,r.jsx)(s.code,{children:"options.asyncReturnSessionId: true"})," for a virtual session with a locally launched harness. The environment follows the same worker launch path for Codex, Claude Code and other local harnesses. Remote and externally attached sessions use their own launch environment."]}),`
`,(0,r.jsxs)(s.p,{children:["Send ",(0,r.jsx)(s.code,{children:"target.sessionId"})," and the same ",(0,r.jsx)(s.code,{children:"options.env"})," on follow-up. Environment overrides apply when the process starts. Start a new session to change them. The durable session record stores only a validation digest. Use HTTPS to transfer the environment values."]}),`
`,(0,r.jsxs)(s.h2,{id:"5-where-the-task-lands-and-what-feishu-shows",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#5-where-the-task-lands-and-what-feishu-shows",children:"#"}),"5. Where the task lands, and what Feishu shows"]}),`
`,(0,r.jsxs)(s.h3,{id:"51-no-target--virtual-session-zero-feishu-noise",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#51-no-target--virtual-session-zero-feishu-noise",children:"#"}),"5.1 No target → virtual session (zero Feishu noise)"]}),`
`,(0,r.jsx)(s.p,{children:"With none of the three target fields, the daemon creates a synthetic session:"}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Mode"}),(0,r.jsx)(s.th,{children:"Session ID prefix"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Sync"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"http_wait_"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Async"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"http_async_"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'source.type: "headless"'})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"headless_"})})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["These sessions ",(0,r.jsx)(s.strong,{children:"post no topic seed, no streaming card, no messages at all, and skip the group-membership check"}),". ",(0,r.jsx)(s.code,{children:"target.chatId"})," in the response is this synthetic ID."]}),`
`,(0,r.jsxs)(s.h3,{id:"52-chatid--real-group-session",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#52-chatid--real-group-session",children:"#"}),"5.2 ",(0,r.jsx)(s.code,{children:"chatId"})," → real group session"]}),`
`,(0,r.jsxs)(s.p,{children:["A real group ID is ",(0,r.jsx)(s.strong,{children:"never"})," a virtual session, even in sync/async mode:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["The daemon first checks the bot is in the group; if not → ",(0,r.jsxs)(s.strong,{children:["403 ",(0,r.jsx)(s.code,{children:"bot_not_in_chat"})]}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Topic groups"})," (or regular groups in ",(0,r.jsx)(s.code,{children:"new-topic"})," mode) get a new thread: the seed message is posted first and the session anchors on it."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Regular groups"})," follow the group's reply mode: an existing shared session is continued, ",(0,r.jsx)(s.code,{children:"new-topic"})," opens a thread. A non-empty explicit ",(0,r.jsx)(s.code,{children:"topicMessage"})," opens a dedicated thread in every mode except ",(0,r.jsx)(s.code,{children:"shared"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"53-chatid--rootmessageid--append-to-an-existing-thread",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#53-chatid--rootmessageid--append-to-an-existing-thread",children:"#"}),"5.3 ",(0,r.jsx)(s.code,{children:"chatId"})," + ",(0,r.jsx)(s.code,{children:"rootMessageId"})," → append to an existing thread"]}),`
`,(0,r.jsx)(s.p,{children:"No seed is posted. Rejected when:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["No ",(0,r.jsx)(s.code,{children:"sessionId"})," and no ",(0,r.jsx)(s.code,{children:"chatId"})," → 400 ",(0,r.jsx)(s.code,{children:"target_required"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["The message isn't visible or its group can't be resolved → 400 ",(0,r.jsx)(s.code,{children:"target_required"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["The message ",(0,r.jsx)(s.strong,{children:"doesn't belong"})," to the group you passed → ",(0,r.jsx)(s.code,{children:"chat_not_allowed"})," (⚠️ currently ",(0,r.jsx)(s.strong,{children:"500"})," on this endpoint, see §11.3)."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"54-sessionid--add-a-turn-to-an-existing-session",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#54-sessionid--add-a-turn-to-an-existing-session",children:"#"}),"5.4 ",(0,r.jsx)(s.code,{children:"sessionId"})," → add a turn to an existing session"]}),`
`,(0,r.jsx)(s.p,{children:"The group is inherited from the session; no need to pass it."}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Session doesn't exist → ",(0,r.jsxs)(s.strong,{children:["404 ",(0,r.jsx)(s.code,{children:"session_not_found"})]}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["Session can't take input yet (still picking a directory, first start, building a worktree, or waiting in the backlog) → ",(0,r.jsx)(s.code,{children:"session_not_runnable"})," (currently HTTP 500). The input did ",(0,r.jsx)(s.strong,{children:"not"})," reach the CLI; retry later."]}),`
`,(0,r.jsxs)(s.li,{children:["With ",(0,r.jsx)(s.code,{children:"turnIdempotencyKey"})," while the session is still in its opening activation → ",(0,r.jsx)(s.code,{children:"trigger_failed"})," (message contains ",(0,r.jsx)(s.code,{children:"session activation in progress"}),"); retry later with the same key."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"55-what-the-group-actually-sees",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#55-what-the-group-actually-sees",children:"#"}),"5.5 What the group actually sees"]}),`















































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Target × mode"}),(0,r.jsx)(s.th,{style:{textAlign:"center"},children:"Topic seed"}),(0,r.jsx)(s.th,{style:{textAlign:"center"},children:"Streaming card"}),(0,r.jsx)(s.th,{style:{textAlign:"center"},children:"Answer posted to Feishu"}),(0,r.jsx)(s.th,{style:{textAlign:"center"},children:"Answer returned to program"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"virtual + sync/async"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✗"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✗"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✗"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✓"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"real group + fire-and-forget"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✓ (topic groups)"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✗"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"real group + sync/async"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✓ (topic groups)"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:(0,r.jsx)(s.strong,{children:"✗"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✓"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"existing thread + fire-and-forget"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✗"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✗"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"existing thread + sync/async"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✗"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✓"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:(0,r.jsx)(s.strong,{children:"✗"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✓"})]})]})]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["⚠️ ",(0,r.jsx)(s.strong,{children:"The two bold rows are the usual trap"}),": in a real group with sync/async, members see the bot working but ",(0,r.jsx)(s.strong,{children:"never get the final answer"})," — it went to the HTTP caller. To show the answer in the group: use fire-and-forget, have your program post ",(0,r.jsx)(s.code,{children:"output.content"})," back yourself, or use ",(0,r.jsx)(s.code,{children:"allowChatMessages"})," on an existing group session (§6.6)."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"56-want-a-new-group-created-every-time-use-a-webhook-connector",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#56-want-a-new-group-created-every-time-use-a-webhook-connector",children:"#"}),"5.6 Want a new group created every time? Use a Webhook connector"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"chatId"}),' here must be an existing group. "Create a new group per event" is a delivery mode unique to ',(0,r.jsx)(s.a,{href:"/en/webhook.html",children:"Webhook connectors"})," (it also adds authorized users to the group and supports dedup by event field)."]}),`
`,(0,r.jsxs)(s.h3,{id:"57-two-differences-from-chatting-in-feishu",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#57-two-differences-from-chatting-in-feishu",children:"#"}),"5.7 Two differences from chatting in Feishu"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"No worktree"}),': even if the bot has "auto-create worktree" on, virtual and sync/async sessions ',(0,r.jsx)(s.strong,{children:"always run in the base directory"}),", so programmatic calls don't leave a worktree behind each time. Only \"real group + fire-and-forget + the bot's own default directory\" gets an auto worktree."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Simpler working-directory choice"}),": oncall-bound directory → bot default directory (including ",(0,r.jsx)(s.code,{children:"defaultOncall.workingDir"}),") → bot ",(0,r.jsx)(s.code,{children:"workingDir"})," → ",(0,r.jsx)(s.code,{children:"~"}),". Directories aren't inherited from sibling sessions (",(0,r.jsx)(s.code,{children:"botToBotSameDir"})," doesn't apply here), and oncall isn't auto-bound. If you need a fixed directory, configure it on the bot or oncall."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Per-request directory"}),": with ",(0,r.jsx)(s.code,{children:"options.workingDir"}),", the new session runs in that directory instead of the order above, and no worktree is created. Like ",(0,r.jsx)(s.code,{children:"model"}),", it only applies to newly created sessions; a request that lands in an existing session keeps that session's directory. A missing path or a non-directory → 400 ",(0,r.jsx)(s.code,{children:"bad_request"}),"; assistant-mode chats don't support it (also 400). Requests carrying this field must use ",(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"/api/trigger/host"})})," (Dashboard selects it automatically); ordinary ",(0,r.jsx)(s.code,{children:"/api/trigger"})," returns ",(0,r.jsxs)(s.strong,{children:["403 ",(0,r.jsx)(s.code,{children:"working_dir_not_allowed"})]})," even with a host signature. If the target daemon has no host route, the request fails with 503 ",(0,r.jsx)(s.code,{children:"daemon_upgrade_required"})," instead of running in the wrong directory."]}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"6-execution-modes-in-detail",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#6-execution-modes-in-detail",children:"#"}),"6. Execution modes in detail"]}),`
`,(0,r.jsxs)(s.h3,{id:"61-sync-waitforfinaloutput",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#61-sync-waitforfinaloutput",children:"#"}),"6.1 Sync (",(0,r.jsx)(s.code,{children:"waitForFinalOutput"}),")"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://<host>:7891/api/trigger"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'content-type: application/json'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Cookie: botmux_dashboard_token=$TOKEN"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '{"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "source":{"type":"webhook"},'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "target":{"kind":"turn","botId":"cli_xxx"},'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "instruction":"Reply with exactly one line: SYNC_DEMO_OK",'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "envelope":{"format":"json","sourceName":"demo","trusted":false},'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "options":{"waitForFinalOutput":true,"timeoutMs":60000}'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"  }'"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["One request, one response; the result is right in ",(0,r.jsx)(s.code,{children:"output.content"}),":"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "ok"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "triggerId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "trg_dcbd124a-..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "action"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "completed"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "target"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"kind"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "turn"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "sessionId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "0bc442ef-..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "chatId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http_wait_..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "output"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"content"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "SYNC_DEMO_OK"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "message"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "queued new session turn and completed"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["Past ",(0,r.jsx)(s.code,{children:"timeoutMs"})," you get ",(0,r.jsx)(s.strong,{children:"HTTP 504"})," + ",(0,r.jsx)(s.code,{children:"wait_timeout"}),". The task ",(0,r.jsx)(s.strong,{children:"keeps running in the background"}),", but the timeout response has no ",(0,r.jsx)(s.code,{children:"sessionId"}),", so you can never look it up. If you need a fallback query, use async."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"62-async-asyncreturnsessionid",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#62-async-asyncreturnsessionid",children:"#"}),"6.2 Async (",(0,r.jsx)(s.code,{children:"asyncReturnSessionId"}),")"]}),`
`,(0,r.jsxs)(s.p,{children:["See §1 for the request. ",(0,r.jsx)(s.strong,{children:"Async is recommended for production"}),": you get a ",(0,r.jsx)(s.code,{children:"sessionId"})," right away, can poll and stop, and results survive daemon restarts (§9, §10)."]}),`
`,(0,r.jsxs)(s.h3,{id:"63-fire-and-forget-neither-flag",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#63-fire-and-forget-neither-flag",children:"#"}),"6.3 Fire-and-forget (neither flag)"]}),`
`,(0,r.jsxs)(s.p,{children:["Requires one of ",(0,r.jsx)(s.code,{children:"chatId"})," / ",(0,r.jsx)(s.code,{children:"sessionId"})," / ",(0,r.jsx)(s.code,{children:"rootMessageId"}),". Returns immediately (",(0,r.jsx)(s.code,{children:"action"})," is ",(0,r.jsx)(s.code,{children:"queued"})," or ",(0,r.jsx)(s.code,{children:"delivered"}),"); the answer goes out as a ",(0,r.jsx)(s.strong,{children:"normal Feishu reply"}),"."]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["⚠️ This mode ",(0,r.jsx)(s.strong,{children:"doesn't record a result"}),". ",(0,r.jsx)(s.code,{children:"trigger-result"})," only ever shows ",(0,r.jsx)(s.code,{children:"running"}),", then ",(0,r.jsx)(s.code,{children:"failed"})," once the session closes — ",(0,r.jsxs)(s.strong,{children:["you never get ",(0,r.jsx)(s.code,{children:"output.content"})]}),". Use async or sync if your program needs the result."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"64-dryrun-preview-the-prompt-dont-dispatch",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#64-dryrun-preview-the-prompt-dont-dispatch",children:"#"}),"6.4 ",(0,r.jsx)(s.code,{children:"dryRun"}),": preview the prompt, don't dispatch"]}),`
`,(0,r.jsxs)(s.p,{children:["With ",(0,r.jsx)(s.code,{children:"dryRun: true"})," no session is created and nothing is dispatched; you get back the prompt the model would receive:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "ok"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "triggerId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "trg_..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "action"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "dry_run"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "target"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"kind"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "turn"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "sessionId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" null"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "chatId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oc_xxx"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "message"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "would create or deliver a new session turn"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "promptPreview"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "<botmux_task trusted=\\"true\\">…"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"promptPreview"})," is truncated past 4000 chars, with ",(0,r.jsx)(s.code,{children:"...[truncated]"})," appended."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"message"})," tells you where it would land: ",(0,r.jsx)(s.code,{children:"would inject into existing session"})," for an existing session, otherwise ",(0,r.jsx)(s.code,{children:"would create or deliver a new session turn"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"65-steer-merge-a-follow-up-into-the-running-turn-codex-app-only",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#65-steer-merge-a-follow-up-into-the-running-turn-codex-app-only",children:"#"}),"6.5 ",(0,r.jsx)(s.code,{children:"steer"}),": merge a follow-up into the running turn (Codex App only)"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"steer: true"})," allows a new message to be ",(0,r.jsx)(s.strong,{children:"merged into the Codex App turn that's currently running"}),', instead of queueing behind it. Handy for "also handle X" or "stop doing that, do Y instead" mid-task.']}),`
`,(0,r.jsxs)(s.p,{children:["It's a ",(0,r.jsx)(s.strong,{children:"best-effort"})," permission, not a guarantee:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Send it on the first turn too"}),": Codex requires both the opening turn and later follow-ups to be explicitly authorized, so pass ",(0,r.jsx)(s.code,{children:"steer: true"})," on the very first request."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Falls back automatically"}),": if there's no running turn, the turn is closing, it's a review/compaction turn, or the worker is cold-starting, the message becomes an ordinary queued follow-up. The request never fails because of ",(0,r.jsx)(s.code,{children:"steer"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Other CLIs"}),": the flag does nothing; messages queue as usual."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["The response echoes ",(0,r.jsx)(s.code,{children:"steer: true"})," only when the request was actually dispatched (not on idempotent reuse). The echo only means the daemon carried the permission — ",(0,r.jsx)(s.strong,{children:"not that the merge succeeded"}),"."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"How results are attributed after a merge"}),": Codex produces ",(0,r.jsx)(s.strong,{children:"one merged answer"})," for the group. Every earlier request ends up with ",(0,r.jsx)(s.strong,{children:"the same merged text"}),":"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Async: earlier members poll to ",(0,r.jsx)(s.code,{children:"completed"})," with the merged ",(0,r.jsx)(s.code,{children:"output.content"}),", ",(0,r.jsxs)(s.strong,{children:["without ",(0,r.jsx)(s.code,{children:"usage"})]})," (usage is recorded only on the newest trigger). A daemon restart during the merge is handled correctly."]}),`
`,(0,r.jsx)(s.li,{children:"Sync: earlier members return together when the answer lands. Sync results live only in memory, though — if the daemon restarts mid-group, they just wait until their own timeout."}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"66-allowchatmessages-let-this-turn-post-to-the-group",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#66-allowchatmessages-let-this-turn-post-to-the-group",children:"#"}),"6.6 ",(0,r.jsx)(s.code,{children:"allowChatMessages"}),": let this turn post to the group"]}),`
`,(0,r.jsxs)(s.p,{children:["By default, sync/async tasks are told \"don't call ",(0,r.jsx)(s.code,{children:"botmux send"}),", don't post to Feishu\". If you want a turn to post to the group on its own (for example, to notify people), pass ",(0,r.jsx)(s.code,{children:"allowChatMessages: true"}),":"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Applies to this turn only; it doesn't carry over to later turns."}),`
`,(0,r.jsxs)(s.li,{children:["The final answer ",(0,r.jsx)(s.strong,{children:"still"})," goes back to the HTTP caller."]}),`
`,(0,r.jsxs)(s.li,{children:["Requirements: async mode + ",(0,r.jsx)(s.code,{children:"target.sessionId"})," pointing to an ",(0,r.jsx)(s.strong,{children:"existing real group session"})," (not a DM, not a virtual session); can't be combined with sync, ",(0,r.jsx)(s.code,{children:"steer"}),", or ",(0,r.jsx)(s.code,{children:'source.type: "headless"'}),". Otherwise → 400 ",(0,r.jsx)(s.code,{children:"bad_request"}),"."]}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"7-when-theres-nothing-to-say-botmux_nothing_to_send",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#7-when-theres-nothing-to-say-botmux_nothing_to_send",children:"#"}),"7. When there's nothing to say (",(0,r.jsx)(s.code,{children:"BOTMUX_NOTHING_TO_SEND"}),")"]}),`
`,(0,r.jsx)(s.p,{children:"In sync/async mode (first turn and follow-ups alike), the daemon tells the model:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Your reply is ",(0,r.jsx)(s.strong,{children:"returned verbatim to a program"}),", not shown in a chat."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Output only the final answer"})," — no preamble, no talk about these system notes."]}),`
`,(0,r.jsxs)(s.li,{children:["Don't call ",(0,r.jsx)(s.code,{children:"botmux send"})," or post to Feishu (unless ",(0,r.jsx)(s.code,{children:"allowChatMessages"})," is on)."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:["If there's nothing to answer, output only ",(0,r.jsx)(s.code,{children:"BOTMUX_NOTHING_TO_SEND"})]}),"; the program gets an empty result."]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"This token directly affects how the turn settles:"}),`

















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Mode"}),(0,r.jsx)(s.th,{children:"When the model outputs only this token"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"Async"})}),(0,r.jsxs)(s.td,{children:["Settles as ",(0,r.jsx)(s.code,{children:"completed"})," with an ",(0,r.jsx)(s.strong,{children:"empty"})," ",(0,r.jsx)(s.code,{children:"output.content"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"Sync"})}),(0,r.jsxs)(s.td,{children:["There's no settle path for it; it waits until ",(0,r.jsx)(s.code,{children:"timeoutMs"}),", then ",(0,r.jsxs)(s.strong,{children:["504 ",(0,r.jsx)(s.code,{children:"wait_timeout"})]})]})]})]})]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["⚠️ This is the only semantic difference between sync and async. If a task ",(0,r.jsx)(s.strong,{children:"may not need an answer"}),' (health checks, "report only if something\'s wrong"), use ',(0,r.jsx)(s.strong,{children:"async"}),' — otherwise every "nothing happened" costs a full timeout.']}),`
`]}),`
`,(0,r.jsx)(s.p,{children:'If the model writes an answer and also ends with the token, the answer is returned and the token stripped. Only "nothing but the token" counts as an empty result.'}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"8-preventing-duplicate-runs-idempotency-keys",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#8-preventing-duplicate-runs-idempotency-keys",children:"#"}),"8. Preventing duplicate runs (idempotency keys)"]}),`
`,(0,r.jsxs)(s.h3,{id:"81-idempotencykey-new-sessions",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#81-idempotencykey-new-sessions",children:"#"}),"8.1 ",(0,r.jsx)(s.code,{children:"idempotencyKey"}),": new sessions"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Problem"}),": after an async trigger, if the HTTP response is lost on the network (while the task is in fact running), your retry creates ",(0,r.jsx)(s.strong,{children:"a second session and runs the task again"}),"."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Fix"}),": generate a stable key and store it ",(0,r.jsx)(s.strong,{children:"before"})," sending the request; retry with the same key. The daemon returns ",(0,r.jsxs)(s.strong,{children:["the same session and ",(0,r.jsx)(s.code,{children:"triggerId"})," without dispatching again"]}),":"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://<host>:7891/api/trigger"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -H"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'content-type: application/json'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Cookie: botmux_dashboard_token=$TOKEN"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '{"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "source":{"type":"webhook"},'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "target":{"kind":"turn","botId":"cli_xxx"},'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "instruction":"...",'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "envelope":{"format":"json","sourceName":"demo","trusted":false},'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "options":{"asyncReturnSessionId":true, "idempotencyKey":"my-task-42"}'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"  }'"})})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Hit on an existing key: response has ",(0,r.jsx)(s.code,{children:"idempotent: true"}),"; first creation: ",(0,r.jsx)(s.code,{children:"idempotent: false"}),". Then poll with ",(0,r.jsx)(s.code,{children:"sessionId"})," as usual."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Only for brand-new async virtual sessions"}),": ",(0,r.jsx)(s.code,{children:"asyncReturnSessionId: true"}),", with no ",(0,r.jsx)(s.code,{children:"sessionId"})," / ",(0,r.jsx)(s.code,{children:"rootMessageId"})," / ",(0,r.jsx)(s.code,{children:"chatId"})," and no ",(0,r.jsx)(s.code,{children:"waitForFinalOutput"})," / ",(0,r.jsx)(s.code,{children:"dryRun"}),". Any other combination with this key → 400."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:["Same key, different content → 409 ",(0,r.jsx)(s.code,{children:"idempotency_conflict"})]}),". The comparison covers ",(0,r.jsx)(s.code,{children:"instruction"}),", ",(0,r.jsx)(s.code,{children:"envelope"}),", ",(0,r.jsx)(s.code,{children:"source"}),", ",(0,r.jsx)(s.code,{children:"presentation"})," and the entire ",(0,r.jsx)(s.code,{children:"options"})," (except the key itself), so changing ",(0,r.jsx)(s.code,{children:"model"}),", ",(0,r.jsx)(s.code,{children:"status"})," or ",(0,r.jsx)(s.code,{children:"timeoutMs"})," also gives 409. Always retry with ",(0,r.jsx)(s.strong,{children:"the same key and the same content"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"On a daemon crash it prefers not running over running twice"}),': if the daemon crashes between "started dispatching" and "confirmed the result", it won\'t blindly rerun after restart; the key settles as ',(0,r.jsx)(s.code,{children:"failed"})," (",(0,r.jsx)(s.code,{children:"no_output"}),", with ",(0,r.jsx)(s.code,{children:"error"})," saying the previous dispatch outcome is unknown). Treat it as failed."]}),`
`,(0,r.jsx)(s.li,{children:"The key → session mapping is kept permanently, so a late retry after completion still gets the same session."}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"82-turnidempotencykey-follow-up-turns-on-an-existing-session",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#82-turnidempotencykey-follow-up-turns-on-an-existing-session",children:"#"}),"8.2 ",(0,r.jsx)(s.code,{children:"turnIdempotencyKey"}),": follow-up turns on an existing session"]}),`
`,(0,r.jsxs)(s.p,{children:["Use this key when appending a turn to an existing session (with ",(0,r.jsx)(s.code,{children:"target.sessionId"}),"). A retry with the same key lands on ",(0,r.jsxs)(s.strong,{children:["the same turn (same ",(0,r.jsx)(s.code,{children:"triggerId"}),") instead of injecting twice"]}),", and the response has ",(0,r.jsx)(s.code,{children:"idempotent: true"}),"."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://<host>:7891/api/trigger"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -H"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'content-type: application/json'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Cookie: botmux_dashboard_token=$TOKEN"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '{"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "source":{"type":"webhook"},'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "target":{"kind":"turn","botId":"cli_xxx","sessionId":"<existing session>"},'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "instruction":"...",'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "envelope":{"format":"json","sourceName":"demo","trusted":false},'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "options":{"asyncReturnSessionId":true, "turnIdempotencyKey":"my-followup-7"}'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"  }'"})})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Requirements: ",(0,r.jsx)(s.code,{children:"target.sessionId"})," set, no ",(0,r.jsx)(s.code,{children:"waitForFinalOutput"})," / ",(0,r.jsx)(s.code,{children:"dryRun"}),". Works for both async and fire-and-forget: async results are polled as usual, fire-and-forget answers still go to Feishu."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Mutually exclusive"})," with ",(0,r.jsx)(s.code,{children:"idempotencyKey"}),"; both → 400. The two key spaces are separate — the same string never collides."]}),`
`,(0,r.jsx)(s.li,{children:"Same key, different content → 409; crash behavior and retention match §8.1."}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"9-polling-for-results",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#9-polling-for-results",children:"#"}),"9. Polling for results"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"GET /api/sessions/:sessionId/trigger-result"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"    optional ?triggerId=<trg_...>: a specific trigger; otherwise the session's latest"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsxs)(s.strong,{children:["Normal responses are all HTTP 200 + ",(0,r.jsx)(s.code,{children:"ok: true"}),"; read the task state from ",(0,r.jsx)(s.code,{children:"state"})," only"]}),", not from ",(0,r.jsx)(s.code,{children:"ok"})," or the HTTP status."]}),`



































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:(0,r.jsx)(s.code,{children:"state"})}),(0,r.jsx)(s.th,{children:"Meaning"}),(0,r.jsx)(s.th,{children:"What to do"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"running"})}),(0,r.jsx)(s.td,{children:"Still running"}),(0,r.jsx)(s.td,{children:"Check again in a few seconds"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"completed"})}),(0,r.jsx)(s.td,{children:"Result is ready"}),(0,r.jsxs)(s.td,{children:["Read ",(0,r.jsx)(s.code,{children:"output.content"})," (may be empty, see §7)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"interrupted"})}),(0,r.jsx)(s.td,{children:"You stopped this turn (§10.2); the session is still there"}),(0,r.jsx)(s.td,{children:"Treat as cancelled"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"failed"})}),(0,r.jsx)(s.td,{children:"Session ended without a result"}),(0,r.jsx)(s.td,{children:"Soft terminal, see 9.2"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"not_found"})}),(0,r.jsx)(s.td,{children:"No such session"}),(0,r.jsx)(s.td,{children:"See 9.3"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"completed"})," example:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "ok"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "state"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "completed"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "triggerId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "trg_87e7b415-..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "action"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "completed"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "output"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"content"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ASYNC_DEMO_OK"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "usage"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"inputTokens"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 60"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "outputTokens"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 30"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "cacheReadTokens"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 40"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "cacheCreateTokens"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "finishedAt"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2026-07-24T08:43:17.126Z"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "target"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"kind"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "turn"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "sessionId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2eed60c4-..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "chatId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http_async_..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "async"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"status"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "completed"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "sessionId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2eed60c4-..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "completedAt"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["About ",(0,r.jsx)(s.code,{children:"usage"})," (this turn's token usage):"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Codex App tasks only"}),", and only when it was captured; otherwise the whole field is omitted. ",(0,r.jsxs)(s.strong,{children:["No ",(0,r.jsx)(s.code,{children:"usage"}),' means "unknown", not 0.']})]}),`
`,(0,r.jsxs)(s.li,{children:["The four numbers don't overlap: ",(0,r.jsx)(s.code,{children:"inputTokens"})," (new input excluding cache), ",(0,r.jsx)(s.code,{children:"outputTokens"}),", ",(0,r.jsx)(s.code,{children:"cacheReadTokens"}),", ",(0,r.jsx)(s.code,{children:"cacheCreateTokens"}),", all for this turn only."]}),`
`,(0,r.jsxs)(s.li,{children:["After a daemon restart, ",(0,r.jsx)(s.code,{children:"usage"})," and ",(0,r.jsx)(s.code,{children:"output"})," are restored from disk together."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"91-which-triggers-can-reach-completed",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#91-which-triggers-can-reach-completed",children:"#"}),"9.1 Which triggers can reach ",(0,r.jsx)(s.code,{children:"completed"})]}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Trigger"}),(0,r.jsxs)(s.th,{style:{textAlign:"center"},children:["Can reach ",(0,r.jsx)(s.code,{children:"completed"})]})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Async (any target)"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✓"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Sync"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✗ (the result is in the trigger response)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Fire-and-forget"}),(0,r.jsxs)(s.td,{style:{textAlign:"center"},children:["✗ (stays ",(0,r.jsx)(s.code,{children:"running"}),", then ",(0,r.jsx)(s.code,{children:"failed"})," once the session closes)"]})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"92-dont-give-up-on-failed-too-quickly",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#92-dont-give-up-on-failed-too-quickly",children:"#"}),"9.2 Don't give up on ",(0,r.jsx)(s.code,{children:"failed"})," too quickly"]}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Situation"}),(0,r.jsx)(s.th,{children:"Returns"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Session ended without a result — ",(0,r.jsx)(s.strong,{children:"a real failure, or you closed the session yourself"})]}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'errorCode: "no_output"'})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Idempotency key hit a daemon crash; not rerun (at-most-once)"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"no_output"}),", ",(0,r.jsx)(s.code,{children:"error"})," says the previous dispatch outcome is unknown"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"The CLI explicitly reported this turn as failed"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:'errorCode: "trigger_failed"'}),", with the reason in ",(0,r.jsx)(s.code,{children:"terminalErrorCode"})]})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"Tips:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Decide whether ",(0,r.jsx)(s.em,{children:"you"})," cancelled it from your own records, not from ",(0,r.jsx)(s.code,{children:"failed"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["Treat ",(0,r.jsx)(s.code,{children:"no_output"})," as \"needs a second look\": confirm there's really no result and you didn't cancel it, then mark it as finally failed."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"93-not_found-comes-in-two-shapes",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#93-not_found-comes-in-two-shapes",children:"#"}),"9.3 ",(0,r.jsx)(s.code,{children:"not_found"})," comes in two shapes"]}),`
`,(0,r.jsx)(s.p,{children:'When querying through the Dashboard, treat both as "not found":'}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"HTTP 404"})," + ",(0,r.jsx)(s.code,{children:'{ "ok": false, "error": "unknown_session" }'}),": the Dashboard has never seen this ID (usually a wrong or stale ID)."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"HTTP 200"})," + ",(0,r.jsx)(s.code,{children:'{ "ok": true, "state": "not_found" }'}),": the request reached the daemon, but there's nothing on disk either."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"94-triggerid-doesnt-match",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#94-triggerid-doesnt-match",children:"#"}),"9.4 ",(0,r.jsx)(s.code,{children:"?triggerId="})," doesn't match"]}),`
`,(0,r.jsxs)(s.p,{children:["The session exists but never had the ",(0,r.jsx)(s.code,{children:"triggerId"})," you gave → HTTP 400 + ",(0,r.jsx)(s.code,{children:"ok: false"})," + ",(0,r.jsx)(s.code,{children:'errorCode: "bad_request"'}),", ",(0,r.jsxs)(s.strong,{children:["with no ",(0,r.jsx)(s.code,{children:"state"})," field"]}),'. That\'s a malformed request, not "not found".']}),`
`,(0,r.jsxs)(s.h3,{id:"95-webhook-connector-polling-has-a-different-shape",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#95-webhook-connector-polling-has-a-different-shape",children:"#"}),"9.5 Webhook connector polling has a different shape"]}),`
`,(0,r.jsxs)(s.p,{children:["The ",(0,r.jsx)(s.a,{href:"/en/webhook.html",children:"Webhook connector"}),"'s own polling endpoint rewrites ",(0,r.jsx)(s.code,{children:"failed"})," and ",(0,r.jsx)(s.code,{children:"not_found"})," into ",(0,r.jsx)(s.code,{children:"ok: false"})," + ",(0,r.jsx)(s.strong,{children:"HTTP 404"})," (keeping ",(0,r.jsx)(s.code,{children:"state"}),"). This page's ",(0,r.jsx)(s.code,{children:"/api/sessions/:id/trigger-result"})," doesn't. If you integrate with both, handle them separately."]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"10-do-results-survive-restarts-how-do-i-stop-a-task",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#10-do-results-survive-restarts-how-do-i-stop-a-task",children:"#"}),"10. Do results survive restarts? How do I stop a task?"]}),`
`,(0,r.jsxs)(s.h3,{id:"101-results-survive-restarts",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#101-results-survive-restarts",children:"#"}),"10.1 Results survive restarts"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsxs)(s.strong,{children:["After a daemon restart, a finished async task still reads as ",(0,r.jsx)(s.code,{children:"completed"})," (with ",(0,r.jsx)(s.code,{children:"output.content"}),"), never ",(0,r.jsx)(s.code,{children:"not_found"}),"."]})," The result is written to disk when it completes (",(0,r.jsx)(s.code,{children:"data/async-triggers/<sessionId>.json"}),")."]}),`
`,(0,r.jsxs)(s.p,{children:["So ",(0,r.jsx)(s.strong,{children:"don't conclude the task is lost"})," after one miss. Only start compensation once it's confirmed missing (",(0,r.jsx)(s.code,{children:"unknown_session"})," / ",(0,r.jsx)(s.code,{children:"not_found"}),") and your own timeout has also expired."]}),`
`,(0,r.jsxs)(s.h3,{id:"102-stop-just-this-turn-keep-the-session",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#102-stop-just-this-turn-keep-the-session",children:"#"}),"10.2 Stop just this turn (keep the session)"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://<host>:7891/api/sessions/:sessionId/turns/:triggerId/interrupt"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Cookie: botmux_dashboard_token=$TOKEN"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:'# → { "ok": true, "action": "interrupted", "sessionId": "...", "triggerId": "..." }'})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["Interrupts only the turn behind this one ",(0,r.jsx)(s.strong,{children:"async"})," trigger; the session stays and you can keep asking follow-ups. The daemon first confirms the CLI is running exactly this turn before sending the interrupt, so it never stops a different turn by mistake."]}),`





























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Response"}),(0,r.jsx)(s.th,{children:"Meaning"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["200 ",(0,r.jsx)(s.code,{children:'action: "interrupted"'})]}),(0,r.jsxs)(s.td,{children:["Stopped; ",(0,r.jsx)(s.code,{children:"trigger-result"})," now shows ",(0,r.jsx)(s.code,{children:'state: "interrupted"'}),". Repeated calls return ",(0,r.jsx)(s.code,{children:"idempotent: true"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["404 ",(0,r.jsx)(s.code,{children:"session_not_found"})]}),(0,r.jsx)(s.td,{children:"Session doesn't exist or is closed"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["404 ",(0,r.jsx)(s.code,{children:"bad_request"})]}),(0,r.jsxs)(s.td,{children:["No async trigger with this ",(0,r.jsx)(s.code,{children:"triggerId"})," in the session"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["409 ",(0,r.jsx)(s.code,{children:"trigger_failed"})]}),(0,r.jsx)(s.td,{children:"The turn already ended, isn't running in this daemon generation, or the session is being transferred"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["503 ",(0,r.jsx)(s.code,{children:"trigger_failed"})]}),(0,r.jsx)(s.td,{children:"The interrupt wasn't delivered or couldn't be saved; retry later or keep polling"})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"103-close-the-whole-session",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#103-close-the-whole-session",children:"#"}),"10.3 Close the whole session"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://<host>:7891/api/sessions/:sessionId/close"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Cookie: botmux_dashboard_token=$TOKEN"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:'# → { "ok": true, ... }'})})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"close"})," ",(0,r.jsx)(s.strong,{children:"shuts down the whole session"}),". That's fine for a one-shot virtual session (one turn only); for a ",(0,r.jsx)(s.strong,{children:"real group session"}),", other people may be using it, so be careful — use §10.2 if you only want to stop one turn."]}),`
`,(0,r.jsxs)(s.p,{children:["If there was no result before closing, polling afterwards returns ",(0,r.jsx)(s.code,{children:'state: "failed"'})," (",(0,r.jsx)(s.code,{children:"no_output"}),"). That's expected; handle it from your own cancellation records."]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"11-response-fields-and-status-codes",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#11-response-fields-and-status-codes",children:"#"}),"11. Response fields and status codes"]}),`
`,(0,r.jsxs)(s.h3,{id:"111-response-fields",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#111-response-fields",children:"#"}),"11.1 Response fields"]}),`













































































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"When present"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"ok"})}),(0,r.jsx)(s.td,{children:"Always"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"triggerId"})}),(0,r.jsxs)(s.td,{children:["Almost always (",(0,r.jsx)(s.code,{children:"trg_<uuid>"}),")"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"action"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"queued"})," / ",(0,r.jsx)(s.code,{children:"delivered"})," / ",(0,r.jsx)(s.code,{children:"completed"})," / ",(0,r.jsx)(s.code,{children:"dry_run"}),", see 11.2; the stop endpoint (§10.2) returns ",(0,r.jsx)(s.code,{children:"interrupted"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"state"})}),(0,r.jsx)(s.td,{children:"Polling responses; on trigger responses only when an idempotency key hits an already finished task"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"target"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"{ kind, sessionId?, chatId? }"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"output.content"})}),(0,r.jsxs)(s.td,{children:["Sync completion, or polling reaches ",(0,r.jsx)(s.code,{children:"completed"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"usage"})}),(0,r.jsx)(s.td,{children:"See §9"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"async"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"{ status: 'pending' | 'completed', sessionId, completedAt? }"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"finishedAt"})}),(0,r.jsx)(s.td,{children:"End time (ISO 8601)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"message"})}),(0,r.jsx)(s.td,{children:"Human-readable explanation"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"errorCode"})," / ",(0,r.jsx)(s.code,{children:"error"})]}),(0,r.jsx)(s.td,{children:"On errors, see 11.3"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"terminalErrorCode"})}),(0,r.jsx)(s.td,{children:"The specific reason when the CLI explicitly reported failure"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"promptPreview"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"dryRun"})," only"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"idempotent"})}),(0,r.jsxs)(s.td,{children:["With an idempotency key: ",(0,r.jsx)(s.code,{children:"true"})," = reused an existing session/turn"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"idempotencyKey"})," / ",(0,r.jsx)(s.code,{children:"turnIdempotencyKey"})]}),(0,r.jsx)(s.td,{children:"Echo of your key"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"steer"})}),(0,r.jsx)(s.td,{children:"See §6.5"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"readOnlyUrl"})," / ",(0,r.jsx)(s.code,{children:"viewToken"})]}),(0,r.jsxs)(s.td,{children:["Only in core-only deployments (",(0,r.jsx)(s.code,{children:"BOTMUX_CORE_ONLY=1"}),") while the CLI terminal is alive: a read-only terminal link on polling responses, see ",(0,r.jsx)(s.a,{href:"/en/api-core-only.html",children:"Core-only embedding"})]})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"112-action-vs-message",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#112-action-vs-message",children:"#"}),"11.2 ",(0,r.jsx)(s.code,{children:"action"})," vs ",(0,r.jsx)(s.code,{children:"message"})]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"action"})," only describes ",(0,r.jsx)(s.strong,{children:"dispatch"}),' ("accepted"), not whether the task succeeded. There are only two ways to get the result: sync ',(0,r.jsx)(s.code,{children:"output.content"}),", or async polling to ",(0,r.jsx)(s.code,{children:"completed"}),"."]}),`




























































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:(0,r.jsx)(s.code,{children:"action"})}),(0,r.jsx)(s.th,{children:(0,r.jsx)(s.code,{children:"message"})}),(0,r.jsx)(s.th,{children:"When"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"delivered"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"delivered to existing session"})}),(0,r.jsx)(s.td,{children:"Fire-and-forget; the existing session's CLI is running"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"queued"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"durably queued behind the existing activation"})}),(0,r.jsx)(s.td,{children:"Same, but the session is still opening; this turn queues first"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"queued"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"queued existing session turn"})}),(0,r.jsx)(s.td,{children:"Fire-and-forget; the existing session's CLI must be restarted"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"queued"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"delivered to existing session; poll by sessionId or triggerId for final output"})}),(0,r.jsx)(s.td,{children:"Async + existing session"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"queued"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"queued new session turn"})}),(0,r.jsx)(s.td,{children:"Fire-and-forget, new session"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"queued"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"queued new session turn (building worktree)"})}),(0,r.jsx)(s.td,{children:"Same, worktree being built"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"queued"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"queued new session turn; poll by sessionId or triggerId for final output"})}),(0,r.jsx)(s.td,{children:"Async + new session"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"completed"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"delivered to existing session and completed"})}),(0,r.jsx)(s.td,{children:"Sync + existing session"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"completed"})}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"queued new session turn and completed"})}),(0,r.jsx)(s.td,{children:"Sync + new session"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"dry_run"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"would inject into existing session"})," / ",(0,r.jsx)(s.code,{children:"would create or deliver a new session turn"})]}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"dryRun"})})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"113-http-status-codes",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#113-http-status-codes",children:"#"}),"11.3 HTTP status codes"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"Dashboard layer"})}),`








































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{style:{textAlign:"center"},children:"Status"}),(0,r.jsx)(s.th,{children:(0,r.jsx)(s.code,{children:"errorCode"})}),(0,r.jsx)(s.th,{children:"Cause"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"400"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"bad_json"})}),(0,r.jsx)(s.td,{children:"Malformed JSON, or the body exceeds 512 KiB"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"400"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"target_required"})}),(0,r.jsxs)(s.td,{children:["Missing ",(0,r.jsx)(s.code,{children:"target.botId"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"400"}),(0,r.jsx)(s.td,{children:"others"}),(0,r.jsx)(s.td,{children:"Field validation failed (see §4)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"403"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"control_origin_forbidden"})}),(0,r.jsx)(s.td,{children:"Cross-site write request from a browser rejected (see note below)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"502"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"daemon_offline"})}),(0,r.jsx)(s.td,{children:"Forwarding to the daemon failed"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"503"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"daemon_offline"})}),(0,r.jsx)(s.td,{children:"Target daemon isn't online"})]})]})]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsxs)(s.strong,{children:["About 403 ",(0,r.jsx)(s.code,{children:"control_origin_forbidden"})]}),": only non-read requests initiated by a browser that carry ",(0,r.jsx)(s.code,{children:"Origin"})," or ",(0,r.jsx)(s.code,{children:"Sec-Fetch-Site"})," and are judged cross-site (including a different port on the same host, sibling subdomains, and ",(0,r.jsx)(s.code,{children:"Origin: null"}),") get it; it is a by-design rejection and retrying won't help. This gate applies both to this endpoint and to the session write endpoints under ",(0,r.jsx)(s.code,{children:"/api/sessions/"}),". Non-browser callers such as curl, scripts, and CI that send neither of these source headers are unaffected and can call the API as before."]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"Daemon layer"})}),`


























































































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{style:{textAlign:"center"},children:"Status"}),(0,r.jsx)(s.th,{children:(0,r.jsx)(s.code,{children:"errorCode"})}),(0,r.jsx)(s.th,{children:"Cause"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"200"}),(0,r.jsx)(s.td,{children:"—"}),(0,r.jsxs)(s.td,{children:["Success (",(0,r.jsx)(s.code,{children:"queued"})," / ",(0,r.jsx)(s.code,{children:"delivered"})," / ",(0,r.jsx)(s.code,{children:"completed"})," / ",(0,r.jsx)(s.code,{children:"dry_run"}),")"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"200"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"no_output"})," etc."]}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"ok: false"})," but ",(0,r.jsx)(s.code,{children:'state: "failed"'}),": an idempotency key hit an already failed task. The HTTP call itself succeeded; read ",(0,r.jsx)(s.code,{children:"state"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"400"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"bad_json"})," / ",(0,r.jsx)(s.code,{children:"bad_request"})," / ",(0,r.jsx)(s.code,{children:"target_required"})]}),(0,r.jsx)(s.td,{children:"Malformed request or invalid combination"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"400"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"bot_not_found"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"botId"})," doesn't match this daemon"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"403"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"bot_not_in_chat"})}),(0,r.jsx)(s.td,{children:"Bot isn't in the target group"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"403"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"working_dir_not_allowed"})}),(0,r.jsxs)(s.td,{children:["Ordinary ",(0,r.jsx)(s.code,{children:"/api/trigger"})," carried ",(0,r.jsx)(s.code,{children:"options.workingDir"})," (including core-only and an old Dashboard proxy); use ",(0,r.jsx)(s.code,{children:"/api/trigger/host"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"403"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"actor_not_allowed"})}),(0,r.jsxs)(s.td,{children:["A non-administrator token carried ",(0,r.jsx)(s.code,{children:"actor"})," or ",(0,r.jsx)(s.code,{children:"runAs"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"403"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"run_as_unresolved"})}),(0,r.jsxs)(s.td,{children:["The ",(0,r.jsx)(s.code,{children:"runAs"})," person could not be resolved (see §4)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"403"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"run_as_not_allowed"})}),(0,r.jsxs)(s.td,{children:["The ",(0,r.jsx)(s.code,{children:"runAs"})," person may not operate the bot in the target chat, or ordinary ",(0,r.jsx)(s.code,{children:"/api/trigger"})," carried ",(0,r.jsx)(s.code,{children:"runAs"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"404"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"session_not_found"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"target.sessionId"})," doesn't exist"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"409"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"idempotency_conflict"})}),(0,r.jsx)(s.td,{children:"Same key, different content"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"410"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"legacy_workflow_retired"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:'target.kind: "workflow"'})," (retired)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"503"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"daemon_upgrade_required"})}),(0,r.jsxs)(s.td,{children:["The target daemon has no ",(0,r.jsx)(s.code,{children:"/api/trigger/host"}),"; upgrade it before retrying with ",(0,r.jsx)(s.code,{children:"runAs"})," / ",(0,r.jsx)(s.code,{children:"workingDir"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"503"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"bot_not_found"})," / ",(0,r.jsx)(s.code,{children:"trigger_failed"})]}),(0,r.jsx)(s.td,{children:"Daemon isn't ready yet"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"504"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"wait_timeout"})}),(0,r.jsx)(s.td,{children:"Sync wait timed out"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"500"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"trigger_failed"})," / ",(0,r.jsx)(s.code,{children:"session_not_runnable"})," / ",(0,r.jsx)(s.code,{children:"chat_not_allowed"})," etc."]}),(0,r.jsx)(s.td,{children:"Other failures"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["⚠️ ",(0,r.jsxs)(s.strong,{children:["On a 500, read ",(0,r.jsx)(s.code,{children:"errorCode"})," before retrying"]}),":"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"chat_not_allowed"})," (",(0,r.jsx)(s.code,{children:"rootMessageId"})," doesn't belong to the group you passed) is a ",(0,r.jsx)(s.strong,{children:"request error; retrying won't help"}),". Webhook connectors return 403 for the same code; this endpoint currently returns 500."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"session_not_runnable"})," means the input wasn't delivered, so retrying later is safe."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"114-error-codes",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#114-error-codes",children:"#"}),"11.4 Error codes"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"You may see these on this endpoint"}),": ",(0,r.jsx)(s.code,{children:"bad_json"}),", ",(0,r.jsx)(s.code,{children:"bad_request"}),", ",(0,r.jsx)(s.code,{children:"bot_not_found"}),", ",(0,r.jsx)(s.code,{children:"bot_not_in_chat"}),", ",(0,r.jsx)(s.code,{children:"chat_not_allowed"}),", ",(0,r.jsx)(s.code,{children:"daemon_offline"}),", ",(0,r.jsx)(s.code,{children:"idempotency_conflict"}),", ",(0,r.jsx)(s.code,{children:"legacy_workflow_retired"}),", ",(0,r.jsx)(s.code,{children:"no_output"}),", ",(0,r.jsx)(s.code,{children:"session_not_found"}),", ",(0,r.jsx)(s.code,{children:"session_not_runnable"}),", ",(0,r.jsx)(s.code,{children:"target_required"}),", ",(0,r.jsx)(s.code,{children:"trigger_failed"}),", ",(0,r.jsx)(s.code,{children:"wait_timeout"})]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsxs)(s.strong,{children:["Only on ",(0,r.jsx)(s.a,{href:"/en/webhook.html",children:"Webhook connectors"})]})}),`



































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Code"}),(0,r.jsx)(s.th,{style:{textAlign:"center"},children:"Status"}),(0,r.jsx)(s.th,{children:"Meaning"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"invalid_signature"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"401"}),(0,r.jsx)(s.td,{children:"Token or signature check failed"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"replay"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"401"}),(0,r.jsx)(s.td,{children:"Signature timestamp outside the allowed window"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"rate_limited"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"429"}),(0,r.jsx)(s.td,{children:"Rate limit exceeded"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"group_create_failed"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"501 / 502"}),(0,r.jsx)(s.td,{children:'Group creation failed in "new group per event" mode'})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"lifecycle_extract_failed"})}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"400"}),(0,r.jsx)(s.td,{children:"A dedup field is configured but missing from the event"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"dry_run"})," and ",(0,r.jsx)(s.code,{children:"workflow_trigger_not_implemented"})," are also in the error-code list but are never returned."]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"12-limits-and-caveats",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#12-limits-and-caveats",children:"#"}),"12. Limits and caveats"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Request body max 512 KiB"})," (checked at the Dashboard)."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"The Dashboard → daemon hop has no timeout"}),". A sync call with ",(0,r.jsx)(s.code,{children:"timeoutMs: 300000"})," really holds for 5 minutes. ",(0,r.jsx)(s.strong,{children:"Set your own timeout on your HTTP client."})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"API-only bots"})," (",(0,r.jsx)(s.code,{children:"apiOnly"}),", no Feishu transport) have four rules; breaking any is 400 ",(0,r.jsx)(s.code,{children:"bad_request"}),`:
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"Sync or async is required;"}),`
`,(0,r.jsxs)(s.li,{children:["No ",(0,r.jsx)(s.code,{children:"rootMessageId"}),";"]}),`
`,(0,r.jsxs)(s.li,{children:["No real ",(0,r.jsx)(s.code,{children:"chatId"}),";"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"sessionId"})," may only point to its own virtual session."]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Async result files aren't cleaned up automatically yet"}),": files under ",(0,r.jsx)(s.code,{children:"data/async-triggers/"})," only accumulate, so results stay queryable after a session closes."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:[(0,r.jsx)(s.code,{children:"output.content"})," may occasionally start with a preamble line"]}),`. botmux tells the model to output only the answer and most results are clean, but it's not a hard guarantee. When showing it to users:
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["✅ Strip only known fixed prefixes (e.g. ",(0,r.jsx)(s.code,{children:"here's my answer:"}),") and keep everything after."]}),`
`,(0,r.jsx)(s.li,{children:'❌ Don\'t "keep only the last paragraph": answers can legitimately be multi-paragraph or include code blocks.'}),`
`,(0,r.jsxs)(s.li,{children:["Store the raw ",(0,r.jsx)(s.code,{children:"content"})," for archives and audits."]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"13-client-example",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#13-client-example",children:"#"}),"13. Client example"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"ts",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// Minimal skeleton: async trigger + poll until done"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"async"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" function"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" runAndAwait"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"(instruction"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" string"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" botId"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" string"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" Promise"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"<"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"Result"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"> {"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"  // 1) Trigger async, get sessionId"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" trg"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" await"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" post"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'/api/trigger'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    source"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'webhook'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { kind"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'turn'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" botId }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    instruction"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    envelope"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { format"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'json'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" sourceName"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'my-system'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" trusted"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    options"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { asyncReturnSessionId"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  });"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  const"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" sessionId"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" trg"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"."}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".sessionId;"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"  // 2) Poll, looking only at state"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  for"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" (;;) {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    const"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" r"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" await"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" getTriggerResult"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"(sessionId);"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    switch"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"r"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".state) {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      case"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'running'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      case"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'unknown'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:":     "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"await"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" sleep"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"3000"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"); "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"continue"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:";       "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// unknown: network/5xx, task may still be running"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      case"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'completed'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:":   "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { ok"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" content"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" r"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"."}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"output"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"?.content "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"??"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" ''"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }; "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// empty string is a valid result"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      case"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'interrupted'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { ok"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" cancelled"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" };"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      case"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'failed'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:":      "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { ok"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" needsReconcile"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }; "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// soft terminal; double-check"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      case"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'not_found'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:":   "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { ok"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" notFound"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" };"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      case"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'error'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:":       "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { ok"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" fatal"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" why"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" r"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".why }; "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// request/auth error; retrying won't help"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:'// Key point: separate "can\'t tell yet, retry" from "definitely over"'})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"async"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" function"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" getTriggerResult"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"(sessionId"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" string"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  let"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" res"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" Response"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  try"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    res "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" await"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" fetch"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`/api/sessions/"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"sessionId"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"/trigger-result`"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { headers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" cookie"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"() });"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  } "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"catch"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" (e) {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    return"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { state"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'unknown'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" why"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" `network: "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"String"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"(e)"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }; "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// network error → retry"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"res"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".status "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"==="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 401"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ||"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" res"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".status "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"==="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 403"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { state"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'error'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" why"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" `auth "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"res"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".status"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" };"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"res"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".status "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"==="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 404"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    const"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" b"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" ="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" await"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" res"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".json"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"()"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".catch"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"(() "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"=>"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ({}));"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    if"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"b"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"?.error "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"==="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'unknown_session'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { state"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'not_found'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" };"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    if"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"b"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"?.state) "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" b; "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// Webhook connector polling rewrites failed/not_found to 404 (§9.5)"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"    // Any other 404 (e.g. HTML from a gateway) does NOT mean not found — retry it,"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"    // otherwise a gateway hiccup looks like a lost task and you dispatch it twice."})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    return"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { state"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'unknown'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" why"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'opaque 404'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" };"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"res"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".status "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"==="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 400"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { state"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'error'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" why"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'bad_request'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }; "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// e.g. triggerId mismatch (§9.4)"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  if"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"res"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".status "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 500"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { state"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'unknown'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" why"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" `upstream "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"${"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"res"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".status"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"}"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" };"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  let"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" body"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" any"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:";"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  try"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { body "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" await"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" res"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:".json"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"(); } "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"catch"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"return"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { state"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'unknown'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" why"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'non-json 2xx'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }; }"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  return"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" body"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"?.state "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"?"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" body "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { state"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'unknown'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" why"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'no state field'"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" };"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"Key points:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Clamp ",(0,r.jsx)(s.code,{children:"timeoutMs"})," to ",(0,r.jsx)(s.code,{children:"1000"}),"–",(0,r.jsx)(s.code,{children:"300000"}),", and ",(0,r.jsx)(s.strong,{children:"set your own HTTP client timeout"})," (§12)."]}),`
`,(0,r.jsxs)(s.li,{children:["On a sync 504 the task may still be running, but you have no ",(0,r.jsx)(s.code,{children:"sessionId"})," to look it up. Use async if that matters."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"output.content"})," on ",(0,r.jsx)(s.code,{children:"completed"})," may be an empty string (§7) — that's a normal result."]}),`
`,(0,r.jsxs)(s.li,{children:["Keep ",(0,r.jsx)(s.strong,{children:"retryable"})," (network errors, 5xx, non-JSON) and ",(0,r.jsx)(s.strong,{children:"definitely over"})," (",(0,r.jsx)(s.code,{children:"not_found"}),", 400, 401/403) strictly apart, or you may dispatch twice."]}),`
`,(0,r.jsxs)(s.li,{children:["On a 500 from this endpoint, read ",(0,r.jsx)(s.code,{children:"errorCode"})," first (§11.3)."]}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h2,{id:"appendix-endpoint-cheat-sheet",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#appendix-endpoint-cheat-sheet",children:"#"}),"Appendix: endpoint cheat sheet"]}),`



































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Endpoint"}),(0,r.jsx)(s.th,{children:"Method"}),(0,r.jsx)(s.th,{children:"Purpose"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/api/trigger"})}),(0,r.jsx)(s.td,{children:"POST"}),(0,r.jsx)(s.td,{children:"Trigger a task"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/api/sessions/:id/trigger-result"})}),(0,r.jsx)(s.td,{children:"GET"}),(0,r.jsxs)(s.td,{children:["Poll async results (optional ",(0,r.jsx)(s.code,{children:"?triggerId="}),")"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/api/sessions/:id/turns/:triggerId/interrupt"})}),(0,r.jsx)(s.td,{children:"POST"}),(0,r.jsx)(s.td,{children:"Stop one async trigger; keep the session"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/api/sessions/:id"})}),(0,r.jsx)(s.td,{children:"GET"}),(0,r.jsx)(s.td,{children:"Session info (status, title, …)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/api/sessions/:id/close"})}),(0,r.jsx)(s.td,{children:"POST"}),(0,r.jsx)(s.td,{children:"Close the whole session"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["Related pages: ",(0,r.jsx)(s.a,{href:"/en/webhook.html",children:"Webhook connectors"})," (auto-created groups, signatures, dedup), ",(0,r.jsx)(s.a,{href:"/en/api-core-only.html",children:"Core-only embedding"})," (API-only deployment without Feishu)."]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["en%2Fapi-task-trigger.md"]={toc:[{id:"1-quick-start",text:"1. Quick start",depth:2},{id:"2-two-decisions-how-you-get-the-result-and-where-it-lands",text:"2. Two decisions: how you get the result, and where it lands",depth:2},{id:"3-authentication",text:"3. Authentication",depth:2},{id:"4-request-body",text:"4. Request body",depth:2},{id:"41-source",text:"4.1 `source`",depth:3},{id:"42-target",text:"4.2 `target`",depth:3},{id:"43-envelope-external-event-data-untrusted-by-default",text:"4.3 `envelope` (external event data, untrusted by default)",depth:3},{id:"44-presentation-optional-how-it-shows-up-in-feishu",text:"4.4 `presentation` (optional; how it shows up in Feishu)",depth:3},{id:"45-options",text:"4.5 `options`",depth:3},{id:"46-override-the-harness-launch-environment",text:"4.6 Override the harness launch environment",depth:3},{id:"5-where-the-task-lands-and-what-feishu-shows",text:"5. Where the task lands, and what Feishu shows",depth:2},{id:"51-no-target--virtual-session-zero-feishu-noise",text:"5.1 No target → virtual session (zero Feishu noise)",depth:3},{id:"52-chatid--real-group-session",text:"5.2 `chatId` → real group session",depth:3},{id:"53-chatid--rootmessageid--append-to-an-existing-thread",text:"5.3 `chatId` + `rootMessageId` → append to an existing thread",depth:3},{id:"54-sessionid--add-a-turn-to-an-existing-session",text:"5.4 `sessionId` → add a turn to an existing session",depth:3},{id:"55-what-the-group-actually-sees",text:"5.5 What the group actually sees",depth:3},{id:"56-want-a-new-group-created-every-time-use-a-webhook-connector",text:"5.6 Want a new group created every time? Use a Webhook connector",depth:3},{id:"57-two-differences-from-chatting-in-feishu",text:"5.7 Two differences from chatting in Feishu",depth:3},{id:"6-execution-modes-in-detail",text:"6. Execution modes in detail",depth:2},{id:"61-sync-waitforfinaloutput",text:"6.1 Sync (`waitForFinalOutput`)",depth:3},{id:"62-async-asyncreturnsessionid",text:"6.2 Async (`asyncReturnSessionId`)",depth:3},{id:"63-fire-and-forget-neither-flag",text:"6.3 Fire-and-forget (neither flag)",depth:3},{id:"64-dryrun-preview-the-prompt-dont-dispatch",text:"6.4 `dryRun`: preview the prompt, don't dispatch",depth:3},{id:"65-steer-merge-a-follow-up-into-the-running-turn-codex-app-only",text:"6.5 `steer`: merge a follow-up into the running turn (Codex App only)",depth:3},{id:"66-allowchatmessages-let-this-turn-post-to-the-group",text:"6.6 `allowChatMessages`: let this turn post to the group",depth:3},{id:"7-when-theres-nothing-to-say-botmux_nothing_to_send",text:"7. When there's nothing to say (`BOTMUX_NOTHING_TO_SEND`)",depth:2},{id:"8-preventing-duplicate-runs-idempotency-keys",text:"8. Preventing duplicate runs (idempotency keys)",depth:2},{id:"81-idempotencykey-new-sessions",text:"8.1 `idempotencyKey`: new sessions",depth:3},{id:"82-turnidempotencykey-follow-up-turns-on-an-existing-session",text:"8.2 `turnIdempotencyKey`: follow-up turns on an existing session",depth:3},{id:"9-polling-for-results",text:"9. Polling for results",depth:2},{id:"91-which-triggers-can-reach-completed",text:"9.1 Which triggers can reach `completed`",depth:3},{id:"92-dont-give-up-on-failed-too-quickly",text:"9.2 Don't give up on `failed` too quickly",depth:3},{id:"93-not_found-comes-in-two-shapes",text:"9.3 `not_found` comes in two shapes",depth:3},{id:"94-triggerid-doesnt-match",text:"9.4 `?triggerId=` doesn't match",depth:3},{id:"95-webhook-connector-polling-has-a-different-shape",text:"9.5 Webhook connector polling has a different shape",depth:3},{id:"10-do-results-survive-restarts-how-do-i-stop-a-task",text:"10. Do results survive restarts? How do I stop a task?",depth:2},{id:"101-results-survive-restarts",text:"10.1 Results survive restarts",depth:3},{id:"102-stop-just-this-turn-keep-the-session",text:"10.2 Stop just this turn (keep the session)",depth:3},{id:"103-close-the-whole-session",text:"10.3 Close the whole session",depth:3},{id:"11-response-fields-and-status-codes",text:"11. Response fields and status codes",depth:2},{id:"111-response-fields",text:"11.1 Response fields",depth:3},{id:"112-action-vs-message",text:"11.2 `action` vs `message`",depth:3},{id:"113-http-status-codes",text:"11.3 HTTP status codes",depth:3},{id:"114-error-codes",text:"11.4 Error codes",depth:3},{id:"12-limits-and-caveats",text:"12. Limits and caveats",depth:2},{id:"13-client-example",text:"13. Client example",depth:2},{id:"appendix-endpoint-cheat-sheet",text:"Appendix: endpoint cheat sheet",depth:2}],title:"Trigger botmux Tasks via API",headingTitle:"Trigger botmux Tasks via API",frontmatter:{}},n.d(s,{},{default:o})}}]);