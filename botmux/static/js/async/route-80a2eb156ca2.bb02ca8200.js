"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["nh"],{E9(e,s,n){n.N(s);var r=n.r("A"),t=n.r("R");function i(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...t.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"multi-topic-orchestration-mode",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#multi-topic-orchestration-mode",children:"#"}),"Multi-Topic Orchestration Mode"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.video,{src:"../img/video-v4-multibot-en.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,r.jsx)(s.p,{children:"Hand a big task to a main bot and it will:"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"split the task into a few sub-projects;"}),`
`,(0,r.jsxs)(s.li,{children:["open a ",(0,r.jsx)(s.strong,{children:"child topic"})," in the group for each sub-project and send a group of bots in to work in parallel (a common pairing: one writes code, one reviews);"]}),`
`,(0,r.jsxs)(s.li,{children:["use a ",(0,r.jsx)(s.strong,{children:"Lark task checklist"})," as the shared progress board;"]}),`
`,(0,r.jsx)(s.li,{children:"collect the results when every group is done and summarize them for you."}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["An ordinary group turns into a parallel workbench. It builds on ",(0,r.jsx)(s.a,{href:"/en/multi-bot.html",children:"multi-bot collaboration"}),"."]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"https://magic-builder.tos-cn-beijing.volces.com/uploads/1780419243796_multitopic-board.png",alt:"Multi-topic orchestration · Lark task board as a shared progress board"})}),`
`,(0,r.jsxs)(s.h2,{id:"when-to-use-it",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#when-to-use-it",children:"#"}),"When to use it"]}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"What you need"}),(0,r.jsx)(s.th,{children:"Use"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["A long-running project where ",(0,r.jsx)(s.strong,{children:"several bots split the work"}),", each pushing forward in its own topic, while the main bot keeps tracking and does the final acceptance"]}),(0,r.jsx)(s.td,{children:"Multi-topic orchestration (this page)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Just hand the next step or one focused job to another bot"}),(0,r.jsxs)(s.td,{children:["@ it in the current topic to hand off (see ",(0,r.jsx)(s.a,{href:"/en/multi-bot.html",children:"multi-bot collaboration"}),"); ",(0,r.jsx)(s.strong,{children:"no"})," new topic is opened"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:'A bounded multi-step task that ends when it\'s done and produces one deliverable (e.g. "research, then write a report")'}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.a,{href:"/en/workflow.html",children:"Workflow"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"A pinned card in the group that shows the goal, to-dos, blockers, and every sub-task's status in one place"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.a,{href:"/en/project-card.html",children:"Project Progress Card"})," (works together with this page)"]})]})]})]}),`
`,(0,r.jsxs)(s.h2,{id:"how-to-use",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-to-use",children:"#"}),"How to use"]}),`
`,(0,r.jsx)(s.p,{children:"Just tell the main bot, for example:"}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsx)(s.p,{children:'"Use multi-topic orchestration mode to split ×× into a few sub-projects and run them in parallel."'}),`
`,(0,r.jsx)(s.p,{children:'"You be the orchestrator and coordinate a few bots to push this requirement forward in parallel."'}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"The main bot then goes through these steps:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"You state the requirement"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"  │"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"  ▼"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:'① Main bot splits it into sub-projects and posts a "sub-project ↔ bot" plan ──► waits for you (edit it or assign bots yourself)'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"  │"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"  ▼"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"② Creates a Lark task checklist, one task per sub-project, and adds you as a member ──► you see it in Lark Tasks"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"  │"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"  ▼"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"③ Opens a child topic per sub-project and brings the assigned bots in"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"  │"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"  ▼"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"④ When a child bot finishes: marks its task done, then reports back to the main bot's topic"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"  │"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"  ▼"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"⑤ Main bot collects results, starts the next batch (if there are dependencies), and finally sends you a summary"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["You only do three things: ",(0,r.jsx)(s.strong,{children:"state the requirement → confirm the assignment → watch progress / collect results"}),". Opening topics, splitting work and reporting back all happen among the bots. Without your confirmation, the main bot neither creates the board nor dispatches any work."]}),`
`,(0,r.jsxs)(s.h2,{id:"before-you-start",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#before-you-start",children:"#"}),"Before you start"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Add the bots that should take part to this group"})," and make sure they can be @-mentioned (see ",(0,r.jsx)(s.a,{href:"/en/multi-bot.html",children:"multi-bot collaboration"}),"). The main bot checks which collaborating bots are in the group before dispatching."]}),`
`,(0,r.jsxs)(s.li,{children:['Nothing else needs to be set up in advance: the main bot picks a working directory for each child bot when dispatching, so the child session starts right in that directory with no "pick a repo" card. If a child bot already has a default working directory, or has bound ',(0,r.jsx)(s.a,{href:"/en/oncall.html",children:"OnCall"})," in this group itself, the main bot can skip setting one and the child bot uses its own directory."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"while-the-work-is-running",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#while-the-work-is-running",children:"#"}),"While the work is running"]}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"You want to"}),(0,r.jsx)(s.th,{children:"Do this"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"See overall progress"}),(0,r.jsx)(s.td,{children:'Open the task checklist in Lark Tasks, or look at the "task-tree card" below'})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"See details of one sub-project"}),(0,r.jsx)(s.td,{children:"Open its child topic and watch the bot work as usual"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Change the plan, reassign, or ask for status"}),(0,r.jsxs)(s.td,{children:["Tell the ",(0,r.jsx)(s.strong,{children:"main bot in its own topic"}),"; it forwards the message into the right child topic"]})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"Tip: a child bot's session lives only in its own child topic. When the main bot talks to a child bot, the message also goes into that child topic, never as an @ in the main group (an @ there would just start a new session with no context)."}),`
`,(0,r.jsxs)(s.h2,{id:"task-tree-card-optional-off-by-default",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#task-tree-card-optional-off-by-default",children:"#"}),"Task-tree card (optional, off by default)"]}),`
`,(0,r.jsxs)(s.p,{children:["When enabled, the main bot posts a ",(0,r.jsx)(s.strong,{children:"task-tree card"}),' in its own topic on its first dispatch: one row per child topic, showing status, the latest progress line and an "打开话题" (open topic) link. As child topics are picked up, report, finish or fail, the card ',(0,r.jsx)(s.strong,{children:"updates in place"})," instead of posting new messages."]}),`
`,(0,r.jsx)(s.p,{children:"Card states (the card itself is shown in Chinese):"}),`

































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"State"}),(0,r.jsx)(s.th,{children:"Meaning"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"🔵 在跑 (running)"}),(0,r.jsx)(s.td,{children:"The child bot is working"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"🟠 等人 (waiting)"}),(0,r.jsx)(s.td,{children:"Blocked, someone needs to step in"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"🟢 已完成 (done)"}),(0,r.jsx)(s.td,{children:"Sub-project finished"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"🔴 失败 (failed)"}),(0,r.jsx)(s.td,{children:"Sub-project failed, the dispatch failed, or the child bot never picked it up"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"⚪ 已派发 (dispatched)"}),(0,r.jsx)(s.td,{children:"Sent, not picked up yet"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"⚫ 已关闭 (closed)"}),(0,r.jsx)(s.td,{children:"The child topic was closed"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:'Review child topics carry a "［审查］" (review) tag. The card header can also show a requirement ID and link.'}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"To enable"}),": in the Dashboard, go to ",(0,r.jsx)(s.strong,{children:"Global Settings → General → Multi-topic collaboration"}),' and turn on "Send a task-tree card when dispatching subtasks". "Enable multi-topic collaboration" must be on first.']}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Takes effect in about 2 seconds, no restart."}),`
`,(0,r.jsx)(s.li,{children:"Sessions running in a sandbox fully follow the new setting from the next new session."}),`
`,(0,r.jsx)(s.li,{children:"When off, no card is posted and dispatch behaves exactly as if the feature didn't exist."}),`
`,(0,r.jsxs)(s.li,{children:["In deployment environments you can set ",(0,r.jsx)(s.code,{children:"BOTMUX_DISPATCH_TASK_TREE_CARD_ENABLED=true"}),"; the environment variable wins over the Dashboard setting."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"turning-multi-topic-orchestration-on-or-off",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#turning-multi-topic-orchestration-on-or-off",children:"#"}),"Turning multi-topic orchestration on or off"]}),`
`,(0,r.jsxs)(s.p,{children:["Multi-topic orchestration is ",(0,r.jsx)(s.strong,{children:"off by default"}),'. Turn on "Enable multi-topic collaboration" under ',(0,r.jsx)(s.strong,{children:"Global Settings → General → Multi-topic collaboration"})," in the Dashboard when you need it. It applies from the next session, no restart. Environments that already explicitly set ",(0,r.jsx)(s.code,{children:"multiTopic.enabled: true"})," in their config keep it enabled after upgrading."]}),`
`,(0,r.jsxs)(s.p,{children:["When it's on, bots get the orchestration skill (",(0,r.jsx)(s.code,{children:"botmux-orchestrate"}),") and may create new sub-project topics. When it's off:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["bots no longer get the orchestration skill (",(0,r.jsx)(s.code,{children:"botmux-orchestrate"}),"), so they won't open child topics on their own;"]}),`
`,(0,r.jsx)(s.li,{children:"creating a new sub-project topic is refused;"}),`
`,(0,r.jsxs)(s.li,{children:["appending to an ",(0,r.jsx)(s.strong,{children:"existing"})," topic still works, so ordinary bot handoffs are unaffected."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["In deployment environments you can also set ",(0,r.jsx)(s.code,{children:"BOTMUX_MULTI_TOPIC_ENABLED=true"})," to force it on or ",(0,r.jsx)(s.code,{children:"=false"})," to force it off; the environment variable wins over the Dashboard setting."]}),`
`,(0,r.jsxs)(s.h2,{id:"advanced-command-reference",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#advanced-command-reference",children:"#"}),"Advanced: command reference"]}),`
`,(0,r.jsx)(s.p,{children:"These commands are mostly run by the bots themselves; you rarely type them. For reference or troubleshooting:"}),`













































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Command"}),(0,r.jsx)(s.th,{children:"What it does"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'botmux dispatch --title "<title>" --bot-app <appId[:role]> --brief-file <file>'})}),(0,r.jsxs)(s.td,{children:["Open a new sub-project topic and send bots in; repeat ",(0,r.jsx)(s.code,{children:"--bot-app"})," for more bots"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux dispatch ... --repo <dir>"})}),(0,r.jsxs)(s.td,{children:["For a new topic with one ",(0,r.jsx)(s.code,{children:"--bot-app"}),", the target daemon validates and pins the absolute directory. You can also specify ",(0,r.jsx)(s.code,{children:"--model"}),". The legacy ",(0,r.jsx)(s.code,{children:"--bot"})," form posts ",(0,r.jsx)(s.code,{children:"/repo"})," in the topic"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux dispatch ... --repo <dir> --standby"})}),(0,r.jsx)(s.td,{children:"Only start the bot in that directory and keep it on standby, no task yet"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'botmux dispatch --into <topic root message ID> --bot-app <appId> --brief "<text>"'})}),(0,r.jsx)(s.td,{children:"Append to an existing child topic (follow up, add work, wake a standby bot)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux dispatch ... --kind review"})}),(0,r.jsx)(s.td,{children:"Mark the child topic as a review in the task tree (default is task)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux dispatch ... --task-id <id> --task-url <https link>"})}),(0,r.jsx)(s.td,{children:"Show a requirement ID / link in the task-tree card header"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux dispatch ... --model <model> --reasoning-effort <level>"})}),(0,r.jsxs)(s.td,{children:["Set the model and reasoning effort for a new topic with one ",(0,r.jsx)(s.code,{children:"--bot-app"}),". Both daemons must support three-phase dispatch, and the target CLI must support the requested settings"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux dispatch tree [--root <dispatch root message ID>] [--json]"})}),(0,r.jsxs)(s.td,{children:["Refresh the task-tree card manually and print a text version; ",(0,r.jsx)(s.code,{children:"--json"})," prints the structured tree (nodes, per-state summary, requirement); ",(0,r.jsx)(s.code,{children:"--root"})," shows one child task in both text and JSON modes — with the card switch off the text mode still filters read-only and appends the enablement hint, and a missing dispatch root exits non-zero; without ",(0,r.jsx)(s.code,{children:"--root"}),", the plain text command only shows where to enable the feature when it is off, while ",(0,r.jsx)(s.code,{children:"--json"})," always reads the tree"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'botmux report --status <status> "<progress>"'})}),(0,r.jsxs)(s.td,{children:["A child bot reports progress to the main bot; status is one of ",(0,r.jsx)(s.code,{children:"pending"})," ",(0,r.jsx)(s.code,{children:"in_progress"})," ",(0,r.jsx)(s.code,{children:"blocked"})," ",(0,r.jsx)(s.code,{children:"completed"})," ",(0,r.jsx)(s.code,{children:"failed"})]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["In a three-phase dispatch, the root message also identifies the first kickoff. After the worker starts, the CLI reads the topic ID once as the target bot. In a regular group, a root with no topic reply can yield ",(0,r.jsx)(s.code,{children:"success: true"})," and ",(0,r.jsx)(s.code,{children:"threadId: null"}),". Model dispatch without ",(0,r.jsx)(s.code,{children:"--repo"})," supports relay delivery and task-tree options. With ",(0,r.jsx)(s.code,{children:"--repo"}),", dispatch uses the default task-tree settings. Run ",(0,r.jsx)(s.code,{children:"botmux dispatch --help"})," for all options."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"botmux dispatch tree --json"})," returns a structured task tree on ",(0,r.jsx)(s.code,{children:"stdout"})," for scripts:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "success"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sessionId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sess_..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "title"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "orchestration title"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "requirement"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"id"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "REQ-1"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "url"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "summary"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"total"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "running"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "waiting"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "done"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "failed"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "dispatched"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "closed"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "nodes"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"dispatchRoot"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "om_..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "title"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "child task"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "kind"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "task"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "state"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "running"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "otherMachine"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "lastLine"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "accepted"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "updatedAt"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2026-11-03T01:00:00.000Z"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "targetChatId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oc_..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "threadId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "omt_..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  ]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "card"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "posted"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "messageId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" null"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"summary"})," always carries every state count (zero when absent); ",(0,r.jsx)(s.code,{children:"--root <om_...>"})," keeps one child task and recomputes ",(0,r.jsx)(s.code,{children:"summary"}),". ",(0,r.jsx)(s.code,{children:"requirement"})," is optional, and each item in ",(0,r.jsx)(s.code,{children:"nodes[]"})," may include optional fields ",(0,r.jsx)(s.code,{children:"lastLine"}),", ",(0,r.jsx)(s.code,{children:"updatedAt"}),", ",(0,r.jsx)(s.code,{children:"targetChatId"}),", and ",(0,r.jsx)(s.code,{children:"threadId"}),". The JSON view reads task-tree data only — never host configuration or credentials — and works while the task-tree card switch is off; in that case ",(0,r.jsx)(s.code,{children:"card.enabled"})," is ",(0,r.jsx)(s.code,{children:"false"}),", ",(0,r.jsx)(s.code,{children:"card.hint"})," carries the daemon's enablement hint when present, and no card is posted or card record written."]}),`
`,(0,r.jsxs)(s.p,{children:["When talking to an older daemon that ignores ",(0,r.jsx)(s.code,{children:"includeTree"}),", ",(0,r.jsx)(s.code,{children:"--json"})," degrades to a partial response on ",(0,r.jsx)(s.code,{children:"stdout"})," instead of inventing nodes (while ",(0,r.jsx)(s.code,{children:"--root"})," exits non-zero with ",(0,r.jsx)(s.code,{children:'errorCode: "tree_unavailable"'}),"):"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "success"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sessionId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sess_..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "text"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "..."'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "nodes"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" []"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "nodeCount"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "partial"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "reason"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "tree_unavailable"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"hint"})," and ",(0,r.jsx)(s.code,{children:"text"})," appear in the degraded shape only when returned by the daemon, and ",(0,r.jsx)(s.code,{children:"nodes"})," stays an array (",(0,r.jsx)(s.code,{children:"[]"}),") while ",(0,r.jsx)(s.code,{children:"nodeCount"})," holds the count reported by the daemon. Failures write ",(0,r.jsx)(s.code,{children:'{ "success": false, "errorCode": "...", "detail": "..." }'})," to ",(0,r.jsx)(s.code,{children:"stderr"})," (leaving ",(0,r.jsx)(s.code,{children:"stdout"})," empty) and exit non-zero."]}),`
`,(0,r.jsxs)(s.h2,{id:"advanced-whose-identity-a-dispatch-carries",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#advanced-whose-identity-a-dispatch-carries",children:"#"}),"Advanced: whose identity a dispatch carries"]}),`
`,(0,r.jsxs)(s.p,{children:["If a bot has per-user authorization on (",(0,r.jsx)(s.code,{children:"triggerUserAuth"}),", meaning tools like lark-cli run with the personal authorization of whoever sent the current turn), a ",(0,r.jsx)(s.code,{children:"--bot-app"})," dispatch from the main bot passes the ",(0,r.jsx)(s.strong,{children:"current turn's initiator"})," along to the child bot. Rules:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"The child bot still checks on its side: whether this person maps to a user of its own app, is in the group, and has authorized the tool."}),`
`,(0,r.jsxs)(s.li,{children:["Only the current turn started by a real person can carry an identity. If that turn has already ended, a dispatch that needs the identity is refused (error code ",(0,r.jsx)(s.code,{children:"dispatch_turn_unproven"}),") rather than quietly sent without one."]}),`
`,(0,r.jsx)(s.li,{children:"The session Owner or an earlier sender never stands in for the current initiator, and ordinary bot messages never gain human permissions this way."}),`
`,(0,r.jsxs)(s.li,{children:["To let a child bot create a scheduled task for someone, add ",(0,r.jsx)(s.code,{children:"--delegate schedule:create"}),", and the host policy must allow it; see ",(0,r.jsx)(s.a,{href:"/en/schedule.html",children:"scheduled tasks"}),"."]}),`
`]}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["Related: ",(0,r.jsx)(s.a,{href:"/en/multi-bot.html",children:"multi-bot collaboration"})," is its foundation; use ",(0,r.jsx)(s.a,{href:"/en/roles.html",children:"roles and teams"})," to give bots roles (who writes, who reviews)."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"dispatch-several-bots-into-one-work-topic",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dispatch-several-bots-into-one-work-topic",children:"#"}),"Dispatch several bots into one work topic"]}),`
`,(0,r.jsxs)(s.p,{children:["For verified reports from ",(0,r.jsx)(s.code,{children:"--bot-app"})," targets, the controller and target daemons must belong to the same Botmux fleet and have read/write access to the same Botmux data directory (",(0,r.jsx)(s.code,{children:"SESSION_DATA_DIR"}),"). The target daemon authenticates the reporting turn and records the result there. The controller’s daemon reads that record to publish the result and refresh the task card."]}),`
`,(0,r.jsx)(s.p,{children:"From the controller session in the group, use a stable request key and one row per target."}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" dispatch"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --shared-thread"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" review-42"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --title"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Review #42"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --bot-app"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cli_a:correctness"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot-app"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cli_b:compatibility"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --brief-file"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ./brief.md"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["The group gets one work topic and, when enabled, a top-level task card. Repeat the same command from the same session to resume or inspect receipts. Changing inputs with the same key is a conflict. An acceptance timeout rechecks the existing kickoff. Local App targets must support the shared protocol. Optional ",(0,r.jsx)(s.code,{children:"--repo /absolute/path"})," uses target-controlled launch authorization. A separate batch of legacy ",(0,r.jsx)(s.code,{children:"--bot ou_xxx"})," targets has transport receipts only."]}),`
`,(0,r.jsx)(s.p,{children:"Each assigned App reports from the executing turn with the IDs in its brief. Choose a fresh report ID for each update and reuse it on retries."}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" report"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --shared-run"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" RUN_ID"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --shared-row"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cli_a"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --report-id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" final-1"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --status"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" completed"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --content-file"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ./result.md"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["Statuses are ",(0,r.jsx)(s.code,{children:"in_progress"}),", ",(0,r.jsx)(s.code,{children:"blocked"}),", ",(0,r.jsx)(s.code,{children:"completed"}),", and ",(0,r.jsx)(s.code,{children:"failed"}),". After commit, the source daemon publishes the report in the work topic and refreshes the card. A pending receipt means publication is queued. Terminal rows retain their result. With task-tree cards disabled the receipt returns ",(0,r.jsx)(s.code,{children:'card: "disabled"'}),". To also wake the original controller session, pass ",(0,r.jsx)(s.code,{children:"--result-delivery publish-and-relay"})," when creating the run. The receipt tracks publication and relay separately. Existing single-task dispatch and report commands continue to work."]}),`
`,(0,r.jsxs)(s.h4,{id:"verify-in-a-test-group",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#verify-in-a-test-group",children:"#"}),"Verify in a test group"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["Enable task-tree cards and run the two-App example above with ",(0,r.jsx)(s.code,{children:"--result-delivery publish-and-relay"})," and a fresh request key."]}),`
`,(0,r.jsxs)(s.li,{children:["Have A report ",(0,r.jsx)(s.code,{children:"completed"})," and B report ",(0,r.jsx)(s.code,{children:"blocked"})," from their assigned turns. Check that the group has one work topic and one top-level card, that the card shows both states on separate rows, and that both report bodies appear inside the same work topic."]}),`
`,(0,r.jsx)(s.li,{children:"Check the original controller session for the relayed reports. A visible report in the topic confirms publication; a new input in the controller session confirms relay."}),`
`]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(i,{...e})}):i(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["en%2Fmulti-topic.md"]={toc:[{id:"when-to-use-it",text:"When to use it",depth:2},{id:"how-to-use",text:"How to use",depth:2},{id:"before-you-start",text:"Before you start",depth:2},{id:"while-the-work-is-running",text:"While the work is running",depth:2},{id:"task-tree-card-optional-off-by-default",text:"Task-tree card (optional, off by default)",depth:2},{id:"turning-multi-topic-orchestration-on-or-off",text:"Turning multi-topic orchestration on or off",depth:2},{id:"advanced-command-reference",text:"Advanced: command reference",depth:2},{id:"advanced-whose-identity-a-dispatch-carries",text:"Advanced: whose identity a dispatch carries",depth:2},{id:"dispatch-several-bots-into-one-work-topic",text:"Dispatch several bots into one work topic",depth:3},{id:"verify-in-a-test-group",text:"Verify in a test group",depth:4}],title:"Multi-Topic Orchestration Mode",headingTitle:"Multi-Topic Orchestration Mode",frontmatter:{}},n.d(s,{},{default:o})}}]);