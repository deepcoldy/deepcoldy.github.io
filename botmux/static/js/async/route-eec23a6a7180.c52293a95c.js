"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["ax"],{ijO(e,s,n){n.N(s);var r=n.r("A"),i=n.r("R");function o(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"lifecycle-hooks",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lifecycle-hooks",children:"#"}),"Lifecycle Hooks"]}),`
`,(0,r.jsxs)(s.p,{children:["Hooks let botmux ",(0,r.jsx)(s.strong,{children:"run your own command"})," at key moments: a new topic arrives, a session starts or exits, something needs a human, a turn finishes… Use them to send notifications, keep audit logs, auto-update skills, or run a custom check before a message reaches the CLI."]}),`
`,(0,r.jsx)(s.p,{children:"There are two kinds of hooks:"}),`























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Kind"}),(0,r.jsx)(s.th,{children:"How to write it"}),(0,r.jsx)(s.th,{children:"Does botmux wait?"}),(0,r.jsx)(s.th,{children:"Good for"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Notification (default)"}),(0,r.jsxs)(s.td,{children:["Omit ",(0,r.jsx)(s.code,{children:"mode"}),", or ",(0,r.jsx)(s.code,{children:'"mode": "async"'})]}),(0,r.jsx)(s.td,{children:"No. Failures, timeouts, or a missing command only go to the log and never affect messaging"}),(0,r.jsx)(s.td,{children:"Push notifications, auditing, metrics, kicking off external flows"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Gate"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:'"mode": "sync"'}),", only on ",(0,r.jsx)(s.code,{children:"prompt.submit"}),", ",(0,r.jsx)(s.code,{children:"chat.bot_added"})," and ",(0,r.jsx)(s.code,{children:"outbound.submit"})]}),(0,r.jsx)(s.td,{children:'Yes, it waits for "allow / deny"'}),(0,r.jsx)(s.td,{children:"Permission or content checks before a message reaches the CLI; deciding whether to auto-start after joining a group; checking automatically forwarded replies before they go out"})]})]})]}),`
`,(0,r.jsxs)(s.h2,{id:"5-minute-start-log-events-to-a-local-file",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#5-minute-start-log-events-to-a-local-file",children:"#"}),"5-minute start: log events to a local file"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"Write a minimal hook script that appends the incoming JSON to a log:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"mkdir"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -p"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ~/bin"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"cat"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ~/bin/botmux-hook-log.sh"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <<"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"'SH'"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"#!/bin/bash"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'{ echo "== $BOTMUX_HOOK_EVENT $(date)"; cat; echo; } >> /tmp/botmux-hook.log'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"SH"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"chmod"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" +x"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ~/bin/botmux-hook-log.sh"})]})]})})}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["Write the config file ",(0,r.jsx)(s.code,{children:"~/.botmux/data/hooks.json"})," (prefer an absolute path for ",(0,r.jsx)(s.code,{children:"command"}),": the hook gets the daemon's ",(0,r.jsx)(s.code,{children:"PATH"}),", which may differ from your terminal's):"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"mkdir"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -p"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ~/.botmux/data"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"cat"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ~/.botmux/data/hooks.json"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <<"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"JSON"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"["})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  { "event": "session.start", "command": "$HOME/bin/botmux-hook-log.sh" },'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  { "event": "turn.finished", "command": "$HOME/bin/botmux-hook-log.sh" }'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"]"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"JSON"})})]})})}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"Send a message in Feishu, then watch the log:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"tail"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -f"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /tmp/botmux-hook.log"})]})})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["Editing ",(0,r.jsx)(s.code,{children:"hooks.json"})," ",(0,r.jsx)(s.strong,{children:"does not require a daemon restart"}),": botmux checks the file whenever an event fires and reloads it when it changes."]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["The source repo's ",(0,r.jsx)(s.code,{children:"examples/hooks/"})," has ready-made examples: ",(0,r.jsx)(s.code,{children:"echo-to-log.sh"})," (log), ",(0,r.jsx)(s.code,{children:"osascript-notify.sh"})," (macOS Notification Center), ",(0,r.jsx)(s.code,{children:"http-webhook.sh"})," (forward to an HTTP endpoint), ",(0,r.jsx)(s.code,{children:"prompt-gate.sh"})," (sync gate), ",(0,r.jsx)(s.code,{children:"outbound-gate.sh"})," (outbound gate). The npm package does not include this directory; copy them from the GitHub repo if you need them."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"where-the-config-lives",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#where-the-config-lives",children:"#"}),"Where the config lives"]}),`
`,(0,r.jsx)(s.p,{children:"From highest to lowest precedence; only the first one found is used:"}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["Env var ",(0,r.jsx)(s.code,{children:"BOTMUX_HOOKS_JSON"}),": a JSON array inline"]}),`
`,(0,r.jsxs)(s.li,{children:["Env var ",(0,r.jsx)(s.code,{children:"BOTMUX_HOOKS_FILE"}),": path to a JSON file"]}),`
`,(0,r.jsxs)(s.li,{children:["Default file ",(0,r.jsx)(s.code,{children:"~/.botmux/data/hooks.json"})," (or ",(0,r.jsx)(s.code,{children:"hooks.json"})," under ",(0,r.jsx)(s.code,{children:"SESSION_DATA_DIR"})," if that is set)"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["The content is an array; each item is one hook. You can attach several hooks to the same event. If the JSON fails to parse, none of it takes effect and the log shows ",(0,r.jsx)(s.code,{children:"[hooks] Failed to load hook config"}),"."]}),`
`,(0,r.jsxs)(s.h2,{id:"config-fields",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#config-fields",children:"#"}),"Config fields"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  {"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "event"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "session.requires_attention"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "command"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/absolute/path/to/your-hook --flag value"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "timeoutMs"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 5000"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "filter"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"chatId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oc_xxx"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "redact"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"fullContentEvents"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"session.requires_attention"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"] }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`























































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Required"}),(0,r.jsx)(s.th,{children:"Description"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"event"})}),(0,r.jsx)(s.td,{children:"Yes"}),(0,r.jsx)(s.td,{children:'Event to subscribe to; see "Events" below. Entries with an unknown event are ignored'})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"command"})}),(0,r.jsx)(s.td,{children:"Yes"}),(0,r.jsxs)(s.td,{children:["Command to run, with arguments (quotes supported). ",(0,r.jsx)(s.strong,{children:"No shell"}),'; see "Execution environment" below']})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"timeoutMs"})}),(0,r.jsx)(s.td,{children:"No"}),(0,r.jsxs)(s.td,{children:["Timeout in ms, default ",(0,r.jsx)(s.code,{children:"5000"}),". On timeout botmux sends ",(0,r.jsx)(s.code,{children:"SIGTERM"})," to the whole process group, then unconditionally sends ",(0,r.jsx)(s.code,{children:"SIGKILL"})," to that group 250ms later (including when a wrapper already exited; children ignoring ",(0,r.jsx)(s.code,{children:"SIGTERM"})," are killed too)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"mode"})}),(0,r.jsx)(s.td,{children:"No"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"async"})," (default, notification) or ",(0,r.jsx)(s.code,{children:"sync"})," (gate). ",(0,r.jsx)(s.code,{children:"sync"})," only works on ",(0,r.jsx)(s.code,{children:"prompt.submit"}),", ",(0,r.jsx)(s.code,{children:"chat.bot_added"})," and ",(0,r.jsx)(s.code,{children:"outbound.submit"}),"; on other events it is treated as ",(0,r.jsx)(s.code,{children:"async"})," with a warning in the log"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"onError"})}),(0,r.jsx)(s.td,{children:"No"}),(0,r.jsxs)(s.td,{children:["Only for ",(0,r.jsx)(s.code,{children:"sync"}),": what to do when the hook itself breaks (timeout, command not found, crash). Default ",(0,r.jsx)(s.code,{children:"allow"}),"; can be ",(0,r.jsx)(s.code,{children:"deny"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"filter.larkAppId"})}),(0,r.jsx)(s.td,{children:"No"}),(0,r.jsx)(s.td,{children:"Only for one (or several) Bot apps. String or array"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"filter.chatId"})}),(0,r.jsx)(s.td,{children:"No"}),(0,r.jsx)(s.td,{children:"Only for one (or several) chats. String or array"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"filter.senderOpenId"})}),(0,r.jsx)(s.td,{children:"No"}),(0,r.jsxs)(s.td,{children:["Only for one (or several) senders. Events without a sender (such as ",(0,r.jsx)(s.code,{children:"session.start"}),") never match"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"redact.fullContentEvents"})}),(0,r.jsx)(s.td,{children:"No"}),(0,r.jsx)(s.td,{children:"Long text is truncated by default; events listed here get full text for this hook"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["All conditions in ",(0,r.jsx)(s.code,{children:"filter"})," must ",(0,r.jsx)(s.strong,{children:"match together"}),'; an array inside one condition means "any of these". If the event lacks the field, that condition does not match.']}),`
`,(0,r.jsxs)(s.h2,{id:"events",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#events",children:"#"}),"Events"]}),`











































































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Event"}),(0,r.jsx)(s.th,{children:"When it fires"}),(0,r.jsx)(s.th,{children:"Extra fields"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"topic.new"})}),(0,r.jsx)(s.td,{children:"A new topic or new @mention arrives"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"messageId"}),", ",(0,r.jsx)(s.code,{children:"senderOpenId"}),", ",(0,r.jsx)(s.code,{children:"senderType"}),", ",(0,r.jsx)(s.code,{children:"msgType"}),", ",(0,r.jsx)(s.code,{children:"content"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"thread.reply"})}),(0,r.jsx)(s.td,{children:"A reply arrives in an existing topic"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"messageId"}),", ",(0,r.jsx)(s.code,{children:"rootId"}),", ",(0,r.jsx)(s.code,{children:"parentId"}),", ",(0,r.jsx)(s.code,{children:"senderOpenId"}),", ",(0,r.jsx)(s.code,{children:"senderType"}),", ",(0,r.jsx)(s.code,{children:"msgType"}),", ",(0,r.jsx)(s.code,{children:"sessionId"}),", ",(0,r.jsx)(s.code,{children:"content"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"prompt.submit"})}),(0,r.jsxs)(s.td,{children:["A message has passed the built-in permission checks and is ",(0,r.jsx)(s.strong,{children:"about to be handed to the CLI"}),". Works as a notification or a gate"]}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"messageId"}),", ",(0,r.jsx)(s.code,{children:"senderOpenId"}),", ",(0,r.jsx)(s.code,{children:"senderUnionId"}),", ",(0,r.jsx)(s.code,{children:"memberUnionId"}),", ",(0,r.jsx)(s.code,{children:"botSender"}),", ",(0,r.jsx)(s.code,{children:"talkReason"}),", ",(0,r.jsx)(s.code,{children:"content"}),", ",(0,r.jsx)(s.code,{children:"attachments"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"outbound.submit"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"Before"})," botmux forwards a reply on its own. Works as a notification or a gate, see ",(0,r.jsx)(s.a,{href:"#outbound-gate-check-forwarded-replies-before-they-go-out",children:"Outbound gate"})]}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"outputKind"}),", ",(0,r.jsx)(s.code,{children:"turnId"}),", ",(0,r.jsx)(s.code,{children:"sessionId"}),", ",(0,r.jsx)(s.code,{children:"content"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"outbound.send"})}),(0,r.jsx)(s.td,{children:"After botmux sends a regular message"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"messageId"}),", ",(0,r.jsx)(s.code,{children:"msgType"}),", ",(0,r.jsx)(s.code,{children:"uuid"}),", ",(0,r.jsx)(s.code,{children:"content"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"outbound.reply"})}),(0,r.jsx)(s.td,{children:"After botmux replies in a topic"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"messageId"}),", ",(0,r.jsx)(s.code,{children:"replyId"}),", ",(0,r.jsx)(s.code,{children:"msgType"}),", ",(0,r.jsx)(s.code,{children:"replyInThread"}),", ",(0,r.jsx)(s.code,{children:"uuid"}),", ",(0,r.jsx)(s.code,{children:"content"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"schedule.fired"})}),(0,r.jsx)(s.td,{children:"A scheduled-task check and submit has finished (ok, skipped, or error)"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"id"}),", ",(0,r.jsx)(s.code,{children:"name"}),", ",(0,r.jsx)(s.code,{children:"schedule"}),", ",(0,r.jsx)(s.code,{children:"status"}),", ",(0,r.jsx)(s.code,{children:"error"}),", ",(0,r.jsx)(s.code,{children:"rootMessageId"}),", ",(0,r.jsx)(s.code,{children:"runAt"}),"; multi-chat tasks also carry ",(0,r.jsx)(s.code,{children:"chatIds"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"session.start"})}),(0,r.jsx)(s.td,{children:"A session process started (including resume and adopt)"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"reason"}),", ",(0,r.jsx)(s.code,{children:"pid"}),"; adopt also has ",(0,r.jsx)(s.code,{children:"adoptedFrom"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"session.exit"})}),(0,r.jsx)(s.td,{children:"A session process exited, crashed, or the session was closed"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"reason"}),", ",(0,r.jsx)(s.code,{children:"code"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"session.idle"})}),(0,r.jsx)(s.td,{children:"A session enters or leaves idle"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"prevState"}),", ",(0,r.jsx)(s.code,{children:"newState"}),", ",(0,r.jsx)(s.code,{children:"transition"})," (",(0,r.jsx)(s.code,{children:"enter"})," / ",(0,r.jsx)(s.code,{children:"exit"}),"), ",(0,r.jsx)(s.code,{children:"source"}),", ",(0,r.jsx)(s.code,{children:"content"})," (screen text at the time)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"session.requires_attention"})}),(0,r.jsxs)(s.td,{children:["Something needs a human (",(0,r.jsx)(s.code,{children:"reason"})," values below)"]}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"reason"}),", plus ",(0,r.jsx)(s.code,{children:"message"}),", ",(0,r.jsx)(s.code,{children:"kind"}),", ",(0,r.jsx)(s.code,{children:"errorCode"}),", ",(0,r.jsx)(s.code,{children:"turnId"})," / ",(0,r.jsx)(s.code,{children:"logicalTurnId"}),", etc. depending on the case"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"turn.finished"})}),(0,r.jsx)(s.td,{children:"A turn ended (success, failure, or cancel)"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"turnId"}),", ",(0,r.jsx)(s.code,{children:"status"}),", ",(0,r.jsx)(s.code,{children:"terminalStatus"}),", ",(0,r.jsx)(s.code,{children:"senderOpenId"}),", ",(0,r.jsx)(s.code,{children:"dispatchAttempt"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"chat.bot_added"})}),(0,r.jsxs)(s.td,{children:["The Bot was added to a group (subscribe to ",(0,r.jsx)(s.code,{children:"im.chat.member.bot.added_v1"})," in the Feishu console)"]}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"operatorOpenId"})," (who added the Bot); the sync gate also gets ",(0,r.jsx)(s.code,{children:"chatName"}),", ",(0,r.jsx)(s.code,{children:"chatDescription"}),", ",(0,r.jsx)(s.code,{children:"chatMode"}),", ",(0,r.jsx)(s.code,{children:"chatFetchStatus"})]})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"fields-on-every-event",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fields-on-every-event",children:"#"}),"Fields on every event"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["The payload is written as JSON to the command's ",(0,r.jsx)(s.strong,{children:"stdin"}),", and the env var ",(0,r.jsx)(s.code,{children:"BOTMUX_HOOK_EVENT=<event name>"})," is set."]}),`
`,(0,r.jsxs)(s.li,{children:["Every payload has ",(0,r.jsx)(s.code,{children:"event"})," and ",(0,r.jsx)(s.code,{children:"emittedAt"})," (ISO time)."]}),`
`,(0,r.jsxs)(s.li,{children:["Most events also carry ",(0,r.jsx)(s.code,{children:"larkAppId"})," and ",(0,r.jsx)(s.code,{children:"chatId"}),"; session events (",(0,r.jsx)(s.code,{children:"session.*"}),") also carry ",(0,r.jsx)(s.code,{children:"sessionId"}),", ",(0,r.jsx)(s.code,{children:"chatType"}),", ",(0,r.jsx)(s.code,{children:"scope"}),", ",(0,r.jsx)(s.code,{children:"anchor"}),", ",(0,r.jsx)(s.code,{children:"title"}),", ",(0,r.jsx)(s.code,{children:"cliId"}),", ",(0,r.jsx)(s.code,{children:"workingDir"}),", ",(0,r.jsx)(s.code,{children:"hasHistory"}),", ",(0,r.jsx)(s.code,{children:"spawnedAt"}),", ",(0,r.jsx)(s.code,{children:"lastMessageAt"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"long-text-is-truncated",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#long-text-is-truncated",children:"#"}),"Long text is truncated"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"content"}),", ",(0,r.jsx)(s.code,{children:"message"}),", ",(0,r.jsx)(s.code,{children:"description"}),", ",(0,r.jsx)(s.code,{children:"finalOutput"}),", and ",(0,r.jsx)(s.code,{children:"lastScreenContent"})," are truncated past ",(0,r.jsx)(s.strong,{children:"600 characters"}),". These fields always come with ",(0,r.jsx)(s.code,{children:"xxxLength"})," (original length) and ",(0,r.jsx)(s.code,{children:"xxxTruncated"})," (whether it was cut). For full text, list the event in this hook's ",(0,r.jsx)(s.code,{children:"redact.fullContentEvents"}),". Sync gates are the exception and always get full text (see below)."]}),`
`,(0,r.jsxs)(s.h3,{id:"event-details",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#event-details",children:"#"}),"Event details"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"session.exit"})}),": ",(0,r.jsx)(s.code,{children:"reason"})," is ",(0,r.jsx)(s.code,{children:"graceful"})," (exit code 0), ",(0,r.jsx)(s.code,{children:"exit_code_<N>"}),", or ",(0,r.jsx)(s.code,{children:"dashboard_close"})," (the session was closed on purpose, e.g. from the Dashboard; there is no ",(0,r.jsx)(s.code,{children:"code"})," field). Not emitted when the daemon itself shuts down."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"session.idle"})}),": fires at most once per session per state within 10 seconds, so flapping doesn't flood you."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"schedule.fired"})}),": ",(0,r.jsx)(s.code,{children:"status"}),' matches the task\'s "last status":']}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:(0,r.jsx)(s.code,{children:"status"})}),(0,r.jsx)(s.th,{children:"Meaning"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"ok"})}),(0,r.jsxs)(s.td,{children:["Handed to the executor. It does ",(0,r.jsx)(s.strong,{children:"not"})," mean the model finished or the message was delivered"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"error"})}),(0,r.jsxs)(s.td,{children:["Pre-check or submit failed; the reason is in ",(0,r.jsx)(s.code,{children:"error"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"skipped"})}),(0,r.jsx)(s.td,{children:"Pre-conditions not met; the model was not called"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["A skip doesn't use up a repeat and doesn't delete the task. A skipped one-shot task stays enabled and is rechecked after at least 30 seconds; recurring tasks continue on their normal schedule. If your script only handles ",(0,r.jsx)(s.code,{children:"ok"})," / ",(0,r.jsx)(s.code,{children:"error"}),", add a ",(0,r.jsx)(s.code,{children:"skipped"})," branch and don't treat it as success."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"turn.finished"})}),":"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"status"})," is the simplified result, ",(0,r.jsx)(s.code,{children:"success"})," or ",(0,r.jsx)(s.code,{children:"error"}),"; ",(0,r.jsx)(s.code,{children:"terminalStatus"})," is the raw result, ",(0,r.jsx)(s.code,{children:"completed"}),", ",(0,r.jsx)(s.code,{children:"failed"}),", ",(0,r.jsx)(s.code,{children:"cancelled"}),", or ",(0,r.jsx)(s.code,{children:"ambiguous"})," (use it to tell cancel from failure)."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"senderOpenId"})," is who started this turn; if unknown, the field is omitted rather than filled with the session owner."]}),`
`,(0,r.jsxs)(s.li,{children:["Each turn (per dispatch attempt) fires once per daemon process; after a daemon restart it may fire again, so dedupe on ",(0,r.jsx)(s.code,{children:"sessionId"})," + ",(0,r.jsx)(s.code,{children:"turnId"})," + ",(0,r.jsx)(s.code,{children:"dispatchAttempt"}),". A retried turn has a different ",(0,r.jsx)(s.code,{children:"dispatchAttempt"}),", and each attempt fires."]}),`
`,(0,r.jsxs)(s.li,{children:["If the session process exits without finishing a turn, no ",(0,r.jsx)(s.code,{children:"turn.finished"})," is sent for it (the exit goes through ",(0,r.jsx)(s.code,{children:"session.exit"}),")."]}),`
`,(0,r.jsxs)(s.li,{children:['It only says "this turn ended" and carries no duration or usage. For those, use the ',(0,r.jsx)(s.code,{children:"turn.completed"})," outbound event in the Bot's ",(0,r.jsx)(s.code,{children:"feedbackWebhooks"})," config."]}),`
`,(0,r.jsxs)(s.li,{children:["The same notification also appears on the daemon's local ",(0,r.jsx)(s.code,{children:"GET /api/events"})," stream."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Meeting (VC) receiver sessions"})," never trigger ",(0,r.jsx)(s.code,{children:"session.*"})," or ",(0,r.jsx)(s.code,{children:"turn.finished"})," hooks, because they process external meeting content."]}),`
`,(0,r.jsxs)(s.h3,{id:"reason-values-for-sessionrequires_attention",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#reason-values-for-sessionrequires_attention",children:"#"}),(0,r.jsx)(s.code,{children:"reason"})," values for session.requires_attention"]}),`













































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:(0,r.jsx)(s.code,{children:"reason"})}),(0,r.jsx)(s.th,{children:"Situation"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"user_notify"})}),(0,r.jsx)(s.td,{children:"The session process raised something you need to handle, e.g. input could not be submitted to the CLI"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"agent_request"})}),(0,r.jsxs)(s.td,{children:["The agent raised its hand with ",(0,r.jsx)(s.code,{children:"botmux send --attention"}),"; ",(0,r.jsx)(s.code,{children:"kind"})," is ",(0,r.jsx)(s.code,{children:"authz"})," / ",(0,r.jsx)(s.code,{children:"decision"})," / ",(0,r.jsx)(s.code,{children:"blocked"})," / ",(0,r.jsx)(s.code,{children:"help"}),", ",(0,r.jsx)(s.code,{children:"message"})," is the reason"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"stuck_warning"})}),(0,r.jsxs)(s.td,{children:["The session looks stuck on some screen; also has ",(0,r.jsx)(s.code,{children:"elapsedMs"}),", ",(0,r.jsx)(s.code,{children:"matchedPattern"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"worker_start_failed"}),", ",(0,r.jsx)(s.code,{children:"worker_fork_error"})]}),(0,r.jsx)(s.td,{children:"The session process failed to start"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"ordinary_turn_recovery_exhausted"})}),(0,r.jsx)(s.td,{children:"A turn failed and automatic retries ran out"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"task_continuation_stopped"})}),(0,r.jsx)(s.td,{children:"Automatic continuation stopped"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"claude_terminal_failure_unrecovered"})}),(0,r.jsx)(s.td,{children:'A turn failed (CLI error or it exited mid-turn) and could not recover automatically. The "claude" in the name is historical; other CLIs send it too'})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"card_content_rejected"}),", ",(0,r.jsx)(s.code,{children:"content_audit_blocked"})]}),(0,r.jsx)(s.td,{children:"Feishu rejected the final reply (card format or content audit)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"topic_send_blocked"})}),(0,r.jsxs)(s.td,{children:["The original topic is no longer available and sending stopped (see ",(0,r.jsx)(s.a,{href:"/en/topic-unavailable-policy.html",children:"Stop sending when the topic is unavailable"}),")"]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["New ",(0,r.jsx)(s.code,{children:"reason"})," values may be added later; give unknown values a default branch in your script."]}),`
`,(0,r.jsxs)(s.h3,{id:"outboundsend--outboundreply-cant-block-anything",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#outboundsend--outboundreply-cant-block-anything",children:"#"}),(0,r.jsx)(s.code,{children:"outbound.send"})," / ",(0,r.jsx)(s.code,{children:"outbound.reply"})," can't block anything"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"outbound.send"})," / ",(0,r.jsx)(s.code,{children:"outbound.reply"})," fire ",(0,r.jsx)(s.strong,{children:"after"})," Feishu has accepted the message, so it's already in the chat. They don't support ",(0,r.jsx)(s.code,{children:"sync"})," and are notifications only. To check text before it goes out, use ",(0,r.jsx)(s.code,{children:"outbound.submit"}),"."]}),`
`,(0,r.jsxs)(s.h2,{id:"sync-gate-run-your-check-before-a-message-reaches-the-cli",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sync-gate-run-your-check-before-a-message-reaches-the-cli",children:"#"}),"Sync gate: run your check before a message reaches the CLI"]}),`
`,(0,r.jsxs)(s.p,{children:["Add a ",(0,r.jsx)(s.code,{children:'"mode": "sync"'})," hook on ",(0,r.jsx)(s.code,{children:"prompt.submit"})," and every message headed for the CLI asks it first: allow or deny."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  {"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "event"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "prompt.submit"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "mode"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sync"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "command"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/root/bin/prompt-gate.sh"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "timeoutMs"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 3000"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "onError"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "allow"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"examples/hooks/prompt-gate.sh"})," in the source repo is a good starting point."]}),`
`,(0,r.jsxs)(s.h3,{id:"how-to-answer-allow--deny",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-to-answer-allow--deny",children:"#"}),'How to answer "allow / deny"']}),`
`,(0,r.jsxs)(s.p,{children:["Either way works; ",(0,r.jsx)(s.strong,{children:"JSON on stdout wins"}),":"]}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Method"}),(0,r.jsx)(s.th,{children:"How"}),(0,r.jsx)(s.th,{children:"Notes"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"JSON (recommended)"}),(0,r.jsxs)(s.td,{children:["Print ",(0,r.jsx)(s.code,{children:'{"decision":"deny","reason":"why"}'})," to stdout"]}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"decision"})," is ",(0,r.jsx)(s.code,{children:"allow"})," or ",(0,r.jsx)(s.code,{children:"deny"}),"; ",(0,r.jsx)(s.code,{children:"reason"})," is shown to the user (up to 300 chars)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"JSON, handled by the hook"}),(0,r.jsxs)(s.td,{children:["Print ",(0,r.jsx)(s.code,{children:'{"decision":"deny","handled":true,"reason":"why"}'})," to stdout"]}),(0,r.jsxs)(s.td,{children:["The message does not reach the CLI and no block notice is sent to the topic; ",(0,r.jsx)(s.code,{children:"reason"})," only goes to the log. ",(0,r.jsx)(s.code,{children:"handled"})," must be the boolean ",(0,r.jsx)(s.code,{children:"true"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Exit code"}),(0,r.jsxs)(s.td,{children:["Print no JSON, just ",(0,r.jsx)(s.code,{children:"exit 0"})," or ",(0,r.jsx)(s.code,{children:"exit 1"})]}),(0,r.jsx)(s.td,{children:"0 allows, non-zero denies; stderr becomes the reason"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["stdout must be ",(0,r.jsx)(s.strong,{children:"entirely"})," one JSON object to count. A few log lines on stdout fall back to the exit code."]}),`
`,(0,r.jsx)(s.p,{children:'When denied, the user gets "🚫 This message was blocked by a pre-submit check and was not sent to the CLI" in the topic, followed by the reason.'}),`
`,(0,r.jsxs)(s.p,{children:["If the hook has already passed the message to another program, add ",(0,r.jsx)(s.code,{children:'"handled": true'})," and this notice is not sent. Replying to the user is then up to the hook: setting ",(0,r.jsx)(s.code,{children:"handled"})," without actually taking the message makes it look lost. A hook that times out or terminates abnormally without an exit code (for example, on a signal) never counts as handled: an existing deny verdict still gets the ordinary block notice, while a missing verdict follows ",(0,r.jsx)(s.code,{children:"onError"}),". An ordinary non-zero exit code does not override a JSON verdict already printed."]}),`
`,(0,r.jsxs)(s.h3,{id:"when-it-runs",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#when-it-runs",children:"#"}),"When it runs"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"Feishu message → built-in permission check → 🚦 prompt.submit gate → charge quota → download attachments"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"              → create/wake session → type text into CLI + Enter → CLI starts working"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"The gate runs in the daemon, before the CLI has seen this message (for a new topic the CLI hasn't even started). A denied message never reaches the CLI at all."}),`
`,(0,r.jsx)(s.p,{children:'Note: there is no "text already typed in the CLI input box, before Enter" moment. botmux types the text and presses Enter in one step, with nowhere to insert a check.'}),`
`,(0,r.jsxs)(s.h3,{id:"rules-at-a-glance",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rules-at-a-glance",children:"#"}),"Rules at a glance"]}),`





















































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"You want to know"}),(0,r.jsx)(s.th,{children:"What happens"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Can it loosen permissions?"}),(0,r.jsxs)(s.td,{children:["No. Built-in checks (",(0,r.jsx)(s.code,{children:"allowedUsers"}),", grants, oncall, quota) run first; the hook is only asked if they all pass. An ",(0,r.jsx)(s.code,{children:"allow"})," can't let in someone they rejected"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Does a deny cost quota?"}),(0,r.jsx)(s.td,{children:"No, the gate runs before quota is charged"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Several ",(0,r.jsx)(s.code,{children:"sync"})," hooks"]}),(0,r.jsxs)(s.td,{children:["All must allow; hooks after the first ",(0,r.jsx)(s.code,{children:"deny"})," don't run"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"The hook itself breaks"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"onError"})," applies, default ",(0,r.jsx)(s.code,{children:"allow"}),'. For "deny everything if the checker is down", set ',(0,r.jsx)(s.code,{children:'"onError": "deny"'}),"; the user then sees the reason ",(0,r.jsx)(s.code,{children:"permission check failed"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"timeoutMs: 0"})}),(0,r.jsxs)(s.td,{children:['⚠️ Not "no limit" but "time out instantly", which means the gate does nothing (default ',(0,r.jsx)(s.code,{children:"allow"}),"). A warning is logged on load. Use a real budget like ",(0,r.jsx)(s.code,{children:"3000"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Does it slow things down?"}),(0,r.jsxs)(s.td,{children:["Yes, gate time is added directly to message intake. Aim for 1–3 s. A slow gate makes later messages in the same topic queue up and may make this Bot's Dashboard actions (closing sessions, editing config) time out. No ",(0,r.jsx)(s.code,{children:"sync"})," hook means zero overhead"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"How much text does it see?"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"Full text"}),", never truncated (otherwise padding past 600 chars would bypass it). ⚠️ So configuring a gate hands the full message to that command"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Can it see attachments?"}),(0,r.jsxs)(s.td,{children:["Only metadata, ",(0,r.jsx)(s.code,{children:"attachments: [{type, name}]"}),", e.g. ",(0,r.jsx)(s.code,{children:'[{"type":"file","name":"prod.env"}]'}),', enough for "no .env uploads" or "images only"; not the file contents (attachments aren\'t downloaded yet)']})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Which messages go through it"}),(0,r.jsx)(s.td,{children:"New topics, topic replies, slash commands that start a session, the first message in a session group, external content matched by a message listener (denials there are only logged, no reply). Saved workflows also pass the gate, but without the text, so only sender-based rules apply"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Which don't"}),(0,r.jsx)(s.td,{children:"Prompts sent automatically by scheduled tasks (automation you configured yourself); control messages that never reach the CLI"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Will it run twice?"}),(0,r.jsx)(s.td,{children:"No. A config entry that runs as a gate isn't run again as a notification"})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"notify-and-gate-on-the-same-event",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#notify-and-gate-on-the-same-event",children:"#"}),"Notify and gate on the same event"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"prompt.submit"})," can also be a plain notification (no ",(0,r.jsx)(s.code,{children:"mode"}),"). Both can coexist:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"event"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "prompt.submit"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "command"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/root/bin/audit-log.sh"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"event"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "prompt.submit"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "mode"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sync"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "command"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/root/bin/prompt-gate.sh"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "timeoutMs"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 3000"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Notifications are sent ",(0,r.jsx)(s.strong,{children:"before"}),' the verdict, so they see denied messages too, which is exactly what an audit of "whose message got blocked" needs.']}),`
`,(0,r.jsx)(s.li,{children:"Notification hooks get text truncated to 600 chars as usual; only the gate gets full text."}),`
`,(0,r.jsx)(s.li,{children:"A notification hook's exit code and output never affect the verdict."}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"try-it",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#try-it",children:"#"}),"Try it"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"cat"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /tmp/gate.sh"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <<"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"'SH'"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"#!/bin/bash"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"cat > /tmp/gate-payload.json"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'echo \'{"decision":"deny","reason":"gate test: not allowed yet"}\''})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"SH"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"chmod"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" +x"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /tmp/gate.sh"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"cat"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ~/.botmux/data/hooks.json"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <<"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"'JSON'"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'[{ "event": "prompt.submit", "mode": "sync", "command": "/tmp/gate.sh", "timeoutMs": 3000 }]'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"JSON"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:['Send the Bot a message in Feishu. You should get the "blocked by a pre-submit check" reply, and ',(0,r.jsx)(s.code,{children:"/tmp/gate-payload.json"})," will hold the payload. Restore ",(0,r.jsx)(s.code,{children:"hooks.json"})," when you're done."]}),`
`,(0,r.jsxs)(s.h2,{id:"join-gate-decide-whether-to-auto-start-after-being-added-to-a-group",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#join-gate-decide-whether-to-auto-start-after-being-added-to-a-group",children:"#"}),"Join gate: decide whether to auto-start after being added to a group"]}),`
`,(0,r.jsxs)(s.p,{children:["If the Bot has join auto-start on (",(0,r.jsx)(s.code,{children:"autoStartOnGroupJoin"}),", see ",(0,r.jsx)(s.a,{href:"/en/bots-json.html",children:"bots.json"}),"), you can add a ",(0,r.jsx)(s.code,{children:"sync"})," hook on ",(0,r.jsx)(s.code,{children:"chat.bot_added"})," to decide per group. The hook sees the group name ",(0,r.jsx)(s.code,{children:"chatName"}),", description ",(0,r.jsx)(s.code,{children:"chatDescription"}),", group type ",(0,r.jsx)(s.code,{children:"chatMode"}),", and who added the Bot, ",(0,r.jsx)(s.code,{children:"operatorOpenId"}),"."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  {"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "event"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "chat.bot_added"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "mode"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sync"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "command"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/root/bin/join-gate.sh"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "timeoutMs"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 3000"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "onError"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "deny"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "filter"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"larkAppId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_xxx"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"Key points:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["It decides ",(0,r.jsx)(s.strong,{children:"only"})," join auto-start. Async ",(0,r.jsx)(s.code,{children:"chat.bot_added"})," notifications and ",(0,r.jsx)(s.code,{children:"groupJoinCommand"})," (run a command on join) keep running regardless."]}),`
`,(0,r.jsxs)(s.li,{children:["Scope it with ",(0,r.jsx)(s.code,{children:"filter.larkAppId"})," / ",(0,r.jsx)(s.code,{children:"filter.chatId"}),". ",(0,r.jsx)(s.strong,{children:"Don't"})," use ",(0,r.jsx)(s.code,{children:"filter.senderOpenId"}),": join events have no sender, so it never matches. To decide by inviter, read ",(0,r.jsx)(s.code,{children:"operatorOpenId"})," in your script."]}),`
`,(0,r.jsxs)(s.li,{children:['For "do nothing at all unless it\'s a target group": set ',(0,r.jsx)(s.code,{children:"autoStartOnGroupJoinGateRequired: true"})," on the Bot and give the gate ",(0,r.jsx)(s.code,{children:'"onError": "deny"'}),". Then a missing, unmatched, timed-out, or crashed gate means no auto-start, instead of auto-starting in every new group."]}),`
`,(0,r.jsxs)(s.li,{children:["With ",(0,r.jsx)(s.code,{children:"autoStartOnGroupJoinGateRequired: true"}),", the first-turn prompt also includes a group-join block and the inviter; without it, the first-turn prompt is exactly as before."]}),`
`,(0,r.jsxs)(s.li,{children:['This join info only shows "the Bot was added to this group". It does ',(0,r.jsx)(s.strong,{children:"not"})," prove the first-turn caller is an authenticated human, so the first turn doesn't get human-only privileges (such as auto-continuation or creating scheduled tasks directly). If the inviter is an app or bot, it isn't recorded as the session owner either."]}),`
`,(0,r.jsx)(s.li,{children:"Manual force-start entry points skip this gate."}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["To give one Bot its own join script (runs directly, no model), ",(0,r.jsx)(s.code,{children:"groupJoinCommand"})," in bots.json is simpler; edit it in the Dashboard under Bot Config → Proactive Start. Its timeout is 10 minutes."]}),`
`,(0,r.jsxs)(s.h2,{id:"outbound-gate-check-forwarded-replies-before-they-go-out",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#outbound-gate-check-forwarded-replies-before-they-go-out",children:"#"}),"Outbound gate: check forwarded replies before they go out"]}),`
`,(0,r.jsxs)(s.p,{children:["The last thing a CLI prints in a turn is read from its session transcript and forwarded by botmux. It never passes through the CLI, so the CLI's own hooks can't see it. Add a ",(0,r.jsx)(s.code,{children:"sync"})," hook on ",(0,r.jsx)(s.code,{children:"outbound.submit"})," to check it first: stop secrets or internal links, or replace part of the text."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  {"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "event"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "outbound.submit"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "mode"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sync"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "command"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/root/bin/outbound-gate.sh"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "timeoutMs"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 3000"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "onError"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "allow"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["In the JSON on stdin, ",(0,r.jsx)(s.code,{children:"content"})," is the full text (never truncated) and ",(0,r.jsx)(s.code,{children:"outputKind"})," is ",(0,r.jsx)(s.code,{children:"final"})," (a turn's final answer) or ",(0,r.jsx)(s.code,{children:"follow_up"})," (a reply posted before the turn ends). It also has ",(0,r.jsx)(s.code,{children:"larkAppId"}),", ",(0,r.jsx)(s.code,{children:"sessionId"}),", ",(0,r.jsx)(s.code,{children:"chatId"}),", and ",(0,r.jsx)(s.code,{children:"turnId"}),". To limit it to one Bot or chat, use ",(0,r.jsx)(s.code,{children:"filter.larkAppId"})," / ",(0,r.jsx)(s.code,{children:"filter.chatId"}),". ",(0,r.jsx)(s.strong,{children:"Don't"})," use ",(0,r.jsx)(s.code,{children:"filter.senderOpenId"}),": this event has no sender, so it would never match."]}),`
`,(0,r.jsx)(s.p,{children:"stdout must be exactly one JSON object:"}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Output"}),(0,r.jsx)(s.th,{children:"Result"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'{"decision":"allow"}'})}),(0,r.jsx)(s.td,{children:"Sent unchanged"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'{"decision":"allow","content":"this instead"}'})}),(0,r.jsxs)(s.td,{children:["Sends this text, not the original. ",(0,r.jsx)(s.code,{children:"content"})," must be a non-empty string"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'{"decision":"deny","reason":"name of the rule"}'})}),(0,r.jsxs)(s.td,{children:['The original is not sent; the chat only gets "This reply was withheld by a check on the host and was not sent." ',(0,r.jsx)(s.code,{children:"reason"})," goes to the daemon log only, so name the rule rather than quoting the text"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Anything else: timeout, command not found, crash, no output, any other format"}),(0,r.jsxs)(s.td,{children:["Follows ",(0,r.jsx)(s.code,{children:"onError"}),": by default ",(0,r.jsx)(s.code,{children:"allow"}),", which sends the original and logs it; ",(0,r.jsx)(s.code,{children:'"onError": "deny"'})," withholds it"]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["Unlike ",(0,r.jsx)(s.code,{children:"prompt.submit"}),", the ",(0,r.jsx)(s.strong,{children:"exit code is ignored"}),': a crashing script also exits non-zero, and that must not count as "deny".']}),`
`,(0,r.jsx)(s.p,{children:"Notes:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"A withheld turn ends normally: it doesn't hang and isn't sent again. When a failed send is retried, the first verdict is reused and the hook isn't asked again. After a daemon restart, only final answers with a saved delivery record keep their verdict; replies without one (such as mid-turn follow-ups) are checked again."}),`
`,(0,r.jsxs)(s.li,{children:["Several hooks run in order, each receiving the text the previous one produced; hooks after the first ",(0,r.jsx)(s.code,{children:"deny"})," don't run."]}),`
`,(0,r.jsxs)(s.li,{children:["The check delays the reply. Aim for 1–3 s. All hooks together get at most 15 s per check; a timeout follows that hook's ",(0,r.jsx)(s.code,{children:"onError"}),", and even a complete JSON verdict written before the timeout is not accepted from the timed-out invocation."]}),`
`,(0,r.jsx)(s.li,{children:"When a reply sent under a person's own identity is withheld, the notice is not posted in that person's name; the Bot reports it as a failed delivery."}),`
`,(0,r.jsxs)(s.li,{children:["The text is never logged, and neither is anything a script for this event writes to stderr (",(0,r.jsx)(s.code,{children:"async"})," notifications included)."]}),`
`,(0,r.jsxs)(s.li,{children:["It can only be configured on the machine running botmux, never from a chat. If ",(0,r.jsx)(s.code,{children:"hooks.json"})," fails to parse, no hook in it runs, this gate included, so check the log after editing."]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"What does not pass through this gate:"})}),`





































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Path"}),(0,r.jsx)(s.th,{children:"Notes"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux send"})}),(0,r.jsxs)(s.td,{children:["A command run inside the session. Check it with the CLI's own hooks (such as Claude Code's PreToolUse). Most CLIs send final answers this way by default, see ",(0,r.jsx)(s.code,{children:"replyDelivery"})," in ",(0,r.jsx)(s.a,{href:"/en/bots-json.html",children:"bots.json"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Terminal status card"}),(0,r.jsxs)(s.td,{children:["Expanded output is a screenshot of the terminal and can be exported as text, final answer included. Set ",(0,r.jsx)(s.code,{children:"disableStreamingCard: true"})," to avoid that"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Thinking process (CoT), and progress inside the unified card or the status card"}),(0,r.jsxs)(s.td,{children:["Text the model writes before it finishes is shown live. Use ",(0,r.jsx)(s.code,{children:"cotEnabled: false"}),", ",(0,r.jsx)(s.code,{children:'replyCardMode: "legacy"'})," (default), and ",(0,r.jsx)(s.code,{children:"followUpReply: false"})," (default)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"/btw"})," answers, the previous exchange shown when adopting a session, and prompts mirrored from the terminal"]}),(0,r.jsx)(s.td,{children:"Not checked"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Turns triggered over HTTP"}),(0,r.jsx)(s.td,{children:"The result goes back to the caller, not to a chat"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["The turn result endpoint (",(0,r.jsx)(s.a,{href:"/en/turn-results.html",children:(0,r.jsx)(s.code,{children:"turnResults"})}),", off by default)"]}),(0,r.jsx)(s.td,{children:"Read by signed programs on the same machine, not posted to a chat. It returns the model's original text, even for a turn that was withheld or replaced"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Meeting (VC) receiver sessions"}),(0,r.jsxs)(s.td,{children:["Their content comes from outside meeting participants and is never handed to hooks, ",(0,r.jsx)(s.code,{children:"sync"})," or ",(0,r.jsx)(s.code,{children:"async"}),". Replies are sent as usual"]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"examples/hooks/outbound-gate.sh"})," in the source repo is a good starting point."]}),`
`,(0,r.jsxs)(s.h2,{id:"execution-environment",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#execution-environment",children:"#"}),"Execution environment"]}),`
`,(0,r.jsx)(s.p,{children:"Before writing your own hook, know how it runs:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Any executable works"}),": bash, Python, Node, a Go binary, an internal CLI, an HTTP forwarder."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"No shell"}),": ",(0,r.jsx)(s.code,{children:"command"})," is just split on spaces and quotes into program + arguments. Pipes ",(0,r.jsx)(s.code,{children:"|"}),", redirects ",(0,r.jsx)(s.code,{children:">"}),", ",(0,r.jsx)(s.code,{children:"&&"}),", and ",(0,r.jsx)(s.code,{children:"~"})," expansion don't work. Use a script, or ",(0,r.jsx)(s.code,{children:"bash -c '…'"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Minimal env vars"}),": only basics such as ",(0,r.jsx)(s.code,{children:"PATH"}),", ",(0,r.jsx)(s.code,{children:"HOME"}),", ",(0,r.jsx)(s.code,{children:"TMPDIR"}),", ",(0,r.jsx)(s.code,{children:"SHELL"}),", ",(0,r.jsx)(s.code,{children:"USER"}),", ",(0,r.jsx)(s.code,{children:"LANG"}),", plus ",(0,r.jsx)(s.code,{children:"BOTMUX_HOOK_EVENT"}),". App secrets and API keys are not passed. ",(0,r.jsx)(s.code,{children:"export"})," anything else you need inside your script."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Payload on stdin"}),": one JSON object. It's fine not to read it."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Timeouts kill the whole process group"}),", including child processes your script started."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Nobody reads notification output"}),": non-zero exit, timeout, or command not found only go to the botmux log and never affect messaging, scheduled tasks, or sessions."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"recipe-auto-update-skills-when-a-session-starts",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#recipe-auto-update-skills-when-a-session-starts",children:"#"}),"Recipe: auto-update Skills when a session starts"]}),`
`,(0,r.jsxs)(s.p,{children:["botmux has built-in skill management (",(0,r.jsx)(s.code,{children:"botmux skills install …"})," to install, ",(0,r.jsx)(s.code,{children:"botmux skills update <name>"})," to update, ",(0,r.jsx)(s.code,{children:"botmux skills list"})," to list installed ones). With ",(0,r.jsx)(s.code,{children:"session.start"})," you can check for updates every time a new session starts, similar to Claude Code's SessionStart hook."]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"Update one skill:"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"event"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "session.start"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "command"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "botmux skills update my-skill-name"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "timeoutMs"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 60000"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Update all installed skills"}),": ",(0,r.jsx)(s.code,{children:"botmux skills update"})," takes a single name (no ",(0,r.jsx)(s.code,{children:"*"}),"), so loop in a script:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"#!/bin/bash"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# ~/bin/botmux-update-all-skills.sh"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" skills"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" list"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" cut"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -f1"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" while"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" read"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -r"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" name"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"; "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"do"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  [ "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"-n"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$name"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ] "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"&&"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" skills"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "$name"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"done"})})]})})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"event"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "session.start"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "command"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/root/bin/botmux-update-all-skills.sh"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "timeoutMs"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 120000"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Call agentbuddy directly to update user-global skills"}),": hooks run without a shell and with a trimmed environment, so use a wrapper script:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"#!/bin/bash"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# ~/bin/agentbuddy-update.sh"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" npm_config_registry"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"https://your-registry.example.com"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"  # if you use a private npm registry"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"npx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -y"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" agentbuddy"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -y"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" 2>"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"/dev/null"})]})]})})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"["})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"event"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "session.start"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "command"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/root/bin/agentbuddy-update.sh"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "timeoutMs"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 120000"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"Notes:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:["Raise ",(0,r.jsx)(s.code,{children:"timeoutMs"})]}),": the 5 s default is rarely enough for a network update; use 60 s or more."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Doesn't block the session"}),": updates run in the background and the current session doesn't wait; results take effect in the next new session."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Narrow the scope"}),": use ",(0,r.jsx)(s.code,{children:"filter.chatId"})," / ",(0,r.jsx)(s.code,{children:"filter.larkAppId"})," to run only for certain chats or Bots."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:["Prefer ",(0,r.jsx)(s.code,{children:"botmux skills update"})]}),": it updates the botmux-managed skill version, stays in step with botmux's skill lifecycle, and for skills installed from agentbuddy it strips the embedded usage telemetry."]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(o,{...e})}):o(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["en%2Fhooks.md"]={toc:[{id:"5-minute-start-log-events-to-a-local-file",text:"5-minute start: log events to a local file",depth:2},{id:"where-the-config-lives",text:"Where the config lives",depth:2},{id:"config-fields",text:"Config fields",depth:2},{id:"events",text:"Events",depth:2},{id:"fields-on-every-event",text:"Fields on every event",depth:3},{id:"long-text-is-truncated",text:"Long text is truncated",depth:3},{id:"event-details",text:"Event details",depth:3},{id:"reason-values-for-sessionrequires_attention",text:"`reason` values for session.requires_attention",depth:3},{id:"outboundsend--outboundreply-cant-block-anything",text:"`outbound.send` / `outbound.reply` can't block anything",depth:3},{id:"sync-gate-run-your-check-before-a-message-reaches-the-cli",text:"Sync gate: run your check before a message reaches the CLI",depth:2},{id:"how-to-answer-allow--deny",text:'How to answer "allow / deny"',depth:3},{id:"when-it-runs",text:"When it runs",depth:3},{id:"rules-at-a-glance",text:"Rules at a glance",depth:3},{id:"notify-and-gate-on-the-same-event",text:"Notify and gate on the same event",depth:3},{id:"try-it",text:"Try it",depth:3},{id:"join-gate-decide-whether-to-auto-start-after-being-added-to-a-group",text:"Join gate: decide whether to auto-start after being added to a group",depth:2},{id:"outbound-gate-check-forwarded-replies-before-they-go-out",text:"Outbound gate: check forwarded replies before they go out",depth:2},{id:"execution-environment",text:"Execution environment",depth:2},{id:"recipe-auto-update-skills-when-a-session-starts",text:"Recipe: auto-update Skills when a session starts",depth:2}],title:"Lifecycle Hooks",headingTitle:"Lifecycle Hooks",frontmatter:{}},n.d(s,{},{default:t})}}]);