"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([[2],{nP(e,s,r){r.N(s);var t=r.r("A"),n=r.r("R");function i(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"project-progress-card",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#project-progress-card",children:"#"}),"Project Progress Card"]}),`
`,(0,t.jsxs)(s.p,{children:["When you drive a multi-step project in an ordinary group, the coordinator bot can use ",(0,t.jsx)(s.code,{children:"botmux project"})," to keep a ",(0,t.jsx)(s.strong,{children:"pinned project progress card"}),": goal, current focus, to-dos, blockers, milestones and the status of every subtask, all on one card that is ",(0,t.jsx)(s.strong,{children:"updated in place"})," instead of flooding the chat."]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"Project state is stored on the host, not in chat history. If someone withdraws the card, the next update posts a new one and pins it again."}),`
`,(0,t.jsxs)(s.li,{children:["Subtasks the coordinator sends out with ",(0,t.jsx)(s.code,{children:"botmux dispatch"})," are ",(0,t.jsx)(s.strong,{children:"registered on the card automatically"}),", and progress that worker bots send back with ",(0,t.jsx)(s.code,{children:"botmux report"})," is ",(0,t.jsx)(s.strong,{children:"synced to the same card"}),"."]}),`
`,(0,t.jsx)(s.li,{children:"One group has one project and one card."}),`
`]}),`
`,(0,t.jsxs)(s.blockquote,{children:[`
`,(0,t.jsx)(s.p,{children:'These commands are usually run by the AI itself. You tell the coordinator in the group "start project X" or "record that blocker", and it runs the matching command. The reference below helps you understand what it is doing; you can also ask it to run a specific command.'}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"when-to-use-it",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#when-to-use-it",children:"#"}),"When to use it"]}),`





















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"What you need"}),(0,t.jsx)(s.th,{children:"Use"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"A project that runs for days, split across several bots, and everyone in the group should see progress at a glance"}),(0,t.jsx)(s.td,{children:"Project progress card (this page)"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Just split a big task into parallel sub-topics; a Feishu task list is enough to track progress"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.a,{href:"/en/multi-topic.html",children:"Multi-topic collaboration"})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"A bounded multi-step task that finishes with one deliverable"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.a,{href:"/en/workflow.html",children:"Workflow"})})]})]})]}),`
`,(0,t.jsx)(s.p,{children:"They combine: once the group has a project, subtasks dispatched through multi-topic collaboration also show up in the card's subtask section."}),`
`,(0,t.jsxs)(s.h2,{id:"quick-start",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#quick-start",children:"#"}),"Quick start"]}),`
`,(0,t.jsxs)(s.ol,{children:[`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["In an ordinary group, at the ",(0,t.jsx)(s.strong,{children:"top level of the group"})," (not inside a topic), @ the bot you want as coordinator:"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,t.jsx)(s.code,{children:(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"@bot /project enable"})})})})}),`
`,(0,t.jsxs)(s.p,{children:["That bot becomes the ",(0,t.jsx)(s.strong,{children:"coordinator"}),", and the other bots in the group managed by this botmux become ",(0,t.jsx)(s.strong,{children:"workers"}),' (bots that can receive dispatched work). A "project group ready" guide card is pinned in the group. Only the bot\'s owner / ',(0,t.jsx)(s.code,{children:"allowedUsers"})," can run this command."]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsx)(s.p,{children:"Still at the top level, @ the coordinator and say what you want:"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,t.jsx)(s.code,{children:(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:'@bot Start the "Website revamp" project. Goal: ship the new home page within two weeks. Please break it down and drive it.'})})})})}),`
`,(0,t.jsx)(s.p,{children:"It's fine if the goal isn't clear yet. You can start with \"I want to discuss…, help me clarify the problem and next steps first.\" Discussion is a valid project phase."}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["Once the coordinator creates the project, it posts a new ",(0,t.jsx)(s.strong,{children:"project progress card"}),' at the current spot and pins it. The old guide card changes to "project started" and is unpinned. All later progress is updated on this card.']}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.blockquote,{children:[`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.code,{children:"botmux project"})," also works without project group mode, as long as you are in a session at the top level of an ordinary group (except in groups that ran ",(0,t.jsx)(s.code,{children:"/project disable"}),' or were set to "ordinary group" in the Dashboard). Enabling the mode adds two things: the coordinator receives a fixed "maintain project state" protocol every turn (read state → update whenever something changes → check the card before reporting), and dispatching is restricted to the worker list (see "Dispatch rules in project group mode" below). For the full ',(0,t.jsx)(s.code,{children:"/project"})," usage see ",(0,t.jsx)(s.a,{href:"/en/slash-commands.html",children:"Slash Commands"}),"."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"whats-on-the-card",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#whats-on-the-card",children:"#"}),"What's on the card"]}),`
`,(0,t.jsx)(s.p,{children:"The card text is currently in Chinese; English names are given below."}),`


















































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Area"}),(0,t.jsx)(s.th,{children:"Content"}),(0,t.jsx)(s.th,{children:"Comes from"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Header"}),(0,t.jsx)(s.td,{children:"Project title + status tag: in progress / completed"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"init --title"}),", ",(0,t.jsx)(s.code,{children:"close"}),", ",(0,t.jsx)(s.code,{children:"resume"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Goal"}),(0,t.jsx)(s.td,{children:"The project goal"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"init --goal"})," / ",(0,t.jsx)(s.code,{children:"update --goal"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Current focus"}),(0,t.jsx)(s.td,{children:"What the coordinator is working on right now"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"--focus"})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Summary"}),(0,t.jsx)(s.td,{children:'e.g. "1 blocked · 2 in progress · 3 completed"'}),(0,t.jsx)(s.td,{children:"Computed from subtask status"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"In progress / Planned / Done"}),(0,t.jsxs)(s.td,{children:['Subtasks grouped by state, each with an "open topic" link; Planned also lists items from ',(0,t.jsx)(s.code,{children:"--remaining"})]}),(0,t.jsxs)(s.td,{children:["Subtasks + ",(0,t.jsx)(s.code,{children:"--remaining"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Decisions / blockers"}),(0,t.jsx)(s.td,{children:"Numbered list of all blockers"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"--blocker"}),", plus subtasks reported as blocked"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Subtask status"}),(0,t.jsx)(s.td,{children:"Name, description, owner, status and topic link for each subtask"}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"botmux dispatch"})," / ",(0,t.jsx)(s.code,{children:"botmux report"})]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Recent milestones"}),(0,t.jsx)(s.td,{children:'The latest 3 milestones and the "next checkpoint", collapsed by default'}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"--milestone"}),", ",(0,t.jsx)(s.code,{children:"--next-milestone"})]})]})]})]}),`
`,(0,t.jsx)(s.p,{children:"Subtasks have five states: pending, in progress, blocked, completed, failed. Blocked subtasks are listed first and completed ones last."}),`
`,(0,t.jsx)(s.p,{children:'The table above describes the default "Status dashboard" template. With the "Compact list" template (see "Adjusting it in the Dashboard" below), the middle sections collapse into a one-line summary (summary · phase · next step), and subtasks become a one-per-line list.'}),`
`,(0,t.jsxs)(s.h2,{id:"common-tasks-want-x--do-this",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#common-tasks-want-x--do-this",children:"#"}),"Common tasks: want X → do this"]}),`





















































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"What you want"}),(0,t.jsx)(s.th,{children:"Command"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Create the project"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:'botmux project init --title "Website revamp" --goal "Ship the new home page within two weeks"'})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"See current state"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"botmux project status"})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Change phase / current focus"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:'botmux project update --phase "Build" --focus "Wire up home page APIs"'})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Record overall completion"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"botmux project update --progress 40"})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Write down what's left"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:'botmux project update --remaining "API integration; mobile layout; launch checklist"'})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Record a blocker"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:'botmux project update --blocker "Waiting for design sign-off on hero colors"'})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Blockers resolved"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"botmux project update --clear-blockers"})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Record a milestone"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:'botmux project update --milestone "Home page design finalized"'})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Set the next checkpoint"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:'botmux project update --next-milestone "QA on Friday"'})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Finish the project"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:'botmux project close --milestone "New home page is live"'})})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Pick it up again after finishing"}),(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:'botmux project resume --phase "Phase 2" --focus "Add analytics events"'})})]})]})]}),`
`,(0,t.jsxs)(s.h2,{id:"full-example-from-kickoff-to-wrap-up",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#full-example-from-kickoff-to-wrap-up",children:"#"}),"Full example: from kickoff to wrap-up"]}),`
`,(0,t.jsx)(s.p,{children:"These are the commands the coordinator runs over the life of a project (you only talk to it in the group):"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsxs)(s.code,{children:[(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 1. Kick off: only title and goal are required"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" project"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" init"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --title"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Website revamp"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --goal"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Ship the new home page within two weeks"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --phase"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Planning"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --focus"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Break down requirements and dispatch the first subtasks"'})]}),`
`,(0,t.jsx)(s.span,{className:"line"}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 2. Dispatch: each subtask gets its own sub-topic and is registered on the card"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"#    (the title must be specific, at most 24 characters)"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" dispatch"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ..."}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:'   # e.g. "Home page frontend" to the frontend bot, "Home page regression" to the QA bot'})]}),`
`,(0,t.jsx)(s.span,{className:"line"}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 3. While working: update promptly when the phase changes or a blocker appears"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" project"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --phase"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Build"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --focus"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Wire up home page APIs"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --remaining"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Mobile layout; launch checklist"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --blocker"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Waiting for design sign-off on hero colors"'})]}),`
`,(0,t.jsx)(s.span,{className:"line"}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 4. Worker bots report from their own topics; the card syncs automatically"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" report"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Home page frontend done, preview link in the topic"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --status"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" completed"})]}),`
`,(0,t.jsx)(s.span,{className:"line"}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 5. Blocker cleared, milestone reached"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" project"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --clear-blockers"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --milestone"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Home page build done"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --next-milestone"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Launch on Friday"'})]}),`
`,(0,t.jsx)(s.span,{className:"line"}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 6. Wrap up"})}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" project"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" close"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --milestone"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "New home page is live"'})]})]})})}),`
`,(0,t.jsxs)(s.p,{children:["After ",(0,t.jsx)(s.code,{children:"close"}),' the card turns green and shows "completed": overall completion is set to 100, the phase becomes "completed", blockers are cleared and remaining work is set to "none". If you need to continue later, ',(0,t.jsx)(s.code,{children:"resume"}),' switches it back to "in progress".']}),`
`,(0,t.jsxs)(s.h2,{id:"command-reference",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#command-reference",children:"#"}),"Command reference"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.code,{children:"botmux project --help"})," is the source of truth."]}),`
`,(0,t.jsxs)(s.h3,{id:"init-create-the-project",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#init-create-the-project",children:"#"}),"init: create the project"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsx)(s.code,{children:(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" project"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" init"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --title"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"nam"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"e"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --goal"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"goa"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"l"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [--phase "}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"phas"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"e"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"]"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [--focus "}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"current"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" focu"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"s"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"]"})]})})})}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"--title"})," and ",(0,t.jsx)(s.code,{children:"--goal"})," are required."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"--phase"}),' defaults to "planning" and ',(0,t.jsx)(s.code,{children:"--focus"}),' defaults to "break down and dispatch the first subtasks".']}),`
`,(0,t.jsxs)(s.li,{children:["A group can only have one project. Running ",(0,t.jsx)(s.code,{children:"init"})," again fails; use ",(0,t.jsx)(s.code,{children:"update"})," or ",(0,t.jsx)(s.code,{children:"resume"})," to keep going."]}),`
`]}),`
`,(0,t.jsxs)(s.h3,{id:"status-view-state",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#status-view-state",children:"#"}),"status: view state"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsx)(s.code,{children:(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" project"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" status"})]})})})}),`
`,(0,t.jsx)(s.p,{children:"Prints the full project state (JSON): goal, phase, blockers, milestones and every subtask."}),`
`,(0,t.jsxs)(s.h3,{id:"update-make-changes",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#update-make-changes",children:"#"}),"update: make changes"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsx)(s.code,{children:(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" project"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [options…]"})]})})})}),`
`,(0,t.jsx)(s.p,{children:"At least one option is required:"}),`

















































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Option"}),(0,t.jsx)(s.th,{children:"Effect"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"--goal <goal>"})}),(0,t.jsx)(s.td,{children:"Change the goal"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"--phase <phase>"})}),(0,t.jsx)(s.td,{children:'Change the phase, e.g. "planning", "build", "acceptance"'})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"--focus <current focus>"})}),(0,t.jsx)(s.td,{children:'Change "current focus"'})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"--progress <0-100>"})}),(0,t.jsxs)(s.td,{children:["Record overall completion; must be an integer from 0 to 100. The number is only kept in the project state (visible in ",(0,t.jsx)(s.code,{children:"status"}),"); the card doesn't show it yet"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"--remaining <to-do>"})}),(0,t.jsxs)(s.td,{children:["Write down what's left; this ",(0,t.jsx)(s.strong,{children:"replaces"})," the previous value. Separate items with ",(0,t.jsx)(s.code,{children:"；"})," ",(0,t.jsx)(s.code,{children:";"})," ",(0,t.jsx)(s.code,{children:"·"})," or newlines; only the first 5 go into the card's Planned section"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"--blocker <blocker>"})}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.strong,{children:"Add"})," a blocker (duplicates are not added twice)"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"--clear-blockers"})}),(0,t.jsx)(s.td,{children:"Clear all blockers"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"--milestone <milestone>"})}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.strong,{children:"Add"})," a completed milestone"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"--next-milestone <checkpoint>"})}),(0,t.jsx)(s.td,{children:"Set the next checkpoint, shown in the milestone panel title"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"--clear-next-milestone"})}),(0,t.jsx)(s.td,{children:"Clear the next checkpoint"})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.code,{children:"--clear-blockers"})," and ",(0,t.jsx)(s.code,{children:"--blocker"})," can be combined: clear first, then add the new one."]}),`
`,(0,t.jsxs)(s.h3,{id:"close-wrap-up",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#close-wrap-up",children:"#"}),"close: wrap up"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsx)(s.code,{children:(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" project"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" close"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [--milestone "}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"completion"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" not"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"e"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"]"})]})})})}),`
`,(0,t.jsxs)(s.p,{children:["Without ",(0,t.jsx)(s.code,{children:"--milestone"}),', a "project completed" milestone is recorded.']}),`
`,(0,t.jsxs)(s.h3,{id:"resume-start-driving-again",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resume-start-driving-again",children:"#"}),"resume: start driving again"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsx)(s.code,{children:(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" project"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" resume"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [--phase "}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"phas"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"e"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"]"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" [--focus "}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"current"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" focu"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"s"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"]"})]})})})}),`
`,(0,t.jsx)(s.p,{children:'Switches the status back to "in progress". Defaults: phase "continue", focus "resume project".'}),`
`,(0,t.jsxs)(s.h3,{id:"common-options",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#common-options",children:"#"}),"Common options"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"--json"}),": print the full state instead of a short result."]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"--session-id <id>"}),": target a specific coordinator session. Detected automatically when run inside a session, so you rarely need it."]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"how-subtasks-reach-the-card",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-subtasks-reach-the-card",children:"#"}),"How subtasks reach the card"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,t.jsxs)(s.code,{children:[(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"Coordinator botmux dispatch ──► opens a sub-topic, assigns a worker ──► new subtask row on the card"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"                                                                          │"})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{children:"Worker runs botmux report --status ... in the sub-topic ─────────────────► row status / report updated"})})]})})}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"dispatch"}),': every dispatched subtask adds a row with an "open topic" link and the assigned bots. It\'s "in progress" once the worker accepts, "pending" if it\'s only on standby (no task sent yet), and "blocked" if the dispatch wasn\'t accepted.']}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"report"}),": workers can add these options to update their row:"]}),`

























`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"Option"}),(0,t.jsx)(s.th,{children:"Effect"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"--status"})}),(0,t.jsxs)(s.td,{children:[(0,t.jsx)(s.code,{children:"pending"})," / ",(0,t.jsx)(s.code,{children:"in_progress"})," / ",(0,t.jsx)(s.code,{children:"blocked"})," / ",(0,t.jsx)(s.code,{children:"completed"})," / ",(0,t.jsx)(s.code,{children:"failed"}),". Defaults to in progress when omitted"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"--progress <0-100>"})}),(0,t.jsx)(s.td,{children:"Completion of this subtask"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"--remaining <text>"})}),(0,t.jsx)(s.td,{children:"What's left for this subtask"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"--milestone <text>"})}),(0,t.jsx)(s.td,{children:"Add a milestone to the project"})]})]})]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["Reporting ",(0,t.jsx)(s.code,{children:"--status blocked"})," puts the report text into the card's decisions / blockers list; reporting any other status later removes that blocker automatically."]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["To mark a subtask done, pass ",(0,t.jsx)(s.code,{children:"--status completed"})," explicitly. The card does not guess completion from the report text."]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["For full ",(0,t.jsx)(s.code,{children:"dispatch"})," / ",(0,t.jsx)(s.code,{children:"report"})," usage see ",(0,t.jsx)(s.a,{href:"/en/multi-topic.html",children:"Multi-topic collaboration"}),"."]}),`
`,(0,t.jsxs)(s.h2,{id:"dispatch-rules-in-project-group-mode",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dispatch-rules-in-project-group-mode",children:"#"}),"Dispatch rules in project group mode"]}),`
`,(0,t.jsxs)(s.p,{children:["After ",(0,t.jsx)(s.code,{children:"/project enable"}),", dispatching is restricted so the card matches the real division of work:"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"Only the coordinator bot can dispatch, and only from its session at the top level of this group."}),`
`,(0,t.jsx)(s.li,{children:"Work can only go to this group's workers, not to other groups."}),`
`,(0,t.jsxs)(s.li,{children:['Every new subtask needs a specific title of at most 24 characters; plain "subtask" (',(0,t.jsx)(s.code,{children:"子任务"})," / ",(0,t.jsx)(s.code,{children:"子项目"}),") is rejected."]}),`
`]}),`
`,(0,t.jsx)(s.p,{children:'The worker list defaults to "automatically enroll new bots": bots managed by the same botmux that join the group later become workers. To keep the list strict, turn this off in the Dashboard.'}),`
`,(0,t.jsxs)(s.h2,{id:"adjusting-it-in-the-dashboard",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#adjusting-it-in-the-dashboard",children:"#"}),"Adjusting it in the Dashboard"]}),`
`,(0,t.jsxs)(s.p,{children:['Open Dashboard → Groups → a group\'s "Manage" → "Collaboration mode" (see ',(0,t.jsx)(s.a,{href:"/en/dashboard.html",children:"Dashboard"}),"):"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"Switch between ordinary group and project group; pick the coordinator bot and dispatchable workers."}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"Progress card display"}),': choose the "Status dashboard" template (with a subtask table, good for continuous monitoring) or "Compact list" (vertical summary, good on mobile); pick which modules to show (goal, blockers / decisions, subtasks and topic links, milestones); choose whether milestones are expanded by default. Saving refreshes the current card right away.']}),`
`,(0,t.jsx)(s.li,{children:'"Current project (read-only)" shows project status and how many subtasks are done.'}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["This only controls ",(0,t.jsx)(s.strong,{children:"how"})," the card looks. Goals and progress are still maintained by the coordinator in the group. Each agent's responsibilities in the group can be set with ",(0,t.jsx)(s.code,{children:"@bot /project roles"})," or ",(0,t.jsx)(s.a,{href:"/en/roles.html",children:"Roles"}),"."]}),`
`,(0,t.jsxs)(s.h2,{id:"faq",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#faq",children:"#"}),"FAQ"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:'"project 模式只能在普通群的 chat-scope 主控会话中使用" (project mode only works in an ordinary group\'s chat-scope coordinator session)'}),`
`,(0,t.jsx)(s.code,{children:"botmux project"})," only works in a session at the ",(0,t.jsx)(s.strong,{children:"top level of an ordinary group"}),". DMs, topic groups and sub-topics inside an ordinary group are not supported. Go back to the group's top level and @ the coordinator."]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"project_mode_disabled"})}),`
The group was explicitly set to "ordinary group": either in the Dashboard or by running `,(0,t.jsx)(s.code,{children:"/project disable"}),'. That turns project commands off. Switch it back to "project group" in the Dashboard, or send ',(0,t.jsx)(s.code,{children:"@bot /project enable"}),"."]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"project_coordinator_required"})}),`
Another bot is this group's coordinator. @ the right coordinator, or have the current one run `,(0,t.jsx)(s.code,{children:"/project disable"})," first."]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"project_already_exists"})}),`
The group already has a project. Use `,(0,t.jsx)(s.code,{children:"update"})," to keep going, or ",(0,t.jsx)(s.code,{children:"resume"})," if it was closed."]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"Someone withdrew the progress card"}),`
No project data is lost. The next `,(0,t.jsx)(s.code,{children:"update"})," (or subtask report) posts a new card and pins it."]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"If I leave project group mode, is the project kept?"}),`
Yes. `,(0,t.jsx)(s.code,{children:"/project disable"})," only leaves the mode; project state and the progress card are kept. While disabled, ",(0,t.jsx)(s.code,{children:"botmux project"})," commands are refused (",(0,t.jsx)(s.code,{children:"project_mode_disabled"}),") and the card stops updating; run ",(0,t.jsx)(s.code,{children:"/project enable"})," again with the same coordinator to continue."]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["en%2Fproject-card.md"]={toc:[{id:"when-to-use-it",text:"When to use it",depth:2},{id:"quick-start",text:"Quick start",depth:2},{id:"whats-on-the-card",text:"What's on the card",depth:2},{id:"common-tasks-want-x--do-this",text:"Common tasks: want X → do this",depth:2},{id:"full-example-from-kickoff-to-wrap-up",text:"Full example: from kickoff to wrap-up",depth:2},{id:"command-reference",text:"Command reference",depth:2},{id:"init-create-the-project",text:"init: create the project",depth:3},{id:"status-view-state",text:"status: view state",depth:3},{id:"update-make-changes",text:"update: make changes",depth:3},{id:"close-wrap-up",text:"close: wrap up",depth:3},{id:"resume-start-driving-again",text:"resume: start driving again",depth:3},{id:"common-options",text:"Common options",depth:3},{id:"how-subtasks-reach-the-card",text:"How subtasks reach the card",depth:2},{id:"dispatch-rules-in-project-group-mode",text:"Dispatch rules in project group mode",depth:2},{id:"adjusting-it-in-the-dashboard",text:"Adjusting it in the Dashboard",depth:2},{id:"faq",text:"FAQ",depth:2}],title:"Project Progress Card",headingTitle:"Project Progress Card",frontmatter:{}},r.d(s,{},{default:o})}}]);