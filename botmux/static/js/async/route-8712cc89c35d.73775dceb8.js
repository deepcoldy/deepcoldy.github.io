"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["xg"],{qy(e,s,t){t.N(s);var i=t.r("A"),n=t.r("R");function o(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"stop-sending-when-the-topic-is-unavailable",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#stop-sending-when-the-topic-is-unavailable",children:"#"}),"Stop sending when the topic is unavailable"]}),`
`,(0,i.jsx)(s.p,{children:"While the AI is working in a topic, someone may withdraw the original topic message. By default, Botmux keeps its existing delivery rules: for example, if the quoted message was withdrawn, the reply is posted to the top level of the chat instead."}),`
`,(0,i.jsxs)(s.p,{children:['If you don\'t want replies to "move somewhere else", turn on the ',(0,i.jsx)(s.strong,{children:"Stop sending"})," policy for the bot. Before each send, Botmux checks that the original topic still exists. If it is gone or can't be verified, nothing is sent, and nothing is redirected."]}),`
`,(0,i.jsxs)(s.h2,{id:"how-to-turn-it-on",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-to-turn-it-on",children:"#"}),"How to turn it on"]}),`
`,(0,i.jsx)(s.p,{children:"Pick one:"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Dashboard"}),": open ",(0,i.jsx)(s.strong,{children:"Bot Config"}),", select the bot, and in the ",(0,i.jsx)(s.strong,{children:"Reply Delivery"})," section set ",(0,i.jsx)(s.strong,{children:"When the original topic is unavailable"})," to ",(0,i.jsx)(s.strong,{children:"Stop sending"}),". It takes effect as soon as you save."]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Slash command"}),": send this to the bot in Feishu:"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"sh",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"/botconfig"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" topicUnavailablePolicy"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" stop"})]})})})}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"To go back to the default, run either of these:"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"sh",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"/botconfig"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" topicUnavailablePolicy"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" legacy"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"/botconfig"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" unset"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" topicUnavailablePolicy"})]})]})})}),`
`,(0,i.jsxs)(s.p,{children:["The setting is per bot and is stored as the ",(0,i.jsx)(s.code,{children:"topicUnavailablePolicy"})," field of that bot in ",(0,i.jsx)(s.code,{children:"bots.json"}),"."]}),`
`,(0,i.jsxs)(s.h2,{id:"the-two-policies",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#the-two-policies",children:"#"}),"The two policies"]}),`




















`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"Policy"}),(0,i.jsx)(s.th,{children:"Shown in Dashboard"}),(0,i.jsx)(s.th,{children:"Behavior"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"legacy"})," (default)"]}),(0,i.jsx)(s.td,{children:"Default"}),(0,i.jsx)(s.td,{children:"Keeps the existing delivery rules with no extra topic lookup. Existing fallbacks, such as a withdrawn quote, still post to the chat's top level."})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"stop"})}),(0,i.jsx)(s.td,{children:"Stop sending"}),(0,i.jsx)(s.td,{children:"Looks up the original topic before sending. If it is withdrawn or can't be verified, sending stops. It never redirects to the top level, another chat, or a new topic."})]})]})]}),`
`,(0,i.jsxs)(s.h2,{id:"what-gets-checked",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#what-gets-checked",children:"#"}),"What gets checked"]}),`
`,(0,i.jsxs)(s.p,{children:["With ",(0,i.jsx)(s.code,{children:"stop"})," on, these sends check the original topic first:"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"botmux send"})," run by the AI inside a session, and the automatic final reply at the end of a turn"]}),`
`,(0,i.jsxs)(s.li,{children:["An explicit destination topic given with ",(0,i.jsx)(s.code,{children:"--into"})," is checked too"]}),`
`,(0,i.jsxs)(s.li,{children:["Explicitly sending to the chat's top level or another topic ",(0,i.jsx)(s.strong,{children:"still checks the original topic"})," first, so it can't be used as a workaround"]}),`
`,(0,i.jsx)(s.li,{children:"Updating a card or message that was already sent (for example, a streaming card refresh) checks the topic it lives in"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"No extra lookup happens when:"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"A broadcast has no source topic, so there is nothing to check"}),`
`,(0,i.jsx)(s.li,{children:"A message that was already delivered is replayed: the earlier receipt is reused, with no new lookup and no resend"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"what-you-see-when-a-send-is-blocked",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#what-you-see-when-a-send-is-blocked",children:"#"}),"What you see when a send is blocked"]}),`




















`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"Error code"}),(0,i.jsx)(s.th,{children:"Meaning"}),(0,i.jsx)(s.th,{children:"What to do"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"TOPIC_SEND_BLOCKED"})}),(0,i.jsxs)(s.td,{children:["The original topic was withdrawn (including Feishu error code ",(0,i.jsx)(s.code,{children:"230011"}),")"]}),(0,i.jsx)(s.td,{children:"Don't retry, and don't send it somewhere else"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"TOPIC_SEND_CHECK_FAILED"})}),(0,i.jsx)(s.td,{children:"The lookup failed, or the message status couldn't be confirmed"}),(0,i.jsx)(s.td,{children:"You can retry the lookup on the same topic later. It doesn't mean the topic is gone, and it is not permission to send elsewhere"})]})]})]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["On the command line you get ",(0,i.jsx)(s.code,{children:"botmux send refused: …"})," and exit code ",(0,i.jsx)(s.code,{children:"2"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:["When the automatic final reply hits ",(0,i.jsx)(s.code,{children:"TOPIC_SEND_BLOCKED"}),", retries stop immediately and the reply stays undelivered. Since the original topic can't receive a notice, Botmux puts the session in the Dashboard's ",(0,i.jsx)(s.strong,{children:"Needs You"})," column with the reason. No notice is posted to any other conversation."]}),`
`,(0,i.jsxs)(s.li,{children:["A ",(0,i.jsx)(s.code,{children:"session.requires_attention"})," event (reason ",(0,i.jsx)(s.code,{children:"topic_send_blocked"}),") also fires, so you can forward it to your own channel with ",(0,i.jsx)(s.a,{href:"/en/hooks.html",children:"Hooks"}),"."]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"good-to-know",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#good-to-know",children:"#"}),"Good to know"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"This policy only decides whether to send. It doesn't cancel a running task, and it doesn't mean the original task content should be deleted."}),`
`,(0,i.jsx)(s.li,{children:'Lookups are cached briefly: within one send, a successful "available" result is reused for at most 1 second. Failed or unknown results are never cached.'}),`
`,(0,i.jsxs)(s.li,{children:["Even if the pre-send check passes, if Feishu reports at send time that the quoted message was withdrawn, ",(0,i.jsx)(s.code,{children:"stop"})," mode still stops instead of falling back to the chat's top level."]}),`
`]})]})}function r(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(o,{...e})}):o(e)}r.__RSPRESS_PAGE_META={},r.__RSPRESS_PAGE_META["en%2Ftopic-unavailable-policy.md"]={toc:[{id:"how-to-turn-it-on",text:"How to turn it on",depth:2},{id:"the-two-policies",text:"The two policies",depth:2},{id:"what-gets-checked",text:"What gets checked",depth:2},{id:"what-you-see-when-a-send-is-blocked",text:"What you see when a send is blocked",depth:2},{id:"good-to-know",text:"Good to know",depth:2}],title:"Stop sending when the topic is unavailable",headingTitle:"Stop sending when the topic is unavailable",frontmatter:{}},t.d(s,{},{default:r})}}]);