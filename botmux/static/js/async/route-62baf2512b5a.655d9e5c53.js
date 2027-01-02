"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["pg"],{dD(e,s,n){n.N(s);var t=n.r("A"),i=n.r("R");function r(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"mention-policy-mention-mode",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mention-policy-mention-mode",children:"#"}),"Mention Policy (",(0,t.jsx)(s.code,{children:"mention-mode"}),")"]}),`
`,(0,t.jsxs)(s.p,{children:["In group chats (regular and topic groups), the bot by default answers only messages that ",(0,t.jsx)(s.strong,{children:"explicitly @-mention it"}),". The mention policy decides when you can skip the @."]}),`
`,(0,t.jsxs)(s.p,{children:['It only decides "is this message calling this bot?" — it ',(0,t.jsx)(s.strong,{children:"does not grant permissions"}),". Skipping the @ never skips authorization: people without talk access are still blocked (see ",(0,t.jsx)(s.a,{href:"/en/permissions.html",children:"Permissions & Authorization"}),")."]}),`
`,(0,t.jsxs)(s.h2,{id:"pick-a-mode",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pick-a-mode",children:"#"}),"Pick a mode"]}),`



































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Mode"}),(0,t.jsx)(s.th,{children:"Name in the Dashboard"}),(0,t.jsx)(s.th,{children:"What it does"}),(0,t.jsx)(s.th,{children:"Good for"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"always"})," (default)"]}),(0,t.jsx)(s.td,{children:"Require @"}),(0,t.jsx)(s.td,{children:"Answers only when @-mentioned"}),(0,t.jsx)(s.td,{children:"Large groups; quietest"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"topic"})}),(0,t.jsx)(s.td,{children:"No @ inside topics"}),(0,t.jsxs)(s.td,{children:["Top-level messages still need @; replies ",(0,t.jsx)(s.strong,{children:"inside a topic this bot already handles"})," don't"]}),(0,t.jsx)(s.td,{children:"Follow-up questions in topics"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"never"})}),(0,t.jsx)(s.td,{children:"No @ anywhere"}),(0,t.jsx)(s.td,{children:"Answers anything from people with talk access, including non-@ top-level messages (which directly create or resume a session)"}),(0,t.jsx)(s.td,{children:"Dedicated groups, on-call groups"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"ambient"})}),(0,t.jsx)(s.td,{children:"No @, yield"}),(0,t.jsxs)(s.td,{children:["No @ needed, like ",(0,t.jsx)(s.code,{children:"never"})," — but if a message ",(0,t.jsx)(s.strong,{children:"@-mentions another member (person or bot) and not this bot"}),", the bot stays silent, because someone else was called"]}),(0,t.jsx)(s.td,{children:'The "default responder" in multi-bot / multi-person groups'})]})]})]}),`
`,(0,t.jsx)(s.p,{children:"Two more notes:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"@all"})," does not count as calling someone else; under ",(0,t.jsx)(s.code,{children:"ambient"})," the bot still answers."]}),`
`,(0,t.jsxs)(s.li,{children:["Under ",(0,t.jsx)(s.code,{children:"topic"}),", a reply inside a topic that only @-mentions someone else also makes the bot yield."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"how-to-set-it",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-to-set-it",children:"#"}),"How to set it"]}),`
`,(0,t.jsxs)(s.p,{children:["There are two levels, and ",(0,t.jsx)(s.strong,{children:"the per-group setting wins"}),":"]}),`




















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Level"}),(0,t.jsx)(s.th,{children:"Scope"}),(0,t.jsx)(s.th,{children:"Where to change it"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Bot default"}),(0,t.jsx)(s.td,{children:"Every group chat this bot is in (regular and topic)"}),(0,t.jsxs)(s.td,{children:["Dashboard ",(0,t.jsx)(s.strong,{children:"Bot Config → Sessions → Group reply conditions"}),", or ",(0,t.jsx)(s.code,{children:"regularGroupMentionMode"})," in ",(0,t.jsx)(s.a,{href:"/en/bots-json.html",children:"bots.json"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Single group"}),(0,t.jsx)(s.td,{children:"Only the current group"}),(0,t.jsxs)(s.td,{children:["Send ",(0,t.jsx)(s.code,{children:"/mention-mode"})," in the group (written to ",(0,t.jsx)(s.code,{children:"chatMentionModes"})," in bots.json)"]})]})]})]}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.img,{src:"/img/mention-mode-dashboard.png",alt:'The "Group reply conditions" setting in the Dashboard'})}),`
`,(0,t.jsxs)(s.h3,{id:"change-it-with-a-command-in-the-group",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#change-it-with-a-command-in-the-group",children:"#"}),"Change it with a command in the group"]}),`
`,(0,t.jsx)(s.p,{children:"Send in the group (regular and topic groups both work; in a multi-bot group, @ the specific bot):"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,t.jsxs)(s.code,{children:[(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"@bot /mention-mode status     # show the mode this group uses"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"@bot /mention-mode always"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"@bot /mention-mode topic"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"@bot /mention-mode never"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"@bot /mention-mode ambient"})})]})})}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["Viewing (",(0,t.jsx)(s.code,{children:"status"})," or no argument): talk access is enough."]}),`
`,(0,t.jsxs)(s.li,{children:["Changing: requires ",(0,t.jsx)(s.strong,{children:"operate rights"})," (owner / ",(0,t.jsx)(s.code,{children:"allowedUsers"}),")."]}),`
`,(0,t.jsx)(s.li,{children:"Changes apply immediately, affect only this group, and leave the bot default alone."}),`
`,(0,t.jsxs)(s.li,{children:['Setting a group to the same value as the bot default means "follow the default again": if the bot default changes later, this group changes too. (Exception: bots with ',(0,t.jsx)(s.code,{children:"signedChatDefaults"}),' on keep the setting as written; see "Trusted group-creation service" at the end.)']}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"which-groups-support-it",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#which-groups-support-it",children:"#"}),"Which groups support it"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"Regular groups and topic groups"})," both support it:"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"DMs: never need an @."}),`
`,(0,t.jsxs)(s.li,{children:["Topic groups: they read the same per-group mention policy (no-@ continuation inside topics, ",(0,t.jsx)(s.code,{children:"ambient"})," yielding, etc. all apply)."]}),`
`,(0,t.jsxs)(s.li,{children:["Session groups created by ",(0,t.jsx)(s.code,{children:"/group"}),": managed by the bot itself; changes are rejected."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"mode-is-always--why-does-it-still-answer-without-an-",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mode-is-always--why-does-it-still-answer-without-an-",children:"#"}),"Mode is ",(0,t.jsx)(s.code,{children:"always"})," — why does it still answer without an @?"]}),`
`,(0,t.jsx)(s.p,{children:'"Must be @-mentioned" is the default rule, but a set of parallel exceptions exists; matching any one makes the bot answer. When the bot "won\'t listen", it is almost always one of these:'}),`




























































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"#"}),(0,t.jsx)(s.th,{children:"Case"}),(0,t.jsx)(s.th,{children:"Notes"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"1"}),(0,t.jsx)(s.td,{children:"A reply continuing this bot's topic"}),(0,t.jsx)(s.td,{children:"The topic is already known to be addressed to this bot (e.g. a thread reply folded back into the group session), so it goes through"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"2"}),(0,t.jsx)(s.td,{children:"Substitute trigger"}),(0,t.jsx)(s.td,{children:'The bot has substitute mode on and the message @-mentions a person being covered (see "Substitute mode" below)'})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"3"}),(0,t.jsx)(s.td,{children:"Message listener match"}),(0,t.jsxs)(s.td,{children:["A ",(0,t.jsx)(s.a,{href:"/en/bots-json.html#message-listener",children:"listening rule"})," configured under Dashboard ",(0,t.jsx)(s.strong,{children:"Message Listener"})," matched. This ",(0,t.jsx)(s.strong,{children:"ignores the mention policy and the regular talk check"}),"; listeners have their own sender filters"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"4"}),(0,t.jsxs)(s.td,{children:["Mode is ",(0,t.jsx)(s.code,{children:"never"})]}),(0,t.jsx)(s.td,{children:"The bot default or this group is set to no @ anywhere"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"5"}),(0,t.jsxs)(s.td,{children:["Mode is ",(0,t.jsx)(s.code,{children:"ambient"})," and the message doesn't @ anyone else"]}),(0,t.jsx)(s.td,{})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"6"}),(0,t.jsxs)(s.td,{children:["Mode is ",(0,t.jsx)(s.code,{children:"topic"})," and the message is inside a topic this bot handles"]}),(0,t.jsx)(s.td,{})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"7"}),(0,t.jsx)(s.td,{children:"No-@ slash commands"}),(0,t.jsxs)(s.td,{children:["Commands listed in Dashboard ",(0,t.jsx)(s.strong,{children:"Bot Config → Sessions → Slash commands without @"})," (e.g. ",(0,t.jsx)(s.code,{children:"/solve"}),") fire when sent bare in a regular group. Only the listed commands are opened up, not the whole group"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"8"}),(0,t.jsx)(s.td,{children:"Built-in no-@ commands"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/dash"})," and ",(0,t.jsx)(s.code,{children:"/dashboard link"})," never need an @, in any group"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"9"}),(0,t.jsx)(s.td,{children:"Group manager"}),(0,t.jsxs)(s.td,{children:["This bot is the group's manager (default responder) and takes ",(0,t.jsx)(s.strong,{children:"top-level"})," non-@ messages. Turn on ",(0,t.jsx)(s.strong,{children:"Group manager (default responder)"}),' under Bot Config → Sessions first. See the "Group manager" section in ',(0,t.jsx)(s.a,{href:"/en/slash-commands.html",children:"Slash Commands"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"10"}),(0,t.jsx)(s.td,{children:"1-person-1-bot group"}),(0,t.jsx)(s.td,{children:"Only you and this bot are in the group; no @ needed by default. You can turn this off — see the next section"})]})]})]}),`
`,(0,t.jsx)(s.p,{children:"A few details:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["Except for message listeners (case 3), every case requires the sender to ",(0,t.jsx)(s.strong,{children:"have talk access"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:["Cases 7, 8 and 9 also yield to explicit naming: if the message starts by @-mentioning someone else, the bot doesn't take it. But in ",(0,t.jsx)(s.code,{children:"/solve @someone"}),", the @ after the command is an argument, so the command still fires."]}),`
`,(0,t.jsxs)(s.li,{children:["In multi-bot groups where bots shouldn't talk over each other, prefer ",(0,t.jsx)(s.code,{children:"ambient"}),": whoever is named answers."]}),`
`]}),`
`,(0,t.jsxs)(s.blockquote,{children:[`
`,(0,t.jsxs)(s.p,{children:["Tip: sent a message and forgot the @? Use Lark's ",(0,t.jsx)(s.strong,{children:"Edit"})," to add an @ to this bot — that triggers it too."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"substitute-mode-answer-when-someone-else-is--mentioned",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#substitute-mode-answer-when-someone-else-is--mentioned",children:"#"}),"Substitute mode: answer when someone else is @-mentioned"]}),`
`,(0,t.jsx)(s.p,{children:"Substitute mode makes the bot a stand-in for certain people: when someone in a group @-mentions one of them (without @-mentioning the bot), the bot answers on their behalf. It suits people who get @-mentioned with questions all the time, such as the on-call engineer or a project owner."}),`
`,(0,t.jsxs)(s.h3,{id:"turn-it-on",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#turn-it-on",children:"#"}),"Turn it on"]}),`
`,(0,t.jsxs)(s.p,{children:["In Dashboard ",(0,t.jsx)(s.strong,{children:"Bot Config → Sessions → Substitute mode"}),", turn on ",(0,t.jsx)(s.strong,{children:"Enable substitute trigger"})," and add substitute targets. Changes take effect as soon as you save."]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"You can enter an email directly. On save it is resolved to this app's Open ID; entries that fail to resolve are marked red and not saved."}),`
`,(0,t.jsxs)(s.li,{children:["You can also enter an Open ID, User ID, or Union ID. An Open ID must belong to ",(0,t.jsx)(s.strong,{children:"this bot's app"}),"; Open IDs from other apps, and people outside the app's contact visibility scope, are rejected."]}),`
`,(0,t.jsx)(s.li,{children:"Turning it on needs at least one matchable target, otherwise saving fails."}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["The sender still needs ",(0,t.jsx)(s.strong,{children:"talk access"}),"; substitute mode does not loosen permissions. To let everyone in a group ask by @-mentioning a target, combine it with ",(0,t.jsx)(s.a,{href:"/en/oncall.html",children:"On-Call Mode"}),"."]}),`
`,(0,t.jsxs)(s.h3,{id:"which-messages-trigger-it",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#which-messages-trigger-it",children:"#"}),"Which messages trigger it"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"Only text and rich-text messages where the sender typed the @ themselves. @-mentions carried in by a forwarded card or a merged forward don't count."}),`
`,(0,t.jsxs)(s.li,{children:["If the message @-mentions a target but its body starts with ",(0,t.jsx)(s.code,{children:"/"})," (a slash command), it doesn't trigger; the @ in the command is treated as an argument and the message keeps its normal routing."]}),`
`,(0,t.jsxs)(s.li,{children:["When trigger keywords are configured, the body must also contain one of them, otherwise the bot doesn't answer and the message is dropped outright — it won't fall through to any other path (existing session, no-@ modes, solo groups) (see ",(0,t.jsx)(s.code,{children:"keywords"})," below)."]}),`
`,(0,t.jsx)(s.li,{children:"Regular groups: the substitute turn goes into the group's group-scope session, and the reply is anchored to the trigger message."}),`
`,(0,t.jsx)(s.li,{children:"Topic groups: the substitute turn goes into that topic's own session (a new one is started if none exists), and the reply stays in the topic."}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"settings",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#settings",children:"#"}),"Settings"]}),`
`,(0,t.jsxs)(s.p,{children:["Each Dashboard field maps to ",(0,t.jsx)(s.code,{children:"substituteMode"})," in this bot's ",(0,t.jsx)(s.a,{href:"/en/bots-json.html",children:"bots.json"})," entry:"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,t.jsxs)(s.code,{children:[(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "substituteMode"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "enabled"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "targets"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      { "}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"openId"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ou_example"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "name"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "On-call engineer"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    ]"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "keywords"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"incident"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oncall"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "disclosure"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "prefix"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "replyMode"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "thread"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "chats"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" []"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "excludedChats"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"oc_example"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "topicGroups"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "topicActiveSessionTrigger"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "disableControlCard"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`






































































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Field"}),(0,t.jsx)(s.th,{children:"Dashboard name"}),(0,t.jsx)(s.th,{children:"Meaning"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"enabled"})}),(0,t.jsx)(s.td,{children:"Enable substitute trigger"}),(0,t.jsx)(s.td,{children:"Master switch. Turning it off keeps the targets and other settings, so you don't re-enter them next time"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"targets"})}),(0,t.jsx)(s.td,{children:"Substitute targets"}),(0,t.jsxs)(s.td,{children:["The people or bots being covered. Each entry has one of ",(0,t.jsx)(s.code,{children:"openId"})," / ",(0,t.jsx)(s.code,{children:"userId"})," / ",(0,t.jsx)(s.code,{children:"unionId"}),"; a bot can also be given by ",(0,t.jsx)(s.code,{children:"appId"})," alone (see below). ",(0,t.jsx)(s.code,{children:"name"})," is an optional display name shown to the AI"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"ignoreMentionsBetweenTargets"})}),(0,t.jsx)(s.td,{children:"Silence mutual mentions"}),(0,t.jsx)(s.td,{children:"When enabled, a human substitute target mentioning only other human targets stays silent, including in active sessions. Defaults to off. Match by Feishu IDs for the current app. Save targets by email in the Dashboard to resolve their Open IDs. When history cannot verify an identity, existing routing applies."})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"ignoredSenderOpenIds"})}),(0,t.jsx)(s.td,{children:"Ignored senders"}),(0,t.jsx)(s.td,{children:"Messages from these senders that mention a substitute target stay silent. List app-scoped Open IDs; the Dashboard also resolves emails on save. This list does not add substitute targets. Directly mentioning the bot takes precedence over both rules."})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"keywords"})}),(0,t.jsx)(s.td,{children:"Trigger keywords (optional)"}),(0,t.jsxs)(s.td,{children:['Array of strings. Empty or omitted means "trigger on @-mentioning a target alone". When set, a message must both @-mention a target and contain any of these keywords (case-insensitive substring match) in the body the sender typed in this message — mention labels, quoted/forwarded or history content are excluded, and a body that can\'t be parsed counts as no match. ',(0,t.jsx)(s.strong,{children:"On a keyword miss the whole message is dropped and the bot stays silent; it never falls through to an existing session, no-@ mode or solo-group fallback"})," (except when the bot itself is @-mentioned directly, or the body starts with ",(0,t.jsx)(s.code,{children:"/"})," as a slash command). In the Dashboard, separate keywords with newlines, commas or semicolons"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"disclosure"})}),(0,t.jsx)(s.td,{children:"Disclosure"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"prefix"})," (default): ask the AI to say who it is answering for; ",(0,t.jsx)(s.code,{children:"none"}),": no extra disclosure requirement"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"replyMode"})}),(0,t.jsx)(s.td,{children:"Reply style"}),(0,t.jsxs)(s.td,{children:["Regular groups only. ",(0,t.jsx)(s.code,{children:"thread"})," (default): reply in a thread under the trigger message; ",(0,t.jsx)(s.code,{children:"quote"}),": quote the trigger message without a new thread"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"chats"})}),(0,t.jsx)(s.td,{children:"Allowed chats"}),(0,t.jsx)(s.td,{children:"Allow-list. Empty means every group; when filled, it triggers only in these groups"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"excludedChats"})}),(0,t.jsx)(s.td,{children:"Blocked chats"}),(0,t.jsxs)(s.td,{children:["Never triggers in these groups, and ",(0,t.jsx)(s.code,{children:"/substitute on"})," in the group can't turn it back on. A group in both lists is blocked"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"topicGroups"})}),(0,t.jsx)(s.td,{children:"Topic groups"}),(0,t.jsxs)(s.td,{children:["On by default. Set to ",(0,t.jsx)(s.code,{children:"false"})," to trigger only in regular groups"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"topicActiveSessionTrigger"})}),(0,t.jsx)(s.td,{children:"Trigger in topics with an active session"}),(0,t.jsxs)(s.td,{children:["On by default. Set to ",(0,t.jsx)(s.code,{children:"false"})," and, in a topic where this bot already has a session, @-mentioning a target counts as a hand-off: the bot stays quiet"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"disableControlCard"})}),(0,t.jsx)(s.td,{children:"Send owner control card"}),(0,t.jsxs)(s.td,{children:["When a substitute session starts in a regular group, the owner / ",(0,t.jsx)(s.code,{children:"allowedUsers"})," get a DM control card (open terminal, restart, close) by default. Set to ",(0,t.jsx)(s.code,{children:"true"})," to skip it. Topic groups keep their normal streaming card, with no extra DM"]})]})]})]}),`
`,(0,t.jsx)(s.p,{children:"A few notes:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["When editing bots.json by hand, an ",(0,t.jsx)(s.strong,{children:"email-only target matches no one"}),": Lark @-mentions don't carry email. The email is only kept as a label; if substitute mode is enabled but no target has an ",(0,t.jsx)(s.code,{children:"openId"})," / ",(0,t.jsx)(s.code,{children:"userId"})," / ",(0,t.jsx)(s.code,{children:"unionId"})," / ",(0,t.jsx)(s.code,{children:"appId"}),", the whole ",(0,t.jsx)(s.code,{children:"substituteMode"})," block is ignored on load. To add people by email, save them in the Dashboard so they are resolved to Open IDs."]}),`
`,(0,t.jsxs)(s.li,{children:["Run ",(0,t.jsx)(s.code,{children:"botmux restart"})," after editing by hand."]}),`
`,(0,t.jsx)(s.li,{children:"In a blocked group, a message that @-mentions a target is ignored outright and doesn't fall through to other no-@ rules. Direct @-mentions of the bot are still answered."}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"bot-substitute-targets-by-app-id",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bot-substitute-targets-by-app-id",children:"#"}),"Bot substitute targets by App ID"]}),`
`,(0,t.jsxs)(s.p,{children:["To have the bot answer for another bot, choose ",(0,t.jsx)(s.strong,{children:"App ID"})," as the target type and enter ",(0,t.jsx)(s.code,{children:"cli_..."}),"; in bots.json write ",(0,t.jsx)(s.code,{children:'{ "appId": "cli_example" }'}),". No Open ID or chat ID is needed, and display names are never used for matching."]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"@-mentions in both text and rich-text messages count, whether a person or a bot with talk access sent them."}),`
`,(0,t.jsxs)(s.li,{children:["The allow list, block list, per-group ",(0,t.jsx)(s.code,{children:"/substitute off"}),", trigger keywords and active-topic rules work exactly as for Open ID targets, and a message they hold back doesn't fall through to other paths either. Messages from bots go through the same rules; when one is held back it also doesn't start a session through new-topic auto-start."]}),`
`,(0,t.jsx)(s.li,{children:"Lark events only carry the receiver-scoped Open ID, so the bot reads the message again through the Get Message API to learn the App ID. If that read fails, returns a different version of the message, or the identities don't line up, the message isn't treated as an App ID substitute trigger."}),`
`,(0,t.jsx)(s.li,{children:"On a timeout, connection reset, gateway error (502, 503, 504), or message still being sent, the bot retries each affected read once. Both views must still agree on the message version and recipient. Identities from other messages are never reused."}),`
`,(0,t.jsx)(s.li,{children:"When a substitute message from a bot waits in the session queue, the sender's access and the substitute settings are checked again right before it runs. If the sender is revoked or blocked, or substitute mode is turned off or changed meanwhile, the message is dropped."}),`
`,(0,t.jsxs)(s.li,{children:["Saving only checks the format (uppercase is converted to lowercase). It doesn't check that the app exists or is in the group, and doesn't request extra scopes to look up names. A malformed ",(0,t.jsx)(s.code,{children:"appId"})," in a hand-edited bots.json is logged as a warning and that target is ignored."]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"per-group-toggle",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#per-group-toggle",children:"#"}),"Per-group toggle"]}),`
`,(0,t.jsx)(s.p,{children:"Substitute mode is on by default in every group it applies to. To switch it off for one group, @ the bot in that group:"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,t.jsxs)(s.code,{children:[(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"@bot /substitute status     # check whether it's on in this group"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"@bot /substitute off        # turn it off in this group"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"@bot /substitute on         # turn it back on in this group"})})]})})}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["Anyone can check status; switching needs ",(0,t.jsx)(s.strong,{children:"operate access"})," (owner / ",(0,t.jsx)(s.code,{children:"allowedUsers"}),")."]}),`
`,(0,t.jsx)(s.li,{children:"Works in regular and topic groups, not in DMs."}),`
`,(0,t.jsxs)(s.li,{children:["If the group is blocked, or it is a topic group while ",(0,t.jsx)(s.code,{children:"topicGroups"})," is off, the command tells you it can't be used here instead of pretending it was turned on."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"turn-off-no--in-1-person-1-bot-groups",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#turn-off-no--in-1-person-1-bot-groups",children:"#"}),'Turn off "no @ in 1-person-1-bot groups"']}),`
`,(0,t.jsxs)(s.p,{children:["A group with one human and one bot needs no @ by default. To make these groups follow the mention policy, configure the bot's ",(0,t.jsx)(s.a,{href:"/en/bots-json.html",children:"bots.json"})," entry:"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,t.jsxs)(s.code,{children:[(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "regularGroupMentionMode"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "always"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "soloGroupMentionBypass"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "chatSoloGroupMentionBypass"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "oc_example"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`

















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Field"}),(0,t.jsx)(s.th,{children:"Meaning"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"soloGroupMentionBypass"})}),(0,t.jsxs)(s.td,{children:["Bot-level switch. Omitted or ",(0,t.jsx)(s.code,{children:"true"}),": keep the no-@ exception; ",(0,t.jsx)(s.code,{children:"false"}),": turn it off"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"chatSoloGroupMentionBypass"})}),(0,t.jsxs)(s.td,{children:["Per-group overrides. Explicit ",(0,t.jsx)(s.code,{children:"true"})," / ",(0,t.jsx)(s.code,{children:"false"})," beats the bot-level switch; remove a group's entry to inherit again"]})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["In the example, only ",(0,t.jsx)(s.code,{children:"oc_example"})," keeps the exception; all other groups have it off. To turn it off for just one group, keep the bot default and set that group to ",(0,t.jsx)(s.code,{children:"false"})," in the map."]}),`
`,(0,t.jsxs)(s.p,{children:["Run ",(0,t.jsx)(s.code,{children:"botmux restart"})," after editing by hand."]}),`
`,(0,t.jsx)(s.p,{children:"Once it's off:"}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["The ",(0,t.jsx)(s.strong,{children:"effective mention policy"})," (per-group first) decides: ",(0,t.jsx)(s.code,{children:"always"})," needs @; ",(0,t.jsx)(s.code,{children:"topic"})," still allows non-@ follow-ups in topics the bot handles; ",(0,t.jsx)(s.code,{children:"never"})," / ",(0,t.jsx)(s.code,{children:"ambient"})," behave as usual."]}),`
`,(0,t.jsxs)(s.li,{children:["Under ",(0,t.jsx)(s.code,{children:"always"})," / ",(0,t.jsx)(s.code,{children:"topic"}),", non-@ top-level text or images no longer start a session just because the group is small."]}),`
`,(0,t.jsx)(s.li,{children:'The switch applies to regular and topic groups, not DMs; permission checks and "yield when someone else is named" still apply.'}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:['This switch only removes the implicit "small group" exception. Message listeners, no-@ commands, substitutes, and auto-start on group join / new topic are separate settings. For ',(0,t.jsx)(s.strong,{children:"strict @-only"})," behavior: set the switch to ",(0,t.jsx)(s.code,{children:"false"}),", set the group's mention policy to ",(0,t.jsx)(s.code,{children:"always"}),", and check that the group has no other triggers enabled."]}),`
`,(0,t.jsx)(s.p,{children:"Also, \"1 person, 1 bot\" is judged by group membership. When a message @-mentions another member, the bot re-checks membership, so an old bot won't grab the turn right after a new bot joins. If the mentioned person isn't in the group (Lark allows mentioning non-members) and the re-check still shows one human and one bot, the exception still applies."}),`
`,(0,t.jsxs)(s.h2,{id:"advanced-trusted-group-creation-service",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#advanced-trusted-group-creation-service",children:"#"}),"Advanced: trusted group-creation service"]}),`
`,(0,t.jsxs)(s.p,{children:["If your deployment uses a trusted group-creation service and ",(0,t.jsx)(s.code,{children:"signedChatDefaults"})," is enabled in bots.json, groups created by that service default to ",(0,t.jsx)(s.code,{children:"ambient"}),". The order then is: the group's ",(0,t.jsx)(s.code,{children:"/mention-mode"})," setting → the service-declared ",(0,t.jsx)(s.code,{children:"ambient"})," → the bot default. This only affects whether an @ is needed; it never loosens permissions."]}),`
`,(0,t.jsxs)(s.blockquote,{children:[`
`,(0,t.jsxs)(s.p,{children:["Related: whether a reply lands in a new topic or the current session is controlled by ",(0,t.jsx)(s.code,{children:"/reply-mode"}),"; see ",(0,t.jsx)(s.a,{href:"/en/slash-commands.html",children:"Slash Commands"}),"."]}),`
`]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(r,{...e})}):r(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["en%2Fmention-mode.md"]={toc:[{id:"pick-a-mode",text:"Pick a mode",depth:2},{id:"how-to-set-it",text:"How to set it",depth:2},{id:"change-it-with-a-command-in-the-group",text:"Change it with a command in the group",depth:3},{id:"which-groups-support-it",text:"Which groups support it",depth:3},{id:"mode-is-always--why-does-it-still-answer-without-an-",text:"Mode is `always` — why does it still answer without an @?",depth:2},{id:"substitute-mode-answer-when-someone-else-is--mentioned",text:"Substitute mode: answer when someone else is @-mentioned",depth:2},{id:"turn-it-on",text:"Turn it on",depth:3},{id:"which-messages-trigger-it",text:"Which messages trigger it",depth:3},{id:"settings",text:"Settings",depth:3},{id:"bot-substitute-targets-by-app-id",text:"Bot substitute targets by App ID",depth:3},{id:"per-group-toggle",text:"Per-group toggle",depth:3},{id:"turn-off-no--in-1-person-1-bot-groups",text:'Turn off "no @ in 1-person-1-bot groups"',depth:2},{id:"advanced-trusted-group-creation-service",text:"Advanced: trusted group-creation service",depth:2}],title:"Mention Policy (mention-mode)",headingTitle:"Mention Policy (mention-mode)",frontmatter:{}},n.d(s,{},{default:o})}}]);