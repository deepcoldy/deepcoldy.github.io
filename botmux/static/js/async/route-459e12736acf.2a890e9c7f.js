"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["hm"],{iS(s,e,r){r.N(e);var n=r.r("A"),i=r.r("R");function l(s){let e={a:"a",blockquote:"blockquote",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"一键新建会话群",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#一键新建会话群",children:"#"}),"一键新建会话群"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.video,{src:"img/video-v4-multibot.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,n.jsxs)(e.p,{children:["想给一个项目或任务单独开一个干净的群？发 ",(0,n.jsx)(e.code,{children:"/group <群名>"}),"（简写 ",(0,n.jsx)(e.code,{children:"/g"}),"）就行。机器人会帮你："]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"新建一个飞书群，把你拉进去；"}),`
`,(0,n.jsx)(e.li,{children:"把群主转给你；"}),`
`,(0,n.jsx)(e.li,{children:"回你一张带加群链接的卡片。"}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["进群直接和机器人说话即可。",(0,n.jsx)(e.strong,{children:"整个群就是一个独立的 CLI 会话"}),"（会话 = 一个正在运行的 AI 编程 CLI 进程，比如 Claude Code、Codex）。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"/g"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 卡片竞态"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" bug"})]})})})}),`
`,(0,n.jsx)(e.p,{children:"回复大致是："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"✅ 已新建群「卡片竞态 bug」"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"👉 <加群链接>"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"直接在新群里开聊就行，整个群是一个独立的 CLI 会话。"})})]})})}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsxs)(e.p,{children:["建好群后",(0,n.jsx)(e.strong,{children:"不会自动开会话"}),"。你在新群里发出第一条消息时，会话才启动。想建群的同时直接开工，加 ",(0,n.jsx)(e.code,{children:"--start"}),"，见下文「建群并开工」。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"botmux 里有两种「会话群」，本页都会讲到："}),`

























`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{}),(0,n.jsxs)(e.th,{children:[(0,n.jsx)(e.code,{children:"/g"})," 建的群"]}),(0,n.jsx)(e.th,{children:"私聊专属群"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"怎么来的"}),(0,n.jsxs)(e.td,{children:["你在任意聊天里发 ",(0,n.jsx)(e.code,{children:"/g"})]}),(0,n.jsx)(e.td,{children:"开启后，私聊机器人的每条新消息自动建一个群"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"适合"}),(0,n.jsx)(e.td,{children:"手动为某个项目 / 任务开协作空间，可拉多个机器人"}),(0,n.jsx)(e.td,{children:"想让每次私聊提问都有独立的群，方便回看"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"详见"}),(0,n.jsxs)(e.td,{children:["下文「用 ",(0,n.jsx)(e.code,{children:"/g"})," 建群」"]}),(0,n.jsx)(e.td,{children:"下文「私聊专属群」"})]})]})]}),`
`,(0,n.jsxs)(e.h2,{id:"用-g-建群",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用-g-建群",children:"#"}),"用 ",(0,n.jsx)(e.code,{children:"/g"})," 建群"]}),`
`,(0,n.jsxs)(e.h3,{id:"群名和头像",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#群名和头像",children:"#"}),"群名和头像"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"写了群名"}),"：用你的群名，之后不会再改。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"带任务开工"}),"（",(0,n.jsx)(e.code,{children:"--start"}),"）：先取任务前 20 字作群名，再按任务自动生成短标题改名（见下文「建群并开工」）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"不写群名"}),"（只发 ",(0,n.jsx)(e.code,{children:"/g"}),"）：先用占位名「新会话 MM/DD HH:mm」。你在新群里发出第一条有内容的消息后，机器人会根据内容总结一个不超过 20 字的标题，自动改群名。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"头像"}),"：默认是 botmux logo 加渐变底色（十种配色里按群固定选一种）。加 ",(0,n.jsx)(e.code,{children:"--avatar name"})," 改用群名文字头像，",(0,n.jsx)(e.code,{children:"--avatar off"})," 保留飞书默认头像。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.img,{src:"/img/group-name-avatar.png",alt:"群名文字头像示例"}),`
`,(0,n.jsxs)(e.em,{children:[(0,n.jsx)(e.code,{children:"--avatar name"})," 生成的群名文字头像"]})]}),`
`,(0,n.jsx)(e.p,{children:"自动改名的几点说明："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"斜杠命令、只有图片/附件的消息、机器人发的消息，不作为起名依据。"}),`
`,(0,n.jsx)(e.li,{children:"你自己先手动改了群名，就以你的为准。"}),`
`,(0,n.jsx)(e.li,{children:"多个机器人的群里，只有建群的那个机器人负责起名。"}),`
`,(0,n.jsx)(e.li,{children:"起名失败时保留占位名，之后你再发消息时重试（两次重试分别至少间隔 30 秒、2 分钟），最多三轮。"}),`
`,(0,n.jsx)(e.li,{children:"AI 起名需要在本机单独跑一次 CLI，所以只在这些情况下生效：CLI 是 Claude Code、Codex、TRAE CLI（traex）、OpenCode、Antigravity、Grok、Pi 或 oh-my-pi；机器人没开文件沙盒；本机没启用设备凭证隔离；不是自定义启动方式；Codex 没用私有登录或实例池。其他情况保留占位名。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"带上多个机器人",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#带上多个机器人",children:"#"}),"带上多个机器人"]}),`
`,(0,n.jsxs)(e.p,{children:["在命令里 @ 几个机器人，它们会",(0,n.jsx)(e.strong,{children:"一起被拉进新群"}),"，由第一个被 @ 的机器人负责建群："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"@Claude"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" @Codex"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /g"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" review"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 群授权"})]})})})}),`
`,(0,n.jsx)(e.p,{children:"回复里会列出「🤖 群内机器人：Claude、Codex」。进群后 @ 谁，谁就干活。"}),`
`,(0,n.jsxs)(e.p,{children:["不想每次都 @，也可以用 ",(0,n.jsx)(e.code,{children:"--agents"})," 按名字或 app ID 指定，机器人不必在当前群里，但要在本机 ",(0,n.jsx)(e.code,{children:"bots.json"})," 里配置并已连上飞书："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"/g"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 项目讨论"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --agents"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Review,Build,Check"})]})})})}),`
`,(0,n.jsx)(e.p,{children:"名字不区分大小写。名字找不到或重名时会在建群前报错，重名请改用 app ID。"}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsxs)(e.p,{children:["如果你在本机设置了",(0,n.jsx)(e.a,{href:"/decision-board.html",children:"决策看板的管家"}),"，并且开了「拉新群时带上管家」，新群里有管家的 owner 时，管家也会被一起拉进来（不发言、不开会话）。只有你和一个机器人的群默认不带。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"全部参数",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#全部参数",children:"#"}),"全部参数"]}),`





























































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"参数"}),(0,n.jsx)(e.th,{children:"作用"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--agents A,B"})}),(0,n.jsx)(e.td,{children:"额外邀请这些机器人（显示名或 app ID，逗号分隔）；会替换默认名单"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--no-agents"})}),(0,n.jsx)(e.td,{children:"忽略默认邀请名单"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--tag <分组名>"})}),(0,n.jsx)(e.td,{children:"把新群放进你飞书侧边栏的某个消息分组（最多 60 字）"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--no-tag"})}),(0,n.jsx)(e.td,{children:"忽略默认分组"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--avatar logo|name|off"})}),(0,n.jsx)(e.td,{children:"头像：渐变 logo（默认）/ 群名文字 / 飞书默认"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--dir <目录>"})}),(0,n.jsx)(e.td,{children:"为新群绑定默认工作目录（新群任意本机机器人开会话时优先使用）"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--branch <分支>"})}),(0,n.jsxs)(e.td,{children:["基于 ",(0,n.jsx)(e.code,{children:"--dir"})," 仓库自动创建独立 git worktree 并绑定到新群"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--card"})}),(0,n.jsx)(e.td,{children:"弹出交互式建群卡片（可选目录、分支与群名；支持预填已传参数）"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--no-card"})}),(0,n.jsxs)(e.td,{children:["本次跳过建群卡片直接建群（覆盖机器人配置的 ",(0,n.jsx)(e.code,{children:'"card": true'}),"）"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--start"})}),(0,n.jsx)(e.td,{children:"本次把正文当任务，建群后在新群直接开工，见下文「建群并开工」"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--no-start"})}),(0,n.jsxs)(e.td,{children:["本次只建群不开工（覆盖机器人配置的 ",(0,n.jsx)(e.code,{children:'"autoStart": true'}),"）"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--role-profile <id>"})}),(0,n.jsxs)(e.td,{children:["建群后给群里的机器人套用一套",(0,n.jsx)(e.a,{href:"/roles.html",children:"角色配置集"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"--"})}),(0,n.jsxs)(e.td,{children:["选项结束符：它后面的内容都算群名，适合群名里本身带 ",(0,n.jsx)(e.code,{children:"--tag"})," 这类字样"]})]})]})]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"/g"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 项目讨论"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --agents"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Review,Build"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --tag"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 项目群"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --avatar"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" name"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"/g"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Project"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" work"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --tag"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Project work"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"/g"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --avatar"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" off"})]})]})})}),`
`,(0,n.jsx)(e.p,{children:"补充说明："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["选项值可以用 ",(0,n.jsx)(e.code,{children:"--tag=项目群"})," 或 ",(0,n.jsx)(e.code,{children:"--tag 项目群"}),"，带空格用引号。"]}),`
`,(0,n.jsx)(e.li,{children:"缺值、值不合法、同一选项写两次，都会在建群前报错，不会建出一个错的群。"}),`
`,(0,n.jsxs)(e.li,{children:["不认识的 ",(0,n.jsx)(e.code,{children:"--xxx"})," 不报错，会原样留在群名里。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--tag"})," 是",(0,n.jsx)(e.strong,{children:"你个人侧边栏的消息分组"}),"，不是企业共享的群标签。第一次用需要授权：在和该机器人的聊天里发 ",(0,n.jsx)(e.code,{children:"/login tags"}),"，点链接确认。没授权时群照样建好，回执里会提示。"]}),`
`,(0,n.jsx)(e.li,{children:"邀请机器人、设置分组或头像失败，都只在回执里单独提示，不影响已建好的群。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"建群并开工",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#建群并开工",children:"#"}),"建群并开工"]}),`
`,(0,n.jsxs)(e.p,{children:["加 ",(0,n.jsx)(e.code,{children:"--start"})," 后，",(0,n.jsx)(e.code,{children:"/g"})," 后面的正文就是",(0,n.jsx)(e.strong,{children:"任务"}),"（可以多行）："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"/g"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --start"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 排查购物车价格展示错误，先看最近一次发布"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"@Claude"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" @Codex"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /g"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --start"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 给结算页加埋点"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["也可以引用一条消息后只发 ",(0,n.jsx)(e.code,{children:"/g --start"}),"，任务就是被引用的那条消息。"]}),`
`,(0,n.jsxs)(e.p,{children:["想让某个机器人的 ",(0,n.jsx)(e.code,{children:"/g"})," 默认就带任务开工，给它设 ",(0,n.jsx)(e.code,{children:'"autoStart": true'}),"（见下一节），之后不用每次写 ",(0,n.jsx)(e.code,{children:"--start"}),"；个别时候只想建群，加 ",(0,n.jsx)(e.code,{children:"--no-start"}),"。多 bot 时由首个 @ 的 bot 担任 creator，多行命令是否识别也只按 creator 的共享配置判断，其余 bot 的 ",(0,n.jsx)(e.code,{children:"autoStart"})," 不会让判定分叉。"]}),`
`,(0,n.jsxs)(e.p,{children:["选项（",(0,n.jsx)(e.code,{children:"--start"}),"、",(0,n.jsx)(e.code,{children:"--tag"})," 等）只认第一行，第二行起原样当任务；第一行的任务里本身带 ",(0,n.jsx)(e.code,{children:"--tag"})," 这类字样时，在任务前加 ",(0,n.jsx)(e.code,{children:"--"}),"，如 ",(0,n.jsx)(e.code,{children:"/g --start -- npm publish --tag canary"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:"建群之后："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"群名先取任务前 20 字，随后按任务让机器人自己的 CLI 生成短标题并改名（CLI 不支持一次性调用或开了沙箱时保留前 20 字）；"}),`
`,(0,n.jsx)(e.li,{children:"被引用的消息、带附件的命令消息会转发进新群；"}),`
`,(0,n.jsxs)(e.li,{children:["建群的机器人在新群开一个",(0,n.jsx)(e.strong,{children:"全新会话"}),"并直接开工，首轮输入是你的原话加来源定位（来源群、消息、话题、引用），不带原会话上下文，机器人按定位自己去看原文；"]}),`
`,(0,n.jsx)(e.li,{children:"群里的本机机器人之间互相 @ 免审批（只授对话权限），方便分工协作；"}),`
`,(0,n.jsx)(e.li,{children:"原位置收到回执：群链接，以及开工失败、转发失败、授权失败等提示。群建好后的任何一步失败都不会撤掉群。"}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["首轮的开工引导语可以在 Dashboard 的 ",(0,n.jsx)(e.strong,{children:"自定义"})," 页「会话开始 → /g 任务群开工」里改。"]}),`
`,(0,n.jsxs)(e.h3,{id:"套用角色配置集",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#套用角色配置集",children:"#"}),"套用角色配置集"]}),`
`,(0,n.jsxs)(e.p,{children:["如果你在",(0,n.jsx)(e.a,{href:"/roles.html",children:"角色配置集（Role Profile）"}),"里维护了一套可复用的协作人设，建群时加 ",(0,n.jsx)(e.code,{children:"--role-profile"}),"："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"@Claude"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" @Codex"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /g"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --role-profile"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" collab-main"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" review"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 群授权"})]})})})}),`
`,(0,n.jsxs)(e.p,{children:["建群成功后，建群的机器人先给自己套上对应角色，再在新群里发一条 ",(0,n.jsx)(e.code,{children:"@Codex /role profile apply collab-main --quiet"}),"，让其他机器人各自套用。某个机器人在配置集里没有对应条目也没关系，它会继续用默认角色。"]}),`
`,(0,n.jsxs)(e.h3,{id:"给机器人设默认值",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#给机器人设默认值",children:"#"}),"给机器人设默认值"]}),`
`,(0,n.jsxs)(e.p,{children:["如果团队总是同一组机器人、同一个分组，可以给机器人配默认值，以后只发 ",(0,n.jsx)(e.code,{children:"/g"})," 就行。在对应机器人的 ",(0,n.jsx)(e.code,{children:"bots.json"})," 条目里写："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "groupCreation"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "agents"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"cli_review_app"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_build_app"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "tag"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "项目群"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "avatar"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "name"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "autoStart"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "card"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(e.p,{children:["也可以在飞书里发 ",(0,n.jsx)(e.code,{children:"/botconfig set groupCreation <JSON>"})," 修改，",(0,n.jsx)(e.code,{children:"/botconfig unset groupCreation"})," 恢复默认。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"命令里写的参数优先于默认值。"}),`
`,(0,n.jsxs)(e.li,{children:["配了默认名单后，只 @ 其中一个机器人发 ",(0,n.jsx)(e.code,{children:"/g"}),"，也会把整组机器人都拉进来（自动去重）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"--no-agents"}),"、",(0,n.jsx)(e.code,{children:"--no-tag"}),"、",(0,n.jsx)(e.code,{children:"--avatar off"})," 只去掉默认值，不会踢掉你明确 @ 的机器人。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"autoStart"})," 默认 ",(0,n.jsx)(e.code,{children:"false"}),"：",(0,n.jsx)(e.code,{children:"/g"})," 后面的正文只作群名；设成 ",(0,n.jsx)(e.code,{children:"true"})," 则按任务处理并自动开工（单次可用 ",(0,n.jsx)(e.code,{children:"--no-start"})," 关掉）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"card"})," 默认 ",(0,n.jsx)(e.code,{children:"false"}),"：裸 ",(0,n.jsx)(e.code,{children:"/g"})," 直接建群并按首条消息自动起名；设成 ",(0,n.jsx)(e.code,{children:"true"})," 后裸 ",(0,n.jsx)(e.code,{children:"/g"})," 弹出建群卡片选目录与分支（单次可用 ",(0,n.jsx)(e.code,{children:"--no-card"})," 跳过，未开启时可用 ",(0,n.jsx)(e.code,{children:"--card"})," 单次弹出）。"]}),`
`,(0,n.jsxs)(e.li,{children:["没配 ",(0,n.jsx)(e.code,{children:"groupCreation"})," 也没传参数时，只有当前机器人和你 @ 的机器人入群。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"在已有群里补齐机器人",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在已有群里补齐机器人",children:"#"}),"在已有群里补齐机器人"]}),`
`,(0,n.jsxs)(e.p,{children:["每个机器人可在自己的 ",(0,n.jsx)(e.code,{children:"bots.json"})," 条目中配置独立的邀请名单："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "inviteConfig"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "agents"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"cli_review_app"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "cli_build_app"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(e.p,{children:["也可以发 ",(0,n.jsx)(e.code,{children:'@机器人 /botconfig set inviteConfig {"agents":["Review","Build"]}'})," 即时保存，",(0,n.jsx)(e.code,{children:"@机器人 /botconfig unset inviteConfig"})," 清空。该配置与 ",(0,n.jsx)(e.code,{children:"/g"})," 的 ",(0,n.jsx)(e.code,{children:"groupCreation"})," 独立，不会自动继承或迁移建群名单。"]}),`
`,(0,n.jsxs)(e.p,{children:["群内的 Bot 管理员发 ",(0,n.jsx)(e.code,{children:"@机器人 /invite all"})," 时，才按该机器人的 ",(0,n.jsx)(e.code,{children:"inviteConfig.agents"})," 补齐成员。名称和 App ID 与 ",(0,n.jsx)(e.code,{children:"/g"})," 使用同样的解析规则，目标须是本部署已配置的飞书机器人。同一 App ID 只邀请一次，当前机器人及已在群内的机器人会跳过；名称不明或有歧义、成员状态无法确认时，整份名单不执行邀请。名单为空时提示先配置，部分邀请失败后可重发命令补齐剩余成员。"]}),`
`,(0,n.jsxs)(e.p,{children:["不带参数的 ",(0,n.jsx)(e.code,{children:"@机器人 /invite"})," 仍只显示用法。",(0,n.jsx)(e.code,{children:"@机器人 /invite @目标"})," 和 ",(0,n.jsx)(e.code,{children:"/invite --app cli_xxx"})," 继续只处理指定目标，不读取默认名单。",(0,n.jsx)(e.code,{children:"all"})," 不能与显式目标混用；邀请不会修改群名、分组或头像。"]}),`
`,(0,n.jsxs)(e.p,{children:["执行期间撤销管理员权限或修改、清空默认名单，会停止尚未发出的邀请；已完成的邀请保留。确认权限和名单后，可以重新执行 ",(0,n.jsx)(e.code,{children:"/invite all"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"在-dashboard-里建群",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-dashboard-里建群",children:"#"}),"在 Dashboard 里建群"]}),`
`,(0,n.jsxs)(e.p,{children:["不想敲命令的话，打开 ",(0,n.jsx)(e.code,{children:"botmux dashboard"})," 的 ",(0,n.jsx)(e.strong,{children:"群组管理"})," 页，点「新建群聊」："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"勾选要拉进群的机器人（Dashboard 会自动选一个在线的机器人来建群）；"}),`
`,(0,n.jsx)(e.li,{children:"填群名；"}),`
`,(0,n.jsx)(e.li,{children:"可选「绑定目录」：新话题直接在这个目录启动 CLI，不再弹选仓卡片；"}),`
`,(0,n.jsx)(e.li,{children:"可选飞书标签（侧边栏消息分组）。"}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["已有的群可以点「",(0,n.jsx)(e.strong,{children:"复制为新群"}),"」：自动预选源群里的机器人和绑定目录，还能勾选「同时复制群角色」。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.img,{src:"/img/groups-clone-chat.png",alt:"Dashboard 复制为新群"}),`
`,(0,n.jsx)(e.em,{children:"「复制为新群」：预选源群的机器人、绑定目录，可选复制群角色"})]}),`
`,(0,n.jsx)(e.p,{children:"点某个群的「管理」打开详情，「退群 / 解散」页签里可以让选中的机器人退群，或解散群聊。解散只在群里的机器人是群主时才会成功，否则建议让机器人退群。"}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.img,{src:"/img/groups-manage-danger.png",alt:"Dashboard 退群与解散"}),`
`,(0,n.jsx)(e.em,{children:"群详情的「退群 / 解散」页签"})]}),`
`,(0,n.jsxs)(e.p,{children:["群组页顶部可以在「普通群 / 会话群」之间切换，会话群列表默认按最近活跃排序，也可改按创建时间。更多见 ",(0,n.jsx)(e.a,{href:"/dashboard.html",children:"Dashboard 管控面"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"私聊专属群",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#私聊专属群",children:"#"}),"私聊专属群"]}),`
`,(0,n.jsxs)(e.p,{children:["开启后，你私聊机器人发的",(0,n.jsx)(e.strong,{children:"每条新消息"}),"，都会自动建一个只有你和这个机器人的群来承载这次对话，私聊里会收到一条带群链接的回执。"]}),`
`,(0,n.jsxs)(e.h3,{id:"怎么开启",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#怎么开启",children:"#"}),"怎么开启"]}),`
`,(0,n.jsx)(e.p,{children:"两种方式任选："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["Dashboard → ",(0,n.jsx)(e.strong,{children:"Bot 配置"})," → 会话 → 会话模式 → 私聊选「",(0,n.jsx)(e.strong,{children:"每条消息建专属群"}),"」；"]}),`
`,(0,n.jsxs)(e.li,{children:["在飞书里发 ",(0,n.jsx)(e.code,{children:"/botconfig set p2pMode group"}),"（",(0,n.jsx)(e.code,{children:"/botconfig unset p2pMode"})," 改回默认的「连续单聊」）。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["会话 ",(0,n.jsx)(e.code,{children:"/close"})," 之后，群会保留；再在群里发消息会开一个新会话，想接着之前的会话用 ",(0,n.jsx)(e.code,{children:"/resume"}),"。"]}),`
`,(0,n.jsxs)(e.h3,{id:"群名怎么起",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#群名怎么起",children:"#"}),"群名怎么起"]}),`
`,(0,n.jsxs)(e.p,{children:["私聊选了「每条消息建专属群」后，下方会多出 ",(0,n.jsx)(e.strong,{children:"专属群命名方式"}),"，在这里选："]}),`





















`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"选项"}),(0,n.jsx)(e.th,{children:"效果"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"AI 摘要（默认）"}),(0,n.jsx)(e.td,{children:"先用首条消息的截断内容占位，再生成一个简短标题改群名"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"复用 Agent 会话标题"}),(0,n.jsx)(e.td,{children:"直接用 CLI 自己给会话起的标题，不额外调用模型；标题还没出来时保留占位名"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"仅截断原文"}),(0,n.jsx)(e.td,{children:"只用首条消息的截断内容当群名，不再改"})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:["也可以写在对应机器人的 ",(0,n.jsx)(e.code,{children:"bots.json"})," 里："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sessionGroup"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "naming"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"mode"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "session-title"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "maxLen"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 20"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"mode"})," 可选 ",(0,n.jsx)(e.code,{children:"ai-summary"})," / ",(0,n.jsx)(e.code,{children:"session-title"})," / ",(0,n.jsx)(e.code,{children:"truncate"}),"，",(0,n.jsx)(e.code,{children:"maxLen"})," 是标题最大字数（默认 20）。"]}),`
`,(0,n.jsx)(e.p,{children:"几点说明："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"群名只自动起一次，之后会话标题再变也不跟着改；你手动改过群名就不会被覆盖。"}),`
`,(0,n.jsx)(e.li,{children:"「复用 Agent 会话标题」可读取 Codex 和本机 Antigravity 的原生会话标题，也接受通过 BotMux 发布的会话标题，包括在 Dashboard 或会话中手动设置的标题。"}),`
`,(0,n.jsxs)(e.li,{children:["Codex 做 AI 摘要时用的是隔离的轻量调用：固定 low 推理，不加载你的 hooks、插件、MCP 和项目指令，只沿用登录凭证和模型网关设置。可在「",(0,n.jsx)(e.strong,{children:"摘要模型（Codex）"}),"」填一个账号可用的轻量模型（bots.json 里是 ",(0,n.jsx)(e.code,{children:"naming.model"}),"），留空沿用机器人的模型。这个设置只影响起群名，不影响对话。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"关闭后切换标签",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关闭后切换标签",children:"#"}),"关闭后切换标签"]}),`
`,(0,n.jsxs)(e.p,{children:["专属群默认会放进你侧边栏的一个消息分组（如「XX会话」）。想让关掉的会话自动挪到另一个分组（比如「已关闭」），在 Dashboard「Bot 配置 → 会话 → 会话模式 → 私聊」下方的 ",(0,n.jsx)(e.strong,{children:"关闭后标签名"})," 里填一个名字（私聊选了「每条消息建专属群」才会显示）。留空就不切换。"]}),`
`,(0,n.jsxs)(e.p,{children:["对应的 ",(0,n.jsx)(e.code,{children:"bots.json"})," 写法："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "p2pMode"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "group"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "sessionGroup"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "tag"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "mode"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "feed-group"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "name"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "进行中"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "closedName"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "已关闭"'})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsx)(e.p,{children:"规则："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["只有 ",(0,n.jsx)(e.code,{children:"/close"}),"（或关闭卡片上的按钮）",(0,n.jsx)(e.strong,{children:"成功关闭"}),"后才会切换。",(0,n.jsx)(e.code,{children:"/stop"}),"、关闭失败、崩溃、后台清理都不会触发。"]}),`
`,(0,n.jsx)(e.li,{children:"先加入新分组，再从原分组移出；分组不存在会自动创建，同名会复用。群和聊天记录都不受影响。"}),`
`,(0,n.jsxs)(e.li,{children:["只支持个人消息分组（",(0,n.jsx)(e.code,{children:"feed-group"}),"），用的是建群用户的授权；没授权时发 ",(0,n.jsx)(e.code,{children:"/login tags"})," 补上。"]}),`
`,(0,n.jsx)(e.li,{children:"切换在后台进行，失败会单独提示。"}),`
`,(0,n.jsx)(e.li,{children:"恢复会话不会自动移回原分组；清空「关闭后标签名」即可关掉这个功能，已有的群不会被批量迁移。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"解散专属群dismiss",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解散专属群dismiss",children:"#"}),"解散专属群：",(0,n.jsx)(e.code,{children:"/dismiss"})]}),`
`,(0,n.jsxs)(e.p,{children:["想把整个群也删掉？在专属群顶层发 ",(0,n.jsx)(e.code,{children:"/dismiss"}),"。机器人会回一张确认卡片，列出："]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"要关闭的本群会话（包括本机其他机器人在这个群里的会话）；"}),`
`,(0,n.jsx)(e.li,{children:"解散这个飞书群（所有成员都看不到了，不可撤销）；"}),`
`,(0,n.jsx)(e.li,{children:"移除会话群登记（之后恢复这些会话也不会重建原群）。"}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["点「",(0,n.jsx)(e.strong,{children:"确认解散"}),"」后执行。成功后群直接消失，结果通过私聊卡片通知你；卡片上还会列出这些会话用过的 worktree，可以一键清理（等同 ",(0,n.jsx)(e.code,{children:"git worktree remove --force"}),"，未提交的改动会丢失，分支和已提交内容保留）。不点就一直保留。"]}),`
`,(0,n.jsx)(e.p,{children:"限制和注意："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"只有建群的人本人、并且有机器人操作权限才能执行。"}),`
`,(0,n.jsxs)(e.li,{children:["机器人需要是群主，或是建群者并有 ",(0,n.jsx)(e.code,{children:"im:chat:operate_as_owner"})," 权限。"]}),`
`,(0,n.jsx)(e.li,{children:"在专属群里只能在群顶层发，子话题里不支持；私聊不支持。普通群见下文。"}),`
`,(0,n.jsxs)(e.li,{children:["以下情况会停下、不解散群，并在群里说明原因：群里有 ",(0,n.jsx)(e.code,{children:"/adopt"})," 接入的共享会话（先 ",(0,n.jsx)(e.code,{children:"/detach"}),"）、本机其他机器人不在线、会话没能安全关闭、确认期间又出现了新会话。"]}),`
`,(0,n.jsxs)(e.li,{children:["解散失败时，已关闭的会话保持关闭，可以再发一次 ",(0,n.jsx)(e.code,{children:"/dismiss"})," 重试。"]}),`
`,(0,n.jsxs)(e.li,{children:["代码和 worktree 默认不删。只想结束会话、保留群聊，用 ",(0,n.jsx)(e.code,{children:"/close"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"普通群和话题群",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#普通群和话题群",children:"#"}),"普通群和话题群"]}),`
`,(0,n.jsxs)(e.p,{children:["不是从私聊开出来的群（普通群、话题群）也能发 ",(0,n.jsx)(e.code,{children:"/dismiss"}),"，在任何话题里发都行，但要同时满足："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"发送人有机器人操作权限；"}),`
`,(0,n.jsx)(e.li,{children:"机器人是群主，并且群里只有它一个机器人。飞书没法事先确认其它情况下能不能解散，所以不满足时机器人直接回复没有权限，一个会话都不关。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"确认卡片列出本群里本机所有机器人的会话（话题群里每个话题的会话都在内），并说明会解散整个群、群里所有人都受影响。确认后先关闭这些会话，全部关干净才解散群，结果同样私聊通知你。中途停下的情况和上面一样。"}),`
`,(0,n.jsxs)(e.h2,{id:"用户进新群时自动带上机器人",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户进新群时自动带上机器人",children:"#"}),"用户进新群时自动带上机器人"]}),`
`,(0,n.jsxs)(e.p,{children:["每个 Bot 的 ",(0,n.jsx)(e.code,{children:"ownerGroupFollow"})," 默认关闭。开启后，机器人用主人本人的用户授权检查新加入的群，默认每 60 秒一次；第一次完整扫描只记录已有群，之后才邀请机器人加入新群。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:'@机器人 /botconfig set ownerGroupFollow {"enabled":true,"excludeChatIds":["oc_example"]}'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"@机器人 /botconfig unset ownerGroupFollow"})})]})})}),`
`,(0,n.jsxs)(e.p,{children:["开关位于 Dashboard「Bot 默认设置 → 常用 → 工作目录」。需要主人授权获取群列表、添加群成员及持续访问，可使用 ",(0,n.jsx)(e.code,{children:"/login --scope im:chat:read im:chat.members:write_only offline_access"}),"；应用也需开通对应用户权限。已有平台授权按本 Bot 的凭据策略复用。"]}),`
`,(0,n.jsx)(e.p,{children:"排除群不邀请，机器人被移出后不再补拉；关闭后重新开启只建立新基线。群邀请权限和外部群能力限制仍然适用，失败会私聊提示主人。此功能是定期检查，不能保证捕获两次扫描之间短暂的进群再退群。"})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["zh%2Fgroup.md"]={toc:[{id:"用-g-建群",text:"用 `/g` 建群",depth:2},{id:"群名和头像",text:"群名和头像",depth:3},{id:"带上多个机器人",text:"带上多个机器人",depth:3},{id:"全部参数",text:"全部参数",depth:3},{id:"建群并开工",text:"建群并开工",depth:3},{id:"套用角色配置集",text:"套用角色配置集",depth:3},{id:"给机器人设默认值",text:"给机器人设默认值",depth:3},{id:"在已有群里补齐机器人",text:"在已有群里补齐机器人",depth:3},{id:"在-dashboard-里建群",text:"在 Dashboard 里建群",depth:2},{id:"私聊专属群",text:"私聊专属群",depth:2},{id:"怎么开启",text:"怎么开启",depth:3},{id:"群名怎么起",text:"群名怎么起",depth:3},{id:"关闭后切换标签",text:"关闭后切换标签",depth:3},{id:"解散专属群dismiss",text:"解散专属群：`/dismiss`",depth:3},{id:"普通群和话题群",text:"普通群和话题群",depth:4},{id:"用户进新群时自动带上机器人",text:"用户进新群时自动带上机器人",depth:2}],title:"一键新建会话群",headingTitle:"一键新建会话群",frontmatter:{}},r.d(e,{},{default:c})}}]);