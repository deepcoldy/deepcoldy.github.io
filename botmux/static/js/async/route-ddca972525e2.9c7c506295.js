"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["dw"],{p3(e,n,s){s.N(n);var t=s.r("A"),i=s.r("R");function r(e){let n={a:"a",blockquote:"blockquote",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(n.h1,{id:"workflow-experimental",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#workflow-experimental",children:"#"}),"Workflow (experimental)"]}),`
`,(0,t.jsxs)(n.p,{children:["Workflow turns a goal that ",(0,t.jsx)(n.strong,{children:"takes several steps"})," into a flow that runs on its own:"]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:"the bot first asks you questions, one at a time, until the requirement is clear;"}),`
`,(0,t.jsxs)(n.li,{children:["it then compiles the requirement into a ",(0,t.jsx)(n.strong,{children:"DAG"}),' (a step graph with dependencies; each step is a "node");']}),`
`,(0,t.jsx)(n.li,{children:"once you confirm, it runs automatically, with independent steps in parallel;"}),`
`,(0,t.jsxs)(n.li,{children:["a flow that worked can be saved as a ",(0,t.jsx)(n.strong,{children:"Saved Workflow"})," and rerun with one command."]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:["It fits tasks with ",(0,t.jsx)(n.strong,{children:"a clear end and one deliverable"}),', like "research three competitors and produce a comparison report" or "pull the logs, analyze them, and make charts". You don\'t need it for single-step questions or ordinary code changes, and it is not meant for long-running projects where several bots keep splitting and coordinating work.']}),`
`,(0,t.jsxs)(n.h2,{id:"turn-it-on-first",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#turn-it-on-first",children:"#"}),"Turn it on first"]}),`
`,(0,t.jsxs)(n.p,{children:["Workflow is ",(0,t.jsx)(n.strong,{children:"off by default"}),". Turn it on either way:"]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:['Dashboard → "Global settings → Workflow" → enable ',(0,t.jsx)(n.strong,{children:'"Enable the workflow feature"'}),";"]}),`
`,(0,t.jsxs)(n.li,{children:["or set the environment variable ",(0,t.jsx)(n.code,{children:"BOTMUX_WORKFLOW_ENABLED=true"}),"."]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:["The switch takes effect on the next session, no restart needed. If the environment variable is set, it wins and the Dashboard switch has no effect. While it is off, starting an ad-hoc flow, running or saving Saved Workflows, and ",(0,t.jsx)(n.code,{children:"botmux goal run"})," are refused; runs already in flight can still be wound down with ",(0,t.jsx)(n.code,{children:"botmux workflow cancel / retry / grant"}),"."]}),`
`,(0,t.jsxs)(n.h2,{id:"quick-start-an-ad-hoc-workflow",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#quick-start-an-ad-hoc-workflow",children:"#"}),"Quick start: an ad-hoc workflow"]}),`
`,(0,t.jsx)(n.p,{children:"Send this in a Feishu topic:"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,t.jsx)(n.code,{children:(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{children:"/workflow Research pricing of three competitors and put it in a comparison table"})})})})}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:"/workflow <goal>"})," is the same as ",(0,t.jsx)(n.code,{children:"/workflow new <goal>"}),'. You can also just describe a multi-step task in plain words: the bot will first ask "should I run this as a workflow?" and only starts after you agree. Sending ',(0,t.jsx)(n.code,{children:"/workflow"})," skips that question."]}),`
`,(0,t.jsx)(n.p,{children:"Everything then happens in the current topic. You only answer questions and click confirm:"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,t.jsxs)(n.code,{children:[(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{children:" ① Grill ──▶ ② Confirm spec ──▶ ③ Compile ──▶ ④ Confirm flow ──▶ ⑤ Run"})}),`
`,(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{children:"  (Q&A)       (Gate-1)           (DAG)         (Gate-2)          (nodes in parallel)"})})]})})}),`



































`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:"Step"}),(0,t.jsx)(n.th,{children:"What happens"}),(0,t.jsx)(n.th,{children:"What you do"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"① Grill"}),(0,t.jsx)(n.td,{children:"The bot asks one question at a time, each with a recommended answer"}),(0,t.jsx)(n.td,{children:'Answer; say "use defaults / stop asking" when it\'s enough'})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"② Gate-1: confirm spec"}),(0,t.jsx)(n.td,{children:"The bot summarizes: the steps, what each produces, acceptance criteria, what is out of scope"}),(0,t.jsx)(n.td,{children:"Confirm, or point out what to change"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"③ Compile"}),(0,t.jsx)(n.td,{children:"The system turns the spec into a flow graph"}),(0,t.jsx)(n.td,{children:"Wait"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"④ Gate-2: confirm flow"}),(0,t.jsx)(n.td,{children:"The bot explains the nodes, their order, and which nodes will stop for your approval"}),(0,t.jsx)(n.td,{children:"Confirm to start"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"⑤ Run"}),(0,t.jsx)(n.td,{children:"Nodes run in dependency order; independent ones run at the same time"}),(0,t.jsx)(n.td,{children:"Handle cards as they pop up (next section)"})]})]})]}),`
`,(0,t.jsx)(n.p,{children:"Changed your mind?"}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:["The requirement changes → ",(0,t.jsx)(n.code,{children:"botmux workflow revise-spec <runId>"})," goes back to clarification and discards the current flow;"]}),`
`,(0,t.jsxs)(n.li,{children:["Only the flow changes → ",(0,t.jsx)(n.code,{children:"botmux workflow revise-dag <runId>"})," recompiles just the flow."]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:["You can follow runs on the Dashboard ",(0,t.jsx)(n.strong,{children:'"Workflows"'}),' page; the "Web 详情（需登录）" (Web details, login required) button on Feishu cards jumps straight to the run.']}),`
`,(0,t.jsxs)(n.h2,{id:"cards-you-may-see-while-it-runs",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cards-you-may-see-while-it-runs",children:"#"}),"Cards you may see while it runs"]}),`








































`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:"Card"}),(0,t.jsx)(n.th,{children:"When"}),(0,t.jsx)(n.th,{children:"Buttons"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Approval card"}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.strong,{children:"Before"})," a node marked for approval acts (e.g. sending a message out)"]}),(0,t.jsx)(n.td,{children:'"✅ 通过 / ❌ 拒绝" (approve / reject), or custom options; who may approve can be restricted'})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Mid-run question"}),(0,t.jsx)(n.td,{children:"A node needs your decision or more information halfway"}),(0,t.jsx)(n.td,{children:"Click an option, or type into the input box; the step reruns with your answer"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Extend a loop"}),(0,t.jsx)(n.td,{children:"A rework loop used up its rounds without passing"}),(0,t.jsx)(n.td,{children:'"➕ 追加 1 轮" (add 1 round); if you don\'t click, it stays blocked'})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Allow a revisit"}),(0,t.jsx)(n.td,{children:'The downstream has used up its "send upstream back for rework" budget'}),(0,t.jsx)(n.td,{children:'"➕ 准许回溯 +1" (allow +1 revisit); if you don\'t click, it stays blocked'})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Blocked card"}),(0,t.jsx)(n.td,{children:"A node is blocked, e.g. its output doesn't meet the contract or a permission is missing"}),(0,t.jsx)(n.td,{children:'"🔄 重试" (retry) reruns the node as a new attempt'})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Progress card"}),(0,t.jsx)(n.td,{children:"Progress summary of the whole run"}),(0,t.jsx)(n.td,{children:'"Web 详情（需登录）"'})]})]})]}),`
`,(0,t.jsx)(n.p,{children:"All of these cards are persisted to disk and survive a daemon restart (or are re-sent), so approvals are never lost."}),`
`,(0,t.jsxs)(n.h2,{id:"what-a-flow-can-contain",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#what-a-flow-can-contain",children:"#"}),"What a flow can contain"]}),`
`,(0,t.jsx)(n.p,{children:"The compiled flow isn't always a straight line. It can include:"}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Parallelism"}),": nodes that don't depend on each other run at the same time."]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Conditional branches"}),': after a node produces a structured result, only the matching branch runs; the others are skipped at no cost. When several upstreams join, you can require "all done / any done / a quorum".']}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Rework loops (loop)"}),': "keep fixing until it passes" becomes one loop node, e.g. ',(0,t.jsx)(n.code,{children:"write code → run tests"})," repeated until tests pass. When it hits the round limit it stops and asks whether to add rounds."]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Automatic rework (revisit)"}),': a downstream node that finds the upstream output wrong can send the upstream (and its downstream) back for rework with "what\'s wrong and why". There is a limit to prevent endless loops: 1 per node pair and 8 per run by default.']}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"External action nodes (host nodes)"}),": no model involved, they do one deterministic thing. There are three kinds today: send a message to the chat (",(0,t.jsx)(n.code,{children:"feishu-send"}),"), reply in the topic (",(0,t.jsx)(n.code,{children:"feishu-reply"}),"), and create a scheduled task (",(0,t.jsx)(n.code,{children:"botmux-schedule"}),"). These nodes ",(0,t.jsx)(n.strong,{children:"always go through an approval card first"}),", and the card shows the exact content about to be executed; they are never placed inside a loop or a revisit range, so they can't fire twice."]}),`
`]}),`
`,(0,t.jsxs)(n.h2,{id:"save-and-reuse-saved-workflow",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#save-and-reuse-saved-workflow",children:"#"}),"Save and reuse (Saved Workflow)"]}),`
`,(0,t.jsx)(n.p,{children:"Once an ad-hoc workflow finishes, you can save it as a Saved Workflow and run it again later:"}),`








































`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:"To do this"}),(0,t.jsx)(n.th,{children:"In Feishu"}),(0,t.jsx)(n.th,{children:"On the command line"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Save the latest run"}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"/workflow save last [name]"})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"botmux workflow save last [name]"})})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Save a specific run"}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"/workflow save <runId> [name]"})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"botmux workflow save <runId> [name]"})})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Run"}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"/workflow run <name> [key=value ...]"})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"botmux workflow run <name|workflowId> [--param key=value ...]"})})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"List saved ones"}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"/workflow list"})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"botmux workflow list [--json]"})})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Show a definition"}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"/workflow show <name>"})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"botmux workflow show <name|workflowId>"})})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Cancel a running run"}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"/workflow cancel <runId>"})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"botmux workflow cancel <runId> [--reason <text>]"})})]})]})]}),`
`,(0,t.jsx)(n.p,{children:"Things to know:"}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Only runs that have stopped can be saved"})," (succeeded, failed or blocked). If it is still running (or waiting for approval), you'll be told to save after it finishes."]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"The final effective version is saved"}),": if the flow was edited mid-run, what's saved is the version that actually ran, and the confirmation says how many times it was edited."]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Where it's saved"}),": by default it is visible ",(0,t.jsx)(n.strong,{children:"in this chat only"}),". To use it in the bot's other chats too, send ",(0,t.jsx)(n.code,{children:"/workflow save last <name> --global"})," yourself in Feishu (you need operate permission on the bot)."]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Parameters"}),": saving an ad-hoc run directly makes an exact replica with no parameters. To turn concrete values (a region, a date) into parameters, send ",(0,t.jsx)(n.code,{children:"/workflow save last <name> --distill"})," yourself in Feishu: you first get a parameter summary card and the workflow is saved to this chat only after you confirm the whole set. This is still experimental: it currently supports only Claude Code bots on Linux without a launch wrapper, and can't be combined with ",(0,t.jsx)(n.code,{children:"--global"})," or ",(0,t.jsx)(n.code,{children:"--ack-unsafe"}),"."]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Passing values"}),": in Feishu write ",(0,t.jsx)(n.code,{children:"key=value"}),", and quote values with spaces: ",(0,t.jsx)(n.code,{children:'key="multi word"'}),". On the command line, use ",(0,t.jsx)(n.code,{children:"--param key=value"})," for plain values and ",(0,t.jsx)(n.code,{children:"--param-json key=<json>"})," for objects or arrays, e.g. ",(0,t.jsx)(n.code,{children:'--param-json tags=\'["urgent","cn"]\''}),". Parameters are for ",(0,t.jsx)(n.strong,{children:"business variables"})," (chats, switches, thresholds); the task itself belongs in the flow, not in a parameter."]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Possibly sensitive content"}),": if saving detects something that looks like a secret or a local absolute path, it refuses and lists the warnings. Once you've checked it's safe, resend the original command with ",(0,t.jsx)(n.code,{children:"--ack-unsafe"})," at the end. ",(0,t.jsx)(n.code,{children:"--global"}),", ",(0,t.jsx)(n.code,{children:"--distill"})," and ",(0,t.jsx)(n.code,{children:"--ack-unsafe"})," can only be sent by you in Feishu; the bot never adds them for you."]}),`
`,(0,t.jsxs)(n.li,{children:["To start an ad-hoc goal that begins with the word ",(0,t.jsx)(n.code,{children:"run"}),", write ",(0,t.jsx)(n.code,{children:"/workflow new run ..."}),"; otherwise it is treated as running a Saved Workflow."]}),`
`,(0,t.jsx)(n.li,{children:"A run started from a Saved Workflow can also be edited mid-run; that only affects this run. To update the saved definition, save again."}),`
`]}),`
`,(0,t.jsxs)(n.h2,{id:"intervening-from-the-command-line",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#intervening-from-the-command-line",children:"#"}),"Intervening from the command line"]}),`
`,(0,t.jsxs)(n.p,{children:["Besides clicking cards, you can use commands. The ",(0,t.jsx)(n.code,{children:"runId"})," identifies a run throughout and is shown on cards and in the Dashboard. The main bot usually calls these for you in the conversation; you can also use them by hand when troubleshooting:"]}),`





































`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:"Command"}),(0,t.jsx)(n.th,{children:"What it does"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"botmux workflow start <runId>"})}),(0,t.jsx)(n.td,{children:"Hand the run to the daemon after Gate-2 approval (with Feishu approval cards)"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"botmux workflow retry <runId> [--node <id>] [--reason <text>]"})}),(0,t.jsx)(n.td,{children:"Rerun a blocked node"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"botmux workflow grant <runId> [--loop <id>]"})}),(0,t.jsx)(n.td,{children:"Add one round to a loop that ran out"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"botmux workflow cancel <runId> [--reason <text>]"})}),(0,t.jsx)(n.td,{children:"Cancel an in-flight run"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"botmux workflow status <runId> [--json]"})}),(0,t.jsx)(n.td,{children:"Show the current version, node states and pending edits"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"botmux workflow edit <runId> --patch-file <file|-> --base <version> [--reason <text>]"})}),(0,t.jsxs)(n.td,{children:["Edit the flow mid-run (next section); ",(0,t.jsx)(n.code,{children:"--base"})," is the version read from ",(0,t.jsx)(n.code,{children:"status"})]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"botmux workflow ask-human <runId> --node <id> --reason <text>"})}),(0,t.jsx)(n.td,{children:"Hand a node to a human: stop its current attempt, mark it blocked and post a blocked card"})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:['Don\'t mix up the three "continue" paths: a blocked node uses ',(0,t.jsx)(n.code,{children:"retry"}),", an exhausted loop uses ",(0,t.jsx)(n.code,{children:"grant"}),"; ",(0,t.jsx)(n.strong,{children:"an exhausted revisit budget can only be released from the Feishu card"}),", there is no command for it."]}),`
`,(0,t.jsxs)(n.h2,{id:"editing-the-flow-mid-run",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#editing-the-flow-mid-run",children:"#"}),"Editing the flow mid-run"]}),`
`,(0,t.jsx)(n.p,{children:"After a run starts, the flow can still change: add or remove nodes; change a node's goal, completion criteria, outputs, timeout, approval or dependencies; reassign the executing bot; or redo a finished node."}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:"How"}),": tell the main bot in the main topic what to change. It reads the current version and submits the edit."]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:"Every edit creates a new version (v2, v3, …);"}),`
`,(0,t.jsx)(n.li,{children:"the items in one edit apply all together or not at all;"}),`
`,(0,t.jsx)(n.li,{children:"when two people edit at once, the first wins; the main bot reads the latest version and resubmits the later one."}),`
`]}),`
`,(0,t.jsxs)(n.h3,{id:"whose-edits-need-confirmation",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#whose-edits-need-confirmation",children:"#"}),"Whose edits need confirmation"]}),`





















`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:"Who proposed it"}),(0,t.jsx)(n.th,{children:"Result"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.strong,{children:"The initiator"})," (asking the main bot in the main topic)"]}),(0,t.jsx)(n.td,{children:'Applies directly. One exception: adding or changing an external action node (send a message, create a scheduled task) needs the initiator to click "Agree" on a "flow edit confirmation" card'})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:"Other chat members"})}),(0,t.jsx)(n.td,{children:'Always becomes a "flow edit confirmation" card; applies only after the initiator clicks "Agree"'})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.strong,{children:"The main bot on its own"})," (including a turn triggered by a scheduled task)"]}),(0,t.jsx)(n.td,{children:"Needs the initiator's confirmation if any rule below matches; otherwise applies directly"})]})]})]}),`
`,(0,t.jsx)(n.p,{children:"For the main bot's own edits, confirmation is needed when it:"}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:"uses a bot this run hasn't approved yet (a new node or a reassignment);"}),`
`,(0,t.jsx)(n.li,{children:"adds or changes an external action node;"}),`
`,(0,t.jsxs)(n.li,{children:["removes or loosens a human approval (removes an approval, changes approve options, changes approvers; ",(0,t.jsx)(n.strong,{children:"adding"})," an approval needs no confirmation);"]}),`
`,(0,t.jsx)(n.li,{children:"raises limits: a higher loop maximum, a longer timeout, or more than twice the node count approved at the start."}),`
`]}),`
`,(0,t.jsx)(n.p,{children:"When the initiator makes these changes they apply directly, and any new bot used joins the run's approved set, so it can be picked when reassigning from a blocked card later."}),`
`,(0,t.jsxs)(n.details,{children:[`
`,(0,t.jsx)(n.summary,{children:"Fine print: interjections, concurrent edits, waiting for confirmation"}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:['Whether an edit "came from the initiator" depends on ',(0,t.jsx)(n.strong,{children:"who sent the message that triggered this turn"}),". In a turn the main bot started on its own (run event or scheduled task), an interjection by the initiator still counts as the main bot's edit (it may not have seen that message yet); an interjection by another member counts as that member's edit. Automatic turns queued after it (sub-task reports, another event wake-up, a scheduled task) are not interjections."]}),`
`,(0,t.jsx)(n.li,{children:"The confirmation card lists added, removed and changed nodes, any new bots, and why confirmation is needed."}),`
`,(0,t.jsx)(n.li,{children:"While waiting, the affected nodes pause dispatch and the rest keep running; question cards on those nodes can't be answered and blocked cards can't reassign until the confirmation card is handled."}),`
`,(0,t.jsx)(n.li,{children:"If another edit applies before confirmation: when both touch the same nodes, or the pending content would change on the new version, the pending card is voided and the main bot explains why; if they're unrelated, the pending edit rolls forward to the new version and keeps waiting, the card updates in place, and clicking the old card still counts."}),`
`]}),`
`]}),`
`,(0,t.jsxs)(n.h3,{id:"what-happens-to-a-node-you-edit",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#what-happens-to-a-node-you-edit",children:"#"}),"What happens to a node you edit"]}),`

































`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:"Node state"}),(0,t.jsx)(n.th,{children:"After the edit"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Running"}),(0,t.jsx)(n.td,{children:"The current attempt is voided (its process or bot turn is stopped and anything it submits later is ignored), and it restarts with the new definition"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Waiting for approval"}),(0,t.jsx)(n.td,{children:'The approval card is voided, showing "the flow changed, this approval is void", and approval starts over with the new definition'})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Blocked"}),(0,t.jsx)(n.td,{children:'A definition-only change keeps it blocked until retried; a reassignment reruns it on the new bot right away. If it had been approved before, it needs approval again; its earlier question card is voided and only shows "🔄 按新定义重跑（需重新审批）" (rerun with the new definition, needs re-approval), which you must click'})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Not started"}),(0,t.jsx)(n.td,{children:"Scheduled with the new definition"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Skipped / cancelled"}),(0,t.jsx)(n.td,{children:"Can't be edited; add a new node if needed"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Loop running"}),(0,t.jsx)(n.td,{children:"Its body can't be edited; its downstream can"})]})]})]}),`
`,(0,t.jsxs)(n.h3,{id:"finished-nodes-can-only-be-redone",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#finished-nodes-can-only-be-redone",children:"#"}),"Finished nodes can only be redone"]}),`
`,(0,t.jsxs)(n.p,{children:["A finished node can't be deleted or redefined (its output may already be used downstream). You can only ",(0,t.jsx)(n.strong,{children:"redo"})," it, or add nodes after it. A redo reruns the downstream nodes that used its old output, and consumes the revisit budget (shared with automatic rework: 1 per node pair and 8 per run by default). When the budget runs out:"]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:"a redo asked for by the initiator tops the budget up automatically and applies, no card needed;"}),`
`,(0,t.jsx)(n.li,{children:'otherwise an "add redo budget" card appears in the main topic; after the initiator clicks "➕ 追加 1 次" (add 1), ask the main bot to resubmit the edit. Old cards say they\'ve expired when clicked.'}),`
`]}),`
`,(0,t.jsxs)(n.h3,{id:"where-to-see-versions",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#where-to-see-versions",children:"#"}),"Where to see versions"]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Progress card"}),': shows "第 N 版 · 最近修改：…" (version N · last edit: …), and notes when an edit is waiting for confirmation.']}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Dashboard Workflows page"}),': draws the currently effective version and marks new, changed and pending nodes; the "flow versions" panel lists each version\'s time, actor, summary and whether it was confirmed.']}),`
`]}),`
`,(0,t.jsxs)(n.blockquote,{children:[`
`,(0,t.jsxs)(n.p,{children:["⚠️ ",(0,t.jsx)(n.strong,{children:"Don't downgrade the daemon while edited runs exist."})," An older daemon doesn't understand version records: it ignores the edits and continues on version 1, which can run deleted nodes, run edited nodes with their old definitions, and bypass pending edits. If you must downgrade, cancel those runs or wait for them to finish first. Runs showing a version above 1 on the board are the edited ones."]}),`
`]}),`
`,(0,t.jsxs)(n.h2,{id:"hand-nodes-to-bots-in-the-chat-experimental-off-by-default",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hand-nodes-to-bots-in-the-chat-experimental-off-by-default",children:"#"}),"Hand nodes to bots in the chat (experimental, off by default)"]}),`
`,(0,t.jsx)(n.p,{children:"By default each node runs in a temporary CLI process started by the daemon and destroyed when done; the chat doesn't see the work."}),`
`,(0,t.jsxs)(n.p,{children:["Turn on ",(0,t.jsx)(n.strong,{children:'"Hand workflow nodes to bots in the chat"'}),' under Dashboard "Global settings → Workflow", and nodes are executed by bots in the chat, in their own sessions, visible to everyone:']}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,t.jsxs)(n.code,{children:[(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{children:"Main topic (where the run started)"})}),`
`,(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{children:" ├─ Node topic A: node card + handoff card @DocBot ──▶ DocBot works ──▶ botmux report submits outputs"})}),`
`,(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{children:" ├─ Node topic B: node card + handoff card @CodeBot ──▶ ..."})}),`
`,(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{children:" └─ Small jobs in the main topic: handoff card replies in the main topic @SomeBot"})})]})})}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Only runs approved afterwards are affected"}),": the execution mode is fixed at approval (Gate-2, or when a Saved Workflow starts); runs already in flight finish the old way."]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Temporary processes are still used"})," for runs started in a private chat, runs without a topic root, or when ",(0,t.jsx)(n.a,{href:"/en/multi-topic.html",children:"multi-topic collaboration"})," is off on this machine; the approval result says why."]}),`
`,(0,t.jsx)(n.li,{children:"If unsure, or if the chat shouldn't get extra node topics and bot conversations, leave it off."}),`
`]}),`
`,(0,t.jsxs)(n.h3,{id:"who-runs-which-node",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#who-runs-which-node",children:"#"}),"Who runs which node"]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:'Say "let DocBot do this step" while clarifying, and that node is assigned to it.'}),`
`,(0,t.jsx)(n.li,{children:"Unassigned nodes get a bot picked from those currently available in the chat (in the chat, online, CLI supported), with a one-line reason; when unsure, the main bot takes it."}),`
`,(0,t.jsx)(n.li,{children:'The Gate-2 summary lists "node → executing bot (CLI): reason"; an assigned bot that can\'t be used (not in the chat, offline, not found) is marked ⚠️. Go back to the draft to change it.'}),`
`]}),`
`,(0,t.jsxs)(n.h3,{id:"two-placements-node-topic--main-topic",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#two-placements-node-topic--main-topic",children:"#"}),"Two placements: node topic / main topic"]}),`




















`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:"Placement"}),(0,t.jsx)(n.th,{children:"Good for"}),(0,t.jsx)(n.th,{children:"What it looks like"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.strong,{children:"Node topic"})," (default)"]}),(0,t.jsx)(n.td,{children:"Most nodes"}),(0,t.jsx)(n.td,{children:"The main bot posts a node card as a new topic, then a handoff card in it @-mentioning the executing bot. The handoff card states the task, completion criteria, inputs (upstream outputs attached), outputs to deliver, deadline and the submit command; the node card updates in place as status changes"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:"Main topic"})}),(0,t.jsx)(n.td,{children:"Small one-step jobs: summarize, rewrite, format, look up a number"}),(0,t.jsx)(n.td,{children:"The handoff card replies in the main topic @-mentioning the executing bot, with a status line on top that updates in place; no extra topic"})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:['Compilation assigns each node a placement with a reason, and every line of the Gate-2 summary says "main topic" or "node topic". Before approval you can rearrange with ',(0,t.jsx)(n.code,{children:"revise-dag"}),"; after the run starts, only nodes that haven't started can change."]}),`
`,(0,t.jsxs)(n.details,{children:[`
`,(0,t.jsx)(n.summary,{children:"Main-topic placement rules and limits"}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:"If the executing bot already has a session in the main topic it is reused, otherwise a new one is opened; the main bot's own nodes run in the main session."}),`
`,(0,t.jsx)(n.li,{children:"If that session is busy, the handoff queues; being queued counts as accepted, and the deadline starts when the turn actually begins. It waits at most one more node timeout (at least 1 hour); if it never starts it becomes blocked with the reason, and a node topic is suggested instead."}),`
`,(0,t.jsx)(n.li,{children:"A bot has only one session in the main topic, so two main-topic nodes of the same bot must depend on each other; the same applies to the main bot's own main-topic nodes. If another run hands a main-topic node to that busy bot, the node becomes blocked with the reason."}),`
`,(0,t.jsx)(n.li,{children:"If the main bot uses \"one session for the whole chat\" mode in this chat, main-topic placement can't be used. If the executing bot's daemon is too old to support main-topic handoff, the node becomes blocked with the reason."}),`
`,(0,t.jsx)(n.li,{children:"While the node runs, whatever you say to that bot in the main topic is part of the node, and stops with it when the node is stopped (timeout, cancel, reassign); a message merged into that turn needs resending. To chat about something else, wait for the node to finish or use a node topic."}),`
`,(0,t.jsx)(n.li,{children:"That session doesn't turn into a node session: its skills don't change, and submissions are only accepted during this execution — not while queued and not after it ends."}),`
`,(0,t.jsx)(n.li,{children:"The Dashboard node details show the handoff time and handoff card title for main-topic nodes, so you can find them in the main topic."}),`
`]}),`
`]}),`
`,(0,t.jsxs)(n.h3,{id:"how-the-executing-bot-delivers",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-the-executing-bot-delivers",children:"#"}),"How the executing bot delivers"]}),`
`,(0,t.jsx)(n.p,{children:"When done, the executing bot runs:"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsxs)(n.code,{children:[(0,t.jsxs)(n.span,{className:"line",children:[(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:" report"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:" --dispatch-root"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"handoff"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:" message"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:" i"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:" --status"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:" completed"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,t.jsxs)(n.span,{className:"line",children:[(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  --output"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"ke"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"y"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"="}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"pat"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"h"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:" --result-file"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:" result.json"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:" --content-file"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:" summary.md"})]})]})})}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:"The node completes only when the submission passes its contract; otherwise the missing items are listed, and it can resubmit in the same attempt after fixing them."}),`
`,(0,t.jsxs)(n.li,{children:["If it can't do the job, ",(0,t.jsx)(n.code,{children:'botmux report ... --status blocked "reason"'})," marks the node blocked and posts a retry card in the main topic."]}),`
`,(0,t.jsxs)(n.li,{children:["Each file ≤4 MiB, ≤8 MiB per submission; for bigger outputs, put a branch name or link in ",(0,t.jsx)(n.code,{children:"result.json"}),"."]}),`
`,(0,t.jsx)(n.li,{children:"If the main bot is offline, submissions still go through: results are held and recorded once the main bot is back."}),`
`,(0,t.jsxs)(n.li,{children:["A node session only does that node: it can't see workflow skills or the skills for handing work on (",(0,t.jsx)(n.code,{children:"botmux-orchestrate"}),", ",(0,t.jsx)(n.code,{children:"botmux-handoff"}),'). Exceptions: an existing session reused in the main topic, and CLIs whose skill injection mode is "global directory".']}),`
`]}),`
`,(0,t.jsxs)(n.h3,{id:"timeouts-blocks-and-reassignment",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#timeouts-blocks-and-reassignment",children:"#"}),"Timeouts, blocks and reassignment"]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Timeout"}),": 30 minutes by default, counted from acceptance. On timeout the node becomes blocked and the executing bot's current turn is stopped."]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Cancel"}),": cancelling the workflow stops each node's current turn but doesn't close their sessions."]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Reassign"}),': blocked cards get a "选择接手的 Bot" (pick a bot to take over) dropdown listing bots approved for this run that are still available (chosen at approval, plus those added by mid-run edits). Only the initiator can click "🔀 确认改派" (confirm reassign); the node then reruns on the new bot. For a bot outside that set, have the main bot submit a flow edit for the initiator to confirm.']}),`
`]}),`
`,(0,t.jsxs)(n.h3,{id:"when-the-main-bot-is-woken",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#when-the-main-bot-is-woken",children:"#"}),"When the main bot is woken"]}),`
`,(0,t.jsx)(n.p,{children:"The main bot doesn't watch every node. It is woken only when:"}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsx)(n.li,{children:"a node is blocked or fails;"}),`
`,(0,t.jsx)(n.li,{children:"an executing bot reports it can't do the job;"}),`
`,(0,t.jsxs)(n.li,{children:["a node marked as a ",(0,t.jsx)(n.strong,{children:"checkpoint"})," (",(0,t.jsx)(n.code,{children:"checkpoint: true"}),") finishes."]}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:["The main bot then decides to retry, reassign (within the run's approved bots), edit the flow, or hand it to a human with ",(0,t.jsx)(n.code,{children:"botmux workflow ask-human"}),', and says what it did in the topic. Automatic retries, reassignments and redos must give a reason; the node card shows the latest "main bot auto retry / reassign / redo: reason" or "handed to a human: reason", and the Dashboard node details list every record.']}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:"If the main session is busy, the wake-up waits for that turn to end and then starts its own turn, never mixing into someone else's; if there's no active session in the main topic, a new one is opened."}),`
`,(0,t.jsx)(n.li,{children:"Each event wakes it once, even across daemon restarts."}),`
`,(0,t.jsx)(n.li,{children:'A node handed to a human stops and shows "waiting for a human"; a blocked card (retry / reassign / cancel) appears in the main topic with no timeout. After that, a submission from the executing bot no longer counts.'}),`
`]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:"Checkpoints"})," suit nodes where \"we need to see the result before deciding what's next\". Compilation marks them automatically, and you can ask to add or remove one before Gate-2; changing it mid-run applies directly. When a checkpoint finishes, nodes that depend on it pause until the main bot has looked and its turn ends. When the main bot runs Claude Code on this machine with botmux's prompt hook installed (the usual setup), only an end after its CLI has actually taken the wake-up message counts: an idle screen while the message still sits in the input box does not end the turn. If the wake-up can't be delivered, the main bot's session is closed, or it doesn't finish within an hour (including never confirming it took the message), the flow continues as planned and the node card and board say so. Checkpoints only work in runs whose nodes are handed to bots in the chat. A checkpoint needs at least one node depending on it: if it is the last node to finish, the run simply ends and the main bot is never called, so compilation, approval and mid-run edits all refuse a checkpoint with nothing after it (drop the mark, or add a summary node after it)."]}),`
`,(0,t.jsxs)(n.h3,{id:"whats-checked-before-approval",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#whats-checked-before-approval",children:"#"}),"What's checked before approval"]}),`
`,(0,t.jsxs)(n.p,{children:["Every node's executing bot must be configured on this machine, already in this chat, with its daemon online, and able to set up in-chat collaboration with the main bot; in an ordinary group its reply mode can't be \"one session for the whole chat\"; and nodes can't declare directory outputs. Otherwise approval is refused with a per-node reason list. botmux ",(0,t.jsx)(n.strong,{children:"never adds bots to chats automatically"}),"."]}),`
`,(0,t.jsxs)(n.details,{children:[`
`,(0,t.jsx)(n.summary,{children:"Set a working directory: approve-dag --working-dir"}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:"botmux workflow approve-dag <runId> --working-dir <dir>"})," makes every node run in the same directory. Nodes run in each executing bot's own session, so ",(0,t.jsx)(n.strong,{children:"every"})," executing bot (including the main bot) is checked on its own:"]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"The initiator can operate that bot"}),": they could use ",(0,t.jsx)(n.code,{children:"/cd"})," in its topics right now (e.g. they are its admin) ",(0,t.jsx)(n.strong,{children:"and are still in the group"}),". Then the directory only has to exist, as with ",(0,t.jsx)(n.code,{children:"/cd"})," and ",(0,t.jsx)(n.code,{children:"/repo <path>"}),"."]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"The initiator can't operate that bot"})," (e.g. a colleague's bot, or they have left the group): the directory must be in its allowed range — its default working directory (or Oncall directory), or its repo directories (",(0,t.jsx)(n.code,{children:"workingDir"})," / ",(0,t.jsx)(n.code,{children:"workingDirs"}),") themselves or anything under them."]}),`
`,(0,t.jsx)(n.li,{children:"The executing bot decides \"can operate\" itself, from its own configuration, grants and group members, after the initiator's identity is converted into that bot's Feishu app."}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Can't be confirmed right now"})," (the identity conversion or member lookup fails or times out, a daemon is offline or too old, or the run's approval record or event log can't be read when the node starts): it decides like \"can't operate\" — directories inside the range still work; one outside is refused with \"couldn't confirm\" and the reason, so retrying later may help."]}),`
`]}),`
`,(0,t.jsx)(n.p,{children:"Other rules:"}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:["The directory must already exist; it isn't created. Before comparing, ",(0,t.jsx)(n.code,{children:"~"})," is expanded, a trailing ",(0,t.jsx)(n.code,{children:"/"})," removed and symlinks resolved, so a symlink inside the allowed range pointing outside doesn't count."]}),`
`,(0,t.jsx)(n.li,{children:'If not allowed, approval is refused with "node → bot: reason" for each one. Without the flag, each bot uses its own default directory.'}),`
`,(0,t.jsxs)(n.li,{children:["The directory is fixed at approval. Before an executing bot opens a node session it checks again against its configuration and grants ",(0,t.jsx)(n.strong,{children:"at that time"}),': if the directory is gone, or the initiator can no longer operate it and the directory is outside its range, the node becomes blocked (it never silently falls back to the default directory). Add the directory to its configuration and click "Retry", or reassign. For the main bot\'s own nodes, the directory and whether the initiator may use ',(0,t.jsx)(n.code,{children:"/cd"})," are checked before the node card is posted, and whether they are still in the group when the node starts: if they have left and the directory is outside the range, the cards are posted first and the node then becomes blocked."]}),`
`,(0,t.jsx)(n.li,{children:"New bots brought in by mid-run edits are checked the same way when they open a session."}),`
`,(0,t.jsxs)(n.li,{children:["The main bot's own main-topic nodes run in the main session itself, which was already started in its own directory when ",(0,t.jsx)(n.code,{children:"/workflow"})," was sent, so such nodes can only use that directory. Approval with any other directory is refused, suggesting a node topic, no directory, or the main session's directory; a mid-run edit that turns a node into one of these (moving it to the main topic, reassigning it to the main bot, adding one) and a blocked-card reassignment to the main bot are refused the same way. A main session that never pinned a directory counts as running in the main bot's default directory. If the main session's directory can't be read, approval isn't blocked; the node is checked when it starts. If the main session moves elsewhere with ",(0,t.jsx)(n.code,{children:"/cd"})," after approval, the node still becomes blocked at runtime; switch it to a node topic or reassign it from the blocked card."]}),`
`,(0,t.jsxs)(n.li,{children:["If the node topic already has a session of that bot running in another directory (someone @-mentioned it earlier, or ran ",(0,t.jsx)(n.code,{children:"/cd"}),"), the node is blocked too; close that session and retry."]}),`
`,(0,t.jsx)(n.li,{children:"If the executing bot's daemon is older than the main bot's and doesn't understand the directory, the node is blocked with \"version too old\"."}),`
`]}),`
`]}),`
`,(0,t.jsxs)(n.h3,{id:"hand-the-initiators-identity-to-node-bots-experimental-off-by-default",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hand-the-initiators-identity-to-node-bots-experimental-off-by-default",children:"#"}),"Hand the initiator's identity to node bots (experimental, off by default)"]}),`
`,(0,t.jsxs)(n.p,{children:["The other switch in the same section, ",(0,t.jsx)(n.strong,{children:'"Hand the initiator\'s identity to node bots"'}),", only applies to runs whose nodes are handed to bots in the chat."]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Off (default)"}),": the executing bot works as itself."]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Runs approved after turning it on"}),": at approval the initiator is recorded (for an ad-hoc run, whoever approved Gate-2; for a Saved Workflow, whoever sent ",(0,t.jsx)(n.code,{children:"/workflow run"}),', in their own message in the chat), along with the tools that person could use as themselves on the main bot (the main bot\'s "trigger-user auth" tools). On each handoff, an executing bot with "trigger-user auth" enabled calls those tools as the initiator, never with more scope than the initiator had on the main bot.']}),`
`]}),`
`,(0,t.jsxs)(n.details,{children:[`
`,(0,t.jsx)(n.summary,{children:"Where the delegation is valid, and exceptions"}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Valid only during this handoff"}),": the run isn't over, the handoff hasn't been cancelled / timed out / replaced by a retry or reassignment, and the node hasn't finished; only in this chat; only for bots in the run's approved set. It is revoked as soon as the node submits or the handoff stops, and checked again on every tool call. Removing the initiator from the chat doesn't interrupt the current turn; it takes effect from the next handoff."]}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.strong,{children:"Missing identity never blocks the flow"}),": approval and handoff proceed without the initiator's identity, and the approval result and handoff say why. Typical causes: approved in a scheduled task or another automatic turn, the main bot lacks contacts scope, the main bot doesn't have \"trigger-user auth\" on, the initiator left the chat or can't talk to the executing bot, or the executing bot isn't in the approved set."]}),`
`,(0,t.jsxs)(n.li,{children:["When the executing bot actually needs a tool that requires personal authorization, it is asked to authorize (via ",(0,t.jsx)(n.code,{children:"botmux auth request"})," as usual), or it can ",(0,t.jsx)(n.code,{children:"botmux report --status blocked"})," to say what's needed; ",(0,t.jsx)(n.strong,{children:"it never falls back to the bot's or owner's identity"}),"."]}),`
`,(0,t.jsxs)(n.li,{children:["If a bot in a node hands work on with ",(0,t.jsx)(n.code,{children:"botmux dispatch"})," or ",(0,t.jsx)(n.code,{children:"botmux send --mention"})," to a bot in the run's approved set in this chat, the identity follows (only narrower) and expires with this handoff; handing to other bots works as usual but without the identity."]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(n.h3,{id:"viewing-the-flow-in-the-feishu-sidebar",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#viewing-the-flow-in-the-feishu-sidebar",children:"#"}),"Viewing the flow in the Feishu sidebar"]}),`
`,(0,t.jsxs)(n.p,{children:["In this mode, node cards, handoff cards and the executing bot's reply and report cards have a ",(0,t.jsx)(n.strong,{children:'"工作流 ›"'}),' (Workflow) button at the right of the signature line; on the main topic\'s progress card, flow edit confirmation card and "add redo budget" card, the old "Web 详情" button is replaced by it too. Clicking it opens the run\'s live flow graph in the Feishu sidebar (refreshes every 2 seconds; click a node for details). Runs executed by temporary processes don\'t have this button.']}),`
`,(0,t.jsx)(n.p,{children:"What you see depends on who you are (the link itself carries no credentials):"}),`





















`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:"Who"}),(0,t.jsx)(n.th,{children:"Sees"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Dashboard admin"}),(0,t.jsx)(n.td,{children:"The full view, same as the Dashboard detail page, including terminal and log entries"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Current member of this chat"}),(0,t.jsx)(n.td,{children:"A compact view: node name, goal, assigned bot, status, duration, placement link, flow version history; no terminal, logs, output contents, parameter values or error details. Access is lost within a minute of leaving the chat"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"Anyone else"}),(0,t.jsx)(n.td,{children:"No access"})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:['Chat members are identified through "Feishu H5 login". When H5 login is configured (',(0,t.jsx)(n.code,{children:"BOTMUX_DASHBOARD_FEISHU_H5_*"}),'), members get a "workflow sidebar only" session and can\'t open other Dashboard pages. ',(0,t.jsx)(n.strong,{children:"Without H5 login only admins can view it"}),": the button opens the run's Dashboard detail page in the browser instead, using your existing Dashboard login."]}),`
`,(0,t.jsxs)(n.h2,{id:"concurrency-limits",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#concurrency-limits",children:"#"}),"Concurrency limits"]}),`
`,(0,t.jsx)(n.p,{children:"How many nodes of a run run at once is bounded by three limits; the tightest one wins:"}),`

























`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:"Layer"}),(0,t.jsx)(n.th,{children:"Meaning"}),(0,t.jsx)(n.th,{children:"Default"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"global"})}),(0,t.jsx)(n.td,{children:"Nodes running at once across the whole run"}),(0,t.jsx)(n.td,{children:"4"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"perBot"})}),(0,t.jsx)(n.td,{children:"Nodes running at once on the same bot (Feishu app)"}),(0,t.jsx)(n.td,{children:"1"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"perCli"})}),(0,t.jsx)(n.td,{children:"Nodes running at once on the same CLI (claude-code, codex…)"}),(0,t.jsx)(n.td,{children:"2"})]})]})]}),`
`,(0,t.jsx)(n.p,{children:"The defaults are conservative: every node starts a full CLI process, and nodes on one CLI usually share a subscription account, which hits rate limits easily. With the defaults, nodes on the same bot run one after another. Limits are per run; two runs at once each get their full limits."}),`
`,(0,t.jsxs)(n.p,{children:["If your CLI is billed per use and the machine has enough memory, raise them in ",(0,t.jsx)(n.code,{children:"~/.botmux/config.json"}),":"]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,t.jsxs)(n.code,{children:[(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,t.jsxs)(n.span,{className:"line",children:[(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "workflow"'}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,t.jsxs)(n.span,{className:"line",children:[(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "enabled"'}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,t.jsxs)(n.span,{className:"line",children:[(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "concurrency"'}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,t.jsxs)(n.span,{className:"line",children:[(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "global"'}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 16"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,t.jsxs)(n.span,{className:"line",children:[(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "perBot"'}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 4"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,t.jsxs)(n.span,{className:"line",children:[(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "perCli"'}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,t.jsxs)(n.span,{className:"line",children:[(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "perCliById"'}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:'"claude-code"'}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-constant)"},children:" 8"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,t.jsx)(n.span,{className:"line",children:(0,t.jsx)(n.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:"Every field is optional; missing ones keep the default. Values are integers 1–64; invalid values are ignored."}),`
`,(0,t.jsxs)(n.li,{children:[(0,t.jsx)(n.code,{children:"perCliById"})," sets a limit per CLI; CLIs not listed use ",(0,t.jsx)(n.code,{children:"perCli"}),"."]}),`
`,(0,t.jsx)(n.li,{children:"The config is re-read each time a run is driven, so changes apply to the next start or resume without restarting the daemon."}),`
`,(0,t.jsxs)(n.li,{children:["When nodes are handed to bots in the chat, only ",(0,t.jsx)(n.code,{children:"global"})," and ",(0,t.jsx)(n.code,{children:"perBot"})," apply; ",(0,t.jsx)(n.code,{children:"perCli"})," doesn't."]}),`
`,(0,t.jsxs)(n.li,{children:["⚠️ All nodes on one bot run in that bot's working directory. With ",(0,t.jsx)(n.code,{children:"perBot"})," above 1, several nodes read and write the same directory at once; if nodes change files, make sure they touch different files, or give them different bots."]}),`
`]}),`
`,(0,t.jsxs)(n.h2,{id:"limitations",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#limitations",children:"#"}),"Limitations"]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:["Nodes run in temporary processes currently support bots on these CLIs only: ",(0,t.jsx)(n.strong,{children:"claude-code, codex, seed, traex, relay, minimax"}),". A flow that uses a bot on another CLI fails at start."]}),`
`,(0,t.jsxs)(n.li,{children:["External action nodes are limited to ",(0,t.jsx)(n.code,{children:"feishu-send"}),", ",(0,t.jsx)(n.code,{children:"feishu-reply"})," and ",(0,t.jsx)(n.code,{children:"botmux-schedule"}),", and always require approval."]}),`
`,(0,t.jsxs)(n.li,{children:["For real runs use Feishu ",(0,t.jsx)(n.code,{children:"/workflow"})," or ",(0,t.jsx)(n.code,{children:"botmux workflow start"})," (with approval cards); ",(0,t.jsx)(n.code,{children:"botmux v3 run"})," is for development and debugging only, without approval cards."]}),`
`]}),`
`,(0,t.jsxs)(n.h2,{id:"advanced",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#advanced",children:"#"}),"Advanced"]}),`
`,(0,t.jsxs)(n.h3,{id:"the-underlying-state-machine",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#the-underlying-state-machine",children:"#"}),"The underlying state machine"]}),`
`,(0,t.jsxs)(n.p,{children:["Under the hood, an ad-hoc workflow is a state machine driven by ",(0,t.jsx)(n.code,{children:"botmux workflow"})," subcommands. The bot normally calls them; you can drive them by hand when troubleshooting:"]}),`

































`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:"Command"}),(0,t.jsx)(n.th,{children:"Transition"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:'botmux workflow new "<goal>"'})}),(0,t.jsxs)(n.td,{children:["Create a run, returns ",(0,t.jsx)(n.code,{children:"runId"})," / ",(0,t.jsx)(n.code,{children:"specPath"})," → ",(0,t.jsx)(n.code,{children:"grilling"})]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"botmux workflow spec-finalize <runId>"})}),(0,t.jsxs)(n.td,{children:["Validate the spec → ",(0,t.jsx)(n.code,{children:"spec_ready"})]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"botmux workflow approve-spec <runId>"})}),(0,t.jsxs)(n.td,{children:["Gate-1 passed → ",(0,t.jsx)(n.code,{children:"spec_approved"})]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"botmux workflow architect <runId>"})}),(0,t.jsxs)(n.td,{children:["Compile and validate the flow → ",(0,t.jsx)(n.code,{children:"dag_ready"})]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"botmux workflow approve-dag <runId>"})}),(0,t.jsxs)(n.td,{children:["Gate-2 passed → ",(0,t.jsx)(n.code,{children:"dag_approved"})]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"botmux workflow start <runId>"})}),(0,t.jsx)(n.td,{children:"Hand to the daemon to run"})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:["Run data lives in ",(0,t.jsx)(n.code,{children:"~/.botmux/v3-runs"}),"."]}),`
`,(0,t.jsxs)(n.h3,{id:"run-one-goal-headless-botmux-goal-run",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#run-one-goal-headless-botmux-goal-run",children:"#"}),"Run one goal headless: ",(0,t.jsx)(n.code,{children:"botmux goal run"})]}),`
`,(0,t.jsx)(n.p,{children:"Skips Feishu, clarification and planning, and has one bot finish one goal in the background. Handy for scripts or other agents:"}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsx)(n.code,{children:(0,t.jsxs)(n.span,{className:"line",children:[(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:" goal"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:" run"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Collect the stale links under docs/ into a list"'}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:" --run-id"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:" docs-links-1"}),(0,t.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:" --json"})]})})})}),`













































`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:"Option"}),(0,t.jsx)(n.th,{children:"Meaning"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"<goal>"})}),(0,t.jsxs)(n.td,{children:["The goal text; or use ",(0,t.jsx)(n.code,{children:"--goal-file <file>"})," or ",(0,t.jsx)(n.code,{children:"--stdin"})," instead. Pick exactly one"]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"--run-id <id>"})}),(0,t.jsx)(n.td,{children:"Run ID; generated if omitted. Set it yourself if you want to replay or resume"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"--bot <id|name>"})}),(0,t.jsxs)(n.td,{children:["Which bot (App ID or name); defaults to the first bot in ",(0,t.jsx)(n.code,{children:"bots.json"})]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"--working-dir <dir>"})}),(0,t.jsx)(n.td,{children:"Where to run; defaults to the bot's default working directory"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"--timeout <seconds>"})}),(0,t.jsx)(n.td,{children:"Overall time limit, at most 14370 seconds; hitting it counts as a cancel. Without it, the default node timeout (30 minutes) applies"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"--codex-home <absolute-dir>"})}),(0,t.jsxs)(n.td,{children:["A Codex home (",(0,t.jsx)(n.code,{children:"CODEX_HOME"}),") you prepared yourself; this run uses its credentials and config. Must be passed together with ",(0,t.jsx)(n.code,{children:"--model"})," and ",(0,t.jsx)(n.code,{children:"--reasoning-effort"})]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"--model <id>"})}),(0,t.jsx)(n.td,{children:"Codex model for this run, overriding the bot and the home's default"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"--reasoning-effort <level>"})}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:"low"}),", ",(0,t.jsx)(n.code,{children:"medium"}),", ",(0,t.jsx)(n.code,{children:"high"}),", ",(0,t.jsx)(n.code,{children:"xhigh"}),", ",(0,t.jsx)(n.code,{children:"max"})," or ",(0,t.jsx)(n.code,{children:"ultra"}),"; must be a level the model supports"]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"--json"})}),(0,t.jsxs)(n.td,{children:["On exit, print one line of JSON to stdout (",(0,t.jsx)(n.code,{children:"schemaVersion"})," is ",(0,t.jsx)(n.code,{children:"botmux.goal-run-result/v1"}),") with ",(0,t.jsx)(n.code,{children:"state"}),", ",(0,t.jsx)(n.code,{children:"summary"}),", ",(0,t.jsx)(n.code,{children:"artifacts"}),", ",(0,t.jsx)(n.code,{children:"error"}),", and ",(0,t.jsx)(n.code,{children:"runtime"})," (the model and effort the CLI actually reported, when it reports them)"]})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:['It is a single node with no approval card and no Feishu messages. It runs the same way as temporary-process nodes, so only the CLIs listed under "Limitations" above are supported. Data also lands in ',(0,t.jsx)(n.code,{children:"~/.botmux/v3-runs/<runId>"}),"."]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:"Choosing the Codex home, model and effort"}),": the three options go together and only work with a Codex bot that has no wrapper and no sandbox. The home must be a directory you own with mode 0700, given by its real path (no symlinks along the way); ",(0,t.jsx)(n.code,{children:"config.toml"})," must be a regular 0600 file; ",(0,t.jsx)(n.code,{children:"auth.json"})," may be a symlink to a shared credential file, but the target must be a regular 0600 file you own that contains a credential. If any of this does not hold, or the model does not support the level, the run is refused before it starts with ",(0,t.jsx)(n.code,{children:"RUN_AUTHORIZATION_FAILED"}),". When the run ends, botmux compares the model and effort Codex actually used with what you asked for: a difference gives ",(0,t.jsx)(n.code,{children:"GOAL_RUNTIME_MISMATCH"}),", and a run that never reported them gives ",(0,t.jsx)(n.code,{children:"GOAL_RUNTIME_UNVERIFIED"}),". Both count as failed (exit code 10)."]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:"Read the result from the exit code"}),":"]}),`








































`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:"Exit code"}),(0,t.jsx)(n.th,{children:(0,t.jsx)(n.code,{children:"state"})}),(0,t.jsx)(n.th,{children:"Meaning"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"0"}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"succeeded"})}),(0,t.jsx)(n.td,{children:"Done"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"10"}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"failed"})}),(0,t.jsx)(n.td,{children:"Failed"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"11"}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"blocked"})}),(0,t.jsx)(n.td,{children:"Blocked"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"12"}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"cancelled"})}),(0,t.jsx)(n.td,{children:"Cancelled: Ctrl-C, SIGTERM or timeout"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"13"}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"conflict"})}),(0,t.jsx)(n.td,{children:"Run ID conflict, or another process is driving this run"})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:"14"}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"error"})}),(0,t.jsx)(n.td,{children:"Bad arguments, Workflow off, no bots configured, etc."})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsxs)(n.strong,{children:["Running again with the same ",(0,t.jsx)(n.code,{children:"--run-id"})]})," requires exactly the same arguments as the first time (goal, ",(0,t.jsx)(n.code,{children:"--bot"}),", ",(0,t.jsx)(n.code,{children:"--working-dir"}),", ",(0,t.jsx)(n.code,{children:"--timeout"}),", ",(0,t.jsx)(n.code,{children:"--codex-home"}),", ",(0,t.jsx)(n.code,{children:"--model"}),", ",(0,t.jsx)(n.code,{children:"--reasoning-effort"}),"):"]}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:["Finished run: nothing reruns; you get the original result and exit code back, even if ",(0,t.jsx)(n.code,{children:"bots.json"})," has since changed or been removed."]}),`
`,(0,t.jsxs)(n.li,{children:["Unfinished run (the process crashed, the machine rebooted): it resumes where it stopped, keeping the bot, directory and settings fixed on the first run rather than re-picking from current config. It still needs that bot's credentials in ",(0,t.jsx)(n.code,{children:"bots.json"}),"."]}),`
`,(0,t.jsx)(n.li,{children:"Another process is driving the same run: you get a conflict (13) and nothing runs twice."}),`
`,(0,t.jsx)(n.li,{children:"Arguments differ from the first run: conflict (13). Use a new run ID for a new goal."}),`
`]}),`
`,(0,t.jsxs)(n.h3,{id:"legacy-v2-templates-retired",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#legacy-v2-templates-retired",children:"#"}),"Legacy v2 templates (retired)"]}),`
`,(0,t.jsxs)(n.p,{children:["v2 templates are retired: ",(0,t.jsx)(n.code,{children:"/template run"}),", ",(0,t.jsx)(n.code,{children:"botmux workflow resume / tail / validate"})," and similar commands fail right away. If you still have old ",(0,t.jsx)(n.code,{children:"~/.botmux/workflows/*.workflow.json"})," definitions or historical runs, use the offline tools:"]}),`

















`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:"Command"}),(0,t.jsx)(n.th,{children:"Description"})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"botmux template migrate-v3 [workflowId|path ...] [--all]"})}),(0,t.jsxs)(n.td,{children:["Preview only by default; add ",(0,t.jsx)(n.code,{children:"--commit"})," to save convertible v2 definitions as v3 Saved Workflows"]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:"botmux template archive-runs [--commit] [--verify <archiveId|path>]"})}),(0,t.jsx)(n.td,{children:"Scan, archive or verify finished v2 runs; never runs a v2 workflow and never deletes history directly"})]})]})]}),`
`,(0,t.jsxs)(n.h3,{id:"development-self-test-botmux-v3-run",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#development-self-test-botmux-v3-run",children:"#"}),"Development self-test: ",(0,t.jsx)(n.code,{children:"botmux v3 run"})]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:"botmux v3 run <dag.json> [--max-parallel <n>] [--max-per-bot <n>] [--max-per-cli <n>]"})," runs a ",(0,t.jsx)(n.strong,{children:"hand-written"})," v3 dag.json on the real local temporary-process pool; approvals are y/N prompts in the terminal, with ",(0,t.jsx)(n.strong,{children:"no Feishu cards"}),". The three flags override the concurrency config above for this run only; ",(0,t.jsx)(n.code,{children:"--max-per-cli"})," applies to every CLI and overrides ",(0,t.jsx)(n.code,{children:"perCliById"}),"."]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:n}={...i.R(),...e.components};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(r,{...e})}):r(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["en%2Fworkflow.md"]={toc:[{id:"turn-it-on-first",text:"Turn it on first",depth:2},{id:"quick-start-an-ad-hoc-workflow",text:"Quick start: an ad-hoc workflow",depth:2},{id:"cards-you-may-see-while-it-runs",text:"Cards you may see while it runs",depth:2},{id:"what-a-flow-can-contain",text:"What a flow can contain",depth:2},{id:"save-and-reuse-saved-workflow",text:"Save and reuse (Saved Workflow)",depth:2},{id:"intervening-from-the-command-line",text:"Intervening from the command line",depth:2},{id:"editing-the-flow-mid-run",text:"Editing the flow mid-run",depth:2},{id:"whose-edits-need-confirmation",text:"Whose edits need confirmation",depth:3},{id:"what-happens-to-a-node-you-edit",text:"What happens to a node you edit",depth:3},{id:"finished-nodes-can-only-be-redone",text:"Finished nodes can only be redone",depth:3},{id:"where-to-see-versions",text:"Where to see versions",depth:3},{id:"hand-nodes-to-bots-in-the-chat-experimental-off-by-default",text:"Hand nodes to bots in the chat (experimental, off by default)",depth:2},{id:"who-runs-which-node",text:"Who runs which node",depth:3},{id:"two-placements-node-topic--main-topic",text:"Two placements: node topic / main topic",depth:3},{id:"how-the-executing-bot-delivers",text:"How the executing bot delivers",depth:3},{id:"timeouts-blocks-and-reassignment",text:"Timeouts, blocks and reassignment",depth:3},{id:"when-the-main-bot-is-woken",text:"When the main bot is woken",depth:3},{id:"whats-checked-before-approval",text:"What's checked before approval",depth:3},{id:"hand-the-initiators-identity-to-node-bots-experimental-off-by-default",text:"Hand the initiator's identity to node bots (experimental, off by default)",depth:3},{id:"viewing-the-flow-in-the-feishu-sidebar",text:"Viewing the flow in the Feishu sidebar",depth:3},{id:"concurrency-limits",text:"Concurrency limits",depth:2},{id:"limitations",text:"Limitations",depth:2},{id:"advanced",text:"Advanced",depth:2},{id:"the-underlying-state-machine",text:"The underlying state machine",depth:3},{id:"run-one-goal-headless-botmux-goal-run",text:"Run one goal headless: `botmux goal run`",depth:3},{id:"legacy-v2-templates-retired",text:"Legacy v2 templates (retired)",depth:3},{id:"development-self-test-botmux-v3-run",text:"Development self-test: `botmux v3 run`",depth:3}],title:"Workflow (experimental)",headingTitle:"Workflow (experimental)",frontmatter:{}},s.d(n,{},{default:o})}}]);