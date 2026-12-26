"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["sz"],{sd(e,s,n){n.N(s);var r=n.r("A"),i=n.r("R");function t(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"scheduled-tasks",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#scheduled-tasks",children:"#"}),"Scheduled Tasks"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.video,{src:"../img/video-v5-automation-en.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,r.jsx)(s.p,{children:"Let a bot do work on a schedule: a daily morning report, a service check every 30 minutes, cleaning up a branch once a PR merges. When a task is due, the bot hands your prompt to its AI CLI and posts the result back to Feishu/Lark."}),`
`,(0,r.jsxs)(s.h2,{id:"quick-start",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#quick-start",children:"#"}),"Quick start"]}),`
`,(0,r.jsx)(s.p,{children:"The fastest way is to send this in a group or topic:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsx)(s.code,{children:(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"/schedule 每日17:50 帮我看看AI圈有什么新闻"})})})})}),`
`,(0,r.jsxs)(s.p,{children:["(",(0,r.jsx)(s.code,{children:"每日17:50"}),' means "every day at 17:50"; the rest is the prompt.) The bot replies with the task ID, next run time and execution position. Use ',(0,r.jsx)(s.code,{children:"/schedule list"})," to view tasks and ",(0,r.jsx)(s.code,{children:"/schedule remove <id>"})," to delete one."]}),`
`,(0,r.jsxs)(s.p,{children:['You can also just tell the agent "add a scheduled task to check deployment every day at 18:00". It uses the built-in ',(0,r.jsx)(s.code,{children:"botmux-schedule"})," skill to create it."]}),`
`,(0,r.jsxs)(s.h2,{id:"four-ways-to-create-a-task",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#four-ways-to-create-a-task",children:"#"}),"Four ways to create a task"]}),`






























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Way"}),(0,r.jsx)(s.th,{children:"Good for"}),(0,r.jsx)(s.th,{children:"Example"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Ask the agent"}),(0,r.jsx)(s.td,{children:"Not remembering syntax"}),(0,r.jsx)(s.td,{children:'"Summarize alerts every workday at 9"'})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Slash command ",(0,r.jsx)(s.code,{children:"/schedule"})]}),(0,r.jsx)(s.td,{children:"Quick task from a chat"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"/schedule 工作日每天9:00 检查服务状态"})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["CLI ",(0,r.jsx)(s.code,{children:"botmux schedule add"})]}),(0,r.jsx)(s.td,{children:"More options (topics, model, until-done…)"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:'botmux schedule add "every 2h" "check the build"'})})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Dashboard ",(0,r.jsx)(s.strong,{children:"Scheduled Tasks"})," page"]}),(0,r.jsx)(s.td,{children:"Visual editing, run logs, preconditions, calendars"}),(0,r.jsxs)(s.td,{children:["Click ",(0,r.jsx)(s.strong,{children:"New Task"})]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["When you run ",(0,r.jsx)(s.code,{children:"botmux schedule add"})," inside a bot session, the chat is inferred. Outside a session, add ",(0,r.jsx)(s.code,{children:"--chat-id <chat ID>"}),"."]}),`
`,(0,r.jsx)(s.img,{src:"/img/schedule-dashboard-list.png",alt:"Dashboard scheduled task list: each task shows its type, target chat, execution position and next run, with Run Now, Enable, Edit and Delete buttons"}),`
`,(0,r.jsxs)(s.h2,{id:"writing-the-schedule",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#writing-the-schedule",children:"#"}),"Writing the schedule"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsxs)(s.strong,{children:["The ",(0,r.jsx)(s.code,{children:"/schedule"})," slash command only understands Chinese phrases"]})," (schedule first, then the prompt):"]}),`





































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Phrase"}),(0,r.jsx)(s.th,{children:"Meaning"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"每日17:50"})," / ",(0,r.jsx)(s.code,{children:"每天9点"})," / ",(0,r.jsx)(s.code,{children:"每天9点30分"})]}),(0,r.jsx)(s.td,{children:"Every day at a time"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"工作日每天9:00"})," / ",(0,r.jsx)(s.code,{children:"每个工作日9:00"})]}),(0,r.jsxs)(s.td,{children:["Monday to Friday (ignores public holidays; use a ",(0,r.jsx)(s.a,{href:"#work-calendars",children:"work calendar"})," for those)"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"每周一10:00"})}),(0,r.jsx)(s.td,{children:"Every week on a day (一 = Monday … 日 = Sunday)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"每月1号9:00"})}),(0,r.jsx)(s.td,{children:"Every month on a day"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"每小时"})," / ",(0,r.jsx)(s.code,{children:"每2小时"})]}),(0,r.jsx)(s.td,{children:"Every hour / every N hours, on the hour"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"每30分钟"})}),(0,r.jsx)(s.td,{children:"Every N minutes, clock-aligned"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"30分钟后"})," / ",(0,r.jsx)(s.code,{children:"2小时后"})," / ",(0,r.jsx)(s.code,{children:"明天9:00"})]}),(0,r.jsx)(s.td,{children:"Once: in 30 minutes / in 2 hours / tomorrow at 9:00"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"The CLI and Dashboard accept more formats:"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "每日9:00"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "good morning"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"          # all Chinese phrases above work"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "every 2h"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "check the services"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"    # fixed interval"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "30m"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "remind me to drink water"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # once, 30 minutes from now"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "0 9 * * *"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "good morning"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"         # 5-field cron"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2026-12-01T10:00"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "release reminder"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"  # once at a time"})]})]})})}),`
`,(0,r.jsxs)(s.h3,{id:"time-zone",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#time-zone",children:"#"}),"Time zone"]}),`
`,(0,r.jsx)(s.p,{children:'Cron and phrases like "every day at 9" fire, "tomorrow 9:00" is parsed, and times on cards and in the Dashboard are shown, all in one time zone. By default it follows the host.'}),`
`,(0,r.jsxs)(s.p,{children:["If the server and you are in different time zones (say the host is overseas and you're in Beijing), pick ",(0,r.jsx)(s.code,{children:"Asia/Shanghai"}),' under Dashboard "General → Scheduled tasks → Timezone" (stored as ',(0,r.jsx)(s.code,{children:"scheduleTimeZone"})," in ",(0,r.jsx)(s.code,{children:"config.json"}),"), or set the environment variable ",(0,r.jsx)(s.code,{children:"BOTMUX_SCHEDULE_TIMEZONE"}),". The environment variable wins. See ",(0,r.jsx)(s.a,{href:"/en/global-settings.html#scheduled-task-timezone",children:"Global Settings: Scheduled task timezone"}),"."]}),`
`,(0,r.jsxs)(s.p,{children:["The exception is an explicit date-time: ",(0,r.jsx)(s.code,{children:"2026-12-01T10:00"})," without an offset is read in the host time zone, not this setting. To pin a zone, include the offset, e.g. ",(0,r.jsx)(s.code,{children:"2026-12-01T10:00+08:00"}),"."]}),`
`,(0,r.jsxs)(s.h2,{id:"send-to-group-chats-or-people",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#send-to-group-chats-or-people",children:"#"}),"Send to group chats or people"]}),`
`,(0,r.jsx)(s.p,{children:"In the Dashboard, choose the destination before binding a group chat. Group chats keep their existing placement options. For people, enter up to 20 comma-separated Lark emails or user IDs for the selected bot; no group binding is required. Each occurrence runs once and sends the same result privately to every recipient. Group chats and people are mutually exclusive."}),`
`,(0,r.jsx)(s.p,{children:"Personal delivery supports a direct message (default), a new private topic per run, or one dedicated task topic per recipient. Topic replies stay in that topic. Execution uses the task’s own context and identity, without reading recipients’ ordinary private conversations. Confirmed deliveries are skipped on retries."}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "every 2h"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Check services"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --result-users"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" user@example.com"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --result-position"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" task"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --topic-title"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Service checks"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --result-users"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" user@example.com"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --result-position"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" new-topic"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --result-topic-title"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Daily report"'})]})]})})}),`
`,(0,r.jsxs)(s.h2,{id:"where-results-go-execution-position",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#where-results-go-execution-position",children:"#"}),"Where results go: execution position"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"By default a task runs at the chat's top level"}),", even if you created it inside a topic. It does not automatically return to that topic. To change that, pick one of these:"]}),`






























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Execution position"}),(0,r.jsx)(s.th,{children:"Effect"}),(0,r.jsx)(s.th,{children:"How to set"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Chat top level (default)"}),(0,r.jsx)(s.td,{children:"Follows the bot / chat session mode; top-level tasks in one chat share the chat-level session"}),(0,r.jsxs)(s.td,{children:["Default; CLI ",(0,r.jsx)(s.code,{children:"--top-level"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"A specific topic"}),(0,r.jsx)(s.td,{children:"Every run goes to one existing topic and continues its context"}),(0,r.jsxs)(s.td,{children:["CLI ",(0,r.jsx)(s.code,{children:"--topic"})," (uses the current topic inside a topic session, or ",(0,r.jsx)(s.code,{children:"--root-msg-id <om_...>"}),")"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"New topic each run"}),(0,r.jsx)(s.td,{children:"Each run opens a fresh topic with its own session; good for daily reports"}),(0,r.jsxs)(s.td,{children:["Prefix the prompt with ",(0,r.jsx)(s.code,{children:"新话题"}),"; CLI ",(0,r.jsx)(s.code,{children:"--new-topic"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Dedicated task topic"}),(0,r.jsx)(s.td,{children:"The task owns one topic and keeps continuing in it; tasks don't mix"}),(0,r.jsxs)(s.td,{children:["Prefix the prompt with ",(0,r.jsx)(s.code,{children:"独立话题"})," or ",(0,r.jsx)(s.code,{children:"专属话题"})]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["The Dashboard ",(0,r.jsx)(s.strong,{children:"Execution position"})," dropdown changes it directly. An admin can also send ",(0,r.jsx)(s.code,{children:"/dashboard schedules"})," to get a DM card; the task detail view there can pause, resume or switch the execution position."]}),`
`,(0,r.jsxs)(s.h3,{id:"new-topic-each-run",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#new-topic-each-run",children:"#"}),"New topic each run"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:'# Slash command: prefix the prompt with 新话题 ("new topic")'})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"/schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 每日17:30"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 新话题"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 生成今天的群讨论日报"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# CLI"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "每日17:30"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "write the daily report"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --new-topic"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:['The first message of the new topic is the "task started" notice by default. Set your own title with ',(0,r.jsx)(s.code,{children:"--topic-title"})," (up to 200 characters). Non-silent tasks can use placeholders:"]}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Placeholder"}),(0,r.jsx)(s.th,{children:"Becomes"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"{{date}}"})}),(0,r.jsxs)(s.td,{children:["The run's date in the schedule time zone, e.g. ",(0,r.jsx)(s.code,{children:"2026-11-05"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"{{date:-1d}}"})," / ",(0,r.jsx)(s.code,{children:"{{date:+2d}}"})]}),(0,r.jsx)(s.td,{children:"A date some days before / after"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"{{owner}}"})}),(0,r.jsx)(s.td,{children:"An @mention of the task creator (only for tasks with a recorded creator)"})]})]})]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "每日9:00"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "summarize yesterday\'s alerts"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --new-topic"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --topic-title"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{date:-1d}} alert report {{owner}}"'})]})})})}),`
`,(0,r.jsx)(s.p,{children:"Silent tasks only support fixed titles; templates are rejected on save."}),`
`,(0,r.jsxs)(s.h3,{id:"dedicated-task-topic",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dedicated-task-topic",children:"#"}),"Dedicated task topic"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Every run of the same task lands in ",(0,r.jsx)(s.strong,{children:"the same topic"}),", so context carries over."]}),`
`,(0,r.jsx)(s.li,{children:"Different tasks in the same chat each get their own topic, so a health check and a daily report never share a session."}),`
`,(0,r.jsxs)(s.li,{children:["The topic is ",(0,r.jsx)(s.strong,{children:"created on the first run"}),': a non-silent task posts a "task started" message to start the topic; a silent task waits until the bot first speaks with ',(0,r.jsx)(s.code,{children:"botmux send"}),"."]}),`
`,(0,r.jsx)(s.li,{children:"Only single-chat tasks are supported."}),`
`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"/schedule 每日18:00 独立话题 汇总今天的服务巡检结果"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"/schedule 每个工作日9:00 静默 专属话题 生成晨报，有异常才说话"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["Keywords such as ",(0,r.jsx)(s.code,{children:"静默"})," (silent) and ",(0,r.jsx)(s.code,{children:"独立话题"})," can be combined in any order."]}),`
`,(0,r.jsxs)(s.h3,{id:"follow-the-active-topic",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#follow-the-active-topic",children:"#"}),"Follow the active topic"]}),`
`,(0,r.jsxs)(s.p,{children:["A fixed-topic task has a weakness: when the topic closes and people move elsewhere, reminders land where nobody looks. With ",(0,r.jsx)(s.code,{children:"--follow-active"}),", the task picks a target again on every run:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Created inside a topic session: the starting point is the current topic"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "every 30m"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "check service status, alert only on failure"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --follow-active"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Or give the starting point explicitly"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "每日9:00"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "stand-up reminder"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --follow-active"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --root-msg-id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" om_xxx"})]})]})})}),`
`,(0,r.jsx)(s.p,{children:"Each run checks, in order:"}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"The last topic is still open and a human has spoken in it → post there again."}),`
`,(0,r.jsxs)(s.li,{children:["Otherwise → post to the topic in this chat where ",(0,r.jsx)(s.strong,{children:"a human spoke most recently"}),", and remember it (bot replies don't count). The task then runs in that existing session, so its own ",(0,r.jsx)(s.code,{children:"--workdir"})," doesn't apply."]}),`
`,(0,r.jsx)(s.li,{children:"No open topic with human messages, but the last topic is still open → stay put."}),`
`,(0,r.jsx)(s.li,{children:"Nothing is open → open a new top-level topic and remember it."}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["If session records can't be read (for example the database is temporarily unavailable), the target doesn't move. ",(0,r.jsx)(s.code,{children:"--follow-active"})," can't be combined with ",(0,r.jsx)(s.code,{children:"--top-level"})," / ",(0,r.jsx)(s.code,{children:"--new-topic"}),". In ",(0,r.jsx)(s.code,{children:"schedule list"})," these tasks are marked ",(0,r.jsx)(s.code,{children:"↷跟随活跃话题"}),"."]}),`
`,(0,r.jsxs)(s.h2,{id:"silent-mode",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#silent-mode",children:"#"}),"Silent mode"]}),`
`,(0,r.jsx)(s.p,{children:"For checks that should stay quiet unless something is wrong:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsx)(s.code,{children:(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"/schedule 每30分钟 静默 检查服务，挂了才报警"})})})})}),`
`,(0,r.jsxs)(s.p,{children:["On the CLI use ",(0,r.jsx)(s.code,{children:"--silent"}),'. A silent task posts no "task started" notice; the model decides whether to send anything with ',(0,r.jsx)(s.code,{children:"botmux send"}),". With a new topic, the topic is only created when there's something to say."]}),`
`,(0,r.jsxs)(s.h2,{id:"managing-tasks",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#managing-tasks",children:"#"}),"Managing tasks"]}),`
`,(0,r.jsx)(s.p,{children:"In a chat:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"/schedule list               # list tasks (also 列表)"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"/schedule remove <id>        # delete (also 删除)"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"/schedule disable <id>       # pause (also 禁用)"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"/schedule enable <id>        # resume (also 启用)"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"/schedule run <id>           # run once now (also 执行)"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"CLI:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" list"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" pause"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" resume"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" run"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" remove"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["In a chat, ",(0,r.jsx)(s.code,{children:"/schedule list"})," shows each task's run-as identity (",(0,r.jsx)(s.code,{children:"runAs"}),"). A task with no usable identity is flagged, because tools that need a user identity will fail closed. See ",(0,r.jsx)(s.a,{href:"#run-as-identity-and-permissions",children:"Run-as identity"}),"."]}),`
`,(0,r.jsxs)(s.h3,{id:"edit-the-frequency-prompt-or-calendar-in-place",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#edit-the-frequency-prompt-or-calendar-in-place",children:"#"}),"Edit the frequency, prompt or calendar in place"]}),`
`,(0,r.jsxs)(s.p,{children:["No need to delete and recreate — use ",(0,r.jsx)(s.code,{children:"update"}),":"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "every 4h"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"         # change the frequency; same syntax as schedule add"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --prompt-file"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" report-prompt.md"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Short prompts can be passed inline (--prompt or --prompt-file, not both)"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --prompt"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "new full prompt"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Turn silent mode on or off without recreating the task"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --silent"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --no-silent"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Fields can be combined"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "0 9 * * 1-5"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --prompt-file"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" report-prompt.md"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"--schedule"})," accepts everything ",(0,r.jsx)(s.code,{children:"schedule add"})," does (",(0,r.jsx)(s.code,{children:"每日17:50"}),", ",(0,r.jsx)(s.code,{children:"every 2h"}),", 5-field cron, …); an expression it can't read is rejected with examples and the task is left alone. After a frequency change the next run is recomputed from now under the new rule — nothing is re-run or fired immediately — and the command prints the new rule and the next run time. A paused task stays paused. The frequency can't be changed while a run is in progress (you'll be asked to wait for it to finish), and a one-shot time can't be in the past."]}),`
`,(0,r.jsxs)(s.p,{children:["The task ID, execution position, Bash precondition, work calendar, creator identity, enabled state and run history are kept; silent mode can be switched with ",(0,r.jsx)(s.code,{children:"--silent"})," / ",(0,r.jsx)(s.code,{children:"--no-silent"}),". A run already in progress keeps the old configuration; the next run uses the new one. Permissions match the Dashboard edit: whoever can change the prompt can change the frequency, and delegated tasks still need a new authorization. See ",(0,r.jsx)(s.code,{children:"botmux schedule update --help"})," for every field."]}),`
`,(0,r.jsxs)(s.h3,{id:"message-trigger",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#message-trigger",children:"#"}),"Triggered by another bot's group message"]}),`
`,(0,r.jsxs)(s.p,{children:["Some bots (a mail relay, a CI notifier…) @-mention this bot in a group to ask for work. An ordinary turn opened by such a message runs as ",(0,r.jsx)(s.strong,{children:"that bot"}),", so tools that only trust a person or a scheduled task's creator (for example a per-user data tool) refuse it. Instead, a person creates a scheduled task once and attaches a message trigger:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Run once whenever a listed bot @-mentions this bot in the task's group, at most 10 times an hour"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --on-message-from"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ou_xxx,cli_xxx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --max-per-hour"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 10"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:'# Only messages mentioning "report", never ones marked "test", at most 30 per 24 hours'})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --on-message-from"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cli_xxx"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --trigger-include"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" report"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --trigger-exclude"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" test"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --max-per-day"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 30"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Only want message-driven runs? Pause the timed schedule"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" pause"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Turn the message trigger off"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --no-message-trigger"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"schedule add"})," accepts ",(0,r.jsx)(s.code,{children:"--on-message-from"})," and the options below, and attaches the trigger right after creating the task. Setting ",(0,r.jsx)(s.code,{children:"--on-message-from"})," again replaces the whole trigger: options you leave out (limits, keywords, trigger group) go back to their defaults."]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Open-ended recurring tasks only"}),": one-shot tasks, tasks with a fixed number of runs and until-done (",(0,r.jsx)(s.code,{children:"--until-done"}),") tasks can't get a message trigger — every run counts against their plan, so an extra message run would use up a timed one. For a message-only task, use a recurring schedule (e.g. ",(0,r.jsx)(s.code,{children:"每天9点"}),") and pause it. A task with a trigger can't be switched to a one-shot time either; remove the trigger with ",(0,r.jsx)(s.code,{children:"--no-message-trigger"})," first."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Runs as the creator"}),": a matching message runs the task once, like Dashboard \"Run now\", with the task's run-as identity (the creator). It never falls back to the sending bot. A task without a creator identity can't get a trigger, and if the identity is lost later, the message gets a short notice instead of a run."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Only listed bots match"}),": the sender must be a bot, in the task's group, @-mentioning this bot, with a platform-stamped id (",(0,r.jsx)(s.code,{children:"ou_"})," / ",(0,r.jsx)(s.code,{children:"on_"})," / ",(0,r.jsx)(s.code,{children:"cli_"}),") on the list. Human messages, unlisted bots and other groups are handled exactly as before."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Content filter (optional)"}),": ",(0,r.jsx)(s.code,{children:"--trigger-include kw,..."})," requires the text to contain at least one keyword; ",(0,r.jsx)(s.code,{children:"--trigger-exclude kw,..."})," refuses a message containing any of them (case-insensitive, comma separated, spaces allowed inside a keyword). A message that fails the filter doesn't fire the task and is handled as an ordinary bot message — for example, ",(0,r.jsx)(s.code,{children:"--trigger-exclude test"})," lets the other bot's test messages through untouched. The trigger group defaults to the task's group; for a task bound to several groups, pick one with ",(0,r.jsx)(s.code,{children:"--trigger-chat-id oc_xxx"}),"."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Message content is data"}),": the run's prompt gets the triggering message id, its text (up to 4000 characters) and its attachment list appended, JSON-encoded inside a separate untrusted-data block, with an explicit note that this is data to process and that the task prompt says what to do. The run downloads attachments or reads the full original with ",(0,r.jsx)(s.code,{children:"botmux quoted <om_...>"}),'. Run logs show these runs as "Group message trigger" with the message id.']}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Pause vs. off"}),": pausing stops timed runs only; messages still trigger (handy for message-only tasks). ",(0,r.jsx)(s.code,{children:"--no-message-trigger"}),' stops message runs; removing the task stops everything. A message run doesn\'t move the next timed run and ignores the work calendar, like "Run now".']}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Rate limit and queueing"}),": 6 runs per task per hour by default (",(0,r.jsx)(s.code,{children:"--max-per-hour"}),", up to 60); ",(0,r.jsx)(s.code,{children:"--max-per-day N"})," adds a cap over a rolling 24 hours (up to 500, off by default). Past either limit the group gets a notice and the message doesn't run. While a run is in progress (until the model has actually finished that turn, not merely until the prompt was handed to the session; one turn counts for at most 30 minutes), one new message waits in a single queue slot and runs about 30 seconds after the current run ends; the first due timed run may still start while the message waits, but once a later run has overtaken it, further timed runs wait until that message fires; a further message while the slot is taken gets a \"one is already queued\" notice — nothing is dropped silently. Before the queued message runs, it is checked again against the task's latest state (creator identity, trigger settings, group, task state); if it no longer qualifies it is discarded and logged. Changing the trigger also discards a queued message. A message redelivered within 24 hours counts once."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Permissions"}),": the same as editing the prompt — a bot administrator, or the task's own creator when members may create tasks. Delegated tasks aren't supported yet."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"logs-and-multi-chat",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#logs-and-multi-chat",children:"#"}),"Run logs and multiple groups (Dashboard)"]}),`
`,(0,r.jsxs)(s.p,{children:["Like the ",(0,r.jsx)(s.a,{href:"#bash-precondition",children:"Bash precondition"}),", these two are only available on the Dashboard's ",(0,r.jsx)(s.strong,{children:"Scheduled Tasks"})," page."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Run logs"}),": every row in the task list has a ",(0,r.jsx)(s.strong,{children:"Run logs"})," button. It shows recent runs: whether each one was submitted to the model, skipped because the precondition failed, or failed to schedule, plus the trigger (scheduler / Dashboard run now), start and end times and the precondition result. The log only covers the precondition check and the submission to the model; it does not include model output, terminal output or message delivery. Only runs recorded after the upgrade are shown, and viewing the log never triggers or changes the task."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"One task, several groups"}),": when creating or editing a task, ",(0,r.jsx)(s.strong,{children:"Bound groups"})," accepts several groups, up to 5."]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Each group calls the model independently, and a failure in one group doesn't stop the others; model usage grows with the number of groups."}),`
`,(0,r.jsx)(s.li,{children:"The Bash precondition runs once per schedule, and its result applies to every group."}),`
`,(0,r.jsxs)(s.li,{children:["With the execution position set to ",(0,r.jsx)(s.strong,{children:"Dedicated topic for this task"})," or to a specific existing topic, only one group can be bound."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"send-results-to-specific-chats-via-cli",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#send-results-to-specific-chats-via-cli",children:"#"}),"Send results to specific chats via CLI"]}),`
`,(0,r.jsxs)(s.p,{children:["The CLI also supports ",(0,r.jsx)(s.code,{children:"--result-chats"})," to deliver results to one or more chats instead of the execution conversation's default reply. The task still runs in the chat bound with ",(0,r.jsx)(s.code,{children:"--chat-id"})," (same context and working directory), but the result goes only to the chats listed in ",(0,r.jsx)(s.code,{children:"--result-chats"}),". ",(0,r.jsx)(s.code,{children:"--result-chats"})," and ",(0,r.jsx)(s.code,{children:"--result-users"})," are mutually exclusive. The Dashboard's ",(0,r.jsx)(s.strong,{children:"Send to"})," choice is also a strict group/people radio with no mixed targets."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Run in oc_execution; deliver the result only to oc_team and oc_reports"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "0 9 * * *"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Generate a daily report"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --chat-id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" oc_execution"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --result-chats"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" oc_team,oc_reports"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# update replaces the whole result selection; clear it to restore default delivery"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"task-i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --result-chats"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" oc_team"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"task-i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --no-result-delivery"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["Chat IDs start with ",(0,r.jsx)(s.code,{children:"oc_"}),". Users may be emails, ",(0,r.jsx)(s.code,{children:"ou_"})," IDs from the task's bot app, or resolvable ",(0,r.jsx)(s.code,{children:"on_"})," IDs. Each run resolves and freezes its destinations; a user that cannot be resolved fails the run instead of being forwarded to an unselected chat. Both flags replace the entire result selection on update, so pass every target you want to keep."]}),`
`,(0,r.jsxs)(s.p,{children:["Each run freezes its recipients and placement, so edits affect subsequent runs. Retries skip destinations with durable success receipts. Silent tasks still send only when the model calls ",(0,r.jsx)(s.code,{children:"botmux send"}),". Legacy tasks that stored both users and chats remain readable, but they must be re-saved with one destination type in the Dashboard before they run."]}),`
`,(0,r.jsxs)(s.h2,{id:"per-task-model",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#per-task-model",children:"#"}),"Per-task model"]}),`
`,(0,r.jsxs)(s.p,{children:["A high-frequency sentinel is fine on a cheap model; a daily deep review deserves the strongest one. ",(0,r.jsx)(s.code,{children:"--model"})," / ",(0,r.jsx)(s.code,{children:"--reasoning-effort"})," apply to this task only and leave the bot config alone:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# High-frequency sentinel: cheap model, low effort"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "every 30m"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "check service status, alert only on failure"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --silent"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --model"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" gpt-5.2"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --reasoning-effort"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" low"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Once-a-day deep task"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "每日9:00"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "review every PR merged to master yesterday"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --new-topic"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --model"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" gpt-5.6-sol"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --reasoning-effort"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" ultra"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["The Dashboard form has ",(0,r.jsx)(s.strong,{children:"Model"})," and ",(0,r.jsx)(s.strong,{children:"Reasoning effort"})," fields too; leave them empty to follow the bot config."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Note: only the run that starts a new session can switch models."})," The model is a launch argument of the CLI process and can't change once it's running:"]}),`

















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Execution position"}),(0,r.jsx)(s.th,{children:"Effect"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"New topic each run"}),(0,r.jsxs)(s.td,{children:["Every run starts a new session, so the model applies ",(0,r.jsx)(s.strong,{children:"every time"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Dedicated task topic / specific topic / chat top level"}),(0,r.jsx)(s.td,{children:"Only the run that creates the session applies it; later runs keep the session's original model"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["Reasoning effort can be ",(0,r.jsx)(s.code,{children:"low"})," / ",(0,r.jsx)(s.code,{children:"medium"})," / ",(0,r.jsx)(s.code,{children:"high"})," / ",(0,r.jsx)(s.code,{children:"xhigh"})," / ",(0,r.jsx)(s.code,{children:"max"})," / ",(0,r.jsx)(s.code,{children:"ultra"}),"; which levels work depends on the model. Per-task models are supported on Codex, Codex App, Claude Code, Grok, TRAE (TraeX), Kimi, ZCode and Remote Runner. If at run time the bot has switched to a CLI without support, or the model no longer supports the level, that setting is dropped with a warning and the task runs anyway; it is never skipped for this reason."]}),`
`,(0,r.jsxs)(s.h2,{id:"until-done-stateful-follow-up-tasks",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#until-done-stateful-follow-up-tasks",children:"#"}),"Until done: stateful follow-up tasks"]}),`
`,(0,r.jsxs)(s.p,{children:['For jobs like "switch back to main once the PR merges" or "delete the backup after Oct 30", use ',(0,r.jsx)(s.code,{children:"--until-done"}),". The task keeps running on schedule until the session running it confirms the work is done and marks it complete."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Check daily at 10:07, until Nov 20 at the latest"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "7 10 * * *"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "After PR #123 merges, switch the cluster back to upstream and clean up the temporary worktree"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --until-done"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --deadline"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 2026-11-20"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --silent"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Do it after a date; if not done, retry every 6 hours (one-shot default is 1 day)"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2026-10-30T10:00"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Delete the pre-upgrade backup directory"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --until-done"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --retry-every"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 6h"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# From the running session, once the work is done (mark first, then send the final reply)"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" done"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" self"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --note"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Back on upstream; worktree cleaned up"'})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"--deadline"})," accepts a date, ",(0,r.jsx)(s.code,{children:"7d"}),", ",(0,r.jsx)(s.code,{children:"明天18:00"})," (tomorrow 18:00) and similar."]}),`



































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Situation"}),(0,r.jsx)(s.th,{children:"Normal task"}),(0,r.jsxs)(s.th,{children:[(0,r.jsx)(s.code,{children:"--until-done"})," task"]})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Run succeeds"}),(0,r.jsx)(s.td,{children:"One-shot task is disabled"}),(0,r.jsxs)(s.td,{children:["Stays on; one-shot task runs again after ",(0,r.jsx)(s.code,{children:"--retry-every"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Run fails / interrupted by a daemon restart"}),(0,r.jsx)(s.td,{children:"One-shot task is disabled"}),(0,r.jsx)(s.td,{children:"Stays on; one-shot task retries within 1 hour, recurring task waits for the next run"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Missed run (daemon down, etc.)"}),(0,r.jsx)(s.td,{children:"Skips to the next one"}),(0,r.jsx)(s.td,{children:"Catches up once right away, then resumes its rhythm"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"--deadline"})," reached"]}),(0,r.jsx)(s.td,{children:"—"}),(0,r.jsx)(s.td,{children:'One final closing run, then closes as "expired"; a failed closing run retries every 60 minutes, up to 3 times'})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botmux schedule done"})}),(0,r.jsx)(s.td,{children:"N/A"}),(0,r.jsx)(s.td,{children:'Closes as "completed" with the result note'})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["Each run gets a footer appended to the prompt with the run number, deadline and how to mark completion, so your prompt only needs to say what to wait for and what to do. Completed or expired tasks can't be resumed; create a new one. Tasks created through cross-bot delegation don't support ",(0,r.jsx)(s.code,{children:"--until-done"})," yet."]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Run ledger"}),": every task records runs, skips, failures and misses. ",(0,r.jsx)(s.code,{children:"botmux schedule list"})," shows two extra lines per task:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"   状态: 直到完成 · 进行中 · 已执行 3 次 · 截止 2026/11/20 00:00:00"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"   账本: 执行 3 · 跳过 0 · 失败 1 · 错过 1（最近 2026/10/26 10:07:00）"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"(Status: until-done · in progress · ran 3 times · deadline …; Ledger: ran 3 · skipped 0 · failed 1 · missed 1.)"}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Failure notifications"}),":"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"--notify failing,expired"}),": @mentions the creator in the topic where the task was created (or the target chat if there is none). ",(0,r.jsx)(s.code,{children:"failing"})," fires after 3 failures in a row (once per streak); ",(0,r.jsx)(s.code,{children:"expired"})," fires when the task closes at its deadline. Off by default."]}),`
`,(0,r.jsxs)(s.li,{children:["Admin fallback: whether or not ",(0,r.jsx)(s.code,{children:"--notify"})," is set, any task that fails 3 times in a row DMs one admin once; it resets after a successful run."]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"bash-precondition",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bash-precondition",children:"#"}),"Bash precondition"]}),`
`,(0,r.jsxs)(s.p,{children:["To check something first and call the model only when a condition holds (saving cost and noise), turn on ",(0,r.jsx)(s.strong,{children:"Enable Bash precondition"})," when creating or editing a task in the Dashboard."]}),`
`,(0,r.jsx)(s.img,{src:"/img/schedule-bash-precondition.jpg",alt:"Bash precondition section of the Dashboard task form: enable switch, configuration source (enter Bash directly / Bash file path) and script box",width:"520"}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"There is one rule"}),": the script must exit with ",(0,r.jsx)(s.code,{children:"0"})," and its stdout, trimmed, must be ",(0,r.jsxs)(s.strong,{children:["exactly ",(0,r.jsx)(s.code,{children:"1"})]})," for the model to be called. Output ",(0,r.jsx)(s.code,{children:"0"}),", anything else, empty output or an error skips this run."]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"#!/usr/bin/env bash"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Replace with what you actually need to check on the daemon host"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"if"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" test"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -f"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /srv/my-service/ready.flag"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"; "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"then"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"  printf"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '1\\n'"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"else"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"  printf"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '0\\n'"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"fi"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"To give this model call extra context, write to file descriptor 3 (FD 3); it is appended to the prompt:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"printf"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '1\\n'"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"cat"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >&3"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <<"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"'PROMPT'"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"The deployment check passed. Continue the analysis with this in mind."})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"PROMPT"})})]})})}),`
`,(0,r.jsx)(s.p,{children:"FD 3 content is sent to the model and may end up in the session log. Never print secrets or tokens."}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"Two ways to configure it:"})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Enter Bash directly"}),": the script is stored with the task."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Bash file path"}),": the file must live in the trusted directory the Dashboard shows, ",(0,r.jsx)(s.code,{children:"<dataDir>/schedule-preconditions/trusted-files/"})," on the daemon host. Enter the ",(0,r.jsx)(s.strong,{children:"full absolute path"}),". Relative paths, ",(0,r.jsx)(s.code,{children:"~"}),", the directory itself, files outside it and paths containing symlinks are rejected. The file is re-read on every test and run, so editing it doesn't require re-saving the task."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["Then click ",(0,r.jsx)(s.strong,{children:"Test precondition"}),". It really runs the current (unsaved) form content on the daemon host and shows passed, not passed, or an error code. Testing doesn't save, doesn't call the model and doesn't count as a run, but the script's own side effects (writing files, network calls) do happen."]}),`
`,(0,r.jsx)(s.p,{children:"Turning the switch off only pauses the precondition; the task still runs and the script is kept. Clear the script or path and save to remove it."}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsx)(s.p,{children:"File paths saved outside the trusted directory before an upgrade are kept, but while enabled both testing and scheduled runs refuse them (no model call). Move the file into the trusted directory yourself, update the full path, test, then save."}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"work-calendars",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#work-calendars",children:"#"}),"Work calendars"]}),`
`,(0,r.jsx)(s.p,{children:'"Workdays at 9" means Monday to Friday, which breaks around public holidays and make-up workdays. Bind a work calendar and the scheduler filters runs by it:'}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "0 9 * * *"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "write the daily report"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --calendar"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cn"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"   # statutory workdays only"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" calendars"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                                                # list available calendars"})]})]})})}),`
`,(0,r.jsxs)(s.blockquote,{children:[`
`,(0,r.jsxs)(s.p,{children:["To run on Chinese statutory workdays, use ",(0,r.jsx)(s.strong,{children:"a daily cron plus the calendar"})," (e.g. ",(0,r.jsx)(s.code,{children:"0 9 * * *"}),"). ",(0,r.jsx)(s.code,{children:"0 9 * * 1-5"})," never fires on weekends, so a calendar can't create the weekend make-up workday for it."]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"built-in-china-statutory-calendar",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#built-in-china-statutory-calendar",children:"#"}),"Built-in China statutory calendar"]}),`
`,(0,r.jsxs)(s.p,{children:["ID ",(0,r.jsx)(s.code,{children:"cn"}),', shown as "China Statutory Work Calendar", time zone ',(0,r.jsx)(s.code,{children:"Asia/Shanghai"}),", including holidays and weekend make-up workdays. ",(0,r.jsx)(s.strong,{children:"Currently verified for 2026-01-01 to 2027-12-31"}),", based on the ",(0,r.jsx)(s.a,{href:"https://www.gov.cn/zhengce/zhengceku/202511/content_7047091.htm",rel:"noopener noreferrer",target:"_blank",children:"State Council General Office notice on 2026 holidays"})," and the ",(0,r.jsx)(s.a,{href:"https://www.gov.cn/zhengce/content/202611/content_7085101.htm",rel:"noopener noreferrer",target:"_blank",children:"2027 notice"}),". ",(0,r.jsx)(s.code,{children:"schedule calendars"})," prints the source details."]}),`
`,(0,r.jsxs)(s.p,{children:["It represents the nationwide holiday arrangement, not every organization's actual shifts; local holidays, company rosters, Hong Kong/Macao/Taiwan and other countries are out of scope. Dates outside coverage are never guessed: the task stops running automatically and records ",(0,r.jsx)(s.code,{children:"calendar_out_of_coverage"}),". Upgrade to a release with next year's data before the year ends."]}),`
`,(0,r.jsxs)(s.h3,{id:"custom-calendars",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#custom-calendars",children:"#"}),"Custom calendars"]}),`
`,(0,r.jsxs)(s.p,{children:["For company rosters and the like, add your own calendar to the bot. The default path is ",(0,r.jsx)(s.code,{children:"~/.botmux/bots/<appId>/work-calendars.json"})," (next to that bot's ",(0,r.jsx)(s.code,{children:"schedules.json"}),"); each bot's calendars are separate. Changes are picked up on the next check without a restart."]}),`
`,(0,r.jsxs)(s.p,{children:["The following is ",(0,r.jsx)(s.strong,{children:"made-up demo data"}),":"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "version"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "calendars"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "demo"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "timeZone"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Asia/Shanghai"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "displayNames"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"zh"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "演示工作日历"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "en"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Demo Work Calendar"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "coverage"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"start"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2027-12-30"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "end"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2028-12-31"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "workWeek"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"1"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 3"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 4"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 5"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "restDates"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"2028-01-04"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "workDates"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"2028-01-01"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2028-01-08"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`









































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Field"}),(0,r.jsx)(s.th,{children:"Meaning"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"version"})}),(0,r.jsxs)(s.td,{children:["File format version, currently ",(0,r.jsx)(s.code,{children:"1"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"calendars"})}),(0,r.jsxs)(s.td,{children:["Calendar name → definition; names are 1–64 letters, digits, ",(0,r.jsx)(s.code,{children:"_"})," or ",(0,r.jsx)(s.code,{children:"-"}),", starting with a letter or digit"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"displayNames"})}),(0,r.jsx)(s.td,{children:"Optional Chinese/English display names; the calendar ID is shown if omitted"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"timeZone"})}),(0,r.jsx)(s.td,{children:'IANA time zone used to decide "which day it is"'})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"coverage.start/end"})}),(0,r.jsxs)(s.td,{children:["Inclusive date range the data is confirmed for, ",(0,r.jsx)(s.code,{children:"YYYY-MM-DD"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"workWeek"})}),(0,r.jsxs)(s.td,{children:["Default working weekdays; ",(0,r.jsx)(s.code,{children:"0"})," is Sunday, ",(0,r.jsx)(s.code,{children:"1"})," is Monday, …"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"restDates"})}),(0,r.jsx)(s.td,{children:"Extra days off"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"workDates"})}),(0,r.jsx)(s.td,{children:"Extra workdays (e.g. weekend make-up days)"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["Everything except ",(0,r.jsx)(s.code,{children:"displayNames"})," is required. Duplicate dates, a day listed as both rest and work, an invalid time zone or a reversed range invalidate that definition. The file is limited to 1 MiB. One bad definition doesn't affect the others, but a malformed file stops every task bound to it from running automatically. ",(0,r.jsx)(s.code,{children:"cn"})," is reserved and can't be overridden locally."]}),`
`,(0,r.jsxs)(s.h3,{id:"bind-change-and-unbind",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bind-change-and-unbind",children:"#"}),"Bind, change and unbind"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "0 9 * * *"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "write the daily report"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --calendar"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cn"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"task-i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --calendar"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cn"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"                # rebind"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"task-i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --calendar-day-type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" restday"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"  # run on rest days only (default: workday)"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"task-i"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"d"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --calendar"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" none"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"              # unbind"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["In the Dashboard form, pick a calendar under ",(0,r.jsx)(s.strong,{children:"Custom Work Calendar"}),", choose ",(0,r.jsx)(s.strong,{children:"Workdays only"})," or ",(0,r.jsx)(s.strong,{children:"Rest days only"})," under ",(0,r.jsx)(s.strong,{children:"Run on"}),", or choose ",(0,r.jsx)(s.strong,{children:"No calendar filter"})," to unbind. Task rows show the ",(0,r.jsx)(s.strong,{children:"Next calendar-eligible trigger"})," and the reason."]}),`
`,(0,r.jsxs)(s.h3,{id:"how-calendars-affect-runs",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#how-calendars-affect-runs",children:"#"}),"How calendars affect runs"]}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Trigger"}),(0,r.jsx)(s.th,{children:"Behavior"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Automatic cron / interval"}),(0,r.jsx)(s.td,{children:"Checks the calendar when due; if the day type doesn't match, skips and waits for the next run, with no catch-up"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"One-shot task"}),(0,r.jsx)(s.td,{children:"Can't be bound to a calendar"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Dashboard ",(0,r.jsx)(s.strong,{children:"Run Now"})," / ",(0,r.jsx)(s.code,{children:"schedule run"})]}),(0,r.jsx)(s.td,{children:"Manual runs bypass the calendar (preconditions still apply)"})]})]})]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"The calendar check happens before the precondition, the model call and topic creation. A skip is recorded as a skip, not a failure, and doesn't use up repeat counts."}),`
`,(0,r.jsx)(s.li,{children:"If the calendar is missing, broken or out of coverage, the task doesn't run and the reason is recorded, but the task isn't disabled; once the data is fixed, later runs proceed. A calendar read failure counts as one failure, and 3 in a row trigger failure notifications."}),`
`,(0,r.jsxs)(s.li,{children:["A paused task can't ",(0,r.jsx)(s.code,{children:"schedule run"}),"; resume it first. Pausing cancels pending manual run requests."]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["Common reason codes: ",(0,r.jsx)(s.code,{children:"work_date"})," / ",(0,r.jsx)(s.code,{children:"work_week"})," allow the run, ",(0,r.jsx)(s.code,{children:"rest_date"})," / ",(0,r.jsx)(s.code,{children:"rest_week"})," skip it; ",(0,r.jsx)(s.code,{children:"calendar_missing"})," (no such calendar), ",(0,r.jsx)(s.code,{children:"calendar_invalid"})," (bad format), ",(0,r.jsx)(s.code,{children:"calendar_out_of_coverage"})," (outside the covered dates)."]}),`
`,(0,r.jsx)(s.p,{children:'If your own job script also hard-codes "Monday to Friday only", remove that, or it will still skip weekend make-up workdays the calendar allows.'}),`
`,(0,r.jsxs)(s.h2,{id:"run-as-identity-and-permissions",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#run-as-identity-and-permissions",children:"#"}),"Run-as identity and permissions"]}),`
`,(0,r.jsxs)(s.p,{children:["When a task runs, whose identity is used for per-user tools like ",(0,r.jsx)(s.code,{children:"lark-cli --as user"})," and ",(0,r.jsx)(s.code,{children:"bytedcli"}),"? The rule:"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"Someone claimed it → the claimant;"}),`
`,(0,r.jsx)(s.li,{children:"Otherwise → the creator (recorded automatically when a human creates the task in Feishu/Lark)."}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"Every run re-checks that this person can still operate the bot."}),`

























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Where the task was created"}),(0,r.jsx)(s.th,{children:"Recorded creator"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["A human in Feishu/Lark via ",(0,r.jsx)(s.code,{children:"/schedule"})," or the agent"]}),(0,r.jsx)(s.td,{children:"The message sender"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Dashboard through platform Feishu login"}),(0,r.jsx)(s.td,{children:"The signed-in person (must be able to operate the bot; otherwise the bot owner is recorded)"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"Dashboard local token link"}),(0,r.jsx)(s.td,{children:"The bot owner"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsxs)(s.td,{children:["Host terminal ",(0,r.jsx)(s.code,{children:"botmux schedule add"})]}),(0,r.jsxs)(s.td,{children:["No person; use ",(0,r.jsx)(s.code,{children:"--run-as <ou_... or Feishu email>"})," to set the run-as identity, who must be able to operate the bot"]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"--run-as"})," only works from the host terminal; tasks created inside a session always run as the current requester."]}),`
`,(0,r.jsxs)(s.h3,{id:"claim-card",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#claim-card",children:"#"}),"Claim card"]}),`
`,(0,r.jsxs)(s.p,{children:["If the bot has user identity auth on (",(0,r.jsx)(s.code,{children:"triggerUserAuth"})," in ",(0,r.jsx)(s.code,{children:"bots.json"}),") and a task has no usable identity (no recorded creator, or the creator/claimant lost access), the bot posts a claim card in the task's chat (or topic) when it fires, instead of letting the task fail silently:"]}),`
`,(0,r.jsx)(s.img,{src:"/img/schedule-identity-claim-card.jpg",alt:"Four states of the scheduled-task claim card: pending (no creator), pending (creator lost access), claimed, and no longer needs a claim"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Click ",(0,r.jsx)(s.strong,{children:"Claim — run it as me"}),": every later run uses your identity. The identity comes from the clicker Feishu reports, so it can't be forged."]}),`
`,(0,r.jsxs)(s.li,{children:["After a claim you can use ",(0,r.jsx)(s.strong,{children:"Claim it for me instead"})," or ",(0,r.jsx)(s.strong,{children:"Run again"}),"."]}),`
`,(0,r.jsx)(s.li,{children:"Only members who can operate the bot can click. Each task has one card, refreshed in place on later runs."}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"(The screenshot shows the Chinese UI.)"}),`
`,(0,r.jsxs)(s.h3,{id:"who-can-manage-tasks",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#who-can-manage-tasks",children:"#"}),"Who can manage tasks"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Creating, running, pausing, resuming, deleting and updating tasks are all judged by whether ",(0,r.jsx)(s.strong,{children:"the human sender of the current turn"})," is an operator of this bot. Bot messages, old messages and automatic continuations can't stand in for a human."]}),`
`,(0,r.jsxs)(s.li,{children:["A task's own run can stop itself with ",(0,r.jsx)(s.code,{children:"botmux schedule pause self"})," / ",(0,r.jsx)(s.code,{children:"remove self"})," (re-checking each time that the creator is still an admin and still in the chat; host-terminal tasks with no creator can do this too). It can only manage this one task: no prompt changes, no resume, no forced runs."]}),`
`,(0,r.jsx)(s.li,{children:'To "send the final result, then delete myself", use one command instead of two steps:'}),`
`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" send"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --response-kind"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" final"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --schedule-remove-self"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --no-mention"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Task complete"'})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["BotMux first confirms the result was delivered, then deletes the current task. If ",(0,r.jsx)(s.code,{children:"scheduleSelfCleanup.removed"})," in the result is ",(0,r.jsx)(s.code,{children:"false"}),", retry the same command; the message won't be sent twice."]}),`
`,(0,r.jsxs)(s.p,{children:["The authoritative task records live in a host-side SQLite database; ",(0,r.jsx)(s.code,{children:"schedules.json"})," is only a rebuildable copy, and hand-adding records there won't make a task run. So every write goes to the owning bot's daemon. If the daemon is unavailable the command fails loudly, instead of editing only the JSON and leaving a task that never runs."]}),`
`,(0,r.jsxs)(s.h2,{id:"advanced-one-shot-child-tasks-from-scheduled-runs",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#advanced-one-shot-child-tasks-from-scheduled-runs",children:"#"}),"Advanced: one-shot child tasks from scheduled runs"]}),`
`,(0,r.jsxs)(s.p,{children:["Some two-stage workflows need a later same-day check, such as collecting data overnight and reviewing unfinished items at 18:00. An administrator can enable ",(0,r.jsx)(s.strong,{children:"Scheduled one-shot child tasks"})," under ",(0,r.jsx)(s.strong,{children:"Global Settings → Experimental"}),", or configure:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "scheduleDelegation"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "childOneShotEnabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "childOneShotMaxDelayMinutes"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1440"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "childOneShotMaxTasksPerTurn"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["An authenticated scheduled turn may then use the ordinary ",(0,r.jsx)(s.code,{children:"botmux schedule add <future-time> <prompt> --topic"})," command. Authority is limited to the same bot, chat, current topic and exact working directory. Only ",(0,r.jsx)(s.code,{children:"once"})," schedules are accepted; the defaults are within 24 hours and one child per turn. ",(0,r.jsx)(s.code,{children:"childOneShotMaxDelayMinutes"})," is capped at 7 days and ",(0,r.jsx)(s.code,{children:"childOneShotMaxTasksPerTurn"})," at 16."]}),`
`,(0,r.jsxs)(s.p,{children:["The parent must be a human-created direct task (or its migrated equivalent), and its controller must still be a bot administrator and chat member. The child exposes that verified controller only as the exact turn's ",(0,r.jsx)(s.code,{children:"lark-cli"})," / ",(0,r.jsx)(s.code,{children:"bytedcli"})," tool actor and for ",(0,r.jsx)(s.code,{children:"botmux actor current"}),"; its persisted task remains ownerless, so workflow and schedule mutations stay unauthorized. It cannot self-manage or create descendants, and the caller cannot nominate another owner. Ordinary cross-bot delegated tasks remain anonymous. The target bot must enable ",(0,r.jsx)(s.code,{children:"triggerUserAuth"})," isolation for both ",(0,r.jsx)(s.code,{children:"lark-cli"})," and ",(0,r.jsx)(s.code,{children:"bytedcli"}),", preventing a reused topic session from inheriting stale credentials. Retrying the same request returns the original task without consuming another slot; deleting a task does not return the turn quota."]}),`
`,(0,r.jsxs)(s.h2,{id:"advanced-follow-ups-from-bot-triggered-turns",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#advanced-follow-ups-from-bot-triggered-turns",children:"#"}),"Advanced: follow-ups from bot-triggered turns"]}),`
`,(0,r.jsxs)(s.p,{children:["A turn opened by another bot's message (an orchestrator's handoff, an approval relay's reply, a review result) is not a direct human request, so by default it cannot create schedules; ",(0,r.jsx)(s.code,{children:"--delegate schedule:create"})," only covers the one dispatch turn that carried it, never an ordinary mention or a later turn. When such a turn needs to wake its own bot later (an approval timeout check, retrying after a release window closes, a deadline check while waiting for a reply), the host administrator can register bot-turn follow-up grants in ",(0,r.jsx)(s.code,{children:"~/.botmux/config.json"})," (none by default):"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "scheduleDelegation"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "botTurnFollowUpGrants"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      { "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'"id"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "workers"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "appIds"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"cli_worker_a"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_worker_b"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:' "controllerUnionId"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on_accountable_admin"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    ]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "botTurnFollowUpMaxDelayMinutes"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1440"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "botTurnFollowUpMaxTasksPerTurn"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["A listed bot may then run ",(0,r.jsx)(s.code,{children:'botmux schedule add 2h "<what to do then>"'})," in a turn another bot's message opened. Boundaries:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Wakes only itself"}),": the same bot, the current chat, the current topic (or the chat top level; choosing the top level from a topic starts a separate conversation in the chat) and exactly the session's working directory. No other chat, new topic, follow-active, local or personal delivery, calendar, ",(0,r.jsx)(s.code,{children:"--until-done"})," or notifications."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"One-shot only"}),": ",(0,r.jsx)(s.code,{children:"once"})," schedules, by default within 24 hours and one per turn; ",(0,r.jsx)(s.code,{children:"botTurnFollowUpMaxDelayMinutes"})," is capped at 7 days and ",(0,r.jsx)(s.code,{children:"botTurnFollowUpMaxTasksPerTurn"})," at 16. Retrying the same request returns the original task; deleting a task does not return the turn quota."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Borrows no person"}),": the task is ownerless and runs anonymously, with no personal tool credentials (",(0,r.jsx)(s.code,{children:"runScopes"})," empty), no self-management, and its own scheduled turn cannot create a successor."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Someone stays accountable"}),": ",(0,r.jsx)(s.code,{children:"controllerUnionId"})," is the accountable administrator (a union_id; never copy an open_id across apps). Creation and every run re-check that the grant still exists unchanged and that this person is still an administrator of the bot and a member of the chat; removing or changing the grant, or ",(0,r.jsx)(s.code,{children:"runEnabled: false"}),", stops existing follow-ups."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Bot messages only"}),": a person's turn keeps the existing rules; scheduled turns, automatic recoveries and turns whose sender type is unknown never qualify. A turn that carries a cross-bot delegation keeps the delegation rules."]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Managed mode only"}),": the bot must enable full ",(0,r.jsx)(s.code,{children:"triggerUserAuth"})," isolation for ",(0,r.jsx)(s.code,{children:"lark-cli"})," and ",(0,r.jsx)(s.code,{children:"bytedcli"})," (",(0,r.jsx)(s.code,{children:'"triggerUserAuth": { "enabled": true, "tools": ["lark-cli", "bytedcli"] }'}),"). Full native mode would present the controller as the run's actor, so it is not supported; follow-ups created before a switch to native mode do not run."]}),`
`,(0,r.jsxs)(s.li,{children:["A bot may appear in only one grant (duplicates disable both). Any bot sender qualifies; the grant does not distinguish which bot. Every use logs a ",(0,r.jsx)(s.code,{children:"[schedule-delegation:audit] bot-turn follow-up"})," line."]}),`
`,(0,r.jsx)(s.li,{children:"Before rolling back to a version without this feature, remove such follow-ups (or let them fire)."}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"advanced-cross-bot-delegated-creation",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#advanced-cross-bot-delegated-creation",children:"#"}),"Advanced: cross-bot delegated creation"]}),`
`,(0,r.jsx)(s.p,{children:"When a human explicitly asks Bot A, in the current turn, to have Bot B create a scheduled task, A must request the capability on the managed dispatch:"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" dispatch"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --bot-app"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" cli_target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --title"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Polling task"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --brief"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Create and maintain the poll"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --delegate"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" schedule:create"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["The host must also turn it on in ",(0,r.jsx)(s.code,{children:"~/.botmux/config.json"})," (off by default):"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "scheduleDelegation"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "createEnabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "runEnabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "maxTasksPerTurn"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 64"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "runScopes"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"bytedcli"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "selfManageEnabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`

















































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"Setting"}),(0,r.jsx)(s.th,{children:"Effect"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"createEnabled"})}),(0,r.jsxs)(s.td,{children:["Allow new delegations; off by default. Turning it off stops new ones, and tasks created via ",(0,r.jsx)(s.code,{children:"botGrants"})," also stop running"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"runEnabled"})}),(0,r.jsx)(s.td,{children:"Whether already delegated tasks keep running; on if omitted. The emergency stop"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"maxTasksPerTurn"})}),(0,r.jsx)(s.td,{children:"Max tasks per dispatch turn; default 64, max 1024"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"runScopes"})}),(0,r.jsxs)(s.td,{children:["Personal credentials a delegated task may reuse on later runs; currently only ",(0,r.jsx)(s.code,{children:"bytedcli"}),"; empty by default"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"selfManageEnabled"})}),(0,r.jsx)(s.td,{children:"Whether delegated tasks may pause/remove themselves from their own runs; off by default"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"childOneShotEnabled"})}),(0,r.jsx)(s.td,{children:"Allow a scheduled turn to create a scoped one-shot child in its current topic; off by default"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"childOneShotMaxDelayMinutes"})}),(0,r.jsx)(s.td,{children:"Maximum child delay; default 1440 minutes, max 10080"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"childOneShotMaxTasksPerTurn"})}),(0,r.jsx)(s.td,{children:"Maximum distinct children per scheduled turn; default 1, max 16"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"defaultOnDispatchFromBotAppIds"})}),(0,r.jsxs)(s.td,{children:["Managed dispatches from these source bots request ",(0,r.jsx)(s.code,{children:"schedule:create"})," by default; opt out per dispatch with ",(0,r.jsx)(s.code,{children:"--no-delegate schedule:create"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"botGrants"})}),(0,r.jsxs)(s.td,{children:['Bot scheduling grants: pre-authorize by "source bot + target bots + chats", so dispatches not triggered by an admin can still create tasks on behalf of a "controller admin"; requires ',(0,r.jsx)(s.code,{children:"createEnabled"})]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["The switches are also editable in the Dashboard under ",(0,r.jsx)(s.strong,{children:"Global Settings → Experimental"}),"; advanced numeric limits are configured in ",(0,r.jsx)(s.code,{children:"config.json"}),"."]}),`
`,(0,r.jsxs)(s.p,{children:["With ",(0,r.jsx)(s.code,{children:"runScopes"}),", both the source and target bots must enable ",(0,r.jsx)(s.code,{children:"triggerUserAuth"}),", and the target bot must route both ",(0,r.jsx)(s.code,{children:"lark-cli"})," and ",(0,r.jsx)(s.code,{children:"bytedcli"})," through identity isolation:"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"triggerUserAuth"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": {"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "enabled"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "tools"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"lark-cli"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "bytedcli"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(s.p,{children:["Limits: delegation is single-hop and bound to the target bot's current dispatch turn; it expires when the turn ends. Tasks can only land at the top level of the original dispatch chat or in the current topic; ",(0,r.jsx)(s.code,{children:"--new-topic"}),", ",(0,r.jsx)(s.code,{children:"--follow-active"}),", multiple chats and re-delegation aren't supported. Retrying the same request returns the original task instead of creating a duplicate."]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["en%2Fschedule.md"]={toc:[{id:"quick-start",text:"Quick start",depth:2},{id:"four-ways-to-create-a-task",text:"Four ways to create a task",depth:2},{id:"writing-the-schedule",text:"Writing the schedule",depth:2},{id:"time-zone",text:"Time zone",depth:3},{id:"send-to-group-chats-or-people",text:"Send to group chats or people",depth:2},{id:"where-results-go-execution-position",text:"Where results go: execution position",depth:2},{id:"new-topic-each-run",text:"New topic each run",depth:3},{id:"dedicated-task-topic",text:"Dedicated task topic",depth:3},{id:"follow-the-active-topic",text:"Follow the active topic",depth:3},{id:"silent-mode",text:"Silent mode",depth:2},{id:"managing-tasks",text:"Managing tasks",depth:2},{id:"edit-the-frequency-prompt-or-calendar-in-place",text:"Edit the frequency, prompt or calendar in place",depth:3},{id:"message-trigger",text:"Triggered by another bot's group message",depth:3},{id:"logs-and-multi-chat",text:"Run logs and multiple groups (Dashboard)",depth:2},{id:"send-results-to-specific-chats-via-cli",text:"Send results to specific chats via CLI",depth:2},{id:"per-task-model",text:"Per-task model",depth:2},{id:"until-done-stateful-follow-up-tasks",text:"Until done: stateful follow-up tasks",depth:2},{id:"bash-precondition",text:"Bash precondition",depth:2},{id:"work-calendars",text:"Work calendars",depth:2},{id:"built-in-china-statutory-calendar",text:"Built-in China statutory calendar",depth:3},{id:"custom-calendars",text:"Custom calendars",depth:3},{id:"bind-change-and-unbind",text:"Bind, change and unbind",depth:3},{id:"how-calendars-affect-runs",text:"How calendars affect runs",depth:3},{id:"run-as-identity-and-permissions",text:"Run-as identity and permissions",depth:2},{id:"claim-card",text:"Claim card",depth:3},{id:"who-can-manage-tasks",text:"Who can manage tasks",depth:3},{id:"advanced-one-shot-child-tasks-from-scheduled-runs",text:"Advanced: one-shot child tasks from scheduled runs",depth:2},{id:"advanced-follow-ups-from-bot-triggered-turns",text:"Advanced: follow-ups from bot-triggered turns",depth:2},{id:"advanced-cross-bot-delegated-creation",text:"Advanced: cross-bot delegated creation",depth:2}],title:"Scheduled Tasks",headingTitle:"Scheduled Tasks",frontmatter:{}},n.d(s,{},{default:o})}}]);