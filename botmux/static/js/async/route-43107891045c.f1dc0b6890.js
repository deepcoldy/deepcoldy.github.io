"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["6a"],{VH(e,s,n){n.N(s);var i=n.r("A"),r=n.r("R");function t(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"headless-automation-sessions",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#headless-automation-sessions",children:"#"}),"Headless Automation Sessions"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"botmux session"})," lets scripts, CI jobs, or scheduled jobs start an AI session ",(0,i.jsx)(s.strong,{children:"without a Feishu group"}),": send a prompt, wait for it to finish, and read the result. When people need to see it, one command publishes the session to a new group or binds it to an existing group / topic, and the conversation continues in Feishu."]}),`
`,(0,i.jsx)(s.p,{children:"Good fits:"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"In CI, let the AI review code first, and only open a group to notify people when something is wrong;"}),`
`,(0,i.jsx)(s.li,{children:"Run batch analysis from a script when you only want the text result and no chat noise;"}),`
`,(0,i.jsx)(s.li,{children:'Do the investigation in the background, then hand the team "the existing context + a summary" in one go.'}),`
`]}),`
`,(0,i.jsxs)(s.blockquote,{children:[`
`,(0,i.jsxs)(s.p,{children:["How the two command sets relate: ",(0,i.jsx)(s.code,{children:"botmux session"})," is the ",(0,i.jsx)(s.strong,{children:"stable, automation-facing entry point"}),"; ",(0,i.jsx)(s.code,{children:"botmux headless"})," is the layer underneath. Prefer ",(0,i.jsx)(s.code,{children:"session"})," in scripts. Use ",(0,i.jsx)(s.code,{children:"headless"})," when you need finer control (for example, post one turn's result without moving the session)."]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"three-steps",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#three-steps",children:"#"}),"Three steps"]}),`
`,(0,i.jsxs)(s.p,{children:["Prerequisite: the botmux daemon is running on this machine (",(0,i.jsx)(s.code,{children:"botmux start"}),")."]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 1. Start a session, run the first turn, and wait for it"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" session"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" start"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --headless"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"bot-nam"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"e"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --working-dir"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ~/repo"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --prompt-file"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" task.md"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --json"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" start.json"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"SID"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"$("}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"jq"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -r"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" .sessionId"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" start.json"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")       "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# session ID, starts with hl_"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"jq"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -r"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '.output.content'"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" start.json"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"       # reply to the first turn"})]}),`
`,(0,i.jsx)(s.span,{className:"line"}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 2. Optionally ask follow-ups, or fetch the result again"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" session"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" send"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$SID"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --prompt-file"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" followup.md"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --wait"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --json"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" session"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" result"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$SID"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --json"})]}),`
`,(0,i.jsx)(s.span,{className:"line"}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 3. Hand it to people: create a group and publish the session there"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" session"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" publish"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$SID"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --create-group"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --name"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Dependency upgrade check"'})]})]})})}),`
`,(0,i.jsx)(s.p,{children:"Step 3 does three things:"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["Creates a new Feishu group with this bot (with ",(0,i.jsx)(s.code,{children:"--chat-id"})," it uses an existing group instead);"]}),`
`,(0,i.jsxs)(s.li,{children:["Opens a topic in the group and ",(0,i.jsx)(s.strong,{children:"moves"})," the session into it;"]}),`
`,(0,i.jsxs)(s.li,{children:["Asks the AI to ",(0,i.jsx)(s.strong,{children:"summarize the context so far"})," (what was done, key findings and evidence, open questions, suggested next steps), then posts the summary in the topic."]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["From then on, replying in that topic talks to ",(0,i.jsx)(s.strong,{children:"the same session with the same memory"}),"."]}),`
`,(0,i.jsxs)(s.h2,{id:"session-ids",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#session-ids",children:"#"}),"Session IDs"]}),`
`,(0,i.jsx)(s.p,{children:"Starting a session gives you two IDs; commands accept either:"}),`




















`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"ID"}),(0,i.jsx)(s.th,{children:"Looks like"}),(0,i.jsx)(s.th,{children:"Notes"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsxs)(s.td,{children:["Session ID (",(0,i.jsx)(s.code,{children:"sessionId"})," / ",(0,i.jsx)(s.code,{children:"headlessId"}),")"]}),(0,i.jsxs)(s.td,{children:["starts with ",(0,i.jsx)(s.code,{children:"hl_"})]}),(0,i.jsx)(s.td,{children:"Save this one in scripts"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsxs)(s.td,{children:["botmux session ID (",(0,i.jsx)(s.code,{children:"botmuxSessionId"}),")"]}),(0,i.jsx)(s.td,{children:"UUID"}),(0,i.jsxs)(s.td,{children:["Same ID you see in ",(0,i.jsx)(s.code,{children:"botmux ls"})," and other commands"]})]})]})]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"botmux headless"})," subcommands also accept an ID prefix (it must match uniquely); ",(0,i.jsx)(s.code,{children:"session publish"})," needs the full ID."]}),`
`,(0,i.jsxs)(s.h2,{id:"session-commands-at-a-glance",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#session-commands-at-a-glance",children:"#"}),(0,i.jsx)(s.code,{children:"session"})," commands at a glance"]}),`













































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"I want to…"}),(0,i.jsx)(s.th,{children:"Command"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Start a session and run the first turn"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux session start --headless --bot <bot> [--working-dir <dir>] --prompt-file <path>"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Send another turn to a session"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux session send <id> --prompt-file <path> [--wait]"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Wait for the current turn to finish"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux session wait <id> [--trigger-id <triggerId>]"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Check the result now (no waiting)"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux session result <id> [--trigger-id <triggerId>]"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"List headless sessions on this machine"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux session list [--bot <larkAppId>]"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Bind to an existing group / topic"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"botmux session bind <id> --chat-id <oc_xxx> [--into <om_xxx>]"})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Summarize and publish to a new group"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:'botmux session publish <id> --create-group --name "Task name"'})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Summarize and publish to an existing group"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:'botmux session publish <id> --chat-id <oc_xxx> [--name "Topic title"]'})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Model-only structured call"}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"botmux session invoke <start|result|cancel|capabilities> --bot <larkAppId>"}),", see below"]})]})]})]}),`
`,(0,i.jsxs)(s.p,{children:["Every command supports ",(0,i.jsx)(s.code,{children:"--json"}),", which prints JSON that is easy to parse with ",(0,i.jsx)(s.code,{children:"jq"}),". Without it you get compact text:"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"start"}),": the first line is the session ID, followed by the reply;"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"send --wait"})," / ",(0,i.jsx)(s.code,{children:"wait"})," / ",(0,i.jsx)(s.code,{children:"result"}),": the reply when finished, otherwise the state (such as ",(0,i.jsx)(s.code,{children:"running"}),");"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"publish"}),": the first line is the group ID, the second is the ",(0,i.jsx)(s.code,{children:"triggerId"})," of the summary turn."]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"send"})," / ",(0,i.jsx)(s.code,{children:"wait"})," / ",(0,i.jsx)(s.code,{children:"result"})," / ",(0,i.jsx)(s.code,{children:"list"})," / ",(0,i.jsx)(s.code,{children:"bind"})," (and ",(0,i.jsx)(s.code,{children:"create"})," / ",(0,i.jsx)(s.code,{children:"run"}),") are passed straight through to the matching ",(0,i.jsx)(s.code,{children:"botmux headless"})," subcommand with the same arguments."]}),`
`,(0,i.jsxs)(s.p,{children:["If the local headless directory cannot be read, listing exits with code 1 and ",(0,i.jsx)(s.code,{children:"--json"})," reports ",(0,i.jsx)(s.code,{children:"headless_inventory_unavailable"}),". An unreadable session record gives ",(0,i.jsx)(s.code,{children:"headless_inventory_partial"})," and keeps the readable sessions in the response. With ",(0,i.jsx)(s.code,{children:"--bot"}),", only damaged records attributable to that bot affect the result. A new installation with no headless directory returns an empty list successfully."]}),`
`,(0,i.jsxs)(s.h2,{id:"common-options",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#common-options",children:"#"}),"Common options"]}),`























































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"Option"}),(0,i.jsx)(s.th,{children:"Used by"}),(0,i.jsx)(s.th,{children:"Notes"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"--bot"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"start"})}),(0,i.jsx)(s.td,{children:"Bot name or larkAppId. Optional when only one daemon is online on this machine; required when there are several"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"--working-dir"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"start"})}),(0,i.jsx)(s.td,{children:"Working directory for the session. Defaults to the bot's default directory, then the daemon's current directory"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"--prompt-file"})," / ",(0,i.jsx)(s.code,{children:"--prompt"})]}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"start"})," / ",(0,i.jsx)(s.code,{children:"send"})]}),(0,i.jsxs)(s.td,{children:["Where the prompt comes from, pick one; with neither, it is read from stdin. ",(0,i.jsx)(s.code,{children:"--prompt-file -"})," also means stdin"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"--model"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"start"})}),(0,i.jsx)(s.td,{children:"Model for this session"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"--reasoning-effort"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"start"})}),(0,i.jsxs)(s.td,{children:["Reasoning effort: ",(0,i.jsx)(s.code,{children:"low"})," / ",(0,i.jsx)(s.code,{children:"medium"})," / ",(0,i.jsx)(s.code,{children:"high"})," / ",(0,i.jsx)(s.code,{children:"xhigh"})," / ",(0,i.jsx)(s.code,{children:"max"})," / ",(0,i.jsx)(s.code,{children:"ultra"})]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"--timeout"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"start"})," / ",(0,i.jsx)(s.code,{children:"send"})," / ",(0,i.jsx)(s.code,{children:"wait"})]}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.strong,{children:"Maximum seconds the command waits"}),", 1–86400, default 300"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"--name"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"start"})," / ",(0,i.jsx)(s.code,{children:"publish"})]}),(0,i.jsxs)(s.td,{children:["In ",(0,i.jsx)(s.code,{children:"start"}),", the session title; in ",(0,i.jsx)(s.code,{children:"publish --create-group"}),", the group name (required), also used as the topic title"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"--trigger-id"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"wait"})," / ",(0,i.jsx)(s.code,{children:"result"})]}),(0,i.jsx)(s.td,{children:"A specific turn; defaults to the latest one"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"--json"})}),(0,i.jsx)(s.td,{children:"all"}),(0,i.jsx)(s.td,{children:"Print JSON"})]})]})]}),`
`,(0,i.jsxs)(s.blockquote,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"--timeout"})," only controls how long the command waits, and it is one overall deadline: every result query (headers and body) and the pauses between queries count against it, so a stuck request still ends on time. When it runs out, the command exits with ",(0,i.jsx)(s.strong,{children:"code 1"})," while the AI ",(0,i.jsx)(s.strong,{children:"keeps working"}),"; fetch the result later with ",(0,i.jsx)(s.code,{children:"session wait"})," or ",(0,i.jsx)(s.code,{children:"session result"})," instead of submitting again. With ",(0,i.jsx)(s.code,{children:"--json"}),", a timed-out result has ",(0,i.jsx)(s.code,{children:"ok: false"})," and ",(0,i.jsx)(s.code,{children:'"timedOut": true'}),"; the last observed state may be ",(0,i.jsx)(s.code,{children:"running"}),", or absent if no response ever arrived. For ",(0,i.jsx)(s.code,{children:"run"}),"/",(0,i.jsx)(s.code,{children:"send --wait"}),", the wait starts once the submission has succeeded."]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["Result states (",(0,i.jsx)(s.code,{children:"state"}),"):"]}),`





























`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"State"}),(0,i.jsx)(s.th,{children:"Meaning"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"running"})}),(0,i.jsx)(s.td,{children:"Still running"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"completed"})}),(0,i.jsxs)(s.td,{children:["Done; the reply is in ",(0,i.jsx)(s.code,{children:"output.content"})]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"failed"})}),(0,i.jsx)(s.td,{children:"Failed"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"interrupted"})}),(0,i.jsx)(s.td,{children:"Interrupted"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"not_found"})}),(0,i.jsx)(s.td,{children:"No such session or turn"})]})]})]}),`
`,(0,i.jsxs)(s.p,{children:["An interrupted (",(0,i.jsx)(s.code,{children:"interrupted"}),"), failed (",(0,i.jsx)(s.code,{children:"failed"}),") or missing (",(0,i.jsx)(s.code,{children:"not_found"}),") turn, a failed result lookup, or a wait timeout all exit with code 1; invalid arguments exit with code 2. A single ",(0,i.jsx)(s.code,{children:"result"})," read of ",(0,i.jsx)(s.code,{children:"running"})," exits 0, and automation should check whether ",(0,i.jsx)(s.code,{children:"state"})," is the terminal state it needs. A result receipt must echo the requested trigger id; a missing or mismatched id is treated as a lookup failure (exit 1, and no content that cannot be attributed to this turn is printed)."]}),`
`,(0,i.jsxs)(s.blockquote,{children:[`
`,(0,i.jsxs)(s.p,{children:["When ",(0,i.jsx)(s.code,{children:"session start"})," ends because the turn failed or the wait timed out (non-zero exit and the output carries ",(0,i.jsx)(s.code,{children:"result"}),"), it still prints the compact format above with the same exit code; its ",(0,i.jsx)(s.code,{children:"sessionId"})," is the underlying ",(0,i.jsx)(s.code,{children:"created.headlessId"}),", and the full raw response is in ",(0,i.jsx)(s.code,{children:"raw"}),". Only non-zero exits without a wait result (a rejected submission, invalid arguments, and similar) pass through the underlying ",(0,i.jsx)(s.code,{children:"headless run"})," JSON unchanged."]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"publish-and-bind-hand-it-to-people",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#publish-and-bind-hand-it-to-people",children:"#"}),"Publish and bind: hand it to people"]}),`



































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"I want to…"}),(0,i.jsx)(s.th,{children:"Use"}),(0,i.jsx)(s.th,{children:"Where the session goes"}),(0,i.jsx)(s.th,{children:"What the group sees"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Hand it to the team with a summary first"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"session publish"})}),(0,i.jsx)(s.td,{children:"Moved into a new topic"}),(0,i.jsx)(s.td,{children:"Topic title + a fresh summary from the AI"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Move it into an existing topic"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"session bind --into <om_xxx>"})}),(0,i.jsx)(s.td,{children:"Moved into that topic"}),(0,i.jsx)(s.td,{children:"The latest reply"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Move it into an existing group as a new topic"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"session bind --chat-id <oc_xxx>"})}),(0,i.jsx)(s.td,{children:"Moved into a new topic (titled with the session title)"}),(0,i.jsx)(s.td,{children:"The latest reply"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Post one turn's result without moving the session"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"headless publish"})}),(0,i.jsx)(s.td,{children:"Stays in the background"}),(0,i.jsx)(s.td,{children:"That turn's reply"})]})]})]}),`
`,(0,i.jsx)(s.p,{children:"Notes:"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"The bot must be in the target group"}),", or the post fails. With ",(0,i.jsx)(s.code,{children:"--create-group"}),", the bot creates the group itself and invites the first user in that bot's ",(0,i.jsx)(s.code,{children:"allowedUsers"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:["A group made by ",(0,i.jsx)(s.code,{children:"--create-group"})," is bound to the session's working directory, so new topics in that group start there too."]}),`
`,(0,i.jsxs)(s.li,{children:["To change what the summary asks for, ",(0,i.jsx)(s.code,{children:"publish"})," accepts ",(0,i.jsx)(s.code,{children:'--summary-prompt "<text>"'})," or ",(0,i.jsx)(s.code,{children:"--summary-prompt-file <path>"})," to replace the default summary prompt."]}),`
`,(0,i.jsxs)(s.li,{children:["The session must be ",(0,i.jsx)(s.strong,{children:"idle"})," to be moved. If the AI is in the middle of a turn, the move is refused; try again after the turn ends."]}),`
`,(0,i.jsxs)(s.li,{children:["What moves is the same CLI process and the same memory — the same mechanism as ",(0,i.jsx)(s.a,{href:"/en/relay.html",children:"Session Relay"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"bind"})," re-posts the latest reply into the group by default. In that case the latest turn must be finished and have a reply, or the bind is refused; add ",(0,i.jsx)(s.code,{children:"--replay none"})," to skip the re-post."]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"botmux-headless-the-lower-layer",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#botmux-headless-the-lower-layer",children:"#"}),(0,i.jsx)(s.code,{children:"botmux headless"}),": the lower layer"]}),`
`,(0,i.jsx)(s.p,{children:"Use it directly when you need finer control."}),`









































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"Subcommand"}),(0,i.jsx)(s.th,{children:"What it does"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"create"})}),(0,i.jsxs)(s.td,{children:["Create a session without sending a prompt. Accepts ",(0,i.jsx)(s.code,{children:"--bot"})," ",(0,i.jsx)(s.code,{children:"--title"})," ",(0,i.jsx)(s.code,{children:"--working-dir"})," ",(0,i.jsx)(s.code,{children:"--model"})," ",(0,i.jsx)(s.code,{children:"--reasoning-effort"})]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"run"})}),(0,i.jsxs)(s.td,{children:["Send one turn. Without ",(0,i.jsx)(s.code,{children:"--session"})," it creates a session first; it only waits with ",(0,i.jsx)(s.code,{children:"--wait"})]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"send --session <id>"})}),(0,i.jsx)(s.td,{children:"Send a turn to an existing session (the ID can also be the first argument)"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"wait <id>"})}),(0,i.jsx)(s.td,{children:"Wait for a turn to finish, 300 seconds max by default"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"result <id>"})}),(0,i.jsx)(s.td,{children:"Check a turn's result now"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"list"})," / ",(0,i.jsx)(s.code,{children:"ls"})]}),(0,i.jsxs)(s.td,{children:["List sessions; filter with ",(0,i.jsx)(s.code,{children:"--bot <larkAppId>"})]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"publish <id>"})}),(0,i.jsxs)(s.td,{children:["Post one turn's result as text to a group: ",(0,i.jsx)(s.code,{children:"--chat-id"})," picks the group (defaults to the bound group), ",(0,i.jsx)(s.code,{children:"--into <om_xxx>"})," replies in a topic"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"bind <id> --chat-id <oc_xxx>"})}),(0,i.jsx)(s.td,{children:"Move the session into a group, see below"})]})]})]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"bind"})," options:"]}),`






























`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"Option"}),(0,i.jsx)(s.th,{children:"Default"}),(0,i.jsx)(s.th,{children:"Notes"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"--scope thread|chat"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"thread"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"thread"}),": a topic session; ",(0,i.jsx)(s.code,{children:"chat"}),": the whole group is the session"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"--into <om_xxx>"})}),(0,i.jsx)(s.td,{children:"none"}),(0,i.jsxs)(s.td,{children:["Bind to the topic this message belongs to. Without it, a title message is posted to start a new topic. Required with ",(0,i.jsx)(s.code,{children:"--scope chat"})," (as an anchor message)"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"--title"})}),(0,i.jsx)(s.td,{children:"session title"}),(0,i.jsx)(s.td,{children:"Title of the new topic"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"--replay latest|none"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"latest"})}),(0,i.jsxs)(s.td,{children:["Whether to post the latest reply (or the turn given by ",(0,i.jsx)(s.code,{children:"--trigger-id"}),") into the group"]})]})]})]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"session start"})," is equivalent to ",(0,i.jsx)(s.code,{children:"headless run --wait --json"}),", with the output reshaped into a shorter JSON (",(0,i.jsx)(s.code,{children:"sessionId"}),", ",(0,i.jsx)(s.code,{children:"triggerId"}),", ",(0,i.jsx)(s.code,{children:"state"}),", ",(0,i.jsx)(s.code,{children:"output"}),"; the full raw response is in ",(0,i.jsx)(s.code,{children:"raw"}),"). A timeout prints the same shape and exits with code 1."]}),`
`,(0,i.jsxs)(s.p,{children:["Exit codes (",(0,i.jsx)(s.code,{children:"wait"}),", ",(0,i.jsx)(s.code,{children:"run/send --wait"}),", ",(0,i.jsx)(s.code,{children:"result"}),"):"]}),`





















`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"Case"}),(0,i.jsx)(s.th,{children:"Exit code"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsxs)(s.td,{children:["Reached ",(0,i.jsx)(s.code,{children:"completed"})]}),(0,i.jsx)(s.td,{children:"0"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"failed"}),", ",(0,i.jsx)(s.code,{children:"not_found"}),", a failed request or a wait timeout"]}),(0,i.jsx)(s.td,{children:"1"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Invalid arguments"}),(0,i.jsx)(s.td,{children:"2"})]})]})]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"result"})," queries once and exits 0 even when it reads ",(0,i.jsx)(s.code,{children:"running"}),"; automation should check that ",(0,i.jsx)(s.code,{children:"state"})," is the terminal state it needs, not treat a successful submission or query as a finished task."]}),`
`,(0,i.jsxs)(s.h2,{id:"session-invoke-model-only-structured-calls",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#session-invoke-model-only-structured-calls",children:"#"}),(0,i.jsx)(s.code,{children:"session invoke"}),": model-only structured calls"]}),`
`,(0,i.jsxs)(s.p,{children:["This is a different mode: ",(0,i.jsx)(s.strong,{children:"no agent loop, no tools at all"}),' — the model just returns a structured result that matches your JSON Schema. Good for "ask once, get JSON" tasks such as classification or extraction.']}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" session"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" invoke"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" capabilities"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"larkAppI"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"      # check whether this bot supports it"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" session"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" invoke"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" start"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --bot"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"larkAppI"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --request-file"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" req.json"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --wait-ms"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 60000"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" session"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" invoke"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" result"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"larkAppI"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --request-id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" job-001"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --wait-ms"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 30000"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" session"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" invoke"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cancel"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"larkAppI"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --request-id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" job-001"})]})]})})}),`
`,(0,i.jsxs)(s.p,{children:["Example ",(0,i.jsx)(s.code,{children:"req.json"}),":"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "requestId"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "job-001"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "prompt"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Is this log a network timeout? ..."'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "model"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "<model-name>"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "deadlineMs"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 60000"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "outputSchema"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "type"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "object"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "properties"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"timeout"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"type"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "boolean"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "reason"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"type"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "string"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" } }"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "required"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"timeout"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "reason"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "additionalProperties"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsx)(s.p,{children:"Key points:"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"--bot"})," must be the ",(0,i.jsx)(s.strong,{children:"larkAppId"})," here."]}),`
`,(0,i.jsxs)(s.li,{children:["The requirements are strict: the bot must be a dedicated ",(0,i.jsx)(s.a,{href:"/en/api-core-only.html",children:"Core-only"})," bot without sandbox, extra env vars, and so on; only some CLIs support it so far (Claude Code, Codex, OpenCode, Pi, and a few others). The ",(0,i.jsx)(s.code,{children:"supported"})," field from ",(0,i.jsx)(s.code,{children:"capabilities"})," is the source of truth."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"deadlineMs"})," (100–300000) actually stops inference when reached; ",(0,i.jsx)(s.code,{children:"--wait-ms"})," (up to 300000) only controls how long the command waits. A positive wait budget includes result reads. When it expires, the command returns the last confirmed ",(0,i.jsx)(s.code,{children:"running"})," result if one was received. With no confirmed result it exits with code 1. After ",(0,i.jsx)(s.code,{children:"start"})," the budget begins when the submission has been accepted. To check again, use ",(0,i.jsx)(s.code,{children:"result"})," with the same request ID."]}),`
`,(0,i.jsxs)(s.li,{children:["The schema supports a small set of keywords (",(0,i.jsx)(s.code,{children:"type"})," ",(0,i.jsx)(s.code,{children:"properties"})," ",(0,i.jsx)(s.code,{children:"required"})," ",(0,i.jsx)(s.code,{children:"additionalProperties"})," ",(0,i.jsx)(s.code,{children:"items"})," ",(0,i.jsx)(s.code,{children:"enum"})," ",(0,i.jsx)(s.code,{children:"description"}),"); objects must list every property in ",(0,i.jsx)(s.code,{children:"required"})," and set ",(0,i.jsx)(s.code,{children:"additionalProperties: false"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:["Output is always one line of JSON. Exit code is 0 when the state is ",(0,i.jsx)(s.code,{children:"running"})," or ",(0,i.jsx)(s.code,{children:"completed"}),", otherwise 1."]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"faq",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#faq",children:"#"}),"FAQ"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsxs)(s.strong,{children:["I get ",(0,i.jsx)(s.code,{children:"no online botmux daemon"})," or ",(0,i.jsx)(s.code,{children:"daemon not online for bot ..."}),"."]}),`
The daemon for that bot isn't running. Run `,(0,i.jsx)(s.code,{children:"botmux start"}),", then check with ",(0,i.jsx)(s.code,{children:"botmux status"}),"."]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsxs)(s.strong,{children:["I get ",(0,i.jsx)(s.code,{children:"multiple daemons online; pass --bot"}),"."]}),`
Several bots run on this machine; pick one with `,(0,i.jsx)(s.code,{children:"--bot"})," on ",(0,i.jsx)(s.code,{children:"start"}),"."]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Does the session post anything in Feishu?"}),`
No. Until it is published or bound, the session has no group: no cards, no messages, results are only available through the commands. These turns are also outside what the `,(0,i.jsx)(s.a,{href:"/en/turn-results.html",children:"Turn Results"})," API collects."]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"How does this relate to HTTP triggers?"}),`
Under the hood, `,(0,i.jsx)(s.code,{children:"botmux headless"})," sends the local daemon a task request with ",(0,i.jsx)(s.code,{children:"source.type"})," set to ",(0,i.jsx)(s.code,{children:"headless"}),". To call the HTTP API directly, see ",(0,i.jsx)(s.a,{href:"/en/api-task-trigger.html",children:"Trigger botmux Tasks via API"}),"."]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsxs)(s.strong,{children:[(0,i.jsx)(s.code,{children:"publish"})," failed. Is the session still there?"]}),`
Yes. `,(0,i.jsx)(s.code,{children:"publish"}),' runs "create group → bind → summarize → post the summary" in order and stops with an error at the step that fails. If binding already succeeded, the session is already in the group\'s topic; just continue there.']}),`
`,(0,i.jsxs)(s.h2,{id:"related",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#related",children:"#"}),"Related"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/en/relay.html",children:"Session Relay"}),": move sessions between groups, topics, and DMs"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/en/api-task-trigger.html",children:"Trigger botmux Tasks via API"}),": start tasks and fetch results over HTTP"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/en/api-core-only.html",children:"Core-only (apiOnly) API Control"}),": botmux with only the HTTP API, no Feishu"]}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"/en/cli-commands.html",children:"CLI Commands"})}),`
`]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["en%2Fheadless-session.md"]={toc:[{id:"three-steps",text:"Three steps",depth:2},{id:"session-ids",text:"Session IDs",depth:2},{id:"session-commands-at-a-glance",text:"`session` commands at a glance",depth:2},{id:"common-options",text:"Common options",depth:2},{id:"publish-and-bind-hand-it-to-people",text:"Publish and bind: hand it to people",depth:2},{id:"botmux-headless-the-lower-layer",text:"`botmux headless`: the lower layer",depth:2},{id:"session-invoke-model-only-structured-calls",text:"`session invoke`: model-only structured calls",depth:2},{id:"faq",text:"FAQ",depth:2},{id:"related",text:"Related",depth:2}],title:"Headless Automation Sessions",headingTitle:"Headless Automation Sessions",frontmatter:{}},n.d(s,{},{default:o})}}]);