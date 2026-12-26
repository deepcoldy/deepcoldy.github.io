"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["8j"],{zN(e,s,n){n.N(s);var r=n.r("A"),i=n.r("R");function o(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"on-call-mode",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#on-call-mode",children:"#"}),"On-Call Mode"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.video,{src:"../img/video-v6-oncall-voice-en.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,r.jsxs)(s.p,{children:["Add a bot to a duty, alert, or Q&A group and bind it to a project directory. From then on ",(0,r.jsx)(s.strong,{children:"anyone in the group"})," can @ it with a question. No repo picker, no access request: the bot answers from that directory."]}),`
`,(0,r.jsx)(s.p,{children:'It fits groups where "lots of people ask, at any time, about the same project": duty groups, alert groups, cross-team Q&A groups.'}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Adding the bot to a group does not open it up."})," Everyone in the group can talk to it only after an on-call binding (or after a bare ",(0,r.jsx)(s.code,{children:"/grant"})," opens the whole group). Without either, a non-listed member who @-mentions it is blocked and gets a grant request card. See ",(0,r.jsx)(s.a,{href:"/en/permissions.html#being-added-to-a-group-is-not-authorization",children:"Permissions & Access · Being added to a group is not authorization"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"what-changes-once-its-on",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#what-changes-once-its-on",children:"#"}),"What changes once it's on"]}),`






























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{}),(0,r.jsx)(s.th,{children:"Before binding"}),(0,r.jsx)(s.th,{children:"After binding"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Who can @ the bot and chat"}),(0,r.jsxs)(s.td,{children:["Only the owner, admins (",(0,r.jsx)(s.code,{children:"allowedUsers"}),") and granted users"]}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.strong,{children:"Everyone"})," in the group, including other bots in it"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Message quota"}),(0,r.jsx)(s.td,{children:"Guests admitted by grant cards are quota-limited"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"Unlimited"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Where new topics start"}),(0,r.jsx)(s.td,{children:"Repo picker card, or the bot's default directory"}),(0,r.jsx)(s.td,{children:"Straight into the bound directory"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Who can change session state (",(0,r.jsx)(s.code,{children:"/cd"}),", ",(0,r.jsx)(s.code,{children:"/restart"}),", ",(0,r.jsx)(s.code,{children:"/close"}),", card buttons)"]}),(0,r.jsx)(s.td,{children:"Owner / admins; whoever opened a topic can close it"}),(0,r.jsx)(s.td,{children:"Same on both sides"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["Bindings are ",(0,r.jsx)(s.strong,{children:"per bot"}),": in a group with several bots, only the bound one opens up to the group."]}),`
`,(0,r.jsxs)(s.h2,{id:"how-to-turn-it-on-pick-one",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-to-turn-it-on-pick-one",children:"#"}),"How to turn it on (pick one)"]}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"You want to…"}),(0,r.jsx)(s.th,{children:"Use"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Start using it in one group right now"}),(0,r.jsxs)(s.td,{children:["Option 1: send ",(0,r.jsx)(s.code,{children:"/oncall bind"})," in the group"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Enable it group by group in a web UI"}),(0,r.jsx)(s.td,{children:'Option 2: Dashboard "Group Management"'})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Have it on automatically in every group the bot joins"}),(0,r.jsx)(s.td,{children:'Option 3: Dashboard "Bot Config"'})]})]})]}),`
`,(0,r.jsxs)(s.h3,{id:"option-1-send-a-command-in-the-group",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#option-1-send-a-command-in-the-group",children:"#"}),"Option 1: Send a command in the group"]}),`
`,(0,r.jsx)(s.p,{children:"@ the bot in the group and send:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,r.jsx)(s.code,{children:(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"/oncall bind ~/projects/your-service"})})})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Only the @-mentioned bot is bound. Bind several at once: ",(0,r.jsx)(s.code,{children:"@bot1 @bot2 /oncall bind <path>"}),"."]}),`
`,(0,r.jsx)(s.li,{children:"The directory is created if it doesn't exist."}),`
`,(0,r.jsxs)(s.li,{children:["Requires operate rights (owner / ",(0,r.jsx)(s.code,{children:"allowedUsers"}),")."]}),`
`,(0,r.jsxs)(s.li,{children:["From the ",(0,r.jsx)(s.strong,{children:"next new topic"})," in this group, the bot starts in this directory."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"option-2-per-group-in-dashboard-group-management",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#option-2-per-group-in-dashboard-group-management",children:"#"}),'Option 2: Per group in Dashboard "Group Management"']}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["Open the Dashboard ",(0,r.jsx)(s.strong,{children:"Group Management"})," page, find the group, click ",(0,r.jsx)(s.strong,{children:"Manage"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:["Switch to the ",(0,r.jsx)(s.strong,{children:"Bot settings"})," tab and pick the bot on the left."]}),`
`,(0,r.jsxs)(s.li,{children:["Under ",(0,r.jsx)(s.strong,{children:"Oncall Mode"}),", click ",(0,r.jsx)(s.strong,{children:"Enable"}),", fill in the working directory, and click ",(0,r.jsx)(s.strong,{children:"Save"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["This affects only this bot in this group. The directory must already exist. Turn ",(0,r.jsx)(s.strong,{children:"Enable"})," off and save to unbind."]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/img/oncall-group-manage-bots.png",alt:"Oncall Mode under Group Management · Bot settings"})}),`
`,(0,r.jsxs)(s.h3,{id:"option-3-every-group-via-dashboard-bot-config",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#option-3-every-group-via-dashboard-bot-config",children:"#"}),'Option 3: Every group via Dashboard "Bot Config"']}),`
`,(0,r.jsxs)(s.p,{children:["Open the ",(0,r.jsx)(s.strong,{children:"Bot Config"})," page, select the bot, choose ",(0,r.jsx)(s.strong,{children:"On-call mode"})," under ",(0,r.jsx)(s.strong,{children:"Default Working Directory"}),", fill in a directory, and click ",(0,r.jsx)(s.strong,{children:"Save"}),"."]}),`
`,(0,r.jsx)(s.p,{children:"That section is a three-way choice:"}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Option"}),(0,r.jsx)(s.th,{children:"Effect"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Pick a repo each time (default)"}),(0,r.jsx)(s.td,{children:"New sessions show the repo picker in Feishu first"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Fixed default directory"}),(0,r.jsx)(s.td,{children:"New sessions start in this directory; permissions unchanged"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"On-call mode"})}),(0,r.jsx)(s.td,{children:"Groups auto-bind to this directory and chat opens to the whole group"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"With On-call mode selected:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"When auto-binding happens"}),": the first time the bot receives a message in a group that isn't bound yet, it binds that group to this directory. New and existing groups alike. Binding happens before the permission check, so the first person (or alert bot) to speak doesn't get a grant card."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Groups that are already bound are left alone"}),", whether bound manually or by another bot."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsxs)(s.strong,{children:["A group that was unbound (",(0,r.jsx)(s.code,{children:"/oncall unbind"}),", or disabled in the Dashboard) is never auto-bound again."]})," To bind it again, send ",(0,r.jsx)(s.code,{children:"/oncall bind <path>"})," in the group."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"DMs and other sessions use this directory too"}),": the bot's new DM and topic sessions start here by default (DMs are not opened to everyone because of this)."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"When you switch back to one of the other two options"}),", groups that were auto-bound and still point at this directory are unbound together. Groups you bound manually to another directory stay as they are."]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:'The bot card shows "N chats bound now · M chats auto-bound before". "Auto-bound before" is the size of the auto-bind list, not the current binding count: groups that were unbound, or released when switching modes, are counted too, and none of them will be auto-bound again.'}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/img/oncall-bot-chat-counts-en.png",alt:"On-call binding counts in Bot Config"})}),`
`,(0,r.jsxs)(s.h2,{id:"commands",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#commands",children:"#"}),"Commands"]}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Command"}),(0,r.jsx)(s.th,{children:"What it does"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/oncall bind <path>"})}),(0,r.jsxs)(s.td,{children:["Bind this bot to the directory in this group; if already bound, switch to the new one. Several bots: ",(0,r.jsx)(s.code,{children:"@bot1 @bot2 /oncall bind <path>"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/oncall unbind"})}),(0,r.jsx)(s.td,{children:"Remove this bot's binding in this group; new topics go back to the repo picker"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/oncall status"})}),(0,r.jsxs)(s.td,{children:["Show the directory this bot is bound to here (plain ",(0,r.jsx)(s.code,{children:"/oncall"})," does the same)"]})]})]})]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Subcommands also accept Chinese: ",(0,r.jsx)(s.code,{children:"绑定"}),", ",(0,r.jsx)(s.code,{children:"解绑"}),", ",(0,r.jsx)(s.code,{children:"状态"}),"."]}),`
`,(0,r.jsx)(s.li,{children:"All three must be used in a group and need operate rights."}),`
`,(0,r.jsxs)(s.li,{children:["In DM session groups (groups created automatically from a private chat), the bot writes the binding when it creates the group, and ",(0,r.jsx)(s.code,{children:"/oncall"})," can't change it. Groups created with ",(0,r.jsx)(s.code,{children:"/g"})," aren't affected; ",(0,r.jsx)(s.code,{children:"/oncall"})," works there as usual."]}),`
`,(0,r.jsxs)(s.li,{children:["After binding, ",(0,r.jsx)(s.code,{children:"/cd <path>"})," inside a session changes the directory and stays in on-call mode."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"how-permissions-are-split",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-permissions-are-split",children:"#"}),"How permissions are split"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Chat"}),": everyone in the group can ask questions, check logs and read code, with no quota. Users on the block list (",(0,r.jsx)(s.code,{children:"blockedUsers"}),") are still blocked."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Management"}),': changing directory, restarting and clicking streaming-card buttons remain owner / admin only, so group members can\'t accidentally mess up the session. Closing is the exception: whoever opened a topic can tap "❌ Close Session" to wrap it up (the ',(0,r.jsx)(s.code,{children:"/close"})," command still needs operate rights)."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Opening a few low-risk commands to group members"}),': add them under "canTalk-allowed daemon commands" in Bot Config (',(0,r.jsx)(s.code,{children:"canTalkDaemonCommands"})," in ",(0,r.jsx)(s.code,{children:"bots.json"}),"), e.g. ",(0,r.jsx)(s.code,{children:"/status /help"}),". Commands that change state, like ",(0,r.jsx)(s.code,{children:"/cd"})," and ",(0,r.jsx)(s.code,{children:"/restart"}),", are best left closed."]}),`
`]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["An on-call binding ",(0,r.jsx)(s.strong,{children:"does not restrict file access"}),". To keep group members away from secrets and other repositories, also enable ",(0,r.jsx)(s.a,{href:"/en/sandbox.html",children:"File Sandbox"})," allowlist isolation (the working directory stays writable and changes land on the host). To keep changes off your main branch, open the topic in a separate worktree with ",(0,r.jsx)(s.code,{children:"/tw"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"who-the-reply--mentions",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#who-the-reply--mentions",children:"#"}),"Who the reply @-mentions"]}),`
`,(0,r.jsxs)(s.p,{children:['In an on-call group, the "Sent to:" line at the bottom of the bot\'s reply card @-mentions ',(0,r.jsx)(s.strong,{children:"whoever asked this turn"}),", so the person who asked gets the notification. If the asker is another bot, it mentions the owner instead, so two bots don't keep pinging each other."]}),`
`,(0,r.jsxs)(s.h2,{id:"pair-it-with-scheduled-tasks",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pair-it-with-scheduled-tasks",children:"#"}),"Pair it with scheduled tasks"]}),`
`,(0,r.jsx)(s.p,{children:"In the on-call group, send:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,r.jsx)(s.code,{children:(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"/schedule 每天9:00 检查昨天的报警趋势并总结"})})})})}),`
`,(0,r.jsxs)(s.p,{children:["The bot posts a report to the group every day at that time, so someone's watching even when you're not. Scheduled tasks reuse the group's bound directory. See ",(0,r.jsx)(s.a,{href:"/en/schedule.html",children:"Scheduled Tasks"})," for more formats."]}),`
`,(0,r.jsxs)(s.h2,{id:"editing-botsjson-by-hand",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#editing-botsjson-by-hand",children:"#"}),"Editing ",(0,r.jsx)(s.code,{children:"bots.json"})," by hand"]}),`
`,(0,r.jsxs)(s.p,{children:["Dashboard settings are stored in ",(0,r.jsx)(s.code,{children:"bots.json"}),", which you can also edit directly:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "oncallChats"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"chatId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oc_xxx"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "workingDir"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "~/projects/your-service"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  ]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "defaultOncall"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "workingDir"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "~/projects/your-service"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"oncallChats"}),": per-group bindings, each a chat ID plus a directory."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"defaultOncall"}),': the "On-call mode" option.']}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"defaultOncallAutoboundChats"}),": the auto-bind list, maintained by botmux; usually no need to edit it."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["For other fields see ",(0,r.jsx)(s.a,{href:"/en/bots-json.html",children:"bots.json configuration"}),"."]}),`
`,(0,r.jsxs)(s.h2,{id:"execution-traces--self-improvement",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#execution-traces--self-improvement",children:"#"}),"Execution Traces & Self-Improvement"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.video,{src:"../img/video-oncall-self-improve.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,r.jsx)(s.p,{children:"The demo shows the Dashboard in Chinese."}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Execution traces."})," In the Dashboard, open ",(0,r.jsx)(s.strong,{children:"Bot Config → Oncall → Traces"})," to enable recording and set the storage directory and retention period. Filter by group or time range, then browse the list with 10, 20, or 50 rows per page. Open a trace to see the original trigger, summary and findings, and a snapshot of the Git repository and Skill versions at session start."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Self-improvement."})," Schedule reviews or select ",(0,r.jsx)(s.strong,{children:"Run review"}),". BotMux uses recent Oncall sessions and group chat context to propose Skill or role changes. The owner reviews and applies selected changes and can roll them back from a snapshot. To publish approved Skill changes back to their source registry, follow the next section."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"publish-reviewed-skills-to-a-source-registry",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#publish-reviewed-skills-to-a-source-registry",children:"#"}),"Publish reviewed Skills to a source registry"]}),`
`,(0,r.jsxs)(s.p,{children:["In ",(0,r.jsx)(s.strong,{children:"Bot Config → Oncall → Self-improvement → Advanced → Skill source registries"}),", enter a JSON map keyed by registry name. In ",(0,r.jsx)(s.code,{children:"bots.json"}),", the same map goes in the bot's ",(0,r.jsx)(s.code,{children:"oncallSelfImprovement.skillRegistries"})," field. A blank field or empty map keeps publication disabled."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "example-registry"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "latest"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"/opt/example-registry/latest"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{name}"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "publish"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"/opt/example-registry/publish"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{name}"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{directory}"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{baseVersion}"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{version}"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["Declare the source in the selected Skill's ",(0,r.jsx)(s.code,{children:"SKILL.md"})," under the Oncall working directory's ",(0,r.jsx)(s.code,{children:".botmux/skills/<name>/"}),":"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"---"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" my-skill"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Example checklist"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"metadata"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  version"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.2.3"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  source"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    registry"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" example-registry"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    name"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" my-skill"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    baseVersion"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.2.3"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"---"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"The commands are host-managed executables with absolute paths. BotMux substitutes placeholders in arguments and launches each command without a shell in a private temporary working directory. Keep credentials in the local executable's environment or credential store. Each command has a 60-second deadline. BotMux omits command output from proposal records, notifications, and traces."}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"latest"})," receives ",(0,r.jsx)(s.code,{children:"{name}"})," and must write exactly one stable ",(0,r.jsx)(s.code,{children:"MAJOR.MINOR.PATCH"})," version to stdout. If it differs from ",(0,r.jsx)(s.code,{children:"baseVersion"}),", BotMux keeps the applied edit and asks the owner to merge manually."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"publish"})," receives the Skill name, staged directory, expected source version, and new patch version. Implement a conditional write that checks ",(0,r.jsx)(s.code,{children:"{baseVersion}"})," at the source ",(0,r.jsx)(s.strong,{children:"when committing"}),". Return exit code 0 only after the source accepts the new version. The staged directory contains regular Skill files within the trace snapshot limits. Links, special files, and BotMux lock and temporary files, and generated directories such as ",(0,r.jsx)(s.code,{children:".git"})," and ",(0,r.jsx)(s.code,{children:"node_modules"})," are excluded."]}),`
`,(0,r.jsxs)(s.li,{children:["On success, BotMux updates ",(0,r.jsx)(s.code,{children:"metadata.version"})," and ",(0,r.jsx)(s.code,{children:"metadata.source.baseVersion"})," locally if the Skill still matches the staged contents. If the publish command fails or gets interrupted, BotMux keeps the applied change and alerts the owner through the existing result channel. Check the source before retrying an uncertain publish. Proposal rollback restores only local files."]}),`
`,(0,r.jsxs)(s.li,{children:["The proposal records the publication status and version. When Oncall Trace is configured, a separate receipt is written under ",(0,r.jsx)(s.code,{children:"<traceDir>/improvements/"})," and is keyed to the proposal ID."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"faq",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#faq",children:"#"}),"FAQ"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"On-call mode is on, but a group still didn't get auto-bound?"})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["The group was unbound before (",(0,r.jsx)(s.code,{children:"/oncall unbind"}),", or disabled in the Dashboard), or released when switching modes. Send ",(0,r.jsx)(s.code,{children:"/oncall bind <path>"})," in the group."]}),`
`,(0,r.jsx)(s.li,{children:"The configured directory doesn't exist on the machine, so auto-binding is skipped. Create it first."}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Want the whole group to be able to chat, without changing directory?"}),`
A bare `,(0,r.jsx)(s.code,{children:"/grant"})," opens the whole group. See ",(0,r.jsx)(s.a,{href:"/en/permissions.html",children:"Permissions & Access"}),"."]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(o,{...e})}):o(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["en%2Foncall.md"]={toc:[{id:"what-changes-once-its-on",text:"What changes once it's on",depth:2},{id:"how-to-turn-it-on-pick-one",text:"How to turn it on (pick one)",depth:2},{id:"option-1-send-a-command-in-the-group",text:"Option 1: Send a command in the group",depth:3},{id:"option-2-per-group-in-dashboard-group-management",text:'Option 2: Per group in Dashboard "Group Management"',depth:3},{id:"option-3-every-group-via-dashboard-bot-config",text:'Option 3: Every group via Dashboard "Bot Config"',depth:3},{id:"commands",text:"Commands",depth:2},{id:"how-permissions-are-split",text:"How permissions are split",depth:2},{id:"who-the-reply--mentions",text:"Who the reply @-mentions",depth:2},{id:"pair-it-with-scheduled-tasks",text:"Pair it with scheduled tasks",depth:2},{id:"editing-botsjson-by-hand",text:"Editing `bots.json` by hand",depth:2},{id:"execution-traces--self-improvement",text:"Execution Traces & Self-Improvement",depth:2},{id:"publish-reviewed-skills-to-a-source-registry",text:"Publish reviewed Skills to a source registry",depth:2},{id:"faq",text:"FAQ",depth:2}],title:"On-Call Mode",headingTitle:"On-Call Mode",frontmatter:{}},n.d(s,{},{default:t})}}]);