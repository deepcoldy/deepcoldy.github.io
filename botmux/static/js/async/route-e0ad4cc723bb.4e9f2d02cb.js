"use strict";(self.rspackChunkbotmux_docs=self.rspackChunkbotmux_docs||[]).push([["4i"],{sm(s,e,r){r.N(e);var n=r.r("A"),l=r.r("R");function i(s){let e={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",video:"video",...l.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"oncall-模式",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#oncall-模式",children:"#"}),"Oncall 模式"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.video,{src:"img/video-v6-oncall-voice.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,n.jsxs)(e.p,{children:["把机器人拉进值班群、报警群或答疑群，给它绑定一个项目目录。之后群里",(0,n.jsx)(e.strong,{children:"任何成员"}),"都能直接 @ 它提问，不用选仓库，也不用先申请授权，机器人会在这个目录里回答。"]}),`
`,(0,n.jsx)(e.p,{children:"适合「人多、随时问、问的都是同一个项目」的群：值班群、报警群、跨团队答疑群。"}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"把 bot 拉进群，不等于放开对话。"})," 只有绑定 oncall 之后（或用裸 ",(0,n.jsx)(e.code,{children:"/grant"})," 整群放开），群里所有人才能和它对话。没绑也没授权时，名单外的人 @ 它会被拦下，并弹出授权申请卡。详见",(0,n.jsx)(e.a,{href:"/permissions.html#%E5%85%A5%E7%BE%A4%E4%B8%8D%E7%AD%89%E4%BA%8E%E6%8E%88%E6%9D%83",children:"权限与授权 · 入群不等于授权"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"开启后有什么变化",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开启后有什么变化",children:"#"}),"开启后有什么变化"]}),`






























`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{}),(0,n.jsx)(e.th,{children:"绑定前"}),(0,n.jsx)(e.th,{children:"绑定后"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"谁能 @ 机器人对话"}),(0,n.jsxs)(e.td,{children:["只有 owner、管理员（",(0,n.jsx)(e.code,{children:"allowedUsers"}),"）和被授权的人"]}),(0,n.jsxs)(e.td,{children:["群里",(0,n.jsx)(e.strong,{children:"所有人"}),"，包括群里的其它机器人"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"消息额度"}),(0,n.jsx)(e.td,{children:"授权卡放进来的访客有额度限制"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.strong,{children:"不限额"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"新话题从哪个目录开始"}),(0,n.jsx)(e.td,{children:"弹仓库选择卡，或用 Bot 的默认目录"}),(0,n.jsx)(e.td,{children:"直接进入绑定目录"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:["谁能改会话状态（",(0,n.jsx)(e.code,{children:"/cd"}),"、",(0,n.jsx)(e.code,{children:"/restart"}),"、",(0,n.jsx)(e.code,{children:"/close"}),"、点卡片按钮）"]}),(0,n.jsx)(e.td,{children:"owner / 管理员；话题发起人可以关闭自己发起的会话"}),(0,n.jsx)(e.td,{children:"同左"})]})]})]}),`
`,(0,n.jsxs)(e.p,{children:["绑定",(0,n.jsx)(e.strong,{children:"按 bot 计"}),"：一个群里有好几个机器人时，只有绑定过的那个会对全群开放。"]}),`
`,(0,n.jsxs)(e.h2,{id:"怎么开启三选一",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#怎么开启三选一",children:"#"}),"怎么开启（三选一）"]}),`





















`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"想要…"}),(0,n.jsx)(e.th,{children:"用这个"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"在某个群里马上用起来"}),(0,n.jsxs)(e.td,{children:["方式一：群里发 ",(0,n.jsx)(e.code,{children:"/oncall bind"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"在网页上逐个群开"}),(0,n.jsx)(e.td,{children:"方式二：Dashboard「群组管理」"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"让这个 bot 进的每个群都自动开"}),(0,n.jsx)(e.td,{children:"方式三：Dashboard「Bot 配置」"})]})]})]}),`
`,(0,n.jsxs)(e.h3,{id:"方式一群里发命令",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#方式一群里发命令",children:"#"}),"方式一：群里发命令"]}),`
`,(0,n.jsx)(e.p,{children:"在群里 @ 机器人发一句："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsx)(e.code,{children:(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"/oncall bind ~/projects/your-service"})})})})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["只绑当前被 @ 的这个 bot。想一次绑多个：",(0,n.jsx)(e.code,{children:"@bot1 @bot2 /oncall bind <目录>"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"目录不存在时会自动创建。"}),`
`,(0,n.jsxs)(e.li,{children:["需要操作权（owner / ",(0,n.jsx)(e.code,{children:"allowedUsers"}),"）。"]}),`
`,(0,n.jsxs)(e.li,{children:["绑定后，本群",(0,n.jsx)(e.strong,{children:"下一个新话题"}),"起就直接用这个目录。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"方式二dashboard群组管理按群开启",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#方式二dashboard群组管理按群开启",children:"#"}),"方式二：Dashboard「群组管理」按群开启"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["打开 Dashboard 的「",(0,n.jsx)(e.strong,{children:"群组管理"}),"」页，找到这个群，点「",(0,n.jsx)(e.strong,{children:"管理"}),"」。"]}),`
`,(0,n.jsxs)(e.li,{children:["切到「",(0,n.jsx)(e.strong,{children:"机器人设置"}),"」标签，在左侧选中要开的机器人。"]}),`
`,(0,n.jsxs)(e.li,{children:["在「",(0,n.jsx)(e.strong,{children:"Oncall 模式"}),"」一栏点「",(0,n.jsx)(e.strong,{children:"启用"}),"」，填上工作目录，点「",(0,n.jsx)(e.strong,{children:"保存"}),"」。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"只影响这一个群里的这一个机器人。这里填的目录必须已经存在。取消「启用」再保存就是解绑。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/img/oncall-group-manage-bots.png",alt:"群组管理 · 机器人设置里的 Oncall 模式"})}),`
`,(0,n.jsxs)(e.h3,{id:"方式三dashboardbot-配置所有群自动开启",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#方式三dashboardbot-配置所有群自动开启",children:"#"}),"方式三：Dashboard「Bot 配置」所有群自动开启"]}),`
`,(0,n.jsxs)(e.p,{children:["打开「",(0,n.jsx)(e.strong,{children:"Bot 配置"}),"」页，选中机器人，在「",(0,n.jsx)(e.strong,{children:"默认工作目录"}),"」里选「",(0,n.jsx)(e.strong,{children:"Oncall 值班模式"}),"」，填一个目录，点「",(0,n.jsx)(e.strong,{children:"保存"}),"」。"]}),`
`,(0,n.jsx)(e.p,{children:"这个区块是三选一："}),`





















`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"选项"}),(0,n.jsx)(e.th,{children:"效果"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"每次手动选仓库（默认）"}),(0,n.jsx)(e.td,{children:"新会话先在飞书里弹仓库选择卡"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"固定进默认目录"}),(0,n.jsx)(e.td,{children:"新会话直接进这个目录，权限不变"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.strong,{children:"Oncall 值班模式"})}),(0,n.jsx)(e.td,{children:"群自动绑定到这个目录，并对全群开放对话"})]})]})]}),`
`,(0,n.jsx)(e.p,{children:"选了 Oncall 值班模式之后："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"自动绑定的时机"}),"：机器人在某个群里第一次收到消息时，如果这个群还没绑定，就自动绑到这个目录。新群、老群都一样，绑定发生在权限判断之前，所以第一个开口的人（或报警机器人）不会被弹授权卡。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"已经绑定的群不会被改"}),"，不管是手动绑的还是别的 bot 绑的。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.strong,{children:["解绑过的群（",(0,n.jsx)(e.code,{children:"/oncall unbind"})," 或在 Dashboard 里取消启用），不会再被自动绑回去。"]})," 想重新绑，在群里发 ",(0,n.jsx)(e.code,{children:"/oncall bind <目录>"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"私聊和其它会话也用这个目录"}),"：这个 bot 的私聊、话题等新会话，也会默认从这里开始（但私聊不会因此对所有人开放）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"切回另外两个选项时"}),"，之前自动绑上、且仍指向这个目录的群会一起解绑；你手动绑到其它目录的群保留不动。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"机器人卡片上会显示「当前绑定 N 个群 · 自动绑定过 M 个群」。「自动绑定过」是自动绑定名单的大小，不是当前绑定数：解绑过、或切换模式时被释放的群也算在里面，这些群都不会再被自动绑定。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/img/oncall-bot-chat-counts-zh.png",alt:"Bot 配置里的 oncall 绑定计数"})}),`
`,(0,n.jsxs)(e.h2,{id:"命令",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#命令",children:"#"}),"命令"]}),`





















`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"命令"}),(0,n.jsx)(e.th,{children:"作用"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"/oncall bind <目录>"})}),(0,n.jsxs)(e.td,{children:["把当前 bot 在本群绑到这个目录；已绑定时改成新目录。多个 bot：",(0,n.jsx)(e.code,{children:"@bot1 @bot2 /oncall bind <目录>"})]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"/oncall unbind"})}),(0,n.jsx)(e.td,{children:"解除当前 bot 在本群的绑定，之后新话题恢复仓库选择卡"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"/oncall status"})}),(0,n.jsxs)(e.td,{children:["查看当前 bot 在本群绑的目录（只发 ",(0,n.jsx)(e.code,{children:"/oncall"})," 也一样）"]})]})]})]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["子命令也可以写中文：",(0,n.jsx)(e.code,{children:"绑定"}),"、",(0,n.jsx)(e.code,{children:"解绑"}),"、",(0,n.jsx)(e.code,{children:"状态"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"三条命令都要在群里用，都需要操作权。"}),`
`,(0,n.jsxs)(e.li,{children:["私聊专属群（私聊时自动建出的会话群）的绑定由机器人建群时写好，不支持用 ",(0,n.jsx)(e.code,{children:"/oncall"})," 改。用 ",(0,n.jsx)(e.code,{children:"/g"})," 建的群不受此限，可以正常用 ",(0,n.jsx)(e.code,{children:"/oncall"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["绑定后在会话里用 ",(0,n.jsx)(e.code,{children:"/cd <目录>"})," 换目录，仍然保持 oncall 模式。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"权限怎么分",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#权限怎么分",children:"#"}),"权限怎么分"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"对话"}),"：群里所有人都能问问题、查日志、读代码，不限额。被拉黑（",(0,n.jsx)(e.code,{children:"blockedUsers"}),"）的人依然会被拦。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"管理"}),"：切目录、重启、点流式卡片按钮，仍然只有 owner / 管理员能做，防止群成员误操作把会话搞乱。关闭除外：话题是谁发起的，谁就能点「❌ 关闭会话」收尾（",(0,n.jsx)(e.code,{children:"/close"})," 命令仍要操作权）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"想给群成员开放个别低风险命令"}),"：在「Bot 配置」里把命令加进「canTalk 可用的 daemon 命令」（对应 ",(0,n.jsx)(e.code,{children:"bots.json"})," 的 ",(0,n.jsx)(e.code,{children:"canTalkDaemonCommands"}),"），比如 ",(0,n.jsx)(e.code,{children:"/status /help"}),"。",(0,n.jsx)(e.code,{children:"/cd"}),"、",(0,n.jsx)(e.code,{children:"/restart"})," 这类会改状态的命令不建议放开。"]}),`
`]}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsxs)(e.p,{children:["Oncall 绑定",(0,n.jsx)(e.strong,{children:"不限制文件访问"}),"。想让群成员碰不到密钥和其它仓库，再开",(0,n.jsx)(e.a,{href:"/sandbox.html",children:"文件沙盒"}),"的白名单隔离（工作目录仍可写，改动直接落到本机）。想让改动不进主分支，用 ",(0,n.jsx)(e.code,{children:"/tw"})," 在独立 worktree 里开话题。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"回复会--谁",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#回复会--谁",children:"#"}),"回复会 @ 谁"]}),`
`,(0,n.jsxs)(e.p,{children:["oncall 群里，机器人的回复卡片底部「发送给：」会 @ ",(0,n.jsx)(e.strong,{children:"这一轮提问的人"}),"，谁问的就提醒谁。如果提问的是另一个机器人，就改为 @ owner，避免两个机器人互相 @ 起来。"]}),`
`,(0,n.jsxs)(e.h2,{id:"搭配定时任务",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#搭配定时任务",children:"#"}),"搭配定时任务"]}),`
`,(0,n.jsx)(e.p,{children:"在 oncall 群里发："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsx)(e.code,{children:(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"/schedule 每天9:00 检查昨天的报警趋势并总结"})})})})}),`
`,(0,n.jsxs)(e.p,{children:["机器人每天定点把报告发到群里，人不在也有人看着。定时任务会沿用本群绑定的目录。更多写法见",(0,n.jsx)(e.a,{href:"/schedule.html",children:"定时任务"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"手动编辑-botsjson",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#手动编辑-botsjson",children:"#"}),"手动编辑 ",(0,n.jsx)(e.code,{children:"bots.json"})]}),`
`,(0,n.jsxs)(e.p,{children:["Dashboard 里的设置都写在 ",(0,n.jsx)(e.code,{children:"bots.json"})," 里，也可以手动改："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "oncallChats"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    { "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"chatId"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "oc_xxx"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "workingDir"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "~/projects/your-service"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  ]"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "defaultOncall"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" { "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"enabled"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "workingDir"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "~/projects/your-service"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"oncallChats"}),"：按群的绑定列表，每项是群 ID 和目录。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"defaultOncall"}),"：对应「Oncall 值班模式」。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"defaultOncallAutoboundChats"}),"：自动绑定名单，由 botmux 自己维护，一般不用手改。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["其它字段见 ",(0,n.jsx)(e.a,{href:"/bots-json.html",children:"bots.json 配置"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"执行轨迹与自我改进",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#执行轨迹与自我改进",children:"#"}),"执行轨迹与自我改进"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.video,{src:"img/video-oncall-self-improve.mp4",controls:!0,preload:"metadata",style:{width:"100%",borderRadius:"8px"}})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"在 Dashboard「Bot 配置 → Oncall → 执行轨迹」中开启记录，设置存储目录和保留期限。列表可以按群或时间筛选，支持翻页和每页显示 10、20 或 50 条。打开一条轨迹可查看原始触发消息、摘要与结论，以及会话启动时的 Git 仓库和 Skill 版本快照。"}),`
`,(0,n.jsx)(e.li,{children:"在「自我改进」中设置定时复盘，也可以点击「立即复盘」。BotMux 根据近期值班会话和群聊上下文生成 Skill 或角色改进建议。Owner 审批并应用所选改动后才会生效，之后可通过快照回滚。需要把已审批的 Skill 改动同步回来源仓库时，按下一节配置发布。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"把复盘改动发布回-skill-来源仓库",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#把复盘改动发布回-skill-来源仓库",children:"#"}),"把复盘改动发布回 Skill 来源仓库"]}),`
`,(0,n.jsxs)(e.p,{children:["打开 ",(0,n.jsx)(e.strong,{children:"Bot 配置 → Oncall → 自我改进 → 高级设置 → Skill 来源仓库"}),"，填入按仓库名配置的 JSON。手动编辑时，把同一份 JSON 放入该 bot 的 ",(0,n.jsx)(e.code,{children:"oncallSelfImprovement.skillRegistries"}),"。留空或填写空对象即关闭发布。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "example-registry"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "latest"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"/opt/example-registry/latest"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{name}"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "publish"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"/opt/example-registry/publish"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{name}"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{directory}"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{baseVersion}"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{version}"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(e.p,{children:["在 Oncall 工作目录 ",(0,n.jsx)(e.code,{children:".botmux/skills/<name>/"})," 中，为选中的 Skill 在 ",(0,n.jsx)(e.code,{children:"SKILL.md"})," 声明来源："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"---"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" my-skill"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Example checklist"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"metadata"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  version"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.2.3"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  source"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    registry"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" example-registry"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" my-skill"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    baseVersion"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.2.3"'})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"---"})})]})})}),`
`,(0,n.jsx)(e.p,{children:"命令由本机管理，使用可执行文件的绝对路径。BotMux 只替换参数里的占位符，并在私有临时目录里直接启动可执行文件。凭据由命令从本机环境或凭据存储读取。每条命令限时 60 秒，命令输出不会写入复盘记录、通知或 Trace。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"latest"})," 接收 ",(0,n.jsx)(e.code,{children:"{name}"}),"，标准输出应为一个稳定版本号 ",(0,n.jsx)(e.code,{children:"MAJOR.MINOR.PATCH"}),"。版本与 ",(0,n.jsx)(e.code,{children:"baseVersion"})," 不一致时，本机保留已应用改动，并通知 Owner 人工合并。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"publish"})," 接收 Skill 名、待发布目录、预期来源版本和新补丁版本。发布命令应在来源仓库",(0,n.jsx)(e.strong,{children:"提交时"}),"校验 ",(0,n.jsx)(e.code,{children:"{baseVersion}"}),"，由仓库拒绝并发覆盖。来源接受新版本后才返回退出码 0。待发布目录只包含 Trace 快照大小限制内的普通 Skill 文件，排除链接、特殊文件、BotMux 锁和临时文件及 ",(0,n.jsx)(e.code,{children:".git"}),"、",(0,n.jsx)(e.code,{children:"node_modules"})," 等目录。"]}),`
`,(0,n.jsxs)(e.li,{children:["来源确认成功且本机 Skill 仍匹配待发布内容时，BotMux 更新本机的 ",(0,n.jsx)(e.code,{children:"metadata.version"})," 和 ",(0,n.jsx)(e.code,{children:"metadata.source.baseVersion"}),"。发布失败或中断时保留本机改动，并沿用复盘结果通知渠道提醒 Owner。发布结果不确定时先查来源。回滚提案只恢复本机文件。"]}),`
`,(0,n.jsxs)(e.li,{children:["提案里可以查看发布状态和版本号。配置 Oncall Trace 后，",(0,n.jsx)(e.code,{children:"<traceDir>/improvements/"})," 还会保存按提案 ID 关联的发布记录。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"常见问题",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见问题",children:"#"}),"常见问题"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"开了 Oncall 值班模式，某个群还是没自动绑上？"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["这个群以前解绑过（",(0,n.jsx)(e.code,{children:"/oncall unbind"})," 或在 Dashboard 里取消启用），或者在切换模式时被释放过。在群里发 ",(0,n.jsx)(e.code,{children:"/oncall bind <目录>"})," 重新绑。"]}),`
`,(0,n.jsx)(e.li,{children:"配置的目录在机器上不存在，自动绑定会跳过。先把目录建好。"}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"想让整个群都能对话，但不想换目录？"}),`
用裸 `,(0,n.jsx)(e.code,{children:"/grant"})," 整群放开即可，见",(0,n.jsx)(e.a,{href:"/permissions.html",children:"权限与授权"}),"。"]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...l.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(i,{...s})}):i(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["zh%2Foncall.md"]={toc:[{id:"开启后有什么变化",text:"开启后有什么变化",depth:2},{id:"怎么开启三选一",text:"怎么开启（三选一）",depth:2},{id:"方式一群里发命令",text:"方式一：群里发命令",depth:3},{id:"方式二dashboard群组管理按群开启",text:"方式二：Dashboard「群组管理」按群开启",depth:3},{id:"方式三dashboardbot-配置所有群自动开启",text:"方式三：Dashboard「Bot 配置」所有群自动开启",depth:3},{id:"命令",text:"命令",depth:2},{id:"权限怎么分",text:"权限怎么分",depth:2},{id:"回复会--谁",text:"回复会 @ 谁",depth:2},{id:"搭配定时任务",text:"搭配定时任务",depth:2},{id:"手动编辑-botsjson",text:"手动编辑 `bots.json`",depth:2},{id:"执行轨迹与自我改进",text:"执行轨迹与自我改进",depth:2},{id:"把复盘改动发布回-skill-来源仓库",text:"把复盘改动发布回 Skill 来源仓库",depth:2},{id:"常见问题",text:"常见问题",depth:2}],title:"Oncall 模式",headingTitle:"Oncall 模式",frontmatter:{}},r.d(e,{},{default:d})}}]);