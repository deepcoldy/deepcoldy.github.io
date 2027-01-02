"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["rb"],{mb(s,e,l){l.N(e);var d=l.r("A"),i=l.r("R");function r(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...i.R(),...s.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(e.h1,{id:"skill--cli-交互",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#skill--cli-交互",children:"#"}),"Skill + CLI 交互"]}),`
`,(0,d.jsx)(e.p,{children:(0,d.jsx)(e.video,{src:"img/video-v8-skills.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,d.jsx)(e.p,{children:"在 botmux 会话里，AI 想跟飞书打交道（发消息、看历史、建定时任务……），靠的是两样东西："}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsxs)(e.strong,{children:[(0,d.jsx)(e.code,{children:"botmux"})," 命令"]}),"：会话启动时自动放进 CLI 的 PATH，AI 在终端里直接执行即可。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"Skill"}),"（技能说明）：一段 ",(0,d.jsx)(e.code,{children:"SKILL.md"})," 说明书，告诉 AI 什么时候该用哪条命令、怎么用。"]}),`
`]}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,d.jsxs)(e.code,{children:[(0,d.jsx)(e.span,{className:"line",children:(0,d.jsx)(e.span,{children:"飞书消息 ──▶ botmux ──▶ CLI 里的 AI"})}),`
`,(0,d.jsx)(e.span,{className:"line",children:(0,d.jsx)(e.span,{children:"                          │  读 Skill，知道该怎么回"})}),`
`,(0,d.jsx)(e.span,{className:"line",children:(0,d.jsx)(e.span,{children:"                          ▼"})}),`
`,(0,d.jsx)(e.span,{className:"line",children:(0,d.jsx)(e.span,{children:'飞书话题 ◀── botmux ◀── botmux send "……"'})})]})})}),`
`,(0,d.jsxs)(e.p,{children:["所以「终端里有输出，飞书却没收到」，多半是 AI 没执行 ",(0,d.jsx)(e.code,{children:"botmux send"}),"，见 ",(0,d.jsx)(e.a,{href:"/faq.html#c-%E7%BB%88%E7%AB%AF%E6%9C%89%E8%BE%93%E5%87%BA%E4%BD%86%E6%B2%A1%E5%8F%91%E9%A3%9E%E4%B9%A6",children:"FAQ · C"}),"。"]}),`
`,(0,d.jsxs)(e.h2,{id:"会话里能用哪些命令",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#会话里能用哪些命令",children:"#"}),"会话里能用哪些命令"]}),`
`,(0,d.jsx)(e.p,{children:"在会话里执行时，botmux 会自动认出当前是哪个会话，不用传会话 ID。"}),`





































`,(0,d.jsxs)(e.table,{children:[(0,d.jsx)(e.thead,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.th,{children:"想做的事"}),(0,d.jsx)(e.th,{children:"命令"})]})}),(0,d.jsxs)(e.tbody,{children:[(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"往当前话题发消息（文本、图片、文件、视频、卡片、@ 人）"}),(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"botmux send"})})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"看当前会话的历史消息"}),(0,d.jsxs)(e.td,{children:[(0,d.jsx)(e.code,{children:"botmux history"}),"（话题里看话题内，普通群看整群；",(0,d.jsx)(e.code,{children:"--limit N"})," 控制条数）"]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"看被引用的那条消息（会顺便下载附件）"}),(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"botmux quoted <message_id>"})})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsxs)(e.td,{children:["查群里有哪些机器人和它们的 open_id（给 ",(0,d.jsx)(e.code,{children:"--mention"})," 用）"]}),(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"botmux bots list"})})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"做成按钮卡片让人选"}),(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:'botmux ask buttons --options "a,b" "<问题>"'})})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"建 / 改 / 删定时任务"}),(0,d.jsxs)(e.td,{children:[(0,d.jsx)(e.code,{children:"botmux schedule ..."}),"，见",(0,d.jsx)(e.a,{href:"/schedule.html",children:"定时任务"})]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"看本会话有哪些 Skill（可输出 JSON）、读某个 Skill 全文"}),(0,d.jsxs)(e.td,{children:[(0,d.jsx)(e.code,{children:"botmux skill list [--json]"})," / ",(0,d.jsx)(e.code,{children:"botmux skill show <名称>"})]})]})]})]}),`
`,(0,d.jsxs)(e.p,{children:["完整清单见 ",(0,d.jsx)(e.a,{href:"/cli-commands.html",children:"CLI 命令"}),"，或在会话里执行 ",(0,d.jsx)(e.code,{children:"botmux --help"}),"。大多数子命令都支持 ",(0,d.jsx)(e.code,{children:"botmux <子命令> --help"}),"。"]}),`
`,(0,d.jsxs)(e.h2,{id:"botmux-send每条都要先决定--谁",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#botmux-send每条都要先决定--谁",children:"#"}),(0,d.jsx)(e.code,{children:"botmux send"}),"：每条都要先决定 @ 谁"]}),`
`,(0,d.jsxs)(e.p,{children:[(0,d.jsx)(e.code,{children:"botmux send"})," 必须带下面三个选项之一，否则会报错、不发送："]}),`





















`,(0,d.jsxs)(e.table,{children:[(0,d.jsx)(e.thead,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.th,{children:"选项"}),(0,d.jsx)(e.th,{children:"什么时候用"})]})}),(0,d.jsxs)(e.tbody,{children:[(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"--mention-back"})}),(0,d.jsx)(e.td,{children:"@ 回本轮发消息给你的人。有结论、要对方看或拍板时用"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"--mention <open_id>"})}),(0,d.jsx)(e.td,{children:"点名 @ 某人或某个机器人，可以写多个"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"--no-mention"})}),(0,d.jsx)(e.td,{children:"不 @ 任何人。适合纯记录、低优先级的进度"})]})]})]}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,d.jsxs)(e.code,{children:[(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" send"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --mention-back"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <<"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"'EOF'"})]}),`
`,(0,d.jsx)(e.span,{className:"line",children:(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"修好了，改动在 src/foo.ts，测试全绿。"})}),`
`,(0,d.jsx)(e.span,{className:"line",children:(0,d.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"EOF"})})]})})}),`
`,(0,d.jsx)(e.p,{children:"几条规则："}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.code,{children:"--no-mention"})," 不能和另外两个一起用。"]}),`
`,(0,d.jsxs)(e.li,{children:["本轮不止一个人（或机器人）参与时，",(0,d.jsx)(e.code,{children:"--mention-back"})," 不知道该 @ 谁，会被拒绝；这时改用 ",(0,d.jsx)(e.code,{children:"--mention"})," 点名，或 ",(0,d.jsx)(e.code,{children:"--no-mention"}),"。"]}),`
`,(0,d.jsxs)(e.li,{children:["加 ",(0,d.jsx)(e.code,{children:"--top-level"}),"（发到群顶层，不回进话题）时，上面这些检查都不做。"]}),`
`,(0,d.jsxs)(e.li,{children:["想关掉「必须三选一」的要求：设环境变量 ",(0,d.jsx)(e.code,{children:"BOTMUX_REQUIRE_MENTION_DECISION=false"}),"。"]}),`
`,(0,d.jsxs)(e.li,{children:["多行内容用 heredoc（如上例）或 ",(0,d.jsx)(e.code,{children:"--content-file"})," 传，别写成 ",(0,d.jsx)(e.code,{children:'"第一行\\n第二行"'}),"。"]}),`
`]}),`
`,(0,d.jsxs)(e.h2,{id:"不想让-ai-自己发",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不想让-ai-自己发",children:"#"}),"不想让 AI 自己发？"]}),`
`,(0,d.jsxs)(e.p,{children:["有三种情况，最终回复由 botmux 自动发回飞书，AI 不用执行 ",(0,d.jsx)(e.code,{children:"botmux send"}),"："]}),`





















`,(0,d.jsxs)(e.table,{children:[(0,d.jsx)(e.thead,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.th,{children:"情况"}),(0,d.jsx)(e.th,{children:"说明"})]})}),(0,d.jsxs)(e.tbody,{children:[(0,d.jsxs)(e.tr,{children:[(0,d.jsxs)(e.td,{children:[(0,d.jsx)(e.code,{children:"codex-app"}),"（Codex App 协议）"]}),(0,d.jsxs)(e.td,{children:["最终回复自动转发。中途推进度、发附件、@ 别的机器人时才用 ",(0,d.jsx)(e.code,{children:"botmux send"})]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsxs)(e.td,{children:[(0,d.jsx)(e.code,{children:'replyDelivery: "transcript"'}),"（自动转发最终回复，按需开启）"]}),(0,d.jsxs)(e.td,{children:["botmux 从 CLI 的会话记录里取本轮最后的回答发出去，常驻提示不再要求模型自己 ",(0,d.jsx)(e.code,{children:"botmux send"}),"（仅在多 bot 协作提示里保留 ",(0,d.jsx)(e.code,{children:"--mention"})," / ",(0,d.jsx)(e.code,{children:"--mention-back"}),"）"]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsxs)(e.td,{children:[(0,d.jsx)(e.code,{children:'promptInjection: "none"'}),"（零注入）"]}),(0,d.jsx)(e.td,{children:"botmux 不往提示词里加任何东西，也不注入 Skill，最终回答自动发回"})]})]})]}),`
`,(0,d.jsxs)(e.p,{children:["后两项只对支持读取会话记录的 CLI 有效，配置方法见 ",(0,d.jsx)(e.a,{href:"/bots-json.html",children:"bots.json 配置"}),"。"]}),`
`,(0,d.jsxs)(e.h2,{id:"botmux-自带的-skill",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#botmux-自带的-skill",children:"#"}),"botmux 自带的 Skill"]}),`
`,(0,d.jsx)(e.p,{children:"不用装，会话启动就有："}),`









































`,(0,d.jsxs)(e.table,{children:[(0,d.jsx)(e.thead,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.th,{children:"Skill"}),(0,d.jsx)(e.th,{children:"管什么"})]})}),(0,d.jsxs)(e.tbody,{children:[(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"botmux-send"})}),(0,d.jsx)(e.td,{children:"怎么往飞书发消息、怎么选 @"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"botmux-history"})}),(0,d.jsx)(e.td,{children:"读历史消息"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"botmux-quoted"})}),(0,d.jsx)(e.td,{children:"读被引用的消息"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"botmux-bots"})}),(0,d.jsx)(e.td,{children:"查群里的机器人"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"botmux-schedule"})}),(0,d.jsx)(e.td,{children:"定时任务"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsxs)(e.td,{children:[(0,d.jsx)(e.code,{children:"botmux-chat-rename"})," / ",(0,d.jsx)(e.code,{children:"botmux-session-rename"})]}),(0,d.jsx)(e.td,{children:"改群名 / 改会话标题"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"botmux-handoff"})}),(0,d.jsx)(e.td,{children:"把任务交给另一个机器人接着做"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"botmux-orchestrate"})}),(0,d.jsxs)(e.td,{children:["多个机器人、多个话题的长期项目编排（关掉",(0,d.jsx)(e.a,{href:"/multi-topic.html",children:"多话题协作"}),"时不出现）"]})]})]})]}),`
`,(0,d.jsx)(e.p,{children:"还有几个按条件出现："}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.code,{children:"botmux-ask"}),"：CLI 没有原生提问钩子时才装，让 AI 用按钮卡片问人。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.code,{children:"botmux-whiteboard"}),"：开启",(0,d.jsx)(e.a,{href:"/whiteboard.html",children:"白板"}),"后才有。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.code,{children:"botmux-chat-manager"}),"：机器人开启群负责人功能后才有。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.code,{children:"botmux-workflow"})," 等：",(0,d.jsx)(e.a,{href:"/workflow.html",children:"Workflow"})," 打开时，只在真正要跑流程时由 AI 按需读取，平时不占提示词。"]}),`
`]}),`
`,(0,d.jsxs)(e.p,{children:["注意：",(0,d.jsx)(e.code,{children:"botmux-handoff"}),"、",(0,d.jsx)(e.code,{children:"botmux-orchestrate"})," 是 Skill 的名字，不是可以直接执行的命令。"]}),`
`,(0,d.jsxs)(e.h2,{id:"skill-是怎么交给-cli-的",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#skill-是怎么交给-cli-的",children:"#"}),"Skill 是怎么交给 CLI 的"]}),`
`,(0,d.jsx)(e.p,{children:"不同 CLI 接收 Skill 的方式不一样，botmux 按 CLI 自动选："}),`

























`,(0,d.jsxs)(e.table,{children:[(0,d.jsx)(e.thead,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.th,{children:"CLI"}),(0,d.jsx)(e.th,{children:"Skill 怎么到 CLI"}),(0,d.jsx)(e.th,{children:"会不会影响你手动跑的 CLI"})]})}),(0,d.jsxs)(e.tbody,{children:[(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"Claude Code（含 seed / relay）、Cursor、Pi、Oh My Pi"}),(0,d.jsxs)(e.td,{children:["每个会话单独挂一个插件目录（如 ",(0,d.jsx)(e.code,{children:"--plugin-dir"}),"）"]}),(0,d.jsx)(e.td,{children:"不会"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"Codex、OpenCode、CoCo、TraeX、Kiro CLI、Genius、Grok 等只有全局 skills 目录的 CLI"}),(0,d.jsxs)(e.td,{children:["看 ",(0,d.jsx)(e.code,{children:"skillInjection"})," 设置（见下表）"]}),(0,d.jsx)(e.td,{children:"默认不会"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"Antigravity"}),(0,d.jsx)(e.td,{children:"不装 Skill，只给路由提示"}),(0,d.jsx)(e.td,{children:"不会"})]})]})]}),`
`,(0,d.jsxs)(e.p,{children:[(0,d.jsx)(e.code,{children:"skillInjection"})," 只影响第二类 CLI："]}),`





















`,(0,d.jsxs)(e.table,{children:[(0,d.jsx)(e.thead,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.th,{children:"取值"}),(0,d.jsx)(e.th,{children:"效果"})]})}),(0,d.jsxs)(e.tbody,{children:[(0,d.jsxs)(e.tr,{children:[(0,d.jsxs)(e.td,{children:[(0,d.jsx)(e.code,{children:"prompt"}),"（默认）"]}),(0,d.jsxs)(e.td,{children:["不写 CLI 的全局目录，把一份精简的 Skill 清单放进会话提示词，AI 需要时再执行 ",(0,d.jsx)(e.code,{children:"botmux skill show <名称>"})," 读全文"]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"global"})}),(0,d.jsx)(e.td,{children:"把 Skill 文件装进 CLI 的全局 skills 目录。体验最原生，但你自己手动跑这个 CLI 时也会看到它们"})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"off"})}),(0,d.jsxs)(e.td,{children:["不给 Skill，只留路由提示和 ",(0,d.jsx)(e.code,{children:"botmux --help"}),"，让 AI 自己摸索"]})]})]})]}),`
`,(0,d.jsx)(e.p,{children:"怎么改："}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:["单个机器人：在 bots.json 里写 ",(0,d.jsx)(e.code,{children:'"skillInjection": "global"'}),"，或在 Dashboard「Skill 管理 → 投递设置」里改这个机器人的开关。"]}),`
`,(0,d.jsxs)(e.li,{children:["整台机器的默认值：",(0,d.jsx)(e.code,{children:"botmux skills injection [global|prompt|off|unset]"}),"，不带参数是查看当前值。"]}),`
`]}),`
`,(0,d.jsxs)(e.p,{children:["路由提示（告诉 AI 当前在哪个群、怎么回复）也按 CLI 走不同通道：Claude Code 和 Genius 用 ",(0,d.jsx)(e.code,{children:"--append-system-prompt"}),"，Grok 用 ",(0,d.jsx)(e.code,{children:"--rules"}),"，其余大多数 CLI 直接写进第一条消息。提示的语言跟你设置的语言一致。"]}),`
`,(0,d.jsxs)(e.h2,{id:"装自己的-skill",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#装自己的-skill",children:"#"}),"装自己的 Skill"]}),`
`,(0,d.jsx)(e.p,{children:"除了自带的，你可以把自己写的或社区的 Skill 装进 botmux，再分配给某几个机器人。"}),`
`,(0,d.jsxs)(e.p,{children:[(0,d.jsx)(e.strong,{children:"1. 安装"}),"（在跑 botmux 的机器上执行）"]}),`
`,(0,d.jsx)(d.Fragment,{children:(0,d.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,d.jsxs)(e.code,{children:[(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" skills"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ./my-skills"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"            # 本机目录"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" skills"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" owner/repo"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"             # GitHub 简写，也可以贴 GitHub 网页地址"})]}),`
`,(0,d.jsxs)(e.span,{className:"line",children:[(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"botmux"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" skills"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" https://git.example.com/team/skills.git"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --path"}),(0,d.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" skills/foo"})]})]})})}),`
`,(0,d.jsxs)(e.p,{children:["一个来源里有多个 Skill 时，用 ",(0,d.jsx)(e.code,{children:"--skill <名称>"})," 挑选，或 ",(0,d.jsx)(e.code,{children:"--all"})," 全装。",(0,d.jsx)(e.code,{children:"--ref"})," 指定分支或 tag。也可以直接把 ",(0,d.jsx)(e.code,{children:"npx skills add owner/repo"})," 这样的命令贴进来。"]}),`
`,(0,d.jsx)(e.p,{children:(0,d.jsx)(e.strong,{children:"2. 分配给机器人"})}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:["在飞书里对机器人发 ",(0,d.jsx)(e.code,{children:"/skills attach <名称>"}),"（需要 owner 权限），",(0,d.jsx)(e.code,{children:"/skills detach <名称>"})," 取消，",(0,d.jsx)(e.code,{children:"/skills"})," 查看当前状态。"]}),`
`,(0,d.jsx)(e.li,{children:"或者在 Dashboard「Skill 管理 → Bot 分配」里拖拽分配。"}),`
`]}),`
`,(0,d.jsxs)(e.p,{children:["分配后从",(0,d.jsx)(e.strong,{children:"新会话"}),"开始生效，CLI 自己原有的 Skill 照常可用。已在跑的会话要 ",(0,d.jsx)(e.code,{children:"/restart"})," 或新开会话。"]}),`
`,(0,d.jsx)(e.p,{children:(0,d.jsx)(e.strong,{children:"3. 日常维护"})}),`





























`,(0,d.jsxs)(e.table,{children:[(0,d.jsx)(e.thead,{children:(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.th,{children:"想做的事"}),(0,d.jsx)(e.th,{children:"命令"})]})}),(0,d.jsxs)(e.tbody,{children:[(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"看装了哪些"}),(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"botmux skills list"})})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"更新某个"}),(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"botmux skills update <名称>"})})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"删除"}),(0,d.jsxs)(e.td,{children:[(0,d.jsx)(e.code,{children:"botmux skills remove <名称>"}),"（还被机器人用着会提示，加 ",(0,d.jsx)(e.code,{children:"--force"})," 强删）"]})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"检查有没有损坏"}),(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"botmux skills doctor"})})]}),(0,d.jsxs)(e.tr,{children:[(0,d.jsx)(e.td,{children:"看某个机器人最终会拿到哪些 Skill"}),(0,d.jsx)(e.td,{children:(0,d.jsx)(e.code,{children:"botmux skills resolve --bot <名称>"})})]})]})]}),`
`,(0,d.jsxs)(e.p,{children:["想把一组 Skill 一起分给多个机器人，可以建「专项包」：Dashboard「Skill 管理 → 专项包」，或 ",(0,d.jsx)(e.code,{children:"botmux skills pack create ..."}),"。"]}),`
`,(0,d.jsx)(e.p,{children:"在 Dashboard「Skill 管理 → 投递设置」里还可以："}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:["选择是否读取工作区里的 Skill（项目里的 ",(0,d.jsx)(e.code,{children:".agents/skills"}),"、",(0,d.jsx)(e.code,{children:".botmux/skills"}),"）。"]}),`
`,(0,d.jsxs)(e.li,{children:["设置注入方式：",(0,d.jsx)(e.code,{children:"自动"}),"（能用 CLI 原生通道就用，不行就写进提示词）、",(0,d.jsx)(e.code,{children:"提示词"}),"（所有 CLI 都兼容）、",(0,d.jsx)(e.code,{children:"原生"}),"（只交给 CLI 自己的 Skill 机制）。"]}),`
`]}),`
`,(0,d.jsxs)(e.h2,{id:"改写自带的提示词和-skill",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#改写自带的提示词和-skill",children:"#"}),"改写自带的提示词和 Skill"]}),`
`,(0,d.jsxs)(e.p,{children:["觉得自带的 Skill 或提示词不合适，可以在 Dashboard「自定义」页里改写、停用某个内置 Skill，随时恢复出厂或回滚，也能导出 / 导入给别的机器用。下一个会话就生效，不用重启 daemon。命令行对应 ",(0,d.jsx)(e.code,{children:"botmux customize"}),"。"]}),`
`,(0,d.jsxs)(e.h2,{id:"命令怎么知道自己属于哪个会话",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#命令怎么知道自己属于哪个会话",children:"#"}),"命令怎么知道自己属于哪个会话"]}),`
`,(0,d.jsxs)(e.p,{children:["会话里的 ",(0,d.jsx)(e.code,{children:"botmux"})," 命令来自 ",(0,d.jsx)(e.code,{children:"~/.botmux/bin/botmux"}),"。daemon 每次启动都会自动维护它，所以版本总是和 daemon 一致，不需要另外安装。"]}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsx)(e.li,{children:"curl 安装：这个路径本身就是 botmux 二进制，daemon 不会改写它。"}),`
`,(0,d.jsx)(e.li,{children:"其它安装方式：这里是一个很薄的转发脚本，指向当前 daemon 用的那份 botmux。"}),`
`]}),`
`,(0,d.jsxs)(e.p,{children:["至于「属于哪个会话」：botmux 启动 CLI 时会按进程号记一个标记，",(0,d.jsx)(e.code,{children:"botmux"})," 命令沿着进程树往上找，就知道自己在哪个会话、哪一轮。如果进程脱离了进程树（比如用了 ",(0,d.jsx)(e.code,{children:"setsid"}),"、",(0,d.jsx)(e.code,{children:"nohup"})," 后台跑），读历史、发消息这类命令会改用环境变量 ",(0,d.jsx)(e.code,{children:"BOTMUX_SESSION_ID"})," 兜底；但 Workflow 的写操作等需要确认身份的命令会直接拒绝。所以尽量别让命令脱离进程树。"]}),`
`,(0,d.jsxs)(e.h2,{id:"为什么用-skill--cli而不是-mcp",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么用-skill--cli而不是-mcp",children:"#"}),"为什么用 Skill + CLI，而不是 MCP"]}),`
`,(0,d.jsxs)(e.ul,{children:[`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"启动快、省 token"}),"：CLI 启动不用做 MCP 握手，",(0,d.jsx)(e.code,{children:"botmux send"})," / ",(0,d.jsx)(e.code,{children:"history"})," 这些核心命令完全不依赖 MCP，也不占工具列表。只有插件真的提供了 MCP 服务、且对应 CLI 支持时，才会额外起 MCP。"]}),`
`,(0,d.jsxs)(e.li,{children:[(0,d.jsx)(e.strong,{children:"几乎所有 CLI 都能用"}),"：只要 CLI 能跑 shell 命令，",(0,d.jsx)(e.code,{children:"botmux"})," 命令就能用，Claude Code、Codex、Cursor、OpenCode、Antigravity 等都一样。"]}),`
`]}),`
`,(0,d.jsxs)(e.p,{children:["不过 Skill 这一层不是每个 CLI 都有：比如 Antigravity 只认插件包里的 ",(0,d.jsx)(e.code,{children:"SKILL.md"}),"，所以它只拿到路由提示，没有 Skill 清单。"]})]})}function n(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,d.jsx)(e,{...s,children:(0,d.jsx)(r,{...s})}):r(s)}n.__RSPRESS_PAGE_META={},n.__RSPRESS_PAGE_META["zh%2Fskill-cli.md"]={toc:[{id:"会话里能用哪些命令",text:"会话里能用哪些命令",depth:2},{id:"botmux-send每条都要先决定--谁",text:"`botmux send`：每条都要先决定 @ 谁",depth:2},{id:"不想让-ai-自己发",text:"不想让 AI 自己发？",depth:2},{id:"botmux-自带的-skill",text:"botmux 自带的 Skill",depth:2},{id:"skill-是怎么交给-cli-的",text:"Skill 是怎么交给 CLI 的",depth:2},{id:"装自己的-skill",text:"装自己的 Skill",depth:2},{id:"改写自带的提示词和-skill",text:"改写自带的提示词和 Skill",depth:2},{id:"命令怎么知道自己属于哪个会话",text:"命令怎么知道自己属于哪个会话",depth:2},{id:"为什么用-skill--cli而不是-mcp",text:"为什么用 Skill + CLI，而不是 MCP",depth:2}],title:"Skill + CLI 交互",headingTitle:"Skill + CLI 交互",frontmatter:{}},l.d(e,{},{default:n})}}]);