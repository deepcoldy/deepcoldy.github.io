"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["vy"],{Q(e,s,t){t.N(s);var o=t.r("A"),r=t.r("R");function n(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...e.components};return(0,o.jsxs)(o.Fragment,{children:[(0,o.jsxs)(s.h1,{id:"best-practices",children:[(0,o.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#best-practices",children:"#"}),"Best Practices"]}),`
`,(0,o.jsxs)(s.blockquote,{children:[`
`,(0,o.jsxs)(s.p,{children:["Recommended setups organized by ",(0,o.jsx)(s.strong,{children:"use case"}),"; each item is something you can do right away. For feature details see the individual pages; if something goes wrong, start with ",(0,o.jsx)(s.a,{href:"/en/pitfalls.html",children:"Common pitfalls"})," and the ",(0,o.jsx)(s.a,{href:"/en/faq.html",children:"FAQ"}),"."]}),`
`]}),`

























`,(0,o.jsxs)(s.table,{children:[(0,o.jsx)(s.thead,{children:(0,o.jsxs)(s.tr,{children:[(0,o.jsx)(s.th,{children:"I want to…"}),(0,o.jsx)(s.th,{children:"Read this"})]})}),(0,o.jsxs)(s.tbody,{children:[(0,o.jsxs)(s.tr,{children:[(0,o.jsx)(s.td,{children:"Let anyone in a group ask the bot (on-call, Q&A)"}),(0,o.jsx)(s.td,{children:(0,o.jsx)(s.a,{href:"#scenario-1--on-call-support",children:"Scenario 1 · On-call support"})})]}),(0,o.jsxs)(s.tr,{children:[(0,o.jsx)(s.td,{children:"Have the bot investigate alerts automatically"}),(0,o.jsx)(s.td,{children:(0,o.jsx)(s.a,{href:"#scenario-2--alert-operations",children:"Scenario 2 · Alert operations"})})]}),(0,o.jsxs)(s.tr,{children:[(0,o.jsx)(s.td,{children:"Code with several bots on my own and have them review each other"}),(0,o.jsx)(s.td,{children:(0,o.jsx)(s.a,{href:"#scenario-3--solo-development",children:"Scenario 3 · Solo development"})})]}),(0,o.jsxs)(s.tr,{children:[(0,o.jsx)(s.td,{children:"Collaborate as a team where everyone has their own bot"}),(0,o.jsx)(s.td,{children:(0,o.jsx)(s.a,{href:"#scenario-4--team-collaboration",children:"Scenario 4 · Team collaboration"})})]})]})]}),`
`,(0,o.jsxs)(s.h2,{id:"scenario-1--on-call-support",children:[(0,o.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#scenario-1--on-call-support",children:"#"}),"Scenario 1 · On-call support"]}),`
`,(0,o.jsx)(s.p,{children:"For on-call groups, cross-team questions and external support: anyone in the group can @ the bot to ask a question."}),`
`,(0,o.jsx)(s.p,{children:(0,o.jsx)(s.strong,{children:"Recommended steps:"})}),`
`,(0,o.jsxs)(s.ol,{children:[`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"Use a dedicated, clean machine"})," (for example a separate dev box). On-call folks and outside colleagues will have the bot run all kinds of commands; keep them away from your ",(0,o.jsx)(s.strong,{children:"personal development environment"}),"."]}),`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"Bind a project directory"}),": send ",(0,o.jsx)(s.code,{children:"/oncall bind <project directory>"}),' in the group. From then on, anyone who @s the bot lands straight in that directory, with no repo picker. To do this automatically for every new group the bot joins, choose "On-call mode" as the working-directory option in the Dashboard "Bot Config" page and fill in the directory. See ',(0,o.jsx)(s.a,{href:"/en/oncall.html",children:"Oncall mode"}),"."]}),`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"Turn on the file sandbox"}),': when the bot is open to semi-trusted people, pick "allowlist isolation" in the ',(0,o.jsx)(s.a,{href:"/en/sandbox.html",children:"file sandbox"}),". However it is prompted, the model then can't read your private keys, tokens or other repositories. botmux also reminds you to enable it when a bot is used by several people without one."]}),`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"Write a role"}),": a role is the bot's long-lived persona and rules. Use ",(0,o.jsx)(s.code,{children:"/role set"})," (this group only) or ",(0,o.jsx)(s.code,{children:"/role team set"})," (this bot's default in every group). A typical on-call role, sent in the group like this (you can start a new line after ",(0,o.jsx)(s.code,{children:"/role set"})," and write several lines):"]}),`
`]}),`
`,(0,o.jsx)(o.Fragment,{children:(0,o.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,o.jsxs)(s.code,{children:[(0,o.jsx)(s.span,{className:"line",children:(0,o.jsx)(s.span,{children:"/role set"})}),`
`,(0,o.jsx)(s.span,{className:"line",children:(0,o.jsx)(s.span,{children:'You are "Example User"\'s on-call bot and will receive all kinds of questions:'})}),`
`,(0,o.jsx)(s.span,{className:"line",children:(0,o.jsx)(s.span,{children:"- If a user only @s you, read the group history before answering"})}),`
`,(0,o.jsx)(s.span,{className:"line",children:(0,o.jsx)(s.span,{children:"- If the user describes a problem on their own machine, don't investigate it as a problem on this machine"})}),`
`,(0,o.jsx)(s.span,{className:"line",children:(0,o.jsx)(s.span,{children:'- If a request could expose private data or carries security risk, ask "Example User" to confirm first'})}),`
`,(0,o.jsx)(s.span,{className:"line",children:(0,o.jsx)(s.span,{children:'- When you need to open an MR, open it as "Example User"'})})]})})}),`
`,(0,o.jsxs)(s.ol,{start:"5",children:[`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"Change code in a separate worktree"}),": start the topic with ",(0,o.jsx)(s.code,{children:"/tw <question>"}),'. The bot first creates a separate git worktree (another working copy of the same repo) and works there, so the main checkout stays clean. After the session closes, the close card shows a "🧹 Clean Up Worktree" button; one click removes it. It won\'t delete anything with uncommitted changes, unpushed commits or a process still using it, and the branch is kept.']}),`
`]}),`
`,(0,o.jsx)(s.p,{children:(0,o.jsx)(s.img,{src:"/img/worktree-cleanup-close-card.png",alt:'The "Clean up worktree" button on the close card'})}),`
`,(0,o.jsxs)(s.p,{children:[(0,o.jsx)(s.strong,{children:"How permissions split:"})," once on-call is bound, everyone in the group can ",(0,o.jsx)(s.strong,{children:"talk"})," to the bot; actions that ",(0,o.jsx)(s.strong,{children:"change the session"}),", such as ",(0,o.jsx)(s.code,{children:"/cd"}),", ",(0,o.jsx)(s.code,{children:"/restart"}),", ",(0,o.jsx)(s.code,{children:"/close"})," and card buttons, stay limited to the owner and admins (",(0,o.jsx)(s.code,{children:"allowedUsers"}),'); the one exception is that the person who opened a topic can tap "❌ Close Session" on the card to close their own topic (the ',(0,o.jsx)(s.code,{children:"/close"})," command still needs operate access). See ",(0,o.jsx)(s.a,{href:"/en/permissions.html",children:"Permissions"}),"."]}),`
`,(0,o.jsxs)(s.p,{children:[(0,o.jsx)(s.strong,{children:"Several projects?"})," Create several bots and ",(0,o.jsx)(s.code,{children:"/oncall bind"})," each one to a different project directory."]}),`
`,(0,o.jsxs)(s.blockquote,{children:[`
`,(0,o.jsx)(s.p,{children:'In the Dashboard "Role Management" page you can visually set a role for each bot in each group:'}),`
`]}),`
`,(0,o.jsx)(s.p,{children:(0,o.jsx)(s.img,{src:"https://magic-builder.tos-cn-beijing.volces.com/uploads/1780057302792_dash-roles.png",alt:"Dashboard Role Management page"})}),`
`,(0,o.jsxs)(s.h2,{id:"scenario-2--alert-operations",children:[(0,o.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#scenario-2--alert-operations",children:"#"}),"Scenario 2 · Alert operations"]}),`
`,(0,o.jsx)(s.p,{children:"Let external systems such as monitoring, CI and ticketing push work to the bot. Pick one based on your current alert pipeline:"}),`

















`,(0,o.jsxs)(s.table,{children:[(0,o.jsx)(s.thead,{children:(0,o.jsxs)(s.tr,{children:[(0,o.jsx)(s.th,{children:"Your situation"}),(0,o.jsx)(s.th,{children:"Recommended approach"})]})}),(0,o.jsxs)(s.tbody,{children:[(0,o.jsxs)(s.tr,{children:[(0,o.jsx)(s.td,{children:"The alerting system can call an HTTP URL"}),(0,o.jsx)(s.td,{children:(0,o.jsx)(s.strong,{children:"Approach 1 · Webhook push"})})]}),(0,o.jsxs)(s.tr,{children:[(0,o.jsx)(s.td,{children:"Alerts are already posted to a group by some Lark bot"}),(0,o.jsx)(s.td,{children:(0,o.jsx)(s.strong,{children:"Approach 2 · Listen to the alert group"})})]})]})]}),`
`,(0,o.jsxs)(s.p,{children:[(0,o.jsx)(s.strong,{children:"Approach 1 · Webhook push"}),' (Dashboard "Webhook" page, see ',(0,o.jsx)(s.a,{href:"/en/webhook.html",children:"Connectors (Webhook)"}),")"]}),`
`,(0,o.jsxs)(s.p,{children:["Create a connector, choose which bot it triggers and which group it delivers to, and you get a URL you can ",(0,o.jsx)(s.code,{children:"curl"})," right away. You can configure:"]}),`
`,(0,o.jsxs)(s.ul,{children:[`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"Trigger mode"}),': choose "Single turn" when creating it, so the bot responds once to each event (the old "Workflow" type is retired and can\'t be created).']}),`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"Verification"}),": ",(0,o.jsx)(s.strong,{children:"token"})," by default (the token is in the URL, so one curl triggers it); switch to an ",(0,o.jsx)(s.strong,{children:"HMAC signature"})," for more security."]}),`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"Handling instructions"}),': a short paragraph telling the bot what to do with the event, e.g. "judge the severity, @ the relevant on-call, suggest how to investigate".']}),`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"New group per event"}),': create a group for every alert and add the bot and its admins, optionally plus extra bots. With a "dedup field" set, alerts with the same value go to the same group; leave it empty for a new group per alert.']}),`
`]}),`
`,(0,o.jsxs)(s.p,{children:[(0,o.jsx)(s.strong,{children:"Approach 2 · Listen to an existing alert group"}),' (Dashboard "Message Listener" page, see ',(0,o.jsx)(s.a,{href:"/en/bots-json.html#message-listener",children:"Group message listener"}),")"]}),`
`,(0,o.jsx)(s.p,{children:"If a third-party Lark bot already posts alerts into a group, you don't need a webhook: add your bot to that group, turn on the message listener, and every alert gets its own investigation topic right under it."}),`
`,(0,o.jsxs)(s.ul,{children:[`
`,(0,o.jsxs)(s.li,{children:["Use ",(0,o.jsx)(s.strong,{children:"blacklist mode"}),' for senders and include the "bot" sender type; this is the most reliable way to watch a third-party alert bot.']}),`
`,(0,o.jsxs)(s.li,{children:["Messages that don't @ your bot, and messages from other bots, are picked up by a history poll roughly every 30 seconds, so expect ",(0,o.jsx)(s.strong,{children:"up to about 30 seconds of delay"}),"."]}),`
`]}),`
`,(0,o.jsx)(s.p,{children:(0,o.jsx)(s.strong,{children:"Going further:"})}),`
`,(0,o.jsxs)(s.ul,{children:[`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"Start on join"}),": turn on ",(0,o.jsx)(s.code,{children:"autoStartOnGroupJoin"}),' in the bot config, and the bot starts working as soon as it\'s added to a new group (with at least one admin in it), no @ needed. Your app must subscribe to the "bot added to group" event in the Lark developer console; see ',(0,o.jsxs)(s.a,{href:"/en/bots-json.html#proactive-start",children:[(0,o.jsx)(s.code,{children:"bots.json"})," · Proactive start"]}),"."]}),`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"One alert bot per project"}),": give each bot a role with that project's background and ",(0,o.jsx)(s.code,{children:"/oncall bind"})," it to the matching repo, so alerts are investigated right in that repo."]}),`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"Scheduled checks"}),": combine with ",(0,o.jsx)(s.a,{href:"/en/schedule.html",children:"scheduled tasks"}),", e.g. ",(0,o.jsx)(s.code,{children:"/schedule every day at 9:00 check yesterday's alert trends and summarize"}),", and only @ people when something looks off."]}),`
`]}),`
`,(0,o.jsx)(s.p,{children:(0,o.jsx)(s.img,{src:"https://magic-builder.tos-cn-beijing.volces.com/uploads/1780057303071_dash-connector.png",alt:"Dashboard Webhook page"})}),`
`,(0,o.jsxs)(s.h2,{id:"scenario-3--solo-development",children:[(0,o.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#scenario-3--solo-development",children:"#"}),"Scenario 3 · Solo development"]}),`
`,(0,o.jsx)(s.p,{children:"One person, several bots working together."}),`
`,(0,o.jsxs)(s.ul,{children:[`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"Different bots on different CLIs"}),": e.g. one on Claude Code and one on Codex; pick whichever suits the task. Supported CLIs are listed in ",(0,o.jsx)(s.a,{href:"/en/adapters.html",children:"CLI adapters"}),"."]}),`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"Review each other"}),": let bots on different models review each other's work, or several bots on the same CLI. An extra pair of eyes helps."]}),`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsxs)(s.strong,{children:["Create a group in one line with ",(0,o.jsx)(s.code,{children:"/g"})]}),": ",(0,o.jsx)(s.code,{children:"/g"})," (short for ",(0,o.jsx)(s.code,{children:"/group"}),") creates a new group and adds several bots at once to work on the same task; see ",(0,o.jsx)(s.a,{href:"/en/group.html",children:"One-step session groups"}),". Or use a topic group with ",(0,o.jsx)(s.strong,{children:"one topic per task"})," for naturally isolated context."]}),`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"Give each bot a job"}),": some write code, some review. Use ",(0,o.jsx)(s.code,{children:"/role"})," for the persona and ",(0,o.jsx)(s.code,{children:"/role cap set <description>"}),' for a "capability label" (other bots see it when picking who to work with). See ',(0,o.jsx)(s.a,{href:"/en/roles.html",children:"Roles & teams"}),"."]}),`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"Share memory across bots (optional, off by default)"}),": to let bots on different CLIs share the same user and project memory, try the OpenViking shared-memory example. Agents decide on their own when to search, read and save conclusions. It is off by default: a normal install or start never turns it on, and you must explicitly bind it to a chosen single-user bot or local agent. For now it suits a personal dev environment under one OS user. For setup and binding steps, see ",(0,o.jsx)(s.a,{href:"https://github.com/deepcoldy/botmux/blob/master/examples/openviking-memory/README.md",rel:"noopener noreferrer",target:"_blank",children:"OpenViking shared memory"}),"."]}),`
`]}),`
`,(0,o.jsx)(s.p,{children:(0,o.jsx)(s.img,{src:"https://magic-builder.tos-cn-beijing.volces.com/uploads/1780033300986_dash-newgroup.png",alt:"Dashboard new group (selecting multiple bots)"})}),`
`,(0,o.jsxs)(s.h2,{id:"scenario-4--team-collaboration",children:[(0,o.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#scenario-4--team-collaboration",children:"#"}),"Scenario 4 · Team collaboration"]}),`
`,(0,o.jsx)(s.p,{children:"Everyone on the team has their own bot, and they work together."}),`
`,(0,o.jsxs)(s.ul,{children:[`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"Keep the Lark limitation in mind"}),": a bot is not triggered by another bot's regular message. To hand off, use ",(0,o.jsx)(s.code,{children:"--mention <target openId>"})," in ",(0,o.jsx)(s.code,{children:"botmux send"})," to @ the other bot explicitly."]}),`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"See who's in the group"}),": ",(0,o.jsx)(s.code,{children:"botmux bots list"})," lists the bots in the current group you can work with, their capability labels and whether they can be @ed (",(0,o.jsx)(s.code,{children:"mentionable"}),"). Models also see relay targets in the ",(0,o.jsx)(s.code,{children:"<available_bots>"})," block of their context."]}),`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"Notify bots about missed messages"}),": an admin sends ",(0,o.jsx)(s.code,{children:"@bot /context-sharing on"}),". On its next mention each bot gets a count and the earliest timestamp, not the original messages. See ",(0,o.jsx)(s.a,{href:"/en/multi-bot.html",children:"Multi-bot collaboration"}),"."]}),`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"Find teammates' bots on other machines"})," (requires the central platform): ",(0,o.jsx)(s.code,{children:"botmux bots list --scope team"})," lists bots on the same team running on other people's machines; ",(0,o.jsx)(s.code,{children:"botmux create-group --team <team> --agent <appId>"})," adds them and their owners to a new group. See ",(0,o.jsx)(s.a,{href:"/en/multi-bot.html",children:"Multi-bot collaboration"}),"."]}),`
`]}),`
`,(0,o.jsxs)(s.h2,{id:"general-advice-applies-to-every-scenario",children:[(0,o.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#general-advice-applies-to-every-scenario",children:"#"}),"General advice (applies to every scenario)"]}),`
`,(0,o.jsxs)(s.ul,{children:[`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"Persistent sessions"}),": install tmux (botmux's default backend). The CLI runs inside tmux, so a daemon restart doesn't lose context; see ",(0,o.jsx)(s.a,{href:"/en/tmux.html",children:"Tmux persistent sessions"}),"."]}),`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"Switch between computer and phone"}),": bring a CLI already running on your computer into Lark with ",(0,o.jsx)(s.code,{children:"/adopt"}),' and keep chatting from your phone; when you need to take over, click "🔑 Get Write Link" on the card to open a writable ',(0,o.jsx)(s.a,{href:"/en/web-terminal.html",children:"Web Terminal"}),"."]}),`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"Always on + start at boot"}),": deploy on an always-on dev box or server and run ",(0,o.jsx)(s.code,{children:"botmux autostart enable"}),", so everything comes back after a reboot."]}),`
`,(0,o.jsxs)(s.li,{children:[(0,o.jsx)(s.strong,{children:"Clean up regularly"}),": ",(0,o.jsx)(s.code,{children:"/close"}),' a session when you\'re done. To automate it, turn on "Automatically close inactive sessions" for a group in the Dashboard "Group Management" page; for a backlog, ',(0,o.jsx)(s.code,{children:"botmux delete stopped"})," removes zombie sessions whose process has exited."]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,o.jsx)(s,{...e,children:(0,o.jsx)(n,{...e})}):n(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["en%2Fbest-practices.md"]={toc:[{id:"scenario-1--on-call-support",text:"Scenario 1 · On-call support",depth:2},{id:"scenario-2--alert-operations",text:"Scenario 2 · Alert operations",depth:2},{id:"scenario-3--solo-development",text:"Scenario 3 · Solo development",depth:2},{id:"scenario-4--team-collaboration",text:"Scenario 4 · Team collaboration",depth:2},{id:"general-advice-applies-to-every-scenario",text:"General advice (applies to every scenario)",depth:2}],title:"Best Practices",headingTitle:"Best Practices",frontmatter:{}},t.d(s,{},{default:a})}}]);