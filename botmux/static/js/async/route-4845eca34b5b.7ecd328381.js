"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([[3],{hd(e,s,n){n.N(s);var r=n.r("A"),i=n.r("R");function t(e){let s={a:"a",blockquote:"blockquote",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"create-a-session-group-in-one-step",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#create-a-session-group-in-one-step",children:"#"}),"Create a Session Group in One Step"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.video,{src:"../img/video-v4-multibot-en.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,r.jsxs)(s.p,{children:["Want a clean group dedicated to one project or task? Send ",(0,r.jsx)(s.code,{children:"/group <group name>"})," (short form ",(0,r.jsx)(s.code,{children:"/g"}),"). The bot will:"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"Create a new Lark group and add you to it;"}),`
`,(0,r.jsx)(s.li,{children:"Transfer group ownership to you;"}),`
`,(0,r.jsx)(s.li,{children:"Reply with a card containing the join link."}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["Open the group and start talking to the bot. ",(0,r.jsx)(s.strong,{children:"The whole group is one independent CLI session"})," (a session is one running AI coding CLI process, such as Claude Code or Codex)."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"/g"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" card"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" race-condition"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" bug"})]})})})}),`
`,(0,r.jsx)(s.p,{children:"The reply looks roughly like:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:'✅ Created group "card race-condition bug"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"👉 <join link>"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"Just start chatting in the new group — the whole group is one CLI session."})})]})})}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["Creating the group ",(0,r.jsx)(s.strong,{children:"does not start a session"}),". The session starts when you send your first message in the new group. To create the group and start on a task right away, add ",(0,r.jsx)(s.code,{children:"--start"}),'; see "Create and start a task" below.']}),`
`]}),`
`,(0,r.jsx)(s.p,{children:'botmux has two kinds of "session group". This page covers both:'}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{}),(0,r.jsxs)(s.th,{children:["Groups created by ",(0,r.jsx)(s.code,{children:"/g"})]}),(0,r.jsx)(s.th,{children:"DM dedicated groups"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"How they appear"}),(0,r.jsxs)(s.td,{children:["You send ",(0,r.jsx)(s.code,{children:"/g"})," in any chat"]}),(0,r.jsx)(s.td,{children:"Once enabled, every new DM to the bot creates its own group"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Good for"}),(0,r.jsx)(s.td,{children:"Opening a workspace for a project / task by hand, optionally with several bots"}),(0,r.jsx)(s.td,{children:"Giving each DM question its own group so it is easy to look back on"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"See"}),(0,r.jsxs)(s.td,{children:['"Create a group with ',(0,r.jsx)(s.code,{children:"/g"}),'" below']}),(0,r.jsx)(s.td,{children:'"DM dedicated groups" below'})]})]})]}),`
`,(0,r.jsxs)(s.h2,{id:"create-a-group-with-g",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#create-a-group-with-g",children:"#"}),"Create a group with ",(0,r.jsx)(s.code,{children:"/g"})]}),`
`,(0,r.jsxs)(s.h3,{id:"group-name-and-avatar",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#group-name-and-avatar",children:"#"}),"Group name and avatar"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"With a name"}),": your name is used and never changed afterwards."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Starting a task"})," (",(0,r.jsx)(s.code,{children:"--start"}),'): the first 20 characters of the task name the group, then a short title generated from the task replaces it (see "Create and start a task").']}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Without a name"})," (just ",(0,r.jsx)(s.code,{children:"/g"}),'): the group starts with the placeholder "New session MM/DD HH:mm". After your first substantive message in it, the bot summarizes a title of up to 20 characters and renames the group.']}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Avatar"}),": by default, the botmux logo on a gradient background (one of ten palettes, fixed per group). Add ",(0,r.jsx)(s.code,{children:"--avatar name"})," for a text avatar showing the group name, or ",(0,r.jsx)(s.code,{children:"--avatar off"})," to keep Lark's default."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.img,{src:"/img/group-name-avatar.png",alt:"Group-name text avatar example"}),`
`,(0,r.jsxs)(s.em,{children:["A group-name text avatar generated by ",(0,r.jsx)(s.code,{children:"--avatar name"})]})]}),`
`,(0,r.jsx)(s.p,{children:"About automatic renaming:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Slash commands, messages that only contain images/attachments, and bot messages are not used for naming."}),`
`,(0,r.jsx)(s.li,{children:"If you rename the group yourself first, your name wins."}),`
`,(0,r.jsx)(s.li,{children:"In a multi-bot group, only the bot that created the group names it."}),`
`,(0,r.jsx)(s.li,{children:"If naming fails, the placeholder stays and naming is retried on your next message (the two retries wait at least 30 seconds and 2 minutes), up to three rounds."}),`
`,(0,r.jsx)(s.li,{children:"AI naming runs the CLI once on the host, so it only works when: the CLI is Claude Code, Codex, TRAE CLI (traex), OpenCode, Antigravity, Grok, Pi or oh-my-pi; the bot has no file sandbox; the host has no device-credential isolation; no custom launch mode is used; and Codex does not use private login or an instance pool. Otherwise the placeholder stays."}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"bring-several-bots-along",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bring-several-bots-along",children:"#"}),"Bring several bots along"]}),`
`,(0,r.jsxs)(s.p,{children:["@-mention bots in the command and they are ",(0,r.jsx)(s.strong,{children:"all added to the new group"}),". The first @-mentioned bot creates it:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"@Claude"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" @Codex"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /g"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" review"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" group"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" authorization"})]})})})}),`
`,(0,r.jsx)(s.p,{children:'The reply lists "🤖 Bots in the group: Claude, Codex". In the group, @ whichever bot should do the work.'}),`
`,(0,r.jsxs)(s.p,{children:["If you don't want to @ every time, use ",(0,r.jsx)(s.code,{children:"--agents"})," with names or app IDs. The bots don't have to be in the current chat, but they must be configured in this machine's ",(0,r.jsx)(s.code,{children:"bots.json"})," with a Lark connection:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"/g"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" Project"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" work"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --agents"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" Review,Build,Check"})]})})})}),`
`,(0,r.jsx)(s.p,{children:"Names are case-insensitive. Unknown or duplicate names fail before the group is created; use app IDs for duplicates."}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["If you have set up a ",(0,r.jsx)(s.a,{href:"/en/decision-board.html",children:"decision-board steward"})," on this machine with \"Add the steward to new chats\" enabled, and the steward's owner is in the new group, the steward is added too (it stays silent and opens no session). Groups with only you and one bot don't get it by default."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"all-options",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#all-options",children:"#"}),"All options"]}),`





























































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Option"}),(0,r.jsx)(s.th,{children:"Effect"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--agents A,B"})}),(0,r.jsx)(s.td,{children:"Also invite these bots (display names or app IDs, comma-separated); replaces the default list"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--no-agents"})}),(0,r.jsx)(s.td,{children:"Ignore the default invite list"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--tag <name>"})}),(0,r.jsx)(s.td,{children:"Put the new group into a message group in your Lark sidebar (up to 60 characters)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--no-tag"})}),(0,r.jsx)(s.td,{children:"Ignore the default tag"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--avatar logo|name|off"})}),(0,r.jsx)(s.td,{children:"Avatar: gradient logo (default) / group-name text / Lark default"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--dir <path>"})}),(0,r.jsx)(s.td,{children:"Bind a default working directory to the new group (used by every local bot starting a session in it)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--branch <name>"})}),(0,r.jsxs)(s.td,{children:["Create a linked git worktree from ",(0,r.jsx)(s.code,{children:"--dir"})," and bind it to the new group"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--card"})}),(0,r.jsx)(s.td,{children:"Open the interactive group-creation card (pick directory, optional branch, optional name)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--no-card"})}),(0,r.jsxs)(s.td,{children:["Skip the interactive form card this time (overrides a bot's ",(0,r.jsx)(s.code,{children:'"card": true'}),")"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--start"})}),(0,r.jsx)(s.td,{children:'Treat the text as a task this time: create the group and start on it there; see "Create and start a task" below'})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--no-start"})}),(0,r.jsxs)(s.td,{children:["Only create the group this time (overrides a bot's ",(0,r.jsx)(s.code,{children:'"autoStart": true'}),")"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--role-profile <id>"})}),(0,r.jsxs)(s.td,{children:["Apply a ",(0,r.jsx)(s.a,{href:"/en/roles.html",children:"role profile"})," to the bots in the group after creation"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"--"})}),(0,r.jsxs)(s.td,{children:["End of options: everything after it is part of the group name, handy when the name itself contains text like ",(0,r.jsx)(s.code,{children:"--tag"})]})]})]})]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"/g"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" Project"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" work"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --agents"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" Review,Build"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --tag"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" Projects"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --avatar"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" name"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"/g"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" Project"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" work"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --tag"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Project work"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"/g"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --avatar"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" off"})]})]})})}),`
`,(0,r.jsx)(s.p,{children:"Notes:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Values can be written as ",(0,r.jsx)(s.code,{children:"--tag=Projects"})," or ",(0,r.jsx)(s.code,{children:"--tag Projects"}),"; quote values with spaces."]}),`
`,(0,r.jsx)(s.li,{children:"Missing values, invalid values and repeated options fail before the group is created, so you never get a half-wrong group."}),`
`,(0,r.jsxs)(s.li,{children:["Unknown ",(0,r.jsx)(s.code,{children:"--xxx"})," words are not errors; they stay in the group name as-is."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"--tag"})," is a ",(0,r.jsx)(s.strong,{children:"message group in your personal sidebar"}),", not a tenant-wide chat tag. The first time, authorize it: send ",(0,r.jsx)(s.code,{children:"/login tags"})," in a chat with that bot and confirm the link. Without authorization the group is still created and the reply tells you what is missing."]}),`
`,(0,r.jsx)(s.li,{children:"Failures to invite bots, set the tag or set the avatar are reported separately in the reply; the created group is kept."}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"create-and-start-a-task",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#create-and-start-a-task",children:"#"}),"Create and start a task"]}),`
`,(0,r.jsxs)(s.p,{children:["With ",(0,r.jsx)(s.code,{children:"--start"}),", the text after ",(0,r.jsx)(s.code,{children:"/g"})," is the ",(0,r.jsx)(s.strong,{children:"task"})," (multi-line is fine):"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"/g"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --start"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" Investigate"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" the"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" wrong"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cart"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" price,"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" start"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" from"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" the"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" last"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" release"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"@Claude"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" @Codex"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /g"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --start"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" Add"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" tracking"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" to"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" the"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" checkout"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" page"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["You can also quote a message and send just ",(0,r.jsx)(s.code,{children:"/g --start"}),"; the quoted message is the task."]}),`
`,(0,r.jsxs)(s.p,{children:["To make a bot's ",(0,r.jsx)(s.code,{children:"/g"})," start tasks by default, set ",(0,r.jsx)(s.code,{children:'"autoStart": true'})," for it (next section) and you no longer need ",(0,r.jsx)(s.code,{children:"--start"}),"; add ",(0,r.jsx)(s.code,{children:"--no-start"})," when you only want a group. With multiple bots, the first @-mentioned bot is the creator. Multi-line command recognition uses only that creator's shared configuration, so another bot's ",(0,r.jsx)(s.code,{children:"autoStart"})," cannot split the routing decision."]}),`
`,(0,r.jsxs)(s.p,{children:["Options (",(0,r.jsx)(s.code,{children:"--start"}),", ",(0,r.jsx)(s.code,{children:"--tag"}),", …) are read from the first line only; later lines are kept verbatim as the task. If the first line of the task itself contains words like ",(0,r.jsx)(s.code,{children:"--tag"}),", put ",(0,r.jsx)(s.code,{children:"--"})," before the task, e.g. ",(0,r.jsx)(s.code,{children:"/g --start -- npm publish --tag canary"}),"."]}),`
`,(0,r.jsx)(s.p,{children:"After the group is created:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"The group is first named after the first 20 characters of the task, then renamed to a short title the bot's own CLI generates from the task (kept as is when the CLI has no one-shot mode or the bot is sandboxed);"}),`
`,(0,r.jsx)(s.li,{children:"The quoted message, and the command message if it has attachments, are forwarded into the new group;"}),`
`,(0,r.jsxs)(s.li,{children:["The creating bot opens a ",(0,r.jsx)(s.strong,{children:"fresh session"})," in the new group and starts right away. Its first turn is your words plus where they came from (source chat, message, thread, quote) — no context from the old session; the bot reads the originals itself;"]}),`
`,(0,r.jsx)(s.li,{children:"Local bots in the group may @ each other without approval (talk-only grants) so they can split the work;"}),`
`,(0,r.jsx)(s.li,{children:"You get a reply where you sent the command: the group link plus notes on anything that failed (start, forward, grants). A failure after the group exists never removes the group."}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["The lead-in of that first turn can be edited on the Dashboard ",(0,r.jsx)(s.strong,{children:"Customization"}),' page under "Session start → /g task group".']}),`
`,(0,r.jsxs)(s.h3,{id:"apply-a-role-profile",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#apply-a-role-profile",children:"#"}),"Apply a role profile"]}),`
`,(0,r.jsxs)(s.p,{children:["If you keep reusable collaboration personas in a ",(0,r.jsx)(s.a,{href:"/en/roles.html",children:"role profile"}),", add ",(0,r.jsx)(s.code,{children:"--role-profile"})," when creating the group:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"@Claude"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" @Codex"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /g"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --role-profile"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" collab-main"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" review"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" group"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" authorization"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["After the group is created, the creator bot applies its own entry first, then posts ",(0,r.jsx)(s.code,{children:"@Codex /role profile apply collab-main --quiet"})," in the new group so each other bot applies its own. A bot without an entry in the profile is fine; it keeps its default role."]}),`
`,(0,r.jsxs)(s.h3,{id:"set-defaults-for-a-bot",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#set-defaults-for-a-bot",children:"#"}),"Set defaults for a bot"]}),`
`,(0,r.jsxs)(s.p,{children:["If your team always uses the same set of bots and the same tag, give the bot defaults so a bare ",(0,r.jsx)(s.code,{children:"/g"})," is enough. In that bot's ",(0,r.jsx)(s.code,{children:"bots.json"})," entry:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "groupCreation"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "agents"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"cli_review_app"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_build_app"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "tag"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Projects"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "avatar"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "name"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "autoStart"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "card"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["You can also send ",(0,r.jsx)(s.code,{children:"/botconfig set groupCreation <JSON>"})," in Lark, and ",(0,r.jsx)(s.code,{children:"/botconfig unset groupCreation"})," to reset."]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Options in the command override the defaults."}),`
`,(0,r.jsxs)(s.li,{children:["With a default list, @-mentioning just one of those bots with ",(0,r.jsx)(s.code,{children:"/g"})," still brings in the whole team (deduplicated)."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"--no-agents"}),", ",(0,r.jsx)(s.code,{children:"--no-tag"})," and ",(0,r.jsx)(s.code,{children:"--avatar off"})," only drop defaults; they never remove bots you explicitly @-mentioned."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"autoStart"})," defaults to ",(0,r.jsx)(s.code,{children:"false"}),": the text after ",(0,r.jsx)(s.code,{children:"/g"})," is only the group name; with ",(0,r.jsx)(s.code,{children:"true"})," it is a task the bot starts on (",(0,r.jsx)(s.code,{children:"--no-start"})," turns that off for one command)."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"card"})," defaults to ",(0,r.jsx)(s.code,{children:"false"}),": a bare ",(0,r.jsx)(s.code,{children:"/g"})," creates the group right away and auto-titles it from the first message; with ",(0,r.jsx)(s.code,{children:"true"}),", a bare ",(0,r.jsx)(s.code,{children:"/g"})," opens the interactive form card to pick a directory and optional branch (",(0,r.jsx)(s.code,{children:"--no-card"})," skips it for one command; ",(0,r.jsx)(s.code,{children:"--card"})," opens it on demand)."]}),`
`,(0,r.jsxs)(s.li,{children:["Without ",(0,r.jsx)(s.code,{children:"groupCreation"})," and without options, only the current bot and the bots you @-mentioned join."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"add-missing-bots-to-an-existing-group",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#add-missing-bots-to-an-existing-group",children:"#"}),"Add missing bots to an existing group"]}),`
`,(0,r.jsxs)(s.p,{children:["Each bot can store its own invitation list in its ",(0,r.jsx)(s.code,{children:"bots.json"})," entry:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "inviteConfig"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "agents"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"cli_review_app"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_build_app"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["Use ",(0,r.jsx)(s.code,{children:'@bot /botconfig set inviteConfig {"agents":["Review","Build"]}'})," to save changes immediately, or ",(0,r.jsx)(s.code,{children:"@bot /botconfig unset inviteConfig"})," to clear them. This setting is independent of ",(0,r.jsx)(s.code,{children:"/g"}),"'s ",(0,r.jsx)(s.code,{children:"groupCreation"}),"; group-creation defaults are neither inherited nor migrated."]}),`
`,(0,r.jsxs)(s.p,{children:["A bot admin sends ",(0,r.jsx)(s.code,{children:"@bot /invite all"})," in a group to add missing members from that bot's ",(0,r.jsx)(s.code,{children:"inviteConfig.agents"}),". Names and app IDs resolve as they do for ",(0,r.jsx)(s.code,{children:"/g"}),", and must refer to configured Lark bots in this deployment. Each app ID is invited once; the current bot and existing members are skipped. An unknown or ambiguous entry, or an unavailable membership check, prevents invitations for the entire list. An empty list prompts configuration first. After a partial invitation failure, repeat the command to add the remaining bots."]}),`
`,(0,r.jsxs)(s.p,{children:["Bare ",(0,r.jsx)(s.code,{children:"@bot /invite"})," still displays usage help. ",(0,r.jsx)(s.code,{children:"@bot /invite @target"})," and ",(0,r.jsx)(s.code,{children:"/invite --app cli_xxx"})," continue to process only explicit targets without reading defaults. ",(0,r.jsx)(s.code,{children:"all"})," cannot be combined with explicit targets. Invitations do not change the group's name, tag or avatar."]}),`
`,(0,r.jsxs)(s.p,{children:["Revoking admin access or changing or clearing the default list during execution stops invitations that have not yet been sent. Completed invitations are kept; check access and the list before running ",(0,r.jsx)(s.code,{children:"/invite all"})," again."]}),`
`,(0,r.jsxs)(s.h2,{id:"create-a-group-in-the-dashboard",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#create-a-group-in-the-dashboard",children:"#"}),"Create a group in the Dashboard"]}),`
`,(0,r.jsxs)(s.p,{children:["Prefer not to type commands? Open the ",(0,r.jsx)(s.strong,{children:"Group Management"})," page in ",(0,r.jsx)(s.code,{children:"botmux dashboard"}),' and click "New Chat":']}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Check the bots to add (the Dashboard picks an online bot as the creator);"}),`
`,(0,r.jsx)(s.li,{children:"Enter a group name;"}),`
`,(0,r.jsx)(s.li,{children:'Optionally set "Bind Directory": new topics start the CLI there directly, without the repo picker;'}),`
`,(0,r.jsx)(s.li,{children:"Optionally choose a Lark tag (sidebar message group)."}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:['For an existing group, click "',(0,r.jsx)(s.strong,{children:"Duplicate"}),"\": the source group's bots and bound directory are preselected, and you can also copy the per-group roles."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.img,{src:"/img/groups-clone-chat.png",alt:"Duplicate a group in the Dashboard"}),`
`,(0,r.jsx)(s.em,{children:'"Duplicate" (the screenshot shows the Chinese UI): bots and bound directory are preselected; per-group roles can be copied too'})]}),`
`,(0,r.jsx)(s.p,{children:'Click "Manage" on a group to open its details. The "Leave / Disband" tab lets selected bots leave the group, or disbands it. Disbanding only succeeds when a bot in the group is the owner; otherwise have the bots leave instead.'}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.img,{src:"/img/groups-manage-danger.png",alt:"Leave and disband in the Dashboard"}),`
`,(0,r.jsx)(s.em,{children:'The "Leave / Disband" tab in group details (Chinese UI shown)'})]}),`
`,(0,r.jsxs)(s.p,{children:['The top of the Group Management page switches between "Groups / Session chats"; session chats are sorted by recent activity by default, or by creation time. See ',(0,r.jsx)(s.a,{href:"/en/dashboard.html",children:"Dashboard Control Panel"})," for more."]}),`
`,(0,r.jsxs)(s.h2,{id:"dm-dedicated-groups",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dm-dedicated-groups",children:"#"}),"DM dedicated groups"]}),`
`,(0,r.jsxs)(s.p,{children:["Once enabled, ",(0,r.jsx)(s.strong,{children:"every new message"})," you send the bot in a DM creates a group containing just you and that bot to host the conversation, and the DM gets a receipt with the group link."]}),`
`,(0,r.jsxs)(s.h3,{id:"turn-it-on",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#turn-it-on",children:"#"}),"Turn it on"]}),`
`,(0,r.jsx)(s.p,{children:"Either:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Dashboard → ",(0,r.jsx)(s.strong,{children:"Bot Config"}),' → Sessions → Session mode → for DMs choose "',(0,r.jsx)(s.strong,{children:"A dedicated group per message"}),'";']}),`
`,(0,r.jsxs)(s.li,{children:["or send ",(0,r.jsx)(s.code,{children:"/botconfig set p2pMode group"})," in Lark (",(0,r.jsx)(s.code,{children:"/botconfig unset p2pMode"}),' goes back to the default "Continuous chat").']}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["After ",(0,r.jsx)(s.code,{children:"/close"}),", the group stays. A new message in it starts a fresh session; use ",(0,r.jsx)(s.code,{children:"/resume"})," to continue the previous one."]}),`
`,(0,r.jsxs)(s.h3,{id:"how-the-group-is-named",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-the-group-is-named",children:"#"}),"How the group is named"]}),`
`,(0,r.jsxs)(s.p,{children:['Once DMs are set to "A dedicated group per message", a ',(0,r.jsx)(s.strong,{children:"Dedicated group naming"})," option appears below it. Choose there:"]}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Option"}),(0,r.jsx)(s.th,{children:"Effect"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"AI summary (default)"}),(0,r.jsx)(s.td,{children:"Use a truncated first message as a placeholder, then generate a short title and rename"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Reuse Agent session title"}),(0,r.jsx)(s.td,{children:"Use the title the CLI gives the session, with no extra model call; keep the placeholder until it's ready"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Truncate first message"}),(0,r.jsx)(s.td,{children:"Use the truncated first message as the name and never rename"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["Or in that bot's ",(0,r.jsx)(s.code,{children:"bots.json"}),":"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sessionGroup"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "naming"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"mode"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "session-title"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "maxLen"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 20"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"mode"})," is ",(0,r.jsx)(s.code,{children:"ai-summary"})," / ",(0,r.jsx)(s.code,{children:"session-title"})," / ",(0,r.jsx)(s.code,{children:"truncate"}),"; ",(0,r.jsx)(s.code,{children:"maxLen"})," is the maximum title length (default 20)."]}),`
`,(0,r.jsx)(s.p,{children:"Notes:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"The group is named automatically once; later title changes are not followed, and a name you set by hand is never overwritten."}),`
`,(0,r.jsx)(s.li,{children:'"Reuse Agent session title" uses native titles from Codex and local Antigravity sessions. It also accepts titles set through BotMux, including renames in the Dashboard or inside a session.'}),`
`,(0,r.jsxs)(s.li,{children:['For AI summaries, Codex uses an isolated lightweight call: low reasoning, none of your hooks, plugins, MCP servers or project instructions, only the login credentials and model gateway settings. Enter a lightweight model your account can use in "',(0,r.jsx)(s.strong,{children:"Summary model (Codex)"}),'" (',(0,r.jsx)(s.code,{children:"naming.model"})," in bots.json), or leave it blank to use the bot's model. This only affects group naming, not conversations."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"change-the-tag-on-close",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#change-the-tag-on-close",children:"#"}),"Change the tag on close"]}),`
`,(0,r.jsxs)(s.p,{children:['By default, dedicated groups go into a message group in your sidebar (such as "XX sessions"). To move closed sessions into another message group automatically (for example "Closed"), set ',(0,r.jsx)(s.strong,{children:"Tag after closing"}),' under Dashboard "Bot Config → Sessions → Session mode → Direct messages" (shown once DMs are set to "A dedicated group per message"). Leave it empty to disable.']}),`
`,(0,r.jsxs)(s.p,{children:["Equivalent ",(0,r.jsx)(s.code,{children:"bots.json"}),":"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "p2pMode"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "group"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sessionGroup"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "tag"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "mode"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "feed-group"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "name"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Active"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "closedName"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Closed"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"Rules:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["The move only happens after a ",(0,r.jsx)(s.strong,{children:"successful"})," ",(0,r.jsx)(s.code,{children:"/close"})," (or the close-card button). ",(0,r.jsx)(s.code,{children:"/stop"}),", failed closes, crashes and background cleanup never trigger it."]}),`
`,(0,r.jsx)(s.li,{children:"The group is added to the new message group first, then removed from the old one. A missing message group is created; one with the same name is reused. The group and its history are untouched."}),`
`,(0,r.jsxs)(s.li,{children:["Only personal message groups (",(0,r.jsx)(s.code,{children:"feed-group"}),") are supported, using the group creator's authorization; send ",(0,r.jsx)(s.code,{children:"/login tags"})," if it's missing."]}),`
`,(0,r.jsx)(s.li,{children:"The move runs in the background; failures are reported separately."}),`
`,(0,r.jsx)(s.li,{children:'Resuming a session does not move the group back. Clearing "Tag after closing" turns the feature off without bulk-migrating existing groups.'}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"disband-a-dedicated-group-dismiss",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#disband-a-dedicated-group-dismiss",children:"#"}),"Disband a dedicated group: ",(0,r.jsx)(s.code,{children:"/dismiss"})]}),`
`,(0,r.jsxs)(s.p,{children:["Want to delete the whole group? Send ",(0,r.jsx)(s.code,{children:"/dismiss"})," at the top level of the dedicated group. The bot replies with a confirmation card listing:"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"The sessions in this group that will be closed (including other local bots' sessions in this group);"}),`
`,(0,r.jsx)(s.li,{children:"Disbanding this Lark group (it disappears for all members; cannot be undone);"}),`
`,(0,r.jsx)(s.li,{children:"Removing the session-group record (resuming these sessions later will not recreate the group)."}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:['Click "',(0,r.jsx)(s.strong,{children:"Disband"}),'" to proceed. On success the group disappears and you get the result as a private card. The card also lists the worktrees those sessions used, with a one-click cleanup (equivalent to ',(0,r.jsx)(s.code,{children:"git worktree remove --force"}),": uncommitted changes are lost, branches and committed work stay). If you don't click it, they are kept."]}),`
`,(0,r.jsx)(s.p,{children:"Limits and notes:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Only the person who created the group, with bot operator permission, can run it."}),`
`,(0,r.jsxs)(s.li,{children:["The bot must own the group, or be its creator with the ",(0,r.jsx)(s.code,{children:"im:chat:operate_as_owner"})," permission."]}),`
`,(0,r.jsx)(s.li,{children:"In a dedicated group it only works at the top level, not in subtopics. DMs are not supported. For ordinary groups, see below."}),`
`,(0,r.jsxs)(s.li,{children:["It stops without disbanding, and explains why in the group, when: the group has a shared session attached via ",(0,r.jsx)(s.code,{children:"/adopt"})," (run ",(0,r.jsx)(s.code,{children:"/detach"})," first), another local bot is offline, a session couldn't be closed safely, or a new session appeared during confirmation."]}),`
`,(0,r.jsxs)(s.li,{children:["If disbanding fails, sessions that were closed stay closed; send ",(0,r.jsx)(s.code,{children:"/dismiss"})," again to retry."]}),`
`,(0,r.jsxs)(s.li,{children:["Code and worktrees are not deleted by default. To end the session but keep the group, use ",(0,r.jsx)(s.code,{children:"/close"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"ordinary-and-topic-groups",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ordinary-and-topic-groups",children:"#"}),"Ordinary and topic groups"]}),`
`,(0,r.jsxs)(s.p,{children:["Groups that were not opened from a DM (ordinary and topic groups) also accept ",(0,r.jsx)(s.code,{children:"/dismiss"}),", from any topic, when both hold:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"The sender has bot operator permission;"}),`
`,(0,r.jsx)(s.li,{children:"The bot owns the group and is the only bot in it. Lark cannot confirm in advance whether a disband would succeed otherwise, so the bot replies that it has no permission and closes no session."}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"The confirmation card lists every session this machine's bots hold in the group (every topic's session in a topic group) and states that the whole group is disbanded for everyone in it. After you confirm, those sessions are closed first, and the group is disbanded only once all of them are closed; the result arrives as a private card. It stops in the same cases as above."}),`
`,(0,r.jsxs)(s.h2,{id:"follow-the-owner-into-new-groups",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#follow-the-owner-into-new-groups",children:"#"}),"Follow the owner into new groups"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"ownerGroupFollow"})," is off by default for every bot. When enabled, the bot uses its owner’s own user authorization to check for new group memberships every 60 seconds. The first complete scan records existing groups; later scans invite the bot to newly joined groups."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:'@bot /botconfig set ownerGroupFollow {"enabled":true,"excludeChatIds":["oc_example"]}'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"@bot /botconfig unset ownerGroupFollow"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["The switch is in Dashboard → Bot defaults → Common → Working directory. The owner must authorize chat listing, member invitations and continued access, for example ",(0,r.jsx)(s.code,{children:"/login --scope im:chat:read im:chat.members:write_only offline_access"}),". The app must also enable those user scopes. Existing platform authorization follows this bot’s credential policy."]}),`
`,(0,r.jsx)(s.p,{children:"Excluded groups receive no invitation. Once removed, the bot is not automatically re-added. Turning the feature off and back on establishes a fresh baseline. Invitation permissions and external-group restrictions still apply; failures are reported to the owner in a direct message. Periodic scanning cannot capture joins followed by leaves between scans."})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["en%2Fgroup.md"]={toc:[{id:"create-a-group-with-g",text:"Create a group with `/g`",depth:2},{id:"group-name-and-avatar",text:"Group name and avatar",depth:3},{id:"bring-several-bots-along",text:"Bring several bots along",depth:3},{id:"all-options",text:"All options",depth:3},{id:"create-and-start-a-task",text:"Create and start a task",depth:3},{id:"apply-a-role-profile",text:"Apply a role profile",depth:3},{id:"set-defaults-for-a-bot",text:"Set defaults for a bot",depth:3},{id:"add-missing-bots-to-an-existing-group",text:"Add missing bots to an existing group",depth:3},{id:"create-a-group-in-the-dashboard",text:"Create a group in the Dashboard",depth:2},{id:"dm-dedicated-groups",text:"DM dedicated groups",depth:2},{id:"turn-it-on",text:"Turn it on",depth:3},{id:"how-the-group-is-named",text:"How the group is named",depth:3},{id:"change-the-tag-on-close",text:"Change the tag on close",depth:3},{id:"disband-a-dedicated-group-dismiss",text:"Disband a dedicated group: `/dismiss`",depth:3},{id:"ordinary-and-topic-groups",text:"Ordinary and topic groups",depth:4},{id:"follow-the-owner-into-new-groups",text:"Follow the owner into new groups",depth:2}],title:"Create a Session Group in One Step",headingTitle:"Create a Session Group in One Step",frontmatter:{}},n.d(s,{},{default:o})}}]);