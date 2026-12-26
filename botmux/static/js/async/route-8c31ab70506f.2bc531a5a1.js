"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["v"],{Dx(e,r,s){s.N(r);var t=s.r("A"),n=s.r("R");function i(e){let r={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(r.h1,{id:"local-whiteboard",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#local-whiteboard",children:"#"}),"Local Whiteboard"]}),`
`,(0,t.jsx)(r.p,{children:"The whiteboard is a markdown note stored on your machine. All bots and sessions in the same Feishu group share one. It records where the project stands right now: goals, roles, approach, progress, next steps."}),`
`,(0,t.jsx)(r.p,{children:"When a new session or a different bot takes over, the agent reads the whiteboard and catches up without scrolling through chat history. Useful for multi-agent work, resuming long tasks, and handing off across topics."}),`
`,(0,t.jsxs)(r.p,{children:["The whiteboard is a ",(0,t.jsx)(r.strong,{children:"snapshot, not a log"}),": every update rewrites the whole thing as the latest state. Old content is not kept."]}),`
`,(0,t.jsxs)(r.blockquote,{children:[`
`,(0,t.jsx)(r.p,{children:"Off by default. While off, no boards are created, no sessions are bound, nothing is added to prompts, and agent read/write commands are rejected."}),`
`]}),`
`,(0,t.jsxs)(r.h2,{id:"quick-start",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#quick-start",children:"#"}),"Quick start"]}),`
`,(0,t.jsxs)(r.ol,{children:[`
`,(0,t.jsxs)(r.li,{children:[`Turn the feature on (either way):
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["CLI: ",(0,t.jsx)(r.code,{children:"botmux whiteboard enable"})]}),`
`,(0,t.jsxs)(r.li,{children:["Dashboard: ",(0,t.jsx)(r.strong,{children:"Settings → Local Whiteboard → Enable project whiteboards"})]}),`
`]}),`
`]}),`
`,(0,t.jsx)(r.li,{children:"Start a topic in a group and talk to a bot as usual. When the session starts (or on the next turn after you turn the feature on), a board for that group is created and bound automatically."}),`
`,(0,t.jsx)(r.li,{children:'To have the agent record something, just say "update the whiteboard" or "write the current progress to the whiteboard". To restore context, say "check the whiteboard".'}),`
`,(0,t.jsxs)(r.li,{children:["View the content on the ",(0,t.jsx)(r.strong,{children:"Whiteboards"})," page in the Dashboard."]}),`
`]}),`
`,(0,t.jsx)(r.p,{children:"No daemon restart needed: new sessions and later turns follow the new setting. Turning it on does not create a board by itself; a board is created the first time a session needs one."}),`
`,(0,t.jsxs)(r.h2,{id:"how-boards-are-shared",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-boards-are-shared",children:"#"}),"How boards are shared"]}),`





















`,(0,t.jsxs)(r.table,{children:[(0,t.jsx)(r.thead,{children:(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.th,{children:"Situation"}),(0,t.jsx)(r.th,{children:"Which board"})]})}),(0,t.jsxs)(r.tbody,{children:[(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.td,{children:"Sessions in a Feishu group"}),(0,t.jsx)(r.td,{children:"One default board per group, shared by every bot and every working directory in that group"})]}),(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.td,{children:"Not in a group (e.g. running commands from a local terminal)"}),(0,t.jsx)(r.td,{children:"One board per working directory"})]}),(0,t.jsxs)(r.tr,{children:[(0,t.jsxs)(r.td,{children:["Adopted local sessions (",(0,t.jsx)(r.code,{children:"/adopt"}),")"]}),(0,t.jsx)(r.td,{children:"No board is bound automatically"})]})]})]}),`
`,(0,t.jsx)(r.p,{children:"Once a session is bound to a board it keeps using it. If the board is deleted, a new one is created automatically on that session's next turn."}),`
`,(0,t.jsx)(r.p,{children:"New boards start from a template that guides the agent to fill in these sections:"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"markdown",children:(0,t.jsxs)(r.code,{children:[(0,t.jsx)(r.span,{className:"line",children:(0,t.jsx)(r.span,{style:{color:"var(--shiki-foreground)",fontWeight:"bold"},children:"# 当前状态"})}),`
`,(0,t.jsx)(r.span,{className:"line",children:(0,t.jsx)(r.span,{style:{color:"var(--shiki-foreground)",fontWeight:"bold"},children:"## 项目目标"})}),`
`,(0,t.jsx)(r.span,{className:"line",children:(0,t.jsx)(r.span,{style:{color:"var(--shiki-foreground)",fontWeight:"bold"},children:"## 组织方式"})}),`
`,(0,t.jsx)(r.span,{className:"line",children:(0,t.jsx)(r.span,{style:{color:"var(--shiki-foreground)",fontWeight:"bold"},children:"## 核心方案"})}),`
`,(0,t.jsx)(r.span,{className:"line",children:(0,t.jsx)(r.span,{style:{color:"var(--shiki-foreground)",fontWeight:"bold"},children:"## 关键进展"})}),`
`,(0,t.jsx)(r.span,{className:"line",children:(0,t.jsx)(r.span,{style:{color:"var(--shiki-foreground)",fontWeight:"bold"},children:"## 下一步"})})]})})}),`
`,(0,t.jsx)(r.p,{children:"(The template is in Chinese: Current state / Goals / Organization / Approach / Key progress / Next steps.)"}),`
`,(0,t.jsxs)(r.h2,{id:"how-agents-read-and-write",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-agents-read-and-write",children:"#"}),"How agents read and write"]}),`
`,(0,t.jsxs)(r.p,{children:["Once enabled, every turn of a session bound to a board gets a ",(0,t.jsx)(r.code,{children:"<whiteboard>"})," block telling the agent the board id and the read/write commands. The block ",(0,t.jsx)(r.strong,{children:"only contains the id and commands, never the board content or the local file path"}),", and reminds the agent not to write secrets or private data."]}),`
`,(0,t.jsxs)(r.p,{children:["CLIs that support Skills also get the ",(0,t.jsx)(r.code,{children:"botmux-whiteboard"}),' Skill, which triggers when the user mentions things like "whiteboard", "project context", or "handoff".']}),`
`,(0,t.jsx)(r.p,{children:'The recommended pattern is "read, merge, write the whole thing back":'}),`
`,(0,t.jsxs)(r.ol,{children:[`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsx)(r.p,{children:"Read the content and its version:"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsxs)(r.code,{children:[(0,t.jsxs)(r.span,{className:"line",children:[(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:" whiteboard"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:" read"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:" --id"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:" --json"})]}),`
`,(0,t.jsx)(r.span,{className:"line",children:(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-comment)"},children:'# { "id": "wb_...", "updatedAt": "2026-...", "content": "..." }'})})]})})}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsx)(r.p,{children:"Merge the new information and rewrite it as one complete current state (don't just append this turn's notes)."}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsx)(r.p,{children:"Write it back with the version you just read:"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsx)(r.code,{children:(0,t.jsxs)(r.span,{className:"line",children:[(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:" whiteboard"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:" --id"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:" --expected-updated-at"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-string)"},children:"updatedA"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"t"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "new full content"'})]})})})}),`
`,(0,t.jsxs)(r.p,{children:["Content can also come from a pipe (",(0,t.jsx)(r.code,{children:"cat note.md | botmux whiteboard update --id <id>"}),") or ",(0,t.jsx)(r.code,{children:"--content-file <path>"}),", which is easier for long text."]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(r.p,{children:["If another agent changed the board in the meantime, step 3 fails with ",(0,t.jsx)(r.code,{children:"whiteboard_cas_mismatch"})," (exit code 2). Run step 1 again to get the latest content and merge again."]}),`
`,(0,t.jsxs)(r.p,{children:["Inside a session you can omit ",(0,t.jsx)(r.code,{children:"--id"}),"; the session's bound board is used. If ",(0,t.jsx)(r.code,{children:"update"})," finds no board, it creates one using the sharing rules above."]}),`
`,(0,t.jsxs)(r.h2,{id:"protection-against-bad-writes",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#protection-against-bad-writes",children:"#"}),"Protection against bad writes"]}),`

























`,(0,t.jsxs)(r.table,{children:[(0,t.jsx)(r.thead,{children:(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.th,{children:"Protection"}),(0,t.jsx)(r.th,{children:"What it does"})]})}),(0,t.jsxs)(r.tbody,{children:[(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.td,{children:"Version check"}),(0,t.jsxs)(r.td,{children:["With ",(0,t.jsx)(r.code,{children:"--expected-updated-at"}),", the write is rejected if the board changed since you read it, so you never silently overwrite someone else's update. Without it, the write simply overwrites"]})]}),(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.td,{children:"Write lock"}),(0,t.jsx)(r.td,{children:"Two agents writing at once are queued, so no half-written file. If the lock holder is killed, the lock is released automatically"})]}),(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.td,{children:"No empty content"}),(0,t.jsx)(r.td,{children:"Empty or whitespace-only content is rejected, so the shared board can't be wiped by accident"})]}),(0,t.jsxs)(r.tr,{children:[(0,t.jsxs)(r.td,{children:[(0,t.jsx)(r.code,{children:"write"})," needs confirmation"]}),(0,t.jsxs)(r.td,{children:[(0,t.jsx)(r.code,{children:"write"})," is a force overwrite and requires ",(0,t.jsx)(r.code,{children:"--yes"}),". Use ",(0,t.jsx)(r.code,{children:"update"})," for normal updates"]})]})]})]}),`
`,(0,t.jsx)(r.p,{children:"There is no version history; overwritten content cannot be recovered. Keep a separate copy of anything important."}),`
`,(0,t.jsxs)(r.h2,{id:"dashboard-whiteboards-page",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dashboard-whiteboards-page",children:"#"}),"Dashboard Whiteboards page"]}),`
`,(0,t.jsxs)(r.p,{children:["The ",(0,t.jsx)(r.strong,{children:"Whiteboards"})," page in the Dashboard sidebar lists all boards by group (this page's labels are currently shown in Chinese only):"]}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:["Boards are grouped by chat on the left. Select one to see its group, scope, last update time, source directory, and a read-only preview of ",(0,t.jsx)(r.code,{children:"board.md"})," on the right."]}),`
`,(0,t.jsxs)(r.li,{children:[(0,t.jsx)(r.strong,{children:"删除白板"})," (Delete whiteboard) removes the board files and unbinds it from the group and sessions. You must be logged in to the Dashboard, and it cannot be undone."]}),`
`,(0,t.jsx)(r.li,{children:"Anonymous read-only visitors cannot see the board list or content."}),`
`,(0,t.jsx)(r.li,{children:"When the feature is off, the page shows a notice at the top. Existing boards can still be viewed read-only and deleted."}),`
`]}),`
`,(0,t.jsxs)(r.p,{children:["You can reword the ",(0,t.jsx)(r.code,{children:"<whiteboard>"})," prompt on the Dashboard ",(0,t.jsx)(r.strong,{children:"Customization"}),' page (search for "whiteboard").']}),`
`,(0,t.jsxs)(r.h2,{id:"command-reference",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#command-reference",children:"#"}),"Command reference"]}),`













































`,(0,t.jsxs)(r.table,{children:[(0,t.jsx)(r.thead,{children:(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.th,{children:"Command"}),(0,t.jsx)(r.th,{children:"Description"})]})}),(0,t.jsxs)(r.tbody,{children:[(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.td,{children:(0,t.jsx)(r.code,{children:"botmux whiteboard status"})}),(0,t.jsx)(r.td,{children:"Show whether it's enabled and how many boards exist"})]}),(0,t.jsxs)(r.tr,{children:[(0,t.jsxs)(r.td,{children:[(0,t.jsx)(r.code,{children:"botmux whiteboard enable"})," / ",(0,t.jsx)(r.code,{children:"disable"})]}),(0,t.jsx)(r.td,{children:"Turn the feature on / off. Existing boards stay on disk when off"})]}),(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.td,{children:(0,t.jsx)(r.code,{children:"botmux whiteboard list"})}),(0,t.jsx)(r.td,{children:"List all local boards (works even when off)"})]}),(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.td,{children:(0,t.jsx)(r.code,{children:"botmux whiteboard current [--create]"})}),(0,t.jsxs)(r.td,{children:["Show the current session's board; ",(0,t.jsx)(r.code,{children:"--create"})," makes one if missing"]})]}),(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.td,{children:(0,t.jsx)(r.code,{children:"botmux whiteboard read [--id <id>] [--json]"})}),(0,t.jsxs)(r.td,{children:["Read the content; ",(0,t.jsx)(r.code,{children:"--json"})," prints ",(0,t.jsx)(r.code,{children:"{ id, updatedAt, content }"})]})]}),(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.td,{children:(0,t.jsx)(r.code,{children:"botmux whiteboard update [--id <id>] [--expected-updated-at <ts>] <content>"})}),(0,t.jsxs)(r.td,{children:["Overwrite with the latest state (content via args / pipe / ",(0,t.jsx)(r.code,{children:"--content-file"}),")"]})]}),(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.td,{children:(0,t.jsx)(r.code,{children:"botmux whiteboard write --yes [--id <id>] <content>"})}),(0,t.jsxs)(r.td,{children:["Force overwrite; ",(0,t.jsx)(r.code,{children:"--yes"})," required"]})]}),(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.td,{children:(0,t.jsx)(r.code,{children:"botmux whiteboard create [--id <id>] [--title <title>]"})}),(0,t.jsx)(r.td,{children:"Create a board manually"})]}),(0,t.jsxs)(r.tr,{children:[(0,t.jsx)(r.td,{children:(0,t.jsx)(r.code,{children:"botmux whiteboard path [--id <id>]"})}),(0,t.jsx)(r.td,{children:"Print where the board's files live on this machine"})]})]})]}),`
`,(0,t.jsxs)(r.p,{children:["Outside a session, use ",(0,t.jsx)(r.code,{children:"--session-id"}),", ",(0,t.jsx)(r.code,{children:"--chat-id"}),", or ",(0,t.jsx)(r.code,{children:"--working-dir"})," to set the context. When the feature is off, ",(0,t.jsx)(r.code,{children:"current"})," / ",(0,t.jsx)(r.code,{children:"create"})," / ",(0,t.jsx)(r.code,{children:"read"})," / ",(0,t.jsx)(r.code,{children:"update"})," / ",(0,t.jsx)(r.code,{children:"write"})," exit with an error (exit code 2)."]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["en%2Fwhiteboard.md"]={toc:[{id:"quick-start",text:"Quick start",depth:2},{id:"how-boards-are-shared",text:"How boards are shared",depth:2},{id:"how-agents-read-and-write",text:"How agents read and write",depth:2},{id:"protection-against-bad-writes",text:"Protection against bad writes",depth:2},{id:"dashboard-whiteboards-page",text:"Dashboard Whiteboards page",depth:2},{id:"command-reference",text:"Command reference",depth:2}],title:"Local Whiteboard",headingTitle:"Local Whiteboard",frontmatter:{}},s.d(r,{},{default:d})}}]);