"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["nm"],{Es(e,s,n){n.N(s);var t=n.r("A"),i=n.r("R");function r(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"session--topic-model",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#session--topic-model",children:"#"}),"Session & Topic Model"]}),`
`,(0,t.jsxs)(s.p,{children:["In botmux, ",(0,t.jsx)(s.strong,{children:"a session = one running AI coding CLI process (such as Claude Code or Codex) + its context"}),". Every message you send lands in some session."]}),`
`,(0,t.jsx)(s.p,{children:'Questions like "why does every @ feel like starting over" or "why can\'t a new group see earlier chat" all come down to which session a message landed in. This page explains that, and how to start, continue, and recover sessions.'}),`
`,(0,t.jsxs)(s.h2,{id:"at-a-glance-which-session-does-a-message-go-to",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#at-a-glance-which-session-does-a-message-go-to",children:"#"}),"At a glance: which session does a message go to"]}),`



































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Where you chat"}),(0,t.jsx)(s.th,{children:"How sessions are split by default"}),(0,t.jsx)(s.th,{children:"How to change it"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.strong,{children:"Topic group"})}),(0,t.jsx)(s.td,{children:"One session per topic; topics don't affect each other"}),(0,t.jsx)(s.td,{children:"Nothing to set up; recommended"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.strong,{children:"Regular group"})}),(0,t.jsx)(s.td,{children:"Top-level messages that @ the bot share one session; each topic opened in the group gets its own session"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/reply-mode"}),', see "Regular groups" below']})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.strong,{children:"Direct message"})}),(0,t.jsx)(s.td,{children:"Your whole DM with the bot is one continuous session"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/reply-mode"}),', see "Direct messages" below']})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsxs)(s.strong,{children:["Session group created with ",(0,t.jsx)(s.code,{children:"/g"})]})}),(0,t.jsx)(s.td,{children:"The whole group is one session"}),(0,t.jsxs)(s.td,{children:["See ",(0,t.jsx)(s.a,{href:"/en/group.html",children:"One-step session groups"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.strong,{children:"On-call group"})}),(0,t.jsx)(s.td,{children:"Bound to one project directory; anyone in the group can @ the bot and ask"}),(0,t.jsxs)(s.td,{children:["See ",(0,t.jsx)(s.a,{href:"/en/oncall.html",children:"On-Call Mode"})]})]})]})]}),`
`,(0,t.jsxs)(s.blockquote,{children:[`
`,(0,t.jsxs)(s.p,{children:["Sessions are ",(0,t.jsx)(s.strong,{children:"per bot"}),". If you @ two bots in the same topic, that's two independent sessions that don't share context."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"topic-groups",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#topic-groups",children:"#"}),"Topic groups"]}),`
`,(0,t.jsx)(s.p,{children:"Each new topic starts a new session; replying inside a topic continues that session. Topics are fully isolated, which makes them good for running several tasks in parallel."}),`
`,(0,t.jsxs)(s.h2,{id:"regular-groups",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#regular-groups",children:"#"}),"Regular groups"]}),`
`,(0,t.jsxs)(s.p,{children:['How a regular group splits sessions depends on its "reply mode". Each bot has a default, and a single group can override it with ',(0,t.jsx)(s.code,{children:"/reply-mode"}),":"]}),`

























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Mode"}),(0,t.jsx)(s.th,{children:"Effect"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"chat-topic"})," (default)"]}),(0,t.jsx)(s.td,{children:"Top-level @s all go into one session; each topic opened in the group is its own session"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"chat"})}),(0,t.jsx)(s.td,{children:"The whole group is one session; messages in topics are folded in too"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"new-topic"})}),(0,t.jsx)(s.td,{children:"Every @ opens a new topic and a new session"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"topic"})," (also ",(0,t.jsx)(s.code,{children:"shared"}),")"]}),(0,t.jsx)(s.td,{children:"Replies show up in topics, but all topics share one session"})]})]})]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["See the current mode: ",(0,t.jsx)(s.code,{children:"/reply-mode"}),"; go back to the bot default: ",(0,t.jsx)(s.code,{children:"/reply-mode inherit"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:['Change the bot default in Dashboard "Bot config", or set ',(0,t.jsx)(s.code,{children:"regularGroupReplyMode"})," in ",(0,t.jsx)(s.code,{children:"bots.json"})," (see ",(0,t.jsx)(s.a,{href:"/en/bots-json.html",children:"bots.json"}),")."]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"To open a dedicated topic for a task in a regular group"}),", use ",(0,t.jsx)(s.code,{children:"/t"}),":"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,t.jsx)(s.code,{children:(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"Fix login page bug /t /repo my-app The login button does nothing, please take a look"})})})})}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["Text before ",(0,t.jsx)(s.code,{children:"/t"})," is the topic title. After it you can add ",(0,t.jsx)(s.code,{children:"/repo"})," (pick a repository), ",(0,t.jsx)(s.code,{children:"/model"})," (pick a model), and the first task."]}),`
`,(0,t.jsxs)(s.li,{children:["Bare ",(0,t.jsx)(s.code,{children:"/t"})," just sets up the topic. If a repository must be picked, a repo picker card appears; otherwise it waits for your next task or ",(0,t.jsx)(s.code,{children:"/repo"})," in the topic, without starting an empty session."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"/th"})," opens a topic in the current group session's working directory; ",(0,t.jsx)(s.code,{children:"/tw"})," creates a worktree first, then opens the topic."]}),`
`,(0,t.jsxs)(s.li,{children:["Full syntax is in ",(0,t.jsx)(s.a,{href:"/en/slash-commands.html",children:"Slash Commands"}),"."]}),`
`]}),`
`,(0,t.jsxs)(s.blockquote,{children:[`
`,(0,t.jsxs)(s.p,{children:['When "show a status card while a task runs" is off, ',(0,t.jsx)(s.code,{children:"/t <text>"})," still posts a visible reply first so Lark expands the topic right away; reactions are only progress hints."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"direct-messages",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#direct-messages",children:"#"}),"Direct messages"]}),`
`,(0,t.jsx)(s.p,{children:"By default your whole DM is one continuous session, so everything builds on earlier context. Each person's DM with the bot is separate. To change this:"}),`





















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Command"}),(0,t.jsx)(s.th,{children:"Effect"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/reply-mode chat"})," (default)"]}),(0,t.jsx)(s.td,{children:"The whole DM is one continuous session"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/reply-mode topic"})}),(0,t.jsx)(s.td,{children:"Each top-level DM message starts its own session; replying in that message's thread continues that session"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"/reply-mode group"})}),(0,t.jsxs)(s.td,{children:['Each top-level DM message creates a dedicated "you + bot" group and runs the session there; see ',(0,t.jsx)(s.a,{href:"/en/group.html",children:"One-step session groups"})]})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["The DM mode applies to ",(0,t.jsx)(s.strong,{children:"all DMs"})," with that bot, and maps to ",(0,t.jsx)(s.code,{children:"p2pMode"})," in ",(0,t.jsx)(s.code,{children:"bots.json"}),"."]}),`
`,(0,t.jsxs)(s.h2,{id:"common-tasks-start-continue-recover",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#common-tasks-start-continue-recover",children:"#"}),"Common tasks: start, continue, recover"]}),`

































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"You want to"}),(0,t.jsx)(s.th,{children:"Do this"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Continue where you left off"}),(0,t.jsxs)(s.td,{children:["Reply in the ",(0,t.jsx)(s.strong,{children:"same topic"})," (topic group), or go back to the same group / DM"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Start a new session"}),(0,t.jsxs)(s.td,{children:["Post a new topic in a topic group; use ",(0,t.jsx)(s.code,{children:"/t"})," in a regular group"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Work on something else in parallel with the current context"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/fork <task>"})," opens a forked topic that inherits the full context"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Find topics still open in this group"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/sessions"}),', then click "back to topic" to jump there']})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"End a session"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/close"}),". The next message starts a new session"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Bring back a closed session"}),(0,t.jsxs)(s.td,{children:['Click "▶️ Resume session" on the close card, or send ',(0,t.jsx)(s.code,{children:"/resume"})]})]})]})]}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.img,{src:"/img/sessions-command-card.png",alt:"/sessions card: lists the topic sessions still open in this group"})}),`
`,(0,t.jsxs)(s.h2,{id:"a-sessions-lifecycle",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#a-sessions-lifecycle",children:"#"}),"A session's lifecycle"]}),`

































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Stage"}),(0,t.jsx)(s.th,{children:"What's happening"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Starting"}),(0,t.jsx)(s.td,{children:"The first message arrived and the bot is launching the CLI"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Working"}),(0,t.jsx)(s.td,{children:"The CLI is thinking and running; the status card refreshes live"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Waiting for model capacity (queue notification enabled)"}),(0,t.jsx)(s.td,{children:"TRAE CLI explicitly reports capacity queueing; resumes Working when progress returns, including the first topic turn and collapsed output"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Awaiting input"}),(0,t.jsx)(s.td,{children:"This turn is done; you can send the next message"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Dormant"}),(0,t.jsx)(s.td,{children:"After a long idle period, or when too many sessions are live, the CLI process exits to free memory. The topic stays, and the next message restores the context automatically"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Closed"}),(0,t.jsxs)(s.td,{children:["Someone sent ",(0,t.jsx)(s.code,{children:"/close"})," or clicked the close button. A new message starts a new session; resume it to continue the old one"]})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["Each turn gets a new status card, and the previous card freezes in its final state so you can look back. Card colors and buttons are in ",(0,t.jsx)(s.a,{href:"/en/cards.html",children:"Live Streaming Cards"}),"; what triggers dormancy and whether a daemon restart loses context are in the ",(0,t.jsx)(s.a,{href:"/en/faq.html",children:"FAQ"}),"."]}),`
`,(0,t.jsxs)(s.p,{children:["Settings → Feishu Cards → Model queue notification is off by default for all bots on this machine through ",(0,t.jsx)(s.code,{children:"dashboard.modelQueueNotify"}),". Changes take effect on the next card refresh. Turning it off preserves ordinary execution status and elapsed time. Only explicit capacity evidence activates the queue label; pending next-turn input and silence do not establish queueing."]}),`
`,(0,t.jsxs)(s.h2,{id:"the-four-names-of-a-session",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#the-four-names-of-a-session",children:"#"}),"The four names of a session"]}),`
`,(0,t.jsx)(s.p,{children:'"I renamed it, so why didn\'t Lark change?" Because a session has four separate names:'}),`






























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Name"}),(0,t.jsx)(s.th,{children:"Where it shows"}),(0,t.jsx)(s.th,{children:"How to change it"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.strong,{children:"Lark group name"})}),(0,t.jsx)(s.td,{children:"The group's own name, visible to everyone in it"}),(0,t.jsxs)(s.td,{children:["Have the agent run ",(0,t.jsx)(s.code,{children:'botmux chat rename "New group name"'})," inside the session. This renames the ",(0,t.jsx)(s.strong,{children:"whole group"}),", so every topic in a topic group sees it"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.strong,{children:"Lark topic name"})}),(0,t.jsx)(s.td,{children:"Lark's topic list"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.strong,{children:"Can't be changed."})," Lark has no API for topic titles; the topic list always shows the topic's first message. If you want a nice title, write it before ",(0,t.jsx)(s.code,{children:"/t"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.strong,{children:"botmux session title"})}),(0,t.jsxs)(s.td,{children:["Dashboard and the ",(0,t.jsx)(s.code,{children:"/sessions"})," list"]}),(0,t.jsxs)(s.td,{children:["Send ",(0,t.jsx)(s.code,{children:"/rename <title>"})," in the chat, or have the agent run ",(0,t.jsx)(s.code,{children:'botmux session rename "<title>"'})," inside the session. Up to 200 characters"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.strong,{children:"The CLI's own session name"})}),(0,t.jsx)(s.td,{children:"The resume list in Claude Code, Codex, and other CLIs"}),(0,t.jsx)(s.td,{children:"Synced when you change the botmux title; skipped if the CLI is offline or doesn't support it, which doesn't affect the botmux title"})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["About ",(0,t.jsx)(s.code,{children:"botmux session rename"}),":"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"It only works inside a session. It detects the current session automatically and takes no argument for picking another one, so it can't rename someone else's session."}),`
`,(0,t.jsxs)(s.li,{children:['A good title shape is "type | subject", e.g. ',(0,t.jsx)(s.code,{children:"Debug | payment-link timeout"}),"."]}),`
`,(0,t.jsx)(s.li,{children:"It only changes the botmux title, not the Lark group name."}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["When an agent renames the group on its own because the task moved to a new phase, it adds ",(0,t.jsx)(s.code,{children:"--proactive"}),", which prevents repeated renames within 10 minutes."]}),`
`,(0,t.jsxs)(s.h2,{id:"who-can-do-what-three-permission-tiers",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#who-can-do-what-three-permission-tiers",children:"#"}),"Who can do what (three permission tiers)"]}),`

























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Tier"}),(0,t.jsx)(s.th,{children:"What it allows"}),(0,t.jsx)(s.th,{children:"Who has it"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.strong,{children:"Talk"})}),(0,t.jsx)(s.td,{children:"Ask questions, have it check logs, read code"}),(0,t.jsxs)(s.td,{children:["Admins (",(0,t.jsx)(s.code,{children:"allowedUsers"}),"), everyone in allowlisted groups (",(0,t.jsx)(s.code,{children:"allowedChatGroups"}),"), guests granted access (",(0,t.jsx)(s.code,{children:"/grant"}),"), on-call group members, and so on; anyone in ",(0,t.jsx)(s.code,{children:"blockedUsers"})," is always denied"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.strong,{children:"Operate"})}),(0,t.jsxs)(s.td,{children:["botmux slash commands (such as ",(0,t.jsx)(s.code,{children:"/cd"}),", ",(0,t.jsx)(s.code,{children:"/restart"}),", ",(0,t.jsx)(s.code,{children:"/close"}),", ",(0,t.jsx)(s.code,{children:"/rename"}),", ",(0,t.jsx)(s.code,{children:"/card"}),") and card buttons"]}),(0,t.jsxs)(s.td,{children:["Admins (",(0,t.jsx)(s.code,{children:"allowedUsers"}),'). If no allowlist is configured at all, everyone has it. The person who opened a per-topic session (direct messages included) can additionally close it ("❌ Close Session" on the card)']})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.strong,{children:"Manage"})}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"/grant"})," / ",(0,t.jsx)(s.code,{children:"/revoke"})," to authorize others, toggling on-call, etc."]}),(0,t.jsx)(s.td,{children:"The bot owner and admins"})]})]})]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["botmux commands need operate access by default. A few only need talk access, such as ",(0,t.jsx)(s.code,{children:"/resume"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:["To let people with talk access run specific commands, add those commands to ",(0,t.jsx)(s.code,{children:"canTalkDaemonCommands"})," in ",(0,t.jsx)(s.code,{children:"bots.json"}),"."]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["With these tiers you can safely add the bot to an on-call group: everyone can ask, and by default only admins can change session state—a stray click from someone else won't break the session; the one exception is that the person who opened a topic can close their own topic (see the Operate row above; the ",(0,t.jsx)(s.code,{children:"/close"}),' command still needs operate access). Full rules (quotas, expiry, "joining a group ≠ being authorized", block list, grant request cards) are in ',(0,t.jsx)(s.a,{href:"/en/permissions.html",children:"Permissions & Access"}),"."]}),`
`,(0,t.jsxs)(s.h2,{id:"common-confusions",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#common-confusions",children:"#"}),"Common confusions"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Every @ feels like starting over"}),": in a topic group, a new topic is a new session. To keep going, reply ",(0,t.jsx)(s.strong,{children:"in the same topic"}),". In a regular group set to ",(0,t.jsx)(s.code,{children:"new-topic"}),", every @ also opens a new session; check with ",(0,t.jsx)(s.code,{children:"/reply-mode"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"A new session lacks earlier group context"}),": sessions start blank. By default ",(0,t.jsx)(s.code,{children:"/context-sharing on"})," provides a count and the earliest timestamp, not message bodies. Supply necessary context directly. See ",(0,t.jsx)(s.a,{href:"/en/multi-bot.html",children:"Multi-bot collaboration"}),"."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Switching to another CLI while keeping context"}),": not possible. CLIs don't share session history, so there's no lossless switch. To change CLIs, start a new bot or session and have the old bot write a handoff summary first. ",(0,t.jsx)(s.a,{href:"/en/relay.html",children:(0,t.jsx)(s.code,{children:"/relay"})})," moves the same session to another group, and ",(0,t.jsx)(s.a,{href:"/en/adopt.html",children:(0,t.jsx)(s.code,{children:"/adopt"})})," brings an existing local CLI session into Lark; neither changes the CLI."]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"Next"}),": ",(0,t.jsx)(s.a,{href:"/en/permissions.html",children:"Permissions & Access"})," · ",(0,t.jsx)(s.a,{href:"/en/mention-mode.html",children:"Mention Policy"})," · ",(0,t.jsx)(s.a,{href:"/en/slash-commands.html",children:"Slash Commands"})," · ",(0,t.jsx)(s.a,{href:"/en/relay.html",children:"Relay"})]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(r,{...e})}):r(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["en%2Fsession-model.md"]={toc:[{id:"at-a-glance-which-session-does-a-message-go-to",text:"At a glance: which session does a message go to",depth:2},{id:"topic-groups",text:"Topic groups",depth:2},{id:"regular-groups",text:"Regular groups",depth:2},{id:"direct-messages",text:"Direct messages",depth:2},{id:"common-tasks-start-continue-recover",text:"Common tasks: start, continue, recover",depth:2},{id:"a-sessions-lifecycle",text:"A session's lifecycle",depth:2},{id:"the-four-names-of-a-session",text:"The four names of a session",depth:2},{id:"who-can-do-what-three-permission-tiers",text:"Who can do what (three permission tiers)",depth:2},{id:"common-confusions",text:"Common confusions",depth:2}],title:"Session & Topic Model",headingTitle:"Session & Topic Model",frontmatter:{}},n.d(s,{},{default:o})}}]);