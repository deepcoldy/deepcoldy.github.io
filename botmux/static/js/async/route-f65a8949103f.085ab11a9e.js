"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["d"],{MIv(e,s,n){n.N(s);var r=n.r("A"),i=n.r("R");function t(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"turn-results-turnresult",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#turn-results-turnresult",children:"#"}),"Turn Results (TurnResult)"]}),`
`,(0,r.jsxs)(s.p,{children:["After a bot answers a question in Feishu, a program on the same machine can call one endpoint to get a ",(0,r.jsx)(s.strong,{children:"structured result"})," for that turn: did it finish, what was the final answer, and was it actually delivered to the chat."]}),`
`,(0,r.jsxs)(s.p,{children:["The endpoint is ",(0,r.jsx)(s.strong,{children:"read-only"}),". It does not rerun the model, send messages, or perform any business action for you."]}),`
`,(0,r.jsx)(s.p,{children:"Typical uses:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:'A host program on the same machine wants to know "what did the bot answer to that message, and did it arrive?"'}),`
`,(0,r.jsx)(s.li,{children:"You want to feed the bot's final answer into your own pipeline (archiving, post-processing) without parsing chat messages."}),`
`]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["To ",(0,r.jsx)(s.strong,{children:"start"})," a task from outside and get its result, use the trigger APIs in ",(0,r.jsx)(s.a,{href:"/en/webhook.html",children:"Webhook"})," or ",(0,r.jsx)(s.a,{href:"/en/api-core-only.html",children:"Core-only API"}),". This page only covers reading results from ordinary Feishu conversations."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"three-separate-facts",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#three-separate-facts",children:"#"}),"Three separate facts"]}),`
`,(0,r.jsx)(s.p,{children:"A turn has three independent facts, recorded separately:"}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Question it answers"}),(0,r.jsx)(s.th,{children:"Values"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"execution.status"})}),(0,r.jsx)(s.td,{children:"Did the CLI finish this turn?"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"completed"})," / ",(0,r.jsx)(s.code,{children:"failed"})," / ",(0,r.jsx)(s.code,{children:"cancelled"})," / ",(0,r.jsx)(s.code,{children:"ambiguous"})," (cannot tell)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"output.status"})}),(0,r.jsx)(s.td,{children:"Is there a final answer?"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"available"})," (has content) / ",(0,r.jsx)(s.code,{children:"empty"})," (explicitly no output) / ",(0,r.jsx)(s.code,{children:"unavailable"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"deliveries[].status"})}),(0,r.jsx)(s.td,{children:"Did the answer reach Feishu?"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"delivered"})," / ",(0,r.jsx)(s.code,{children:"partial"})," / ",(0,r.jsx)(s.code,{children:"failed"})," / ",(0,r.jsx)(s.code,{children:"unknown"})," / ",(0,r.jsx)(s.code,{children:"suppressed"})," (intentionally not sent)"]})]})]})]}),`
`,(0,r.jsx)(s.p,{children:'So "the model finished" does not mean "the message was delivered", and "HTTP 200" does not mean "the task succeeded". Check each field on its own.'}),`
`,(0,r.jsxs)(s.h2,{id:"step-1-enable-it-for-the-bot",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#step-1-enable-it-for-the-bot",children:"#"}),"Step 1: enable it for the bot"]}),`
`,(0,r.jsxs)(s.p,{children:["Add this to the target bot's entry in ",(0,r.jsx)(s.code,{children:"bots.json"}),":"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "turnResults"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Off by default; only an explicit ",(0,r.jsx)(s.code,{children:"true"})," enables it."]}),`
`,(0,r.jsx)(s.li,{children:"Applies to new turns only; turns from before enabling cannot be read."}),`
`,(0,r.jsx)(s.li,{children:"Turning it off clears that bot's cached results."}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"apiOnly"})," (",(0,r.jsx)(s.a,{href:"/en/api-core-only.html",children:"Core-only"}),") bots and bots with read isolation (",(0,r.jsx)(s.code,{children:"readIsolation"}),") are not supported; lookups return ",(0,r.jsx)(s.code,{children:"unsupported_mode"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"step-2-identify-the-turn",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#step-2-identify-the-turn",children:"#"}),"Step 2: identify the turn"]}),`
`,(0,r.jsx)(s.p,{children:"You need these IDs:"}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Parameter"}),(0,r.jsx)(s.th,{children:"What it is"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"sessionId"})}),(0,r.jsx)(s.td,{children:"The botmux session ID (the session behind the topic)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"turnId"})}),(0,r.jsxs)(s.td,{children:["The turn ID: a Feishu message ID starting with ",(0,r.jsx)(s.code,{children:"om_"}),", usually the message that triggered the turn (for a newly started topic it can be the topic's anchor message)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"dispatchAttempt"})," (optional)"]}),(0,r.jsx)(s.td,{children:"Attempt number when the same message was dispatched again; a non-negative integer"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["Omitting ",(0,r.jsx)(s.code,{children:"dispatchAttempt"}),' means "this turn has no attempt number". It does ',(0,r.jsx)(s.strong,{children:"not"}),' mean "the latest attempt".']}),`
`,(0,r.jsxs)(s.h2,{id:"step-3-send-the-request",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#step-3-send-the-request",children:"#"}),"Step 3: send the request"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"GET /api/sessions/<sessionId>/turns/<turnId>/result"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"GET /api/sessions/<sessionId>/turns/<turnId>/result?dispatchAttempt=1"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["Send it to ",(0,r.jsx)(s.strong,{children:"that bot's own daemon"}),", signed as a trusted local host:"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Find the port"}),": each online daemon writes a descriptor file into the data directory, by default ",(0,r.jsx)(s.code,{children:"~/.botmux/data/dashboard-daemons/<bot App ID>.json"}),". Its ",(0,r.jsx)(s.code,{children:"ipcPort"})," is the port."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Sign"}),": same method as the signed Core-only endpoints, with the three headers ",(0,r.jsx)(s.code,{children:"X-Botmux-Cli-Ts"})," / ",(0,r.jsx)(s.code,{children:"X-Botmux-Cli-Nonce"})," / ",(0,r.jsx)(s.code,{children:"X-Botmux-Cli-Auth"})," and the secret in ",(0,r.jsx)(s.code,{children:"~/.botmux/.dashboard-secret"}),'. See section 6, "How to sign", in ',(0,r.jsx)(s.a,{href:"/en/api-core-only.html",children:"Core-only API"})," for the algorithm and reference code."]}),`
`,(0,r.jsxs)(s.li,{children:["Send it to the local loopback address ",(0,r.jsx)(s.code,{children:"http://127.0.0.1:<ipcPort>"}),". Loopback only gets you connected; access still comes from the signature."]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"The bot is chosen by the daemon that receives the request; there is no cross-bot parameter. Knowing a result's IDs does not grant access to it; the signature does."}),`
`,(0,r.jsxs)(s.h2,{id:"reading-the-response",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#reading-the-response",children:"#"}),"Reading the response"]}),`
`,(0,r.jsxs)(s.p,{children:["The HTTP status only says whether the ",(0,r.jsx)(s.strong,{children:"lookup"})," worked:"]}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"HTTP"}),(0,r.jsx)(s.th,{children:"When"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"200"})}),(0,r.jsxs)(s.td,{children:["Lookup done; check ",(0,r.jsx)(s.code,{children:"status"})," in the body"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"400"})}),(0,r.jsxs)(s.td,{children:["Bad parameters, e.g. ",(0,r.jsx)(s.code,{children:"dispatchAttempt"})," is not a non-negative integer, or extra query parameters (",(0,r.jsx)(s.code,{children:"reason: invalid_reference"}),")"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"401"})}),(0,r.jsx)(s.td,{children:"Missing or wrong signature"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"403"})}),(0,r.jsxs)(s.td,{children:["Request did not pass trusted-host checks (",(0,r.jsx)(s.code,{children:"reason: trusted_host_required"}),")"]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"status"})," in the body:"]}),`






























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:(0,r.jsx)(s.code,{children:"status"})}),(0,r.jsx)(s.th,{children:"Meaning"}),(0,r.jsx)(s.th,{children:"What to do"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"ready"})}),(0,r.jsxs)(s.td,{children:["Result is complete; includes a ",(0,r.jsx)(s.code,{children:"result"})," object"]}),(0,r.jsx)(s.td,{children:"Use it"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"not_ready"})}),(0,r.jsx)(s.td,{children:"Only some facts are in (e.g. finished but delivery not yet confirmed)"}),(0,r.jsx)(s.td,{children:"Try again later"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"unavailable"})}),(0,r.jsxs)(s.td,{children:["Cannot be provided; see ",(0,r.jsx)(s.code,{children:"reason"})]}),(0,r.jsx)(s.td,{children:"See the table below"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"not_found"})}),(0,r.jsx)(s.td,{children:"No record of this turn, or it expired"}),(0,r.jsx)(s.td,{children:"Not recovered from history files"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["Common ",(0,r.jsx)(s.code,{children:"reason"})," values:"]}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:(0,r.jsx)(s.code,{children:"reason"})}),(0,r.jsx)(s.th,{children:"Meaning"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"disabled"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"turnResults"})," is not enabled for this bot"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"unsupported_mode"})}),(0,r.jsx)(s.td,{children:'The bot or turn uses an unsupported mode (see "Which turns are collected")'})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"result_not_settled"})}),(0,r.jsx)(s.td,{children:"The result did not come together within 5 minutes and was dropped"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"result_too_large"})}),(0,r.jsxs)(s.td,{children:["Appears in ",(0,r.jsx)(s.code,{children:"output.reason"}),": content exceeds 1 MiB; no truncated version is returned"]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["A full ",(0,r.jsx)(s.code,{children:"ready"})," example:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "status"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ready"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "result"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "version"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "ref"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "botId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "example_app"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "sessionId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "example_session"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "turnId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "om_example"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "source"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "kind"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "im"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "platform"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "lark"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "chatId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oc_example"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "messageId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "om_example"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "execution"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"status"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "completed"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "output"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "status"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "available"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "format"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "markdown"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "source"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "transcript"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "content"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "The complete final answer for this turn"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "deliveries"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [{"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "channel"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "im"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "status"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "delivered"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "platform"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "lark"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "chatId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oc_example"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "messages"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"kind"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "primary"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "messageId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "om_reply"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"kind"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "attachment"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "messageId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "om_full_answer"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      ]"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }]"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"Points that are easy to misread:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"output.content"})," is the turn's ",(0,r.jsx)(s.strong,{children:"final adopted answer"}),", without thinking or progress text."]}),`
`,(0,r.jsxs)(s.li,{children:["A ",(0,r.jsx)(s.code,{children:"failed"})," execution never exposes a partial answer."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"messages"})," lists only messages ",(0,r.jsx)(s.strong,{children:"confirmed as sent"}),": ",(0,r.jsx)(s.code,{children:"primary"})," is the main reply, ",(0,r.jsx)(s.code,{children:"attachment"})," is the full Markdown file sent when the answer is too long. An existing card does not prove its last update succeeded."]}),`
`,(0,r.jsx)(s.li,{children:"If the platform's content audit blocks the answer, this endpoint will not hand you the content either. It cannot be used to bypass the audit."}),`
`,(0,r.jsx)(s.li,{children:"Timing fields that were not measured are omitted, not guessed."}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"which-turns-are-collected",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#which-turns-are-collected",children:"#"}),"Which turns are collected"]}),`
`,(0,r.jsxs)(s.p,{children:["Supported: ",(0,r.jsx)(s.strong,{children:"ordinary turns"})," triggered by a real message in a Feishu group or topic, with the answer posted back to that chat the normal way."]}),`
`,(0,r.jsxs)(s.p,{children:["Not collected (lookups return ",(0,r.jsx)(s.code,{children:"unavailable"})," or ",(0,r.jsx)(s.code,{children:"not_found"}),"):"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Meeting assistant, ",(0,r.jsx)(s.a,{href:"/en/doc-comment.html",children:"doc comments"}),", private replies, sandboxed sessions that cannot post cards directly;"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"/en/schedule.html",children:"Silent scheduled tasks"}),", ",(0,r.jsx)(s.a,{href:"/en/adopt.html",children:"adopted"})," sessions, headless / HTTP-triggered turns;"]}),`
`,(0,r.jsx)(s.li,{children:"Native CLI commands typed straight into an existing session (raw passthrough), since they have no trusted source message. The first passthrough at cold start may still be collected if it carries a real source message;"}),`
`,(0,r.jsxs)(s.li,{children:["Replies that reuse an old card, or send paths that cannot prove complete delivery. These stay ",(0,r.jsx)(s.code,{children:"not_ready"})," / ",(0,r.jsx)(s.code,{children:"unavailable"}),"; nothing is guessed."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["The result APIs of ",(0,r.jsx)(s.a,{href:"/en/webhook.html",children:"webhooks"}),", ",(0,r.jsx)(s.a,{href:"/en/headless-session.html",children:"headless runs"}),", and ",(0,r.jsx)(s.a,{href:"/en/workflow.html",children:"workflows"})," are unchanged; this feature does not replace them."]}),`
`,(0,r.jsx)(s.p,{children:"When a session or turn becomes unsupported, only that one result is removed; other results of the same bot are kept."}),`
`,(0,r.jsxs)(s.h2,{id:"retention",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#retention",children:"#"}),"Retention"]}),`
`,(0,r.jsx)(s.p,{children:"Results live only in daemon memory:"}),`





























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Limit"}),(0,r.jsx)(s.th,{children:"Value"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Turns kept at once"}),(0,r.jsx)(s.td,{children:"Up to 128 (including unfinished ones)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Total size"}),(0,r.jsx)(s.td,{children:"16 MiB; oldest entries are evicted first"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Single result"}),(0,r.jsx)(s.td,{children:"Up to 1 MiB"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Finished results"}),(0,r.jsx)(s.td,{children:"Kept for 15 minutes"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Unfinished results"}),(0,r.jsx)(s.td,{children:"Waited on for up to 5 minutes"})]})]})]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Reading does not extend retention."}),`
`,(0,r.jsx)(s.li,{children:"Everything is cleared when the daemon restarts."}),`
`,(0,r.jsxs)(s.li,{children:["This is ",(0,r.jsx)(s.strong,{children:"not"})," a dedup or recovery ledger: no guarantee of reads across restarts, no automatic redelivery, no exactly-once."]}),`
`,(0,r.jsxs)(s.li,{children:["The existing ",(0,r.jsx)(s.code,{children:"turn.completed"})," webhook and feedback database still store metadata only, not full content."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"advanced-completion-callback-for-embedding-hosts",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#advanced-completion-callback-for-embedding-hosts",children:"#"}),"Advanced: completion callback for embedding hosts"]}),`
`,(0,r.jsxs)(s.p,{children:["If you embed botmux as a library, you can pass an optional ",(0,r.jsx)(s.code,{children:"onTurnResult(result)"})," callback to the worker pool. Once a turn's result is complete, it receives the same read-only snapshot the endpoint returns."]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"There is no callback by default, and no external command is run."}),`
`,(0,r.jsx)(s.li,{children:"If the callback throws or does not finish within 10 seconds, only a log line is written. The original answer is not resent and the model is not retried."}),`
`,(0,r.jsx)(s.li,{children:"The timeout does not interrupt your callback code, and it does not prove your business action did not happen."}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"If you act on a result (create groups, invite people, deploy, change config, forward to other chats), verify identity, target scope, and write permission yourself. Reading a result grants none of those."})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["en%2Fturn-results.md"]={toc:[{id:"three-separate-facts",text:"Three separate facts",depth:2},{id:"step-1-enable-it-for-the-bot",text:"Step 1: enable it for the bot",depth:2},{id:"step-2-identify-the-turn",text:"Step 2: identify the turn",depth:2},{id:"step-3-send-the-request",text:"Step 3: send the request",depth:2},{id:"reading-the-response",text:"Reading the response",depth:2},{id:"which-turns-are-collected",text:"Which turns are collected",depth:2},{id:"retention",text:"Retention",depth:2},{id:"advanced-completion-callback-for-embedding-hosts",text:"Advanced: completion callback for embedding hosts",depth:2}],title:"Turn Results (TurnResult)",headingTitle:"Turn Results (TurnResult)",frontmatter:{}},n.d(s,{},{default:o})}}]);